'use strict';

function createLiveGeneProjector() {
    const labels = new Map([
        ['Identifiers', 'Identificadores'],
        ['Aliases', 'Outros nomes'],
        ['External IDs', 'Identificadores externos'],
        ['Available structures', 'Estruturas disponíveis'],
        ['Protein data bank', 'Banco de Dados de Proteínas'],
        ['Ortholog search:', 'Busca de ortólogos:'],
        ['List of PDB id codes', 'Códigos PDB'],
        ['Gene location (Human)', 'Localização do gene (humano)'],
        ['Gene location (Mouse)', 'Localização do gene (camundongo)'],
        ['RNA expression pattern', 'Padrão de expressão do RNA'],
        ['Gene ontology', 'Ontologia gênica'],
        ['Molecular function', 'Função molecular'],
        ['Cellular component', 'Componente celular'],
        ['Biological process', 'Processo biológico'],
        ['Orthologs', 'Ortólogos'],
        ['Species', 'Espécie'],
        ['Human', 'Humano'],
        ['Mouse', 'Camundongo'],
        ['n/a', 'não disponível'],
        ['Chromosome', 'Cromossomo'],
        ['Chr.', 'Crom.'],
        ['Band', 'Banda'],
        ['Start', 'Início'],
        ['End', 'Fim'],
    ]);
    const styles = new Map([
        ['position', /^(?:absolute|relative)$/u],
        ['color', /^(?:inherit|transparent|#[0-9a-f]{3,8})$/iu],
        ['background', /^(?:inherit|transparent|#[0-9a-f]{3,8}|light-dark\(#[0-9a-f]{3,8},\s*#[0-9a-f]{3,8}\))$/iu],
        ['background-color', /^(?:inherit|transparent|#[0-9a-f]{3,8}|light-dark\(#[0-9a-f]{3,8},\s*#[0-9a-f]{3,8}\))$/iu],
        ['text-align', /^(?:left|right|center)$/u],
        ['vertical-align', /^(?:baseline|top|middle|bottom|text-top|text-bottom)$/u],
        ['font-weight', /^(?:bold|normal|[1-9]00)$/u],
        ['font-style', /^(?:italic|normal)$/u],
        ['border', /^(?:none|0|[1-9]\d?px (?:solid|dotted|dashed) #[0-9a-f]{3,8})$/iu],
        ['border-collapse', /^(?:collapse|separate)$/u],
        ['white-space', /^(?:normal|nowrap)$/u],
        ['float', /^(?:left|right|none)$/u],
    ]);
    const length = /^(?:0|-?\d+(?:\.\d+)?(?:px|%|em|rem))$/u;
    for (const property of ['left', 'right', 'top', 'bottom', 'width', 'height', 'font-size', 'line-height']) {
        styles.set(property, length);
    }
    for (const property of ['margin', 'padding']) {
        styles.set(property, /^(?:(?:0|-?\d+(?:\.\d+)?(?:px|%|em|rem))(?:\s+|$)){1,4}$/u);
    }
    const classes = new Set(['infobox', 'collapsible', 'collapsed', 'mw-collapsible', 'mw-collapsed', 'none',
        'plainlinks', 'citation', 'web', 'book', 'journal', 'cs1', 'Z3988', 'nowrap', 'small']);
    const presentation = ['class', 'style'];
    const cell = [...presentation, 'scope', 'width', 'colspan', 'rowspan', 'align'];
    const markup = new Map([
        ['table', presentation], ['tbody', presentation], ['thead', presentation], ['tfoot', presentation],
        ['tr', presentation], ['td', cell], ['th', cell], ['div', [...presentation, 'align']],
        ['ul', presentation], ['ol', presentation], ['li', presentation],
        ['p', presentation], ['span', [...presentation, 'title']], ['cite', presentation],
        ['abbr', ['title']], ['strong', []], ['b', []], ['i', []], ['em', []],
        ['small', []], ['sub', []], ['sup', []], ['br', []],
        ['ref', ['name', 'group']], ['templatestyles', ['src']],
    ]);
    const sourceCitationStyle = 'Module:Citation/CS1/styles.css';
    const targetCitationStyle = 'Módulo:Citação/CS1/styles.css';
    const invalid = Symbol('unsupported gene infobox');
    const localize = value => labels.get(value) ?? value;
    const reject = () => { throw invalid; };

    function validAttribute(key, value) {
        if (key === 'class') return value.split(/\s+/u).every(item => classes.has(item));
        if (key === 'style') {
            return value.split(';').filter(part => part.trim()).every(part => {
                const [name, raw, ...extra] = part.split(':');
                const property = styles.get(name.trim().toLowerCase());
                return property && raw && !extra.length &&
                    property.test(raw.trim().replace(/\s*!important$/u, ''));
            });
        }
        if (key === 'colspan' || key === 'rowspan') return /^[1-9]\d?$/u.test(value);
        if (key === 'width') return /^\d{1,4}%?$/u.test(value);
        if (key === 'scope') return /^(?:row|col|rowgroup|colgroup)$/u.test(value);
        if (key === 'align') return /^(?:left|right|center)$/u.test(value);
        if (key === 'src') return value === sourceCitationStyle;
        if (key === 'title') return value.length <= 16_384 && !/[<>\u0000-\u001f|{}]/u.test(value);
        return /^[\p{L}\p{N}_.\- ]{1,128}$/u.test(value);
    }

    function readAttributes(raw, allowed) {
        const attributes = new Map();
        const pair = /\s+([a-z][a-z0-9-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/iy;
        let position = 0;
        while (raw.slice(position).trim()) {
            pair.lastIndex = position;
            const entry = pair.exec(raw);
            if (!entry) reject();
            const name = entry[1].toLowerCase();
            const value = entry[2] ?? entry[3];
            if (!allowed.includes(name) || attributes.has(name) || !validAttribute(name, value)) reject();
            attributes.set(name, value);
            position = pair.lastIndex;
        }
        return attributes;
    }

    function readMarkup(text) {
        const roots = [];
        const stack = [];
        const tag = /<(\/?)([a-z][a-z0-9]*)([^<>]*)>/iy;
        let count = 0;
        for (let start = text.indexOf('<'); start !== -1; start = text.indexOf('<', tag.lastIndex)) {
            tag.lastIndex = start;
            const match = tag.exec(text);
            if (!match || ++count > 2_400) reject();
            const [, closing, rawName, body] = match;
            const name = rawName.toLowerCase();
            if (!markup.has(name)) reject();
            if (closing) {
                const node = stack.pop();
                if (!node || node.name !== name || body.trim()) reject();
                node.close = start;
                node.end = tag.lastIndex;
                continue;
            }
            const selfClosing = body.endsWith('/');
            if (selfClosing && !['br', 'ref', 'templatestyles'].includes(name)) reject();
            const attributes = readAttributes(selfClosing ? body.slice(0, -1) : body, markup.get(name));
            if (name === 'templatestyles' && !attributes.has('src')) reject();
            const node = { name, attributes, start, open: tag.lastIndex, children: [] };
            (stack.at(-1)?.children ?? roots).push(node);
            if (selfClosing || name === 'br') node.close = node.end = tag.lastIndex;
            else stack.push(node);
        }
        if (stack.length || roots.length !== 1) reject();
        return roots[0];
    }

    function checkWhitespace(text, start, children, end) {
        for (const child of children) {
            if (text.slice(start, child.start).trim()) reject();
            start = child.end;
        }
        if (text.slice(start, end).trim()) reject();
    }

    function fromWikiLink(raw) {
        const [target, ...rest] = raw.split('|');
        const title = target.trim();
        if (!title || /[<>{}\[\]\u0000-\u001f]/u.test(title)) reject();
        if (/^Category:/iu.test(title)) return '';
        if (/^(?:File|Image):/iu.test(title)) {
            // File targets must stay images. Neither an authored link override
            // nor any non-HTTPS resource can be introduced by this migration.
            if (rest.some(option => /^\s*link\s*=\s*\S/iu.test(option))) reject();
            return '[[' + ['Ficheiro:' + title.split(':').slice(1).join(':'), ...rest].join('|') + ']]';
        }
        if (/^:?(?:d|wikidata|commons):/iu.test(title)) return '[[' + raw + ']]';
        if (title.startsWith('#') || title.includes(':') && !/^:?(?:Category|Help|Wikipedia|Template|Module|Special):/iu.test(title)) reject();
        const label = rest.length ? rest.join('|') : title.replace(/^:/u, '').replace(/_/gu, ' ');
        return '[[:en:' + title.replace(/^:/u, '') + '|' + localize(label) + ']]';
    }

    function fromCell(raw) {
        const wikilink = /\[\[([^\[\]\r\n]+)\]\]/gu;
        const external = /\[((?:https?:)?\/\/[^\s\[\]<>]+)(?:[ \t][^\[\]\r\n]*)?\]/giu;
        const outsideLinks = raw.replace(wikilink, '');
        const unlinked = outsideLinks.replace(external, (_, href) => {
            const url = new URL(href, 'https://en.wikipedia.org');
            if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) reject();
            return '';
        });
        if (/[|\[\]]/u.test(unlinked) || /(?:javascript|vbscript|file|data):/iu.test(unlinked)) reject();
        let translated = raw.replace(wikilink, (_, link) => fromWikiLink(link));
        translated = translated.replace(
            /(<templatestyles\s+src=)(["'])Module:Citation\/CS1\/styles\.css\2/giu,
            (_, prefix, quote) => prefix + quote + targetCitationStyle + quote);
        return translated.replace(/(?<=>)([^<>{}\[\]\r\n]+)(?=<)/gu,
            (rawText, value) => labels.get(value.trim()) ?? rawText);
    }

    function dataRows(text, table) {
        const rows = [];
        for (const row of table.children) {
            if (row.name !== 'tr') reject();
            const footer = row.children.at(-1);
            if (footer?.name !== 'tr') {
                rows.push(row);
                continue;
            }
            // Some legacy expansions leave the last two rows nested in the
            // wikitext even though the native HTML parser displays them apart.
            if (row !== table.children.at(-1) || row.children.length !== 2 ||
                row.children[0].name !== 'td' || footer.children.length !== 1 ||
                footer.children[0].name !== 'td') reject();
            checkWhitespace(text, row.open, row.children, row.close);
            rows.push({ ...row, close: footer.start, children: [row.children[0]] }, footer);
        }
        return rows;
    }

    return function projectGeneInfobox(expandedWikitext) {
        if (typeof expandedWikitext !== 'string' || expandedWikitext.length > 120_000 ||
            /[\u0000-\u0008\u000b\u000c\u000e-\u001f]|\{\{|\}\}|__[A-Z][A-Z_]+__/u.test(expandedWikitext)) return null;
        const text = expandedWikitext.trim();
        try {
            const table = readMarkup(text);
            if (table.name !== 'table' || table.start !== 0 ||
                !table.attributes.get('class')?.split(/\s+/u).includes('infobox') ||
                !/^(?:\s*\[\[Category:[^\[\]\r\n]+\]\])*\s*$/iu.test(text.slice(table.end))) reject();
            checkWhitespace(text, table.open, table.children, table.close);
            const rows = dataRows(text, table);
            if (rows.length < 2 || rows.length > 50) reject();

            const [titleRow, ...data] = rows;
            if (titleRow.children.length !== 1 || titleRow.children[0].name !== 'th') reject();
            checkWhitespace(text, titleRow.open, titleRow.children, titleRow.close);
            const content = node => fromCell(text.slice(node.open, node.close));
            const title = content(titleRow.children[0]);
            if (!title.trim()) reject();
            const slots = { título: title };
            for (const [index, row] of data.entries()) {
                checkWhitespace(text, row.open, row.children, row.close);
                const [first, second] = row.children;
                if (!first || row.children.length > 2 || !['th', 'td'].includes(first.name)) reject();
                const slot = index + 1;
                if (second) {
                    if (first.name !== 'th' || first.attributes.get('scope') !== 'row' || second.name !== 'td') reject();
                    slots['rótulo' + slot] = content(first);
                    slots['dados' + slot] = content(second);
                } else {
                    slots[(first.name === 'th' ? 'tópico' : 'dados') + slot] = content(first);
                }
            }
            const output = Object.entries(slots).map(([key, value]) => '|' + key + '=' + value).join('\n');
            return { text: '{{Infocaixa\n' + output + '\n}}', slots, labels: Object.fromEntries(labels) };
        } catch {
            return null;
        }
    };
}

module.exports = { createLiveGeneProjector };
