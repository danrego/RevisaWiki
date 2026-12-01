// Counting observes only the current request and its final output. The writer
// never consults a count, and no repair rule is run to obtain one.
const V2233_COUNT_FOCUS_LENGTH = 8192;
const V2233_COUNT_FOCUS_EDITS = 96;

function v2233CountWhitespace(before, edits) {
    let count = 0;
    let end = -1;
    for (const edit of edits) {
        if (edit.before.trim() || edit.after.trim()) return null;
        // A gap can contain multiple fragments, for example around a CRLF.
        if (end < 0 || before.slice(end, edit.start).trim()) count++;
        end = edit.end;
    }
    return count;
}

function v2233CountFocus(before, after, edits) {
    if (before.length + after.length <= V2233_COUNT_FOCUS_LENGTH) return { before, after };
    if (edits.length > V2233_COUNT_FOCUS_EDITS) return null;
    const first = edits[0];
    const last = edits.at(-1);
    // Keep the full changed interval together. In particular, a moved item
    // and its destination must reach the same counter.
    const start = first.start ? before.lastIndexOf('\n', first.start - 1) + 1 : 0;
    const nextLine = before.indexOf('\n', last.end);
    const end = nextLine < 0 ? before.length : nextLine + 1;
    const outputEnd = last.newEnd + end - last.end;
    if (end - start + outputEnd - start > V2233_COUNT_FOCUS_LENGTH) return null;

    const boundary = (source, at) => {
        if (at === 0 || at === source.length) return true;
        if (source[at - 1] !== '\n') return false;
        const state = v2233IndexedContext(source, at);
        return state && !Object.values(state).some(stack => stack.length) &&
            !v2233ProtectedContext(source).ranges.some(range => range.start < at && at < range.end);
    };
    if (!boundary(before, start) || !boundary(after, start) ||
        !boundary(before, end) || !boundary(after, outputEnd)) return null;
    return { before: before.slice(start, end), after: after.slice(start, outputEnd) };
}

function v2233CountReplacements(before, after, edits, cfg) {
    // A bounded diff may omit alignment for dense changes. Pair short
    // corresponding lines when their line boundaries agree, reusing counts
    // for repeated pairs across a table or list.
    const pairs = new Map();
    let count = 0;
    for (const edit of edits) {
        if (edit.precise !== false) {
            count++;
            continue;
        }
        const start = edit.start ? before.lastIndexOf('\n', edit.start - 1) + 1 : 0;
        const next = before.indexOf('\n', edit.end);
        const end = next < 0 ? before.length : next;
        const left = before.slice(start, edit.start);
        const right = before.slice(edit.end, end);
        const leftContext = after.slice(Math.max(0, edit.newStart - left.length), edit.newStart) === left ? left : '';
        const rightContext = after.slice(edit.newEnd, edit.newEnd + right.length) === right ? right : '';
        const older = (leftContext + edit.before + rightContext).split('\n');
        const newer = (leftContext + edit.after + rightContext).split('\n');
        if (older.length !== newer.length || older.length === 1) {
            count++;
            continue;
        }
        for (let index = 0; index < older.length; index++) {
            const a = older[index];
            const b = newer[index];
            if (a === b) continue;
            if (a.length + b.length > 1024) {
                count++;
                continue;
            }
            const key = JSON.stringify([a, b]);
            if (!pairs.has(key)) {
                const template = a.startsWith('{{') && b.startsWith('{{') &&
                    a.endsWith('}}') && b.endsWith('}}');
                const fieldCount = template ? v2222CountTemplateFields(a, b, cfg) : null;
                const local = fieldCount?.count || v2233SourceTokens(a, b).length;
                if (pairs.size >= 1024) pairs.clear();
                pairs.set(key, local);
            }
            count += pairs.get(key);
        }
    }
    return count;
}

function v2233CountBounded(before, after, edits, cfg) {
    const focus = v2233CountFocus(before, after, edits);
    if (focus && edits.length <= V2233_COUNT_FOCUS_EDITS) {
        const local = { ...cfg, v2233ProjectionBudget: { remaining: 4 } };
        const identified = v2222TalkEndpointCount(focus.before, focus.after, local) ||
            v2222FinalSourceCount(focus.before, focus.after, local) ||
            v2222CitationEndpointCount(focus.before, focus.after, local);
        if (identified?.exact && identified.count > 0) return identified;
    }

    // Align syntax tokens across line breaks before classifying the
    // components. Formatting a long template can otherwise look like many
    // unrelated deletions and insertions to a line-aligned comparison.
    const size = before.length + after.length;
    if (size > 800000) return null;
    for (const source of [before, after]) {
        let references = 0;
        const tags = /<ref\b/gi;
        while (tags.test(source)) {
            if (++references > 1000) return null;
        }
    }
    const lexical = v2222FinalLexicalDiff(before, after);
    if (size * lexical.length > 90000000) {
        return { count: v2233CountReplacements(before, after, lexical, cfg),
            events: [], unit: 'retained-source-replacement' };
    }
    const counted = v2222EndpointCount(before, after, ['syntax'], { ...cfg, v2222FinalBodyCount: true }, lexical);
    const exact = v2222CountHeadingRemainder(before, after, counted);
    if (exact?.exact && exact.count > 0) return exact;

    // A few paired operations need to be compared as a whole, for example
    // replacing an alias inside a reference and moving it into a list.
    if (!focus && size <= 180000) {
        const identified = v2222FinalSourceCount(before, after, {
            ...cfg, v2233ProjectionBudget: { remaining: 4 }
        });
        if (identified?.exact && identified.count > 0) return identified;
    }
    const count = counted.events.length + v2233CountReplacements(before, after, counted.unresolved, cfg);
    return count ? { count, events: counted.events, unit: 'retained-source-component' } : null;
}

function v2233RetainedComponents(before, after, cfg) {
    if (before === after) return { count: 0, events: [], unit: 'retained-source-component' };
    const edits = v2233SourceDiff(before, after);
    const spaces = v2233CountWhitespace(before, edits);
    if (spaces !== null) return { count: spaces, events: [], unit: 'retained-whitespace-gap' };

    // The count is metadata. An unusual source shape must never delay or
    // discard a result the existing preservation checks already confirmed.
    try {
        const result = v2233CountBounded(before, after, edits, cfg);
        if (result) return result;
    } catch {
        // The already verified edit script remains sufficient to count.
    }
    return { count: v2233CountReplacements(before, after, edits, cfg), events: [], unit: 'retained-source-replacement' };
}

function v2233AttachAppliedCount(job, result) {
    const before = job.source;
    const after = result.text;
    if (typeof before !== 'string') return result;
    const retained = v2233RetainedComponents(before, after, job.options || {});
    const count = retained.count;
    result.retainedAdjustments = {
        schema: 1,
        sourceHash: v2233SourceHash(before),
        outputHash: v2233SourceHash(after),
        count,
        exact: true,
        pending: false,
        unit: retained.unit || 'retained-source-component',
        eventCount: count,
        events: retained.events.slice(0, 128).map((event, index) => ({
            id: String(event.id || index),
            kind: String(event.kind || 'syntax'),
            count: event.count ?? 1
        }))
    };
    return result;
}
