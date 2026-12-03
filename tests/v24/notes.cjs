'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const api = require(path.resolve(process.argv[2] || 'dist/2.4/RevisaWiki_v2_4.js'));
const cfg = api.v210SerializableOptions({...api.defaults,namespaceNumber:0,contentModel:'wikitext',
    pageTitle:'Exemplo',autoPreview:false,registryDoiCheck:false});
const footnote = 'Uma explicação completa sobre o assunto para quem lê o verbete.';
const legacy = '{{Nota|' + footnote + '}}';
const combined = '{{Notas e referências}}';
const plain = '{{Referências}}';
const bank = '\n<ref name="fonte">Uma fonte da lista.</ref>\n';
const withBank = name => '{{' + name + '|refs=' + bank + '}}';
let checks = 0;

function assertChange(label, source, expected, options = cfg) {
    const plan = api.v2221ReferencePlan(source, options);
    assert.equal(plan.text, expected, label);
    if (plan.edits.length) assert(api.v2221ReferenceProof(source, plan.text, plan, options), label + ' proof');
    assert.equal(api.v2221ReferencePlan(plan.text, options).text, expected, label + ' replay');
    checks++;
}

const row = (text, collector = combined) => text + '\n\n' + collector;
const buffered = (text, collector = 'Notas e referências') => row(text, withBank(collector));
const citation = '<ref>Fonte do verbete.</ref>';
const ordinary = 'Uma frase.' + citation;
const source = 'Uma frase.' + legacy + citation;
const expanded = source.replace('{{Nota|','{{Nre|');
assertChange('legacy inline note keeps combined', row(source), row(expanded));
assertChange('legacy after italic close', row(source.replace('frase.', "''frase''.")), row(expanded.replace('frase.', "''frase''.")));
assertChange('ordinary references without notes', row(ordinary), row(ordinary,plain));
assertChange('empty combined bank retains exact definitions',buffered('Uma frase.<ref name="fonte" />'),buffered('Uma frase.<ref name="fonte" />','Referências'));
assertChange('recovered note preserves named bank',buffered('Uma frase.'+legacy+'<ref name="fonte" />'),
    buffered('Uma frase.'+legacy.replace('{{Nota|','{{Nre|')+'<ref name="fonte" />'));
for (const [label, text] of [
    ['old explicit ref pair', '{{Ref|chave}} Uma frase.'+legacy+citation],
    ['old literal anchor target', source+' [[#ref_qualificador|marcador]]'],
    ['encoded old target', source+' [[Exemplo%23endnote%5Fidentificador|marcador]]'],
    ['authored Cite ID', source+' [[#cite_note-fonte-2|fonte anterior]]'],
    ['additional legacy argument',source.replace(legacy,'{{Nota|'+footnote+'|outro}}')],
    ['historical anchor instead of prose',source.replace(legacy,'{{Nota|identificador_histórico-1}}')],
    ['template embedded in reference','Uma frase.<ref>Uma frase.'+legacy+'</ref>'],
    ['quoted material','Uma frase. “Uma frase.'+legacy+'”'+citation],
    ['literal example','Uma frase. <nowiki>Uma frase.'+legacy+'</nowiki>'+citation+'<ref group="nota">Nota real.</ref>'],
    ['nested dynamic owner','Uma frase.{{Conteúdo|Uma frase.'+legacy+'}}'+citation],
    ['blank explanatory producer',ordinary+'{{Nota| }}'],
    ['actual native notes',ordinary+'<ref group="lower-alpha">Nota ativa.</ref>'],
    ['custom group remains',ordinary+'<ref group="custom">Entrada.</ref>'],
    ['translation helper stays opaque',ordinary+'{{Conteúdo|assunto=sentido}}'],
    ['heading linked through title',ordinary+' [[Exemplo#Notas_e_referências|notas]]'],
    ['heading linked through escape',ordinary+' [https://example.org#Notas_e_refer%C3%AAncias notas]'],
    ['heading targeted legacy encoding',ordinary+' [[Exemplo#Notas_e_refer.C3.AAncias|notas]]'],
    ['heading targeted by HTML entity',ordinary+' [[Exemplo&#35;Notas|notas]]'],
    ['unclosed container','<div>Uma frase.'+legacy+citation],
    ['no Cite entries','Uma frase.'],
]) assertChange(label,row(text),row(text));
for (const collector of ['{{Notas e referências|grupo=Especial}}','{{Notas e referências|extra_notas=Nota adicional}}']) {
    assertChange('functional collector remains',row(source,collector),row(source,collector));
}
assertChange('setting off',row(source),row(source),{...cfg,unifiedNotesReferences:false});

const paired = '\n\n{{Notas}}\n\n{{Referências}}';
const normalNote = ordinary+'<ref group="nota">Uma nota.</ref>';
for (const footer of ['{{Lista de mares}}','{{Microsoft Office}}','{{Exploração polar}}\n{{Coord|90|0|N|0|0|E|region:XN|display=title}}']) {
    assertChange('verified independent footer',normalNote+paired+'\n\n'+footer,row(normalNote)+'\n\n'+footer);
}
const nested = 'Uma frase.{{nota de rodapé|Explicação. <ref name="interna">Fonte citada na nota.</ref>}}';
assertChange('nested ordinary reference remains in its note',nested+paired+'\n\n{{Esboço-aeronáutica}}',row(nested)+'\n\n{{Esboço-aeronáutica}}');
assertChange('unknown footer stays closed',normalNote+paired+'\n\n{{Navegação incerta}}',normalNote+paired+'\n\n{{Navegação incerta}}');

for (const input of ['data= |date=31 de março de 1938','date= |data=31 de março de 1938',
    'date=31 de março de 1938|data=31 de março de 1938']) {
    const raw = '{{Citar revista|titulo=Exemplo|'+input+'|revista=Revista}}';
    const out = api.v2222CitationFieldsPlan(raw,cfg);
    assert.equal(out.text,'{{Citar revista|título=Exemplo|data=31 de março de 1938|revista=Revista}}');
    assert(api.v2222CitationFieldsProof(raw,out.text,out,cfg));
    checks++;
}
for (const input of ['data=1938|date=1939','data= |date=1938|ano=1939',
    'data=1938|date= |date=1939','data= |date={{Outra}}']) {
    const raw = '{{Citar revista|título=Exemplo|'+input+'|revista=Revista}}';
    assert.equal(api.v2222CitationFieldsPlan(raw,cfg).text,raw);
    checks++;
}

const project = {...cfg, namespaceNumber:4, pageTitle:'Wikipédia:Discussão de exemplo'};
const thread = '== Tópico ==\nMensagem.<ref>Fonte da mensagem.</ref>\n\n';
for (const template of ['{{Referências em discussão}}','{{Referências-discussão}}']) {
    const input = thread + template;
    assert.equal(api.calculate({kind:'adjust',source:input,originalSource:input,options:project}).text,input);
    checks++;
}
for (const input of [thread+'{{Referências-discussão}}\n\nOutra mensagem.<ref>Outra fonte.</ref>',
    thread+'{{Referências-discussão|grupo=nota}}', thread+'<nowiki>{{Referências-discussão}}</nowiki>']) {
    const r = api.calculate({kind:'adjust',source:input,originalSource:input,options:project});
    assert(r.text.includes(input));
    assert(r.text.slice(input.length).includes(plain));
    assert.deepEqual(r.preservation,[]);
    checks++;
}

for (const [index, file] of process.argv.slice(3).entries()) {
    const original = fs.readFileSync(path.resolve(file),'utf8');
    const legacyCount = (original.match(/\{\{Nota\|/g)||[]).length;
    assert(legacyCount > 0);
    const options = {...cfg,pageTitle:index===0?'Comet (navegador)':'GGUF'};
    for (const source of [original,original.replace(/\{\{Nota\|[^{}]+}}/g,'')]) {
        const r = api.calculate({kind:'adjust',source,originalSource:source,options});
        assert.deepEqual(r.preservation,[]);
        assert.equal(r.localCompositionSafety.accepted,true);
        const before = api.v2221ReferenceRows(source).find(r=>r.descriptor.combined)?.descriptor;
        const after = api.v2221ReferenceRows(r.text).find(r=>r.descriptor.default)?.descriptor;
        assert(before && after);
        assert.equal(after.bank,before.bank);
        assert.equal(after.combined,source===original);
        assert.equal((r.text.match(/\{\{Nre\|/g)||[]).length,source===original?legacyCount:0);
        assert.equal(api.calculate({kind:'adjust',source:r.text,originalSource:r.text,options}).text,r.text);
        checks++;
    }
}
console.log(JSON.stringify({version:api.version,suite:'reference-notes',checks,wikipediaWrites:0}));
