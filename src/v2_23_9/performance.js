// Keys are the immutable ranges already owned by the bounded syntax memo.
// Once a syntax entry is evicted, its index can be collected with it.
const V2239_REFERENCE_OVERLAPS = new WeakMap();

function v2239ReferenceOverlaps(ranges, start, end) {
    if (ranges.length < 32) return ranges.some(range => range.start < end && start < range.end);
    let index = V2239_REFERENCE_OVERLAPS.get(ranges);
    if (!index) {
        const sorted = ranges.slice().sort((first, second) => first.start - second.start);
        const starts = new Uint32Array(sorted.length), furthestEnds = new Uint32Array(sorted.length);
        let furthest = 0;
        for (const [position, range] of sorted.entries()) {
            starts[position] = range.start;
            furthest = Math.max(furthest, range.end);
            furthestEnds[position] = furthest;
        }
        index = { starts, furthestEnds };
        V2239_REFERENCE_OVERLAPS.set(ranges, index);
    }
    const { starts, furthestEnds } = index;
    let low = 0, high = starts.length;
    while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (starts[middle] < end) low = middle + 1;
        else high = middle;
    }
    return low > 0 && start < furthestEnds[low - 1];
}

function v2221ReferenceOutside(source, start, end, view = null) {
    // This check only reads the cached shield. Other readers still receive
    // their own copies for editing and indexing.
    const shield = e.v24SyntaxProtected(source, true);
    if (v2239ReferenceOverlaps(shield.ranges, start, end)) return false;
    const context = e.v24SyntaxContext(view || shield.view, start);
    return !['templates', 'tables', 'links', 'external', 'html'].some(key => context[key]?.length);
}

function v2222CitationOwnerScope(source, cfg = {}, context = v2222CitationOwnerContext(source)) {
    const calls = [], eligible = [];
    // The lookup depends on the whole source, so test it once per traversal.
    const hasLiteralBank = /<references\b/i.test(source);
    let banks;
    for (const node of context.nodes) {
        if (node.size && node.size !== 2) continue;
        const raw = source.slice(node.start, node.end);
        const native = v2222CitationContext(raw), reader = native && e.v2215CitationReader(native);
        if (!reader) continue;
        calls.push({ node, raw, native, reader });
        let call = e.v2217ReferenceLiteralCall(source, node, context);
        if (!call && hasLiteralBank) {
            if (banks === undefined) banks = v2221CitationLiteralBankContext(source);
            call = v2221CitationLiteralBankCall(source, node, context, banks);
        }
        if (call) eligible.push({ node, raw });
    }
    return { calls, eligible };
}

function v2221CitationTypedPlan(source, cfg = {}) {
    const edits = [];
    if (!v222Scope(source, cfg) || cfg.citations === false || cfg.automaticParameterNames === false) {
        return v222EditsPlan(source, edits);
    }
    const context = e.v2217ReferenceOwnerContext(source);
    const hasLiteralBank = /<references\b/i.test(source);
    let banks;
    for (const node of context.nodes) {
        let call = e.v2217ReferenceLiteralCall(source, node, context);
        if (!call && hasLiteralBank) {
            if (banks === undefined) banks = v2221CitationLiteralBankContext(source);
            call = v2221CitationLiteralBankCall(source, node, context, banks);
        }
        if (!call) continue;
        const target = e.v2217CitationTarget(call.raw);
        if (!target) continue;
        edits.push({
            start: node.start, end: node.end, text: target.text, count: target.count,
            kind: 'source-proved-generic-citation-type',
            proof: {
                sourceHash: e.v24SyntaxHash(call.raw), candidateHash: e.v24SyntaxHash(target.text),
                nativeContract: target.witness, ...(call.ownerWitness ? { owner: call.ownerWitness } : {})
            }
        });
    }
    return v222EditsPlan(source, edits.filter(edit => !edits.some(
        other => other !== edit && other.start < edit.end && edit.start < other.end)));
}
