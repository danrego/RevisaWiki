'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const api = require(path.resolve(process.argv[2]));
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo', contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
const references = '\n\nTexto de controle.<ref name="controle">Fonte de controle.</ref>\n\n<references />\n';

function adjust(box, overrides = {}) {
    const source = box + references;
    return calculate(source, { ...options, ...overrides });
}

function calculate(source, cfg) {
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
    assert.equal(result.localCompositionSafety.accepted, true);
    assert.deepEqual(result.preservation, []);
    assert.match(result.text, /<ref name="controle">Fonte de controle\.<\/ref>/u);
    assert.match(result.text, /\{\{Referências\}\}/u);
    return result;
}

function firstBox(result) {
    const node = api.v2221InfoboxPipelineNodes(result.text, options).find(node => node.depth === 0);
    assert(node);
    const parsed = api.v2221InfoboxRead(node.raw);
    return { title: parsed.title, fields: Object.fromEntries(parsed.fields.map(field => [field.key, field.value.trim()])) };
}

const football = [
    '{{Infobox football biography',
    '|name=Pessoa de exemplo',
    '|full_name=Pessoa de exemplo completa',
    '|birth_date={{Birth date and age|1986|12|08|df=y}}',
    '|birth_place=[[Västerås]], Sweden<ref>{{cite web|url=https://example.org/exemplo|title=Fonte do local|website=Example}}</ref>',
    '|image=Exemplo.jpg',
    '|height=1.87 m',
    '|position=[[Goalkeeper (association football)|Goalkeeper]]',
    '|youth_years1=',
    '|youth_clubs1=IK Oden',
    '|years1=2007–2012',
    '|clubs1=[[Syrianska IF Kerburan|Syrianska IF]]',
    '|caps1=31',
    '|goals1=0',
    '|national_years1=2018–2022',
    '|national_team1=[[Guinea national football team|Guinea]]',
    '|national_caps1=24',
    '|national_goals1=0',
    '|club_update=15 July 2024',
    '|national_team_update=2 June 2023',
    '}}',
].join('\n');
const footballResult = adjust(football);
const player = firstBox(footballResult);
assert.equal(player.title, 'Info/Futebolista');
assert.equal(player.fields.imagem, '[[Ficheiro:Exemplo.jpg|semmoldura]]');
assert.equal(player.fields.ano, '2007–2012');
assert.equal(player.fields.clubes, '[[Syrianska IF Kerburan|Syrianska IF]]');
assert.equal(player.fields['jogos(gols)'], '31 (0)');
assert.equal(player.fields.partidasselecao, '24 (0)');
assert.equal(player.fields.nascimento_local,
    '[[Västerås]], Sweden<ref>{{Citar web|url=https://example.org/exemplo|título=Fonte do local|obra=Example}}</ref>');
assert.equal(calculate(footballResult.text, options).text, footballResult.text);
assert.equal(firstBox(adjust(football, { v2221InfoboxSourceWiki: 'ca' })).title, 'Infobox football biography');
assert.equal(firstBox(adjust(football.replace('|goals1=0', '|goals1='))).title, 'Infobox football biography');
for (const replacement of ['{{Ubl|Equipe 1|Equipe 2}}', '[[Ficheiro:Exemplo.svg|miniatura]]',
    '[[Clube|Clube]]<ref name="controle"/>']) {
    const ambiguous = football.replace('[[Syrianska IF Kerburan|Syrianska IF]]', replacement);
    assert.equal(firstBox(adjust(ambiguous)).title, 'Infobox football biography');
}

const noPortrait = football.replace('|image=Exemplo.jpg', '|image=')
    .replace('|position=[[Goalkeeper (association football)|Goalkeeper]]',
        '|position=[[Left-back]]<ref name="WF1"/>\n|current_club=[[Boca Juniors]]\n|club_number=3')
    .replace('|height=1.87 m', '|height=1.76 m<ref name="WF1">{{Cite news|title=Altura' +
        '|url=https://example.org/altura|access-date=5 November 2020|work=Example}}</ref>');
const resultWithoutPortrait = adjust(noPortrait);
const clubPlayer = firstBox(resultWithoutPortrait);
assert.equal(clubPlayer.title, 'Info/Futebolista');
assert.equal(clubPlayer.fields.imagem, undefined);
assert.equal(clubPlayer.fields.actualclube, '[[Boca Juniors]]');
assert.equal(clubPlayer.fields.clubenumero, '3');
assert.equal(clubPlayer.fields.altura, '1.76 m<ref name="WF1">{{Citar jornal|título=Altura' +
    '|url=https://example.org/altura|acessodata=5 de novembro de 2020|obra=Example}}</ref>');
assert.equal(clubPlayer.fields.posição, '[[Left-back]]<ref name="WF1"/>');
assert.equal(calculate(resultWithoutPortrait.text, options).text, resultWithoutPortrait.text);

const office = [
    '{{Infobox officeholder',
    '|name=Pessoa de exemplo',
    '|image=Exemplo.png',
    '|caption=Retrato',
    '|office=Primeiro-ministro',
    '|term_start=14 May 1909',
    '|term_end=22 December 1909',
    '|monarch=[[Manuel II of Portugal|Manuel II]]',
    '|predecessor=[[Sebastião Teles]]',
    '|successor=[[Francisco da Veiga Beirão]]',
    '|birth_date={{birth date|df=yes|1858|11|15}}',
    '|birth_place=[[Porto]]',
    '|death_date={{death date and age|df=yes|1919|12|24|1858|11|15}}',
    '|death_place=[[Lisboa]]',
    '|party=Partido Regenerador',
    '}}',
].join('\n');
const officeResult = adjust(office);
const official = firstBox(officeResult);
assert.equal(official.title, 'Info/Titular de cargo');
assert.equal(official.fields.imagem, '[[Ficheiro:Exemplo.png|semmoldura]]');
assert.equal(official.fields.mandato, '14 May 1909 – 22 December 1909');
assert.equal(official.fields.vice_título, 'Monarca');
assert.equal(official.fields.vice, '[[Manuel II of Portugal|Manuel II]]');
assert.equal(calculate(officeResult.text, options).text, officeResult.text);
assert.equal(firstBox(adjust(office.replace('22 December 1909', '12 May 1909'))).title, 'Infobox officeholder');
assert.equal(firstBox(adjust(office.replace('|monarch=', '|vice=Alternativa\n|monarch='))).title, 'Infobox officeholder');

console.log('Compound infobox tests through the adjustment action passed');
