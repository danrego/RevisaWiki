// Direct template redirects in the Portuguese edition. Each revision has
// the title mapping and no arguments to forward or transform.
const V2232_CITATION_REDIRECTS = Object.freeze({
    'Cite web': ['Citar web', 46214208],
    'Cite book': ['Citar livro', 50398808],
    'Cite news': ['Citar jornal', 50398889],
    'Cite journal': ['Citar periódico', 50398876],
    'Cite conference': ['Citar conferência', 46323680],
    'Cite encyclopedia': ['Citar enciclopédia', 48139752],
    'Cite video': ['Citar vídeo', 46315058],
    'Cite arXiv': ['Citar arXiv', 43684360],
    'Cite thesis': ['Citar tese', 48242328],
    'Cite magazine': ['Citar revista', 60995882],
    'Cite report': ['Citar relatório', 43688061],
    'Cite map': ['Citar mapa', 43722190],
    'Cite AV media': ['Citar vídeo', 48242274],
    'Cite press release': ['Citar comunicado de imprensa', 47999283],
    'Cite podcast': ['Citar podcast', 47922510],
    'Cite speech': ['Citar discurso', 56253593],
});

function v2232CitationRedirectEdit(source, node, call) {
    if (!/^[ \t]*(?:(?:predefinição|template)[ \t]*:[ \t]*)?cite[ _][^<>{}\[\]|=\r\n]+$/i.test(call.header)) return null;
    const literal = v215TemplateTitle(call.header);
    const title = literal[0].toUpperCase() + literal.slice(1);
    if (!Object.hasOwn(V2232_CITATION_REDIRECTS, title)) return null;
    const [target, nativeRedirect] = V2232_CITATION_REDIRECTS[title];
    const header = node.start + 2;
    const start = header + call.header.length - call.header.trimStart().length;
    const end = header + call.header.trimEnd().length;
    return { start, end, text: target, count: 1, kind: 'citation-native-local-redirect',
        proof: { nativeRedirect, target, argumentHash: v24SyntaxHash(source.slice(end, node.end)) } };
}

function v2232VerifiedRefAlias(source, owner, context, edit) {
    if (edit.kind !== 'citation-native-local-redirect') return false;
    const { node, raw } = owner;
    const call = v222Fields(raw);
    const expected = call && v2232CitationRedirectEdit(source, node, call);
    if (!expected || expected.start !== edit.start || expected.end !== edit.end || expected.text !== edit.text ||
        context.protected.some(range => range.start < edit.end && edit.start < range.end)) return false;

    // An exact redirect can pass the stricter field-edit quarantine only
    // when the complete reference and its single citation are independently
    // present in the document's indexed tree. The arguments stay unchanged.
    const ref = context.refs.find(row => row.body !== null && row.openEnd <= node.start &&
        node.end <= row.openEnd + row.body.length);
    if (!ref || ref.body.trim() !== raw || source.slice(ref.start, ref.end) !== ref.raw ||
        !v24SyntaxLiteralIdentity(v24SyntaxAttrs(ref.attrs))) return false;
    const state = v219IndexedSyntaxContext(context.view, node.start);
    return !!state && !state.templates.length && !state.tables.length && !state.links.length &&
        !state.external.length && state.html.length === 1 && state.html[0].name === 'ref' &&
        state.html[0].start === ref.start;
}

function v2232UnprofiledCitationEdit(source, context, edit) {
    if (edit.kind !== 'citation-native-local-redirect') return true;
    const node = context.nodes.find(row => row.start + 2 <= edit.start && edit.end < row.end &&
        /^[ \t]*$/.test(source.slice(row.start + 2, edit.start)));
    if (!node) return false;
    return !!v2217ReferenceLiteralCall(source, node, context) ||
        v2232VerifiedRefAlias(source, { node, raw: source.slice(node.start, node.end) }, context, edit);
}

function v2232PlainHeadingEdits(source, context, existing) {
    // Both equal-sign runs and the complete label must be literal source.
    const pattern = /^(={2,6})(?!=)[ \t]*([^=\r\n<>{}\[\]|\uE000-\uF8FF]+?)[ \t]*\1[ \t]*(?=\r?$)/gm;
    const edits = [];
    let syntaxView;
    for (const match of source.matchAll(pattern)) {
        const [raw, delimiter, label] = match;
        if (!/[\p{L}\p{N}]/u.test(label) || /''|&(?:#|[a-z])/i.test(label)) continue;
        const title = label.replace(/^[ \t]+|[ \t]+$/g, '');
        const normalized = delimiter + ' ' + title + ' ' + delimiter;
        if (normalized === raw) continue;
        const start = match.index, end = start + raw.length;
        syntaxView ??= v24SyntaxProtected(source).view;
        if (syntaxView.slice(start, end) !== raw || context.view.slice(start, end) !== raw ||
            existing.some(edit => edit.start < end && start < edit.end) || !v2221LayoutOutside(context, start, end)) continue;
        edits.push(v2221LayoutEdit(start, end, normalized, 'heading-delimiter-spacing', 1,
            { title, level: delimiter.length }));
    }
    return edits;
}
