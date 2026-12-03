'use strict';

const assert = require('node:assert/strict');
const { saveSafeJavaScript } = require('../../scripts/v2215_compact.cjs');

function replaceOnce(source, original, replacement) {
    assert.equal(source.split(original).length, 2, original.slice(0, 100));
    return source.replace(original, () => replacement);
}

const helpers = String.raw`
const v23LargeTemplateMemo = new Map();
const v23CiteFragmentMemo = new Map();
const v23MagicAliasIndexes = new WeakMap();

function v23MagicAliasMatch(aliases, header) {
    let lookup = v23MagicAliasIndexes.get(aliases);
    if (!lookup) {
        lookup = [{ exact: new Map(), prefix: new Map(), prefixEnd: 0 }, { exact: new Map(), prefix: new Map(), prefixEnd: 0 }];
        let order = 0;
        for (const [name, rule] of Object.entries(aliases)) {
            if (rule.kind === 'redirect' || name.startsWith('__')) continue;
            const alias = ['defaultsort', 'displaytitle'].includes(rule.kind)
                ? name.replace(/[:：]$/, '') + (name.endsWith('：') ? '：' : ':') : name;
            const prefix = /[:：]$/.test(alias);
            const insensitive = rule.caseSensitive === false;
            const key = insensitive ? alias.toLocaleLowerCase('pt') : alias;
            const family = lookup[Number(insensitive)];
            const index = family[prefix ? 'prefix' : 'exact'];
            if (prefix) family.prefixEnd = Math.max(family.prefixEnd, key.length);
            if (!index.has(key)) {
                index.set(key, {
                    order, length: alias.length,
                    target: prefix && !rule.target.endsWith(':') ? rule.target + ':' : rule.target,
                });
            }
            order++;
        }
        v23MagicAliasIndexes.set(aliases, lookup);
    }
    let selected = null;
    for (let mode = 0; mode < lookup.length; mode++) {
        const text = mode === 0 ? header : header.toLocaleLowerCase('pt');
        const { exact, prefix, prefixEnd } = lookup[mode];
        const entry = exact.get(text);
        if (entry && (!selected || entry.order < selected.order)) selected = entry;
        for (const colon of text.slice(0, prefixEnd).matchAll(/[:：]/g)) {
            const entry = prefix.get(text.slice(0, colon.index + 1));
            if (entry && (!selected || entry.order < selected.order)) selected = entry;
        }
    }
    return selected;
}

function v2217AuthoredCiteFragments(source, cfg = {}) {
    if (typeof source !== 'string' || source.length < 4096 ||
        (cfg.pageTitle !== undefined && typeof cfg.pageTitle !== 'string')) {
        return v23ReadAuthoredCiteFragments(source, cfg);
    }
    const entry = boundedMemo(v23CiteFragmentMemo, 'v23-cite-fragments', 8388608, 16, source,
        JSON.stringify(['cite', cfg.pageTitle]), () => v23ReadAuthoredCiteFragments(source, cfg),
        rows => 64 + rows.reduce((weight, row) => weight + 112 + row.raw.length * 2, 0));
    return entry.map(row => ({ ...row }));
}

// MediaWiki renders this verified literal phrase as title text. Counting it
// as an HTML opener makes unrelated references look nested and unclosed.
function v23LiteralCitationAngle(source, start) {
    const raw = '<North America>';
    if (!source.startsWith(raw, start)) return false;
    const windowStart = Math.max(0, start - 4096);
    const context = source.slice(windowStart, start);
    return /<ref(?:[ \t]+name[ \t]*=[ \t]*(?:"[^"<>{}\r\n]+"|'[^'<>{}\r\n]+'|[^ \t<>{}\r\n]+))?[ \t]*>[ \t]*\{\{[ \t]*citar[ \t]+web[ \t]*\|(?:[^|{}<>\r\n]+\|)*[ \t]*t[ií]tulo[ \t]*=[^|{}<>\r\n]*$/i.test(context) &&
        /^(?:[^|{}<>\r\n]*\|[^{}<>\r\n]*|[^|{}<>\r\n]*)\}\}[ \t]*<\/ref[ \t]*>/i.test(
            source.slice(start + raw.length, start + raw.length + 4096));
}

function v23SpellingProtection(source, protect) {
    const direct = [
        /(?:https?:\/\/|ftp:\/\/|\/\/|mailto:|www\.)[^\s<>\[\]{}]+/gi,
        /\b10\.\d{4,9}\/[^\s<>\[\]{}]+/g,
        /&(?:#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]+);/gi,
    ];
    for (const expression of direct) {
        for (const match of source.matchAll(expression)) protect(match.index, match.index + match[0].length);
    }
    const email = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu;
    for (const span of source.matchAll(/[\p{L}\p{N}._%+@-]+/gu)) {
        if (!span[0].includes('@') || !span[0].includes('.')) continue;
        for (const match of span[0].matchAll(email)) {
            const start = span.index + match.index;
            protect(start, start + match[0].length);
        }
    }
    const domain = /[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)*\.[\p{L}]{2,24}(?:\/[^\s<>\[\]{}]*)?/gu;
    for (const span of source.matchAll(/[^\s<>\[\]{}]+/gu)) {
        if (!span[0].includes('.')) continue;
        for (const match of span[0].matchAll(domain)) {
            const start = span.index + match.index;
            protect(start, start + match[0].length);
        }
    }
}

function* v23RecoverOutsideUncertainReferences(job, result) {
    if (!result?.preservation?.length || result.preservation.some(finding =>
        finding.code !== 'lost-uncertain-reference-identity')) return null;
    const before = job.source;
    const cfg = job.options || {};
    const protectedRanges = v219ReferenceIdentityQuarantine(before, cfg, true).ranges;
    if (!protectedRanges.length) return null;

    yield 'Conferindo correções independentes nas referências...';
    const changes = v27RawDiff(before, result.text);
    if (!changes.length || changes.some(change => !change.precise ||
        change.before !== before.slice(change.start, change.end))) return null;
    if (v24SyntaxApply(before, changes.map(change => ({ ...change, text: change.after }))) !== result.text) return null;

    const independent = changes.filter(change => !protectedRanges.some(range => change.start === change.end
        ? range.start <= change.start && change.start <= range.end
        : change.start < range.end && range.start < change.end));
    if (!independent.length || independent.length === changes.length) return null;
    const text = v24SyntaxApply(before, independent.map(change => ({ ...change, text: change.after })));
    if (text === before || !v219UncertainReferenceRetention(before, text, cfg).accepted) return null;

    yield 'Conferindo a preservação dos ajustes independentes...';
    const noop = () => {};
    const expected = cfg.automaticSpelling ? automaticSpelling(before, pageContextOptions(cfg), noop, noop) : before;
    const preservation = preservationAudit(verifiedDOIExpectedSource(expected, cfg), text, cfg);
    if (preservation.length) return null;
    const snapshot = job.localSafetyOptionsSnapshot ?? JSON.stringify(cfg);
    const context = job.localSafetyContext ?? null;
    const verdict = v219CompositionSafetyVerdict(before, text, cfg, snapshot, context);
    if (!verdict.accepted) return null;
    const hunks = diffHunks(before, text);
    const metrics = byteMetrics(before, text, hunks);
    const partial = { ...v2214PreservedResult(job), text, preservation, localCompositionSafety: verdict,
        byteMetrics: metrics, minorCheck: minorEligibility(before, text, { ...cfg, hunks, metrics }),
        v2214Outcome: 'independent-reference-recovery' };
    return v219AutomaticResultSafety(before, partial, context).accepted ? partial : null;
}
`;

function patchCore(source, { complete }) {
    const registry = complete ? 'Ht' : '$t';
    source = replaceOnce(source, 'function magicTemplate(', saveSafeJavaScript(helpers).code + 'function magicTemplate(');
    const magic = source.match(/function magicTemplate\(e,cfg,t\)\{[^\n]*?return null\}function internationalDiagnostics/);
    assert(magic);
    const magicImplementation = saveSafeJavaScript(`
function magicTemplate(e, cfg, t) {
    if (!cfg.multilingual || !cfg.auxiliaryTemplates) return null;
    const parsed = parsedTemplate(e);
    const header = parsed.parts[0].trim();
    if (v219NativeMagicWord(header)) return null;
    const alias = v23MagicAliasMatch(${registry}.magicAliases, header);
    if (!alias) return null;
    parsed.parts[0] = alias.target + header.slice(alias.length);
    t('translatedMagicwords');
    return { text: '{{' + parsed.parts.join('|') + '}}', handled: true, blocked: false };
}`).code;
    source = replaceOnce(source, magic[0], magicImplementation + 'function internationalDiagnostics');
    const tagReader = source.match(/function v24SyntaxTag\(e,t\)\{if\(e\[t\]!=='<'\|\|![\w$]+\(e,t\)\)return null;/);
    assert(tagReader);
    source = replaceOnce(source, tagReader[0], tagReader[0] + 'if(v23LiteralCitationAngle(e,t))return null;');
    const registryMarker = 'delete ' + registry + '.fieldSets;';
    source = replaceOnce(source, registryMarker, registryMarker +
        'Object.values(' + registry + '.magicAliases).forEach(Object.freeze);Object.freeze(' + registry + '.magicAliases);');

    source = replaceOnce(source, 'function v2217AuthoredCiteFragments(e,cfg={})',
        'function v23ReadAuthoredCiteFragments(e,cfg={})');
    const memoStart = "if(typeof e!=='string'||e.length>8192)return v2234ReadTemplate(e);const t=boundedMemo(";
    source = replaceOnce(source, memoStart, `if(typeof e!=='string'||e.length>65536)return v2234ReadTemplate(e);
if(e.length>8192){
    const entry=boundedMemo(v23LargeTemplateMemo,'v23-large-template',2097152,24,e,'template',
        ()=>v2234ReadTemplate(e),value=>2*e.length+40*value.parts.length+128);
    return {name:entry.name,parts:entry.parts.slice()};
}
const t=boundedMemo(`);
    const protectedLexical = source.match(/for\(const e of\[\/\(\?:https\?:[^\n]*?\]\)\{for\(const t of r\.matchAll\(e\)\)protect\(t\.index,t\.index\+t\[0\]\.length\)\}function blanked/);
    assert(protectedLexical);
    source = replaceOnce(source, protectedLexical[0], 'v23SpellingProtection(r,protect);function blanked');

    const partialLimit = 'const n=Math.min(t.issues[0]?.start??e.length,Math.floor(e.length*.4));';
    source = replaceOnce(source, partialLimit, `const n=t.issues.length
    ? t.issues.reduce((end, issue) => Number.isInteger(issue.start) ? Math.min(end,issue.start) : 0,e.length)
    : Math.floor(e.length*.4);`);
    // The indexed readers own copies of the published title records. Callers
    // with custom records retain the pre-existing linear title lookup.
    const tables = source.match(/const \w+=Object\.freeze\(root\.RevisaWikiDataV2\.packed\.support221\.literals\.V219_OTHER_NATIVE_ALIASES\);const \w+=Object\.freeze\(root\.RevisaWikiDataV2\.packed\.support221\.literals\.V219_OTHER_NATIVE_WRAPPERS\);/);
    assert(tables);
    const immobilize = 'function v23TitleRecords(rows){return Object.freeze(rows.map(row=>Object.freeze({...row})))}';
    source = replaceOnce(source, tables[0], immobilize + tables[0].replaceAll('Object.freeze(', 'v23TitleRecords('));
    const redirects = source.match(/function v219CitationRedirectRecords\(\)\{return [\w$]+\|\|=Object\.freeze\(\[\.\.\.[\w$]+,\.\.\.[\w$]+\]\)\}/);
    assert(redirects);
    source = replaceOnce(source, redirects[0], redirects[0].replace('Object.freeze(', 'v23TitleRecords('));
    const oldValidation = source.match(/let n=([\w$]+)\.get\(t\),r=!n\|\|n\.titles\.length!==t\.length;if\(!r\)for\(let e=0;e<t\.length;e\+\+\)\{if\(t\[e\]\.title!==n\.titles\[e\]\)\{r=true;break\}\}if\(r\)\{const e=t\.map\(e=>e\.title\),r=new Map;/);
    assert(oldValidation);
    source = replaceOnce(source, oldValidation[0], `let n=${oldValidation[1]}.get(t);if(!n){const r=new Map;`);
    source = replaceOnce(source, `n={titles:e,index:r};${oldValidation[1]}.set(t,n)`, `n={index:r};${oldValidation[1]}.set(t,n)`);

    const recovery = 'let o=null,s=[];const l=[];for(const[t]of V2214_RECOVERY_GROUPS)';
    source = replaceOnce(source, recovery,
        'let o=null,s=[],lastPolicy=JSON.stringify(n),lastCandidate=a;const l=[];for(const[t]of V2214_RECOVERY_GROUPS)');
    const trial = 'const i=yield*calculationSteps({...e,options:cfg,v2214Trial:true,v2234DeferCount:true,localSafetyOptionsSnapshot:JSON.stringify(cfg),v2214DeadlineEpochMs:null}),c=v219AutomaticResultSafety(e.source,i,r);';
    source = replaceOnce(source, trial, `const policy=JSON.stringify(cfg);
        const i=policy===lastPolicy&&lastCandidate ? lastCandidate : yield*calculationSteps({
            ...e,options:cfg,v2214Trial:true,v2234DeferCount:true,localSafetyOptionsSnapshot:policy,v2214DeadlineEpochMs:null
        });
        lastPolicy=policy;
        lastCandidate=i;
        const c=v219AutomaticResultSafety(e.source,i,r);`);
    const independent = 'if(a&&v219AutomaticResultSafety(e.source,a,r).accepted)return a;if(v2234RelocationRejected(a,n))';
    source = replaceOnce(source, independent, `if(a&&v219AutomaticResultSafety(e.source,a,r).accepted)return a;
    const outside=yield* v23RecoverOutsideUncertainReferences(e,a);
    if(outside)return outside;
    if(v2234RelocationRejected(a,n))`);
    return source;
}

function patchFactory(source) {
    const start = 'function v2221ReferenceOutside(';
    const exact = 'const shield = e.v24SyntaxProtected(source, true);';
    const at = source.indexOf(start);
    const boundary = source.indexOf('function v2221ReferenceAttrs(', at);
    assert(at >= 0 && boundary > at && source.slice(at, boundary).includes(exact), 'Expected a read-only syntax proof');
    const before = 'let v23LastReferenceSource=null,v23LastReferenceShield=null;\n' +
        'function v23ReferenceShield(source){' +
        'if(source!==v23LastReferenceSource){const shield=e.v24SyntaxProtected(source,true);' +
        'if(source.length>524288)return shield;v23LastReferenceSource=source;v23LastReferenceShield=shield}' +
        'return v23LastReferenceShield}\n';
    return replaceOnce(replaceOnce(source, exact, 'const shield = v23ReferenceShield(source);'), start, before + start);
}

module.exports = { patchCore, patchFactory };
