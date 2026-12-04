'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const runtime = path.resolve(process.argv[2]);
const { version } = require(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
const stem = 'RevisaWiki_v' + version.replaceAll('.', '_');
const requested = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.join(runtime, stem + requested + '.js'));
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const control = "\n\n'''Exemplo''' tem uma fonte.<ref>Fonte de controle.</ref>\n\n<references />\n";
let tests = 0;

function apply(box, additions = '', settings = {}) {
    const source = box + additions + control;
    const cfg = { ...options, ...settings };
    const run = value => api.calculate({ kind: 'adjust', source: value, originalSource: value, options: cfg });
    const result = run(source);
    assert.equal(result.localCompositionSafety.accepted, true);
    assert.deepEqual(result.preservation, []);
    assert.match(result.text, /\{\{Referências\}\}/u);
    assert.equal(run(result.text).text, result.text, 'A second click is stable');
    tests++;
    return result.text;
}

function values(text, title) {
    const nodes = api.v2221InfoboxPipelineNodes(text, options);
    const expected = nodes.find(node => node.depth === 0 && api.v2221InfoboxRead(node.raw)?.title === title);
    assert(expected, title + ' is present in the result');
    return Object.fromEntries(api.v2221InfoboxRead(expected.raw).fields.map(f => [f.key, f.value.trim()]));
}

for (const { source, target, expect } of [
    {
        source: '{{Infobox food|name=Exemplo|image=Example.jpg|image_size=175px|caption=Legenda|main_ingredient=Leite|creator=}}',
        target: 'Info/Alimento', expect: { nome: 'Exemplo', imagem: 'Example.jpg', imagem_tamanho: '175px',
            legenda: 'Legenda', ingredientes: 'Leite' },
    },
    {
        source: '{{Infobox library|name=Exemplo|location=[[Lisboa]]|collection_size=80 000|established={{Start date and age|1810}}}}',
        target: 'Info/Biblioteca', expect: { biblioteca_nome: 'Exemplo', localização: '[[Lisboa]]',
            tamanho_acervo: '80 000', estabelecida: '{{Start date and age|1810}}' },
    },
    {
        source: '{{Infobox play|name=Exemplo|writer=Autora|premiere_date={{Start date|1666|06|04|df=yes}}|chorus=}}',
        target: 'Info/Peça de teatro', expect: { nome: 'Exemplo', autor: 'Autora',
            dataestreia: '{{Start date|1666|06|04|df=yes}}' },
    },
    {
        source: '{{Infobox video game|title=Exemplo|image=<!-- imagem reservada -->|engine=Motor|platforms=[[Microsoft Windows]]}}',
        target: 'Info/Jogo eletrônico', expect: { título: 'Exemplo', imagem: '<!-- imagem reservada -->',
            motor: 'Motor', plataforma: '[[Microsoft Windows]]' },
    },
    {
        source: '{{Infobox film|name=Exemplo|director=Autora|runtime=46 seconds|released={{Film date|1895|03|22|df=y}}}}',
        target: 'Info/Filme', expect: { nome: 'Exemplo', direção: 'Autora', duração_seg: '46',
            lançamento: '{{Film date|1895|03|22|df=y}}' },
    },
    {
        source: '{{Infobox film|name=Exemplo|runtime=104 minutes <ref name="dur">Fonte da duração.</ref>}}',
        target: 'Info/Filme', expect: { nome: 'Exemplo', duração: '104 <ref name="dur">Fonte da duração.</ref>' },
    },
    {
        source: '{{Infobox physical quantity|name=Exemplo|symbols={{mvar|R}}|unit=ohm (Ω)|dimension=<math>\\mathsf{M}\\mathsf{L}^{2}</math>}}',
        target: 'Info/Grandeza física', expect: { nome: 'Exemplo', simbolos: '{{mvar|R}}',
            unidade_si: 'ohm (Ω)', dimensao: '<math>\\mathsf{M}\\mathsf{L}^{2}</math>' },
    },
    {
        source: '{{Infobox journal|title=Revista|discipline=Ciência|publisher=Editora|language=}}',
        target: 'Info/Revista científica', expect: {
            título: 'Revista', disciplina: 'Ciência', editora: 'Editora', língua: '[[Língua inglesa|Inglês]]' },
    },
    {
        source: '{{Infobox journal|title=Revista|discipline=Ciência|publisher=Editora|language=Francês}}',
        target: 'Info/Revista científica', expect: {
            título: 'Revista', disciplina: 'Ciência', editora: 'Editora', língua: 'Francês' },
    },
    {
        source: '{{Infobox ethnic group|grupo=Exemplo|população=900|regiões=[[País]], no centro|línguas=Língua local}}',
        target: 'Info/Grupo étnico', expect: {
            grupo: 'Exemplo', população: '900', população_embed: '[[País]], no centro', línguas: 'Língua local',
            tablehdr: 'Regiões com população significativa' },
    },
    {
        source: "{{Infobox physical quantity|name=Exemplo|symbols={{vec|{{math|''v''}}}}|derivations={{math|1=''v'' = ''l'' / ''t''}}}}",
        target: 'Info/Grandeza física', expect: {
            nome: 'Exemplo', simbolos: "{{vec|{{math|''v''}}}}", derivacoes: "{{math|1=''v'' = ''l'' / ''t''}}" },
    },
]) assert.deepEqual(values(apply(source), target), expect);

for (const { source, target, key, value } of [
    { source: '{{Info/Alimento|ingredientes principais=Leite}}', target: 'Info/Alimento', key: 'ingredientes', value: 'Leite' },
    { source: '{{Info/Biblioteca|tamanho da coleção=80 000}}', target: 'Info/Biblioteca', key: 'tamanho_acervo', value: '80 000' },
    { source: '{{Info/Algoritmo|tempo médio=<math>O(n)</math>}}', target: 'Info/Algoritmo', key: 'caso_medio', value: '<math>O(n)</math>' },
    { source: '{{Info/Filme|diretor do filme=Autora}}', target: 'Info/Filme', key: 'direção', value: 'Autora' },
    { source: '{{Info/Televisão|título=Exemplo|campo_inventado=Valor}}', target: 'Info/Televisão', key: 'campo_inventado', value: 'Valor' },
    { source: '{{Info/Biografia|nome=Exemplo|conselheiro_de_doutorado=Pessoa}}', target: 'Info/Biografia', key: 'orientador', value: 'Pessoa' },
    { source: '{{Info/Titular de cargo|nome=Exemplo|cargo2=Governadora}}', target: 'Info/Titular de cargo', key: 'título2', value: 'Governadora' },
    { source: '{{Info/Futebolista|nome=Exemplo|clube_actual=Equipe}}', target: 'Info/Futebolista', key: 'actualclube', value: 'Equipe' },
    { source: '{{Info/Montanha|nome=Exemplo|Última erupção=1984}}', target: 'Info/Montanha', key: 'última_erupção', value: '1984' },
]) assert.equal(values(apply(source), target)[key], value);

const conflict = apply('{{Info/Alimento|ingredientes=Leite|ingrediente_principal=Água|tamanho da imagem=165px}}');
assert.deepEqual(values(conflict, 'Info/Alimento'),
    { ingredientes: 'Leite', ingrediente_principal: 'Água', imagem_tamanho: '165px' });
const fallbackConflict = apply('{{Info/Alimento|nomealternativo=|nomes alternativos=Outro}}');
assert.deepEqual(values(fallbackConflict, 'Info/Alimento'), { nomealternativo: '', 'nomes alternativos': 'Outro' });
const translatedConflict = apply('{{Info/Biografia|nome=Exemplo|periodo_atividade=2000–2010|years_active=2020–2030}}');
assert.deepEqual(values(translatedConflict, 'Info/Biografia'),
    { nome: 'Exemplo', periodo_atividade: '2000–2010', years_active: '2020–2030' });

for (const source of [
    '{{Infobox film|name=Exemplo|runtime=46 seconds|duração_seg=47}}',
    '{{Infobox film|name=Exemplo|runtime=longa-metragem}}',
    '{{Infobox film|name=Exemplo|runtime=46 seconds|extra=valor inédito}}',
    '{{Infobox film|name=Exemplo|released={{Film date|1895|02|29|df=y}}}}',
    '{{Infobox food|name=Exemplo|main_ingredient=Leite|type=full}}',
    '{{Infobox food|name=Exemplo|creator=<!-- preservar instrução -->}}',
    '{{Infobox physical quantity|name=Exemplo|dimension=wikidata}}',
    '{{Infobox person|name=Exemplo|birth_name=Nome}}',
    '{{Infobox writer|name=Exemplo|notable_works=Obra|occupation={{flatlist|style=color:red|1=* Escritor}}}}',
    '{{Infobox writer|name=Exemplo|notable_works=Obra|occupation={{cslist|Escritor|{{Desconhecido}}}}}}',
    '{{Infobox journal|title=Revista|discipline=Ciência|publisher=Editora|language=<!-- idioma omitido -->}}',
    '{{Infobox library|name=Exemplo|location=[[Lisboa]]|logo=<!-- reserva -->Not a file<!-- observação -->}}',
    '{{Infobox library|name=Exemplo|location=[[Lisboa]]|caption=Vista{{sfn|Pessoa|2002|p=123|ref=X}}}}',
    '{{Infobox ethnic group|grupo=Exemplo|população=900|regiões=País|população_embed=Outro valor}}',
]) {
    const title = api.v2221InfoboxRead(source).title;
    const output = apply(source);
    if (version === '2.5' && source.includes('<!-- preservar instrução -->')) {
        assert(output.includes('{{Info/Alimento'));
        assert(output.includes('<!-- preservar instrução -->'));
    } else if (version === '2.5' && source.includes('população_embed=Outro valor')) {
        assert.equal(values(output, 'Info/Grupo étnico').população_embed, 'Outro valor');
    } else values(output, title);
}

const literal = '<nowiki>{{Info/Filme|diretor do filme=Autora}}</nowiki>';
assert.ok(apply(literal).includes(literal));
const citation = '<ref>{{Info/Filme|diretor do filme=Autora}}</ref>';
assert.ok(apply('Trecho.' + citation).includes(citation));
const foreign = '{{Infobox play|name=Exemplo|writer=Autora}}';
values(apply(foreign, '', { automaticParameterNames: false }), 'Infobox play');
values(apply(foreign, '', { v2221InfoboxSourceWiki: 'fr' }), 'Infobox play');

const season = '{{Infobox television season|image=|bg_colour=#2211FF|num_episodes=10|network=[[CBeebies]]<br>[[BBC iPlayer]]' +
    '|first_aired={{Start date|2026|10|12|df=y}}|last_aired={{End date|2026|10|23|df=y}}}}';
const seasonSettings = { pageTitle: 'Balamory_(6.ª_temporada)' };
const seasonValues = values(apply(season, '', seasonSettings), 'Info/Temporada de série');
assert.equal(seasonValues.anterior, '[[:en:Balamory series 5|5.ª temporada]]');
assert.equal(seasonValues.data_início, '{{Data de início|2026|10|12}}');
assert.equal(seasonValues.data_fim, '{{Data de fim|2026|10|23}}');
for (const other of [
    { source: season, settings: { pageTitle: 'Balamory (5.ª temporada)' } },
    { source: season.replace('episodes=10', 'episodes=11'), settings: seasonSettings },
    { source: season.replace('|image=', '|prev_season=Outra escolha|image='), settings: seasonSettings },
]) values(apply(other.source, '', other.settings), 'Infobox television season');

console.log(JSON.stringify({ mode: requested || 'core', tests, wikipediaWrites: 0, status: 'passed' }));
