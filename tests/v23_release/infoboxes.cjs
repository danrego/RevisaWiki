'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const folder = path.resolve(process.argv[2] || 'dist/2.3');
const complete = process.argv[3] === 'complete';
const expectedName = complete ? /^RevisaWiki_v[\d_]+_completo\.js$/ : /^RevisaWiki_v[\d_]+\.js$/;
const name = fs.readdirSync(folder).find(file => expectedName.test(file));
assert.ok(name, 'Expected a single release runtime in ' + folder);
const api = require(path.join(folder, name));

const title = 'Exemplo';
const defaultLead = "'''Exemplo''' foi pesquisador de história.";
const subtitle = '\n\n== História ==\nUma fonte pode ser consultada.<ref>Fonte independente.</ref>\n\n{{Referências}}\n';
const article = (box, lead = defaultLead) => box + '\n' + lead + subtitle;
const userDraft = ['Usuário', 'Exemplo/Rascunho temático'].join(':');
const exampleEntity = (id = 'Q123', rank = 'normal', instance = 'Q5', qualifiers) => ({
    id, type: 'item', sitelinks: { ptwiki: { title } },
    claims: { P31: [{ rank, qualifiers, mainsnak: { snaktype: 'value', datatype: 'wikibase-item',
        datavalue: { type: 'wikibase-entityid', value: { id: instance, 'entity-type': 'item' } } } }] },
});
const humanProof = (source, entity = exampleEntity()) => ({
    source, title, entityId: entity.id, namespace: 0, fullPage: true, entity,
});
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: title, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
let passed = 0;
function check(label, source, verify, config = {}, proof) {
    const cfg = { ...options, ...config };
    if (proof) cfg.v220HumanProof = humanProof(source, proof);
    const run = text => api.calculate({ kind: 'adjust', source: text, originalSource: text, options: cfg });
    const result = run(source);
    assert.equal(result.localCompositionSafety.accepted, true, label);
    assert.deepEqual(result.preservation, [], label);
    assert.equal(result.retainedAdjustments.exact, true, label);
    verify(result.text);
    if (!proof) {
        const rerun = run(result.text);
        assert.equal(rerun.localCompositionSafety.accepted, true, label);
        assert.equal(rerun.text, result.text, label + ' second pass');
        assert.equal(rerun.retainedAdjustments.count, 0, label + ' second count');
    }
    passed++;
}
function hasField(key, value) {
    return text => assert.ok(text.split('\n').some(line => line.startsWith('|' + key) &&
        line.slice(1).split('=')[0].trim() === key && line.slice(line.indexOf('=') + 1).trim() === value), key + ' missing');
}
const hasPortal = (text, name) => [...text.matchAll(/\{\{Portal3\|([^{}\n]+)\}\}/g)]
    .some(match => match[1].split('|').includes(name));
const withBiography = text => assert.equal(hasPortal(text, 'Biografias'), true);
const withoutBiography = text => assert.equal(hasPortal(text, 'Biografias'), false);
const allGood = predicates => text => predicates.forEach(predicate => predicate(text));

check('Wikidata reader accepts sepultura', article('{{Info/Biografia/Wikidata|nome=Exemplo|sepultamento=[[Local de Exemplo]]}}'),
    hasField('sepultura', '[[Local de Exemplo]]'));
check('resting_place reaches Wikidata reader', article('{{Info/Biografia/Wikidata|nome=Exemplo|resting_place=[[Local de Exemplo]]}}'),
    hasField('sepultura', '[[Local de Exemplo]]'));
check('existing equivalent field stays in place', article('{{Info/Biografia/Wikidata|nome=Exemplo|sepultura=[[Local de Exemplo]]|sepultamento=[[Outro local]]}}'),
    allGood([hasField('sepultura', '[[Local de Exemplo]]'), hasField('sepultamento', '[[Outro local]]')]));
check('ordinary biography keeps sepultamento', article('{{Info/Biografia|nome=Exemplo|sepultamento=[[Local de Exemplo]]}}'),
    hasField('sepultamento', '[[Local de Exemplo]]'));
check('biography moves with no Cite link', defaultLead + '\n\n{{Info/Biografia/Wikidata|nome=Exemplo}}' + subtitle,
    text => assert.ok(text.startsWith('{{Info/Biografia/Wikidata')));
check('explicit Cite link holds biography movement', defaultLead + '\n\n{{Info/Biografia/Wikidata|nome=Exemplo}}' + subtitle +
    '\nRemissão a [[#cite_note-1|fonte]].\n', text => assert.ok(text.startsWith(defaultLead)));
check('native indexed subtitle label', article('{{Info/Titular de cargo|nome=Exemplo|vice2=Pessoa|vice-título2=Secretário}}'),
    hasField('vice_título2', 'Secretário'));
check('native indexed subtitle holds unsupported index', article('{{Info/Titular de cargo|nome=Exemplo|vice-título10=Secretário}}'),
    hasField('vice-título10', 'Secretário'));
check('workplace field preserves its role', article('{{Info/Cientista|nome=Exemplo|workplaces=[[Instituto]]}}'),
    hasField('instituicoes_trabalho', '[[Instituto]]'));
check('unclassified institutions left alone', article('{{Info/Cientista|nome=Exemplo|instituições=[[Instituto]]}}'),
    hasField('instituições', '[[Instituto]]'));
check('taxonomy recognizes status hyphens', article('{{Info/Taxonomia|nome=Exemplo|status-system=IUCN3.1|status-ref=Fonte}}',
    "'''Exemplo''' é uma planta."),
    allGood([hasField('sistema_estado', 'IUCN3.1'), hasField('estado_ref', 'Fonte')]));
check('language family is not family color', article('{{Info/Língua|nome=Exemplo|family=Românica|fam1=Indo-europeia}}',
    "'''Exemplo''' é uma língua."), allGood([hasField('família', 'Românica'), hasField('fam1', 'Indo-europeia')]));
check('locality mayor guarded by alternate office holder', article('{{Info/Localidade dos Estados Unidos|nome=Exemplo|mayor=Pessoa A|prefeita=Pessoa B}}',
    "'''Exemplo''' é uma localidade."), allGood([hasField('mayor', 'Pessoa A'), hasField('prefeita', 'Pessoa B')]));
check('locality mayor uses native reader', article('{{Info/Localidade dos Estados Unidos|nome=Exemplo|mayor=Pessoa}}',
    "'''Exemplo''' é uma localidade."), hasField('prefeito', 'Pessoa'));
check('company site preserves an external link label', article('{{Info/Empresa|nome=Exemplo|sítio=[https://www.example.org/?x=1&y=2 Sítio oficial]}}',
    "'''Exemplo''' é uma empresa."), hasField('site', '[https://www.example.org/?x=1&y=2 Sítio oficial]'));
check('telescope module expects underscore', article('{{Info/Telescópio|nome=Exemplo|distância focal=52 m}}',
    "'''Exemplo''' é um telescópio."), hasField('distância_focal', '52 m'));

const personWithId = article('{{Info/Biografia/Wikidata|nome=Exemplo|qid=Q123}}');
check('exact human proof', personWithId, withBiography, {}, exampleEntity());
check('proof cannot target another QID', personWithId, withoutBiography, {}, exampleEntity('Q456'));
check('entity cannot be nonhuman', personWithId, withoutBiography, {}, exampleEntity('Q123', 'normal', 'Q432'));
check('obsolete classification cannot authorize portal', personWithId, withoutBiography, {}, exampleEntity('Q123', 'deprecated'));
check('qualifier limits classification', personWithId, withoutBiography, {}, exampleEntity('Q123', 'normal', 'Q5', { P580: [{}] }));
check('explicit option wins', personWithId, withoutBiography, {biographyPortal:false}, exampleEntity());
check('general biography option also disables', personWithId, withoutBiography, {automaticBiographyPortals:false}, exampleEntity());
check('proof stale after current draft changes', personWithId, withoutBiography,
    {v220HumanProof:humanProof(personWithId + '\nMudança concorrente.')});
check('unknown identity aliases stay out', article('{{Info/Biografia/Wikidata|nome=Exemplo|wikidata=Q123}}'),
    withoutBiography, {}, exampleEntity());
check('unresolved QID cannot be overwritten by category', article('{{Info/Biografia/Wikidata|nome=Exemplo|qid=Q123}}') +
    '\n[[Categoria:Nascidos em 1934]]\n', withoutBiography);
check('conflicting duplicate literal QID', article('{{Info/Biografia/Wikidata|nome=Exemplo|qid=Q123|qid=Q456}}'),
    withoutBiography, {}, exampleEntity());
check('unrelated different native name', article('{{Info/Biografia/Wikidata|nome=Outro assunto|qid=Q123}}'),
    withoutBiography, {}, exampleEntity());
check('generic box with human proof', article('{{Infocaixa|título=Exemplo}}'), withBiography, {}, exampleEntity());
check('typed biography conflicts with opening', article('{{Info/Biografia/Wikidata|nome=Exemplo|qid=Q123}}',
    "'''Exemplo''' é uma empresa de navegação."), withoutBiography, {}, exampleEntity());
check('typed biography legacy path respects option', article('{{Info/Biografia/Wikidata|nome=Exemplo}}'),
    withoutBiography, { biographyPortal:false });
check('removed athlete alias stays conservative', article('{{Info/Atleta|modalidade=basquetebol}}'),
    withoutBiography);
check('recognize article titled draft', article('{{Info/Biografia/Wikidata|nome=Exemplo}}',
    "'''Exemplo''' reúne contribuições para a historiografia."),
    withBiography, { namespaceNumber:2, pageTitle:userDraft });
check('draft syntax controls signed talk', article('{{Info/Biografia/Wikidata|nome=Exemplo}}') + '\n' + '~'.repeat(4),
    withoutBiography, { namespaceNumber:2, pageTitle:userDraft });
check('draft syntax controls partial editing', article('{{Info/Biografia/Wikidata|nome=Exemplo}}'),
    withoutBiography, { namespaceNumber:2, pageTitle:userDraft, sectionOnly:true });
check('draft scope accepts escaped medal table opening', article('{{Infocaixa|dados1=\n{{{!}} class=wikitable\n{{!}} Dado\n{{!}}}\n}}',
    "'''Exemplo''' reúne contribuições para a historiografia.").replace('consultada.<ref>', 'consultada .<ref>'),
    text => assert.ok(text.includes('consultada.<ref>')), { namespaceNumber:2, pageTitle:userDraft });
check('draft scope preserves template parameter sample', article('{{Infocaixa|dados1={{{parâmetro|}}}}}',
    "'''Exemplo''' reúne contribuições para a historiografia.").replace('consultada.<ref>', 'consultada .<ref>'),
    text => assert.ok(text.includes('consultada .<ref>')), { namespaceNumber:2, pageTitle:userDraft });

const footer = raw => 'Um texto usado como controle.<ref>Fonte independente.</ref>\n\n{{Referências}}\n\n' + raw + '\n';
check('Games and Jogos open distinct destinations', footer('{{Portal3|Games|Jogos eletrônicos|Jogos}}'),
    text => assert.ok(text.includes('{{Portal3|Games|Jogos}}')));
check('alias of the same rendered destination preserves first spelling',
    footer('{{Portal3|Computação|Ciência da computação|Tecnologias de informação}}'),
    text => assert.ok(text.includes('{{Portal3|Computação}}')));
check('scientific portal destinations remain separate',
    footer('{{Portal3|Astronomia|Exploração espacial|Medicina|Saúde}}'),
    text => assert.ok(text.includes('{{Portal3|Astronomia|Exploração espacial|Medicina|Saúde}}')));
check('imports inactive portal aliases only to proved destinations', footer('{{Portal3|Biografías|Aviación|US|Puerto Rico}}'),
    text => assert.ok(text.includes('{{Portal3|Biografias|Aviação|Estados Unidos|Porto Rico}}')));
check('two calls may be necessary above the native cap',
    footer('{{Portal3|Brasil|Portugal|Alemanha|Itália|Reino Unido|França|China|Japão|Índia|Austrália}}\n{{Portal3|Canadá}}'),
    text => assert.equal([...text.matchAll(/\{\{Portal3\|([^{}\n]+)\}\}/g)].length, 2));
check('inactive explicit slot remains unchanged', footer('{{Portal3|Brasil|11=Itália}}'),
    text => assert.ok(text.includes('{{Portal3|Brasil|11=Itália}}')));
check('TV genre is part of native evidence', article('{{Info/Televisão|título=Exemplo|gênero=Sitcom}}',
    "'''Exemplo''' é uma série televisiva."),
    text => assert.equal(hasPortal(text, 'Televisão'), true));
check('TV format cannot force a different subject', article('{{Info/Televisão|título=Exemplo|formato=Sitcom}}',
    "'''Exemplo''' é um aplicativo de contabilidade."),
    text => assert.equal(hasPortal(text, 'Televisão'), false));
check('empty effective country masks previous field', article('{{Info/Filme|nome=Exemplo|país=[[França]]|país=}}',
    "'''Exemplo''' é um longa-metragem."),
    text => { assert.equal(hasPortal(text, 'França'), false); assert.equal(hasPortal(text, 'Cinema'), true); });
check('historical country not inferred as a modern title', article('{{Info/Biografia|nome=Exemplo|nacionalidade=Prússia}}'),
    text => assert.equal(hasPortal(text, 'Rússia'), false));

check('modern overseas name in known country field', article('{{Info/Biografia|nome=Exemplo|nacionalidade=Tschechische Republik}}'),
    text => assert.equal(hasPortal(text, 'Chéquia'), true));
check('affirmative elected office includes feminine titles', article('{{Info/Titular de cargo|nome=Exemplo|título=Governadora}}'),
    text => assert.equal(hasPortal(text, 'Política'), true));
check('negative office expression does not add its portal', article('{{Info/Titular de cargo|nome=Exemplo|título=Nunca foi senador}}'),
    text => assert.equal(hasPortal(text, 'Política'), false));
check('filled university Wikidata name preserves subject proof', article('{{Info/Universidade/Wikidata|nome=Exemplo}}',
    "'''Exemplo''' é uma universidade pública."),
    text => assert.equal(hasPortal(text, 'Educação'), true));
check('university Wikidata box needs consistent subject', article('{{Info/Universidade/Wikidata|nome=Exemplo}}',
    "'''Exemplo''' é um aplicativo de contabilidade."),
    text => assert.equal(hasPortal(text, 'Educação'), false));
check('university does not infer from an unresolved literal QID', article('{{Info/Universidade/Wikidata|nome=Exemplo|qid=Q123}}'),
    text => assert.equal(hasPortal(text, 'Educação'), false));
check('education category proves Education and China', footer('[[Categoria:Educação na China|Chave]]'),
    text => { assert.equal(hasPortal(text, 'Educação'), true); assert.equal(hasPortal(text, 'China'), true); });
check('economy category proves Economy and China', footer('[[Categoria:Economia da China]]'),
    text => { assert.equal(hasPortal(text, 'Negócios e economia'), true); assert.equal(hasPortal(text, 'China'), true); });
check('active category evidence required', footer('[[:Categoria:Educação na China]]'),
    text => assert.equal(hasPortal(text, 'Educação'), false));
check('portal availability still required in browser configuration', personWithId, withoutBiography,
    { v2212PortalProofRequired:true }, exampleEntity());
check('Wikidata identity proof does not cross revisions', personWithId, withoutBiography,
    { revisionId:2, v220HumanProof:{ ...humanProof(personWithId), revisionId:1 } });

check('recognized draft converts a civil film country icon', article('{{Info/Filme|nome=Exemplo|país={{BRA}}}}',
    "'''Exemplo''' é um filme."),
    hasField('país', '[[Brasil]]'), { namespaceNumber:2, pageTitle:userDraft });
check('linked city and the same linked country preserve both targets', article(
    '{{Info/Biografia/Wikidata|nome=Exemplo|nascimento_local={{Flagicon|BRA}} [[Brasília]], [[Brasil]]}}'),
    hasField('nascimento_local', '[[Brasília]], [[Brasil]]'));
check('foreign flag and place contradiction remain intact', article(
    '{{Info/Biografia/Wikidata|nome=Exemplo|nascimento_local={{Flagicon|FRA}} [[Brasília]], [[Brasil]]}}'),
    hasField('nascimento_local', '{{Flagicon|FRA}} [[Brasília]], [[Brasil]]'));
check('military participants keep their flag syntax', article('{{Info/Conflito militar|nome=Exemplo|combatente1={{BRA}}}}',
    "'''Exemplo''' foi um conflito."),
    hasField('combatente1', '{{BRA}}'));

const imports = [
    ['Infobox company|name=Exemplo|founder=[[Pessoa Exemplo]]|website=https://example.org/', 'Info/Empresa', 'fundador', '[[Pessoa Exemplo]]'],
    ['Infobox software|name=Exemplo|programming_language=Linguagem|repo=https://example.org/', 'Info/Software', 'linguagem', 'Linguagem'],
    ['Infobox settlement|name=Exemplo|area_land_km2=20|area_water_km2=30|population_as_of=2020', 'Info/Assentamento', 'área_água_km2', '30'],
    ["Infobox Cours d'eau|nom=Exemplo|longueur=53|bassin=120|bassin collecteur=Trecho|débit=3.4", 'Info/Rio', 'débito_n', '3.4'],
    ['Ficha de película|título=Exemplo|dirección=Pessoa|productora=Empresa|año=2003', 'Info/Filme', 'companhia_produtora', 'Empresa'],
    ['Infobox Cinéma (film)|titre=Exemplo|réalisation=Pessoa|production=Empresa|durée=123', 'Info/Filme', 'companhia_produtora', 'Empresa'],
    ['Infobox Film|Originaltitel=Exemplo|Regie=Pessoa|Produzent=Pessoa2|Länge=123', 'Info/Filme', 'produção', 'Pessoa2'],
];
for (const [source, native, key, value] of imports) {
    check('translation of ' + source.split('|')[0], article('{{' + source + '}}'),
        text => { assert.ok(text.startsWith('{{' + native + '\n')); hasField(key, value)(text); });
}
check('unknown source role holds foreign infobox', article('{{Infobox Film|Originaltitel=Exemplo|Regie=Pessoa|FSK=12}}'),
    text => assert.ok(text.startsWith('{{Infobox Film')));
check('contradictory mixed fields hold foreign infobox', article('{{Infobox company|name=Exemplo|founder=Pessoa 1|fundador=Pessoa 2}}'),
    text => assert.ok(text.startsWith('{{Infobox company')));
check('ambiguous separator holds foreign numeric field', article('{{Infobox settlement|name=Exemplo|area_water_km2=1,560}}'),
    text => assert.ok(text.startsWith('{{Infobox settlement')));
check('foreign native-source proof cannot be overridden', article('{{Infobox company|name=Exemplo|founder=Pessoa}}'),
    text => assert.ok(text.startsWith('{{Infobox company')), {v2221InfoboxSourceWiki:'fr'});
check('same alias inside protected content is untouched', '<nowiki>{{Infobox company|name=Exemplo|founder=Pessoa}}</nowiki>\n' +
    defaultLead + subtitle, text => assert.ok(text.startsWith('<nowiki>{{Infobox company|name=Exemplo|founder=Pessoa}}</nowiki>')));

console.log('Infobox, portal and source-family scenarios:', passed, complete ? '(complete)' : '(split)');
