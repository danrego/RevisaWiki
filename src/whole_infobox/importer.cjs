'use strict';

function createInfoboxImporter(records, { parameterReaders, parameterSpellings, nativeConsumerLists, localizedHeaders = [], read, apply, safeValue, templates, inside, references, normalizeTitle, legacyConversion, planCompound, officialAddress, verifiedSportMeasurement, wrestlingMeasurement, normalizeAliasedCitation, normalizeArchivePrimary, verifiedGeologicDisplay }) {
    const imageFileName = /^[^:{}<>\[\]|\r\n]+\.(?:png|jpe?g|svg|gif|webp|tiff?)$/iu;
    const foreign = new Map();
    const native = new Map();
    const nativeAliases = new Map();
    const headerAliases = new Map();
    const searchableHeaderAliases = new Set();
    const headerTargets = new Set();
    const components = new Map();
    const openings = new Set();
    const controls = new Set(['child', 'embed', 'embedded', 'embutido', 'incorporar', 'nested', 'subcaixa', 'subbox']);
    const append = (map, key, value) => {
        const rows = map.get(key) || [];
        rows.push(value);
        map.set(key, rows);
    };

    for (const record of records) {
        const { source, target, sourceAliases = [], fields, nativeFields = {}, consumedIndex, omittedEmpty = [] } = record;
        const consumed = nativeConsumerLists[consumedIndex] || [];
        const accepted = new Set([...consumed, ...(record.protectedTargetFields || [])]);
        const inputs = new Map();
        const slots = new Map();
        const empty = new Set(omittedEmpty);
        for (const [output, keys] of Object.entries(fields)) {
            const aliases = nativeFields[output] || [];
            const conflicts = new Set([output, ...aliases, ...keys, ...(record.conflicting?.[output] || [])]);
            slots.set(output, conflicts);
            for (const input of [output, ...aliases, ...keys]) {
                if (inputs.has(input) && inputs.get(input) !== output) {
                    throw new Error('Overlapping infobox slots: ' + source + ' / ' + input);
                }
                inputs.set(input, output);
            }
        }
        const parameters = parameterReaders(record, inputs, controls, parameterSpellings, consumed);
        if (source && !record.localOnly && record.foreignEnabled !== false) {
            const route = { ...record, inputs, empty, parameters };
            for (const title of [source, ...sourceAliases]) {
                if (record.series) {
                    if (components.has(title)) throw new Error('Overlapping infobox components: ' + title);
                    components.set(title, route);
                    if (record.series.part === 'header') {
                        const { sequence, additionalSequences = [] } = record.series;
                        if ([sequence, ...additionalSequences].some(parts => !Array.isArray(parts) ||
                            parts[0] !== 'header' || parts.length < 2 || parts.length > 16)) {
                            throw new Error('Invalid infobox series: ' + title);
                        }
                        openings.add(title);
                    }
                } else {
                    append(foreign, title, route);
                }
            }
        }
        if (record.foreignOnly) continue;
        // An alias may already display something on the Portuguese source.
        // That ownership is stronger than a proposal from any English reader.
        append(native, target, { ...record, accepted, slots, inputs, parameters });
        for (const alias of record.nativeAliases || []) {
            if (nativeAliases.has(alias) && nativeAliases.get(alias) !== target) {
                throw new Error('Overlapping native infobox aliases: ' + alias);
            }
            nativeAliases.set(alias, target);
        }
    }
    for (const [alias, target] of localizedHeaders) {
        if (headerAliases.has(alias) && headerAliases.get(alias) !== target) {
            throw new Error('Overlapping localized infobox headings: ' + alias);
        }
        if (alias !== target) {
            headerAliases.set(alias, target);
            searchableHeaderAliases.add(alias.toLowerCase());
            searchableHeaderAliases.add(target.toLowerCase());
            headerTargets.add(target);
        }
    }
    for (const [alias, target] of nativeAliases) {
        if (native.has(alias) && alias !== target) throw new Error('Native infobox alias already owned: ' + alias);
        native.set(alias, native.get(target));
    }

    function getSlot(groups, key, indexed) {
        const selected = groups.filter(group => group.repair?.includes(key) && group.inputs.has(key));
        const localizing = groups.some(group => group.accepted.has(key));
        // A name used by the live reader can only change with a verified equivalent.
        if (localizing && !selected.some(group => group.localizeConsumed?.includes(key))) return null;
        const explicit = selected.length > 0;
        const outputs = new Set(explicit ? selected.map(group => group.inputs.get(key)) :
            indexed.map(row => row.match.output));
        if (outputs.size !== 1 || outputs.has(null)) return null;
        const output = outputs.values().next().value;
        if (localizing && groups.some(group => {
            const owner = group.inputs.get(key);
            return owner && owner !== key && owner !== output;
        })) return null;
        const evidence = explicit ? selected : indexed.filter(row => row.match.supported).map(row => row.group);
        if (!evidence.length) return null;
        return {
            output,
            explicit,
            evidence,
            conflicts: new Set(groups.flatMap(group => [...(group.slots.get(output) || [])])),
            dates: [...new Set(evidence.flatMap(group => group.fieldDates?.[output] || []))],
        };
    }

    function verifiedNativeFormat(raw, format) {
        if (!format) return true;
        const text = raw.trim();
        if (format === 'bare-url') return officialAddress(text, { read }) === text;
        if (format === 'image-width' || format === 'image-pixels') {
            const pixels = (format === 'image-width' ? /^([1-9]\d{0,2})px$/u : /^([1-9]\d{0,2})(?:px)?$/u).exec(text);
            return !!pixels && Number(pixels[1]) <= 350;
        }
        if (format === 'file-name') {
            const commentStart = text.indexOf('<!--');
            const name = commentStart >= 0 && commentOnly(text.slice(commentStart))
                ? text.slice(0, commentStart).trimEnd() : text;
            return imageFileName.test(name);
        }
        if (format === 'file-link') {
            const attachment = /^\[\[(?:Ficheiro|Imagem|File|Image):([^|]+)(?:\|[^\[\]{}<>\r\n]*)?\]\]$/iu.exec(text);
            return !!attachment && imageFileName.test(attachment[1].trim());
        }
        const formats = {
            integer: /^\d{1,10}$/u,
            decimal: /^(?:0|[1-9]\d{0,9})(?:\.\d{1,2})?$/u,
            'constellation-abbreviation': /^[A-Z][A-Za-z]{2}$/u,
            cas: /^[1-9]\d{1,6}-\d{2}-\d$/u,
            'drugbank-id': /^DB\d{5}$/u,
        };
        return Object.hasOwn(formats, format) && formats[format].test(text);
    }

    function nativeRepair(parsed, rows, options) {
        const operations = [];
        const fieldKeys = new Map();
        const indexed = parsed.fields.map(({ key }) => {
            if (!fieldKeys.has(key)) fieldKeys.set(key, rows[0].parameters.normalizeField(key));
            return rows.map(group => ({ group, match: group.parameters.targetField(key, fieldKeys.get(key)) }))
                .filter(row => row.match);
        });
        const known = parsed.fields.map((field, index) => new Set([
            ...rows.map(row => row.inputs.get(field.key)), ...indexed[index].flatMap(row => [...row.match.owners]),
        ]));
        for (const [index, field] of parsed.fields.entries()) {
            if (field.positional || !field.value.trim()) continue;
            const slot = getSlot(rows, field.key, indexed[index]);
            if (!slot || field.key === slot.output ||
                parsed.fields.some((other, offset) => offset !== index &&
                    (slot.conflicts.has(other.key) || known[offset].has(slot.output)))) continue;
            // Existing source keys and reference activation keep their established proof paths.
            if (!slot.explicit && (rows.some(row => row.inputs.has(field.key)) ||
                (/<ref(?=[\s/>])/iu.test(field.value) && references(field.value).length))) continue;
            if (!slot.evidence.every(group => verifiedNativeFormat(field.value, group.nativeFormats?.[slot.output]))) continue;
            if (slot.explicit ? !verifiedValue(field.value.trim(), slot) :
                !slot.evidence.every(group => {
                    const checked = valueFor(field, group, slot.output, options, parsed);
                    return checked?.name === slot.output && checked.value === field.value;
                })) continue;
            operations.push({ start: field.keyStart, end: field.keyEnd, text: slot.output });
        }
        return operations;
    }

    function verifiedDate(value, allowed) {
        if (!allowed.has(value.title)) return false;
        const numbers = [];
        let formatSeen = false;
        for (const field of value.fields) {
            const core = field.value.trim();
            if (field.positional && /^\d{1,4}$/u.test(core)) {
                numbers.push(Number(core));
            } else if (field.key === 'df' && /^(?:y|yes)$/u.test(core) && !formatSeen) {
                formatSeen = true;
            } else {
                return false;
            }
        }
        const dateRange = value.title === 'Start and end dates';
        if (dateRange && formatSeen) return false;
        const count = dateRange || value.title === 'Death date and age' ? 6 : 3;
        if (numbers.length !== count && !(
            ['Start date', 'Start date and age'].includes(value.title) &&
            numbers.length >= 1 && numbers.length <= 3)) return false;
        for (let i = 0; i < numbers.length; i += 3) {
            const [year, month = 1, day = 1] = numbers.slice(i, i + 3);
            const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
            const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
            if (year < 1 || month < 1 || month > 12 || day < 1 || day > days[month - 1]) return false;
        }
        if (dateRange) {
            const comparable = index => numbers[index] * 10000 + numbers[index + 1] * 100 + numbers[index + 2];
            if (comparable(0) > comparable(3)) return false;
        }
        return true;
    }

    function verifiedList(call, route, depth) {
        if (!route.lists?.includes(call.title) || !call.fields.length || call.fields.length > 128 ||
            call.fields.some(field => !field.positional || !field.value.trim())) return false;
        if (['Flatlist', 'Plainlist'].includes(call.title) &&
            (call.fields.length !== 1 || call.fields[0].value.trim().split(/\r?\n/u)
                .some(line => !/^\* +\S/u.test(line)))) return false;
        return call.fields.every(field => verifiedValue(field.value.trim(), route, depth + 1));
    }

    function verifiedMath(call, route, depth) {
        if (!route.symbols || !['Math', 'Vec'].includes(call.title) || call.fields.length !== 1) return false;
        const field = call.fields[0];
        const core = field.value.trim();
        return field.key === '1' && core.length > 0 && core.length <= 512 &&
            !/[<>\r\n]/u.test(core) && verifiedValue(core, route, depth + 1);
    }

    function verifiedShortFootnote(call) {
        if (call.title !== 'Sfn' || call.fields.length < 2 || call.fields.length > 4) return false;
        const names = call.fields.filter(field => field.positional);
        const locators = call.fields.filter(field => !field.positional);
        if (names.length < 2 || names.length > 3 || locators.length > 1 ||
            !/^\d{4}$/u.test(names.at(-1).value.trim())) return false;
        if (!names.slice(0, -1).every(field => /^[\p{L}\p{M}][\p{L}\p{M} .'’–-]{0,79}$/u.test(field.value.trim()))) return false;
        return locators.every(field => ['p', 'page', 'pp', 'pages'].includes(field.key) &&
            /^\d{1,6}(?:[–-]\d{1,6})?$/u.test(field.value.trim()));
    }

    function verifiedValue(text, route = {}, depth = 0) {
        if (depth > 6 || text.length > 32768) return false;
        if (safeValue(text)) return true;
        const allowed = new Set(route.dates || []);
        if (!allowed.size && !route.symbols && !route.durations && !route.lists?.length &&
            !route.shortFootnotes && !route.sportMeasurement && !route.spaceTemplate && !route.geologicDisplay &&
            !route.noBoldTemplate) return false;
        const edits = [];
        for (const node of templates(text)) {
            if (node.depth !== 0 || node.size !== 2) continue;
            const call = read(text.slice(node.start, node.end));
            const symbol = route.symbols && call?.title === 'Mvar' && call.fields.length === 1 &&
                call.fields[0].positional && /^\p{L}$/u.test(call.fields[0].value.trim());
            const duration = route.durations && call?.title === 'Duração' && call.fields.length > 0 &&
                new Set(call.fields.map(field => field.key)).size === call.fields.length &&
                call.fields.every(field => !field.positional && ['h', 'm', 's'].includes(field.key) &&
                    /^\d{1,3}$/u.test(field.value.trim()));
            const space = route.spaceTemplate && call?.title === 'Spaces' && call.fields.length === 1 &&
                call.fields[0].positional && call.fields[0].value.trim() === '1';
            const noBold = route.noBoldTemplate && call?.title === 'Nobold' && call.fields.length === 1 &&
                call.fields[0].positional && safeValue(call.fields[0].value);
            if (call && (symbol || duration || space || noBold || verifiedDate(call, allowed) || verifiedList(call, route, depth) ||
                verifiedMath(call, route, depth) || (route.shortFootnotes && verifiedShortFootnote(call)) ||
                (route.sportMeasurement && verifiedSportMeasurement(call, route.sportMeasurement)) ||
                (route.geologicDisplay && verifiedGeologicDisplay(call, route.geologicDisplay)))) {
                // Validate the untouched surroundings with the existing scanner.
                // The date call remains literal in the article.
                edits.push({ start: node.start, end: node.end, text: 'data' });
            }
        }
        return !!edits.length && safeValue(apply(text, edits));
    }

    function hasCompanion(source, companion) {
        if (!source.includes('{{' + companion.title)) return false;
        const refs = references(source);
        return templates(source).some(node => {
            if (node.depth || node.size !== 2) return false;
            const startOfLine = source.lastIndexOf('\n', node.start - 1) + 1;
            const endOfLine = source.indexOf('\n', node.end);
            if (source.slice(startOfLine, node.start).trim() ||
                source.slice(node.end, endOfLine < 0 ? source.length : endOfLine).trim()) return false;
            const call = read(source.slice(node.start, node.end));
            if (!call || call.title !== companion.title || call.fields.length !== Object.keys(companion.fields).length ||
                new Set(call.fields.map(field => field.key)).size !== call.fields.length ||
                !call.fields.every(field => Object.hasOwn(companion.fields, field.key) &&
                    companion.fields[field.key] === field.value.trim())) return false;
            return !refs.some(ref => ref.start <= node.start && node.start < ref.end) && !inside(source, node.start);
        });
    }

    function matchingRoutes(rows, parsed, options, source) {
        if (!rows.length || options.v2221InfoboxSourceWiki && options.v2221InfoboxSourceWiki !== 'en') return [];
        const present = new Map(parsed.fields.map(field => [field.key, field.value.trim()]));
        if (parsed.fields.length !== present.size) return [];
        const title = typeof options.pageTitle === 'string' ? options.pageTitle.replaceAll('_', ' ').normalize('NFC') : '';
        const matchesContext = context => !context || context.pages.includes(title) &&
            Object.keys(context.fields).length === present.size &&
            Object.entries(context.fields).every(([key, value]) => present.get(key) === value) &&
            (!context.companion || hasCompanion(source, context.companion));
        return rows.filter(row =>
            matchesContext(row.context) &&
            (!row.explicitEnglish || options.v2221InfoboxSourceWiki === 'en') &&
            (!row.mappedPositionals || row.context &&
                row.mappedPositionals.every(key => parsed.fields.some(field => field.key === key && field.positional))) &&
            (row.require || []).every(name => present.get(name)) &&
            Object.entries(row.select || {}).every(([name, values]) => values.includes(present.get(name))));
    }

    function importForRoutes(rows, parsed, raw, options, source) {
        if (!rows.length || options.v2221InfoboxSourceWiki && options.v2221InfoboxSourceWiki !== 'en') return null;
        const exact = matchingRoutes(rows, parsed, options, source);
        if (exact.length > 1) return null;
        if (exact.length) {
            const operations = foreignImport(parsed, exact[0], raw, options);
            if (operations) return { operations, target: exact[0].target };
        }
        let answer = null;
        for (const route of rows) {
            const fields = parsed.fields.map(field => {
                const key = field.positional ? field.key : route.parameters.sourceField(field.key);
                return key === field.key ? field : { ...field, originalKey: field.key, key };
            });
            if (fields.every((field, index) => field === parsed.fields[index])) continue;
            const recognized = { ...parsed, fields };
            if (!matchingRoutes([route], recognized, options, source).length) continue;
            const operations = foreignImport(recognized, route, raw, options);
            if (!operations) continue;
            if (answer) return null;
            answer = { operations, target: route.target };
        }
        return answer;
    }

    const journalKeys = Object.freeze({ title: 'título', author: 'autor', journal: 'periódico',
        date: 'data', issue: 'número', pages: 'páginas', volume: 'volume', doi: 'doi',
        bibcode: 'bibcode', 'doi-access': 'doi-access' });
    const months = new Map([
        ['January', 'janeiro'], ['February', 'fevereiro'], ['March', 'março'], ['April', 'abril'],
        ['May', 'maio'], ['June', 'junho'], ['July', 'julho'], ['August', 'agosto'],
        ['September', 'setembro'], ['October', 'outubro'], ['November', 'novembro'], ['December', 'dezembro'],
    ]);

    function literalCalendarDate(value) {
        const american = /^([A-Z][a-z]+) (\d{1,2}), ([1-9]\d{3})$/u.exec(value);
        const european = /^(\d{1,2}) ([A-Z][a-z]+) ([1-9]\d{3})$/u.exec(value);
        if (!american && !european) return false;
        const day = Number(american?.[2] ?? european[1]);
        const month = [...months.keys()].indexOf(american?.[1] ?? european[2]);
        const year = Number(american?.[3] ?? european[3]);
        return month >= 0 && day > 0 && new Date(Date.UTC(year, month, day)).getUTCMonth() === month;
    }

    function monthJournal(call, original) {
        if (call.title !== 'Cite journal' || new Set(call.fields.map(field => field.key)).size !== call.fields.length) return null;
        const edits = [{ start: call.headerStart, end: call.headerEnd, text: 'Citar periódico' }];
        for (const field of call.fields) {
            if (field.positional || !Object.hasOwn(journalKeys, field.key)) return null;
            const output = journalKeys[field.key];
            if (field.key === 'date') {
                const core = field.value.trim();
                const date = /^([A-Za-z]+) ([1-9]\d{3})$/u.exec(core);
                if (!date || !months.has(date[1])) return null;
                const start = field.valueStart + field.value.indexOf(core);
                edits.push({ start, end: start + core.length, text: months.get(date[1]) + ' de ' + date[2] });
            }
            if (output !== field.key) edits.push({ start: field.keyStart, end: field.keyEnd, text: output });
        }
        return call.fields.some(f => f.key === 'date') ? apply(original, edits) : null;
    }

    function localizeValue(raw, route, options) {
        if (!route.valueAliases && !route.monthJournal && !route.verifyArchivePrimary) return raw;
        const changes = [];
        for (const node of templates(raw)) {
            const original = raw.slice(node.start, node.end);
            const call = read(original);
            if (!call) continue;
            if (route.monthJournal && options.citations !== false && options.citationRepairs !== false) {
                const journal = monthJournal(call, original);
                if (journal) {
                    changes.push({ start: node.start, end: node.end, text: journal });
                    continue;
                }
            }
            const canChangeArchive = route.verifyArchivePrimary && ['Cite web', 'Citar web'].includes(call.title);
            const archiveSafe = canChangeArchive ? normalizeArchivePrimary(original, options) : original;
            if (archiveSafe === null) return null;
            const target = Object.hasOwn(route.valueAliases || {}, call.title) ? route.valueAliases[call.title] : null;
            if (!target) {
                if (archiveSafe !== original) changes.push({ start: node.start, end: node.end, text: archiveSafe });
                continue;
            }
            const citation = ['Cite book', 'Cite web', 'Cite news'].includes(call.title);
            if (citation && (options.citations === false || options.citationRepairs === false)) continue;
            const next = citation ? normalizeAliasedCitation(archiveSafe, options) : archiveSafe;
            if (next !== original) {
                changes.push({ start: node.start, end: node.end,
                    text: next.slice(0, call.headerStart) + target + next.slice(call.headerEnd) });
            } else {
                changes.push({ start: node.start + call.headerStart, end: node.start + call.headerEnd, text: target });
            }
        }
        // A complete citation edit owns any nested spans inside that citation.
        const separate = changes.filter(edit => !changes.some(other =>
            edit !== other && other.start <= edit.start && edit.end <= other.end));
        return separate.length ? apply(raw, separate) : raw;
    }

    function commentOnly(text) {
        return !!text && !text.replace(/<!--[^]*?-->/gu, '').trim();
    }

    function comments(text) {
        return [...text.matchAll(/<!--[^]*?-->/gu)].map(match => match[0]);
    }

    function sameComments(before, after) {
        if (!before.includes('<!--') && !after.includes('<!--')) return true;
        const original = comments(before);
        const result = comments(after);
        return original.length === result.length && original.every((comment, index) => comment === result[index]);
    }

    function valueFor(field, route, name, options, parsed) {
        let raw = localizeValue(field.value, route, options);
        if (raw === null) return null;
        const scoped = route.fieldValueAliases?.[name];
        if (scoped) {
            const core = raw.trim();
            const call = read(core);
            const target = call && Object.hasOwn(scoped, call.title) && scoped[call.title];
            if (target) {
                const fields = call.fields;
                if (options.automaticInfoboxValues === false || fields.length !== 3 ||
                    !fields.every(field => field.positional) || !verifiedDate(call, new Set([call.title]))) return null;
                const value = core.slice(0, call.headerStart) + target + core.slice(call.headerEnd);
                const start = raw.indexOf(core);
                raw = raw.slice(0, start) + value + raw.slice(start + core.length);
            }
        }
        const core = raw.trim();
        if (!core) return { name, value: raw };
        if (route.reject?.[name]?.includes(core)) return null;
        if (route.linkTargets?.[name]) {
            if (!route.linkTargets[name].includes(core)) return null;
            const leading = raw.indexOf(core);
            return { name, value: raw.slice(0, leading) + ':en:' + core + raw.slice(leading + core.length) };
        }
        const literals = route.literals?.[name];
        if (literals) {
            if (!Object.hasOwn(literals, core)) return null;
            const leading = raw.indexOf(core);
            return { name, value: raw.slice(0, leading) + literals[core] + raw.slice(leading + core.length) };
        }
        const rule = route.values?.[name];
        if (rule === 'film-duration') {
            const found = /^(\d+)(?:[ \t]+(minutes?|minutos?|min\.?|seconds?|segundos?))?(?=\s*(?:<ref\b|$))/u.exec(core);
            if (!found) return null;
            const suffix = core.slice(found[0].length);
            if (suffix && !/^\s*<ref\b/u.test(suffix)) return null;
            if (!verifiedValue(core, route)) return null;
            const leading = raw.indexOf(core);
            return { name: /^(?:sec|seg)/u.test(found[2] || '') ? 'duração_seg' : name,
                value: raw.slice(0, leading) + found[1] + suffix + raw.slice(leading + core.length) };
        }
        if (rule === 'integer' && !/^\d+$/u.test(core)) return null;
        if (rule === 'court-citation') {
            return /^\[[12]\d{3}\](?: [1-9]\d?)? [A-Z][A-Z0-9]{1,4} [1-9]\d{0,4}$/u.test(core)
                ? { name, value: raw } : null;
        }
        if (rule === 'start-date-or-literal' || rule === 'end-date-or-literal') {
            if (literalCalendarDate(core)) return { name, value: raw };
        }
        if (['start-date', 'end-date', 'start-date-or-literal', 'end-date-or-literal'].includes(rule)) {
            const call = read(core);
            const start = rule.startsWith('start-date');
            const source = start ? 'Start date' : 'End date';
            const target = start ? 'Data de início' : 'Data de fim';
            if (!call || !verifiedDate(call, new Set([source])) || call.fields.filter(field => field.positional).length !== 3) return null;
            const value = '{{' + target + '|' + call.fields.filter(field => field.positional)
                .map(field => field.value.trim()).join('|') + '}}';
            const offset = raw.indexOf(core);
            return { name, value: raw.slice(0, offset) + value + raw.slice(offset + core.length) };
        }
        if (rule === 'official-url') {
            const ownerName = parsed.fields.find(field => field.key === route.officialLabelSource)?.value;
            const value = officialAddress(raw, { ownerName, read });
            return value === null ? null : { name, value };
        }
        const sportMeasurement = route.sportMeasurements?.[name];
        if (sportMeasurement) {
            const value = wrestlingMeasurement(core, sportMeasurement);
            if (value === null || !verifiedValue(value, { ...route, sportMeasurement })) return null;
            if (value !== core && options.automaticInfoboxValues === false) return null;
            const start = raw.indexOf(core);
            return { name, value: raw.slice(0, start) + value + raw.slice(start + core.length) };
        }
        if (rule === 'bare-image' && !commentOnly(core) &&
            !imageFileName.test(core)) return null;
        const geologicDisplay = route.geologicFields?.[name];
        const validation = geologicDisplay ? { ...route, geologicDisplay } : route;
        return verifiedValue(core, validation) ? { name, value: raw } : null;
    }

    function foreignImport(parsed, route, raw, options) {
        const compound = route.compound ? planCompound(parsed, route, value => verifiedValue(value, route), raw) : null;
        if (route.compound && !compound) return null;
        const used = new Set(compound?.outputs.map(key => route.roles?.[key] || key));
        if (compound && used.size !== compound.outputs.length) return null;
        const operations = [{ start: parsed.headerStart, end: parsed.headerEnd, text: route.target }, ...(compound?.operations || [])];
        const dropEmpty = field => {
            const start = field.start - 1;
            const fragment = raw.slice(start, field.end);
            const notes = comments(fragment);
            const ending = notes.length ? fragment.match(/\s*$/u)[0] : '';
            operations.push({ start, end: field.end, text: notes.join('') + ending });
        };
        for (const field of parsed.fields) {
            if (field.positional && route.context && route.emptyTrailingPipe &&
                field === parsed.fields.at(-1) && field.key === '1' && !field.value.trim()) {
                dropEmpty(field);
                continue;
            }
            const mappedPositional = field.positional && route.context && route.mappedPositionals?.includes(field.key);
            if (field.positional && !mappedPositional || controls.has(field.key) && field.value.trim()) return null;
            if (compound?.consumed.has(field.key)) continue;
            if (route.context && route.representedFields?.includes(field.key)) {
                if (options.automaticInfoboxValues === false) return null;
                operations.push({ start: field.start - 1, end: field.end, text: '' });
                continue;
            }
            const name = route.inputs.get(field.key);
            if (name === undefined) {
                if (route.context && route.commentOnlyFields?.includes(field.key) && commentOnly(field.value.trim())) {
                    operations.push({ start: field.start - 1, end: field.end, text: field.value });
                    continue;
                }
                if (route.empty.has(field.key) && (!field.value.trim() || commentOnly(field.value.trim()))) {
                    dropEmpty(field);
                    continue;
                }
                return null;
            }
            const role = route.roles?.[name] || name;
            if (used.has(role)) return null;
            used.add(role);
            const defaultValue = route.defaults?.[name];
            if (defaultValue && commentOnly(field.value.trim())) return null;
            const normalized = !field.value.trim() && defaultValue;
            const input = normalized ? { ...field, value: normalized + field.value } : field;
            const output = valueFor(input, route, name, options, parsed);
            if (!output) return null;
            if (mappedPositional) {
                operations.push({ start: field.valueStart, end: field.valueEnd, text: output.name + '=' + output.value });
                continue;
            }
            if ((field.originalKey || field.key) !== output.name) operations.push({ start: field.keyStart, end: field.keyEnd, text: output.name });
            if (output.value !== field.value) operations.push({ start: field.valueStart, end: field.valueEnd, text: output.value });
        }
        const defaults = Object.entries(route.defaults || {}).filter(([key]) => !used.has(key));
        if (defaults.length) {
            const close = parsed.fields.at(-1)?.end ?? raw.length - 2;
            operations.push({ start: close, end: close, text: defaults.map(([key, value]) => '|' + key + '=' + value).join('') });
        }
        if (raw.includes('<!--') && !sameComments(raw, apply(raw, operations))) return null;
        return operations;
    }

    function closedNativeBlockAt(source, start, end) {
        if (end >= 262144 || !/^[ \t]*$/u.test(source.slice(source.lastIndexOf('\n', start - 1) + 1, start))) return false;
        const next = source.indexOf('\n', end);
        const lineEnd = next < 0 ? source.length : next;
        if (lineEnd >= 262144 || !/^[ \t]*\r?$/u.test(source.slice(end, lineEnd))) return false;
        // Require a complete indexed prefix through this standalone call. A
        // malformed later section then cannot conceal an open enclosing scope.
        return !inside(source.slice(0, lineEnd + 1), start);
    }

    function rewrite(raw, source, options = {}, depth = 0) {
        if (depth || options.infoboxes === false || options.multilingual === false ||
            options.automaticParameterNames === false || raw.length > 262144) return null;
        const parsed = read(raw);
        if (!parsed || parsed.fields.length > 384 || !has(parsed.title)) return null;
        const localTitle = headerAliases.get(parsed.title);
        if (!parsed.fields.length && !localTitle) return null;
        const isNative = native.has(parsed.title);
        const routes = foreign.get(parsed.title) || [];
        // A template shared by both wikis can still have a verified import
        // for one exact source call. All other forms use native repair.
        const foreignRoutes = isNative && routes.length
            ? routes.filter(row => row.context && row.source === parsed.title && row.target === parsed.title)
            : routes;
        const ownsForeignConversion = (!options.v2221InfoboxSourceWiki || options.v2221InfoboxSourceWiki === 'en') &&
            foreignRoutes.some(row => row.takeover);
        const fallback = localTitle || ownsForeignConversion ? false : null;
        const imported = importForRoutes(foreignRoutes, parsed, raw, options, source);
        const rename = !imported && localTitle && { start: parsed.headerStart, end: parsed.headerEnd, text: localTitle };
        const readers = native.get(localTitle || parsed.title);
        const operations = imported?.operations || (readers ? nativeRepair(parsed, readers, options) : []);
        if (rename) operations.unshift(rename);
        if (!operations.length) return fallback;
        const start = source.indexOf(raw);
        if (start < 0 || source.indexOf(raw, start + raw.length) >= 0) return fallback;
        const unavailableScope = inside(source, start);
        if (unavailableScope && !(isNative && !imported && !rename && closedNativeBlockAt(source, start, start + raw.length))) {
            const trailing = parsed.fields.at(-1);
            if (imported || !(isNative || localTitle) || !trailing?.positional || trailing.key !== '1' || trailing.value.trim()) return fallback;
            // An empty trailing pipe can make the enclosing-context scanner
            // fail on an otherwise balanced call. Check the surrounding text
            // independently before applying local repairs or a direct redirect.
            const masked = raw.replace(/[^\r\n]/g, ' ');
            const surrounding = source.slice(0, start) + masked + source.slice(start + raw.length);
            if (inside(surrounding, start)) return fallback;
        }
        // Preserve older verified whole-box conversions before localizing a
        // redirect by name alone. A managed foreign route keeps its own guard.
        if (rename && !unavailableScope && !ownsForeignConversion) {
            const legacy = legacyConversion(raw, source, parsed, options);
            if (legacy !== null) return legacy || null;
        }
        const text = apply(raw, operations);
        const checked = read(text);
        if (!checked || checked.title !== (imported?.target || localTitle || parsed.title) || text === raw) return fallback;
        return { text, count: operations.length };
    }

    function seriesGap(gap) {
        return gap.length <= 1024 && (!gap.trim() || commentOnly(gap));
    }

    function mergeSeriesFields(pieces, gaps, target, eol) {
        const seen = new Set();
        let text = '{{' + target;
        for (const [index, piece] of pieces.entries()) {
            const box = read(piece.text);
            if (!box || box.title !== target) return null;
            for (const field of box.fields) {
                if (field.positional || seen.has(field.key)) return null;
                seen.add(field.key);
            }
            const start = index === 0 ? '' : gaps[index - 1];
            const end = piece.text.length - 2;
            const delimiter = box.fields.length ? box.fields[0].start - 1 : end;
            const whitespace = piece.text.slice(box.headerEnd, delimiter);
            if (whitespace.trim() && !commentOnly(whitespace)) return null;
            text += start + whitespace;
            if (delimiter < end) {
                if (piece.text[delimiter] !== '|') return null;
                if (!text.endsWith('\n')) text += eol;
                text += piece.text.slice(delimiter, end);
            }
        }
        const merged = text + '}}';
        const checked = read(merged);
        const original = pieces.map((piece, index) => (gaps[index - 1] || '') + piece.text).join('');
        return checked?.title === target && checked.fields.length === seen.size && sameComments(original, merged) ? merged : null;
    }

    function planSeries(source, nodes, options) {
        if (!openings.size || options.sectionOnly || options.infoboxes === false || options.multilingual === false ||
            options.automaticParameterNames === false || options.automaticInfoboxValues === false ||
            options.v2221InfoboxSourceWiki && options.v2221InfoboxSourceWiki !== 'en') return [];
        const top = nodes.filter(node => node.depth === 0);
        const header = node => {
            const prefix = source.slice(node.start + 2, Math.min(node.start + 180, node.end - 2));
            const split = prefix.indexOf('|');
            if (split < 0 && node.end - node.start > 182) return null;
            return normalizeTitle((split < 0 ? prefix : prefix.slice(0, split)).trim());
        };
        const plans = [];
        let refSpans;
        for (let i = 0; i < top.length; i++) {
            if (!openings.has(header(top[i]))) continue;
            const first = top[i];
            const series = components.get(header(first)).series;
            const sequence = [...(series.additionalSequences || []), series.sequence].find(order =>
                order.every((part, offset) => {
                    const node = top[i + offset];
                    const selected = node && components.get(header(node));
                    return selected?.series.id === series.id && selected.series.part === part;
                }));
            if (!sequence) continue;
            const parts = top.slice(i, i + sequence.length);
            const gaps = parts.slice(1).map((node, index) => source.slice(parts[index].end, node.start));
            if (gaps.some(gap => !seriesGap(gap))) continue;
            const routes = parts.map(node => components.get(header(node)));
            const last = parts.at(-1);
            // An extra adjacent component changes the meaning of the whole box.
            const next = top[i + parts.length];
            if (next && seriesGap(source.slice(last.end, next.start)) &&
                components.get(header(next))?.series.part !== 'header' &&
                series.continuation?.some(prefix => header(next)?.startsWith(prefix))) continue;
            if (inside(source, first.start) || inside(source, last.start) || last.end - first.start > 32768) continue;
            refSpans ??= references(source);
            if (refSpans.some(ref =>
                (ref.start <= first.start && first.start < ref.end) ||
                (ref.start <= last.start && last.start < ref.end))) continue;
            const pieces = parts.map((node, index) => {
                const raw = source.slice(node.start, node.end);
                const parsed = read(raw);
                const route = routes[index];
                if (!parsed || parsed.fields.length > 64 ||
                    (!parsed.fields.length && !(route.series.part === 'footer' && route.series.allowEmpty))) return null;
                const imported = importForRoutes([route], parsed, raw, options, source);
                if (!imported) return null;
                return { text: apply(raw, imported.operations), count: imported.operations.length };
            });
            if (pieces.some(piece => !piece)) continue;
            const eol = source.slice(first.start, last.end).includes('\r\n') ? '\r\n' : '\n';
            const text = series.mergeTarget ? mergeSeriesFields(pieces, gaps, series.mergeTarget, eol) : pieces.map((piece, index) => {
                if (index === 0) return piece.text;
                const gap = gaps[index - 1];
                return (gap.includes('\n') ? gap : gap + eol) + piece.text;
            }).join('');
            if (text === null) continue;
            plans.push({ start: first.start, end: last.end, text,
                count: pieces.reduce((count, piece) => count + piece.count, 0) });
            i += parts.length - 1;
        }
        return plans;
    }

    function has(title) {
        return foreign.has(title) || native.has(title) || headerAliases.has(title);
    }

    function headerTarget(name, raw) {
        const bare = name.replace(/^(?:predefinição|template)\s*:\s*/u, '').split('\x3c!--', 1)[0].trim();
        if (!searchableHeaderAliases.has(bare)) return undefined;
        const title = read(raw)?.title;
        return headerAliases.get(title) || (headerTargets.has(title) ? title : undefined);
    }

    return { has, rewrite, planSeries, headerTarget };
}

module.exports = { createInfoboxImporter };
