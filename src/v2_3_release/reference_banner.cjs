'use strict';

const assert = require('node:assert/strict');
const { minify_sync } = require('terser');

function replaceOnce(source, original, replacement) {
    assert.equal(source.split(original).length, 2, original.slice(0, 110));
    return source.replace(original, () => replacement);
}

function v231ReferenceBannerHint(source) {
    return /\{\{[^{}|\r\n]{0,64}(?:formatar[ _]+referências?|f-(?:fontes|ref))/i.test(source);
}

function v231ReferenceBannerEdits(source, cfg) {
    if (!v231ReferenceBannerHint(source) || cfg.references === false || cfg.maintenance === false ||
        cfg.autoPreview === false || !api.v222InferenceScope(source, cfg)) return [];
    const view = api.v222InferenceView(source);
    if (!api.v222InferenceScope(view, cfg)) return [];
    const names = new Set(['Formatar referências', 'Formatar referência', 'F-fontes', 'F-referências', 'F-ref']);
    const literals = [...v219MarkdownLiteralRanges(source), ...v219WholeQuotedCodeRanges(source)];
    const edits = [];
    for (const node of templates(view).nodes) {
        if (node.depth !== 0 || node.size !== 2) continue;
        const raw = source.slice(node.start + 2, node.end - 2);
        if (/[{}<>\[\]]/.test(raw)) continue;
        const [header, ...params] = raw.split('|');
        const name = header.replace(/_/g, ' ').trim().replace(/^(?:Predefinição|Template)\s*:\s*/i, '')
            .replace(/[ \t]+/g, ' ').normalize('NFC');
        if (!names.has(name.charAt(0).toUpperCase() + name.slice(1)) || !api.v222InferenceTop(source, node.start) ||
            literals.some(range => range.start <= node.start && node.start < range.end)) continue;
        if (!params.every(param => /^\s*(?:data|Data|date|Date|esconder)\s*=[\p{L}\p{M}\d \t\r\n.,/:_\-]*$/u.test(param))) continue;
        const edit = v2216LayoutRemoval(source, node);
        const prefix = source.slice(source.lastIndexOf('\n', edit.start - 2) + 1, edit.start);
        const next = source.indexOf('\n', edit.end);
        const suffix = source.slice(edit.end, next < 0 ? source.length : next);
        if (prefix.trim() && suffix.trim()) edit.text = source.slice(edit.end - 2, edit.end) === '\r\n' ? '\r\n' : '\n';
        // Inline banners can be part of a paragraph, a list item, or a code example.
        if (!/^[ \t\r]*$/.test(source.slice(edit.start, node.start)) ||
            !/^[ \t\r\n]*$/.test(source.slice(node.end, edit.end)) ||
            edit.start > 0 && source[edit.start - 1] !== '\n' ||
            edit.end < source.length && source[edit.end - 1] !== '\n') continue;
        if (/^[ \t\r\n]*$/.test(source.slice(0, edit.start))) {
            edit.start = 0;
            edit.end += /^(?:[ \t]*\r?\n)*/.exec(source.slice(edit.end))[0].length;
        }
        edits.push(edit);
    }
    return edits;
}

function v231ReferenceBannerParseMatches(parsed, source, title) {
    return parsed?.context?.text === source && parsed.context.start === 0 && parsed.context.end === source.length &&
        typeof parsed.text === 'string' && Array.isArray(parsed.categories) && Array.isArray(parsed.parsewarnings) &&
        parsed.categories.every(row => typeof row.category === 'string') &&
        parsed.title?.replace(/_/g, ' ').normalize('NFC') === title.replace(/_/g, ' ').normalize('NFC');
}

function v231ReferenceBannerSnapshot(preview, Reader, removing = 0) {
    const issue = /^!?(?:CS1 manut\s*:|Páginas com erros(?: em referências\b| CS1\b))/i;
    const tracker = /^!Artigos que carecem de formatação de referências(?: desde .+)?$/;
    const name = row => row.category.replace(/_/g, ' ');
    const tracked = preview.categories.some(row => tracker.test(name(row)));
    if (preview.categories.some(row => issue.test(name(row))) ||
        !removing && tracked ||
        preview.parsewarnings.some(warning => /\b(?:cite|citação|referências?|cs1|ref)\b/i.test(JSON.stringify(warning)))) return null;

    const doc = new Reader().parseFromString(preview.text, 'text/html');
    const notices = [...doc.querySelectorAll('table.ambox[role="presentation"]')].filter(node =>
        node.classList.contains('box-Formatar_referências') && node.querySelector('.mbox-text'));
    if (notices.length > removing || removing && !notices.length && !tracked ||
        doc.querySelector('.mw-ext-cite-error,.cite-error,.cs1-visible-error,.cs1-hidden-error,' +
            '.cs1-maint,.reference-text .error,.reference-text .scribunto-error')) return null;

    function completeCitation(cite) {
        const coins = cite?.nextElementSibling;
        if (!coins?.classList.contains('Z3988')) return false;
        const fields = new URLSearchParams(coins.getAttribute('title') || '');
        const has = key => fields.getAll(key).some(value => value.trim());
        return (has('rft.atitle') || has('rft.btitle') || has('rft.title')) &&
            (has('rft.au') || has('rft.aulast')) && has('rft.date');
    }

    let formatted = 0;
    for (const row of removing ? doc.querySelectorAll('ol.references > li') : []) {
        const reference = row.querySelector('.reference-text');
        if (!reference?.textContent.trim()) return null;
        const cites = [...reference.querySelectorAll('cite.citation')];
        const shortCites = [...reference.querySelectorAll('a[href^="#CITEREF"]')];
        if (cites.some(cite => !completeCitation(cite)) || shortCites.some(link => {
            const target = doc.getElementById(normalizeFragment(link.getAttribute('href').slice(1)));
            return !target?.matches('cite.citation') || !completeCitation(target);
        })) return null;
        const ordinaryNote = ['nota', 'lower-alpha'].includes(row.parentElement.getAttribute('data-mw-group'));
        if ([...reference.querySelectorAll('a.external')].some(link => link.classList.contains('autonumber') ||
            !link.closest('cite.citation') && (!ordinaryNote || link.textContent.trim() === reference.textContent.trim()))) return null;
        if (cites.length || shortCites.length) formatted++;
        else if (!ordinaryNote) return null;
    }
    if (removing && !formatted) return null;

    for (const notice of notices) notice.remove();
    // The first notice using Ambox may supply its stylesheet for other notices.
    for (const style of doc.querySelectorAll('style[data-mw-deduplicate^="TemplateStyles:"]')) {
        if (!style.textContent.startsWith('.mw-parser-output .ambox{') ||
            !style.textContent.includes('.mw-parser-output .ambox-style{')) continue;
        const id = 'mw-data:' + style.getAttribute('data-mw-deduplicate');
        for (const link of doc.querySelectorAll('link[rel="mw-deduplicated-inline-style"]')) {
            if (link.getAttribute('href') === id) link.remove();
        }
        style.remove();
    }
    const article = doc.body.querySelector('.mw-parser-output');
    if (!article) return null;
    // Category-only notices may emit a leading line break with the space below them.
    if (removing && !notices.length && tracked) {
        const lead = article.firstElementChild;
        if (lead?.matches('p') && lead.firstChild?.nodeName === 'BR' &&
            lead.firstChild.nextSibling?.textContent.startsWith('\n')) {
            const following = lead.firstChild.nextSibling;
            lead.firstChild.remove();
            if (following.nodeType === 3) following.data = following.data.slice(1);
        }
    }
    const block = node => node?.matches('p,div,ol,ul,table,dl,blockquote,h2,h3,h4,h5,h6,hr');
    for (const child of [...article.childNodes]) {
        if (child.nodeType === 3 && !child.textContent.trim() &&
            (!child.previousSibling || !child.nextSibling ||
                block(child.previousElementSibling) || block(child.nextElementSibling))) child.remove();
    }
    return {
        markup: doc.body.innerHTML.trim(),
        warnings: JSON.stringify(preview.parsewarnings),
        categories: preview.categories.filter(row => !tracker.test(name(row))).map(row =>
            [name(row), JSON.stringify([row.sortkey, !!row.hidden])]),
    };
}

function v231ReferenceBannerPreserved(before, after) {
    if (!after || before.markup !== after.markup || before.warnings !== after.warnings) return false;
    const dateDiagnostics = new Set(['!Páginas com erros de comandos',
        '!Páginas com parâmetro de data formatado incorretamente']);
    const previous = new Map(before.categories), current = new Map(after.categories);
    return [...previous].every(([name, value]) => current.get(name) === value ||
        !current.has(name) && dateDiagnostics.has(name)) &&
        [...current].every(([name, value]) => previous.get(name) === value);
}

async function v231FinalizeReferenceBanner(task, result) {
    if (task.section !== null || task.context?.namespace !== 0 || task.context.model !== 'wikitext' ||
        !v231ReferenceBannerHint(result.text)) return result;
    const context = v219SafetyTaskContext(task);
    try {
        task.guard();
        const requested = JSON.parse(task.v2214RequestedOptionsSnapshot);
        const cfg = v2214EffectiveResultOptions(task.source, result, requested, context);
        if (!cfg || !v219AutomaticResultSafety(task.source, result, context).accepted) return result;
        const edits = v231ReferenceBannerEdits(result.text, cfg);
        if (!edits.length) return result;
        const candidate = v24SyntaxApply(result.text, edits);
        const cached = task.v231ReferenceBannerPreview;
        const before = cached?.context?.text === result.text ? cached : await taskParse(task, result.text, true);
        if (!v231ReferenceBannerParseMatches(before, result.text, cfg.pageTitle)) return result;
        const snapshot = v231ReferenceBannerSnapshot(before, root.DOMParser, edits.length);
        if (!snapshot) return result;
        const after = await taskParse(task, candidate, true);
        if (!v231ReferenceBannerParseMatches(after, candidate, cfg.pageTitle) ||
            !v231ReferenceBannerPreserved(snapshot, v231ReferenceBannerSnapshot(after, root.DOMParser))) return result;

        const { source } = task;
        const originalHash = v24SyntaxHash(source);
        const resultHash = v24SyntaxHash(result.text);
        const count = result.retainedAdjustments;
        const priorCount = result.text === source ? 0 :
            count?.schema === 1 && count.sourceHash === originalHash && count.outputHash === resultHash &&
            count.exact === true && Number.isSafeInteger(count.count) ? count.count : null;
        const removedBytes = edits.reduce((sum, edit) =>
            sum + utf8Length(result.text.slice(edit.start, edit.end)) - utf8Length(edit.text), 0);
        const beforeBytes = utf8Length(source);
        const afterBytes = utf8Length(candidate);
        task.guard();
        // Compose the accepted draft proof with the exact, natively checked notice removals.
        return {
            ...result, text: candidate,
            localCompositionSafety: { ...result.localCompositionSafety, candidate },
            changes: [...result.changes, { label: 'Aviso de formatação de referências removido', count: edits.length }],
            retainedAdjustments: priorCount === null ? null : {
                schema: 1, sourceHash: originalHash, outputHash: v24SyntaxHash(candidate),
                exact: true, count: priorCount + edits.length,
            },
            byteMetrics: { before: beforeBytes, after: afterBytes, delta: afterBytes - beforeBytes, netExact: true,
                removed: result.text === source ? removedBytes : null },
            minorCheck: minorEligibility(source, candidate, cfg),
        };
    } catch {
        task.guard();
        return result;
    } finally {
        if (task.previewSession) task.previewSession.cancelled = true;
        for (const pending of task.previewSession?.requests || []) pending.abort?.();
        task.previewSession = null;
        task.previewParses = null;
        task.v231ReferenceBannerPreview = null;
    }
}

function patchCore(source, { complete }) {
    const helpers = [v231ReferenceBannerHint, v231ReferenceBannerEdits, v231ReferenceBannerParseMatches,
        v231ReferenceBannerSnapshot, v231ReferenceBannerPreserved, v231FinalizeReferenceBanner].map(fn => fn.toString()).join('\n');
    const compiled = minify_sync(helpers, { compress: false, mangle: true, keep_fnames: true,
        format: { comments: false, quote_style: 1 } }).code;
    source = replaceOnce(source, 'async function taskParse(e,t){',
        compiled + '\nasync function taskParse(e,t,withCategories=v231ReferenceBannerHint(t)){');
    source = replaceOnce(source, 'saved||parseDraft(e.previewSession,t);', 'saved||parseDraft(e.previewSession,t,withCategories);');
    source = replaceOnce(source, 'async function parseDraft(e,t){', 'async function parseDraft(e,t,withCategories=false){');
    source = replaceOnce(source, "prop:'text|images|templates|parsewarnings',preview:true",
        "prop:withCategories?'text|images|templates|parsewarnings|categories':'text|images|templates|parsewarnings',preview:true");
    const decision = complete ? 'a' : 'o';
    const preview = complete ? 'p' : 'a';
    const anchor = `if(${decision}.accepted){t.previewCheck={...${decision},status:'checked'};return t}`;
    source = replaceOnce(source, anchor, anchor.replace('t.previewCheck=', `if(Array.isArray(${preview}.categories))e.v231ReferenceBannerPreview=${preview};t.previewCheck=`));
    const result = complete ? 'u' : 'l';
    const finalize = `r.guard();${result}.proposed=false;`;
    return replaceOnce(source, finalize, `${result}=await v231FinalizeReferenceBanner(r,${result});` + finalize);
}

module.exports = { patchCore };
