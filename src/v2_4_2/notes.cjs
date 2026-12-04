'use strict';

const assert = require('node:assert/strict');

function v241KeepsFollowingSubsection(source, end) {
    let headingSource = source.slice(end);
    if (headingSource.includes('\x3c!--')) {
        const protectedSource = v24SyntaxProtected(headingSource, true);
        if (protectedSource.unclosed.some(range => range.kind === 'comment')) return false;
        // MediaWiki omits comments when it recognizes headings, even when a
        // comment spans lines. Keep non-comment spans in this check: a
        // protected blockquote can still contain a real wiki heading.
        const parts = [];
        let start = 0;
        for (const range of protectedSource.ranges) {
            if (range.kind !== 'comment') continue;
            parts.push(headingSource.slice(start, range.start));
            start = range.end;
        }
        parts.push(headingSource.slice(start));
        headingSource = parts.join('');
    }
    const next = /^([=]{2,6})(?![=])[^\r\n]+?\1[ \t]*\r?$/m.exec(headingSource);
    return !next || next[1].length === 2;
}

function patchFactory(source) {
    const guard = /^function v241KeepsFollowingSubsection\(source, end\) \{[\s\S]*?^\}(?=\nfunction v241KeepsCollectorHierarchy\()/gm;
    const matches = [...source.matchAll(guard)];
    assert.equal(matches.length, 1, 'Missing or repeated notes hierarchy guard');
    return source.replace(guard, () => v241KeepsFollowingSubsection.toString());
}

module.exports = { patchFactory };
