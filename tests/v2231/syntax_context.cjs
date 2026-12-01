'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const dist = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.1'));
const mode = process.argv[3] || 'core';
const suffix = mode === 'complete' ? '_completo' : '';
const previous = path.resolve(__dirname, '../../dist/2.23.0/RevisaWiki_v2_23_0' + suffix + '.js');
const { version } = require(path.join(dist, 'MANIFESTO_RUNTIME.json'));
const current = path.join(dist, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js');
const methods = ['v24SyntaxContext', 'v219LegacyBraceStructure', 'v219LegacySyntaxProtected',
    'v262SyntaxQuotationScopes', 'v219WholeQuotedCodeRanges', 'scanProtectedView', 'maskProtected'];
globalThis.__rwSyntaxProof = { scans: 0 };

function load(filename, measure = false) {
    let source = fs.readFileSync(filename, 'utf8');
    const declarations = methods.concat(measure
        ? ['prefixSources:()=>v2231PrefixContexts.size', 'prefixBytes:()=>A.syntaxPrefixContexts']
        : []);
    const api = 'const api={';
    assert.equal(source.split(api).length, 2);
    source = source.replace(api, api + declarations.join(',') + ',');
    if (measure) {
        const marker = 'function v2231ReadPrefixContext(';
        assert.equal(source.split(marker).length, 2);
        source = source.replace(/function v2231ReadPrefixContext\(([^)]+)\)\{/, (_, args) =>
            'function v2231ReadPrefixContext(' + args + '){globalThis.__rwSyntaxProof.scans++;');
    }
    const instance = new Module(filename, module);
    instance.filename = filename;
    instance.paths = Module._nodeModulePaths(path.dirname(filename));
    instance._compile(source, filename);
    return instance.exports;
}

const old = load(previous);
const modern = load(current, true);
assert.equal(modern.version, version);

const pieces = [
    'Recepção em Qujing. 語 🧪\n', '[[Ligação|rótulo]]', '{{Interna|x={{Teste|a}}|r={{{1|v}}}}}',
    '\n{| class="wikitable"\n|+ Medidas\n! Componente !! Massa\n|-\n| style="width:3em" | A || 4 kg\n|}\n',
    '\r\n  Uma linha vazia de código.\r\n', '<ref group="nota" name="fonte">“Explicação”</ref>',
    '<ref name="nome com aspas" />', '<ref name="x>y">Lago</ref>',
    '[https://example.org/?a=1&b=2 título]', '[[Ficheiro:Exemplo.svg|miniatura|Vista [[local]] com <ref>Fonte</ref>]]',
    '“Texto citado com {{exemplo}}”', '<span title="valor">Letras</span>', '<small>Nota</small>',
    '<!-- texto {{literal|x}} [[link]] -->', '<math>x={1}</math>', '<gallery>marcador\nFicheiro:Exemplo.jpg|vista</gallery>',
    '<nowiki>{{demonstração]]</nowiki>', "Texto ''com [[ênfase]]'' e '''negrito'''.", '\n|} }}} ]]\n',
    '{{SemFim|x=', '<ref name="aberto"> Ainda ', '\n~~~html\n<code>literal</code>\n~~~\n', '<a>Texto</a></a>',
    '[[[ [https: x] </ref> <', '«aspas sem fim ', ' [\u2028{{cruzado\n', '\t{|\r\n! Grande\n',
    '{{Começa caixa}}\n{{S-end}}\n',
    '\uFEFF «\u00a0{{A}}\n{{B}}\u202f»\u2028 ',
    "\t''{{A}}\r\n{{B}}''\u00a0\n",
];
let seed = 641043;
function next(cap) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed % cap;
}
let scanned = 0;
let contexts = 0;
function compareReaders(source) {
    for (const method of ['v219LegacyBraceStructure', 'v219LegacySyntaxProtected',
        'v262SyntaxQuotationScopes', 'v24SyntaxScan', 'v219WholeQuotedCodeRanges', 'scanProtectedView']) {
        const current = modern[method](source);
        if (method === 'v262SyntaxQuotationScopes' && Object.hasOwn(current, 'locators')) {
            assert.deepEqual(current.locators, []);
            delete current.locators;
        }
        assert.deepEqual(current, old[method](source), method);
        scanned++;
    }
    const masked = api => {
        const warnings = [];
        const result = api.maskProtected(source, warning => warnings.push(warning));
        return { text: result.text, unclosed: result.unclosed, restored: result.restore(result.text), warnings };
    };
    assert.deepEqual(masked(modern), masked(old), 'Literal protection and restoration');
    scanned++;
}

function compare(source, at) {
    assert.deepEqual(modern.v24SyntaxContext(source, at), old.v24SyntaxContext(source, at),
        'Context differs at offset ' + at);
    contexts++;
}

for (const piece of pieces) {
    compareReaders(piece);
    for (let offset = 0; offset <= piece.length; offset++) compare(piece, offset);
}
for (let index = 0; index < 240; index++) {
    let mixed = '';
    for (let segment = 0; segment < 8; segment++) mixed += pieces[next(pieces.length)];
    compareReaders(mixed);
    for (let position = 0; position < 12; position++) compare(mixed, next(mixed.length + 1));
}

const padding = 'Uma linha de texto simples, com acentos e sinais.\n'.repeat(178);
const incomplete = padding + '{{Rascunho|1=<span>Deixar intacto';
const inside = incomplete.indexOf('Deixar');
assert.equal(modern.v219IndexedSyntaxContext(incomplete, inside), null);
const first = modern.v24SyntaxContext(incomplete, inside);
const afterFirst = globalThis.__rwSyntaxProof.scans;
first.templates[0].start = 0;
first.html[0].attrs = 'changed';
first.tables.push(1);
first.links.push(2);
first.external.push(3);
compare(incomplete, inside);
assert.equal(globalThis.__rwSyntaxProof.scans, afterFirst, 'One scan per source and offset');

const samePrefix = incomplete.slice(0, inside) + 'A fonte termina aqui';
compare(samePrefix, inside);
assert.equal(globalThis.__rwSyntaxProof.scans, afterFirst, 'Reuse a byte-for-byte identical prefix');
const different = incomplete.replace('<span>', '<small>');
compare(different, inside);
assert.equal(globalThis.__rwSyntaxProof.scans, afterFirst + 1, 'A changed prefix uses its own scan');
assert.notDeepEqual(modern.v24SyntaxContext(different, inside), modern.v24SyntaxContext(incomplete, inside));

for (const piece of pieces) {
    const source = padding + piece + '\n{{Truncado|';
    compareReaders(source);
    for (let offset = padding.length - 1; offset <= source.length; offset++) compare(source, offset);
    for (const offset of [-2, 0, 0.5, source.length + 4]) compare(source, offset);
    assert(modern.prefixSources() <= 8);
    assert(modern.prefixBytes() <= 8388608);
}
compare(incomplete, inside);
console.log(JSON.stringify({ mode, scanned, contexts, prefixCache: true }));
