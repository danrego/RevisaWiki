'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

// These declarations are compiled into the runtime's existing closure.
// The minified infobox catalogue is named d in the pinned input.
const ownerSource = String.raw`
const citationOwnerContexts = new WeakMap();

function citationOwnerContext(context) {
    const entry = citationOwnerContexts.get(context);
    return entry?.view === context.view ? entry : null;
}

function citationOwnerRefAt(refs, position) {
    // scanRefTokens emits ordered, disjoint spans. Malformed nesting is
    // rejected by that reader before any span reaches this index.
    let low = 0;
    let high = refs.length;
    while (low < high) {
        const middle = (low + high) >>> 1;
        if (refs[middle].start <= position) low = middle + 1;
        else high = middle;
    }
    return refs[low - 1];
}

function v2212CitationSourceContext(source) {
    const shield = v24SyntaxProtected(source), view = protectedView(source);
    const nodes = templates(view).nodes, refs = refTokens(view);
    const context = {
        view, nodes, refs,
        protected: [...shield.ranges, ...v219MarkdownLiteralRanges(source),
            ...v219QuotedTemplateRanges(source, false),
            ...v219WholeQuotedCodeRanges(source), ...structuralQuoteRanges(source)],
        strict: v221CitationSourceContext(source),
    };
    // Callers may refine strict and protected ranges. The index never caches
    // those decisions and is valid only for the same view and ref array.
    citationOwnerContexts.set(context, { view, refs, length: refs.length });
    return context;
}

function v2212CitationStrictOwner(source, node, context) {
    if (context.strict.literals.some(range => range.start <= node.start && range.end >= node.end)) return false;
    const state = v24SyntaxContext(context.view, node.start);
    if (state.templates.length || state.links.length || state.external.length || state.html.length > 1 ||
        state.html.some(tag => tag.name !== 'ref') ||
        source.lastIndexOf('<', node.start - 1) > source.lastIndexOf('>', node.start - 1)) return false;
    if (state.html.length) {
        const tag = state.html[0], attrs = v24SyntaxAttrs(tag.attrs);
        const valid = ref => ref.start === tag.start && ref.body !== null &&
            ref.end >= node.end && /<\/ref[ \t]*>$/i.test(ref.raw);
        if (!v24SyntaxLiteralIdentity(attrs)) return false;
        const owner = citationOwnerContext(context);
        if (owner?.refs === context.refs && owner.length === context.refs.length) {
            const ref = citationOwnerRefAt(context.refs, tag.start);
            if (!ref || !valid(ref)) return false;
        } else if (!context.refs.some(valid)) return false;
    }
    return state.tables.length ? v221CitationSourceOwner(source, node, context.strict) : true;
}

function v2212CitationOwner(source, node, context) {
    if (v2212CitationStrictOwner(source, node, context)) return true;
    if (v2212CitationProtected(source, node.start, node.end, context)) return false;
    const owner = citationOwnerContext(context);
    const contains = ref => ref.body !== null && ref.openEnd <= node.start &&
        node.end <= ref.openEnd + ref.body.length;
    let ref;
    if (owner?.refs === context.refs && owner.length === context.refs.length && node.start < node.end) {
        ref = citationOwnerRefAt(context.refs, node.start);
        if (!ref || !contains(ref)) return false;
    } else {
        const matches = context.refs.filter(contains);
        if (matches.length !== 1) return false;
        ref = matches[0];
    }
    const attrs = attrsOf(ref.attrs), body = source.slice(ref.openEnd, ref.openEnd + ref.body.length);
    if (!attrs || !v24SyntaxLiteralIdentity(attrs) || /<\s*\/?\s*ref\b/i.test(body) ||
        body.trim() !== source.slice(node.start, node.end) || !/<\/ref[ \t]*>$/i.test(ref.raw)) return false;
    const state = v24SyntaxContext(context.view, ref.start);
    if (state.external.length || state.html.length || state.tables.length > 1) return false;
    if (state.templates.length) {
        if (state.templates.length !== 1) return false;
        const outer = context.nodes.find(node => node.start === state.templates[0].start);
        if (!outer || outer.end < ref.end) return false;
        const masked = context.view.slice(outer.start, outer.end);
        const title = splitParts(masked.slice(2, -2))[0].trim(), profile = d[norm(title)];
        if (!profile?.title || !Number.isInteger(profile.oldid) || !v215LiteralTemplateIdentity(masked, profile) ||
            !/^(?:info\/|infobox\b)/.test(norm(title))) return false;
    }
    if (state.links.length) {
        if (state.links.length !== 1 || state.templates.length) return false;
        const start = state.links[0];
        if (!/^\[\[\s*(?:Ficheiro|Imagem|Arquivo|File|Image)\s*:/i.test(source.slice(start))) return false;
        let link;
        if (owner) {
            if (!owner.links) {
                owner.links = new Map();
                for (const range of editorialWikiLinkRanges(context.view)) {
                    if (!owner.links.has(range.start)) owner.links.set(range.start, range);
                }
            }
            link = owner.links.get(start);
        } else link = editorialWikiLinkRanges(context.view).find(range => range.start === start);
        if (!link || link.end < ref.end) return false;
    }
    if (state.templates.length === 1 || state.links.length === 1) return true;
    if (state.tables.length === 1) {
        const tables = context.nativeTables || (context.nativeTables = v272LiteralTables(source).tables);
        return tables.some(table => table.start === state.tables[0] && !table.nested && table.attrs.valid &&
            table.openEnd <= ref.start && table.closeStart >= ref.end);
    }
    return false;
}
`;

function patchCitationOwner(source, minify = require('terser').minify_sync) {
    const first = 'function v2212CitationSourceContext(';
    const start = source.indexOf(first);
    const end = source.indexOf('function v2212CitationItalianDate(', start);
    assert(start !== -1 && source.indexOf(first, start + first.length) === -1 && end > start);
    const pinned = createHash('sha256').update(source.slice(start, end)).digest('hex');
    assert.equal(pinned, '384aa2718ccba2ccbb278e3981b6cd983dcdade2c18e1cab7d6ff11cabd1f493');
    const { code } = minify(ownerSource, {
        compress: false, mangle: { keep_fnames: true }, keep_fnames: true,
        format: { comments: false, semicolons: true, quote_style: 1 },
    });
    return source.slice(0, start) + code + source.slice(end);
}

module.exports = { patchCitationOwner };
