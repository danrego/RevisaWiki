'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const folder = path.resolve(process.argv[2] || path.join(__dirname, '../dist/2.22.2.2'));
const bundle = process.argv[3] || 'core';
const file = path.join(folder, 'RevisaWiki_v2_22_2_2' + (bundle === 'complete' ? '_completo' : '') + '.js');
const api = require(file);
assert.equal(api.version, '2.22.2.2');
const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo',
    autoPreview: false, registryDoiCheck: false };

const cite = 'A primeira frase.<ref name="fonte">Publicação de exemplo.</ref> A segunda.<ref name="fonte" />';
const note = '{{Nota de rodapé|Uma nota com [[Exemplo|rótulo]].|nome=nota1}}';
const standard = '{{Notas}}\n\n{{Referências}}';
const columns = '{{Notas}}\n{{Referências|col=2}}';
const combined = '{{Notas e referências}}';
const references = '{{Referências}}';
const cases = [
    ['bare-pair', cite + note, standard, combined],
    ['pair-with-columns', cite + note, columns, combined],
    ['reversed-pair', cite + note, '{{Referências|col=2}}\n{{Notas}}', combined],
    ['named-native-note', cite + '<ref name="nota1" group="nota">Uma nota.</ref>', standard, combined],
    ['refn-note', cite + '{{Refn|group=nota|Uma nota.}}', columns, combined],
    ['verified-empty-separate', '{{Info/Assentamento|nome=Exemplo}}\n' + cite, columns, references],
    ['verified-empty-combined', '{{Info/Assentamento|nome=Exemplo}}\n' + cite, combined, references],
    ['blank-line-pair', cite + note, '{{Notas}}\r\n \r\n{{Referências}}', combined],
    ['heading-pair', cite + note, '== Notas ==\n{{Notas}}\n\n== Referências ==\n' + references, combined],
    ['gap-comment', cite + note, '{{Notas}}\n<!-- ordem editorial -->\n' + references, combined],
    ['explicit-group', cite + '{{Nota de rodapé|1=Uma nota.|grupo=nota|name=nota1}}', standard, combined],
    ['literal-protected-notation', cite + '<nowiki>' + note + '</nowiki>', standard, references],
    ['note-as-example', cite + '<!-- ' + note + ' -->', combined, references],
    ['already-canonical-with-notes', cite + note, combined, combined],
    ['isolated-columns', cite, '{{Referências|col=2}}', references],
    ['empty-group-without-reader-proof', cite + '{{Modelo não catalogado}}', columns, standard],
    ['opaque-combined', cite + '{{Modelo não catalogado}}', combined, combined],
    ['custom-collector', cite + note, '{{Notas}}\n{{Referências|estilo=color:red}}', '{{Notas}}\n\n{{Referências|estilo=color:red}}'],
    ['later-reference', cite + note, standard + '\n\nTardia.<ref>Outra fonte.</ref>', standard],
    ['later-opaque-template', cite + note, standard + '\n\n{{Modelo não catalogado}}', standard],
    ['linked-native-heading', cite + note + ' Consulte [[#Notas]].', standard, standard],
    ['bank-preservation', 'Primeira frase.<ref name="fonte" />' + note,
        '{{Notas}}\n{{Referências|refs=<ref name="fonte">Publicação de exemplo.</ref>}}',
        '{{Notas e referências|refs=<ref name="fonte">Publicação de exemplo.</ref>}}'],
    ['empty-with-bank', 'Primeira frase.<ref name="fonte" />',
        '{{Notas e referências|refs=<ref name="fonte">Publicação de exemplo.</ref>}}',
        '{{Referências|refs=<ref name="fonte">Publicação de exemplo.</ref>}}'],
    ['nonempty-group-without-default-citations', note, standard, standard],
    ['explicit-unsupported-collection', cite + note + '<ref group="outro">Outra nota.</ref>',
        standard + '\n\n<references group="outro" />', combined + '\n\n{{Referências|grupo=outro|nível=0}}'],
];
const rows = text => api.v2221ReferenceRows(text).map(row => row.raw).join('\n\n');
const calculate = source => api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
let checks = 0;
for (const [id, body, tail, expected] of cases) {
    const input = body + '\n\n' + tail + '\n';
    const plan = api.v2221ReferenceCollectorsPlan(input, cfg);
    assert(plan.text.startsWith(body), id + ' collector rewrite stays outside the article body');
    if (plan.edits.length) {
        assert(api.v2221ReferenceCollectorsProof(input, plan.text, plan, cfg), id);
        assert(!api.v2221ReferenceCollectorsProof(input, plan.text + 'X', plan, cfg), id);
        checks += 2;
    }
    const result = calculate(input);
    assert.equal(rows(result.text), expected, id + ' final collector structure');
    const calls = body.match(/<ref\b[^>]*(?:\/>|>[\s\S]*?<\/ref>)|\{\{(?:Nota de rodapé|Refn)\b[^{}]*\}\}/g) || [];
    for (const call of calls) assert(result.text.includes(call), id + ' unchanged note or reference call');
    assert.equal(calculate(result.text).text, result.text, id + ' repeat application');
    assert.deepEqual(api.preservationAudit(input, result.text, cfg), [], id);
    checks += 4 + calls.length;
    if (id === 'gap-comment') {
        assert(result.text.includes('<!-- ordem editorial -->'), id);
        checks++;
    }
}
for (const [id, options] of [
    ['discussion', { namespaceNumber: 1, discussionPage: true }],
    ['section-only', { sectionOnly: true }],
    ['collector-option-off', { unifiedNotesReferences: false }],
]) {
    assert.deepEqual(api.v2221ReferenceCollectorsPlan(cite + note + '\n\n' + standard,
        { ...cfg, ...options }).edits, [], id);
    checks++;
}
const report = { version: api.version, status: 'passed', bundle, cases: cases.length + 3, checks,
    runtimeSha256: createHash('sha256').update(fs.readFileSync(file)).digest('hex'), wikipediaWrites: 0 };
if (process.env.REVISAWIKI_TEST_RECEIPT) {
    fs.writeFileSync(process.env.REVISAWIKI_TEST_RECEIPT, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
}
console.log(JSON.stringify(report));
