const v2239NamedReferenceOwners = new WeakMap();

function v2239LiteralReferenceName(name) {
    return /^[A-Za-z_][A-Za-z0-9_.:-]{0,79}$/.test(name) && !/^(?:FOOTNOTE|cite[-_]?note)/i.test(name);
}

function v2239TopLevelReference(view, at) {
    const owner = v219IndexedSyntaxContext(view, at) || v24SyntaxContext(view, at);
    return ['templates', 'html', 'tables', 'links', 'external'].every(key => !owner[key].length);
}

function v2239LiteralNamedReferenceOwners(source, context) {
    if (v2239NamedReferenceOwners.has(context)) return v2239NamedReferenceOwners.get(context);
    const accepted = new Set();
    v2239NamedReferenceOwners.set(context, accepted);

    // Use the native activation view, so a second definition in a quoted
    // passage still counts. Commented and nowiki examples are inert.
    const { v219NativeReferenceObserver, v219NativeCitationStateInterface, v2111ReferenceFreeTemplate } = e;
    const observed = v219NativeReferenceObserver(source);
    const parsed = v24SyntaxTemplates(observed.view);
    if (observed.unclosed.length || observed.empties.length || parsed.unclosed.length ||
        /\{\{\{|[\uE000-\uF8FF]/.test(observed.view)) return accepted;
    const reviewedNotes = new Set();
    for (const helper of observed.helpers) {
        // In this proof a native note may emit an anonymous reference. Its
        // only supplied argument must be the positional note body.
        if (helper.helperKind !== 'note' || ![57056787, 68628864, 68628877].includes(helper.nativeOldid) ||
            helper.fields?.length !== 1 || helper.fields[0].key !== '1' ||
            helper.calls?.length !== 1 || helper.calls[0].value || !helper.calls[0].body) return accepted;
        reviewedNotes.add(helper.start);
    }
    for (const node of parsed.nodes) {
        const raw = source.slice(node.start, node.end);
        if (node.size !== 2 || !(reviewedNotes.has(node.start) ||
            /^\{\{[ \t]*(?:[Rr]eferências|[Nn]otas e referências)[ \t]*\}\}$/.test(raw) ||
            v219NativeCitationStateInterface(raw) || v2111ReferenceFreeTemplate(raw))) return accepted;
    }

    const bindings = new Map();
    for (const ref of observed.refs) {
        const attrs = ref.attrs;
        // An escaped name or dynamic attribute could denote the same native
        // key. The conservative branch avoids guessing an alias.
        if (!attrs || Object.keys(attrs).some(key => key !== 'name' && key !== 'group') ||
            Object.values(attrs).some(value => value.trim() !== value || /[&{}\[\]<>|\s]/.test(value))) return accepted;
        if (!attrs.name) continue;
        const binding = bindings.get(attrs.name) || { definitions: [], uses: 0, blocked: false };
        bindings.set(attrs.name, binding);
        if (!ref.valid || ref.container || ref.group || !v2239TopLevelReference(observed.view, ref.start)) {
            binding.blocked = true;
        } else if (ref.body === null) {
            binding.uses++;
        } else {
            binding.definitions.push(ref.start);
        }
    }
    for (const [name, binding] of bindings) {
        if (v2239LiteralReferenceName(name) && !binding.blocked && binding.definitions.length === 1 && binding.uses) {
            accepted.add(binding.definitions[0]);
        }
    }
    return accepted;
}

function v2238IndependentLiteralCitation(source, node, ref, context, cfg) {
    // The global name guard stays in force for identity edits. This local
    // fallback only changes fields inside a single citation.
    if (!ref?.valid || !ref.close || ref.container || ref.group || node.depth !== 0 ||
        (node.size && node.size !== 2) || node.end - node.start > 131072 ||
        ref.body.trim() !== source.slice(node.start, node.end)) return false;
    const keys = Object.keys(ref.attrs);
    if (keys.length && (keys.length !== 1 || keys[0] !== 'name' || !cfg || cfg.sectionOnly ||
        !v2239LiteralReferenceName(ref.attrs.name) ||
        !v2239LiteralNamedReferenceOwners(source, context).has(ref.start))) return false;

    // Quoted attributes are outside the citation. A quoted body or a quote
    // crossing a citation boundary still prevents edits.
    const spanStart = keys.length ? node.start : ref.start;
    const spanEnd = keys.length ? node.end : ref.end;
    if (context.protected.some(range => range.start < spanEnd && spanStart < range.end &&
        (range.start <= node.start || node.end <= range.end))) return false;
    const owner = v219IndexedSyntaxContext(context.view, node.start) || v24SyntaxContext(context.view, node.start);
    return owner.html.length === 1 && owner.html[0].name === 'ref' && owner.html[0].start === ref.start &&
        ['templates', 'tables', 'links', 'external'].every(key => !owner[key].length);
}

function v2239ReferenceDefaultTitleEdits(source, cfg, previous) {
    const pattern = /^(\{\{[Rr]eferências\|Referências\}\})[ \t]*\r?$/gm;
    if (!pattern.test(source) || !v2221ReferenceScope(source, cfg) ||
        cfg.headings === false || cfg.automaticReferenceCollectorHeadings === false) return [];
    pattern.lastIndex = 0;
    const codeBlocks = e.v219MarkdownLiteralRanges(source);
    const edits = [];
    for (const match of source.matchAll(pattern)) {
        const start = match.index;
        const end = start + match[1].length;
        if (previous.some(edit => edit.start < end && start < edit.end) ||
            codeBlocks.some(range => range.start < end && start < range.end) ||
            !v2221ReferenceOutside(source, start, end)) continue;
        // Native Referências uses the same H2, title and default Cite group
        // when its first positional argument is omitted.
        edits.push({ start, end, text: '{{Referências}}', count: 1,
            kind: 'reference-default-title', proof: { nativeTemplateOldid: 63785697, title: 'Referências' } });
    }
    return edits;
}
