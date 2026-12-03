'use strict';

const assert = require('node:assert/strict');
const { minify_sync } = require('terser');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected a single runtime span: ' + before);
    return source.replace(before, () => after);
}

function inFunction(source, name, next, edit) {
    const start = source.indexOf('function ' + name + '(');
    const end = source.indexOf('function ' + next + '(', start + 1);
    assert(start >= 0 && end > start, name);
    return source.slice(0, start) + edit(source.slice(start, end)) + source.slice(end);
}

function compile(code) {
    return minify_sync(code, {
        compress: false, mangle: { keep_fnames: true }, keep_fnames: true,
        format: { comments: false, semicolons: true, quote_style: 1 },
    }).code;
}

const readers = String.raw`
const v2239TableReads = new Map();
const v2239ReferenceInventoryReads = new Map();
const v2239FinalRepairReads = new Map();
A.revisa239Tables = A.revisa239ReferenceInventory = A.revisa239FinalRepair = 0;

function v2239FreezeRead(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
        for (const child of Object.values(value)) v2239FreezeRead(child);
        Object.freeze(value);
    }
    return value;
}

function v2239CopyRead(value) {
    if (!value || typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.map(v2239CopyRead);
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, v2239CopyRead(child)]));
}

function v272LiteralTables(source, readonly = false) {
    const read = boundedMemo(v2239TableReads, 'revisa239Tables', 12582912, 12, source, 'literal-tables',
        () => v2239FreezeRead(v2239ReadLiteralTables(source)), v210Weight);
    return readonly ? read : v2239CopyRead(read);
}

function v2239CitationCells(source, table) {
    return boundedMemo(v2239TableReads, 'revisa239Tables', 12582912, 12, source, 'cells:' + table.start, () => {
        const model = v29TableModel(source, table);
        if (!model) return null;
        const cells = model.rows.flatMap((row, index) => row.cells.map((cell, column) => ({
            start: cell.attrsEnd === null ? cell.start : cell.attrsEnd + 1,
            end: row.cells[column + 1]?.start ?? model.rows[index + 1]?.start ?? table.closeStart,
        })));
        const ordered = cells.every((cell, index) => cell.start < cell.end &&
            (!index || cells[index - 1].end <= cell.start));
        return v2239FreezeRead({ cells, ordered });
    }, v210Weight);
}

function v2239CitationTableCell(source, tableStart, node) {
    const table = v272LiteralTables(source, true).tables.find(table =>
        table.start === tableStart && !table.nested && table.attrs.valid &&
        table.openEnd <= node.start && table.closeStart >= node.end);
    if (!table) return false;
    const model = v2239CitationCells(source, table);
    if (!model) return false;
    const { cells, ordered } = model;
    if (!ordered || node.end <= node.start) return cells.some(cell => cell.start <= node.start && node.end <= cell.end);
    let low = 0;
    let high = cells.length;
    while (low < high) {
        const middle = (low + high) >>> 1;
        if (cells[middle].start <= node.start) low = middle + 1;
        else high = middle;
    }
    return low > 0 && node.end <= cells[low - 1].end;
}

function v2217Previous_v219ReferenceIdentityQuarantine(source, cfg = {}, force = false) {
    // Only this inner reader is context-free. Keep the outer authored
    // anchor and partial-edit policies and their original cfg untouched.
    if (typeof source !== 'string' || source.length > 4194304 || !cfg ||
        !/<ref\b|<references\b|\{\{/i.test(source)) return v2239ReadReferenceIdentity(source, cfg, force);
    const descriptor = Object.getOwnPropertyDescriptor(cfg, 'contentModel');
    if (Object.getPrototypeOf(cfg) !== Object.prototype || descriptor && !Object.hasOwn(descriptor, 'value')) {
        return v2239ReadReferenceIdentity(source, cfg, force);
    }
    const contentModel = cfg.contentModel;
    if (contentModel && contentModel !== 'wikitext') return v2239ReadReferenceIdentity(source, cfg, force);
    const key = force ? 'forced' : 'normal';
    const read = boundedMemo(v2239ReferenceInventoryReads, 'revisa239ReferenceInventory', 12582912, 192,
        source, key, () => v2239FreezeRead(v2239ReadReferenceIdentity(source, cfg, force)), v210Weight);
    return v2239CopyRead(read);
}

function v2239ProjectionOptions(options) {
    const snapshot = V2239_AUDIT_OPTIONS(options).value;
    const context = pageContextOptions({ ...V2239_DEFAULT_OPTIONS, ...snapshot });
    if (snapshot.templatePageKind !== undefined && snapshot.templatePageKind !== context.templatePageKind) return snapshot;
    return { ...snapshot, templatePageKind: context.templatePageKind };
}

function v2239FinalRepairText(source, options) {
    if (typeof source !== 'string' || source.length < 8192 || options?.captureTrace) {
        return v221RepairPlan(source, options).text;
    }
    let key;
    try {
        key = V2239_AUDIT_OPTIONS(v2239ProjectionOptions(options)).key;
    } catch {
        return v221RepairPlan(source, options).text;
    }
    const plan = boundedMemo(v2239FinalRepairReads, 'revisa239FinalRepair', 12582912, 4, source, key,
        () => v222PreviousAuditRepairPlan(source, options), value => v210Weight(value) + key.length * 2);
    // Keep each caller registered with its own, live preservation context.
    V2239_REGISTER_PROJECTION(source, plan.text, options, V2239_PROJECTION_TOKEN);
    V2239_REGISTER_OPERATIONS(source, plan);
    return plan.text;
}
`;

const syntaxReaders = String.raw`
const v2239PartialSyntax = new Map();
A.revisa239PartialSyntax = 0;

function v2239QuoteTemplateView(source, ranges) {
    const view = v24SyntaxMaskRanges(source, ranges);
    const closers = new Set();
    const pieces = [];
    let cursor = 0;
    for (const range of ranges) {
        if (range.kind !== 'literal-closing-quote') continue;
        const at = range.end - 1;
        pieces.push(view.slice(cursor, at), '"');
        cursor = at + 1;
        closers.add(at);
    }
    return { view: pieces.length ? pieces.join('') + view.slice(cursor) : view, closers };
}

function v2239ImplicitHtmlClose(open, next, parent) {
    if (!open || next.typo || next.self || next.attrs.trim()) return false;
    if (open.name === 'li' && (parent?.name === 'ul' || parent?.name === 'ol')) {
        return next.close ? next.name === parent.name : next.name === 'li';
    }
    return open.name === 'p' && !next.close && next.name === 'p' &&
        (!parent || parent.name === 'div');
}

function v219BuildSyntaxContextIndex(source) {
    if (typeof source !== 'string' || source.length > 4194304) return null;
    const scan = v24SyntaxScan(source);
    if (scan.issues.length && (!/<ref\b/i.test(source) || scan.issues.some(issue =>
        issue.kind !== 'quotation' || issue.code !== 'syntax-opaque-unclosed'))) return null;
    const view = scan.issues.length ? v219StructuralReadView(source) : scan.contextView ?? scan.view;
    const braces = v215BraceStructure(view);
    if (braces.unclosed.length) return null;
    const opens = new Map(braces.nodes.map(node => [node.start, node]));
    const closes = new Map(braces.nodes.map(node => [node.end - node.size, node]));
    const events = [];
    const tokens = [];
    const budget = (source.length >= 8192 ? 25165824 : 4194304) - source.length * 2 - 288;
    let weight = 128;
    let templates = null, html = null, tables = null, links = null, external = null;
    const push = (head, value) => {
        weight += 72;
        return Object.freeze({ value, previous: head, depth: (head?.depth ?? 0) + 1 });
    };
    const token = (start, end) => {
        weight += 56;
        tokens.push(Object.freeze({ start, end }));
    };
    const remember = at => {
        weight += 96;
        if (weight > budget) return false;
        events.push(Object.freeze({ at, templates, html, tables, links, external }));
        return true;
    };
    if (!remember(0)) return null;
    const markers = /[<[\]{}|]/g;
    for (let cursor = 0; cursor < view.length;) {
        markers.lastIndex = cursor;
        const match = markers.exec(view);
        if (!match) break;
        const at = match.index;
        const tag = v24SyntaxTag(view, at);
        if (tag) {
            token(at, tag.end);
            if (!J.has(tag.name) && !tag.self) {
                if (v2239ImplicitHtmlClose(html?.value, tag, html?.previous?.value)) html = html.previous;
                if (!tag.close) {
                    weight += 152 + (tag.raw.length + tag.attrs.length) * 2;
                    html = push(html, Object.freeze({ ...tag, templateDepth: templates?.depth ?? 0,
                        tableDepth: tables?.depth ?? 0, linkDepth: (links?.depth ?? 0) + (external?.depth ?? 0) }));
                } else if (html?.value.name === tag.name && !tag.typo && !tag.attrs.trim()) html = html.previous;
                else return null;
                if (!remember(tag.end)) return null;
            } else if (weight > budget) return null;
            cursor = tag.end;
            continue;
        }
        const opening = opens.get(at);
        const closing = closes.get(at);
        const pair = view.slice(at, at + 2);
        let end = at + 1;
        let changed = true;
        if (opening) {
            weight += 48;
            templates = push(templates, Object.freeze({ start: opening.start, size: opening.size }));
            end = at + opening.size;
        } else if (closing) {
            if (templates?.value.start !== closing.start) return null;
            templates = templates.previous;
            end = at + closing.size;
        } else if (pair === '[[') {
            links = push(links, at);
            end = at + 2;
        } else if (pair === ']]') {
            if (!links) return null;
            links = links.previous;
            end = at + 2;
        } else if (view[at] === '[' && !links && /^(?:https?:|\/\/)/i.test(view.slice(at + 1, at + 10))) {
            external = push(external, at);
        } else if (view[at] === ']' && external) {
            external = external.previous;
        } else if ((pair === '{|' || pair === '|}') && /^[ \t]*$/.test(view.slice(view.lastIndexOf('\n', at - 1) + 1, at))) {
            if (pair === '{|') tables = push(tables, at);
            else {
                if (!tables) return null;
                tables = tables.previous;
            }
            end = at + 2;
            // The native shadow never rewrites the draft. Inside its source
            // template, retain the original partial-token lookup instead.
            if (source.startsWith('{{', at)) {
                const close = source.indexOf('}}', at + 2);
                if (close >= 0) end = close + 2;
            }
        } else changed = false;
        if (changed) {
            token(at, end);
            if (!remember(end)) return null;
        }
        cursor = end;
    }
    if (templates || html || tables || links || external) return null;
    return Object.freeze({ events: Object.freeze(events), tokens: Object.freeze(tokens), weight,
        sourceHash: v24SyntaxHash(source), complete: true });
}

function v2239MaterializeStack(frame) {
    const value = Array(frame?.depth ?? 0);
    for (let index = value.length - 1; frame; frame = frame.previous, index--) {
        value[index] = typeof frame.value === 'object' ? { ...frame.value } : frame.value;
    }
    return value;
}

function v2239LowerBound(rows, key, at, inclusive = false) {
    let low = 0;
    let high = rows.length;
    while (low < high) {
        const middle = (low + high) >>> 1;
        const position = rows[middle][key];
        if (position < at || inclusive && position === at) low = middle + 1;
        else high = middle;
    }
    return low;
}

function v2239SyntaxContextAt(index, at) {
    const token = index.tokens[v2239LowerBound(index.tokens, 'start', at) - 1];
    if (token?.end > at) return null;
    const state = index.events[v2239LowerBound(index.events, 'at', at, true) - 1];
    return state ? {
        templates: v2239MaterializeStack(state.templates), html: v2239MaterializeStack(state.html),
        tables: v2239MaterializeStack(state.tables), links: v2239MaterializeStack(state.links),
        external: v2239MaterializeStack(state.external),
    } : null;
}

function v219IndexedSyntaxContext(source, at) {
    if (!Number.isInteger(at) || at < 0 || at > source.length) return null;
    const index = v219SyntaxContextIndex(source);
    return index ? v2239SyntaxContextAt(index, at) : null;
}

function v2239ProvedPrefixContext(source, at) {
    if (v219SyntaxContextIndex(source)) return null;
    const prefix = boundedMemo(v2239PartialSyntax, 'revisa239PartialSyntax', 12582912, 6, source, 'prefix', () => {
        const scan = v24SyntaxScan(source);
        // A context proof for a complete, known prefix stays separate from
        // proof that the page is complete. A malformed suffix stays opaque.
        const limit = Math.min(scan.issues[0]?.start ?? source.length, Math.floor(source.length * 0.4));
        const end = scan.boundaries.findLast(end => end <= limit &&
            !scan.shield.ranges.some(range => range.start < end && end < range.end));
        if (!end || end < 8192) return null;
        const index = v219BuildSyntaxContextIndex(source.slice(0, end));
        return index && index.weight + source.length * 2 + 256 <= 12582912 ? Object.freeze({ index, end }) : null;
    }, row => row ? row.index.weight + 64 : 32);
    return prefix && at <= prefix.end ? v2239SyntaxContextAt(prefix.index, at) : null;
}
`;

function patchSyntax(source) {
    const tagScan = body => body.replace(/(if\(!J\.has\((\w+)\.name\)&&!\2\.self\)\{)(if\(!\2\.close\))/, (_, start, tag, next) =>
        start + 'if(v2239ImplicitHtmlClose(s.at(-1),' + tag + ',s.at(-2)))s.pop();' + next);
    source = inFunction(source, 'v2217Previous_v24SyntaxScan', 'v2231ReadPrefixContext', body => {
        const patched = tagScan(body);
        assert.notEqual(patched, body);
        return patched;
    });
    source = inFunction(source, 'v261SyntaxDiagnosticTagView', 'v2217Previous_v24SyntaxScan', body =>
        replaceOnce(body, 'if(J.has(n.name)||n.self)continue;if(!n.close)',
            'if(J.has(n.name)||n.self)continue;if(v2239ImplicitHtmlClose(a.at(-1),n,a.at(-2)))a.pop();if(!n.close)'));
    source = inFunction(source, 'v219LegacySyntaxProtected', 'v24SyntaxParts', body => {
        body = replaceOnce(body, "if(U.has(e)){", String.raw`if(i.end-i.start===6&&r.slice(i.start,i.end)==="{{'\"}}"&&a.nodes.includes(i)){t.push({start:i.start,end:i.end,kind:'literal-closing-quote'});continue}if(U.has(e)){`);
        body = replaceOnce(body, 'r=v24SyntaxMaskRanges(e,t);const i=v262SyntaxQuotationScopes(r);',
            'const v2239Quotes=v2239QuoteTemplateView(e,t);r=v2239Quotes.view;const i=v262SyntaxQuotationScopes(r);');
        return replaceOnce(body, 'if(u){const o=i.attributes.get(a);',
            'if(u){if(v2239Quotes.closers.has(a)){a++;continue}const o=i.attributes.get(a);');
    });
    source = replaceOnce(source, '{...r,view:a.view,shield:a}:r', '{...r,contextView:r.view,view:a.view,shield:a}:r');
    source = replaceOnce(source, 'e.length*4+(i.tokens?.length||0)*192',
        'e.length*4+(i.contextView?.length??0)*2+(i.tokens?.length||0)*192');
    source = inFunction(source, 'v219BuildSyntaxContextIndex', 'v219SyntaxContextIndex', () => compile(syntaxReaders));
    const lookup = [...source.matchAll(/function v219IndexedSyntaxContext\(/g)];
    assert.equal(lookup.length, 2, 'Expected the old and new index lookup declarations');
    const lookupTail = 'external:i.external.slice()}}';
    const lookupEnd = source.indexOf(lookupTail, lookup[1].index);
    assert(lookupEnd > lookup[1].index, 'Expected the end of the original syntax lookup');
    source = source.slice(0, lookup[1].index) + source.slice(lookupEnd + lookupTail.length);
    return replaceOnce(source, 'return v2231ReadPrefixContext(e,t);const r=boundedMemo(',
        'return v2231ReadPrefixContext(e,t);const v2239Prefix=v2239ProvedPrefixContext(e,t);if(v2239Prefix)return v2239Prefix;const r=boundedMemo(');
}

function patchCore(source) {
    const projectionKey = source.match(/function v2217ProjectionKey\(e,t\)\{try\{return (\w+)\(t\)\.key\+/);
    const repairPlan = source.match(/function v221RepairPlan\(e,t=\{\}\)\{const n=v222PreviousAuditRepairPlan\(e,t\);(\w+)\(e,n\.text,t,(\w+)\);(\w+)\(e,n\);return n\}/);
    const defaultOptions = source.match(/function v222PreviousAuditRepairPlan\(e,t=\{\}\)\{const cfg=pageContextOptions\(\{\.\.\.(\w+),\.\.\.t\}\)/);
    assert(projectionKey && repairPlan && defaultOptions, 'Expected runtime aliases for existing preservation readers');
    const aliases = {
        V2239_AUDIT_OPTIONS: projectionKey[1],
        V2239_DEFAULT_OPTIONS: defaultOptions[1],
        V2239_REGISTER_PROJECTION: repairPlan[1],
        V2239_PROJECTION_TOKEN: repairPlan[2],
        V2239_REGISTER_OPERATIONS: repairPlan[3],
    };
    source = replaceOnce(source, 'function v272LiteralTables(e){',
        compile(readers.replace(/V2239_[A-Z_]+/g, name => aliases[name])) + 'function v2239ReadLiteralTables(e){');
    source = replaceOnce(source, 'function v2217Previous_v219ReferenceIdentityQuarantine(e,cfg={},t=false){',
        'function v2239ReadReferenceIdentity(e,cfg={},t=false){');
    source = inFunction(source, 'v2239ReadReferenceIdentity', 'v219UncertainReferenceRanges',
        body => replaceOnce(body, 'v219NativeReferenceObserver(e)', 'v219NativeReferenceObserver(e,true)'));
    source = replaceOnce(source, 'const a=v24SyntaxContext(t,n.start),i=e.slice(0,n.start);',
        'const a=v24SyntaxContext(t,n.start);');
    source = replaceOnce(source, "||i.lastIndexOf('<')>i.lastIndexOf('>'))return false;if(a.html.length)",
        "||n.start>0&&e.lastIndexOf('<',n.start-1)>e.lastIndexOf('>',n.start-1))return false;if(a.html.length)");
    const scanCell = /if\(a\.tables\.length\)\{if\(a\.tables\.length!==1\)return false;const t=v272LiteralTables\(e\)\.tables\.find\([\s\S]*?if\(!i\)return false\}return true}/;
    const originalCellReader = source.match(scanCell);
    assert(originalCellReader, 'Citation cell admission must use the bounded table reader');
    source = replaceOnce(source, originalCellReader[0],
        'return !a.tables.length||a.tables.length===1&&v2239CitationTableCell(e,a.tables[0],n)}');
    source = inFunction(source, 'v2217DelimiterProfile', 'v2217DelimiterContext', body => {
        body = replaceOnce(body, '||!v215LiteralTemplateIdentity(e))', ')');
        return replaceOnce(body, 'return null;const r=v24SyntaxTemplateProfile',
            'return null;if(!v215LiteralTemplateIdentity(e))return null;const r=v24SyntaxTemplateProfile');
    });
    const colorRows = String.raw`for(const e of t.matchAll(/^[ \t]*\|(?:-)?[^\r\n]*/gm)){const n=/^[ \t]*\|(-?)/.exec(e[0]),r=v24SyntaxContext(t,e.index);`;
    source = replaceOnce(source, colorRows, colorRows.replace('{const', "{if(!e[0].includes('#'))continue;const"));
    source = replaceOnce(source, projectionKey[0],
        projectionKey[0].replace(projectionKey[1] + '(t)', projectionKey[1] + '(v2239ProjectionOptions(t))'));
    source = replaceOnce(source, 'const r=e===t?e:v221RepairPlan(e,n).text;return[...v221BaselinePreservationAudit',
        'const r=e===t?e:v2239FinalRepairText(e,n);return[...v221BaselinePreservationAudit');
    source = replaceOnce(source, 'v221BaselineSafeComposition(v221RepairPlan(e,n).text,t,n)',
        'v221BaselineSafeComposition(v2239FinalRepairText(e,n),t,n)');
    return patchSyntax(source);
}

function patchFactory(source) {
    source = replaceOnce(source, 'for(const t of Hn(e).tables)if(!t.nested&&t.attrs?.valid&&t.end<=r)',
        'for(const t of Hn(e,true).tables)if(!t.nested&&t.attrs?.valid&&t.end<=r)');
    return replaceOnce(source,
        'function v2222ReferenceDeadLinkPlan(e,cfg={}){const t=[];if(!v2221ReferenceScope(e,cfg)||cfg.citations===false)',
        'function v2222ReferenceDeadLinkPlan(e,cfg={}){const t=[];if(!/ligação inac?tiva/i.test(e)||!v2221ReferenceScope(e,cfg)||cfg.citations===false)');
}

module.exports = { patchCore, patchFactory };
