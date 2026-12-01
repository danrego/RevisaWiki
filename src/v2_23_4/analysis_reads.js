// Read results are reusable for an exact source and reader mode. Each caller
// gets its own copy of the records it can modify.
const v2234ReferenceReads = new Map();
const v2234QuotationReads = new Map();
const v2234SourceHashes = new Map();
const v2234TemplateReads = new Map();
Object.assign(A, { v2234ReferenceReads: 0, v2234QuotationReads: 0, v2234SourceHashes: 0, v2234TemplateReads: 0 });

function v219NativeReferenceObserver(source) {
    if (typeof source !== 'string' || source.length < 8192) return v2234ReadNativeReferences(source);
    const observed = boundedMemo(v2234ReferenceReads, 'v2234ReferenceReads', 25165824, 16,
        source, 'references', () => v2234ReadNativeReferences(source),
        value => 2 * source.length + 768 * (value.refs.length + value.empties.length +
            value.unclosed.length + value.helpers.length) + 128);
    return ya.v2234CopyReferenceRead(observed);
}

function v219QuotedTemplateRanges(source, quarantine = true) {
    if (typeof source !== 'string' || source.length < 8192) return v2234ReadQuotedTemplates(source, quarantine);
    const ranges = boundedMemo(v2234QuotationReads, 'v2234QuotationReads', 12582912, 16,
        source, quarantine === false ? 'quoted' : 'quoted-and-quarantined',
        () => v2234ReadQuotedTemplates(source, quarantine),
        rows => 112 * rows.length + 32);
    return ranges.map(range => ({ ...range }));
}

function v24SyntaxHash(source) {
    if (typeof source !== 'string' || source.length < 8192) return v2234ReadSyntaxHash(source);
    return boundedMemo(v2234SourceHashes, 'v2234SourceHashes', 8388608, 16,
        source, 'hash', () => v2234ReadSyntaxHash(source), value => 2 * value.length + 32);
}

function parsedTemplate(raw) {
    if (typeof raw !== 'string' || raw.length > 8192) return v2234ReadTemplate(raw);
    const observed = boundedMemo(v2234TemplateReads, 'v2234TemplateReads', 8388608, 4096,
        raw, 'template', () => v2234ReadTemplate(raw),
        value => 2 * raw.length + 40 * value.parts.length + 128);
    return { name: observed.name, parts: observed.parts.slice() };
}

// A position outside every complete template cannot have a template-owned
// renderer. Positions inside a template still use the existing reader.
function v2234OutsideTemplateScope(parsed) {
    const intervals = [];
    const nodes = parsed.nodes.filter(node => node.size === 2)
        .sort((left, right) => left.start - right.start || right.end - left.end);
    for (const node of nodes) {
        const last = intervals.at(-1);
        if (last && node.start < last.end) last.end = Math.max(last.end, node.end);
        else intervals.push({ start: node.start, end: node.end });
    }
    const firstUnclosed = parsed.unclosed.reduce((first, node) => Math.min(first, node.start), Infinity);
    return offset => {
        let low = 0;
        let high = intervals.length;
        while (low < high) {
            const middle = (low + high) >>> 1;
            if (intervals[middle].start < offset) low = middle + 1;
            else high = middle;
        }
        if (low && offset < intervals[low - 1].end) return null;
        return { valid: firstUnclosed >= offset, group: '' };
    };
}
