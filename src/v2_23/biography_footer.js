// Native contracts: NM 69930368, NF 49438042, Dni 69218531, Morte 69218537.
// Dni and Morte use a year category only when that category exists.
const V2223_BIRTH_TEMPLATES = ['Dni', 'DNI', 'Nascimento e idade', 'Data de nascimento'];
const V2223_DEATH_TEMPLATES = ['Morte', 'Morte e idade'];
const V2223_AUTHORITY_TEMPLATES = ['Controle de autoridade', 'Controlo de autoridade', 'Authority control', 'Normdaten'];
const V2223_PERSON_DATE_FIELDS = {
    'Info/Biografia': {
        birth: ['nascimento_data', 'data_nascimento', 'nasceu', 'nascimento'],
        death: ['morte_data', 'data_morte', 'data_falecimento', 'faleceu', 'falecimento'],
    },
    'Info/Futebolista': {
        birth: ['data_nascimento', 'datadenascimento', 'nascimento_data'],
        death: ['morte_data', 'data_morte', 'datadefalecimento'],
    },
    'Info/Político': {
        birth: ['data_nascimento', 'nascimento_data'],
        death: ['data_morte', 'morte_data'],
    },
    'Info/Titular de cargo': {
        birth: ['data_nascimento', 'nascimento_data'],
        death: ['data_morte', 'morte_data'],
    },
    'Info/Ator': {
        birth: ['data_nascimento', 'nascimento_data'],
        death: ['morte_data', 'data_falecimento'],
    },
    'Info/Artista': {
        birth: ['nascimento_data', 'datanascimento'],
        death: ['morte_data', 'datafalecimento'],
    },
    'Info/Música/artista': {
        birth: ['nascimento_data', 'nascimento'],
        death: ['morte_data', 'morte', 'falecimento'],
    },
};
V2223_PERSON_DATE_FIELDS['Info/Cientista'] = V2223_PERSON_DATE_FIELDS['Info/Biografia'];
V2223_PERSON_DATE_FIELDS['Info/Escritor'] = V2223_PERSON_DATE_FIELDS['Info/Biografia'];
const V2223_SORT_START = /^\{\{[ \t]*(?:DEFAULTSORT|DEFAULTSORTKEY|DEFAULTCATEGORYSORT|ORDENAÇÃOPADRÃO|ORDENACAOPADRAO|ORDEMPADRÃO|ORDEMPADRAO)[ \t]*:/;

function v2223Year(value) {
    return typeof value === 'string' && /^[1-9][0-9]{0,3}$/.test(value) &&
        Number(value) <= new Date().getUTCFullYear();
}

function v2223SortKey(value) {
    const key = typeof value === 'string' ? value.trim() : '';
    return key.length <= 200 && /[\p{L}\p{N}]/u.test(key) &&
        /^[\p{L}\p{M}\p{N} .,'’()\-‐‑–]+$/u.test(key) ? key : null;
}

function v2223LiteralSort(raw) {
    const head = V2223_SORT_START.exec(raw);
    return head && raw.endsWith('}}') ? v2223SortKey(raw.slice(head[0].length, -2)) : null;
}

function v2223LiteralBiographyDate(value) {
    const linked = value.replace(/\[\[([\p{L}\p{N} ]+)\]\]/gu, '$1');
    if (v2223Year(linked)) return linked;
    const iso = /^([1-9][0-9]{3})-([0-9]{2})-([0-9]{2})$/.exec(linked);
    if (iso && v2223ValidCalendar(iso[3], iso[2], iso[1])) return iso[1];
    const date = /^(?:([0-9]{1,2}) de )?(janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de ([1-9][0-9]{0,3})$/i.exec(linked);
    if (!date) return null;
    const months = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
    return v2223ValidCalendar(date[1] || '', String(months.indexOf(date[2].toLowerCase()) + 1), date[3]) ? date[3] : null;
}

function v2223ValidCalendar(day, month, year) {
    if (!v2223Year(year) || !/^[0-9]{0,2}$/.test(day) || !/^[0-9]{0,2}$/.test(month)) return false;
    const d = Number(day), m = Number(month), y = Number(year);
    if (d > 31 || m > 12 || (day && !d) || (month && !m) || (d && !m)) return false;
    const date = new Date(0);
    date.setUTCFullYear(y, (m || 1) - 1, d || 1);
    return date.getUTCMonth() === (m || 1) - 1 && date.getTime() <= Date.now();
}

function v2223BiographyDate(raw, type) {
    const value = raw.trim();
    if (!value) return { year: null, categorized: false, living: false };
    const birth = type === 'birth';
    if (!v2221LayoutNamed(value, birth ? V2223_BIRTH_TEMPLATES : V2223_DEATH_TEMPLATES)) {
        const year = v2223LiteralBiographyDate(value);
        return year ? { year, categorized: false, living: false } : null;
    }
    const fields = v2221LayoutFields(value);
    if (!fields || !/^\{\{[^{}<>\r\n]*\}\}$/.test(value)) return null;
    const options = birth ? ['1','2','3','4','lang','nowrap','nocat','circa','c'] :
        ['1','2','3','4','5','6','lang','nowrap','nwrap','nocat','cat','circa'];
    if (fields.fields.some(field => !options.includes(field.key) || /[{}<>\[\]\r\n|]/.test(field.value))) return null;
    const get = key => (fields.slots.get(key) || '').trim();
    const year = get('3'), age = get('4').toLowerCase();
    if (!v2223ValidCalendar(get('1'), get('2'), year) || get('circa') || get('c')) return null;
    if (birth && !['', 'si', 'sem idade'].includes(age)) return null;
    if (!birth && [get('4'), get('5'), get('6')].some(Boolean) &&
        (!v2223ValidCalendar(get('4'), get('5'), get('6')) || Number(get('6')) > Number(year))) return null;
    if (get('lang') && !['br','pt'].includes(get('lang'))) return null;
    // Category existence verified for 1800–2026. These two birth years
    // fall back to a different category in the native reader.
    const categorized = Number(year) >= 1800 && Number(year) <= 2026 &&
        (!birth || !['2022', '2026'].includes(year)) && !get('nocat') &&
        (birth || !['no','n','não'].includes(get('cat').toLowerCase()));
    return { year, categorized, living: birth && !age };
}

function v2223BoxDates(source, context, footer) {
    const boxes = [];
    for (const node of context.nodes) {
        if (node.start >= footer.start) break;
        if (!/^\{\{\s*(?:(?:predefinição|template)\s*:\s*)?info\//i.test(source.slice(node.start, Math.min(node.end, node.start + 110)))) continue;
        const raw = source.slice(node.start, node.end);
        const profile = Object.keys(V2223_PERSON_DATE_FIELDS).find(name => v2221LayoutNamed(raw, [name]));
        if (profile && v2221LayoutOutside(context, node.start, node.end)) boxes.push({ raw, profile });
    }
    if (boxes.length > 1) return null;
    if (!boxes.length) return { birth: v2223BiographyDate('', 'birth'), death: v2223BiographyDate('', 'death') };
    const box = boxes[0], fields = v2221LayoutFields(box.raw);
    if (!fields) return null;
    const dates = {};
    for (const type of ['birth', 'death']) {
        const keys = V2223_PERSON_DATE_FIELDS[box.profile][type];
        const values = keys.filter(key => fields.slots.has(key));
        if (values.length > 1) return null;
        dates[type] = v2223BiographyDate(fields.slots.get(values[0]) || '', type);
        if (!dates[type]) return null;
    }
    return dates;
}

function v2223BiographyCategory(raw) {
    const link = /^\[\[[ \t]*(?:Categoria|Category|CAT)[ \t]*:([^\[\]{}<>\r\n]+)\]\]$/i.exec(raw);
    if (!link) return null;
    const [name, ...keys] = link[1].split('|');
    const title = name.trim().replace(/[ _]+/g, ' ');
    const prefix = title.slice(0, 1).toUpperCase() + title.slice(1);
    if (prefix === 'Pessoas vivas') return { family: 'death', value: 'VIVA', keyed: keys.length > 0 };
    const match = /^(Nascidos|Mortos) em (.+)$/.exec(prefix);
    if (!match) return null;
    return { family: match[1] === 'Nascidos' ? 'birth' : 'death',
        value: match[2] === 'ano desconhecido' ? '?' : match[2], keyed: keys.length > 0 };
}

function v2223FooterScope(source, context, first, sorts) {
    const permitted = new Map(sorts.map(node => [node.start, node.end]));
    for (const node of context.nodes) {
        if (node.start < first.end || permitted.has(node.start)) continue;
        const raw = source.slice(node.start, node.end);
        if (v2221LayoutLoose(source, node, context) && /^\{\{[^{}|]+\}\}$/.test(raw) &&
            v2221LayoutNamed(raw, ['Esboço', 'Esboço-biografia', 'Esboço-bio',
                'Esboço-futebolista', 'Esboço-desportista'])) {
            permitted.set(node.start, node.end);
            continue;
        }
        // Portal3 passes its supported literal labels to a local switch.
        if (!v2221LayoutNamed(raw, ['Portal3']) || !v2221LayoutLoose(source, node, context)) return false;
        const parts = v2221LayoutFields(raw);
        if (!parts || parts.fields.some(field => !/^(?:[1-9]|10)$/.test(field.key) ||
            !/^[\p{L}\p{M}\p{N} .,()'’\-–]*$/u.test(field.value.trim()))) return false;
        permitted.set(node.start, node.end);
    }
    for (const link of context.view.slice(first.end).matchAll(/\[\[[ \t]*(?:Categoria|Category|CAT)\s*:[^\[\]{}<>\r\n]+\]\]/gi)) {
        const start = first.end + link.index;
        if (!v2221LayoutOutside(context, start, start + link[0].length)) return false;
        permitted.set(start, start + link[0].length);
    }
    let start = first.end;
    for (const [from, to] of [...permitted].sort((a, b) => a[0] - b[0])) {
        if (from < start || source.slice(start, from).replace(/<!--[\s\S]*?-->/g, '').trim()) return false;
        start = to;
    }
    return !source.slice(start).replace(/<!--[\s\S]*?-->/g, '').trim();
}

function v2223RetainedCategories(source, context, first) {
    const categories = [];
    for (const match of context.view.matchAll(/\[\[[ \t]*(?:Categoria|Category|CAT)[ \t]*:[^\[\]{}<>\r\n]+\]\]/gi)) {
        const category = v2223BiographyCategory(match[0]);
        if (!category) continue;
        const node = { start: match.index, end: match.index + match[0].length };
        if ((category.keyed && !v2223SortKey(match[0].slice(match[0].indexOf('|') + 1, -2))) ||
            node.start < first.end || !v2223Standalone(source, node, context) ||
            !(v2223Year(category.value) || category.value === '?' || category.value === 'VIVA')) return null;
        categories.push({ ...node, ...category });
    }
    return categories;
}

function v2223Standalone(source, node, context) {
    const line = v2221LayoutWholeLine(source, node);
    return !source.slice(line.start, node.start).trim() && !source.slice(node.end, line.end).trim() &&
        v2221LayoutOutside(context, node.start, node.end);
}

function v2223BiographyFooterEdits(source, cfg) {
    if (!v223ArticleScope(cfg) || cfg.categories === false || cfg.authorityControl === false ||
        (typeof cfg.biographyOriginalSource === 'string' && cfg.biographyOriginalSource !== source) ||
        cfg.endMatter === false || cfg.sectionOnly || cfg.pageRedirect || cfg.pageDisambiguation ||
        (cfg.section != null && cfg.section !== '') ||
        !/\{\{[^{}|\r\n]*(?:\b(?:NM|NF|Normdaten)\b|autoridade|Authority control)/i.test(source)) return [];
    const context = v2221LayoutContext(source), tree = v24SyntaxTemplates(context.view);
    if (tree.unclosed.length || /<\/?(?:includeonly|noinclude|onlyinclude)\b/i.test(context.view)) return [];
    const sorts = [], composites = [], authorities = [];
    for (const node of tree.nodes) {
        if (node.size !== 2) continue;
        const raw = source.slice(node.start, node.end);
        if (V2223_SORT_START.test(raw)) {
            const key = v2223LiteralSort(raw);
            if (!key || node.depth !== 0 || !v2223Standalone(source, node, context)) return [];
            sorts.push({ ...node, key });
            continue;
        }
        const header = /^\{\{\s*([^{}\r\n|]{1,100})\s*(?=[|}])/.exec(raw);
        const name = header && norm(v215TemplateTitle(header[1]));
        if (name === 'nm' || name === 'nf') composites.push({ ...node, raw });
        else if (name && V2223_AUTHORITY_TEMPLATES.some(alias => norm(alias) === name)) authorities.push({ ...node, raw });
    }
    if (new Set(sorts.map(sort => sort.key)).size > 1 || composites.length > 1) return [];
    const creating = composites.length === 0, first = creating ? authorities[0] : composites[0];
    if (!first || first.depth !== 0 || !v2223Standalone(source, first, context) ||
        sorts.some(sort => sort.start < first.end) || !v2223FooterScope(source, context, first, sorts)) return [];
    const key = sorts[0]?.key ?? null;
    const edits = sorts.map(sort => v2221LayoutEdit(sort.start, sort.end, '', 'redundant-biography-sort-key', 1, { key }));
    if (!creating) {
        const fields = v2221LayoutFields(first.raw);
        if (!fields || fields.fields.some(field => !['1','2','3'].includes(field.key) ||
            /[{}<>\[\]\r\n|]/.test(field.value)) || (key && v2223SortKey(fields.slots.get('3')) !== key)) return [];
        if (!fields.slots.get('2')?.trim()) {
            const categories = v2223RetainedCategories(source, context, first);
            const dates = v2223BoxDates(source, context, first);
            const birth = fields.slots.get('1')?.trim();
            if (categories?.some(category => category.value === 'VIVA') && dates &&
                (dates.birth.year === null || dates.birth.year === birth) && !dates.death.year &&
                categories.filter(category => category.family === 'death').every(category => category.value === 'VIVA') &&
                v2223Year(birth) && new Date().getUTCFullYear() - Number(birth) <= 130) {
                const second = fields.fields.find(field => field.key === '2');
                const parts = fields.parts.map(part => part.text);
                if (second) {
                    const at = second.equals < 0 ? 0 : second.equals + 1;
                    parts[second.index] = parts[second.index].slice(0, at) + 'VIVA' + second.value;
                } else parts.push('2=VIVA');
                edits.push(v2221LayoutEdit(first.start, first.end, '{{' + parts.join('|') + '}}',
                    'explicit-living-biography-footer'));
            }
        }
        return edits;
    }
    const bare = v2221LayoutFields(first.raw);
    if (authorities.length !== 1 || !bare || bare.fields.length) return [];
    const categories = v2223RetainedCategories(source, context, first);
    if (!categories) return [];
    const dates = v2223BoxDates(source, context, first);
    if (!dates) return [];
    const birthCategories = new Set(categories.filter(category => category.family === 'birth').map(category => category.value));
    const deathCategories = new Set(categories.filter(category => category.family === 'death').map(category => category.value));
    if (dates.birth.categorized) birthCategories.add(dates.birth.year);
    if (dates.birth.living) deathCategories.add('VIVA');
    if (dates.death.categorized) deathCategories.add(dates.death.year);
    if (birthCategories.size !== 1 || deathCategories.size !== 1) return [];
    const [birth] = birthCategories, [death] = deathCategories;
    if ((dates.birth.year && dates.birth.year !== birth) || (dates.death.year && dates.death.year !== death) ||
        (death === 'VIVA' && v2223Year(birth) && new Date().getUTCFullYear() - Number(birth) > 130) ||
        (v2223Year(death) && v2223Year(birth) && Number(death) < Number(birth))) return [];
    const text = '{{NM|' + birth + '|' + death + (key ? '|' + key : '') + '}}';
    edits.push(v2221LayoutEdit(first.start, first.end, text, 'consolidated-biography-footer', 1, { birth, death, key }));
    for (const category of categories.filter(category => !category.keyed)) {
        edits.push(v2221LayoutEdit(category.start, category.end, '', 'redundant-biography-category'));
    }
    return edits;
}

function v223BiographyPlan(source, cfg = {}) {
    return v223SourcePlan(source, v2223BiographyFooterEdits(source, cfg));
}

function v223BiographyProof(before, after, plan, cfg) {
    return v222PlanProof(before, after, plan, cfg, v223BiographyPlan);
}
