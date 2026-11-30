const V223_NETWORK_DELAY = 240;
const V223_FETCH_TIMEOUT = 11000;
const V223_MAX_BODY = 1048576;

function v223CaptureIdentity(left, right) {
    return !!(left && right && left.provider === right.provider && left.stamp === right.stamp &&
        left.mode === right.mode && v223SameSource(left.original, right.original) &&
        left.fragment === right.fragment);
}

function v223ArchiveTarget(entry) {
    if (!entry.target || (entry.archiveDate?.value && !entry.archiveDay)) return null;
    const existing = entry.capture || entry.wayb || entry.adjacent;
    if (entry.archived?.value && !entry.capture || entry.compact?.value && !entry.wayb) return null;
    if (existing && (existing.provider === 'webcite' || existing.provider === 'archive-today' ||
        !v223SameSource(existing.original, entry.target))) return null;
    if (existing?.complete && !entry.marker) return null;
    if (entry.capture?.metadata && (entry.compact?.value || entry.extraArchive?.value)) return null;
    if (entry.adjacent && existing !== entry.adjacent && !v223CaptureIdentity(existing, entry.adjacent)) return null;
    if (entry.original?.value && entry.chapter?.value && entry.marker) return null;
    return { entry, existing, priority: entry.marker || entry.state?.value || existing || entry.archiveDay ? 0 : 1 };
}

function v223ArchiveCandidates(source, cfg) {
    return v223ArchiveInventory(source, cfg).map(v223ArchiveTarget).filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
}

function v223ArchiveRequest(task) {
    const { entry, existing } = task;
    const exact = existing?.complete || existing?.metadata ? existing.stamp : '';
    const preferred = exact || (entry.archiveDay || entry.accessDay || '').replace(/-/g, '') ||
        (existing?.stamp && existing.stamp !== '*' ? existing.stamp : '');
    const query = new URL('https://archive.org/wayback/available');
    query.searchParams.set('url', entry.target.href);
    if (preferred) query.searchParams.set('timestamp', preferred);
    const fallback = existing?.metadata ? new URL(existing.href) : new URL('https://arquivo.pt/textsearch');
    if (!existing?.metadata) {
        fallback.searchParams.set('versionHistory', entry.target.href);
        fallback.searchParams.set('maxItems', '20');
        if (entry.archiveDay || exact) {
            const day = exact ? exact.slice(0, 8) : entry.archiveDay.replace(/-/g, '');
            fallback.searchParams.set('from', day + '000000');
            fallback.searchParams.set('to', day + '235959');
        }
    }
    return { query: query.href, fallback: fallback.href, exact,
        provider: existing?.complete || existing?.metadata ? existing.provider : '',
        key: JSON.stringify([entry.target.href, preferred, exact, existing?.provider || '',
            entry.archiveDay, entry.publication]) };
}

function v223AbortDelay(ms, signal) {
    return new Promise(resolve => {
        if (signal.aborted) { resolve(false); return; }
        const timer = setTimeout(() => settle(true), ms);
        function cancelled() { settle(false); }
        function settle(value) {
            clearTimeout(timer);
            signal.removeEventListener('abort', cancelled);
            resolve(value);
        }
        signal.addEventListener('abort', cancelled, { once: true });
    });
}

async function v223ResponseBody(response) {
    if (!response.body?.getReader) {
        const body = await response.text();
        return body.length <= V223_MAX_BODY ? body : null;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let body = '';
    let total = 0;
    try {
        for (;;) {
            const next = await reader.read();
            if (next.done) return body + decoder.decode();
            total += next.value.byteLength;
            if (total > V223_MAX_BODY) return null;
            body += decoder.decode(next.value, { stream: true });
        }
    } finally {
        await reader.cancel().catch(() => {});
    }
}

async function v223Download(address, signal, fetcher, options, format) {
    const controller = new AbortController();
    function stop() { controller.abort(); }
    signal.addEventListener('abort', stop, { once: true });
    const timeout = setTimeout(stop, options.timeoutMs ?? V223_FETCH_TIMEOUT);
    try {
        if (signal.aborted) return { cancelled: true };
        const response = await fetcher(address, { signal: controller.signal, credentials: 'omit',
            referrerPolicy: 'no-referrer', redirect: 'error', mode: 'cors' });
        if (!response.ok) {
            const ra = response.headers.get('Retry-After');
            const delay = ra && (/^\d+$/.test(ra) ? Number(ra) * 1000 : new Date(ra).getTime() - Date.now());
            return { transient: response.status === 429 || response.status >= 500, retryDelay: Math.max(0, delay || 0) };
        }
        const mime = response.headers.get('content-type')?.split(';')[0].toLowerCase() || '';
        if (format === 'title' && mime !== 'text/html' && mime !== 'application/xhtml+xml') return {};
        if (format === 'json' && mime && !mime.includes('json') && mime !== 'text/plain') return {};
        const body = await v223ResponseBody(response);
        if (body === null) return {};
        return format === 'title' ? { body } : { json: JSON.parse(body) };
    } catch {
        return signal.aborted ? { cancelled: true } : { transient: true };
    } finally {
        clearTimeout(timeout);
        signal.removeEventListener('abort', stop);
    }
}

function v223Network(signal, fetcher, options) {
    const origins = new Map();
    const delay = options.delayMs ?? V223_NETWORK_DELAY;
    return async (address, format = 'json') => {
        const origin = new URL(address).origin;
        const state = origins.get(origin) || { time: 0, failed: 0 };
        origins.set(origin, state);
        for (let attempt = 0; attempt < 2; attempt++) {
            if (state.failed >= 5 || signal.aborted) break;
            const now = Date.now();
            const turn = Math.max(state.time, now);
            state.time = turn + delay;
            if (turn > now && !await v223AbortDelay(turn - now, signal)) break;
            if (state.failed >= 5 || signal.aborted) break;
            const reply = await v223Download(address, signal, fetcher, options, format);
            if (reply.cancelled) break;
            if (!reply.transient) {
                state.failed = 0;
                return reply;
            }
            state.failed++;
            if (reply.retryDelay > 15000) {
                state.failed = 5;
                break;
            }
            state.time = Math.max(state.time, Date.now() + (reply.retryDelay || options.retryMs || 500));
        }
        return {};
    };
}

function v223WaybackCapture(reply) {
    const result = reply?.archived_snapshots?.closest;
    if (!result || result.available !== true || String(result.status) !== '200') return null;
    const capture = v223ArchiveAddress(result.url);
    return capture?.provider === 'wayback' && capture.complete && capture.stamp === String(result.timestamp)
        ? capture : null;
}

function v223ProofOfCapture(capture, task, request) {
    return v223ValidCapture(capture, task.entry) && (!request.exact || capture.stamp === request.exact) &&
        (!request.provider || capture.provider === request.provider);
}

async function v223Lookup(task, request, download) {
    if (request.provider !== 'arquivo') {
        const candidate = v223WaybackCapture((await download(request.query)).json);
        if (v223ProofOfCapture(candidate, task, request)) return candidate;
    }
    if (request.provider === 'wayback') return null;
    const replay = (await download(request.fallback)).json?.response_items;
    if (!Array.isArray(replay)) return null;
    const candidates = replay.slice(0, 20).map(row => v223MetadataCapture(row, task.entry))
        .filter(candidate => v223ProofOfCapture(candidate, task, request));
    const targetTime = task.entry.accessDay ? new Date(task.entry.accessDay + 'T12:00:00Z').getTime() : null;
    function difference(capture) { return Math.abs(new Date(capture.date + 'T12:00:00Z').getTime() - targetTime); }
    candidates.sort((a, b) => (targetTime ? difference(a) - difference(b) : 0) || b.stamp.localeCompare(a.stamp));
    return candidates[0] || null;
}

function v223Title(value) {
    if (typeof value !== 'string') return null;
    const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
    const text = value.replace(/&(amp|quot|apos|lt|gt|nbsp|#(?:x[0-9a-f]{1,6}|\d{1,7}));/gi,
        (all, entity) => {
            if (entity[0] !== '#') return entities[entity.toLowerCase()] || all;
            const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
            return code > 31 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : all;
        }).replace(/\s+/g, ' ').trim();
    return text.length >= 4 && text.length <= 280 && /\p{L}/u.test(text) &&
        !/[{}<>\[\]|\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]|''|__|&(?:#|[a-z]+;)|https?:\/\//i.test(text) &&
        !/^(?:wiki(?:pedia|media)[: ]|redirect\b|wayback machine\b|arquivo\.pt\b|internet archive\b|\w+\.\w{1,5}(?:\/|$)|home\b$|página inicial$|untitled$|\d{3}\b)/i.test(text) &&
        !/access denied|not found|forbidden|page unavailable|just a moment|documento não encontrado|internal server error|service unavailable|erro 40\d|error 40\d/i.test(text)
        ? text.normalize('NFC') : null;
}

async function v223CaptureTitle(capture, target, download) {
    const indexed = v223Title(capture.title);
    if (indexed) return indexed;
    if (!['text/html', 'application/xhtml+xml'].includes(capture.mime?.split(';')[0])) return null;
    const raw = v223ArchiveAddress(capture.rawFile);
    if (!raw?.complete || raw.provider !== 'arquivo' || raw.stamp !== capture.stamp ||
        !v223SameSource(raw.original, target) || !/^https:\/\/arquivo\.pt\/noFrame\/replay\//i.test(raw.href)) return null;
    const page = (await download(raw.href, 'title')).body;
    return page ? v223Title(/<title(?:\s[^<>]*)?>([^<>]{1,2500})<\/title\s*>/i.exec(page)?.[1]) : null;
}

function v223ReusableArchives(entries) {
    const known = new Map();
    for (const entry of entries) {
        const capture = entry.capture || entry.adjacent;
        if (!entry.target || !capture?.complete || !entry.title?.value ||
            !entry.archiveDay || !v223ValidCapture(capture, entry)) continue;
        const key = JSON.stringify([entry.target.href, entry.title.value, entry.publication, entry.accessDay]);
        if (!known.has(key)) known.set(key, []);
        known.get(key).push(capture);
    }
    return known;
}

function v223ReuseCapture(known, task) {
    const { entry, existing } = task;
    if (existing || entry.marker || entry.state.value || !entry.title.value ||
        (!entry.archiveDay && !entry.accessDay)) return null;
    const key = JSON.stringify([entry.target.href, entry.title.value, entry.publication, entry.accessDay]);
    const available = (known.get(key) || []).filter(capture => v223ValidCapture(capture, entry));
    return available.length && available.every(capture => v223CaptureIdentity(capture, available[0]))
        ? available[0] : null;
}

async function v223ArchiveRun(source, cfg, options = {}) {
    const signal = options.signal || new AbortController().signal;
    const fetcher = options.fetch || root.fetch?.bind(root);
    const entries = v223ArchiveInventory(source, cfg);
    const tasks = entries.map(v223ArchiveTarget).filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
    const known = v223ReusableArchives(entries);
    const matches = [];
    const cached = new Map();
    const titleCache = new Map();
    const download = fetcher && v223Network(signal, fetcher, options);
    let index = 0;
    let done = 0;
    options.progress?.({ done, total: tasks.length, found: matches.length });
    function query(task) {
        const request = v223ArchiveRequest(task);
        if (!cached.has(request.key) && download) cached.set(request.key, v223Lookup(task, request, download));
        return cached.get(request.key);
    }
    async function worker() {
        while (!signal.aborted && index < tasks.length) {
            const task = tasks[index++];
            const { entry } = task;
            const fromDraft = task.entry.call && task.entry.scope !== 'archive-template' && v223ReuseCapture(known, task);
            const capture = fromDraft || await query(task);
            let match = null;
            if (capture && v223ValidCapture(capture, task.entry)) {
                match = { ...task, capture, confirmed: !fromDraft };
                if (entry.title && !entry.title.value && !entry.tweet && !fromDraft) {
                    const key = capture.href;
                    if (!titleCache.has(key)) titleCache.set(key, v223CaptureTitle(capture, entry.target, download));
                    match.titleLookup = titleCache.get(key);
                }
                matches.push(match);
            }
            if (!signal.aborted && entry.alternate && !entry.alternateAdjacent && !entry.adjacent && !entry.extraArchive.value) {
                if (match) options.progress?.({ done, total: tasks.length, found: matches.length });
                const alternate = { ...entry, target: entry.alternate };
                const secondary = await query({ entry: alternate, existing: null });
                if (secondary && v223ValidCapture(secondary, alternate)) {
                    if (match) match.secondary = secondary;
                    else matches.push({ ...task, secondary, confirmed: true });
                }
            }
            options.progress?.({ done: ++done, total: tasks.length, found: matches.length });
        }
    }
    await Promise.all(Array.from({ length: Math.min(tasks.length, 3) }, worker));
    await Promise.all(matches.map(async match => {
        if (match.titleLookup) {
            match.title = await match.titleLookup;
            delete match.titleLookup;
        }
    }));
    return { source, matches, total: tasks.length, queries: cached.size };
}

function v223ArchiveReplacement(match, entry) {
    const { capture } = match;
    const url = capture ? v223Playback(capture, entry.target) : null;
    if (!entry.call) {
        if (entry.adjacent) return null;
        return { text: entry.raw + ' {{Webarchive|url=' + url + '|date=' + capture.date + '}}', end: entry.end, url };
    }
    const writer = v223Writer(entry.call);
    if (entry.scope === 'archive-template') {
        writer.set({ field: entry.archiveField }, entry.archiveField.key, url);
        writer.set(entry.archiveDate, 'date' + entry.archiveField.key.slice(3), capture.date);
        return { text: writer.finish().text, end: entry.end, url };
    }
    const existing = entry.capture || entry.wayb || entry.adjacent;
    if (entry.marker && (!match.confirmed || !v223ProofOfCapture(capture, match, v223ArchiveRequest(match)))) return null;
    const duplicate = existing?.complete && existing.stamp === capture.stamp && existing.provider === capture.provider;
    if (capture && !duplicate) {
        if (entry.compact.value) writer.remove(entry.compact);
        const wayb = capture.provider === 'wayback' && !capture.mode && !entry.target.fragment && !capture.fragment &&
            /^http:\/\/web\.archive\.org\/web\//i.test(capture.literal) && !entry.chapter.value &&
            !entry.tweet && !entry.archived.value && !entry.archiveDate.value &&
            v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'wayb', entry.reader);
        if (wayb) writer.set(entry.compact, 'wayb', capture.stamp);
        else if (!v223NativeArchiveKeys(entry, writer, capture, true)) return null;
    }
    if (match.title && !entry.title.conflict && !entry.title.value && !entry.tweet &&
        v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'título', entry.reader)) {
        writer.set(entry.title, 'título', match.title);
    }
    const format = v223Field(entry.call, ['arquivoformato', 'archive-format', 'archiveformat']);
    if (capture && !duplicate && capture.mime === 'application/pdf' && !format.value && !format.conflict &&
        !/\.pdf(?:$|[?#])/i.test(url) && !entry.tweet &&
        v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'arquivoformato', entry.reader)) {
        writer.set(format, 'arquivoformato', 'PDF');
    }
    const keepMarker = !entry.marker || !match.confirmed || duplicate && entry.adjacent || !v223ArchiveStatus(entry, writer, true);
    const result = writer.finish();
    const secondary = match.secondary && v223ValidCapture(match.secondary, { ...entry, target: entry.alternate })
        ? v223Playback(match.secondary, entry.alternate) : null;
    if (!result.count && keepMarker && !secondary) return null;
    const text = result.text + (secondary ? ' {{Webarchive|url=' + secondary + '|date=' + match.secondary.date + '|title=Livro}}' : '');
    return { text, end: keepMarker ? entry.end : entry.marker.end, url: url || secondary, secondary: url && secondary };
}

function v223EntryKey(entry, source) {
    const attachment = entry.marker ? source.slice(entry.end, entry.marker.end) : '';
    return JSON.stringify([entry.scope, entry.refKey, entry.raw, entry.target?.href, entry.target?.fragment,
        attachment, entry.adjacent?.literal, entry.alternateAdjacent?.literal]);
}

function v223ArchiveApply(current, archive, cfg) {
    const byKey = new Map();
    for (const entry of v223ArchiveInventory(current, cfg)) {
        const key = v223EntryKey(entry, current);
        if (!byKey.has(key)) byKey.set(key, []);
        byKey.get(key).push(entry);
    }
    const proposals = [];
    for (const match of archive.matches) {
        const original = match.entry;
        const matches = byKey.get(v223EntryKey(original, archive.source));
        const entry = current === archive.source ? matches?.find(item => item.start === original.start)
            : matches?.length === 1 ? matches[0] : null;
        if (!entry || (match.capture && !v223ValidCapture(match.capture, entry))) continue;
        const replacement = v223ArchiveReplacement(match, entry);
        if (!replacement) continue;
        const before = current.slice(entry.start, replacement.end);
        if (before === replacement.text) continue;
        proposals.push({ start: entry.start, end: replacement.end, text: replacement.text,
            original: before, scope: entry.scope, url: replacement.url, secondary: replacement.secondary });
    }
    const applied = proposals.sort((a, b) => a.start - b.start).filter((item, i, all) =>
        (!i || all[i - 1].end <= item.start) && (i === all.length - 1 || item.end <= all[i + 1].start));
    let offset = 0;
    const changes = applied.map(edit => {
        const at = edit.start + offset;
        offset += edit.text.length - edit.original.length;
        return { ...edit, afterStart: at };
    });
    return { text: v24SyntaxApply(current, applied), changes };
}

function v223ArchiveUndo(current, previous, cfg) {
    const edits = [];
    if (current !== previous.text && !v223ArticleScope(cfg)) return { text: current, count: 0 };
    const changed = current !== previous.text;
    const owners = changed ? new Set(v223ArchiveInventory(current, cfg).map(entry => entry.start)) : null;
    const context = changed && previous.changes.some(edit => edit.scope === 'archive-template')
        ? v2217ReferenceOwnerContext(current) : null;
    for (const { text, original, afterStart, scope } of previous.changes) {
        const at = current === previous.text ? afterStart : current.indexOf(text);
        if (at < 0 || current.slice(at, at + text.length) !== text ||
            (current !== previous.text && current.indexOf(text, at + 1) >= 0)) continue;
        if (changed && !owners.has(at)) {
            const node = scope === 'archive-template' && context?.nodes.find(node => node.start === at && node.end === at + text.length);
            if (!node || !v2217ReferenceLiteralCall(current, node, context)) continue;
        }
        edits.push({ start: at, end: at + text.length, text: original });
    }
    edits.sort((a, b) => a.start - b.start);
    const safe = edits.filter((edit, i) => !i || edits[i - 1].end <= edit.start);
    return { text: v24SyntaxApply(current, safe), count: safe.length };
}
