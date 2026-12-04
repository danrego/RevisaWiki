'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, anchor, replacement) {
    const start = source.indexOf(anchor);
    assert(start >= 0 && source.indexOf(anchor, start + anchor.length) < 0,
        'Expected one layout patch anchor: ' + anchor.slice(0, 100));
    return source.slice(0, start) + replacement + source.slice(start + anchor.length);
}

function beforeBody(source, name, code) {
    const declaration = new RegExp('function\\s*\\*?\\s*' + name + '\\(([^)]*)\\)\\{');
    const match = declaration.exec(source);
    assert(match, 'Missing layout declaration ' + name);
    return replaceOnce(source, match[0], match[0] + code(match[1].split(',').map(value => value.split('=')[0].trim())));
}

function wrap(source, name, signature, body) {
    const anchor = 'function ' + name + '(';
    return replaceOnce(source, anchor, 'function ' + name + signature + '{' + body + '}\nfunction v251Original_' + name + '(');
}

function functions(list) {
    return list.map(fn => fn.toString()).join('\n') + '\n';
}

function v251DraftRedirect(source) {
    if (typeof source !== 'string') return false;
    const lead = source.replace(/^(?:[\uFEFF \t\r\n]+|<!--[\s\S]*?-->|<noinclude[ \t]*>[ \t\r\n]*<\/noinclude[ \t]*>)*/i, '');
    // Preserve both a native redirect and an ambiguous directive near the
    // start. Removing a prefix or adding a banner could change its meaning.
    return /^#(?:REDIRECT|REDIRECIONAMENTO|REDIRECIONAR)(?=[ \t\r\n:\[]|$)/i.test(lead);
}

function v251TalkArchive(options = {}) {
    if (options.namespaceNumber !== 1 && !options.discussionPage) return false;
    return /\/(?:arquivo(?:s|amento)?|archive(?:s)?)(?=$|[\/_ \t0-9])/iu.test(String(options.pageTitle || ''));
}

function v251HeaderBoundary(source, view, outside) {
    // A section begins at physical column one. Masking ensures that a displayed
    // example cannot become a section merely because it resembles wikitext.
    const headings = /^(?:={1,6}(?!=)[^\r\n]*?={1,6}[ \t]*(?=\r?$)|<h[1-6](?=[ \t>]))/gim;
    for (const match of view.matchAll(headings)) {
        if (outside(match.index, match.index + match[0].length)) return match.index;
    }
    return source.length;
}

function v251LayoutSensitiveTail(source) {
    // Category positions become observable when a moved call crosses an
    // unfinished comment or inclusion boundary.
    if (source.lastIndexOf('<!--') > source.lastIndexOf('-->')) return true;
    if (!/<\/?(?:includeonly|noinclude|onlyinclude)\b/i.test(source)) return false;
    const structural = source.replace(/<!--[\s\S]*?-->|<(nowiki|pre|source|syntaxhighlight)\b[^>]*>[\s\S]*?<\/\1[ \t]*>/gi, '');
    const stack = [];
    for (const tag of structural.matchAll(/<\s*(\/?)\s*(includeonly|noinclude|onlyinclude)\b([^<>]*)/gi)) {
        const end = tag.index + tag[0].length;
        const name = tag[2].toLowerCase();
        if (structural[end] !== '>') return true;
        if (tag[3].trimEnd().endsWith('/')) continue;
        if (tag[1]) {
            if (stack.pop() !== name) return true;
        } else stack.push(name);
    }
    return stack.length > 0;
}

function v251CategorySequence(source, view) {
    const categories = new Map();
    const syntax = /\[\[[ \t]*(?:categoria|category|cat)[ \t]*:[ \t]*([^\[\]{}|<>\r\n]+)(?:\|([^\[\]\r\n]*))?\]\]/gi;
    for (const match of view.matchAll(syntax)) {
        const name = match[1].normalize('NFC').replace(/[_\s]+/gu, ' ').trim();
        if (!name) continue;
        const title = name[0].toLocaleUpperCase('pt') + name.slice(1);
        const keys = categories.get(title) || [];
        const separator = match[0].indexOf('|');
        keys.push(separator < 0 ? null : source.slice(match.index + separator + 1, match.index + match[0].length - 2));
        categories.set(title, keys);
    }
    return categories;
}

function v251CategoryMovement(source, candidate, mask) {
    if (source === candidate || !/\[\[[ \t]*(?:categoria|category|cat)[ \t]*:/i.test(source)) return true;
    const before = v251CategorySequence(source, mask(source));
    const after = v251CategorySequence(candidate, mask(candidate));
    if (before.size !== after.size) return false;
    for (const [title, keys] of before) {
        const next = after.get(title);
        if (!next || next.length !== keys.length || keys.some((key, index) => key !== next[index])) return false;
    }
    return true;
}

function v251FooterRuns(source, nodes) {
    if (!/\}\}[ \t]*(?:<!--[^\r\n]*?-->[ \t]*)?\{\{/.test(source)) return [];
    const firstOffset = Math.max(0, source.length - 65536);
    const lines = new Map();
    for (let index = nodes.length - 1; index >= 0; index--) {
        const node = nodes[index];
        if (node.start < firstOffset) break;
        const start = source.lastIndexOf('\n', node.start - 1) + 1;
        const next = source.indexOf('\n', node.start);
        const end = next < 0 ? source.length : next;
        if (node.end > end) continue;
        const group = lines.get(start) || { start, end, nodes: [] };
        group.nodes.unshift(node);
        lines.set(start, group);
    }
    const runs = [];
    let boundary = source.length;
    while (boundary > firstOffset) {
        const end = source[boundary - 1] === '\n' ? boundary - 1 : boundary;
        const start = source.lastIndexOf('\n', end - 1) + 1;
        const line = source.slice(start, end);
        boundary = start;
        if (!line.trim() || /^\s*\[\[(?:categoria|category|cat|[a-z-]{2,15}):[^\r\n]*\]\]\s*$/i.test(line)) continue;
        const group = lines.get(start);
        if (!group) break;
        let cursor = start;
        let residue = '';
        for (const node of group.nodes) {
            residue += source.slice(cursor, node.start);
            cursor = node.end;
        }
        residue += source.slice(cursor, end);
        if (residue.replace(/<!--[\s\S]*?-->/g, '').trim()) break;
        if (group.nodes.length > 1) runs.push({ ...group, comment: residue.includes('<!--') });
    }
    return runs;
}

function v251NativeAuthorityAlias(header) {
    const title = String(header || '').replace(/^(?:predefinição|template)\s*:\s*/i, '')
        .replace(/[\t _]+/g, ' ').normalize('NFC').trim().toLocaleLowerCase('pt');
    return ['controle de autoridades', 'controle de autoria', 'bases de dados taxonómicos',
        'bases de dados taxonômicos', 'bd taxonômicos', 'taxabar', 'taxanavcaixa', 'bdtaxa', 'taxónbar'].includes(title);
}

function v251KnownFooterRole(raw) {
    const key = parsedTemplate(raw)?.name?.replace(/^(?:predefinição|template)\s*:\s*/i, '');
    if (v251NativeAuthorityAlias(key)) return 'authority';
    // These calls are valid markers in the footer, but cannot move with the
    // normal navigation group or acquire authority/sort semantics.
    if (['artigo bom', 'artigo destacado'].includes(key) && /^\{\{[^{}|]+\}\}$/.test(raw)) return 'quality';
    if (['coord', 'coordenadas'].includes(key) && /\|[ \t]*display[ \t]*=[ \t]*(?:title|inline,title|title,inline)[ \t]*(?=[|}])/i.test(raw))
        return 'coord';
    return null;
}

function v251LeadHeadingUnsafe(view, firstEnd, heading) {
    if (/\{\{[ \t]*(?:(?:predefinição|template)[ \t]*:[ \t]*)?(?:ligação (?:para |de )?seção|slink|section link)\b/iu.test(view)) return true;
    const following = view.slice(firstEnd);
    const second = /^(={1,6})(?!=)[^\r\n]*?\1[ \t]*(?=\r?$)|^[ \t]*<h([1-6])(?=[ \t>])/gim;
    for (const match of following.matchAll(second)) {
        if ((match[1]?.length ?? Number(match[2])) > 2) return true;
        break;
    }
    const canonical = value => value.trim().replace(/[ _]+/g, ' ').normalize('NFC');
    const original = canonical(heading);
    for (const match of following.matchAll(/^(={1,6})(?!=)[ \t]*([^=\r\n]+?)[ \t]*\1[ \t]*(?=\r?$)/gm)) {
        if (canonical(match[2]) === original) return true;
    }
    return false;
}

function v251HeadingRows(source, context, outside) {
    const rows = [];
    const marker = /^(={2,6})(?!=)([^=\r\n]+?)\1[ \t]*(?=\r?$)/gm;
    for (const match of source.matchAll(marker)) {
        const start = match.index;
        const end = start + match[0].length;
        const label = match[2].trim();
        if (!label || !/[\p{L}\p{N}]/u.test(label) || /[<>{}\uE000-\uF8FF]|&(?:#|[a-z])/i.test(label) ||
            context.view.slice(start, end) !== match[0] || !outside(context, start, end)) continue;
        // Only one balanced internal link or one italic pair may leave this
        // grammar. Reusing their bytes retains the display and destination.
        const literal = label
            .replace(/\[\[[^\[\]{}<>|#\r\n]+(?:#[^\[\]{}<>|\r\n]+)?(?:\|[^\[\]{}<>|\r\n]+)?\]\]/g, 'link')
            .replace(/(?<!')''[^'\r\n]+''(?!')/g, 'italic');
        if (/[\[\]|]|''/.test(literal)) continue;
        rows.push({ start, end, label, marks: match[1], raw: match[0] });
    }
    return rows;
}

function v251HeadingGaps(source, context, outside, existing) {
    if (!/^={2,6}[^=\r\n]/m.test(source) || /\r(?!\n)/.test(source) ||
        source.includes('\r\n') && /(^|[^\r])\n/.test(source)) return [];
    const nl = source.includes('\r\n') ? '\r\n' : '\n';
    const insertions = new Map();
    const sentence = raw => !!raw.trim() && /^[^ \t<>]/.test(raw);
    const add = (start, end) => {
        if (!outside(context, start, end) || existing.some(edit => edit.start < end && start < edit.end)) return;
        insertions.set(start, { start, end, text: nl.repeat(2), kind: 'v251-section-gap', count: 1 });
    };
    for (const heading of v251HeadingRows(source, context, outside)) {
        const before = heading.start - nl.length;
        const after = heading.end + nl.length;
        if (before >= 0 && source.startsWith(nl, before)) {
            const previous = source.lastIndexOf('\n', before - 1) + 1;
            if (sentence(source.slice(previous, before))) add(before, heading.start);
        }
        if (source.startsWith(nl, heading.end) && after < source.length) {
            const end = source.indexOf('\n', after);
            if (sentence(source.slice(after, end < 0 ? source.length : end))) add(heading.end, after);
        }
    }
    return [...insertions.values()];
}

function v251SeparatorLines(source, context, outside) {
    const edits = [];
    for (const match of source.matchAll(/^(?:[ \t]*)(?:&nbsp;|\u00A0)[ \t]*(?=\r?$)/gim)) {
        const start = match.index;
        const end = start + match[0].length;
        if (context.view.slice(start, end) !== match[0] || !outside(context, start, end)) continue;
        const previous = start - 1;
        const next = source.indexOf('\n', end);
        if (previous < 1 || next < 0 || next + 1 >= source.length) continue;
        const a = source.slice(source.lastIndexOf('\n', previous - 1) + 1, previous).replace(/\r$/, '');
        const b = source.slice(next + 1, source.indexOf('\n', next + 1) < 0 ? source.length : source.indexOf('\n', next + 1));
        if (!/^(?:[=*#;:]|\p{L})/u.test(a) || !/^(?:[=*#;:]|\p{L})/u.test(b)) continue;
        if (/^[*#;:]/.test(a) && /^[*#;:]/.test(b)) continue;
        edits.push({ start, end, text: '', kind: 'v251-blank-separator-entity', count: 1 });
    }
    return edits;
}

function patchFactory(source) {
    const helpers = functions([
        v251DraftRedirect, v251TalkArchive, v251HeaderBoundary, v251LayoutSensitiveTail, v251CategorySequence,
        v251CategoryMovement, v251FooterRuns, v251NativeAuthorityAlias, v251HeadingRows, v251HeadingGaps, v251SeparatorLines
    ]);
    const anchor = 'function v2221LayoutFooterEdits(';
    source = replaceOnce(source, anchor, helpers + `
        let v251MostRecentTalk = null;
        function v251FactoryHeaderBoundary(source) {
            if (v251MostRecentTalk?.source === source) return v251MostRecentTalk.boundary;
            const context = v2221LayoutContext(source);
            const boundary = v251HeaderBoundary(source,context.view,(start,end) => v2221LayoutOutside(context,start,end));
            v251MostRecentTalk = {source,boundary};
            return boundary;
        }
    ` + anchor);
    source = beforeBody(source, 'v2221LayoutValidPortugueseAuthority', ([header]) => `
        if (v251NativeAuthorityAlias(${header})) return true;
    `);
    source = wrap(source, 'v2221LayoutPortalPresence', '(source)', `
        const presence = v251Original_v2221LayoutPortalPresence(source);
        if (presence.any.length || !/\\{\\{[ \\t]*(?:Navboxes|Bloco de navega(?:ç|c)(?:ã|a)o)[ \\t]*\\|/i.test(source)) return presence;
        const context = v2221LayoutContext(source);
        for (const node of context.nodes) {
            const raw = source.slice(node.start,node.end);
            if (!v2221LayoutNamed(raw,['Navboxes','Bloco de navegação']) || !v2221LayoutOutside(context,node.start,node.end)) continue;
            const field = v2221LayoutFields(raw)?.fields.find(item=>item.key.toLocaleLowerCase('pt')==='lista');
            if (!field) continue;
            const nested = v2221LayoutContext(field.value);
            const owner = nested.view;
            for (const item of nested.nodes) {
                const raw = field.value.slice(item.start,item.end);
                if (v2221LayoutNamed(raw,['Portal3','Portal2','Portal','Barra de portal','Portal bar']) &&
                    v2221LayoutOutside(nested,item.start,item.end) &&
                    /^[ \\t]*$/.test(owner.slice(owner.lastIndexOf('\\n',item.start-1)+1,item.start))) {
                    // Only a proven direct member of the rendered list is an
                    // active portal. Do not offer another loose transclusion.
                    presence.any.push({ nestedFooterPortal:true });
                    return presence;
                }
            }
        }
        return presence;
    `);
    source = beforeBody(source, 'v222InferencePortalEdits', ([source]) => `
        if (/\\{\\{[ \\t]*(?:Navboxes|Bloco de navega(?:ç|c)(?:ã|a)o)[ \\t]*\\|/i.test(${source}) &&
            v2221LayoutPortalPresence(${source}).any.some(portal=>portal.nestedFooterPortal)) return [];
    `);
    source = wrap(source, 'v2221LayoutFooterEdits', '(source, options={})', `
        if (v251LayoutSensitiveTail(source) || v251UnsafeFooterRun(source, options)) return [];
        const edits = v251Original_v2221LayoutFooterEdits(source, options);
        return !edits.length || v251CategoryMovement(source, t(source, edits), s => v2221LayoutContext(s).view) ? edits : [];
    `);
    source = wrap(source, 'v2222LayoutStubEdits', '(source, options={})', `
        return v251UnsafeFooterRun(source, options) ? [] : v251Original_v2222LayoutStubEdits(source, options);
    `);
    source = replaceOnce(source, 'function v251Original_v2221LayoutFooterEdits(', `
        function v251UnsafeFooterRun(source, options) {
            if (!/\\}\\}[ \\t]*(?:<!--[^\\r\\n]*?-->[ \\t]*)?\\{\\{/.test(source)) return false;
            const context = v2221LayoutContext(source);
            return v251FooterRuns(source, context.nodes).some(run => run.comment || run.nodes.some(node => {
                if (!v2221LayoutOutside(context, node.start, node.end)) return true;
                const raw = source.slice(node.start, node.end);
                if (raw.includes('<!--')) return true;
                return !['navbox', 'stub', 'authority', 'taxonbar', 'portal', 'sort', 'coord'].includes(v2221LayoutFooterKind(raw, options));
            }));
        }
        function v251Original_v2221LayoutFooterEdits(`);
    source = beforeBody(source, 'v2221LayoutTalkEdits', ([source, options]) => `
        if (v251DraftRedirect(${source}) || v251TalkArchive(${options})) return [];
        const v251TopicBoundary = v251FactoryHeaderBoundary(${source});
    `);
    // The original is source-bound. Restrict candidates, not the returned
    // source or the information later proof passes compare.
    const talk = /function v2221LayoutTalkEdits\([^]*?(?=function v2221LayoutSubplan\()/;
    const talkMatch = talk.exec(source);
    assert(talkMatch, 'Missing first discussion stage');
    source = replaceOnce(source, talkMatch[0], talkMatch[0].replace(/\.nodes\.filter\(([\w$]+)=>v2221LayoutLoose\(/,
        '.nodes.filter($1=>$1.start<v251TopicBoundary&&v2221LayoutLoose('));
    source = beforeBody(source, 'v2222TalkArticleHeaderEdits', ([source, options]) => `
        if (v251DraftRedirect(${source}) || v251TalkArchive(${options})) return [];
    `);
    source = wrap(source, 'v2222TalkLoose', '(source,node)', `
        return node.start < v251FactoryHeaderBoundary(source) && v251Original_v2222TalkLoose(source,node);
    `);
    source = wrap(source, 'v2221LayoutWhitespaceEdits', '(source,options={})', `
        const edits = v251Original_v2221LayoutWhitespaceEdits(source,options);
        if (options.automaticProseGaps === false || options.markup === false || options.headings === false ||
            options.discussionPage || options.sectionOnly || options.namespaceNumber % 2 === 1 || v251DraftRedirect(source)) return edits;
        const context = v2221LayoutContext(source);
        if (!/^={2,6}[^=\\r\\n]|^[ \\t]*(?:&nbsp;|\\u00A0)[ \\t]*$/im.test(source)) return edits;
        return edits.concat(v251HeadingGaps(source,context,v2221LayoutOutside,edits),
            v251SeparatorLines(source,context,v2221LayoutOutside).filter(candidate =>
                !edits.some(edit => edit.start < candidate.end && candidate.start < edit.end)));
    `);
    source = wrap(source, 'v2222LayoutHeadingEdits', '(source,options={})', `
        const edits = v251Original_v2222LayoutHeadingEdits(source,options);
        if (options.headings === false || options.markup === false || !/^={2,6}[^=\\r\\n]/m.test(source)) return edits;
        const context = v2221LayoutContext(source);
        return edits.concat(v251HeadingRows(source,context,v2221LayoutOutside).filter(row =>
            /\\[\\[|''/.test(row.label) && row.raw !== row.marks + ' ' + row.label + ' ' + row.marks &&
            !edits.some(edit => edit.start < row.end && row.start < edit.end)).map(row =>
            ({start:row.start,end:row.end,text:row.marks+' '+row.label+' '+row.marks,
                kind:'v251-literal-heading-padding',count:1})));
    `);
    return source;
}

function patchCore(source) {
    const helpers = functions([
        v251DraftRedirect, v251TalkArchive, v251HeaderBoundary, v251LayoutSensitiveTail,
        v251CategorySequence, v251CategoryMovement, v251FooterRuns, v251NativeAuthorityAlias, v251KnownFooterRole, v251LeadHeadingUnsafe
    ]);
    source = replaceOnce(source, 'function v2216LayoutMetadata(', helpers + 'function v2216LayoutMetadata(');
    source = wrap(source, 'v2216LayoutMetadata', '(source,options={})', `
        if (v251LayoutSensitiveTail(source)) return [];
        const edits = v251Original_v2216LayoutMetadata(source,options);
        return !edits.length || v251CategoryMovement(source,v24SyntaxApply(source,edits),scanProtectedView) ? edits : [];
    `);
    source = beforeBody(source, 'footerRole', ([raw]) => `
        const confirmed = v251KnownFooterRole(${raw});
        if (confirmed) return confirmed;
    `);
    source = wrap(source, 'footerCandidates', '(source)', `
        const names = v251Original_footerCandidates(source);
        if (!/\\}\\}[ \\t]*\\{\\{/.test(source)) return names;
        const view = scanProtectedView(source);
        for (const run of v251FooterRuns(source,topNodes(view))) {
            if (run.comment) continue;
            const group = [];
            for (const node of run.nodes) {
                const raw = source.slice(node.start,node.end);
                const name = parsedTemplate(raw)?.parts[0]?.trim().replace(/^(?:Predefinição|Template)\\s*:\\s*/i,'');
                if (!name || /[{}<>#:\\uE000]/.test(name) || raw.includes('<!--') || !v2217SourceOrdinary(view,node.start)) {
                    group.length = 0;
                    break;
                }
                if (!footerRole(raw)) group.push(name);
            }
            if (new Set(names.concat(group)).size<=40) names.push(...group);
        }
        return [...new Set(names)];
    `);
    source = wrap(source, 'v2217SourceTemplateLines', '(source,options={})', `
        const edits = v251Original_v2217SourceTemplateLines(source,options);
        if (!edits.length || !/\\}\\}[ \\t]*(?:<!--[^\\r\\n]*?-->[ \\t]*)?\\{\\{/.test(source)) return edits;
        const view = v2217SourceView(source);
        const guarded = v251FooterRuns(source,topNodes(view)).filter(run => run.comment ||
            run.nodes.some(node => !footerRole(source.slice(node.start,node.end),options.footerProfiles)));
        return edits.filter(edit => !guarded.some(run => run.start <= edit.start && edit.end <= run.end));
    `);
    source = replaceOnce(source, 'function v2216TalkNodes(', `
        let v251MostRecentCoreTalk = null;
        function v251CoreHeaderBoundary(source) {
            if (v251MostRecentCoreTalk?.source === source) return v251MostRecentCoreTalk.boundary;
            const view = scanProtectedView(source);
            const boundary = v251HeaderBoundary(source,view,start => {
                const state = v24SyntaxContext(view,start);
                return !state.templates.length && !state.html.length && !state.tables.length && !state.links.length && !state.external.length;
            });
            v251MostRecentCoreTalk = {source,boundary};
            return boundary;
        }
    function v2216TalkNodes(`);
    source = beforeBody(source, 'v2216TalkNodes', ([source]) => `
        if (v251DraftRedirect(${source})) return [];
        const v251TopicBoundary = v251CoreHeaderBoundary(${source});
    `);
    const talkNodes = /function v2216TalkNodes\([^]*?(?=function v2216TalkRemoval\()/;
    const talkMatch = talkNodes.exec(source);
    assert(talkMatch, 'Missing core discussion node reader');
    source = replaceOnce(source, talkMatch[0], talkMatch[0].replace(/for\(const ([\w$]+) of topNodes\(([^)]+)\)\)\{/,
        'for(const $1 of topNodes($2)){if($1.start>=v251TopicBoundary)break;'));
    source = beforeBody(source, 'v2215PdPlan', ([source]) => `
        const v251PDBoundary = v251CoreHeaderBoundary(${source});
    `);
    const pdRange = /function v2215PdPlan\([^]*?(?=function v2215PdProof\()/;
    const pd = pdRange.exec(source);
    assert(pd, 'Missing early PD stage');
    const pdLoop = /for\(const ([\w$]+) of ([\w$]+)\)\{/;
    const pdMatch = pdLoop.exec(pd[0]);
    assert(pdMatch, 'Missing early PD node loop');
    source = replaceOnce(source,pd[0],pd[0].replace(pdLoop,'for(const $1 of $2){if($1.start>=v251PDBoundary)break;'));
    source = beforeBody(source, 'v2216TalkScope', ([source, options]) => `
        if (v251DraftRedirect(${source}) || v251TalkArchive(${options})) return false;
    `);
    source = beforeBody(source, 'v241UncachedcalculationSteps', ([job]) => `
        if (${job}.kind==='adjust' && (v251DraftRedirect(${job}.source) || v251TalkArchive(${job}.options)))
            return v2214PreservedResult(${job});
    `);
    source = beforeBody(source, 'portalIdentity', ([value]) => `
        if (norm(${value}) === 'biografia') return 'biografias';
    `);
    const succession = /function v2217SuccessionBlocks\([^]*?(?=function footerTokens\()/;
    const successionMatch = succession.exec(source);
    assert(successionMatch, 'Missing succession footer owner reader');
    source = replaceOnce(source,successionMatch[0],replaceOnce(successionMatch[0],'(?:Fim|S-end)','(?:Fim|S-end|Termina caixa)'));
    source = wrap(source, 'v2217PortalPlan', '(source,options={})', `
        if (typeof source === 'string' && options.namespaceNumber === 0 && !options.sectionOnly &&
            !options.pageRedirect && !options.pageDisambiguation && !options.discussionPage &&
            options.portals !== false && options.biographyPortal !== false &&
            options.automaticBiographyPortals !== false && options.endMatter !== false &&
            /^\\{\\{[ \\t]*Biografias[ \\t]*\\}\\}[ \\t]*(?=\\r?$)/mi.test(source) &&
            biographyDetection(source,options) && v23TitlePortalAlias(source,options,'Biografias')) {
            const tail = footerTokens(source,options.footerProfiles);
            const owners = tail.tokens.filter(token => /^\\{\\{[ \\t]*Biografias[ \\t]*\\}\\}$/i.test(token.raw));
            if (owners.length === 1 && !tail.tokens.some(token => !token.role && token !== owners[0])) {
                const owner = owners[0];
                const view = scanProtectedView(source);
                const portals = templates(view).nodes.filter(node => {
                    const raw = source.slice(node.start,node.end);
                    const name = parsedTemplate(raw)?.name;
                    return ['portal3','portal2','portal','barra de portal','portal bar'].includes(name);
                });
                const already = portals.some(node => {
                    const slots = biographyPortalSlots(source.slice(node.start,node.end));
                    return node.depth === 0 && !slots.unsafe && [...slots.slots.values()].some(slot =>
                        portalIdentity(slot.value) === 'biografias');
                });
                if (!portals.length || already) {
                    const edit = {start:owner.start,end:owner.end,text:already?'':'{{Portal3|Biografias}}',
                        count:1,ruleId:'v2217ConfirmedPortals',proof:{nativeLegacyBiographyPanel:true}};
                    return {source,sourceHash:v24SyntaxHash(source),text:v24SyntaxApply(source,[edit]),
                        edits:[edit],candidates:['Biografias']};
                }
            }
        }
        return v251Original_v2217PortalPlan(source,options);
    `);
    source = beforeBody(source, 'v25LeadHeadingPlan', ([source, options]) => `
        if (typeof ${source} === 'string' && ${options}.headings !== false) {
            const v251Lead = /^[ \\t]*==[ \\t]*([^=\\r\\n]+?)[ \\t]*==[ \\t]*(?:\\r?\\n|$)/m.exec(${source});
            if (v251Lead && [v25LeadTitle(${options}.pageTitle),'Introdução'].includes(v25LeadTitle(v251Lead[1])) &&
                v251LeadHeadingUnsafe(scanProtectedView(${source}),v251Lead.index+v251Lead[0].length,v251Lead[1]))
                return {source:${source},text:${source},edits:[]};
        }
    `);
    const listFunction = /function v2217StructureSpacingEdits\([^]*?(?=function v2217StructurePlan\()/;
    const listMatch = listFunction.exec(source);
    assert(listMatch, 'Missing list spacing stage');
    let list = listMatch[0];
    list = replaceOnce(list,'|^\\*+[^\\s*]', '|^[*#:;]+[^\\s*#:;]');
    list = replaceOnce(list,'/^\\*+(?=[^\\s*\\r\\n])/gm', '/^[*#:;]+(?=[^\\s*#:;\\r\\n])/gm');
    source = replaceOnce(source,listMatch[0],list);
    return source;
}

module.exports = { patchCore, patchFactory };
