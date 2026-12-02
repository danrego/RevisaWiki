'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Native reference read anchor must occur exactly once: ' + before);
    return source.replace(before, () => after);
}

function replaceInFunction(source, name, replacements) {
    const start = source.indexOf('function ' + name + '(');
    assert(start >= 0, name);
    const end = source.indexOf('function ', start + name.length + 10);
    assert(end > start, name);
    let body = source.slice(start, end);
    for (const [oldText, newText] of replacements) body = replaceOnce(body, oldText, newText);
    return source.slice(0, start) + body + source.slice(end);
}

function patchCore(source) {
    // Observations are plain records with primitive leaf data and can share a
    // container or renderer. Freeze only the compiler-owned native snapshot.
    // Existing mutable callers continue to receive their own rows and attrs.
    const observer = 'function v219NativeReferenceObserver(e){';
    source = replaceOnce(source, observer,
        'function v223FreezeRef(e){if(e&&typeof e===\'object\'&&!Object.isFrozen(e)){Object.freeze(e);Object.values(e).forEach(v223FreezeRef)}return e}' +
        'function v219NativeReferenceObserver(e,r){');
    source = replaceInFunction(source, 'v219NativeReferenceObserver', [
        ["if(typeof e!=='string'||e.length<8192)", "if(typeof e!=='string'||e.length<8192&&r!==true)"],
        ['return ya.v2234CopyReferenceRead(t)', 'return r===true?v223FreezeRef(t):ya.v2234CopyReferenceRead(t)']
    ]);
    source = replaceInFunction(source, 'v2216AutonamePlan', [
        ['v219NativeReferenceObserver(e)', 'v219NativeReferenceObserver(e,true)']
    ]);
    return replaceInFunction(source, 'v2216AutonameProof', [
        ['v219NativeReferenceObserver(e)', 'v219NativeReferenceObserver(e,true)'],
        ['v219NativeReferenceObserver(t)', 'v219NativeReferenceObserver(t,true)']
    ]);
}

function patchFactory(source) {
    // The plan can return attrs in edit proofs. Retain that mutable interface
    // by borrowing a single private copy for its full template traversal.
    source = replaceInFunction(source, 'v2222CitationSingleRef', [
        ['function v2222CitationSingleRef(e,t){const n=O(e).refs.filter',
            'function v2222CitationSingleRef(e,t,r){const n=r.filter'],
        ['const r=n[0];return!e.slice(r.start+r.raw.length,t.start).trim()&&!e.slice(t.end,r.close.start).trim()?r:null',
            'const a=n[0];return!e.slice(a.start+a.raw.length,t.start).trim()&&!e.slice(t.end,a.close.start).trim()?a:null']
    ]);
    source = replaceInFunction(source, 'v2222CitationStructuredPlan', [
        ['const n=v222Protected(e);for(', 'const n=v222Protected(e);let refs;for('],
        ['v2222CitationSingleRef(e,r)', 'v2222CitationSingleRef(e,r,refs??=O(e).refs)']
    ]);
    // These consumers inspect native rows, serialize them, or compute their
    // own output. None exposes or modifies the shared snapshot.
    for (const [name, prefix] of [
        ['v2222CitationReferenceQuoteContext','O(e)'],
        ['v2221ReferenceRekeyGraphView','O(e)'],
        ['v222ReferenceKnownProducers','O(e)'],
        ['v2221ReferenceClosed','O(e)'],
        ['v2239LiteralNamedReferenceOwners','v219NativeReferenceObserver(source)']
    ]) {
        source = replaceInFunction(source, name, [[prefix, prefix.slice(0,-1) + ',true)']]);
    }
    return source;
}

module.exports = { patchCore, patchFactory };
