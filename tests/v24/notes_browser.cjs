'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.resolve(__dirname, '../v223/browser.cjs');
let harness = fs.readFileSync(fixture, 'utf8');
const bank = '\n<ref name="fonte">{{Citar web|url=https://example.org|título=Fonte}}</ref>\n';
const note = 'Uma explicação completa sobre o assunto para quem lê o verbete.';
const base = "'''Exemplo''' é um tema.";
const ref = '<ref name="fonte" />';
const combined = '{{Notas e referências|refs=' + bank + '}}';
const cases = [
    {title:'Exemplo', source:base + '{{Nota|' + note + '}}' + ref + '\n\n' + combined + '\n', noteCount:1, combined:true, bank},
    {title:'Exemplo', source:base + ref + '\n\n' + combined + '\n', noteCount:0, combined:false, bank},
    {title:'Exemplo', source:base + '{{Nota|identificador}} [[#endnote_identificador|Nota]]' + ref + '\n\n' + combined + '\n',
        noteCount:0, combined:true, bank, legacy:true},
];
for (const [i, filename] of process.argv.slice(4).entries()) {
    const source = fs.readFileSync(filename, 'utf8');
    const noteCount = [...source.matchAll(/\{\{Nota\|/g)].length;
    assert(noteCount > 0);
    cases.push({title:i === 0 ? 'Comet (navegador)' : 'GGUF', source, noteCount, combined:true, checkOriginalBank:true});
}

function replace(needle, value) {
    assert.equal(harness.split(needle).length, 2);
    harness = harness.replace(needle, () => value);
}

replace("const suppliedDrafts = process.argv[4] ? JSON.parse(fs.readFileSync(process.argv[4], 'utf8')) : null;",
    'const suppliedDrafts = ' + JSON.stringify(cases) + ';');
const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf('    check(mutations === 0', start);
assert(start > 0 && end > start);
harness = harness.slice(0, start) + String.raw`
    const longDraftResults = [];
    for (const bundle of ['split', 'complete']) for (const [index, draft] of longDrafts.entries()) {
        console.log(JSON.stringify({event:'starting',suite:'notes',bundle,index}));
        await test('notes-' + bundle + '-' + index, async () => {
            await load('long-adjust', {draft:String(index),title:draft.title,bundle});
            check(await source() === draft.source, 'Exact text in the editor');
            const readDraft = await source();
            await click('.ajg-run');
            await wait('!RevisaWiki.processing.active && (' +
                'document.querySelector(".ajg-run")?.dataset.codeChecked==="true" || ' +
                '!document.querySelector(".ajg-result")?.hidden)', 'Review finished', 75000);
            const result = await source();
            check([...result.matchAll(/\{\{Nre\|/g)].length === draft.noteCount, 'Preserve the resolved notes');
            check(/\{\{Notas e referências(?=[|}])/.test(result) === draft.combined, 'Select the correct collector');
            if (draft.bank) check(result.includes('|refs=' + draft.bank), 'Named reference bank');
            if (draft.legacy) check(result.includes('{{Nota|identificador}} [[#endnote_identificador|Nota]]'), 'Preserve a real anchor');
            if (draft.checkOriginalBank && readDraft.includes('|refs=')) {
                const before = await read('RevisaWiki.v2221ReferenceRows(' + JSON.stringify(readDraft) + ').find(r=>r.descriptor.combined)?.descriptor.bank');
                const after = await read('RevisaWiki.v2221ReferenceRows(' + JSON.stringify(result) + ').find(r=>r.descriptor.combined)?.descriptor.bank');
                check(typeof before === 'string' && before === after, 'Frozen named bank was retained byte for byte');
            }
            if (result !== readDraft) {
                check(await read('/^\\d+ ajustes?/.test(document.querySelector(".ajg-result-count")?.textContent.trim())'), 'Count is ready at completion');
                await click('.ajg-undo');
                check(await source() === readDraft, 'Undo restores the exact editor source');
            }
        });
    }
` + harness.slice(end);
const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness, fixture);
