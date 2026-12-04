'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, anchor, value) {
    const start = source.indexOf(anchor);
    assert(start >= 0 && source.indexOf(anchor, start + anchor.length) < 0,
        'Expected one preservation patch anchor: ' + anchor.slice(0, 110));
    return source.slice(0, start) + value + source.slice(start + anchor.length);
}

function editBetween(source, first, following, update) {
    const start = source.indexOf(first);
    const end = source.indexOf(following, start + first.length);
    assert(start >= 0 && end > start, 'Missing preservation patch interval: ' + first);
    return source.slice(0, start) + update(source.slice(start, end)) + source.slice(end);
}

function v25CiteCollectors(source, observation) {
    return rendererRanges(observation.view).map(range => {
        const raw = source.slice(range.start, range.end);
        const tag = v24SyntaxTag(source, range.start);
        if (tag?.name === 'references' && !tag.close) {
            const attrs = v24SyntaxAttrs(tag.attrs);
            const valid = attrs && Object.keys(attrs).every(key => key === 'group' || key === 'responsive') &&
                !/[{}<>\[\]&\r\n]/.test(attrs.group || '');
            return valid ? { ...range, groups: [attrs.group || ''] } : { ...range, groups: null, raw };
        }
        const descriptor = v219NativeCollectorGroups(raw);
        return { ...range, groups: descriptor.recognized && !descriptor.ambiguous ? descriptor.groups : null, raw };
    });
}

function v25CitePositions(source, observation = v219NativeReferenceObserver(source, true)) {
    const sites = new Map();
    const definitions = new Set();
    const unresolved = new Map();
    // Possible aliases are used only to preserve an existing binding or
    // decline orphan deletion. Deduplication still requires the raw name.
    const normalizeName = name => decodedReferenceName(name).normalize('NFC')
        .replace(/[ \t]+/g, ' ').replace(/^ | $/g, '');
    const identity = (group, region, scope, name) => JSON.stringify([group, region, scope, name]);
    const refs = observation.refs.filter(ref => ref.attrs?.name).map(ref => ({ ...ref, name: ref.attrs.name }));
    for (const helper of observation.helpers) {
        if (!helper.eligible) continue;
        for (const call of helper.calls) {
            if (!call.value) continue;
            refs.push({ ...call, name: call.value, body: call.body ?? null, valid: true, helper: true });
        }
    }
    if (!refs.length) return { sites, definitions, unresolved };
    const collectors = v25CiteCollectors(source, observation);
    const openings = [...collectors].sort((left, right) => left.start - right.start || right.end - left.end);
    const endings = [...collectors].sort((left, right) => left.end - right.end);
    refs.sort((left, right) => left.start - right.start || left.end - right.end);
    const regions = new Map();
    let closed = 0;
    let opened = 0;
    let scope = 0;
    let active = [];
    for (const ref of refs) {
        while (closed < endings.length && endings[closed].end <= ref.start) {
            const ending = endings[closed++];
            if (ending.groups === null) scope++;
            else for (const group of ending.groups) regions.set(group, (regions.get(group) || 0) + 1);
        }
        if (active.length) active = active.filter(range => range.end > ref.start);
        while (opened < openings.length && openings[opened].start < ref.start) {
            const opening = openings[opened++];
            if (opening.end > ref.start) active.push(opening);
        }
        const group = ref.group || '';
        const parent = active.find(range => ref.end <= range.end);
        const region = regions.get(group) || 0;
        const id = identity(decodedReferenceName(group).normalize('NFC'), region, scope, normalizeName(ref.name));
        const site = {
            identity: id, rawIdentity: identity(group, region, scope, ref.name),
            region, scope, bank: !!parent, body: ref.body, valid: ref.valid && ref.container?.valid !== false &&
                (!parent || parent.groups?.includes(group))
        };
        if (!ref.helper) sites.set(ref.start, site);
        if (site.valid && ref.body !== null && ref.body.trim()) definitions.add(id);
        if (site.valid && !site.bank && ref.body === null) unresolved.set(id, (unresolved.get(id) || 0) + 1);
    }
    for (const id of definitions) unresolved.delete(id);
    return { sites, definitions, unresolved };
}

function v25CiteNewUnresolved(before, after, options) {
    if (before === after || options.contentModel && options.contentModel !== 'wikitext' ||
        !/<ref\b|\{\{/i.test(after)) return null;
    const current = v25CitePositions(after).unresolved;
    if (!current.size) return null;
    const previous = v25CitePositions(before).unresolved;
    for (const [identity, count] of current) {
        if (count > (previous.get(identity) || 0)) {
            return {
                code: 'new-unresolved-reference', start: -1, severity: 'warning',
                message: 'Um ajuste deixou uma chamada de referência sem fonte na sua lista.'
            };
        }
    }
    return null;
}

function v25TransparentCitationOwner(source, node, context) {
    if (context.protected.some(range => range.start < node.end && node.start < range.end) ||
        !v219OriginalTemplateHeaderAllowed(parsedTemplate(source.slice(node.start, node.end)).parts[0])) return false;
    const state = v219IndexedSyntaxContext(context.view, node.start);
    if (!state || state.links.length || state.external.length || state.tables.length) return false;
    if (state.templates.length === 1 && !state.html.length) {
        const outer = context.nodes.find(candidate => candidate.start === state.templates[0].start && candidate.end > node.end);
        if (!outer) return false;
        const start = source.slice(outer.start, node.start);
        const end = source.slice(node.end, outer.end);
        if (!/^[ \t\r\n]*\}\}$/.test(end)) return false;
        if (/^\{\{[ \t]*[Nn]ota de rodapé[ \t]*\|[ \t]*nota[ \t]*=[ \t\r\n]*$/.test(start)) return true;
        return /^\{\{[ \t]*[Nn]re[ \t]*\|[ \t\r\n]*$/.test(start) &&
            !!v25NoteCiteReader(source.slice(node.start, node.end));
    }
    if (state.templates.length || !state.html.length || state.html.length > 2) return false;
    const tags = [...state.html];
    const wrapper = tags.pop();
    if (!['small', 'span'].includes(wrapper.name) ||
        !(wrapper.name === 'small' ? /^<small[ \t]*>$/i : /^<span(?:[ \t]+class=(?:"[a-zA-Z0-9 _-]+"|'[a-zA-Z0-9 _-]+'))?[ \t]*>$/i).test(wrapper.raw) ||
        !/^[ \t\r\n]*$/.test(source.slice(wrapper.end, node.start))) return false;
    const close = new RegExp('^[ \\t\\r\\n]*</' + wrapper.name + '[ \\t]*>', 'i').exec(source.slice(node.end));
    if (!close) return false;
    if (!tags.length) return true;
    const [ref] = tags;
    if (ref.name !== 'ref' || !v24SyntaxLiteralIdentity(v24SyntaxAttrs(ref.attrs))) return false;
    return context.refs.some(owner => owner.start === ref.start && owner.body !== null &&
        owner.end >= node.end + close[0].length && /<\/ref[ \t]*>$/i.test(owner.raw));
}

function v25NoteCiteReader(raw) {
    const context = v218CitationNativeContext(raw);
    const reader = context && v2215CitationReader(context);
    const fields = reader && v2151FieldSyntaxParts(raw);
    if (reader?.module !== 'Módulo:Citar web' || reader.oldid !== 48965255 || !fields?.length ||
        !v219SourceNativeContract(raw, context) ||
        fields.some(field => field.key !== field.plain || field.separator !== '=' ||
            !nativeCitationAccepts(context.native, field.key) || !field.value.trim() ||
            /[{}<>\[\]\r\n\uE000-\uF8FF]/.test(field.value))) return null;
    return { context, fields };
}

function v25NoteCiteKeys(raw) {
    const note = v25NoteCiteReader(raw);
    if (!note) return [];
    const roles = new Map();
    for (const field of note.fields) {
        const native = v219NativeCitationRoles(field.key);
        if (native.length !== 1 || roles.has(native[0])) return [];
        roles.set(native[0], field);
    }
    const url = roles.get('URL');
    if (!url || !/^https?:\/\/[^\s{}<>\[\]|]+$/i.test(url.value.trim())) return [];
    const edits = [];
    for (const [role, from, to] of [['Title', 'title', 'título'], ['Language', 'language', 'língua'],
        ['ArchiveDate', 'archive-date', 'arquivodata'], ['ArchiveURL', 'archive-url', 'arquivourl']]) {
        const field = roles.get(role);
        if (!field || field.key !== from || !nativeCitationAccepts(note.context.native, to)) continue;
        const value = field.value.trim();
        if (role === 'ArchiveURL' && !/^https?:\/\/[^\s{}<>\[\]|]+$/i.test(value)) continue;
        if (role === 'ArchiveDate' && v218CitationDateValue(value, 'archive')?.precision !== 'day') continue;
        if (role === 'Language' && !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(value)) continue;
        edits.push({ start: field.keyStart, end: field.keyEnd, text: to });
    }
    return edits;
}

function v25CitationEqualAliases(raw) {
    if (!/(?:\|\s*(?:title|titulo|idioma|language)\s*=)/.test(raw)) return [];
    const context = v218CitationNativeContext(raw);
    const reader = context && v2215CitationReader(context);
    const fields = reader && v2151FieldSyntaxParts(raw);
    if (!reader || !fields || !['ordinary', 'periodical'].includes(reader.kind) ||
        !v219SourceNativeContract(raw, context)) return [];
    const edits = [];
    for (const [role, keep, known] of [['Title', 'título', ['title', 'titulo']], ['Language', 'língua', ['idioma', 'language']]]) {
        const peers = fields.filter(field => v219NativeCitationRoles(field.key).includes(role));
        if (peers.length !== 2) continue;
        const retained = peers.find(field => field.key === keep);
        const duplicate = peers.find(field => known.includes(field.key));
        if (!retained || !duplicate || !retained.value.trim() || retained.value.trim() !== duplicate.value.trim() ||
            /[{}<>\[\]\r\n\uE000-\uF8FF]/.test(duplicate.value) ||
            peers.some(field => field.separator !== '=' || !nativeCitationAccepts(context.native, field.key))) continue;
        edits.push({ start: duplicate.partStart - 1, end: duplicate.partEnd, text: '' });
    }
    return edits;
}

function v25CitationAliasProjection(source, candidate, options) {
    if (source === candidate || options.citations === false || options.automaticParameterNames === false ||
        !/\|\s*(?:title|titulo|idioma|language|archive-date|archive-url)\s*=/.test(source)) return source;
    const duplicates = options.automaticParameterDuplicates !== false && /\|\s*(?:título|língua)\s*=/.test(source);
    const notes = /\{\{\s*[Nn]re\s*\|/.test(source);
    if (!duplicates && !notes) return source;
    const original = v2217ReferenceOwnerContext(source);
    const changed = original.nodes.flatMap(node => {
        const raw = source.slice(node.start, node.end);
        let edits = duplicates ? v25CitationEqualAliases(raw) : [];
        if (!edits.length && notes && original.nodes.some(outer => outer.start < node.start && node.end < outer.end &&
            /^\{\{\s*[Nn]re\s*\|\s*$/.test(source.slice(outer.start, node.start)) &&
            /^\s*\}\}$/.test(source.slice(node.end, outer.end)))) edits = v25NoteCiteKeys(raw);
        if (!edits.length || !v2217ReferenceLiteralCall(source, node, original) &&
            !v25TransparentCitationOwner(source, node, original)) return [];
        return [{ node, replacement: v24SyntaxApply(raw, edits) }];
    });
    if (!changed.length) return source;
    const current = v2217ReferenceOwnerContext(candidate);
    const owners = context => context.nodes.filter(node => node.size === 2);
    const oldNodes = owners(original);
    const newNodes = owners(current);
    if (oldNodes.length !== newNodes.length) return source;
    const position = new Map(oldNodes.map((node, index) => [node.start + ':' + node.end, index]));
    const edits = [];
    for (const { node, replacement } of changed) {
        const partner = newNodes[position.get(node.start + ':' + node.end)];
        if (partner && candidate.slice(partner.start, partner.end) === replacement &&
            (v2217ReferenceLiteralCall(candidate, partner, current) ||
                v25TransparentCitationOwner(candidate, partner, current))) {
            edits.push({ start: node.start, end: node.end, text: replacement });
        }
    }
    return edits.length ? v24SyntaxApply(source, edits) : source;
}

function v25CommentedReferenceBank(source, node, view) {
    const raw = source.slice(node.start, node.end);
    if (!/\{\{\s*(?:Referências|Reflist)\s*\|/i.test(raw) || !raw.includes('\x3c!--')) return false;
    const parts = v(raw.slice(2, -2));
    if (!parts) return false;
    const argumentsWithBank = parts.slice(1).filter(part => /^\s*refs\s*=/.test(part.text));
    if (argumentsWithBank.length !== 1) return false;
    const [bank] = argumentsWithBank;
    const start = node.start + 2 + bank.start + bank.text.indexOf('=') + 1;
    const end = node.start + 2 + bank.end;
    const shield = t(source);
    const overlaps = shield.ranges.filter(range => range.start < node.end && node.start < range.end);
    if (!overlaps.length || overlaps.some(range => range.kind !== 'comment' || range.start < start || range.end > end)) return false;
    // Validate the markup owner without treating comments inside a known bank
    // as protection around the enclosing template. Keep the original bytes.
    const state = ce(view, node.start);
    return !['templates', 'tables', 'links', 'external', 'html'].some(kind => state[kind]?.length);
}

function v25NotesHeadingSource(source) {
    const shield = v24SyntaxProtected(source, true);
    if (shield.unclosed.some(range => ['comment', 'nowiki', 'pre', 'syntaxhighlight', 'source'].includes(range.kind))) return null;
    const ignored = new Set(['comment', 'nowiki', 'pre', 'syntaxhighlight', 'source']);
    let cursor = 0;
    let text = '';
    for (const range of shield.ranges) {
        if (!ignored.has(range.kind)) continue;
        text += source.slice(cursor, range.start);
        if (range.kind !== 'comment') text += source.slice(range.start, range.end).replace(/[^\r\n]/g, ' ');
        cursor = range.end;
    }
    return text + source.slice(cursor);
}

function v25CollectorHeadingView(source) {
    return source.replace(/^={2}(?!=)[^\r\n]*$/gm, line =>
        line.replace(/<!--(?:(?!-->)[^\r\n])*-->/g, comment => ' '.repeat(comment.length)));
}

function v25NotesToc(headings, article, merged) {
    const toc = article.querySelectorAll('#toc.toc');
    if (toc.length > 1) return { valid: false };
    if (!toc.length) return { valid: true, links: null };
    const [element] = toc;
    const title = element.querySelector(':scope > .toctitle > #mw-toc-heading');
    if (element.parentElement !== article || element.getAttribute('role') !== 'navigation' ||
        element.getAttribute('aria-labelledby') !== 'mw-toc-heading' || !title) return { valid: false };
    const labels = new Map(headings.map(heading => [heading.id, heading.textContent.trim()]));
    const links = [...element.querySelectorAll('li > a')].map(link => [
        link.getAttribute('href'), link.querySelector('.toctext')?.textContent?.trim()
    ]);
    const newParents = links.filter(([href]) => href === '#Notas_e_referências');
    if (!links.length || newParents.length !== Number(merged) || newParents.some(([, label]) => label !== 'Notas e referências')) {
        return { valid: false };
    }
    if (links.some(([href, label]) => !href?.startsWith('#') || !label || labels.get(href.slice(1)) !== label)) {
        return { valid: false };
    }
    element.remove();
    return { valid: true, links: links.filter(([href]) => href !== '#Notas_e_referências') };
}

function v25EmptyNoteGroup(source, rows, evidence) {
    if (rows.length !== 1 || evidence.uncertain || evidence.unknown.length) return [];
    const [row] = rows;
    if (row.wrapper || !/^\{\{\s*[Nn]otas\s*\|\s*grupo\s*=\s*\}\}$/.test(row.raw)) return [];
    const start = source.lastIndexOf('\n', row.start - 1) + 1;
    const next = source.indexOf('\n', row.end);
    const end = next < 0 ? source.length : next;
    if (source.slice(start, row.start).trim() || source.slice(row.end, end).trim() ||
        v2221ReferenceHeadingChain(source, row.start).length ||
        !evidence.calls.some(call => call.group === 'nota' && call.hasBody) ||
        evidence.calls.some(call => call.start > row.start || !['', 'nota', 'lower-alpha'].includes(call.group))) return [];
    const common = evidence.calls.some(call => !call.group);
    if (common && !evidence.calls.some(call => !call.group && call.hasBody)) return [];
    return [{
        start: row.start, end: row.end, text: common ? '{{Notas e referências}}' : '{{Notas}}',
        count: 1, kind: 'reference-explicit-empty-note-group',
        proof: { groups: evidence.calls.map(call => call.group), currentContract: 59102402 }
    }];
}

function v25NoteCollectorWitness(source, inserted) {
    const lead = /^\{\{(Info\/(?:Filme|Objeto))\s*\|([^{}<>]*)\}\}(?=[ \t]*\r?\n)/.exec(source);
    if (!lead) return null;
    const raw = lead[0];
    const parsed = v222Fields(raw);
    const fields = parsed?.fields;
    if (!fields?.length || parsed.parts.length !== fields.length + 1 ||
        new Set(fields.map(field => field.key)).size !== fields.length ||
        fields.some(field => raw.slice(field.keyStart, field.keyEnd) !== field.key ||
            !/^[ \t]*=$/.test(raw.slice(field.keyEnd, field.valueStart)) ||
            /[\[\]{}<>|&\r\n]/.test(field.value.trim()))) return null;
    const rows = [...source.matchAll(/(?:^|\n)(\{\{(?:Referências|Notas e referências)\}\})(?=[ \t]*(?:\r?\n|$))/g)];
    if (rows.length !== 1) return null;
    const [row] = rows;
    const combined = row[1] === '{{Notas e referências}}';
    if (combined && !inserted) return null;
    const start = row.index + Number(row[0].startsWith('\n'));
    let middle = source.slice(raw.length, start);
    const notes = '{{Notas}}\n\n';
    if (inserted && !combined) {
        if (!middle.endsWith(notes)) return null;
        middle = middle.slice(0, -notes.length);
    }
    const tail = source.slice(start + row[1].length).trim();
    if (tail && !/^\{\{Portal3(?:\|[\p{L}\p{N} .,'’()-]+){1,10}\}\}$/u.test(tail)) return null;
    const observed = O(middle, true);
    if (observed.unclosed.length || observed.empties.length || observed.helpers.length || observed.refs.length !== 2 ||
        !observed.refs.every(ref => ref.valid && !ref.container && !!ref.body?.trim() && !/[<>{}\[\]#&%]/.test(ref.body)) ||
        !observed.refs.some(ref => ref.group === 'nota' && Object.keys(ref.attrs).length === 1) ||
        !observed.refs.some(ref => !ref.group && !Object.keys(ref.attrs).length)) return null;
    const prose = n(middle, observed.refs.map(ref => ({ start: ref.start, end: ref.end, text: ' ' })));
    if (/[<>{}\[\]#&%]|^={2,6}|__/m.test(prose)) return null;
    return {
        combined, signature: JSON.stringify([lead[1], fields.map(field => [field.key, field.value.trim()]), middle]),
        after: inserted ? source : source.slice(0, start) + notes + source.slice(start),
        merged: inserted ? source : source.slice(0, start) + '{{Notas e referências}}' + source.slice(start + row[1].length)
    };
}

function v25RebaseNoteProof(source, options) {
    const proof = options.noteRendererProofSource;
    if (typeof proof !== 'string' || options.namespaceNumber !== 0 || options.sectionOnly || options.references === false ||
        options.discussionPage || options.contentModel && options.contentModel !== 'wikitext' ||
        options.noteRendererProofs?.length !== 1 || options.noteRendererProofs[0]?.group !== 'nota' ||
        options.noteRendererProofs[0]?.missing !== true) return null;
    const original = v25NoteCollectorWitness(proof, false);
    const present = original && v25NoteCollectorWitness(source, false);
    return present && original.signature === present.signature ? present : null;
}

function v25NoteProofOptions(source, options) {
    if (source === options.noteRendererProofSource || !v25RebaseNoteProof(source, options)) return options;
    return { ...options, noteRendererProofSource: source };
}

function v25NoteCollectorProjection(source, candidate, options) {
    if (source === candidate || typeof options.noteRendererProofSource !== 'string' ||
        !candidate.includes('{{Notas}}\n\n{{Referências}}') && !candidate.includes('{{Notas e referências}}')) return source;
    const previous = v25RebaseNoteProof(source, options);
    const next = previous && v25NoteCollectorWitness(candidate, true);
    if (!next || previous.signature !== next.signature) return source;
    return next.combined && options.unifiedNotesReferences !== false ? previous.merged : previous.after;
}

function patchFactory(source) {
    source = editBetween(source, 'function v2221ReferenceDescriptor(', 'function v2221ReferenceNativeRow(', body =>
        replaceOnce(body, 'function v2221ReferenceDescriptor(e){', [
            'function v2221ReferenceDescriptor(e){const native=e25CollectorNamespace(e);',
            'if(native!==e){const descriptor=v2221ReferenceDescriptor(native);if(descriptor)return{...descriptor,raw:e};}'
        ].join('')));
    source = editBetween(source, 'function v2222LayoutHeadingEdits(', 'function v2222LayoutEdits(', body =>
        replaceOnce(body, String.raw`/\[\[[^\]\n]*#(?:See also|Veja tambem|Veja também|Ver tambem|Leia na Wikipédia|Lei na Wikipédia)(?:\||\]\])/i.test(t.view)`,
            'e25HeadingAliasProtected(e,o[2],cfg)'));
    source = editBetween(source, 'function v22222CombinedCollectorEdits(', 'function v2221ReferenceCollectorEdits(', body =>
        v25EmptyNoteGroup.toString() + '\n' + replaceOnce(body, '    if (evidence.uncertain) return [];',
            '    if (evidence.uncertain) return [];\n' +
            '    const blankGroup = v25EmptyNoteGroup(source, rows, evidence);\n    if (blankGroup.length) return blankGroup;')
            .replace(' || cfg.headings === false', ''));
    source = editBetween(source, 'function v241NotesCandidate(', 'function v241NotesSnapshot(', body => {
        body = replaceOnce(body, ' || cfg.headings === false', '');
        body = replaceOnce(body, 'const rows = [...source.matchAll(prefix)];',
            'const rows = [...v25CollectorHeadingView(source).matchAll(prefix)];');
        body = replaceOnce(body, '        const replacement = ', [
            '        const comments = [source.slice(start, noteStart), source.slice(refBlock, refStart)]',
            '            .flatMap(value => value.match(/<!--(?:(?!-->)[^\\r\\n])*-->/g) || []);',
            "        const replacement = (comments.length ? comments.join('\\n') + '\\n' : '') + "
        ].join('\n'));
        return v25CollectorHeadingView.toString() + '\n' + body;
    });
    source = editBetween(source, 'function v22222NeutralNoteTemplate(', 'function v22222CollectorEvidence(', body =>
        replaceOnce(body, '    return V22222_NOTE_NEUTRAL.has(title);',
            String.raw`    if (/^(?:Portal|Portal2|Barra de portal)$/.test(title) &&
        /^\{\{\s*[^|{}<>\r\n]+(?:\|[\p{L}\p{N} .,'’()-]+)+\}\}$/u.test(raw)) return true;
    if (v23PinnedFooterStub(raw) || title === 'Esboço' && parsedTemplate(raw).parts.length === 1) return true;
    return V22222_NOTE_NEUTRAL.has(title);`));
    source = editBetween(source, 'function v2221ReferenceRows(', 'function v2221ReferenceBankAliasEdits(', body =>
        v25CommentedReferenceBank.toString() + '\n' + body);
    source = editBetween(source, 'function v2221ReferenceRows(', 'function v2221ReferenceBankAliasEdits(', body =>
        replaceOnce(body, '!v2221ReferenceOutside(e,t.start,t.end,n)',
            '!v2221ReferenceOutside(e,t.start,t.end,n)&&!v25CommentedReferenceBank(e,t,n)'));
    source = editBetween(source, 'function v241KeepsFollowingSubsection(', 'function v241KeepsCollectorHierarchy(', body =>
        v25NotesHeadingSource.toString() + '\n' +
        'function v241KeepsFollowingSubsection(source, end) {\n' +
        '    const headings = v25NotesHeadingSource(source.slice(end));\n' +
        '    if (headings === null) return false;\n' +
        '    const next = /^([=]{2,6})(?![=])[^\\r\\n]+?\\1[ \\t]*\\r?$/m.exec(headings);\n' +
        '    return !next || next[1].length === 2;\n}\n');
    source = editBetween(source, 'function v241NotesSnapshot(', 'function v241SameNotesRendering(', body => {
        const start = body.indexOf("    const toc = article.querySelectorAll('#toc.toc');");
        const end = body.indexOf('    const markers =', start);
        assert(start >= 0 && end > start, 'Missing native TOC comparison');
        body = body.slice(0, start) + body.slice(end);
        body = replaceOnce(body, "    const headings = [...article.querySelectorAll('h1,h2,h3,h4,h5,h6')];",
            "    const headings = [...article.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(heading => !heading.closest('#toc.toc'));\n" +
            '    const toc = v25NotesToc(headings, article, merged);\n    if (!toc.valid) return null;');
        return v25NotesToc.toString() + '\n' + replaceOnce(body,
            'return { html: article.outerHTML, structure };', 'return { html: article.outerHTML, structure, toc: toc.links };');
    });
    source = replaceOnce(source, 'return !!candidate && original.html === candidate.html &&',
        'return !!candidate && original.html === candidate.html &&\n' +
        '        (!original.toc || !candidate.toc || JSON.stringify(original.toc) === JSON.stringify(candidate.toc)) &&');
    source = editBetween(source, 'function v2222CitationOwnerScope(', 'function v2222CitationStateOwners(', body =>
        replaceOnce(body, 'let call = e.v2217ReferenceLiteralCall(source, node, context);',
            'let call = e.v2217ReferenceLiteralCall(source, node, context) || e.v25TransparentCitationOwner(source, node, context);'));
    source = editBetween(source, 'function v2221ReferenceDefinitionEdits(', 'function v2221ReferenceWellFormedOwners(', body => {
        body = replaceOnce(body, 'for(const e of t.refs){if(!e.attrs?.name)continue;const t=JSON.stringify([e.group,e.attrs.name]);',
            'const positions=e25CitePositions(e,t).sites;for(const e of t.refs){if(!e.attrs?.name)continue;const position=positions.get(e.start);if(!position)continue;const t=position.rawIdentity;');
        body = replaceOnce(body, 't.some(e=>!e.valid||!e.attrs||!Y(e.attrs))',
            't.some(e=>!positions.get(e.start)?.valid||!e.attrs||!Y(e.attrs))');
        return body;
    });
    source = editBetween(source, 'function v2221ReferenceOrphanEdits(', 'function v2221ReferenceNamesEdits(', body => {
        const start = body.indexOf('const t=O(e)');
        const end = body.indexOf('o.push({start:t.start');
        assert(start >= 0 && end > start, 'Missing original orphan planner');
        const head = [
            'const o=[]; if(!v2221ReferenceWellFormedOwners(e))return o;',
            'const observed=O(e,true), rows=v2221ReferenceRows(e), {sites,definitions}=e25CitePositions(e,observed);',
            'const closed=new Map(); for(const t of Ce(e).refs){',
            'const site=sites.get(t.start);',
            'if(!t.eligible||!t.name||t.body!==null||!Y(t.attrs,true)||!site?.valid||site.bank||site.scope||definitions.has(site.identity))continue;',
            'if(!closed.has(t.group))closed.set(t.group,v2221ReferenceClosed(e,rows,t.group));if(!closed.get(t.group))continue;'
        ].join('\n');
        return body.slice(0, start) + head + body.slice(end);
    });
    source = replaceOnce(source, 'v219ReferenceBindingState:Fe,v24SyntaxScan:je',
        'v219ReferenceBindingState:Fe,v25CitePositions:e25CitePositions,v25HeadingAliasProtected:e25HeadingAliasProtected,v25CollectorNamespace:e25CollectorNamespace,v24SyntaxScan:je');
    source = replaceOnce(source, 'function v25CommentedReferenceBank(',
        [v25CiteLiteralRanges, v25NoteCollectorWitness, v25RebaseNoteProof, v25NoteProofOptions, v25NoteCollectorProjection]
            .map(fn => fn.toString()).join('\n') + '\nfunction v25CommentedReferenceBank(');
    return replaceOnce(source, 'v2221ReferenceRows:v2221ReferenceRows,',
        'v25CiteLiteralRanges:v25CiteLiteralRanges,v25NoteProofOptions:v25NoteProofOptions,v25NoteCollectorProjection:v25NoteCollectorProjection,v2221ReferenceRows:v2221ReferenceRows,');
}

function v25RecoveryPolicy(requested, enabled, omitted) {
    const cfg = v2214RecoveryOptions(requested, enabled);
    if (!cfg || omitted === undefined) return cfg;
    const owners = new Map([
        ['bareReferences', 'references'], ['automaticInfoboxImages', 'biography'], ['infoboxes', 'biography']
    ]);
    if (!owners.has(omitted) || !enabled.includes(owners.get(omitted)) || cfg[omitted] === false) return null;
    return { ...cfg, [omitted]: false };
}

function* v25RecoverOneRejectedRule(job, result, verified) {
    if (!result || result.text === job.source) return null;
    const requested = job.options || {};
    const enabled = V2214_RECOVERY_GROUPS.map(([group]) => group);
    const edits = new Set((result.changes || []).map(change => change.id));
    const experiments = [['bareReferences', 'bareReferences'],
        ['biographyImages', 'automaticInfoboxImages'], ['biographyImages', 'infoboxes']];
    for (const [marker, option] of experiments) {
        if (!edits.has(marker)) continue;
        const cfg = v25RecoveryPolicy(requested, enabled, option);
        if (!cfg) continue;
        const certificate = v2214RecoveryCertificate(job.source, requested, cfg, enabled, job.localSafetyContext ?? null, option);
        if (!certificate) continue;
        try {
            const candidate = yield* calculationSteps({
                ...job, options: cfg, localSafetyOptionsSnapshot: JSON.stringify(cfg),
                v2214Trial: true, v2234DeferCount: true
            });
            if (candidate.text !== job.source && verified(candidate) &&
                (marker !== 'biographyImages' || !candidate.changes.some(change => change.id === 'biographyImages'))) {
                return { ...candidate, automaticRecovery: certificate, v231Partial: true };
            }
        } catch (error) {
            if (error?.noFallback) throw error;
        }
    }
    return null;
}

function v25QuoteAfterClosedStructure(source, options) {
    if (typeof source !== 'string' || options.namespaceNumber !== 0 || options.sectionOnly ||
        options.discussionPage || options.pageRedirect || options.pageDisambiguation ||
        options.references === false || options.markup === false || options.contentModel && options.contentModel !== 'wikitext' ||
        options.model && options.model !== 'wikitext' ||
        !/(?:<t[dh]>[^<>{}]*<\/table>|\[\[[^[\]\r\n]+\r?\n\|\}|\]\]\}\})/i.test(source) ||
        !/<ref[ \t]+name[ \t]*=[ \t]*[A-Za-z][A-Za-z0-9_-]*[ \t]*>/i.test(source)) return [];
    const scanner = v24SyntaxScan(source);
    if (!scanner.issues.length || v2217AuthoredCiteFragments(source, options).length) return [];
    const view = v219NativeReferenceObserver(source, true).view;
    const regions = [];
    for (const expression of [
        /^<table(?:[ \t]+class="wikitable")?>[ \t\r\n]*<tr>[ \t\r\n]*<t[dh]>[^<>{}]*<\/table>[ \t]*\r?$/gim,
        /^\{\|[^\r\n]*\r?\n(?:[^\r\n]*\r?\n)*?\|\}[ \t]*\r?$/gm,
        /^\{\{(?:Info\/[^\r\n{}<>|]+|Infobox(?: [^\r\n{}<>|]+)?)\|[^{}\[\]<>]+\]\]\}\}[ \t]*\r?$/gim
    ]) {
        for (const match of view.matchAll(expression)) {
            const { index: start } = match;
            const end = start + match[0].length;
            const raw = source.slice(start, end);
            if (raw !== match[0] || /^[: ]*\{\|/m.test(raw.slice(1)) ||
                raw.startsWith('{|') && /[<>]/.test(raw) ||
                /<\/?\s*(?:ref|references|includeonly|noinclude)\b|\{\{|\}\}|__\w+__/i.test(raw.slice(2, -2))) continue;
            const parent = v24SyntaxContext(view, start);
            if (!parent || Object.values(parent).some(items => items.length)) continue;
            if (!scanner.issues.some(issue => start <= issue.start && issue.start < end)) continue;
            regions.push({ start, end, text: raw.replace(/[^\r\n]/g, ' ') });
        }
    }
    if (!regions.length || !scanner.issues.every(issue =>
        regions.some(region => region.start <= issue.start && issue.start < region.end))) return [];
    const masked = v24SyntaxApply(source, regions);
    if (v24SyntaxScan(masked).issues.length) return [];
    const beforeObserver = v219NativeReferenceObserver(source, true);
    const isolated = v219NativeReferenceObserver(masked, true);
    if (beforeObserver.unclosed.length || beforeObserver.empties.length ||
        beforeObserver.refs.length !== isolated.refs.length || beforeObserver.helpers.length !== isolated.helpers.length) return [];
    const protectedRanges = v219StageProtectedRanges(masked, options, true, [], true);
    const boundary = Math.max(...regions.map(region => region.end));
    const edits = [];
    for (const [ordinal, ref] of isolated.refs.entries()) {
        if (ref.start < boundary || !ref.valid || ref.container ||
            !ref.renderer.valid || !ref.body?.trim() || beforeObserver.refs[ordinal].raw !== ref.raw ||
            beforeObserver.refs[ordinal].group !== ref.group || beforeObserver.refs[ordinal].body !== ref.body ||
            protectedRanges.some(range => range.start < ref.end && ref.start < range.end)) continue;
        const owner = v219IndexedSyntaxContext(masked, ref.start);
        if (!owner || Object.values(owner).some(items => items.length)) continue;
        const opening = /^<ref([ \t]+name[ \t]*=[ \t]*)([A-Za-z][A-Za-z0-9_-]*)([ \t]*)>$/i.exec(ref.raw);
        if (!opening || ref.attrs.name !== opening[2] || Object.keys(ref.attrs).length !== 1) continue;
        const text = ref.raw.slice(0, 4) + opening[1] + '"' + opening[2] + '"' + opening[3] + '>';
        const edit = { start: 0, end: ref.raw.length, text, ruleId: 'refAttributes' };
        edits.push({ ordinal, start: ref.start, end: ref.end, text: text + source.slice(ref.start + ref.raw.length, ref.end), local: [edit] });
    }
    return edits;
}

function v25CiteLiteralRanges(view) {
    const ranges = [];
    for (const match of view.matchAll(/\[\[([^[\]{}<>\r\n|]+)\|([^[\]{}<>\r\n|]+)\]\]/g)) {
        if (/^(?:\s*)(?:File|Image|Ficheiro|Imagem|Arquivo|Category|Categoria)\s*:/i.test(match[1]) ||
            view[match.index - 1] === '[' || view[match.index + match[0].length] === ']') continue;
        const start = match.index + 3 + match[1].length;
        ranges.push({ start, end: start + match[2].length });
    }
    for (const match of view.matchAll(/(?<!\[)\[(https?:\/\/[^\s[\]{}<>]+)[ \t]+([^[\]{}<>\r\n]+)\]/gi)) {
        const end = match.index + match[0].length - 1;
        ranges.push({ start: end - match[2].length, end });
    }
    for (const match of view.matchAll(/<(code|kbd|samp)[ \t]*>([^<>{}\[\]\r\n]+)<\/\1[ \t]*>/gi)) {
        const start = match.index + match[0].indexOf('>') + 1;
        ranges.push({ start, end: start + match[2].length });
    }
    return ranges;
}

function v25ReadAuthoredCiteFragments(source, cfg, labelsFor) {
    const original = v23ReadAuthoredCiteFragments(source, cfg);
    if (!original.some(item => item.kind === 'visible-literal-cite-target')) return original;
    const labels = labelsFor(v219NativeReferenceObserver(source, true).view);
    return original.filter(item => item.kind !== 'visible-literal-cite-target' ||
        !labels.some(label => label.start <= item.start && item.end <= label.end));
}

function v25HeadingAliasProtected(source, heading, options) {
    const key = v2217HeadingKey(heading);
    return v2217HeadingInventory(source, options).groups.some(group => group[0] === key);
}

function v25ApplyLateCiteQuotes(result, options) {
    const edits = v25QuoteAfterClosedStructure(result.text, options);
    if (!edits.length) return result;
    const changes = result.changes.map(change => ({ ...change }));
    const count = changes.find(change => change.id === 'refAttributes');
    if (count) count.count += edits.length;
    else changes.push({ id: 'refAttributes', label: 'Sintaxe de referências', count: edits.length });
    return { ...result, text: v24SyntaxApply(result.text, edits), changes };
}

function patchCore(source) {
    const receiver = /return (\w+)\.v2239IndependentPreflight\(/.exec(source)?.[1];
    assert(receiver, 'Missing shared preservation rules receiver');
    const notes = 'function automaticMissingNoteCollector(e,cfg,t=()=>{}){';
    source = replaceOnce(source, notes, notes+'cfg='+receiver+'.v25NoteProofOptions(e,cfg);');
    source = replaceOnce(source, 'function v219NativeCollectorGroups(e){', String.raw`
function v25CollectorNamespace(raw){return raw.replace(/^(\{\{\s*)(:?\s*(?:pre|predefinição|template)\s*:\s*)/i,(_,start,prefix)=>start+' '.repeat(prefix.length))}
function v219NativeCollectorGroups(e){e=v25CollectorNamespace(e);`);
    source = editBetween(source, 'function scanRendererRanges(e){', 'function v219NativeReferenceRendererContext(', body =>
        replaceOnce(body, 'const r=v219BankSourceDescriptor(e.slice(t.start,t.end));if(r)',
            'const i=e.slice(t.start,t.end);if(v219BankSourceDescriptor(i)||v25CollectorNamespace(i)!==i&&v219NativeCollectorGroups(i).recognized)'));
    source = editBetween(source, 'function v219NativeReferenceRendererContext(', 'function v219BareHtmlCollectorAllowed(', body =>
        replaceOnce(body, 'const n=a[0],r=v219BankSourceDescriptor(e.slice(n.start,n.end));',
            'const n=a[0],o=e.slice(n.start,n.end),p=v25CollectorNamespace(o),r=v219BankSourceDescriptor(p);'+
            'if(p!==o&&!r&&v219NativeCollectorGroups(p).recognized)e=e.slice(0,n.start)+p+e.slice(n.end);'));
    source = editBetween(source, 'function v2222PreviousHeadingFragmentView(', 'function v2217HeadingFragmentView(', body => {
        const match = /v219NativeReferenceObserver\((\w+)\)\.view,(\w+)=\[\]/.exec(body);
        assert(match, 'Missing heading-fragment view');
        const [, input] = match;
        return replaceOnce(body, match[0], match[0].slice(0, -2) +
            '/#|%|&(?:num|#)/i.test('+input+')?'+receiver+'.v25CiteLiteralRanges(t):[]');
    });
    source = editBetween(source, 'function v2217HeadingProducers(', 'function v2217HeadingInventory(', body =>
        replaceOnce(body, ')/i.test(e[2]),value:', ')/i.test(e[2].replace(/&amp;/gi,\'\')),value:'));
    source = editBetween(source, 'function*calculationSteps(', 'function calculate(', body => {
        const entry = /(\w+)=yield\*cleanupStages\(.+?\);(?=if\(e.kind==='refresh'\))/.exec(body);
        assert(entry, 'Missing final cleanup step before preservation');
        return replaceOnce(body, entry[0], entry[0]+'if(e.kind===\'adjust\')'+entry[1]+'=v25ApplyLateCiteQuotes('+entry[1]+',cfg);');
    });
    const scopedEntry = /function v2239ScopedReferenceEdits\(([^,]+),\s*cfg\)\s*\{/g;
    const match = [...source.matchAll(scopedEntry)];
    assert.equal(match.length, 1, 'Missing scoped reference planner');
    source = replaceOnce(source, match[0][0], [v25QuoteAfterClosedStructure,v25ApplyLateCiteQuotes,v25HeadingAliasProtected].map(fn=>fn.toString()).join('\n')+'\n'+match[0][0] +
        'const v25LateQuotes=v25QuoteAfterClosedStructure('+match[0][1]+',cfg);if(v25LateQuotes.length)return v25LateQuotes;');
    source = editBetween(source, 'function v2217AuthoredCiteFragments(', 'function v23LiteralCitationAngle(', body => {
        assert.equal(body.split('v23ReadAuthoredCiteFragments(').length, 3, 'Expected both Cite fragment-reader calls');
        return v25ReadAuthoredCiteFragments.toString() + '\n' +
            body.replace(/v23ReadAuthoredCiteFragments\((\w+),\s*cfg\)/g,
                (_, input) => 'v25ReadAuthoredCiteFragments('+input+',cfg,'+receiver+'.v25CiteLiteralRanges)');
    });
    source = replaceOnce(source, 'function v2214RecoveryCertificate(e,t,n,r,a){const i=v2214RecoveryOptions(t,r);',
        v25RecoveryPolicy.toString() + '\n' +
        'function v2214RecoveryCertificate(e,t,n,r,a,omittedRule){const i=v25RecoveryPolicy(t,r,omittedRule);');
    source = editBetween(source, 'function v2214RecoveryCertificate(', 'function v2214EffectiveResultOptions(', body =>
        replaceOnce(body, 'enabledGroups:r.slice(),contextSnapshot:a??null',
            'enabledGroups:r.slice(),contextSnapshot:a??null,...(omittedRule?{omittedRule}:{})'));
    source = editBetween(source, 'function v2214EffectiveResultOptions(', 'function v2214RecoveryJobAllowed(', body =>
        replaceOnce(body, 'cfg=v2214RecoveryOptions(r,i.enabledGroups)',
            'cfg=v25RecoveryPolicy(r,i.enabledGroups,i.omittedRule)'));
    source = replaceOnce(source, 'function*v2214RecoverLocalAdjustment(',
        v25RecoverOneRejectedRule.toString() + '\nfunction*v2214RecoverLocalAdjustment(');
    source = editBetween(source, 'function*v2214RecoverLocalAdjustment(', 'function v2214ReferenceActivationIndex(', body => {
        const fallback = /try\{const (?:outside|t)=yield\*\s*v23RecoverOutsideUncertainReferences\(e,a\);/.exec(body);
        assert(fallback, 'Missing local recovery fallback');
        return replaceOnce(body, fallback[0],
            'const repairedSingleRule=yield*v25RecoverOneRejectedRule(e,a,verified);if(repairedSingleRule)return repairedSingleRule;'+
            fallback[0]);
    });
    const head = 'function v241Uncachedv219ReferenceBindingState(';
    source = editBetween(source, head, 'function v219RawNamedReferenceInventory(', body => {
        const start = body.indexOf('const o=[];for(const t of rendererRanges(i.view))');
        const end = body.indexOf('const key=', start);
        assert(start >= 0 && end > start, 'Missing native collector classification');
        return [v25CiteCollectors, v25CitePositions, v25CiteNewUnresolved, v25TransparentCitationOwner, v25NoteCiteReader,
            v25NoteCiteKeys, v25CitationEqualAliases, v25CitationAliasProjection].map(fn => fn.toString()).join('\n') + '\n' +
            body.slice(0, start) + 'const o=v25CiteCollectors(e,i);' + body.slice(end);
    });
    source = replaceOnce(source,
        'v219ReferenceBindingState:v219ReferenceBindingState,v24SyntaxScan:v24SyntaxScan',
        'v219ReferenceBindingState:v219ReferenceBindingState,v25CitePositions:v25CitePositions,v25TransparentCitationOwner:v25TransparentCitationOwner,v25HeadingAliasProtected:v25HeadingAliasProtected,v25CollectorNamespace:v25CollectorNamespace,v24SyntaxScan:v24SyntaxScan');
    source = editBetween(source, 'function v2239ScopedReferenceProjection(', 'function preservationAudit(e,t,n={}){', body => {
        const opening = (edit, ref, original) =>
            'const opening = '+edit+".local.find(edit => edit.start === 0 && edit.ruleId === 'refAttributes');" +
            'if (opening && '+ref+'.raw === opening.text) return [{...'+edit+', text: v24SyntaxApply('+original+', [opening])}];';
        if (body.startsWith('function v2239ScopedReferenceProjection(source, candidate, cfg)')) {
            const endpoint = '        return [];\n    });';
            return replaceOnce(body, endpoint, '        ' + opening('edit', 'ref', 'original') + '\n' + endpoint);
        }
        const endpoint = 'return[]});return i.length?';
        return replaceOnce(body, endpoint, opening('n', 'r', 'o') + endpoint);
    });
    const projection = 'e='+receiver+'.v25NoteCollectorProjection(v25CitationAliasProjection(v2239ScopedReferenceProjection(e,t,n),t,n),t,n);';
    source = replaceOnce(source, 'function preservationAudit(e,t,n={}){e=v2239ScopedReferenceProjection(e,t,n);',
        'function preservationAudit(e,t,n={}){const rawCite=v25CiteNewUnresolved(e,t,n);'+projection);
    source = editBetween(source, 'function preservationAudit(e,t,n={}){',
        'function safeComposition(e,t,n={}){', body =>
            replaceOnce(body, ',...r,...a]', ',...r,...a,...(rawCite?[rawCite]:[])]'));
    return replaceOnce(source, 'function safeComposition(e,t,n={}){e=v2239ScopedReferenceProjection(e,t,n);',
        'function safeComposition(e,t,n={}){const rawCite=v25CiteNewUnresolved(e,t,n);if(rawCite)return rawCite.message;'+projection);
}

module.exports = { patchFactory, patchCore };
