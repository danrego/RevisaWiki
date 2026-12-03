'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Preservation source anchor must occur once: ' + before);
    return source.replace(before, () => after);
}

function replaceInFunction(source, name, before, after) {
    const start = source.indexOf('function ' + name + '(');
    assert(start >= 0, name);
    const end = source.indexOf('function ', start + name.length + 10);
    assert(end > start, name);
    return source.slice(0, start) + replaceOnce(source.slice(start, end), before, after) + source.slice(end);
}

function v2239RemoteFragmentTitle(raw, cfg) {
    const title = value => value.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
    const value = title(raw.replace(/^:\s*/, ''));
    if (/^(?:w(?:ikipedia)?:)?(?:en|es|de|fr|ca|it|ja|zh|ru|pl|nl):[^:{}<>\[\]|]+$/i.test(value)) return true;
    if (!cfg?.pageTitle || !value || /[/:{}<>\[\]|]/.test(value) || /^\.{1,2}$/.test(value)) return false;
    const current = title(cfg.pageTitle);
    const caseKey = value => value.charAt(0).toLocaleUpperCase('pt') + value.slice(1);
    return caseKey(value) !== caseKey(current);
}

function v2239HeadingProviderIdentity(raw) {
    const literal = raw.match(/^\{\{\s*(?:[Rr]eferências|[Rr]eferência)(?:[ \t]*\|[ \t]*col[ \t]*=[ \t]*2[ \t]*)?\s*\}\}$/);
    return literal ? '{{Referências}}' : raw;
}

// These operations never create, delete, rebind, reorder or move a reference.
// A section or another uncertain reference can still protect all operations
// that need to reason about the surrounding Cite graph.
function v2239ScopedReferenceEdits(source, cfg) {
    if (typeof source !== 'string' || source.length > 4194304 || cfg.namespaceNumber !== 0 ||
        cfg.references === false || cfg.discussionPage || cfg.pageRedirect || cfg.pageDisambiguation ||
        cfg.contentModel && cfg.contentModel !== 'wikitext' || cfg.model && cfg.model !== 'wikitext' ||
        !/<ref(?:\s|>)/i.test(source)) return [];
    const allowAlias = cfg.citations !== false && cfg.automaticParameterNames !== false &&
        cfg.automaticCitationKeyRepairs !== false && /\|[ \t]*(?:archive-date|archive-url)[ \t]*=/.test(source);
    const allowOpening = !cfg.sectionOnly && cfg.markup !== false &&
        /<ref[ \t]+name[ \t]*=[ \t]*[A-Za-z][A-Za-z0-9_-]*[ \t]*>/.test(source);
    if (!allowAlias && !allowOpening ||
        !cfg.sectionOnly && !v2217Previous_v219ReferenceIdentityQuarantine(source, cfg).opaque ||
        v2217AuthoredCiteFragments(source, cfg).length) return [];
    const observed = v219NativeReferenceObserver(source, true);
    if (observed.unclosed.length || observed.empties.length || v24SyntaxScan(source).issues.length) return [];
    const protectedRanges = v219StageProtectedRanges(source, cfg, true, [], true);
    const edits = [];
    for (const [ordinal, ref] of observed.refs.entries()) {
        if (!ref.valid || !ref.renderer.valid || ref.container || !ref.attrs || ref.body === null ||
            Object.keys(ref.attrs).some(key => !['name', 'group'].includes(key)) ||
            !v24SyntaxLiteralIdentity(ref.attrs, true) || Object.values(ref.attrs).some(v219UncertainReferenceIdentity) ||
            protectedRanges.some(range => range.start < ref.end && ref.start < range.end)) continue;
        const owner = v219IndexedSyntaxContext(source, ref.start);
        if (!owner || Object.values(owner).some(stack => stack.length)) continue;
        const original = source.slice(ref.start, ref.end), local = [];
        const opening = /^<ref([ \t]+name[ \t]*=[ \t]*)([A-Za-z][A-Za-z0-9_-]*)[ \t]*>$/.exec(ref.raw);
        if (allowOpening && opening && ref.attrs.name === opening[2] && !ref.attrs.group) {
            local.push({start: 0, end: ref.raw.length, text: '<ref name="' + opening[2] + '">', ruleId: 'refAttributes'});
        }
        if (allowAlias && ref.body.trimStart().startsWith('{{') &&
            (!ref.attrs.name || !observed.refs.some(other => other !== ref && other.body !== null &&
                other.attrs?.name === ref.attrs.name && other.group === ref.group))) {
            const parsed = templates(ref.body);
            const node = parsed.nodes.length === 1 && !parsed.unclosed.length ? parsed.nodes[0] : null;
            const bare = node && !ref.body.slice(0, node.start).trim() &&
                !/[{}<>\[\]|\r\n\uE000-\uF8FF]/.test(ref.body.slice(node.end));
            const call = bare && ref.body.slice(node.start, node.end);
            const context = call && v218CitationNativeContext(call), fields = context && v2151FieldSyntaxParts(call);
            if (fields?.length && v215SameTemplateTitle(context.parsed.parts[0], context.profile.title) &&
                v219SourceNativeContract(call, context) &&
                fields.every(field => field.key === field.plain && field.separator === '=') &&
                new Set(fields.map(field => field.key)).size === fields.length) {
                for (const [from, to, role] of [['archive-date', 'arquivodata', 'ArchiveDate'], ['archive-url', 'arquivourl', 'ArchiveURL']]) {
                    if (cfg.sectionOnly && role !== 'ArchiveDate') continue;
                    const peers = fields.filter(field => v219NativeCitationRoles(field.key).includes(role)), field = peers[0];
                    if (peers.length !== 1 || field.key !== from ||
                        !nativeCitationAccepts(context.native, from) || !nativeCitationAccepts(context.native, to)) continue;
                    const value = field.value.trim();
                    if (role === 'ArchiveDate' ? !v218CitationDateValue(value, 'archive') :
                        !/^https?:\/\/[^\s{}<>\[\]|]+$/i.test(value)) continue;
                    const base = ref.raw.length + node.start;
                    local.push({start: base + field.keyStart, end: base + field.keyEnd, text: to, ruleId: 'citationParameters'});
                }
            }
        }
        if (local.length) edits.push({ordinal, start: ref.start, end: ref.end, text: v24SyntaxApply(original, local), local});
    }
    return edits;
}

function v2239ScopedReferenceCleanup(source, cfg, bump) {
    const edits = v2239ScopedReferenceEdits(source, cfg);
    if (!edits.length) return source;
    for (const edit of edits) for (const field of edit.local) bump(field.ruleId);
    return v24SyntaxApply(source, edits);
}

function v2239ScopedReferenceProjection(source, candidate, cfg) {
    if (source === candidate || !/<ref(?:\s|>)/i.test(source)) return source;
    const edits = v2239ScopedReferenceEdits(source, cfg);
    if (!edits.length) return source;
    const original = v219NativeReferenceObserver(source, true), next = v219NativeReferenceObserver(candidate, true);
    if (original.refs.length !== next.refs.length || next.unclosed.length || next.empties.length) return source;
    const retained = edits.flatMap(edit => {
        const ref = next.refs[edit.ordinal];
        // Leave the proof on the original if the candidate changed anything
        // more than the full, locally reconstructed owner.
        const raw = candidate.slice(ref.start, ref.end);
        if (raw === edit.text) return [edit];
        const original = source.slice(edit.start, edit.end);
        if (raw === original) return [];
        // At most three independently proved edits are eligible on one owner.
        // Accept a partially applied owner only when every remaining byte matches.
        for (let bits = 1; bits < (1 << edit.local.length) - 1; bits++) {
            const local = edit.local.filter((_, index) => bits & (1 << index));
            if (v24SyntaxApply(original, local) === raw) return [{...edit, text: raw}];
        }
        return [];
    });
    return retained.length ? v24SyntaxApply(source, retained) : source;
}

function v2239CitationBindingLink(role, value) {
    if (!['Periodical', 'PublisherName'].includes(role) || typeof value !== 'string' || !value.includes('|')) return value;
    // Only a plain literal title whose explicit display label is identical.
    // URLs, interwiki links, special namespaces and fragments stay visible.
    const link = /^\[\[([\p{L}\p{N}]+(?:[ .-][\p{L}\p{N}]+)*)\|\1\]\]$/u.exec(value);
    return link ? '[[' + link[1] + ']]' : value;
}

function patchCore(source) {
    source = replaceOnce(source, 'function v2222PreviousHeadingFragmentView(e){',
        v2239RemoteFragmentTitle.toString() + v2239HeadingProviderIdentity.toString() +
        'function v2222PreviousHeadingFragmentView(e,cfg){');
    const headingCall = source.match(/function v2217HeadingFragmentView\(e\)\{return v2222PreviousHeadingFragmentView\(([A-Za-z$][\w$]*)\(e\)\)\}/);
    assert(headingCall, 'Complete or split heading mask must be available');
    source = replaceOnce(source, headingCall[0],
        'function v2217HeadingFragmentView(e,cfg){return v2222PreviousHeadingFragmentView(' + headingCall[1] + '(e),cfg)}');
    // Mask the target of a complete other-page wikilink, without masking its label.
    // Unknown nested constructs keep the older conservative interpretation.
    source = replaceInFunction(source, 'v2222PreviousHeadingFragmentView',
        'if(!v24SyntaxTag(t,e.index))a.push(e.index);',
        String.raw`if(!v24SyntaxTag(t,e.index))a.push(e.index);if(cfg&&t.includes('[[')&&/#|%|&(?:num|#)/i.test(t)){
            for(const match of t.matchAll(/\[\[([^\]\[\r\n|{}<>]+)(?:\|[^\]\[\r\n{}<>]*)?\]\]/g)){
                const target=match[1];
                if(!/#|%|&(?:num|#)/i.test(target))continue;
                const decoded=v2217HeadingDecoded(target),hash=decoded.indexOf('#');
                if(hash<=0||!v2239RemoteFragmentTitle(decoded.slice(0,hash),cfg))continue;
                const owner=v24SyntaxContext(t,match.index);
                if(['templates','links','external','html'].some(key=>owner[key]?.length)||
                    t[match.index-1]==='['||a.some(at=>at<match.index)||r.some(tag=>tag.start<=match.index&&match.index<tag.end))continue;
                n.push({start:match.index+2,end:match.index+2+target.length});
            }
        }`);
    source = replaceInFunction(source, 'v2217HeadingInventory', 'v2217HeadingFragmentView(t)', 'v2217HeadingFragmentView(t,cfg)');
    source = replaceInFunction(source, 'v2217HeadingProducers',
        'uncertainLabel:/[<>{}]|&(?:#|[a-z])/i.test(e[2])',
        'uncertainLabel:/[<>{}]|&(?:#(?:x[0-9a-f]+|[0-9]+)|[a-z][a-z0-9]*;)/i.test(e[2])');
    source = replaceInFunction(source, 'v2217HeadingProducers',
        'value:[o.level,t]', 'value:[o.level,v2239HeadingProviderIdentity(t)]');

    // Known foreign interwiki targets cannot consume a Cite ID on this page.
    source = replaceInFunction(source, 'v2217AuthoredCiteFragments',
        "const c=classify(o);if(c==='none')return;",
        "const target=decode(o),hash=target.indexOf('#'),prefix=target.slice(0,hash);" +
        "const c=t==='authored-local-wikilink'&&hash>0&&/^(?:\\s*:?[ \\t]*)?(?:w(?:ikipedia)?:)?(?:en|es|de|fr|ca|it|ja|zh|ru|pl|nl):/i.test(prefix)&&" +
        "v2239RemoteFragmentTitle(prefix,{})?'foreign':classify(o);if(c==='none')return;");
    source = replaceInFunction(source, 'v2217AuthoredCiteFragments',
        "const o=classify(t[0]);if(o==='foreign'||o==='none')continue;",
        String.raw`if(/^cite_(?:note|ref)-[^\s:<>{}\[\]\/\|&=?#]+[.,!;]?$/i.test(t[0])){
            const owner=v24SyntaxContext(e,n);
            const line=n===0||e[n-1]==='\n'?n:e.lastIndexOf('\n',n-1)+1;
            const previous=e.slice(Math.max(line,n-256),n);
            if(!/[<\[{}|=]/.test(previous)&&!Object.values(owner).some(stack=>stack.length))continue;
        }const o=classify(t[0]);if(o==='foreign'||o==='none')continue;`);
    // The binding guard tracks existing native citation language. A known
    // Tweet call retains this identity after its verified author-pack change.
    source = replaceInFunction(source, 'v219CitationLanguageCall',
        "if(n?.kind!=='citation')return null;",
        "if(n?.kind!=='citation'){if(v220CitationTitle(e)!=='Citar tweet')return null;" +
        "const fields=foreignEntries(t).filter(field=>!field.positional&&(v219NativeCitationRoles(field.key).includes('Language')||norm(field.key)==='langue'));" +
        "return{family:'citar tweet',raw:e,fields:fields.map(field=>[field.key,field.value]),foreign:true,sourceLanguage:fields.length>0}}");
    source = replaceInFunction(source, 'v219CitationLanguageCall',
        "const r=foreignEntries(t).some(e=>!e.positional&&v219NativeCitationRoles(n.fields?.[norm(e.key)]||e.key).includes('Language'));",
        "const fields=foreignEntries(t).filter(e=>!e.positional&&v219NativeCitationRoles(n.fields?.[norm(e.key)]||e.key).includes('Language'));" +
        "if(v220CitationTitle(e)==='Citar tweet')return{family:'citar tweet',raw:e,fields:fields.map(field=>[field.key,field.value]),foreign:true,sourceLanguage:fields.length>0};" +
        "const r=fields.length>0;");

    const binding = source.match(/return\[e\.positional\?'positional':n\?'native-role':'named',n\?t\[0\]:e\.key,([\w$]+\(e,l,c,cfg,readValue\(e\),g\))\]/);
    assert(binding, 'Citation binding projection');
    source = replaceInFunction(source, 'v219CitationLanguageCall', binding[0],
        binding[0].replace(binding[1], 'v2239CitationBindingLink(n?t[0]:null,' + binding[1] + ')'));
    source = replaceOnce(source, 'function v219CitationLanguageCall(e,cfg={}){',
        v2239CitationBindingLink.toString() + 'function v219CitationLanguageCall(e,cfg={}){');

    // The prose/footer passes share an input gate with the syntax writers.
    // Keep it available without restoring the generic markup writer.
    source = replaceInFunction(source, 'v2214RecoveryOptions',
        'if(t===true)cfg[e]=false}return cfg',
        'if(t===true)cfg[e]=false}if(!t.includes(\'syntax\')&&t.some(group=>group===\'prose\'||group===\'footer\')&&(e.markup??n.markup)===true){' +
        'cfg.markup=true;cfg.v2239RecoverySharedMarkup=true}return cfg');
    source = replaceOnce(source, 'const T=mergeEditorialRanges([...discussionProtectionRanges(C,cfg),',
        'C=v2239ScopedReferenceCleanup(C,cfg,bump);const T=mergeEditorialRanges([...discussionProtectionRanges(C,cfg),');
    source = replaceOnce(source, 'function preservationAudit(e,t,n={}){const r=v2217AnchorRawAudit',
        v2239ScopedReferenceEdits.toString() + v2239ScopedReferenceCleanup.toString() + v2239ScopedReferenceProjection.toString() +
        'function preservationAudit(e,t,n={}){e=v2239ScopedReferenceProjection(e,t,n);const r=v2217AnchorRawAudit');
    source = replaceOnce(source, 'function safeComposition(e,t,n={}){const r=v2217AnchorRawAudit',
        'function safeComposition(e,t,n={}){e=v2239ScopedReferenceProjection(e,t,n);const r=v2217AnchorRawAudit');
    return replaceOnce(source, 'if(cfg.markup){A=markupPass(A,bump);A=v219AutomaticImageThumbnailTypo(A,cfg,bump)}',
        'if(cfg.markup&&!cfg.v2239RecoverySharedMarkup){A=markupPass(A,bump);A=v219AutomaticImageThumbnailTypo(A,cfg,bump)}');
}

module.exports = { patchCore };
