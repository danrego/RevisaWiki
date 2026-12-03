'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one editor source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function variantReplace(bindings = {}) {
    const substitute = text => text.replace(/\b[A-Za-z_$][\w$]*\b/g, name => Object.hasOwn(bindings, name) ? bindings[name] : name);
    return (source, before, after) => replaceOnce(source, substitute(before), substitute(after));
}

function patchBootstrap(source) {
    const boot = (before, after) => { source = replaceOnce(source, before, after); };
    boot(
        'root.RevisaWikiRulesBootPromise=Promise.resolve().then(async()=>{await Promise.all([root.RevisaWikiCatalogV222?.version===t||load(cfg.catalogPage||i+\'/Catalogo.js\'),root.RevisaWikiRulesV222?.version===t||load(cfg.rulesPage||i+\'/Regras.js\')]);',
        `function rulesReady(){
    if(root.RevisaWikiRulesBootPromise)return root.RevisaWikiRulesBootPromise;
    const read=async function(path){
        try{await load(path)}catch{await load(path)}
    };
    const pending=Promise.resolve().then(async()=>{await Promise.allSettled([
        root.RevisaWikiCatalogV222?.version===t||read(cfg.catalogPage||i+'/Catalogo.js'),
        root.RevisaWikiRulesV222?.version===t||read(cfg.rulesPage||i+'/Regras.js')
    ]).then(results=>{for(const result of results)if(result.status==='rejected')throw result.reason});`);
    boot(
        "}).catch(e=>{root.RevisaWikiModuleError=e.message;root.mw?.notify?.('RevisaWiki não carregou: '+e.message,{type:'error',autoHide:false});throw e});e(root.RevisaWikiRulesBootPromise.catch(()=>false))}",
        `});
    root.RevisaWikiRulesBootPromise=pending;
    pending.catch(()=>{if(root.RevisaWikiRulesBootPromise===pending)root.RevisaWikiRulesBootPromise=null});
    return pending;
}
e(rulesReady)}`);
    boot(
        'root.RevisaWikiModuleLoading=true;const i=null;try{let i=root.RevisaWikiDataV2',
        'root.RevisaWikiModuleLoading=true;const ready=e();try{let i=root.RevisaWikiDataV2');
    boot(
        'if(await e===false)return;root.RevisaWikiModuleError=null;start(i,o)}catch(n){if(await e===false)return;root.RevisaWikiModuleError=n.message;root.RevisaWikiInlineLoadFailed?.(i);',
        'await ready;root.RevisaWikiModuleError=null;start(i,o)}catch(n){root.RevisaWikiModuleError=n?.message||String(n);root.RevisaWikiInlineLoadFailed?.(root.RevisaWikiInlinePending);');
    boot(
        "'RevisaWiki não carregou: '+n.message+' Confira se o núcleo",
        "'RevisaWiki não carregou: '+root.RevisaWikiModuleError+' Confira se o núcleo");
    return source;
}

function patchWorker(source, complete) {
    const replace = variantReplace(complete ? { iy: 'Xh', ay: 'Yh' } : {});
    source = replace(source,
        "if(!t||t.type!=='calculate'||!Number.isInteger(t.id))return;try{",
        "if(!t||t.type!=='calculate'||!Number.isInteger(t.id))return;try{root.postMessage({type:'started',id:t.id});");
    source = replace(source,
        "if(!n||t?.id!==n.id)return;if(t.type==='progress'){n.progress(t.message);return}r.pending=null;root.clearTimeout(n.timer);",
        "if(!n||t?.id!==n.id)return;root.clearTimeout(n.timer);if(t.type==='started')return;if(t.type==='progress'){n.progress(t.message);return}r.pending=null;");
    source = replace(source,
        `try{const r=createWorker();const a=await new Promise((n,a)=>{const i=null;r.pending={id:e.id,resolve:n,reject:a,timer:i,progress:progress};try{r.worker.postMessage({type:'calculate',id:e.id,job:t})}catch(e){root.clearTimeout(i);r.pending=null;a(e)}});`,
        `try{
    if(e.workerFailed)throw e.workerFailed;
    const r=createWorker();
    const a=await new Promise((resolve,reject)=>{
        const timer=root.setTimeout(()=>dropWorker(new Error('O processamento separado não confirmou o início.')),8e3);
        r.pending={id:e.id,resolve,reject,timer,progress};
        try{r.worker.postMessage({type:'calculate',id:e.id,job:t})}
        catch(error){dropWorker(error)}
    });`);
    return replace(source,
        "if(r.noFallback)throw r;if(!iy&&ay)throw r;iy=true;api.processing.workerFailure=r.message;",
        "if(r.noFallback)throw r;dropWorker(r);e.workerFailed=r;api.processing.workerFailure=r.message;");
}

function patchMount(source, complete) {
    const replace = variantReplace(complete ? {
        Mh: 'Nh', Eh: 'Ph', Lh: 'Th', Ih: 'wh', Gh: 'zh', ry: 'Zh',
        jh: 'Lh', cy: 'ny', ly: 'ty', fy: 'iy', Ah: 'Rh', Fh: 'Oh',
    } : {});
    source = replace(source,
        'function mount(){Mh?.mount(root.document);',
        `let v2239MountedContext=null;
function v2239ClassicPanelAnchor(textarea){
    const doc=root.document;
    const toolbar=doc.getElementById('wikiEditor-ui-toolbar');
    const form=textarea?.closest?.('#editform');
    if(!form)return toolbar||textarea;
    form.classList.toggle('rw2239-new-topic',editingSection()==='new');
    const wikiEditor=textarea.closest('.wikiEditor-ui')||toolbar?.closest('.wikiEditor-ui');
    return wikiEditor||textarea.closest('.ext-codemirror-wrapper')||toolbar||textarea;
}
function v2239PlaceClassicPanel(textarea){
    const anchor=v2239ClassicPanelAnchor(textarea);
    if(anchor?.parentNode&&anchor.previousElementSibling!==Eh)anchor.parentNode.insertBefore(Eh,anchor);
}
function v2239EditorChanged(){
    onMinorDraftChange();
    updateAppliedResult();
}
function mount(){Mh?.mount(root.document);`);
    source = replace(source,
        `const e=editor();if(ry&&(!e||ry.adapterId!==e.id))cancelLocalAnalysis();mountPublishAdjustment(e);if(!e){if(Eh)Eh.remove();Lh=null;Ih=null;Gh=null;return}if(Eh&&Eh.isConnected&&Lh===e.id){for(const e of root.document.querySelectorAll('#revisawiki-ptwiki'))if(e!==Eh)e.remove();return}`,
        `const e=editor(),context=e&&localEditorContext(e);
if(ry&&(!e||!v219UIContextSame(ry.context,context)))cancelLocalAnalysis();
mountPublishAdjustment(e);
if(!e){if(Eh)Eh.remove();Lh=null;Ih=null;Gh=null;v2239MountedContext=null;return}
if(Eh&&Eh.isConnected&&v219UIContextSame(v2239MountedContext,context)){
    if(!Mh?.context()&&!sourceTarget())v2239PlaceClassicPanel(e.id);
    for(const current of root.document.querySelectorAll('#revisawiki-ptwiki'))if(current!==Eh)current.remove();
    return
}`);
    source = replace(source,
        'if(Lh!==e.id){Ih=null;Gh=null;jh.clear();cy.clear();ly.clear();fy=0}Lh=e.id;installPanelStyle();',
        'if(!v219UIContextSame(v2239MountedContext,context)){Ih=null;Gh=null;jh.clear();cy.clear();ly.clear();fy=0}Lh=e.id;v2239MountedContext=context;installPanelStyle();');
    source = replace(source,
        "const g=root.document.querySelector('#wikiEditor-ui-toolbar, #wpTextbox1');",
        "const g=v2239ClassicPanelAnchor(root.document.getElementById('wpTextbox1'));");
    source = replace(source,
        'const changed=()=>{if(Eh===b){onMinorDraftChange();updateAppliedResult()}};',
        'const changed=()=>{if(Eh===b)v2239EditorChanged()};');
    source = replace(source,
        "mw.hook('ve.deactivationComplete').add(function(){if(ry)cancelLocalAnalysis();if(Fh)Fh.remove();Fh=null;if(Eh)Eh.remove();Lh=null;Ih=null});",
        `mw.hook('ve.deactivationComplete').add(()=>root.requestAnimationFrame(mount));
mw.hook('ext.CodeMirror.input').add(update=>{
    if(!update?.docChanged)return;
    const form=root.document.getElementById('editform');
    if(update.view?.dom&&form&&!form.contains(update.view.dom))return;
    v2239EditorChanged();
});`);
    source = replace(source,
        "const n='#wpTextbox1, #wpSave, #wpSaveWidget, #wikiEditor-ui-toolbar, .ve-ui-surface, .cm-editor';",
        "const n='#wpTextbox1, #wpSave, #wpSaveWidget, #wpSection, #wikiEditor-ui-toolbar, .wikiEditor-ui, .ve-ui-surface, .cm-editor';");
    source = replace(source,
        "Ah(function(){r.observe(root.document.body,{childList:true,subtree:true})});api.uiStatus='ready'",
        `Ah(function(){r.observe(root.document.body,{childList:true,subtree:true});
    root.document.addEventListener('change',event=>{if(event.target?.id==='wpSection')mount()});
});api.uiStatus='ready'`);
    return replace(source,
        "e.textContent+=root.RevisaWikiDataV2.packed.support2213.styles[1];",
        "e.textContent+=root.RevisaWikiDataV2.packed.support2213.styles[1]+'\\n#editform.rw2239-new-topic #wpTextbox1,#editform.rw2239-new-topic .cm-editor{min-height:6rem}';");
}

function patchReads(source, complete) {
    const replace = variantReplace(complete ? { ba: 'ya' } : {});
    source = replace(source,
        'const t=await request(e,\'get\',{action:\'query\',formatversion:2,prop:\'revisions\',revids:r.base,rvprop:\'ids|content|contentmodel\',rvslots:\'main\'});',
        `e.v2239OptionalOnlineRead=true;
const t=await request(e,'get',{action:'query',formatversion:2,prop:'revisions',revids:r.base,rvprop:'ids|content|contentmodel',rvslots:'main'});`);
    source = replace(source,
        'const o=e.client[t](n);e.requests.add(o);try{const t=await o;e.guard();',
        `const o=e.client[t](n);e.requests.add(o);try{
const t=e.v2239PreviewOwner?await ba.v2239OptionalRead(e.v2239PreviewOwner,o,8000):
    e.v2239OptionalOnlineRead?await ba.v2239OptionalRead(e,o):await o;
e.guard();`);
    source = replace(source,
        `e.guard();if(e.previewTimedOut)throw new Error('Tempo de consulta online encerrado.');if(!e.previewSession){e.previewSession=onlineSession();e.previewSession.client=new mw.Api({ajax:{timeout:8e3}})}const n=e.previewSession,r=parseDraft(n,t);const a=await(e.previewDeadlinePromise?Promise.race([r,e.previewDeadlinePromise]):r);e.guard();return a`,
        `e.guard();
if(!e.previewSession){
    e.previewSession=onlineSession();
    e.previewSession.client=new mw.Api({ajax:{timeout:8e3}});
    e.previewSession.v2239PreviewOwner=e;
    e.previewParses=new Map;
}
const memo=e.previewParses,saved=memo.get(t);
const pending=saved||parseDraft(e.previewSession,t);
if(!saved&&memo.size<12)memo.set(t,pending);
try{const parsed=await pending;e.guard();return parsed}
catch(error){memo.delete(t);throw error}`);
    // Mirror the missing-list repair's existing early return for exact
    // native collectors. A custom collector still gets its own proof.
    source = replace(source,
        'v20PreflightCandidates(e.source,cfg).noteGroups.length>0&&!discussionProtectionRanges(e.source,cfg).length',
        `v2239NeedsNoteProof(e.source,v20PreflightCandidates(e.source,cfg).noteGroups)&&!discussionProtectionRanges(e.source,cfg).length`);
    source = replace(source,
        'async function taskParse(e,t){',
        `function v2239NeedsNoteProof(source,groups){
    if(!groups.length)return false;
    const view=protectedView(source);
    const existing=new Set;
    for(const range of rendererRanges(view)){
        const call=view.slice(range.start,range.end);
        if(/^\\{\\{[ \\t]*notas e referências[ \\t]*\\}\\}$/i.test(call))return false;
        if(/^\\{\\{[ \\t]*notas[ \\t]*\\}\\}$/i.test(call)){
            existing.add('nota');existing.add('lower-alpha');
        }else if(call.startsWith('<')){
            const tag=tagAt(call,0),group=tag&&attrsOf(tag.attrs)?.group;
            if(group)existing.add(group);
        }
    }
    return groups.some(group=>!existing.has(group));
}
async function taskParse(e,t){`);
    source = replace(source,
        'let s=null,l=false,c=null,u=null;const preserved=',
        'let l=false,c=null,u=null;const preserved=');
    source = replace(source,
        "try{e.previewDeadlinePromise=new Promise((t,n)=>{s=root.setTimeout(()=>{e.previewTimedOut=true;for(const t of e.previewSession?.requests||[])t.abort?.();n(new Error('Tempo de consulta online encerrado.'))},Math.min(12e3,v2214Remaining(e)))});message('Conferindo os ajustes na pré-visualização, sem salvar...');",
        "try{message('Conferindo os ajustes na pré-visualização, sem salvar...');");
    source = replace(source,
        'if(n?.noFallback||e.previewTimedOut)break;', 'if(n?.noFallback)break;');
    return replace(source,
        'finally{if(s!==null)root.clearTimeout(s);if(e.previewSession)e.previewSession.cancelled=true;for(const t of e.previewSession?.requests||[])t.abort?.();e.previewDeadlinePromise=null;e.previewSession=null;e.preflightRequests=[]}',
        'finally{if(e.previewSession)e.previewSession.cancelled=true;for(const t of e.previewSession?.requests||[])t.abort?.();e.previewSession=null;e.previewParses=null}');
}

function patchStyles(source, complete) {
    const replace = variantReplace(complete ? { uy: 'ry' } : {});
    source = replace(source, 'function v215StyleAcceptance(e,t){',
        `function v2239StyleParams(title,css){
    const name=title.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    return {action:'parse',formatversion:2,title:'RevisaWiki/Teste de estilos',
        text:'<templatestyles src="'+name+'" />',prop:'text|parsewarnings',
        templatesandboxtitle:title,templatesandboxtext:css,templatesandboxcontentmodel:'sanitized-css',
        templatesandboxcontentformat:'text/css',preview:true};
}
function v2239StyleNeedsPost(params){return new URLSearchParams(params).toString().length>7e3}
function v215StyleAcceptance(e,t){`);
    source = replace(source, "t.method!=='GET'||t.originalError",
        `t.method!=='GET'&&(t.method!=='POST'||typeof t.title!=='string'||!t.title||
        ![e.source,e.text].some(css=>v2239StyleNeedsPost(v2239StyleParams(t.title,css))))||t.originalError`);
    source = replace(source,
        "function cancelCheck(){if(!uy)return;uy.cancelled=true;for(const e of uy.requests)if(typeof e.abort==='function')e.abort();message('Cancelando a análise...')}",
        `function cancelCheck(){
    if(!uy)return;
    const task=uy;
    task.cancelled=true;
    for(const pending of task.preflightRequests||[])pending.abort();
    if(task.v2239Styles){
        busy(false);
        message('Análise cancelada. Seu rascunho foi preservado.');
    }else{
        for(const request of task.requests)request.abort?.();
        message('Cancelando a análise...');
    }
}`);
    source = replace(source,
        "busy(true,e);message('Conferindo os ajustes de CSS...');",
        "e.v2239Styles=e.v2239OptionalOnlineRead=true;busy(true,e);message('Conferindo os ajustes de CSS...');");
    source = replace(source,
        `const n=e.title.replace(/&/g,'&amp;').replace(/"/g,'&quot;');const r={action:'parse',formatversion:2,title:'RevisaWiki/Teste de estilos',text:'<templatestyles src="'+n+'" />',prop:'text|parsewarnings',templatesandboxtitle:e.title,templatesandboxtext:t,templatesandboxcontentmodel:'sanitized-css',templatesandboxcontentformat:'text/css',preview:true};if(new URLSearchParams(r).toString().length>7e3)throw new Error('A folha excede o limite da conferência por leitura.');const a=await request(e,'get',r),i=a.parse?.text;`,
        "const r=v2239StyleParams(e.title,t),method=v2239StyleNeedsPost(r)?'post':'get',a=await request(e,method,r),i=a.parse?.text;");
    source = replace(source,
        "return{css:s.map(e=>e.textContent).join('\\n'),warnings:",
        "return{method,css:s.map(e=>e.textContent).join('\\n'),warnings:");
    source = replace(source,
        "kind:'native-template-styles',method:'GET',source:t.source",
        "kind:'native-template-styles',title:e.title,method:a.method==='post'||i.method==='post'?'POST':'GET',source:t.source");
    return replace(source,
        "catch(t){message(v2214OperationalMessage(t,e.source,editor(),n,r))}finally{busy(false)}}function mountStyles()",
        `catch(error){
    if(uy===e)message(n?v2214OperationalMessage(error,e.source,editor(),n,r):
        'A conferência nativa do CSS falhou ('+onlineError(error).slice(0,120)+'). Seu rascunho foi preservado.');
}finally{if(uy===e)busy(false)}}function mountStyles()`);
}

function patchCore(source, { complete = !source.startsWith('(function RevisaWikiRulesBootstrap(') } = {}) {
    if (!complete) source = patchBootstrap(source);
    return patchStyles(patchReads(patchMount(patchWorker(source, complete), complete), complete), complete);
}

function patchFactory(source) {
    source = replaceOnce(source, 'async function v2239OptionalRead(task, request) {',
        'async function v2239OptionalRead(task, request, timeout = 6000) {');
    source = replaceOnce(source, 'root.setTimeout(pending.abort, 6000)',
        'root.setTimeout(pending.abort, timeout)');
    source = replaceOnce(source, 'options.timeoutMs ?? V223_FETCH_TIMEOUT);',
        "format === 'title' ? Math.min(options.timeoutMs ?? V223_FETCH_TIMEOUT, 5000) : options.timeoutMs ?? V223_FETCH_TIMEOUT);");
    source = replaceOnce(source, '            state.failed++;\n            if (reply.retryDelay > 15000) {',
        `            if (format === 'title') {
                if (reply.retryDelay) state.next = Math.max(state.next, Date.now() + reply.retryDelay);
                break;
            }
            state.failed++;
            if (reply.retryDelay > 15000) {`);
    return replaceOnce(source, 'use.hidden = found === 0 || done >= total;',
        `use.hidden = found === 0;
                    if (found && done === total) {
                        status.textContent = label('Capturas encontradas…', 'Captures found…');
                    }`);
}

module.exports = { patchCore, patchFactory };
