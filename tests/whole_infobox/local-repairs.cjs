'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const bundle = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.resolve(process.argv[2], 'RevisaWiki_v2_4_3' + bundle + '.js'));
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const tail = '\n\nTexto.<ref name="fonte-local">Uma referência independente.</ref>\n\n<references />\n';
let checks = 0;

function adjust(box, settings = options) {
    const source = box + tail;
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options: settings });
    assert.equal(result.localCompositionSafety?.accepted, true);
    assert.deepEqual(result.preservation, []);
    assert(result.text.includes('Uma referência independente.'));
    assert(result.text.includes('{{Referências}}'));
    checks += 4;
    return result.text;
}

const navio = '{{Info/navio\n|nome=Exemplo\n|construcao=1944\n}}';
assert.match(adjust(navio), /\|construção\s*= 1944/u);
const conflict = adjust(navio.replace('\n}}', '\n|construído=1943\n}}'));
assert.match(conflict, /\|construcao\s*= 1944/u);
assert.match(conflict, /\|construído\s*= 1943/u);
assert.match(adjust(navio, { ...options, automaticParameterNames: false }), /\|construcao\s*= 1944/u);

const football = '{{Info/Campeonato de futebol\n|nome=Exemplo\n|campeao=[[Equipa]]\n|}}';
assert.match(adjust(football), /\|\s*campeão\s*=\s*\[\[Equipa\]\]/u);
assert(adjust('<nowiki>' + football + '</nowiki>').includes(football));
assert(adjust('{|\n|-\n|' + football + '\n|}').includes(football));

const court = '{{Infobox Court Case|name=Exemplo|court=Corte|citations=[1953] AC 643}}';
assert.match(adjust(court), /\{\{Info\/Caso judicial[\s\S]*?\[1953\] AC 643/u);
assert.doesNotMatch(adjust(court.replace('[1953] AC 643', '[https://example.invalid Fonte]')), /\{\{Info\/Caso judicial/u);
checks += 9;

function focusedFields(box) {
    const plan = api.v2221FocusedInfoboxPlan(box, options).text;
    const call = api.v2221InfoboxPipelineNodes(plan, options).find(node => node.depth === 0);
    const { fields } = api.v2221InfoboxRead(call.raw);
    return Object.fromEntries(fields.map(field => [field.key, field.value.trim()]));
}

const school = '{{Info/Escola|nome=Exemplo|imagem1=Fachada.jpg|imagem_legenda=Entrada principal}}';
const schoolFields = focusedFields(school);
assert.equal(schoolFields.imagem, 'Fachada.jpg');
assert.equal(schoolFields.imagem1, undefined);
assert.equal(schoolFields.imagem_legenda, 'Entrada principal');
assert.equal(focusedFields(school.replace('Fachada.jpg', 'uma legenda, sem imagem')).imagem1, 'uma legenda, sem imagem');
for (const competing of ['imagem=', 'imagem=Outra.jpg', 'foto=Outra.jpg']) {
    assert.equal(focusedFields(school.replace('}}', '|' + competing + '}}')).imagem1, 'Fachada.jpg');
}
const worldHeritage = '{{Info/Património Mundial|nome=Exemplo|imagem=Principal.jpg|imagem1=Secundária.jpg}}';
assert.deepEqual(focusedFields(worldHeritage), { nome: 'Exemplo', imagem: 'Principal.jpg', imagem1: 'Secundária.jpg' });

const carPhoto = '[[Ficheiro:Automóvel.jpg|300px|alt=Vista dianteira]]';
const car = '{{Info/Automóvel|nome=Exemplo|fotografia do automóvel=' + carPhoto + '}}';
assert.equal(focusedFields(car).imagem, carPhoto);
const officer = '{{Info/Titular de cargo|antes=Primeira pessoa|antecessor2=[[Segunda pessoa]]}}';
assert.deepEqual(focusedFields(officer), { antes: 'Primeira pessoa', antes2: '[[Segunda pessoa]]' });
assert.equal(focusedFields(officer.replace('}}', '|antes2=}}')).antecessor2, '[[Segunda pessoa]]');

const player = '{{Info/Futebolista|nome=Exemplo|morte_data={{morte||||||}}|jovemclube=[[Clube]]}}';
assert.deepEqual(focusedFields(player), { nome: 'Exemplo', morte_data: '{{morte||||||}}', jovemclubes: '[[Clube]]' });
assert.match(adjust(player), /\|jovemclubes\s*=\s*\[\[Clube\]\]/u);

const phone = '{{Info/Telemóvel|nome=Exemplo|câmara=Principal|câmera_frontal=5 MP}}';
assert.deepEqual(focusedFields(phone), { nome: 'Exemplo', câmara: 'Principal', 'câmera frontal': '5 MP' });

const secondImage = 'Diagrama2.png\n<!-- Legenda no código -->';
const diagram = '{{Info/Droga|imagem=Diagrama.png|imagem.2=' + secondImage + '\n}}';
const images = focusedFields(diagram);
assert.equal(images.imagem, 'Diagrama.png');
assert.equal(images.imagem2, secondImage);
assert.equal(images['imagem.2'], undefined);

const bridge = '{{Info/Ponte|atravessa=[[Rio Exemplo]]|transporta=[[Estrada Exemplo]]}}';
assert.deepEqual(focusedFields(bridge), { cruza: '[[Rio Exemplo]]', via: '[[Estrada Exemplo]]' });
assert.deepEqual(focusedFields(bridge.replace('}}', '|cruza=}}')),
    { atravessa: '[[Rio Exemplo]]', via: '[[Estrada Exemplo]]', cruza: '' });

const journal = '{{Info/Revista científica|ISSN=1234-5678|e-ISSN=9876-5432}}';
assert.deepEqual(focusedFields(journal), { ISSN: '1234-5678', eISSN: '9876-5432' });
assert.deepEqual(focusedFields(journal.replace('}}', '|eISSN=5678-1234}}')),
    { ISSN: '1234-5678', 'e-ISSN': '9876-5432', eISSN: '5678-1234' });

const connector = '{{Info/Conector|pino3_nome=Dado|nome_pin4=Terra|nome_pin6=Relógio}}';
assert.deepEqual(focusedFields(connector), { pino3_nome: 'Dado', pino4_nome: 'Terra', pino6_nome: 'Relógio' });
assert.deepEqual(focusedFields(connector.replace('}}', '|pino4_nome=Alimentação}}')),
    { pino3_nome: 'Dado', nome_pin4: 'Terra', pino6_nome: 'Relógio', pino4_nome: 'Alimentação' });

checks += 23;

const malformedSuffix = '\n== Seção posterior ==\nTexto com </small> solto.\n';
const repairedBridge = bridge.replace('|atravessa=', '|cruza=').replace('|transporta=', '|via=');
const focused = source => api.v2221FocusedInfoboxPlan(source, options).text;
assert.equal(focused(bridge + malformedSuffix), repairedBridge + malformedSuffix);
const prefixedBridge = '{{Aviso}}\r\n' + bridge + '  \r' + malformedSuffix;
assert.equal(focused(prefixedBridge), prefixedBridge.replace(bridge, repairedBridge));
const blankPosition = '{{Info/Liga esportiva|\n |organizador=Federação\n}}';
assert.equal(focused(blankPosition + malformedSuffix),
    blankPosition.replace('|organizador=', '|organização=') + malformedSuffix);
const competingBridge = bridge.replace('}}', '|cruza=[[Outro rio]]}}');
assert.equal(focused(competingBridge + malformedSuffix),
    competingBridge.replace('|transporta=', '|via=') + malformedSuffix);

for (const unproved of [
    'Texto ' + bridge,
    ' ' + bridge,
    bridge + ' </small>',
    '{{Exemplo|\n' + bridge + '\n}}',
    '{|\n|-\n|\n' + bridge + '\n|}',
    '<div>\n' + bridge + '\n</div>',
    '<ref>\n' + bridge + '\n</ref>',
    '<nowiki>\n' + bridge + '\n</nowiki>',
    '<!--\n' + bridge + '\n-->',
    '“\n' + bridge + '\n”',
    '</small>\n' + bridge,
    bridge.slice(0, -2),
]) {
    const result = focused(unproved + malformedSuffix);
    assert.doesNotMatch(result, /\|\s*(?:cruza|via)\s*=/u);
    assert.match(result, /\|\s*atravessa\s*=\s*\[\[Rio Exemplo\]\]/u);
    checks += 2;
}
assert.doesNotMatch(focused(court + malformedSuffix), /\{\{Info\/Caso judicial/u);
assert.match(api.v2221FocusedInfoboxPlan(bridge + malformedSuffix,
    { ...options, automaticParameterNames: false }).text, /\|\s*atravessa\s*=/u);
checks += 6;

const headerComments = ' \t<!-- Cabeçalho | }} = preservado -->\r\n<!-- segunda nota -->';
const commentedBridge = bridge.replace('Info/Ponte', 'Info/Ponte' + headerComments);
const commentedRepair = repairedBridge.replace('Info/Ponte', 'Info/Ponte' + headerComments);
const parsedBridge = api.v2221InfoboxRead(commentedBridge, true);
assert.equal(api.v2221InfoboxRead(commentedBridge), null);
assert.equal(parsedBridge.title, 'Info/Ponte');
assert.equal(parsedBridge.literal, 'Info/Ponte' + headerComments);
assert.equal(commentedBridge.slice(parsedBridge.headerStart, parsedBridge.headerEnd), 'Info/Ponte');
assert.equal(focused(commentedBridge), commentedRepair);
assert.equal(focused(commentedBridge + malformedSuffix), commentedRepair + malformedSuffix);
assert(adjust(commentedBridge).includes(headerComments));

const plainComment = ' <!-- nota do editor -->';
const commentedCourt = court.replace('Infobox Court Case', 'Infobox Court Case' + plainComment);
assert(focused(commentedCourt).startsWith('{{Info/Caso judicial' + plainComment + '|'));
const contest = '{{Info/Música FEC\n | incorporar  = sim\n|música=Exemplo\n|ano = 2015\n}}';
const commentedSong = '{{Info/Canção' + plainComment + '\n|nome=Exemplo\n|miscelâneo=' + contest + '\n}}';
const formattedContest = focused(contest);
assert.notEqual(formattedContest, contest);
assert.equal(focused(commentedSong), commentedSong.replace(contest, formattedContest));
for (const unproved of [
    bridge.replace('Info/Ponte', 'Info/<!-- parte do nome -->Ponte'),
    bridge.replace('Info/Ponte', '<!-- antes do título -->Info/Ponte'),
    bridge.replace('Info/Ponte', 'Info/Ponte <!-- não fechado'),
    bridge.replace('Info/Ponte', 'Info/Ponte <!-- nota --> sufixo'),
    bridge.replace('Info/Ponte', 'Info/Ponte <!-- um <!-- outro -->'),
    '{{Citar web <!-- nota -->|título=Exemplo}}',
]) {
    assert.equal(api.v2221InfoboxRead(unproved, true), null);
    assert.equal(focused(unproved), unproved);
    checks += 2;
}
for (const protectedCall of [
    '<nowiki>' + commentedBridge + '</nowiki>',
    '<ref>' + commentedBridge + '</ref>',
    '{|\n|-\n|' + commentedBridge + '\n|}',
]) {
    assert.equal(focused(protectedCall), protectedCall);
    checks++;
}
checks += 10;

const redirectedJornal = '{{Infobox Jornal\n|nome=Exemplo\n|circulação=<ref name="jornal">Referência local.</ref>\n|}}';
const nativeJornal = redirectedJornal.replace('Infobox Jornal', 'Info/Jornal');
assert.equal(focused(redirectedJornal), nativeJornal);
assert.equal(focused('{{Infobox animangá/OVA}}'), '{{Info/Animangá/OVA}}');
assert.match(adjust(redirectedJornal), /\{\{Info\/Jornal[\s\S]+?Referência local\./u);
assert.deepEqual(api.v2214ReferenceActivationAudit(redirectedJornal, nativeJornal, options), []);
const commentedJornal = redirectedJornal.replace('Infobox Jornal', 'Infobox Jornal' + plainComment);
assert.match(adjust(commentedJornal), /\{\{Info\/Jornal <!-- nota do editor -->/u);
assert(api.v2214ReferenceActivationAudit(redirectedJornal,
    nativeJornal.replace('|circulação=', '|editor='), options)
    .some(issue => issue.code === 'reference-activation-unconfirmed'));
for (const wrapped of [
    '<nowiki>' + redirectedJornal + '</nowiki>',
    '<ref>' + redirectedJornal + '</ref>',
    '{|\n|-\n|' + redirectedJornal + '\n|}',
    '{{Exemplo|' + redirectedJornal + '}}',
]) {
    assert.equal(focused(wrapped), wrapped);
}
for (const option of ['infoboxes', 'multilingual', 'automaticParameterNames']) {
    assert.equal(api.v2221FocusedInfoboxPlan(redirectedJornal, { ...options, [option]: false }).text, redirectedJornal);
}
const competingCourtNames = '{{Info/Caso judicial|Nome=Designação|Nome completo=Denominação jurídica}}';
assert.deepEqual(focusedFields(competingCourtNames), { Nome: 'Designação', nome_completo: 'Denominação jurídica' });
assert.deepEqual(focusedFields('{{Info/Caso judicial|name=Designação|nome_completo=Denominação jurídica}}'),
    { nome: 'Designação', nome_completo: 'Denominação jurídica' });
assert.deepEqual(focusedFields('{{Info/Automóvel|Largura=HB 1.652 mm<br />SW 1.664 mm}}'),
    { largura: 'HB 1.652 mm<br />SW 1.664 mm' });
checks += 16;

console.log(JSON.stringify({ bundle: bundle || 'split', checks, wikipediaWrites: 0 }));
