'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const folder = path.resolve(process.argv[2] || 'dist/2.4');
const runtime = fs.readdirSync(folder).find(name => (process.argv[3] === 'complete'
    ? /^RevisaWiki_v[\d_]+_completo\.js$/
    : /^RevisaWiki_v[\d_]+\.js$/).test(name));
assert.ok(runtime, 'No runtime in ' + folder);
const api = require(path.join(folder, runtime));
const title = 'Exemplo';
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: title, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
const article = (first, rest = "'''Exemplo''' foi uma pesquisadora.") =>
    first + '\n' + rest + '\n\n== História ==\nO assunto tem uma fonte.<ref>Fonte independente.</ref>\n\n{{Referências}}\n';
const lead = content => article("'''Exemplo''' " + content, '');
const has = needle => text => assert.ok(text.includes(needle), needle + '\n' + text);
const missing = needle => text => assert.ok(!text.includes(needle), needle + '\n' + text);
function field(key, value) {
    return text => assert.ok(text.split('\n').some(line => {
        const at = line.indexOf('=');
        return at >= 0 && line.slice(0, at).trim() === '|' + key && line.slice(at + 1).trim() === value;
    }), key + '=' + value + '\n' + text);
}
let passed = 0;
function check(label, source, expected, config = {}) {
    const run = input => api.calculate({ kind: 'adjust', source: input, originalSource: input, options: { ...options, ...config } });
    try {
        const result = run(source);
        assert.equal(result.localCompositionSafety.accepted, true);
        assert.deepEqual(result.preservation, []);
        assert.equal(result.retainedAdjustments.exact, true);
        expected.forEach(verify => verify(result.text));
        const again = run(result.text);
        assert.equal(again.localCompositionSafety.accepted, true);
        assert.equal(again.text, result.text, 'second pass changed text');
        assert.equal(again.retainedAdjustments.count, 0, 'second pass counted an adjustment');
        passed++;
    } catch (error) {
        error.message = label + ': ' + error.message;
        throw error;
    }
}

const dates = '(Paris, 2 de maio de 1940 – Roma, 1.º de setembro de 2000)';
const reference = '<ref name="fonte">Fonte única.</ref>';
check('both lead events and ordinal label', lead(dates + ' foi um escritor.'), [
    has('(Paris, [[2 de maio]] de [[1940]] – Roma, [[1 de setembro|1.º de setembro]] de [[2000]])'),
]);
check('both reversed roles', lead('(2 de maio de 1940, Paris - 13 de setembro de 2000, Roma) foi um [[cientista]].'), [
    has('(Paris, [[2 de maio]] de [[1940]] – Roma, [[13 de setembro]] de [[2000]])'),
]);
check('one confirmed place from each corresponding field', article(
    '{{Info/Biografia|nome=Exemplo|nascimento_local=[[Paris]]|morte_local=[[Roma]]}}',
    "'''Exemplo''' " + dates + ' foi um escritor.'), [
    has('([[Paris]], [[2 de maio]] de [[1940]] – [[Roma]], [[1 de setembro|1.º de setembro]] de [[2000]])'),
]);
check('town with disambiguated exact target', article(
    '{{Info/Biografia|nome=Exemplo|nascimento_local=[[São Paulo (cidade)|São Paulo]], [[Brasil]]}}',
    "'''Exemplo''' (São Paulo, 2 de maio de 1940) foi um escritor."), [
    has('([[São Paulo (cidade)|São Paulo]], [[2 de maio]] de [[1940]])'),
]);
check('verified lead link reaches the same native infobox role', article(
    '{{Info/Biografia|nome=Exemplo|nascimento_local=Paris|morte_local=Roma}}',
    "'''Exemplo''' ([[Paris]], 2 de maio de 1940 – [[Roma]], 1 de setembro de 2000) foi um escritor."), [
    field('nascimento_local','[[Paris]]'), field('morte_local','[[Roma]]'),
]);
check('inconsistent evidence does not infer a place link', article(
    '{{Info/Biografia|nome=Exemplo|nascimento_data=2 de maio de 1940|nascimento_local=Paris}}',
    "'''Exemplo''' ([[Paris]], 3 de maio de 1940) foi um escritor."), [field('nascimento_local','Paris')]);
check('country outside matching city of death remains visible', article(
    '{{Info/Biografia|nome=Exemplo|morte_local=[[Roma]], [[Itália]]}}',
    "'''Exemplo''' (Paris, 2 de maio de 1940 – Roma, 1 de setembro de 2000) foi um escritor."), [
    has(' – [[Roma]], [[1 de setembro]]'), field('morte_local','[[Roma]], [[Itália]]'),
]);
check('protect birth/death role mismatch', article(
    '{{Info/Biografia|nome=Exemplo|nascimento_local=[[Roma]]|morte_local=[[Paris]]}}',
    "'''Exemplo''' " + dates + ' foi um escritor.'), [
    has('(Paris, [[2 de maio]] de [[1940]] – Roma,'),
]);
check('reference stays with identification', lead('(Paris, 2 de maio de 1940' + reference + ') foi um escritor.'), [
    has('[[2 de maio]] de [[1940]]' + reference),
]);
check('birthday already linked', lead('([[2 de maio]] de 1940) foi um escritor.'), [
    has('([[2 de maio]] de [[1940]])'),
]);
check('approximate date', lead('(cerca de 1940) foi um escritor.'), [has('(cerca de [[1940]])')]);
check('year with a known month without day', lead('(maio de 1940) foi um escritor.'), [has('(maio de [[1940]])')]);
check('unambiguous lexical numeric date', lead(', nascido em 31/05/1940, foi um cientista.'), [
    has(', nascido em [[31 de maio]] de [[1940]], foi um cientista.'),
]);
check('no rewriting an ambiguous numeric lexical date', lead(', nascido em 01/05/1940, foi um cientista.'), [
    has(', nascido em 01/05/1940,'),
]);
check('numeric dates separated by explicit dash template', lead('(20-8-1833{{snd}}13-3-1901) foi um escritor.'), [
    has('([[20 de agosto]] de [[1833]]{{snd}}[[13 de março]] de [[1901]])'),
]);
check('date template preserves options', lead('({{Dni|2|5|1940|si}}) foi um escritor.'), [has('{{Dni|2|5|1940|si}}')]);
check('nonhuman subject', lead(dates + ' é uma banda.'), [has(dates)]);
check('unrelated bold subject', lead(dates + ' foi um escritor.'), [has(dates)], { pageTitle:'Outro verbete' });
check('nonlead sentence', lead('foi um escritor. Nasceu em 2 de maio de 1940.'), [has('Nasceu em 2 de maio de 1940.')]);
check('false year', lead('(31 de fevereiro de 1940) foi um escritor.'), [has('31 de fevereiro de 1940')]);
check('future year', lead('(2 de maio de 2099) foi um escritor.'), [has('2 de maio de 2099')]);
check('death precedes birth', lead('(2 de maio de 2000 – 13 de setembro de 1940) foi um escritor.'), [
    has('2 de maio de 2000 – 13 de setembro de 1940'),
]);
check('date in a section', article('Texto inicial', "== Outra identificação ==\n'''Exemplo''' " + dates + ' foi um escritor.'), [has(dates)]);
check('date in literal example', article('<nowiki>' + "'''Exemplo''' " + dates + ' foi um escritor.</nowiki>'), [has(dates)]);
check('list scope', lead(dates + ' foi um escritor.'), [has(dates)], { pageTitle:'Lista de escritores' });
check('section-only scope', lead(dates + ' foi um escritor.'), [has(dates)], { sectionOnly:true, section:'0' });
check('disabled biography lead', lead(dates + ' foi um escritor.'), [has(dates)], { automaticBiographyLead:false });
check('no overlink when explicit existing target has another date', lead('([[13 de maio|2 de maio]] de 1940) foi um escritor.'), [
    has('[[13 de maio|2 de maio]] de 1940'),
]);
check('first box glued to lead', article("{{Info/Software|nome=Exemplo}}'''Exemplo''' é um programa.", ''), [
    has("}}\n'''Exemplo'''"),
]);
check('do not split inner infobox or comments', article("<!--{{Info/Software|nome=Exemplo}}'''Exemplo''' é um programa.-->"),
    [has("}}'''Exemplo'''")]);
check('European split with linked judicial heading', article(
    '{{Info/Assentamento/Espanha|mun|nome=Exemplo|subdivisão_tipo3=[[Partido judicial]]|partido=[[Partido judicial de Exemplo|Exemplo]]'
    + reference + '|gentilicio=exemplense}}'), [
    has('subdivisão_nome3='), has('[[Partido judicial de Exemplo|Exemplo]]' + reference), has('gentílico'),
]);
check('preserve actual political party', article(
    '{{Info/Assentamento/Espanha|mun|nome=Exemplo|subdivisão_tipo3=partido político|partido=[[Partido Exemplo]]}}'), [
    has('partido=[[Partido Exemplo]]'), missing('subdivisão_nome3='),
]);
check('metropolitan field in the Italian municipality reader', article(
    '{{Info/Assentamento/Itália|comuna|nome=Exemplo|Divisione amm grado 2=[[Exemplo (cidade metropolitana)|Exemplo]]|Festivo=13 de outubro}}'), [
    has('cidade_metro'), has('feriado'),
]);
check('protect other Italian branches', article(
    '{{Info/Assentamento/Itália|prov|nome=Exemplo|Divisione amm grado 2=[[Exemplo (cidade metropolitana)|Exemplo]]}}'), [
    has('Divisione amm grado 2='),
]);
check('only photo caption', article('{{Info/Empresa|nome=Exemplo|imagem=Exemplo.png|légende image=Fotografia}}'), [
    field('imagem_legenda', 'Fotografia'),
]);
check('no photo for caption', article('{{Info/Empresa|nome=Exemplo|logo=Exemplo.png|légende image=Legenda}}'), [
    field('légende image', 'Legenda'),
]);
check('no conflicting domain change', article(
    '{{Info/Empresa|nome=Exemplo|Homepage=[https://example.org/a Exemplo]|site=https://example.org/b}}'), [
    field('Homepage', '[https://example.org/a Exemplo]'), has('https://example.org/b'),
]);
check('Catalan URL and demonym', article(
    '{{Info/Assentamento/Espanha|mun|nome=Exemplo|gentilicis=exemplense|lloc_web={{URL|https://example.org}}}}'), [
    has('gentílico'), has('sítio={{URL|https://example.org}}'),
]);
check('VEI field retains its named reference exactly', article(
    '{{Info/Erupção|nome=Exemplo|VEI=3' + reference + '}}'), [field('IEV','3' + reference)]);
check('conflicting volcanic measurements both remain', article(
    '{{Info/Erupção|nome=Exemplo|VEI=2|IEV=3}}'), [field('VEI','2'), field('IEV','3')]);
check('Spanish regional ingredients retain contents', article(
    '{{Info/Alimento|nome=Exemplo|ingrediente_principal=[[Feijão]], [[Arroz]]}}'), [
    field('ingredientes','[[Feijão]], [[Arroz]]'),
]);
check('Portuguese reader recovers native dam field', article(
    '{{Info/Barragem|nome=Exemplo|localização=[[Hernandarias]]}}'), [field('localizacao','[[Hernandarias]]')]);
check('source URL repairs only inside programming infobox', article(
    '{{Info/Linguagem de computador|nome=Exemplo|obra=https://example.org/}}',
    "'''Exemplo''' é uma linguagem.<ref>{{citar web|url=https://example.org|título=Fonte|obra=Exemplo}}</ref>"), [
    field('website', 'https://example.org/'), has('|obra=Exemplo'),
]);
check('the Spanish demonym does not overwrite native values', article(
    '{{Info/Assentamento/Espanha|mun|nome=Exemplo|gentilicio=1|gentílico=2}}'), [has('gentilicio=1'), has('gentílico=2')]);
check('duplicate empty first value', article('{{Info/Televisão|nome=Exemplo|diretor=|diretor=Pessoa}}'), [field('diretor','Pessoa'), missing('diretor=|')]);
check('duplicate equal values use one', article('{{Info/Software|nome=Exemplo|desenvolvedor=Pessoa|desenvolvedor=Pessoa}}'), [
    field('desenvolvedor','Pessoa'),
    text => assert.equal([...text.matchAll(/^\|desenvolvedor\s*=/gm)].length, 1),
]);
check('duplicate later empty value remains', article('{{Info/Software|nome=Exemplo|desenvolvedor=Pessoa|desenvolvedor=}}'), [
    text => assert.equal([...text.matchAll(/\|[ \t]*desenvolvedor[ \t]*=/g)].length, 2),
]);
check('duplicate comment remains', article('{{Info/Software|nome=Exemplo|desenvolvedor=<!-- Controle -->|desenvolvedor=Pessoa}}'), [
    has('<!-- Controle -->'),
    text => assert.equal([...text.matchAll(/\|[ \t]*desenvolvedor[ \t]*=/g)].length, 2),
]);
check('English programming flow keeps influenced-by distinct', article(
    '{{Infobox programming language|name=Exemplo|influenced_by=[[Linguagem A]]|influenced=[[Linguagem B]]|typing=Dinâmica}}'), [
    field('influenciada_por','[[Linguagem A]]'), field('influenciou','[[Linguagem B]]'), field('tipagem','Dinâmica'),
]);
check('protect aliases in conflict in an English language box', article(
    '{{Infobox programming language|name=Exemplo|influenced_by=A|influenced by=B}}'), [has('{{Infobox programming language')]);
check('English website data stays in website fields', article(
    '{{Infobox website|name=Exemplo|website=https://example.org|founder=Pessoa|owner=Organização}}'), [
    has('{{Info/Sítio'), field('url','https://example.org'), field('fundador','Pessoa'), field('proprietário','Organização'),
]);
check('different English website events block whole import', article(
    '{{Infobox website|name=Exemplo|founded=2000|launched=2001}}'), [has('{{Infobox website'), field('founded','2000'), field('launched','2001')]);
check('English book preserves original title distinct from name', article(
    '{{Infobox book|name=Exemplo|original_title=Título original|author=Pessoa|publisher=Editora}}'), [
    field('nome','Exemplo'), field('título_original','Título original'), field('autor','Pessoa'),
]);
check('English book unknown meaningful field prevents migration', article(
    '{{Infobox book|name=Exemplo|working_title=Rascunho}}'), [has('{{Infobox book'), field('working_title','Rascunho')]);
check('mixed software retains existing images and native values', article(
    '{{Infobox software|nome=Exemplo|screenshot=Exemplo.png|desenvolvedor=Pessoa|repo=https://example.org/repo}}'), [
    has('{{Info/Software'), field('screenshot','Exemplo.png'), field('repositório','https://example.org/repo'),
]);
check('mixed software unknown field blocks migration', article(
    '{{Infobox software|nome=Exemplo|opção_importada=sem destino}}'), [has('{{Infobox software'), field('opção_importada','sem destino')]);

console.log('Biography and infobox preservation fixtures passed:', passed, runtime);
