'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const base = path.resolve(__dirname, '../dist/2.23.8/RevisaWiki_v2_23_8.js');
function load() {
    if (process.argv[2]) return require(path.resolve(process.argv[2]));
    const {patchCore} = require('../src/v2_23_9_integrated/preservation.cjs');
    const compiled = new Module(base, module);
    compiled.filename = base;
    compiled.paths = module.paths;
    compiled._compile(patchCore(fs.readFileSync(base, 'utf8')), base);
    return compiled.exports;
}
const api = load();
const options = extra => api.v210SerializableOptions(api.pageContextOptions({
    ...api.defaults, pageTitle: 'Exemplo', namespaceNumber: 0, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false, ...extra
}));
function adjust(source, opts = options()) {
    const result = api.calculate({kind: 'adjust', source, originalSource: source, options: opts});
    assert(result.localCompositionSafety.accepted, result.localCompositionSafety.reason);
    assert.deepEqual(result.preservation, []);
    return result;
}
const archive = '{{Citar web|título=Fonte|url=https://example.org/fonte|archive-url=https://web.archive.org/web/20200102000000/https://example.org/fonte|archive-date=2020-01-02}}';
const normalizedArchive = archive.replace('archive-url', 'arquivourl').replace('archive-date', 'arquivodata');
const body = 'Texto.<ref name=Fonte>' + archive + '</ref>';
const uncertainRef = '<ref name="Hora&nbsp;local">Outra fonte.</ref>';
const uncertainReuse = '<ref name="Hora&nbsp;local" />';
const ambiguous = 'Introdução.\n\n' + body + ' Outro trecho.' + uncertainRef + uncertainReuse + '\n\n{{Referências}}';
const alias = adjust(ambiguous);
assert.equal(alias.text, ambiguous.replace('name=Fonte', 'name="Fonte"').replace(archive, normalizedArchive));
assert.equal(alias.retainedAdjustments.count, 3);
assert.deepEqual(api.preservationAudit(ambiguous, alias.text.replace(uncertainReuse, ''), options()).map(row => row.code)
    .includes('lost-uncertain-reference-identity'), true);
assert.deepEqual(api.preservationAudit(ambiguous, alias.text.replace('2020-01-02', '2021-01-02'), options()).map(row => row.code)
    .includes('lost-uncertain-reference-identity'), true);

const conflicting = ambiguous.replace('|archive-date=', '|arquivodata=2021-02-03|archive-date=');
assert(adjust(conflicting).text.includes('|arquivodata=2021-02-03|archive-date=2020-01-02'));
const unknown = ambiguous.replace('{{Citar web|', '{{Exemplo desconhecido|');
assert(adjust(unknown).text.includes('|archive-date=2020-01-02'));
const duplicate = ambiguous.replace(' Outro trecho.', body + ' Outro trecho.');
assert.equal(adjust(duplicate).text.split('|archive-date=2020-01-02').length - 1, 2);
const quoted = ambiguous.replace(body, '<nowiki>' + body + '</nowiki>');
assert(adjust(quoted).text.includes('<nowiki>' + body + '</nowiki>'));
const partial = options({sectionOnly: true, section: '1'});
const partialDraft = '== Título ==\n' + body.replace(archive, archive + ' Texto de acompanhamento.') + ' Chamada externa ao trecho.<ref name="Outro" />';
assert.equal(adjust(partialDraft, partial).text, partialDraft.replace('|archive-date=', '|arquivodata='));
const lostCall = partialDraft.replace('<ref name="Outro" />', '');
assert(api.preservationAudit(partialDraft, lostCall, partial).some(row => row.code === 'authored-cite-anchor-identity-changed'));

const headingOptions = options();
const headings = 'Para detalhes, veja [[Outro artigo#Referências|as referências]].\n\n== Instituto P&M ==\nTexto.\n\n{{Referências|col=2}}';
assert.equal(api.v2217HeadingInventory(headings, headingOptions).active, false);
const headingLink = headings.replace('Outro artigo', 'Exemplo');
assert.deepEqual(api.v2217HeadingInventory(headingLink, headingOptions).groups.map(group => group[0]), ['referências']);
for (const call of ['{{Referência}}', '{{Referências|col=2}}']) {
    const source = 'Ver [[#Referências|referências]].\n\nTexto.<ref>Fonte.</ref>\n\n' + call;
    const result = source.replace(call, '{{Referências}}');
    assert.deepEqual(api.preservationAudit(source, result, headingOptions), []);
    assert.equal(api.safeComposition(source, result, headingOptions), '');
    assert(api.preservationAudit(source, result.replace('{{Referências}}', '{{Referências|nível=0}}'), headingOptions)
        .some(row => row.code === 'authored-heading-anchor-identity-changed'));
}
const targetChange = 'Ver [[#Leitura|este trecho]].\n\n== Leitura ==\nTexto.';
assert(api.preservationAudit(targetChange, targetChange.replace('== Leitura ==', '== Leituras =='), headingOptions)
    .some(row => row.code === 'authored-heading-anchor-identity-changed'));
const interwikiCite = 'Confira [[:w:en:Example#cite_note-test-1|a referência]].';
assert.deepEqual(api.v2217AuthoredCiteFragments(interwikiCite, headingOptions), []);
assert.deepEqual(api.v2217AuthoredCiteFragments('Em prosa, cite_note-test-1 é o identificador.', headingOptions), []);
for (const link of [
    '[[#cite_note-test-1|fonte]]', '[[Exemplo#cite_note-test-1|fonte]]',
    '[[%23cite_note-test-1|fonte]]', '<a href="#cite_note-test-1">fonte</a>',
    'https://pt.wikipedia.org/wiki/Exemplo#cite_note-test-1',
    '[[Janela#cite_note-test-1|página possivelmente redirecionada]]',
    '{{Âncora personalizada|cite_note-test-1}}'
]) assert(api.v2217AuthoredCiteFragments(link, headingOptions).length, link);

const tweet = '{{Citar tweet|last=Silva |first=Ana|title=Mensagem}}';
const updatedTweet = '{{Citar tweet|autor=Ana Silva|title=Mensagem}}';
const otherCitation = '{{Citar web|título=Fonte|língua=fr|url=https://example.org/fonte}}';
const languageSource = tweet + '\n' + otherCitation;
const languageCandidate = updatedTweet + '\n' + otherCitation;
assert(api.v219CitationLanguageRetention(languageSource, languageCandidate, options()).accepted);
assert(!api.v219CitationLanguageRetention(languageSource, languageCandidate.replace('língua=fr', 'língua=en'), options()).accepted);
const withLanguage = tweet.replace('|title=', '|language=es|title=') + '\n' + otherCitation;
assert(!api.v219CitationLanguageRetention(withLanguage, languageCandidate, options()).accepted);
const linkedCitation = otherCitation.replace('|língua', '|obra=[[Jornal Exemplo|Jornal Exemplo]]|publicado=[[Editora Exemplo|Editora Exemplo]]|língua');
const shorterCitation = linkedCitation.replace('[[Jornal Exemplo|Jornal Exemplo]]', '[[Jornal Exemplo]]')
    .replace('[[Editora Exemplo|Editora Exemplo]]', '[[Editora Exemplo]]');
assert(api.v219CitationLanguageRetention(tweet + '\n' + linkedCitation, updatedTweet + '\n' + shorterCitation, options()).accepted);
assert(!api.v219CitationLanguageRetention(linkedCitation, shorterCitation.replace('[[Jornal Exemplo]]', '[[Outro Jornal|Jornal Exemplo]]'), options()).accepted);
assert(!api.v219CitationLanguageRetention(linkedCitation, shorterCitation.replace('[[Editora Exemplo]]', '[[Editora Exemplo|Outra editora]]'), options()).accepted);


const selected = api.v2214RecoveryOptions(options(), ['footer']);
assert.equal(selected.markup, true);
assert.equal(selected.syntaxRepairs, false);
const footer = 'Texto.\n\n== Ver também ==\n* [[Exemplo]]\n\n== Ligações externas ==\n' +
    '{{Colunas-lista|2|2=\n* [https://example.org Exemplo]\n}}\n\n{{Commonscat|Example}}\n\n[[Categoria:Teste]]';
const footerResult = adjust(footer, selected);
assert(!footerResult.text.includes('{{Colunas-lista'));
assert.match(footerResult.text, /== Ver também ==\n\{\{Commonscat\|Example\}\}/);
assert.equal(api.v2214RecoveryOptions(options({markup: false}), ['footer']).markup, false);
assert.equal(api.v2214RecoveryOptions(options(), ['references']).markup, false);

console.log('2.23.9 scoped preservation regressions passed');
