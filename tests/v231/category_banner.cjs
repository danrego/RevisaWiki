'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const folder = path.resolve(process.argv[2]);
const suffix = process.argv[3] === 'complete' ? '_completo' : '';
const version = require(path.join(folder, 'MANIFESTO_RUNTIME.json')).version;
const api = require(path.join(folder, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js'));
const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo',
    portals: false, autoPreview: false, registryDoiCheck: false };
const notice = '{{Sem cat|data=novembro de 2026}}';
const article = "'''Exemplo''' é um verbete.\n";
const botany = '[[Categoria:Botânica|Chave original]]';
const botanyRow = { category: 'Botânica', sortkey: 'Chave original' };
const tracker = { category: '!Artigos_sem_categoria_desde_2026', hidden: true };
let checked = 0;

function mock(categories, pages = [{ title: 'Categoria:Botânica', ns: 14, pageid: 37 }]) {
    const calls = [];
    return { calls, cache: new Map(), async request(site, params, info) {
        calls.push(params);
        assert.equal(site, 'ptwiki');
        if (params.action === 'parse') {
            assert.equal(info.method, 'POST');
            assert.equal(params.title, 'Exemplo');
            if (categories === null) throw Error('Synthetic parse failure');
            return { parse: { title: 'Exemplo', categories, parsewarnings: [] } };
        }
        assert.equal(info.method, 'GET');
        assert.equal(params.action, 'query');
        assert.equal(params.prop, 'info|pageprops|templates');
        assert(!params.titles.includes('!Artigos'));
        if (pages === null) throw Error('Synthetic category lookup failure');
        return { query: { pages } };
    }};
}

function calculate(source, options) {
    const result = api.calculate({ kind: 'adjust', source, originalSource: source,
        options: api.v210SerializableOptions(options) });
    assert.equal(result.localCompositionSafety.accepted, true);
    assert.deepEqual(result.preservation, []);
    return result;
}

async function keep(source, categories, { options = {}, pages, noReads = false } = {}) {
    const service = mock(categories, pages);
    const prepared = await api.v222PrepareCategoryEvidence(source, { ...cfg, ...options }, service);
    const plan = api.v222InferencePlan(source, prepared);
    assert.equal(plan.text, source);
    assert.ok(!prepared.v231CategoryBannerProof);
    if (noReads) assert.equal(service.calls.length, 0);
    const candidate = calculate(source, prepared).text;
    assert.ok(candidate.includes('{{Sem cat') || !source.includes('{{Sem cat'), candidate);
    checked++;
}

(async () => {
    for (const banner of [notice, '{{sem categoria}}', '{{Semcategoria}}', '{{Semcat}}', '{{ Uncategorized }}',
        '{{Predefinição:Sem_cat|esconder=1}}', '{{Template:Sem categoria|data=1 de maio de 2025}}']) {
        const source = banner + '\n\n' + article + '\n' + botany + '\n';
        const service = mock([tracker, botanyRow]);
        const options = await api.v222PrepareCategoryEvidence(source, cfg, service);
        assert.deepEqual(service.calls.map(call => call.action), ['parse', 'query']);
        assert.equal(service.calls[0].text, source);
        assert.equal(options.v231CategoryBannerProof.category, 'Categoria:Botânica');
        const result = calculate(source, options);
        assert.equal(result.text, article + '\n' + botany + '\n');
        assert.equal(result.retainedAdjustments.count, 1);
        assert.equal(calculate(result.text, options).text, result.text);
        const withoutCategory = source.replace(botany, '');
        assert.equal(api.v222InferencePlan(withoutCategory, options).text, withoutCategory);
        assert.match(calculate(withoutCategory, options).text, /sem[ _]*cat|uncategorized/i);
        checked++;
    }
    const generated = notice + '\n\n' + article + '\n{{Nikkei 225}}\n';
    const generatedRow = { category: 'Empresas_listadas_no_índice_Nikkei_225' };
    const generatedPage = { title: 'Categoria:Empresas listadas no índice Nikkei 225', ns: 14, pageid: 15 };
    const generatedOptions = await api.v222PrepareCategoryEvidence(generated, cfg, mock([tracker, generatedRow], [generatedPage]));
    assert.equal(calculate(generated, generatedOptions).text, article + '\n{{Nikkei 225}}\n');
    checked++;

    const multiple = notice + '\n{{Semcategoria}}\n\n' + article + '\n' + botany + '\n';
    const multipleOptions = await api.v222PrepareCategoryEvidence(multiple, cfg, mock([tracker, botanyRow]));
    const multipleResult = calculate(multiple, multipleOptions);
    assert.equal(multipleResult.text, article + '\n' + botany + '\n');
    assert.equal(api.v222InferencePlan(multiple, multipleOptions).edits[0].count, 2);
    assert.ok(multipleResult.retainedAdjustments.count >= 1);
    checked++;

    await keep(notice + '\n\n' + article, [tracker]);
    await keep(notice + '\n\n' + article, [{ category: '!Artigos_sem_categoria_desde_1990', missing: true }]);
    await keep(notice + '\n\n' + article + '\n[[:Categoria:Botânica]]\n', [tracker]);
    for (const markup of ['<!--' + botany + '-->', '<nowiki>' + botany + '</nowiki>', '<pre>' + botany + '</pre>']) {
        await keep(notice + '\n\n' + article + '\n' + markup + '\n', [tracker]);
    }
    await keep(notice + '\n\n' + article + '\n' + botany + '\n', [tracker, { ...botanyRow, missing: true }]);
    await keep(notice + '\n\n' + article + '\n' + botany + '\n', [tracker, { ...botanyRow, hidden: true }]);
    await keep(notice + '\n\n' + article + '\n' + botany + '\n', [tracker, botanyRow], { pages: [
        { title: 'Categoria:Botânica', ns: 14, pageid: 37, templates: [{ title: 'Predefinição:Redirecionamento de categoria' }] },
    ] });
    await keep(notice + '\n\n' + article + '\n' + botany + '\n', [tracker, botanyRow], { pages: [
        { title: 'Categoria:Botânica', ns: 14, pageid: 37, redirect: true },
    ] });
    await keep(notice + '\n\n' + article + '\n' + botany + '\n', null);
    await keep(notice + '\n\n' + article + '\n' + botany + '\n', [tracker, botanyRow], { pages: null });
    for (const options of [{ sectionOnly: true }, { namespaceNumber: 1 }, { namespaceNumber: 2 },
        { categories: false }, { endMatter: false }, { pageRedirect: true }, { model: 'json' }]) {
        await keep(notice + '\n\n' + article + '\n' + botany + '\n', [tracker, botanyRow], { options, noReads: true });
    }
    for (const banner of ['<!--' + notice + '-->', '<nowiki>' + notice + '</nowiki>', '<ref>' + notice + '</ref>',
        '{{Exemplo|' + notice + '}}', '{{Sem categoria|esconder={{Formato|1}}}}', '{{Sem categoria|texto=Observação}}',
        '<div>' + notice + '</div>', '[[' + notice + ']]']) {
        await keep(banner + '\n\n' + article + '\n' + botany + '\n', [tracker, botanyRow], { noReads: true });
    }
    await keep('<!-- Comentário -->\n#REDIRECIONAMENTO [[Destino]]\n' + notice + '\n' + botany + '\n',
        [tracker, botanyRow], { noReads: true });

    const url = 'https://example.org/source';
    const statement = (property, id) => ({ rank: 'normal',
        mainsnak: { snaktype: 'value', property, datatype: 'wikibase-item',
            datavalue: { value: { id }, type: 'wikibase-entityid' } },
        references: [{ snaks: { P854: [{ snaktype: 'value', datatype: 'url',
            datavalue: { value: url, type: 'string' } }] } }],
    });
    const science = notice + '\n' + "'''Objeto''' é uma [[Anã branca]]." +
        '<ref>{{citar web|url=' + url + '|título=Classe}}</ref>\n\n{{Referências}}\n';
    const scientificRead = rows => ({
        cache: new Map(),
        async request(site, params) {
            if (params.action === 'parse') return { parse: { title: 'Exemplo', categories: rows, parsewarnings: [] } };
            if (params.action === 'wbgetentities') return { entities: {
                Q111: { id: 'Q111', lastrevid: 99, labels: { pt: { value: 'Objeto' } },
                    claims: { P31: [statement('P31', 'Q222')] }, sitelinks: { ptwiki: { title: 'Exemplo' } } },
                Q222: { id: 'Q222', lastrevid: 101, claims: {}, sitelinks: { ptwiki: { title: 'Anã branca' } } },
            }};
            if (params.prop === 'pageprops') return { query: { pages: [
                { title: 'Exemplo', ns: 0, pageid: 1, pageprops: { wikibase_item: 'Q111' } },
                { title: 'Anã branca', ns: 0, pageid: 2, pageprops: { wikibase_item: 'Q222' } },
            ]}};
            assert.equal(params.prop, 'pageprops|revisions|categories');
            return { query: { pages: [{ title: 'Categoria:Anãs brancas', ns: 14, pageid: 3,
                revisions: [{ revid: 123, slots: { main: { contentmodel: 'wikitext', content: 'Esta categoria contém páginas sobre [[Anã branca]].' } } }],
                categories: [],
            }] }};
        },
    });
    const inference = await api.v222PrepareCategoryEvidence(science, cfg, scientificRead([tracker]));
    assert.ok(inference.v222CategoryProofs?.length);
    const sameClick = calculate(science, inference);
    assert.ok(sameClick.text.includes('[[Categoria:Anãs brancas]]'), sameClick.text);
    assert.ok(!sameClick.text.includes(notice));
    assert.equal(api.v222InferencePlan(science, inference).edits[0].count, 2);
    assert.ok(sameClick.retainedAdjustments.count >= 2);
    const withUnrelatedTracker = await api.v222PrepareCategoryEvidence(science, cfg,
        scientificRead([tracker, { category: '!Outra_manutenção', hidden: true }]));
    assert.ok(!withUnrelatedTracker.v222CategoryProofs?.length);
    assert.ok(calculate(science, withUnrelatedTracker).text.includes(notice));
    checked += 2;

    console.log(JSON.stringify({ version: api.version, bundle: suffix ? 'complete' : 'core', checked, wikipediaWrites: 0 }));
})().catch(error => { console.error(error); process.exitCode = 1; });
