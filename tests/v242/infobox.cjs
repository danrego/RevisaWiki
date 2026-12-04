'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { portugueseFamilies } = require('../../src/v2_4_2/families.cjs');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.2');
const complete = process.argv[3] === 'complete';
const version = process.argv[4] || '2.4.2';
const stem = 'RevisaWiki_v' + version.replaceAll('.', '_');
const api = require(path.join(runtime, stem + (complete ? '_completo' : '') + '.js'));
const lead = "\n'''Exemplo''' é usado para testar a preservação.<ref name=\"fonte\">Fonte independente.</ref>\n\n<references />\n";
let checks = 0;

function apply(source, options = {}) {
    const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo',
        autoPreview: false, registryDoiCheck: false, ...options };
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
    assert.equal(result.localCompositionSafety.accepted, true);
    assert.deepEqual(result.preservation, []);
    return result.text;
}

function assertProjectedBoxPreserved(source, result) {
    const expected = api.v2221InfoboxRead(source);
    const start = result.indexOf('{{' + expected.title);
    assert(start >= 0, expected.title);
    const actual = api.v2221InfoboxRead(result.slice(start, result.indexOf('}}', start) + 2));
    const fields = box => box.fields.map(field => [field.key, field.value.trim()]);
    assert.equal(actual.title, expected.title);
    assert.deepEqual(fields(actual), fields(expected));
}

const photo = '[[Ficheiro:Example.jpg|250px|alt=Vista de um castelo|link=Exemplo]]';
const localized = '{{Infobox|título=Exemplo|imagem=' + photo + '|legenda=Castelo|rótulo1=Ano|dados1=2023}}';
const foreign = '{{Infobox|title=Exemplo|above=Resumo|image=' + photo + '|caption=Castelo|header1=Contexto|label2=Ano|data2=2023|below=Rodapé}}';

for (const [source, values] of [
    [localized, { título: 'Exemplo', imagem: photo.replace('|link=', '|ligação='), legenda: 'Castelo', rótulo1: 'Ano', dados1: '2023' }],
    [foreign, { cabeçalho: 'Exemplo', título: 'Resumo', imagem: photo.replace('|link=', '|ligação='), legenda: 'Castelo',
        tópico1: 'Contexto', rótulo2: 'Ano', dados2: '2023', rodapé: 'Rodapé' }],
    ['{{infobox|above=Exemplo}}', { título: 'Exemplo' }],
    ['{{Predefinição:Infobox|above=Exemplo}}', { título: 'Exemplo' }],
    ['{{Infobox|image=Example.jpg|imagem-tamanho=250px}}', { imagem: '[[Ficheiro:Example.jpg|250px]]' }],
    ['{{Infobox|above=Exemplo|image=Example.jpg|imagem2=Other.jpg|caption2=Segunda}}',
        { título: 'Exemplo', imagem: '[[Ficheiro:Example.jpg]]', imagem2: '[[Ficheiro:Other.jpg]]', legenda2: 'Segunda' }],
]) {
    const text = apply(source + lead);
    const box = api.v2221InfoboxRead(text.slice(0, text.indexOf('}}') + 2));
    assert.equal(box.title, 'Infocaixa');
    for (const [key, value] of Object.entries(values)) {
        assert.equal(box.fields.find(field => field.key === key)?.value.trim(), value, key);
    }
    assert.match(text, /<ref name="fonte">Fonte independente\.<\/ref>/);
    assert.match(text, /\{\{Referências\}\}/);
    assert.equal(apply(text), text);
    checks++;
}

assert.match(apply('== História ==\n' + localized, { sectionOnly: true }), /\{\{Infocaixa/);
assert.equal((apply(localized + '\n\n' + localized + lead).match(/\{\{Infocaixa/g) || []).length, 2);
assert.match(apply('{{Infocaixa|título=Exterior|dados1={{Infobox|child=yes|above=Interior|label1=Ano|data1=2023}}}}' + lead),
    /\|tópico1\s*= Interior\n\|rótulo2\s*= Ano\n\|dados2\s*= 2023/);
checks += 3;

for (const source of [
    '<nowiki>' + localized + '</nowiki>',
    '<!--' + localized + '-->',
    '<ref>' + localized.replace('|link=', '|ligação=') + '</ref>',
    '{{Infobox|above=Um|título=Outro}}',
    '{{Infobox|image=Example.jpg|imagem=Other.jpg}}',
    '{{Infobox|above=Exemplo|label72=Linha|data72=72}}',
]) {
    const text = apply(source + lead);
    if (source.startsWith('{{Infobox')) assertProjectedBoxPreserved(source, text);
    else assert.ok(text.includes(source), source);
    checks++;
}

const plannedFields = {
    'Infobox film': ['director', 'Ana', 'direção'],
    'Infobox television': ['network2', 'Canal', 'emissora2'],
    'Infobox airport': ['IATA', 'BOS', 'código_IATA'],
    'Infobox river': ['mouth', 'Mar', 'foz'],
    'Infobox station': ['platforms', '2', 'plataformas'],
    'Infobox rail line': ['operator', 'Empresa', 'operadora'],
    'Infobox bridge': ['crosses', 'Rio', 'cruza'],
    'Infobox building': ['floor_count', '12', 'número_andares'],
    'Infobox body of water': ['location', 'Atlântico', 'localização'],
    'Infobox island': ['country', 'Portugal', 'país'],
    'Infobox mountain': ['elevation_m', '1800', 'Altitude_n'],
};
for (const [family, [target]] of portugueseFamilies) {
    const [foreignKey, value, portugueseKey] = plannedFields[family];
    const name = family === 'Infobox bridge' ? 'bridge_name' : 'name';
    const source = '{{' + family + '|' + name + '=Exemplo|' + foreignKey + '=' + value + '}}';
    const text = apply(source + lead);
    const box = api.v2221InfoboxRead(text.slice(0, text.indexOf('}}') + 2));
    assert.equal(box.title, target);
    assert.equal(box.fields.find(field => field.key === portugueseKey)?.value.trim(), value);
    assert.match(text, /\{\{Referências\}\}/);
    const unknown = source.slice(0, -2) + '|unsupported_filled=Preservar}}';
    assertProjectedBoxPreserved(unknown, apply(unknown + lead));
    const table = '{| class="wikitable"\n|-\n| ' + source + '\n|}';
    assertProjectedBoxPreserved(source, apply(table + lead));
    checks += 3;
}
console.log(JSON.stringify({ suite: 'infobox-242', checks, mode: complete ? 'complete' : 'core', status: 'passed' }));
