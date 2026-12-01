'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { fixtures } = require('../v2222/count_soundness_properties.cjs');

const dir = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.3'));
const mode = process.argv[3] || 'core';
assert(['core', 'complete'].includes(mode));
const { version } = require(path.join(dir, 'MANIFESTO_RUNTIME.json'));
assert(['2.23.3', '2.23.4', '2.23.5', '2.23.6'].includes(version));
const api = require(path.join(dir, 'RevisaWiki_v' + version.replaceAll('.', '_') +
    (mode === 'complete' ? '_completo' : '') + '.js'));
assert.equal(api.version, version);
const cfg = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const checks = [];
function check(id, before, after, expected) {
    assert.equal(api.v2233RetainedComponents(before, after, cfg).count, expected, id);
    checks.push(id);
}
const padding = [
    '',
    'Texto que permanece.\n\n',
    '<nowiki>{{Reflist}} <ref name="literal" /></nowiki>\n<math>E=mc^2</math>\n\n',
    'Parágrafo preservado.\n\n'.repeat(4500),
];
for (const { id, before, after, expected } of fixtures()) {
    for (const [index, prefix] of padding.entries()) check(id + '/' + index, prefix + before, prefix + after, expected);
}
const fixed = 'Texto preservado.\n\n{{Portal3|Ciência}}\n[[Categoria:Ciência]]';
const large = 'Um parágrafo inteiro permanece idêntico.\n'.repeat(40500) + '\n';
check('near-two-megabytes-whitespace-only', large + fixed, large + fixed.replace('\n\n', '\n\n\n') + '\n', 2);
check('one-newline-only', 'Fim do texto.', 'Fim do texto.\n', 1);
check('multiple-fragments-of-one-gap', 'Duas\t \t  palavras.', 'Duas palavras.', 1);
check('separate-whitespace-gaps', 'Três  palavras\t\t juntas.', 'Três palavras juntas.', 2);
check('interdependent-raw-fragments-of-one-parameter', '{{Citar web|access-date=2026-01-01}}',
    '{{Citar web|acessodata=2026-01-01}}', 1);
const repeat = 1500;
const old = '{{Citar web|url=https://example.org|title=Documento|website=Fonte}}\n';
const next = '{{Citar web|url=https://example.org|título=Documento|obra=Fonte}}\n';
check('multiple-separate-parameters-on-many-identical-lines', old.repeat(repeat), next.repeat(repeat), repeat * 2);
check('multiple-separate-links-on-many-identical-lines', '[[A|A]] [[B|B]]\n'.repeat(repeat),
    '[[A]] [[B]]\n'.repeat(repeat), repeat * 2);

const source = 'Exemplos: [[A|A]] [[B|B]] [[C|C]].';
const expected = 'Exemplos: [[A]] [[B]] [[C]].';
const result = api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
assert.equal(result.text, expected);
assert.equal(api.v219AutomaticResultSafety(source, result).accepted, true);
assert.equal(result.retainedAdjustments.count, 3);
assert.equal(result.retainedAdjustments.pending, false);
assert.equal(result.retainedAdjustments.exact, true);
assert.equal(structuredClone(result).retainedAdjustments.count, 3);
checks.push('adjust-worker-message-already-counted');

const baseline = 'Exemplos: [[A|A]] [[B]] [[C]].';
const nextDraft = 'Exemplos: [[A]] [[B|B]] [[C]].';
const nextResult = api.calculate({ kind: 'adjust', source: nextDraft, originalSource: baseline, options: cfg });
assert.equal(nextResult.text, expected);
assert.equal(nextResult.retainedAdjustments.count, 1);
assert.equal(nextResult.retainedAdjustments.sourceHash, api.v2222FinalCountJob({
    kind: 'final-count', source: nextDraft, originalSource: nextDraft, options: cfg,
}).retainedAdjustments.sourceHash);
checks.push('count-belongs-to-current-draft');

const clean = api.calculate({ kind: 'adjust', source: expected, originalSource: expected, options: cfg });
assert.equal(clean.text, expected);
assert.equal(clean.retainedAdjustments.count, 0);
assert.equal(clean.retainedAdjustments.pending, false);
checks.push('unchanged-draft-counts-zero');

const checkpoint = '{{Cite journal|título=Documento}}\n\nTexto.\n';
const saved = api.calculate({ kind: 'adjust', source: checkpoint, originalSource: checkpoint,
    options: cfg, v2215Checkpoint: true });
assert.equal(saved.text, '{{Citar periódico|título=Documento}}\n\nTexto.\n');
assert.equal(saved.retainedAdjustments.count, 1);
assert.equal(saved.retainedAdjustments.pending, false);
checks.push('verified-checkpoint-already-counted');

console.log(JSON.stringify({ version: api.version, mode, checks: checks.length, wikipediaWrites: 0 }));
