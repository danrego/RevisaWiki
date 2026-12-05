'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one reference slot: ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function editFunction(source, name, edit) {
    const anchor = 'function ' + name + '(';
    const start = source.indexOf(anchor);
    const end = source.indexOf('function ', start + anchor.length);
    assert(start >= 0 && end > start, 'Expected reference function: ' + name);
    return source.slice(0, start) + edit(source.slice(start, end)) + source.slice(end);
}

// Compare only the outer HTTP scheme. The complete capture, playback mode,
// fragment and serialized original remain the same.
function v26ArchivedReplayIdentity(left, right) {
    return left?.provider === 'wayback' && right?.provider === 'wayback' &&
        left.complete && right.complete && left.original.literal === right.original.literal &&
        v223CaptureIdentity(left, right) &&
        left.literal.replace(/^https?:/i, '') === right.literal.replace(/^https?:/i, '');
}

// These are finite field contracts for the native web, book and periodical
// readers. The general CS1 repair still protects unknown fields and collisions.
function v26CitationLiteralFields(node, parsed, context, reader, source) {
    const out = [];
    const fields = parsed.fields;
    const nativeName = parsed.header.trim().replace(/^Predefinição[ \t]*:[ \t]*/i, '').toLowerCase();
    const web = reader.module === 'Módulo:Citar web' && nativeName === 'citar web';
    const book = reader.module === 'Módulo:Citar livro' && nativeName === 'citar livro';
    const journal = reader.module === 'Módulo:Citar periódico' && nativeName === 'citar periódico';
    if (!web && !book && !journal) return out;
    const written = field => field.value.trim();
    const occupying = (role, field) => fields.filter(other => other !== field &&
        v2222CitationRolesForRepair(other.key, reader).includes(role));
    const add = (start, end, text, proof) => out.push({
        start: node.start + start, end: node.start + end, text, count: 1,
        kind: 'citation-v26-literal-field', proof: { reader: reader.oldid, ...proof }
    });
    const cleanScalar = value => !!value && !/[\[\]{}<>|\r\n]/.test(value);

    const select = key => fields.filter(field => field.key === key);
    const alias = (from, to, role, validate, emptyTarget = false) => {
        const matches = select(from);
        if (matches.length !== 1 || !v222CitationTargetAccepted(context, to, reader)) return;
        const field = matches[0];
        if (!validate(written(field))) return;
        const roleMatches = occupying(role, field);
        if (roleMatches.length === 0) {
            add(field.keyStart, field.keyEnd, to, { from, to, role });
        } else if (emptyTarget && roleMatches.length === 1 &&
            roleMatches[0].key === to && !written(roleMatches[0])) {
            const target = roleMatches[0];
            add(target.valueStart, target.end, field.value, { from, to, role, filled: true });
            add(field.start - 1, field.end, '', { from, to, role, redundant: true });
        }
    };

    if (book) alias('localização', 'local', 'Location', cleanScalar);
    if (web) {
        alias('publicado por', 'publicado', 'PublisherName', cleanScalar, true);
        alias('en', 'língua', 'Language', value => /^en-(?:gb|us)$/i.test(value));

        // A single complete wikilink after the known parameter name is
        // unambiguous. Multiple positional fragments require editorial review.
        if (parsed.parts.length === fields.length + 2 && !occupying('PublisherName').length &&
            v222CitationTargetAccepted(context, 'publicado', reader)) {
            const match = parsed.parts.slice(1).filter(part =>
                /^[ \t]*(publisher|publicado)[ \t]*\[\[[^{}<>\[\]\r\n]+\]\][ \t\r\n]*$/.test(part.text));
            if (match.length === 1) {
                const field = match[0];
                const prefix = /^[ \t]*(publisher|publicado)[ \t]*/.exec(field.text);
                const start = 2 + field.start + prefix[0].search(/\S/);
                add(start, 2 + field.start + prefix[0].length, 'publicado=', { from: prefix[1], to: 'publicado' });
            }
        }
    }
    // A complete single personal name can be carried into the next native
    // author slot. A list, corporate attribution or a Harvard consumer needs
    // a separate decision about responsibility and anchor identity.
    if ((book || journal) && parsed.parts.length === fields.length + 1 &&
        !/\{\{\s*(?:sfn\w*|harv\w*|citação curta)\b|#CITEREF/i.test(source)) {
        const coauthors = select('coautores');
        const authorFields = fields.flatMap(field => v222CitationRoles(field.key, reader)
            .filter(role => /^AuthorList-/.test(role)).map(role => [field, role]));
        const authorRoles = authorFields.map(([, role]) => role.replace(/:1$/, '')).sort();
        if (coauthors.length === 1 && authorRoles.join(',') === 'AuthorList-First,AuthorList-Last' &&
            authorFields.every(([field]) => !!written(field)) &&
            !fields.some(field => /^(?:ref|autor2|author2|autores|authors)$/.test(field.key)) &&
            /^[\p{Lu}][\p{L}\p{M}'’.-]+ [\p{Lu}][\p{L}\p{M}'’-]+$/u.test(written(coauthors[0])) &&
            !/^(?:Associação|Agência|Banco|Grupo|Instituto|Organização|Universidade) /i.test(written(coauthors[0])) &&
            v222CitationTargetAccepted(context, 'autor2', reader)) {
            const field = coauthors[0];
            add(field.keyStart, field.keyEnd, 'autor2', { from: 'coautores', to: 'autor2' });
        }
    }
    return out;
}

function v26CollectorStandalone(source, row) {
    const end = source.indexOf('\n', row.end);
    return !source.slice(source.lastIndexOf('\n', row.start - 1) + 1, row.start).trim() &&
        !source.slice(row.end, end === -1 ? source.length : end).trim();
}

function v26LegacyCollectorTitles(source, cfg, prior) {
    if (!/\{\{[Rr]eferências[ \t]*\|[^{}]{0,180}\b(?:[Nn]otas[ \t]+e[ \t]+refer[êe]n[çc]ias|Referências)[ \t]*(?:[|}]|\r?$)/m.test(source) ||
        !v2221ReferenceScope(source, cfg) || cfg.headings === false ||
        cfg.automaticReferenceCollectorHeadings === false || cfg.unifiedNotesReferences === false) return [];

    const rows = v2221ReferenceRows(source);
    const row = rows.find(r => r.descriptor?.refs && /^[Rr]eferências$/.test(r.head));
    if (!row || row.wrapper || !v26CollectorStandalone(source, row) ||
        prior.some(edit => edit.start < row.end && row.start < edit.end)) return [];
    const entries = fe(row.raw);
    if (!entries || ![...entries].every(([key, value]) =>
        key === '1' || key === 'título' || key === 'refs' ||
        ['col', 'colwidth', 'largcol', 'larguracol', 'col_ref', 'ref_col'].includes(key) &&
        /^(?:[1-9]\d?(?:\.\d+)?(?:em|px)?|auto)?$/.test(value.trim()))) return [];
    if (entries.has('1') === entries.has('título')) return [];
    const title = (entries.get('1') ?? entries.get('título')).trim();
    const sameTitle = title === 'Referências';
    if (!sameTitle && !/^[Nn]otas[ \t]+e[ \t]+refer[êe]n[çc]ias$/.test(title) ||
        entries.has('refs') && !v2221ReferenceBank(entries.get('refs'), '')) return [];
    if (!sameTitle) {
        if (v2221ReferenceHeadingChain(source, row.start).length ||
            /#\s*(?:notas(?:\s+e\s+refer[êe]n[çc]ias)?|referências)(?![\p{L}\p{N}])/u.test(v24NoteAnchorView(source))) return [];
        const evidence = v22222CollectorEvidence(source, rows);
        if (rows.length !== 1 || evidence.uncertain || evidence.unknown.length || evidence.calls.some(call => call.group) ||
            !evidence.calls.some(call => call.start < row.start && (call.hasBody || entries.has('refs')))) return [];
    }
    const bank = entries.get('refs');
    return [{ start: row.start, end: row.end,
        text: '{{Referências' + (bank === undefined ? '' : '|refs=' + bank) + '}}',
        count: 1, kind: 'reference-v26-redundant-title',
        proof: { nativeTemplateOldid: 63785697, closedProducerGraph: !sameTitle, defaultBank: bank } }];
}

function v26IsolatedEmptyNotes(source, cfg, prior) {
    if (!/^[ \t]*\{\{[Nn]otas\}\}[ \t]*\r?$/m.test(source) ||
        !v2221ReferenceScope(source, cfg) || cfg.headings === false ||
        cfg.automaticReferenceCollectorHeadings === false || cfg.unifiedNotesReferences === false) return [];
    const rows = v2221ReferenceRows(source);
    if (rows.length !== 1) return [];
    const row = rows[0];
    if (!/^\{\{[Nn]otas\}\}$/.test(row.raw) || !v26CollectorStandalone(source, row) ||
        v2221ReferenceHeadingChain(source, row.start).length ||
        prior.some(edit => edit.start < row.end && row.start < edit.end) ||
        /#\s*notas(?![\p{L}\p{N}])/u.test(v24NoteAnchorView(source))) return [];
    const evidence = v22222CollectorEvidence(source, rows);
    if (evidence.uncertain || evidence.unknown.length ||
        evidence.calls.some(call => call.group || call.start >= row.start) ||
        !O(source).refs.some(ref => ref.valid && !ref.group && !ref.container &&
            ref.start < row.start && ref.body?.trim())) return [];
    return [{ start: row.start, end: row.end, text: '{{Referências}}', count: 1,
        kind: 'reference-v26-isolated-empty-notes',
        proof: { closedProducerGraph: true, notes: 59102402, references: 63785697 } }];
}

function v26RedundantNamedCollector(source, cfg) {
    if (!/<references\b[^>]*\bgroup\s*=/.test(source) ||
        !/(?:\{\{[Rr]eferências\|grupo=[^|{}]+\|nível=0\}\}|<references[ \t]+group\s*=[^<>]+\/>)/.test(source) ||
        !v2221ReferenceScope(source, cfg)) return [];
    const rows = v2221ReferenceRows(source);
    const observer = O(source);
    if (observer.unclosed.length || observer.empties.length) return [];
    const result = [];
    for (let index = 1; index < rows.length; index++) {
        const before = rows[index - 1];
        const after = rows[index];
        const group = before.descriptor?.group;
        if (!before.native || !before.descriptor.bank?.trim() || !group ||
            !/^[\p{L}\p{N}_ .-]{1,80}$/u.test(group)) continue;
        const tag = W(after.raw, 0);
        const emptyNative = after.native && tag?.self && after.descriptor.group === group &&
            after.descriptor.presentationFields === 0;
        const emptyTemplate = after.raw === '{{Referências|grupo=' + group + '|nível=0}}';
        if (!emptyNative && !emptyTemplate) continue;
        const gap = source.slice(before.end, after.start).trim();
        const lineStart = source.lastIndexOf('\n', before.start - 1) + 1;
        const lineEnd = source.indexOf('\n', after.end);
        if (gap && !/^\{\{[Dd]iv[ _]+col[ _]+end\}\}$/.test(gap) ||
            source.slice(lineStart, before.start).trim() ||
            source.slice(after.end, lineEnd < 0 ? source.length : lineEnd).trim()) continue;

        // The full bank remains at the original position. A second headingless
        // renderer directly after it cannot own a marker or a definition.
        result.push({ start: after.start, end: after.end, text: '', count: 1,
            kind: 'reference-v26-redundant-group-collector', proof: { group, retainedBank: true } });
    }
    return result;
}

// Relocate exact named definitions only when a unique same-group collector
// owns every definition. The browser still compares the complete native parse.
function v26NamedNoteBankCandidate(source, cfg) {
    if (!/\{\{[ \t]*[Nn]otas\b[\s\S]*?\|[ \t]*(?:refs|notas)[ \t]*=/.test(source) ||
        !v2221ReferenceScope(source, cfg) || cfg.headings === false ||
        cfg.automaticReferenceCollectorHeadings === false) return null;
    const rows = v2221ReferenceRows(source);
    // A bank can itself contain protected markup. Prove the scope of the
    // opener, parse the exact body independently, and keep the native check.
    const candidates = /(?:^|\n|\}\})[ \t]*(\{\{[ \t]*([Nn]otas|[Rr]eferências)(?=[ \t\r\n|}]))/g;
    for (const match of source.matchAll(candidates)) {
        const start = match.index + match[0].length - match[1].length;
        if (rows.some(row => row.start <= start && start < row.end)) continue;
        const shield = v23ReferenceShield(source);
        if (v2239ReferenceOverlaps(shield.ranges, start, start + match[1].length)) continue;
        const scope = de(shield.view, start);
        // An older open paragraph or table can fool the scanner after MediaWiki
        // has recovered. Require standalone headings in the native comparison.
        if (scope.templates.length || scope.links.length || scope.external.length ||
            scope.html.some(owner => owner.name !== 'p')) continue;
        const end = v241CollectorEnd(source, start);
        if (!end) continue;
        const raw = source.slice(start, end);
        const descriptor = v2221ReferenceDescriptor(raw);
        if (descriptor) rows.push({ start, end, raw, head: match[2], descriptor });
    }
    rows.sort((left, right) => left.start - right.start);
    const observer = O(source);
    if (observer.empties.length || observer.unclosed.length) return null;
    const plans = [];
    for (let index = 0; index + 1 < rows.length; index++) {
        const notes = rows[index];
        const refs = rows[index + 1];
        if (notes.wrapper || refs.wrapper || !/^[Nn]otas$/.test(notes.head) ||
            !/^[Rr]eferências$/.test(refs.head) || !refs.descriptor.safe ||
            !refs.descriptor.default || refs.descriptor.group) continue;
        const notesHeading = v2221ReferenceHeadingChain(source, notes.start);
        const refsHeading = v2221ReferenceHeadingChain(source, refs.start);
        if (notesHeading.length > 1 || notesHeading.some(h => h.level !== 2 || h.name !== 'Notas') ||
            refsHeading.length > 1 || refsHeading.some(h => h.level !== 2 || h.name !== 'Referências')) continue;
        const start = notesHeading[0]?.start ?? notes.start;
        const between = source.slice(notes.end, refsHeading[0]?.start ?? refs.start);
        const lineEnd = source.indexOf('\n', refs.end);
        if (between.trim() || source.slice(source.lastIndexOf('\n', start - 1) + 1, start).trim() ||
            source.slice(refs.end, lineEnd < 0 ? source.length : lineEnd).replace(/<!--(?:(?!-->)[^\r\n])*-->/g, '').trim() ||
            !v241KeepsFollowingSubsection(source, refs.end)) continue;
        if (v2221ReferenceHeadingTargeted(source, [...notesHeading, ...refsHeading])) continue;

        const fields = fe(notes.raw);
        if (!fields || [...fields.keys()].some(key => !['grupo', 'group', 'refs', 'notas', 'nível'].includes(key)) ||
            fields.has('grupo') && fields.has('group') || fields.has('refs') === fields.has('notas') ||
            fields.has('nível') !== !!notesHeading.length || fields.has('nível') && fields.get('nível').trim() !== '0') continue;
        const group = (fields.get('grupo') ?? fields.get('group') ?? 'nota').trim().replace(/^(["'])([^"']+)\1$/, '$2');
        if (!['nota', 'Nota', 'lower-alpha', 'nt'].includes(group) ||
            fields.has('group') && group !== 'nota') continue;
        if (rows.some(row => row !== notes && row !== refs &&
            (!row.descriptor?.safe || row.descriptor.groups.some(g => ['', 'nota', 'Nota', 'nt', 'lower-alpha'].includes(g))))) continue;
        const bank = fields.get('refs') ?? fields.get('notas');
        if (!bank.trim() || bank.includes('<!--') || !v2221ReferenceBank(bank, group)) continue;

        const definitions = O(bank).refs;
        const names = new Set();
        const edits = [];
        for (const definition of definitions) {
            const name = definition.attrs?.name;
            if (!name || !definition.body?.trim() || !definition.close || names.has(name)) break;
            names.add(name);
            const uses = observer.refs.filter(ref => ref.group === group && ref.attrs?.name === name &&
                !(ref.start >= notes.start && ref.end <= notes.end));
            if (!uses.length || uses.some(ref => ref.end > start || !ref.valid || ref.typo || ref.body !== null ||
                ref.container || ref.renderer?.group || !Q(ref.attrs)) ||
                observer.helpers.some(helper => helper.calls?.some(call => call.group === group && call.value === name))) break;
            const use = uses[0];
            const tag = W(source, use.start);
            if (!tag?.self || tag.typo || tag.end !== use.end || !/\/[ \t]*>$/.test(tag.raw)) break;
            edits.push({ start: use.start, end: use.end,
                text: tag.raw.replace(/[ \t]*\/[ \t]*>$/, '>') + definition.body + definition.close.raw });
        }
        if (!edits.length || edits.length !== definitions.length) continue;
        const refBank = refs.descriptor.bank;
        const replacement = '{{Notas e referências' + (refBank ? '|refs=' + refBank : '') + '}}';
        const end = refs.end;
        edits.push({ start, end, text: replacement });
        plans.push({ start, end, replacement, movedDefinitions: true,
            count: edits.length + 1 + notesHeading.length + refsHeading.length,
            text: t(source, edits) });
    }
    return plans.length === 1 ? plans[0] : null;
}

function patchFactory(source) {
    source = editFunction(source, 'v223ArchiveLocalEdit', body =>
        v26ArchivedReplayIdentity.toString() + '\n' +
        replaceOnce(replaceOnce(replaceOnce(body,
            'if(f&&p?.complete&&(!s.value||a.archiveDay===p.date)',
            'if(f&&p?.complete&&(!a.publication||p.date>=a.publication)&&(!s.value||a.archiveDay===p.date)'),
        'i?.complete&&i.href===p.href&&i.fragment===p.fragment',
        'i?.complete&&(i.href===p.href&&i.fragment===p.fragment||v26ArchivedReplayIdentity(p,i))'),
        'if(!v223NativeArchiveKeys(a,t,p))',
        'if(!v223NativeArchiveKeys(a,t,v26ArchivedReplayIdentity(p,i)?i:p))'));
    source = editFunction(source, 'v2222CitationFieldsPlan', body =>
        v26CitationLiteralFields.toString() + '\n' + replaceOnce(body,
            'a.push(...v24CitationEquivalentDates(o,n,r,s,t.view,cfg));',
            'a.push(...v26CitationLiteralFields(o,n,r,s,e),...v24CitationEquivalentDates(o,n,r,s,t.view,cfg));'));
    source = editFunction(source, 'v22222NeutralNoteTemplate', body =>
        replaceOnce(body, 'if(ti(e)||oi(e))return true;',
            'if(ti(e)||oi(e)||a==="Embalagem"&&/^\\{\\{[^|{}<>]+\\}\\}$/u.test(e))return true;'));
    source = editFunction(source, 'v2221ReferenceCollectorEdits', body =>
        [v26CollectorStandalone, v26LegacyCollectorTitles, v26IsolatedEmptyNotes, v26RedundantNamedCollector].map(fn => fn.toString()).join('\n') + '\n' +
        replaceOnce(replaceOnce(body, 'const a=v22222CombinedCollectorEdits(e,cfg).concat(v23WrappedNotesReferencesEdits(e,cfg));',
            'const a=v22222CombinedCollectorEdits(e,cfg).concat(v23WrappedNotesReferencesEdits(e,cfg),v26RedundantNamedCollector(e,cfg));'),
        '...v2239ReferenceDefaultTitleEdits(e,cfg,o)',
        '...v2239ReferenceDefaultTitleEdits(e,cfg,o),...v26LegacyCollectorTitles(e,cfg,o),...v26IsolatedEmptyNotes(e,cfg,o)'));
    // Keep the existing source and rendered-output checks on every candidate.
    source = editFunction(source, 'v241NotesCandidate', body =>
        v26NamedNoteBankCandidate.toString() + '\n' +
        replaceOnce(body, 'if(o.length!==1)return null;const i=o[0];',
            'if(o.length!==1)return o.length===0?v26NamedNoteBankCandidate(e,cfg):null;const i=o[0];'));
    return replaceOnce(source,
        'removed:a.text===r?api.bytes(r.slice(o.start,o.end))-api.bytes(o.replacement):null',
        'removed:a.text===r&&!o.movedDefinitions?api.bytes(r.slice(o.start,o.end))-api.bytes(o.replacement):null');
}

// Reuse the short verified-repair plan after a recovered batch, without
// rerunning the full analysis or accepting a result bound only to that batch.
function v26ReferenceCheckpoint(job, rejected, accepted) {
    const {source, options: requested = {}, localSafetyContext: context = null} = job;
    if (accepted.text === source || requested.references === false ||
        !rejected?.preservation?.some(finding => finding.code === 'lost-source-reference-collector')) return accepted;
    try {
        if (!v2214EffectiveResultOptions(source, accepted, requested, context)) return accepted;
        const intermediate = accepted.text;
        const proof = v221RepairPlan(intermediate, requested);
        if (proof.text === intermediate || proof.source !== intermediate ||
            proof.sourceHash !== v24SyntaxHash(intermediate) || !proof.steps.length) return accepted;
        const candidate = proof.text;
        const preservation = preservationAudit(source, candidate, requested);
        if (preservation.length || !v231ReferencePreserved(source, candidate, requested)) return accepted;
        const snapshot = JSON.stringify(requested);
        const safety = v219CompositionSafetyVerdict(source, candidate, requested, snapshot, context);
        if (!safety.accepted) return accepted;
        const hunks = diffHunks(source, candidate);
        const metrics = byteMetrics(source, candidate, hunks);
        const changes = proof.steps.map(step => ({
            id: step.family,
            label: 'Código normalizado',
            count: step.plan.edits?.length || 1
        }));
        const result = {
            ...accepted,
            text: candidate,
            changes: [...accepted.changes, ...changes],
            preservation,
            localCompositionSafety: safety,
            automaticRecovery: null,
            retainedAdjustments: null,
            hunks,
            byteMetrics: metrics,
            minorCheck: minorEligibility(source, candidate, {...requested, hunks, metrics}),
            v26ReferenceCheckpointProof: {
                sourceHash: v24SyntaxHash(source), intermediateHash: proof.sourceHash,
                outputHash: v24SyntaxHash(candidate), optionsSnapshot: snapshot, contextSnapshot: context
            }
        };
        return v219AutomaticResultSafety(source, result, context).accepted ? result : accepted;
    } catch (error) {
        if (error?.noFallback) throw error;
        return accepted;
    }
}

function patchCore(source, {complete = false} = {}) {
    const start = source.indexOf('function*v2214RecoverLocalAdjustment(');
    const end = source.indexOf('function v2214', start + 1);
    assert(start >= 0 && end > start, 'Expected the recovered adjustment generator');
    let body = source.slice(start, end);
    body = replaceOnce(body, 'let a=null,i=null;try{a=',
        'let a=null,i=null;const finish=result=>v26ReferenceCheckpoint(e,a,result);try{a=');
    if (complete) {
        body = replaceOnce(body, 'if(repairedSingleRule)return repairedSingleRule;',
            'if(repairedSingleRule)return finish(repairedSingleRule);');
        body = replaceOnce(body, 'if(outside&&verified(outside))return outside',
            'if(outside&&verified(outside))return finish(outside)');
        body = replaceOnce(body, 'if(certificate&&verified(candidate))return{...candidate,automaticRecovery:certificate,v231Partial:true}',
            'if(certificate&&verified(candidate))return finish({...candidate,automaticRecovery:certificate,v231Partial:true})');
        body = replaceOnce(body, 'attempts:l};return c}', 'attempts:l};return finish(c)}');
    } else {
        body = replaceOnce(body, 'if(o)return o;try{', 'if(o)return finish(o);try{');
        body = replaceOnce(body, 'if(t&&verified(t))return t', 'if(t&&verified(t))return finish(t)');
        body = replaceOnce(body, 'if(i&&verified(a))return{...a,automaticRecovery:i,v231Partial:true}',
            'if(i&&verified(a))return finish({...a,automaticRecovery:i,v231Partial:true})');
        body = replaceOnce(body, 'attempts:d};return f}', 'attempts:d};return finish(f)}');
    }
    return source.slice(0, start) + v26ReferenceCheckpoint.toString() + '\n' + body + source.slice(end);
}

module.exports = { patchCore, patchFactory };
