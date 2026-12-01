'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const folder = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.0'));
const mode = process.argv[3] || 'core';
const { version } = require(path.join(folder, 'MANIFESTO_RUNTIME.json'));
const stem = 'v' + version.replaceAll('.', '_');
const api = require(path.join(folder, 'RevisaWiki_' + stem + (mode === 'complete' ? '_completo' : '') + '.js'));
const previous = require('../../dist/2.22.2.2/RevisaWiki_v2_22_2_2.js');
assert.equal(api.version, version);
const cfg = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Pessoa Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };

const authority = '{{Controle de autoridade}}';
const sort = '{{ORDENAÇÃOPADRÃO:Exemplo, Pessoa}}';
const stubDate = '[[Categoria:Nascidos em 1990]]';
const living = '[[Categoria:Pessoas vivas]]';
const dead = '[[Categoria:Mortos em 2020]]';
const subject = "'''Pessoa Exemplo''' foi uma pessoa.";
const remaining = '[[Categoria:Pessoas de exemplo|Chave própria]]';
const portal = '{{Portal3|Biografias}}';
const birthBox = value => '{{Info/Biografia|nome=Pessoa Exemplo|nascimento_data=' + value + '}}';
const full = (box, footer = authority + '\n\n' + portal + '\n\n' + sort + '\n' + remaining) =>
    (box ? box + '\n' : '') + subject + '\n\n' + footer + '\n';
const withCategories = (birth, lifeState, footer, box = '') =>
    full(box, (footer || authority + '\n\n' + portal + '\n\n' + sort) + '\n' + birth + '\n' + lifeState + '\n' + remaining);
const morse = '{{Info/Biografia|nome=Pessoa Exemplo|data_nascimento={{Dni|1|1|1990|sem idade}}|morte_data={{Morte e idade|2|2|2020|1|1|1990}}}}';

const positives = [
    ['footballer', full('{{Info/Futebolista|nome=Pessoa Exemplo|nascimento_data={{dni|19|2|1990}}}}'), '1990|VIVA|Exemplo, Pessoa'],
    ['biography-anniversary', full(birthBox('{{Dni|1|1|1990}}')), '1990|VIVA|Exemplo, Pessoa'],
    ['year-only-alias', full(birthBox('{{Data de nascimento|3=1990}}')), '1990|VIVA|Exemplo, Pessoa'],
    ['month-and-year', full(birthBox('{{Nascimento e idade||3|1990}}')), '1990|VIVA|Exemplo, Pessoa'],
    ['caps-redirect', full(birthBox('{{DNI|1=1|2=1|3=1990|lang=pt}}')), '1990|VIVA|Exemplo, Pessoa'],
    ['title-holder', full('{{Info/Político|nome=Pessoa Exemplo|data_nascimento={{dni|1|1|1990}}}}'), '1990|VIVA|Exemplo, Pessoa'],
    ['death-template', full(morse), '1990|2020|Exemplo, Pessoa'],
    ['explicit-living', withCategories(stubDate, living), '1990|VIVA|Exemplo, Pessoa'],
    ['explicit-deceased', withCategories(stubDate, dead), '1990|2020|Exemplo, Pessoa'],
    ['confirmed-mixed-readers', withCategories(stubDate, dead, null, birthBox('{{dni|1|1|1990|si}}')), '1990|2020|Exemplo, Pessoa'],
    ['matching-iso-and-categories', withCategories(stubDate, dead, null,
        '{{Info/Político|nome=Pessoa Exemplo|data_nascimento=1990-01-01|data_morte=2 de fevereiro de 2020}}'), '1990|2020|Exemplo, Pessoa'],
    ['literal-and-categories', withCategories('[[Category:Nascidos_em_1990]]', living, null, birthBox('[[1990]]')), '1990|VIVA|Exemplo, Pessoa'],
    ['documented-suppression-with-category', withCategories(stubDate, living, null, birthBox('{{Dni|1|1|1990|nocat=yes}}')), '1990|VIVA|Exemplo, Pessoa'],
    ['explicit-unknown-birth', withCategories('[[Categoria:Nascidos em ano desconhecido]]', dead), '?|2020|Exemplo, Pessoa'],
    ['explicit-unknown-death', withCategories('[[Categoria:Nascidos em 1810]]', '[[Categoria:Mortos em ano desconhecido]]'), '1810|?|Exemplo, Pessoa'],
    ['both-years-unknown', withCategories('[[Categoria:Nascidos em ano desconhecido]]', '[[Categoria:Mortos em ano desconhecido]]'), '?|?|Exemplo, Pessoa'],
    ['keyed-bio-category', withCategories('[[Categoria:Nascidos em 1990|Outra chave]]', living), '1990|VIVA|Exemplo, Pessoa'],
    ['implicit-sort', withCategories(stubDate, living, authority + '\n' + portal), '1990|VIVA'],
    ['living-blank-slot', full('', '{{NF|1990||Exemplo, Pessoa}}\n' + sort + '\n' + living + '\n' + remaining),
        '1990|VIVA|Exemplo, Pessoa', 'NF'],
    ['authority-local-variant', withCategories(stubDate, living, '{{Controlo de autoridade}}\n' + sort), '1990|VIVA|Exemplo, Pessoa'],
    ['authority-redirect', withCategories(stubDate, living, '{{Authority control}}\n{{DEFAULTSORT:Exemplo, Pessoa}}'), '1990|VIVA|Exemplo, Pessoa'],
    ['order-alias', withCategories(stubDate, living, '{{Normdaten}}\n{{ORDEMPADRÃO:Exemplo, Pessoa}}'), '1990|VIVA|Exemplo, Pessoa'],
    ['same-key-duplicates', withCategories(stubDate, living, authority + '\n' + sort + '\n{{DEFAULTSORTKEY:Exemplo, Pessoa}}'), '1990|VIVA|Exemplo, Pessoa'],
    ['punctuated-literal-key', withCategories(stubDate, living, authority + '\n{{DEFAULTSORT:de Sá, Ana-Maria (atriz)}}'), '1990|VIVA|de Sá, Ana-Maria (atriz)'],
    ['non-inverted-literal-key', withCategories(stubDate, living, authority + '\n{{DEFAULTSORT:Pessoa Exemplo}}'), '1990|VIVA|Pessoa Exemplo'],
    ['preceding-navigation', withCategories(stubDate, living, '{{Modelo de navegação}}\n' + authority + '\n' + portal + '\n' + sort), '1990|VIVA|Exemplo, Pessoa'],
    ['old-composite', full('', '{{NM|1990||Exemplo, Pessoa}}\n' + portal + '\n' + sort + '\n' + remaining), '1990||Exemplo, Pessoa'],
    ['old-nf-composite', full('', '{{NF|1=1990|2=2020|3=Exemplo, Pessoa}}\n' + sort + '\n' + remaining), '1=1990|2=2020|3=Exemplo, Pessoa', 'NF'],
];

const negatives = [
    ['authority-argument', withCategories(stubDate, living, '{{Controle de autoridade|colapsar}}\n' + sort)],
    ['manual-identifier', withCategories(stubDate, living, '{{Controle de autoridade|viaf=12345}}\n' + sort)],
    ['missing-living-or-death', withCategories(stubDate, remaining)],
    ['missing-birth-year', withCategories(remaining, living)],
    ['year-without-category', full(birthBox('1990'))],
    ['future-year', full(birthBox('{{dni|1|1|9999}}'))],
    ['invalid-calendar', full(birthBox('{{dni|30|2|1990}}'))],
    ['missing-native-category', full(birthBox('{{Dni|||2022}}'))],
    ['approximate-date', full(birthBox('{{dni|1|1|1990|circa=yes}}'))],
    ['birth-category-suppressed', full(birthBox('{{dni|1|1|1990|nocat=yes}}'))],
    ['suppressed-death-category', full('{{Info/Biografia|nome=Pessoa Exemplo|nascimento_data={{dni|1|1|1990|si}}|morte_data={{Morte|2|2|2020|cat=não}}}}')],
    ['unverified-nested-date', full(birthBox('{{Modelo desconhecido|{{dni|1|1|1990}}}}'))],
    ['non-date-parameter', full('{{Info/Biografia|nome=Pessoa Exemplo|descrição={{dni|1|1|1990}}}}')],
    ['multiple-date-aliases', full('{{Info/Futebolista|nome=Pessoa Exemplo|data_nascimento={{dni|2|2|1991}}|nascimento_data={{dni|1|1|1990}}}}')],
    ['explicit-date-conflict', withCategories('[[Categoria:Nascidos em 1991]]', living, null, birthBox('{{dni|1|1|1990}}'))],
    ['status-conflict', withCategories(stubDate, dead, null, birthBox('{{dni|1|1|1990}}'))],
    ['multiple-status-categories', withCategories(stubDate, living + '\n' + dead)],
    ['death-before-birth', withCategories(stubDate, '[[Categoria:Mortos em 1980]]')],
    ['second-date-implicit-status', withCategories(stubDate, living, null,
        '{{Info/Biografia|nome=Pessoa Exemplo|data_morte=2020}}')],
    ['empty-explicit-category-key', withCategories('[[Categoria:Nascidos em 1990| ]]', living)],
    ['conflicting-sort-keys', withCategories(stubDate, living, authority + '\n' + sort + '\n{{DEFAULTSORT:Outra chave}}')],
    ['conflicting-composite-key', full('', '{{NM|1990|VIVA|Outra chave}}\n' + sort + '\n' + remaining)],
    ['sort-with-option', withCategories(stubDate, living, authority + '\n{{DEFAULTSORT:Exemplo, Pessoa|noreplace}}')],
    ['embedded-sort', withCategories(stubDate, living, authority + '\n{{Modelo|' + sort + '}}')],
    ['dynamic-sort', withCategories(stubDate, living, authority + '\n{{DEFAULTSORT:{{PAGENAME}}}}')],
    ['unknown-template-between-sort-and-authority', withCategories(stubDate, living, authority + '\n{{Modelo desconhecido}}\n' + sort)],
    ['unknown-template-after-sort', withCategories(stubDate, living, authority + '\n' + sort + '\n{{Modelo desconhecido}}')],
    ['unknown-portal-value', withCategories(stubDate, living, authority + '\n{{Portal3|{{PAGENAME}}}}\n' + sort)],
    ['sort-before-authority', withCategories(stubDate, living, sort + '\n' + authority)],
    ['section-tail', withCategories(stubDate, living, authority + '\n== Outra seção ==\n' + sort)],
    ['nowiki-authority', withCategories(stubDate, living, '<nowiki>' + authority + '</nowiki>\n' + sort)],
    ['quoted-sort', withCategories(stubDate, living, authority + '\n<syntaxhighlight lang="wikitext">' + sort + '</syntaxhighlight>')],
    ['template-namespace', withCategories(stubDate, living), { namespaceNumber: 10 }],
    ['discussion', withCategories(stubDate, living), { namespaceNumber: 1, discussionPage: true }],
    ['section-only', withCategories(stubDate, living), { sectionOnly: true }],
    ['disambiguation', withCategories(stubDate, living), { pageDisambiguation: true }],
    ['option-off', withCategories(stubDate, living), { authorityControl: false }],
];

const isNewEdit = edit => edit.kind === 'consolidated-biography-footer' ||
    edit.kind === 'redundant-biography-category' || edit.kind === 'redundant-biography-sort-key';
const calculate = (engine, source, options) => engine.calculate({ kind: 'adjust', source, originalSource: source, options });
const fixtures = [];
let checks = 0;

for (const [id, source, args, template = 'NM'] of positives) {
    const expected = '{{' + template + '|' + args + '}}';
    const plan = api.v223BiographyPlan(source, cfg);
    assert(plan.text.includes(expected), id + ' source-bound plan');
    assert(api.v223BiographyProof(source, plan.text, plan, cfg), id + ' proof');
    assert(!api.v223BiographyProof(source, plan.text + 'alterado', plan, cfg), id + ' forged target');
    assert(!/\{\{(?:DEFAULTSORT|ORDENAÇ|ORDEMPADR)/.test(plan.text), id + ' no standalone key');
    const adjusted = calculate(api, source, cfg);
    assert(adjusted.text.includes(expected), id + ' integrated writer');
    assert(adjusted.text.includes(remaining), id + ' explicit individual category key');
    assert.equal(adjusted.localCompositionSafety?.accepted, true, id + ' normal safety admission');
    assert.deepEqual(adjusted.preservation, [], id + ' preservation');
    if (id === 'keyed-bio-category') assert(adjusted.text.includes('[[Categoria:Nascidos em 1990|Outra chave]]'));

    assert.equal(calculate(api, adjusted.text, cfg).text, adjusted.text, id + ' second application');
    checks += 9;
    fixtures.push({ id, title: cfg.pageTitle, before: source, after: plan.text });
}
for (const [id, source, options] of negatives) {
    const config = { ...cfg, ...options };
    const plan = api.v223BiographyPlan(source, config);
    assert(!plan.edits.some(isNewEdit), id + ' no new rule');
    assert.equal(calculate(api, source, config).text, calculate(previous, source, config).text,
        id + ' original behavior');
    checks += 2;
}
if (process.env.REVISAWIKI_NATIVE_FIXTURES) {
    fs.writeFileSync(process.env.REVISAWIKI_NATIVE_FIXTURES, JSON.stringify(fixtures) + '\n', { flag: 'wx' });
}
console.log(JSON.stringify({ version: api.version, mode, positive: positives.length, negative: negatives.length, checks }));
