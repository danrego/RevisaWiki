'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, anchor, replacement) {
    const start = source.indexOf(anchor);
    assert(start >= 0 && source.indexOf(anchor, start + anchor.length) < 0,
        'Expected one syntax patch anchor: ' + anchor.slice(0, 110));
    return source.slice(0, start) + replacement + source.slice(start + anchor.length);
}

function within(source, name, change) {
    const start = source.indexOf('function ' + name + '(');
    assert(start >= 0, 'Missing syntax reader ' + name);
    const end = source.indexOf('function ', start + name.length + 10);
    assert(end > start, name);
    return source.slice(0, start) + change(source.slice(start, end)) + source.slice(end);
}

// Each admitted spelling was expanded to an opening table delimiter on ptwiki.
// The shadow is a reader input only. The authored invocation remains untouched.
function v26NativeTableOpen(name, parts) {
    if (name === 'twolegstart') return parts.length === 1;
    return name === 'lista de asteroides/topo' &&
        (parts.length === 1 || parts.length === 2 && /^[ \t]*top-link[ \t]*=[ \t]*no[ \t]*$/.test(parts[1]));
}

function v26QuoteScopes(text, scopes, nodes) {
    const owner = [];
    if (text.includes('[[') && /["“«„]/.test(text)) {
        for (const link of e.editorialWikiLinkRanges(text)) {
            if (link.end - link.start > 2000) continue;
            if (text.slice(link.end - 2, link.end) !== ']]') continue;
            const raw = text.slice(link.start + 2, link.end - 2);
            if (!/^[^|{}<>\[\]\r\n]+\|[^\[\]\r\n]*["“«„]/.test(raw)) continue;
            owner.push({ start: link.start + 2, end: link.end - 2, openingStart: link.start });
        }
    }
    if (/\bps[ \t]*=[^\r\n]*["“«„]/i.test(text)) for (const node of nodes) {
        const head = text.slice(node.start + 2, Math.min(node.start + 40, node.end - 2));
        if (!/^\s*(?:sfn|harvnb|Harv|Cite-Footnote)\s*\|/i.test(head)) continue;
        const raw = text.slice(node.start + 2, node.end - 2);
        const fields = e.v24SyntaxParts(raw);
        if (!fields) continue;
        for (const field of fields.slice(1)) {
            if (!/^\s*ps\s*=.*["“«„]/i.test(field.text)) continue;
            const start = node.start + 2 + field.start + field.text.indexOf('=') + 1;
            owner.push({ start, end: node.start + 2 + field.end, openingStart: node.start });
        }
    }
    scopes.literalQuoteOwners = owner.sort((a, b) => a.start - b.start);
    scopes.indentedTableTemplateLines = v26IndentedTableTemplates(text, scopes.templateRanges, nodes);
    const blocks = [];
    const wiki = /^(?:={2,6}(?![=])[^\r\n]+?={2,6}[ \t]*\r?$|\[\[(?:Ficheiro|Imagem|Arquivo|File|Image)[ \t]*:|<gallery(?:[ \t>]|$))/gmi;
    for (const match of text.matchAll(wiki)) blocks.push(match.index);
    scopes.blockStarts = blocks;
    return scopes;
}

function v26IndentedTableTemplates(source, templateRanges, nodes) {
    const qualified = new Set();
    if (!/^[ \t]+\|(?![|+}-])[^{}\r\n]*\{\{[^{}\r\n]+$/m.test(source)) return qualified;
    const byStart = new Map(nodes.filter(node => node.size === 2).map(node => [node.start, node]));
    const stack = [];
    for (const match of source.matchAll(/^([ \t]*)(\{\||\|\}|\|(?![|+}-]))([^\r\n]*)/gm)) {
        const at = match.index + match[1].length;
        if (templateRanges[v26NextSyntaxPosition(templateRanges, at, range => range.start) - 1]?.end > at) continue;
        if (match[2] === '{|') stack.push([]);
        else if (match[2] === '|}') {
            for (const start of stack.pop() || []) qualified.add(start);
        } else if (stack.length && match[1]) {
            const suffix = /^(?:[^{}|<>]+\|)?[ \t]*(\{\{[^}\r\n|]+)[ \t]*$/.exec(match[3]);
            if (!suffix) continue;
            const opening = at + 1 + match[3].indexOf('{{');
            const node = byStart.get(opening);
            if (node && node.end > match.index + match[0].length && /\r?\n[ \t]*\|/.test(source.slice(opening, node.end))) {
                stack.at(-1).push(match.index);
            }
        }
    }
    return qualified;
}

function v26NextSyntaxPosition(positions, at, value = x => x) {
    let low = 0;
    let high = positions.length;
    while (low < high) {
        const middle = (low + high) >>> 1;
        if (value(positions[middle]) <= at) low = middle + 1;
        else high = middle;
    }
    return low;
}

function v26QuoteLimit(text, at, scopes) {
    const owner = scopes.literalQuoteOwners[v26NextSyntaxPosition(scopes.literalQuoteOwners, at, x => x.start) - 1];
    if (owner && at < owner.end) {
        const protectedOwner = scopes.protected[v26NextSyntaxPosition(scopes.protected, owner.openingStart, x => x.start) - 1];
        if (!protectedOwner || owner.openingStart >= protectedOwner.end) return owner.end;
    }
    // A literal inch mark following a numeric measurement cannot open a quote.
    if (text[at] === '"' && /[0-9½¼¾]/.test(text[at - 1] || '') && /^(?:[ \t.,;:)\]}]|$)/.test(text.slice(at + 1, at + 2))) {
        return at + 1;
    }
    if (scopes.templateRanges[v26NextSyntaxPosition(scopes.templateRanges, at, x => x.start) - 1]?.end > at) return null;
    const first = scopes.blockStarts[v26NextSyntaxPosition(scopes.blockStarts, at)];
    if (first === undefined) return null;
    const line = text.lastIndexOf('\n', at - 1) + 1;
    const left = text.slice(line, at);
    if (!left.trim() || /(?:exemplo|sintaxe|wikitext|<code\b|\{\{\s*exemplo\b)/i.test(left)) return null;
    // Keep conventional multi-line prose quotations. The boundary applies
    // only when an actual wiki block follows a distinct paragraph.
    const newline = text.indexOf('\n', at + 1);
    if (newline < 0 || newline > first || !/^\n[ \t\r]*\n/.test(text.slice(newline, newline + 64))) return null;
    // Let the original quote reader evaluate any closer before the next block.
    // In particular, only it knows to step past quotes in inline Cite markup.
    const closes = scopes.closers[{ '"': '"', '“': '”', '«': '»', '„': '“' }[text[at]]] || [];
    if (closes[v26NextSyntaxPosition(closes, at)] < first) return null;
    return newline;
}

function v26MalformedGallery(source, at) {
    if (!/^<gallery\b/i.test(source.slice(at, at + 9))) return null;
    if (source.slice(source.lastIndexOf('\n', at - 1) + 1, at).trim()) return null;
    const match = /^<gallery[ \t]+mode[ \t]*=[ \t]*"(?:packed(?:-hover|-overlay)?|traditional|nolines|slideshow)>[ \t]*\r?\n/i.exec(source.slice(at, at + 120));
    if (!match) return null;
    const delimiter = at + match[0].indexOf('>');
    const end = delimiter + 1;
    const close = /^[ \t]*<\/gallery[ \t]*>[ \t]*\r?$/gim;
    close.lastIndex = end;
    const closing = close.exec(source);
    if (!closing || closing.index - end > 120000) return null;
    const body = source.slice(at + match[0].length, closing.index).split(/\r?\n/).filter(line => line.trim());
    if (!body.length || !body.every(line => /^[ \t]*(?:(?:Ficheiro|Arquivo|Imagem|File|Image):[ \t]*)?[^|<>[\]{}]+\.(?:jpe?g|png|webp|gif|svg|tiff?|bmp|pdf)(?=[ \t]*(?:\||$))[^\r\n]*$/i.test(line) &&
        !/<\/?gallery\b/i.test(line))) return null;
    return { start: at, end, name: 'gallery', close: false, self: false, typo: false, delimiter };
}

function v26HasOverlappingRange(ranges, start, end) {
    let index = v26NextSyntaxPosition(ranges, start, range => range.start) - 1;
    if (ranges[index]?.end > start) return true;
    return ranges[index + 1]?.start < end;
}

function v26Bounds(scan, source) {
    const ranges = scan.shield.ranges.slice().sort((a, b) => a.start - b.start || b.end - a.end);
    const merged = [];
    for (const range of ranges) {
        const last = merged.at(-1);
        if (last && last.end > range.start) last.end = Math.max(last.end, range.end);
        else merged.push({ start: range.start, end: range.end });
    }
    const nodes = e.v24SyntaxTemplates(scan.view);
    const templateRanges = nodes.nodes.filter(node => node.depth === 0)
        .concat(nodes.unclosed.filter(node => node.depth === 0).map(node => ({ ...node, end: source.length })))
        .sort((a, b) => a.start - b.start);
    return {
        templateRanges,
        visible: (start, end) => !v26HasOverlappingRange(merged, start, end),
        topLevel: at => !v26HasOverlappingRange(templateRanges, at, at + 1)
    };
}

function v26RepairCss(raw) {
    if (!raw.trim()) return true;
    const properties = new Set(['text-align', 'height', 'width', 'min-width', 'max-width', 'font-size',
        'background', 'background-color', 'color', 'vertical-align']);
    return raw.split(';').every(part => {
        if (!part.trim()) return true;
        const row = /^[ \t]*([a-z-]+)[ \t]*:[ \t]*(#[0-9a-f]{3,8}|\d+(?:\.\d+)?(?:px|em|rem|ex|%)?|[a-z][a-z-]*)[ \t]*$/i.exec(part);
        return !!row && properties.has(row[1].toLowerCase());
    });
}

function v26TableRowEdits(source, scan, bounds, add, cfg) {
    if (cfg.automaticTableRepairs === false || !/\{\||\|\}/.test(source)) return;
    const context = scan.contextView || scan.view;
    const tokens = [];
    for (const match of context.matchAll(/^[ \t]*(\{\||\|\}|\|[-+]?|!)[^\r\n]*/gm)) {
        const at = match.index + match[0].indexOf(match[1]);
        // A verified template opener exists only in the reader's shadow.
        if (source.slice(at, at + 2) === '{{' || bounds.topLevel(at)) tokens.push({ at, mark: match[1], length: match[0].length - (at - match.index) });
    }
    const stack = [];
    for (const { at, mark, length } of tokens) {
        const line = source.slice(at, at + length);
        if (mark === '{|') stack.push(at);
        if (!stack.length) continue;
        if (mark === '|}') {
            // A fully marked paragraph label stranded on a delimiter line.
            const label = /^\|\}('''[^'\r\n]{2,90}'''[ \t]*)$/.exec(line);
            if (label && bounds.visible(at, at + 2)) {
                add(at + 2, at + 2, source.includes('\r\n') ? '\r\n' : '\n',
                    'syntaxTableClosers', 'standalone table close followed only by a formatted label');
            }
            stack.pop();
            continue;
        }
        const style = /^(?:\{\||\|-|[!|])[ \t]*style[ \t]*=[ \t]*"([^|"\r\n<>]*?)(”|(?=\|(?!\|))|$)/i.exec(line);
        if (!style || !v26RepairCss(style[1])) continue;
        const after = line.slice(style[0].length);
        if (!['{|', '|-'].includes(mark) && !/^\|(?!\|)/.test(after)) continue;
        if (!['{|', '|-'].includes(mark) && !after.slice(1).trim() && !style[1].trim()) continue;
        if (['{|', '|-'].includes(mark) && after.trim()) continue;
        const quoteAt = at + style[0].indexOf('"');
        if (!bounds.visible(at, quoteAt + 1) || after.includes('"')) continue;
        const end = at + style[0].length;
        add(end - style[2].length, end, '"', 'syntaxFormattingClosers',
            'one literal CSS attribute bounded by its physical table row');
    }
    if (cfg.sectionOnly || scan.tables.length !== 1) return;
    const opening = scan.tables[0];
    const left = source.slice(0, opening);
    const heading = [...left.matchAll(/^(={2,6})[ \t]*[^=\r\n]+?[ \t]*\1[ \t]*\r?$/gm)].at(-1);
    if (!heading) return;
    const sections = /^(={2,6})[ \t]*(?:Temporadas|Ver também|Notas|Referências|Notas e referências|Ligações externas)[ \t]*\1[ \t]*\r?$/gmi;
    sections.lastIndex = opening + 2;
    const next = sections.exec(source);
    if (!next || next[1].length > heading[1].length || !bounds.visible(next.index, next.index + next[0].length)) return;
    const between = source.slice(opening, next.index);
    if (!/^\{\|[ \t]+class[ \t]*=[ \t]*["']?wikitable\b/i.test(between) ||
        !/\r?\n[ \t]*\r?\n[ \t\r\n]*$/.test(between) ||
        /^\{\|/gm.test(between.slice(2)) || /\r?\n={2,6}[^=\r\n]+={2,6}/.test(between)) return;
    const lines = between.trimEnd().split(/\r?\n/);
    const last = lines.at(-1);
    if (!(last === '|-' || /^[!|](?!\})[^\r\n]+$/.test(last)) ||
        !lines.slice(1).every(line => !line.trim() || /^[!|]/.test(line)) ||
        lines.filter(line => /^\|-$/.test(line)).length < 2 ||
        !lines.some(line => /^!/.test(line))) return;
    add(next.index, next.index, '|}' + (source.includes('\r\n') ? '\r\n\r\n' : '\n\n'),
        'syntaxTableClosers', 'one visually delimited grid before an independent section');
}

function v26TableFormattingEdits(source, scan, bounds, add, cfg) {
    if (cfg.automaticTableRepairs === false) return;
    const openings = scan.issues.filter(issue => issue.code === 'syntax-unclosed-tag' &&
        /^<(?:center|small|big)>$/i.test(source.slice(issue.start, issue.end)));
    if (!openings.length) return;
    const tables = e.v272LiteralTables(source).tables.filter(table => !table.nested);
    for (const issue of openings) {
        const table = tables.find(table => table.openEnd <= issue.start && issue.end < table.closeStart);
        if (!table || !bounds.visible(issue.start, issue.end) || !bounds.topLevel(issue.start)) continue;
        const start = source.lastIndexOf('\n', issue.start - 1) + 1;
        const lineEnd = source.indexOf('\n', issue.end);
        const before = source.slice(start, issue.start);
        const token = source.slice(issue.start, issue.end);
        if (lineEnd < 0) continue;
        const marker = /^([ \t]*)(?:\|[-}]|[!|](?![!|+]))/.exec(source.slice(lineEnd + 1, lineEnd + 32));
        if (!marker) continue;
        const next = lineEnd + 1 + marker[1].length;
        if (!bounds.topLevel(next) || !bounds.visible(next, next + 1)) continue;
        const after = source.slice(issue.end, lineEnd).trimEnd();
        if (!before.trim() && token === '<small>' && !after && start > table.openEnd &&
            /^[ \t]*\|[^{}<>\r\n|]+\|[ \t]*\r?$/.test(source.slice(source.lastIndexOf('\n', start - 2) + 1, start - 1))) {
            add(start - 1, issue.end, source.slice(start - 1, issue.start), 'syntaxTagTypos',
                'empty tag stranded on its own line in an otherwise empty native table cell');
            continue;
        }
        if (!/^\s*[|!](?![|!+}-])(?:[^{}<>\r\n]+\|)?[ \t]*$/.test(before)) continue;
        if (!after || /\|\||!!/.test(after) || /[<>]/.test(after.replace(/<br[ \t]*\/?[ \t]*>|<ref[ \t]+name[ \t]*=[ \t]*(?:"[\w .:-]+"|'[\w .:-]+')[ \t]*\/>/gi, ''))) continue;
        const at = issue.end + after.length;
        add(at, at, '</' + token.slice(1).toLowerCase(), 'syntaxFormattingClosers',
            'one simple formatting tag enclosed by explicit native table-cell boundaries');
    }
}

function v26FieldFormattingEdits(source, scan, bounds, add) {
    for (const issue of scan.issues) {
        if (!['syntax-unclosed-tag', 'syntax-stray-tag'].includes(issue.code) || !bounds.visible(issue.start, issue.end)) continue;
        const owner = bounds.templateRanges[v26NextSyntaxPosition(bounds.templateRanges, issue.start, range => range.start) - 1];
        if (!owner || issue.end >= owner.end - 2 || source.slice(owner.end - 2, owner.end) !== '}}') continue;
        const raw = source.slice(owner.start + 2, owner.end - 2);
        if (!/^\s*(?:Info\/Universidade(?: do Brasil)?|Info\/País|Crescimento populacional do Censo do Brasil)\s*\|/i.test(raw)) continue;
        const fields = e.v24SyntaxParts(raw);
        if (!fields) continue;
        const type = fields[0].text.trim().toLowerCase();
        for (const field of fields.slice(1)) {
            const start = owner.start + 2 + field.start;
            const end = owner.start + 2 + field.end;
            if (start > issue.start || issue.end > end) continue;
            const equal = field.text.indexOf('=');
            if (equal < 0 || start + equal >= issue.start) break;
            const key = field.text.slice(0, equal).trim().toLowerCase();
            const value = field.text.slice(equal + 1).trim();
            const token = source.slice(issue.start, issue.end);
            const tail = source.slice(issue.end, end).trimEnd();
            if (type === 'info/universidade' && ['estudantes', 'igc'].includes(key) && token === '<small>' &&
                /^\([^<>()\r\n]+\)<ref\b[^\r\n]*$/i.test(tail)) {
                const at = issue.end + tail.length;
                add(at, at, '</small>', 'syntaxFormattingClosers', 'formatting confined to a measured university infobox field');
            } else if (type === 'info/universidade do brasil' && key === 'lema' && token === '</i>' &&
                /^<\/i>''[^'<>\r\n]+''$/.test(value)) {
                add(issue.start, issue.end + 2, "''", 'syntaxTagTypos', 'orphan closing tag before an already delimited motto');
            } else if (type === 'info/universidade do brasil' && key === 'fundacao' && token === '<small>' && !tail &&
                /^\{\{dtlink\|[\d|]+idade\}\}[ \t]+<small>$/i.test(value)) {
                add(issue.start - 1, issue.end, source[issue.start - 1], 'syntaxTagTypos', 'empty opening tag after a standalone university foundation date');
            } else if (type === 'info/país' && key === 'hino' && token === '</div>' &&
                /<center>\[\[(?:File|Ficheiro|Arquivo|Imagem|Image):[^\[\]|{}<>]+\.ogg\]\]<\/div><center>$/i.test(value)) {
                add(issue.start, issue.end + '<center>'.length, '</center>', 'syntaxFormattingClosers',
                    'a single stand-alone audio link in the verified country anthem field');
            } else if (type === 'crescimento populacional do censo do brasil' && key === 'rodape' && token === '<div class="center">' &&
                value.startsWith(token) && /<\/ref>$/.test(tail) && !/<\/?div\b/i.test(tail) && !/[\r\n]/.test(tail)) {
                const at = issue.end + tail.length;
                add(at, at, '</div>', 'syntaxFormattingClosers', 'a single footer wrapper wholly contained in the population table field');
            }
            break;
        }
    }
}

function v26ReferenceDotEdits(source, cfg, scan, proof) {
    const edits = [];
    if (cfg.references === false || !/<ref\./i.test(source) || !e.v24SyntaxScope(cfg)) return edits;
    const refs = e.v24SyntaxReferences(source);
    if (refs.unclosed.length || refs.empties.length) return edits;
    const bounds = v26Bounds(scan(source), source);
    for (const match of source.matchAll(/<ref\.[ \t]+(name[ \t]*=[ \t]*(?:"[^"{}<>\[\]|\r\n]+"|'[^'{}<>\[\]|\r\n]+'|[A-Za-z0-9_:-]+))[ \t]*\/>/gi)) {
        const at = match.index;
        const end = at + match[0].length;
        const attrs = e.v24SyntaxAttrs(' ' + match[1]);
        if (!attrs?.name || !bounds.visible(at, at + 5) || !bounds.topLevel(at) ||
            refs.refs.some(ref => ref.start < at && at < ref.end)) continue;
        const definitions = refs.refs.filter(ref => ref.attrs?.name === attrs.name && !ref.group && ref.body?.trim() && ref.valid);
        if (definitions.length !== 1) continue;
        const ruleId = 'syntaxTagTypos';
        edits.push({ start: at, end, text: source.slice(at, at + 4) + source.slice(at + 5, end), ruleId,
            proof: proof(ruleId, ['local self-closing typo with an existing unique definition in the same group']) });
    }
    return edits;
}

function v26TableFormattingBaseline(plan) {
    const repair = plan.legacy;
    if (plan.text === plan.source || !repair.edits.length || repair.unresolved.length || plan.heading.edits.length) return null;
    if (plan.safe.steps.some(step => step.name !== 'v210-table-syntax' || step.edits.some(edit =>
        edit.ruleIds?.length !== 1 || edit.ruleIds[0] !== 'tableEmptyRowMarkers'))) return null;
    const conditions = [
        'empty tag stranded on its own line in an otherwise empty native table cell',
        'one simple formatting tag enclosed by explicit native table-cell boundaries'
    ];
    return repair.edits.every(edit => edit.proof.rules.length === 1 && edit.proof.rules[0].conditions.length === 1 &&
        conditions.includes(edit.proof.rules[0].conditions[0])) ? plan.text : null;
}

function v26SyntaxEdits(source, scan, cfg, proof) {
    const edits = [];
    const add = (start, end, text, ruleId, condition) =>
        edits.push({ start, end, text, ruleId, proof: proof(ruleId, [condition]) });
    if (!/<(?:gallery|center|small|div|big)\b|<\/(?:i|sub)\b|\{\||\|\}/i.test(source)) return edits;
    const bounds = v26Bounds(scan, source);

    for (const range of scan.shield.ranges) {
        if (range.kind !== 'gallery') continue;
        const tag = v26MalformedGallery(source, range.start);
        if (tag && !cfg.sectionOnly && bounds.topLevel(tag.start)) {
            add(tag.delimiter, tag.delimiter, '"', 'syntaxFormattingClosers',
                'known gallery mode in a standalone balanced gallery');
        }
    }

    v26TableRowEdits(source, scan, bounds, add, cfg);
    v26TableFormattingEdits(source, scan, bounds, add, cfg);
    if (!cfg.sectionOnly) v26FieldFormattingEdits(source, scan, bounds, add);

    if (/<center>/i.test(source)) for (const link of e.editorialWikiLinkRanges(scan.view)) {
        const raw = source.slice(link.start, link.end);
        if (!/^\[\[(?:Ficheiro|Arquivo|Imagem|File|Image)[ \t]*:/i.test(raw) || !raw.endsWith(']]') ||
            /[\r\n]/.test(raw) || !bounds.visible(link.start, link.end)) continue;
        const parts = e.v24SyntaxParts(raw.slice(2, -2));
        const caption = parts?.at(-1);
        if (!caption || parts.length < 2 || !/^(?!\s*[\w-]+\s*=)[^<>]*<center>[^<>]*\S[^<>]*$/i.test(caption.text) ||
            (raw.match(/[<>]/g) || []).length !== 2) continue;
        add(link.end - 2, link.end - 2, '</center>', 'syntaxFormattingClosers',
            'one open presentation tag wholly inside a complete image caption');
    }

    for (const issue of scan.issues) {
        if (issue.code !== 'syntax-stray-tag' || !bounds.topLevel(issue.start)) continue;
        const tail = source.slice(issue.start, issue.start + 80);
        const close = /^<\/sub[ \t]*>(?=[.!?)]?[ \t]*<ref\b)/i.exec(tail);
        const previous = source[issue.start - 1] || '';
        if (!close || !/[\p{L}\p{N}.!?)]/u.test(previous) || !bounds.visible(issue.start - 1, issue.start + close[0].length)) continue;
        add(issue.start - 1, issue.start + close[0].length, previous, 'syntaxTagTypos',
            'orphan formatting close before a reference, with unchanged punctuation');
    }
    return edits;
}

function patchFactory(source) {
    source = within(source, 'v222StructurePercentLinkEdits', body => {
        const ownership = 'if(!v222StructurePlainOwner(a,o.start,o.end,{link:true}))continue;';
        return replaceOnce(replaceOnce(body, ownership, ''), 'if(!d)continue;t.push(', 'if(!d)continue;' + ownership + 't.push(');
    });
    const functions = [v26NativeTableOpen, v26QuoteScopes, v26IndentedTableTemplates, v26NextSyntaxPosition, v26QuoteLimit,
        v26MalformedGallery, v26HasOverlappingRange, v26Bounds, v26RepairCss, v26TableRowEdits,
        v26TableFormattingEdits, v26FieldFormattingEdits, v26ReferenceDotEdits, v26TableFormattingBaseline, v26SyntaxEdits];
    return replaceOnce(source, 'return Rr}', functions.map(fn => fn.toString()).join('\n') +
        '\nObject.assign(Rr,{v26NativeTableOpen,v26QuoteScopes,v26QuoteLimit,v26MalformedGallery,v26SyntaxEdits,v26ReferenceDotEdits,v26TableFormattingBaseline});return Rr}');
}

function patchCore(source, { complete = false } = {}) {
    const rules = complete ? 'ya' : 'Ya';
    source = within(source, 'v2217NativeTableShadow', body => {
        body = replaceOnce(body, 'Começa caixa|S-start|S-end|Fim|Election box begin no change',
            String.raw`Começa caixa|S-start|S-end|Fim|Election box begin no change|Lista[ _]de[ _]asteroides\/topo|TwoLegStart|TwoLegEnd`);
        body = body.replace(/(i===["']election box begin no change["'])/, '$1||' + rules + '.v26NativeTableOpen(i,r.parts)');
        assert(body.includes('.v26NativeTableOpen(i,r.parts)'));
        body = body.replace(/(["']termina caixa["'])(\]\.includes\(i\)&&r\.parts\.length===1)/, '$1,"twolegend"$2');
        assert(body.includes('"twolegend"'));
        // Build the template-span lookup once for the whole table reader.
        const ranges = 'const spans=rangeIndex(r);';
        const hook = 'for(const e of t.view.matchAll(';
        assert(body.includes(ranges) && body.includes(hook));
        body = body.replace(ranges, '').replace(hook, ranges + hook);
        return body;
    });
    source = within(source, 'v262SyntaxQuotationLimit', body =>
        body.replace(/(if\(v262SyntaxContainingRange\(n\.templateRanges,t\)\)return null;)/,
            'const q=' + rules + '.v26QuoteLimit(e,t,n);if(q!==null)return q;$1'));
    {
        const start = source.indexOf('function v262SyntaxQuotationScopes(');
        const end = source.indexOf('function v262SyntaxContainingRange(', start);
        assert(start >= 0 && end > start);
        let body = source.slice(start, end);
        body = replaceOnce(body, 'i.set(s,{openingStart:o});', 'i.set(s,{openingStart:o,end:n});');
        body = replaceOnce(body, 'return{refs:t,external:n,', 'return ' + rules + '.v26QuoteScopes(e,{refs:t,external:n,');
        body = replaceOnce(body, 'protected:[]}}', 'protected:[]},d.nodes)}');
        source = source.slice(0, start) + body + source.slice(end);
    }
    source = within(source, 'v219LegacySyntaxProtected', body => {
        const positions = complete ? ['l', 's', 'i'] : ['c', 'l', 'o'];
        const [position, ranges, scopes] = positions;
        const shield = '!inRange(' + position + ',' + ranges + ')';
        body = replaceOnce(body, shield + ')', shield + '&&!'+scopes+'.indentedTableTemplateLines.has(' + position + '))');
        body = replaceOnce(body, 'const a=v24SyntaxTag(e,r);if(a&&!a.close', 'const a=v24SyntaxTag(e,r)||' + rules +
            '.v26MalformedGallery(e,r);if(a&&!a.close');
        const changed = body.replace(/(,\w+=)\w+\?null:(v262SyntaxQuotationLimit\(r,a,\w+\))/, (_, left, expression) =>
            left + expression.replace(/v262SyntaxQuotationLimit\(r,a,(\w+)\)/, '(!$1.incompleteAttributes.has(a)?$&:$1.incompleteAttributes.get(a).end)'));
        assert.notEqual(changed, body, 'Scope a malformed table attribute');
        return changed;
    });
    // This function has nested declarations; use an exact stage slot instead.
    source = replaceOnce(source, 'const a=v24SyntaxScan(e);if(!a.issues.length)return v24SyntaxRemember(',
        'const a=v24SyntaxScan(e),v26=' + rules + '.v26SyntaxEdits(e,a,cfg,v24SyntaxProof);if(!a.issues.length&&!v26.length)return v24SyntaxRemember(');
    source = replaceOnce(source, 'stage(v24SyntaxTagEdits(i));stage(v24SyntaxTemplateEdits(i));',
        'stage(v26);stage(v24SyntaxTagEdits(i));stage(v24SyntaxTemplateEdits(i));');
    const referenceStage = /stage\(["']v210-reference-tag-spacing["'],e=>v210ReferenceSyntaxEdits\(e,cfg\)\);/;
    assert(referenceStage.test(source));
    source = source.replace(referenceStage, 'stage("v26-reference-tag-dot",e=>' + rules +
        '.v26ReferenceDotEdits(e,cfg,v24SyntaxScan,v24SyntaxProof));$&');
    // The malformed token itself is quarantined as an opaque span. Accept
    // only this exact independently regenerated edit after the identity and
    // anchor guards have already passed it.
    source = within(source, 'v2217Previous_v219StageSafeEdits', body => replaceOnce(body,
        't=v219ReferenceIdentityStageEdits(e,t,cfg);if(!t.length)return t;',
        't=v219ReferenceIdentityStageEdits(e,t,cfg);if(!t.length)return t;if(n==="v26-reference-tag-dot")return JSON.stringify(t)===JSON.stringify(' +
            rules + '.v26ReferenceDotEdits(e,cfg,v24SyntaxScan,v24SyntaxProof))?t:[];'));
    source = within(source, 'v219BankRetention', body => {
        const accepted = 'if(same(e))return{...' + (complete ? 'a' : 'r') + ',checked:l.length};';
        return replaceOnce(body, accepted, accepted +
            'if(/<(?:small|big|center)>/i.test(e)&&v24SyntaxScan(e).issues.some(x=>x.code==="syntax-unclosed-tag")){' +
            'const format=' + rules + '.v26TableFormattingBaseline(v25ApprovedSyntaxPlan(e,cfg));' +
            'if(format!==null){const retained=v219BankRetention(format,t,cfg);if(retained.accepted)return retained;}}' +
            'const dots=v219StageSafeEdits(e,' + rules + '.v26ReferenceDotEdits(e,cfg,v24SyntaxScan,v24SyntaxProof),"v26-reference-tag-dot",cfg);' +
            accepted.replace('same(e)', 'dots.length&&same(v24SyntaxApply(e,dots))'));
    });
    return source;
}

module.exports = { patchCore, patchFactory };
