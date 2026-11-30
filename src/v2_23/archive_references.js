const V223_ARCHIVE_FIELDS = ['arquivourl', 'archive-url', 'archiveurl', 'arquivo-url', 'urlarquivo',
    'url-arquivo', 'urlarchivo', 'urlarchivio', 'archiv-url', 'arxiuurl'];
const V223_ARCHIVE_DATES = ['arquivodata', 'archive-date', 'archivedate', 'arquivo-data', 'dataarquivo',
    'data-arquivo', 'fechaarchivo', 'dataarchivio', 'archiv-datum', 'arxiudata'];
const V223_CHAPTER_URLS = ['capítulourl', 'capitulourl', 'url-capítulo', 'urlcapitulo', 'urlcapítulo',
    'chapter-url', 'chapterurl', 'section-url', 'article-url', 'contribution-url', 'entry-url'];
const V223_CITATION_STATES = ['urlmorta', 'urlmorto', 'dead-url', 'deadurl', 'url-status', 'datali',
    'li', 'ligação inativa', 'ligação inactiva', 'urlmorto', 'urlmuerta', 'urlestat'];
const V223_DEAD_MARKERS = new Set(['ligação inativa', 'ligação inactiva', 'dead link', 'deadlink',
    'lien brisé', 'link quebrado', 'inativa', 'link inativo']);
const V223_CITATION_TIMES = ['data', 'date', 'fecha', 'datum'];
const V223_CITATION_ACCESS = ['acessodata', 'access-date', 'accessdate', 'consulta', 'fechaacceso', 'consulté le'];
const V223_CITATION_TITLES = ['título', 'titulo', 'title', 'títol', 'titolo', 'titre'];
const V223_MONTH_NAMES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const V223_ARCHIVE_LOCAL_FIELDS = /\|\s*(?:wayb|(?:arquivo|archive)[- _]?(?:url|date|data)|urlarchivio|arxiuurl|urlarquivo|url-arquivo|urlarchivo|archiv-url)\s*=/i;
const V223_ARCHIVE_LOCAL_MARKERS = /\{\{\s*(?:predefinição\s*:\s*)?(?:webarchive|ligaç[ãa]o[ _]inac?tiva|dead[ _]?link|lien[ _]brisé|link[ _](?:quebrado|inativo)|inativa)\b/i;

function v223ReadCall(raw) {
    const parsed = v222Fields(raw);
    if (!parsed || parsed.parts.length !== parsed.fields.length + 1 ||
        new Set(parsed.fields.map(field => field.key.toLowerCase())).size !== parsed.fields.length) return null;
    const head = v215TemplateTitle(parsed.header).trim().replace(/_/g, ' ').toLowerCase();
    if (!/^[\p{L}\p{M}\d /()_-]+$/u.test(head)) return null;
    return { raw, head, parsed, fields: parsed.fields };
}

function v223Field(call, names) {
    const fields = call.fields.filter(field => names.includes(field.key.toLowerCase()));
    const filled = fields.filter(field => field.value.trim());
    const field = filled[0] ?? fields[0] ?? null;
    return { fields, field, value: field?.value.trim() ?? '', conflict: filled.length > 1 };
}

function v223Writer(call) {
    const patches = new Map();
    const additions = new Map();
    const counts = new Set();
    function set(group, key, value, rename = false) {
        const field = group?.field;
        if (!key || typeof value !== 'string' || /[\r\n]/.test(value)) return false;
        if (rename && field && call.fields.some(item => item !== field && item.key === key)) return false;
        if (field) {
            if (value !== field.value.trim()) {
                const padding = /^([ \t]*)[\s\S]*?([ \t\r\n]*)$/.exec(field.value);
                patches.set(field.valueStart, { start: field.valueStart, end: field.end, text: padding[1] + value + padding[2] });
                counts.add(key);
            }
            if (rename && key !== field.key) {
                patches.set(field.keyStart, { start: field.keyStart, end: field.keyEnd, text: key });
                counts.add(key);
            }
        } else {
            additions.set(key, value);
            counts.add(key);
        }
        return true;
    }
    function remove(group) {
        for (const field of group?.fields || []) {
            patches.delete(field.valueStart);
            patches.delete(field.keyStart);
            patches.set(field.start - 1, { start: field.start - 1, end: field.end, text: '' });
            counts.add(field.key);
        }
    }
    function finish() {
        let text = v24SyntaxApply(call.raw, [...patches.values()]);
        if (additions.size) {
            const lines = /(\r?\n)([ \t]*)\|([ \t]*)/.exec(call.raw);
            const separator = lines ? lines[1] + lines[2] + '|' + lines[3] : '|';
            const end = text.slice(0, -2).trimEnd().length;
            text = text.slice(0, end) + [...additions].map(([key, value]) => separator + key + '=' + value).join('') + text.slice(end);
        }
        return { text, count: text !== call.raw ? counts.size : 0 };
    }
    return { set, remove, finish };
}

function v223ObservationDate(value) {
    const text = value.trim().toLowerCase();
    if (!text) return '';
    const exact = v223Date(text, 'date');
    if (exact) {
        const [year, month, day] = exact.split('-');
        return Number(day) + ' de ' + V223_MONTH_NAMES[Number(month) - 1] + ' de ' + year;
    }
    const monthYears = /^([\p{L}]+)(?: de)? (19\d\d|20\d\d)$/u.exec(text);
    if (!monthYears || Number(monthYears[2]) > new Date().getUTCFullYear()) return null;
    const aliases = [
        ['january', 'janvier'], ['february', 'février'], ['march', 'mars'], ['april', 'avril'], ['may', 'mai'],
        ['june', 'juin'], ['july', 'juillet'], ['august', 'août'], ['september', 'septembre'],
        ['october', 'octobre'], ['november', 'novembre'], ['december', 'décembre'],
    ];
    const at = V223_MONTH_NAMES.findIndex((month, index) => month === monthYears[1] || aliases[index].includes(monthYears[1]));
    return at < 0 ? null : V223_MONTH_NAMES[at] + ' de ' + monthYears[2];
}

function v223DeadMarker(node, source, target) {
    if (!node) return null;
    const call = v223ReadCall(source.slice(node.start, node.end));
    if (!call || !V223_DEAD_MARKERS.has(call.head) ||
        call.fields.some(field => !['data', 'date', 'url'].includes(field.key.toLowerCase()))) return null;
    const dates = v223Field(call, ['data', 'date']);
    const url = v223Field(call, ['url']);
    if (dates.conflict || url.conflict || (url.value && !v223SameSource(v223URL(url.value, { publicSource: true }), target))) return null;
    const date = v223ObservationDate(dates.value);
    return date === null ? null : { ...node, date, explicitURL: !!url.value };
}

function v223ArchiveTemplateCapture(node, source, target) {
    if (!node) return null;
    const call = v223ReadCall(source.slice(node.start, node.end));
    if (!call || !['webarchive', 'wayback'].includes(call.head)) return null;
    const url = v223Field(call, ['url']);
    const date = v223Field(call, ['date', 'data', 'datum']);
    if (url.conflict || date.conflict || !url.value) return null;
    let capture = v223ArchiveAddress(url.value);
    if (call.head === 'wayback' && !capture && v223Stamp(date.value) && v223URL(url.value)) {
        capture = v223ArchiveAddress('https://web.archive.org/web/' + date.value + '/' + url.value);
    }
    return capture?.complete && v223SameSource(capture.original, target) &&
        (!date.value || date.value === capture.stamp || v223Date(date.value) === capture.date) ? capture : null;
}

function v223ArchiveCitation(raw) {
    const call = v223ReadCall(raw);
    if (!call) return null;
    const ctx = v2222CitationContext(raw);
    const reader = ctx && v2215CitationReader(ctx);
    const tweet = ['citar tweet', 'cite tweet'].includes(call.head);
    if (!tweet && (!reader || !v222CitationTargetAccepted(ctx, 'arquivourl', reader) ||
        !v222CitationTargetAccepted(ctx, 'arquivodata', reader))) return null;
    const field = names => v223Field(call, names);
    const original = field(['url']);
    const chapter = field(V223_CHAPTER_URLS);
    const archived = field(V223_ARCHIVE_FIELDS);
    const archiveDate = field(V223_ARCHIVE_DATES);
    const compact = field(['wayb']);
    const state = field(V223_CITATION_STATES);
    const extraArchive = field(['urlarchivio2']);
    const extraDate = field(['dataarchivio2']);
    if ([original, chapter, archived, archiveDate, compact, state, extraArchive, extraDate].some(group => group.conflict)) return null;
    if ([original, chapter, archived, archiveDate, compact, state].some(group =>
        group.fields.some(item => /<!--|[{}<>]/.test(item.value)))) return null;
    const title = field(V223_CITATION_TITLES);
    const publication = v223Date(field(V223_CITATION_TIMES).value, 'date');
    const accessDay = v223Date(field(V223_CITATION_ACCESS).value, 'access');
    const mainTarget = v223URL(original.value, { publicSource: true });
    const chapterTarget = v223URL(chapter.value, { publicSource: true });
    let target = mainTarget || chapterTarget;
    if (tweet) {
        const user = field(['usuário', 'usuario', 'utilizador', 'user']);
        const number = field(['number', 'número', 'numero']);
        if (user.conflict || number.conflict || !/^[A-Za-z0-9_]{1,15}$/.test(user.value) || !/^[1-9][0-9]{5,20}$/.test(number.value)) return null;
        target = v223URL('https://twitter.com/' + user.value + '/status/' + number.value, { publicSource: true });
        if (original.value && !v223SameSource(target, v223URL(original.value, { publicSource: true }))) return null;
    }
    const literalArchive = archived.value && v223LiteralURLFromField(archived.value);
    const capture = literalArchive && v223ArchiveAddress(literalArchive);
    const wayb = compact.value && (v223ArchiveAddress(compact.value) ||
        (target && v223Stamp(compact.value) &&
            v223ArchiveAddress('https://web.archive.org/web/' + compact.value + '/' + target.literal)));
    let alternate = null;
    if (original.value && chapter.value) {
        if (tweet || !mainTarget || !chapterTarget || state.value || compact.value) return null;
        if (capture) {
            const matching = [chapterTarget, mainTarget].filter(value => v223SameSource(value, capture.original));
            if (!matching.length || matching.length === 2 && !v223SameSource(mainTarget, chapterTarget)) return null;
            target = matching[0];
        } else {
            target = chapterTarget;
            if (!archiveDate.value && !v223SameSource(chapterTarget, mainTarget)) alternate = mainTarget;
        }
    }
    return { call, reader, tweet, original, chapter, archived, archiveDate, compact, state, title, extraArchive, extraDate,
        target, alternate, capture: capture || null, wayb: wayb || null,
        publication, accessDay, archiveDay: v223Date(archiveDate.value), literalArchive };
}

function v223PublicLink(raw) {
    const match = /^\[(https?:\/\/[^\s<>{}[\]|]+)(?:[ \t]+([^\r\n<>{}[\]|]+))?\]$/i.exec(raw);
    return match ? v223URL(match[1], { publicSource: true }) : null;
}

function v223HtmlBankAllows(source, node, ref, context) {
    if (!ref?.container?.valid || !ref.attrs?.name || ref.renderer?.group ||
        ref.group !== (ref.container.attrs.group || '') || ref.body.trim() !== source.slice(node.start, node.end) ||
        context.protected.some(range => range.start < node.end && node.start < range.end)) return false;
    const owner = v219IndexedSyntaxContext(context.view, ref.container.start) || v24SyntaxContext(context.view, ref.container.start);
    return ['templates', 'html', 'tables', 'links', 'external'].every(key => !owner[key]?.length);
}

function v223ArchiveInventory(source, cfg, localOnly = false) {
    if (!v223ArticleScope(cfg) || cfg.citations === false || !/https?:\/\/|citar[ _]tweet|cite[ _]tweet/i.test(source)) return [];
    const context = v2217ReferenceOwnerContext(source);
    const reference = v24SyntaxReferences(source);
    const nodes = [...context.nodes].sort((a, b) => a.start - b.start);
    const byStart = new Map(nodes.map(node => [node.start, node]));
    const definitions = new Map();
    const entries = [];
    const headingRows = [...reference.view.matchAll(/^[ \t]*={2,6}[ \t]*([^=\r\n]+?)[ \t]*={2,6}[ \t]*$/gm)];
    const isSourcesHeading = value => /^(?:bibliografia|leitura adicional|obras citadas|fontes|ligações externas|referências bibliográficas)$/.test(norm(value));
    let activeHeading = '';
    let headingIndex = 0;
    let refIndex = 0;
    for (const ref of reference.refs) {
        if (ref.body === null || !ref.attrs?.name) continue;
        const identity = ref.group + '\0' + ref.attrs.name;
        definitions.set(identity, (definitions.get(identity) || 0) + 1);
    }
    const after = (end, bound) => {
        const space = /^[ \t]*/.exec(source.slice(end, Math.min(end + 300, bound)))[0].length;
        const node = byStart.get(end + space);
        return node?.end <= bound ? node : null;
    };
    function referenceKey(ref) {
        return ref?.attrs?.name ? ref.group + '\0' + ref.attrs.name : '';
    }
    for (const node of nodes) {
        const raw = source.slice(node.start, node.end);
        if (!localOnly && /^\{\{\s*(?:predefinição\s*:\s*)?webarchive\b/i.test(raw) &&
            /\|\s*url(?:[2-9]|10)?\s*=\s*https?:\/\/arquivo\.pt\/textsearch\?metadata=/i.test(raw) &&
            v2217ReferenceLiteralCall(source, node, context)) {
            const call = v223ReadCall(raw);
            const matches = call?.fields.filter(field => /^url(?:[2-9]|10)?$/.test(field.key))
                .map(field => ({ field, capture: v223ArchiveAddress(field.value) }))
                .filter(row => row.capture?.metadata);
            if (matches?.length === 1) {
                const [{ field, capture }] = matches;
                const suffix = field.key.slice(3);
                const archiveDate = v223Field(call, ['date' + suffix, 'data' + suffix]);
                const archiveDay = v223Date(archiveDate.value);
                if (!archiveDate.conflict && (!archiveDate.value || archiveDay === capture.date)) {
                    entries.push({ start: node.start, end: node.end, raw, call, scope: 'archive-template',
                        refKey: '', target: capture.original, capture, archiveDate, archiveDay, archiveField: field });
                }
            }
            continue;
        }
        if (!/^\{\{\s*(?:(?:predefinição|template)\s*:)?\s*(?:cit[ae]|ref-web|lien web|internetquelle|ouvrage|literatur)/i.test(raw)) continue;
        if (localOnly && !V223_ARCHIVE_LOCAL_FIELDS.test(raw) &&
            !V223_ARCHIVE_LOCAL_MARKERS.test(source.slice(node.end, node.end + 300))) continue;
        const cite = v223ArchiveCitation(raw);
        if (!cite) continue;
        while (reference.refs[refIndex]?.end <= node.start) refIndex++;
        const owner = reference.refs[refIndex];
        const ref = owner?.body !== null && owner?.start <= node.start && owner?.end >= node.end ? owner : null;
        if (ref && (!ref.valid || !ref.close || (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1))) continue;
        if (!v2217ReferenceLiteralCall(source, node, context) && !v223HtmlBankAllows(source, node, ref, context)) continue;
        const lineStart = source.lastIndexOf('\n', Math.max(0, node.start - 1)) + 1;
        const lineEnd = source.indexOf('\n', node.end);
        while (headingRows[headingIndex]?.index < node.start) activeHeading = headingRows[headingIndex++][1];
        const prefix = source.slice(lineStart, node.start);
        if (!ref && (!/^[ \t]*\*+[ \t]*$/.test(prefix) &&
            !(isSourcesHeading(activeHeading) && !prefix.trim()) ||
            !isSourcesHeading(activeHeading) && !cfg.sectionOnly)) continue;
        const limit = ref?.close.start ?? (lineEnd < 0 ? source.length : lineEnd);
        const next = after(node.end, limit);
        const adjacent = cite.target && v223ArchiveTemplateCapture(next, source, cite.target);
        const alternateAdjacent = cite.alternate && v223ArchiveTemplateCapture(next, source, cite.alternate);
        const plain = !ref || !source.slice(ref.close.start - ref.body.length, node.start).trim();
        const marker = cite.target && plain && v223DeadMarker(adjacent || alternateAdjacent ? after(next.end, limit) : next, source, cite.target);
        const bareMarker = marker && (!source.slice(marker.end, limit).trim() || marker.explicitURL) ? marker : null;
        const literals = source.slice(node.end, Math.min(limit, node.end + 1200));
        const direct = !adjacent && /^\s*(\[[^\]\r\n]+\])\s*$/.exec(literals);
        const linkedArchive = direct && v223ArchiveAddress(/^\[(https?:\/\/\S+?)(?:[ \t]|\])/.exec(direct[1])?.[1]);
        const existing = adjacent || (linkedArchive?.complete && v223SameSource(linkedArchive.original, cite.target) ? linkedArchive : null);
        entries.push({ ...cite, start: node.start, end: node.end, raw, refKey: referenceKey(ref),
            scope: ref ? 'ref' : /^\s*\*/.test(source.slice(lineStart, node.start)) ? 'list' : 'standalone',
            marker: bareMarker || null, adjacent: existing || null, alternateAdjacent });
    }
    if (!localOnly && cfg.references !== false) {
        for (const ref of reference.refs) {
            if (!ref.body || !ref.close || !ref.valid || (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1)) continue;
            const body = ref.body.trim();
            const at = ref.close.start - ref.body.length + ref.body.indexOf(body);
            const located = /^\[[^\]\r\n]+\]/.exec(body);
            if (!located) continue;
            const raw = located[0], target = v223PublicLink(raw);
            if (!target) continue;
            const end = at + raw.length;
            const next = after(end, ref.close.start);
            const archive = v223ArchiveTemplateCapture(next, source, target);
            const marker = v223DeadMarker(archive ? after(next.end, ref.close.start) : next, source, target);
            if (source.slice(marker?.end ?? (archive ? next.end : end), ref.close.start).trim()) continue;
            entries.push({ start: at, end, raw, target, scope: 'bare-ref', refKey: referenceKey(ref),
                ...(archive && { adjacent: archive }), ...(marker && { marker }) });
        }
        let section = '';
        for (const row of reference.view.matchAll(/^[^\r\n]+/gm)) {
            const heading = /^\s*=+\s*(.*?)\s*=+\s*$/.exec(row[0]);
            if (heading) { section = norm(heading[1]); continue; }
            if (!['ligações externas', 'bibliografia', 'leitura adicional'].includes(section)) continue;
            const link = /^\*[ \t]*(\[[^\]\n]+\])[ \t]*\{\{/.exec(row[0]);
            if (!link) continue;
            const target = v223PublicLink(link[1]);
            const start = row.index + row[0].indexOf(link[1]);
            const end = start + link[1].length, bound = row.index + row[0].length;
            const next = after(end, bound);
            const archive = target && v223ArchiveTemplateCapture(next, source, target);
            const marker = target && v223DeadMarker(archive ? after(next.end, bound) : next, source, target);
            if (marker && !source.slice(marker.end, bound).trim()) {
                entries.push({ start, end: start + link[1].length, raw: link[1], target, scope: 'bare-list',
                    refKey: '', marker, ...(archive && { adjacent: archive }) });
            }
        }
    }
    return entries.sort((a, b) => a.start - b.start);
}

function v223NativeArchiveKeys(entry, writer, capture, network = false) {
    const archiveKey = 'arquivourl';
    const dateKey = 'arquivodata';
    const other = entry.archived.field && !['arquivourl', 'archive-url', 'archiveurl', 'arquivo-url', 'urlarquivo', 'urlarquivo'].includes(entry.archived.field.key);
    const urlWritten = writer.set(entry.archived, archiveKey,
        network ? v223Playback(capture, entry.target) : capture.literal, !!other);
    const dateOther = entry.archiveDate.field && !['arquivodata', 'archive-date', 'archivedate', 'arquivo-data'].includes(entry.archiveDate.field.key);
    const dateWritten = writer.set(entry.archiveDate, dateKey,
        entry.archiveDay === capture.date ? entry.archiveDate.value : capture.date, !!dateOther);
    return urlWritten && dateWritten;
}

function v223ArchiveStatus(entry, writer, hasArchive) {
    const marker = entry.marker;
    if (!marker || !entry.call || entry.tweet) return false;
    const prior = entry.state.value;
    if (prior) {
        if (!hasArchive) return false;
        const same = v223ObservationDate(prior);
        return marker.date ? same === marker.date : !!same || /^(?:sim|yes|dead|true)$/i.test(prior);
    }
    if (!marker.date && !hasArchive) return false;
    const key = marker.date ? 'datali' : 'urlmorta';
    if (!v222CitationTargetAccepted(v2222CitationContext(entry.raw), key, entry.reader)) return false;
    return writer.set(entry.state, key, marker.date || 'sim', true);
}

function v223ArchiveLocalEdit(source, entry) {
    if (!entry.call || entry.scope === 'archive-template') return null;
    const writer = v223Writer(entry.call);
    const edits = [];
    const { capture, wayb, target, archiveDate, compact, call, archived, original, chapter } = entry;
    const explicitState = /^(?:sim|não|no|yes|true|false|dead|live|usurped|unfit)$/i.test(entry.state.value) ||
        !!v223ObservationDate(entry.state.value);
    const rawOriginal = v223ArchiveAddress(original.value);
    const archiveDateOk = !archiveDate.value || entry.archiveDay === capture?.date || archiveDate.value === capture?.stamp;
    if (explicitState && rawOriginal?.complete && (!archiveDate.value || entry.archiveDay === rawOriginal.date) &&
        ((v223SameSource(rawOriginal.original, v223URL(archived.value, { publicSource: true }))) ||
         (capture?.complete && capture.href === rawOriginal.href && capture.fragment === rawOriginal.fragment)) &&
        !compact.value && !chapter.value) {
        writer.set(original, 'url', rawOriginal.original.literal);
        if (!v223NativeArchiveKeys(entry, writer, rawOriginal)) return null;
    } else if (capture?.complete && archiveDateOk && !compact.value && !original.value && !chapter.value && !entry.tweet &&
        (!entry.publication || capture.date >= entry.publication)) {
        writer.set(original, 'url', capture.original.literal);
        if (!v223NativeArchiveKeys(entry, writer, capture)) return null;
    } else if (wayb?.complete && target && v223ValidCapture(wayb, entry) && !entry.tweet &&
        !archived.value && v223ArchiveAddress(compact.value)) {
        writer.remove(compact);
        if (!v223NativeArchiveKeys(entry, writer, wayb)) return null;
    } else if (capture?.date && !capture.metadata && !compact.value && archiveDateOk &&
        (!entry.publication || capture.date >= entry.publication) &&
        ((target && (!capture.original && capture.provider === 'webcite' || v223SameSource(capture.original, target))) ||
            (!entry.original.value && entry.tweet && v223SameSource(capture.original, target)))) {
        if (entry.literalArchive !== archived.value) writer.set(archived, 'arquivourl', entry.literalArchive);
        if (!archiveDate.value || archiveDate.value === capture.stamp) writer.set(archiveDate, 'arquivodata', capture.date, true);
        if (['arxiuurl', 'urlarchivio'].includes(archived.field?.key) || ['arxiudata', 'dataarchivio'].includes(archiveDate.field?.key)) {
            if (!entry.extraArchive.value && !v223NativeArchiveKeys(entry, writer, capture)) return null;
        }
    } else if (capture?.complete && wayb?.complete && target && v223ValidCapture(wayb, entry) &&
        v223CaptureIdentity(capture, wayb) && entry.archiveDay === capture.date &&
        /^\d{14}$/.test(compact.value)) {
        writer.remove(compact);
    }
    let suffix = '';
    if (entry.extraArchive.value && entry.extraDate.value && !compact.value && target &&
        ['cita web', 'citar web'].includes(call.head) && capture?.complete && v223ValidCapture(capture, entry)) {
        const second = v223ArchiveAddress(entry.extraArchive.value);
        if (second?.complete && v223SameSource(second.original, target) && v223Date(entry.extraDate.value) === second.date) {
            if (!v223NativeArchiveKeys(entry, writer, capture)) return null;
            writer.remove(entry.extraArchive);
            writer.remove(entry.extraDate);
            if (capture.href !== second.href || capture.fragment !== second.fragment) {
                suffix = ' {{Webarchive|url=' + second.literal + '|date=' + second.date + '}}';
            }
        }
    }
    if (entry.title.field?.key === 'títol' && !entry.title.conflict &&
        ['ref-web', 'citar web'].includes(call.head) && entry.title.fields.length === 1) {
        writer.set(entry.title, 'título', entry.title.value, true);
    }
    if (entry.marker?.date && !entry.state.value && !entry.capture && !entry.adjacent && !entry.wayb &&
        target && !entry.marker.explicitURL && entry.scope === 'ref' && v223ArchiveStatus(entry, writer, false)) {
        edits.push({ start: entry.end, end: entry.marker.end, text: '', kind: 'archiving-dead-link-date' });
    }
    const result = writer.finish();
    if (result.text !== entry.raw || suffix) {
        edits.unshift(v2221LayoutEdit(entry.start, entry.end, result.text + suffix, 'archiving-metadata', result.count || 1));
    }
    return edits.length ? edits : null;
}

function v223ExistingWebarchiveDates(source) {
    const shield = v24SyntaxProtected(source);
    const context = v2217ReferenceOwnerContext(source);
    const edits = [];
    for (const node of v24SyntaxTemplates(shield.view).nodes) {
        const raw = source.slice(node.start, node.end);
        if (!/^\{\{\s*(?:predefinição\s*:\s*)?webarchive\b/i.test(raw) || !v2217ReferenceLiteralCall(source, node, context)) continue;
        const call = v223ReadCall(raw);
        if (!call) continue;
        const writer = v223Writer(call);
        for (const link of call.fields.filter(field => /^url(?:[2-9]|10)?$/.test(field.key))) {
            const suffix = link.key.slice(3);
            const date = v223Field(call, ['date' + suffix, 'data' + suffix, 'datum' + suffix]);
            const capture = v223ArchiveAddress(link.value);
            if (date.conflict || !capture?.date || capture.metadata || (date.value && v223Date(date.value) !== capture.date)) continue;
            if (!date.value && capture.provider === 'wayback' || date.value === capture.date) continue;
            writer.set(date, 'date' + suffix, capture.date);
        }
        const result = writer.finish();
        if (result.count) edits.push(v2221LayoutEdit(node.start, node.end, result.text, 'archive-date-format', result.count));
    }
    return edits;
}

function v223ArchiveLocalPlan(source, cfg = {}) {
    if (!v223ArticleScope(cfg) || cfg.citations === false ||
        !V223_ARCHIVE_LOCAL_FIELDS.test(source) && !V223_ARCHIVE_LOCAL_MARKERS.test(source)) return v223SourcePlan(source, []);
    const edits = v223ArchiveInventory(source, cfg, true).flatMap(entry => v223ArchiveLocalEdit(source, entry) || []);
    if (/\{\{\s*(?:predefinição\s*:\s*)?webarchive\b/i.test(source)) edits.push(...v223ExistingWebarchiveDates(source));
    return v223SourcePlan(source, edits);
}

function v223ArchiveLocalProof(before, after, plan, cfg) {
    return v222PlanProof(before, after, plan, cfg, v223ArchiveLocalPlan);
}
