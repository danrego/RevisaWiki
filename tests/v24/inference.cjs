'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const folder = path.resolve(process.argv[2]);
const { version } = JSON.parse(fs.readFileSync(path.join(folder, 'MANIFESTO_RUNTIME.json'), 'utf8'));
const suffix = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.join(folder, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js'));
const base = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo', autoPreview: false,
    registryDoiCheck: false, contentModel: 'wikitext' };
const url = 'https://example.org/same-source';
const notice = '{{Sem cat|data=novembro de 2026}}';
const tracker = { category: '!Artigos_sem_categoria_desde_2026', hidden: true };
const cs1 = { category: '!CS1_en-fontes_em_língua_(en)', hidden: true };
let checked = 0;

function calculate(source, options) {
    const { text, localCompositionSafety, preservation, retainedAdjustments } = api.calculate({
        kind: 'adjust', source, originalSource: source, options: api.v210SerializableOptions(options),
    });
    assert.equal(localCompositionSafety.accepted, true);
    assert.deepEqual(preservation, []);
    return { text, count: retainedAdjustments.count };
}

function page(title, ns, pageid, extra = {}) {
    return { title, ns, pageid, ...extra };
}

function revision(revid, content) {
    return [{ revid, slots: { main: { contentmodel: 'wikitext', content } } }];
}

function statement(property, id, data = {}) {
    return { rank: 'normal',
        mainsnak: { snaktype: 'value', property, datatype: 'wikibase-item',
            datavalue: { value: { id }, type: 'wikibase-entityid' } },
        references: [{ snaks: { P854: [{ snaktype: 'value', datatype: 'url',
            datavalue: { value: url, type: 'string' } }] } }], ...data,
    };
}

function entity(title, id, claims) {
    return { id, lastrevid: 1, labels: { pt: { value: title } },
        sitelinks: { ptwiki: { title } }, claims };
}

function categorySource(topic, options = {}) {
    return (options.notice ? notice + '\n' : '') + "'''Exemplo''' é um [[" + topic + ']].' +
        '<ref>{{cite web|url=' + url + '|title=Classe}}</ref>\n\n{{Referências}}\n' + (options.footer || '');
}

function categoryService(topic, title, pin, options = {}) {
    const target = 'Categoria:' + title;
    return { cache: new Map(), async request(site, params) {
        if (params.action === 'parse') return { parse: { title: 'Exemplo', categories: options.categories || [],
            parsewarnings: options.parsewarnings || [] } };
        if (params.action === 'wbgetentities') {
            assert.equal(site, 'wikidata');
            const row = statement('P31', 'Q2', options.claim || {});
            if (options.differentSource) row.references[0].snaks.P854[0].datavalue.value += '/other';
            return { entities: { Q1: entity('Exemplo', 'Q1', { P31: [row] }), Q2: entity(topic, 'Q2', {}) } };
        }
        if (params.prop === 'pageprops') return { query: { pages: [
            page('Exemplo', 0, 1, { pageprops: { wikibase_item: 'Q1' } }),
            page(topic, 0, 2, { pageprops: { wikibase_item: 'Q2' } }),
        ] }};
        if (params.prop === 'pageprops|revisions|categories') return { query: { pages: [
            page(target, 14, 3, { revisions: revision(pin, '[[Categoria:Outra categoria]]'), categories: [],
                ...(options.destination || {}) }),
        ] }};
        return { query: { pages: [] } };
    }};
}

async function classifications() {
    const rows = [
        ['Manto de gelo', 'Mantos de gelo', 35081218],
        ['Sistema dinâmico', 'Sistemas dinâmicos', 40526569],
        ['Tratado de livre-comércio', 'Tratados de livre-comércio', 59116434],
        ['Lago endorreico', 'Lagos endorreicos', 41452607],
        ['Lago salgado', 'Lagos salgados', 34907385],
        ['Reprodutor de mídia', 'Reprodutores de mídia', 46911653],
    ];
    for (const [topic, target, pin] of rows) {
        const cfg = { ...base, portals: false };
        const source = categorySource(topic, { notice: true });
        const prepared = await api.v222PrepareCategoryEvidence(source, cfg,
            categoryService(topic, target, pin, { categories: [tracker, cs1] }));
        assert.equal(prepared.v222CategoryProofs?.[0]?.targetCategory, 'Categoria:' + target, target);
        assert.ok(api.v222CorePrefix(source, prepared).steps.some(step => step.family === 'category-source'));
        assert.ok(api.v210SerializableOptions(prepared).v222CategoryProofs);
        const final = calculate(source, prepared);
        assert.ok(final.text.includes('[[Categoria:' + target + ']]'), final.text);
        assert.ok(!final.text.includes(notice), final.text);
        assert.match(final.text, /https:\/\/example\.org\/same-source/);
        assert.ok(final.count >= 2);
        assert.equal(calculate(final.text, prepared).text, final.text);
        checked++;
        for (const options of [{ differentSource: true }, { claim: { qualifiers: { P582: [{}] } } },
            { claim: { rank: 'deprecated' } }, { destination: { missing: true } },
            { destination: { pageprops: { hiddencat: '' } } }, { parsewarnings: ['warning'] },
            { categories: [{ category: 'Outra categoria temática' }] },
            { categories: [{ ...cs1, hidden: false }] }, { categories: [{ category: '!Oculta desconhecida', hidden: true }] },
            { categories: [{ category: 'Nascidos em 1992' }] }]) {
            const candidate = await api.v222PrepareCategoryEvidence(source, cfg, categoryService(topic, target, pin, options));
            assert.ok(!candidate.v222CategoryProofs?.length, JSON.stringify(options));
            assert.ok(!calculate(source, candidate).text.includes('[[' + 'Categoria:' + target + ']]'));
            checked++;
        }
        const stale = await api.v222PrepareCategoryEvidence(source, cfg, categoryService(topic, target, pin + 1));
        assert.ok(!stale.v222CategoryProofs?.length);
        const incomplete = source + '{{Predefinição incompleta\n';
        const malformed = await api.v222PrepareCategoryEvidence(incomplete, cfg, categoryService(topic, target, pin));
        assert.ok(!calculate(incomplete, malformed).text.includes('[[' + 'Categoria:' + target + ']]'));
        checked += 2;
    }
}

async function categoryRepairs() {
    const rows = [
        ['Aplicações de inteligêcia artificial', 'Aplicações de inteligência artificial'],
        ['Faculdades de direito do Brasil', 'Faculdades de direito no Brasil'],
        ['Sindicatos de empregadores dao Brasil', 'Sindicatos de empregadores do Brasil'],
        ['Banda desenhada do Brasil', 'Histórias em quadrinhos do Brasil', 56951562],
    ];
    const cfg = { ...base, portals: false };
    for (const [from, to, pin] of rows) {
        const original = '[[Categoria:' + from + '|Chave  original!]]';
        const baseSource = "'''Exemplo''' é um verbete.\n\n";
        const read = (overrides = {}) => ({ cache: new Map(), async request(_site, options) {
            assert.equal(options.action, 'query');
            const fromPage = pin ? page('Categoria:' + from, 14, 5,
                { revisions: revision(pin, '{{Redirecionamento de categoria|' + to + '}}'), ...overrides.from })
                : page('Categoria:' + from, 14, -1, { missing: true, ...overrides.from });
            return { query: { pages: [fromPage, page('Categoria:' + to, 14, 6, overrides.to)] } };
        }});
        const source = baseSource + original + '\n';
        const evidence = await api.v222PrepareCategoryEvidence(source, cfg, read());
        assert.deepEqual(api.v210SerializableOptions(evidence).v24TaxonomyEvidence?.repairs, [[from, to]]);
        const expected = baseSource + original.replace(from, to) + '\n';
        assert.equal(calculate(source, evidence).text, expected);
        assert.equal(calculate(expected, evidence).text, expected);
        for (const keep of ['<!-- ' + original + ' -->', '[[:Categoria:' + from + ']]',
            original + '\n[[Categoria:' + to + '|Outra chave]]', original + '\n' + original,
            '<nowiki>' + original + '</nowiki>', '{{Exemplo|' + original + '}}']) {
            const text = baseSource + keep + '\n';
            const evidence = await api.v222PrepareCategoryEvidence(text, cfg, read());
            assert.ok(!evidence.v24TaxonomyEvidence?.repairs?.length, keep);
            checked++;
        }
        for (const overrides of [{ from: { missing: false, revisions: revision(pin ? pin + 1 : 50, 'Nova página') } },
            { to: { redirect: true } }, { to: { missing: true } }, { to: { pageprops: { hiddencat: '' } } },
            { to: { templates: [{ title: 'Predefinição:Categoria contêiner' }] } }]) {
            const evidence = await api.v222PrepareCategoryEvidence(source, cfg, read(overrides));
            assert.ok(!evidence.v24TaxonomyEvidence?.repairs?.length);
            checked++;
        }
        checked++;
    }
}

function portalService(title, id, classes, options = {}) {
    return { cache: new Map(), async request(site, request) {
        if (request.action === 'wbgetentities') {
            assert.equal(site, 'wikidata');
            return { entities: { [id]: entity(options.sitelink || title, id, {
                P31: classes.map(value => statement('P31', value, options.typeData)),
                P17: (options.countries || ['Q148']).map(value => statement('P17', value, options.countryData)),
            }) } };
        }
        if (request.prop === 'pageprops') return { query: { pages: [page(title, 0, 1, { pageprops: { wikibase_item: id } })] } };
        if (request.prop === 'info') return { query: { pages: request.titles.split('|').map((value, index) =>
            page(value, 100, index + 1, options.missingPortal === value ? { missing: true } : {})) } };
        return { query: { pages: [] } };
    }};
}

async function portals() {
    for (const [title, box, id, classes, lead, expected] of [
        ['Universidade de Xiamen', 'Info/Universidade/Wikidata|qid=Q1153539', 'Q1153539',
            ['Q875538', 'Q98658352', 'Q16077796', 'Q43229'], 'é uma [[universidade]] da [[China]]', ['Educação', 'China']],
        ['Beifudi', 'Monumento|wikidata=Q852038', 'Q852038', ['Q839954'],
            '(北福地) é um [[sítio arqueológico]] situado na [[China]]', ['Arqueologia', 'China']],
        ['Foguete de ensaio', 'Info/Objeto/Wikidata', 'Q42', ['Q110055303'],
            'foi um [[veículo lançador]]', ['Exploração espacial']],
    ]) {
        const cfg = { ...base, pageTitle: title, categories: false };
        const source = '{{' + box + "}}\n'''" + title + "''' " + lead + '.\n';
        const service = portalService(title, id, classes);
        const evidence = await api.v222PrepareCategoryEvidence(source, cfg, service);
        assert.deepEqual(evidence.v24TaxonomyEvidence?.portal?.portals, expected);
        assert.deepEqual(api.v210SerializableOptions(evidence).v24TaxonomyEvidence, evidence.v24TaxonomyEvidence);
        const output = calculate(source, evidence);
        assert.ok(output.text.includes('{{Portal3|' + expected.join('|') + '}}'), output.text);
        const [boxTitle, field] = box.split('|');
        assert.ok(output.text.includes('{{' + boxTitle), output.text);
        if (field) assert.match(output.text, new RegExp(field.replace('=', '[ \\t]*=[ \\t]*')));
        const repeated = await api.v222PrepareCategoryEvidence(output.text, cfg, service);
        assert.equal(calculate(output.text, repeated).text, output.text);
        for (const options of [{ sitelink: 'Homônimo' }, { typeData: { qualifiers: { P580: [{}] } } }]) {
            const evidence = await api.v222PrepareCategoryEvidence(source, cfg, portalService(title, id, classes, options));
            assert.ok(!evidence.v24TaxonomyEvidence?.portal);
            checked++;
        }
        for (const changes of [{ ...cfg, sectionOnly: true }, { ...cfg, portals: false }, { ...cfg, namespaceNumber: 2 }]) {
            const evidence = await api.v222PrepareCategoryEvidence(source, changes, service);
            assert.ok(!evidence.v24TaxonomyEvidence);
            checked++;
        }
        const different = await api.v222PrepareCategoryEvidence(source, cfg, portalService(title, id, ['Q5']));
        assert.ok(!different.v24TaxonomyEvidence?.portal);
        const additionalTwo = '{{Info/Filme}}\n' + source;
        assert.ok(!(await api.v222PrepareCategoryEvidence(additionalTwo, cfg, service)).v24TaxonomyEvidence?.portal);
        checked += 3;
    }
    for (const [alias, target] of [['Computação', 'Tecnologias de informação'],
        ['Ciência da computação', 'Tecnologias de informação'], ['Transportes', 'Transporte']]) {
        assert.equal(api.v222InferencePortalIdentity(alias), target);
        const article = 'O assunto é específico.\n\n{{Portal3|' + alias + '}}\n{{Portal3|' + target + '}}\n';
        const plan = api.v2222LayoutPortalEdits(article, base);
        assert.ok(plan.some(edit => edit.text.includes('{{Portal3|' + alias + '}}')), JSON.stringify(plan));
        checked++;
    }
    assert.equal(api.v2212PortalFooterRole('{{Navecaixa|nome=Experimento|lista1=Janeiro}}'), 'navbox');
    assert.notEqual(api.v2212PortalFooterRole('{{Navecaixa|child=yes|lista1=Janeiro}}'), 'navbox');
    checked += 2;

    const archaeological = "{{Monumento|wikidata=Q852038}}\n[[Ficheiro:Localização.png|miniatura|Legenda]]\n" +
        "'''Beifudi''' (北福地) é um [[sítio arqueológico]] da [[China]].\n";
    const archaeologyOptions = { ...base, pageTitle: 'Beifudi', categories: false };
    const archaeologicalSource = archaeological + '\n[[Categoria:Sítios arqueológicos da China]]\n';
    const archaeologicalData = portalService('Beifudi', 'Q852038', ['Q10300916']);
    const archaeologicalProof = await api.v222PrepareCategoryEvidence(archaeologicalSource, archaeologyOptions, archaeologicalData);
    assert.deepEqual(archaeologicalProof.v24TaxonomyEvidence?.portal?.portals, ['Arqueologia', 'China']);
    assert.match(calculate(archaeologicalSource, archaeologicalProof).text, /\{\{Portal3\|Arqueologia\|China}}/);
    assert.ok(!(await api.v222PrepareCategoryEvidence(archaeological, archaeologyOptions, archaeologicalData)).v24TaxonomyEvidence);
    checked += 3;

    const military = '{{Info/Unidade militar\n|nome=Unidade de teste\n|país={{AUS}}\n' +
        '|ramo_unidade=Exército Australiano\n}}\n\n' +
        "'''Unidade de teste''' serviu no [[Exército Australiano]].\n";
    assert.ok(api.v2217PortalCandidates(military, base).includes('Austrália'));
    assert.ok(!api.v2217PortalCandidates(military.replace('{{AUS}}', '{{AUS}}, {{BRA}}'), base).includes('Austrália'));
    assert.ok(!api.v2217PortalCandidates(military.replace('|país=', '|unidade='), base).includes('Austrália'));
    assert.match(calculate(military, base).text, /\{\{AUS}}/);
    checked += 4;
}

(async () => {
    await classifications();
    await categoryRepairs();
    await portals();
    console.log(checked + ' verificações de categorias e portais (' + (suffix ? 'completo' : 'separado') + ')');
})().catch(error => { console.error(error); process.exitCode = 1; });
