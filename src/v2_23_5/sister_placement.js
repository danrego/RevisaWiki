// A single-level list item containing only a sister-project box has no
// article text to move with the box. Keep nested items with their parent.
function v2235SisterListItem(source, node, context) {
    const line = v2221LayoutWholeLine(source, node);
    if (!/^\*[ \t]*$/.test(source.slice(line.start, node.start)) ||
        /[\r\n]/.test(source.slice(node.start, node.end)) ||
        !/^[ \t]*\r?$/.test(source.slice(node.end, line.end))) return null;
    const end = line.next < 0 ? line.end : line.next + 1;
    if (!v2221LayoutOutside(context, line.start, end)) return null;
    // Earlier spacing rules can turn "*:" into "* :". Preserve either form.
    if (/^(?:[ \t]*\r?\n)*[ \t]*\*[ \t]*[*#:;]/.test(context.view.slice(end))) return null;
    return { start: line.start, end, text: '' };
}

function v2221LayoutSisterEdits(source, cfg = {}) {
    if (cfg.endMatter === false) return [];
    const context = v2221LayoutContext(source);
    const sections = v2221LayoutSections(source, context);
    const priority = ['Ver também', 'Ligações externas', 'Leitura adicional', 'Leituras adicionais'];
    let destination = null;
    for (const title of priority) {
        const matches = sections.filter(section => section.level === 2 &&
            section.title.toLocaleLowerCase('pt') === title.toLocaleLowerCase('pt'));
        if (matches.length > 1) return [];
        if (matches.length === 1) {
            destination = matches[0].bodyStart;
            if (source[destination - 1] === '\r' && source[destination] === '\n') destination--;
            break;
        }
    }

    let boxes = [];
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!v2221LayoutSister(raw) || !v2221LayoutMovableSister(raw)) continue;
        if (v2221LayoutLoose(source, node, context)) {
            boxes.push({ ...node, raw, removal: v2221LayoutRemove(source, node) });
        } else if (sections.some(section => section.eligible && section.bodyStart <= node.start &&
                node.end <= section.end)) {
            const removal = v2235SisterListItem(source, node, context);
            if (removal) boxes.push({ ...node, raw, removal });
        }
    }
    if (!boxes.length) return [];
    if (destination === null) {
        const refs = context.nodes.filter(node => v2221LayoutLoose(source, node, context) &&
            v2221LayoutNamed(source.slice(node.start, node.end), ['Referências', 'Notas e referências']));
        if (refs.length !== 1) return [];
        destination = refs[0].end;
    }
    boxes = boxes.filter(node => v2221LayoutSisterCrossingKnown(source, context, destination, node.start, cfg));
    if (!boxes.length) return [];
    const newline = v2221LayoutNewline(source);
    const body = boxes.map(node => node.raw).join(newline);
    const leadingSpace = /^[ \t\r\n]*/.exec(source.slice(destination))[0];
    const start = destination + leadingSpace.length;
    if (source.startsWith(body, start) &&
        boxes.every((node, i) => i === 0 || !source.slice(boxes[i - 1].end, node.start).trim())) return [];
    if (boxes.some(({ removal }) => removal.start < destination && destination < removal.end)) return [];
    const listItemMoved = boxes.some(node => node.removal.start < node.start);
    const separator = listItemMoved && /^[\r\n]/.test(source.slice(destination, destination + 1)) ? '' : newline;
    return [
        ...boxes.map(({ removal, raw }) => ({ ...removal, count: 1,
            kind: 'v2221-sister-existing-call-move', proof: { raw } })),
        v2221LayoutEdit(destination, destination, newline + body + separator,
            'v2221-sister-fallback-destination', 0, { priority, destination }),
    ];
}

// Count the observed placement as one adjustment. Check that the same
// complete call appears on its own line, and compare everything else as usual.
function v2235CountSisterPlacement(before, after, cfg) {
    if (!/^\*[ \t]*\{\{/m.test(before) || v2222NonWikitext(cfg)) return null;
    const original = v2221LayoutContext(before);
    let final;
    const previousRows = [];
    const updatedRows = [];
    const events = [];
    for (const node of original.nodes) {
        const line = v2221LayoutWholeLine(before, node);
        if (before[line.start] !== '*') continue;
        const raw = before.slice(node.start, node.end);
        if (!v2221LayoutSister(raw) || !v2221LayoutMovableSister(raw) ||
            before.indexOf(raw) !== before.lastIndexOf(raw)) continue;
        const oldRow = v2235SisterListItem(before, node, original);
        if (!oldRow) continue;
        const start = after.indexOf(raw);
        const end = start + raw.length;
        if (start < 0 || after.lastIndexOf(raw) !== start || (start > 0 && after[start - 1] !== '\n')) continue;
        const suffix = /^[ \t]*(?:\r?\n|$)/.exec(after.slice(end));
        if (!suffix) continue;
        final ??= v2221LayoutContext(after);
        if (!final.nodes.some(target => target.start === start && target.end === end) ||
            !v2221LayoutOutside(final, start, end)) continue;
        previousRows.push(oldRow);
        updatedRows.push({ start, end: end + suffix[0].length, text: '' });
        events.push({ id: 'sister-project-placement:' + node.start, kind: 'sister-project-placement', count: 1 });
    }
    return events.length ? { before: v24SyntaxApply(before, previousRows),
        after: v24SyntaxApply(after, updatedRows), events } : null;
}

function v2221LayoutListPartition(body, cfg = {}) {
    const context = v2221LayoutContext(body);
    const extracted = [];
    for (const node of context.nodes) {
        const raw = body.slice(node.start, node.end);
        const sister = v2221LayoutSister(raw) && v2221LayoutMovableSister(raw);
        if (sister) {
            const removal = v2235SisterListItem(body, node, context);
            if (removal) {
                extracted.push({ ...node, removal });
                continue;
            }
        }
        if (v2221LayoutLoose(body, node, context) &&
            (sister ||
                ['navbox', 'authority', 'taxonbar', 'portal', 'stub'].includes(v2221LayoutFooterKind(raw, cfg))) &&
            templates(raw).nodes.length === 1 && !/[<>]|\{\{\{/.test(raw) && v2221LayoutFields(raw) !== null) {
            extracted.push(node);
        }
    }
    const bullets = [...context.view.matchAll(/^\*(?!\*)/gm)];
    const last = bullets.at(-1)?.index ?? body.length;
    extracted.push(...v2221LayoutCategoryItems(body, context).filter(node => node.start > last));
    extracted.sort((left, right) => left.start - right.start);
    return {
        body: v24SyntaxApply(body, extracted.map(node => node.removal ?? v2221LayoutRemove(body, node))).trim(),
        blocks: extracted.map(node => body.slice(node.start, node.end)),
        extracted,
    };
}
