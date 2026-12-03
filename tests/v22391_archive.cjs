'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

// Run against the exact supplied distribution in the local guarded editor fixture.
const fixture = path.join(__dirname, 'v223', 'browser.cjs');
const harness = fs.readFileSync(fixture, 'utf8');
const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf('    check(mutations === 0', start);
assert(start !== -1 && end > start);
const tests = String.raw`
    const longDraftResults = [];
    const ptLabel = 'Arquivar referências';
    const archiveDate = '|arquivodata=2020-10-08';
    for (const bundle of ['split', 'complete']) {
        const extra = bundle === 'complete' ? { bundle, adapter: 'codemirror' } : { bundle };
        await test('adjustment-archive-summary-and-both-undos-' + bundle, async () => {
            await load('plain', extra);
            check(await read("document.querySelector('#revisawiki-archive').textContent") === ptLabel,
                'The editor action uses the requested label');
            await driver.evaluate('__rw219UI.write("[[Ficheiro:Vista.jpg|miniatura|Vista da cidade.]]\\n\\n" + __rw219UI.read())');
            const original = await source();
            await click('.ajg-run');
            await wait("!RevisaWiki.processing.active && __rw219UI.read().includes('Vista da cidade]]') && __rw219UI.summary() === 'Minúcias'",
                'Ajustar código generated the summary');
            const adjusted = await source();
            check(adjusted !== original && !adjusted.includes(archiveDate), 'One archive search is still needed');
            await click(control);
            await idle();
            check((await source()).includes(archiveDate), 'Archive material applied to draft');
            check(await summary() === 'Minúcias', 'Archiving keeps the owned Minúcias summary');
            await click('#revisawiki-archive-undo');
            check(await source() === adjusted && await summary() === 'Minúcias',
                'Archive undo keeps the earlier adjustment and summary');
            await click('.ajg-undo');
            check(await source() === original && await summary() === '',
                'Original adjustment undo restores draft and original summary');
        });
        await test('manual-archive-summary-and-undo-' + bundle, async () => {
            await load('plain', extra);
            const manual = '  Conferência própria · página 123  ';
            await driver.evaluate('__rw219UI.setSummary(' + JSON.stringify(manual) + ')');
            const before = await source();
            await click(control);
            await idle();
            check((await source()).includes(archiveDate) && await summary() === manual,
                'An existing manual summary is preserved exactly');
            await click('#revisawiki-archive-undo');
            check(await source() === before && await summary() === manual, 'Archive undo preserves manual summary');
        });
    }
    await test('empty-archive-summary-and-undo', async () => {
        await load('plain');
        const before = await source();
        await click(control);
        await idle();
        check(await summary() === 'Arquivamento de 1 referência', 'Archiving can fill an empty summary');
        await click('#revisawiki-archive-undo');
        check(await source() === before && await summary() === '', 'An owned archive summary is undone');
    });
    await test('read-menu-archive-label', async () => {
        await load('plain', { scenario: 'view' });
        await wait("!!document.querySelector('#ca-revisawiki-archive')", 'Article menu available');
        check(await read("document.querySelector('#ca-revisawiki-archive').textContent") === ptLabel,
            'The article entry uses the same archive label');
        check(await read('__rw219UI.outbound.length===0'), 'Viewing the article causes no provider call');
    });
`;
const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness.slice(0, start) + tests + harness.slice(end), fixture);
