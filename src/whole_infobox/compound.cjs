'use strict';

function planInfoboxCompound(parsed, route, allowValue, raw) {
    const fields = new Map();
    for (const field of parsed.fields) {
        if (field.positional || fields.has(field.key)) return null;
        fields.set(field.key, field);
    }

    const consumed = new Set();
    const outputs = [];
    const operations = [];
    const get = key => fields.get(key)?.value.trim() || '';

    function replace(sources, destinations) {
        if (!sources.length || destinations.some(([key]) => fields.has(key) || outputs.includes(key))) return false;
        const spans = sources.map(key => {
            const field = fields.get(key);
            return { key, start: field.start - 1, end: field.end };
        }).sort((a, b) => a.start - b.start);
        if (spans.some(span => consumed.has(span.key) || raw[span.start] !== '|')) return false;

        const text = destinations.map(([key, value]) => '|' + key + '=' + value);
        const { start, end } = spans[0];
        const trailing = raw.slice(start, end).match(/\s*$/u)[0];
        const eol = trailing.match(/\r?\n/u)?.[0] || '';
        operations.push({ start, end, text: text.join(eol) + trailing });
        for (const span of spans.slice(1)) {
            operations.push({ start: span.start, end: span.end, text: '' });
        }
        sources.forEach(key => consumed.add(key));
        destinations.forEach(([key]) => outputs.push(key));
        return true;
    }

    function rowValue(key) {
        const value = get(key);
        // Treat a career cell as one row, even if another helper knows how to expand
        // a list, a file or a template that could add line breaks to the whole column.
        const plain = value.replace(/\[\[([^[\]|:{}<>\r\n]+)(?:\|[^[\]|{}<>\r\n]+)?\]\]/gu, '');
        return value && !/[\r\n{}<>[\]|]/u.test(plain) && allowValue(value, key) ? value : '';
    }

    function portrait() {
        const image = get('image');
        // These fields can alter display dimensions or accessibility on the source wiki.
        if (['image_size', 'imagesize', 'image_upright', 'upright', 'alt', 'image_alt', 'imagem',
            'imagem_tamanho', 'imagem_legenda']
            .some(key => fields.has(key))) return false;
        if (route.compound === 'football-career' && fields.has('caption')) return false;
        if (!image) {
            return route.compound === 'football-career' && route.allowMissingPortrait === true &&
                (!fields.has('image') || replace(['image'], []));
        }
        if (!/^[^\[\]{}|:<>/\r\n]+\.(?:png|jpe?g|svg|gif|webp|tiff?)$/iu.test(image) ||
            !allowValue(image, 'image')) return false;

        return replace(['image'], [['imagem', '[[Ficheiro:' + image + '|frameless]]']]);
    }

    function careerRows(prefixes, names, kind) {
        const columns = prefixes.map(prefix => new Map());
        const sources = [];
        for (const [key] of fields) {
            const index = prefixes.findIndex(prefix => key.startsWith(prefix));
            if (index === -1) continue;
            const suffix = key.slice(prefixes[index].length);
            // A different extension such as "clubs_name" remains a normal unrecognized field.
            if (!/^\d+$/u.test(suffix)) continue;
            if (!/^[1-9]\d?$/u.test(suffix) || Number(suffix) > 30) return false;
            const value = rowValue(key);
            if (get(key) && !value) return false;
            columns[index].set(Number(suffix), value);
            sources.push(key);
        }
        if (!sources.length) return kind !== 'club';

        const [years, teams, caps, goals] = columns;
        const rowCount = teams.size;
        if (!rowCount || columns.some(column => [...column.keys()].some(index => index > rowCount))) return false;
        const hasYears = [...years.values()].some(Boolean);
        if (!hasYears && kind !== 'youth') return false;
        const timeline = [], clubs = [], appearances = [];
        for (let i = 1; i <= rowCount; i++) {
            const year = years.get(i);
            const team = teams.get(i);
            if (!team || (hasYears && !/^\d{4}(?:–\d{4}|–)?$/u.test(year || ''))) return false;
            if (hasYears) {
                const [start, end] = year.split('–');
                if (Number(start) < 1 || (end && Number(end) < Number(start))) return false;
                timeline.push(year);
            }
            clubs.push(team);
            if (kind !== 'youth') {
                const cap = caps.get(i);
                const goal = goals.get(i);
                if (!/^\d+$/u.test(cap || '') || !/^\d+$/u.test(goal || '')) return false;
                appearances.push(cap + ' (' + goal + ')');
            }
        }
        const parts = [timeline, clubs, appearances];
        return replace(sources, names.flatMap((key, i) => parts[i].length ? [[key, parts[i].join('<br />')]] : []));
    }

    function englishDate(text) {
        const [date, dayText, monthText, yearText] =
            /^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/u.exec(text) || [];
        if (!date) return null;
        const month = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
            'August', 'September', 'October', 'November', 'December'].indexOf(monthText);
        const day = Number(dayText);
        const year = Number(yearText);
        const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
        const lengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        return year > 0 && day > 0 && day <= lengths[month] ? year * 10000 + (month + 1) * 100 + day : null;
    }

    function numberedColumns({ prefixes, columns, types, required }) {
        const rows = new Map();
        const sources = [];
        for (const [key] of fields) {
            const column = prefixes.findIndex(prefix => key.startsWith(prefix) &&
                /^\d+$/u.test(key.slice(prefix.length)));
            if (column === -1) continue;
            const suffix = key.slice(prefixes[column].length);
            if (!/^[1-9]\d?$/u.test(suffix) || Number(suffix) > 30) return false;
            const index = Number(suffix);
            if (!rows.has(index)) rows.set(index, Array(prefixes.length).fill(''));
            const value = rowValue(key);
            if (!value) return false;
            switch (types[column]) {
                case 'period': {
                    if (!/^\d{4}(?:[–-]\d{4}|[–-])?$/u.test(value)) return false;
                    const [from, to] = value.split(/[–-]/u);
                    if (Number(from) < 1 || (to && Number(to) < Number(from))) return false;
                    break;
                }
                case 'count':
                    if (!/^\d+$/u.test(value)) return false;
                    break;
                case 'text':
                    break;
                default:
                    return false;
            }
            rows.get(index)[column] = value;
            sources.push(key);
        }
        if (!rows.size) return !required;
        if (columns.some(key => fields.has(key))) return false;
        const ordered = Array.from({ length: rows.size }, (_, index) => rows.get(index + 1));
        if (ordered.some(row => !row || row.some(value => !value))) return false;
        return replace(sources, columns.map((key, index) => [key, ordered.map(row => row[index]).join('<br />')]));
    }

    if (route.fixedCompound) {
        const { sources, outputs: destination, conflicts } = route.fixedCompound;
        if (conflicts.some(key => fields.has(key)) ||
            sources.some(key => route.select?.[key]?.length !== 1 || get(key) !== route.select[key][0]) ||
            !replace(sources, Object.entries(destination))) return null;
    } else if (route.compound === 'football-career') {
        if (['jogos(golos)', 'jovemanos', 'jovemclubes', 'ano', 'clubes', 'jogos(gols)',
            'anoselecao', 'selecaonacional', 'partidasselecao'].some(key => fields.has(key))) return null;
        if (!portrait() ||
            !careerRows(['youth_years', 'youth_clubs'], ['jovemanos', 'jovemclubes'], 'youth') ||
            !careerRows(['years', 'clubs', 'caps', 'goals'], ['ano', 'clubes', 'jogos(gols)'], 'club') ||
            !careerRows(['national_years', 'national_team', 'national_caps', 'national_goals'],
                ['anoselecao', 'selecaonacional', 'partidasselecao'], 'national')) return null;
    } else if (route.compound === 'numbered-columns') {
        if (!route.columnGroups?.length || !route.columnGroups.every(numberedColumns)) return null;
        if (route.rugbyPositionGate) {
            // The two conditions in the current native reader require both
            // keys to reveal the single position and the career section.
            const position = rowValue('position');
            if (!position || !replace(['position'], [['ru_position', position], ['ru_currentposition', position]])) return null;
        }
        if (route.wrapPortrait) {
            const image = get('image');
            if (image && (
                get('alt') || fields.has('upright') || get('image_size') ||
                !/^[^\[\]{}|:<>/\r\n]+\.(?:png|jpe?g|svg|gif|webp|tiff?)$/iu.test(image) ||
                !allowValue(image, 'image')
            )) return null;
            if (image) {
                const field = fields.get('image');
                if (field.originalKey) operations.push({ start: field.keyStart, end: field.keyEnd, text: 'image' });
                const leading = field.value.indexOf(image);
                const start = field.valueStart + leading;
                operations.push({ start, end: start + image.length, text: '[[Ficheiro:' + image + '|frameless]]' });
                consumed.add('image');
                outputs.push('image');
            }
            // Here the native row prints plain media markup, not a bare filename.
            if (!image && get('caption')) return null;
        }
    } else if (route.compound === 'office-closed-monarch') {
        if (['mandato', 'vice', 'vice_título', 'vice-título', 'vice_titulo', 'vice-titulo',
            'vice1', 'vice_título1', 'vice-título1', 'sucedendo', 'antecessor', 'sucessor'].some(key => fields.has(key))) return null;
        const from = rowValue('term_start');
        const to = rowValue('term_end');
        const fromDate = englishDate(from);
        const toDate = englishDate(to);
        const monarch = rowValue('monarch');
        if (!fromDate || !toDate || fromDate > toDate || !monarch || !portrait() ||
            !replace(['term_start', 'term_end'], [['mandato', from + ' – ' + to]]) ||
            !replace(['monarch'], [['vice_título', 'Monarca'], ['vice', monarch]])) return null;
    } else {
        return null;
    }

    return { consumed, outputs, operations };
}

module.exports = { planInfoboxCompound };
