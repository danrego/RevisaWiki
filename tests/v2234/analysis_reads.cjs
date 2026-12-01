'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dist = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.4'));
const mode = process.argv[3] || 'core';
assert(['core', 'complete'].includes(mode));
const suffix = mode === 'complete' ? '_completo.js' : '.js';
const before = require(path.join(__dirname, '../../dist/2.23.3/RevisaWiki_v2_23_3' + suffix));
const { version } = require(path.join(dist, 'MANIFESTO_RUNTIME.json'));
assert(['2.23.4', '2.23.5', '2.23.6'].includes(version));
const after = require(path.join(dist, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix));
assert.equal(after.version, version);
const prefix = 'Parágrafo comum preservado integralmente.\n\n'.repeat(220);
const examples = [
    '',
    'Texto.<ref name="a">Fonte literal</ref> Mais texto.<ref name="a" />',
    '<references group="nota"><ref name="a">Primeira nota</ref><ref name="b">Segunda nota</ref></references>',
    '{{Referências|refs=<ref name="a">Fonte literal</ref>}}',
    '{{Referências|refs={{Lista simples|<ref name="a">Fonte literal</ref>}}}}',
    '{{Predefinição desconhecida|1=<ref name="a">Fonte literal</ref>}}',
    'Texto.<ref name="a"><nowiki><!-- preservado --></nowiki></ref> <nowiki><ref name="a" /></nowiki>',
    'Texto.<ref name="a" /> {{R|a|p=3}} {{Nre|texto=Nota literal|nome=primeira}}',
    '<!-- <ref>Comentário literal</ref> --><ref name="a">Fonte completa</ref>',
    '<math>y=x^2</math><pre><ref>Exemplo literal</ref></pre><ref>Fonte externa</ref>',
    '{{Incompleta|1=\n<ref name="a">Fonte literal</ref>',
    'Texto.<ref name="a"><ref name="b">Exemplo</ref>',
    'Texto.<ref name="a" group="x">Definição sem fecho',
    '"{{Exemplo|campo=texto}}", <ref name="incerto&#32;sufixo" />',
    '<nowiki><ref name="a" />',
];

let checks = 0;
for (const [id, example] of examples.entries()) {
    for (const text of [example, prefix + example, example + '\n\n' + prefix]) {
        const expected = before.v219NativeReferenceObserver(text);
        const recorded = after.v219NativeReferenceObserver(text);
        assert.deepEqual(recorded, expected, 'Native reference observer ' + id);
        for (const quarantine of [true, false, true]) {
            assert.deepEqual(after.v219QuotedTemplateRanges(text, quarantine),
                before.v219QuotedTemplateRanges(text, quarantine), 'Quotation mode ' + id);
            checks++;
        }
        for (const item of recorded.refs) {
            if (item.attrs) item.attrs.name = 'changed';
            if (item.renderer) item.renderer.group = 'alterado';
            if (item.close) item.close.raw = 'changed';
            if (item.container?.attrs) item.container.attrs.group = 'alterado';
        }
        for (const helper of recorded.helpers) {
            if (helper.calls[0]) helper.calls[0].group = 'alterado';
            if (helper.fields?.[0]) helper.fields[0].value = 'alterado';
        }
        recorded.refs.splice(0);
        recorded.shield.unclosed.push({ start: 0, end: 1 });
        assert.deepEqual(after.v219NativeReferenceObserver(text), expected, 'Isolated reader state ' + id);
        checks += 2;
    }
}

const bank = after.v219NativeReferenceObserver(prefix + examples[2]);
assert.equal(bank.refs[0].container, bank.refs[1].container);
assert.equal(Object.getPrototypeOf(bank.refs[0].attrs), null);
checks += 2;

const options = { ...after.defaults, pageTitle: 'Exemplo', namespaceNumber: 0, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false, moveNamedRefs: true };
const evidence = { ...options, titleEvidence: { records: [{ verified: true, title: 'Exemplo' }] } };
assert.equal(typeof after.v2217ProjectionKey(prefix, evidence), 'string');
const differentEvidence = { ...evidence, titleEvidence: { records: [{ verified: false, title: 'Exemplo' }] } };
assert.notEqual(after.v2217ProjectionKey(prefix, evidence), after.v2217ProjectionKey(prefix, differentEvidence));
assert.notEqual(after.v2217ProjectionKey(prefix, evidence), after.v2217ProjectionKey(prefix + '.', evidence));
const dynamic = { ...evidence, titleEvidence: new Map() };
assert.equal(after.v2217ProjectionKey(prefix, dynamic), null);
checks += 4;

const movement = 'Primeira frase.<ref name="a" /> Outra frase.<ref name="a">' +
    '{{Citar web|url=https://example.org/documento|título=Documento|língua=en}}</ref>\n\n{{Referências}}\n';
for (const moveNamedRefs of [true, false]) {
    const job = { kind: 'adjust', source: movement, originalSource: movement, options: { ...options, moveNamedRefs } };
    const expected = before.calculate(job);
    const result = after.calculate(job);
    assert.equal(result.text, expected.text);
    assert.equal(result.text.startsWith('Primeira frase.<ref name="a">'), moveNamedRefs);
    assert.equal(after.v219AutomaticResultSafety(movement, result).accepted, true);
    assert.equal(result.retainedAdjustments.count, expected.retainedAdjustments?.count ?? 0);
    assert.equal(result.retainedAdjustments.pending, false);
    checks += 5;
}

for (let n = 0; n < 25; n++) {
    const source = 'Parágrafo ' + n + '.\n' + prefix + '<ref name="exemplo">Fonte ' + n + '</ref>';
    assert.deepEqual(after.v219NativeReferenceObserver(source), before.v219NativeReferenceObserver(source));
    checks++;
}
assert.deepEqual(after.v219NativeReferenceObserver(prefix + examples[1]),
    before.v219NativeReferenceObserver(prefix + examples[1]));
checks++;

console.log(JSON.stringify({ version: after.version, mode, checks, wikipediaWrites: 0 }));
