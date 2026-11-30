const V223_CAPTION_BOXES = {
    'info/biografia': ['legenda', 'imagem_legenda', 'desc'],
    'info/futebolista': ['imagem_legenda'],
    'info/ator': ['descrição', 'legenda', 'imagem_legenda'],
    'info/filme': ['legenda', 'descrição', 'imagem_legenda', 'legenda_imagem', 'legenda imagem'],
};

function v223ArticleScope(cfg) {
    return cfg.namespaceNumber === 0 && !cfg.discussionPage && !cfg.pageRedirect &&
        !cfg.pageDisambiguation && (!cfg.contentModel || cfg.contentModel === 'wikitext') &&
        (!cfg.model || cfg.model === 'wikitext') && cfg.markup !== false;
}

function v223SourcePlan(source, edits) {
    const ordered = edits.filter(edit => source.slice(edit.start, edit.end) !== edit.text)
        .sort((a, b) => a.start - b.start || a.end - b.end);
    const disjoint = ordered.every((edit, i) => i === 0 || ordered[i - 1].end <= edit.start);
    return { source, sourceHash: v24SyntaxHash(source), text: disjoint ? v24SyntaxApply(source, ordered) : source,
        edits: disjoint ? ordered : [] };
}

function v223CaptionPeriod(value) {
    const trimmed = value.trimEnd();
    if (!trimmed.endsWith('.') || /[<>{}"“”«»\r\n]|''|https?:\/\/|&[a-z#]/i.test(trimmed)) return -1;
    const visible = trimmed.slice(0, -1).replace(/\[\[([^\[\]|\r\n]+)(?:\|([^\[\]|\r\n]+))?\]\]/g,
        (_, target, label) => label ?? target);
    if (!/[\p{L}\p{N})]$/u.test(visible) || /[.!?…[\]]/.test(visible) || !/\p{L}/u.test(visible) ||
        !/\s/u.test(visible.trim()) || /(?:^|[\s(])(?:etc|ex|p|pp|sr|sra|dr|dra|prof|profa|av|ed|vol|fig|aprox|c|tel|nos?|n\.º|séc|[A-Z])\)?$/iu.test(visible) ||
        /(?:^|\s)\p{Lu}{2,4}$/u.test(visible) || /(?:^|\s)\d+[.,]\d+$/.test(visible)) return -1;
    return trimmed.length - 1;
}

function v223ImageParts(body, gallery) {
    const parts = v24SyntaxParts(body);
    if (!parts || parts.length < 2) return null;
    const file = parts[0].text.trim();
    const namespace = /^(?:ficheiro|imagem|arquivo|file|image)\s*:/i;
    if ((!gallery && !namespace.test(file)) || /^:/.test(file) ||
        !/^[^<>{}[\]|:\r\n]+\.(?:avif|gif|jpe?g|png|svg|tiff?|webp)$/i.test(file.replace(namespace, '').trim())) return null;
    const options = /^(?:thumb(?:nail)?|miniatura|miniaturada|frame(?:less)?|sem[ _]moldura|framed|moldura|border|borda|right|left|center|none|direita|esquerda|centro|nenhum|upright|superior|baseline|sub|super|top|text-top|middle|bottom|text-bottom|\d*(?:x\d+)?\s*px)$/i;
    const parameters = /^(?:alt|link|lang|page|class|thumb|thumbnail|miniatura|upright|superiordireito|lossy|start|end|thumbtime)\s*=/i;
    const captions = parts.slice(1).filter(part => {
        const value = part.text.trim();
        return value && !options.test(value) && !parameters.test(value);
    });
    if (captions.length !== 1 || /^(?:\w+)\s*=/.test(captions[0].text.trim())) return null;
    if (!gallery && !parts.slice(1).some(part => /^(?:thumb(?:nail)?|miniatura|frame|framed|moldura)$/i.test(part.text.trim()))) return null;
    return captions[0];
}

function v223CaptionPlan(source, cfg = {}) {
    if (!v223ArticleScope(cfg) || cfg.imageCaptions === false || !/\[\[|<gallery|\{\{\s*info\//i.test(source)) {
        return v223SourcePlan(source, []);
    }
    const shield = v24SyntaxProtected(source);
    const context = v2221LayoutContext(source);
    const edits = [];
    function add(start, value) {
        const at = v223CaptionPeriod(value);
        if (at >= 0) edits.push(v2221LayoutEdit(start + at, start + at + 1, '', 'caption-terminal-period'));
    }
    for (const link of editorialWikiLinkRanges(shield.view)) {
        if (!/^\[\[(?:Ficheiro|Arquivo|Imagem|File|Image)\s*:/i.test(source.slice(link.start, link.start + 30)) ||
            source.slice(link.end - 2, link.end) !== ']]' || !v2221LayoutOutside(context, link.start, link.end)) continue;
        const caption = v223ImageParts(source.slice(link.start + 2, link.end - 2), false);
        if (caption) add(link.start + 2 + caption.start, caption.text);
    }
    for (const range of shield.ranges.filter(mark => mark.kind === 'gallery')) {
        const open = v24SyntaxTag(source, range.start);
        const closing = /<\/gallery\s*>$/i.exec(source.slice(range.start, range.end));
        if (!open || open.self || !closing || v24SyntaxContext(shield.view, range.start).templates.length) continue;
        const body = source.slice(open.end, range.end - closing[0].length);
        for (const line of body.matchAll(/^[^\r\n]+/gm)) {
            const caption = v223ImageParts(line[0], true);
            if (caption) add(open.end + line.index + caption.start, caption.text);
        }
    }
    for (const box of context.nodes) {
        const head = /^\{\{\s*([^{}|\r\n]{1,90})\s*(?=[|}])/.exec(source.slice(box.start, Math.min(box.end, box.start + 96)));
        const aliases = head && V223_CAPTION_BOXES[norm(v215TemplateTitle(head[1]))];
        if (!aliases) continue;
        const raw = source.slice(box.start, box.end);
        const fields = v222Fields(raw);
        if (!fields || !v2221LayoutOutside(context, box.start, box.end)) continue;
        const images = fields.fields.filter(field => ['imagem', 'Imagem', 'foto'].includes(field.key) && field.value.trim());
        const labels = fields.fields.filter(field => aliases.includes(field.key));
        if (images.length !== 1 || labels.length !== 1 ||
            !/^[^<>{}[\]|:\r\n]+\.(?:avif|gif|jpe?g|png|svg|tiff?|webp)$/i.test(images[0].value.trim()) ||
            /^(?:example|exemplo|no[ _-]?image|sem[ _-]?imagem|placeholder|replace[ _-]?this[ _-]?image)\b/i.test(images[0].value.trim())) continue;
        add(box.start + labels[0].valueStart, labels[0].value);
    }
    return v223SourcePlan(source, edits);
}

function v223CaptionProof(before, after, plan, cfg) {
    return v222PlanProof(before, after, plan, cfg, v223CaptionPlan);
}
