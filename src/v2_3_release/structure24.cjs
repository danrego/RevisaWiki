'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, before.slice(0, 92));
    return source.replace(before, () => after);
}

function v24FencedArticleBody(source, context, cfg) {
    if (cfg.namespaceNumber !== 0 || cfg.automaticProseGaps === false || cfg.markdownCleanup === false ||
        !/[\x60]{3}/.test(source)) return [];
    const fences = [...source.matchAll(/^[\x60]{3}(?:wikitext|wiki|mediawiki)?[ \t]*(?:\r?\n|$)/gmi)];
    if (fences.length !== 2) return [];
    const [open, close] = fences, closeEnd = close.index + close[0].length;
    if (!open.index || !/^[\x60]{3}[ \t]*(?:\r?\n|$)/.test(close[0]) || source.slice(closeEnd).trim()) return [];
    const start = open.index + open[0].length;
    const body = source.slice(start, close.index);
    if (!/^\s*'''[^{}\r\n]+'''[^\r\n]*\p{L}/u.test(body) ||
        (body.match(/^==[^=\r\n]+==[ \t]*\r?$/gm) || []).length < 2 ||
        !/^==[ \t]*Referências[ \t]*==[ \t]*\r?$/mi.test(body) ||
        !/(?:<references\b|\{\{Referências\b)/i.test(body)) return [];
    const prefix = context.nodes.filter(node => node.end <= open.index);
    const info = prefix.filter(node => /^\{\{\s*(?:info(?:\/[^{}|\r\n]+)?|infocaixa)\s*(?=[|}])/i.test(source.slice(node.start, node.end)));
    if (info.length !== 1 || prefix.some(node => node !== info[0] &&
        !/^\{\{\s*(?:ver desambig|descrição curta|em construção)\s*(?=[|}])/i.test(source.slice(node.start, node.end)))) return [];
    let at = 0;
    for (const node of prefix) {
        if (source.slice(at, node.start).trim()) return [];
        at = node.end;
    }
    if (source.slice(at, open.index).trim()) return [];
    return [
        v2221LayoutEdit(open.index, start, '', 'v24-outer-wikitext-fence'),
        v2221LayoutEdit(close.index, closeEnd, '', 'v24-outer-wikitext-fence'),
    ];
}

function v24MoveComposerStub(source, context, cfg) {
    if (cfg.endMatter === false || cfg.endTemplateOrder === false || cfg.portals === false) return [];
    const stubs = context.nodes.filter(node => /^\{\{[ \t]*esboço(?:[- _]|[|}])/i.test(source.slice(node.start, node.end)));
    if (stubs.length !== 1) return [];
    const [stub] = stubs;
    const raw = source.slice(stub.start, stub.end);
    if (!/^\{\{[ \t]*esboço-compositor[ \t]*\}\}$/i.test(raw) ||
        !v2221LayoutOutside(context, stub.start, stub.end)) return [];
    const start = v2221LayoutWholeLine(source, stub);
    if (start.next < 0 || source.slice(start.start, start.end).trim() !== raw) return [];
    const portals = context.nodes.filter(node => v2221LayoutNamed(source.slice(node.start, node.end), ['Portal3']));
    if (portals.length !== 1) return [];
    const [portal] = portals;
    if (portal.start <= stub.end || !v2221LayoutOutside(context, portal.start, portal.end)) return [];
    const boundary = v2221LayoutWholeLine(source, portal);
    if (source.slice(boundary.start, boundary.end).trim() !== source.slice(portal.start, portal.end)) return [];
    const between = source.slice(start.next + 1, boundary.start).split(/\r?\n/);
    const allowedBetween = /^\{\{(?:NF|Commonscat)(?:\|[^{}<>\[\]\r\n]*)?\}\}$/i;
    if (between.some(line => line.trim() && !allowedBetween.test(line.trim()))) return [];
    const suffix = source.slice(boundary.end).split(/\r?\n/);
    const allowedAfter = /^(?:\[\[Categoria:[^\]{}<>\r\n]+\]\]|\{\{ORDENAÇÃOPADRÃO:[^{}<>\r\n]+\}\})$/i;
    if (suffix.some(line => line.trim() && !allowedAfter.test(line.trim()))) return [];
    const newline = v2221LayoutNewline(source);
    return [v2221LayoutEdit(start.start, boundary.end,
        source.slice(start.next + 1, boundary.end).replace(/\r$/, '') + newline + newline + raw +
            (source[boundary.end - 1] === '\r' ? '\r' : ''), 'v24-composer-stub-after-portal')];
}

function v24FiniteStructure(source, cfg = {}) {
    if (cfg.sectionOnly || cfg.pageRedirect || cfg.pageDisambiguation ||
        !/(?:<gallery\b|^[\x60]{3}|^\*[ \t]*\r?$|^={4,6}[^=\r\n]|\{\{[ \t]*(?:columns-list|colunas-lista|commonscat|commons category|esboço-compositor)\b)/im.test(source)) return [];
    const context = v2221LayoutContext(source);
    const fences = v24FencedArticleBody(source, context, cfg);
    if (fences.length) return fences;
    const edits = v24MoveComposerStub(source, context, cfg);
    const isolated = node => {
        const line = v2221LayoutWholeLine(source, node);
        return !source.slice(line.start, node.start).trim() && !source.slice(node.end, line.end).trim();
    };

    if (cfg.automaticProseGaps !== false) {
        // Leave empty items inside existing, nested or interrupted lists alone.
        for (const item of source.matchAll(/^(\*[ \t]*\r?\n)(?=(?:[ \t]*\r?\n)*={2,6}[^=\r\n])/gm)) {
            const start = item.index, end = start + item[1].length;
            if (/(?:\r?\n)[ \t]*(?:\r?\n)$/.test(source.slice(Math.max(0, start - 140), start)) &&
                v2221LayoutOutside(context, start, end)) {
                edits.push(v2221LayoutEdit(start, end, '', 'v24-empty-standalone-bullet'));
            }
        }
    }

    if (cfg.images !== false && /<gallery\b/i.test(source)) {
        for (const owner of e.v24SyntaxProtected(source, true).ranges) {
            if (owner.kind !== 'gallery') continue;
            const raw = source.slice(owner.start, owner.end);
            if (!isolated(owner) || !/^<gallery(?:[ \t][^{}<>\r\n]*)?>\r?\n[\s\S]*?\r?\n<\/gallery[ \t]*>$/i.test(raw)) continue;
            const at = context.stateAt(owner.start);
            if (['templates','html','tables','links','external'].some(kind => at[kind]?.length)) continue;
            const body = raw.slice(raw.indexOf('\n') + 1, raw.lastIndexOf('\n'));
            if (/<\s*\/?\s*gallery\b/i.test(body)) continue;
            for (const line of raw.matchAll(/^(?:File|Image)(?=:[^\s|<>\[\]{}\r\n][^|<>\[\]{}\r\n]*(?:\||\r?$))/gim)) {
                const start = owner.start + line.index;
                edits.push(v2221LayoutEdit(start, start + line[0].length, 'Ficheiro', 'v24-gallery-file-namespace'));
            }
        }
    }

    if (cfg.endMatter === false) return edits;
    const sisters = new Set();
    const sections = v2221LayoutSections(source, context);
    if (cfg.headings !== false) {
        for (let index = 0; index < sections.length - 1; index++) {
            const parent = sections[index];
            if (parent.level !== 2 || !/^(?:bibliografia|leitura adicional|obras citadas)$/i.test(parent.title)) continue;
            let next = index + 1;
            while (next < sections.length && sections[next].level > 2) next++;
            const children = sections.slice(index + 1, next);
            if (!children.length || children[0].level === 3 ||
                !children.every(child => child.level === children[0].level)) continue;
            for (const child of children) {
                const heading = source.slice(child.start, child.bodyStart);
                if (!/^(={4,6})[^=\r\n]+\1[ \t]*\r?$/.test(heading) || /[{}<>\[\]]/.test(heading)) continue;
                const revised = heading.replace(/^={4,6}/, '===').replace(/={4,6}(?=[ \t]*\r?$)/, '===');
                edits.push(v2221LayoutEdit(child.start, child.bodyStart, revised, 'v24-flat-bibliography-subheadings'));
            }
        }
    }
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!v2221LayoutNamed(raw, ['Colunas-lista','Columns-list','Commonscat','Commons category'])) continue;
        const section = sections.find(row => row.eligible && node.start >= row.bodyStart && node.end <= row.end);
        if (!section || !isolated(node) || !v2221LayoutOutside(context, node.start, node.end)) continue;
        if (v2221LayoutNamed(raw, ['Commonscat','Commons category'])) {
            const parsed = v2221LayoutFields(raw);
            if (!parsed || !parsed.fields.every(f => ['1','2'].includes(f.key) &&
                !/[<>\[\]{}\r\n]/.test(f.value))) continue;
            // A default Wikidata target and an explicit target may differ.
            const key = JSON.stringify([...parsed.slots].sort().map(([k,v]) => [k,v.trim()]));
            if (sisters.has(key)) {
                const line = v2221LayoutWholeLine(source, node);
                edits.push(v2221LayoutEdit(line.start, line.next < 0 ? line.end : line.end + 1, '', 'v24-duplicate-commons-box'));
            }
            sisters.add(key);
            continue;
        }
        if (cfg.endMatterColumns === false || cfg.externalLinkColumns === false && /^ligações externas$/i.test(section.title)) continue;
        const header = v2221LayoutHeader(raw);
        const parsed = v2221LayoutFields(raw);
        if (!parsed || !header) continue;
        if (v2221LayoutNamed(raw, ['Columns-list']) &&
            /^[ \t]*[Cc]olumns-list[ \t]*$/.test(header) &&
            v2221LayoutColumnsBody('{{Colunas-lista' + raw.slice(2 + header.length), cfg)) {
            const name = /[Cc]olumns-list/.exec(header);
            edits.push(v2221LayoutEdit(node.start + 2 + name.index, node.start + 2 + name.index + name[0].length,
                'Colunas-lista', 'v24-columns-list-alias'));
            continue;
        }
        const width = parsed.slots.get('colwidth')?.trim();
        const body = parsed.slots.get('1');
        if (parsed.fields.length !== 2 || !parsed.fields.every(field => !field.positional) ||
            !/^[1-9]\d?(?:\.\d+)?em$/.test(width || '') || !body) continue;
        const list = v2221LayoutList(body);
        if (list && list.count < 8) edits.push(v2221LayoutEdit(node.start, node.end, list.body, 'v24-short-width-column-list'));
    }
    return edits;
}

function v24InlineProjectRevision(source, cfg = {}) {
    if (cfg.sectionOnly || cfg.auxiliaryTemplates === false || !/\|[ \t]*rev\s*=/i.test(source)) return [];
    const context = v2221LayoutContext(source);
    for (const node of context.nodes) {
        if (!/^\s*(?:\{\{[Pp][Dd]\}\}[ \t]*\r?\n\s*)?$/.test(source.slice(0,node.start))) break;
        const raw = source.slice(node.start,node.end);
        if (!v2221LayoutNamed(raw, ['Marca de projeto']) || !v2221LayoutOutside(context,node.start,node.end)) continue;
        if (!/^[ \t]+[\p{L}\p{N}]/u.test(source.slice(node.end))) continue;
        const field = v2221LayoutFields(raw)?.fields.find(row => row.key === 'rev');
        const date = /^(20(?:0\d|1\d|20))(\d\d)(\d\d)$/.exec(field?.value.trim() || '');
        if (!date) continue;
        const [, year, month, day] = date.map(Number);
        const valid = new Date(Date.UTC(year, month - 1, day));
        if (valid.getUTCFullYear() !== year || valid.getUTCMonth() !== month - 1 || valid.getUTCDate() !== day) continue;
        return [v2221LayoutEdit(node.start + 1 + field.part.start, node.start + 2 + field.part.end,
            '', 'v24-inline-legacy-project-date')];
    }
    return [];
}

function patchFactory(source) {
    source = replaceOnce(source, 'function v2221LayoutSubplan(',
        [v24FencedArticleBody, v24FiniteStructure, v24InlineProjectRevision, v24MoveComposerStub].map(fn => fn.toString()).join('\n') +
        "\nfunction v24FiniteStage(cfg){return cfg?.namespaceNumber===1?'inline-project24':'finite24'}" +
        "\nfunction v24FiniteStructurePlan(source,cfg){return v2221LayoutSubplan(source,v24FiniteStage(cfg),cfg)}" +
        "\nfunction v24FiniteStructureProof(before,after,plan,cfg){return v2221LayoutSubproof(before,after,plan,cfg,v24FiniteStage(cfg))}" +
        '\nfunction v2221LayoutSubplan(');
    source = replaceOnce(source, "'footer','whitespace','talk']);", "'footer','whitespace','finite24','talk']);");
    source = replaceOnce(source, 'v2221LayoutPlan:v2221LayoutPlan,',
        'v24FiniteStructurePlan,v24FiniteStructureProof,v2221LayoutPlan:v2221LayoutPlan,');
    const paired = "if(!c||!presentation(i.raw))continue;r.push(v2221LayoutEdit(i.start,s.end,listText(c)";
    source = replaceOnce(source, paired,
        "if(!c||!presentation(i.raw))continue;" +
        "if(kind(i.raw)==='references'&&c.count<8&&!l.blocks.length){" +
        "const explicit=/^\\{\\{([Ii]nício[ ]?[Rr]ef)\\|[ \\t]*(?:1[ \\t]*=[ \\t]*)?2[ \\t]*\\}\\}$/u.exec(i.raw);" +
        "if(explicit)r.push(v2221LayoutEdit(i.start,i.end,'{{'+explicit[1]+'}}','v24-short-bibliography-reference-style'));" +
        "if(explicit||v2221LayoutFields(i.raw)?.fields.length===0)continue}" +
        "r.push(v2221LayoutEdit(i.start,s.end,listText(c)");
    source = replaceOnce(source, "if(t==='talk'?!v2221LayoutScope",
        "if((t==='talk'||t==='inline-project24')?!v2221LayoutScope");
    return replaceOnce(source, 'whitespace:v2221LayoutWhitespaceEdits,talk:',
        "whitespace:v2221LayoutWhitespaceEdits,finite24:v24FiniteStructure,'inline-project24':v24InlineProjectRevision,talk:");
}

function patchCore(source) {
    const phase = source.match(/apply\('image-captions-v223',([\w$]+)\.v223CaptionPlan,\1\.v223CaptionProof\);/);
    assert(phase, 'Audited repair dispatcher');
    const rules = phase[1];
    assert.equal(source.split(phase[0]).length, 3);
    source = source.replaceAll(phase[0], phase[0] +
        `apply('finite-layout-v24',${rules}.v24FiniteStructurePlan,${rules}.v24FiniteStructureProof);`);
    const quote = source.match(/const ([\w$]+)=([\w$]+)\[([\w$]+)\],([\w$]+)=\1==='"'\?'"':\1==='“'\?'”':\1==='«'\?'»':null;if\(\4\)\{if\(v2239Quotes\.closers/);
    assert(quote, 'Quotation scanner');
    const [, char, view, position] = quote;
    source = replaceOnce(source, quote[0], quote[0].replace(':null;if', `:${char}==='„'&&/^[^‘’“”\\r\\n]+“/.test(${view}.slice(${position}+1,${position}+801))?'“':null;if`));
    const opening = source.match(/===["']\\u007b\|["']&&\/\^\[ \\t\]\*\$\/\.test\([\w$]+\.slice\([\w$]+\.lastIndexOf\('\\n'/);
    assert(opening, 'Table opener');
    source = replaceOnce(source, opening[0], opening[0].replace('/^[ \\t]*$/', '/^[ \\t]*:?[ \\t]*$/'));
    const native = source.match(/let candidate;try\{const ([\w$]+)=await computeLocal\(e,\{kind:'adjust',source:e\.source,originalSource:e\.source,options:cfg,v2214Trial:true,v2214PreserveRuntimeOptions:true,v2214EnabledGroups:([\w$]+)\}\);/);
    if (!native) return source;
    source = replaceOnce(source, 'unavailable=new Set;for(const[t]of V2214_RECOVERY_GROUPS)',
        'unavailable=new Set;let previousPolicy,previousTrial;for(const[t]of V2214_RECOVERY_GROUPS)');
    const [, result] = native;
    return replaceOnce(source, native[0], native[0].replace(`const ${result}=await`,
        `const policy=JSON.stringify(cfg),${result}=policy===previousPolicy?previousTrial:await`) +
        `previousPolicy=policy;previousTrial=${result};`);
}

module.exports = { patchFactory, patchCore };
