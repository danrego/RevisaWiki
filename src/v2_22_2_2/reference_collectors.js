// The note producer and collector contracts are read from ptwiki.
// Nota de rodapé 60322761, Notas 59102402, Referências 63785697,
// Notas e referências 73553667. This file never rewrites note bodies.
const V22222_NOTE_GROUPS = new Set(['nota', 'lower-alpha', 'Nota', 'nt']);

// Audited display templates forward supplied wikitext without adding a note
// or reference list of their own. Nested calls and literal ref tags are still
// inspected. Keep unreviewed templates opaque, especially for empty notes.
const V22222_NOTE_NEUTRAL = new Set([
    '50 cidades mais populosas dos Estados Unidos', 'Capitais dos Estados Unidos',
    'Carece de fontes', 'Cidades globais', 'City-data', 'Colunas-lista', 'Commons',
    'Commonscat', 'Condado de Broward', 'Condado de Duval (Flórida)',
    'Condado de Hillsborough (Flórida)', 'Condado de Leon (Flórida)',
    'Condado de Miami-Dade', 'Condado de Orange (Flórida)', 'Condado de Palm Beach',
    'Condado de Pinellas', 'Condados mais populosos dos Estados Unidos',
    'Controle de autoridade', 'Convert', 'DataExt', 'En', 'Flórida', 'Harvid',
    'Imagem horizontal', 'Info/Assentamento', 'Ligação inativa',
    'Listas de parques estaduais dos EUA', 'Montagem fotográfica', 'Oficial',
    'Portal3', 'Pt', 'Sedes de condados da Flórida', 'SfnRef', 'URL',
    'Ver desambig', 'Webarchive', 'Wikivoyage',
]);

function v22222NoteTitle(raw) {
    const title = v215TemplateTitle(parsedTemplate(raw).parts[0]);
    return title.slice(0, 1).toUpperCase() + title.slice(1);
}

function v22222Footnote(raw) {
    const slots = v2216LayoutSlots(raw);
    if (!slots || [...slots.keys()].some(key => !['1', 'nota', 'nome', 'name', 'grupo'].includes(key))) return null;
    if (slots.has('1') && slots.has('nota') || slots.has('nome') && slots.has('name')) return null;
    const group = slots.has('grupo') ? slots.get('grupo').trim() : 'nota';
    const body = slots.get('nota') ?? slots.get('1');
    const name = (slots.get('name') ?? slots.get('nome') ?? '').trim();
    if (!body?.trim() || !/^[\p{L}\p{N}_ -]*$/u.test(group) || /[{}<>\[\]|&]/.test(name)) return null;
    return { group };
}

function v22222NeutralNoteTemplate(raw, title) {
    if (v219NativeCitationStateInterface(raw) || v2111ReferenceFreeTemplate(raw)) return true;
    if (title === '!' || title === '=') return parsedTemplate(raw).parts.length === 1;
    if (/^(?:DEFAULTSORT|ORDENAÇÃOPADRÃO|EXIBETÍTULO|DISPLAYTITLE):[^{}<>\r\n]+$/iu.test(title)) {
        return parsedTemplate(raw).parts.length === 1;
    }
    return V22222_NOTE_NEUTRAL.has(title);
}

function v22222CollectorEvidence(source, rows) {
    const native = v219NativeReferenceObserver(source);
    const tree = v24SyntaxTemplates(native.view);
    const unknown = [];
    const notes = [];
    const references = [];
    let uncertain = native.unclosed.length > 0 || native.empties.length > 0 || tree.unclosed.length > 0;

    for (const ref of native.refs) {
        if (!ref.attrs || ref.typo || /[{}<>\[\]|&]/.test(ref.group)) uncertain = true;
        if (rows.some(row => row.start <= ref.start && ref.end <= row.end)) continue;
        references.push({ start: ref.start, group: ref.group, hasBody: !!ref.body?.trim() });
    }
    for (const helper of native.helpers) {
        if (!helper.eligible) unknown.push(helper.start);
        for (const call of helper.calls || []) {
            references.push({ start: helper.start, group: call.group, hasBody: helper.eligible && !!call.body?.trim() });
        }
    }
    for (const node of tree.nodes) {
        if (rows.some(row => row.start === node.start && node.end === row.end)) continue;
        if (native.helpers.some(helper => helper.start === node.start && helper.end === node.end)) continue;
        const raw = source.slice(node.start, node.end);
        const title = v22222NoteTitle(raw);
        if (node.size === 2 && title === 'Nota de rodapé') {
            const note = v22222Footnote(raw);
            if (!note) unknown.push(node.start);
            else notes.push({ start: node.start, group: note.group, hasBody: node.depth === 0 });
        } else if (node.size !== 2 || !v22222NeutralNoteTemplate(raw, title)) {
            unknown.push(node.start);
        }
    }
    if (/<[A-Za-z][^<>]*\{\{/.test(native.view)) uncertain = true;
    return { uncertain, unknown, calls: [...references, ...notes] };
}

function v22222EligibleCollector(source, row) {
    const d = row.descriptor;
    if (!v2221ReferenceCombinable(d) || row.wrapper || d.noteBank) return false;
    if (!d.native && !d.nativeFunction && !d.note && !d.combined && !d.refs && !d.reflist) return false;
    const lineStart = source.lastIndexOf('\n', row.start - 1) + 1;
    const nextLine = source.indexOf('\n', row.end);
    const lineEnd = nextLine < 0 ? source.length : nextLine;
    return !source.slice(lineStart, row.start).trim() && !source.slice(row.end, lineEnd).trim();
}

function v22222CombinedCollectorEdits(source, cfg) {
    if (!v2221ReferenceScope(source, cfg) || cfg.headings === false ||
        cfg.automaticReferenceCollectorHeadings === false || cfg.unifiedNotesReferences === false ||
        !/\bNotas|Notelist|Listanota|NoteFoot|<references\s+group/i.test(source)) return [];
    const rows = v2221ReferenceRows(source);
    if (!rows.some(row => row.descriptor?.note || row.descriptor?.combined)) return [];
    const evidence = v22222CollectorEvidence(source, rows);
    if (evidence.uncertain) return [];
    if (v2221ReferenceOpaqueConsumers(source, rows).length) return [];
    const hasAnyGrouped = evidence.calls.some(call => !!call.group);
    const emptyNotes = !hasAnyGrouped && evidence.unknown.length === 0;
    const targetNoteGroups = new Set(['', ...V22222_NOTE_GROUPS]);
    const edits = [];
    for (let index = 0; index < rows.length; index++) {
        const first = rows[index];
        if (!v22222EligibleCollector(source, first)) continue;
        const startHeadings = v2221ReferenceHeadingChain(source, first.start);
        if (startHeadings.length > 1 || v2221ReferenceHeadingTargeted(source, startHeadings) ||
            startHeadings.some(h => h.level !== 2) ||
            v2221ReferenceCustomOwner(source, first.start, first.descriptor)) continue;
        const start = startHeadings[0]?.start ?? first.start;
        const next = rows[index + 1];
        const nextHeadings = next ? v2221ReferenceHeadingChain(source, next.start) : [];
        const gap = next ? source.slice(first.end, nextHeadings[0]?.start ?? next.start) : '';
        const d = first.descriptor;
        const paired = next && !d.combined && !next.descriptor?.combined &&
            Boolean(d.default) !== Boolean(next.descriptor?.default) &&
            v22222EligibleCollector(source, next) &&
            nextHeadings.length <= 1 && nextHeadings.every(h => h.level === 2) &&
            !v2221ReferenceHeadingTargeted(source, nextHeadings) &&
            !gap.replace(/<!--[\s\S]*?-->/g, '').trim();
        if (!d.combined && !paired) continue;
        const members = paired ? [first, next] : [first];
        const end = members.at(-1).end;
        const banks = members.filter(row => row.descriptor.bank);
        if (banks.length > 1) continue;
        const bank = banks[0]?.descriptor.bank || '';
        const groups = new Set(members.flatMap(row => row.descriptor.groups));
        const competing = rows.some(row => !members.includes(row) &&
            (!row.descriptor?.safe || row.descriptor.groups.some(group => targetNoteGroups.has(group))));
        if (competing) continue;

        let collector;
        if (emptyNotes) {
            collector = 'Referências';
        } else if (paired && evidence.unknown.every(at => at < start) &&
            evidence.calls.every(call => !targetNoteGroups.has(call.group) || call.start < start) &&
            evidence.calls.every(call => !V22222_NOTE_GROUPS.has(call.group) || groups.has(call.group)) &&
            evidence.calls.some(call => V22222_NOTE_GROUPS.has(call.group) && call.hasBody) &&
            (bank || evidence.calls.some(call => !call.group && call.hasBody))) {
            // At this boundary both original lists cover the same pending note
            // and citation calls. The combined template's extra aliases cannot
            // take entries from a later or competing reader.
            collector = 'Notas e referências';
        } else {
            continue;
        }

        const target = '{{' + collector + (bank ? '|refs=' + bank : '') + '}}';
        const comments = (gap.match(/<!--[\s\S]*?-->/g) || []).join('\n');
        const text = comments ? comments + '\n' + target : target;
        if (source.slice(start, end) === text) continue;
        const referenceRow = members.find(row => row.descriptor.default);
        const count = members.length - 1 + startHeadings.length + (paired ? nextHeadings.length : 0) +
            v2221ReferenceCollectorOperationCount(referenceRow, target);
        edits.push({
            start, end, text, count, kind: 'reference-note-collector-hotfix',
            proof: { groups: [...groups], bankPreserved: bank, emptyNotes, currentContract: 73553667 },
        });
        if (paired) index++;
    }
    return edits;
}

function v2221ReferenceCollectorEdits(source, cfg = {}) {
    const edits = v22222CombinedCollectorEdits(source, cfg);
    const legacy = v22222PriorReferenceCollectorEdits(source, cfg).filter(edit => {
        if (edits.some(next => next.start < edit.end && edit.start < next.end)) return false;
        // An opaque producer is not evidence of actual notes. Keep valid
        // collector normalization and independent repairs in the legacy plan.
        if (edit.kind !== 'v2221-reference-collector-convergence' || edit.proof.closedProducerGraph ||
            !edit.text.includes('{{Notas e referências')) return true;
        return /\{\{\s*[Nn]otas e referências(?=[|}])/.test(source.slice(edit.start, edit.end));
    });
    return v222EditsPlan(source, [...edits, ...legacy]).edits;
}
