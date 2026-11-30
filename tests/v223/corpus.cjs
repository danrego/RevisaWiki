'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { Worker, isMainThread, workerData, parentPort } = require('node:worker_threads');

function sha(raw) { return createHash('sha256').update(raw).digest('hex'); }
function read(file) { return JSON.parse(fs.readFileSync(file)); }

if (!isMainThread) {
    const file = path.join(workerData.dist, 'RevisaWiki_v2_23_0' + (workerData.bundle === 'complete' ? '_completo' : '') + '.js');
    const api = require(file);
    const baseline = workerData.compare ? require('../../dist/2.22.2.2/RevisaWiki_v2_22_2_2.js') : null;
    let requests = 0;
    globalThis.fetch = () => { requests++; throw new Error('Offline corpus'); };
    function safety(engine, row, options, source) {
        const started = performance.now();
        const result = engine.calculate({ kind: 'adjust', source, originalSource: source, options });
        assert.equal(engine.v219AutomaticResultSafety(source, result).accepted, true);
        assert.equal(result.localCompositionSafety.accepted, true);
        assert.deepEqual(result.preservation, []);
        const before = engine.v219RawNamedReferenceClasses(source);
        const after = engine.v219RawNamedReferenceClasses(result.text);
        for (const [name, bodies] of before) {
            if (bodies.size === 1) assert((after.get(name)?.size || 0) <= 1, 'Named definition became ambiguous');
        }
        return { changed: result.text !== source, sha256: sha(result.text), ms: Math.round(performance.now() - started) };
    }
    function local(row) {
        const raw = fs.readFileSync(path.join(workerData.folder, row.file));
        assert.equal(raw.length, row.bytes);
        assert.equal(sha(raw), row.sha256);
        const source = raw.toString();
        const options = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: row.title,
            autoPreview: false, registryDoiCheck: false };
        const cases = [['Biography', 'biography'], ['ArchiveLocal', 'archivalRepairs'], ['Caption', 'captions']];
        const result = { file: row.file, group: row.kind, bytes: row.bytes, archiveCandidates: 0 };
        const t0 = performance.now();
        for (const [method, key] of cases) {
            const actual = api['v223' + method + 'Plan'](source, options);
            assert.equal(api['v223' + method + 'Proof'](source, actual.text, actual, options), true,
                'The report must be bound to the exact output or exact identity');
            assert.equal(api['v223' + method + 'Proof'](source, actual.text + 'X', actual, options), false);
            if (actual.edits.length) {
                assert.equal(api['v223' + method + 'Plan'](actual.text, options).text, actual.text, 'Feature idempotence');
                assert.deepEqual(api.preservationAudit(source, actual.text, options), [], 'Preservation of standalone feature');
            }
            result[key] = actual.edits.length;
        }
        result.archiveCandidates = api.v223ArchiveCandidates(source, options).length;
        result.localMs = Math.round(performance.now() - t0);
        parentPort.postMessage({ partial: result });
        if (row.full) result.full = safety(api, row, options, source);
        if (row.compare && baseline) result.baseline = safety(baseline, row, options, source);
        assert.equal(requests, 0, 'No network for local rules and scan');
        return result;
    }
    parentPort.on('message', row => {
        try { parentPort.postMessage({ ...local(row), status: 'passed' }); }
        catch (error) { parentPort.postMessage({ file: row.file, group: row.kind, status: 'failed', error: String(error.stack || error) }); }
    });
    parentPort.postMessage({ ready: true });
} else {
    const [dist, input, output] = process.argv.slice(2).map(file => path.resolve(file));
    const folder = path.dirname(input);
    const original = read(input);
    const chosen = new Set(['frozen-florida', 'legacy_large', 'physics_large']);
    const groupCounts = new Map();
    const maximum = { 'frozen-florida': 14, 'legacy_large': 3, 'physics_large': 3,
        medium: 18, large: 8, general: 37, biography: 38 };
    const jobs = original.map(row => {
        groupCounts.set(row.kind, (groupCounts.get(row.kind) || 0) + 1);
        const index = groupCounts.get(row.kind);
        return { ...row, full: index <= maximum[row.kind],
            compare: chosen.has(row.kind) && index <= 2,
            bundle: index % 2 === 0 ? 'core' : 'complete' };
    });
    const remaining = jobs.reverse();
    const report = { version: '2.23.0', distributionManifestSha256: sha(fs.readFileSync(path.join(dist, 'MANIFESTO_RUNTIME.json'))),
        status: 'running', articles: original.length, results: [], wikipediaWrites: 0 };
    const journal = fs.openSync(output + '.jsonl', 'wx');
    const counts = {};
    function record(row) {
        fs.writeSync(journal, JSON.stringify(row) + '\n');
        report.results.push(row);
        counts[row.status] = (counts[row.status] || 0) + 1;
        if (report.results.length % 25 === 0 || row.status !== 'passed') console.log(JSON.stringify({ tested: report.results.length, counts, last: row.file, lastStatus: row.status }));
    }
    function launch(bundle) {
        return new Promise(resolve => {
            const thread = new Worker(__filename, { workerData: { dist, folder, bundle, compare: true } });
            let pending;
            let partial;
            let timer;
            let retired = false;
            function next() {
                const at = remaining.findLastIndex(job => job.bundle === bundle);
                if (at < 0) {
                    retired = true;
                    thread.terminate().then(resolve);
                    return;
                }
                [pending] = remaining.splice(at, 1);
                thread.postMessage(pending);
                timer = setTimeout(() => {
                    if (retired) return;
                    record({ file: pending.file, group: pending.kind, bytes: pending.bytes, ...partial, status: 'external-timeout' });
                    pending = null;
                    retired = true;
                    thread.terminate().then(() => launch(bundle)).then(resolve);
                }, 360000);
            }
            thread.on('message', message => {
                if (message.partial) {
                    partial = message.partial;
                    return;
                }
                clearTimeout(timer);
                if (!message.ready) record(message);
                pending = null;
                partial = null;
                next();
            });
            thread.on('error', error => {
                clearTimeout(timer);
                if (pending) record({ file: pending.file, group: pending.kind, status: 'worker-error', error: String(error) });
                if (!retired) {
                    retired = true;
                    launch(bundle).then(resolve);
                }
            });
        });
    }
    Promise.all(Array.from({ length: 10 }, (_, index) => launch(index % 2 ? 'complete' : 'core'))).then(() => {
        fs.closeSync(journal);
        report.status = report.results.length === original.length && !report.results.some(row => row.status !== 'passed') ? 'passed' : 'review';
        report.totals = Object.fromEntries(['bytes', 'biography', 'archivalRepairs', 'captions', 'archiveCandidates']
            .map(field => [field, report.results.reduce((sum, row) => sum + (row[field] || 0), 0)]));
        report.totals.full = report.results.filter(row => row.full).length;
        report.totals.baseline = report.results.filter(row => row.baseline).length;
        report.totals.maxSourceBytes = Math.max(...report.results.map(row => row.bytes || 0));
        fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
        console.log(JSON.stringify({ status: report.status, articles: report.articles, counts, ...report.totals }));
        if (!['passed'].includes(report.status)) process.exitCode = 1;
    }).catch(error => { console.error(error); process.exitCode = 1; });
}
