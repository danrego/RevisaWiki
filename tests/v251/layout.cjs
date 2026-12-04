'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const directory = path.resolve(process.argv[2]);
const runtimes = ['RevisaWiki_v2_5_1.js', 'RevisaWiki_v2_5_1_completo.js'].map(file => require(path.join(directory, file)));
const cases = [
    {
        id: 'category-before-open-comment',
        source: '[[Categoria:Teste|Chave]]\n\n<!--\n',
        check: text => assert.equal(text, '[[Categoria:Teste|Chave]]\n\n<!--\n')
    },
    {
        id: 'category-before-inclusion-boundary',
        source: '{{DEFAULTSORT:Alfa}}\n[[Categoria:Teste|Chave]]\n\n<includeonly>\n',
        check: text => assert.match(text, /\[\[Categoria:Teste\|Chave\]\][\s\S]*<includeonly>/)
    },
    {
        id: 'category-explicit-key-precedence',
        source: 'Parágrafo.\n[[CAT:Exemplo|Chave A]]\n[[Categoria:Exemplo|Chave B]]\n',
        check: text => assert.match(text, /\[\[CAT:Exemplo\|Chave A\]\][\s\S]*\[\[Categoria:Exemplo\|Chave B\]\]/)
    },
    {
        id: 'ordinary-headings',
        source: 'Apresentação.\n==Assunto==\n===Outro===\nTexto da seção.\n',
        check: text => assert.equal(text, 'Apresentação.\n\n== Assunto ==\n\n=== Outro ===\n\nTexto da seção.\n')
    },
    {
        id: 'heading-with-italics',
        source: "Apresentação.\n==''Assunto''==\nTexto da seção.\n",
        check: text => assert.equal(text, "Apresentação.\n\n== ''Assunto'' ==\n\nTexto da seção.\n")
    },
    {
        id: 'headings-crlf',
        source: 'Apresentação.\r\n==Assunto==\r\nTexto da seção.\r\n',
        check: text => assert.equal(text, 'Apresentação.\r\n\r\n== Assunto ==\r\n\r\nTexto da seção.\r\n')
    },
    {
        id: 'heading-inside-literal',
        source: '<pre>\nEm cima.\n==Título==\nEmbaixo.\n</pre>\n',
        check: text => assert.equal(text, '<pre>\nEm cima.\n==Título==\nEmbaixo.\n</pre>\n')
    },
    {
        id: 'mixed-markers',
        source: '*#Terceiro\n*;Termo\n*:Primeiro\n#Segundo\n#:Quinto\n',
        check: text => assert.equal(text, '*# Terceiro\n*; Termo\n*: Primeiro\n# Segundo\n#: Quinto\n')
    },
    {
        id: 'literal-list-markers',
        source: '<pre>\n*#Terceiro\n*;Termo\n</pre>\n',
        check: text => assert.equal(text, '<pre>\n*#Terceiro\n*;Termo\n</pre>\n')
    },
    {
        id: 'independent-heading-before-unclosed-category-tail',
        source: 'Apresentação.\n==Assunto==\nTexto da seção.\n\n[[Categoria:Teste]]\n\n<includeonly>\n',
        check: text => {
            assert.match(text, /== Assunto ==/);
            assert.match(text, /\[\[Categoria:Teste\]\][\s\S]*<includeonly>/);
        }
    },
    {
        id: 'nested-introduction',
        source: '== Introdução ==\nExemplo é o nome.\n=== Um subtítulo ===\nMais texto.\n',
        check: text => assert.match(text, /^== Introdução ==[\s\S]*=== Um subtítulo ===/)
    },
    {
        id: 'generated-fragment',
        source: '== Introdução ==\nExemplo é o nome.\n{{Ligação de seção|Exemplo|Introdução}}\n',
        check: text => assert.match(text, /^== Introdução ==/)
    },
    {
        id: 'repeated-fragment',
        source: '== Introdução ==\nExemplo é o nome.\n== Introdução ==\nMais texto.\n',
        check: text => assert.equal((text.match(/== Introdução ==/g) || []).length, 2)
    },
    {
        id: 'new-talk-redirect',
        source: '#REDIRECIONAMENTO [[Discussão:Outro]]\n',
        talk: 'Discussão:Exemplo',
        check: text => assert.equal(text, '#REDIRECIONAMENTO [[Discussão:Outro]]\n')
    },
    {
        id: 'new-redirect-with-prefix',
        source: '<noinclude> </noinclude>\n#REDIRECT [[Outro]]\n',
        check: text => assert.equal(text, '<noinclude> </noinclude>\n#REDIRECT [[Outro]]\n')
    },
    {
        id: 'talk-archive',
        source: '== Conversa antiga ==\nTexto do arquivo.\n',
        talk: 'Discussão:Exemplo/Arquivo/1',
        check: text => assert.equal(text, '== Conversa antiga ==\nTexto do arquivo.\n')
    },
    {
        id: 'preserve-topic-examples',
        source: '{{PD}}\n{{Marca de projeto|?|História|?}}\n\n== Exemplo ==\n\n{{Marca de projeto|?|Cinema|4}}\n{{PD}}\n',
        talk: 'Discussão:Exemplo',
        check: text => assert.equal(text, '{{PD}}\n{{Marca de projeto|?|História|?}}\n\n== Exemplo ==\n\n{{Marca de projeto|?|Cinema|4}}\n{{PD}}\n')
    },
    {
        id: 'ordinary-talk-additions',
        source: '== Conversa ==\nUma pergunta.\n',
        talk: 'Discussão:Exemplo',
        check: text => assert.match(text, /^\{\{PD\}\}\n\{\{Marca de projeto\|\?\}\}/)
    }
];

const footer = raw => 'Texto da página.\n\n' + raw + '\n\n{{Controle de autoridade}}\n\n{{Portal3|Empresas}}\n\n[[Categoria:Teste]]\n';
const profiles = { paypal: 'navbox', 'esboço-empresa': 'stub' };
cases.push({
    id: 'known-adjacent-footer',
    source: footer('{{PayPal}}{{Esboço-empresa}}'),
    extra: { footerProfiles: profiles },
    check: text => assert.match(text, /\{\{PayPal\}\}\n\{\{Controle de autoridade\}\}\n\n\{\{Portal3\|Empresas\}\}\n\n\{\{Esboço-empresa\}\}\n\n\[\[Categoria:Teste\]\]/)
}, {
    id: 'partial-adjacent-footer-information',
    source: footer('{{PayPal}}{{Esboço-empresa}}'),
    extra: { footerProfiles: { paypal: 'navbox' } },
    check: text => assert.match(text, /\{\{PayPal\}\}\{\{Esboço-empresa\}\}/)
}, {
    id: 'comment-on-adjacent-footer',
    source: footer('{{PayPal}}{{Esboço-empresa}}<!-- explica o esboço -->'),
    extra: { footerProfiles: profiles },
    check: text => assert.match(text, /\{\{PayPal\}\}\{\{Esboço-empresa\}\}<!-- explica o esboço -->/)
}, {
    id: 'unknown-third-footer-call',
    source: footer('{{PayPal}}{{Esboço-empresa}}{{Desconhecida}}'),
    extra: { footerProfiles: profiles },
    check: text => assert.match(text, /\{\{PayPal\}\}\{\{Esboço-empresa\}\}\{\{Desconhecida\}\}/)
});

for (const runtime of runtimes) {
    assert.deepEqual(runtime.footerCandidates(footer('{{PayPal}}{{Esboço-empresa}}')), ['PayPal','Esboço-empresa']);
    assert.deepEqual(runtime.footerCandidates(footer('{{PayPal}}{{Esboço-empresa}}<!-- deve ficar junto -->')), []);
}

function run(runtime, item, source) {
    const settings = runtime.v210SerializableOptions({
        ...runtime.defaults, preset:'all', namespaceNumber:item.talk ? 1 : 0, contentModel:'wikitext',
        pageTitle:item.talk || 'Exemplo', autoPreview:false, registryDoiCheck:false, ...item.extra
    });
    const output = runtime.calculate({kind:'adjust',source,originalSource:source,options:settings});
    return {text:output.text,count:output.retainedAdjustments?.count ?? 0};
}

for (const item of cases) {
    const [modular, complete] = runtimes.map(runtime => run(runtime,item,item.source));
    assert.deepEqual(modular,complete,item.id);
    try {
        item.check(modular.text);
        assert.deepEqual(run(runtimes[0],item,modular.text),{text:modular.text,count:0});
    } catch (error) {
        throw new Error(item.id,{cause:error});
    }
}
console.log('Layout: ' + cases.length + ' cases passed in both distributions.');
