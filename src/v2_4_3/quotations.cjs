'use strict';

const assert = require('node:assert/strict');

function patchQuotations(source) {
    // The base bundle already recognizes German-style „…“ quotations.
    const start = source.indexOf('function v262SyntaxQuotationScopes(');
    const end = source.indexOf('function v262SyntaxContainingRange(', start);
    assert(start >= 0 && end > start, 'quotation scope reader');
    const reader = source.slice(start, end);
    const before = `{'"':[],'”':[],'»':[]}`;
    assert.equal(reader.split(before).length, 2, 'quotation closer index');
    const after = `{'"':[],'”':[],'»':[],'“':[]}`;
    return source.slice(0, start) + reader.replace(before, after) + source.slice(end);
}

module.exports = { patchQuotations };
