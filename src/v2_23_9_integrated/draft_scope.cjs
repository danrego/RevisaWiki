'use strict';

const assert = require('node:assert/strict');

// This source is appended to the additional-rules factory. The factory
// already has the native readers in scope, including protected view (et),
// template parser (b), reference tokens (z) and literal masking (s).
const draftSource = String.raw`
function v23ArticleDraftTitle(cfg) {
    if (cfg.namespaceNumber !== 2 || typeof cfg.pageTitle !== 'string' ||
        cfg.sectionOnly || cfg.section != null && cfg.section !== '' ||
        cfg.discussionPage || cfg.pageRedirect || cfg.pageDisambiguation ||
        cfg.contentModel && cfg.contentModel !== 'wikitext' ||
        cfg.model && cfg.model !== 'wikitext' ||
        cfg.contentModel !== 'wikitext' && cfg.model !== 'wikitext' ||
        cfg.templateDefinition === true) return null;
    const title = cfg.pageTitle.replace(/_/g, ' ');
    const page = /^(?:Usuário(?:\(a\))?|Usuária|User):[^/:{}\[\]<>|\r\n]+\/([^/{}\[\]<>|\r\n]+)(?:\/|$)/iu.exec(title);
    if (!page || /\.(?:js|css|json|lua|mjs|cjs|ts)(?:\/|$)/i.test(title) ||
        /\/(?:Predefinição|Template|Módulo|Module)(?::|\/|$)/iu.test(title)) return null;
    const label = page[1].trim();
    return {title, named: /^(?:Testes?|Rascunhos?|Sandbox|Páginas? de testes?)$/iu.test(label)};
}

// Cache only the last exact source consulted by the batch of source-bound
// readers. Both classification and its protected syntax stay tied to it.
let v23DraftLastSource, v23DraftLastKind;
function v23DraftSourceKind(source) {
    if (source === v23DraftLastSource) return v23DraftLastKind;
    const view = et(source);
    let kind;
    if (/<\/?(?:noinclude|includeonly|onlyinclude)\b/i.test(view) ||
        view.includes('{{{') || /~{3,5}/.test(view) || hn(source, {discussionPage: true}).length ||
        /^\s*#(?:redirect|redirecionamento|redirecionar)\b/i.test(view) ||
        /^\s*\{\{\s*(?:desambig|desambiguação|disambig)(?=[|}])/iu.test(view)) {
        kind = 'protected';
    } else {
        kind = v23ArticleDraftEvidence(source) ? 'article' : 'generic';
    }
    v23DraftLastSource = source;
    v23DraftLastKind = kind;
    return kind;
}

function v23ArticleDraftEvidence(source) {
    if (!/'''|\{\{\s*(?:info\/|infobox[ _])/i.test(source)) return false;
    const shield = t(source, true);
    const refs = z(shield.view);
    const view = s(shield.view, refs);
    const heading = /^={2,6}[ \t]*([^=\r\n][^\r\n]*?)={2,6}[ \t]*\r?$/m;
    const leadEnd = view.search(heading);
    const lead = (leadEnd < 0 ? view : view.slice(0, leadEnd));
    const nodes = b(lead).nodes.filter(node => node.size === 2 && node.depth === 0 &&
        v222InferenceTop(source, node.start));
    const prose = s(lead, nodes).replace(/\[\[[ \t]*(?:Categoria|Category):[^\[\]\r\n]+\]\]/gi, '');
    const hasLeadSentence = /^[ \t]*[\p{L}\d][^\r\n]{10,}[.!?](?:[ \t]*$|[ \t])/mu.test(prose);
    const hasBox = nodes.some(node => {
        const literal = source.slice(node.start, node.end);
        const box = v2221InfoboxRead(literal);
        return box && /^(?:Info\/|Infobox[ _])/i.test(box.title) &&
            (v2221FocusedOwner(literal) || V2238_WIKIDATA_PORTALS.has(box.title));
    });
    if (hasBox && hasLeadSentence) return true;

    // Reuse the article-opening reader, which allows a bold subject while
    // rejecting quoted/code examples and tokens owned by another structure.
    const opening = v222InferenceOpening(leadEnd < 0 ? source : source.slice(0, leadEnd));
    if (!/^(?:é|foi|era|são|foram|nasceu|funciona|designa|constitui)[ \t]+\p{L}/iu.test(opening)) return false;
    const articleHeading = /^={2,6}[ \t]*(?:História|Biografia|Carreira|Origem|Características|Referências|Bibliografia|Ligações externas|Ver também)[ \t]*={2,6}[ \t]*\r?$/gimu;
    return [...view.matchAll(articleHeading)].some(match => v222InferenceTop(source, match.index)) ||
        refs.some(ref => ref.body?.trim() && v222InferenceTop(source, ref.start));
}

function v23ArticleDraftContext(cfg, source) {
    const page = v23ArticleDraftTitle(cfg);
    if (!page) return false;
    if (typeof source !== 'string') return page.named;
    if (source.length > 4194304) return false;
    const kind = v23DraftSourceKind(source);
    return kind === 'article' || (page.named && kind === 'generic');
}

function v23DraftPortalScope(source, cfg) {
    const page = v23ArticleDraftTitle(cfg);
    return !!page && typeof source === 'string' && source.length <= 4194304 &&
        v23DraftSourceKind(source) === 'article' &&
        !/\/(?:lista|listas|anexo)(?:[ _:/]|$)/iu.test(page.title) &&
        !/(?:^|\n)[ \t]*'''(?:lista|listas|anexo)(?:[ _:]|')/iu.test(source);
}
`;

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one draft scope anchor: ' + before.slice(0, 110));
    return source.replace(before, () => after);
}

function patchFactory(source, saveSafeJavaScript) {
    source = replaceOnce(source, 'const Vr={v2239OptionalRead',
        '\n' + saveSafeJavaScript(draftSource).code + '\nconst Vr={v23ArticleDraftContext,v2239OptionalRead');
    return replaceOnce(source, 'if(!v222InferenceScope(e,cfg)||cfg.portals===false||cfg.endMatter===false||cfg.automaticTopicPortals===false)return[];',
        'if((!v222InferenceScope(e,cfg)&&!v23DraftPortalScope(e,cfg))||cfg.portals===false||cfg.endMatter===false||cfg.automaticTopicPortals===false)return[];');
}

function patchCore(source) {
    const owner = /const (\w+)=root\.RevisaWikiRulesV222\.factory\(\{V222_CATALOG:/.exec(source)?.[1];
    assert(owner, 'Missing rules-factory binding');
    const start = source.indexOf('function v2215ArticleDraftContext(');
    const end = source.indexOf('function v2215AliasScope(', start);
    assert(start >= 0 && end > start, 'Missing bounded article draft function');
    source = source.slice(0, start) + 'function v2215ArticleDraftContext(cfg={},e=null){return ' +
        owner + '.v23ArticleDraftContext(cfg,e)}' + source.slice(end);
    source = replaceOnce(source, 'if(cfg.namespaceNumber!==0||cfg.sectionOnly||e.section!==null)return cfg;const a=',
        'if(cfg.sectionOnly||e.section!==null||cfg.namespaceNumber!==0&&!v2215ArticleDraftContext(cfg,n))return cfg;const a=');
    // A draft preflight checks only focused portal candidates, with the same
    // native proof and cancellation path. It does not query file additions.
    const requests = /\[\.\.\.new Set\(\[\.\.\.(\w+)\(n,cfg\),\.\.\.\w+\(n,cfg\),\.\.\.v2212PortalDestinations\(\)\]\)\]/.exec(
        source.slice(source.indexOf('async function v2212PrepareEvidence('), source.indexOf('async function v2212PrepareEvidence(') + 1500));
    assert(requests, 'Missing focused portal preflight anchor');
    source = replaceOnce(source, requests[0], '(cfg.namespaceNumber===0?' + requests[0] + ':' + requests[1] + '(n,cfg))');
    return replaceOnce(source, 'const i=v2212StructureFileRequests(n,cfg);', 'const i=cfg.namespaceNumber===0?v2212StructureFileRequests(n,cfg):[];');
}

module.exports = { patchCore, patchFactory };
