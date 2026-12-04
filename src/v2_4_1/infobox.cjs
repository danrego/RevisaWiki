'use strict';

const assert = require('node:assert/strict');

// Predefinição:Infobox (73035411) uses above/label/data.
// Predefinição:Infocaixa (70262218) and Módulo:Infocaixa (72782381)
// consume the existing Portuguese values in this exact form.
const nativeCall = String.raw`
function v241PortugueseInfobox(box) {
    if (!box || box.title !== 'Infobox') return false;
    const values = new Map();
    const rows = new Map();
    for (const field of box.fields) {
        if (field.positional || values.has(field.key) ||
            /[<>]|\{\{|[\u0000-\u0008\u000b\u000c\u000e-\u001f\uE000-\uF8FF]/u.test(field.value)) return false;
        values.set(field.key, field.value.trim());
        if (field.key === 'título') continue;
        const row = /^(rótulo|dados)([1-9][0-9]*)$/u.exec(field.key);
        if (!row || !Number.isSafeInteger(Number(row[2]))) return false;
        const bits = rows.get(row[2]) ?? 0;
        rows.set(row[2], bits | (row[1] === 'rótulo' ? 1 : 2));
    }
    const indexes = [...rows.keys()].map(Number).sort((a, b) => a - b);
    if (indexes.some((index, i) => index - (indexes[i - 1] ?? 0) > 50)) return false;
    return !!values.get('título') && rows.size > 0 &&
        [...rows].every(([index, bits]) => bits === 3 &&
            values.get('rótulo' + index) && values.get('dados' + index));
}
function v241PortugueseInfoboxEdit(raw, source, cfg) {
    if (cfg.infoboxes === false || cfg.multilingual === false ||
        !/^\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?[Ii]nfobox[ \t\r\n]*\|/u.test(raw)) return null;
    const box = v2221InfoboxRead(raw);
    if (!v241PortugueseInfobox(box)) return null;
    const at = source.indexOf(raw);
    if (at < 0 || source.indexOf(raw, at + raw.length) >= 0 || v24BioInside(source, at)) return null;
    const leading = source.slice(0, at);
    if (/(?:^|\n)={2,6}[^\n]/.test(leading)) return null;
    return { text: raw.slice(0, box.headerStart) + 'Infocaixa' + raw.slice(box.headerEnd), count: 1 };
}
`;

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, before);
    return source.replace(before, () => after);
}

function patchFactory(source) {
    const point = 'function v2221FocusedOwner(e){';
    source = replaceOnce(source, point, nativeCall + point);
    const owner = "||V24_BIO_NATIVE.has(t.title))return{title:t.title,parsed:t,profile:n};";
    source = replaceOnce(source, owner,
        "||V24_BIO_NATIVE.has(t.title)||v241PortugueseInfobox(t))return{title:t.title,parsed:t,profile:n};");
    const transform = 'if(r>12)return null;const additional=v24BioNativeBox(e,t,cfg);';
    return replaceOnce(source, transform,
        'if(r>12)return null;const local=v241PortugueseInfoboxEdit(e,t,cfg);if(local)return local;' +
        'const additional=v24BioNativeBox(e,t,cfg);');
}

module.exports = { patchFactory };
