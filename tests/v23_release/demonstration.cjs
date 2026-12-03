'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const directory = path.resolve(process.argv[2] || 'dist/2.3');
const api = require(path.join(directory, 'RevisaWiki_v2_3.js'));
assert.equal(api.version, '2.3');
const edition = { pageTitle: 'Exemplo de demonstração', namespaceNumber: 0 };
const defaults = { ...api.defaults, contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const examples = [
    {
        label: 'Reunir notas e referências',
        source: 'Exemplo.<ref>Fonte de demonstração.</ref> Uma explicação.{{Nre|Nota de demonstração.}}\n\n{{Notas}}\n{{Referências}}',
        expected: '{{Notas e referências}}',
    },
    {
        label: 'Preservar um título e completar a data de uma captura',
        source: 'Exemplo.<ref>{{Citar web|url=https://www.example.org/documento|título=Documento de exemplo|wayb=https://web.archive.org/web/20201008030405/https://www.example.org/documento}}</ref>\n\n{{Referências}}',
        expected: 'arquivodata=2020-10-08',
    },
    {
        label: 'Remover o fechamento duplicado de uma tabela',
        source: 'Texto.\n\n{| class="wikitable"\n! Nome !! Número\n|-\n| Um || 1\n|-\n| Dois || 2\n</table>\n|}\n\nFinal.',
        expected: '\n|}\n',
    },
    {
        label: 'Corrigir a opção de imagem e preservar a legenda',
        source: 'Exemplo.\n\n[[Ficheiro:Exemplo.jpg|miniaturada |Cidade de exemplo.]]',
        expected: '|miniatura |Cidade de exemplo]]',
    },
    {
        label: 'Restaurar a avaliação inicial da Marca de projeto',
        source: '{{PD}}\n{{Marca de projeto|Ciência da computação|?|Inteligência artificial|?}}',
        expected: '{{Marca de projeto|?|Ciência da computação|?',
        context: { pageTitle: 'Discussão:Exemplo de demonstração', namespaceNumber: 1 },
    },
];

const lines = [
    '# Experimente o RevisaWiki 2.3', '',
    'Cada exemplo tem dois blocos. Abra um caso para comparar o código original com o resultado calculado pelo RevisaWiki.', '',
];
for (const test of examples) {
    const options = api.v210SerializableOptions(api.pageContextOptions({ ...defaults, ...edition, ...test.context }));
    const result = api.calculate({ kind: 'adjust', source: test.source, originalSource: test.source, options });
    assert(result.text.includes(test.expected), test.label + ' expected result');
    assert.notEqual(result.text, test.source, test.label + ' visible result');
    assert.equal(result.localCompositionSafety.accepted, true, test.label + ' accepted proof');
    assert.deepEqual(result.preservation, [], test.label + ' preservation findings');
    lines.push('<details>', '<summary>' + test.label + '</summary>', '',
        '**Antes**', '', '```wikitext', test.source.trimEnd(), '```', '',
        '**Depois**', '', '```wikitext', result.text.trimEnd(), '```', '', '</details>', '');
}
const output = lines.join('\n');
if (process.argv[3]) fs.writeFileSync(process.argv[3], output);
else assert.equal(fs.readFileSync(path.join(directory, 'Demonstracao_RevisaWiki_2_3.md'), 'utf8'), output);
