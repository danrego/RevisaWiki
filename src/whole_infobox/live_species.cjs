'use strict';

function createLiveSpeciesProjector() {
    const rankLabels = {
        Taxonavigation: 'Navegação taxonômica', 'Classification System': 'Sistema de classificação',
        Superregnum: 'Super-reino', Regnum: 'Reino', Subregnum: 'Sub-reino', Cladus: 'Clado',
        Superphylum: 'Superfilo', Phylum: 'Filo', Subphylum: 'Subfilo', Infraphylum: 'Infrafilo',
        Divisio: 'Divisão', Subdivisio: 'Subdivisão', Classis: 'Classe', Subclassis: 'Subclasse',
        Infraclassis: 'Infraclasse', Cohors: 'Coorte', Subcohors: 'Subcoorte',
        Magnordo: 'Magnordem', Superordo: 'Superordem', Grandordo: 'Grandordem',
        Mirordo: 'Mirordem', Ordo: 'Ordem', Subordo: 'Subordem', Infraordo: 'Infraordem', Parvordo: 'Parvordem',
        Superfamilia: 'Superfamília', Familia: 'Família', Subfamilia: 'Subfamília', Tribus: 'Tribo',
        Subtribus: 'Subtribo', Genus: 'Gênero', Subgenus: 'Subgênero', Sectio: 'Seção', Subsectio: 'Subseção',
        Species: 'Espécie', Subspecies: 'Subespécies', Varietates: 'Variedades',
    };
    const scientificTitle = /^[\p{Lu}][\p{L}\p{M}-]*(?: [\p{L}\p{M}][\p{L}\p{M}.-]*){0,4}$/u;
    const fileTitle = /^[^\u0000-\u0020[\]{}|<>#:=][^{}\[\]|<>#:=\u0000-\u001f]*\.(?:jpe?g|png|svg|webp|gif|tiff?)$/iu;
    const normalTitle = s => s.trim().replaceAll('_',' ').replace(/ +/g,' ').normalize('NFC');

    function endOfMarkup(text, start, open, close) {
        let depth = 1;
        for (let cursor = start + 2; cursor < text.length;) {
            if (text.startsWith(close, cursor)) {
                if (--depth === 0) return cursor + 2;
                cursor += 2;
            } else if (text.startsWith(open, cursor)) {
                depth++;
                cursor += 2;
            } else {
                cursor++;
            }
        }
        return null;
    }

    function imageTokens(text, raw) {
        const tokens = [];
        let cursor = 0;
        while (cursor < text.length) {
            if (/\s/u.test(text[cursor])) {
                cursor++;
                continue;
            }
            const open = text.startsWith('[[', cursor) ? '[[' : text.startsWith('{{', cursor) && raw ? '{{' : null;
            if (!open || tokens.length >= 8) return null;
            const end = endOfMarkup(text, cursor, open, open === '[[' ? ']]' : '}}');
            if (end === null) return null;
            const body = text.slice(cursor + 2, end - 2);
            const marker = open === '[[' ? /^(?:File|Image|Ficheiro|Imagem):/iu : /^image(?:\||$)/iu;
            if (!marker.test(body) || /[\r\n]/u.test(body)) return null;
            tokens.push(body.replace(marker,''));
            cursor = end;
        }
        return tokens;
    }

    function locate(draft, options = {}) {
        if (typeof draft !== 'string' || options.namespaceNumber !== 0 || options.sectionOnly ||
            options.infoboxes === false || options.multilingual === false ||
            options.automaticParameterNames === false || options.automaticInfoboxValues === false ||
            options.v2221InfoboxSourceWiki && !['species','wikispecies'].includes(options.v2221InfoboxSourceWiki)) return null;
        const start = 0;
        const head = draft.slice(start, 12000);
        const taxonomy = /^==[ \t]*\{\{int:Taxonavigation\}\}[ \t]*==[ \t]*\r?$/imu.exec(head);
        const name = /^==[ \t]*\{\{int:Name\}\}[ \t]*==[ \t]*\r?\n([^\r\n]+)/imu.exec(head);
        if (!taxonomy || !name || name.index <= taxonomy.index ||
            !imageTokens(head.slice(0,taxonomy.index),true)) return null;
        const rawAuthority = name[1].trim().replace(/^\*[ \t]+/u,'');
        const italic = /^''([^'{}\[\]\r\n]+)''(?:[ \t]+''([^'{}\[\]\r\n]+)'')?/u.exec(rawAuthority);
        const direct = /^(?<name>[\p{Lu}][\p{L}\p{M}-]*)[ \t]+(?=\{\{a(?:ut)?\|)/u.exec(rawAuthority);
        if (!italic && !direct) return null;
        const named = italic ? [italic[1],italic[2]].filter(Boolean).join(' ') : direct.groups.name;
        const title = normalTitle(named.replace(/ \([\p{L}\p{M}-]+\) /gu,' '));
        if (!scientificTitle.test(title)) return null;

        const end = name.index + name[0].length;
        const rest = draft.slice(end);
        if (rest && !/^\r?\n(?:[ \t]*(?:\r?\n|$)|={2,6}[^=\r\n])/u.test(rest)) return null;
        const nextSection = rest.search(/^={2,6}[^=\r\n]/mu);
        const remainingLead = nextSection < 0 ? rest : rest.slice(0,nextSection);
        if (/^[ \t]*\{\{[ \t]*(?:Taxobox|Speciesbox|Automatic[ _]taxobox|Infocaixa|Info)(?=[ \t|/}]|$)/imu.test(remainingLead)) return null;
        return { start, end, raw: draft.slice(start,end), title };
    }

    function inline(raw, sourceTitle, links = true) {
        let data = raw.trim();
        if (!data || /[{}\u0000-\u001f]/u.test(data) || /^ *[!|=*#;:]/u.test(data) ||
            /(?:__\w+__|<!--|\[\[\[)/u.test(data)) return null;
        // Preserve the two annotations that the native Wikispecies taxon
        // templates generate. The accepted forms carry no arbitrary HTML.
        const openAuthor = /<span style="font-variant:\s*small-caps;" class="vcard"><span class="fn n nickname">/giu;
        data = data.replace(openAuthor,'<span class="vcard"><span class="fn n nickname" style="font-variant:small-caps">');
        data = data.replace(/<abbr\s+title="<nowiki>([\p{L}\p{M} .-]+)<\/nowiki>">([\p{L}\p{M}])<\/abbr>/giu,
            '<abbr title="$1">$2</abbr>');
        const markup = /(?:<span class="vcard"><span class="fn n nickname" style="font-variant:small-caps">|<\/span><\/span>|<span class="nowrap">&nbsp;<\/span>|<abbr title="[\p{L}\p{M} .-]+">[\p{L}\p{M}]<\/abbr>|<br\s*\/?>)/giu;
        if (/[<>]/u.test(data.replace(markup,''))) return null;
        let result = '';
        while (data) {
            const start = data.search(/[\[\]|]/u);
            if (start < 0) return result + data;
            result += data.slice(0,start);
            data = data.slice(start);
            if (!links || !data.startsWith('[')) return null;
            if (data.startsWith('[[')) {
                const match = /^\[\[([^\[\]<>|{}#:\r\n]+)(?:\|([^\[\]|{}\r\n]+))?\]\]/u.exec(data);
                if (!match) return null;
                const target = normalTitle(match[1]);
                if (!target || /^[-|]/u.test(target)) return null;
                const label = match[2] ?? match[1];
                result += target === sourceTitle ? label : '[[:species:' + target + '|' + label + ']]';
                data = data.slice(match[0].length);
            } else {
                const match = /^\[(https?:\/\/[^\s[\]<>{}|]+) ([^\[\]|{}\r\n]+)\]/u.exec(data);
                if (!match) return null;
                let endpoint;
                try { endpoint = new URL(match[1]); }
                catch { return null; }
                if (!endpoint.hostname || endpoint.username || endpoint.password) return null;
                result += match[0];
                data = data.slice(match[0].length);
            }
        }
        return result;
    }

    function imageParts(body, title) {
        const fields = [];
        let start = 0;
        let depth = 0;
        for (let index = 0; index < body.length; index++) {
            if (body.startsWith('[[',index)) { depth++; index++; }
            else if (body.startsWith(']]',index)) { depth--; index++; }
            else if (body[index] === '|' && depth === 0) {
                fields.push(body.slice(start,index).trim());
                start = index + 1;
            }
            if (depth < 0) return null;
        }
        if (depth) return null;
        fields.push(body.slice(start).trim());
        const file = fields.shift();
        if (!fileTitle.test(file || '')) return null;
        let thumb = false, width = '250px', alt = null, caption = '';
        const seen = new Set();
        for (const [index, option] of fields.entries()) {
            let kind;
            if (/^(?:thumb|thumbnail)$/iu.test(option)) { kind = 'thumb'; thumb = true; }
            else if (/^(?:right|left|center|none)$/iu.test(option)) { kind = 'align'; }
            else if (/^(?:[1-9]\d?|[1-6]\d\d)px$/iu.test(option)) { kind = 'width'; width = option.toLowerCase(); }
            else if (/^alt=/iu.test(option)) {
                kind = 'alt';
                alt = option.slice(4).trim();
                if (/[<>]/u.test(alt) || alt && inline(alt,title,false) !== alt) return null;
            } else {
                if (index !== fields.length - 1 || /^[A-Za-z][\w -]{0,24}=/u.test(option)) return null;
                caption = inline(option,title);
                if (!caption) return null;
                kind = 'caption';
            }
            if (seen.has(kind)) return null;
            seen.add(kind);
        }
        if (!thumb) return null;
        const alternative = alt === null ? '' : '|alt=' + alt;
        return { file: '[[Ficheiro:' + file + '|' + width + alternative + ']]', caption };
    }

    function taxonomyRows(raw, title) {
        // Wikispecies exposes the unselected Labeled Section Transclusion
        // summary branch in expandtemplates, but omits it from rendered pages.
        // Discard only this control and its known, unexpanded rank markup.
        const summary = /<section>\{\{#ifeq:\{\{\{1\|keyword\}\}\}\|summary\|<section begin=summarytaxa\/>\u200e?(?:(?:Subphylum|Cladus|Classis): \{\{cbr\|[A-Za-z]+\}\}|\{\{Taxonav[A-Za-z]+\}\}|[ \n]){1,100}<section end=summarytaxa\/>\}\}\u200e?<\/section>/gu;
        const cleaned = raw
            .replace(summary,'')
            .replace(/^\[\[Category:Pages with taxonavigation templates\]\][ \t]*$/gmu,'')
            .replace(/^(\|?)__NOTOC__[ \t]*$/gmu,'$1');
        const rows = [];
        let inTable = false, hasTable = false;
        for (let line of cleaned.split(/\r?\n/u).map(t => t.trim())) {
            if (!line) continue;
            if (/^\{\| ?class="wikitable mw-collapsible mw-collapsed"$/u.test(line)) {
                if (hasTable || rows.length) return null;
                inTable = hasTable = true;
                continue;
            }
            if (line === '|}') {
                if (!inTable) return null;
                inTable = false;
                continue;
            }
            if (inTable && (line === '|-' || line === '|')) continue;
            if (inTable) line = line.replace(/^[|!]/u,'').trimStart();
            const label = /^([A-Za-z ]+)(?: \((\d{1,3})\))?:[ \t]*(.*)$/u.exec(line);
            if (label) {
                if (!Object.hasOwn(rankLabels,label[1])) return null;
                rows.push({ key: label[1], label: rankLabels[label[1]] + (label[2] ? ' (' + label[2] + ')' : ''), value: label[3] });
            } else {
                const previous = rows.at(-1);
                if (!previous || !['Subspecies','Varietates'].includes(previous.key)) return null;
                previous.value += ' ' + line;
            }
        }
        if (!hasTable || inTable || rows[0]?.key !== 'Taxonavigation' || rows.length >= 75) return null;
        if (!rows.some(row => row.key === 'Regnum' && /^\[\[(?:Animalia|Plantae)\]\][ \t]*<br[ \t]*\/?>$/u.test(row.value))) return null;
        return rows.map(row=>({label:row.label,value:inline(row.value.replace(/(?:(?:<br\s*\/?>|&nbsp;)\s*)+$/giu,''),title)}));
    }

    function project(located, expanded) {
        if (!located || typeof located.raw !== 'string' ||
            typeof located.title !== 'string' || !scientificTitle.test(located.title) ||
            typeof expanded !== 'string' || expanded.length > 40000 || expanded.includes('\r')) return null;
        const taxonomy = /^==[ \t]*Taxonavigation[ \t]*==[ \t]*$/mu.exec(expanded);
        const name = /^==[ \t]*Name[ \t]*==[ \t]*\n([^\n]+)[ \t\n]*$/mu.exec(expanded);
        if (!taxonomy || !name || name.index <= taxonomy.index || name.index + name[0].length !== expanded.length) return null;
        const generatedImagePrefix = expanded.slice(0,taxonomy.index);
        const images = imageTokens(generatedImagePrefix,false)?.map(img=>imageParts(img,located.title));
        if (!images || images.some(img=>!img)) return null;
        const rows = taxonomyRows(expanded.slice(taxonomy.index+taxonomy[0].length,name.index),located.title);
        const authority = inline(name[1].replace(/^\*[ \t]+/u,'').replace(/\s*<br\s*\/?>\s*$/iu,''),located.title);
        if (!rows || rows.some(row=>!row.value) || !authority) return null;
        const result = ["{{Infocaixa","|título=''" + located.title + "''","|subtítulo=Classificação científica"];
        const [first,...remaining] = images;
        if (first) {
            result.push('|imagem=' + first.file);
            if (first.caption) result.push('|legenda=' + first.caption);
        }
        for (const [index,img] of remaining.entries()) {
            result.push('|dados' + (index+1) + '=' + img.file + (img.caption ? '<br />' + img.caption : ''));
        }
        rows.push({ label: 'Autoridade', value: authority });
        for (const [index,row] of rows.entries()) {
            const slot = index + remaining.length + 1;
            result.push('|rótulo' + slot + '=' + row.label,'|dados' + slot + '=' + row.value);
        }
        return result.concat('}}').join(located.raw.includes('\r\n') ? '\r\n' : '\n');
    }

    return { locate, project, rankLabels };
}

module.exports = { createLiveSpeciesProjector };
