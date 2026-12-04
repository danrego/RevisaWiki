'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const apiEndpoints = [
    'https://en.wikipedia.org/w/api.php',
    'https://species.wikimedia.org/w/api.php',
    'https://pt.wikipedia.org/w/api.php',
];
const tapes = JSON.parse(fs.readFileSync(path.resolve(process.argv[4]), 'utf8'));
assert(Array.isArray(tapes) && tapes.length > 0, 'Supply at least one verified live-import fixture');
for (const fixture of tapes) {
    assert.equal(typeof fixture.title, 'string');
    assert.equal(typeof fixture.source, 'string');
    assert.equal(typeof fixture.expected, 'string');
    assert(Number.isSafeInteger(fixture.count) && fixture.count >= 0);
    if (fixture.liveReads === undefined) continue;
    assert(Array.isArray(fixture.liveReads), 'The Wikimedia response tape is ordered');
    for (const row of fixture.liveReads) {
        const endpoint = new URL(row.url);
        assert(apiEndpoints.includes(endpoint.origin + endpoint.pathname));
        assert(endpoint.searchParams.get('origin') === '*');
        assert(row.body == null || typeof row.body === 'string');
        assert(typeof row.content === 'string' || (row.content && typeof row.content === 'object'));
        assert(row.status === undefined || (Number.isInteger(row.status) && row.status >= 200 && row.status <= 599));
    }
}

function installLiveFetch(expected, endpoints) {
    if (expected === null) return;
    const qa = window.__rw219UI;
    const previousFetch = window.fetch;
    qa.liveReads = [];
    window.fetch = async (request, options) => {
        const address = new URL(request, location.href);
        if (!endpoints.includes(address.origin + address.pathname)) return previousFetch(request, options);

        const method = options?.method;
        const body = options?.body == null ? null : String(options.body);
        const parameters = method === 'POST' ? new URLSearchParams(body) : address.searchParams;
        const action = parameters.get('action');
        const next = expected[qa.liveReads.length];
        const anonymous = options?.credentials === 'omit' && options?.mode === 'cors' &&
            options?.redirect === 'error' && options?.referrerPolicy === 'no-referrer' &&
            options?.signal instanceof AbortSignal;
        // Action API previews use POST for larger wikitext and still perform
        // no write. Reject any other POST, even if it appears in the tape.
        const permitted = method === 'GET' && body === null && ['query', 'expandtemplates'].includes(action) ||
            ['GET', 'POST'].includes(method) && action === 'parse' && parameters.get('preview') === '1' ||
            method === 'POST' && action === 'expandtemplates';
        const previewOnly = !['token', 'assert', 'assertuser'].some(key => parameters.has(key));
        if (!anonymous || !permitted || !previewOnly || !next || address.href !== next.url || body !== (next.body || null) ||
            (method === 'POST' && !(options.body instanceof URLSearchParams))) {
            qa.forbiddenActions.push('Unexpected Wikimedia fixture request ' + method + ' ' + action);
            throw new Error('Unexpected Wikimedia fixture request');
        }
        qa.liveReads.push({ action, endpoint: address.origin + address.pathname, method, credentials: options.credentials });
        const payload = typeof next.content === 'string' ? next.content : JSON.stringify(next.content);
        return new Response(payload, { status: next.status ?? 200, headers: { 'content-type': 'application/json' } });
    };
}

const filename = path.resolve(__dirname, '../v23_release/browser.cjs');
let wrapper = fs.readFileSync(filename, 'utf8');
const runnerMarker = 'const runner = new Module(filename, module);';
assert.equal(wrapper.split(runnerMarker).length, 2);
const changes = [
    [
        'function setup(current, scenario, expected) {',
        'function setup(current, scenario, expected, liveReads) {',
    ],
    [
        '\n}\n\nlet mutations = 0;',
        '\n    (' + installLiveFetch.toString() + ')(liveReads, ' + JSON.stringify(apiEndpoints) + ');\n}\n\nlet mutations = 0;',
    ],
    [
        'const argsForSetup = [draft, flow, longerDraft?.expected ?? null];',
        'const argsForSetup = [draft, flow, longerDraft?.expected ?? null, longerDraft?.liveReads ?? null];',
    ],
    [
        "            ...(archiveSmoke && { archiveSmoke: '1' }) });",
        "            ...(archiveSmoke && { archiveSmoke: '1' }), ...(longDraft.liveReads && { preview: '1' }) });",
    ],
    [
        '        assert.notEqual(longDraft.source, longDraft.expected);',
        '        if (longDraft.count > 0) assert.notEqual(longDraft.source, longDraft.expected);',
    ],
    [
        "        await wait('__rw219UI.read()===__rw219UI.expectedDraft', 'Exact verified draft applied', 240000);",
        "        await wait('__rw219UI.read()===__rw219UI.expectedDraft' +\n" +
        "            (longDraft.expected === longDraft.source ? '&&!window.RevisaWiki.processing.active' +\n" +
        "                '&&__rw219UI.nativeWitnessJobs.some(row=>row.job.kind===\"adjust\")' : ''),\n" +
        "            'Exact verified draft applied', 240000);",
    ],
    [
        "        check(await read('__rw219UI.outbound.length===0'), 'Long local analysis made no provider call');",
        "        check(await read('__rw219UI.outbound.length===0'), 'Local analysis made no archive query');\n" +
        "        const liveReads = await read('__rw219UI.liveReads || []');\n" +
        "        check(liveReads.length === (longDraft.liveReads?.length ?? 0) &&\n" +
        "            liveReads.every(row => row.credentials === 'omit'), 'Only the exact anonymous Wikimedia reads ran');",
    ],
    [
        "check(first.status === 'Código ajustado.', 'Completion message and count arrived together');",
        "check(first.status === (longDraft.expectedStatus ?? 'Código ajustado.'),\n" +
        "                        'Completion message and count arrived together');",
    ],
    [
        '            ...(preservationSha256 && { preservationSha256 }) });',
        '            ...(preservationSha256 && { preservationSha256 }), liveReads: liveReads.length });',
    ],
    [
        "        if (immediateCount) {\n            await click('.ajg-undo');",
        "        if (immediateCount && longDraft.count === 0) {\n" +
        "            check(await source() === longDraft.source && await summary() === '', 'The guarded draft stayed untouched');\n" +
        "            check(await read('__rw219UI.workerResults.some(row=>row.result.text===__rw219UI.expectedDraft' +\n" +
        "                '&&row.result.retainedAdjustments?.count===0)'), 'A guarded draft reported zero adjustments');\n" +
        "            check(await read('document.querySelector(\".ajg-result\").hidden'), 'No phantom adjustment count');\n" +
        "        }\n        if (immediateCount && longDraft.count > 0) {\n            await click('.ajg-undo');",
    ],
];
const patches = changes.map(([before, after]) =>
    'replaceOnce(' + JSON.stringify(before) + ',' + JSON.stringify(after) + ');').join('\n');
wrapper = wrapper.replace(runnerMarker, () => patches + '\n' + runnerMarker);
const runner = new Module(filename, module);
runner.filename = filename;
runner.paths = Module._nodeModulePaths(path.dirname(filename));
runner._compile(wrapper, filename);
