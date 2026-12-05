'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    const matches = typeof before === 'string' ? source.split(before).length - 1 :
        [...source.matchAll(new RegExp(before.source, before.flags + (before.global ? '' : 'g')))].length;
    assert.equal(matches, 1, 'Expected one editor patch anchor: ' + String(before).slice(0, 115));
    return source.replace(before, typeof after === 'function' ? after : () => after);
}

function editFunction(source, name, endName, edit) {
    const start = source.indexOf('function ' + name + '(');
    const end = source.indexOf('function ' + endName + '(', start);
    assert(start >= 0 && end > start, name);
    return source.slice(0, start) + edit(source.slice(start, end)) + source.slice(end);
}

const v26ContextualHeading = /^(?:bibliografia|referencias|notas|fontes|obras citadas|leitura adicional|ligacoes externas|ver tambem|premios?|premiacoes|indicacoes|carreira|filmografia|discografia|elenco|resultados)(?:$|\b)/;

function v26HeadingContextKey(value) {
    return v2217HeadingKey(value).normalize('NFD').replace(/\p{M}/gu, '');
}

function v26HeadingParentContexts(view, structural) {
    const parents = [];
    const scoped = new Set();
    for (const heading of view.matchAll(/^(={2,6})(?!=)[ \t]*(.*?)[ \t]*\1[ \t]*\r?$/gm)) {
        if (inRange(heading.index, structural)) continue;
        const depth = heading[1].length;
        while (parents.length && parents.at(-1).depth >= depth) parents.pop();
        const inherited = parents.at(-1)?.contextual || false;
        if (inherited) scoped.add(heading.index);
        parents.push({depth, contextual: inherited || v26ContextualHeading.test(v26HeadingContextKey(heading[2]))});
    }
    return scoped;
}

function v26HeadingAllowsPromotion(contexts, offset, label, target, body, cfg) {
    const normalize = v26HeadingContextKey;
    const name = normalize(cfg.pageTitle || '');
    if (contexts.has(offset) || /^(?:lista de (?:premios|premiacoes|indicacoes)|premio\b|escandalos e controversias\b)/.test(name)) return false;
    const text = normalize(label);
    const subject = normalize(target).replace(/\s*\([^()]*\)$/, '');
    if (subject === 'geminacao de cidades' && /^cidades[- ]irmas$/.test(text) &&
        /^\{\{\s*(?:dividir em colunas|colunas)/i.test(body)) return true;
    if (/^(?:[*#;:]|\{\|)/.test(body) || !/\p{L}/u.test(text) || v26ContextualHeading.test(text)) return false;
    const singular = value => value.replace(/s$/, '');
    return singular(text) === singular(subject);
}

function patchHeadings(source) {
    source = replaceOnce(source, 'function headingMainArticleCandidates(',
        [v26ContextualHeading, v26HeadingContextKey, v26HeadingParentContexts, v26HeadingAllowsPromotion]
            .map((definition, index) => index === 0 ? 'const v26ContextualHeading=' + definition + ';' : definition.toString()).join('\n') + '\nfunction headingMainArticleCandidates(');
    source = editFunction(source, 'headingMainArticleCandidates', 'automaticHeadingMainArticles', body => {
        const view = /const ([\w$]+)=protectedView\(/.exec(body)?.[1];
        const structure = /=structuralRanges\([\w$]+\)/.test(body) && /([\w$]+)=structuralRanges\(/.exec(body)[1];
        assert(view && structure, 'Protected heading view and structure');
        body = replaceOnce(body, /for\(const [\w$]+ of [\w$]+\.matchAll\(/,
            loop => 'const v26HeadingContextView=' + view + ',v26HeadingStructure=' + structure + ';let v26HeadingContexts;' + loop);
        return replaceOnce(body, /([\w$]+)\.push\(\{start:([\w$]+)\.index,end:\2\.index\+\2\[0\]\.length,target:([\w$]+),label:([\w$]+),level:\2\[1\],existing:!!([\w$]+),existingTargets:[\w$]+\}\)/,
            (row, list, match, target, label, existing) => {
                const sectionBody = /,([\w$]+)=[\w$]+\.replace\(\/\^\(\?:\\s/.exec(body)?.[1];
                assert(sectionBody, 'Heading labels and active body');
                return 'if(!' + existing + '&&!v26HeadingAllowsPromotion(v26HeadingContexts??=v26HeadingParentContexts(v26HeadingContextView,v26HeadingStructure),' + match + '.index,' +
                    label + ',' + target + ',' + sectionBody + ',cfg))continue;' + row;
            });
    });
    // The numbered col argument is ignored by the native Referências call.
    // Keep other attributes and authored heading names in the proof.
    return editFunction(source, 'v2239HeadingProviderIdentity', 'v2222PreviousHeadingFragmentView', body =>
        replaceOnce(body, String.raw`col[ \t]*=[ \t]*2[ \t]*`, String.raw`col[ \t]*=[ \t]*[1-9][ \t]*`));
}

function patchAppliedResult(source) {
    const last = /&&([\w$]+)===([\w$]+)\.after;host\.hidden=![\w$]+;if\(![\w$]+\)return;/.exec(source);
    assert(last, 'Applied result identity');
    const edit = last[2];
    source = replaceOnce(source, 'function updateAppliedResult(',
        'let v26PreviousAdjustment=null;function updateAppliedResult(');
    source = replaceOnce(source, last[0], last[0] + 'const v26PreviousResult=' + edit + '===v26PreviousAdjustment;' +
        'if(!v26PreviousResult)v26PreviousAdjustment=null;host.querySelector(".ajg-result-title").hidden=v26PreviousResult;');
    source = replaceOnce(source, /const ([\w$]+)=([\w$]+)\?\.exact===true&&Number\.isSafeInteger\(\2\.count\);([\w$]+)\.hidden=!\1;\3\.textContent=\1\?\2\.text:(?:""|\x27\x27);/,
        (whole, exact) => whole.replace('const ' + exact + '=', 'const ' + exact + '=!v26PreviousResult&&'));
    source = replaceOnce(source, /showByteBadge\(host\.querySelector\(["']\.ajg-bytes["']\),([\w$]+)\);/,
        (_, bytes) => 'showByteBadge(host.querySelector(".ajg-bytes"),v26PreviousResult?null:' + bytes + ');');
    return replaceOnce(source,
        /const ([\w$]+)=beginLocalAnalysis\(([\w$]+),([\w$]+),["']Preparando os ajustes\.\.\.["']\);if\(!\1\)return;/,
        (whole, _, adapter, draft) => whole + 'v26PreviousAdjustment=' + edit +
            ';updateAppliedResult({adapter:' + adapter + ',source:' + draft + '});');
}

function patchCore(source) {
    return patchAppliedResult(patchHeadings(source));
}

module.exports = { patchCore };
