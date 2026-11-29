'use strict';
// A narrowly scoped derivative of the frozen release, without rebuilding its catalogues.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),parser=require('@babel/parser');
const ROOT=path.resolve(__dirname,'..'),BASE='2.22.2',VERSION='2.22.2.1',FROM=path.join(ROOT,'dist',BASE),OUT=path.resolve(process.argv[2]||path.join(ROOT,'dist',VERSION));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),pin=b=>({bytes:Buffer.byteLength(b),sha256:sha(b)});
function walk(n,fn){if(!n||typeof n!=='object')return;fn(n);for(const[k,v]of Object.entries(n)){if(['loc','start','end','extra'].includes(k))continue;if(Array.isArray(v))v.forEach(x=>walk(x,fn));else if(v&&typeof v==='object')walk(v,fn);}}
function declaration(s){const found=[];walk(parser.parse(s),n=>{if(n.type==='FunctionDeclaration'&&n.id?.name==='v2221CitationPreferredKey')found.push(n);});assert.equal(found.length,1);return found[0];}
function bump(s){return s.replace(/(['"])2\.22\.2\1/g,(_,q)=>q+VERSION+q).replace(/RevisaWiki\.catalogs\.2\.22\.2(?![.\d])/g,'RevisaWiki.catalogs.'+VERSION).replace(/_v2_22_2(?!_1)/g,'_v2_22_2_1');}
function once(s,a,b){assert.equal(s.split(a).length-1,1,'Unique frozen splice');return s.replace(a,()=>b);}
const manifestBytes=fs.readFileSync(path.join(FROM,'MANIFESTO_RUNTIME.json')),manifest=JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes),'87b51eea95a1a1199a116cf91c108ec75809077beacb0e7c5b26b5912b9ab5e4');
for(const[n,p]of Object.entries(manifest.files))assert.deepEqual(pin(fs.readFileSync(path.join(FROM,n))),p,'Frozen baseline '+n);
assert(!fs.existsSync(OUT),'Preserve any earlier build');fs.mkdirSync(OUT,{recursive:true});
const source=fs.readFileSync(path.join(ROOT,'src/v2_22_1/citation_repairs.js'),'utf8'),sourceNode=declaration(source);
const sourceGuard=source.slice(sourceNode.body.start+1,source.indexOf(' const roleMap=',sourceNode.body.start));
assert(sourceGuard.includes('v22221PeriodicalRoles')&&sourceGuard.includes("if(key==='magazine')return 'revista'"));
const oldRulesName='RevisaWiki_v2_22_2_regras.js',oldRulesText=fs.readFileSync(path.join(FROM,oldRulesName),'utf8'),oldRules=require(path.join(FROM,oldRulesName));
const node=declaration(oldRulesText),params=node.params.map(p=>p.name);assert.equal(params.length,2);assert(params.every(p=>/^[A-Za-z_$][\w$]*$/.test(p)));
const guard=sourceGuard.replace(/\bkey\b/g,params[0]).replace(/\breader\b/g,params[1]);
const factoryBefore=oldRules.factory.toString(),factoryNode=declaration(factoryBefore),factoryGuard=sourceGuard.replace(/\bkey\b/g,factoryNode.params[0].name).replace(/\breader\b/g,factoryNode.params[1].name);
const factoryAfter=factoryBefore.slice(0,factoryNode.body.start+1)+factoryGuard+factoryBefore.slice(factoryNode.body.start+1);
const nextRules=bump(oldRulesText.slice(0,node.body.start+1)+guard+oldRulesText.slice(node.body.start+1));
assert.equal(nextRules.replace(guard,''),bump(oldRulesText),'Rules differ only by the exact guard and version metadata');
const oldFactoryHash=sha(factoryBefore),newFactoryHash=sha(factoryAfter);assert.equal(oldFactoryHash,manifest.additionalRulesFunctionSha256);
const files={},rows=[];
for(const[n,expected]of Object.entries(manifest.files)){
 const raw=fs.readFileSync(path.join(FROM,n));let next=raw;
 if(n.endsWith('.js')&&!n.startsWith('Chamada_fixa_')){
  let s=raw.toString('utf8');
  if(n===oldRulesName)s=nextRules;
  else{
   if(n.endsWith('_completo.js'))s=once(s,oldRulesText,nextRules);
   s=bump(s).replaceAll(oldFactoryHash,newFactoryHash);
  }
  next=Buffer.from(s);
 }
 const dest=n.replaceAll('_v2_22_2','_v2_22_2_1');fs.mkdirSync(path.dirname(path.join(OUT,dest)),{recursive:true});fs.writeFileSync(path.join(OUT,dest),next);
 if(dest.endsWith('.js')){parser.parse(next.toString());assert.equal(next.toString().normalize('NFC'),next.toString(),'Native NFC stability');assert(!/\{\{(?:safesubst|subst)\s*:/i.test(next.toString()));assert(!next.includes(Buffer.from('~~~')));}
 if(!dest.endsWith('_completo.js'))assert(next.length<2097152,'Native installable size');
 files[dest]=pin(next);rows.push({file:dest,baseFile:n,basePin:expected,pin:files[dest]});
}
const nextRulesObject=require(path.join(OUT,'RevisaWiki_v2_22_2_1_regras.js'));assert.equal(sha(nextRulesObject.factory.toString()),newFactoryHash);assert.deepEqual(nextRulesObject.infoboxManifest,oldRules.infoboxManifest);
for(const suffix of ['dados','catalogo']){const a=require(path.join(FROM,'RevisaWiki_v2_22_2_'+suffix+'.js')),b=require(path.join(OUT,'RevisaWiki_v2_22_2_1_'+suffix+'.js'));assert.equal(b.version,VERSION);const key=suffix==='dados'?'packed':'data';assert.deepEqual(b[key],a[key],'Decoded catalogue is unchanged');}
const receipt={kind:'single-function-publication-field-hotfix',version:VERSION,baseVersion:BASE,baseRuntimeManifestSha256:sha(manifestBytes),runtimeChanges:['Preserve jornal, periódico and revista; localize journal, newspaper and magazine.'],sourceInputs:{'src/v2_22_1/citation_repairs.js':pin(source),'scripts/build_hotfix_v22221.cjs':pin(fs.readFileSync(__filename))},oldRulesFunctionSha256:oldFactoryHash,additionalRulesFunctionSha256:newFactoryHash,packedCatalogSha256:manifest.packedCatalogSha256,additionalCatalogSha256:manifest.additionalCatalogSha256,infoboxManifestSha256:manifest.infoboxManifestSha256,cataloguesAndInfoboxShardUnchanged:true,onlyFunctionInsertionAndVersionMetadataOrIntegrityHashesChanged:true,files,wikipediaWrites:0};
fs.writeFileSync(path.join(OUT,'MANIFESTO_RUNTIME.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({status:'built',version:VERSION,runtimeFiles:rows.length,maximumInstallableBytes:Math.max(...rows.filter(r=>!r.file.endsWith('_completo.js')).map(r=>r.pin.bytes)),cataloguesUnchanged:true}));
