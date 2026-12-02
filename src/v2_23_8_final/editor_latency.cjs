'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one editor code span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function patchBootstrap(source) {
    if (!source.startsWith('(function RevisaWikiRulesBootstrap(')) return source;
    // These scripts register independent data, but startup must wait for all
    // three byte, version and integrity checks. Leave the verified warm cache
    // and the published rules boot promise intact.
    source = replaceOnce(source,
        "if(root.RevisaWikiCatalogV222?.version!==t)await load(cfg.catalogPage||i+'/Catalogo.js');if(root.RevisaWikiRulesV222?.version!==t)await load(cfg.rulesPage||i+'/Regras.js');",
        "await Promise.all([root.RevisaWikiCatalogV222?.version===t||load(cfg.catalogPage||i+'/Catalogo.js'),root.RevisaWikiRulesV222?.version===t||load(cfg.rulesPage||i+'/Regras.js')]);");
    source = replaceOnce(source,
        "throw new Error('Índice de infocaixas alterado');e()}).catch",
        "throw new Error('Índice de infocaixas alterado')}).catch");
    source = replaceOnce(source,
        "throw e})})(typeof window==='undefined'?globalThis:window,function RevisaWikiCoreStart(){",
        "throw e});e(root.RevisaWikiRulesBootPromise.catch(()=>false))})(typeof window==='undefined'?globalThis:window,function RevisaWikiCoreStart(rulesReady){");
    source = replaceOnce(source,
        'root.RevisaWikiModuleLoading=true;root.RevisaWikiModuleError=null;const a=null;',
        'root.RevisaWikiModuleLoading=true;const a=null;');
    return replaceOnce(source,
        'start(a,i)}catch(t){root.RevisaWikiModuleError=t.message;',
        'if(await rulesReady===false)return;root.RevisaWikiModuleError=null;start(a,i)}catch(t){if(await rulesReady===false)return;root.RevisaWikiModuleError=t.message;');
}

function patchCore(source) {
    // The preview session already owns all outstanding parses and enforces
    // one deadline. Only the first two independent parses overlap. Structural
    // and subset recovery still use the existing serial evidence checks.
    source = replaceOnce(source,
        'const n=e.previewSession;e.preflightRequests=[...n.requests];const r=parseDraft(n,t);',
        'const n=e.previewSession,r=parseDraft(n,t);');
    source = replaceOnce(source,
        "const inspect=async(t,cfg)=>{if(t===e.source)return{accepted:true,checked:true,status:'unchanged'};e.guard();v2214Remaining(e);const n=await taskParse(e,t),r=syntaxRepairSourceProof(e.source,t,cfg);",
        "const inspect=async(t,cfg,p)=>{if(t===e.source)return{accepted:true,checked:true,status:'unchanged'};e.guard();v2214Remaining(e);const n=p||await taskParse(e,t),r=syntaxRepairSourceProof(e.source,t,cfg);");
    return replaceOnce(source,
        'u=e.previewBaseline||await taskParse(e,e.source);e.guard();const a=await inspect(t.text,n);',
        'let p;[u,p]=await Promise.all([e.previewBaseline||taskParse(e,e.source),taskParse(e,t.text)]);e.guard();const a=await inspect(t.text,n,p);');
}

module.exports = { patchBootstrap, patchCore };
