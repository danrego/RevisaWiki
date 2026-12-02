// Colunas-lista forwards its second argument as wikitext. Reuse the existing
// edition conversion for literal list items after the bibliography is wrapped.
function v2237ColumnEdition(source, node, context, raw, cfg, readEdition) {
    const { parsedTemplate, v219OriginalTemplateHeaderAllowed, v219IndexedSyntaxContext,
        v2216LayoutStandalone, v24SyntaxParts, v215SameTemplateTitle, v2216LayoutList, v24SyntaxHash } = e;
    if (cfg.citations === false || cfg.automaticParameterNames === false ||
        node.size && node.size !== 2 || node.end - node.start > 131072 ||
        context.protected.some(range => range.start < node.end && node.start < range.end)) return null;
    if (!v219OriginalTemplateHeaderAllowed(parsedTemplate(raw).parts[0])) return null;
    const edition = readEdition(raw, cfg);
    if (!edition) return null;

    const lineStart = source.lastIndexOf('\n', node.start - 1) + 1;
    const lineEnd = source.indexOf('\n', node.end);
    if (!/^\*[ \t]*$/.test(source.slice(lineStart, node.start)) ||
        source.slice(node.end, lineEnd < 0 ? source.length : lineEnd).trim()) return null;

    const state = v219IndexedSyntaxContext(context.view, node.start);
    if (!state || state.templates.length !== 1 || state.html.length || state.tables.length ||
        state.links.length || state.external.length) return null;
    const parent = context.nodes.find(candidate => candidate.start === state.templates[0].start);
    if (!parent || parent.size && parent.size !== 2 || parent.end < node.end ||
        !v2216LayoutStandalone(source, parent, context.view)) return null;
    const column = source.slice(parent.start, parent.end);
    const parts = v24SyntaxParts(column.slice(2, -2));
    if (!parts || parts.length !== 3 || !v219OriginalTemplateHeaderAllowed(parts[0].text) ||
        !v215SameTemplateTitle(parts[0].text, 'Colunas-lista') ||
        !/^[ \t]*[1-5][ \t]*$/.test(parts[1].text) || !/^2=\r?\n/.test(parts[2].text)) return null;
    const list = parts[2].text.slice(2);
    const start = parent.start + 2 + parts[2].start + 2;
    if (node.start < start || node.end > start + list.length || !v2216LayoutList(list)) return null;

    return { start:node.start, end:node.end, text:edition.text, count:edition.count,
        kind:'native-citation-call', witness:{ before:raw, steps:[{
            name:'native-edition', before:raw, after:edition.text, count:edition.count, witness:edition.witness,
        }], owner:{ title:'Colunas-lista', oldid:69474033, argument:2, sourceHash:v24SyntaxHash(column) } } };
}

function v2237ReferenceCallEdits(source, cfg, readBible, readCitation, readEdition) {
    const edition = /(?:\||\s)(?:edição|edicao|edition|ed)\s*=\s*[1-9]\d{0,2}(?:st|nd|rd|th)\b/i;
    if (!/\{\{\s*(?:(?:Predefinição|Template)\s*:\s*)?(?:[Cc]itation|[Bb]ibleverse|[Cc]itar [Bb]íblia)\b/.test(source) &&
        !edition.test(source) && !source.includes('John Piper (theologian)')) return [];

    const { parsedTemplate, v2217ReferenceOwnerContext, v2217ReferenceLiteralCall } = e;
    const context = v2217ReferenceOwnerContext(source), edits = [];
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!['citation', 'bibleverse', 'citar bíblia'].includes(parsedTemplate(raw).name) &&
            !edition.test(raw) && !raw.includes('John Piper (theologian)')) continue;
        const call = v2217ReferenceLiteralCall(source, node, context);
        if (!call) {
            const edit = v2237ColumnEdition(source, node, context, raw, cfg, readEdition);
            if (edit) edits.push(edit);
            continue;
        }
        const bible = cfg.citations !== false && cfg.multilingual !== false ? readBible(call.raw) : null;
        const citation = bible ? null : readCitation(call.raw, cfg);
        const repair = bible || citation;
        if (!repair || repair.text === call.raw) continue;
        edits.push({ start:node.start, end:node.end, text:repair.text, count:repair.count || 1,
            kind:bible ? 'native-bible-reference' : 'native-citation-call',
            witness:bible?.witness || { steps:citation.steps, before:call.raw } });
    }
    return edits.filter(edit => !edits.some(other => other !== edit &&
        other.start < edit.end && edit.start < other.end));
}
