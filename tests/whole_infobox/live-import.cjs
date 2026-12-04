'use strict';

const assert = require('node:assert/strict');
const { approvedGenePages, createLiveInfoboxImport } = require('../../src/whole_infobox/live_import.cjs');
const { createLiveSpeciesProjector } = require('../../src/whole_infobox/live_species.cjs');

const original = '{{Infobox gene}}\n\nTexto privado do rascunho.';
const updated = '{{Infocaixa|título=Exemplo|dados1=Dado consultado}}';
const published = '{{Infobox_gene}}\n\nTexto público.';
const options = { namespaceNumber: 0, pageTitle: 'Xist' };
const hash = text => 'hash:' + text;
let comparison = true;
let ownership = false;
let query = { title: 'XIST', ns: 0, revisions: [{ revid: 42, slots: { main: { content: published } } }],
    langlinks: [{ lang: 'pt', title: 'Xist' }] };
const flow = createLiveInfoboxImport({
    genePages: approvedGenePages,
    projectGene: () => ({ text: updated, labels: {} }),
    species: { locate: () => null },
    compare: () => ({ ok: comparison, counts: { images: 1 } }),
    nodes: text => Array.from(text.matchAll(/\{\{Infobox[ _]gene(?:\|[^}]*)?\}\}/giu),
        item => ({ depth: 0, start: item.index, end: item.index + item[0].length })),
    read: () => ({ title: 'Infobox gene' }),
    inside: () => ownership,
    hash,
});
const requests = [];
const task = source => ({ source, section: null, guard() { if (this.cancelled) throw Error('Cancelled'); } });
const transport = {
    AbortController, setTimeout, clearTimeout,
    async fetch(endpoint, init) {
        const url = new URL(endpoint);
        const form = init.body || url.searchParams;
        const action = form.get('action');
        requests.push({ url, form, init });
        assert.equal(init.credentials, 'omit');
        assert.equal(init.redirect, 'error');
        assert.equal(url.searchParams.get('origin'), '*');
        if (action === 'query') assert.equal(form.get('titles'), 'XIST');
        else assert(!form.get('text').includes('Texto privado'), 'Only public input is sent for preview');
        const result = action === 'query' ? { query: { pages: [query] } } :
            action === 'expandtemplates' ? { expandtemplates: { wikitext: 'Dados de origem' } } :
            { parse: { text: '<table></table>' } };
        return { ok: true, async text() { return JSON.stringify(result); } };
    },
};
(async () => {
    const input = task(original);
    const proof = await flow.prepare(input, options, transport);
    assert.equal(proof?.text, updated);
    assert.equal(proof.revision, 42);
    assert.deepEqual(input.preflightRequests, []);
    assert.deepEqual(requests.map(r => r.form.get('action')), ['query', 'expandtemplates', 'parse', 'parse']);
    assert.equal(requests[1].form.get('text'), '{{Infobox_gene}}');
    assert.equal(requests[3].url.hostname, 'pt.wikipedia.org');
    const ctx = { ...options, vWholeLiveInfoboxProof: proof };
    assert.deepEqual(flow.plan(original, ctx), { start: 0, end: 16, text: updated, count: 1 });
    assert.equal(flow.plan(original.replace('Texto privado', 'Alterado'), ctx), null);
    assert.equal(flow.plan(original, { ...ctx, pageTitle: 'Outro título' }), null);
    assert.equal(flow.plan(original, options), null);

    for (const [source, config] of [
        [original, { ...options, autoPreview: false }],
        [original, { ...options, infoboxes: false }],
        [original, { ...options, v2221InfoboxSourceWiki: 'species' }],
        [original, { ...options, pageTitle: 'Outro gene' }],
        [original, { ...options, namespaceNumber: 2 }],
        ['{{Infobox gene|1=dado}}', options],
        [original + '\n{{Infobox_gene}}', options],
    ]) {
        const before = requests.length;
        assert.equal(await flow.prepare(task(source), config, transport), null);
        assert.equal(requests.length, before);
    }
    ownership = true;
    assert.equal(await flow.prepare(task(original), options, transport), null);
    ownership = false;
    comparison = false;
    assert.equal(await flow.prepare(task(original), options, transport), null);
    comparison = true;
    query = { ...query, langlinks: [{ lang: 'pt', title: 'Outro título' }] };
    assert.equal(await flow.prepare(task(original), options, transport), null);
    const cancellation = task(original);
    const cancelling = { ...transport, async fetch() {
        cancellation.cancelled = true;
        throw Error('Interrupted request');
    }};
    await assert.rejects(flow.prepare(cancellation, options, cancelling), /Cancelled/);
    assert.deepEqual(cancellation.preflightRequests, []);

    const scientificTitle = 'Hyla arborea';
    const taxonomy = "[[Image:Example.jpg|thumb|right|''Hyla arborea'']]\n\n" +
        "=={{int:Taxonavigation}}==\n{{Hyla}}\n\n=={{int:Name}}==\n" +
        "* ''Hyla arborea'' ({{a|Exemplo|Exemplo}}, 1758)";
    const taxonomyDraft = taxonomy + '\n\nTexto do rascunho.';
    const taxonomyOptions = {
        namespaceNumber: 0, pageTitle: scientificTitle, v2212OriginalDraftHash: hash(taxonomyDraft),
        vWholeLiveInfoboxProof: {
            kind: 'species', title: scientificTitle, target: scientificTitle, raw: taxonomy,
            revision: 42, draftHash: hash(taxonomyDraft), text: updated,
        },
    };
    const taxonomyFlow = createLiveInfoboxImport({
        genePages: [], species: createLiveSpeciesProjector(), hash,
    });
    const localized = taxonomyDraft.replace('Image:Example.jpg|thumb|right', 'Ficheiro:Example.jpg|miniatura|direita');
    assert.equal(taxonomyFlow.plan(localized, taxonomyOptions)?.text, updated);
    assert.equal(taxonomyFlow.plan(localized.replace('|direita|', '|esquerda|'), taxonomyOptions), null);
    assert.equal(taxonomyFlow.plan(localized.replace("|''Hyla arborea''", "|''Outra legenda''"), taxonomyOptions), null);
    console.log('Live import source binding, anonymous previews, and failure guards passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
