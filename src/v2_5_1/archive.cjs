'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Archive runtime anchor: ' + before.slice(0, 110));
    return source.replace(before, () => after);
}

function replaceFunction(source, before, after, substitute) {
    const start = source.indexOf(before);
    const end = source.indexOf(after, start + before.length);
    assert(start >= 0 && end > start, before);
    return source.slice(0, start) + substitute + '\n' + source.slice(end);
}

function v223Network(signal, fetcher, options) {
    const origins = new Map();
    const cadence = options.delayMs ?? 240;
    const retry = options.retryMs ?? 500;
    let active = 0;
    let optionalActive = false;
    let wake = null;
    const queues = ['lookup', 'recovery', 'titles'];

    function release(queue, result) {
        for (const task of queue.splice(0)) task.resolve(result);
    }

    function finish(state, task, reply) {
        const optional = task.format === 'title';
        active--;
        if (optional) optionalActive = false;
        if (task.probe) state.probeActive = false;
        if (reply.transient || reply.timedOut) {
            if (reply.retryDelay > 15000) state.disabled = true;
            if (reply.throttled && !optional && ++state.throttled >= 5) state.disabled = true;
            if (!optional && ++state.failures >= 3) state.recovering = true;
            if (!optional && reply.retryDelay > 0) state.recovering = true;
            if (state.recovering && task.probe && ++state.failedProbes >= 8) state.disabled = true;
            const backoff = state.recovering ? retry * 2 ** Math.min(state.failedProbes, 3) : retry;
            state.next = Math.max(state.next, Date.now() + Math.max(backoff, reply.retryDelay || 0));
            if (!optional && !state.recovering && !state.disabled && !reply.timedOut &&
                task.attempt === 0 && !signal.aborted) {
                task.attempt++;
                state.lookup.unshift(task);
                schedule();
                return;
            }
            if (!optional && !task.probe && !state.disabled && reply.retryDelay > 0) {
                reply = { failed: true, deferred: true };
            }
        } else if (!optional && !reply.cancelled && !reply.failed) {
            state.failures = state.throttled = state.failedProbes = 0;
            state.recovering = false;
        }
        task.resolve(reply);
        schedule();
    }

    function schedule() {
        if (wake !== null) clearTimeout(wake);
        wake = null;
        for (const state of origins.values()) {
            if (signal.aborted || state.disabled) {
                const result = signal.aborted ? { cancelled: true } : { failed: true };
                for (const queue of queues) release(state[queue], result);
            } else if (state.recovering) {
                release(state.lookup, { failed: true, deferred: true });
                release(state.titles, { failed: true });
            }
        }
        if (signal.aborted || active >= 3) return;
        let next = Infinity;
        for (const queue of queues) {
            for (const state of origins.values()) {
                while (active < 3 && state[queue].length && !(queue === 'titles' && optionalActive)) {
                    if (state.recovering && state.probeActive) break;
                    const now = Date.now();
                    if (state.next > now) {
                        next = Math.min(next, state.next);
                        break;
                    }
                    const task = state[queue].shift();
                    task.probe = state.recovering;
                    state.probeActive ||= task.probe;
                    state.next = now + cadence;
                    active++;
                    if (queue === 'titles') optionalActive = true;
                    void v223Download(task.address, signal, fetcher, options, task.format)
                        .then(reply => finish(state, task, reply));
                }
            }
        }
        if (active < 3 && Number.isFinite(next)) {
            wake = setTimeout(schedule, Math.max(0, next - Date.now()));
        }
    }

    signal.addEventListener('abort', schedule, { once: true });
    return (address, format = 'json', recovery = false) => new Promise(resolve => {
        if (signal.aborted) { resolve({ cancelled: true }); return; }
        const origin = new URL(address).origin;
        if (!origins.has(origin)) origins.set(origin, { next: 0, failures: 0, throttled: 0, failedProbes: 0,
            disabled: false, recovering: false, probeActive: false, lookup: [], recovery: [], titles: [] });
        const state = origins.get(origin);
        state[format === 'title' ? 'titles' : recovery ? 'recovery' : 'lookup']
            .push({ address, format, attempt: 0, resolve });
        schedule();
    });
}

function v251ArchiveCdxRequest(capture) {
    const address = new URL('https://web.archive.org/cdx/search/cdx');
    address.search = new URLSearchParams({
        url: capture.original.href, matchType: 'exact', from: capture.stamp, to: capture.stamp,
        output: 'json', fl: 'timestamp,original,mimetype,statuscode', limit: '5',
    });
    return address.href;
}

function v251ArchivePdfProof(value, capture, target) {
    if (!Array.isArray(value) || value.length < 2 || value.length >= 6 ||
        JSON.stringify(value[0]) !== '["timestamp","original","mimetype","statuscode"]') return false;
    return value.slice(1).every(row => {
        if (!Array.isArray(row) || row.length !== 4 || row[0] !== capture.stamp ||
            row[2] !== 'application/pdf' || String(row[3]) !== '200') return false;
        const original = v223URL(row[1], { publicSource: true });
        return original?.href === target.href && (!original.fragment || original.fragment === target.fragment);
    });
}

async function v251Wayback(task, request, download, recovery) {
    const reply = await download(request.query, 'json', recovery);
    if (reply.cancelled || reply.deferred) return reply;
    const availability = reply.json?.archived_snapshots;
    if (!availability || typeof availability !== 'object' || Array.isArray(availability)) return { failed: true };
    if (!Object.hasOwn(availability, 'closest')) return { failed: false };
    const closest = availability.closest;
    if (closest?.available === false) return { failed: false };
    const capture = v223WaybackCapture(reply.json);
    if (!capture) return { failed: true };
    if (v223ProofOfCapture(capture, task, request)) return { capture };
    const target = task.entry.target;
    if (capture.mime || !v223ProofOfCapture({ ...capture, mime: 'application/pdf' }, task, request)) {
        return { failed: false };
    }
    const evidence = await download(v251ArchiveCdxRequest(capture), 'cdx', recovery);
    if (evidence.cancelled || evidence.deferred) return evidence;
    if (v251ArchivePdfProof(evidence.json, capture, target)) return { capture: { ...capture, mime: 'application/pdf' } };
    return { failed: true };
}

function v251ArquivoNext(original, current, supplied) {
    if (typeof supplied !== 'string' || !supplied || supplied.length > 8192) return null;
    try {
        const expected = new URL(original);
        const prior = new URL(current);
        const next = new URL(supplied, expected);
        const offset = next.searchParams.get('offset');
        const last = Number(prior.searchParams.get('offset') || 0);
        if (expected.searchParams.has('metadata') || next.origin !== expected.origin ||
            next.pathname !== expected.pathname || next.username || next.password || next.hash ||
            !/^\d{1,4}$/.test(offset || '') || Number(offset) <= last || Number(offset) > last + 20 ||
            next.searchParams.getAll('offset').length !== 1) return null;
        next.searchParams.delete('offset');
        next.searchParams.sort();
        expected.searchParams.sort();
        if (next.search !== expected.search) return null;
        next.searchParams.set('offset', offset);
        return next.href;
    } catch { return null; }
}

async function v251Arquivo(task, request, download, recovery) {
    let address = request.fallback;
    let incomplete = false;
    for (let page = 0; page < 3; page++) {
        const reply = await download(address, 'json', recovery);
        if (reply.cancelled || reply.deferred) return reply;
        const rows = reply.json?.response_items;
        if (!Array.isArray(rows) || rows.length > 20) return { failed: true };
        const captures = [];
        for (const row of rows) {
            if (!row || typeof row !== 'object' || !/^[1-5]\d\d$/.test(String(row.statusCode)) ||
                typeof row.originalURL !== 'string' || !/^\d{14}$/.test(String(row.tstamp))) {
                incomplete = true;
                continue;
            }
            if (String(row.statusCode) !== '200') continue;
            const capture = v223MetadataCapture(row, task.entry);
            if (!capture) { incomplete = true; continue; }
            if (v223ProofOfCapture(capture, task, request)) captures.push(capture);
        }
        if (captures.length) {
            const access = task.entry.accessDay ? new Date(task.entry.accessDay + 'T12:00:00Z').getTime() : null;
            const distance = item => Math.abs(new Date(item.date + 'T12:00:00Z').getTime() - access);
            captures.sort((a, b) => (access ? distance(a) - distance(b) : 0) || b.stamp.localeCompare(a.stamp));
            return { capture: captures[0] };
        }
        const next = reply.json.next_page;
        if (next == null || next === '') return { failed: incomplete };
        address = v251ArquivoNext(request.fallback, address, next);
        if (!address) return { failed: true };
    }
    return { failed: true };
}

async function v223Lookup(task, request, download) {
    let wayback = request.provider === 'arquivo' ? {} : await v251Wayback(task, request, download, false);
    if (wayback.capture || wayback.cancelled) return wayback;
    let arquivo = request.provider === 'wayback' ? {} : await v251Arquivo(task, request, download, false);
    if (arquivo.capture || arquivo.cancelled) return arquivo;
    if (wayback.deferred) {
        wayback = await v251Wayback(task, request, download, true);
        if (wayback.capture || wayback.cancelled) return wayback;
    }
    if (arquivo.deferred) {
        arquivo = await v251Arquivo(task, request, download, true);
        if (arquivo.capture || arquivo.cancelled) return arquivo;
    }
    return { failed: !!(wayback.failed || arquivo.failed) };
}

function v251ArchiveBareTarget(raw) {
    if (raw.startsWith('[')) return v223PublicLink(raw);
    // Keep the literal form and let MediaWiki keep its autolink label. A
    // trailing ambiguous delimiter may belong to adjacent punctuation.
    if (!/^https?:\/\/[^\s<>{}\[\]|"'()]+$/i.test(raw) || /[.,;:!?&]$/.test(raw)) return null;
    return v223URL(raw, { publicSource: true });
}

function v251ArchiveLiteralContext(scope, reference) {
    // A presentation-only opener earlier in the page does not make the
    // exact contents of a complete literal reference into quoted source.
    const owner = frame => frame.name === 'ref' && frame.start === reference.start;
    return scope.html.some(owner) &&
        scope.html.every(frame => owner(frame) || (
            frame.start < reference.start && ['small', 'center'].includes(frame.name)
        )) && ['templates', 'tables', 'links', 'external'].every(key => !scope[key].length);
}

function v251ArchiveNamedBankAllows(source, node, ref, context, nodesByStart) {
    if (!ref?.valid || !ref.attrs?.name || ref.group || Object.keys(ref.attrs).length !== 1 ||
        !ref.close || ref.body.trim() !== source.slice(node.start, node.end) ||
        context.protected.some(range => range.start < node.end && node.start < range.end)) return false;
    const scope = Ai(context.view, node.start) || Ci(context.view, node.start);
    if (scope.templates.length !== 1 || !v251ArchiveLiteralContext({ ...scope, templates: [] }, ref)) return false;
    const parent = nodesByStart.get(scope.templates[0].start);
    if (!parent || parent.depth !== 0 || parent.end < ref.end) return false;
    let cache = v251ArchiveBanks.get(context);
    if (!cache || cache.source !== source) {
        cache = { source, dynamic: /\{\{\s*#tag\s*:\s*ref\b/iu.test(context.view), fields: new Map() };
        v251ArchiveBanks.set(context, cache);
    }
    if (cache.dynamic) return false;
    if (!cache.fields.has(parent.start)) {
        const call = v223ReadCall(source.slice(parent.start, parent.end));
        const field = call?.fields[0];
        const native = call?.head === 'referências' && call.fields.length === 1 && field.key === 'refs';
        cache.fields.set(parent.start, native ? field : null);
    }
    const field = cache.fields.get(parent.start);
    return !!field && parent.start + field.valueStart <= ref.start && ref.end <= parent.start + field.end;
}

function patchFactory(source) {
    source = replaceFunction(source, 'function v223Network(', 'function v223WaybackCapture(', v223Network.toString());
    source = replaceFunction(source, 'async function v223Lookup(', 'function v223Title(',
        [v251ArchiveCdxRequest, v251ArchivePdfProof, v251Wayback, v251ArquivoNext, v251Arquivo, v223Lookup]
            .map(fn => fn.toString()).join('\n\n'));
    source = replaceOnce(source, "if(i==='json'&&o&&!o.includes('json')&&o!=='text/plain')",
        "if((i==='json'||i==='cdx')&&o&&!o.includes('json')&&o!=='text/plain')");
    source = replaceOnce(source, "return s&&typeof s==='object'&&!Array.isArray(s)?{json:s}:{failed:true}",
        "return s&&typeof s==='object'&&(i==='cdx'?Array.isArray(s):!Array.isArray(s))?{json:s}:{failed:true}");
    source = replaceOnce(source, "function download(e,a='json'){const t=a+' '+e;if(!p.has(t))p.set(t,f(e,a));return p.get(t)}",
        "function download(e,a='json',recovery=false){const key=a+' '+e;const start=p.get(key);if(!start)p.set(key,f(e,a));const pending=p.get(key);if(!recovery)return pending;return pending.then(result=>{if(!result.deferred)return result;const retry='recovery '+key;if(!p.has(retry))p.set(retry,f(e,a,true));return p.get(retry)})}");
    source = replaceOnce(source, 'function v223ArchiveInventory(', v251ArchiveBareTarget.toString() + '\nfunction v223ArchiveInventory(');
    source = replaceOnce(source, 'const i=/^\\[[^\\]\\r\\n]+\\]/.exec(t);if(!i)continue;const n=i[0],l=v223PublicLink(n);',
        'const i=/^\\[[^\\]\\r\\n]+\\]|^https?:\\/\\/[^\\s<>{}\\[\\]|]+/i.exec(t);if(!i)continue;const n=i[0],l=v251ArchiveBareTarget(n);');
    source = replaceOnce(source, 'function v2238IndependentLiteralCitation(',
        v251ArchiveLiteralContext.toString() + '\nconst v251ArchiveBanks=new WeakMap();\n' + v251ArchiveNamedBankAllows.toString() +
        '\nfunction v2238IndependentLiteralCitation(');
    source = replaceOnce(source, "return s.html.length===1&&s.html[0].name==='ref'&&s.html[0].start===t.start&&['templates','tables','links','external'].every(e=>!s[e].length)",
        'return v251ArchiveLiteralContext(s,t)');
    source = replaceOnce(source, '!v223HtmlBankAllows(e,p,h,t)&&(a||!v2238IndependentLiteralCitation(e,p,h,t,cfg))',
        '!v223HtmlBankAllows(e,p,h,t)&&(a||!v2238IndependentLiteralCitation(e,p,h,t,cfg)&&!v251ArchiveNamedBankAllows(e,p,h,t,n))');
    source = replaceOnce(source, 'const f=o&&v223Network(t,o,a);const p=new Map;let g=0;let v=0;const progress=()=>a.progress?.({done:g,total:l.length,found:c.length});',
        `const p=new Map;let g=0;let v=0;let stage='';
const progress=()=>a.progress?.({done:g,total:l.length,found:c.length,stage});
const f=o&&v223Network(t,(address,init)=>{
    if(l.length===1){
        const url=new URL(address);
        const next=url.hostname==='arquivo.pt'?'arquivo':url.pathname==='/cdx/search/cdx'?'metadata':'wayback';
        if(stage!==next){stage=next;progress()}
    }
    return o(address,init)
},a);`);
    source = replaceOnce(source, "(({done:e,total:t,found:o})=>{if(!connected()||a.disposition!=='finish')return;if(t&&e<t){y.textContent=label('Referências consultadas '+e+' de '+t,'References checked '+e+' of '+t)}",
        `(({done:e,total:t,found:o,stage})=>{if(!connected()||a.disposition!=='finish')return;if(t&&e<t){
    const next=stage==='arquivo'?label('Consultando Arquivo.pt…','Checking Arquivo.pt…'):
        stage==='metadata'?label('Verificando o tipo da captura…','Verifying the capture format…'):
        stage==='wayback'?label('Consultando Wayback…','Checking Wayback…'):'';
    y.textContent=label('Referências consultadas '+e+' de '+t,'References checked '+e+' of '+t)+(next?' · '+next:'')
}`);
    source = replaceOnce(source, 'const _={source:e,matches:c,total:l.length,queries:u.size,failed:v};',
        'const alreadyArchived=!!s.length&&s.every(entry=>v223ValidCapture(entry.capture||entry.wayb||entry.adjacent,entry));const _={source:e,matches:c,total:l.length,queries:u.size,failed:v,alreadyArchived};');
    source = replaceOnce(source, "label('Nenhuma referência pôde ser consultada neste rascunho.','No references could be checked in this draft.')",
        `a.alreadyArchived?label('As referências reconhecidas já têm cópias arquivadas.','The recognized references already have archived copies.'):label('Nenhuma referência elegível para arquivamento neste rascunho.','No references are eligible for archiving in this draft.')`);
    return source;
}

function patchCore(source) {
    return source;
}

module.exports = { patchFactory, patchCore };
