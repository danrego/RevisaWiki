'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, pattern, replacement) {
    const matches = typeof pattern === 'string'
        ? source.split(pattern).length - 1
        : [...source.matchAll(new RegExp(pattern.source, pattern.flags + 'g'))].length;
    assert.equal(matches, 1, 'Execution integration: ' + String(pattern).slice(0, 140));
    return source.replace(pattern, typeof replacement === 'function' ? replacement : () => replacement);
}

function replaceFunction(source, name, next, replacement) {
    const start = source.indexOf('function ' + name + '(');
    const end = source.indexOf(next, start);
    assert(start >= 0 && end > start, name);
    return source.slice(0, start) + replacement + '\n' + source.slice(end);
}

function v25AbortRequest(request) {
    try { request?.abort?.(); } catch {
        // Cancelling a transport is optional once the operation is invalidated.
    }
}

function v25CancelRequests(task) {
    const tracked = new Set(task.preflightRequests || []);
    const wrapped = new Set([...tracked].map(request => request.transport).filter(Boolean));
    for (const request of task.previewSession?.requests || []) if (!wrapped.has(request)) tracked.add(request);
    for (const request of tracked) v25AbortRequest(request);
}

function v25EditorForm(adapter) {
    const handle = adapter?.id;
    return handle?.form ?? handle?.closest?.('form') ?? root.document.getElementById('editform');
}

function v25ClassicField(form, name) {
    return form?.querySelector('[name="' + name + '"]') ?? form?.elements?.namedItem(name) ??
        form?.querySelector('#' + name) ?? null;
}

function v25ActiveSurface(target) {
    const surface = target && (typeof target.getSurface === 'function' ? target.getSurface() : target.surface);
    if (typeof surface?.getMode !== 'function') return null;
    let view;
    try { view = surface.getView?.(); } catch { return null; }
    const node = view?.$element?.[0] ?? view?.element ?? surface.$element?.[0] ??
        target.$element?.[0] ?? root.document.querySelector('.ve-ui-surface');
    return node?.isConnected && !node.closest('[hidden]') ? surface : null;
}

function v25ClassicWrite(field, text, selectionApi) {
    const editor = selectionApi(field);
    let selection;
    try { selection = editor.textSelection('getCaretPosition', { startAndEnd: true }); } catch {}
    try { editor.textSelection('setContents', text); } catch (error) {
        if (editor.textSelection('getContents') !== text) throw error;
    }
    for (const name of ['input', 'change']) field.dispatchEvent(new root.Event(name, { bubbles: true }));
    if (Array.isArray(selection)) {
        try {
            editor.textSelection('setSelection', {
                start: Math.min(selection[0], text.length), end: Math.min(selection[1], text.length),
            });
        } catch {}
    }
}

function v25DeliverDraft(adapter, text) {
    const before = localEditorContext(adapter);
    adapter.write(text);
    const current = editor();
    if (!current || !v219UIContextSame(before, localEditorContext(current)) || current.read() !== text) {
        throw new Error('O editor não confirmou a atualização.');
    }
}

function v25WatchWorker(worker, pending, timeout, reason) {
    root.clearTimeout(pending.timer);
    pending.timer = root.setTimeout(() => {
        if (worker.pending === pending) dropWorker(new Error(reason));
    }, timeout);
}

function v25PortalRequests(source, options, readers) {
    const candidates = readers.flatMap(reader => reader(source, options));
    if (options.infoboxes !== false && /\{\{[ \t]*(?:infobox|infocaixa|info[ \t]*\/|taxobox|speciesbox)/i.test(source)) {
        const projected = api.v2221FocusedInfoboxPlan(source, options);
        if (projected.text !== source) {
            for (const read of readers) candidates.push(...read(projected.text, options));
        }
    }
    return [...new Set(candidates)];
}

function v25WatchPage(adapter) {
    if (!adapter || editor()?.id !== adapter.id || localEditorContext(adapter).model !== 'wikitext') return false;
    const form = v25EditorForm(adapter);
    let field = v25ClassicField(form, 'wpWatchthis');
    if (field && field.type !== 'checkbox') field = field.querySelector?.('input[type="checkbox"]');
    if (!field || field.form !== form || field.type !== 'checkbox' || field.disabled || !field.isConnected || field.checked) {
        return false;
    }
    field.checked = true;
    field.dispatchEvent(new root.Event('change', { bubbles: true }));
    return true;
}

async function v25BootRequest(load) {
    let timer;
    try {
        return await Promise.race([
            Promise.resolve().then(load),
            new Promise((resolve, reject) => {
                timer = root.setTimeout(() => reject(new Error('Um componente demorou a responder.')), 10000);
            }),
        ]);
    } finally {
        root.clearTimeout(timer);
    }
}

function patchBootstrap(source) {
    source = replaceOnce(source, 'function rulesReady(){', v25BootRequest.toString() + '\nfunction rulesReady(){');
    source = replaceOnce(source, 'const read=async function(e){try{await load(e)}catch{await load(e)}};',
        'const read=async function(e){try{await v25BootRequest(()=>load(e))}catch{await v25BootRequest(()=>load(e))}};');
    source = replaceOnce(source,
        'e.catch(()=>{if(root.RevisaWikiRulesBootPromise===e)root.RevisaWikiRulesBootPromise=null});',
        'e.catch(()=>{if(root.RevisaWikiRulesBootPromise!==e)return;' +
        'root.RevisaWikiRulesBootPromise=null;root.RevisaWikiCatalogV222=null;root.RevisaWikiRulesV222=null});');
    source = replaceOnce(source, 'root.RevisaWikiModuleReady=true;async function load(){',
        'root.RevisaWikiModuleReady=true;\n' + v25BootRequest.toString() + '\nasync function load(){');
    source = replaceOnce(source, 'try{await root.mw.loader.getScript(c)}catch{await root.mw.loader.getScript(c)}',
        'try{await v25BootRequest(()=>root.mw.loader.getScript(c))}catch{await v25BootRequest(()=>root.mw.loader.getScript(c))}');
    return replaceOnce(source, 'const i=e();try{let e=root.RevisaWikiDataV2',
        'const i=e();i.catch(()=>{});try{let e=root.RevisaWikiDataV2');
}

function patchEditor(source, complete) {
    const inline = complete ? 'Nh' : '_h';
    const helpers = [v25EditorForm, v25ClassicField, v25ActiveSurface, v25ClassicWrite, v25DeliverDraft].map(fn => fn.toString()).join('\n');
    source = replaceFunction(source, 'editingSection', 'function onlineSession(', helpers + '\n' +
        'function editingSection() {' +
        'if (' + inline + '?.context()) return ' + inline + '.context().section;' +
        "const section=v25ClassicField(v25EditorForm(),'wpSection');" +
        "if(section&&typeof section.value==='string')return section.value||null;" +
        "try{return new URL(root.location.href).searchParams.get('section')||null}catch{return null}}");
    source = replaceOnce(source, /const t=e&&\(typeof e\.getSurface==='function'\?e\.getSurface\(\):e\.surface\);return t&&typeof t\.getMode==='function'&&t\.getMode\(\)==='source'\?e:null/,
        "const t=v25ActiveSurface(e);return t?.getMode()==='source'?e:null");
    source = replaceOnce(source, /const t=e&&\(typeof e\.getSurface==='function'\?e\.getSurface\(\):e\.surface\);if\(t&&typeof t\.getMode==='function'\)\{/,
        "const t=v25ActiveSurface(e);if(t){");
    source = replaceOnce(source, /write\(e\)\{const t=([\w$]+)\(n\)\.textSelection\('getCaretPosition',\{startAndEnd:true\}\);\1\(n\)\.textSelection\('setContents',e\);\1\(n\)\.trigger\('input'\)\.trigger\('change'\);if\(Array\.isArray\(t\)\)\1\(n\)\.textSelection\('setSelection',\{start:Math\.min\(t\[0\],e\.length\),end:Math\.min\(t\[1\],e\.length\)\}\)\}/,
        (_, api) => 'write(e){v25ClassicWrite(n,e,' + api + ')}');
    source = replaceOnce(source, /const t=root\.document\.getElementById\('wpSummary'\);if\(!t\)return null;return\{id:t,read:\(\)=>t\.value,snapshot:\(\)=>t\.value,write:e=>\{([\w$]+)\(t\)\.val\(e\)\.trigger\('input'\)\.trigger\('change'\)\},restore\(e\)\{this\.write\(e\)\}\}/,
        "const t=v25ClassicField(v25EditorForm(editor()),'wpSummary');if(!t)return null;" +
        "return{id:t,read:()=>t.value,snapshot:()=>t.value,write:e=>{t.value=e;" +
        "for(const event of ['input','change'])t.dispatchEvent(new root.Event(event,{bubbles:true}))},restore(e){this.write(e)}}");
    source = replaceFunction(source, 'v2222WatchPage', 'const ' + (complete ? 'ya' : 'Pa') + '=root.RevisaWikiRulesV222.factory(',
        v25WatchPage.toString() + '\nconst v2222WatchPage=v25WatchPage;');
    source = replaceOnce(source, /if\((\w+)&&\(!lastEditorContextMatches\(e\)\|\|\1\.after!==t\)\)\{restoreOwnedSummary/,
        (_, edit) => 'if(' + edit + '&&(!lastEditorContextMatches(e)||' + edit + '.after!==t&&' + edit + '.archivedDraft!==t)){restoreOwnedSummary');
    source = replaceOnce(source, 'manualSemantic:d,byteMetrics:l?null:o}',
        'manualSemantic:d,byteMetrics:l?null:o,stepByteMetrics:l||!o?v2222BytesOnly(t,n):o}');
    source = replaceOnce(source, /(wh|Vh)\.byteMetrics\|\|\(\1\.byteMetrics=v2222BytesOnly\(\1\.before,\1\.after\)\)/,
        (_, edit) => edit + '.stepByteMetrics||' + edit + '.byteMetrics||(' + edit + '.byteMetrics=v2222BytesOnly(' + edit + '.before,' + edit + '.after))');
    for (const text of complete ? ['u.text', 'o.text'] : ['l.text', 'o.text']) {
        const anchor = "a=true;e.write(" + text + ");if(e.read()!==" + text + ")throw new Error('O editor não confirmou a atualização.');";
        if (source.includes(anchor)) source = replaceOnce(source, anchor, 'a=true;v25DeliverDraft(e,' + text + ');');
    }
    source = replaceOnce(source, /if\((e|event)\.target\?\.id==='wpSection'\)mount\(\)/,
        (_, event) => "if(" + event + ".target?.name==='wpSection'||" + event + ".target?.id==='wpSection')mount()");
    source = replaceOnce(source, '#wpSaveWidget, #wpSection, #wikiEditor-ui-toolbar',
        '#wpSaveWidget, #wpSection, [name=wpSection], #wikiEditor-ui-toolbar');
    const modules = "mw.loader.using(['jquery.textSelection','mediawiki.util','mediawiki.api','mediawiki.ForeignApi','mediawiki.confirmCloseWindow'])";
    source = replaceOnce(source, modules + '.then(function(){', v25BootRequest.toString() + '\n' +
        "let v25MountPending;function v25MountEditor(){if(api.uiStatus==='ready'||v25MountPending)return;" +
        "api.uiStatus='loading';v25MountPending=v25BootRequest(()=>" + modules + ").then(function(){");
    return replaceOnce(source, "mw.notify(t,{type:'error',autoHide:false})})",
        "mw.notify(t,{type:'error',autoHide:false})}).finally(()=>{v25MountPending=null})}" +
        "const v25RetryMount=()=>{if(api.uiStatus==='error')v25MountEditor()};" +
        "mw.hook('wikipage.content').add(v25RetryMount);mw.hook('ve.wikitextInteractive').add(v25RetryMount);v25MountEditor();");
}

function patchTask(source, complete) {
    const active = complete ? 'Zh' : 'py';
    const worker = complete ? 'Yh' : 'vy';
    source = replaceFunction(source, 'dropWorker', 'function createWorker(',
        [v25AbortRequest, v25CancelRequests, v25WatchWorker].map(fn => fn.toString()).join('\n') + '\nlet v25WorkerSequence=0;\n' +
        'function dropWorker(error){const current=' + worker + ';' + worker + '=null;if(!current)return;' +
        'const pending=current.pending;current.pending=null;' +
        'try{if(current.url)root.URL.revokeObjectURL(current.url)}catch{}' +
        'try{current.worker.terminate()}catch{}' +
        "if(pending){root.clearTimeout(pending.timer);pending.reject(error||new Error('Análise cancelada.'))}}\n" +
        'function cancelLocalAnalysis(){const task=' + active + ';if(!task)return;task.cancelled=true;' +
        'if(task.previewSession)task.previewSession.cancelled=true;' +
        "dropWorker(new Error('Análise cancelada. Nenhum ajuste foi aplicado.'));" +
        'v25CancelRequests(task);' +
        "finishLocalAnalysis(task);message('Análise cancelada. O texto e o resumo foram preservados.')}");
    source = replaceOnce(source,
        /if\(!n\|\|t\?\.id!==n\.id\)return;root\.clearTimeout\(n\.timer\);if\(t\.type==='started'\)return;if\(t\.type==='progress'\)\{n\.progress\(t\.message\);return\}r\.pending=null;/,
        "if(!n||t?.id!==n.id)return;" +
        "if(t.type==='started'||t.type==='progress'){" +
        "v25WatchWorker(r,n,n.inactivity,'O processamento separado deixou de responder.');" +
        "if(t.type==='progress')n.progress(t.message);return}" +
        "root.clearTimeout(n.timer);r.pending=null;");
    const timerCall = "root.setTimeout(()=>dropWorker(new Error('O processamento separado não confirmou o início.')),8e3)";
    const pending = complete
        ? 'const timer=' + timerCall + ';\n        r.pending={id:e.id,resolve,reject,timer,progress};'
        : 'const i=' + timerCall + ';r.pending={id:e.id,resolve:n,reject:a,timer:i,progress:progress};';
    const names = complete ? 'resolve,reject' : 'resolve:n,reject:a';
    source = replaceOnce(source, pending,
        "const id=++v25WorkerSequence;" +
        "const inactivity=Math.min(180000,30000+Math.ceil(t.source.length/100000)*10000);" +
        "r.pending={id," + names + ",progress,inactivity};" +
        "v25WatchWorker(r,r.pending,8000,'O processamento separado não confirmou o início.');");
    source = replaceOnce(source, "r.worker.postMessage({type:'calculate',id:e.id,job:t})",
        "r.worker.postMessage({type:'calculate',id,job:t})");
    source = replaceOnce(source, "n.onerror=e=>{e.preventDefault?.();", "n.onerror=e=>{e.preventDefault?.();if(" + worker + "!==r)return;");
    source = replaceOnce(source, "n.onmessageerror=()=>{", "n.onmessageerror=()=>{if(" + worker + "!==r)return;");
    source = replaceOnce(source, 'e.previewSession||=onlineSession();const t=[...new Set(n.map(e=>e.target))]',
        'e.previewSession||=onlineSession();e.previewSession.v2239PreviewOwner=e;e.previewParses??=new Map;' +
        'const t=[...new Set(n.map(e=>e.target))]');
    source = replaceOnce(source, "e.preflightRequests.push(a);const i=await a;e.guard();const o=i.query?.pages?.find(t=>norm(t.title||'')===norm(e.title)&&t.ns===0&&!t.missing);",
        "const i=await " + (complete ? 'ya' : 'Pa') + ".v2239OptionalRead(e,a,4000);e.guard();" +
        "if(i?.warnings&&Object.keys(i.warnings).length)return cfg;" +
        "const o=i.query?.pages?.find(t=>norm(t.title||'')===norm(e.title)&&t.ns===0&&!t.missing);" +
        "if(!Number.isInteger(o?.pageid)||o.pageid<=0)return cfg;");
    source = replaceOnce(source, 'async function v2212PrepareEvidence(', v25PortalRequests.toString() + '\nasync function v2212PrepareEvidence(');
    source = replaceOnce(source, /cfg\.namespaceNumber===0\?\[\.\.\.new Set\(\[\.\.\.(\w+)\(n,cfg\),\.\.\.(\w+)\(n,cfg\),\.\.\.v2212PortalDestinations\(\)\]\)\]:\[\.\.\.new Set\(\[\.\.\.\1\(n,cfg\),\.\.\.v2217PortalCandidates\(n,cfg\)\]\)\]/,
        (_, primary, additional) => 'v25PortalRequests(n,cfg,[' + primary + ',cfg.namespaceNumber===0?' + additional + ':v2217PortalCandidates])');
    if (complete) {
        source = replaceOnce(source, 'const memo = task.previewParses;', 'const memo = task.previewParses ||= new Map();');
        source = replaceOnce(source, 'text = trial.text;\n                if (text === source',
            'text = trial.text;\n                if (unavailable.has(text)) return;\n                if (text === source');
        source = replaceOnce(source, '                unavailable.clear();\n', '');
        source = replaceOnce(source, '                if (unavailable.size >= 2) return false;\n', '');
        source = replaceOnce(source, 'for (const request of task.previewSession?.requests || []) request.abort?.();',
            'for (const request of task.previewSession?.requests || []) v25AbortRequest(request);');
    } else {
        source = replaceOnce(source, 'const r=e.previewParses;const a=r.get(t)||{};', 'const r=e.previewParses||=new Map;const a=r.get(t)||{};');
        source = replaceOnce(source, 's=d.text;if(s===r', 's=d.text;if(x.has(s))return;if(s===r');
        source = replaceOnce(source, 'const v=await inspect(s,cfg,p);x.clear();', 'const v=await inspect(s,cfg,p);');
        source = replaceOnce(source, 'if(s!==undefined)x.add(s);if(x.size>=2)return false', 'if(s!==undefined)x.add(s)');
        const cleanup = 'for(const t of e.previewSession?.requests||[])t.abort?.();e.previewSession=null;e.previewParses=null';
        assert.equal(source.split(cleanup).length - 1, 2, 'Expected both preview cleanup paths');
        source = source.replaceAll(cleanup, 'for(const t of e.previewSession?.requests||[])v25AbortRequest(t);e.previewSession=null;e.previewParses=null');
    }
    return source;
}

function v25PublicationFloor(call) {
    const date = v223Field(call, V223_CITATION_TIMES);
    const year = v223Field(call, ['ano', 'year', 'año', 'année', 'jahr', 'any', 'anno']);
    if (date.conflict || year.conflict) return false;
    const yearNumber = year.value && /^\d{4}$/.test(year.value) ? Number(year.value) : null;
    const value = date.value;
    const parsed = value && !/[<>{}[\]|]/.test(value)
        ? v218CitationDateValue(value, 'date') || v219SupplementalCitationDateValue(value, 'date') : null;
    const parts = parsed?.identity;
    if (!parts || !['day', 'month', 'year'].includes(parsed.precision)) {
        return yearNumber >= 1000 ? yearNumber + '-01-01' : null;
    }
    if (year.value && yearNumber !== Number(parts.year)) return false;
    if (parts.year < 1000 || parts.year > 9999) return null;
    return [parts.year, parts.month || 1, parts.day || 1]
        .map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
}

function v25ArchiveSections(source) {
    const view = v24SyntaxReferences(source).view;
    const sections = [];
    const parents = [];
    for (const match of view.matchAll(/^(={2,6})[ \t]*(.*?\S)[ \t]*\1[ \t]*\r?$/gm)) {
        const level = match[1].length;
        while (parents.length && parents.at(-1)[0] >= level) parents.pop();
        parents.push([level, source.slice(match.index, match.index + match[0].length).trim()]);
        sections.push({ start: match.index, key: JSON.stringify(parents) });
    }
    return position => {
        let left = 0;
        let right = sections.length;
        while (left < right) {
            const middle = Math.floor((left + right) / 2);
            if (sections[middle].start < position) left = middle + 1;
            else right = middle;
        }
        return sections[left - 1]?.key ?? '';
    };
}

function v25ArchiveLocation(entry, source, start, end, sections) {
    if (entry.refKey) return [entry.scope, entry.refKey, entry.target?.href, entry.target?.fragment];
    const lineStart = source.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = source.indexOf('\n', end);
    return [entry.scope, sections(start), source.slice(lineStart, start),
        source.slice(end, lineEnd === -1 ? source.length : lineEnd)];
}

function v25ArchiveSameOwner(source, text, scope, owner, sections) {
    let count = 0;
    for (let at = source.indexOf(text); at !== -1; at = source.indexOf(text, at + text.length)) {
        if (JSON.stringify(v23ArchiveLocation({ scope }, source, at, at + text.length, sections)) === owner && ++count > 1) {
            return false;
        }
    }
    return count === 1;
}

function v25ArchiveRebaseKey(entry, source, sections) {
    const key = v223EntryKey(entry, source);
    if (!sections || entry.refKey) return key;
    return JSON.stringify([key, v23ArchiveLocation(entry, source, entry.start, entry.end, sections)]);
}

async function v25FinishArchiveTitles(matches, options) {
    const titles = new Map();
    const pending = Promise.all(matches.map(async match => {
        if (match.titleLookup) titles.set(match, await match.titleLookup);
    }));
    if (Number.isFinite(options.titleGraceMs) && matches.some(match => match.titleLookup)) {
        let timer;
        try {
            await Promise.race([pending, new Promise(resolve => { timer = root.setTimeout(resolve, options.titleGraceMs); })]);
        } finally {
            root.clearTimeout(timer);
        }
    } else await pending;
    for (const match of matches) {
        if (titles.has(match)) match.title = titles.get(match);
        delete match.titleLookup;
    }
}

function v25ArchiveProgressUI(render, use) {
    let frame = null;
    let latest;
    function clear() {
        if (frame !== null) root.cancelAnimationFrame(frame);
        frame = null;
    }
    function flush() {
        frame = null;
        if (latest) render(latest);
    }
    return {
        update(progress) {
            latest = progress;
            if (!progress.done || progress.done === progress.total || progress.found && use.hidden ||
                typeof root.requestAnimationFrame !== 'function') {
                clear();
                flush();
            } else if (frame === null) frame = root.requestAnimationFrame(flush);
        },
        clear,
    };
}

function patchArchive(source) {
    source = replaceFunction(source, 'v23ArchiveDateFloor', 'function v23ArchiveTargetMatches(',
        v25PublicationFloor.toString() + '\nconst v23ArchiveDateFloor=v25PublicationFloor;\n');
    source = replaceFunction(source, 'v23ArchiveLocation', 'function v223ArchiveUndo(',
        [v25ArchiveSections, v25ArchiveLocation, v25ArchiveSameOwner, v25ArchiveRebaseKey, v25FinishArchiveTitles, v25ArchiveProgressUI]
            .map(fn => fn.toString()).join('\n') + '\nconst v23ArchiveLocation=v25ArchiveLocation;\n');
    source = replaceOnce(source, 'const proof = current === archive.source && archiveInventoryProof.get(archive);',
        'const proof = archiveInventoryProof.get(archive);');
    source = replaceOnce(source, 'const entries = proof?.cfg === cfg && proof.flags === v23ArchiveInventoryFlags(cfg)',
        'const entries = current === archive.source && proof?.cfg === cfg && proof.flags === v23ArchiveInventoryFlags(cfg)');
    source = replaceOnce(source, 'const key = v223EntryKey(entry, current);',
        'const key = v25ArchiveRebaseKey(entry, current, currentSections);');
    source = replaceOnce(source, '    for (const entry of entries) {\n        const key = v25ArchiveRebaseKey',
        "    const changed = current !== archive.source;\n" +
        "    const currentSections = changed ? v25ArchiveSections(current) : null;\n" +
        "    const originalSections = changed ? v25ArchiveSections(archive.source) : null;\n" +
        "    const originalCounts = new Map();\n" +
        "    if (originalSections) {\n" +
        "        const originals = proof?.cfg === cfg && proof.flags === v23ArchiveInventoryFlags(cfg) ? proof.entries : v223ArchiveInventory(archive.source, cfg);\n" +
        "        for (const entry of originals) {\n" +
        "            const key = v25ArchiveRebaseKey(entry, archive.source, originalSections);\n" +
        "            originalCounts.set(key, (originalCounts.get(key) || 0) + 1);\n" +
        "        }\n" +
        "    }\n    for (const entry of entries) {\n        const key = v25ArchiveRebaseKey");
    source = replaceOnce(source, 'const matches = byKey.get(v223EntryKey(original, archive.source));',
        'const key = v25ArchiveRebaseKey(original, archive.source, originalSections);\n' +
        '        if (changed && originalCounts.get(key) !== 1) continue;\n' +
        '        const matches = byKey.get(key);');
    source = replaceOnce(source, 'const changes = applied.map(edit => {\n        const at = edit.start + offset;',
        'const sections = applied.some(edit=>!edit.entry.refKey) ? v25ArchiveSections(text) : null;\n' +
        '    const changes = applied.map(edit => {\n        const at = edit.start + offset;');
    source = replaceOnce(source, 'owner: JSON.stringify(v23ArchiveLocation(entry, text, at, at + edit.text.length))',
        'owner: JSON.stringify(v23ArchiveLocation(entry, text, at, at + edit.text.length, sections))');
    source = replaceOnce(source, '    const named = new Map();\n    for (const entry of entries?.values() || []) {',
        '    const needsSections = !unchanged && previous.changes.some(edit=>!edit.named);\n' +
        '    const sections = needsSections ? v25ArchiveSections(current) : null;\n' +
        '    const originalSections = needsSections ? v25ArchiveSections(previous.text) : null;\n' +
        '    const named = new Map();\n    for (const entry of entries?.values() || []) {');
    source = replaceOnce(source, 'if (!owner || !text) continue;\n        const offsets',
        'if (!owner || !text || !record.named && !v25ArchiveSameOwner(previous.text, text, scope, owner, originalSections)) continue;\n        const offsets');
    source = replaceOnce(source, 'JSON.stringify(v23ArchiveLocation(entry, current, at, end)) !== owner',
        'JSON.stringify(v23ArchiveLocation(entry, current, at, end, sections)) !== owner');
    source = replaceOnce(source, 'transient: response.status === 429 || response.status >= 500,\n                    retryDelay:',
        'transient: response.status === 429 || response.status >= 500, throttled: response.status === 429,\n                    retryDelay:');
    source = replaceOnce(source, "if (task.format !== 'title') state.failures++;",
        "if (task.format !== 'title' && reply.throttled) state.failures++;");
    source = replaceOnce(source, /await Promise\.all\(matches\.map\(async match => \{\s*if \(!match\.titleLookup\) return;\s*match\.title = await match\.titleLookup;\s*delete match\.titleLookup;\s*\}\)\);/,
        'await v25FinishArchiveTitles(matches, options);');
    source = replaceOnce(source, '                signal: token.controller.signal,\n                beforeLookup()',
        '                signal: token.controller.signal,\n                titleGraceMs: 250,\n                beforeLookup()');
    const progressAt = source.indexOf('                progress({ done, total, found }) {');
    const progressEnd = source.indexOf('\n                },\n            });', progressAt);
    assert(progressAt >= 0 && progressEnd > progressAt, 'Archive progress sink');
    const render = source.slice(progressAt, progressEnd).split(' {\n').slice(1).join(' {\n');
    const progress = '            const archive = await v223ArchiveRun(source, cfg, {';
    source = source.slice(0, progressAt) + '                progress: archiveProgress.update,' + source.slice(progressEnd + '\n                },'.length);
    source = replaceOnce(source, '        let lifecycle;\n        row.hidden', '        let lifecycle, archiveProgress;\n        row.hidden');
    source = replaceOnce(source, progress,
        '            archiveProgress = v25ArchiveProgressUI(({ done, total, found }) => {\n' + render + '\n            }, use);\n' + progress);
    return replaceOnce(source, '            lifecycle?.disconnect();\n            operation = null;',
        '            lifecycle?.disconnect();\n            archiveProgress?.clear();\n            try { token.controller.abort(); } catch {}\n            operation = null;');
}

function patchDestinationProofs(source) {
    source = replaceOnce(source, 'if (!Array.isArray(query?.pages)) return null;',
        'if (!Array.isArray(query?.pages) || response?.warnings && Object.keys(response.warnings).length) return null;');
    return replaceOnce(source, '                if (cache.size >= 512) cache.delete(cache.keys().next().value);\n' +
        '                cache.set(title, { time: Date.now(), proof });',
        '                if (proof || page.missing === true || page.invalid === true) {\n' +
        '                    if (cache.size >= 512) cache.delete(cache.keys().next().value);\n' +
        '                    cache.set(title, { time: Date.now(), proof });\n' +
        '                }');
}

function patchFactory(source) {
    let patched = patchDestinationProofs(patchArchive(source));
    patched = replaceOnce(patched, 'if (!v223ArticleScope(cfg) || cfg.citations === false ||',
        'if (!v223DraftArchiveScope(cfg, source) || cfg.citations === false ||');
    patched = replaceOnce(patched, '    const view = et(source);\n    let kind;',
        '    const empty = /<noinclude[ \\t]*>[ \\t\\r\\n]*<\\/noinclude[ \\t]*>/gi;\n' +
        "    const hideEmpty = text=>text.replace(empty, value=>value.replace(/[^\\r\\n]/g, ' '));\n" +
        '    const view = hideEmpty(et(source));\n    let kind;');
    patched = replaceOnce(patched, "kind = v23ArticleDraftEvidence(source) ? 'article' : 'generic';",
        "kind = v23ArticleDraftEvidence(hideEmpty(source)) ? 'article' : 'generic';");
    const read = patched.indexOf('async function v2239OptionalRead(');
    assert(read >= 0);
    patched = patched.slice(0, read) + replaceOnce(patched.slice(read),
        'const pending = {\n        abort() {', 'const pending = {\n        transport: request,\n        abort() {');
    return patched;
}

function retainVerifiedComponents(core) {
    const ready = core.lastIndexOf("api.uiStatus='ready'");
    assert(ready > 0, 'Missing application boundary');
    const componentNames = {
        RevisaWikiDataV2: 'v25VerifiedData',
        RevisaWikiCatalogV222: 'v25VerifiedCatalog',
        RevisaWikiRulesV222: 'v25VerifiedRules',
    };
    const declarations = Object.entries(componentNames).map(([global, local]) => local + '=root.' + global).join(',');
    // The startup wrappers verify these components before calling RevisaWikiBoot.
    // A delayed script load must not replace the running editor or worker's inputs.
    const retained = core.slice(0, ready).replace(/\broot\.(RevisaWikiDataV2|RevisaWikiCatalogV222|RevisaWikiRulesV222)\b/g,
        (_, name) => componentNames[name]);
    return replaceOnce(retained, "function RevisaWikiBoot(root){'use strict';",
        "function RevisaWikiBoot(root){'use strict';const " + declarations + ';') + core.slice(ready);
}

function patchCore(source, { complete }) {
    const boot = source.indexOf('function RevisaWikiBoot(');
    assert(boot >= 0, 'Missing application core');
    const prefix = source.slice(0, boot);
    const core = source.slice(boot);
    const patched = prefix + retainVerifiedComponents(patchTask(patchEditor(core, complete), complete));
    return complete ? patched : patchBootstrap(patched);
}

module.exports = { patchCore, patchFactory };

