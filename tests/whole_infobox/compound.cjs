'use strict';

const assert = require('node:assert/strict');
const { planInfoboxCompound } = require('../../src/whole_infobox/compound.cjs');

function makeBox(fields, eol) {
    let raw = '{{Infobox' + eol;
    const parsed = { fields: [] };
    for (const [key, value] of Object.entries(fields)) {
        const start = raw.length + 1;
        raw += '|' + key + '=' + value + eol;
        parsed.fields.push({ key, value, start, valueStart: start + key.length + 1, end: raw.length });
    }
    return { parsed, raw: raw + '}}' };
}

function plan(fields, compound = 'football-career', eol = '\n', allowValue = () => true, route = {}) {
    const { parsed, raw } = makeBox(fields, eol);
    const result = planInfoboxCompound(parsed, { ...route, compound }, allowValue, raw);
    if (!result) return null;
    let after = raw;
    let last = raw.length;
    for (const { start, end, text } of result.operations.sort((a, b) => b.start - a.start)) {
        assert(end <= last, 'The compound replacements never overlap');
        after = after.slice(0, start) + text + after.slice(end);
        last = start;
    }
    return { ...result, after };
}

const football = {
    name: 'Pessoa de teste',
    image: 'Aly Keita1.jpg',
    youth_years1: '',
    youth_clubs1: 'IK Oden',
    years1: '2007–2012',
    clubs1: '[[Time 1|Clube 1]]',
    caps1: '31',
    goals1: '0',
    years2: '2012–2014',
    clubs2: '[[Time 2]]',
    caps2: '30',
    goals2: '2',
    national_years1: '2018–2022',
    national_team1: '[[Seleção nacional|Seleção]]',
    national_caps1: '24',
    national_goals1: '0',
};

const converted = plan(football);
assert.deepEqual(converted.outputs, [
    'imagem', 'jovemclubes', 'ano', 'clubes', 'jogos(gols)', 'anoselecao', 'selecaonacional', 'partidasselecao'
]);
assert.deepEqual([...converted.consumed].sort(), Object.keys(football).filter(key => key !== 'name').sort());
assert.equal(converted.after, [
    '{{Infobox', '|name=Pessoa de teste', '|imagem=[[Ficheiro:Aly Keita1.jpg|frameless]]', '|jovemclubes=IK Oden',
    '|ano=2007–2012<br />2012–2014', '|clubes=[[Time 1|Clube 1]]<br />[[Time 2]]', '|jogos(gols)=31 (0)<br />30 (2)',
    '|anoselecao=2018–2022', '|selecaonacional=[[Seleção nacional|Seleção]]', '|partidasselecao=24 (0)', '}}',
].join('\n'));
assert.equal(plan(football, 'football-career', '\r\n').after, converted.after.replaceAll('\n', '\r\n'));
assert.equal(plan(football, 'football-career', '').after, converted.after.replaceAll('\n', ''));
for (const patch of [
    { goals1: '' }, { goals1: '0<ref>Fonte</ref>' }, { goals1: '<!-- sem gols -->0' },
    { clubs2: '' }, { clubs2: '[[Time 2]]<br />[[Time 3]]' }, { clubs2: 'duas\nlinhas' }, { clubs02: 'Clube 2' },
    { clubs2: '{{Lista simples|\n* [[Time 2]]\n* [[Time 3]]}}' }, { clubs2: '{{Ubl|Time 2|Time 3}}' },
    { clubs2: '[[File:Caixa.png|thumb]]' }, { clubs2: '[[Categoria:Clubes]]' }, { clubs2: '[[en:Clube]]' },
    { clubs2: '<span>[[Time 2]]</span>' }, { clubs2: '[[Time|]]' }, { clubs2: '[[Time|[[outro]]]]' },
    { clubs2: '[[Time 2]]<ref name="base"/>' }, { national_team1: '<nowiki>[[Seleção]]</nowiki>' },
    { image: 'Exemplo.svg|border' }, { image: 'File:Exemplo.jpg' }, { image: '' }, { image_size: '80px' },
    { image_upright: '1.4' }, { caption: 'Legenda completa' }, { alt: 'Descrição' }, { imagem: 'Outra.jpg' },
    { years2: '2014–2012' }, { years2: '0000–2024' }, { youth_years2: '1998' }, { years31: '2024' },
    { clubes: 'Clube com carreira em português' }, { 'jogos(golos)': '1 (0)' }, { anoselecao: '2000' },
    { national_caps1: '10?' }, { national_goals2: '0' }, { national_team4: 'Seleção atual' },
]) {
    assert.equal(plan({ ...football, ...patch }), null, JSON.stringify(patch));
}
assert.equal(plan(football, 'football-career', '\n', (_value, key) => key !== 'clubs2'), null);
assert.match(plan({ ...football, youth_years1: '2002–2007' }).after, /\|jovemanos=2002–2007/u);
assert.match(plan({ ...football, years2: '2012–' }).after, /\|ano=2007–2012<br \/>2012–\n/u);
assert.match(plan({ ...football, clubs2: '[[Time 2|Time]] (empréstimo)' }).after, /\[\[Time 2\|Time\]\] \(empréstimo\)/u);
const { national_years1, national_team1, national_caps1, national_goals1, ...noNational } = football;
assert(!plan(noNational).after.includes('anoselecao'));
const { years2, clubs2, caps2, goals2, ...oneClub } = football;
assert.match(plan(oneClub).after, /\|jogos\(gols\)=31 \(0\)\n/u);
assert.equal(plan({ ...oneClub, years3: '2025', clubs3: 'Time', caps3: '2', goals3: '0' }), null);
const { image: originalImage, ...noPhoto } = football;
const optionalPortrait = { allowMissingPortrait: true };
assert.equal(plan(noPhoto), null);
assert(!plan(noPhoto, 'football-career', '\n', () => true, optionalPortrait).after.includes('imagem'));
const noPhotoResult = plan({ ...noPhoto, image: '' }, 'football-career', '\n', () => true, optionalPortrait);
assert(!noPhotoResult.after.includes('imagem'));
assert(noPhotoResult.consumed.has('image'));
assert.equal(plan({ ...noPhoto, imagem: 'Outra.jpg' }, 'football-career', '\n', () => true, optionalPortrait), null);

const office = {
    office: 'Primeiro-ministro',
    image: 'Retrato (Arquivo).png',
    caption: 'Retrato oficial',
    term_start: '14 May 1909',
    term_end: '22 December 1909',
    monarch: '[[Manuel II of Portugal|Manuel II]]',
    predecessor: '[[Sebastião Teles]]',
};
const kind = 'office-closed-monarch';
const tenure = plan(office, kind);
assert.deepEqual(tenure.outputs, ['imagem', 'mandato', 'vice_título', 'vice']);
assert.deepEqual([...tenure.consumed], ['image', 'term_start', 'term_end', 'monarch']);
assert.equal(tenure.after, [
    '{{Infobox', '|office=Primeiro-ministro', '|imagem=[[Ficheiro:Retrato (Arquivo).png|frameless]]',
    '|caption=Retrato oficial', '|mandato=14 May 1909 – 22 December 1909',
    '|vice_título=Monarca', '|vice=[[Manuel II of Portugal|Manuel II]]', '|predecessor=[[Sebastião Teles]]', '}}'
].join('\n'));
for (const patch of [
    { term_start: '' }, { term_end: '' }, { term_end: 'Present' }, { term_end: '31 February 1909' },
    { term_end: '29 February 1900' }, { term_end: '4 May 1909' }, { term_start: '1909' },
    { monarch: 'Manuel II<ref>Fonte</ref>' }, { monarch: '' }, { vice: 'Outra pessoa' },
    { vice_título: 'Deputado' }, { mandato: '' }, { imagem: '' }, { sucedendo: '' }, { image_size: '300px' },
]) {
    assert.equal(plan({ ...office, ...patch }, kind), null, JSON.stringify(patch));
}
assert.match(plan({ ...office, term_end: '29 February 2000' }, kind).after, /29 February 2000/u);
assert.equal(plan(office, 'unknown-route'), null);
const duplicate = makeBox(office, '\n');
duplicate.parsed.fields.push(duplicate.parsed.fields[0]);
assert.equal(planInfoboxCompound(duplicate.parsed, { compound: kind }, () => true, duplicate.raw), null);
duplicate.parsed.fields.pop();
duplicate.parsed.fields[0].positional = true;
assert.equal(planInfoboxCompound(duplicate.parsed, { compound: kind }, () => true, duplicate.raw), null);

const fixed = {
    select: { coordinates: ['Valor original'], map: ['yes'] },
    fixedCompound: {
        sources: ['coordinates', 'map'],
        outputs: { latitude: '45.0536', longitude: '1.17' },
        conflicts: ['centro_mapa'],
    },
};
const fixedValues = { coordinates: 'Valor original', map: 'yes', título: 'Exemplo' };
const fixedPlan = plan(fixedValues, 'finite-map', '\n', () => true, fixed);
assert.match(fixedPlan.after, /\|latitude=45\.0536\n\|longitude=1\.17\n\|título=Exemplo/u);
for (const test of [
    { coordinates: 'Outra coordenada' }, { map: 'no' }, { latitude: '5.05' }, { centro_mapa: 'Centro' },
]) assert.equal(plan({ ...fixedValues, ...test }, 'finite-map', '\n', () => true, fixed), null);
assert.equal(plan(fixedValues, 'finite-map', '\n', () => true, { ...fixed, select: {} }), null);

const rugby = {
    columnGroups: [{
        prefixes: ['years', 'clubs', 'apps', 'points'],
        columns: ['ru_clubyears', 'ru_proclubs', 'ru_clubcaps', 'ru_clubpoints'],
        types: ['period', 'text', 'count', 'count'],
        required: true,
    }],
    rugbyPositionGate: true,
    wrapPortrait: true,
};
const career = {
    image: 'Retrato.png', position: '[[Rugby|Centro]]', years1: '2020–2022', clubs1: '[[Primeira Equipe]]',
    apps1: '15', points1: '0', years2: '2022-', clubs2: '[[Segunda Equipe|Equipe 2]]', apps2: '9', points2: '2',
};
const rugbyPlan = fields => plan(fields, 'numbered-columns', '\n', () => true, rugby);
const careerResult = rugbyPlan(career);
assert.deepEqual(careerResult.outputs, [
    'ru_clubyears', 'ru_proclubs', 'ru_clubcaps', 'ru_clubpoints', 'ru_position', 'ru_currentposition', 'image',
]);
assert.match(careerResult.after, /\|image=\[\[Ficheiro:Retrato\.png\|frameless\]\]/u);
assert.match(careerResult.after, /\|ru_position=\[\[Rugby\|Centro\]\]\n\|ru_currentposition=\[\[Rugby\|Centro\]\]/u);
assert.match(careerResult.after, /\|ru_proclubs=\[\[Primeira Equipe\]\]<br \/>\[\[Segunda Equipe\|Equipe 2\]\]/u);
assert.match(careerResult.after, /\|ru_clubcaps=15<br \/>9\n\|ru_clubpoints=0<br \/>2/u);
for (const patch of [
    { ru_currentposition: '' }, { ru_proclubs: '' }, { position: '' }, { apps2: '' }, { clubs01: 'Clube' },
    { clubs2: '{{Ubl|Equipe|Outra}}' }, { clubs2: '[[Outro]]<ref>Fonte</ref>' }, { years2: '2022-2020' },
    { alt: 'Descrição ainda presente' }, { image_size: '300px' },
]) assert.equal(rugbyPlan({ ...career, ...patch }), null, JSON.stringify(patch));

console.log('Compound infobox tests passed');
