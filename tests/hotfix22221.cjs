'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const bundle=process.argv[2]||'core',root=path.resolve(__dirname,'..'),api=require(path.join(root,'dist/2.22.2.1/RevisaWiki_v2_22_2_1'+(bundle==='complete'?'_completo':'')+'.js'));
assert.equal(api.version,'2.22.2.1');
const cfg={...api.defaults,namespaceNumber:0,contentModel:'wikitext',pageTitle:'Exemplo',autoPreview:false,registryDoiCheck:false};
const cases=[
 ['jornal-pt','Citar jornal','jornal=Jornal Exemplo','jornal=Jornal Exemplo'],
 ['periodico-pt','Citar periódico','periódico=Periódico Exemplo','periódico=Periódico Exemplo'],
 ['revista-pt','Citar revista','revista=Revista Exemplo','revista=Revista Exemplo'],
 ['journal-en','Citar periódico','journal=Periódico Exemplo','periódico=Periódico Exemplo'],
 ['newspaper-en','Citar jornal','newspaper=Jornal Exemplo','jornal=Jornal Exemplo'],
 ['magazine-en','Citar revista','magazine=Revista Exemplo','revista=Revista Exemplo'],
 ['website','Citar web','website=Site Exemplo|url=https://example.org/a','obra=Site Exemplo|url=https://example.org/a'],
 ['work','Citar web','work=Site Exemplo|url=https://example.org/a','obra=Site Exemplo|url=https://example.org/a'],
 ['publisher','Citar web','publisher=Editora Exemplo|url=https://example.org/a','publicado=Editora Exemplo|url=https://example.org/a'],
 ['book','Citar livro','editora=Editora Exemplo|ano=2020','editora=Editora Exemplo|ano=2020'],
 ['existing-obra','Citar periódico','obra=Periódico Exemplo','obra=Periódico Exemplo'],
 ['conflict','Citar periódico','jornal=Fonte A|obra=Fonte B','jornal=Fonte A|obra=Fonte B'],
];
let checks=0;const results=[];
for(const[id,template,before,expected]of cases){
 const src='Texto.<ref>{{'+template+'|título=Exemplo|'+before+'}}</ref>\n\n{{Referências}}',r=api.calculate({kind:'adjust',source:src,originalSource:src,options:cfg});
 assert(r.text.includes('|'+expected+'}}'),id+' exact values and fields: '+r.text);checks++;
 const repeat=api.calculate({kind:'adjust',source:r.text,originalSource:r.text,options:cfg});assert.equal(repeat.text,r.text,id+' idempotence');checks++;
 assert.equal((r.text.match(/<ref>/g)||[]).length,1);assert.equal((r.text.match(/<\/ref>/g)||[]).length,1);checks+=2;
 results.push({id,status:'passed'});
}
for(const[id,src]of [['protected','<nowiki>{{Citar periódico|jornal=Fonte}}</nowiki>'],['unrelated','{{Modelo desconhecido|jornal=Fonte|revista=Outra fonte}}']]){
 const r=api.calculate({kind:'adjust',source:src,originalSource:src,options:cfg});assert(r.text.includes(src),id);checks++;results.push({id,status:'passed'});
}
const report={kind:'targeted-citation-field-hotfix',version:api.version,bundle,status:'passed',cases:results.length,checks,results,fullCorpusRerun:false,browserSuiteRerun:false,wikipediaWrites:0};
if(process.env.REVISAWIKI_TEST_RECEIPT)fs.writeFileSync(process.env.REVISAWIKI_TEST_RECEIPT,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({status:report.status,version:api.version,bundle,cases:report.cases,checks}));
