'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const folder = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.2'));
const bundle = process.argv[3] || 'core';
const suffix = bundle === 'complete' ? '_completo' : '';
const api = require(path.join(folder, 'RevisaWiki_v2_23_2' + suffix + '.js'));
const prior = require('../../dist/2.23.1/RevisaWiki_v2_23_1.js');
const config = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo', contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
const options = flags => ({ ...config, ...flags });
const layout = text => api.v2222LayoutHeadingPlan(text, config);
const citations = text => api.v2222CitationHeadersPlan(text, config);
const normalize = source => api.calculate({ kind: 'adjust', source, originalSource: source, options: config });
assert.equal(api.version, '2.23.2');

let checks = 0;
function same(actual, expected, label) {
    checks++;
    assert.deepEqual(actual, expected, label);
}

const locator = '|loc=Ver a seção "Análise {{Lang|zh|河}}, "Original"; texto e notas"';
const series = '{{Sfnb|Exemplo|2020' + locator + '}}';
const gallery = '[[Ficheiro:Vista.jpg|miniatura|alt=Vista da cidade.|200px|Um edifício em [[Exemplo]].<ref name="imagem">Fonte da imagem.</ref>]]';
const rawCitation = '{{cite_journal|last=Exemplo|first=Ana|title=Estudo|journal=Revista|year=2020|ref=harv}}';
function draft(call = series) {
    return 'Texto da abertura, com uma nota.' + call + ' Outra frase.\n\n' + gallery +
        '\n\n===Seção de exemplo===\n\n* ' + rawCitation + '\n\n{{Referências}}\n';
}
const source = draft();
same(prior.v24SyntaxScan(source).issues.some(issue => issue.code === 'syntax-unclosed-template'), true,
    'The previous reader would quarantine the rest of this page');
same(api.v24SyntaxScan(source).issues, [], 'A confirmed locator does not consume the next reference tag');
same(api.v219SyntaxContextIndex(source)?.complete, true, 'The complete structural reader is available');
same(api.syntaxRepairPlan(source, config).safePrefixEnd, source.length, 'The whole page is eligible');
for (const name of ['sfn', 'sfnb', 'sfnp', 'harv', 'harvnb', 'harvp', 'harvtxt', 'Predefinição:Sfnb', 'Template:Harvtxt']) {
    const sample = draft('{{' + name + '|Exemplo|2020' + locator + '}}');
    same(api.v24SyntaxScan(sample).issues, [], name);
}

const result = normalize(source);
same(result.text.includes(series), true, 'The complete short citation and the locator stay exact');
same(result.text.includes(gallery), true, 'Files, nested links and named definitions stay exact');
same(result.text.includes('=== Seção de exemplo ==='), true);
same(result.text.includes('{{Citar periódico|ultimo=Exemplo|primeiro=Ana|título=Estudo|periódico=Revista|ano=2020|ref=harv}}'), true);
same(api.v219AutomaticResultSafety(source, result).accepted, true);
same(result.preservation, []);
same(normalize(result.text).text, result.text, 'A second action is idempotent');
const count = api.calculate({ kind: 'final-count', source: result.text, originalSource: source, options: config });
same(count.retainedAdjustments.exact, true);
same(count.retainedAdjustments.count >= 7, true);

const uncertain = [
    series.replace('Sfnb', 'SFNB'), series.replace('Sfnb', 'Outro'),
    series.replace('|loc=', '|LOC='), series.replace('2020', '2020|loc=outra'),
    series.replace('{{Lang|zh|河}}', '{{Data|2|4|1900}}'),
    series.replace('{{Lang|zh|河}}', '[[Outro|texto]]'),
    series.slice(0, -2), 'Texto com "uma citação sem fecho',
    '{{Sfnb|Autor|2020|loc=Texto com [[ligação incompleta"}}',
];
for (const value of uncertain) {
    const sample = draft(value);
    same(api.v24SyntaxScan(sample).issues, prior.v24SyntaxScan(sample).issues,
        'Genuinely incomplete or unproved owner retains its original policy');
}
const opaqueLocator = '<nowiki>{{Cite web|título=Trecho literal}}</nowiki>';
const opaqueSource = draft(series.replace('{{Lang|zh|河}}', opaqueLocator));
same(normalize(opaqueSource).text.includes(opaqueLocator), true, 'An explicit literal stays protected in a recognized locator');

const aliasPairs = [
    ['Cite web', 'Citar web'], ['Cite book', 'Citar livro'], ['Cite journal', 'Citar periódico'],
    ['Cite news', 'Citar jornal'], ['Cite magazine', 'Citar revista'], ['Cite encyclopedia', 'Citar enciclopédia'],
    ['Cite conference', 'Citar conferência'], ['Cite thesis', 'Citar tese'], ['Cite report', 'Citar relatório'],
    ['Cite video', 'Citar vídeo'], ['Cite AV media', 'Citar vídeo'], ['Cite arXiv', 'Citar arXiv'],
    ['Cite map', 'Citar mapa'], ['Cite press release', 'Citar comunicado de imprensa'],
    ['Cite podcast', 'Citar podcast'], ['Cite speech', 'Citar discurso'],
    ['cite_book', 'Citar livro'], ['Template:Cite web', 'Citar web'],
];
for (const [alias, canonical] of aliasPairs) {
    const before = 'Frase.<ref>{{ ' + alias + ' |título=Fonte pública|ano=2020|ref=harv}}</ref>\n{{Referências}}\n';
    const expected = before.replace(alias, canonical);
    const plan = citations(before);
    same(plan.text, expected, alias);
    same(plan.edits[0].count, 1);
    same(api.v2222CitationHeadersProof(before, expected, plan, config), true);
    same(api.v2222CitationHeadersProof(before, expected.replace('2020', '2019'), plan, config), false);
}

const alias = '{{Cite book|título=Exemplo|ano=2020}}';
for (const value of [alias.replace('Cite book', 'Cite Book'), '{{safesubst:Cite book|título=Exemplo}}',
    '{{Citation|título=Exemplo}}', '{{Exemplo:Cite book|título=Exemplo}}',
    '{{Outro|valor=' + alias + '}}', '{{Outro|valor={{Cite AV media|título=Exemplo}}}}',
    '«' + alias + '»', '<nowiki>' + alias + '</nowiki>', '<!-- ' + alias + ' -->',
    '<syntaxhighlight lang="wikitext">' + alias + '</syntaxhighlight>', alias.slice(0, -2)]) {
    same(citations(value).text, value, 'Unproved aliases, substitutions and literal examples stay exact');
}
for (const flags of [{ citations: false }, { multilingual: false }, { discussionPage: true, namespaceNumber: 1 },
    { contentModel: 'javascript' }, { sectionOnly: true }]) {
    same(api.v2222CitationHeadersPlan(alias, options(flags)).text, alias);
}

const headings = '==Uma seção==\r\n\r\n=== Outra seção===\r\n\r\n==\tPortuguês de Portugal ==\r\n';
const padded = '== Uma seção ==\r\n\r\n=== Outra seção ===\r\n\r\n== Português de Portugal ==\r\n';
const headingPlan = layout(headings);
same(headingPlan.text, padded);
same(headingPlan.edits.length, 3);
same(api.v2222LayoutHeadingProof(headings, padded, headingPlan, config), true);
same(api.v2222LayoutHeadingProof(headings, padded.replace('Portugal', 'Brasil'), headingPlan, config), false);
const literalHeading = '===Seção fictícia===';
for (const value of [' ' + literalHeading, '=Nível um=', '===Nível assimétrico==', '===' + '===' + '=',
    '===Etiqueta em [[ligação]]===', "==='''Com marcação'''===", '===Etiqueta &amp; trecho===',
    literalHeading + '<!-- Comentário associado. -->', '{{Exemplo|valor=\n' + literalHeading + '\n}}',
    '{| class="wikitable"\n|\n' + literalHeading + '\n|}', '[[' + 'Exemplo|\n' + literalHeading + '\n]]',
    '<ref>' + '\n' + literalHeading + '\n</ref>', '«A citação começa\n' + literalHeading + '\nE termina aqui.»',
    '<nowiki>\n' + literalHeading + '\n</nowiki>']) {
    same(layout(value + '\n').text, value + '\n', 'Uncertain title context stays exact');
}
for (const flags of [{ headings: false }, { markup: false }, { discussionPage: true, namespaceNumber: 1 },
    { contentModel: 'javascript' }, { sectionOnly: true }]) {
    same(api.v2222LayoutHeadingPlan(headings, options(flags)).text, headings);
}

console.log(JSON.stringify({ version: api.version, bundle, checks, aliases: aliasPairs.length,
    exactFixtureCount: count.retainedAdjustments.count, wikipediaWrites: 0 }));
