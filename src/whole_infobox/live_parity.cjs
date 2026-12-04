'use strict';

// Inspect only data from the two parser responses. The tokenizer builds a
// small plain-object tree and never creates browser DOM elements.
function compareLiveInfoboxParity(sourceHtml, targetHtml, options = {}) {
    const { kind, title, labels = {} } = options;
    const species = kind === 'species';
    const sourceHost = species ? 'species.wikimedia.org' : 'en.wikipedia.org';
    const targetHost = 'pt.wikipedia.org';
    const voidTags = new Set(['br', 'col', 'hr', 'img', 'link', 'meta', 'wbr']);
    const supported = new Set(('a abbr b bdi bdo blockquote br caption cite code col colgroup dd div ' +
        'dl dt em figcaption figure h2 h3 h4 hr i img li link meta ol p s small span strong style sub ' +
        'sup table tbody td tfoot th thead tr ul wbr').split(' '));
    const named = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: '\u00a0',
        ndash: '–', mdash: '—', minus: '−', times: '×', middot: '·', bull: '•',
        laquo: '«', raquo: '»', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
        hellip: '…', deg: '°', thinsp: '\u2009', shy: '\u00ad', ne: '≠',
        ensp: '\u2002', emsp: '\u2003', prime: '′', Prime: '″', plusmn: '±',
        dagger: '†', Dagger: '‡', micro: 'µ', mu: 'μ', alpha: 'α', beta: 'β', gamma: 'γ' };
    const normal = value => value.normalize('NFC').replace(/\s+/gu, ' ').trim();
    const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
    const fail = reason => { throw new Error(reason); };
    function decode(value) {
        return value.replace(/&(#(?:x[\da-f]+|\d+)|[a-z][a-z\d]+);/gi, (full, code) => {
            if (code[0] !== '#') return own(named, code) ? named[code] : fail('entity');
            const hex = code[1].toLowerCase() === 'x';
            const number = Number.parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
            if (number < 1 || number > 0x10ffff || (number >= 0xd800 && number <= 0xdfff)) fail('entity');
            return String.fromCodePoint(number);
        });
    }
    function has(node, cls) {
        return node.attrs?.class?.split(/\s+/u).includes(cls);
    }
    const make = (tag, attrs = {}) => ({ tag, attrs, children: [] });
    function parse(html) {
        if (typeof html !== 'string' || !html.length || html.length > 550000) fail('size');
        const root = make('root');
        const stack = [root];
        const element = /<(\/?)([a-z][a-z\d-]*)/iy;
        const attribute = /[A-Za-z_:][\w:.-]*/y;
        const space = /\s*/y;
        let pos = 0;
        let count = 0;
        function skipSpace() {
            space.lastIndex = pos;
            space.exec(html);
            pos = space.lastIndex;
        }
        while (pos < html.length) {
            if (++count > 16000 || stack.length > 80) fail('complexity');
            const parent = stack.at(-1);
            if (html[pos] !== '<') {
                const next = html.indexOf('<', pos);
                const end = next < 0 ? html.length : next;
                parent.children.push(decode(html.slice(pos, end)));
                pos = end;
                continue;
            }
            if (html.startsWith('<!--', pos)) {
                const end = html.indexOf('-->', pos + 4);
                if (end < 0) fail('comment');
                pos = end + 3;
                continue;
            }
            element.lastIndex = pos;
            const match = element.exec(html);
            if (!match) fail('element');
            const tag = match[2].toLowerCase();
            if (!supported.has(tag)) fail('unsupported-element');
            pos = element.lastIndex;
            skipSpace();
            if (match[1]) {
                if (html[pos++] !== '>' || parent.tag !== tag) fail('balance');
                stack.pop();
                continue;
            }
            const attrs = Object.create(null);
            while (pos < html.length && html[pos] !== '>' && html[pos] !== '/') {
                attribute.lastIndex = pos;
                const m = attribute.exec(html);
                if (!m) fail('attribute');
                const name = m[0].toLowerCase();
                if (own(attrs, name) || /^on/u.test(name)) fail('attribute');
                pos = attribute.lastIndex;
                skipSpace();
                if (html[pos] !== '=') fail('attribute-value');
                pos++;
                skipSpace();
                const quote = html[pos++];
                if (quote !== '"' && quote !== "'") fail('attribute-quote');
                const end = html.indexOf(quote, pos);
                if (end < 0) fail('attribute-quote');
                attrs[name] = decode(html.slice(pos, end));
                pos = end + 1;
                skipSpace();
            }
            const empty = html[pos] === '/';
            if (empty) pos++;
            if (html[pos++] !== '>' || (empty && !voidTags.has(tag))) fail('element-end');
            const node = make(tag, attrs);
            if (has(node, 'error') || has(node, 'scribunto-error') || has(node, 'mw-ext-cite-error') ||
                has(node, 'mw-parser-output-error')) fail('parser-diagnostic');
            if (tag === 'style') {
                if (!/^TemplateStyles:r\d+$/u.test(attrs['data-mw-deduplicate'] || '')) fail('stylesheet');
                const end = html.indexOf('</style>', pos);
                if (end < 0) fail('stylesheet');
                pos = end + '</style>'.length;
                continue;
            }
            if (tag === 'meta') {
                if (!/^mw:PageProp\//u.test(attrs.property || '')) fail('metadata');
                continue;
            }
            if (tag === 'link') {
                if (attrs.rel !== 'mw-deduplicated-inline-style' ||
                    !/^mw-data:TemplateStyles:r\d+$/u.test(attrs.href || '')) fail('metadata');
                continue;
            }
            parent.children.push(node);
            if (!voidTags.has(tag)) stack.push(node);
        }
        if (stack.length !== 1) fail('balance');
        return root;
    }
    function find(node, predicate) {
        const out = [];
        function scan(inner) {
            if (typeof inner === 'string') return;
            if (predicate(inner)) out.push(inner);
            for (const child of inner.children) scan(child);
        }
        scan(node);
        return out;
    }
    const text = node => typeof node === 'string' ? node : node.children.map(text).join('');
    const nonWhitespace = node => typeof node !== 'string' || !!normal(node);
    function emptyParagraph(node) {
        return node.tag === 'p' && node.children.every(child =>
            typeof child === 'string' ? !normal(child) : child.tag === 'br');
    }
    function urlFor(value, host) {
        if (!value || /[\u0000-\u001f\u007f]/u.test(value)) fail('url');
        const href = new URL(value, 'https://' + host + '/');
        if (!['https:', 'http:'].includes(href.protocol) || href.username || href.password) fail('url');
        return href;
    }
    function unescapePath(path) {
        return decodeURIComponent(path).normalize('NFC');
    }
    function imageIdentity(value) {
        const url = urlFor(value, sourceHost);
        if (url.protocol !== 'https:' || !['upload.wikimedia.org', 'thumb.wikimedia.org'].includes(url.host) ||
            url.hash || [...url.searchParams.keys()].some(k =>
                !['utm_source', 'utm_campaign', 'utm_content'].includes(k))) fail('image-url');
        // Thumbnail hosts and analytics do not identify the underlying file.
        const parts = unescapePath(url.pathname).split('/');
        if (parts[1] !== 'wikipedia' || !/^[a-z-]+$/u.test(parts[2] || '')) fail('image-path');
        if (parts[3] === 'thumb') {
            if (parts.length !== 8 && parts.length !== 7) fail('image-path');
            parts.splice(3, 1);
            parts.pop();
        }
        if (parts.length !== 6 || !/^[a-f\d]$/u.test(parts[3]) ||
            !/^[a-f\d]{2}$/u.test(parts[4]) || !parts[5]) fail('image-path');
        return parts.slice(2).join('/');
    }
    function linkIdentity(node, host) {
        const value = node.attrs.href;
        if (value?.startsWith('#')) {
            const anchor = unescapePath(value);
            if (!/^#cite_(?:ref|note)[\w.:%-]+$/u.test(anchor)) fail('fragment');
            return anchor;
        }
        const url = urlFor(value, host);
        const path = unescapePath(url.pathname);
        if (!url.search && !url.hash && /^(?:[a-z-]+\.wikipedia\.org|species\.wikimedia\.org|commons\.wikimedia\.org)$/u.test(url.host)) {
            const file = /^\/wiki\/(?:File|Ficheiro|Image|Imagem):(.+)$/u.exec(path);
            if (file) {
                const images = find(node, child => child.tag === 'img');
                if (images.length === 1) {
                    const original = imageIdentity(images[0].attrs.src);
                    if (original.startsWith('commons/') && original.split('/').at(-1) === file[1]) return 'commons:' + original;
                }
            }
            if (path.startsWith('/wiki/')) return url.protocol + '//' + url.host + path;
        }
        return url.href;
    }
    function imageGeometry(parents) {
        const fields = ['position', 'left', 'right', 'top', 'bottom', 'transform', 'height', 'width'];
        return parents.flatMap(node => {
            if (!node.attrs.style) return [];
            const values = {};
            for (const item of node.attrs.style.split(';')) {
                const [key, ...tail] = item.split(':');
                if (fields.includes(key.trim())) values[key.trim()] = normal(tail.join(':'));
            }
            return values.position || values.left || values.top || values.right || values.bottom || values.transform
                ? [fields.map(field => values[field] || '')] : [];
        });
    }
    function translatedLabel(label) {
        if (own(labels, label)) return labels[label];
        const counted = /^(Subspecies|Varietates)( \(\d{1,3}\))$/u.exec(label);
        return counted && own(labels, counted[1]) ? labels[counted[1]] + counted[2] : null;
    }
    function semantic(nodes, host, scope) {
        const events = [];
        let links = 0;
        let images = 0;
        function walk(node, ancestors = []) {
            if (typeof node === 'string') {
                const value = normal(node);
                if (!value) return;
                // Source rank and value can share a text node. Infocaixa
                // places them in two cells without changing either.
                const rank = host === sourceHost && scope === 'taxonomy' &&
                    /^([A-Za-z ]+(?: \(\d{1,3}\))?):(?:\s*(.*))$/u.exec(value);
                if (rank && translatedLabel(rank[1])) {
                    events.push(['text', rank[1]]);
                    if (rank[2]) events.push(['text', rank[2]]);
                } else {
                    events.push(['text', value]);
                }
                return;
            }
            if (has(node, 'new') || has(node, 'mw-broken-media')) fail('unresolved-target');
            if (node.attrs.hidden !== undefined || node.attrs['aria-hidden'] === 'true' ||
                (node.attrs.style && /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\b/iu.test(node.attrs.style))) {
                fail('hidden-content');
            }
            if (node.attrs.style && /\burl\s*\(/iu.test(node.attrs.style)) fail('background-image');
            // Infocaixa can omit the empty optional image row. Keep any
            // nonempty row, including one with no text but an image or link.
            if (scope === 'gene' && node.tag === 'tr' &&
                node.children.filter(nonWhitespace).every(cell =>
                    ['td', 'th'].includes(cell.tag) && !cell.attrs.id &&
                    cell.children.every(child => typeof child === 'string' && !normal(child)))) return;
            let marker;
            if (node.tag === 'a') {
                if (own(node.attrs, 'href')) {
                    links++;
                    events.push(['link', linkIdentity(node, host)]);
                    marker = 'link';
                } else if (!has(node, 'mw-selflink') && !has(node, 'selflink')) fail('empty-link');
            } else if (node.tag === 'img') {
                const { src, alt, width, height } = node.attrs;
                if (!/^\d{1,5}$/u.test(width) || !/^\d{1,5}$/u.test(height) || Number(width) < 1 || Number(height) < 1) fail('image-size');
                const asset = imageIdentity(src);
                for (const variant of node.attrs.srcset?.split(',') || []) {
                    const parsed = /^\s*(\S+)\s+[1-9]\d*(?:\.\d+)?x\s*$/u.exec(variant);
                    if (!parsed || imageIdentity(parsed[1]) !== asset) fail('responsive-image');
                }
                images++;
                events.push(['image', asset, alt === undefined ? null : normal(alt),
                    width, height, imageGeometry([...ancestors, node])]);
            } else if (node.tag === 'sup' || node.tag === 'sub' || (scope === 'gene' &&
                ['tr', 'td', 'th', 'br', 'li'].includes(node.tag))) {
                marker = ['th','td'].includes(node.tag) ? 'cell' : node.tag;
                events.push(['start', marker]);
                // The native outer box has a two-column layout. Keep spans
                // within nested tables, where they attach values to headers.
                if (marker === 'cell' && ancestors.filter(parent => parent.tag === 'table').length > 1) {
                    events.push(['span', node.attrs.rowspan || '1', node.attrs.colspan || '1']);
                }
                if (node.tag === 'br') marker = undefined;
            }
            if (['abbr', 'span'].includes(node.tag) && own(node.attrs, 'title')) {
                events.push(['tooltip', normal(node.attrs.title)]);
            }
            if (scope === 'gene' && node.attrs.id?.startsWith('cite_ref-')) {
                events.push(['reference-use', node.attrs.id]);
            }
            for (const child of node.children) walk(child, [...ancestors, node]);
            if (marker) events.push(['end', marker]);
        }
        for (const node of nodes) walk(node);
        return { events, links, images };
    }
    function references(tree, host) {
        const lists = find(tree, node => node.tag === 'ol' && has(node, 'references'));
        return lists.flatMap(list => list.children.filter(nonWhitespace).map(item => {
            if (item.tag !== 'li' || !/^cite_note-/u.test(item.attrs.id || '')) fail('reference-item');
            const contents = find(item, node => has(node, 'reference-text'));
            if (contents.length !== 1) fail('reference-body');
            const backlinks = find(item, node => node.tag === 'a' && node.attrs.href?.startsWith('#cite_ref-'))
                .map(node => linkIdentity(node, host));
            return [item.attrs.id, backlinks, semantic(contents[0].children, host, 'reference').events];
        }));
    }
    function content(tree) {
        const outer = tree.children.filter(nonWhitespace);
        if (outer.length !== 1 || outer[0].tag !== 'div' || !has(outer[0], 'mw-parser-output')) fail('parser-envelope');
        return outer[0].children.filter(node => {
            if (!nonWhitespace(node) || emptyParagraph(node) ||
                (node.tag === 'ol' && has(node, 'references'))) return false;
            if (node.tag !== 'div' || !has(node, 'mw-references-wrap')) return true;
            const groups = node.children.filter(nonWhitespace);
            if (groups.length !== 1 || groups[0].tag !== 'ol' || !has(groups[0], 'references')) fail('reference-wrapper');
            return false;
        });
    }
    function box(nodes) {
        if (nodes.length !== 1 || nodes[0].tag !== 'table' || !has(nodes[0], 'infobox') ||
            find(nodes[0], node => node.tag === 'table' && has(node, 'infobox')).length !== 1) fail('infobox');
        return nodes[0];
    }
    function speciesSource(nodes) {
        const headings = nodes.filter(node => node.tag === 'h2' || has(node, 'mw-heading'));
        if (headings.length !== 2 || normal(text(headings[0])) !== 'Taxonavigation' ||
            normal(text(headings[1])) !== 'Name' || nodes.indexOf(headings[0]) >= nodes.indexOf(headings[1]) ||
            headings.some(heading => find(heading, child => ['a','img'].includes(child.tag)).length)) fail('species-headings');
        const start = nodes.indexOf(headings[0]);
        const end = nodes.indexOf(headings[1]);
        return [nodes.slice(0, start), nodes.slice(start + 1, end), nodes.slice(end + 1)];
    }
    function speciesTarget(infobox) {
        const bodies = infobox.children.filter(nonWhitespace);
        if (bodies.length !== 1 || bodies[0].tag !== 'tbody') fail('species-rows');
        const rows = bodies[0].children.filter(nonWhitespace);
        if (rows.length < 4 || rows.some(row => row.tag !== 'tr') ||
            normal(text(rows[0])) !== normal(title) || normal(text(rows[1])) !== 'Classificação científica') fail('species-title');
        const firstRows = rows.slice(0, 2);
        if (firstRows.some(row => find(row, node => ['a','img'].includes(node.tag)).length)) fail('species-title');
        const cells = row => row.children.filter(nonWhitespace);
        const start = rows.findIndex((row, index) => index >= 2 && cells(row).length === 2 &&
            normal(text(cells(row)[0])) === labels.Taxonavigation);
        if (start < 2 || start >= rows.length - 1) fail('species-rows');
        const labelValues = new Set(Object.values(labels));
        for (const row of rows.slice(start, -1)) {
            const fields = cells(row);
            if (fields.length !== 2 || fields[1].tag !== 'td' ||
                !labelValues.has(normal(text(fields[0])).replace(/ \(\d{1,3}\)$/u, ''))) fail('species-rows');
        }
        const last = cells(rows.at(-1));
        if (last.length !== 2 || normal(text(last[0])) !== 'Autoridade' ||
            find(last[0], node => ['a','img'].includes(node.tag)).length) fail('species-authority');
        return [rows.slice(2, start), rows.slice(start, -1), [last[1]]];
    }
    function matches(left, right, translate) {
        return left.length === right.length && left.every((item, index) => {
            const other = right[index];
            if (JSON.stringify(item) === JSON.stringify(other)) return true;
            return translate && item[0] === 'text' && other[0] === 'text' &&
                translatedLabel(item[1]) === other[1];
        });
    }
    try {
        if (kind !== 'gene' && kind !== 'species') fail('kind');
        if (species && (typeof title !== 'string' || !title.trim())) fail('species-title');
        const source = parse(sourceHtml);
        const target = parse(targetHtml);
        const before = content(source);
        const after = box(content(target));
        const originalRefs = references(source, sourceHost);
        const finalRefs = references(target, targetHost);
        if (JSON.stringify(originalRefs) !== JSON.stringify(finalRefs)) fail('references');
        const sourceParts = species ? speciesSource(before) : [[box(before)]];
        const targetParts = species ? speciesTarget(after) : [[after]];
        const scopes = species ? ['media', 'taxonomy', 'authority'] : ['gene'];
        const counts = { values: 0, images: 0, links: 0, references: originalRefs.length };
        for (const [index, scope] of scopes.entries()) {
            const a = semantic(sourceParts[index], sourceHost, scope);
            const b = semantic(targetParts[index], targetHost, scope);
            if (!matches(a.events, b.events, scope === 'gene' || scope === 'taxonomy')) fail('content');
            counts.values += a.events.filter(x => x[0] === 'text').length;
            counts.images += a.images;
            counts.links += a.links;
        }
        return { ok: true, counts };
    } catch (error) {
        return { ok: false, reason: error?.message || 'invalid-output' };
    }
}

module.exports = { compareLiveInfoboxParity };
