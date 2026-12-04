'use strict';

const assert = require('node:assert/strict');

// Legacy forwarding in Predefinição:Infobox (73035411), target module
// (72782381) and the native generic Infocaixa documentation (72974116).
const genericInfobox = String.raw`
const v242GenericBoxKeys = new Map(Object.entries({
    name: 'nome', title: 'cabeçalho', above: 'título', titulo: 'título',
    titleclass: 'cabeçalho-classe', titlestyle: 'cabeçalho-estilo',
    aboveclass: 'título-classe', abovestyle: 'título-estilo',
    bodyclass: 'classe', bodystyle: 'estilo', incorporada: 'incorporar',
    image: 'imagem', caption: 'legenda', imagestyle: 'imagem-estilo', captionstyle: 'legenda-estilo',
    imageclass: 'imagem-classe', subheader: 'subtítulo',
    subheaderclass: 'subtítulo-classe', subheaderstyle: 'subtítulo-estilo',
    headerclass: 'tópico-classe', headerstyle: 'tópico-estilo',
    labelstyle: 'rótulo-estilo', datastyle: 'dados-estilo',
    below: 'rodapé', belowstyle: 'rodapé-estilo', belowclass: 'rodapé-classe',
    'italic title': 'título em itálico',
}));
const v242GenericBoxPrefixes = new Map(Object.entries({
    header: 'tópico', label: 'rótulo', rotulo: 'rótulo', data: 'dados',
    image: 'imagem', caption: 'legenda', subheader: 'subtítulo',
    rowclass: 'classe-linha',
}));
const v242GenericBoxFirst = new Map([
    ['imagem1', 'imagem'], ['legenda1', 'legenda'], ['subtítulo1', 'subtítulo'],
]);
const v242GenericBoxSizes = new Map([
    ['imagem-tamanho', 'imagem'], ['image_size', 'imagem'], ['imagesize', 'imagem'],
    ['size2', 'imagem2'], ['imagem_tamanho2', 'imagem2'], ['image2_size', 'imagem2'],
]);

function v242GenericBoxHeader(raw) {
    return /^\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?Infobox[ \t\r\n]*(?:\||\}\})/iu.test(raw);
}

function v241PortugueseInfobox(box) {
    return box?.title === 'Infobox';
}

function v242GenericBoxKey(key) {
    const indexed = /^(header|label|rotulo|data|image|caption|subheader|rowclass)([1-9][0-9]*)$/.exec(key);
    const mapped = indexed ? v242GenericBoxPrefixes.get(indexed[1]) + indexed[2] : v242GenericBoxKeys.get(key) ?? key;
    return v242GenericBoxFirst.get(mapped) ?? mapped;
}

function v242GenericBoxImage(field, size) {
    const value = field.value.trim();
    if (!value || !size && /^(?:\[\[(?:Ficheiro|Imagem|Arquivo|File|Image):|\{\{)/iu.test(value)) return null;
    if (/^\[\[(?:Ficheiro|Imagem|Arquivo|File|Image):/iu.test(value)) return size ? false : null;
    const filename = value.replace(/^(?:Ficheiro|Imagem|Arquivo|File|Image):[ \t]*/iu, '');
    if (!/^[^#:\[\]{}<>|\r\n]+\.(?:png|jpe?g|gif|svg|webp|tiff?|bmp|avif)$/iu.test(filename)) return false;
    const leading = /^\s*/u.exec(field.value)[0];
    const trailing = /\s*$/u.exec(field.value)[0];
    return leading + '[[Ficheiro:' + filename + (size ? '|' + size : '') + ']]' + trailing;
}

function v242GenericBoxRows(keys) {
    const rowBlocks = new Set();
    const imageBlocks = new Set();
    const subtitleBlocks = new Set();
    for (const key of keys.keys()) {
        const row = /^(?:(tópico|dados|classe-linha|linha-estilo|class|rowstyle|rowcellstyle)|(imagem)|(subtítulo))([1-9][0-9]*)$/u.exec(key);
        if (!row) continue;
        const number = Number(row[4]);
        if (!Number.isSafeInteger(number)) return false;
        const size = row[1] ? 50 : 10;
        const blocks = row[1] ? rowBlocks : row[2] ? imageBlocks : subtitleBlocks;
        blocks.add(Math.floor((number - 1) / size));
    }
    if (keys.has('imagem')) imageBlocks.add(0);
    if (keys.has('subtítulo')) subtitleBlocks.add(0);
    return [rowBlocks, imageBlocks, subtitleBlocks].every(set => !set.size || [...set].every(block => block < set.size));
}

function v241PortugueseInfoboxEdit(raw, source, cfg, depth = 0) {
    if (depth > 12 || cfg.infoboxes === false || cfg.multilingual === false || !v242GenericBoxHeader(raw)) return null;
    const box = v2221InfoboxRead(raw);
    if (!v241PortugueseInfobox(box)) return null;
    const child = box.fields.some(field => field.key === 'child' && /^(?:yes|sim)$/i.test(field.value.trim()));
    const childTitle = child && box.fields.find(field => ['above', 'título', 'titulo'].includes(field.key) && field.value.trim());
    if (child && (!depth || box.fields.some(field => ['title', 'cabeçalho', 'aboveclass', 'abovestyle', 'título-classe', 'título-estilo'].includes(field.key) && field.value.trim()))) return null;
    const changes = [{ start: box.headerStart, end: box.headerEnd, text: 'Infocaixa' }];
    const fields = new Map(), sizes = new Map();
    for (const field of box.fields) {
        if (field.positional) continue;
        if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\uE000-\uF8FF]/u.test(field.value)) return null;
        const value = field.value.trim();
        const image = v242GenericBoxSizes.get(field.key);
        if (image && value) {
            if (sizes.has(image) || !/^(?:[1-9][0-9]{0,3}(?:x[1-9][0-9]{0,3})?|x[1-9][0-9]{0,3})px$/.test(value)) return null;
            sizes.set(image, { field, value });
        }
        // These legacy layout controls have no equivalent Infocaixa field.
        if (value && ['cellpadding', 'cellspacing', 'tamanho', 'abelstyle2'].includes(field.key)) return null;
        let key = v242GenericBoxKey(field.key);
        if (childTitle) {
            if (field === childTitle) key = 'tópico1';
            else {
                if (key === 'título') return null;
                const row = /^(tópico|rótulo|dados|classe-linha|linha-estilo|class|rowstyle|rowcellstyle)([1-9][0-9]*)$/u.exec(key);
                if (row) {
                    const shifted = Number(row[2]) + 1;
                    if (!Number.isSafeInteger(shifted)) return null;
                    key = row[1] + shifted;
                }
            }
        }
        if (fields.has(key)) return null;
        fields.set(key, field);
        if (key !== field.key) changes.push({ start: field.keyStart, end: field.keyEnd, text: key });
    }
    if (!v242GenericBoxRows(fields)) return null;
    for (const [key, field] of fields) {
        if (!/^imagem(?:[1-9][0-9]*)?$/u.test(key)) continue;
        const dimension = sizes.get(key);
        const replacement = v242GenericBoxImage(field, dimension?.value);
        if (replacement === false) return null;
        if (replacement !== null) {
            changes.push({ start: field.valueStart, end: field.valueEnd, text: replacement });
            if (dimension) {
                changes.push({ start: dimension.field.start - 1, end: dimension.field.end, text: '' });
                sizes.delete(key);
            }
        }
    }
    if (sizes.size) return null;
    // Reuse the protected value scanner so embedded generic child boxes follow
    // the same parameter migration without rewriting examples or reference text.
    const nested = /infobox/i.test(raw.slice(box.headerEnd)) ? b(v2221FocusedValueView(raw)).nodes : [];
    let nestedCount = 0;
    for (const node of nested) {
        if (node.depth !== 1 || node.size !== 2 || !v242GenericBoxHeader(raw.slice(node.start, node.end)) ||
            O(raw).refs.some(ref => ref.start <= node.start && node.end <= ref.end)) continue;
        const child = v241PortugueseInfoboxEdit(raw.slice(node.start, node.end), source, cfg, depth + 1);
        if (child && !changes.some(edit => edit.start < node.end && node.start < edit.end)) {
            changes.push({ start: node.start, end: node.end, text: child.text });
            nestedCount += child.count - 1;
        }
    }
    return { text: n(raw, changes), count: changes.length + nestedCount };
}
`;

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, before);
    return source.replace(before, () => after);
}

function patchFactory(source) {
    const begin = source.indexOf('function v241PortugueseInfobox(box) {');
    const end = source.indexOf('function v2221FocusedOwner(e){', begin);
    assert(begin >= 0 && end > begin, 'Missing 2.4.1 generic infobox reader');
    const transform = 'const local=v241PortugueseInfoboxEdit(e,t,cfg);if(local)return local;';
    source = replaceOnce(source.slice(0, begin) + genericInfobox + source.slice(end),
        transform, 'if(v242GenericBoxHeader(e))return v241PortugueseInfoboxEdit(e,t,cfg,r);');
    const plan = 'const t=[];if(!v2221FocusedScope(e,cfg)||cfg.infoboxes===false)return v222EditsPlan(e,t);const n=v2221FocusedNodes(e,cfg),r=n.filter(t=>v2221FocusedOwner(e.slice(t.start,t.end)));';
    source = replaceOnce(source, plan,
        'const t=[];const sectionBox=cfg.sectionOnly&&cfg.namespaceNumber===0;' +
        'const boxContext=sectionBox?{...cfg,sectionOnly:false}:cfg;' +
        'if(!v2221FocusedScope(e,boxContext)||cfg.infoboxes===false)return v222EditsPlan(e,t);' +
        'const n=v2221FocusedNodes(e,boxContext),r=n.filter(t=>{const raw=e.slice(t.start,t.end);' +
        'return sectionBox?v242GenericBoxHeader(raw):v2221FocusedOwner(raw)});');
    source = replaceOnce(source, 'const split=v24InfoboxFollowingLead(e,n,cfg);if(i||split)',
        'const split=sectionBox?null:v24InfoboxFollowingLead(e,n,cfg);if(i||split)');
    const format = 'function v2221FocusedInfoboxFormat(e,cfg={}){';
    return replaceOnce(source, format, format + 'if(v242GenericBoxHeader(e))return null;');
}

module.exports = { patchFactory };
