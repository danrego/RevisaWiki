'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dir = path.resolve(process.argv[2]);
const bundle = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.join(dir, 'RevisaWiki_v2_4_3' + bundle + '.js'));
assert.equal(api.version, '2.4.3');
const defaults = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };

const seeAlso = '== Ver também ==\n* [[Ave]]\n\n';
const external = '== Ligações externas ==\n';
const firstLink = '* [https://example.org/dados Dados]';
const secondLink = '* [https://example.org/outros Outros]';
const input = call => seeAlso + external + [firstLink, call, secondLink].join('\n') + '\n';

function adjust(source, pageTitle, extra = {}) {
    const options = { ...defaults, pageTitle, ...extra };
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options });
    assert.deepEqual(result.preservation, [], pageTitle);
    assert.equal(result.localCompositionSafety.accepted, true, pageTitle);
    assert.equal(result.retainedAdjustments.pending, false, pageTitle);
    return result;
}

// Portuguese Wikipedia oldids 73468917, 73613784 and 73468852.
const boxes = [
    ['Ararinha-azul', '{{Wikispecies|Cyanopsitta spixii}}'],
    ['Mandioca', '{{Wikispecies|Manihot esculenta}}'],
    ['Arara-azul-de-lear', '{{wikispecies|Anodorhynchus leari}}'],
    ['Sirenia', '{{Wikispecies}}'],
    ['Primatas', '{{Predefinição:Wikispecies|1=Primates}}'],
];
for (const [title, call] of boxes) {
    const before = input('* ' + call);
    const expected = seeAlso.replace('\n*', '\n' + call + '\n*') + external +
        firstLink + '\n' + secondLink + '\n';
    const result = adjust(before, title);
    assert.equal(result.text, expected, title);
    assert.equal(result.retainedAdjustments.count, 1, title);
    assert.equal(adjust(expected, title).text, expected);
}

const caseBox = boxes[0][1];
for (const body of [
    ['{{Colunas-lista|2|2=', firstLink, '* ' + caseBox, secondLink, '}}'],
    ['{{Div col|colunas=2}}', firstLink, '* ' + caseBox, secondLink, '{{Div col fim}}'],
]) {
    const before = seeAlso + external + body.join('\n') + '\n';
    const result = adjust(before, 'Ararinha-azul').text;
    assert(result.startsWith('== Ver também ==\n' + caseBox + '\n'));
    assert.equal(result.split(caseBox).length, 2);
    assert(result.includes(firstLink) && result.includes(secondLink));
    assert.equal(adjust(result, 'Ararinha-azul').text, result);
}

for (const [heading, destination] of [
    [external, external],
    ['== Leitura adicional ==\n', '== Leitura adicional ==\n'],
]) {
    const before = heading + [firstLink, '* ' + caseBox, secondLink].join('\n') + '\n';
    assert.equal(adjust(before, 'Ararinha-azul').text,
        destination + caseBox + '\n' + firstLink + '\n' + secondLink + '\n');
}
const fallback = 'Texto e fonte.<ref>Fonte independente.</ref>\n\n{{Referências}}\n\n' + caseBox + '\n';
assert.equal(adjust(fallback, 'Ararinha-azul').text, fallback);
const beforeFallback = 'Texto e fonte.<ref>Fonte independente.</ref>\n\n' + caseBox + '\n\n{{Referências}}\n';
const movedFallback = adjust(beforeFallback, 'Ararinha-azul').text;
assert(movedFallback.indexOf('{{Referências}}') < movedFallback.indexOf(caseBox));
assert.equal(adjust(movedFallback, 'Ararinha-azul').text, movedFallback);

// English Wikipedia oldids 1389349825 and 1389421358.
const aliases = [
    ['Gato', "Wikispecies inline|Felis catus|''Felis catus''"],
    ['Amêndoa', "Wikispecies inline|Prunus amygdalus|''Prunus amygdalus''"],
    ['Gato', 'Wikispecies_inline|1=Felis_catus|2=Gato'],
];
for (const [title, content] of aliases) {
    const call = '{{' + content + '}}';
    for (const line of ['* ' + call, '* Veja ' + call + ' para mais informações.']) {
        const before = input(line);
        const expected = before.replace(/Wikispecies[ _]inline/u, 'Wikispecies-inline');
        const result = adjust(before, title);
        assert.equal(result.text, expected);
        assert.equal(result.retainedAdjustments.count, 1);
        assert.equal(adjust(result.text, title).text, result.text);
    }
}

const stable = [
    '* Ver [[Wikispecies:Cyanopsitta spixii|a página da espécie]].',
    '* [[:species:Cyanopsitta spixii|Ararinha]]',
    '* {{Wikispecies-inline|Cyanopsitta spixii|Ararinha}}',
    '* {{Wikispecies inline}}',
    '* {{Wikispecies inline|1=|2=Ararinha}}',
    '* {{Wikispecies inline|links=[[species:Cyanopsitta spixii|Ararinha]]}}',
    '* {{Wikispecies inline|Cyanopsitta spixii|{{lang|la|Cyanopsitta spixii}}}}',
    '* {{Wikispecies|1=Cyanopsitta spixii|1=Outro}}',
    '* {{Wikispecies|Cyanopsitta spixii|Ararinha}}',
    '* {{Wikispecies|Cyanopsitta spixii|position=left}}',
    '* {{Wikispecies|1=}}',
    '* {{Wikispecies|{{NOMEDAPÁGINA}}}}',
    '* Mais informações em ' + caseBox + '.',
    '* ' + caseBox + ' — com nota',
    '* ' + caseBox + '\n** [[Ave]]',
    '<nowiki>* {{Wikispecies inline|Cyanopsitta spixii}}</nowiki>',
    '<pre>{{Wikispecies inline|Cyanopsitta spixii}}</pre>',
];
for (const line of stable) {
    const before = input(line);
    assert.equal(adjust(before, 'Ararinha-azul').text, before, line);
}
for (const config of [{ endMatter: false }, { namespaceNumber: 1, discussionPage: true }]) {
    const before = input('* ' + caseBox + '\n* {{Wikispecies inline|Cyanopsitta spixii}}');
    const after = adjust(before, 'Ararinha-azul', config).text;
    assert(after.includes(caseBox) && after.includes('{{Wikispecies inline|Cyanopsitta spixii}}'));
    assert(after.includes('== Ligações externas ==\n' + firstLink));
}
const aliasOnly = input('* {{Wikispecies inline|Cyanopsitta spixii}}');
assert.equal(adjust(aliasOnly, 'Ararinha-azul', { multilingual: false }).text, aliasOnly);
console.log(JSON.stringify({ version: api.version, bundle: bundle || 'split',
    placements: boxes.length + 5, aliasRepairs: aliases.length * 2, controls: stable.length + 3,
    wikipediaWrites: 0 }));
