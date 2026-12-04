'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const folder = path.resolve(process.argv[2] || 'dist/2.5');
const { version } = require(path.join(folder, 'MANIFESTO_RUNTIME.json'));
const complete = process.argv[3] === 'complete';
const file = 'RevisaWiki_v' + version.replaceAll('.', '_') + (complete ? '_completo' : '') + '.js';
const api = require(path.join(folder, file));
const baseline = require(path.resolve(__dirname, '../../dist/2.4.3/RevisaWiki_v2_4_3.js'));
const options = { ...api.defaults, pageTitle: 'Exemplo', namespaceNumber: 0, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
const control = '\n\nTexto de controle.<ref>Fonte neutra.</ref>\n\n<references />\n';

function adjust(text) {
    const source = text + control;
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options });
    assert(result.localCompositionSafety.accepted);
    assert.deepEqual(result.preservation, []);
    assert.match(result.text, /\{\{Referências(?:\||\}\})/u);
    return result.text;
}

const biography = (date, place) => "{{Info/Biografia|nome=Exemplo|nascimento_data=" +
    date + "|nascimento_local=" + place + "}}\n'''Exemplo''' (São Paulo, 2 de agosto de 1915) foi compositor.";
const paulista = '[[São Paulo (cidade)|São Paulo]]';
for (const date of ['setembro de 1915', '12/11/1924', 'data informada mas desconhecida']) {
    assert.match(adjust(biography(date, paulista)), /\(São Paulo, \[\[2 de agosto\]\] de \[\[1915\]\]\)/u);
}
assert(adjust(biography('agosto de 1915', paulista)).includes('(' + paulista + ', [[2 de agosto]] de [[1915]]'));
const chronology = "'''Exemplo''' (Lisboa, dezembro de 1915 – Porto, janeiro de 1915) foi compositor.";
assert(adjust(chronology).startsWith(chronology));

for (const args of ['100px|alt=Símbolo', 'frameless|alt=Símbolo', 'alt=Símbolo']) {
    const prose = 'Antes [[Ficheiro:Exemplo.png|' + args + ']] e depois.';
    assert(adjust(prose).startsWith(prose.replace('|frameless|', '|semmoldura|')));
}
for (const abbreviation of ['jan.', 'set.', 'ilust.', 'A.']) {
    const photo = '[[Ficheiro:Exemplo.png|miniatura|Festival em ' + abbreviation + ']]';
    assert(adjust(photo).startsWith(photo));
}
assert(adjust('[[Ficheiro:Exemplo.png|miniatura|Vista da cidade.]]')
    .startsWith('[[Ficheiro:Exemplo.png|miniatura|Vista da cidade]]'));

const grouped = api.historicalDateMarkup('A fundação ocorreu em 1.200 a.C. A fração era 1,25 a.C.',
    { ...options, markup: true });
assert.equal(grouped, 'A fundação ocorreu em {{AC|1200|x}} A fração era 1,25 a.C.');
const range = 'O intervalo vai de 900 a 850 a.C.';
assert.equal(api.historicalDateMarkup(range, {...options, markup: true}), range);

const sample = '{{Info/Revista|nome=Revista de exemplo|language<!-- nota -->=português}}';
assert(adjust(sample).includes('idioma<!-- nota -->=português'));
const competing = '{{Info/Revista|nome=Revista de exemplo|idioma=inglês|language<!-- nota -->=português}}';
assert(adjust(competing).includes('language<!-- nota -->=português'));
const comments = '{{Infobox VG|title=Exemplo|image=<!-- Sem imagem -->|developer=Estúdio}}';
const imported = api.v2221FocusedInfoboxPlan(comments + control, options).text;
assert.match(imported, /\{\{Info\/Jogo eletrônico\b/u);
assert.equal(imported.split('<!-- Sem imagem -->').length, 2);

const fields = source => api.v2221InfoboxRead(api.v2221FocusedInfoboxPlan(source, options).text).fields;
const native = [
    ['{{Info/Astronauta|nome=Exemplo|imagem=Exemplo.jpg|tamanho=230px}}',
        { imagem_tamanho: '230px' }],
    ['{{Info/Ponte|nome=Exemplo|imagem=Exemplo.jpg|tamanho_imagem=300px|mantida por=[[Local]]}}',
        { imagem_tamanho: '300px', mantida: '[[Local]]' }],
    ['{{Info/Hino|título=Exemplo|imagem_tamannho=200px|País=[[Portugal]]|prefixo=de|titulo_português=Exemplo}}',
        { imagem_tamanho: '200px', país: '[[Portugal]]', preposição: 'de', 'título_português': 'Exemplo' }],
    ['{{Info/Discografia de artista|artista=Exemplo|Remix=1|Coletâneas=08|Clipes=17|Demo=3|video=8}}',
        { remixes: '1', compilação: '08', videoclipes: '17', demos: '3', vídeo: '8' }],
    ['{{Info/Discografia de artista|artista=Exemplo|Remix=1|remixes=3|Demo=[[Disco]]|Clipes=A lista}}',
        { Remix: '1', remixes: '3', Demo: '[[Disco]]', Clipes: 'A lista' }],
];
for (const [source, expected] of native) {
    const actual = new Map(fields(source).map(field => [field.key, field.value.trim()]));
    for (const [key, value] of Object.entries(expected)) assert.equal(actual.get(key), value, key);
}


function* permutations(ids, at = 0) {
    if (at === ids.length) {
        yield ids;
        return;
    }
    for (let next = at; next < ids.length; next++) {
        [ids[at], ids[next]] = [ids[next], ids[at]];
        yield* permutations(ids, at + 1);
        [ids[at], ids[next]] = [ids[next], ids[at]];
    }
}
let orderControls = 0;
for (let length = 1; length <= 8; length++) {
    const left = Array.from({ length }, (_, i) => i);
    for (const right of permutations(left.slice())) {
        assert.deepEqual([...api.v2222CountLcs(left, right)], [...baseline.v2222CountLcs(left, right)]);
        orderControls++;
    }
}
for (const [left, right] of [[[1, 2, 1], [1, 1, 2]], [[1, 2], [1, 3]], [[1, 2, 3], [2, 3]], [[], []]]) {
    assert.deepEqual([...api.v2222CountLcs(left, right)], [...baseline.v2222CountLcs(left, right)]);
    orderControls++;
}
assert.equal(api.v2222CountLcs(Array(513).fill('x'), ['x']), null);

const lines = ['Texto.', '', '== Ligações externas ==', '',
    ...Array.from({ length: 8 }, (_, i) => '* [https://example.org/' + i + ' Ligação ' + i + ']'), '', ''];
const lineSource = index => lines.map((line, i) => line +
    (i === lines.length - 1 ? '' : index === -1 || index === i ? '\r\n' : '\n')).join('');
for (const source of [lines.join('\n'), lineSource(-1), lineSource(2), lineSource(7)]) {
    const start = source.indexOf('*');
    const end = source.lastIndexOf(']') + 1;
    for (const planner of [api.v2216LayoutColumns, api.v2221LayoutColumnsEdits]) {
        assert.deepEqual(planner(source, options).map(edit => [edit.start, edit.end]), [[start, end]]);
    }
}

console.log(JSON.stringify({ version, mode: complete ? 'complete' : 'split', orderControls, status: 'passed' }));
