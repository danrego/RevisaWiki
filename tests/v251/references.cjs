'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const directory = path.resolve(process.argv[2] || 'dist/2.5.1');
const lead = "'''Exemplo''' é um artigo de teste.\n\n";
const second = '\n\nFrase B.<ref name="alfa">FONTE A</ref>\n\n{{Referências}}\n';
const cases = [];
const add = (id, source, expected, options = {}) => cases.push({ id, source, expected, options });

for (const collector of ['{{#tag:references|}}', '{{#TAG: references|}}',
    '{{#if:yes|{{#tag:references|}}|}}', '{{#if:|{{#tag:references|}}|}}']) {
    const input = lead + 'Frase A.<ref name="alfa">FONTE A</ref>\n\n' + collector + second +
        '\n[[Image:Example.jpg|thumb|Legenda]]\n';
    add('cite ' + collector, input, (output) => {
        assert.equal(output.match(/<ref name="alfa">FONTE A<\/ref>/g)?.length, 2);
        assert.match(output, /\[\[Ficheiro:Example\.jpg\|miniatura\|Legenda\]\]/);
        assert.equal(output.match(/references\|/gi)?.length, 1);
    });
}
for (const url of [
    '[https://example.org/documento.pdf|Anexo digital]',
    '[https://example.org/sobre.html|Exemplo digital]',
    '[https://example.org/fonte.aspx?x=1#cap|Texto citado]',
    '[https://example.org/fonte.html%7CAnexo digital]'
]) {
    add('external ' + url, lead + 'Exemplo.<ref>' + url + '</ref>\n\n{{Referências}}\n',
        output => assert(output.includes(url) || url.includes('%7C') &&
            output.includes('|url=https://example.org/fonte.html%7CAnexo|título=digital')));
}
for (const carrier of [
    '{{#tag:nowiki|[[Category:Teste]]}}',
    '{{#tag:pre|__NOTOC__ [[Category:Teste]]}}',
    '{{#tag:syntaxhighlight|[[File:Example.jpg]]|lang=text}}',
    '{{Markup|1=[https://pt.wikipedia.org/wiki/Portugal Ver Portugal]}}'
]) {
    add('literal ' + carrier, lead + carrier + '\n\n[[Image:Example.jpg|thumb|Legenda]]\n', output => {
        assert(output.includes(carrier));
        assert(output.includes('[[Ficheiro:Example.jpg|miniatura|Legenda]]'));
    });
}
const linkedSpan = '<span id="Ref__NOTOC__" class="a__NOTOC__" title="b__NOTOC__">Passagem citada</span>. ' +
    '[[#Ref&#95;&#95;NOTOC&#95;&#95;|Ver passagem]].';
add('HTML attribute and separate active instruction', lead + linkedSpan + '\n\n__NOTOC__\n', output => {
    assert(output.includes(linkedSpan));
    assert.match(output, /\n__SEMSUMÁRIO__\n/);
});
for (const category of ['[[Categoria:Teste__NOTOC__|Prioridade]]', '[[Categoria:Teste|Chave__NOTOC__]]',
    '[[Categoria:Teste__FORCETOC__]]']) {
    add('category active instruction ' + category, lead + category + '\n', output => assert(output.includes(category)));
}
for (const marker of ['# ', '* ', '; ', ':: ', '*# ']) {
    add('list collector ' + marker, lead + 'Texto.<ref>A</ref>\n\n' + marker + '<references />\n',
        output => assert(output.includes(marker + '<references />')));
}
const address = 'https://airline.example/pt/rota?x=1&y=2#voos';
for (const [input, expected] of [
    ['{{Official website|[' + address + '}}]', '{{Oficial|1=' + address + '}}'],
    ['{{Oficial|' + address + '|en}}', '{{Oficial|1=' + address + '|2=en}}'],
    ['{{Website oficial|' + address + '|Rótulo}}', '{{Website oficial|1=' + address + '|2=Rótulo}}'],
    ['{{URL|url=' + address + '|2=Rótulo}}', '{{URL|1=' + address + '|2=Rótulo}}'],
    ['{{URL|website=' + address + '|2=Rótulo}}', '{{URL|1=' + address + '|2=Rótulo}}'],
    ['{{Oficial|http:/example.org/abc}}', '{{Oficial|1=http://example.org/abc}}']
]) {
    add('official link ' + input, lead + '== Ligações externas ==\n* ' + input + '\n',
        output => assert(output.includes(expected), output));
}
add('official competing destinations', lead + '{{URL|1=' + address + '|url=https://example.org/different}}\n',
    output => assert(output.includes('|url=https://example.org/different')));
add('official crossed in infobox', '{{Info/Companhia aérea\n|nome=Exemplo\n|website=[' + address +
    ' Portal de rotas\n}}]\n\n' + lead, output => assert.match(output, /#voos Portal de rotas\][ \t]*\n\}\}/));

for (const [value, expected] of [
    ['[' + address + ' Portal de rotas', '[' + address + ' Portal de rotas]'],
    ['[' + address + ' Portal de rotas]]', '[' + address + ' Portal de rotas]'],
    [address + ']', address],
    ['{{URL|1=[' + address + '}}]', '{{URL|1=' + address + '}}'],
    ['[[' + address + '|Portal de rotas]]', '[[' + address + '|Portal de rotas]]']
]) {
    add('official field ' + value, '{{Info/Companhia aérea\n|nome=Exemplo\n|website=' + value +
        '\n}}\n\n' + lead, output => assert(output.includes('= ' + expected + '\n')));
}

for (const marker of ['|}', '}}', ']]', '</ref>', '</references>', ']] }}']) {
    add('stray closer ' + marker, lead + 'A.<ref name=alfa>Fonte</ref>\n\n' + marker +
        '\n\nB.<ref name=beta>Fonte B</ref>\n\n{{Referências}}\n\n[[Image:Example.jpg|thumb|Legenda]]\n',
        output => {
            assert(output.includes(marker));
            assert(output.includes('A.<ref name="alfa">Fonte</ref>'));
            assert(output.includes('B.<ref name="beta">Fonte B</ref>'));
            assert(output.includes('[[Ficheiro:Example.jpg|miniatura|Legenda]]'));
        });
}

const parity = [];
for (const complete of [false, true]) {
    const api = require(path.join(directory, 'RevisaWiki_v2_5_1' + (complete ? '_completo' : '') + '.js'));
    const checked = [];
    for (const { id, source, expected, options } of cases) {
        const cfg = api.v210SerializableOptions({ ...api.defaults, preset: 'all', namespaceNumber: 0,
            pageTitle: 'Exemplo', contentModel: 'wikitext', autoPreview: false, ...options });
        const run = text => api.calculate({ kind: 'adjust', source: text, originalSource: text, options: cfg });
        try {
            const first = run(source);
            expected(first.text);
            assert(first.localCompositionSafety.accepted);
            const second = run(first.text);
            assert.equal(second.text, first.text, 'Segundo clique');
            checked.push({ text: first.text, count: first.retainedAdjustments.count });
        } catch (error) {
            console.error(id, complete ? 'complete' : 'split');
            console.error(error.message);
            process.exitCode = 1;
        }
    }
    parity.push(checked);
}
assert.deepEqual(parity[0], parity[1]);
if (!process.exitCode) console.log(JSON.stringify({ cases: cases.length, formats: parity.length, clicks: cases.length * parity.length * 2 }));
