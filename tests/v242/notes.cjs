'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.2');
const version = process.argv[3] || '2.4.2';
const api = require(path.join(runtime, 'RevisaWiki_v' + version.replaceAll('.', '_') + '.js'));
const cfg = {
    ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext',
    pageTitle: 'Exemplo', autoPreview: false, registryDoiCheck: false,
};
const introduction = "'''Exemplo''' fica no [[Brasil|Brasil]].<ref name=\"fonte\">Fonte.</ref>{{Nre|Nota.}}\n\n";
const pair = '{{Notas}}\n\n{{Referências}}';
const combined = '{{Notas e referências}}';
let checks = 0;

function verify(suffix, shouldMerge) {
    const input = introduction + pair + '\n\n' + suffix;
    const result = api.calculate({ kind: 'adjust', source: input, originalSource: input, options: cfg });
    assert.match(result.text, /\[\[Brasil\]\]\./, 'Independent link cleanup still applies');
    assert.equal(result.text.includes(combined), shouldMerge, suffix);
    assert.equal(result.text.includes(pair), !shouldMerge, suffix);
    assert.equal(result.text.slice(-suffix.length), suffix, 'The comment, heading, and content stay intact');
    assert.deepEqual(result.preservation, []);
    checks++;
}

for (const heading of [
    '=== Bibliografia ===',
    '=== Bibliografia === <!-- explicação -->',
    '=== Bibliografia ===<!-- explicação -->',
    '=== Bibliografia === <!-- nota A --> <!-- nota B -->',
    '=== Bibliografia === <!-- primeira linha\nsegunda linha -->',
    '<!--\n== Título oculto ==\n-->\n=== Bibliografia ===',
    '<!-- explicação -->=== Bibliografia ===',
    '=== Bibliografia <!-- explicação --> ===',
    '=== Bibliografia === <!-- comentário sem fim',
    '<blockquote>\n=== Bibliografia ===\n</blockquote>\n<!-- explicação -->',
]) verify(heading + '\n* Um livro.\n', false);

for (const heading of [
    '== Bibliografia == <!-- explicação -->\n=== Livros ===',
    '=== Texto comum === <!-- explicação --> e texto visível\n== Bibliografia ==',
    '<!--\n=== Título oculto ===\n-->\n== Bibliografia ==',
]) verify(heading + '\n* Um livro.\n', true);

console.log(JSON.stringify({ suite: 'notes-242', checks, status: 'passed' }));
