// A locator's quotation marks cannot close prose or absorb template braces.
// Read only complete short citations with a literal or language-marked locator.
function v2232LocatorRanges(source, nodes) {
    if (!/\|[ \t]*loc[ \t]*=/.test(source)) return [];
    const ranges = [];
    for (const node of nodes) {
        const start = node.start + 2;
        if (node.size !== 2 || !/^[ \t]*(?:(?:[Pp]redefinição|[Tt]emplate)[ \t]*:[ \t]*)?(?:[sS]fn[bp]?|[hH]arv(?:nb|p|txt)?)[ \t]*\|/.test(source.slice(start, start + 80))) continue;
        const parts = v24SyntaxParts(source.slice(start, node.end - 2));
        const locators = parts?.filter(part => /^[ \t]*loc[ \t]*=/.test(part.text));
        if (locators?.length !== 1) continue;
        const part = locators[0], offset = part.text.indexOf('=') + 1;
        const value = part.text.slice(offset);
        if (!/["“«]/.test(value) || /[<>\[\]\r\n]/.test(value)) continue;
        const plain = value.replace(/\{\{[ \t]*[Ll]ang[ \t]*\|[ \t]*[a-zA-Z-]{2,20}[ \t]*\|[^{}|=]+\}\}/g, '');
        if (/[{}]/.test(plain)) continue;
        ranges.push({ openingStart: node.start, start: start + part.start + offset, end: start + part.end });
    }
    return ranges.sort((left, right) => left.start - right.start);
}
