// Keep the legacy prefix scan for inputs that the full-document index rejects.
const v2231PrefixContexts = new Map();
const v2231CommonPrefixes = new WeakMap();
A.syntaxPrefixContexts = 0;

function v2231ReadPrefixContext(source, offset) {
    const scan = v24SyntaxScan(source.slice(0, offset));
    return { templates: scan.templates, html: scan.html, tables: scan.tables,
        links: scan.links, external: scan.external };
}

function v2231ReusePrefixContext(source, offset) {
    const entry = v2231PrefixContexts.get(source);
    let lengths = entry && v2231CommonPrefixes.get(entry);
    if (entry && !lengths) v2231CommonPrefixes.set(entry, lengths = new WeakMap());
    for (const [other, peer] of v2231PrefixContexts) {
        if (source === other || !Object.hasOwn(peer.values, offset)) continue;
        // Candidate revisions often differ only after the requested position.
        let same = lengths?.get(peer);
        if (same === undefined) {
            same = 0;
            const end = Math.min(source.length, other.length);
            while (same < end && source.charCodeAt(same) === other.charCodeAt(same)) same++;
            lengths?.set(peer, same);
        }
        if (offset <= same) return peer.values[offset];
    }
    return v2231ReadPrefixContext(source, offset);
}

function v2231PrefixContextWeight(context) {
    return 160 + context.templates.length * 56 +
        context.html.reduce((bytes, tag) => bytes + 176 + 2 * (tag.raw.length + tag.attrs.length), 0) +
        8 * (context.tables.length + context.links.length + context.external.length);
}

function scanProtectedView(source) {
    if (typeof source !== 'string' || source.length < 8192) return v2231LegacyProtectedView(source);
    return boundedMemo(v2231PrefixContexts, 'syntaxPrefixContexts', 8388608, 8, source, 'protected-view',
        () => v2231LegacyProtectedView(source), value => value.length * 2 + 32);
}

function v24SyntaxContext(source, offset) {
    const indexed = v219IndexedSyntaxContext(source, offset);
    if (indexed) return indexed;
    if (typeof source !== 'string' || source.length < 8192 || !Number.isInteger(offset) ||
        offset < 0 || offset > source.length) return v2231ReadPrefixContext(source, offset);

    // Reuse between drafts only after comparing the entire scanned prefix.
    const context = boundedMemo(v2231PrefixContexts, 'syntaxPrefixContexts', 8388608, 8, source, offset,
        () => v2231ReusePrefixContext(source, offset), v2231PrefixContextWeight);
    return { templates: context.templates.map(node => ({ ...node })), html: context.html.map(tag => ({ ...tag })),
        tables: context.tables.slice(), links: context.links.slice(), external: context.external.slice() };
}
