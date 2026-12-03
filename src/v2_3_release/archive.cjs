'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Archive runtime anchor: ' + before.slice(0, 110));
    return source.replace(before, () => after);
}

function replaceFunction(source, name, next, replacement) {
    const start = source.indexOf('function ' + name + '(');
    const end = source.indexOf(next, start);
    assert(start >= 0 && end > start, name);
    const offset = source.slice(start - 6, start) === 'async ' ? start - 6 : start;
    return source.slice(0, offset) + replacement + '\n\n' + source.slice(end);
}

function v23ArchiveDateFloor(call) {
    const date = v223Field(call, V223_CITATION_TIMES);
    const year = v223Field(call, ['ano', 'year', 'año', 'année', 'jahr', 'any', 'anno']);
    if (date.conflict || year.conflict) return false;
    const value = date.value || year.value;
    if (!value || /[<>{}[\]|]/.test(value)) return null;
    const read = v218CitationDateValue(value, 'date') || v219SupplementalCitationDateValue(value, 'date');
    if (!read?.identity || !['day', 'month', 'year'].includes(read.precision)) return null;
    const parts = read.identity;
    if (year.value && (!/^\d{4}$/.test(year.value) || Number(year.value) !== Number(parts.year))) return false;
    if (parts.year < 1000 || parts.year > 9999) return null;
    return [parts.year, parts.month || 1, parts.day || 1].map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
}

function v23ArchiveTargetMatches(capture, target) {
    return !!(capture?.original && target && capture.original.href === target.href &&
        (!capture.fragment || capture.fragment === target.fragment));
}

function v23ArchiveStatusKey(entry, writer, capture) {
    const status = entry.state.value.toLowerCase();
    if (entry.state.field?.key !== 'url-status' || !['unfit', 'usurped'].includes(status) || entry.tweet ||
        !v223ValidCapture(capture, entry) ||
        !v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'urlmorta', entry.reader)) return;
    writer.set(entry.state, 'urlmorta', status, true);
}

function v23ArchiveLocation(entry, source, start, end) {
    if (entry.refKey) return [entry.scope, entry.refKey, entry.target?.href, entry.target?.fragment];
    const lineStart = source.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = source.indexOf('\n', end);
    return [entry.scope, source.slice(lineStart, start), source.slice(end, lineEnd === -1 ? source.length : lineEnd)];
}

function v223ArchiveUndo(current, previous, cfg) {
    if (current !== previous.text && !v223DraftArchiveScope(cfg, current)) {
        return { text: current, count: 0, remaining: previous.changes };
    }
    const unchanged = current === previous.text;
    const entries = unchanged ? null : new Map(v223ArchiveInventory(current, cfg).map(entry => [entry.start, entry]));
    const templates = !unchanged && previous.changes.some(edit => edit.scope === 'archive-template')
        ? v2217ReferenceOwnerContext(current) : null;
    const templateNodes = templates && new Map(templates.nodes.map(node => [node.start, node]));
    const named = new Map();
    for (const entry of entries?.values() || []) {
        if (!entry.refKey) continue;
        const key = JSON.stringify(v23ArchiveLocation(entry, current, entry.start, entry.end));
        if (!named.has(key)) named.set(key, []);
        named.get(key).push(entry.start);
    }
    const edits = [];
    for (const record of previous.changes) {
        const { text, original, scope, owner, afterStart } = record;
        if (unchanged) {
            if (current.startsWith(text, afterStart)) {
                edits.push({ start: afterStart, end: afterStart + text.length, text: original, record });
            }
            continue;
        }
        if (!owner || !text) continue;
        const offsets = function* () {
            if (record.named) {
                yield* named.get(owner) || [];
                return;
            }
            for (let at = current.indexOf(text); at !== -1; at = current.indexOf(text, at + text.length)) yield at;
        };
        let match = -1;
        for (const at of offsets()) {
            if (!current.startsWith(text, at)) continue;
            const end = at + text.length;
            let entry = entries.get(at);
            if (!entry && scope === 'archive-template') {
                const node = templateNodes?.get(at);
                if (node?.end === end && v2217ReferenceLiteralCall(current, node, templates)) entry = { scope };
            }
            if (!entry || JSON.stringify(v23ArchiveLocation(entry, current, at, end)) !== owner) continue;
            if (match !== -1) {
                match = -1;
                break;
            }
            match = at;
        }
        if (match !== -1) edits.push({ start: match, end: match + text.length, text: original, record });
    }
    edits.sort((a, b) => a.start - b.start);
    const safe = edits.filter((item, index) =>
        (!index || edits[index - 1].end <= item.start) &&
        (index === edits.length - 1 || item.end <= edits[index + 1].start));
    const restored = new Set(safe.map(item => item.record));
    return { text: v24SyntaxApply(current, safe), count: safe.length,
        remaining: previous.changes.filter(record => !restored.has(record)) };
}

function v223Network(signal, fetcher, options) {
    const origins = new Map();
    const delay = options.delayMs ?? V223_NETWORK_DELAY;
    let active = 0;
    let titleActive = false;
    let timer = null;

    function finish(state, task, reply) {
        active--;
        if (task.format === 'title') titleActive = false;
        if (reply.transient || reply.timedOut) {
            const retry = reply.retryDelay || options.retryMs || 500;
            state.next = Math.max(state.next, Date.now() + retry);
            if (reply.retryDelay > 15000) state.disabled = true;
            if (task.format !== 'title') state.failures++;
            if (task.format !== 'title' && !reply.timedOut && task.attempt === 0 &&
                !state.disabled && !signal.aborted) {
                task.attempt++;
                state.lookup.unshift(task);
                schedule();
                return;
            }
        } else if (!reply.cancelled && task.format !== 'title') {
            state.failures = 0;
        }
        task.resolve(reply);
        schedule();
    }

    function schedule() {
        if (timer !== null) clearTimeout(timer);
        timer = null;
        for (const state of origins.values()) {
            if (signal.aborted || state.disabled || state.failures >= 5) {
                const reply = signal.aborted ? { cancelled: true } : { failed: true };
                for (const task of [...state.lookup, ...state.titles]) task.resolve(reply);
                state.lookup.length = state.titles.length = 0;
            }
        }
        if (signal.aborted || active >= 3) return;
        let next = Infinity;
        for (const key of ['lookup', 'titles']) {
            if (key === 'titles' && (titleActive || active >= 3)) break;
            for (const state of origins.values()) {
                const now = Date.now();
                while (active < 3 && state[key].length && (key !== 'titles' || !titleActive)) {
                    if (state.next > now) {
                        next = Math.min(next, state.next);
                        break;
                    }
                    const task = state[key].shift();
                    state.next = now + delay;
                    active++;
                    if (key === 'titles') titleActive = true;
                    void v223Download(task.address, signal, fetcher, options, task.format)
                        .then(reply => finish(state, task, reply));
                    if (delay > 0) {
                        if (state[key].length) next = Math.min(next, state.next);
                        break;
                    }
                }
            }
        }
        if (active < 3 && Number.isFinite(next)) timer = setTimeout(schedule, Math.max(0, next - Date.now()));
    }
    signal.addEventListener('abort', schedule, { once: true });

    return (address, format = 'json') => new Promise(resolve => {
        if (signal.aborted) { resolve({ cancelled: true }); return; }
        const origin = new URL(address).origin;
        const state = origins.get(origin) || { next: 0, failures: 0, disabled: false, lookup: [], titles: [] };
        origins.set(origin, state);
        (format === 'title' ? state.titles : state.lookup).push({ address, format, attempt: 0, resolve });
        schedule();
    });
}

function v23ArchiveTitleFromHead(markup) {
    // This deliberately reads only an explicit HTML head without constructing
    // a DOM from provider HTML, which can contain external resource elements.
    if (!/<\/head\s*>/i.test(markup)) return null;
    const token = /\s+|<!--[\s\S]*?-->|<!doctype\s+html\b[^<>]*>|<(\/?)([a-z][a-z0-9:-]*)\b(?:[^'"<>]|"[^"]*"|'[^']*')*>/giy;
    let insideHead = false;
    let title = null;
    for (let match; (match = token.exec(markup));) {
        const tag = match[2]?.toLowerCase();
        if (!tag) continue;
        if (!insideHead) {
            if (match[1] || !['html', 'head'].includes(tag)) return null;
            insideHead = tag === 'head';
            continue;
        }
        if (match[1]) return tag === 'head' ? title : null;
        if (tag === 'meta' && /\bhttp-equiv\s*=\s*(?:"\s*refresh\s*"|'\s*refresh\s*'|refresh\b)/i.test(match[0])) return null;
        if (['meta', 'base', 'link'].includes(tag)) continue;
        if (!['title', 'style', 'script'].includes(tag)) return null;
        const close = new RegExp('</' + tag + '\\s*>', 'gi');
        close.lastIndex = token.lastIndex;
        const end = close.exec(markup);
        if (!end) return null;
        const value = markup.slice(token.lastIndex, end.index);
        if (tag === 'title') {
            if (title !== null) return null;
            title = v223Title(value);
            if (!title) return null;
        }
        if (tag === 'script' && /<script\b/i.test(value)) return null;
        token.lastIndex = close.lastIndex;
    }
    return null;
}

async function v23ArchiveReadTitle(response) {
    if (!response.body?.getReader) {
        const body = await response.text();
        return v23ArchiveTitleFromHead(body.slice(0, 65536));
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let text = '';
    let count = 0;
    try {
        for (;;) {
            const { done, value } = await reader.read();
            if (done) return v23ArchiveTitleFromHead(text + decoder.decode());
            const chunk = value.subarray(0, 65536 - count);
            count += chunk.byteLength;
            text += decoder.decode(chunk, { stream: true });
            const title = v23ArchiveTitleFromHead(text);
            if (title) return title;
            if (count >= 65536) return null;
        }
    } finally {
        // A transport may leave cancellation pending after a verified head is complete.
        void reader.cancel().catch(() => {});
    }
}

const archiveInventoryProof = new WeakMap();

async function v223ArchiveRun(source, cfg, options = {}) {
    const signal = options.signal || new AbortController().signal;
    const fetcher = options.fetch || root.fetch?.bind(root);
    const pause = () => new Promise(resolve => root.setTimeout(resolve, 0));
    const empty = { source, matches: [], total: 0, queries: 0, failed: 0 };
    if (signal.aborted) return empty;
    const scan = v23ArchiveScan(source, cfg);
    let step = scan.next();
    while (!step.done) {
        await pause();
        if (signal.aborted) return empty;
        step = scan.next();
    }
    const entries = step.value;
    const tasks = entries.map(v223ArchiveTarget).filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
    const known = v223ReusableArchives(entries);
    const matches = [];
    const cached = new Map();
    const titleCache = new Map();
    const provider = fetcher && v223Network(signal, fetcher, options);
    const replies = new Map();
    let done = 0;
    let failed = 0;
    const progress = () => options.progress?.({ done, total: tasks.length, found: matches.length });
    progress();
    await pause();
    if (signal.aborted || options.beforeLookup?.() === false) return empty;

    function download(address, format = 'json') {
        // The transport result may be shared even when fragment or date
        // requirements force each referencing citation to decide independently.
        const key = format + ' ' + address;
        if (!replies.has(key)) replies.set(key, provider(address, format));
        return replies.get(key);
    }

    function query(task) {
        if (!provider) return { failed: true };
        const request = v223ArchiveRequest(task);
        if (!cached.has(request.key)) cached.set(request.key, v223Lookup(task, request, download));
        return cached.get(request.key);
    }

    async function find(task) {
        if (signal.aborted) return;
        const { entry } = task;
        const fromDraft = entry.call && entry.scope !== 'archive-template' && v223ReuseCapture(known, task);
        const outcome = fromDraft ? { capture: fromDraft } : await query(task);
        let incomplete = outcome.failed;
        const { capture } = outcome;
        let match;
        if (capture && v223ValidCapture(capture, entry)) {
            match = { ...task, capture, confirmed: !fromDraft };
            matches.push(match);
            if (entry.title && !entry.title.value && !entry.title.conflict && !entry.tweet &&
                !entry.chapter.value && !fromDraft) {
                const key = capture.href + capture.fragment;
                if (!titleCache.has(key)) titleCache.set(key, v223CaptureTitle(capture, entry.target, download));
                match.titleLookup = titleCache.get(key);
            }
        }
        if (!signal.aborted && entry.alternate && !entry.alternateAdjacent && !entry.adjacent && !entry.extraArchive.value) {
            if (match) progress();
            const alternate = { ...entry, target: entry.alternate };
            const result = await query({ entry: alternate, existing: null });
            incomplete ||= result.failed;
            if (result.capture && v223ValidCapture(result.capture, alternate)) {
                if (match) match.secondary = result.capture;
                else matches.push({ ...task, secondary: result.capture, confirmed: true });
            }
        }
        if (incomplete) failed++;
        done++;
        progress();
    }

    await Promise.all(tasks.map(find));
    await Promise.all(matches.map(async match => {
        if (!match.titleLookup) return;
        match.title = await match.titleLookup;
        delete match.titleLookup;
    }));
    matches.sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
    const result = { source, matches, total: tasks.length, queries: cached.size, failed };
    archiveInventoryProof.set(result, { cfg, entries, flags: v23ArchiveInventoryFlags(cfg) });
    return result;
}

function v23ArchiveInventoryFlags(cfg) {
    return [cfg.namespaceNumber, cfg.contentModel, cfg.pageTitle, cfg.title, cfg.sectionOnly,
        cfg.citations, cfg.references, cfg.markup, cfg.discussionPage].join('\0');
}

function v23ArchiveIgnoreNode(source, node, context) {
    return node && /^\{\{\s*(?:predefinição\s*:\s*)?cbignore\s*\}\}$/iu.test(source.slice(node.start, node.end)) &&
        !context.protected.some(range => range.start < node.end && node.start < range.end);
}

function patchFactory(source) {
    source = replaceOnce(source, 'const V223_CHAPTER_URLS = [', "const V223_CHAPTER_URLS = ['capítulo-url', ");
    source = replaceOnce(source, 'function v223ArchiveCitation(raw) {',
        [v23ArchiveDateFloor, v23ArchiveTargetMatches, v23ArchiveStatusKey].map(fn => fn.toString()).join('\n\n') +
        '\n\nfunction v223ArchiveCitation(raw) {');
    source = replaceOnce(source, "const publication = v223Date(field(V223_CITATION_TIMES).value, 'date');",
        'const publication = v23ArchiveDateFloor(call);\n    if (publication === false) return null;');
    source = replaceOnce(source, 'if (!capture?.complete || !v223SameSource(capture.original, entry.target) ||',
        'if (!capture?.complete || !v23ArchiveTargetMatches(capture, entry.target) ||');
    source = replaceOnce(source, '            const matching = [chapterTarget, mainTarget].filter(value => v223SameSource(value, capture.original));',
        '            const matching = [chapterTarget, mainTarget].filter(value => v23ArchiveTargetMatches(capture, value));');
    source = replaceOnce(source, '    if (!(localOnly ? v223ArticleScope(cfg) : v223DraftArchiveScope(cfg, source)) ||',
        '    if (!v223DraftArchiveScope(cfg, source) ||');
    source = replaceOnce(source, 'key: JSON.stringify([entry.target.href, preferred, exact, existing?.provider ||',
        'key: JSON.stringify([entry.target.href, entry.target.fragment, preferred, exact, existing?.provider ||');
    source = source.replaceAll('[entry.target.href, entry.title.value, entry.publication, entry.accessDay]',
        '[entry.target.href, entry.target.fragment, entry.title.value, entry.publication, entry.accessDay]');
    const inventory = 'function v223ArchiveInventory(source, cfg, localOnly = false) {';
    source = replaceOnce(source, inventory, [
        v23ArchiveIgnoreNode.toString(),
        inventory,
        '    const scan = v23ArchiveScan(source, cfg, localOnly);',
        '    let step = scan.next();',
        '    while (!step.done) step = scan.next();',
        '    return step.value;',
        '}',
        '',
        'function* v23ArchiveScan(source, cfg, localOnly = false) {',
    ].join('\n'));
    const scanStart = source.indexOf('function* v23ArchiveScan(');
    const scanEnd = source.indexOf('function v223NativeArchiveKeys(', scanStart);
    let scan = source.slice(scanStart, scanEnd);
    scan = replaceOnce(scan, '    const reference = v24SyntaxReferences(source);',
        '    if (!localOnly && source.length > 24000) yield;\n    const reference = v24SyntaxReferences(source);\n    if (!localOnly && source.length > 24000) yield;');
    scan = replaceOnce(scan, '    for (const node of nodes) {', `    const ignoredRefs = new Set();
    const ignoredNames = new Set();
    const ignores = nodes.filter(node => v23ArchiveIgnoreNode(source, node, context));
    let ignoredIndex = 0;
    if (ignores.length) for (const ref of reference.refs) {
        while (ignores[ignoredIndex]?.end <= ref.start) ignoredIndex++;
        const lineEnd = source.indexOf('\\n', ref.end);
        const following = after(ref.end, lineEnd === -1 ? source.length : lineEnd);
        if (ref.valid && (ignores[ignoredIndex]?.start < ref.end || v23ArchiveIgnoreNode(source, following, context))) {
            ignoredRefs.add(ref.start);
            if (referenceKey(ref)) ignoredNames.add(referenceKey(ref));
        }
    }
    let scanned = 0;
    for (const node of nodes) {
        if (!localOnly && source.length > 24000 && ++scanned % 96 === 0) yield;`);
    scan = replaceOnce(scan, '        if (ref && (!ref.valid || !ref.close || (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1))) continue;',
        '        if (ref && (!ref.valid || !ref.close || ignoredRefs.has(ref.start) ||\n            ignoredNames.has(referenceKey(ref)) || (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1))) continue;');
    scan = replaceOnce(scan, '        const bareMarker = marker &&',
        '        if (v23ArchiveIgnoreNode(source, next, context) ||\n            v23ArchiveIgnoreNode(source, marker && after(marker.end, limit), context)) continue;\n        const bareMarker = marker &&');
    scan = replaceOnce(scan,
        '        const marker = cite.target && plain && v223DeadMarker(adjacent || alternateAdjacent ? after(next.end, limit) : next, source, cite.target);',
        `        const comma = !next && ref && /^[ \\t]*,[ \\t]*/.exec(source.slice(node.end, limit));
        const markerNode = adjacent || alternateAdjacent ? after(next.end, limit) :
            next || (comma && byStart.get(node.end + comma[0].length));
        const marker = cite.target && plain && markerNode?.end <= limit && v223DeadMarker(markerNode, source, cite.target);`);
    scan = replaceOnce(scan, "            if (!ref.body || !ref.close || !ref.valid || (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1)) continue;",
        "            if (source.length > 24000 && ++scanned % 96 === 0) yield;\n            if (!ref.body || !ref.close || !ref.valid || ignoredRefs.has(ref.start) || ignoredNames.has(referenceKey(ref)) ||\n                (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1)) continue;");
    scan = replaceOnce(scan, '            if (marker && !source.slice(marker.end, bound).trim()) {',
        '            if (v23ArchiveIgnoreNode(source, next, context) ||\n                v23ArchiveIgnoreNode(source, marker && after(marker.end, bound), context)) continue;\n            if (marker && !source.slice(marker.end, bound).trim()) {');
    source = source.slice(0, scanStart) + scan + source.slice(scanEnd);
    source = replaceOnce(source, '    const result = writer.finish();\n    if (result.text !== entry.raw || suffix) {',
        `    if (archiveDateOk) v23ArchiveStatusKey(entry, writer, capture);
    const result = writer.finish();
    if (result.text !== entry.raw || suffix) {`);
    source = replaceOnce(source, '    const keepMarker = !entry.marker || !match.confirmed',
        '    if (capture) v23ArchiveStatusKey(entry, writer, capture);\n    const keepMarker = !entry.marker || !match.confirmed');
    source = replaceOnce(source, "    return capture?.provider === 'wayback' && capture.complete && capture.stamp === String(result.timestamp)\n        ? capture : null;",
        `    const mime = typeof result.mimeType === 'string' ? result.mimeType.split(';')[0].trim().toLowerCase() : '';
    return capture?.provider === 'wayback' && capture.complete && capture.stamp === String(result.timestamp)
        ? { ...capture, mime } : null;`);
    source = replaceOnce(source, "mime: typeof row.mimeType === 'string' ? row.mimeType.toLowerCase() : ''",
        "mime: typeof row.mimeType === 'string' ? row.mimeType.split(';')[0].trim().toLowerCase() : ''");
    source = replaceOnce(source, '    return v223ValidCapture(capture, task.entry) && (!request.exact || capture.stamp === request.exact) &&',
        `    const pdf = /\\.pdf(?:$|\\?)/i.test(task.entry.target.href);
    return v223ValidCapture(capture, task.entry) && (!pdf || capture.mime === 'application/pdf') &&
        (!request.exact || capture.stamp === request.exact) &&`);
    source = replaceOnce(source, '            const body = await v223ResponseBody(response);',
        "            if (format === 'title') return { title: await v23ArchiveReadTitle(response) };\n            const body = await v223ResponseBody(response);");
    source = replaceOnce(source, "            if (format === 'title') return { body };\n", '');
    source = replaceFunction(source, 'v223Network', 'function v223WaybackCapture(',
        v223Network.toString());
    source = replaceOnce(source, 'async function v223CaptureTitle(capture, target, download) {',
        v23ArchiveTitleFromHead.toString() + '\n\n' + v23ArchiveReadTitle.toString() + '\n\nasync function v223CaptureTitle(capture, target, download) {');
    source = replaceOnce(source, "    const page = (await download(raw.href, 'title')).body;",
        "    return (await download(raw.href, 'title')).title || null;\n    const page = null;");
    source = replaceOnce(source, "    const page = null;\n    return page ? v223Title(/<title(?:\\s[^<>]*)?>([^<>]{1,2500})<\\/title\\s*>/i.exec(page)?.[1]) : null;\n", '');
    source = replaceFunction(source, 'v223ArchiveRun', 'function v223ArchiveReplacement(',
        String.raw`const archiveInventoryProof = new WeakMap();` + '\n\n' +
            v23ArchiveInventoryFlags.toString() + '\n\n' + v223ArchiveRun.toString());
    source = replaceOnce(source, '    for (const entry of v223ArchiveInventory(current, cfg)) {',
        `    const proof = current === archive.source && archiveInventoryProof.get(archive);
    const entries = proof?.cfg === cfg && proof.flags === v23ArchiveInventoryFlags(cfg)
        ? proof.entries : v223ArchiveInventory(current, cfg);
    for (const entry of entries) {`);
    source = replaceOnce(source, 'original: before, scope: entry.scope, url: replacement.url, secondary: replacement.secondary',
        'original: before, scope: entry.scope, entry, url: replacement.url, secondary: replacement.secondary');
    source = replaceOnce(source, '    let offset = 0;\n    const changes = applied.map(edit => {',
        '    const text = v24SyntaxApply(current, applied);\n    let offset = 0;\n    const changes = applied.map(edit => {');
    source = replaceOnce(source, '        return { ...edit, afterStart: at };\n    });\n    return { text: v24SyntaxApply(current, applied), changes };',
        `        const { entry, ...patch } = edit;
        return { ...patch, afterStart: at, named: !!entry.refKey,
            owner: JSON.stringify(v23ArchiveLocation(entry, text, at, at + edit.text.length)) };
    });
    return { text, changes };`);
    source = replaceFunction(source, 'v223ArchiveUndo', 'const V223_ARCHIVE_LAUNCH',
        v23ArchiveLocation.toString() + '\n\n' + v223ArchiveUndo.toString());
    source = replaceOnce(source, '                signal: token.controller.signal,\n                progress({ done, total, found })',
        `                signal: token.controller.signal,
                beforeLookup() {
                    if (connected() && editor().read() === source) return true;
                    token.disposition = 'changed';
                    token.controller.abort();
                    return false;
                },
                progress({ done, total, found })`);
    source = replaceOnce(source, '                    if (done > 0 && done < total) {', '                    if (total && done < total) {');
    source = replaceOnce(source, "            if (token.disposition === 'discard') {",
        `            if (token.disposition === 'changed') {
                status.textContent = label('O rascunho mudou antes da busca. Tente novamente.', 'The draft changed before the search. Try again.');
                return;
            }
            if (token.disposition === 'discard') {`);
    source = replaceOnce(source, '        if (result.count) writeDraft(current, result.text);',
        `        if (result.count) {
            writeDraft(current, result.text);
            if (current.read() !== result.text) {
                status.textContent = label('O editor não confirmou as alterações.', 'The editor did not confirm the changes.');
                return;
            }
        }`);
    source = replaceOnce(source, '        if (owned && result.count === applied.changes.length) {\n            const field = summary();\n            if (field?.id === owned.id && field.read() === owned.after) field.write(owned.before);\n        }\n        history = null;\n        list.replaceChildren();\n        links.hidden = undo.hidden = true;',
        `        if (owned && result.count) {
            const field = summary();
            if (field?.id === owned.id && field.read() === owned.after) {
                const next = v223ArchiveSummary(owned.before, result.remaining.length);
                field.write(next);
                owned.after = next;
            } else history.owned = null;
        }
        history = result.remaining.length ? { ...history, applied: { ...applied, changes: result.remaining } } : null;
        list.replaceChildren();
        links.hidden = true;
        undo.hidden = !history;`);
    source = replaceOnce(source, "                'Archiving undone in ' + result.count + (result.count === 1 ? ' reference.' : ' references.'));",
        `                'Archiving undone in ' + result.count + (result.count === 1 ? ' reference.' : ' references.'));
        if (result.remaining.length) {
            status.textContent += ' ' + label('Ainda há alterações registradas para desfazer.', 'Some changes remain in the undo history.');
        }`);
    return source;
}

function patchCore(source) {
    return source;
}

module.exports = { patchFactory, patchCore, patch: patchCore };
