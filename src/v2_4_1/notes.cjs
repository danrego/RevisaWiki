'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, before);
    return source.replace(before, () => after);
}

function v241CollectorSlots(raw) {
    const fields = v24SyntaxParts(raw.slice(2, -2));
    if (!fields?.length) return null;
    const slots = new Map();
    for (const part of fields.slice(1)) {
        const field = /^[ \t\r\n]*([\p{L}\p{N}]+)[ \t]*=([\s\S]*)$/u.exec(part.text);
        const key = field?.[1] ?? '1';
        if (slots.has(key) || !field && !/^[ \t\r\n]*Referências[ \t\r\n]*$/.test(part.text)) return null;
        slots.set(key, field ? field[2] : part.text);
    }
    return slots;
}

function v241CollectorEnd(source, start) {
    const plain = /^\{\{[^{}\[\]<>|\r\n]{1,80}(?:\|[^{}\[\]<>\r\n]{0,180})?\}\}/u.exec(source.slice(start, start + 265));
    if (plain) return start + plain[0].length;
    // Read independently of the page's earlier markup. A parser error in a
    // caption or table must not swallow an otherwise verifiable collector.
    const view = v24SyntaxProtected(source.slice(start), true).view;
    const call = v24SyntaxTemplates(view).nodes.find(node => node.start === 0 && node.size === 2);
    return call ? start + call.end : null;
}

function v241KeepsCollectorHierarchy(source, edit) {
    const combined = /\{\{[ \t]*[Nn]otas e referências(?=[ \t|\r\n}])/;
    if (!combined.test(edit.text) || combined.test(source.slice(edit.start, edit.end))) return true;
    return v241KeepsFollowingSubsection(source, edit.end);
}

function v241KeepsFollowingSubsection(source, end) {
    // Immediately following authored subsections are still children of the
    // separate references section. A merged section would reparent them.
    const next = /^([=]{2,6})(?![=])[^\r\n]+?\1[ \t]*\r?$/m.exec(source.slice(end));
    return !next || next[1].length === 2;
}

function v241NotesCandidate(source, cfg) {
    if (cfg.autoPreview === false || cfg.unifiedNotesReferences === false || cfg.references === false || cfg.headings === false ||
        cfg.automaticReferenceCollectorHeadings === false || cfg.namespaceNumber !== 0 && !v23ArticleDraftContext(cfg, source)) return null;
    const prefix = /(?:^|\n)(?:(==[ \t]*(Notas|Referências)[ \t]*==[ \t]*\r?\n)(?:[ \t]*\r?\n)*)?(\{\{[ \t]*(?:[Nn]otas|[Rr]eferências|[Rr]eflist|[Nn]otelist|[Ll]istanota|[Nn]ote[Ff]oot))(?=[ \t\r\n]*(?:\||\}\}))/g;
    const rows = [...source.matchAll(prefix)];
    const candidates = [];
    for (let index = 0; index < rows.length - 1; index++) {
        const noteRow = rows[index];
        const refRow = rows[index + 1];
        const legacyMain = /[Rr]eflist$/.test(refRow[3]);
        if (!legacyMain && !/[Rr]eferências$/.test(refRow[3]) || refRow[1] && refRow[2] !== 'Referências' ||
            legacyMain && !refRow[1] || noteRow[1] && noteRow[2] !== 'Notas') continue;
        const start = noteRow.index + Number(noteRow[0].startsWith('\n'));
        const noteStart = noteRow.index + noteRow[0].length - noteRow[3].length;
        const refStart = refRow.index + refRow[0].length - refRow[3].length;
        const refBlock = refRow.index + Number(refRow[0].startsWith('\n'));
        const noteEnd = v241CollectorEnd(source, noteStart);
        if (!noteEnd || !/^[ \t]*(?:\r?\n[ \t]*)+$/.test(source.slice(noteEnd, refBlock))) continue;
        const refEnd = v241CollectorEnd(source, refStart);
        if (!refEnd || !/^[ \t]*(?:\r?\n|$)/.test(source.slice(refEnd))) continue;
        const note = v241CollectorSlots(source.slice(noteStart, noteEnd));
        const ref = v241CollectorSlots(source.slice(refStart, refEnd));
        if (!note || !ref || [...ref.keys()].some(key => !['refs', '1', 'nível'].includes(key)) ||
            ref.has('1') && (!ref.has('refs') || legacyMain) ||
            (legacyMain ? ref.has('nível') : !!refRow[1] !== (ref.get('nível')?.trim() === '0') ||
                ref.has('nível') && !refRow[1])) continue;
        const namedCollector = /[Rr]eferências$/.test(noteRow[3]);
        const legacyGrouped = /[Rr]eflist$/.test(noteRow[3]);
        const group = note.get(legacyGrouped ? 'group' : 'grupo');
        if (namedCollector) {
            if (!group || note.size !== 2 || (noteRow[1] ? note.get('nível')?.trim() !== '0' :
                (note.get('título') ?? note.get('titulo'))?.trim() !== 'Notas')) continue;
        } else if (legacyGrouped) {
            if (!noteRow[1] || !group || note.size !== 1) continue;
        } else if (!/[Nn]otas$/.test(noteRow[3])) {
            if (!noteRow[1] || note.size) continue;
        } else if ([...note.keys()].some(key => !['grupo', 'nível'].includes(key)) ||
            !!noteRow[1] !== (note.get('nível')?.trim() === '0') || note.has('nível') && !noteRow[1]) continue;
        if (group !== undefined && !/^[\p{L}\p{N}_ -]{1,80}$/u.test(group.trim())) continue;
        const bank = ref.get('refs');
        const replacement = '{{Notas e referências' + (group !== undefined && group.trim() !== 'Nota' ? '|grupo=' + group : '') +
            (bank !== undefined ? '|refs=' + bank : '') + '}}';
        const count = 2 + Number(!!noteRow[1]) + Number(!!refRow[1]) + Number(ref.has('1'));
        candidates.push({ start, end: refEnd, replacement, count });
    }
    if (candidates.length !== 1) return null;
    const candidate = candidates[0];
    return { ...candidate, text: source.slice(0, candidate.start) + candidate.replacement + source.slice(candidate.end) };
}

function v241NotesSnapshot(parsed, DOMParser, merged) {
    const host = new DOMParser().parseFromString(parsed.text, 'text/html');
    const article = host.body.querySelector('.mw-parser-output');
    if (!article || host.body.children.length !== 1 || article !== host.body.firstElementChild) return null;
    const headings = [...article.querySelectorAll('h1,h2,h3,h4,h5,h6')];
    const noteId = /^Notas(?:_[2-9]\d*|_1\d+)?$/;
    const refId = /^Referências(?:_[2-9]\d*|_1\d+)?$/;
    const combinedId = 'Notas_e_referências';
    const mergedHeadings = headings.filter(heading => heading.id === combinedId);
    const pairs = headings.flatMap((heading, index) =>
        noteId.test(heading.id) && refId.test(headings[index + 1]?.id ?? '') &&
            (merged ? headings[index - 1]?.id === combinedId : heading.tagName === 'H2' && headings[index + 1].tagName === 'H2') ?
            [[heading.id, headings[index + 1].id]] : []);
    if (pairs.length !== 1 || mergedHeadings.length !== Number(merged)) return null;
    const ids = [...pairs[0], combinedId];
    if (ids.some((id, index) => index < 2 && article.querySelectorAll('#' + id).length !== 1)) return null;
    const labels = ['Notas', 'Referências', 'Notas e referências'];

    const levels = [];
    const structure = [];
    for (const heading of headings) {
        const level = Number(heading.tagName[1]);
        const parent = levels.slice(0, level - 1).findLast(Boolean);
        levels.length = level;
        levels[level - 1] = heading.id;
        if (!ids.includes(heading.id)) {
            structure.push([heading.id, level, parent]);
            continue;
        }
        const combinedHeading = heading.id === ids[2];
        const wrapper = heading.parentElement;
        if (heading.textContent.trim() !== labels[ids.indexOf(heading.id)] ||
            wrapper?.parentElement !== article || !wrapper.classList.contains('mw-heading') ||
            level !== (merged && !combinedHeading ? 3 : 2)) return null;
        if (combinedHeading) wrapper.remove();
        else {
            if (merged && parent !== ids[2]) return null;
            const marker = host.createElement('h2');
            marker.id = heading.id;
            wrapper.replaceWith(marker);
        }
    }

    // Preserve every TOC title, link and position except the documented new
    // parent. Other section hierarchy is checked separately above.
    for (const edit of article.querySelectorAll('.mw-heading > .mw-editsection a[href]')) {
        const href = edit.getAttribute('href');
        edit.setAttribute('href', href.replace(/([?&]section=)\d+(?=&|$)/, '$1'));
    }
    const toc = article.querySelectorAll('#toc.toc');
    if (toc.length > 1) return null;
    if (toc.length) {
        const links = [...toc[0].querySelectorAll('li > a')].map(link =>
            [link.getAttribute('href'), link.querySelector('.toctext')?.textContent]);
        const newParents = links.filter(([href]) => href === '#Notas_e_referências');
        if (newParents.length !== Number(merged) || newParents.some(([, title]) => title !== 'Notas e referências')) return null;
        toc[0].replaceChildren(host.createTextNode(JSON.stringify(links.filter(([href]) => href !== '#Notas_e_referências'))));
    }

    const markers = new Set(ids.slice(0, 2).map(id => article.querySelector('#' + id)));
    const rendered = new Set();
    let collector = null;
    for (const element of article.querySelectorAll('h2,h3,ol.references')) {
        if (/^H[23]$/.test(element.tagName)) collector = markers.has(element) ? element.id : null;
        else if (collector && element.querySelector(':scope > li[id]')) {
            if (collector === ids[0] && element.getAttribute('data-mw-group')) rendered.add(ids[0]);
            if (collector === ids[1] && !element.hasAttribute('data-mw-group')) rendered.add(ids[1]);
        }
    }
    if (rendered.size !== 2) return null;

    for (const node of article.querySelectorAll('div.reflist:empty')) {
        // The combined template creates empty placeholders for unused built-in groups.
        if (node.parentElement === article && node.attributes.length === 2 && node.className === 'reflist' &&
            /^list-style-type: (?:decimal|lower-alpha);$/.test(node.getAttribute('style'))) node.remove();
    }
    // Collapse insignificant spacing between the top-level block nodes changed
    // by the heading and empty-list normalization. Do not touch content nodes.
    article.normalize();
    const block = /^(?:DIV|H[1-6]|OL|UL|DL|P|TABLE|PRE|BLOCKQUOTE|FIGURE|HR)$/;
    for (const node of [...article.childNodes]) {
        if (node.nodeType === 3 && /^\s*$/.test(node.data) &&
            (!node.previousSibling || block.test(node.previousSibling.nodeName)) &&
            (!node.nextSibling || block.test(node.nextSibling.nodeName))) node.remove();
    }
    return { html: article.outerHTML, structure };
}

function v241SameNotesRendering(before, after, DOMParser) {
    const original = v241NotesSnapshot(before, DOMParser, false);
    const candidate = original && v241NotesSnapshot(after, DOMParser, true);
    return !!candidate && original.html === candidate.html &&
        JSON.stringify(original.structure) === JSON.stringify(candidate.structure) &&
        Array.isArray(before.images) && Array.isArray(after.images) && JSON.stringify(before.images) === JSON.stringify(after.images) &&
        JSON.stringify(before.categories) === JSON.stringify(after.categories) &&
        JSON.stringify(before.parsewarnings) === JSON.stringify(after.parsewarnings);
}

async function v241FinalizeNotes(task, result, api) {
    if (task.section !== null || task.context?.model !== 'wikitext' || !api.DOMParser ||
        !/(?:^|\n)(?:\{\{[ \t]*[Nn]otas[ \t\r\n]*(?:\||\}\})|==[ \t]*Notas[ \t]*==|\{\{[ \t]*[Rr]eferências\|[^\r\n]*\|?t[íi]tulo[ \t]*=[ \t]*Notas(?=[ \t|}]))/.test(result.text)) return result;
    let preview = false;
    try {
        const cfg = api.options();
        const change = cfg && v241NotesCandidate(result.text, cfg);
        if (!change) return result;
        preview = true;
        const before = await api.parse(task, result.text, true);
        if (!api.matches(before, result.text, cfg.pageTitle)) return result;
        const after = await api.parse(task, change.text, true);
        if (!api.matches(after, change.text, cfg.pageTitle) || !v241SameNotesRendering(before, after, api.DOMParser)) return result;
        const { source } = task;
        const sourceHash = api.hash(source);
        const prior = result.retainedAdjustments;
        const priorCount = result.text === source ? 0 :
            prior?.schema === 1 && prior.sourceHash === sourceHash && prior.outputHash === api.hash(result.text) &&
            prior.exact && Number.isSafeInteger(prior.count) ? prior.count : null;
        const beforeBytes = api.bytes(source);
        const afterBytes = api.bytes(change.text);
        task.guard();
        return {
            ...result,
            text: change.text,
            localCompositionSafety: { ...result.localCompositionSafety, candidate: change.text },
            changes: [...result.changes, { label: 'Notas e referências reunidas', count: change.count }],
            retainedAdjustments: priorCount === null ? null : {
                schema: 1, sourceHash, outputHash: api.hash(change.text), exact: true, count: priorCount + change.count
            },
            byteMetrics: {
                before: beforeBytes, after: afterBytes, delta: afterBytes - beforeBytes, netExact: true,
                removed: result.text === source ? api.bytes(source.slice(change.start, change.end)) - api.bytes(change.replacement) : null
            },
            minorCheck: api.minor(source, change.text, cfg)
        };
    } catch {
        task.guard();
        return result;
    } finally {
        if (preview) {
            if (task.previewSession) task.previewSession.cancelled = true;
            for (const request of task.previewSession?.requests || []) request.abort?.();
            task.previewSession = task.previewParses = null;
        }
    }
}

function patchFactory(source) {
    const entry = 'function v22222NeutralNoteTemplate(raw, title) {';
    const extended = replaceOnce(source, entry,
        [v241CollectorSlots, v241CollectorEnd, v241KeepsFollowingSubsection, v241KeepsCollectorHierarchy, v241NotesCandidate, v241NotesSnapshot, v241SameNotesRendering, v241FinalizeNotes]
            .map(fn => fn.toString()).join('\n') + '\n' + entry);
    const previous = 'return v222EditsPlan(source, [...previous, ...v2239ReferenceDefaultTitleEdits(source, cfg, previous)]).edits;';
    const guarded = replaceOnce(extended, previous,
        'return v222EditsPlan(source, [...previous, ...v2239ReferenceDefaultTitleEdits(source, cfg, previous)]' +
        '.filter(edit => v241KeepsCollectorHierarchy(source, edit))).edits;');
    return replaceOnce(guarded, 'v2221ReferenceRows:v2221ReferenceRows,',
        'v2221ReferenceRows:v2221ReferenceRows,v241FinalizeNotes:v241FinalizeNotes,v241KeepsFollowingSubsection:v241KeepsFollowingSubsection,');
}

function patchCore(source, { complete = false } = {}) {
    const receiver = /return (\w+)\.v2239IndependentPreflight\(/.exec(source)?.[1];
    assert.ok(receiver, 'Unable to locate the RevisaWiki rules receiver');
    const result = complete ? 'u' : 'l';
    const entry = result + '=await v231FinalizeReferenceBanner(r,' + result + ');';
    const option = 'const c=v219SafetyTaskContext(r);return v219AutomaticResultSafety(r.source,z,c).accepted&&' +
        'v2214EffectiveResultOptions(r.source,z,JSON.parse(r.v2214RequestedOptionsSnapshot),c)';
    const shared = 'function v2217ReferenceCombinedAllowed(e,t,n,r,cfg={}){';
    source = replaceOnce(source, shared, shared + 'if(!' + receiver + '.v241KeepsFollowingSubsection(e,r.end))return false;');
    const legacy = "t('unifiedNotesReferences');return e.slice(0,s)+";
    source = replaceOnce(source, legacy, 'if(!' + receiver + '.v241KeepsFollowingSubsection(e,l))return e;' + legacy);
    return replaceOnce(source, entry, entry +
        '{const z=' + result + ';' + result + '=await ' + receiver + '.v241FinalizeNotes(r,z,{DOMParser:root.DOMParser,' +
        'parse:taskParse,matches:v231ReferenceBannerParseMatches,hash:v24SyntaxHash,bytes:utf8Length,' +
        'minor:minorEligibility,options(){' + option + '}})}');
}

module.exports = { patchFactory, patchCore };
