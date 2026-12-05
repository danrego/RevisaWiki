'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const folder = path.resolve(process.argv[2] || 'dist/2.6');
const mode = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.join(folder, 'RevisaWiki_v2_6' + mode + '.js'));
const options = { ...api.defaults, pageTitle:'Exemplo', namespaceNumber:0, contentModel:'wikitext',
    autoPreview:false, registryDoiCheck:false };

let passed = 0;
function inline(source, expected, override = {}) {
    const cfg = { ...options, ...override };
    const plan = api.v2222LayoutInlinePlan(source,cfg);
    assert.equal(plan.text,expected,source);
    assert.equal(api.v2222LayoutInlinePlan(expected,cfg).text,expected,'A segunda análise tem de ser estável');
    passed++;
}

inline('{{Multiple image|direction=horizontal|align=right|perrow=2|total_width=300|image1=Exemplo.jpg|caption1=[[Local]]|alt1=Descrição|width1=100|height1=50}}',
    '{{Imagem múltipla|direção=horizontal|alinhar=right|porlinha=2|largura_total=300|imagem1=Exemplo.jpg|legenda1=[[Local]]|alt1=Descrição|largura1=100|altura1=50}}');
inline('{{Multiple image|image1=A.jpg|imagem1=B.jpg|caption1=Rótulo}}',
    '{{Imagem múltipla|image1=A.jpg|imagem1=B.jpg|legenda1=Rótulo}}');
inline('{{Montagem fotográfica|foot_montage=[[Local]]|photo1=A.jpg}}',
    '{{Montagem fotográfica|legenda=[[Local]]|photo1=A.jpg}}');
inline('{{Montagem fotográfica|foot_montage=[[Local]]|legenda=Outra}}',
    '{{Montagem fotográfica|foot_montage=[[Local]]|legenda=Outra}}');
inline('{{Commons|Category:Exemplos}}','{{Commonscat|Exemplos}}');
inline('{{Commons|Category:Exemplos|Rótulo}}','{{Commons|Category:Exemplos|Rótulo}}');
inline('{{Correlatos|commons=Category:Exemplos|wikiquote=Exemplo}}',
    '{{Correlatos|commons=Category:Exemplos|wikiquote=Exemplo}}');
inline('{{Commons|Galeria}}','{{Commons|Galeria}}');
inline('{{Info prêmios de artista|Tamanho da imagem = 150px|alt=Rótulo}}',
    '{{Info prêmios de artista|tamanho da imagem = 150px|alt=Rótulo}}');
inline('{{Info prêmios de artista|Tamanho da imagem=100px|tamanho da imagem=150px}}',
    '{{Info prêmios de artista|Tamanho da imagem=100px|tamanho da imagem=150px}}');
inline('{{Info/Documento de identificação|name = Passaporte nacional}}','{{Info/Documento de identificação|Nome do documento = Passaporte nacional}}');
inline('{{Info/Programa de rádio|país= {{flagicon|Portugal}} [[Portugal]] }}',
    '{{Info/Programa de rádio|país= [[Portugal]] }}');
inline('{{Info/Conflito militar|país={{POR}}}}','{{Info/Conflito militar|país={{POR}}}}');
inline('{{Info/Erupção|VEI=3<ref name="n">Fonte.</ref>}}','{{Info/Erupção|IEV=3<ref name="n">Fonte.</ref>}}');
inline('{{Info/Erupção|VEI=3|IEV=4}}','{{Info/Erupção|VEI=3|IEV=4}}');
inline('{{Info/Erupção|VEI=3|legenda=Texto<!-- comentário -->}}',
    '{{Info/Erupção|IEV=3|legenda=Texto<!-- comentário -->}}');
inline('{{Info/Musical|produção=\n* 2001 – Lisboa\n* 2003 – Porto\n}}',
    '{{Info/Musical|produções=\n* 2001 – Lisboa\n* 2003 – Porto\n}}');
inline('{{Info/Musical|produção=Ana Silva}}','{{Info/Musical|produção=Ana Silva}}');
inline('{{Info/Equipe de esporte eletrônico|imagem_tamanho=150px}}','{{Info/Equipe de esporte eletrônico|imagem-tamanho=150px}}');
inline('{{Info/País|moedaISO=ABC|moeda_ISO=ABC}}','{{Info/País|moeda_ISO=ABC}}');
inline('{{Info/País|moedaISO=ABD|moeda_ISO=ABC}}','{{Info/País|moedaISO=ABD|moeda_ISO=ABC}}');
inline('{{Info/País|Fuso_Horário=[[UTC]]|diferença_UCT=+1}}','{{Info/País|Fuso_Horário=[[UTC]]|diferença_UCT=+1}}');
inline('Texto.\n\n[[CategoriÁtomos| ]]\n[[Categoria:Ciência]]','Texto.\n\n[[Categoria:Átomos| ]]\n[[Categoria:Ciência]]');
inline('Texto.\n\n[[:CategoriÁtomos| ]]','Texto.\n\n[[:CategoriÁtomos| ]]');
inline('Texto.\n\n[[Categoria:Átomos|A]]\n[[Categoria:Átomos|B]]','Texto.\n\n[[Categoria:Átomos|A]]\n[[Categoria:Átomos|B]]');
inline('Texto.\n\n[[Categoria:Átomos|A]]\n[[Categoria:Ciência]]\n[[Categoria:Átomos|A]]',
    'Texto.\n\n[[Categoria:Átomos|A]]\n[[Categoria:Ciência]]\n');
inline('Texto.\n\n[[Categoria:Consolas de jogos eletrónicos da sétima geração\u200e|Chave\u200e]]',
    'Texto.\n\n[[Categoria:Consolas de jogos eletrónicos da sétima geração|Chave\u200e]]');
inline('[[Ficheiro:A.jpg|miniaturada|150px|alt=Alt|[[Legenda]]]]',
    '[[Ficheiro:A.jpg|miniatura|150px|alt=Alt|[[Legenda]]]]');
inline('[[Ficheiro:A.jpg|miniatura|150px|miniaturada]]','[[Ficheiro:A.jpg|miniatura|150px|miniaturada]]');
inline('[[Ficheiro:A.jpg|miniatura|150px|miniatura|Legenda]]','[[Ficheiro:A.jpg|miniatura|150px|Legenda]]');
inline('[[Ficheiro:A.jpg|frame|miniatura|150px|Legenda]]','[[Ficheiro:A.jpg|frame|miniatura|150px|Legenda]]');
inline('[[Ficheiro:A.jpg|miniatura|150px|alt=Um|alt=Dois|Legenda]]',
    '[[Ficheiro:A.jpg|miniatura|150px|alt=Um|alt=Dois|Legenda]]');
inline('Parágrafo.\n\n*\n\nOutro parágrafo.','Parágrafo.\n\n\n\nOutro parágrafo.');
inline('Parágrafo.\n\n;\n\nOutro parágrafo.','Parágrafo.\n\n\n\nOutro parágrafo.');
inline('*\n** Item com recuo\n* Outro item','*\n** Item com recuo\n* Outro item');
inline('<nowiki>\n\n*\n\n</nowiki>','<nowiki>\n\n*\n\n</nowiki>');
inline('[[Ficheiro:A.jpg|miniaturada|150px|Legenda]]','[[Ficheiro:A.jpg|miniaturada|150px|Legenda]]',{images:false});
inline('{{Info/Equipe de esporte eletrônico|imagem_tamanho=150px}}',
    '{{Info/Equipe de esporte eletrônico|imagem_tamanho=150px}}',{infoboxes:false});

function portals(source, expected) {
    const plan = api.v2221LayoutPortalsPlan(source,options);
    assert.equal(plan.text,expected,source);
    assert.equal(api.v2221LayoutPortalsPlan(expected,options).text,expected,'Portais estáveis');
    passed++;
}
portals('{{Portal3|Biologia|Evolução|Genética|}}','{{Portal3|Biologia|Evolução|Genética}}');
portals('{{Portal3|Biologia|Evolução|Genética|}}\n{{Portal3|Música}}',
    '{{Portal3|Biologia|Evolução|Genética|Música}}\n');
portals('{{Portal3|Rleigião|Religião}}','{{Portal3|Religião}}');
portals('{{Portal3|Rleigião|História}}','{{Portal3|Rleigião|História}}');
portals('{{Portal3|1=Evolução|3=Genética}}','{{Portal3|1=Evolução|3=Genética}}');
portals('{{Portal3|Evolução||Genética}}','{{Portal3|Evolução||Genética}}');
portals('{{Portal3|Trem|Trens|Comboios|Música}}','{{Portal3|Trem|Música}}');
portals('{{Portal3|Asteca|Astecas}}','{{Portal3|Asteca}}');
portals('{{Portal3|Rio de Janeiro|Rio de Janeiro (cidade)}}','{{Portal3|Rio de Janeiro|Rio de Janeiro (cidade)}}');

function subjects(source, expected, override = {}) {
    const cfg = { ...options, ...override };
    const candidates = api.v2221FocusedPortalRequests(source,cfg);
    for (const portal of expected) assert(candidates.includes(portal),portal+' em '+source);
    passed++;
}
subjects('{{Info/Discografia de artista|artista=Exemplo}}\nExemplo.\n\n[[Categoria:Discografias de Exemplo]]',['Música']);
subjects('{{Info/Telescópio|nome=Exemplo}}\nExemplo.\n\n[[Categoria:Telescópios robóticos]]',['Astronomia']);
subjects('{{Info/Navio|nome=Exemplo}}\nExemplo.\n\n[[Categoria:Navios de 2000]]',['Náutico']);
subjects('{{Info/Televisão/Temporada|nome=Exemplo}}\nExemplo.\n\n[[Categoria:Temporadas de séries de televisão de 2000]]',['Séries de televisão']);
subjects('{{Info/Acidente aéreo|local=[[Monte Exemple]], [[Antártida]]}}\nExemplo.\n\n[[Categoria:Acidentes e incidentes aéreos na Antártida]]',['Antártida','Aviação']);
subjects('{{Info/Torneio de Futebol|nome=Exemplo}}\nExemplo.\n\n[[Categoria:Competições de futebol dos Estados Unidos]]',['Futebol','Estados Unidos']);
const unrelated = "{{Info/Biografia|nome=[[Evento esportivo]]|nascimento_data=}}\n'''Exemplo''' reúne controvérsias do evento.\n\n[[Categoria:Listas sobre Olimpíadas]]";
assert(!api.v2217PortalCandidates(unrelated,options).includes('Biografias'));
passed++;
const person = "{{Info/Biografia|nome=Exemplo|nascimento_data={{dni|1900|1|1}}}}\n'''Exemplo''' foi atleta.";
assert(api.v2217PortalCandidates(person,options).includes('Biografias'));
passed++;
for (const [owner, property] of [['Info/Biografia','nome'], ['Info/Nadador','nome'],
    ['Info/esporte/atleta','nome'], ['Info/Lutador de wrestling profissional','nome'], ['Info/Tenista','nometenista']]) {
    const source = '{{'+owner+'\n|'+property+" = Exemplo\n|data_nascimento = {{Dni|1|1|1900}}\n}}\n'''Exemplo''' foi atleta.";
    assert(api.v2217PortalCandidates(source,options).includes('Biografias'),owner);
    passed++;
}
const inlineBar = "{{Info/Taxonomia|nome=Exemplo}}\n'''Exemplo''' é um gênero.\n\n{{Barra de portal|Biologia|Zoologia}}\n\n[[Categoria:Culex]]";
assert.equal(api.v2221FocusedPortalsPlan(inlineBar,options).text,inlineBar);
assert.deepEqual(api.v222InferencePortalEdits(inlineBar,options),[]);
passed++;

function adjust(source) {
    const outcome = api.calculate({kind:'adjust',source,originalSource:source,options});
    assert.deepEqual(outcome.preservation,[]);
    assert(outcome.localCompositionSafety.accepted);
    passed++;
    return outcome.text;
}
const suffix = '[[Categoria:Exemplos|{{PAGENAME}}]]\n[[Categoria:Outros exemplos]]';
const ordered = adjust('Texto.\n\n[[Categoria:Exemplos|{{PAGENAME}}]]\n{{Portal3|Biologia}}\n[[Categoria:Outros exemplos]]');
assert(ordered.indexOf('{{Portal3|Biologia}}')<ordered.indexOf('[[Categoria:Exemplos|'));
assert(ordered.replace('{{NOMEDAPÁGINA}}','{{PAGENAME}}').includes(suffix));

const article = "{{Info/Taxonomia|nome=Exemplo|classe=Insecta|ordem=Diptera|família=Culicidae}}\n'''Exemplo''' é um gênero de mosquitos.\n\n{{Título em itálico}}\n[[Categoria:Culex]]";
const edited = adjust(article);
assert.match(edited,/\{\{Título em itálico\}\}[\s\S]*\{\{Portal3\|[^{}]*Biologia[^{}]*\}\}[\s\S]*\[\[Categoria:Culex\]\]/u);
assert.equal(adjust(edited),edited);

console.log(JSON.stringify({ suite:'layout', distribution:mode?'completa':'modular', passed }));
