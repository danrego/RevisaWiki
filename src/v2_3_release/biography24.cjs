'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    const index = source.indexOf(before);
    assert(index >= 0 && source.indexOf(before, index + before.length) < 0, 'Biography anchor: ' + before.slice(0, 100));
    return source.slice(0, index) + after + source.slice(index + before.length);
}

const biography = String.raw`
const V24_BIO_MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const V24_BIO_MONTH = '(' + V24_BIO_MONTHS.join('|') + ')';
const V24_BIO_DAY = '(?:0?[1-9]|[12][0-9]|3[01])(?:\\.?(?:º|°))?';
const V24_BIO_DATE = new RegExp('^(' + V24_BIO_DAY + ')([ \\t]+de[ \\t]+)' + V24_BIO_MONTH + '$', 'iu');
const V24_BIO_YEAR = /^(?:1[0-9]{3}|20[0-9]{2})$/;
const V24_BIO_APPROX = /^(?:cerca de|por volta de|ca\.|c\.)[ \t]+/iu;
const V24_BIO_PERSON = /^(?:um |uma |o |a )?(?:(?:[\p{L}-]+[ \t]+)?(?:escritor(?:a)?|cientista|jornalista|músic[oa]|compositor(?:a)?|polític[oa]|presidente|cantor(?:a)?|autor(?:a)?|poeta|pintor(?:a)?|historiador(?:a)?|filósof[oa]|engenheir[oa]|pesquisador(?:a)?|futebolista|atleta|jogador(?:a)?|diretor(?:a)?|ator|atriz|astrônom[oa]|matemátic[oa]|professor(?:a)?|médic[oa]|militar|imperador(?:a)?|filántrop[oa]|filantrop[oa]))(?=[ \t.,;:()\n]|$)/iu;
const V24_BIO_PLACES = /^[\p{Lu}][\p{L}\p{M} .’'\-,]{1,105}(?: \([\p{L}\p{M} .’'\-]+\))?$/u;
const V24_BIO_PREFIX = /^(?:descrição curta|short description|ver desambig[\p{L}\d ]*|desambig[\p{L}\d ]*|sobre|ver também|mais notas|mais fontes|sem fontes|carece de fontes|biografia de pessoa viva|nota de rodapé|em construção|rev|título em itálico|exibetítulo|displaytitle)$/u;
const V24_BIO_HUMAN_BOX = new Set(['info/biografia/wikidata', 'info/música/artista', 'info/artista musical', 'info/nadador']);
const V24_BIO_ROLE_FIELDS = [
    ['nascimento_data', 'data_nascimento', 'datadenascimento', 'data de nascimento', 'nasceu', 'nascimento', 'DatadeNascimento', 'dateofbirth'],
    ['morte_data', 'data_morte', 'datadefalecimento', 'data de morte', 'data_falecimento', 'faleceu', 'falecimento', 'DatadaMorte', 'dateofdeath'],
    ['nascimento_local', 'local_nascimento', 'local de nascimento', 'cidadenatal', 'nascimento_cidade', 'LocaldeNascimento', 'localidaden', 'placeofbirth'],
    ['morte_local', 'local_morte', 'local de morte', 'cidadedamorte', 'morte_cidade', 'LocaldaMorte', 'localidadef', 'placeofdeath']
];

// Literal role pairs whose displayed fields were verified in the native readers.
const V24_BIO_NATIVE = new Map([
    ['Info/Biografia', [73545992, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Biografia/Wikidata', [73365969, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Ator', [72882232, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Futebolista', [73340185, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Político', [73532937, ['data_nascimento','data_morte','local_nascimento','local_morte']]],
    ['Info/Titular de cargo', [72581852, ['data_nascimento','data_morte','local_nascimento','local_morte']]],
    ['Info/Música/artista', [73532994, ['nascimento_data','morte_data','nascimento_cidade','morte_local']]]
]);

function v24BioLink(raw) {
    const link = /^\[\[([^|#[\]{}<>\r\n]+)(?:\|([^|[\]{}<>\r\n]+))?\]\]$/.exec(raw);
    return link && { target: link[1], label: link[2] ?? link[1] };
}

function v24BioDate(raw) {
    const approximation = raw.match(V24_BIO_APPROX)?.[0] || '';
    const value = raw.slice(approximation.length);
    // Preserve a template and any age, category or calendar options it carries.
    const tpl = /^\{\{(?:DataExt|Dtlink|Dni|Morte)\|([^{}\r\n]+)\}\}$/i.exec(value);
    if (tpl) {
        const args = tpl[1].split('|');
        if (args.length < 3 || !args.slice(0, 3).every(arg => /^\d{1,4}$/.test(arg.trim()))) return null;
        const parts = args.slice(0, 3).map(Number);
        if (!T(...parts)) return null;
        return { kind: 'date', text: raw, year: parts[2], stamp: parts[2] * 10000 + parts[1] * 100 + parts[0], count: 0 };
    }
    const space = /[ \t]+de[ \t]+(\[\[[^\r\n]*?\]\]|\d{4})$/iu.exec(value);
    const dayText = space ? value.slice(0, space.index) : '';
    const dayLink = v24BioLink(dayText), yearLink = space && v24BioLink(space[1]);
    const full = space && V24_BIO_DATE.exec(dayLink?.label || dayText);
    const yearText = space && (yearLink ? yearLink.label : space[1]);
    const current = new Date().getUTCFullYear();
    const monthOnly = new RegExp('^' + V24_BIO_MONTH + '([ \\t]+de[ \\t]+)(\\d{4}|\\[\\[[^\\r\\n]*?\\]\\])$', 'iu').exec(value);
    if (full && V24_BIO_YEAR.test(yearText)) {
        const day = parseInt(full[1], 10), month = V24_BIO_MONTHS.indexOf(full[3].toLowerCase()) + 1, year = Number(yearText);
        const dayTarget = day + ' de ' + V24_BIO_MONTHS[month - 1];
        if (year > current || !T(day, month, year) ||
            (dayLink && dayLink.target !== dayTarget) || (yearLink && yearLink.target !== yearText)) return null;
        const linkedDay = dayLink ? dayText : '[[' + dayTarget + (dayTarget === dayText ? '' : '|' + dayText) + ']]';
        const linkedYear = yearLink ? space[1] : '[[' + yearText + ']]';
        return { kind: 'date', text: approximation + linkedDay + space[0].slice(0, -space[1].length) + linkedYear,
            year, stamp: year * 10000 + month * 100 + day, count: Number(!dayLink) + Number(!yearLink) };
    }
    if (monthOnly) {
        const linked = v24BioLink(monthOnly[3]), year = linked?.label || monthOnly[3];
        if (!V24_BIO_YEAR.test(year) || Number(year) > current || (linked && linked.target !== year)) return null;
        return { kind: 'date', text: linked ? raw : approximation + monthOnly[1] + monthOnly[2] +
            '[[' + year + ']]', year: Number(year), stamp: null, count: Number(!linked) };
    }
    const alone = v24BioLink(value), year = alone?.label || value;
    if (V24_BIO_YEAR.test(year) && Number(year) <= current && (!alone || alone.target === year)) {
        return { kind: 'date', text: alone ? raw : approximation + '[[' + year + ']]',
            year: Number(year), stamp: null, count: Number(!alone) };
    }
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    const dmy = /^(\d{1,2})([-/])(\d{1,2})\2(\d{4})$/.exec(value);
    const parts = iso ? [iso[3], iso[2], iso[1]] : dmy && Number(dmy[1]) > 12 ? [dmy[1], dmy[3], dmy[4]] : null;
    if (!parts) return null;
    const [day, month, dateYear] = parts.map(Number);
    if (dateYear < 1583 || dateYear > current || !T(day, month, dateYear)) return null;
    return { kind: 'date', text: approximation + '[[' + day + ' de ' + V24_BIO_MONTHS[month - 1] + ']] de [[' + dateYear + ']]',
        year: dateYear, stamp: dateYear * 10000 + month * 100 + day, count: 2 };
}

function v24BioSafePlace(raw) {
    const links = [...raw.matchAll(/\[\[[^\r\n]*?\]\]/g)];
    const label = raw.replace(/\[\[[^\r\n]*?\]\]/g, link => v24BioLink(link)?.label || '');
    return V24_BIO_PLACES.test(label) && links.every(link => v24BioLink(link[0])) &&
        !/^(?:cerca|aprox|aparentemente|desconhecid|faleceu|morreu|nasceu|batism|falecid|nascid|entre|possiv|citado)/iu.test(label);
}

function v24BioDateCell(raw) {
    const references = z(raw);
    const end = references[0]?.start ?? raw.length;
    if (references.length && raw.slice(end).replace(/<ref\b[^<>]*\/\s*>|<ref\b[^<>]*>[\s\S]*?<\/ref\s*>/gi, '').trim()) return null;
    const value = raw.slice(0, end).trim();
    const date = v24BioDate(value);
    if (!date) return null;
    const start = raw.indexOf(value);
    return { date, start, end: start + value.length };
}

function v24BioEvent(raw, start) {
    const direct = v24BioDateCell(raw);
    const result = (cell, begin, city, reverse) => ({
        date: cell.date,
        start: start + begin + cell.start, end: start + begin + cell.end,
        place: city, reverse,
    });
    if (direct) return result(direct, 0, null, false);
    const commas = s(raw, [...z(raw), ...me(raw), ...$e(raw)]);
    const readings = [];
    for (const { index } of commas.matchAll(/,/g)) {
        for (const dateFirst of [false, true]) {
            const dateOffset = dateFirst ? 0 : index + 1;
            const placeOffset = dateFirst ? index + 1 : 0;
            const date = v24BioDateCell(dateFirst ? raw.slice(0, index) : raw.slice(index + 1));
            const place = dateFirst ? raw.slice(index + 1) : raw.slice(0, index);
            if (date && v24BioSafePlace(place.trim())) {
                const begin = start + placeOffset + place.indexOf(place.trim());
                readings.push(result(date, dateOffset, { raw: place.trim(), start: begin, end: begin + place.trim().length }, dateFirst));
            }
        }
    }
    return readings.length === 1 ? readings[0] : null;
}

function v24BioInside(source, offset) {
    const owned = V(source, offset);
    return !owned || ['templates', 'html', 'tables', 'links', 'external'].some(key => owned[key]?.length);
}

function v24BioPerson(source, cfg, box, head, start, name) {
    const title = cfg.pageTitle?.replaceAll('_', ' ')?.replace(/ \([^()]+\)$/, '')?.normalize('NFC');
    const headers = box?.fields.filter(field => ['nome', 'name', 'nome_comp', 'nome_nascimento'].includes(field.key)) || [];
    const personBox = box && (c(box) || V24_BIO_HUMAN_BOX.has(box.name));
    const equivalentName = name === title || (personBox && headers.some(field => field.value.trim() === name) &&
        (' ' + name + ' ').includes(' ' + title + ' '));
    if (!equivalentName || !title || title.includes(':') || v24BioInside(source, start)) return false;
    const prefix = head.slice(0, start);
    const tr = b(prefix);
    if (tr.unclosed.length) return false;
    const allowable = [];
    for (const node of tr.nodes.filter(node => node.depth === 0)) {
        const raw = source.slice(node.start, node.end), template = a(i(raw).parts[0]);
        if (node.start === box?.node?.start && personBox || V24_BIO_PREFIX.test(template)) allowable.push(node);
    }
    for (const node of $e(prefix)) {
        if (/^\[\[(?:ficheiro|imagem|file|image):/i.test(source.slice(node.start, node.end))) allowable.push(node);
    }
    return !s(prefix, allowable).replace(/^\uFEFF/, '').trim();
}

function v24BioPlaceLink(value, other) {
    const raw = value.trim();
    const peer = other?.trim();
    if (!peer || !V24_BIO_PLACES.test(raw) || !v24BioSafePlace(peer)) return null;
    const first = /^\[\[[^\r\n]*?\]\](?=$|[, ])/.exec(peer);
    const link = first && v24BioLink(first[0]);
    // The other occurrence explicitly identifies this label in this same event.
    return link && link.label === raw && !/[:#\[\]{}<>]/.test(link.target) && !/\(desambiguação\)$/i.test(link.target)
        ? first[0] : null;
}

function v24BioUniqueRole(fields, keys, index) {
    if (!keys) return null;
    const matches = fields.filter(field => !field.positional &&
        (V24_BIO_ROLE_FIELDS[index].includes(field.key) || field.key === keys[index]));
    return matches.length === 1 && matches[0].key === keys[index] ? matches[0] : null;
}

function v24BioDatesAgree(first, second) {
    return !first || !second || (first.year === second.year &&
        (!first.stamp || !second.stamp || first.stamp === second.stamp));
}

function v24BioLeadEdits(source, cfg, peerEvents) {
    if (!v223ArticleScope(cfg) || cfg.automaticBiographyLead === false || source.length > 4194304 ||
        cfg.sectionOnly || cfg.section != null && cfg.section !== '' || cfg.discussionPage ||
        cfg.pageRedirect || cfg.pageDisambiguation || cfg.structuralRepairs === false || cfg.links === false ||
        /^(?:lista|listas|anexo)\b/i.test(cfg.pageTitle || '')) return [];
    if (!source.slice(0, 16000).includes("'''") ||
        !/\d{4}/.test(source.slice(0, 16000))) return [];
    const layout = et(source), heading = layout.search(/^={2,6}[^=\n].*?={2,6}[ \t]*\r?$/m);
    const head = layout.slice(0, heading < 0 ? 16000 : Math.min(heading, 16000));
    const match = /^(?:\uFEFF)?'''([^'{}<>\[\]\r\n]{2,180})'''(?=[ \t(,<])/m.exec(head);
    if (!match) return [];
    const box = l(source, cfg);
    const start = match.index + (match[0].startsWith('\uFEFF') ? 1 : 0);
    if (t(source).ranges.some(range => range.start <= start && range.end > start && range.kind !== 'quotation-markup')) return [];
    if (!v24BioPerson(source, cfg, box, head, start, match[1].normalize('NFC'))) return [];
    const leadEnd = match.index + match[0].length;
    const lineEnd = source.indexOf('\n', leadEnd);
    const tail = source.slice(leadEnd, Math.min(lineEnd < 0 ? source.length : lineEnd, leadEnd + 1400));
    const tailView = s(tail, [...z(tail), ...me(tail), ...$e(tail)]);
    const layoutView = s(tail, [...z(tail), ...$e(tail)]);
    const ped = /^\s*\(/.exec(tailView);
    const edits = [], add = (startAt, end, text, count) =>
        edits.push({ start: startAt, end, text, count, kind: 'biography-vital-link' });
    const nounBody = text => text.replace(/^\s*(?:[,;][ \t]*)?/, '').replace(/^(?:foi|é|era)[ \t]+/iu, '')
        .replace(/\[\[([^\r\n]+?)\]\]/g, (_, role) => role.split('|').at(-1)).trimStart();
    const evidence = box && V24_BIO_NATIVE.get(v2221InfoboxRead(box.raw)?.title)?.[1];
    const member = (part, number) => {
        if (!part) return;
        if (peerEvents) peerEvents[number] = part;
        if (part.date.count) add(part.start, part.end, part.date.text, part.date.count);
        const otherDateField = box && v24BioUniqueRole(box.fields, evidence, number);
        const otherDate = otherDateField && v24BioDateCell(otherDateField.value)?.date;
        const other = box && v24BioUniqueRole(box.fields, evidence, number + 2);
        const link = part.place && other && v24BioDatesAgree(part.date, otherDate) && v24BioPlaceLink(part.place.raw, other.value);
        if (link) add(part.place.start, part.place.end, link, 1);
    };
    if (ped) {
        const at = ped[0].length;
        let end = -1, depth = 1;
        for (let offset = at; offset < tailView.length; offset++) {
            if (tailView[offset] === '(') depth++;
            if (tailView[offset] === ')' && --depth === 0) { end = offset; break; }
        }
        if (end < 0 || !V24_BIO_PERSON.test(nounBody(tail.slice(end + 1).replace(/^(?:\s*<ref\b[^<>]*\/\s*>)+/gi,'')))) return [];
        let content = tail.slice(at, end), base = leadEnd + at;
        const leadIn = /^(?:\{\{(?:IPA|AFI|IPA-pt|pronúncia)[^{}\r\n]*\}\}[ \t]*[;,][ \t]*)/iu.exec(content);
        if (leadIn) { content = content.slice(leadIn[0].length); base += leadIn[0].length; }
        const contentView = s(content, [...z(content), ...me(content), ...$e(content)]);
        const separators = [...contentView.matchAll(/[–—-]/g)].filter(separator => separator[0] !== '-' ||
            /[ \t]/.test(content[separator.index - 1] || '') && /[ \t]/.test(content[separator.index + 1] || ''));
        for (const node of me(content)) {
            if (/^\{\{(?:snd|spaced ndash)\}\}$/i.test(content.slice(node.start, node.end))) {
                separators.push({ index: node.start, 0: content.slice(node.start, node.end) });
            }
        }
        if (separators.length > 1) return [];
        const separator = separators[0];
        const birth = v24BioEvent(separator ? content.slice(0, separator.index) : content, base);
        const after = separator ? separator.index + separator[0].length : null;
        const death = after === null ? null : v24BioEvent(content.slice(after), base + after);
        if (birth && death && (birth.date.year > death.date.year ||
            birth.date.stamp && death.date.stamp && birth.date.stamp > death.date.stamp)) return [];
        if (birth && after !== null && !death || !birth && death) return [];
        member(birth, 0);
        member(death, 1);
        // Only reorder a pair if no citation or qualifier would change owner.
        // Put all existing edits into the reordered text, then replace one span.
        const reorder = (part, segmentStart, segmentEnd) => {
            if (!part?.reverse || !part.place || !/^[ ,\t]+$/.test(source.slice(part.end, part.place.start)) ||
                /[\r\n<>]|\{\{/.test(source.slice(segmentStart, segmentEnd))) return;
            const date = edits.find(edit => edit.start === part.start);
            const place = edits.find(edit => edit.start === part.place.start);
            for (const edit of [date, place]) if (edit) edits.splice(edits.indexOf(edit), 1);
            add(part.start, part.place.end, (place?.text || part.place.raw) + ', ' + (date?.text || source.slice(part.start, part.end)),
                1 + (date?.count || 0) + (place?.count || 0));
        };
        if (separator && birth && death && separator[0] === '-' && !/[<>]/.test(content)) {
            const left = content.slice(0, separator.index).trimEnd().length;
            const right = after + (/^[ \t]*/.exec(content.slice(after))[0].length);
            add(base + left, base + right, ' – ', 1);
        }
        reorder(birth, base, base + (separator?.index ?? content.length));
        if (death) reorder(death, base + after, base + content.length);
    } else {
        // A clause immediately attached to the bold subject is still part of the
        // lead identification. A relative clause or later sentence is not.
        const life = /^[ \t]*,[ \t]*(?:nascid[oa]|falecid[oa]) em[ \t]+/iu.exec(layoutView);
        const boundary = life && /,\s*(?:foi|é|era)\s/iu.exec(layoutView.slice(life[0].length));
        if (!boundary) return [];
        const dateAt = life[0].length, end = dateAt + boundary.index;
        if (!V24_BIO_PERSON.test(nounBody(tail.slice(end)))) return [];
        const date = v24BioDateCell(tail.slice(dateAt, end));
        if (date?.date.count) add(leadEnd + dateAt + date.start, leadEnd + dateAt + date.end, date.date.text, date.date.count);
    }
    return edits;
}

const V24_NATIVE_FIELD_MAP = new Map([
    ['Info/Assentamento/Espanha', {'gentilicio':'gentílico','gentilicis':'gentílico','lloc_web':'sítio','partido':'subdivisão_nome3'}],
    ['Info/Assentamento/Itália', {'Divisione amm grado 2':'cidade_metro','Patrono':'padroeiro','Festivo':'feriado'}],
    ['Info/Empresa', {'légende image':'imagem_legenda','Gründungsdatum':'fundacao','Homepage':'website'}],
    ['Info/Alimento', {'ingrediente_principal':'ingredientes'}],
    ['Info/Erupção', {'VEI':'IEV'}],
    ['Info/Barragem', {'localização':'localizacao'}],
    ['Info/Linguagem de computador', {'obra':'website'}],
    ['Info/Linguagem de programação', {'obra':'website'}],
]);
const V24_DUPLICATES = new Map([
    ['Info/Software', new Set(['desenvolvedor'])], ['Info/Missão', new Set(['astronautas'])],
    ['Info/Televisão', new Set(['diretor'])], ['Info/Político', new Set(['nome_comp'])],
]);
const V24_SOFTWARE_NATIVE_FIELDS = new Set(['nome','logo','screenshot','legenda','imagem_tamanho',
    'desenvolvedor','data_do_lançamento','última_versão','data_última_versão','plataforma',
    'sistema_operacional','licença','website','repositório','repo','gênero','linguagem',
    'lançamento','logo_alt','logo_escala','logotipo_tamanho','logo_tamanho']);

function v24BioWebsiteValue(raw) {
    const value = raw.trim();
    return /^(?:https?:\/\/[^\s{}<>]+|\[https?:\/\/[^\s{}<>\[\]]+[ \t]+[^{}<>\[\]\r\n]+\]|\{\{URL\|https?:\/\/[^\s{}<>|]+\}\})$/i.test(value);
}

function v24BioSoftwareAlias(raw, source, cfg, box) {
    if (cfg.v2221InfoboxSourceWiki && cfg.v2221InfoboxSourceWiki !== 'en' ||
        cfg.automaticParameterNames === false || cfg.multilingual === false) return null;
    const fields = box.fields;
    if (fields.some(field => field.positional || !V24_SOFTWARE_NATIVE_FIELDS.has(field.key)) ||
        !fields.some(field => field.key === 'nome' && field.value.trim()) ||
        new Set(fields.map(field => field.key)).size !== fields.length ||
        !v2222InfoboxReferenceRenderers(source, raw)) return null;
    const edits = [{ start:box.headerStart, end:box.headerEnd, text:'Info/Software' }];
    const rename = { repo:'repositório', logotipo_tamanho:'logo_tamanho' };
    for (const field of fields) {
        if (!Object.hasOwn(rename, field.key) || !field.value.trim()) continue;
        if (fields.some(other => other.key === rename[field.key]) || !v2222InfoboxSafeValue(field.value)) return null;
        edits.push({ start:field.keyStart, end:field.keyEnd, text:rename[field.key] });
    }
    return { text:n(raw, edits), count:edits.length };
}

function v24BioNativeBox(raw, source, cfg) {
    if (cfg.infoboxes === false) return null;
    const box = v2221InfoboxRead(raw);
    if (!box || !(V24_DUPLICATES.has(box.title) || V24_NATIVE_FIELD_MAP.has(box.title) ||
          V24_BIO_NATIVE.has(box.title) || box.title === 'Infobox software') ||
        !v2221FocusedScope(source, cfg)) return null;
    const at = source.indexOf(raw);
    if (at < 0 || source.indexOf(raw, at + raw.length) >= 0 || v24BioInside(source, at)) return null;
    if (box.title === 'Infobox software') return v24BioSoftwareAlias(raw, source, cfg, box);
    const fields = box.fields, edits = [], unique = key => {
        const matches = fields.filter(field => field.key === key && !field.positional);
        return matches.length === 1 ? matches[0] : null;
    };
    let count = 0;
    const edit = (start, end, text, amount = 1) => { edits.push({ start, end, text }); count += amount; };
    const duplicateKeys = V24_DUPLICATES.get(box.title);
    if (duplicateKeys && cfg.automaticParameterDuplicates !== false) {
        for (const key of duplicateKeys) {
            const matches = fields.filter(field => field.key === key && !field.positional);
            if (matches.length !== 2 || !matches[1].value.trim()) continue;
            const [first, last] = matches.map(field => field.value.trim());
            if ((!first || first === last) && !/[<>]|<!--|\{\{|\[\[/.test(first) &&
                !/[<>]|<!--|\{\{/.test(last)) edit(matches[0].start - 1, matches[0].end, '');
        }
    }
    const map = V24_NATIVE_FIELD_MAP.get(box.title);
    if (map && cfg.automaticParameterNames !== false && cfg.multilingual !== false) {
        for (const key of Object.keys(map)) {
            const field = unique(key), target = map[key];
            if (!field?.value.trim() || fields.some(other => Object.hasOwn(map, other.key) && other.key !== key && map[other.key] === target ||
                other.key === target) || /<!--|\{\{\{|#cite[_-]/.test(field.value) ||
                !v2222InfoboxSafeValue(field.value) || !v2222InfoboxReferenceRenderers(source, field.value)) continue;
            if (key === 'partido' && (!/^(?:partido judicial|\[\[partido judicial\]\])$/i.test(unique('subdivisão_tipo3')?.value.trim() || '') ||
                !/^\[\[Partido judicial (?:de|do|da) /i.test(field.value.trim()))) continue;
            if (key === 'Divisione amm grado 2' && (fields[0]?.value.trim() !== 'comuna' ||
                !/^\[\[[^\n\]]+\(cidade metropolitana\)/i.test(field.value.trim()))) continue;
            if (key === 'légende image' && !unique('imagem')?.value.trim()) continue;
            if (['Homepage','obra','lloc_web'].includes(key) &&
                (fields.some(other => other !== field && ['site','sítio','url','website','sítio_web'].some(alias => alias === other.key)) ||
                    !v24BioWebsiteValue(field.value))) continue;
            if (key === 'Gründungsdatum' && unique('fundação')) continue;
            if (key === 'VEI' && (!/^[0-8]\b/.test(field.value.trim()) || unique('iev'))) continue;
            edit(field.keyStart, field.keyEnd, target);
        }
    }
    const person = V24_BIO_NATIVE.get(box.title);
    if (person && cfg.automaticBiographyFields !== false && cfg.automaticInfoboxValues !== false &&
        !fields.some(field => /(?:calend[aá]rio|calendar|subbox|incorporar|nested|child)/i.test(field.key) && field.value.trim())) {
        const peerEvents = [];
        const locations = [2,3].map(role => v24BioUniqueRole(fields, person[1], role));
        if (locations.some(field => field && V24_BIO_PLACES.test(field.value.trim()))) v24BioLeadEdits(source, cfg, peerEvents);
        for (const role of [0,1]) {
            const field = v24BioUniqueRole(fields, person[1], role);
            const date = field && /\d{4}/.test(field.value) && v24BioDateCell(field.value);
            if (date?.date?.count && !date.date.text.includes('|') && date.date.stamp) {
                edit(field.valueStart + date.start, field.valueStart + date.end, date.date.text, date.date.count);
            }
            const location = locations[role], peer = peerEvents[role];
            const link = location && peer?.place && v24BioDatesAgree(date?.date, peer.date) &&
                v24BioPlaceLink(location.value, peer.place.raw);
            if (link) {
                const value = location.value.trim(), start = location.valueStart + location.value.indexOf(value);
                edit(start, start + value.length, link);
            }
        }
    }
    return edits.length ? { text:n(raw, edits), count } : null;
}

function v24InfoboxFollowingLead(source, node, cfg) {
    if (cfg.structuralRepairs === false || cfg.sectionOnly || cfg.section != null && cfg.section !== '' ||
        !v223ArticleScope(cfg) || v24BioInside(source, node.start)) return null;
    const tail = source.slice(node.end, node.end + 230);
    const match = /^[ \t]*'''([^'{}\[\]\r\n]{2,180})'''(?=[ \t(,<])/.exec(tail);
    const title = cfg.pageTitle?.replaceAll('_', ' ')?.replace(/ \([^()]+\)$/, '')?.normalize('NFC');
    if (!match || !title || title !== match[1].normalize('NFC')) return null;
    const prefix = source.slice(0, node.start);
    if (prefix.length > 3500) return null;
    const permissible = b(prefix).nodes.filter(item => item.depth === 0 &&
        V24_BIO_PREFIX.test(a(i(prefix.slice(item.start, item.end)).parts[0])));
    if (s(et(prefix), permissible).replace(/^\uFEFF/, '').trim()) return null;
    const end = node.end + match[0].indexOf("'''");
    return { end, separator:source.includes('\r\n') ? '\r\n' : '\n' };
}
`;

const wholeImports = String.raw`
// Destinations were checked in reader previews before admitting this subset.
// A missing populated counterpart or competing alias keeps the entire source call.
v23ForeignBoxRows.set('Infobox programming language', ['en', 'Info/Linguagem de programação', {
    name:'nome', paradigms:'paradigma', typing:'tipagem', designer:'designers',
    'influenced by':'influenciada_por', influenced_by:'influenciada_por', influenced:'influenciou',
    website:'website', license:'licença', released:'data_do_lançamento', 'latest release date':'ultima_data',
}]); // 70682031
v23ForeignBoxRows.set('Infobox website', ['en', 'Info/Sítio', {
    name:'nome', website:'url', founder:'fundador', launched:'data_lançamento', website_type:'gênero',
    owner:'proprietário',
}]); // 71891649
v23ForeignBoxRows.set('Infobox book', ['en', 'Info/Livro', {
    name:'nome', original_title:'título_original', author:'autor', publisher:'editora',
    publication_date:'lançamento', pages:'páginas', editor:'editor', media_type:'formato',
}]); // 73335923
`;

function patchFactory(source) {
    source = replaceOnce(source, 'function v223BiographyPlan(source, cfg = {}) {\n    return v223SourcePlan(source, v2223BiographyFooterEdits(source, cfg));',
        biography + '\nfunction v223BiographyPlan(source, cfg = {}) {\n' +
        '    return v223SourcePlan(source, v2223BiographyFooterEdits(source, cfg).concat(v24BioLeadEdits(source, cfg)));');
    source = replaceOnce(source, 'function v2221FocusedInfoboxTransform(e,t,cfg={},r=0){if(r>12)return null;',
        'function v2221FocusedInfoboxTransform(e,t,cfg={},r=0){if(r>12)return null;const additional=v24BioNativeBox(e,t,cfg);if(additional)return additional;');
    source = replaceOnce(source, "||v23ForeignBoxRows.has(t.title))return{title:t.title,parsed:t,profile:n};",
        "||v23ForeignBoxRows.has(t.title)||V24_NATIVE_FIELD_MAP.has(t.title)||V24_DUPLICATES.has(t.title)||V24_BIO_NATIVE.has(t.title))return{title:t.title,parsed:t,profile:n};");
    source = replaceOnce(source, 'function v23ForeignBoxRead(raw, cfg) {', wholeImports + '\nfunction v23ForeignBoxRead(raw, cfg) {');
    source = replaceOnce(source, "if(i)t.push({start:n.start,end:n.end,text:i.text,count:i.count,kind:'focused-native-infobox',",
        "const split=v24InfoboxFollowingLead(e,n,cfg);if(i||split)t.push({start:n.start,end:split?.end??n.end,text:(i?.text??o)+(split?.separator??''),count:(i?.count??0)+Number(!!split),kind:'focused-native-infobox',");
    return source;
}

module.exports = { patchFactory };
