'use strict';

// Public article identities for the gene shapes checked in this candidate.
// The rendered content is fetched at adjustment time.
const approvedGenePages = [
    ['Alpha-2A adrenergic receptor', 'Receptor adrenérgico Alfa-2A'],
    ['XIST', 'Xist'],
    ['Reelin', 'Reelina'],
    ['HMGN3', 'HMGN3'],
    ['Calreticulin'],
    ['Keratin 1'],
    ['Keratin 10'],
    ['Keratin 14'],
    ['Keratin 18'],
    ['Keratin 20'],
    ['Keratin 8'],
    ['Beta-actin'],
    ['Lactase', 'Lactase'],
    ['Carbonic anhydrase 1'],
    ['Small nucleolar RNA host gene 1'],
];

function createLiveInfoboxImport({ genePages, projectGene, species, compare, nodes, read, inside, hash }) {
    const origins = Object.freeze({
        en: 'https://en.wikipedia.org/w/api.php',
        species: 'https://species.wikimedia.org/w/api.php',
        pt: 'https://pt.wikipedia.org/w/api.php',
    });
    const titleKey = value => typeof value === 'string' ? value.replaceAll('_', ' ').trim().normalize('NFC') : '';
    const contentKey = value => value.replaceAll('\r\n', '\n');
    const proofKey = 'vWholeLiveInfoboxProof';
    const references = '\n\n<references />';
    const bare = /^\{\{[ \t]*(?:Template[ \t]*:[ \t]*)?Infobox[ _]+gene[ \t\r\n]*\}\}$/iu;
    function taxonomyKey(raw) {
        const source = contentKey(raw);
        const heading = source.search(/^==[ \t]*\{\{int:Taxonavigation\}\}/imu);
        if (heading <= 0) return source;
        // The article formatter can localize image syntax before this pass.
        // Normalize only the file namespace and known display options before the caption.
        const media = source.slice(0, heading)
            .replace(/^\[\[(?:File|Image|Imagem):/gimu, '[[Ficheiro:')
            .replace(/^(\[\[Ficheiro:[^\r\n|[\]]+\|)(?:thumb|thumbnail|miniatura)(?=\||\]\])/gimu, '$1miniatura')
            .replace(/^(\[\[Ficheiro:[^\r\n|[\]]+\|miniatura\|)(?:right|direita)(?=\||\]\])/gimu, '$1direita')
            .trimEnd();
        return media + '\n' + source.slice(heading);
    }
    const subjects = new Map();
    for (const [source, portuguese] of genePages) {
        subjects.set(titleKey(source), source);
        if (portuguese) subjects.set(titleKey(portuguese), source);
    }

    function bareGene(source, options) {
        const candidates = nodes(source, options).filter(node => {
            if (node.depth !== 0) return false;
            const title = read(source.slice(node.start, node.end))?.title;
            return title?.toLowerCase() === 'infobox gene';
        });
        if (candidates.length !== 1) return null;
        const [{ start, end }] = candidates;
        const raw = source.slice(start, end);
        return bare.test(raw) && !inside(source.slice(0, end), start) ? { start, end, raw } : null;
    }

    function locate(source, options) {
        if (options.namespaceNumber !== 0 || options.sectionOnly ||
            options.infoboxes === false || options.multilingual === false ||
            options.automaticInfoboxValues === false || options.automaticParameterNames === false) return null;
        const target = titleKey(options.pageTitle);
        if (!target || target.length > 255 || /[\u0000-\u001f#<>[\]{}|]/u.test(target)) return null;
        const origin = options.v2221InfoboxSourceWiki;
        const title = subjects.get(target);
        if (title && (!origin || origin === 'en')) {
            const match = bareGene(source, options);
            if (match) return { ...match, kind: 'gene', origin: 'en', title, target };
        }
        if (origin && !['species', 'wikispecies'].includes(origin)) return null;
        const match = species.locate(source, options);
        return match ? { ...match, kind: 'species', origin: 'species', target } : null;
    }

    function findPublicBlock(located, page, options) {
        const revision = page.revisions?.[0];
        const source = revision?.slots?.main?.content;
        if (!Number.isSafeInteger(revision?.revid) || revision.revid <= 0 ||
            typeof source !== 'string' || source.length > 512 * 1024 ||
            titleKey(page.title) !== titleKey(located.title) || page.ns !== 0) return null;
        const portuguese = page.langlinks?.find(link => link.lang === 'pt')?.title;
        if (located.target !== titleKey(located.title) && located.target !== titleKey(portuguese)) return null;
        if (located.kind === 'gene') {
            const match = bareGene(source, options);
            return match && { ...match, revision: revision.revid };
        }
        const publicText = contentKey(source);
        const pasted = contentKey(located.raw);
        if (!publicText.startsWith(pasted) ||
            !['', '\n'].includes(publicText.charAt(pasted.length))) return null;
        const match = species.locate(publicText.slice(0, pasted.length),
            { ...options, pageTitle: page.title, v2221InfoboxSourceWiki: 'species' });
        if (!match || titleKey(match.title) !== titleKey(located.title) ||
            contentKey(match.raw) !== contentKey(located.raw)) return null;
        return { ...match, revision: revision.revid };
    }

    async function readPublicPreview(transport, origin, parameters, signal) {
        const form = new URLSearchParams({
            ...parameters, format: 'json', formatversion: '2', maxlag: '5',
        });
        const usePost = form.toString().length > 1800;
        const url = origins[origin] + (usePost ? '?origin=*' : '?' + form + '&origin=*');
        const response = await transport.fetch(url, {
            method: usePost ? 'POST' : 'GET', body: usePost ? form : undefined,
            credentials: 'omit', mode: 'cors', redirect: 'error', signal,
            referrerPolicy: 'no-referrer',
        });
        if (!response.ok) return null;
        const content = await response.text();
        if (content.length > 2 * 1024 * 1024) return null;
        const data = JSON.parse(content);
        return data.error || data.warnings ? null : data;
    }

    function rendered(data) {
        const output = data?.parse;
        return output && typeof output.text === 'string' && !output.parsewarnings?.length ?
            output.text : null;
    }

    async function prepare(task, options, transport) {
        const located = locate(task.source, options);
        if (!located || task.section != null || options.autoPreview === false ||
            typeof transport.fetch !== 'function' || typeof transport.AbortController !== 'function') return null;
        const controller = new transport.AbortController();
        task.preflightRequests ||= [];
        task.preflightRequests.push(controller);
        const timer = transport.setTimeout(() => controller.abort(), 12000);
        const fetchFrom = (origin, params) => readPublicPreview(transport, origin, params, controller.signal);
        try {
            task.guard();
            const envelope = await fetchFrom(located.origin, {
                action: 'query', titles: located.title, prop: 'revisions|langlinks',
                rvprop: 'ids|content', rvslots: 'main', lllang: 'pt',
            });
            task.guard();
            if (envelope?.query?.pages?.length !== 1) return null;
            const publicBlock = findPublicBlock(located, envelope.query.pages[0], options);
            if (!publicBlock) return null;
            const originTitle = titleKey(located.title);
            const publicText = publicBlock.raw;
            const sourceContext = located.kind === 'species' ? { uselang: 'en' } : {};
            const parseArgs = { action: 'parse', prop: 'text|parsewarnings', contentmodel: 'wikitext',
                preview: '1', disableeditsection: '1' };
            const [expanded, before] = await Promise.all([
                fetchFrom(located.origin, { action: 'expandtemplates', title: originTitle, text: publicText,
                    prop: 'wikitext', ...sourceContext }),
                fetchFrom(located.origin, { ...parseArgs, title: originTitle, text: publicText + references, ...sourceContext }),
            ]);
            task.guard();
            const expandedText = expanded?.expandtemplates?.wikitext;
            if (typeof expandedText !== 'string' || !expandedText || expandedText.length > 128 * 1024 ||
                !rendered(before)) return null;
            const projection = located.kind === 'gene' ? projectGene(expandedText) :
                species.project(publicBlock, expandedText);
            const generated = typeof projection === 'string' ? projection : projection?.text;
            if (typeof generated !== 'string' || !generated.startsWith('{{Infocaixa') ||
                generated.length > 128 * 1024) return null;
            // Keep the anonymous preview bounded to the public material. This
            // is not the user's entire unsaved draft.
            const after = await fetchFrom('pt', { ...parseArgs, title: located.target, text: generated + references });
            task.guard();
            const html = rendered(after);
            if (!html) return null;
            const parity = compare(rendered(before), html, {
                kind: located.kind, title: located.title, sourceTitle: originTitle, targetTitle: located.target,
                labels: located.kind === 'species' ? species.rankLabels : projection?.labels,
            });
            if (!parity?.ok) return null;
            return { kind: located.kind, title: located.title, target: located.target, raw: located.raw,
                text: generated, draftHash: hash(task.source), revision: publicBlock.revision, counts: parity.counts };
        } catch {
            // Optional evidence may fail independently. Cancellation and draft
            // changes still belong to the editor's existing guard.
            task.guard();
            return null;
        } finally {
            transport.clearTimeout(timer);
            controller.abort();
            task.preflightRequests = task.preflightRequests.filter(request => request !== controller);
        }
    }

    function plan(source, options) {
        const proof = options[proofKey];
        if (!proof || !Number.isSafeInteger(proof.revision) || proof.revision <= 0 ||
            typeof proof.raw !== 'string' || typeof proof.text !== 'string' ||
            !proof.text.startsWith('{{Infocaixa') || proof.text.length > 128 * 1024 ||
            proof.draftHash !== (options.v2212OriginalDraftHash || hash(source))) return null;
        const current = locate(source, options);
        const key = proof.kind === 'species' ? taxonomyKey : contentKey;
        if (!current || current.kind !== proof.kind || current.title !== proof.title ||
            current.target !== proof.target || key(current.raw) !== key(proof.raw)) return null;
        const multiline = current.raw.includes('\r\n') || source.includes('\r\n');
        return { start: current.start, end: current.end,
            text: multiline ? proof.text.replace(/\r?\n/g, '\r\n') : proof.text, count: 1 };
    }

    return { prepare, plan, locate };
}

module.exports = { approvedGenePages, createLiveInfoboxImport };
