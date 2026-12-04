'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const folder = path.resolve(process.argv[2]);
const suffix = process.argv[3] === 'complete' ? '_completo' : '';
const version = require(path.join(folder, 'MANIFESTO_RUNTIME.json')).version;
const api = require(path.join(folder, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js'));
const title = 'Exemplo';
const cfg = { ...api.defaults, namespaceNumber: 0, pageTitle: title, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
const url = 'https://example.org/registro';
const ref = '<ref>{{cite web|url=' + url + '|title=Fonte}}</ref>';
const categories = text => [...text.matchAll(/\[\[Categoria:([^|\]\n]+)(?:\|([^\]\n]*))?\]\]/g)].map(row => [row[1], row[2]]);
const portals = text => [...text.matchAll(/\{\{Portal3\|([^{}\n]+)\}\}/g)].flatMap(row => row[1].split('|'));
let count = 0;

function adjust(source, options = cfg) {
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options: api.v210SerializableOptions(options) });
    assert.equal(result.localCompositionSafety.accepted, true);
    assert.deepEqual(result.preservation, []);
    return result.text;
}

function fieldCases() {
    for (const [input, expected] of [
        ['[[Brasil|Reino Unido]]', []], ['[[França|Brasil]]', []], ['[[Gâmbia|Zâmbia]]', []], ['[[Brasília]]', []],
        ['[[Portugália]]', []], ['[[Georgia]]', []], ['[[Geórgia]]', ['Geórgia']], ['[[Granada]]', []],
        ['[[Congo]]', []], ['Congo', []], ['[[República do Congo]]', ['República do Congo']],
        ['[[República Democrática do Congo]]', ['República Democrática do Congo']],
        ['[[Brasil|Brazil]]', ['Brasil']], ['[[Estados Unidos|EUA]]', ['Estados Unidos']],
        ['[[França]], [[Brasil|Reino Unido]]', ['França']], ['[[França]], [[Brasil]]', ['França', 'Brasil']],
        ['Austália', ['Austrália']],
    ]) {
        assert.deepEqual(api.v2217CountryValues(input, true), expected, input);
        const source = '{{Info/Filme|nome=Exemplo|país=' + input + "}}\n'''Exemplo''' é um filme." + ref + '\n\n{{Referências}}\n';
        const output = adjust(source);
        assert.ok(portals(output).includes('Cinema'), input);
        for (const country of expected) if (['Brasil', 'França', 'Austrália', 'Estados Unidos'].includes(country)) {
            assert.ok(portals(output).includes(country), input);
        }
        assert.ok(output.includes('|título=Fonte'), input);
        count++;
    }
    for (const [flag, field] of [
        ['{{Flagicon|BRA}} [[Brasil|Reino Unido]]', '{{Flagicon|BRA}} [[Brasil|Reino Unido]]'],
        ['{{Flagicon|BRA}} [[Brasil|Brazil]]', '[[Brasil|Brazil]]'],
        ['{{Flagicon|BRA}} [[Reino Unido]]', '{{Flagicon|BRA}} [[Reino Unido]]'],
    ]) {
        const text = adjust('{{Info/Filme|nome=Exemplo|país=' + flag + "}}\n'''Exemplo''' é um filme." + ref + '\n');
        assert.equal(text.split('\n').find(line => /^\|país /.test(line))?.split('=')[1].trim(), field);
        count++;
    }
}

function entity(id, name, claims = {}, revision = 10) {
    return { id, lastrevid: revision, sitelinks: { ptwiki: { title: name } }, claims };
}

function item(property, id, qualifiers) {
    return { rank: 'normal', mainsnak: { snaktype: 'value', property, datatype: 'wikibase-item',
        datavalue: { type: 'wikibase-entityid', value: { id } } }, qualifiers,
    references: [{ snaks: { P854: [{ snaktype: 'value', datatype: 'url', datavalue: { type: 'string', value: url } }] } }] };
}

function page(title, ns, extra = {}) {
    return { title, ns, pageid: 33, ...extra };
}

function categoryBody(id, body) {
    return [{ revid: id, slots: { main: { contentmodel: 'wikitext', content: body } } }];
}

function mockedService({ parseRows = [], proof = true, qualified, leadCountry = 'Q148', subject = title,
    missingTarget = false, missingPreview = false, existingChild, destinationRevision } = {}) {
    const requests = [];
    return { requests, cache: new Map(), async request(site, params) {
        requests.push([site, params]);
        const names = (params.titles || '').split('|');
        if (params.action === 'parse') return missingPreview ? null : { parse: { title: subject, categories: parseRows, parsewarnings: [] } };
        if (params.action === 'wbgetentities') {
            const revision = proof && params.props.split('|').includes('info') ? 10 : undefined;
            const values = { Q1: entity('Exemplo', 'Q1'), Q2: entity('Lago endorreico', 'Q2') };
            values.Q1 = entity('Q1', subject, {
                P31: [item('P31', params.ids.includes('Q2') ? 'Q2' : 'Q3918'),
                    ...(qualified ? [item('P31', qualified.value, { [qualified.property]: [{}] })] : [])],
                P17: [item('P17', leadCountry)],
            });
            values.Q1.lastrevid = revision;
            values.Q2 = entity('Q2', 'Lago endorreico');
            return { entities: values };
        }
        if (params.prop === 'pageprops') return { query: { pages: names.map(name => page(name, 0, { pageprops: { wikibase_item: name === subject ? 'Q1' : 'Q2' } })) }};
        if (params.prop === 'pageprops|revisions|categories') return { query: { pages: names.map(name => page(name, 14, {
            categories: [], revisions: categoryBody(41452607, 'Contém artigos sobre [[Lago endorreico]].'),
        })) }};
        if (params.prop === 'categories') return { query: { pages: names.map(name => page(name, 14, {
            categories: name === existingChild ? [{ ns: 14, title: 'Categoria:Lagos endorreicos' }] : [],
        })) }};
        if (params.prop === 'info|pageprops|revisions|templates') return { query: { pages: names.map(name => page(name, 14,
            name === 'Categoria:Faculdades de direito do Brasil' || missingTarget ? { missing: true } : {
                revisions: categoryBody(destinationRevision || 12, name === 'Categoria:Revolução Francesa' ?
                    '{{Categoria com artigo|[[Revolução Francesa]]|extra=}}' : 'Categoria temática.'),
            })) }};
        return { query: { pages: names.map(name => page(name, name.startsWith('Portal:') ? 100 : 0)) }};
    }};
}

async function categoryCases() {
    const prefix = "<!--\n== exemplo protegido ==\n-->\n[[Ficheiro:Exemplo.jpg|miniatura|Exemplo]]\n";
    const article = "'''Exemplo''' é um [[Lago endorreico]]." + ref + '\n\n{{Referências}}\n';
    for (const [source, settings, expected] of [
        [article, {}, true],
        [prefix + article, {}, true],
        [article.replace('Lago endorreico]]', 'Lago endorreico|lago de drenagem aberta]]'), {}, false],
        [article, { proof: false }, false],
        [article, { parseRows: [{ category: '!CS1_neerlandês-fontes_em_língua_(nl)', hidden: true }] }, true],
        [article, { parseRows: [{ category: '!Manutenção desconhecida', hidden: true }] }, false],
        [article, { parseRows: [{ category: 'Lagos_endorreicos' }] }, false],
        [article, { parseRows: [{ category: 'Águas do mundo' }] }, true],
        [article, { parseRows: [{ category: 'Lagos de exemplo' }], existingChild: 'Categoria:Lagos de exemplo' }, false],
    ]) {
        const service = mockedService(settings);
        const prepared = await api.v222PrepareCategoryEvidence(source, { ...cfg, portals: false }, service);
        assert.equal(categories(adjust(source, prepared)).some(row => row[0] === 'Lagos endorreicos'), expected, source + JSON.stringify(settings));
        if (service.requests.some(([, request]) => request.action === 'wbgetentities')) {
            assert.ok(service.requests.find(([, request]) => request.action === 'wbgetentities')[1].props.split('|').includes('info'));
        }
        count++;
    }
    const wrong = '[[Categoria:Faculdades de direito do Brasil|ZZ]]';
    for (const [source, settings, corrected] of [
        [article + wrong, { parseRows: [] }, true],
        [article + '{{#se:1|[[Categoria:Faculdades de direito no Brasil|AA]]}}\n' + wrong,
            { parseRows: [{ category: 'Faculdades_de_direito_no_Brasil', sortkey: 'AA' }] }, false],
        [article + '{{#se:1|[[Categoria:Faculdades de direito no Brasil|AA]]}}\n' + wrong, { missingPreview: true }, false],
    ]) {
        const prepared = await api.v222PrepareCategoryEvidence(source, { ...cfg, portals: false }, mockedService(settings));
        const output = adjust(source, prepared);
        assert.equal(output.includes('[[Categoria:Faculdades de direito no Brasil|ZZ]]'), corrected);
        if (!corrected) assert.ok(output.includes(wrong));
        assert.ok(output.includes('|título=Fonte'));
        count++;
    }
    const subject = 'Revolução Francesa';
    const revolution = "{{Info/Evento histórico|nome=Revolução Francesa}}\nA '''Revolução Francesa''' foi um período de mudanças.\n";
    const nativeEvidence = await api.v222PrepareCategoryEvidence(revolution, { ...cfg, pageTitle: subject, portals: false }, mockedService({ subject }));
    assert.ok(categories(adjust(revolution, nativeEvidence)).some(([name, key]) => name === subject && key === ' '));
    count++;
    const writing = "{{Info/Sistema de escrita|nome=Exemplo}}\n'''Exemplo''' é uma escrita do tipo abugida." + ref + '\n\n';
    for (const [source, rows, revision, expected] of [
        [writing, [], 35151830, ['Abugidas', undefined]],
        [writing, [{ category: 'Abugidas' }], 35151830, null],
        [writing, [], 35151831, null],
        [writing + '[[Category:Abugida writing systems|Chave]]\n', [{ category: 'Abugida writing systems', missing: true }], 35151830, ['Abugidas', 'Chave']],
        [writing + '[[:Category:Abugida writing systems|Chave]]\n', [], 35151830, ['Abugidas', undefined]],
        [writing.replace('uma escrita do tipo abugida', 'um filme sobre abugida'), [], 35151830, null],
        [writing.replace('uma escrita do tipo abugida', 'um filme sobre abugida') + '[[Category:Abugida writing systems|Chave]]\n',
            [{ category: 'Abugida writing systems', missing: true }], 35151830, null],
    ]) {
        const options = await api.v222PrepareCategoryEvidence(source, { ...cfg, portals: false },
            mockedService({ parseRows: rows, destinationRevision: revision }));
        const output = adjust(source, options);
        assert.deepEqual(categories(output).find(row => row[0] === 'Abugidas') || null, expected, source);
        if (source.includes('[[:Category:')) assert.match(output, /\[\[:Categor(?:y|ia):Abugida writing systems\|Chave\]\]/u);
        assert.equal(adjust(output, options), output);
        count++;
    }
    for (const [box, definition, target, destinationRevision] of [
        ['Passaporte', 'um filme sobre um passaporte emitido na China', 'Passaportes', 35179820],
        ['Observatório', 'um filme sobre um observatório no Arizona', 'Observatórios astronômicos do Arizona', 50449674],
        ['Unidade geológica', 'um livro sobre uma formação geológica em Minas Gerais', 'Formações geológicas do Brasil', 63331052],
        ['Corpo de água', 'um filme sobre um lago na Bolívia', 'Lagos da Bolívia', 37126388],
    ]) {
        const source = '{{Info/' + box + "|nome=Exemplo|local=Arizona|tipo=formação geológica|país=Bolívia}}\n'''Exemplo''' é " +
            definition + '.' + ref + '\n';
        const prepared = await api.v222PrepareCategoryEvidence(source, { ...cfg, portals: false }, mockedService({ destinationRevision }));
        const output = adjust(source, prepared);
        assert.ok(!categories(output).some(row => row[0] === target), target);
        assert.ok(output.includes('|título=Fonte'), target);
        count++;
    }
}

async function portalCases() {
    for (const [box, definition, category, portal] of [
        ['Hino', 'um hino oficial', 'Hinos nacionais', 'Música'],
        ['Língua', 'uma língua falada na região', 'Línguas da Austrália', 'Linguística'],
        ['Missão diplomática', 'uma missão diplomática', 'Missões diplomáticas em Brasília', 'Relações internacionais'],
        ['Barragem', 'uma usina hidrelétrica', 'Usinas hidrelétricas de Minas Gerais', 'Energia'],
        ['Ponte', 'uma ponte ferroviária', 'Pontes ferroviárias de Portugal', 'Trens'],
        ['Farol', 'um farol', 'Faróis de Portugal', 'Náutico'],
        ['Evento meteorológico', 'um ciclone tropical', 'Ciclones tropicais de categoria 4', 'Ciclones tropicais'],
        ['Evento meteorológico', 'um tornado', 'Tornados nos Estados Unidos', 'Tornados'],
        ['Enxadrista', 'um enxadrista', 'Enxadristas da Argentina', 'Enxadrismo'],
        ['Torneio de tênis', 'um torneio de tênis', 'Torneios de tênis na Índia', 'Ténis'],
        ['Liga esportiva', 'uma liga de basquetebol', 'Ligas de basquetebol', 'Basquetebol'],
        ['Aeronave', 'um avião', 'Aeronaves da Cessna', 'Aviação'],
        ['Equipe de esporte eletrônico', 'uma equipe de esporte eletrônico', 'Equipes de esportes eletrônicos da China', 'Jogos eletrônicos'],
        ['Obra de arte', 'uma pintura', 'Pinturas de 1933', 'Arte'],
        ['Musical', 'um musical', 'Musicais da Broadway', 'Teatro'],
        ['Estrela', 'uma estrela', 'Estrelas de classe G', 'Astronomia'],
        ['Animangá', 'um mangá', 'Mangás de 2014', 'Animangá'],
        ['Bebida', 'uma bebida', 'Coquetéis com rum', 'Bebidas'],
    ]) {
        const source = '{{Info/' + box + '|nome=Exemplo}}\n' + "'''Exemplo''' é " + definition + '.\n\n[[Categoria:' + category + ']]\n';
        const exists = api.v2221FocusedPortalRequests(source, cfg);
        assert.ok(exists.includes(portal), box + ' ' + portal + ' returned ' + exists.join(', '));
        const text = adjust(source, { ...cfg, v2212PortalProofRequired: true,
            v2212PortalAvailability: { sourceHash: api.v222InferenceEmpty(source).sourceHash, exists } });
        assert.ok(portals(text).includes(portal), box + ' ' + portal + ' in ' + text);
        count++;
    }
    const text = "{{Info/Universidade/Wikidata|qid=Q1}}\nA '''Exemplo''' é uma universidade situada na [[China]]." + ref + '\n';
    for (const [source, rules, expected] of [
        [text, {}, ['Educação', 'China']],
        [text, { qualified: { value: 'Q3918', property: 'P580' } }, ['Educação', 'China']],
        [text, { qualified: { value: 'Q5', property: 'P580' } }, []],
        [text.replace('situada na [[China]]', 'especializada em estudos sobre a [[China]]'), {}, ['Educação']],
        [text.replace('situada na [[China]]', 'situada fora da [[China]]'), {}, ['Educação']],
        [text.replace('situada na [[China]]', 'em [[França]]'), {}, ['Educação']],
    ]) {
        const prepared = await api.v222PrepareCategoryEvidence(source, cfg, mockedService(rules));
        assert.deepEqual(portals(adjust(source, prepared)), expected, source + JSON.stringify(rules));
        count++;
    }
    const foil = "{{Info/Universidade|país=[[França]]}}\n'''Exemplo''' é uma universidade pública.\n[[Categoria:Universidades da China]]\n";
    assert.ok(!api.v2221FocusedPortalRequests(foil, cfg).includes('China'));
    const unrelated = "'''Exemplo''' é um filme.\n[[Categoria:Universidades da China]]\n";
    assert.ok(!api.v2221FocusedPortalRequests(unrelated, cfg).includes('Educação'));
    count += 2;
    const airport = "{{Distinguir|Outro aeroporto}}\n{{Info/Aeroporto/Wikidata}}\n'''Exemplo''' opera desde 2000.\n\n[[Categoria:Aeroportos do Japão]]\n";
    assert.deepEqual(api.v2221FocusedPortalRequests(airport, cfg), ['Aviação', 'Japão']);
    const pumping = "{{Info/Barragem|nome=Usina Elevatória}}\n'''Exemplo''' é uma estação de bombeamento.\n[[Categoria:Usinas hidrelétricas do estado de São Paulo]]\n";
    assert.ok(!api.v2221FocusedPortalRequests(pumping, cfg).includes('Energia'));
    const animated = "{{Info/Animangá/Cabeçalho|título=Exemplo}}\n{{Info/Animangá/Mangá|título=Exemplo}}\n{{Infobox animangá/OVA}}\n{{Info/Animangá/Rodapé}}\n'''Exemplo''' é um mangá.\n[[Categoria:Séries de manga]]\n";
    assert.ok(api.v2221FocusedPortalRequests(animated, cfg).includes('Animangá'));
    const satellite = "{{Info/Nave espacial|nome=Exemplo}}\n'''Exemplo''' foi um satélite artificial.\n[[Categoria:Missões espaciais encerradas]]\n";
    assert.ok(api.v2221FocusedPortalRequests(satellite, cfg).includes('Exploração espacial'));
    count += 4;
    assert.deepEqual(portals(adjust("'''Exemplo''' é um tratado.\n\n{{Portal3|UE|União Europeia|Comboios|Trens|Xadrez|Enxadrismo|Náutica|Náutico|Tênis|Ténis}}\n")),
        ['UE', 'Comboios', 'Xadrez', 'Náutica', 'Tênis']);
    count++;
}

(async () => {
    fieldCases();
    await categoryCases();
    await portalCases();
    process.stdout.write(JSON.stringify({ version, format: suffix ? 'complete' : 'split', classificationChecks: count }) + '\n');
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
