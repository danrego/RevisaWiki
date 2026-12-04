'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.1');
const file = path.join(runtime, 'RevisaWiki_v2_4_1.js');
const script = fs.readFileSync(file, 'utf8');
const scope = new Module(file, module);
scope.filename = file;
scope.paths = Module._nodeModulePaths(runtime);
// Exercise the production collector in its factory and core closure while
// keeping the independent preview helper off the public API.
const anchor = /module\.exports=([A-Za-z_$][\w$]*);return(?=[;}])/g;
const endings = [...script.matchAll(anchor)];
assert.equal(endings.length, 1);
const receiver = /([A-Za-z_$][\w$]*)\.v241FinalizeNotes\(/.exec(script)?.[1];
assert.ok(receiver);
scope._compile(script.replace(anchor, (end, exported) =>
    exported + '.testFinalizeNotes=' + receiver + '.v241FinalizeNotes;' + end), file);
const api = scope.exports;
const finalize = api.testFinalizeNotes;
assert.equal(typeof finalize, 'function');

const pair = '{{Notas}}\n\n{{Referências}}';
const combined = '{{Notas e referências}}';
const introduction = 'Texto<ref name="a">Fonte.</ref>{{Nre|Nota.}}\n\n';
const base = introduction + pair + '\n\n{{Navbox|nome=Exemplo}}\n';
const prior = { text: base, changes: [{ label: 'Outro ajuste', count: 1 }], minorCheck: true };
let checks = 0;

async function project(source, {
    cfg = {}, section = null, model = 'wikitext', missing = '', taskGuard = () => {}
} = {}) {
    const result = { ...prior, text: source };
    const consulted = [];
    const task = { source: source + ' ', section, context: { model }, guard: taskGuard };
    const response = {
        text: '', parsewarnings: [], images: [], categories: [],
    };
    const adapter = {
        // Projection tests deliberately simulate the native proof path failing
        // before DOM comparison. The browser suite separately tests that proof.
        DOMParser: class { constructor() { throw new Error('Unavailable offline'); } },
        options: () => ({ namespaceNumber: 0, pageTitle: 'Exemplo', ...cfg }),
        matches: (value, draft) => value?.context === draft && Array.isArray(value.parsewarnings) &&
            Array.isArray(value.categories),
        parse: async (_, draft, categories) => {
            assert.equal(categories, true);
            consulted.push(draft);
            return { ...response, context: draft, ...(missing ? { [missing]: undefined } : {}) };
        },
    };
    const output = await finalize(task, result, adapter);
    assert.equal(output, result, 'Any failure of native proof preserves the already accepted result');
    return consulted;
}

async function run() {
    const accepted = [
        [base, base.replace(pair, combined)],
        [base.replace('{{Notas}}', '{{Notas|grupo=Nota}}'), base.replace(pair, combined)],
        [base.replace('{{Notas}}', '== Notas ==\n{{Referências|grupo=n|nível=0}}'),
            base.replace(pair, '{{Notas e referências|grupo=n}}')],
        [base.replace('{{Referências}}', '== Referências ==\n{{Referências|nível=0}}'), base.replace(pair, combined)],
        [base.replace('{{Notas}}', '== Notas ==\n\n{{Notas|nível=0}}'), base.replace(pair, combined)],
        [base.replace('{{Notas}}', '{{Referências|grupo=Nota|título=Notas}}'), base.replace(pair, combined)],
        [base.replace(pair, '== Notas ==\n{{NoteFoot}}\n\n== Referências ==\n{{Reflist}}'), base.replace(pair, combined)],
        [base.replace('{{Notas}}', '== Notas ==\n{{Reflist|group=note}}'), base.replace(pair, '{{Notas e referências|grupo=note}}')],
        ['<center>\n' + base, '<center>\n' + base.replace(pair, combined)],
        [base.replaceAll('\n', '\r\n'), base.replace(pair, combined).replaceAll('\n', '\r\n')],
    ];
    const bank = '\n<!-- definição inativa -->\n<ref name="a">{{Citar web|título=Fonte|url=https://example.test}}</ref>\n';
    accepted.push([base.replace('{{Referências}}', '{{Referências|Referências|refs=' + bank + '}}'),
        base.replace(pair, '{{Notas e referências|refs=' + bank + '}}')]);
    for (const [before, after] of accepted) {
        assert.deepEqual(await project(before), [before, after]);
        checks++;
    }

    const rejected = [
        base.replace(pair, '{{Referências}}\n\n{{Notas}}'),
        base.replace(pair, '{{Notas}}\n\n== Ver também ==\n\n{{Referências}}'),
        base.replace(pair, '{{Notas}}\n\n{{Referências|grupo=figuras}}\n\n{{Referências}}'),
        base.replace(pair, '{{Notas}}\n\n<!-- comentário autoral -->\n\n{{Referências}}'),
        base.replace('{{Referências}}', '{{Referências|col=2}}'),
        base.replace('{{Referências}}', '{{Referências|refs=a|refs=b}}'),
        base.replace(pair, combined),
        base + pair
    ];
    for (const before of rejected) {
        assert.deepEqual(await project(before), []);
        checks++;
    }
    for (const flag of ['autoPreview', 'references', 'headings', 'unifiedNotesReferences', 'automaticReferenceCollectorHeadings']) {
        assert.deepEqual(await project(base, { cfg: { [flag]: false } }), []);
        checks++;
    }
    const userDraft = { namespaceNumber: 2, pageTitle: 'Usuário:Exemplo/Testes', contentModel: 'wikitext' };
    assert.deepEqual(await project(base, { cfg: userDraft }), [base, base.replace(pair, combined)]);
    assert.deepEqual(await project(base, { cfg: { ...userDraft, pageTitle: 'Usuário:Exemplo/Testes.js' } }), []);
    assert.deepEqual(await project(base, { cfg: userDraft, model: 'javascript' }), []);
    assert.deepEqual(await project(base, { cfg: userDraft, section: '2' }), []);
    checks += 4;
    assert.deepEqual(await project(base, { section: '2' }), []);
    assert.deepEqual(await project(base, { missing: 'categories' }), [base]);
    assert.deepEqual(await project(base, { missing: 'parsewarnings' }), [base]);
    checks += 3;

    const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext',
        pageTitle: 'Exemplo', autoPreview: false, registryDoiCheck: false };
    const calculate = source => api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg }).text;
    const isolatedPair = introduction + pair + '\n';
    assert.doesNotMatch(calculate(isolatedPair + '\n=== Bibliografia ===\n* Um livro.\n'), /\{\{Notas e referências/);
    for (const suffix of ['', '\n== Bibliografia ==\n=== Livros ===\n* Um livro.\n',
        '\n{{Bacteriologia}}\n']) {
        assert.match(calculate(isolatedPair + suffix), /\{\{Notas e referências/);
        checks++;
    }
    checks++;
    console.log(JSON.stringify({ suite: 'notes-241', checks, status: 'passed' }));
}

run().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
