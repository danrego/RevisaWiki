async function v223Download(address, signal, fetcher, options, format) {
    if (signal.aborted) return { cancelled: true };
    const controller = new AbortController();
    let settle;
    const interruption = new Promise(resolve => { settle = resolve; });
    function abort(result) {
        settle(result);
        controller.abort();
    }
    function cancel() { abort({ cancelled: true }); }
    signal.addEventListener('abort', cancel, { once: true });
    const timeout = setTimeout(() => abort({ failed: true, timedOut: true }), options.timeoutMs ?? V223_FETCH_TIMEOUT);
    async function request() {
        try {
            const response = await fetcher(address, { signal: controller.signal, credentials: 'omit',
                referrerPolicy: 'no-referrer', redirect: 'error', mode: 'cors' });
            if (!response.ok) {
                const retry = response.headers.get('Retry-After');
                const delay = retry && (/^\d+$/.test(retry) ? Number(retry) * 1000 : new Date(retry).getTime() - Date.now());
                return { failed: true, transient: response.status === 429 || response.status >= 500,
                    retryDelay: Math.max(0, delay || 0) };
            }
            const mime = response.headers.get('content-type')?.split(';')[0].toLowerCase() || '';
            if (format === 'title' && mime !== 'text/html' && mime !== 'application/xhtml+xml') return { failed: true };
            if (format === 'json' && mime && !mime.includes('json') && mime !== 'text/plain') return { failed: true };
            const body = await v223ResponseBody(response);
            if (body === null) return { failed: true };
            if (format === 'title') return { body };
            const json = JSON.parse(body);
            return json && typeof json === 'object' && !Array.isArray(json) ? { json } : { failed: true };
        } catch {
            return signal.aborted ? { cancelled: true } : { failed: true, transient: true };
        }
    }
    try {
        return await Promise.race([request(), interruption]);
    } finally {
        clearTimeout(timeout);
        signal.removeEventListener('abort', cancel);
    }
}

function v223Network(signal, fetcher, options) {
    const origins = new Map();
    const delay = options.delayMs ?? V223_NETWORK_DELAY;
    async function reserve(state) {
        while (state.failed < 5 && !signal.aborted) {
            const now = Date.now();
            const wait = state.next - now;
            if (wait <= 0) {
                state.next = now + delay;
                return true;
            }
            if (!await v223AbortDelay(wait, signal)) break;
        }
        return false;
    }
    return async (address, format = 'json') => {
        const origin = new URL(address).origin;
        const state = origins.get(origin) || { next: 0, failed: 0 };
        origins.set(origin, state);
        for (let attempt = 0; attempt < 2 && await reserve(state); attempt++) {
            const reply = await v223Download(address, signal, fetcher, options, format);
            if (reply.cancelled) return reply;
            if (!reply.transient && !reply.timedOut) {
                state.failed = 0;
                return reply;
            }
            state.failed++;
            if (reply.retryDelay > 15000) {
                state.failed = 5;
                break;
            }
            state.next = Math.max(state.next, Date.now() + (reply.retryDelay || options.retryMs || 500));
            // A full per-request timeout already gave this provider a chance.
            // Move on to the alternate provider instead of repeating the stall.
            if (reply.timedOut) break;
        }
        return signal.aborted ? { cancelled: true } : { failed: true };
    };
}

async function v223Lookup(task, request, download) {
    let failed = false;
    if (request.provider !== 'arquivo') {
        const reply = await download(request.query);
        if (reply.cancelled) return {};
        const snapshots = reply.json?.archived_snapshots;
        const capture = v223WaybackCapture(reply.json);
        if (v223ProofOfCapture(capture, task, request)) return { capture };
        failed = !snapshots || typeof snapshots !== 'object' || Array.isArray(snapshots);
    }
    if (request.provider === 'wayback') return { failed };
    const reply = await download(request.fallback);
    if (reply.cancelled) return {};
    const replay = reply.json?.response_items;
    if (!Array.isArray(replay)) return { failed: true };
    const candidates = replay.slice(0, 20).map(row => v223MetadataCapture(row, task.entry))
        .filter(candidate => v223ProofOfCapture(candidate, task, request));
    const targetTime = task.entry.accessDay ? new Date(task.entry.accessDay + 'T12:00:00Z').getTime() : null;
    function difference(capture) { return Math.abs(new Date(capture.date + 'T12:00:00Z').getTime() - targetTime); }
    candidates.sort((a, b) => (targetTime ? difference(a) - difference(b) : 0) || b.stamp.localeCompare(a.stamp));
    return { capture: candidates[0], failed: !candidates.length && failed };
}

async function v223ArchiveRun(source, cfg, options = {}) {
    const signal = options.signal || new AbortController().signal;
    const fetcher = options.fetch || root.fetch?.bind(root);
    const entries = signal.aborted ? [] : v223ArchiveInventory(source, cfg);
    const tasks = entries.map(v223ArchiveTarget).filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
    const known = v223ReusableArchives(entries);
    const matches = [];
    const cached = new Map();
    const titleCache = new Map();
    const download = fetcher && v223Network(signal, fetcher, options);
    let index = 0;
    let done = 0;
    let failed = 0;
    options.progress?.({ done, total: tasks.length, found: 0 });
    function query(task) {
        if (!download) return { failed: true };
        const request = v223ArchiveRequest(task);
        if (!cached.has(request.key)) cached.set(request.key, v223Lookup(task, request, download));
        return cached.get(request.key);
    }
    async function worker() {
        while (!signal.aborted && index < tasks.length) {
            const task = tasks[index++];
            const { entry } = task;
            const fromDraft = entry.call && entry.scope !== 'archive-template' && v223ReuseCapture(known, task);
            const outcome = fromDraft ? { capture: fromDraft } : await query(task);
            let incomplete = outcome.failed;
            const { capture } = outcome;
            let match = null;
            if (capture && v223ValidCapture(capture, entry)) {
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
                const result = await query({ entry: alternate, existing: null });
                const secondary = result.capture;
                incomplete ||= result.failed;
                if (secondary && v223ValidCapture(secondary, alternate)) {
                    if (match) match.secondary = secondary;
                    else matches.push({ ...task, secondary, confirmed: true });
                }
            }
            if (incomplete) failed++;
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
    return { source, matches, total: tasks.length, queries: cached.size, failed };
}
