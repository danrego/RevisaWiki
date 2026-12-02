// A standalone banner in the opening metadata may be accidentally preformatted.
// Stop at the first line that could belong to the discussion itself.
function v2238TalkIndentPlan(source, cfg = {}) {
    const edits = [];
    if (!v2221LayoutScope(source, cfg, true) || cfg.auxiliaryTemplates === false ||
        !/^[ \t]*\{\{/m.test(source)) return v222EditsPlan(source, edits);
    const prefix = source.slice(0, 65536);
    const byStart = new Map(v24SyntaxTemplates(prefix).nodes.filter(node => node.depth === 0 && node.size === 2)
        .map(node => [node.start, node]));
    let cursor = 0;
    while (cursor < prefix.length) {
        const gap = /^[ \t\r\n]*/.exec(prefix.slice(cursor))[0];
        const begin = cursor + gap.length;
        const node = byStart.get(begin);
        if (!node) break;
        const raw = source.slice(node.start, node.end);
        if (/[<>]|\{\{\{|\x7e{3}/.test(raw) || !v2221LayoutFields(raw)) break;
        const kind = v2221LayoutTalkKind(raw) || (v2222TalkProjectOwner(raw) ? 'projects' : null);
        if (!kind || kind === 'translation' && !v2222CountTalkTranslationIdentity(raw)) break;
        const endLine = /^[ \t]*(?:\r?\n|$)/.exec(source.slice(node.end));
        if (!endLine) break;
        const lineStart = source.lastIndexOf('\n', begin - 1) + 1;
        if (lineStart < begin && /^[ \t]+$/.test(source.slice(lineStart, begin))) {
            edits.push(v2221LayoutEdit(lineStart, begin, '', 'v2238-talk-banner-indent', 1,
                { kind, bannerPreserved: true }));
        }
        cursor = node.end + endLine[0].length;
    }
    return v222EditsPlan(source, edits);
}

function v2238TalkIndentProof(before, after, plan, cfg = {}) {
    return v222PlanProof(before, after, plan, cfg, v2238TalkIndentPlan);
}

// Once all trailing portal lines are proved convertible, their leading
// separators belong to those lines. Keep the draft's original final whitespace.
function v2238TalkPortalTail(source, portals) {
    if (!portals.length || source.slice(portals.at(-1).end).trim() ||
        portals.slice(1).some((portal, index) => source.slice(portals[index].end, portal.start).trim())) return -1;
    const first = portals[0].start;
    return first - /[ \t\r\n]*$/.exec(source.slice(0, first))[0].length;
}

// A stalled evidence request must take the existing local-only fallback.
async function v2221PrepareTalkEvidence(task, options = {}) {
    const cfg = { ...options };
    if (cfg.namespaceNumber !== 1 || cfg.auxiliaryTemplates === false || cfg.sectionOnly ||
        cfg.contentModel && cfg.contentModel !== 'wikitext' || !root.mw?.Api && !root.fetch) return cfg;
    const title = String(root.mw?.config?.get('wgTitle') || cfg.pageTitle?.replace(/^[^:]+:/, '') || '');
    if (!title) return cfg;

    async function request(params) {
        task.guard();
        const values = { ...params, format: 'json', formatversion: 2 };
        const controller = typeof root.AbortController === 'function' ? new root.AbortController() : null;
        let apiRequest, rejectInterrupted;
        const interrupted = new Promise((resolve, reject) => { rejectInterrupted = reject; });
        const pending = { abort() {
            rejectInterrupted(new Error('Consulta encerrada.'));
            controller?.abort();
            apiRequest?.abort?.();
        } };
        task.preflightRequests ||= [];
        task.preflightRequests.push(pending);
        const timer = root.setTimeout(pending.abort, 5000);
        async function read() {
            if (root.mw?.Api) {
                apiRequest = new root.mw.Api({ ajax: { timeout: 5000 } }).get(values);
                return apiRequest;
            }
            const query = new URLSearchParams(values);
            const response = await root.fetch('/w/api.php?' + query,
                { method: 'GET', credentials: 'omit', signal: controller?.signal });
            if (!response.ok) throw new Error('Consulta indisponível.');
            return response.json();
        }
        try {
            const response = await Promise.race([read(), interrupted]);
            task.guard();
            return response;
        } finally {
            root.clearTimeout(timer);
            task.preflightRequests = task.preflightRequests.filter(item => item !== pending);
        }
    }
    try {
        const result = await request({ action: 'query', titles: title, prop: 'revisions', rvprop: 'ids|content',
            rvslots: 'main', rvlimit: 1 });
        const page = result.query?.pages?.[0];
        if (!page || page.ns !== 0 || page.missing || page.invalid || typeof page.title !== 'string' ||
            page.title.replace(/_/g, ' ').trim() !== title.replace(/_/g, ' ').trim()) return cfg;
        const article = page.revisions?.[0]?.slots?.main?.content;
        if (typeof article !== 'string' || article.length > 4194304) return cfg;
        const proofs = await e.v261QueryTalkProjectProofs(task.source, article, request);
        task.guard();
        cfg.v2221TalkArticleSource = article;
        cfg.talkProjectProofs = proofs;
    } catch {
        task.guard();
    }
    return cfg;
}
