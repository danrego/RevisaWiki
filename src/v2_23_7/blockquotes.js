// Locate the matching close of an opaque block quotation. Contents of an
// inner literal tag or comment cannot change the nesting of the quotation.
function v2237BlockquoteEnd(source, start, literalTags) {
    let depth = 1;
    for (let offset = start; (offset = source.indexOf('<', offset)) >= 0;) {
        if (source.startsWith('<!--', offset)) {
            const closing = source.indexOf('-->', offset + 4);
            if (closing < 0) return null;
            offset = closing + 3;
            continue;
        }
        const tag = e.v24SyntaxTag(source, offset);
        offset = tag ? tag.end : offset + 1;
        if (!tag) continue;
        if (tag.name === 'blockquote') {
            if (!tag.close && !tag.self) depth++;
            if (tag.close && !tag.self && !tag.typo && !tag.attrs.trim() && --depth === 0) return offset;
            continue;
        }
        if (tag.close || tag.self || !literalTags.has(tag.name)) continue;
        const closer = new RegExp('<\\s*\\/\\s*' + tag.name + '\\s*>', 'gi');
        closer.lastIndex = offset;
        if (!closer.test(source)) return null;
        offset = closer.lastIndex;
    }
    return null;
}
