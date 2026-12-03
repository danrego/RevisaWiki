'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { createHash } = require('node:crypto');
const { patchCore, patchFactory } = require('../src/v2_23_9_integrated/performance.cjs');

const root = path.resolve(__dirname, '..');
const base = path.join(root, 'dist', '2.23.8');
const candidates = process.argv.slice(2);
const sha = text => createHash('sha256').update(text).digest('hex');

function loadCore(file, source) {
    const slot = Symbol.for('RevisaWiki verified test readers');
    const names = ['v24SyntaxContext', 'v220CitationKeyOwner', 'v2217ProjectionKey', 'v2217Previous_v219ReferenceIdentityQuarantine'];
    const anchor = 'function v24SyntaxContext(';
    assert.equal(source.split(anchor).length, 2);
    const fresh = new Module(file, module);
    fresh.filename = file;
    fresh.paths = Module._nodeModulePaths(path.dirname(file));
    fresh._compile(source.replace(anchor, () =>
        'globalThis[Symbol.for("RevisaWiki verified test readers")]={' + names.join(',') + '};' + anchor), file);
    const test = globalThis[slot];
    delete globalThis[slot];
    return { api: fresh.exports, test };
}

function installed(directory, suffix = '') {
    const { version } = require(path.join(directory, 'MANIFESTO_RUNTIME.json'));
    const file = path.join(directory, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js');
    return loadCore(file, fs.readFileSync(file, 'utf8'));
}

function patchStock() {
    const core = path.join(base, 'RevisaWiki_v2_23_8.js');
    const rules = path.join(base, 'RevisaWiki_v2_23_8_regras.js');
    const stock = require(rules).factory.toString();
    const factory = patchFactory(stock);
    const alternate = new Module(rules, module);
    alternate.filename = rules;
    alternate.paths = Module._nodeModulePaths(base);
    alternate._compile(fs.readFileSync(rules, 'utf8').replace(stock, () => factory), rules);
    alternate.loaded = true;
    const oldCache = require.cache[rules];
    try {
        require.cache[rules] = alternate;
        delete require.cache[path.join(base, 'RevisaWiki_v2_23_8_dados.js')];
        delete require.cache[path.join(base, 'RevisaWiki_v2_23_8_catalogo.js')];
        return loadCore(core, patchCore(fs.readFileSync(core, 'utf8')).replace(sha(stock), sha(factory)));
    } finally {
        require.cache[rules] = oldCache;
    }
}

const stock = installed(base);
const candidate = candidates.length ? installed(path.resolve(candidates[0]), candidates[1] ?? '') : patchStock();
const cfg = (api, overrides = {}) => api.v210SerializableOptions(api.pageContextOptions({
    ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo de revisão',
    contentModel: 'wikitext', sectionOnly: false, autoPreview: false, registryDoiCheck: false, ...overrides,
}));
const adjust = (api, source, overrides) => api.calculate({
    kind: 'adjust', source, originalSource: source, options: cfg(api, overrides),
});
function evidence(result) {
    return { text: result.text, changes: result.changes, preservation: result.preservation,
        count: result.retainedAdjustments.count, bytes: Buffer.byteLength(result.text),
        accepted: result.localCompositionSafety.accepted };
}

const cite = '{{Citation|title=Exemplo|newspaper=Gazeta fictícia|website=Nome do sítio|url=https://example.invalid/}}';
const collector = '\n\n{{Referências}}\n';
const table = '{| class="wikitable"\n! Título !! Fonte\n' + Array.from({ length: 80 }, (_, row) =>
    '|-\n| [[Região de teste|Linha ' + row + ']] || <ref name="a' + row + '">' + cite + '</ref>',
).join('\n') + '\n|}\n';
const ownerRead = (engine, source, at) => engine.test.v220CitationKeyOwner(source, source, { start: at, end: at + cite.length }, []);
let checkedCells = 0;
for (const source of [table, table.replace('|| <ref', '|| style="color: red" | <ref'),
    'Fora da tabela <ref>' + cite + '</ref>\n' + table,
    table.replaceAll('\n|}', '\n| {| class="wikitable"\n| ' + cite + '\n|}\n|}'),
    table.replace('|| <ref', '|| [[Capítulo|<ref').replace('</ref>', '</ref>]]')]) {
    for (const match of source.matchAll(/\{\{Citation/g)) {
        assert.equal(ownerRead(candidate, source, match.index), ownerRead(stock, source, match.index));
        checkedCells++;
    }
}

const rawIdentity = candidate.test.v2217Previous_v219ReferenceIdentityQuarantine;
const ambiguous = 'Texto<ref name="a&nbsp;b">A</ref><ref name="a&nbsp;b" />' + collector;
const expectedIdentity = stock.test.v2217Previous_v219ReferenceIdentityQuarantine(ambiguous, cfg(stock.api), false);
const copy = rawIdentity(ambiguous, cfg(candidate.api), false);
assert.deepEqual(copy, expectedIdentity);
assert(copy.ranges.length);
copy.ranges[0].start = -1;
copy.ranges.pop();
assert.deepEqual(rawIdentity(ambiguous, cfg(candidate.api), false), expectedIdentity);
for (const contentModel of ['wikitext', 'css', undefined]) {
    for (const force of [false, true]) {
        const options = { contentModel, pageTitle: 'Outro exemplo', sectionOnly: true };
        assert.deepEqual(rawIdentity(ambiguous, options, force),
            stock.test.v2217Previous_v219ReferenceIdentityQuarantine(ambiguous, options, force));
    }
}

const key = candidate.test.v2217ProjectionKey;
const opts = cfg(candidate.api);
assert.equal(opts.templatePageKind, undefined);
assert.equal(key(table, opts), key(table, { ...opts, templatePageKind: 'article' }));
assert.notEqual(key(table, opts), key(table, { ...opts, templatePageKind: 'documentation' }));
assert.notEqual(key(table, opts), key(table, { ...opts, sectionOnly: true }));
assert.notEqual(key(table, opts), key(table, { ...opts, references: false }));
assert.notEqual(key(table + ' ', opts), key(table, opts));

const fullContext = (input, offset) => candidate.api.v219IndexedSyntaxContext(input, offset);
const accepted = [
    '<ul><li>Primeiro<li>Último</ul>\n',
    '<ol><li>Primeiro<li>Último</ol>\n',
    '<p>Primeiro\n<p>Último</p>\n',
    '{{Começa caixa}}\n{{S-ttl|titulo=Exemplo}}\n|}\n',
    '[https://example.invalid/ "Título que termina em \'exemplo' + '{{' + '\'"}}' + ']\n',
];
for (const source of accepted) {
    assert.deepEqual(candidate.api.v24SyntaxScan(source).issues, [], source);
    assert.equal(candidate.api.v219SyntaxContextIndex(source)?.complete, true, source);
    assert.equal(adjust(candidate.api, source).text, source);
}
const rejected = ['<ul><li>Primeiro<div>Último</ul>', '<p>Primeiro<span><p>Último</p>',
    '{{Modelo|1=Começa caixa}}\n|}\n', '{{Começa caixa}}\n{{S-ttl|titulo=Exemplo}}\n',
    '<li>Primeiro', '<p>Primeiro', '[https://example.invalid/ "{{Exemplo|1=texto" e }}]'];
for (const source of rejected) {
    assert(candidate.api.v24SyntaxScan(source).issues.length, source);
    assert.equal(candidate.api.v219SyntaxContextIndex(source), null, source);
}

const large = Array.from({ length: 50000 }, (_, i) => i % 100 === 99 ? '[[X]]\n' : '[[X]] ').join('');
const complete = candidate.api.v219SyntaxContextIndex(large);
assert(complete?.complete && complete.events.length > 100000 && complete.weight < 25165824);
const testOffsets = Array.from({ length: 241 }, (_, i) => i * 6 * 79);
for (const at of testOffsets) {
    assert.deepEqual(fullContext(large, at).links, []);
    assert.deepEqual(fullContext(large, at + 2).links, [at]);
    assert.equal(fullContext(large, at + 1), null);
}
const malformed = large.slice(0, 12000) + '{{Modelo|1=Trecho não fechado\n' + large.slice(12000, 24000);
assert.equal(candidate.api.v219SyntaxContextIndex(malformed), null);
for (const at of [1600, 5100, 9200, 13000, 21500]) {
    assert.deepEqual(candidate.test.v24SyntaxContext(malformed, at), stock.test.v24SyntaxContext(malformed, at));
}
assert(candidate.api.parserCacheStatus().accountingConsistent);

const marker = 'Texto.<ref>{{Citar web|título=Documento|url=https://example.invalid/a}}\n';
const markerDate = '{{Ligação inactiva|data=novembro de 2026}}';
const refs = '</ref>' + collector;
assert(adjust(candidate.api, marker + markerDate + refs).text.includes('|datali=novembro de 2026'));
assert(!adjust(candidate.api, marker + '<nowiki>' + markerDate + '</nowiki>' + refs).text.includes('|datali='));
assert(!adjust(candidate.api, marker + '{{Ligação inativa|data=desconhecida}}' + refs).text.includes('|datali='));

const examples = [table + collector, 'Texto <ref>' + cite + '</ref>\n\n{{Ref-list}}',
    '== Cores ==\n{| class="wikitable"\n|- style="background:#aabbcc"\n| Esta # é texto\n|-\n| Outra linha\n|}\n',
    marker + markerDate + refs, marker + refs, ambiguous, '<nowiki>' + cite + '</nowiki>'];
for (const source of examples) {
    const before = adjust(stock.api, source);
    const after = adjust(candidate.api, source);
    if (!candidates.length) assert.deepEqual(evidence(after), evidence(before));
    else {
        assert.equal(after.localCompositionSafety.accepted, true);
        assert.deepEqual(after.preservation, []);
    }
}
console.log(JSON.stringify({ checkedCells, protectedInventory: 7, syntaxControls: accepted.length + rejected.length,
    indexedPositions: testOffsets.length * 3 + 5, comparisonControls: examples.length, wikipediaWrites: 0 }));
