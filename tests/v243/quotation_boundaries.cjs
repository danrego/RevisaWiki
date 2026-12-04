'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.3');
const { version } = require(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
const bundle = 'RevisaWiki_v' + version.replaceAll('.', '_') +
    (process.argv[3] === 'complete' ? '_completo.js' : '.js');
const api = require(path.join(runtime, bundle));
const options = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext',
    pageTitle: 'Exemplo', autoPreview: false, registryDoiCheck: false };
const calculate = source => api.calculate({ kind: 'adjust', source, originalSource: source, options });

const quote = '„Palavras citadas“';
const samples = [
    ['reference', `Texto.<ref>Fonte. ${quote}.</ref>`],
    ['named reference and reuse', `Texto.<ref name="fonte">Fonte. ${quote}.</ref> Mais texto.<ref name="fonte" />`],
    ['citation title', `Texto.<ref>{{Citar livro|título=Fonte. ${quote}.}}</ref>`],
    ['external link label', `[https://example.org/fonte Fonte. ${quote}.]`],
    ['table cell', `{| class="wikitable"\n! scope="col" | Fonte !! scope="col" | Número\n|-\n| ${quote} || 123\n|}`],
    ['prose', `Texto. ${quote} Texto seguinte.`],
    ['literal quotation', `{{Citação|Fonte. ${quote}.}}`],
    ['literal markup inside quote', 'Texto.<ref>„{{Infobox|above=Exemplo}}“.</ref>'],
    ['unpaired opener in reference', 'Texto.<ref>„Palavras citadas.</ref>'],
    ['closer in a separate scope', 'Texto.<ref>„Palavras citadas.</ref> [https://example.org/fonte “Palavras”]'],
    ['previous smart quotation', 'Texto.<ref>“Palavras citadas”.</ref>'],
    ['previous guillemets', 'Texto.<ref>«Palavras citadas».</ref>'],
    ['previous straight quotation', 'Texto.<ref>"Palavras citadas".</ref>'],
];

for (const [label, sample] of samples) {
    const source = sample + '\n\nTexto de controle.<ref>Fonte de controle.</ref>\n\n<references />\n';
    assert.doesNotThrow(() => api.v2221InfoboxPipelineHeaders(source, options), label);
    const result = calculate(source);
    assert.ok(result.text.includes(sample), label + ' preserves quoted source and surrounding markup');
    assert.match(result.text, /\{\{Referências\}\}/u, label);
    assert.equal(result.localCompositionSafety.accepted, true, label);
    assert.deepEqual(result.preservation, [], label);
    assert.equal(calculate(result.text).text, result.text, label + ' idempotence');
}

console.log(JSON.stringify({ version: api.version, bundle, cases: samples.length, checks: samples.length * 6 }));
