'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, `Missing or repeated notes anchor: ${before.slice(0, 100)}`);
    return source.replace(before, () => after);
}

function v24NoteAnchorView(source) {
    // Old MediaWiki .XX anchors, percent escapes and literal HTML entities.
    if (!/[#%&]/.test(source)) return '';
    const decode = text => text.replace(/(?:%[\da-f]{2})+/gi, part => {
        try { return decodeURIComponent(part); } catch { return part; }
    });
    const hex = decode(decode(source)).replace(/(?:\.[\da-f]{2})+/gi, part => decode(part.replaceAll('.', '%')));
    return hex.replace(/&#(?:x([\da-f]{1,6})|(\d{1,7}));|&num;/gi, (all, base16, base10) => {
        const point = base16 ? parseInt(base16, 16) : base10 ? Number(base10) : 35;
        return point <= 0x10ffff ? String.fromCodePoint(point) : all;
    }).normalize('NFC').replace(/_/g, ' ').toLowerCase();
}

function v24CombinedCollectorOptions(raw, slots) {
    return /^\{\{[ \t]*[Nn]otas[ _]+e[ _]+referências[ \t]*(?=\||\}\})/.test(raw) &&
        slots && (slots.size === 0 || slots.size === 1 && slots.has('refs'));
}

function v24NoteNeutralDisplay(raw, title) {
    // Info/Software 73457420, Info/Formato de ficheiro 71220457 and
    // Navegadores web 69328385 were verified for these display-only fields.
    // The outer evidence reader still examines every nested producer.
    // No-argument navigation, links and stub calls. Native proofs also cover
    // their visible output after a merged references heading, not just source.
    const fixed = ['Navegadores web', 'Lista de mares', 'Oceanos e mares da Terra',
        'Mares marginais do oceano Atlântico', 'Microsoft Office', 'Exploração polar', 'Ártico',
        'Regiões polares', 'Natal', 'Esboço-aeronáutica', 'UFPE', 'Universidades do Brasil',
        'Rede de Universidades do BRICS', 'Serviços Microsoft', 'Microsoft', 'Serviços do MSN'];
    if (fixed.includes(title)) return /^\{\{[^{}|<>]+\}\}$/u.test(raw);
    if (title === 'Coord') {
        const slots = v2216LayoutSlots(raw);
        return !!slots && slots.has('1') && slots.has('2') &&
            [...slots].every(([key, value]) => /^(?:[1-9]|display|type|region)$/.test(key) &&
                /^[ A-Za-z0-9_.,:+-]{0,96}$/.test(value));
    }
    const keys = title === 'Info/Software' ?
        ['nome', 'desenvolvedor', 'lançamento', 'motor', 'sistema_operacional', 'gênero', 'licença', 'website', 'qid'] :
        title === 'Info/Formato de ficheiro' ?
            ['nome', 'ícone', 'legenda_ícone', 'extensão', 'mime', 'mágico', 'desenvolvedor', 'lançamento',
                'versão_mais_recente', 'tipo', 'contêiner_para', 'estendido_de', 'aberto'] : null;
    if (!keys) return false;
    const slots = v2216LayoutSlots(raw);
    if (!slots || [...slots.keys()].some(key => !keys.includes(key))) return false;
    return !slots.has('qid') || /^Q[1-9][0-9]*$/.test(slots.get('qid').trim());
}

function v24NestedOrdinaryFootnote(raw) {
    // Nota de rodapé 60322761 forwards its first text field as a note. A
    // literal ref tag can contain '=' in its own attribute, not the outer
    // field name. Recognize that precise nested default-group definition.
    const parts = v24SyntaxParts(raw.slice(2, -2));
    if (parts?.length !== 2 || !/^[ \t]*[Nn]ota[ _]de[ _]rodapé[ \t]*$/.test(parts[0].text)) return null;
    const value = parts[1].text;
    const reading = v219NativeReferenceObserver(value);
    if (!reading.refs.length || reading.unclosed.length || reading.empties.length || reading.helpers.length) return null;
    let remainder = value;
    for (const ref of reading.refs.slice().reverse()) {
        if (!ref.valid || ref.group || !ref.body?.trim() || ref.container || !ref.attrs ||
            Object.keys(ref.attrs).some(key => key !== 'name')) return null;
        remainder = remainder.slice(0, ref.start) + remainder.slice(ref.end);
    }
    if (!remainder.trim() || /[={}<>\[\]|\r\n]/.test(remainder)) return null;
    return { group:'nota' };
}

function v24CitationEquivalentDates(node, parsed, ctx, reader, shield, cfg) {
    if (cfg.automaticParameterDuplicates === false ||
        !['Módulo:Citar periódico', 'Módulo:Citar web', 'Módulo:Citar livro'].includes(reader.module)) return [];
    const fields = parsed.fields;
    const names = new Set();
    for (const field of fields) {
        if (names.has(field.key)) return [];
        names.add(field.key);
    }
    if (!names.has('data') || !names.has('date') || !v222CitationTargetAccepted(ctx,'data',reader)) return [];
    const matches = fields.filter(field => v222CitationRoles(field.key,reader).some(role => role === 'Date' || role === 'Year'));
    const local = fields.find(field => field.key === 'data');
    const alias = fields.find(field => field.key === 'date');
    if (matches.length !== 2 || !matches.includes(local) || !matches.includes(alias) ||
        [local, alias].some(field => shield.slice(node.start + field.keyStart, node.start + field.keyEnd) !== field.key)) return [];
    const one = local.value.trim(), two = alias.value.trim();
    const value = one || two;
    if (!value || one && two && one !== two || /[{}<>\[\]|&\r\n]/.test(value) ||
        !(/^[1-9]\d{3}$/.test(value) || v2222CitationDateIdentity(value))) return [];
    const drop = one ? alias : local;
    const proof = { reader:reader.oldid, retainedDate:value, sourceFields:[local.key,alias.key] };
    const edits = [{start:node.start+drop.start-1,end:node.start+drop.end,text:'',count:1,
        kind:'citation-redundant-date-alias',proof}];
    if (!one) edits.push({start:node.start+alias.keyStart,end:node.start+alias.keyEnd,text:'data',count:1,
        kind:'citation-native-date-key',proof});
    return edits;
}

function v24NoteQuotedPrefix(text) {
    const pairs = {'„':'“','“':'”','«':'»','"':'"'};
    const ends = [];
    let emphasis = 0;
    for (const match of text.matchAll(/[„“”«»"]|'{2,}/g)) {
        const token = match[0];
        if (token.startsWith("'")) {
            if (![2,3,5].includes(token.length)) return true;
            emphasis ^= token.length === 5 ? 3 : token.length - 1;
        } else if (ends.at(-1) === token) ends.pop();
        else if (pairs[token]) ends.push(pairs[token]);
    }
    return ends.length > 0 || emphasis !== 0;
}

function v24LegacyNoteEdits(source, cfg) {
    if (cfg.unifiedNotesReferences === false || !/\{\{[ \t]*[Nn]ota[ \t]*\|/.test(source)) return [];
    const anchors = v24NoteAnchorView(source);
    if (/#\s*(?:ref |endnote |cite (?:ref|note)(?:-| ))/.test(anchors) ||
        /\{\{\s*(?:(?:predefinição|template)\s*:\s*)?ref\s*[|}]/iu.test(source)) return [];

    const rows = v2221ReferenceRows(source);
    const native = v219NativeReferenceObserver(source);
    const tree = v24SyntaxTemplates(native.view);
    if (tree.unclosed.length || native.unclosed.length || native.empties.length ||
        rows.some(row => !row.descriptor?.safe) || v2221ReferenceOpaqueConsumers(source, rows, native).length) return [];
    const collectors = rows.filter(row => row.descriptor.groups.includes('lower-alpha'));
    if (collectors.length !== 1) return [];
    const collector = collectors[0];
    if (collector.wrapper || collector.descriptor.combined &&
        !v24CombinedCollectorOptions(collector.raw, v2216LayoutSlots(collector.raw))) return [];
    const edits = [];
    for (const node of tree.nodes) {
        if (node.depth || node.size !== 2 || node.end > collector.start) continue;
        const call = source.slice(node.start, node.end);
        const note = /^(\{\{[ \t]*)[Nn]ota([ \t]*\|([^{}<>\[\]|=&\r\n]+))\}\}$/u.exec(call);
        if (!note) continue;
        const body = note[3].trim();
        // One explanation in running prose, as opposed to a historical key,
        // literal example, standalone title, or richer parameter expression.
        if (body.length < 32 || body.length > 1024 || !/^[\p{Lu}\p{Lt}]/u.test(body) ||
            !/[.!?](?:''|”|»|\))?$/.test(body) || (body.match(/[\p{L}\p{M}]+/gu) || []).length < 6 ||
            /(?:https?:|__|\x7e{3}|\p{Cc})/u.test(body)) continue;
        const line = source.slice(source.lastIndexOf('\n', node.start - 1) + 1, node.start).trimEnd();
        const paragraph = source.lastIndexOf('\n\n', node.start - 1);
        if (!/\p{L}/u.test(line) || !/[.!?]$/.test(line) || native.view.slice(node.start, node.end) !== call ||
            v24NoteQuotedPrefix(native.view.slice(paragraph < 0 ? 0 : paragraph + 2, node.start)) ||
            !v222ReferenceOutside(source, node.start, node.end, native.view)) continue;
        const replacement = note[1] + 'Nre' + note[2] + '}}';
        const proof = v219NativeReferenceObserver(replacement).helpers;
        if (proof.length !== 1 || !proof[0].eligible || proof[0].calls?.length !== 1 ||
            proof[0].calls[0].group !== 'lower-alpha' || proof[0].calls[0].body !== note[3]) continue;
        edits.push({start:node.start,end:node.end,text:replacement,count:1,kind:'legacy-note-display',
            proof:{sourceTemplate:62110897, targetTemplate:68628864, body:note[3], collector:collector.descriptor.head}});
    }
    return edits;
}

function patchFactory(source) {
    const entry = 'function v2221ReferenceSubplan(e,t,cfg={}){';
    const stages = "'punctuation','collectors','numeric-names','names','spacing'";
    source = replaceOnce(source, stages, "'punctuation','legacy-notes','collectors','numeric-names','names','spacing'");
    source = replaceOnce(source, entry,
        [v24NoteAnchorView, v24CombinedCollectorOptions, v24NoteNeutralDisplay, v24NestedOrdinaryFootnote,
            v24CitationEquivalentDates, v24NoteQuotedPrefix, v24LegacyNoteEdits].map(fn => fn.toString()).join('\n') + '\n' + entry);
    source = replaceOnce(source, 'function v22222NeutralNoteTemplate(raw, title) {',
        'function v22222NeutralNoteTemplate(raw, title) {if(v24NoteNeutralDisplay(raw,title))return true;');
    source = replaceOnce(source, 'const note = v22222Footnote(raw);',
        'const note = v22222Footnote(raw) || v24NestedOrdinaryFootnote(raw);');
    const dateSite = 'const l=i.fields,c=l.filter(e=>v222CitationStateIntent(e.key)||v222CitationRoles(e.key,s).some(e=>[\'DeadURL\',\'UrlStatus\'].includes(e)));';
    source = replaceOnce(source, dateSite, 't.push(...v24CitationEquivalentDates(r,i,a,s,n.view,cfg));' + dateSite);
    source = replaceOnce(source, "else if(t==='collectors')n=v2221ReferenceCollectorEdits(e,cfg);",
        "else if(t==='legacy-notes')n=v24LegacyNoteEdits(e,cfg);else if(t==='collectors')n=v2221ReferenceCollectorEdits(e,cfg);");
    source = replaceOnce(source, "        if (emptyNotes) {\n            collector = 'Referências';",
        "        if (emptyNotes) {\n" +
        "            if (!evidence.calls.some(call => !call.group && call.start < start && (call.hasBody || bank)) ||\n" +
        "                /#\\s*notas(?:[^\\p{L}\\p{N}]|$)/u.test(v24NoteAnchorView(source)) ||\n" +
        "                d.combined && !v24CombinedCollectorOptions(first.raw, v2216LayoutSlots(first.raw))) continue;\n" +
        "            collector = 'Referências';");
    return source;
}

function v24ProjectDiscussionCollector(source, cfg) {
    if (cfg.namespaceNumber !== 4 || !/\{\{[ \t]*[Rr]eferências(?:-discussão|[ _]+em[ _]+discussão)[ \t]*\}\}/.test(source)) return false;
    // Referências-discussão 72450540 serves the default Cite group without
    // arguments. Referências em discussão 72859580 redirects to that reader.
    const native = v219NativeReferenceObserver(source);
    if (native.unclosed.length || native.empties.length) return false;
    const rows = topNodes(native.view).filter(node =>
        /^\{\{[ \t]*[Rr]eferências(?:-discussão|[ _]+em[ _]+discussão)[ \t]*\}\}$/.test(native.view.slice(node.start, node.end)));
    if (!rows.length) return false;
    const last = rows.at(-1);
    const context = v24SyntaxContext(source, last.start);
    if (context.templates.length || context.html.length || context.tables.length || context.links.length || context.external.length ||
        protectedView(source).slice(last.start, last.end) !== source.slice(last.start, last.end)) return false;
    if (native.helpers.some(helper => !helper.eligible || helper.start > last.end)) return false;
    return native.refs.every(ref => ref.valid && (ref.group || ref.start < last.start));
}

function patchCore(source) {
    const endMatterPass = 'function v2217Previous_endMatterPass(e,t,n,cfg={},r=null){';
    source = replaceOnce(source, endMatterPass, v24ProjectDiscussionCollector.toString() + '\n' + endMatterPass);
    const append = 'p&&!v&&!v23DefaultCollectorInColumns(e)';
    return replaceOnce(source, append, 'p&&!v&&!v24ProjectDiscussionCollector(typeof r===\'function\'?r(e):e,cfg)&&!v23DefaultCollectorInColumns(e)');
}

module.exports = { patchFactory, patchCore };
