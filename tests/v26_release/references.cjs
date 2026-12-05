'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const directory = path.resolve(process.argv[2] ?? 'dist/2.6');
const stem = ['RevisaWiki_v2_6', 'RevisaWiki_v2_6_0', 'RevisaWiki_v2_5_1'].find(name =>
    fs.existsSync(path.join(directory, name + '.js')));
assert.ok(stem, 'The requested runtime must be built');
const suffix = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.join(directory, stem + suffix + '.js'));
const options = api.v210SerializableOptions({
    ...api.defaults, preset: 'all', namespaceNumber: 0, pageTitle: 'Rascunho sintético',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false
});
const apply = (source, cfg = options) =>
    api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
const adjust = (source, expectation) => {
    const result = apply(source);
    assert.equal(result.localCompositionSafety?.accepted, true);
    assert.deepEqual(result.preservation, []);
    expectation(result.text);
    assert.equal(apply(result.text).text, result.text, 'A second run must be a no-op');
};

const ordinary = 'Uma afirmação.<ref>Fonte.</ref>\n\n';
const withNote = 'Uma afirmação.<ref>Fonte.</ref> Uma nota.<ref group="nota">Texto da nota.</ref>\n\n';
const nav = '\n\n{{Embalagem}}\n\n{{ORDENAÇÃOPADRÃO:Exemplo}}\n[[Categoria:Ensaios]]';
for (const collector of ['{{Referências|Notas e referências}}',
    '{{Referências|1=Notas e referênçias|col=2}}', '{{Notas}}\n\n{{Referências}}',
    '{{Notas e referências}}', '{{Notas}}']) {
    adjust(ordinary + collector + nav, text => {
        assert.match(text, /\n\n\{\{Referências\}\}\n\n\{\{Embalagem\}\}/);
        assert.match(text, /<ref>Fonte\.<\/ref>/);
    });
}
adjust(ordinary + '{{Referências|col=2|Referências}}', text =>
    assert.equal(text, ordinary + '{{Referências}}'));
adjust('Texto. {{Notas de uma predefinição}}\n\n{{Notas e referências}}', text =>
    assert.match(text, /\{\{Notas e referências\}\}/));
adjust(ordinary + 'Consulte [[#Notas_e_referências|as fontes]].\n\n{{Referências|Notas e referências}}', text =>
    assert.match(text, /\{\{Referências\|Notas e referências\}\}/));
adjust(ordinary + '{{Emite notas}}\n\n{{Notas}}' + nav, text =>
    assert.match(text, /\{\{Notas\}\}/));
adjust(ordinary + 'Consulte [[#Notas|as notas]].\n\n{{Notas}}' + nav, text =>
    assert.match(text, /\{\{Notas\}\}/));
adjust(ordinary + '{{Notas}}\n\nOutra afirmação.<ref>Outra fonte.</ref>' + nav, text =>
    assert.match(text, /\{\{Notas\}\}/));
adjust(withNote + '{{Notas}}\n\n{{Referências}}', text => {
    assert.match(text, /\{\{Notas e referências\}\}/);
    assert.match(text, /<ref group="nota">Texto da nota\.<\/ref>/);
});
adjust(ordinary + '== Referências ==\n<references />\n\n{{Embalagem}}', text => {
    assert.match(text, /\n\{\{Referências\}\}\n/);
    assert.doesNotMatch(text, /<references\b/);
});

const grouped = 'Afirmação.<ref group="nb" name="origem"/>\n\n';
const bank = '<references group="nb">\n<ref name="origem">Fonte da nota.</ref>\n</references>';
for (const duplicate of ['<references group="nb"/>', '{{Referências|grupo=nb|nível=0}}']) {
    for (const boundary of ['\n\n', '\n{{Div col end}}\n']) {
        adjust(grouped + bank + boundary + duplicate + '\n\n{{Referências}}', text => {
            assert.ok(text.includes(bank), 'The original notes bank remains in place');
            assert.equal((text.match(/(?:<references\b[^>]*group="nb"|\{\{Referências\|grupo=nb)/g) || []).length, 1);
            assert.match(text, /<ref name="origem" group="nb" \/>/);
        });
    }
}
const distinct = grouped + bank + '\n\nOutra afirmação.<ref group="nb">Outra nota.</ref>\n\n{{Referências|grupo=nb|nível=0}}\n\n{{Referências}}';
adjust(distinct, text => {
    assert.ok(text.includes(bank));
    assert.match(text, /\{\{Referências\|grupo=nb\|nível=0\}\}/);
});
const scopeOff = { ...options, references: false };
assert.match(apply(ordinary + '{{Referências|Notas e referências}}', scopeOff).text,
    /\{\{Referências\|Notas e referências\}\}/);

const cite = contents => 'Uma afirmação.<ref>' + contents + '</ref>\n\n{{Referências}}';
const web = fields => '{{Citar web|título=Exemplo|url=https://example.org/relato' + fields + '}}';
for (const [source, expected] of [
    [web('|publisher[[Origem|Sítio da fonte]]'), '|publicado=[[Origem|Sítio da fonte]]'],
    [web('|publicado por=Editora Exemplo'), '|publicado=Editora Exemplo'],
    [web('|publicado=|publicado por=Editora Exemplo'), '|publicado=Editora Exemplo'],
    [web('|en=en-gb'), '|língua=en-gb'],
    ['{{Citar livro|título=Exemplo|localização=Recife}}', '|local=Recife'],
    ['{{Citar periódico|título=Exemplo|primeiro=Ana|último=Silva|coautores=Paulo Sousa|jornal=Revista Científica}}',
        '|autor2=Paulo Sousa|jornal=Revista Científica']
]) {
    adjust(cite(source), text => assert.ok(text.includes(expected), expected));
}
for (const [source, expected] of [
    [web('|publicado=Outra editora|publicado por=Editora Exemplo'), '|publicado por=Editora Exemplo'],
    [web('|língua=pt|en=en-gb'), '|en=en-gb'],
    ['{{Citar livro|título=Exemplo|localização=Recife|local=Salvador}}', '|localização=Recife|local=Salvador'],
    ['{{Citar livro|título=Exemplo|primeiro=Ana|último=Silva|coautores=Ana Souza e Paulo Navarro}}',
        '|coautores=Ana Souza e Paulo Navarro']
]) {
    adjust(cite(source), text => assert.ok(text.includes(expected), expected));
}
adjust(cite('{{Citar periódico|título=Exemplo|primeiro=Ana|último=Silva|coautores=Paulo Sousa|ano=2001}}') +
    '\n\n{{Sfn|Silva|2001}}', text => assert.match(text, /\|coautores=Paulo Sousa/));

const url = 'https://example.org/relato';
const wayback = (protocol, stamp = '20190417142133', mode = '', fragment = '') =>
    protocol + '://web.archive.org/web/' + stamp + mode + '/' + url + fragment;
const archived = (main, capture) =>
    cite('{{Citar web|título=Exemplo|url=' + main + '|arquivourl=' + capture + '|data=2018-04-04|urlmorta=sim}}');
const good = wayback('https');
for (const [main, capture] of [[good, url], [wayback('http'), good]]) {
    const before = archived(main, capture);
    const plan = api.v223ArchiveLocalPlan(before, options);
    assert.equal(plan.edits.length, 1);
    assert.ok(plan.text.includes('|url=' + url + '|arquivourl=' + good + '|'));
    assert.match(plan.text, /\|arquivodata=2019-04-17/);
    assert.equal(api.v223ArchiveLocalPlan(plan.text, options).edits.length, 0);
}
for (const [main, capture] of [
    [wayback('https', '20140417142133'), url],
    [wayback('http', '20190417142134'), good],
    [wayback('http', '20190417142133', 'id_'), good],
    [wayback('http', '20190417142133', '', '#passo'), good],
    [wayback('http').replace('/relato', '/outro'), good]
]) {
    const before = archived(main, capture);
    assert.equal(api.v223ArchiveLocalPlan(before, options).text, before, 'Archive evidence must agree');
}

console.log('References, citation fields and Wayback replay controls passed (' + (suffix || 'split') + ').');
