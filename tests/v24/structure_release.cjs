'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const directory = path.resolve(process.argv[2] || 'dist/2.4');
const bundle = process.argv[3] === 'complete' ? '_completo' : '';
const manifest = require(path.join(directory, 'MANIFESTO_RUNTIME.json'));
const api = require(path.join(directory, 'RevisaWiki_v' + manifest.version.replaceAll('.', '_') + bundle + '.js'));
const cfg = api.v210SerializableOptions({
    ...api.defaults, contentModel: 'wikitext', namespaceNumber: 0, pageTitle: 'Exemplo',
    autoPreview: false, registryDoiCheck: false,
});
const adjust = (source, options = cfg) => {
    const result = api.calculate({kind:'adjust', source, originalSource:source, options});
    assert.equal(result.localCompositionSafety.accepted, true);
    assert.deepEqual(result.preservation, []);
    return result.text;
};
const gallery = '<gallery mode="packed">\nFile:Imagem A.jpg|Legenda <ref>Fonte.</ref>\nImage:Imagem B.svg|alt=Outro\n</gallery>';
const list = '\n* [https://example.org/item?a=b Descrição]\n* [[Exemplo]]\n';
const emptyBullet = 'Texto anterior.\n\n*\n\n== Ver também ==\n* [[Exemplo]]';
const fence = String.fromCharCode(96).repeat(3);
const fenced = '{{Info/Software|nome=Exemplo}}\n' + fence + "wikitext\n'''Exemplo''' é um programa.\n" +
    '== Histórico ==\nTexto.<ref>Fonte.</ref>\n\n== Referências ==\n<references />\n' + fence + '\n';
const composerStub = '{{Esboço-compositor}}';
const portal = '{{Portal3|Biografias|Música}}';
const footer = '{{Commonscat}}\n\n{{NF|1892|1955|Nome, Exemplo}}\n\n' + portal;
const footerCategories = '\n\n[[Categoria:Compositores]]';
const cases = [
    [gallery + '\n\n{{Referências}}', result => {
        assert(result.includes('Ficheiro:Imagem A.jpg|Legenda <ref>Fonte.</ref>'));
        assert(result.includes('Ficheiro:Imagem B.svg|alt=Outro'));
    }],
    ['<nowiki>' + gallery + '</nowiki>', result => assert(result.includes(gallery))],
    ['<gallery>\nFile:Exemplo.jpg|legenda', result => assert(result.includes('File:Exemplo.jpg'))],
    [emptyBullet, result => assert(!result.includes('\n*\n'))],
    ['* [[Um]]\n*\n\n== Ver também ==\n* [[Outro]]', result => assert(result.includes('\n*\n'))],
    ['== Leitura adicional ==\n{{Colunas-lista|colwidth=25em|1=' + list + '}}', result => {
        assert(!result.includes('Colunas-lista'));
        assert(result.includes(list.trim()));
    }],
    ['== Leitura adicional ==\n{{Colunas-lista|colwidth=25em|1=' + list + '|modo=especial}}',
        result => assert(result.includes('|modo=especial'))],
    ['== Ligações externas ==\n{{Columns-list|3|2=' + list + '}}', result => {
        assert(!result.includes('Columns-list'));
        assert(result.includes(list.trim()));
    }],
    ['== Bibliografia ==\n{{InícioRef|2}}\n* [[Exemplo]]\n* Outro\n{{RefFim}}', result => {
        assert(result.includes('{{InícioRef}}\n* [[Exemplo]]\n* Outro\n{{RefFim}}'));
    }],
    ['== Bibliografia ==\n{{InícioRef|2|indent=yes}}\n* [[Exemplo]]\n{{RefFim}}',
        result => assert(result.includes('{{InícioRef|2|indent=yes}}'))],
    ['== Bibliografia ==\n==== Primeira seção ====\n* Um\n==== Segunda seção ====\n* Dois', result => {
        assert(result.includes('=== Primeira seção ==='));
        assert(result.includes('=== Segunda seção ==='));
        assert(!result.includes('===='));
    }],
    ['== Bibliografia ==\n==== Primeiro ====\n* Um\n===== Segundo =====\n* Dois',
        result => assert(result.includes('===== Segundo ====='))],
    ['== Ver também ==\n{{Commonscat|Exemplo|Rótulo}}\n{{Commons category|Exemplo|Rótulo}}\n* [[Exemplo]]',
        result => assert.equal((result.match(/\{\{Commonscat/g) || []).length, 1)],
    ['== Ver também ==\n{{Commonscat|Exemplo|A}}\n{{Commonscat|Exemplo|B}}\n* [[Exemplo]]',
        result => assert.equal((result.match(/\{\{Commonscat/g) || []).length, 2)],
    ['Texto.\n\n' + composerStub + '\n' + footer + footerCategories, result => {
        assert(result.indexOf(portal) < result.indexOf(composerStub));
        assert(result.includes(footer));
        assert(result.includes(composerStub + footerCategories));
    }],
    ['Texto.\n\n' + composerStub + '\n{{Outra caixa}}\n' + footer + footerCategories, result => {
        assert(result.indexOf(composerStub) < result.indexOf(portal));
        assert(result.includes('{{Outra caixa}}'));
    }],
    ['Texto.\n\n' + composerStub + '\n' + footer + '\nTexto depois.', result =>
        assert(result.indexOf(composerStub) < result.indexOf(portal))],
    ['Texto.\n\n{{Esboço-compositor|parâmetro=Conteúdo}}\n' + footer + footerCategories, result =>
        assert(result.includes('{{Esboço-compositor|parâmetro=Conteúdo}}'))],
    [fenced, result => {
        assert(!result.includes(fence));
        assert(result.includes("'''Exemplo''' é um programa."));
        assert(result.includes('<ref>Fonte.</ref>'));
    }],
    ['== Exemplo de código ==\n' + fenced, result => assert(result.includes(fence))],
];
for (const [source, check] of cases) {
    const result = adjust(source);
    check(result);
}
assert.deepEqual(api.v24SyntaxScan(':{| class="wikitable"\n! Um !! Dois\n|-\n| Texto || Valor\n|}').issues, []);
assert(api.v24SyntaxScan('Texto solto.\n|}').issues.some(row => row.code === 'syntax-stray-table-close'));
assert.deepEqual(api.v24SyntaxScan('Antes „Título estrangeiro“ depois.\n\n{{Referências}}').issues, []);
assert(api.v24SyntaxScan('Antes “trecho sem fechamento.').issues.some(row => row.code === 'syntax-opaque-unclosed'));
for (const [date, drop] of [['20201231', true], ['20210101', false], ['20200230', false]]) {
    const header = '{{PD}}\n{{Marca de projeto|?|Física|?';
    const revision = '|rev=' + date;
    const tail = '}} Comentário original.';
    assert.equal(adjust(header + revision + tail, { ...cfg, namespaceNumber: 1, pageTitle: 'Discussão:Exemplo' }),
        header + (drop ? '' : revision) + tail);
}
console.log(JSON.stringify({version:manifest.version,bundle:bundle?'complete':'split',structureCases:cases.length+7,wikipediaWrites:0}));
