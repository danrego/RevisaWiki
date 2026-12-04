'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.1');
const before = require('../../dist/2.4/RevisaWiki_v2_4.js');
const after = require(path.join(runtime, 'RevisaWiki_v2_4_1.js'));
const { factory } = require(path.join(runtime, 'RevisaWiki_v2_4_1_regras.js'));

// Instantiate a separate factory so the task readers can be exercised
// directly, with no test instrumentation in the distributable core.
const dependencies = new Proxy({
    ...after, root: globalThis, DEFAULTS: after.defaults, V222_CATALOG: after.v222Catalog()
}, { get: (target, key) => target[key] ?? (value => value) });
const rules = factory(dependencies);
const { v241TaskReadings, v241ReadMemo, v241ReadTranslation } = rules;
let checks = 0;
const check = (actual, expected, reason) => {
    assert.deepEqual(actual, expected, reason);
    checks++;
};
const task = read => v241TaskReadings(read, { kind: 'adjust' });

const values = { markup: true, pageTitle: 'Teste' };
let bindingReads = 0;
const binding = (source, cfg, all, topology) => {
    bindingReads++;
    return { source, calls: [[cfg.markup, all, topology]], hasCustom: Object.hasOwn(cfg, 'custom') };
};
const bind = (source, cfg, all = false, topology = false) => v241ReadMemo('bindings', binding, source, cfg, all, topology);
const first = task(function* () {
    const result = bind('rascunho', values);
    result.calls[0][0] = null;
    yield bind('rascunho', { ...values }).calls[0][0];
    yield bind('rascunho', values, true).calls[0][1];
    yield bind('rascunho', values, true, true).calls[0][2];
    yield bind('rascunho alterado', values).source;
    values.markup = false;
    yield bind('rascunho', values).calls[0][0];
    yield bind('rascunho', { ...values, custom: undefined }).hasCustom;
});
check(first.next().value, true, 'A returned result cannot mutate the memoized binding');
check(bindingReads, 1, 'An equivalent options object can reuse the same exact binding');
const second = task(function* () { yield bind('rascunho', values); });
check(second.next().value.calls[0][0], true);
check(bindingReads, 2, 'An interleaved independent task has its own readers');
second.return();
check([...first].map(x => x), [true, true, 'rascunho alterado', false, true]);
check(bindingReads, 7, 'Exact flags, source, option value and undefined presence distinguish bindings');
bind('rascunho', values);
bind('rascunho', values);
check(bindingReads, 9, 'A finished task leaves no active reader cache');

let guardedReads = 0;
const guarded = () => { guardedReads++; return 'original'; };
const guardedValues = [
    Object.create({ markup: false }),
    { get markup() { throw new Error('The cache must not invoke this property'); } },
    { markup: -0 }, { markup: NaN }, { markup: [] },
    { [Symbol('markup')]: true }, Object.defineProperty({}, 'markup', { value: true })
];
for (const cfg of guardedValues) {
    const run = task(function* () {
        yield v241ReadMemo('templates', guarded, 'literal', cfg);
        yield v241ReadMemo('templates', guarded, 'literal', cfg);
    });
    check([...run], ['original', 'original']);
}
check(guardedReads, guardedValues.length * 2, 'Non-scalar or custom options are read uncached');

let largeReads = 0;
const policyRead = (source, cfg) => { largeReads++; return cfg.v2221InfoboxCatalogJson.at(-1); };
const registry = 'x'.repeat(50_000);
check([...task(function* () {
    for (const suffix of ['a', 'a', 'b', 'a']) {
        yield v241ReadMemo('templates', policyRead, 'literal', { v2221InfoboxCatalogJson: registry + suffix });
    }
})], ['a', 'a', 'b', 'a']);
check(largeReads, 2, 'Large catalogue options are interned by exact value, without conflating revisions');

let translations = 0;
const profile = input => { translations++; return input === 'sem perfil' ? null : { input }; };
check([...task(function* () {
    for (const input of ['sem perfil', 'sem perfil', 'outro', 'outro']) yield v241ReadTranslation(profile, input);
})], [null, null, { input: 'outro' }, { input: 'outro' }]);
check(translations, 3, 'Only exact negative text lookups are shared');

const markers = [
    '[[Ficheiro:X.jpg|miniatura|<small>Legenda [[Ligação]]]]',
    '[[Ficheiro:X.jpg|miniatura|<small>Legenda [[Ligação]]',
    '[[Ficheiro:X.jpg|miniatura|<small>Legenda [[Ficheiro:Y.jpg|x|<sup>Y]]]]',
    '<center><gallery>\nX.jpg|<small>Legenda\n</gallery></center>',
    '<center><gallery>\nX.jpg|<small>Legenda\n<center><gallery>\nY.jpg|<sup>Y\n</gallery></center>',
    '<center><gallery>\nX.jpg|<small>Legenda\n</gallery></center>\n<center><gallery>\nY.jpg|Y\n',
    '<center><gallery>\nX.jpg|<small>Legenda\n</gallery></center>\r\n<center><gallery>\r\nY.jpg|Y\r\n</gallery></center>',
    '<center>\n<gallery mode="packed">\nX.jpg|Legenda\n</gallery>\n</center>',
    '{| class="wikitable"\n|<small>Legenda\n|}',
    '{| class="wikitable"\n|<small>Legenda\n{|\n|Interna\n|}\n|}',
    '<nowiki>{| class="wikitable"\n|<small>Legenda\n|}</nowiki>',
    '{{Info/Biografia|nome=<small>Exemplo}}',
    '<x+dx,y,f(x+dx,y)>',
    '<center><small>Legenda</small>',
];
for (const marker of markers) {
    const source = marker + '\n{{Coord|1|N|2|E|display=title}}\n[[Categoria:Exemplos]]\n';
    const scope = before.v2222CountReadContext(source);
    const tags = [...source.matchAll(/<([a-z]+)[^<>{}]*>/gi)]
        .map(m => ({ start: m.index, end: m.index + m[0].length, name: m[1], raw: m[0] }));
    for (const indexed of task(function* () {
        for (let at = 0; at <= source.length; at++) {
            // Include real contexts and probes at both sides of each close.
            // A candidate owner must end by at and strictly after the tag.
            const contexts = [scope.stateAt(at), ...tags.map(tag => ({
                templates: [], html: [tag], tables: [], links: [], external: []
            }))];
            for (const context of contexts) {
                const expected = before.v2222LayoutCountSealedHtml(source, scope.nodes, context, at);
                yield [rules.v2222LayoutCountSealedHtml(source, scope.nodes, context, at), expected];
            }
        }
    })) check(...indexed, 'Indexed literal owners preserve each original prefix decision');
}

console.log(JSON.stringify({ suite: 'performance-241', checks, status: 'passed' }));
