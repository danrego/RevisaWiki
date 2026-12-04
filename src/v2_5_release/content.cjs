'use strict';

const assert = require('node:assert/strict');

function patchOne(source, before, after) {
    assert.equal(source.split(before).length, 2, before.slice(0, 100));
    return source.replace(before, () => after);
}

function editFunction(source, start, end, edit) {
    const first = source.indexOf('function ' + start + '(');
    const last = source.indexOf('function ' + end + '(', first + 1);
    assert(first >= 0 && last > first, start);
    return source.slice(0, first) + edit(source.slice(first, last)) + source.slice(last);
}

function v25BioDatesAgree(first, second) {
    if (first === null || second === null) return false;
    if (!first || !second) return true;
    if (first.year !== second.year || first.uncertain || second.uncertain) return false;
    if (first.month && second.month && first.month !== second.month) return false;
    return !first.day || !second.day || first.day === second.day;
}

function v25BioPeerDate(fields, keys, role) {
    if (!keys) return undefined;
    const candidates = fields.filter(field => !field.positional &&
        (field.key === keys[role] || V24_BIO_ROLE_FIELDS[role].includes(field.key)));
    if (!candidates.some(field => field.value.trim())) return undefined;
    const field = v24BioUniqueRole(fields, keys, role);
    return field ? v24BioDateCell(field.value)?.date ?? null : null;
}

function v25BioChronologyConflict(birth, death) {
    if (!birth || !death || birth.uncertain || death.uncertain) return false;
    if (birth.year !== death.year) return birth.year > death.year;
    if (!birth.month || !death.month) return false;
    if (birth.month !== death.month) return birth.month > death.month;
    return !!(birth.day && death.day && birth.day > death.day);
}

function* v25SourceLines(source) {
    let start = 0;
    while (start < source.length) {
        const newline = source.indexOf('\n', start);
        let end = newline === -1 ? source.length : newline;
        if (newline !== -1 && source[end - 1] === '\r') end--;
        yield [source.slice(start, end), start, end];
        if (newline === -1) break;
        start = newline + 1;
    }
}

function v25SectionRows(source, headings, allowed) {
    const stack = [];
    return headings.map((heading, index) => {
        const level = heading[1].length;
        while (stack.length && stack.at(-1).level >= level) stack.pop();
        const eligible = allowed.has(heading[2].trim().toLocaleLowerCase('pt')) || stack.at(-1)?.eligible === true;
        stack.push({ level, eligible });
        return { title: heading[2].trim(), level, start: heading.index,
            bodyStart: heading.index + heading[0].length, end: headings[index + 1]?.index ?? source.length, eligible };
    });
}

function v25CompactOwnerGaps(partition, compact) {
    let previous = 0;
    let offset = 0;
    return partition.slots.map(slot => {
        offset += compact(partition.text.slice(previous, slot.gap)).length;
        previous = slot.gap;
        return [slot.id, offset];
    });
}

function patchFactory(source) {
    source = editFunction(source, 'v2222CountMovedOwners', 'v2222FinalSourceCount', span => {
        const old = 'const a=new Set(n.map(e=>e.x.id)),s=new Set;for(const n of e.slots.filter(e=>a.has(e.id))){' +
            'const r=t.slots.find(e=>e.id===n.id),o=compact(e.text.slice(0,n.gap)).length,a=compact(t.text.slice(0,r.gap)).length;' +
            'const l=dn(o,i),c=dn(o,i,false,true);if(a<Math.min(l,c)||a>Math.max(l,c))s.add(n.id)}';
        const next = 'const a=new Set(n.map(e=>e.x.id)),s=new Set,newPositions=new Map;' +
            'for(const [id,gap] of v25CompactOwnerGaps(t,compact))if(!newPositions.has(id))newPositions.set(id,gap);' +
            'for(const [id,oldGap] of v25CompactOwnerGaps(e,compact)){if(!a.has(id))continue;' +
            'const newGap=newPositions.get(id),start=dn(oldGap,i),end=dn(oldGap,i,false,true);' +
            'if(newGap<Math.min(start,end)||newGap>Math.max(start,end))s.add(id)}';
        return v25CompactOwnerGaps.toString() + '\n' + patchOne(span, old, next);
    });
    source = editFunction(source, 'v2222CountLcs', 'v2222CountMovedOwners', span => {
        const match = /^(function v2222CountLcs\((\w+),(\w+)\)\{if\(\2\.length>512\|\|\3\.length>512\)return null;)/.exec(span);
        assert(match, 'stable owner-order comparison');
        return v25SameSetRetainedOrder.toString() + '\n' + patchOne(span, match[1], match[1] +
            'const v25Kept=v25SameSetRetainedOrder(' + match[2] + ',' + match[3] + ');if(v25Kept)return v25Kept;');
    });
    source = editFunction(source, 'v24BioDatesAgree', 'v24BioLeadEdits', () =>
        [v25BioDatesAgree, v25BioPeerDate, v25BioChronologyConflict].map(f => f.toString()).join('\n') + '\n\n');
    source = patchOne(source, "year: parts[2], stamp: parts[2] * 10000 + parts[1] * 100 + parts[0], count: 0",
        "year: parts[2], month: parts[1], day: parts[0], uncertain: !!approximation || args.length !== 3, stamp: parts[2] * 10000 + parts[1] * 100 + parts[0], count: 0");
    source = patchOne(source, 'year, stamp: year * 10000 + month * 100 + day, count: Number(!dayLink)',
        'year, month, day, uncertain: !!approximation, stamp: year * 10000 + month * 100 + day, count: Number(!dayLink)');
    source = patchOne(source, "'[[' + year + ']]', year: Number(year), stamp: null, count: Number(!linked)",
        "'[[' + year + ']]', year: Number(year), month: V24_BIO_MONTHS.indexOf(monthOnly[1].toLowerCase()) + 1, uncertain: !!approximation, stamp: null, count: Number(!linked)");
    source = patchOne(source, 'year: Number(year), stamp: null, count: Number(!alone)',
        'year: Number(year), uncertain: !!approximation, stamp: null, count: Number(!alone)');
    source = patchOne(source, 'year: dateYear, stamp: dateYear * 10000 + month * 100 + day, count: 2',
        'year: dateYear, month, day, uncertain: !!approximation, stamp: dateYear * 10000 + month * 100 + day, count: 2');
    source = patchOne(source, 'const otherDateField = box && v24BioUniqueRole(box.fields, evidence, number);\n        const otherDate = otherDateField && v24BioDateCell(otherDateField.value)?.date;',
        'const otherDate = box ? v25BioPeerDate(box.fields, evidence, number) : undefined;');
    source = patchOne(source, 'v24BioDatesAgree(part.date, otherDate)', 'v25BioDatesAgree(part.date, otherDate)');
    source = patchOne(source, 'v24BioDatesAgree(date?.date, peer.date)',
        'v25BioDatesAgree(v25BioPeerDate(fields, person[1], role), peer.date)');
    source = patchOne(source, 'if (birth && death && (birth.date.year > death.date.year ||\n            birth.date.stamp && death.date.stamp && birth.date.stamp > death.date.stamp)) return [];',
        'if (v25BioChronologyConflict(birth?.date, death?.date)) return [];');
    source = patchOne(source, "return n==='title'||n==='inline,title'||n==='title,inline'", "return n==='title'");
    source = patchOne(source, '|n\\.º|séc|[A-Z])\\)?$/iu.test(visible)',
        '|n\\.º|séc|jan|fev|abr|mai|jun|jul|set|out|nov|dez|ilust|[A-Z])\\)?$/iu.test(visible) || /\\d[ \\t]+(?:mar|ago)\\)?$/iu.test(visible)');
    source = patchOne(source, 'function v2221LayoutSections(e,t){',
        v25SourceLines.toString() + '\n' + v25SectionRows.toString() + '\nfunction v2221LayoutSections(e,t){');
    source = editFunction(source, 'v2221LayoutSections', 'v2221LayoutList', span => {
        const start = span.indexOf('return n.map(');
        assert(start > 0 && span.endsWith('}'));
        return span.slice(0, start) + 'return v25SectionRows(e,n,r)}';
    });
    source = patchOne(source, String.raw`.end),l=s.split(/\r?\n/);let c=0,u=-1,f=-1;for(const e of l){if(/^\*(?!\*)\s*\S/.test(e)){if(u<0)u=c;f=c+e.length}c+=e.length+i.length}`,
        String.raw`.end);let u=-1,f=-1;for(const [line,start,end] of v25SourceLines(s)){if(/^\*(?!\*)\s*\S/.test(line)){if(u<0)u=start;f=end}}`);
    return source;
}

function v25ImageInProse(view, start, end, options) {
    if (options.some(option => /^(?:thumb|thumbnail|miniatura|miniaturada|frame|framed|moldura|left|right|center|esquerda|direita|centro)$/iu.test(option))) return false;
    const lineStart = view.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = view.indexOf('\n', end);
    const before = view.slice(lineStart, start).trim();
    const after = view.slice(end, lineEnd < 0 ? view.length : lineEnd).trimStart();
    return /[\p{L}\p{N}\]\[)\x7d]$/u.test(before) || /^[.,;:!?)]/u.test(after);
}

function v25HistoricalYears(text, bump) {
    const year = /(?<![\p{L}\p{N}.,+−–—-])([1-9]\d{0,2}(?:[.\u00a0\u202f ]\d{3})|[1-9]\d{0,3}|[IVXLCDM]+)[ \t]+a\.C\.(?![\p{L}\p{N}])/gu;
    return text.replace(year, (raw, number, at) => {
        const prefix = text.slice(Math.max(0, at - 60), at);
        if (/\d[.\u00a0\u202f ]+$/.test(prefix) ||
            /(?:\d|\b[IVXLCDM]+)[ \t]*(?:[-–—−]|a|até)[ \t]*$/u.test(prefix)) return raw;
        const value = number.replace(/[.\u00a0\u202f ]/gu, '');
        if (!/^\d+$/.test(value) && !validRomanCentury(value)) return raw;
        bump('historicalDates');
        return '\u007b\u007bAC|' + value + '|x}}';
    });
}

function v25SameSetRetainedOrder(left, right) {
    if (left.length !== right.length) return null;
    const positions = new Map(right.map((id, index) => [id, index]));
    if (positions.size !== right.length || new Set(left).size !== left.length) return null;
    const ranks = left.map(id => positions.get(id));
    if (ranks.includes(undefined)) return null;
    const chain = [];
    const previous = [];
    for (let index = 0; index < ranks.length; index++) {
        let low = 0;
        let high = chain.length;
        while (low < high) {
            const middle = (low + high) >>> 1;
            if (ranks[chain[middle]] < ranks[index]) low = middle + 1;
            else high = middle;
        }
        previous[index] = chain[low - 1] ?? -1;
        chain[low] = index;
    }
    const retained = [];
    for (let index = chain.at(-1) ?? -1; index >= 0; index = previous[index]) {
        retained.push(left[index]);
    }
    return new Set(retained.reverse());
}

function patchCore(source) {
    source = editFunction(source, 'v2217ReferenceBankOwner', 'v2217ReferenceLiteralCall', span => {
        const match = /^function v2217ReferenceBankOwner\(\w+,(\w+),\w+\)\{/.exec(span);
        assert(match, 'reference bank owner');
        return patchOne(span, match[0], match[0] + 'if(' + match[1] + '.depth===0)return false;');
    });
    source = editFunction(source, 'canonicalPortugueseLinks', 'validRomanCentury', span => {
        const mask = '...discussionProtectionRanges(e,cfg),...n])),';
        return patchOne(span, mask,
            "...discussionProtectionRanges(e,cfg),...n,...v24SyntaxProtected(e).ranges.filter(range=>range.kind==='quotation')])),");
    });
    source = editFunction(source, 'historicalDateMarkup', 'captionTerminalPeriods', span => {
        const args = /^function historicalDateMarkup\((\w+),cfg,(\w+)=/.exec(span);
        assert(args, 'historical date entry');
        const start = span.indexOf('.replace(/\\b([1-9]\\d{0,3}|[IVXLCDM]+)');
        assert(start > 0, 'historical date replace');
        const input = /(\w+)=\1$/.exec(span.slice(0, start));
        const end = span.indexOf(';return ', start);
        assert(input && end > start, 'historical date replacement bounds');
        const content = span.slice(0, start - input[0].length) +
            input[1] + '=v25HistoricalYears(' + input[1] + ',' + args[2] + ')' + span.slice(end);
        return v25HistoricalYears.toString() + '\n' + content;
    });
    source = editFunction(source, 'v2217SourceImages', 'v2217SourceImageLines', span => {
        const match = /if\(!(\w+)&&!(\w+)\)(\w+)\.push\(\{start:(\w+),end:(\w+),raw:(\w+)\}\)/.exec(span);
        const options = /const (\w+)=\w+\.slice\(1\)\.map\(/.exec(span);
        const view = /^function v2217SourceImages\(\w+\)\{const (\w+)=v2217SourceView/.exec(span);
        assert(match && options && view, 'inline image anchors');
        return v25ImageInProse.toString() + '\n' + patchOne(span, match[0], match[0].replace(')' + match[3] + '.push',
            '&&!v25ImageInProse(' + [view[1], match[4], match[5], options[1]].join(',') + '))' + match[3] + '.push'));
    });
    source = patchOne(source, String.raw`const e=f.split(/\r?\n/);let t=-1,n=-1,a=0;for(const r of e){if(/^\*[ \t]*\S/.test(r)){if(t<0)t=a;n=a+r.length}a+=r.length+1}`,
        String.raw`let t=-1,n=-1;for(const [line,start,end] of v25SourceLines(f)){if(/^\*[ \t]*\S/.test(line)){if(t<0)t=start;n=end}}`);
    source = patchOne(source, 'function v2216LayoutColumns(', v25SourceLines.toString() + '\nfunction v2216LayoutColumns(');
    return source;
}

module.exports = { patchFactory, patchCore };
