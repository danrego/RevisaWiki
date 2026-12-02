function v2238IndependentLiteralCitation(source, node, ref, context) {
    // The global name guard stays in force for identity edits. Here only
    // fields inside a single, literal citation can change.
    if (!ref?.valid || !ref.close || ref.container || ref.group || node.depth !== 0 ||
        (node.size && node.size !== 2) || node.end - node.start > 131072 ||
        Object.keys(ref.attrs).length ||
        ref.body.trim() !== source.slice(node.start, node.end)) return false;
    // A literal inside a title is harmless. A quote, comment or malformed
    // region enclosing the call or crossing its boundary remains protected.
    if (context.protected.some(range => range.start < ref.end && ref.start < range.end &&
        (range.start <= node.start || node.end <= range.end))) return false;
    const owner = v219IndexedSyntaxContext(context.view, node.start) || v24SyntaxContext(context.view, node.start);
    return owner.html.length === 1 && owner.html[0].name === 'ref' && owner.html[0].start === ref.start &&
        ['templates', 'tables', 'links', 'external'].every(key => !owner[key].length);
}
