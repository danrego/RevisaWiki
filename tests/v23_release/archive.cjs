'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dist = path.resolve(process.argv[2]);
const complete = process.argv[3] === 'complete';
const { version } = require(path.join(dist, 'MANIFESTO_RUNTIME.json'));
const stem = 'RevisaWiki_v' + version.replaceAll('.', '_');
const api = require(path.join(dist, stem + (complete ? '_completo' : '') + '.js'));
const cfg = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo', contentModel: 'wikitext', autoPreview: false };
const original = 'https://www.example.org/documento';
const stamp = '20201108030405';
const date = '2020-11-08';
const older = '20191108030405';
const replay = (url, time = stamp) => 'https://web.archive.org/web/' + time + '/' + url;
const arquivo = (url, time = stamp) => 'https://arquivo.pt/wayback/' + time + '/' + url;
const cite = (url = original, fields = 'título=Documento público') => '{{Citar web|url=' + url + '|' + fields + '}}';
const named = (id, body) => '<ref name="' + id + '">' + body + '</ref>';
const article = body => "'''Exemplo''' usa fontes." + body + '\n\n{{Referências}}\n';
const json = (data, status = 200, headers) => new Response(JSON.stringify(data), {
    status, headers: { 'content-type': 'application/json', ...headers }
});
const snapshot = (url, time = stamp) => json({ archived_snapshots: { closest: {
    url: replay(url, time), status: '200', available: true, timestamp: time,
} } });
const noSnapshot = () => json({ archived_snapshots: {} });
const noCapture = () => json({ response_items: [] });
const archiveRow = (url, extra = {}) => ({
    statusCode: 200, originalURL: url, linkToArchive: arquivo(url), tstamp: stamp, mimeType: 'text/html', ...extra,
});
const archiveMetadata = rows => json({ response_items: rows });
const wayback = (url) => url.origin === 'https://archive.org';
const run = (text, fetch, options = {}) =>
    api.v223ArchiveRun(text, cfg, { fetch, delayMs: 0, retryMs: 1, timeoutMs: 250, ...options });
const apply = (text, results) => api.v223ArchiveApply(text, results, cfg);
const undo = (text, record) => api.v223ArchiveUndo(text, record, cfg);
const resolveCapture = address => {
    const query = new URL(address);
    assert(wayback(query));
    return snapshot(query.searchParams.get('url'));
};
let tests = 0;

async function test(name, work) {
    try {
        await work();
        tests++;
    } catch (error) {
        throw new Error(name, { cause: error });
    }
}

async function main() {
    await test('renamed reference with an identical archived body cannot be undone', async () => {
        const source = article(named('original', cite()));
        const saved = apply(source, await run(source, resolveCapture));
        assert.equal(saved.changes.length, 1);
        const renamed = saved.text.replace('name="original"', 'name="replacement"');
        assert.equal(undo(renamed, saved).count, 0);
        assert.equal(undo(renamed, saved).remaining.length, 1);
        assert.equal(undo(renamed, saved).text, renamed);
    });

    await test('two same-body identities independently survive an unrelated edit', async () => {
        const source = article(named('uma', cite()) + named('duas', cite()));
        const found = await run(source, resolveCapture);
        assert.equal(found.queries, 1);
        const saved = apply(source, found);
        assert.equal(saved.changes.length, 2);
        const prefix = 'Um parágrafo novo.\n\n';
        const reverted = undo(prefix + saved.text, saved);
        assert.equal(reverted.count, 2);
        assert.equal(reverted.remaining.length, 0);
        assert.equal(reverted.text, prefix + source);
    });

    await test('undo keeps a conflict pending and can retry after the conflict is resolved', async () => {
        const source = article(named('uma', cite()) + named('duas', cite()));
        const saved = apply(source, await run(source, resolveCapture));
        const manual = 'Primeira referência alterada';
        const changed = saved.text.replace('Documento público', manual);
        const partial = undo(changed, saved);
        assert.equal(partial.count, 1);
        assert.equal(partial.remaining.length, 1);
        assert(partial.text.includes('título=' + manual));
        const repaired = partial.text.replace(manual, 'Documento público');
        const finish = undo(repaired, { ...saved, changes: partial.remaining });
        assert.equal(finish.count, 1);
        assert.equal(finish.text, source);
    });

    await test('a draft replacement before sending any request stops the operation', async () => {
        const source = article(named('uma', cite()));
        const progress = [];
        const found = await run(source, () => assert.fail('No provider call after a changed draft'), {
            beforeLookup: () => false,
            progress: value => progress.push(value),
        });
        assert.deepEqual(progress, [{ done: 0, total: 1, found: 0 }]);
        assert.equal(found.matches.length, 0);
        assert.equal(apply(source, found).text, source);
    });

    await test('cancel while preparing a draft prevents provider requests', async () => {
        const source = article(Array.from({ length: 420 }, (_, index) =>
            named('ref-' + index, cite(original + '/' + index))).join('\n'));
        const kill = new AbortController();
        setTimeout(() => kill.abort(), 0);
        let requested = 0;
        const found = await run(source, () => { requested++; return snapshot(original); }, { signal: kill.signal });
        assert.equal(requested, 0);
        assert.equal(found.matches.length, 0);
    });

    await test('identical queue items consume one request and independent origins advance', async () => {
        const second = original + '/duas';
        const source = article(named('a', cite()) + named('b', cite()) + named('c', cite()) +
            named('d', cite(second, 'título=Outra fonte|arquivourl=' +
                'https://arquivo.pt/textsearch?metadata=' + encodeURIComponent(second + '/' + stamp))));
        const requested = [];
        let finishFirst;
        const blocked = new Promise(resolve => { finishFirst = resolve; });
        const found = await run(source, async address => {
            const req = new URL(address);
            requested.push(req.hostname);
            if (wayback(req)) {
                await blocked;
                return snapshot(original);
            }
            finishFirst();
            return archiveMetadata([archiveRow(second)]);
        });
        assert.deepEqual(requested.sort(), ['archive.org', 'arquivo.pt']);
        assert.equal(found.queries, 2);
        assert.equal(found.matches.length, 4);
    });

    await test('provider Retry-After keeps its own queue paused', async () => {
        const second = original + '/metadados';
        const source = article(named('uma', cite()) + named('duas', cite(second, 'título=Outra fonte|arquivourl=' +
            'https://arquivo.pt/textsearch?metadata=' + encodeURIComponent(second + '/' + stamp))));
        const kill = new AbortController();
        let main = 0;
        let fallback = 0;
        const found = await run(source, address => {
            const query = new URL(address);
            if (wayback(query)) {
                main++;
                return json({}, 429, { 'Retry-After': '3' });
            }
            fallback++;
            return archiveMetadata([archiveRow(second)]);
        }, {
            signal: kill.signal, progress: value => { if (value.found) kill.abort(); },
        });
        assert.equal(main, 1);
        assert.equal(fallback, 1);
        assert.equal(found.matches.length, 1);
        assert.equal(apply(source, found).changes.length, 1);
    });

    await test('fragment-specific reply falls back for a different fragment', async () => {
        const source = article(named('a', cite(original + '#primeira')) + named('b', cite(original + '#segunda')));
        let lookups = 0;
        const found = await run(source, address => {
            const query = new URL(address);
            if (wayback(query)) { lookups++; return snapshot(original + '#primeira'); }
            return archiveMetadata([archiveRow(original + '#segunda')]);
        });
        assert.equal(lookups, 1);
        const result = apply(source, found);
        assert.equal(result.changes.length, 2);
        assert(result.text.includes(replay(original + '#primeira')));
        assert(result.text.includes(arquivo(original + '#segunda')));
    });

    await test('a page citation does not inherit an archive fragment', async () => {
        const source = article(named('uma', cite()));
        const found = await run(source, address => wayback(new URL(address)) ?
            snapshot(original + '#outra') : noCapture());
        assert.equal(found.matches.length, 0);
    });

    await test('earliest publication bounds reject older captures', async () => {
        for (const dates of ['data=outubro de 2020', 'data=2020-10', 'data=2020', 'ano=2020']) {
            const source = article(named('uma', cite(original, 'título=Documento|' + dates)));
            const found = await run(source, address => wayback(new URL(address)) ?
                snapshot(original, older) : archiveMetadata([archiveRow(original)]));
            const result = apply(source, found);
            assert.equal(result.changes.length, 1, dates);
            assert(result.text.includes(arquivo(original)), dates);
            assert(!result.text.includes(older), dates);
        }
    });

    await test('chapter alias never creates a book URL', async () => {
        const chapter = '{{Citar livro|título=Obra|capítulo=Seção|capítulo-url=' + original +
            '|arquivourl=' + replay(original) + '}}';
        const source = article(named('uma', chapter));
        const changes = api.v223ArchiveLocalPlan(source, cfg);
        const output = changes.text;
        assert(output.includes('|arquivodata=' + date));
        assert(output.includes('|capítulo-url=' + original));
        assert(!output.includes('|url=' + original));
    });

    await test('a PDF is verified by MIME and cannot take an HTML capture', async () => {
        const target = original + '.pdf';
        const source = article(named('uma', cite(target)));
        const withCapture = (mimeType) => run(source, address => wayback(new URL(address)) ?
            snapshot(target) : archiveMetadata([archiveRow(target, { mimeType })]));
        assert.equal((await withCapture('text/html')).matches.length, 0);
        const result = apply(source, await withCapture('application/pdf'));
        assert.equal(result.changes.length, 1);
        assert(result.text.includes(arquivo(target)));
    });

    await test('only the completed HTML head supplies an archive title', async () => {
        const source = article(named('uma', cite(original, 'título=')));
        const real = 'Título confirmado';
        const raw = 'https://arquivo.pt/noFrame/replay/' + stamp + '/' + original;
        const safeHead = '<!DOCTYPE html><html><head><meta charset="utf-8">' +
            '<!-- <title>Comentário enganoso</title> -->' +
            '<script>let mock = "<title>Exemplo enganoso</title>";</script>' +
            '<title>' + real + '</title></head><body>';
        let cancelled = 0;
        const result = await run(source, address => {
            const query = new URL(address);
            if (wayback(query)) return noSnapshot();
            if (address !== raw) return archiveMetadata([archiveRow(original, { linkToOriginalFile: raw })]);
            const stream = new ReadableStream({
                start(controller) { controller.enqueue(new TextEncoder().encode(safeHead)); },
                cancel() { cancelled++; },
            });
            return new Response(stream, { headers: { 'content-type': 'text/html' } });
        });
        const output = apply(source, result);
        assert.equal(cancelled, 1);
        assert(output.text.includes('|título=' + real));
        assert(!output.text.includes('enganoso'));
    });

    await test('an optional delayed capture title can be cancelled with the archive retained', async () => {
        const source = article(named('uma', cite(original, 'título=')));
        const raw = 'https://arquivo.pt/noFrame/replay/' + stamp + '/' + original;
        const cancel = new AbortController();
        let attempts = 0;
        const result = await run(source, address => {
            if (wayback(new URL(address))) return noSnapshot();
            if (address !== raw) return archiveMetadata([archiveRow(original, { linkToOriginalFile: raw })]);
            attempts++;
            queueMicrotask(() => cancel.abort());
            return new Promise(() => {});
        }, { signal: cancel.signal });
        assert.equal(attempts, 1);
        const output = apply(source, result);
        assert(output.text.includes('|título=|'));
        assert(output.text.includes('|arquivourl=' + arquivo(original)));
    });

    await test('a verified capture preserves special archive-only URL states', async () => {
        for (const status of ['unfit', 'usurped']) {
            const fields = 'título=Documento|url-status=' + status + '|archive-url=' + replay(original);
            const source = article(named('uma', cite(original, fields)));
            const output = api.v223ArchiveLocalPlan(source, cfg).text;
            assert(output.includes('|urlmorta=' + status), status);
            assert(output.includes('|url=' + original), status);
            const noArchive = article(named('uma', cite(original, 'título=Documento|url-status=' + status)));
            assert.equal(api.v223ArchiveLocalPlan(noArchive, cfg).text, noArchive);
            const archived = apply(noArchive, await run(noArchive, resolveCapture)).text;
            assert(archived.includes('|urlmorta=' + status), status);
        }
    });

    await test('a dated inactive-link marker can follow the only cited source in a reference', () => {
        const source = article(named('uma', cite() + ', {{Ligação inativa|data=8 de novembro de 2020}}'));
        const repaired = api.v223ArchiveLocalPlan(source, cfg).text;
        assert(repaired.includes('|datali=8 de novembro de 2020'));
        assert(!repaired.includes('Ligação inativa'));
        const conflict = article(named('uma', cite(original, 'título=Documento|urlmorta=não') +
            ', {{Ligação inativa|data=8 de novembro de 2020}}'));
        assert.equal(api.v223ArchiveLocalPlan(conflict, cfg).text, conflict);
    });

    await test('Cbignore governs nearby definition and its named use only', async () => {
        const first = original + '/uma';
        const second = original + '/duas';
        const third = original + '/tres';
        const text = article(named('a', cite(first) + '{{Cbignore}}') +
            named('b', cite(second)) + ' Outro trecho.<ref name="b" /> {{Cbignore}}\n' +
            named('c', cite(third)) + '\n<!-- {{Cbignore}} -->');
        const requested = [];
        const found = await run(text, address => {
            const source = new URL(address).searchParams.get('url');
            requested.push(source);
            return snapshot(source);
        });
        assert.deepEqual(requested, [third]);
        assert.equal(apply(text, found).changes.length, 1);
    });

    console.log(JSON.stringify({ version, complete, tests, wikiWrites: 0 }));
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
