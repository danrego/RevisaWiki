'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, anchor, replacement) {
    const at = source.indexOf(anchor);
    assert(at >= 0 && source.indexOf(anchor, at + anchor.length) < 0,
        `Collections source anchor must occur once: ${anchor.slice(0, 110)}`);
    return source.slice(0, at) + replacement + source.slice(at + anchor.length);
}

function editBetween(source, start, end, edit) {
    const first = source.indexOf(start);
    const last = source.indexOf(end, first + start.length);
    assert(first >= 0 && last > first, `Collections source interval is absent: ${start}`);
    return source.slice(0, first) + edit(source.slice(first, last)) + source.slice(last);
}

function v23CitePossibleDefinition(group, name) {
    // Cite normalizes horizontal ASCII space in a quoted name. Use this form
    // only to prove that a reuse cannot safely be declared an orphan.
    return v2221ReferenceKey(group, String(name).replace(/[ \t]+/g, ' ').replace(/^ | $/g, ''));
}

function v23DisjointReferenceCollector(row, groups) {
    if (row.descriptor?.safe) return row.descriptor.groups.every(group => !groups.has(group));
    const collector = /^\{\{[Rr]eferências\|grupo=([\p{L}\p{N}_ -]+)\|nível=0\}\}$/u.exec(row.raw);
    return !!collector && !!collector[1].trim() && !groups.has(collector[1].trim());
}

function v23PinnedFooterStub(raw) {
    if (!/^\{\{[ \t]*(?:[Pp]redefinição:[ \t]*)?[Ee]sboço[- _]/u.test(raw)) return false;
    const title = v2221LayoutHeader(raw);
    return title !== null && v2222FocusedStubRows().some(row => de(title, row.owner)) &&
        v2221LayoutFields(raw)?.fields.length === 0;
}

function v23OrdinaryEndCollector(raw) {
    return /^\{\{(?:[Rr]eferências|[Nn]otas(?: e referências)?)\}\}$/u.test(raw);
}

function v23ImportedReferenceColumnEdits(source, cfg) {
    if (cfg.headings === false || cfg.automaticReferenceCollectorHeadings === false ||
        cfg.multilingual === false || !/\{\{[Ll]istaref[ \t]*\|/.test(source)) return [];
    const { view, rows } = v2215ReferenceCollectorRows(source);
    const read = v219NativeReferenceObserver(source);
    if (read.unclosed.length || read.empties.length) return [];
    const output = [];
    for (const row of rows) {
        const count = /^\{\{[Ll]istaref[ \t]*\|[ \t]*(?:1[ \t]*=[ \t]*)?([1-5])[ \t]*\}\}$/u.exec(row.raw)?.[1];
        if (!count || row.wrapper || !read.refs.some(ref => ref.valid && !ref.group && ref.body?.trim() && ref.end <= row.start)) continue;
        // Local and explicit same-page anchors can make a numeric heading an
        // authored destination. Preserve the old spelling when this is so.
        const fragment = /(?:#|%23)([1-5])(?=[\s_"'\]|<]|$)/gi;
        if ([...view.matchAll(fragment)].some(match => match[1] === count)) continue;
        const startOfLine = source.lastIndexOf('\n', row.start - 1) + 1;
        const endOfLine = source.indexOf('\n', row.end);
        if (source.slice(startOfLine, row.start).trim() || source.slice(row.end, endOfLine < 0 ? source.length : endOfLine).trim()) continue;
        output.push({start: row.start, end: row.end, text: '{{Referências}}', count: 1,
            kind: 'v23-imported-reference-columns', witness: { sourceTitle: 'Listaref', sourceColumns: Number(count), defaultGroup: true }});
    }
    return output;
}

function v23WrappedNotesReferencesEdits(source, cfg) {
    if (!/\{\{[Cc]olunas-lista\s*\|/.test(source) || !v2221ReferenceScope(source, cfg)) return [];
    const view = e.v24SyntaxProtected(source, true).view;
    const edits = [];
    for (const node of b(view).nodes) {
        if (node.depth || node.size !== 2) continue;
        const raw = source.slice(node.start, node.end);
        if (!/^\{\{[Cc]olunas-lista\s*\|/.test(raw) || !v2221ReferenceOutside(source, node.start, node.end, view)) continue;
        const parts = v(raw.slice(2, -2));
        const slots = ve(raw);
        if (parts?.length !== 3 || !slots || slots.size !== 2 || !/^[1-9]$/.test(slots.get('1')?.trim() ?? '')) continue;
        const inner = slots.get('2');
        if (!inner || !/^\s*(?:\{\{[Nn]otas\}\}\s+\{\{[Rr]eferências\}\}|\{\{[Rr]eferências\}\}\s+\{\{[Nn]otas\}\})\s*$/.test(inner)) continue;
        const lineStart = source.lastIndexOf('\n', node.start - 1) + 1;
        const endOfLine = source.indexOf('\n', node.end);
        if (source.slice(lineStart, node.start).trim() || source.slice(node.end, endOfLine < 0 ? source.length : endOfLine).trim()) continue;
        const projected = source.slice(0, node.start) + inner.trim() + source.slice(node.end);
        const edit = v22222CombinedCollectorEdits(projected, cfg).find(entry =>
            entry.start === node.start && entry.end === node.start + inner.trim().length);
        if (edit) edits.push({ ...edit, end: node.end, count: edit.count + 1,
            proof: { ...edit.proof, layoutOwner: 'Colunas-lista', columnArgument: '2' } });
    }
    return edits;
}

function v23TypedCitationImport(raw, parsed) {
    const isSpanishJournal = de(parsed.header, 'Cita publicación');
    const isCatalanWeb = de(parsed.header, 'Ref-web');
    if (!isSpanishJournal && !isCatalanWeb) return null;
    // Cita publicación 46323108 forwards publication, publisher and volume
    // to distinct roles. Ref-web with a Catalan title and access date was
    // rendered against the Portuguese web reader before enabling this form.
    const journal = { título: 'título', titulo: 'título', publicación: 'periódico', volumen: 'volume',
        número: 'número', páginas: 'páginas', página: 'página', apellidos: 'último', apellido: 'último',
        ultimo: 'último', nombre: 'primeiro', primeiro: 'primeiro', fecha: 'data', data: 'data',
        año: 'ano', idioma: 'língua', url: 'url', editorial: 'publicado', ubicación: 'local',
        fechaacceso: 'acessodata', urlarchivo: 'arquivourl', fechaarchivo: 'arquivodata',
        doi: 'doi', issn: 'issn', pmid: 'pmid', pmc: 'pmc' };
    const web = { títol: 'título', url: 'url', obra: 'obra', editor: 'publicado', consulta: 'acessodata', llengua: 'língua' };
    const keys = isSpanishJournal ? journal : web;
    const seen = new Set();
    const edits = [];
    for (const field of parsed.fields) {
        const target = Object.hasOwn(keys, field.key) && keys[field.key];
        if (!target || seen.has(target) || raw.slice(field.keyStart, field.keyEnd) !== field.key ||
            !/^[ \t]*=$/.test(raw.slice(field.keyEnd, field.valueStart)) ||
            /[{}<>\u0000-\u0008\u000b-\u001f\u007f]/.test(field.value)) return null;
        if (['url', 'arquivourl'].includes(target) && !v2222CitationLiteralURL(field.value.trim())) return null;
        if (['data', 'acessodata', 'arquivodata'].includes(target)) {
            const value = field.value.trim();
            const partial = target === 'data' && /^[1-9]\d{3}(?:-(?:0[1-9]|1[0-2]))?$/.test(value);
            if (!partial && (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value) || !v2222CitationDateIdentity(value))) return null;
        }
        if (isCatalanWeb && field.key === 'editor' &&
            !/\b(?:Premsa|Edicions|Editorial|Press|Verlag|Universitat|Fundació|Institut|Associació|Ministeri|Departament|Generalitat)(?:\b|$)/iu.test(field.value)) return null;
        seen.add(target);
        edits.push({ start: field.keyStart, end: field.keyEnd, text: target });
    }
    const has = key => parsed.fields.some(field => field.key === key && field.value.trim());
    if (isSpanishJournal && (!has('publicación') || !(has('título') || has('titulo')) ||
        seen.has('primeiro') && !seen.has('último') || seen.has('arquivourl') !== seen.has('arquivodata') ||
        seen.has('ano') && seen.has('data'))) return null;
    if (isCatalanWeb && (!has('títol') || !has('url') || !has('consulta'))) return null;
    const targetTitle = isSpanishJournal ? 'Citar periódico' : 'Citar web';
    const padded = parsed.header.replace(/^([ \t]*).*?([ \t]*)$/, '$1' + targetTitle + '$2');
    const output = e.v24SyntaxApply(raw, [{ start: 2, end: 2 + parsed.header.length, text: padded }, ...edits]);
    const context = v2222CitationContext(output);
    const reader = context && v2215CitationReader(context);
    if (!reader || [...seen].some(field => !v222CitationTargetAccepted(context, field, reader))) return null;
    return output;
}

function v23CitationTrailingAccess(field, roles, fields, reader) {
    if (!roles.includes('UrlAccess') || !v2221CitationAccessReader(reader)) return null;
    const format = /^([ \t]*)(subscription)[.;]([ \t]*)$/.exec(field.value);
    if (!format) return null;
    const urls = fields.filter(item => v222CitationRoles(item.key, reader).includes('URL'));
    const incompatible = ['ArchiveURL', 'ChapterURL', 'DeadURL', 'UrlStatus', 'SubscriptionRequired', 'RegistrationRequired'];
    if (urls.length !== 1 || !v2222CitationLiteralURL(urls[0].value.trim()) || fields.some(item =>
        item.value.trim() && v222CitationRoles(item.key, reader).some(role => incompatible.includes(role)))) return null;
    return format[1] + 'subscrição' + format[3];
}

function v23EncyclopediaHasEntry(fields, reader) {
    if (reader.module !== 'Módulo:Citar enciclopédia' || reader.oldid !== 49700072) return false;
    const has = role => fields.some(field => field.value.trim() && v222CitationRoles(field.key, reader).includes(role));
    return has('Chapter') && has('Encyclopedia');
}

function patchFactory(source) {
    source = editBetween(source, 'function v2221ReferenceOrphanEdits(', 'function v2221ReferenceNamesEdits(', body =>
        v23CitePossibleDefinition.toString() + '\n' + body.replaceAll('v2221ReferenceKey(', 'v23CitePossibleDefinition('));
    source = editBetween(source, 'function v2221ReferenceBankAliasEdits(', 'function v2221ReferenceHeadingChain(', body => {
        body = replaceOnce(body,
            "if(!a||a.size!==1||!a.has('referências'))continue;const s=a.get('referências');",
            "if(!a||a.size!==1)continue;const bankKey=[...a.keys()][0];if(!['referências','referencias','ref'].includes(bankKey))continue;const s=a.get(bankKey);");
        return replaceOnce(body, String.raw`const f=v(i.raw.slice(2,-2)),d=f?.slice(1).find(e=>/^\s*referências\s*=/.test(e.text));if(!d)continue;const p=i.start+2+d.start+d.text.indexOf('referências'),m={start:p,end:p+'referências'.length`,
            String.raw`const f=v(i.raw.slice(2,-2));if(f?.length!==2)continue;const d=f[1];if(d.text.trimStart().split(/[\s=]/,1)[0]!==bankKey)continue;const p=i.start+2+d.start+d.text.indexOf(bankKey),m={start:p,end:p+bankKey.length`);
    });
    source = replaceOnce(source, 'function v22222CombinedCollectorEdits(source, cfg) {',
        v23DisjointReferenceCollector.toString() + '\nfunction v22222CombinedCollectorEdits(source, cfg) {');
    source = replaceOnce(source,
        '    if (v2221ReferenceOpaqueConsumers(source, rows).length) return [];\n    const hasAnyGrouped',
        '    const ordinaryGroups = new Set(["", ...V22222_NOTE_GROUPS]);\n' +
        '    if (v2221ReferenceOpaqueConsumers(source, rows).some(owner => !rows.some(row =>\n' +
        '        row.start === owner.start && row.end === owner.end && v23DisjointReferenceCollector(row, ordinaryGroups)))) return [];\n' +
        '    const hasAnyGrouped');
    source = replaceOnce(source,
        '(!row.descriptor?.safe || row.descriptor.groups.some(group => targetNoteGroups.has(group)))',
        '!v23DisjointReferenceCollector(row, targetNoteGroups)');
    source = editBetween(source, 'function v2221ReferenceDescriptor(', 'function v2221ReferenceNativeRow(', body =>
        replaceOnce(body, 'u=!!Re(n)||', "u=!!Re(n)||r==='references:'&&t.parts.length===1||"));
    source = replaceOnce(source, 'function v2221ReferenceCollectorEdits(source, cfg = {}) {\n    const edits = v22222CombinedCollectorEdits(source, cfg);',
        v23WrappedNotesReferencesEdits.toString() + '\nfunction v2221ReferenceCollectorEdits(source, cfg = {}) {\n' +
        '    const edits = v22222CombinedCollectorEdits(source, cfg).concat(v23WrappedNotesReferencesEdits(source, cfg));');
    source = editBetween(source, 'function v2221LayoutFooterKind(', 'function v2221LayoutPortalPresence(', body =>
        v23PinnedFooterStub.toString() + '\n' + replaceOnce(body, 'return v2221LayoutProfile(e,cfg)?.role||',
            "if(v23PinnedFooterStub(e))return 'stub';return v2221LayoutProfile(e,cfg)?.role||"));
    source = replaceOnce(source, "return rt(e)||v2221LayoutNamed(e,['Correlatos','Wikiversidade'])",
        "return rt(e)||v2221LayoutNamed(e,['Correlatos','Wikiversidade','Wikinotícias'])");
    source = editBetween(source, 'function v2221LayoutColumnsEdits(', 'function v2221LayoutHeadingColumns(', body =>
        v23OrdinaryEndCollector.toString() + '\n' + replaceOnce(body,
            "if(!v2221LayoutSister(t)&&!['navbox','authority','portal','stub','sort','coord','taxonbar'].includes(v2221LayoutFooterKind(t,cfg)))return false;",
            "if(!v2221LayoutSister(t)&&!v23OrdinaryEndCollector(t)&&!['navbox','authority','portal','stub','sort','coord','taxonbar'].includes(v2221LayoutFooterKind(t,cfg)))return false;"));
    source = replaceOnce(source, 'function v2222CitationImport(e){',
        v23TypedCitationImport.toString() + '\nfunction v2222CitationImport(e,cfg={}){');
    source = editBetween(source, 'function v2222CitationImport(', 'function v2222CitationImportCount(', body =>
        replaceOnce(body, 'if(!t||t.parts.length!==t.fields.length+1)return null;',
            'if(!t||t.parts.length!==t.fields.length+1)return null;const typed=cfg.automaticParameterNames!==false&&v23TypedCitationImport(e,t);if(typed)return typed;'));
    source = editBetween(source, 'function v2222CitationHeadersPlan(', 'function v2222CitationHeadersProof(', body =>
        replaceOnce(body, 'v2222CitationImport(n);', 'v2222CitationImport(n,cfg);'));
    source = replaceOnce(source, 'function v2222CitationValue(e,t,n,r){',
        v23CitationTrailingAccess.toString() + '\nfunction v2222CitationValue(e,t,n,r){const access=v23CitationTrailingAccess(e,t,n,r);if(access!==null)return access;');
    source = editBetween(source, 'function v2221CitationValuesPlan(', 'function v2221CitationValuesProof(', body =>
        v23EncyclopediaHasEntry.toString() + '\n' + replaceOnce(body,
            'if(u.length<=1&&(!u.length||!u[0].value.trim())&&f.length===1&&',
            'if(!v23EncyclopediaHasEntry(l,s)&&u.length<=1&&(!u.length||!u[0].value.trim())&&f.length===1&&'));
    // The archive reader independently authenticates the Ref-web URL and
    // capture. General citation writers still preserve uncertain source roles.
    source = replaceOnce(source, 'function v2222CitationContext(e){const t=j(e);',
        'function v2222CitationContext(e, archiveRead=false){const t=j(e, archiveRead);');
    source = replaceOnce(source, '    const ctx = v2222CitationContext(raw);\n    const reader = ctx && v2215CitationReader(ctx);',
        '    const ctx = v2222CitationContext(raw, true);\n    const reader = ctx && v2215CitationReader(ctx);');
    source = editBetween(source, 'function v223ArchiveCitation(', 'function v223ArchiveLocalProof(', body =>
        body.replaceAll('v2222CitationContext(entry.raw)', 'v2222CitationContext(entry.raw, true)'));
    return source;
}

function v23RedundantMixedTableCloser(source, end, start) {
    // A native close on the next line already owns this boundary. Do not
    // remove an HTML close if an earlier genuine HTML table may own it.
    const next = /^[ \t]*\|\}[ \t]*(?:\r?\n|$)/.exec(source.slice(end));
    if (!next || /<\s*table\b/i.test(source.slice(0, start))) return null;
    return end + next[0].length;
}

function v23TableHeadingSuffix(source) {
    return /^==[ \t]*(Referências?|Referencias|References?|Notas(?: e referências)?|Notes|Bibliografia|Bibliography|Ligações externas|External links|Ver também|See also)[ \t]*==[ \t]*(?:\r?\n|$)$/iu.exec(source);
}

function v23TableHeadingBoundaryEdits(source, cfg) {
    const pattern = /^[ \t]*\|\}[ \t]*(?:<!--(?:(?!-->)[^\r\n])*-->[ \t]*)*(==[^\r\n]*)(?:\r?\n|$)/gm;
    const matches = [...source.matchAll(pattern)];
    if (!matches.length || !v210TableEnabled(source, cfg) || cfg.headings === false) return [];
    const candidates = matches.flatMap(match => {
        const heading = v23TableHeadingSuffix(match[1]);
        if (!heading) return [];
        const start = match.index + match[0].length - match[1].length - (match[0].endsWith('\r\n') ? 2 : match[0].endsWith('\n') ? 1 : 0);
        return [{ start, end: start + match[1].length, line: match.index, title: heading[1].toLowerCase() }];
    });
    if (candidates.length !== 1) return [];
    const title = candidates[0].title;
    const existing = scanProtectedView(source);
    for (const heading of existing.matchAll(/^==[ \t]*([^=\r\n]+?)[ \t]*==[ \t]*\r?$/gm)) {
        if (heading[1].toLowerCase() === title) return [];
    }
    for (const link of existing.matchAll(/\[\[[^\][\r\n]*#([^|\][\r\n]+)(?:\||\]\])/g)) {
        const identity = link[1].replace(/_/g, ' ').toLowerCase();
        if (identity === title || identity.startsWith(title + ' ')) return [];
    }
    const masked = v24SyntaxApply(source, candidates.map(edit => ({ ...edit, text: ' '.repeat(edit.end - edit.start) })));
    const tables = new Map(v29TableStaticBounds(masked).map(table => [table.closeStart, table]));
    const protectedRanges = v24SyntaxProtected(source, true).ranges.concat(v219MarkdownLiteralRanges(source));
    const edits = [];
    for (const entry of candidates) {
        const table = tables.get(entry.line);
        if (!table || protectedRanges.some(range => range.start <= entry.start && entry.start < range.end)) continue;
        const owner = v219IndexedSyntaxContext(source, table.start);
        if (!owner || ['templates', 'html', 'tables', 'links', 'external'].some(key => owner[key]?.length)) continue;
        const newline = source.slice(entry.end, table.end).startsWith('\r\n') ? '\r\n' : '\n';
        edits.push({ start: entry.start, end: entry.start, text: newline, ruleId: 'tableMixedClosers',
            proof: { tableStart: table.start, tableEnd: table.end, isolatedHeading: source.slice(entry.start, entry.end) } });
    }
    return edits;
}

function v23DefaultCollectorInColumns(source) {
    if (!/\{\{[Cc]olunas-lista\s*\|/.test(source)) return false;
    const shield = v24SyntaxProtected(source, true);
    const purelyOrdinary = /^(?:(?:[ \t\r\n]*\{\{[Nn]otas\}\})?[ \t\r\n]*(?:\{\{[Rr]eferências\}\}|<references[ \t]*\/>)(?:[ \t\r\n]*\{\{[Nn]otas\}\})?[ \t\r\n]*|[ \t\r\n]*\{\{[Nn]otas e referências\}\}[ \t\r\n]*)$/;
    for (const node of topNodes(shield.view)) {
        const raw = source.slice(node.start, node.end);
        if (!/^\{\{[Cc]olunas-lista\s*\|/.test(raw) ||
            shield.ranges.some(range => range.start < node.end && node.start < range.end)) continue;
        const slots = v2216LayoutSlots(raw);
        if (!slots || slots.size !== 2 || !/^[1-9]$/.test(slots.get('1')?.trim() ?? '') ||
            !purelyOrdinary.test(slots.get('2') ?? '')) continue;
        const owner = v219IndexedSyntaxContext(source, node.start);
        if (!owner || ['templates', 'html', 'tables', 'links', 'external'].some(key => owner[key]?.length)) continue;
        const suffix = shield.view.slice(node.end);
        if (!/<\s*ref(?=[\s/>])|\{\{/i.test(suffix)) return true;
    }
    return false;
}

function v23OpaqueCitationWrapper(raw) {
    const title = /^\{\{\s*(?:(?:[Pp]redefinição|[Tt]emplate)\s*:\s*)?([^{}|]+?)[ \t]*(?=[|}])/u.exec(raw)?.[1]
        ?.replace(/_/g, ' ').toLowerCase();
    return title === 'cita publicación' || title === 'ref-web' && /\|[ \t\r\n]*títol[ \t]*=/u.test(raw);
}

async function v23TryHarvardProposals(task, cfg, candidates) {
    message('Conferindo a ligação entre a citação e a bibliografia...');
    const baseline = task.previewBaseline || taskParse(task, task.source);
    // Each proposal still receives its own native proof against the original
    // article. Reuse the baseline and apply only the first proven proposal.
    for (const proposal of candidates.slice(0, 4)) {
        task.guard();
        const changed = task.source.slice(0, proposal.start) + proposal.after + task.source.slice(proposal.end);
        const [before, after] = await Promise.all([baseline, taskParse(task, changed)]);
        task.guard();
        task.previewBaseline = before;
        const proof = v210HarvardAnchorNativeProof(task.source, proposal, before.text, after.text, root.DOMParser, cfg);
        if (!proof) continue;
        cfg.harvardAnchorProofs.push(proof);
        break;
    }
}

function patch(source, complete) {
    source = editBetween(source, 'function v210TableMixedCloserEdits(', 'function v210TableSyntaxEdits(', body => {
        body = replaceOnce(body, "const d=[{start:l+s[0].indexOf('<'),end:l+s[0].indexOf('>')+1,text:'|}',ruleId:'tableMixedClosers',proof:{closer:'</table>'}}];",
            "const next=v23RedundantMixedTableCloser(e,c,n.start);if(next!==null)n.end=next;const d=[next===null?{start:l+s[0].indexOf('<'),end:l+s[0].indexOf('>')+1,text:'|}',ruleId:'tableMixedClosers',proof:{closer:'</table>'}}:{start:l,end:c,text:'',ruleId:'tableMixedClosers',proof:{closer:'</table>',followingNativeClose:true}}];");
        return v23RedundantMixedTableCloser.toString() + '\n' + body;
    });
    source = editBetween(source, 'function v210TableSyntaxEdits(', 'function v210TableDeepLeafScopeEdits(', body => {
        body = replaceOnce(body, 'function v210TableSyntaxEdits(t,cfg={}){if(!v210TableEnabled(t,cfg)||',
            "function v210TableSyntaxEdits(t,cfg={}){const boundary=v23TableHeadingBoundaryEdits(t,cfg);if(!v210TableEnabled(t,cfg)||!boundary.length&&");
        body = replaceOnce(body, 'r=v210TableMixedCloserEdits(t,cfg,true);', 'r=v210TableMixedCloserEdits(t,cfg,true).concat(boundary);');
        body = replaceOnce(body, '[v213TableFiniteRepairEdits,v210TableMixedCloserEdits,',
            '[v23TableHeadingBoundaryEdits,v213TableFiniteRepairEdits,v210TableMixedCloserEdits,');
        body = replaceOnce(body, 'l[0].end!==o.length||v24SyntaxScan(o).issues.length',
            'l[0].end!==o.length&&!(s[0]?.edits[0]?.proof?.isolatedHeading&&v23TableHeadingSuffix(o.slice(l[0].end)))||v24SyntaxScan(o).issues.length');
        return v23TableHeadingSuffix.toString() + '\n' + v23TableHeadingBoundaryEdits.toString() + '\n' + body;
    });
    source = replaceOnce(source, 'function v2217Previous_endMatterPass(',
        v23DefaultCollectorInColumns.toString() + '\nfunction v2217Previous_endMatterPass(');
    source = replaceOnce(source, 'if(cfg.references!==false&&p&&!v&&!v219RefSectionDefaultAppendRefusal(',
        'if(cfg.references!==false&&p&&!v&&!v23DefaultCollectorInColumns(e)&&!v219RefSectionDefaultAppendRefusal(');
    source = editBetween(source, 'function v219ImageThumbnailTypoPlan(', 'function v219ImageThumbnailTypoProof(', body => {
        body = replaceOnce(body, String.raw`!/\|miniaturada(?:-imagem| imagem)?\|/.test(e)`,
            String.raw`!/\| *miniaturada(?:-imagem| imagem)? *\|/.test(e)`);
        body = replaceOnce(body, 'if(i.has(t)){if(f)return null;f=e;continue}',
            'if(i.has(t.replace(/^ +| +$/g,\'\'))){if(f)return null;f=e;continue}');
        return replaceOnce(body, "text:c?'':'miniatura',ruleId:'v219ImageThumbnailTypo'",
            "text:c?'':l.text.replace(/miniaturada(?:-imagem| imagem)?/,'miniatura'),ruleId:'v219ImageThumbnailTypo'");
    });
    source = replaceOnce(source, 'function v221BaselineCitation221(e,cfg,t,n){',
        v23OpaqueCitationWrapper.toString() + '\nfunction v221BaselineCitation221(e,cfg,t,n){if(v23OpaqueCitationWrapper(e))return e;');
    source = replaceOnce(source, 'function v218CitationNativeContext(e){',
        String.raw`function v218CitationNativeContext(e, archiveRead=false){if(v23OpaqueCitationWrapper(e)&&(!archiveRead||!/^\{\{\s*(?:(?:predefinição|template)\s*:\s*)?ref-web\s*(?=[|}])/iu.test(e)))return null;`);
    source = replaceOnce(source, 'function v2216ReferenceReflistEdits(e,cfg={}){const t=v2217Previous_v2216ReferenceReflistEdits(e,cfg);',
        v23ImportedReferenceColumnEdits.toString() + '\nfunction v2216ReferenceReflistEdits(e,cfg={}){const t=' +
        'v2217Previous_v2216ReferenceReflistEdits(e,cfg).concat(v23ImportedReferenceColumnEdits(e,cfg));');
    source = editBetween(source, 'async function v210PrepareHarvardProofs(', 'async function v210VerifyIndependentGroups(', body => {
        const original = "try{message('Conferindo a ligação entre a citação e a bibliografia...');const n=t[0],r=e.source.slice(0,n.start)+n.after+e.source.slice(n.end);const[a,i]=await Promise.all([e.previewBaseline||taskParse(e,e.source),taskParse(e,r)]);e.guard();e.previewBaseline=a;const o=v210HarvardAnchorNativeProof(e.source,n,a.text,i.text,root.DOMParser,cfg);if(o)cfg.harvardAnchorProofs.push(o)}";
        return v23TryHarvardProposals.toString() + '\n' + replaceOnce(body, original, 'try{await v23TryHarvardProposals(e,cfg,t)}');
    });
    return source;
}

module.exports = { patch, patchFactory };
