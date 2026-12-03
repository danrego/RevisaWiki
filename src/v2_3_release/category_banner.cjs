'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, original, replacement) {
    assert.equal(source.split(original).length, 2, original.slice(0, 110));
    return source.replace(original, () => replacement);
}

function categoryBannerRules(syntaxHash, syntaxApply, scanTemplates, removeStandalone, singleDifference) {
    return String.raw`
const v231CategoryBannerNames = new Set(['Sem cat', 'Sem categoria', 'Semcategoria', 'Semcat', 'Uncategorized']);

function v231CategoryBannerEdits(source, cfg) {
    if (cfg.categories === false || cfg.endMatter === false || !v222InferenceScope(source, cfg) ||
        cfg.model && cfg.model !== 'wikitext' || !/\{\{[^{}|\n]{0,64}(?:sem[ _]*cat|uncategorized)/i.test(source)) return [];
    const view = v222InferenceView(source);
    if (/^\s*#(?:redirect|redirecionamento)\b/i.test(view)) return [];
    const edits = [];
    for (const node of ${scanTemplates}(view).nodes) {
        if (node.depth !== 0 || !v222InferenceTop(source, node.start)) continue;
        const raw = source.slice(node.start + 2, node.end - 2);
        if (/[{}<>\[\]]/.test(raw)) continue;
        const [header, ...params] = raw.split('|');
        const name = header.replace(/_/g, ' ').trim()
            .replace(/^(?:Predefinição|Template)\s*:\s*/i, '').replace(/[ \t]+/g, ' ');
        if (!v231CategoryBannerNames.has(name.charAt(0).toUpperCase() + name.slice(1))) continue;
        // Only literal values of the two native fields can be discarded with the notice.
        if (!params.every(param => /^\s*(?:data|esconder)\s*=[\p{L}\p{M}\d \t\r\n.,/:_\-]*$/u.test(param))) continue;
        edits.push({ ...${removeStandalone}(source, node), count: 1 });
    }
    return edits;
}

function v231CategoryBannerTracker(row) {
    // The notice may create a dated category that does not yet have a category page.
    return typeof row?.category === 'string' &&
        /^!Artigos sem categoria(?: desde .+)?$/.test(row.category.replace(/_/g, ' '));
}

async function v222PrepareCategoryEvidence(source, options = {}, api = {}) {
    const cfg = { ...options };
    delete cfg.v231CategoryBannerProof;
    if (!cfg.pageTitle || !v231CategoryBannerEdits(source, cfg).length) {
        return v231PrepareInferenceCategoryEvidence(source, cfg, api);
    }
    const sourceHash = ${syntaxHash}(source);
    try {
        const native = await v222CategoryProducerRead('ptwiki', {
            action: 'parse', title: cfg.pageTitle, text: source, contentmodel: 'wikitext',
            prop: 'categories|parsewarnings',
        }, api, sourceHash, source);
        const parsed = native?.parse;
        if (v222InferenceTitle(parsed?.title || '') === v222InferenceTitle(cfg.pageTitle) &&
            Array.isArray(parsed.categories)) {
            const titles = [...new Set(parsed.categories.filter(row =>
                typeof row?.category === 'string' && !row.category.startsWith('!') &&
                !row.hidden && !row.missing
            ).map(row => 'Categoria:' + row.category.replace(/_/g, ' ')))].slice(0, 50);
            if (titles.length) {
                const lookup = await v222CategoryProducerRead('ptwiki', {
                    action: 'query', titles: titles.join('|'), prop: 'info|pageprops|templates',
                    ppprop: 'hiddencat', tllimit: 'max',
                    tltemplates: 'Predefinição:Redirecionamento de categoria|Predefinição:Categoria ambígua|Predefinição:Categoria contêiner',
                }, api, sourceHash);
                const page = !lookup?.continue && titles.map(title =>
                    v222CategoryProducerPage(lookup?.query, title, 14)).find(page =>
                    page && !page.redirect && !page.templates?.length &&
                    !Object.hasOwn(page.pageprops || {}, 'hiddencat'));
                if (page) cfg.v231CategoryBannerProof = { sourceHash, pageTitle: cfg.pageTitle, category: page.title };
            }
        }
    } catch {
        v222CategoryProducerGuard(api);
    }
    return v231PrepareInferenceCategoryEvidence(source, cfg, api);
}

function v222InferencePlan(source, cfg = {}) {
    const empty = v222InferenceEmpty(source);
    if (!v222InferenceScope(source, cfg)) return empty;
    const categoryEdits = v222InferenceCategoryEdits(source, cfg);
    const categoryText = ${syntaxApply}(source, categoryEdits);
    const proof = cfg.v231CategoryBannerProof;
    const hasCategory = categoryEdits.length > 0 ||
        proof?.pageTitle === cfg.pageTitle && proof?.sourceHash === empty.sourceHash &&
        typeof proof.category === 'string' && proof.category.startsWith('Categoria:');
    const banners = hasCategory ? v231CategoryBannerEdits(categoryText, cfg) : [];
    const afterBanners = ${syntaxApply}(categoryText, banners);
    const portalEdits = v222InferencePortalEdits(afterBanners, cfg);
    const text = ${syntaxApply}(afterBanners, portalEdits);
    if (text === source) return empty;
    const count = categoryEdits.concat(banners, portalEdits).reduce((sum, edit) => sum + edit.count, 0);
    const edits = ${singleDifference}(source, text, 'v222Inference', {
        categories: categoryEdits.map(edit => edit.proof),
        portals: portalEdits.map(edit => edit.proof),
        banners: banners.length,
    });
    if (edits.length) {
        edits[0].count = count;
        edits[0].kind = 'v222-inference';
    }
    return { ...empty, text, edits };
}
`;
}

function patchFactory(source) {
    const hostBinding = key => {
        const match = source.match(new RegExp('(?:[{,])' + key + ':([\\w$]+)[,}]'));
        assert(match, key);
        return match[1];
    };
    const rules = categoryBannerRules(...[
        'v24SyntaxHash', 'v24SyntaxApply', 'templates', 'v2216LayoutRemoval', 'v220BioSingleDifference',
    ].map(hostBinding));
    const start = source.indexOf('function v222InferencePlan(');
    const end = source.indexOf('function v222InferenceProof(', start);
    assert(start >= 0 && end > start);
    source = source.slice(0, start) + rules + source.slice(end);
    source = replaceOnce(source, 'async function v222PrepareCategoryEvidence(e,t={},api={})',
        'async function v231PrepareInferenceCategoryEvidence(e,t={},api={})');
    return replaceOnce(source, 'if(r.categories.length)return null;return{kind:\'rendered-category-state\'',
        'if(r.categories.length&&(!v231CategoryBannerEdits(e,cfg).length||!r.categories.every(v231CategoryBannerTracker)))return null;return{kind:\'rendered-category-state\'');
}

function v231BannerPreviewBaseline(before, after, Reader, source, cfg) {
    if (typeof before?.text !== 'string' || typeof after?.text !== 'string' ||
        !/box-Sem(?:_|&#95;)cat/.test(before.text)) return before;
    const allowed = api.v222InferencePlan(source, cfg).edits[0]?.proof?.banners;
    if (!allowed) return before;
    const parser = new Reader();
    const left = parser.parseFromString(before.text, 'text/html');
    const right = parser.parseFromString(after.text, 'text/html');
    const selector = 'table.box-Sem_cat.ambox[role="presentation"]';
    const remaining = new Map();
    for (const row of right.querySelectorAll(selector)) {
        remaining.set(row.outerHTML, (remaining.get(row.outerHTML) || 0) + 1);
    }
    const removed = [...left.querySelectorAll(selector)].filter(row => {
        const caption = row.querySelector('.mbox-text b')?.textContent.replace(/\s+/g, ' ').trim();
        if (caption !== 'Este artigo não está em nenhuma categoria') return false;
        const count = remaining.get(row.outerHTML) || 0;
        if (count) remaining.set(row.outerHTML, count - 1);
        return !count;
    });
    if (!removed.length || removed.length > allowed) return before;
    for (const row of removed) row.remove();
    return { ...before, text: left.body.innerHTML };
}

function patchCore(source) {
    for (const anchor of ["'v222CategoryContext','v222CategoryProofs'", "['v222CategoryContext','v2212PortalAvailability'"]) {
        source = replaceOnce(source, anchor, anchor.replace("'v222CategoryContext'", "'v231CategoryBannerProof','v222CategoryContext'"));
    }
    source = replaceOnce(source, 'function syntaxPreviewDecision(e,t,n,r,a,i,o={}){',
        v231BannerPreviewBaseline.toString() + '\nfunction syntaxPreviewDecision(e,t,n,r,a,i,o={}){' +
        'e=v231BannerPreviewBaseline(e,n,r,a,o);');
    return replaceOnce(source, 'const l=previewDecision(t,n,r,s.baseline,i);',
        'const l=previewDecision(v231BannerPreviewBaseline(t,n,r,a,o),n,r,s.baseline,i);');
}

module.exports = { patchFactory, patchCore };
