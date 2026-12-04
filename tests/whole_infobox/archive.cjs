'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { normalizeProvedArchivePrimary } = require('../../src/whole_infobox/archive.cjs');

const stem = 'RevisaWiki_v2_4_3';
const runtime = path.resolve(process.argv[2]);
const url = 'https://example.org/article';
const archiveDay = '2025-01-09';
const archive = 'https://web.archive.org/web/20250109133551/' + url;
const english = '{{Cite web|url=' + url + '|title=Fonte de exemplo|archive-url=' + archive +
    '|archive-date=' + archiveDay + '|url-status=dead}}';
const native = english.replace('url-status=dead', 'urlmorta=sim');

for (const suffix of ['', '_completo']) {
    const api = require(path.join(runtime, stem + suffix + '.js'));
    const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo' };
    const context = { read: api.v2221InfoboxRead, plan: api.v2222CitationStatePlan,
        confirm: api.v2222CitationStateProof };
    const normalize = (value, options = cfg) => normalizeProvedArchivePrimary(value, options, context);
    assert.equal(normalize(english), native);
    assert.equal(normalize(native), native);
    assert.equal(normalize(english.replace('Cite web', 'Citar web')), native.replace('Cite web', 'Citar web'));
    const ordinary = '{{Cite web|url=' + url + '|title=Fonte}}';
    assert.equal(normalize(ordinary), ordinary);
    for (const unsafe of [
        english.replace(archiveDay, '2025-01-10'),
        english.replace('/20250109133551/', '/20250110133551/'),
        english.replace('url-status=dead', 'url-status=dead|urlmorta=não'),
        english.replace('url-status=dead', 'url-status=live'),
        english.replace('url-status=dead', 'urlmorta=sim').replace(archiveDay, '2025-01-10'),
        english.replace(archive, archive + '/different'),
    ]) assert.equal(normalize(unsafe), null, unsafe);
    assert.equal(normalize(english, { ...cfg, citationRepairs: false }), null);
    assert.equal(normalize(english, { ...cfg, multilingual: false }), null);
}

console.log(JSON.stringify({ archiveControls: 24, bundles: 2, wikipediaWrites: 0 }));
