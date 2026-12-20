'use strict';

const assert = require('node:assert/strict');

function v27CanWriteWaybackStamp(entry, capture) {
    if (!entry.call || entry.tweet || entry.legacyVcite || entry.chapter.value || entry.alternate || entry.target?.fragment ||
        entry.original.fields.length !== 1 || entry.original.value.includes('#') || entry.compact.fields.length > 1 ||
        entry.extraArchive.value || entry.extraDate.value || !capture?.complete ||
        capture.provider !== 'wayback' || capture.mode || capture.fragment) return false;
    const literal = /^https?:\/\/web\.archive\.org\/web\/(\d{14})\/(https?:\/\/[^\s<>\[\]{}|]+)$/u
        .exec(capture.literal);
    return !!literal && literal[1] === capture.stamp && literal[2] === entry.original.value &&
        v223ValidCapture(capture, entry) &&
        v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'wayb', entry.reader);
}

function v27CanCompactStoredWayback(entry, capture) {
    return entry.call && entry.scope !== 'archive-template' && !entry.marker && !entry.adjacent && !entry.compact.value &&
        entry.archived.fields?.length === 1 && entry.archiveDate.fields?.length === 1 &&
        !/\p{Lu}/u.test(entry.archiveDate.value) &&
        entry.archived.value === capture?.literal && entry.archiveDay === capture?.date &&
        v27CanWriteWaybackStamp(entry, capture);
}

function v27CompactStoredWayback(entry, capture) {
    if (!v27CanCompactStoredWayback(entry, capture)) return null;
    const writer = v223Writer(entry.call);
    if (entry.compact.field) {
        if (!writer.set(entry.compact, 'wayb', capture.stamp)) return null;
        writer.remove(entry.archived);
    } else if (!writer.set(entry.archived, 'wayb', capture.stamp, true)) return null;
    writer.remove(entry.archiveDate);
    const {text, count} = writer.finish();
    return count && text.length < entry.raw.length ?
        {text, end:entry.end, url:v223Playback(capture,entry.target)} : null;
}

function v27LegacyVciteArchive(call) {
    if (!/^vcite (?:web|news|journal)$/.test(call.head)) return false;
    // These three ptwiki templates render the English archive fields directly.
    // Their field names are case-sensitive and they do not expand wayb.
    const known = new Set(['url','title','archiveurl','archivedate']);
    if (call.fields.some(field => {
        const key = field.key.toLowerCase();
        return known.has(key) ? key !== field.key :
            /^(?:wayb(?:ack)?|(?:arquivo|archive)[-_]?(?:url|data|date)|(?:url|data)[-_]?arquivo|(?:chapter|home)[-_]?url|trans_title|pmc)$/.test(key);
    })) return false;
    return ['url','title'].every(key => v223Field(call,[key]).value);
}

function v27WriteLegacyVciteArchive(entry, capture, url) {
    if (!capture || !url || entry.capture || entry.adjacent || entry.archived.value ||
        entry.archiveDate.value && entry.archiveDay !== capture.date) return null;
    const writer = v223Writer(entry.call);
    if (!writer.set(entry.archived,'archiveurl',url) ||
        !writer.set(entry.archiveDate,'archivedate',entry.archiveDate.value || capture.date)) return null;
    const {text,count} = writer.finish();
    return count ? {text,end:entry.end,url} : null;
}

async function v27WaybackExactSourceFallback(capture,task,request,download,recovery) {
    const {entry}=task;
    if (capture.mode||capture.fragment||entry.target.fragment||request.exact||entry.archiveDay||
        entry.capture||entry.marker||entry.archived?.value||entry.compact?.value||
        capture.original.href===entry.target.href) return null;
    const original=new URL(entry.target.href), alternate=new URL(capture.original.href);
    if (original.port!==alternate.port||original.pathname!==alternate.pathname||original.search!==alternate.search||
        original.hostname.replace(/^www\./,'')!==alternate.hostname.replace(/^www\./,'')) return null;
    const pathDate=/\/(\d{4})\/(\d{2})\/(\d{2})(?=\/)/u.exec(original.pathname);
    const pathStamp=pathDate && pathDate.slice(1).join('')+'120000';
    const publication=entry.publication||(pathStamp&&v223Stamp(pathStamp));
    const referenceDay=entry.accessDay||entry.lookupDay||capture.date;
    const earlier=new Date(referenceDay+'T12:00:00Z');
    earlier.setUTCFullYear(earlier.getUTCFullYear()-2);
    const earlyDay=earlier.toISOString().slice(0,10);
    const soon=publication&&new Date(Date.parse(publication+'T12:00:00Z')+90*86400000).toISOString().slice(0,10);
    // Availability permits reads from a wiki page. The dated requests still
    // require a complete, HTTP 200 capture of the original resource.
    const dates=publication?[publication,soon]:[earlyDay,'1996-01-01'];
    const address=new URL(request.query);
    const requestedStamp=address.searchParams.get('timestamp');
    for (const day of new Set(dates)) {
        const stamp=day.replace(/-/g,'')+'120000';
        if (stamp===requestedStamp||!v223Stamp(stamp)) continue;
        address.searchParams.set('timestamp',stamp);
        const evidence=await download(address.href,'json',recovery);
        if (evidence.cancelled||evidence.deferred) return evidence;
        if (evidence.json?.error) continue;
        const match=v223WaybackCapture(evidence.json);
        if (match&&!match.mode&&!match.fragment&&v223ProofOfCapture(match,task,request)) return {capture:match};
    }
    return null;
}

function v27ArchiveVisibleNamedCitation(source, node, ref, context) {
    if (!ref?.valid || !ref.close || ref.typo || ref.container || ref.group ||
        node.depth !== 0 || node.size && node.size !== 2 || node.end-node.start > 8192 ||
        Object.keys(ref.attrs).length !== 1 ||
        !/^[\p{L}\p{M}\d][\p{L}\p{M}\d ._:-]{0,115}$/u.test(ref.attrs.name ?? '') ||
        ref.body.trim() !== source.slice(node.start,node.end) ||
        context.protected.some(range => range.start < node.end && node.start < range.end)) return false;
    // Archive fields do not rename the binding. Reuse the exact, already
    // validated definition, and do not infer owners inside other constructs.
    const scope = Ai(context.view,node.start);
    return !!scope && scope.html.length === 1 &&
        scope.html[0].name === 'ref' && scope.html[0].start === ref.start &&
        ['templates','tables','links','external'].every(key => !scope[key].length);
}

function v27ArchiveLiteralCitationBody(source, node, ref, context) {
    if (!ref?.close || ref.typo || ref.container || ref.group ||
        node.size && node.size !== 2 || node.end - node.start > 8192) return false;
    const opening = source.slice(ref.start, node.start);
    return /^<ref(?:[ \t]+name[ \t]*=[ \t]*(?:"[\p{L}\p{M}\d ._:-]+"|'[\p{L}\p{M}\d ._:-]+'|[\w.:-]+))?[ \t]*>[ \t]*$/iu.test(opening) &&
        /^[ \t]*<\/ref[ \t]*>$/i.test(source.slice(node.end,ref.end)) &&
        context.view.slice(ref.start,ref.end)===source.slice(ref.start,ref.end);
}

function v27ArchiveTableCitationOwner(source, node, ref, context, cache, readers) {
    if (!ref?.valid || node.depth !== 0 || !v27ArchiveLiteralCitationBody(source,node,ref,context)) return false;
    const start = source.lastIndexOf('\n',ref.start - 1) + 1;
    const newline = source.indexOf('\n',ref.end);
    const end = newline === -1 ? source.length : newline;
    const line = source.slice(start,end);
    if (!/^[ \t]*[!|](?![+}])/u.test(line) || line.length > 12000) return false;
    cache.tables ??= readers.v272LiteralTables(source,true).tables;
    const table = cache.tables.find(table => table.openEnd <= start && end < table.closeStart);
    if (!table || table.nested || !table.attrs.valid ||
        !table.attrs.attrs.some(attr => attr.key === 'class' && /\bwikitable\b/i.test(attr.value ?? '')) ||
        table.attrs.attrs.some(attr => attr.key === 'role' && /^(?:presentation|none)$/i.test(attr.value ?? '')) ||
        cache.tables.some(other => other !== table && other.start <= start && end < other.closeStart)) return false;
    const marker = /^[ \t]*(?:!!?|\|\|?)(?![!|+}])/u.exec(line);
    if (!marker) return false;
    const prefix = source.slice(start+marker[0].length,ref.start);
    const separator = prefix.lastIndexOf('|');
    const label = prefix.slice(separator+1).replace(/<br[ \t]*\/?>/gi,' ');
    if (!/^[\p{L}\p{M}\p{N} .,:;()–—-]*$/u.test(label) ||
        separator >= 0 && !readers.tableAttrs(prefix.slice(0,separator),start+marker[0].length).valid ||
        !/^[ \t]*\r?$/u.test(source.slice(ref.end,end))) return false;
    const scope = readers.v219IndexedSyntaxContext(line,node.start-start);
    if (!scope || scope.html.length !== 1 || scope.html[0].name !== 'ref' ||
        scope.html[0].start !== ref.start-start ||
        scope.templates.length || scope.tables.length || scope.links.length || scope.external.length) return false;
    // A literal table is eligible. A table used as another template's
    // parameter and a citation inside a computed cell stay outside this path.
    return !context.nodes.some(parent => parent.start < ref.start && ref.end <= parent.end);
}

function v27ArchiveReferenceAttributeQuotes(source, node, ref, context, cache, readers) {
    if (!ref?.valid || node.depth || !v27ArchiveLiteralCitationBody(source,node,ref,context)) return false;
    const overlapping = context.protected.filter(range => range.start < node.end && node.start < range.end);
    if (!overlapping.length || overlapping.some(range => range.kind !== undefined)) return false;
    if (!cache.referenceAttributeQuotes) {
        cache.referenceAttributeQuotes = new Set();
        cache.visibleReferenceView ??= readers.v219NativeReferenceObserver(source,true).view;
        v27ArchiveStructuralQuoteSites(source,cache.visibleReferenceView,cache.referenceAttributeQuotes,readers);
        const completeNames=new Set();
        const reused=[];
        for (const site of context.refs) {
            const opening = source.slice(site.start,site.openEnd??site.end);
            const name=/^<ref[ \t]+name[ \t]*=[ \t]*"([^"{}<>\[\]|&\r\n]+)"[ \t]*(\/?)>$/iu.exec(opening);
            if (!context.view.startsWith(opening,site.start)) continue;
            if (site.body?.includes('"')&&site.body.length<=8192&&
                /^(?:<ref[ \t]*>|<ref[ \t]+name[ \t]*=)/iu.test(opening)&&
                /<\/ref[ \t]*>$/iu.test(site.raw)) {
                const raw=site.body.trim();
                const cite=v223ArchiveCitation(raw);
                if (cite?.call&&cite.target) {
                    const bodyStart=site.openEnd+site.body.indexOf(raw);
                    for (const field of cite.call.fields) {
                        if (!/^(?:t[íi]tulo|title|cap[íi]tulo|chapter|cita[çc][ãa]o|quote)$/iu.test(field.key)||
                            !field.value.includes('"')||/[{}<>\[\]|\r\n]/u.test(field.value)) continue;
                        for (const item of field.value.matchAll(/"/g))
                            cache.referenceAttributeQuotes.add(bodyStart+field.valueStart+item.index);
                    }
                }
            }
            if (!name) continue;
            if (name[2]&&site.body===null) {
                reused.push({name:name[1],start:site.start+opening.indexOf('"'),end:site.start+opening.lastIndexOf('"')});
                continue;
            }
            if (name[2]||!/<\/ref[ \t]*>$/iu.test(site.raw)) continue;
            completeNames.add(name[1]);
            cache.referenceAttributeQuotes.add(site.start+opening.indexOf('"'));
            cache.referenceAttributeQuotes.add(site.start+opening.lastIndexOf('"'));
        }
        for (const {name,start,end} of reused) if (completeNames.has(name)) {
            cache.referenceAttributeQuotes.add(start);
            cache.referenceAttributeQuotes.add(end);
        }
    }
    const structured=cache.referenceAttributeQuotes;
    const proven=overlapping.every(range=>structured.has(range.start)&&structured.has(range.end-1));
    if (!proven) {
        // Re-pair straight quotes after ignoring marks with independently
        // confirmed structural owners. Authored prose quotes still apply.
        if (overlapping.length!==1) return false;
        const [range]=overlapping;
        if (source[range.start]!=='"'||source[range.end-1]!=='"'||
            !structured.has(range.start)&&!structured.has(range.end-1)) return false;
        cache.projectedArchiveQuotes??=v27ArchiveProseQuoteRanges(source,structured);
        if (cache.projectedArchiveQuotes.some(quote=>quote.start<node.end&&node.start<quote.end)) return false;
    }
    cache.visibleReferenceView ??= readers.v219NativeReferenceObserver(source,true).view;
    const scope = readers.v219IndexedSyntaxContext(cache.visibleReferenceView,node.start);
    return !!scope && scope.html.length === 1 && scope.html[0].name === 'ref' &&
        scope.html[0].start === ref.start && ['templates','tables','links','external'].every(key => !scope[key].length);
}

function v27ArchiveTitleQuoteBoundary(source, node, ref, context, cache, readers) {
    if (!source.includes('″') || !ref?.valid || node.depth ||
        !v27ArchiveLiteralCitationBody(source,node,ref,context)) return false;
    const scope=readers.v219IndexedSyntaxContext(context.view,node.start);
    if (!scope || scope.html.length!==1 || scope.html[0].start!==ref.start ||
        scope.html[0].name!=='ref' || ['templates','links','tables','external'].some(key=>scope[key].length)) return false;
    if (!Object.hasOwn(cache,'archiveTitleQuoteBoundary')) {
        const native=readers.v219NativeReferenceObserver(source,true);
        const edits=[];
        for (const site of native.refs) {
            if (!site.valid || site.typo || site.container || site.group || !site.body?.includes('″') || site.body.length>8192) continue;
            const raw=site.body.trim();
            const start=site.start+site.raw.length+site.body.indexOf(raw);
            const end=start+raw.length;
            if (context.view.slice(site.start,site.end)!==source.slice(site.start,site.end) ||
                !/^<ref(?:[ \t]+name="[\p{L}\p{M}\d ._:-]+")?[ \t]*>$/iu.test(site.raw) ||
                !/^[ \t]*<\/ref>$/u.test(source.slice(end,site.end))) continue;
            const owner=readers.v219IndexedSyntaxContext(context.view,start);
            if (!owner || owner.html.length!==1 || owner.html[0].start!==site.start ||
                ['templates','links','tables','external'].some(key=>owner[key].length)) continue;
            const call=v223ArchiveCitation(raw)?.call;
            const fields=call?.fields.filter(field=>/^(?:t[íi]tulo|title)$/iu.test(field.key));
            if (fields?.length!==1) continue;
            const field=fields[0];
            const pair=/^[^“”″"<>{}|\[\]\r\n]*“([^“”″"<>{}|\[\]\r\n]{8,280})″[ \t]*$/u.exec(field.value);
            if (!pair || !/\p{L}/u.test(pair[1])) continue;
            const at=start+field.valueStart+field.value.indexOf('“');
            edits.push({start:at,end:at+1,text:' '});
        }
        cache.archiveTitleQuoteBoundary=edits.length?{
            sites:new Set(edits.map(edit=>edit.start)),
            protected:readers.v2217ReferenceOwnerContext(readers.v24SyntaxApply(source,edits)).protected,
        }:null;
    }
    const proof=cache.archiveTitleQuoteBoundary;
    if (!proof || proof.protected.some(range=>range.start<node.end&&node.start<range.end)) return false;
    const blocked=context.protected.filter(range=>range.start<node.end&&node.start<range.end);
    return blocked.length>0 && blocked.every(range=>range.start<ref.start && proof.sites.has(range.start) &&
        (!range.kind || range.kind==='quotation'));
}

function v27ArchiveProseQuoteRanges(source,structured) {
    const ranges=[];
    let start=null;
    for (const match of source.matchAll(/"/g)) {
        const at=match.index;
        if (structured.has(at)) continue;
        if (start===null) start=at;
        else { ranges.push({start,end:at+1}); start=null; }
    }
    if (start!==null) ranges.push({start,end:source.length});
    return ranges;
}

function v27ArchiveStructuralQuoteSites(source, view, sites, readers) {
    const link=/\[https?:\/\/[^\s<>\[\]{}|]+[ \t]+("[^"\r\n<>\[\]{}|]{3,400}")\]/giu;
    for (const match of source.matchAll(link)) {
        const start=match.index+match[0].indexOf(match[1]);
        if (source[match.index-1]==='['||!view.startsWith('[',match.index)||
            view[start-1]!==source[start-1]||view[match.index+match[0].length-1]!==']') continue;
        sites.add(start);
        sites.add(start+match[1].length-1);
    }
    const attr=/(?:^|[ \t])(?:class|style|border|width|align)="[^"<>\[\]{}|\r\n]+"/gi;
    for (const table of readers.v272LiteralTables(view).tables) {
        if (!table.attrs?.valid||table.nested) continue;
        const head=source.slice(table.start,table.openEnd);
        for (const match of head.matchAll(attr)) {
            const start=table.start+match.index+match[0].indexOf('"');
            sites.add(start);
            sites.add(table.start+match.index+match[0].length-1);
        }
    }
}

function v27ArchiveSeparatedReferenceLinks(body, start, refKey) {
    const single = v27SingleScopedReferenceLink(body,start,refKey);
    if (single) return [single];
    if (body.length > 2500 || /[{}]/u.test(body)) return [];
    const split = [...body.matchAll(/<br[ \t]*\/?>|\r?\n|[ \t]+;[ \t]+|(?<=\]);[ \t]+/gi)];
    if (!split.length || split.length > 5) return [];
    const links = [];
    let cursor = 0;
    for (const boundary of [...split,{index:body.length,0:''}]) {
        const part = body.slice(cursor,boundary.index);
        if (/https?:\/\//i.test(part)) {
            const link = v27SingleScopedReferenceLink(part,start+cursor,refKey);
            if (!link) return [];
            links.push(link);
        } else if (/[{}<>\[\]]/u.test(part)) return [];
        cursor = boundary.index + boundary[0].length;
    }
    const targets = new Set(links.map(link=>link.target.href+(link.target.fragment??'')));
    return links.length > 1 && links.length === targets.size ? links : [];
}

function v27SingleScopedReferenceLink(body, start, refKey) {
    if (body.length > 2500 || /[{}<>\r\n]/.test(body)) return null;
    const [first, second, extra] = body.matchAll(/\[https?:\/\/[^\s<>{}\[\]|]+(?:[ \t]+[^\r\n<>{}\[\]|]+)?\]/gi);
    if (extra) return null;
    const archiveLabel = /^\[(https?:\/\/[^\s<>\[\]{}|]+) Cópia arquivada em ([^\]]+)\]$/u;
    const stored = second || (first && archiveLabel.test(first[0]) ? first : null);
    const bracketed = first && first !== stored ? first : null;
    // With no brackets the address must have an explicit whitespace boundary.
    const direct = !bracketed && /(?:^|[ \t])(https?:\/\/[^\s<>{}\[\]|"'()]+)(?=$|[ \t])/i
        .exec(body.slice(0,stored?.index ?? body.length));
    if (!bracketed && !direct) return null;
    const raw = bracketed ? bracketed[0] : direct[1];
    const linkStart = bracketed ? bracketed.index : direct.index + direct[0].length - raw.length;
    const linkEnd = linkStart + raw.length;
    const left = body.slice(0,linkStart);
    const right = body.slice(stored ? stored.index + stored[0].length : linkEnd);
    if (/[\[\]]|https?:\/\/|(?:^|\s)\/\//i.test(left+' '+right)) return null;
    // MediaWiki's makeFreeExternalLink keeps terminal prose punctuation
    // outside the clickable address. Preserve the raw punctuation in the draft.
    const targetText = bracketed ? raw : '['+raw.replace(/[.,;:!?]+$/u, '')+']';
    if (!bracketed && /&(?:$|(?:[a-z]+|#x[0-9a-f]+|#\d+);)/iu.test(raw)) return null;
    const target = v223PublicLink(targetText);
    if (!target) return null;
    let adjacent;
    if (stored) {
        const copy=archiveLabel.exec(stored[0]);
        adjacent=copy && v223ArchiveAddress(copy[1]);
        if (!/^[ \t]+$/.test(body.slice(linkEnd,stored.index)) || !adjacent?.complete ||
            v223ObservationDate(adjacent.date)!==copy[2] ||
            !v223ValidCapture(adjacent,{target}) ||
            (adjacent.fragment || '')!==(target.fragment || '')) return null;
    }
    // A date written in the citation can guide the search. It is not copied
    // into metadata and does not replace the date reported for the capture.
    const dates = (left+' '+right).match(/\b(?:[1-9]\d{3}-\d{2}-\d{2}|\d{1,2} de [\p{L}\p{M}]{3,10} de [1-9]\d{3}|[\p{L}\p{M}]{3,10} \d{1,2},? [1-9]\d{3}|\d{1,2} [\p{L}\p{M}]{3,10} [1-9]\d{3})\b/gu) || [];
    const lookupDay = dates.length===1 ? v223Date(dates[0],'date') : null;
    return {start:start+linkStart,end:start+linkEnd,
        raw,target,scope:'bare-ref',refKey,lookupDay,adjacent,plainArchiveLink:true};
}

function patchFactory(source) {
    const target = 'function v223ArchiveTarget(e){';
    const literalReader='function v223ReadCall(e){const a=v222Fields(e);if(!a||a.parts.length!==a.fields.length+1';
    const onlyCitation='function v223ArchiveCitation(e){const a=v223ReadCall(e);';
    const citation = "const i=['citar tweet','cite tweet'].includes(a.head);if(!i&&(!o||";
    const citationReturn = 'return{call:a,reader:o,tweet:i,original:n,chapter:r,';
    const scanCitation = String.raw`if(!/^\{\{\s*(?:(?:predefinição|template)\s*:)?\s*(?:cit[ae]|ref-web|lien web|internetquelle|ouvrage|literatur)/i.test(i))continue;`;
    const stored = 'if(a?.complete&&!e.marker)return null;';
    const search = 'async function find(e){if(t.aborted)return;const{entry:a}=e;';
    const replacement = 'function v223ArchiveReplacement(e,a){const{capture:t}=e;';
    const short = /const e=t\.provider==='wayback'&&!t\.mode&&[^;]+?v222CitationTargetAccepted\(v2222CitationContext\(a\.raw\),'wayb',a\.reader\);/g;
    const bare = 'const n=i[0],l=v251ArchiveBareTarget(n);';
    const bareNoTarget = bare+'if(!l)continue;';
    const named = '!v251ArchiveNamedBankAllows(e,p,h,t,n)))continue;';
    const tableCache = 'for(const p of i){';
    const beginCheck = 'if(h&&(!h.valid||!h.close||m.has(h.start)||f.has(referenceKey(h))';
    const remainder = 'if(e.slice(p?.end??(u?c.end:d),a.close.start).trim())continue;';
    const preferred = "if(i)n.searchParams.set('timestamp',i);";
    const date = "a.archiveDay||a.accessDay||''";
    const bareWriter = "if(!a.call){if(a.adjacent)return null;";
    const legacyWriter = 'const o=t?v223Playback(t,a.target):null;'+bareWriter;
    const waybackAvailability = 'const availability = reply.json?.archived_snapshots;';
    const waybackProof = 'if (v223ProofOfCapture(capture, task, request)) return { capture };';
    const decode = 'const s=JSON.parse(r);return s&&typeof s===';
    assert.match(source,/^function RevisaWikiRulesFactory\(e\)/);
    for (const anchor of [target,literalReader,onlyCitation,citation,citationReturn,scanCitation,stored,search,replacement,bare,bareNoTarget,named,tableCache,beginCheck,remainder,preferred,date,legacyWriter,waybackAvailability,waybackProof,decode]) {
        assert.equal(source.split(anchor).length,2,anchor);
    }
    assert.equal([...source.matchAll(short)].length,1,'Expected the existing Wayback writer');
    const bareStart = source.indexOf(bare)-'if(!i)continue;'.length;
    assert.equal(source.slice(bareStart,source.indexOf(bare)),'if(!i)continue;');
    source = source.slice(0,bareStart)+source.slice(bareStart).replace('if(!i)continue;'+bare,
        'const fallback=()=>s.push(...v27ArchiveSeparatedReferenceLinks(t,o,referenceKey(a)));'+
        'if(!i){fallback();continue;}'+bare);
    return source
        .replace(literalReader,literalReader.replace('(e){','(e,allowBlank=false){').replace(
            'a.parts.length!==a.fields.length+1','(a.parts.length!==a.fields.length+1&&'+
            '(!allowBlank||a.parts.length-a.fields.length>4||a.parts.slice(1).some(p=>'+
            '!/^[ \\t\\r\\n]*$/u.test(p.text)&&!a.fields.some(f=>f.part===p))))'))
        .replace(onlyCitation,onlyCitation.replace('(e);','(e,true);'))
        .replace(target,[v27CanWriteWaybackStamp,v27CanCompactStoredWayback,v27CompactStoredWayback,
            v27LegacyVciteArchive,v27WriteLegacyVciteArchive,v27WaybackExactSourceFallback,
            v27ArchiveVisibleNamedCitation,v27ArchiveLiteralCitationBody,v27ArchiveTableCitationOwner,
            v27ArchiveReferenceAttributeQuotes,v27ArchiveProseQuoteRanges,
            v27ArchiveStructuralQuoteSites,v27ArchiveTitleQuoteBoundary,
            v27SingleScopedReferenceLink,v27ArchiveSeparatedReferenceLinks]
            .map(fn=>fn.toString()).join('\n')+'\nconst v27ArchiveReaders=e;\n'+
            target)
        .replace(citation,citation.replace('if(!i&&','const legacyVcite=!!v27LegacyVciteArchive(a);if(!legacyVcite&&!i&&'))
        .replace(citationReturn,'if(legacyVcite&&(s.fields.some(f=>f.key!==\'archiveurl\')||'+
            'l.fields.some(f=>f.key!==\'archivedate\')||d.fields.length))return null;'+
            citationReturn.replace('tweet:i,','tweet:i,legacyVcite,'))
        .replace(scanCitation,scanCitation.replace('.test(i))',String.raw`.test(i)&&(a||!/^\{\{\s*(?:(?:predefinição|template)\s*:)?\s*vcite[ _]+(?:web|news|journal)\s*\|/i.test(i)))`))
        .replace(bareNoTarget,bare+'if(!l){fallback();continue;}')
        .replace(tableCache, 'const v27ArchiveOwnership={};'+tableCache)
        .replace(named,'!v251ArchiveNamedBankAllows(e,p,h,t,n)&&!v27ArchiveVisibleNamedCitation(e,p,h,t)&&'+
            '!v27ArchiveTableCitationOwner(e,p,h,t,v27ArchiveOwnership,v27ArchiveReaders)&&'+
            '!(!a&&v27ArchiveReferenceAttributeQuotes(e,p,h,t,v27ArchiveOwnership,v27ArchiveReaders))&&'+
            '!(!a&&v27ArchiveTitleQuoteBoundary(e,p,h,t,v27ArchiveOwnership,v27ArchiveReaders))))continue;')
        .replace(remainder,'if(e.slice(p?.end??(u?c.end:d),a.close.start).trim()){if(!u&&!p)fallback();continue;}')
        .replace(date,"a.archiveDay||a.accessDay||a.lookupDay||''")
        .replace(preferred,"if(i)n.searchParams.set('timestamp',!o&&!a.archiveDay&&(a.accessDay||a.lookupDay)&&i.length===8?i+'120000':i);")
        .replace(decode,decode.replace('return s&&',
            'if(i==="json"&&s?.error?.code==="timeout"&&e.startsWith("https://archive.org/wayback/available?"))'+
            'return{failed:true,transient:true};return s&&'))
        .replace(waybackAvailability,'if (reply.json?.error) return { failed: true };'+waybackAvailability)
        .replace(waybackProof,waybackProof+
            'const v27ExactSource=await v27WaybackExactSourceFallback(capture,task,request,download,recovery);if(v27ExactSource)return v27ExactSource;')
        .replace(stored,'if(a?.complete&&(!e.marker||e.legacyVcite))return v27CanCompactStoredWayback(e,a)?'+
            '{entry:e,existing:a,priority:0,compact:true}:null;')
        .replace(search,search+'if(e.compact){c.push({...e,capture:e.existing});g++;progress();return;}')
        .replace(replacement,replacement+'if(e.compact)return v27CompactStoredWayback(a,a.capture);')
        .replace(legacyWriter,legacyWriter.replace(bareWriter,'if(a.legacyVcite)return v27WriteLegacyVciteArchive(a,t,o);'+bareWriter)+
            'if(a.plainArchiveLink)return {text:a.raw+" ["+o+" Cópia arquivada em "+'+
            'v223ObservationDate(t.date)+"]",end:a.end,url:o};')
        .replace(short,'const e=!a.archived.value&&!a.archiveDate.value&&v27CanWriteWaybackStamp(a,t);');
}

module.exports = {patchFactory};
