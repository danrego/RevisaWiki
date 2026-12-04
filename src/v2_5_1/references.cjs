'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one reference patch anchor: ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function editFunction(source, name, edit) {
    const match = new RegExp('function ' + name + '\\([^\\n]*?\\)\\s*\\{').exec(source);
    assert(match, name);
    let end = source.indexOf('function ', match.index + match[0].length);
    if (name === 'v222PreviousAuditRepairPlan') end = source.indexOf('function ', end + 9);
    assert(end >= 0, name);
    return source.slice(0, match.index) + edit(source.slice(match.index, end), match[0]) + source.slice(end);
}

// An authored parser-function collector may divide Cite regions, even inside
// a conditional branch. Keep the enclosing call as a single opaque owner.
function v251CiteBarriers(view) {
    const head = /^\{\{[ \t]*#(?:tag|etiqueta)[ \t]*:[ \t]*references(?=[ \t\r\n|}])/i;
    if (!new RegExp(head.source.slice(1), 'i').test(view)) return [];
    const found = [];
    let outer = null;
    for (const node of [...templates(view).nodes].sort((a, b) => a.start - b.start || b.end - a.end)) {
        if (!outer || node.start >= outer.end) outer = node;
        if (node.end <= outer.end && head.test(view.slice(node.start, Math.min(node.end, node.start + 100))) &&
            found.at(-1)?.start !== outer.start) found.push(outer);
    }
    return found;
}

function v251LiteralOwners(view) {
    if (!/\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?(?:Markup\b|#(?:tag|etiqueta)[ \t]*:[ \t]*(?:nowiki|pre|source|syntaxhighlight|code)\b)/i.test(view)) return [];
    const found = [];
    for (const node of [...templates(view).nodes].sort((a, b) => a.start - b.start || b.end - a.end)) {
        if (found.at(-1)?.end > node.start) continue;
        const header = view.slice(node.start + 2, Math.min(node.end - 2, node.start + 100)).split(/[|}]/, 1)[0];
        if (/^[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?Markup[ \t]*$/i.test(header) ||
            /^[ \t]*#(?:tag|etiqueta)[ \t]*:[ \t]*(?:nowiki|pre|source|syntaxhighlight|code)[ \t]*$/i.test(header)) {
            found.push({ start: node.start, end: node.end, kind: 'literal-template' });
        }
    }
    return found;
}

function v251PrimaryOpaqueOwners(view) {
    const ranges = v251LiteralOwners(view);
    if (/__[^_\s]+__/.test(view)) {
        for (const match of view.matchAll(/\[\[\s*(?:Category|Categoria|Cat)\s*:[^[\]{}\n]*?__[^_\s]+__[^[\]{}\n]*\]\]/giu)) {
            ranges.push({ start: match.index, end: match.index + match[0].length });
        }
    }
    ranges.push(...v251CiteBarriers(view));
    const owners = [];
    for (const range of ranges.sort((a, b) => a.start - b.start || b.end - a.end)) {
        if (!(owners.at(-1)?.end > range.start)) owners.push(range);
    }
    return owners;
}

// The structure of an opaque collector is preserved separately from ordinary
// citation fields and punctuation. The other rules still run independently.
function v251CiteBarrierTopology(source) {
    if (!/#(?:tag|etiqueta)[ \t]*:[ \t]*references\b/i.test(source)) return null;
    const seen = v219NativeReferenceObserver(source, true);
    const barriers = v251CiteBarriers(seen.view);
    if (!barriers.length) return null;
    const boundaries = rendererRanges(seen.view).map(range => ({ ...range, type: 1 }))
        .concat(barriers.map(range => ({ ...range, type: 2 })))
        .sort((a, b) => a.start - b.start || b.end - a.end || b.type - a.type);
    const cuts = [];
    for (const boundary of boundaries) {
        if (cuts.at(-1)?.end > boundary.start) continue;
        cuts.push({ ...boundary, refs: 0 });
    }
    cuts.push({ start: source.length, end: source.length, type: 0, refs: 0 });
    let index = 0;
    for (const ref of seen.refs) {
        while (index + 1 < cuts.length && ref.start >= cuts[index].end) index++;
        cuts[index].refs++;
    }
    return JSON.stringify(cuts.map(({ type, refs }) => [type, refs]));
}

function v251CiteBoundariesPreserved(before, after) {
    if (before === after) return true;
    const original = v251CiteBarrierTopology(before);
    return original === null || original === v251CiteBarrierTopology(after);
}

// Prove isolation using the same inventory and positions before and after
// masking only unmatched closing tokens. No markup is removed from the draft.
function v251QuoteBesideStrayClosers(source, cfg) {
    if (cfg.references === false || cfg.markup === false || cfg.namespaceNumber !== 0 || cfg.sectionOnly ||
        cfg.discussionPage || cfg.pageRedirect || cfg.pageDisambiguation || cfg.contentModel && cfg.contentModel !== 'wikitext' ||
        !/<ref[ \t]+name[ \t]*=[ \t]*[A-Za-z][A-Za-z0-9_-]*[ \t]*>/i.test(source)) return [];
    const scan = v24SyntaxScan(source);
    if (!scan.issues.length || !scan.issues.every(issue =>
        /^syntax-stray-(?:table-close|template-close|link-close|tag)$/.test(issue.code) &&
        /^(?:\|\}|\}\}|\]\]|<\/(?:ref|references)[ \t]*>)$/.test(source.slice(issue.start, issue.end)))) return [];
    const masked = v24SyntaxMaskRanges(source, scan.issues);
    if (v24SyntaxScan(masked).issues.length) return [];
    const actual = v219NativeReferenceObserver(source, true);
    const isolated = v219NativeReferenceObserver(masked, true);
    if (actual.empties.length || actual.unclosed.length || actual.refs.length !== isolated.refs.length ||
        actual.helpers.length !== isolated.helpers.length) return [];
    const masks = v219StageProtectedRanges(masked, cfg, true, [], true);
    const before = v25CitePositionsFor251(source, actual);
    const after = v25CitePositionsFor251(masked, isolated);
    const edits = [];
    for (const [ordinal, ref] of isolated.refs.entries()) {
        if (ref.container || !ref.valid || !ref.renderer.valid || !ref.body?.trim() ||
            actual.refs[ordinal].raw !== ref.raw || actual.refs[ordinal].body !== ref.body ||
            ref.start !== actual.refs[ordinal].start || ref.end !== actual.refs[ordinal].end ||
            masks.some(range => range.start < ref.end && ref.start < range.end)) continue;
        const open = /^<ref([ \t]+name[ \t]*=[ \t]*)([A-Za-z][A-Za-z0-9_-]*)([ \t]*)>$/i.exec(ref.raw);
        if (!open || !ref.attrs || ref.attrs.name !== open[2] || Object.keys(ref.attrs).length !== 1) continue;
        const originalSite = before.sites.get(ref.start), isolatedSite = after.sites.get(ref.start);
        if (!originalSite?.valid || isolatedSite?.rawIdentity !== originalSite.rawIdentity ||
            !before.definitions.has(originalSite.identity) || !after.definitions.has(isolatedSite.identity)) continue;
        const owner = v219IndexedSyntaxContext(masked, ref.start);
        if (!owner || Object.values(owner).some(items => items.length)) continue;
        const opening = ref.raw.slice(0, 4) + open[1] + '"' + open[2] + '"' + open[3] + '>';
        edits.push({ ordinal, start: ref.start, end: ref.end,
            text: opening + source.slice(ref.start + ref.raw.length, ref.end),
            local: [{ start: 0, end: ref.raw.length, text: opening, ruleId: 'refAttributes' }] });
    }
    return edits;
}

function v251QuotePlan(source, cfg) {
    const edits = v251QuoteBesideStrayClosers(source, cfg).map(edit => ({
        start: edit.start, end: edit.end, text: edit.text, count: 1,
        ruleId: 'refAttributes', label: 'Sintaxe de referências'
    }));
    return { source, text: v24SyntaxApply(source, edits), edits };
}

function v251OfficialAddress(raw) {
    if (!raw || /[\s\[\]{}<>|"'\x60\\\u0000-\u0020]/.test(raw)) return null;
    const endpoint = raw.replace(/^(https?):[/](?![/])/, '$1://')
        .replace(/^(https?);?\/\//, '$1://');
    return v213LiteralURL(endpoint) || (endpoint.startsWith('//') && v213LiteralURL('https:' + endpoint) ? endpoint : null);
}

function v251OfficialEdits(source, cfg) {
    if (!/official website|website oficial|s[ií]tio oficial|\{\{[ \t]*(?:url|oficial)\b|info\/companhia a[eé]rea/i.test(source) ||
        cfg.automaticParameterNames === false || cfg.discussionPage || cfg.pageRedirect ||
        cfg.contentModel && cfg.contentModel !== 'wikitext' || cfg.namespaceNumber !== 0) return [];
    const view = v24SyntaxProtected(source).view;
    const edits = [];
    const add = (start, end, text) => {
        if (text !== source.slice(start, end)) edits.push({ start, end, text, count: 1,
            ruleId: 'officialSiteSyntax', label: 'Sintaxe de ligações oficiais' });
    };
    if (cfg.links !== false) for (const match of view.matchAll(/^\s*(?:[*#][ \t]+)?(\{\{[ \t]*(?:Official website|Website oficial|Oficial|Site oficial|Sítio oficial|URL)[ \t]*\|[ \t]*(?:1[ \t]*=[ \t]*)?)\[([^\s[\]{}<>|]+)\}\}\](?=[ \t]*(?:\r?$))/gim)) {
        const url = v251OfficialAddress(match[2]);
        if (!url) continue;
        const start = match.index + match[0].lastIndexOf(match[2]) - 1;
        add(start, match.index + match[0].length, (match[1].includes('=') ? '' : '1=') + url + '}}');
    }
    if (cfg.links !== false) for (const match of view.matchAll(/^[ \t]*\|[ \t]*(?:site|website)[ \t]*=[ \t]*(\[(https?:\/\/[^\s[\]{}<>|]+)[ \t]+([^\[\]{}<>|\r\n]+))([ \t]*\r?\n[ \t]*)\}\}\](?=[ \t]*(?:\r?$))/gim)) {
        if (!v213LiteralURL(match[2]) || /https?:\/\/|www\.|\b[\p{L}\d-]+\.(?:com|net|org)\b/ui.test(match[3])) continue;
        const start = match.index + match[0].indexOf(match[1]);
        const ownerStart = view.lastIndexOf('{{', match.index);
        if (ownerStart < 0 || !/^\{\{[ \t]*Info\/Companhia aérea[ \t]*(?:\r?\n|\|)/i.test(view.slice(ownerStart, match.index)) ||
            /^[ \t]*\|[ \t]*(?:website_oficial|website|site)[ \t]*=/im.test(view.slice(ownerStart, match.index))) continue;
        add(start, match.index + match[0].length, match[1] + ']' + match[4] + '}}');
    }
    if (cfg.links !== false) for (const field of view.matchAll(/^[ \t]*\|[ \t]*(?:website|site)[ \t]*=[ \t]*(\S[^\r\n]*)(?=\r?$)/gim)) {
        const value = field[1].trimEnd();
        const simple = /^(\[{0,2})(https?:\/\/[^\s[\]{}<>|]+)([ \t]+[^[\]{}<>|\r\n]+)?(\]{0,2})$/.exec(value);
        const nested = /^\{\{((?:URL|Official website|Oficial)[ \t]*\|[ \t]*(?:1[ \t]*=[ \t]*)?)\[([^\s[\]{}<>|]+)\}\}\]$/i.exec(value);
        if (!simple && !nested) continue;
        let repaired = null;
        if (nested && v213LiteralURL(nested[2])) {
            repaired = '{{' + nested[1] + (nested[1].includes('=') ? '' : '1=') + nested[2] + '}}';
        } else if (simple && v213LiteralURL(simple[2]) && !/https?:\/\/|www\.|\b[\p{L}\d-]+\.(?:com|net|org)\b/ui.test(simple[3] || '')) {
            if (simple[1] === '[' && simple[4] !== ']' || simple[1] === '[[' && !simple[3] && simple[4] === ']]')
                repaired = '[' + simple[2] + (simple[3] || '') + ']';
            else if (!simple[1] && !simple[3] && simple[4] === ']') repaired = simple[2];
        }
        if (!repaired) continue;
        const start = field.index + field[0].indexOf(value);
        const ctx = v24SyntaxContext(view, field.index + field[0].indexOf('|'));
        const owner = ctx.templates[0]?.start;
        if (ctx.templates.length !== 1 || Object.entries(ctx).some(([key, values]) => key !== 'templates' && values.length) ||
            !Number.isInteger(owner) || !/^\{\{[ \t]*Info\/Companhia aérea[ \t]*(?:\r?\n|\|)/i.test(view.slice(owner, field.index))) continue;
        const rest = view.slice(start + value.length);
        const close = /^\}\}[ \t]*\r?$/m.exec(rest);
        if (!close) continue;
        const parts = v24SyntaxParts(view.slice(owner + 2, start) + repaired + rest.slice(0, close.index));
        if (!parts || parts.slice(1).filter(row => /^\s*(?:website|site|website_oficial)\s*=/i.test(row.text)).length !== 1) continue;
        add(start, start + value.length, repaired);
    }
    for (const node of templates(view).nodes) {
        const raw = source.slice(node.start, node.end);
        const parts = v24SyntaxParts(raw.slice(2, -2));
        if (!raw.endsWith('}}') || !parts || parts.length < 2) continue;
        const name = v24SyntaxName(parts[0].text).replace(/^(?:predefinição|template)\s*:\s*/i, '');
        if (name === 'info/companhia aérea') {
            if (cfg.infoboxes !== false && cfg.automaticInfoboxFields !== false) {
                const image = parts.slice(1).filter(part => /^\s*imagem\s*=/.test(part.text));
                const width = parts.slice(1).filter(part => /^\s*(?:image_size|imagem_tamanho)\s*=/.test(part.text));
                if (image.length === 1 && /^\s*imagem[ \t]*=[ \t]*(?:Ficheiro:|Imagem:)?[^{}\[\]<>|=\r\n]+\.(?:svg|png|jpe?g|webp)[ \t\r\n]*$/i.test(image[0].text) &&
                    width.length === 1 && /^\s*image_size[ \t]*=[ \t]*[1-9]\d{1,3}px[ \t\r\n]*$/.test(width[0].text) &&
                    !parts.some(part => /^\s*(?:image|image2|image_width|imagesize|tamanho_imagem)[ \t]*=/i.test(part.text))) {
                    const start = node.start + 2 + width[0].start + width[0].text.indexOf('image_size');
                    add(start, start + 'image_size'.length, 'imagem_tamanho');
                }
            }
            if (cfg.links === false) continue;
            const sites = parts.slice(1).filter(part => /^\s*(?:website|site|website_oficial)\s*=/i.test(part.text));
            if (sites.length !== 1 || !/^\s*(?:website|site)\s*=/i.test(sites[0].text)) continue;
            const part = sites[0], separator = part.text.indexOf('=');
            const field = part.text.slice(separator + 1);
            const link = /^([ \t]*)\[(https?:\/\/[^\s[\]{}<>|]+)([ \t]+[^[\]{}<>\r\n|]+)(\]{0,2})([ \t]*(?:\r?\n[ \t]*)?)$/.exec(field);
            const crossed = part === parts.at(-1) && source[node.end] === ']';
            const key = part.text.slice(0, separator).replace(/\b(?:site|website)\b/i, 'website');
            if (link && (crossed || link[4] === ']') && v213LiteralURL(link[2]) && !/https?:\/\/|www\.|\b[\p{L}\d-]+\.(?:com|net|org)\b/ui.test(link[3]) &&
                (!crossed || !link[4])) {
                const value = link[1] + '[' + link[2] + link[3] + ']' + link[5];
                const start = node.start + 2 + part.start;
                add(start, crossed ? node.end + 1 : node.start + 2 + part.end, key + '=' + value + (crossed ? '}}' : ''));
            } else if (!crossed && (v213LiteralURL(field.trim()) ||
                /^\[https?:\/\/[^\s[\]{}<>|]+(?:[ \t]+[^\[\]{}\r\n]+)?\]$/.test(field.trim()))) {
                const start = node.start + 2 + part.start;
                add(start, start + separator, key);
            }
            continue;
        }
        if (cfg.links === false || !['url', 'oficial', 'official website', 'website oficial', 'site oficial', 'sítio oficial'].includes(name)) continue;
        if (parts.length > 4 || /[\r\n]/.test(raw)) continue;
        const fields = parts.slice(1).map(part => part.text.trim());
        const explicit = /^(?:1|url|website)[ \t]*=[ \t]*/i.exec(fields[0]);
        if (explicit && /^website\b/i.test(explicit[0]) && name !== 'url') continue;
        if (fields.slice(1).some(field => !field || /[\[\]{}<>]|https?:\/\//i.test(field) ||
            field.includes('=') && !/^(?:2|nome|name)[ \t]*=/.test(field))) continue;
        const value = fields[0].slice(explicit?.[0].length || 0);
        const crossed = source[node.end] === ']' && fields.length === 1 && value.startsWith('[') && !value.endsWith(']');
        const link = /^(?:\[\[(.+)\]\]|\[([^\[\]]+)\])$/.exec(value);
        const inner = link ? link[1] || link[2] : crossed ? value.slice(1) : value;
        const label = fields.length === 1 && name !== 'url' &&
            /^(https?:\/\/[^\s]+)[ \t]+([^\[\]{}<>|=\r\n]+)$/.exec(inner);
        const url = v251OfficialAddress(label ? label[1] : inner);
        if (!url || label && /https?:\/\/|www\.|\b[\p{L}\d-]+\.(?:com|net|org)\b/ui.test(label[2])) continue;
        if (!label && !crossed && !link && inner === url && !(name === 'url' && explicit && !/^1\b/.test(explicit[0])) &&
            (explicit || !url.includes('='))) continue;
        const remaining = label ? [(name === 'website oficial' || name === 'sítio oficial' ? '2=' : 'nome=') + label[2]] :
            fields.slice(1).map(field => field.includes('=') ? field : '2=' + field);
        if (new Set(remaining.map(field => field.split('=', 1)[0].trim())).size !== remaining.length ||
            remaining.some(field => !/^(?:2|nome|name)\s*=/.test(field))) continue;
        add(node.start, node.end + Number(crossed), '{{' + parts[0].text + '|1=' + url +
            (remaining.length ? '|' + remaining.join('|') : '') + '}}');
    }
    const ordered = edits.sort((a, b) => a.start - b.start || a.end - b.end);
    return ordered.filter((edit, index) => !ordered.some((other, position) =>
        position !== index && other.start < edit.end && edit.start < other.end));
}

function v251OfficialPlan(source, cfg) {
    const edits = v251OfficialEdits(source, cfg);
    return { source, text: v24SyntaxApply(source, edits), edits };
}

function v251LocalPlanProof(rebuild, before, after, plan, cfg) {
    const fresh = rebuild(before, cfg);
    return plan.source === before && fresh.text === after && JSON.stringify(plan.edits) === JSON.stringify(fresh.edits);
}

function patchCore(source) {
    const citeFn = /\bv25CitePositions[ \t]*:[ \t]*(\w+),v25TransparentCitationOwner:/.exec(source);
    assert(citeFn, 'Missing Cite region reader');
    const helpers = [v251CiteBarriers, v251LiteralOwners, v251PrimaryOpaqueOwners, v251CiteBarrierTopology,
        v251CiteBoundariesPreserved, v251QuoteBesideStrayClosers, v251QuotePlan, v251OfficialAddress, v251OfficialEdits,
        v251OfficialPlan, v251LocalPlanProof].map(fn => fn.toString()).join('\n')
        .replaceAll('v25CitePositionsFor251', citeFn[1]);
    source = replaceOnce(source, 'function maskProtected(', helpers + '\nfunction maskProtected(');
    source = editFunction(source, 'v2239ScopedReferenceEdits', (body, header) => {
        const argument = /\((\w+),/.exec(header)[1];
        return replaceOnce(body, header,
            header + 'const besideStray=v251QuoteBesideStrayClosers('+argument+',cfg);if(besideStray.length)return besideStray;');
    });
    source = replaceOnce(source, 'const l=templates(s).nodes;const c=[];',
        's=applyEdits(s,v251PrimaryOpaqueOwners(s).map(range=>({...range,text:save(s.slice(range.start,range.end))})));const l=templates(s).nodes;const c=[];');
    source = editFunction(source, 'v219LegacySyntaxProtected', body => replaceOnce(body,
        'let r=v24SyntaxMaskRanges(e,t),a=v24SyntaxTemplates(r);',
        'let r=v24SyntaxMaskRanges(e,t);const literal=v251LiteralOwners(r);if(literal.length){t.push(...literal);r=v24SyntaxMaskRanges(r,literal)}let a=v24SyntaxTemplates(r);'));
    source = editFunction(source, 'v219MagicWordEdits', body => {
        const syntax = /(?:const |,)(\w+)=v24SyntaxScan\(e\)/.exec(body);
        assert(syntax);
        return replaceOnce(body, 'const push=(t,n,r,a,i)=>{if(',
            'const attributeTokens='+syntax[1]+'.tokens;const push=(t,n,r,a,i)=>{if(attributeTokens.some(token=>token.start<t&&token.end>=n)||');
    });
    source = editFunction(source, 'scanRendererRanges', body => {
        const returned = 'return[...n.values()].sort';
        return replaceOnce(body, returned, 'for(const range of v251CiteBarriers(e))n.set(range.start+":"+range.end,range);'+returned);
    });
    source = editFunction(source, 'v220ExternalSyntax', body => {
        const start = body.indexOf('for(const t of e.matchAll');
        const end = body.indexOf('}for(const t of e.matchAll', start);
        assert(start >= 0 && end > start && body.slice(start, end).includes('v220ExternalPipeDelimiter'));
        return body.slice(0, start) + body.slice(end + 1);
    });
    source = editFunction(source, 'v2217InfoboxLocalizedValue', body => {
        const names = /\[(["'])url\1,(["'])oficial\2\]\.includes\(nameOf\(a\.parts\[0\]\)\)/;
        assert(names.test(body), 'Missing official-link label roles');
        return body.replace(names, "['url'].includes(nameOf(a.parts[0]))");
    });
    source = editFunction(source, 'v2216ReferenceCollectorIsolation', body =>
        replaceOnce(body, 'if(!l.trim()||s.trim()', 'if(/^[ \\t]*[*#;:]+(?:[ \\t]|$)/.test(l)||!l.trim()||s.trim()'));
    source = editFunction(source, 'v222PreviousAuditRepairPlan', body => {
        const guarded = /if\(v2217AnchorRawAudit\((\w+),(\w+)\.text,cfg\)\.length\)return;/;
        assert(guarded.test(body));
        const first = /apply\((["'])category-source\1/;
        assert(first.test(body));
        return body.replace(guarded, (_, before, plan) =>
            'if(v2217AnchorRawAudit('+before+','+plan+'.text,cfg).length||!v251CiteBoundariesPreserved('+before+','+plan+'.text))return;')
            .replace(first, (match) => 'apply("bound-cite-quotes",v251QuotePlan,v251LocalPlanProof.bind(null,v251QuotePlan));apply("official-site-syntax",v251OfficialPlan,v251LocalPlanProof.bind(null,v251OfficialPlan));'+match);
    });
    source = editFunction(source, 'preservationAudit', (body, header) =>
        replaceOnce(body, header, header + 'const citeBoundary=v251CiteBoundariesPreserved(e,t)?[]:[{code:"cite-collector-boundary",severity:"warning",start:-1,message:"Uma fronteira entre listas de referências mudou."}];')
            .replace('return[...', 'return[...citeBoundary,...'));
    return source;
}

function patchFactory(source) {
    source = editFunction(source, 'v222NativeSyntaxPlan', body => {
        const switches = 'while(r=n.exec(o)){if(i.some';
        return replaceOnce(body, switches,
            "const stable=[];if(/__[^_\\s]+__/.test(o)){for(let offset=o.indexOf('<');offset!==-1;){const tag=W(o,offset);if(tag)stable.push(tag);offset=o.indexOf('<',tag?tag.end:offset+1)}for(const node of v222NativeLinkNodes(o))stable.push(node)}while(r=n.exec(o)){if(stable.some(range=>range.start<=r.index&&r.index<range.end)||i.some");
    });
    source = editFunction(source, 'v2221ReferenceRows', body => replaceOnce(body,
        'return o.sort(', "return o.filter(row=>!/^[ \\t]*[*#;:]+(?:[ \\t]|$)/.test(e.slice(e.lastIndexOf('\\n',row.start-1)+1,row.start))).sort("));
    return source;
}

module.exports = { patchCore, patchFactory };
