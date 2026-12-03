'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const folder = path.resolve(process.argv[2] || 'dist/2.23.9');
const stem = 'RevisaWiki_v2_23_9';
const complete = process.argv[3] === 'complete';
const filename = path.join(folder, stem + (complete ? '_completo.js' : '.js'));
let source = fs.readFileSync(filename, 'utf8');
const anchor = 'function calculate(e){';
assert.equal(source.split(anchor).length, 2);
source = source.replace(anchor, 'globalThis.syntheticPreflight=v2212PrepareEvidence;globalThis.syntheticClearProofCache=()=>v2239DestinationCaches.portals.clear();' + anchor);
source = source.replace(/v2239IndependentPreflight\(root,mw,e,cfg,a,i,/, 'v2239IndependentPreflight(root,globalThis.syntheticWiki,e,cfg,a,i,');
const emitted = [];
let refusePortals = false;
let cancelled = false;
globalThis.syntheticWiki = {
    Api: class {
        get(query) {
            const targets = query.titles.split('|');
            emitted.push(query);
            const updates = targets.flatMap(title => title.includes('Alias_for_test')
                ? [{ from: title, to: title.replace('Alias_for_test', 'Canonical example') }] : []);
            const pages = targets.map((requested, index) => {
                const title = updates.find(update => update.from === requested)?.to || requested;
                return title.startsWith('Portal:')
                    ? { title, ns: 100, pageid: index + 1 }
                    : { title, ns: 6, pageid: index + 1,
                        imagerepository: title.includes('Local only') ? 'local' : 'shared',
                        imageinfo: [{ url: title.includes('Broken') ? 'http:bad' : 'https://example.org/test.jpg' }] };
            });
            if (refusePortals && !query.prop) return Promise.reject(new Error('Portal lookup unavailable'));
            return Promise.resolve({ query: { redirects: updates, pages } });
        }
    }
};
const injected = new Module(filename, module);
injected.filename = filename;
injected.paths = Module._nodeModulePaths(folder);
injected._compile(source, filename);
const engine = injected.exports;
const options = overrides => engine.v210SerializableOptions(engine.pageContextOptions({
    ...engine.defaults, pageTitle: 'Exemplo', namespaceNumber: 0,
    contentModel: 'wikitext', sectionOnly: false, ...overrides,
}));
const image = (name, hostname = 'commons.wikimedia.org') =>
    '[[https://' + hostname + '/wiki/File:' + encodeURIComponent(name) + '|miniatura|Legenda]]';
const draft = files => "'''Exemplo''' é um artigo.\n\n" + files.join('\n') + '\n';
async function check(text, cfg = options()) {
    const result = await globalThis.syntheticPreflight({
        section: null, source: text, guard() { if (cancelled) throw new Error('Cancelled'); }, preflightRequests: [],
    }, cfg);
    const edits = engine.v2212StructurePlan(text, result).edits.filter(edit => edit.ruleId === 'v2212ForeignFileTarget');
    return { result, edits };
}

(async () => {
    let start = emitted.length;
    // The existing scanner deliberately looks at at most 24 file candidates.
    const names = Array.from({ length: 20 }, (_, index) => 'Example_' + index + '.jpg');
    const text = draft(names.map(name => image(name)));
    const first = await check(text);
    assert.equal(first.edits.length, 20);
    assert(first.result.v2212PortalAvailability.exists.length >= 24);
    assert(emitted.slice(start).every(query => {
        const titles = query.titles.split('|');
        return titles.length <= 40 && titles.every(title => title.startsWith(query.prop ? 'Ficheiro:' : 'Portal:'));
    }));
    start = emitted.length;
    const second = await check(draft([image(names[0]), image('New_example.jpg')]));
    assert.equal(second.edits.length, 2);
    assert.deepEqual(emitted.slice(start).map(x => x.titles), ['Ficheiro:New example.jpg']);
    assert.notEqual(first.result.v2212OriginalDraftHash, second.result.v2212OriginalDraftHash);
    assert(second.result.v2212VerifiedFiles.every(proof => proof.sourceHash === second.result.v2212OriginalDraftHash));
    start = emitted.length;
    const originControls = await check(draft([
        image('Foreign.jpg', 'en.wikipedia.org'), image('Local_only.jpg'),
        image('Local_only.jpg', 'pt.wikipedia.org'), image('Broken.jpg'), image('Example_0.jpg')
    ]));
    assert.equal(originControls.edits.length, 2);
    assert(!emitted.slice(start).some(query => query.titles.includes('Foreign')));
    const badUrl = await check(draft([image('Broken.jpg')]));
    assert.equal(badUrl.edits.length, 0);
    refusePortals = true;
    globalThis.syntheticClearProofCache();
    const independentFile = await check(draft([image('Independent.jpg')]));
    assert.equal(independentFile.edits.length, 1);
    assert.deepEqual(independentFile.result.v2212PortalAvailability.exists, []);
    cancelled = true;
    await assert.rejects(check(text), /Cancelled/);
    console.log(JSON.stringify({ suite: 'destination-preflight', distribution: complete ? 'complete' : 'split',
        checkedFiles: first.edits.length, wikipediaWrites: 0 }));
})().catch(error => { console.error(error); process.exitCode = 1; });
