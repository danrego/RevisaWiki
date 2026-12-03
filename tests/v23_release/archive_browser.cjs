'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const file = path.join(__dirname, '../v223/browser.cjs');
const fixture = fs.readFileSync(file, 'utf8');
const start = fixture.indexOf("    await test('split-installation-and-undo'");
const end = fixture.indexOf('    check(mutations === 0', start);
assert(start >= 0 && end > start);
const tests = String.raw`
    const longDraftResults = [];
    const pair = "O documento tem duas fontes.<ref name=\"uma\">{{Citar web|url=https://www.example.org/fontes/uma|título=Documento público}}</ref>" +
        '<ref name="duas">{{Citar web|url=https://www.example.org/fontes/uma|título=Documento público}}</ref>\n\n{{Referências}}';
    const undoButton = '#revisawiki-archive-undo';
    const editText = text => driver.evaluate('__rw219UI.write(' + JSON.stringify(text) + ')');
    const archiveDate = '|arquivodata=2020-10-08';
    for (const bundle of ['split', 'complete']) {
        await test('partial-archive-undo-preserves-identity-and-summary-' + bundle, async () => {
            await load('plain', { bundle });
            await editText(pair);
            await click(control);
            await idle();
            check(await summary() === 'Arquivamento de 2 referências', 'Both archive changes have been applied');
            check(await read('__rw219UI.outbound.length') === 1, 'Identical requests are shared');
            const archived = await source();
            await editText(archived.replace('Documento público', 'Correção manual'));
            await click(undoButton);
            check(await summary() === 'Arquivamento de 1 referência', 'An owned summary counts one pending undo');
            const partial = (await source()).split('name="duas"')[0];
            check(partial.includes('Correção manual') && partial.includes(archiveDate), 'Conflicting change remains');
            check(await read('!document.querySelector(' + JSON.stringify(undoButton) + ').hidden'), 'Retry is available');
            await editText((await source()).replace('Correção manual', 'Documento público'));
            await click(undoButton);
            check(await source() === pair && await summary() === '', 'The retry restores only the remaining change');
        });
    }
    await test('a-replaced-named-owner-must-not-be-undone', async () => {
        await load('plain');
        await editText(pair);
        await click(control);
        await idle();
        const changed = (await source()).replace('name="uma"', 'name="nova"');
        await editText(changed);
        await click(undoButton);
        const restored = await source();
        check(restored.includes('name="nova"') && restored.includes(archiveDate), 'A same-body replacement remains intact');
        check(!restored.slice(restored.indexOf('name="duas"')).includes(archiveDate), 'The independent reference was undone');
    });
    await test('draft-changed-before-sending-provider-request', async () => {
        await load('plain');
        const observeDraft = () => {
            const cancel = document.querySelector('#revisawiki-archive-cancel');
            const status = cancel.parentNode.querySelector('[role=status]');
            const observer = new MutationObserver(() => {
                if (!status.textContent.startsWith('Referências consultadas 0 de ')) return;
                observer.disconnect();
                __rw219UI.write('Rascunho mais recente.\n' + __rw219UI.read());
            });
            observer.observe(status, { childList: true, characterData: true, subtree: true });
        };
        await driver.evaluate('(' + observeDraft.toString() + ')()');
        await click(control);
        await idle();
        check((await source()).startsWith('Rascunho mais recente.'), 'Manual edit is retained');
        check(await read('__rw219UI.outbound.length') === 0, 'No request used the stale draft');
        check((await archiveStatus()).startsWith('O rascunho mudou antes da busca.'), 'A distinct outcome is visible');
    });
`;
const runner = new Module(file, module);
runner.filename = file;
runner.paths = Module._nodeModulePaths(path.dirname(file));
runner._compile(fixture.slice(0, start) + tests + fixture.slice(end), file);
