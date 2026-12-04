'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.join(__dirname, '../v223/browser.cjs');
let script = fs.readFileSync(fixture, 'utf8');
function replace(before, after) {
    assert.equal(script.split(before).length, 2, before);
    script = script.replace(before, () => after);
}
replace("        if (!['https://archive.org/wayback/available', 'https://arquivo.pt/textsearch'].includes(address.origin + address.pathname)) {",
    String.raw`        const mock = query.get('archive251');
        if (mock === 'observe-fallback') {
            if (address.hostname === 'archive.org') return new Response('{"archived_snapshots":{}}', {
                headers: { 'content-type': 'application/json' },
            });
            await new Promise(resolve => { qa.finishArchiveFallback = resolve; });
            return new Response('{"response_items":[]}', { headers: { 'content-type': 'application/json' } });
        }
        if (mock === 'cdx' && address.origin === 'https://web.archive.org' && address.pathname === '/cdx/search/cdx') {
            const stamp = address.searchParams.get('from');
            const original = address.searchParams.get('url');
            return new Response(JSON.stringify([
                ['timestamp', 'original', 'mimetype', 'statuscode'],
                [stamp, original, 'application/pdf', '200'],
            ]), { headers: { 'content-type': 'application/json' } });
        }
        if (!['https://archive.org/wayback/available', 'https://arquivo.pt/textsearch'].includes(address.origin + address.pathname)) {`);
const start = script.indexOf("    await test('split-installation-and-undo'");
const end = script.indexOf('    check(mutations === 0', start);
assert(start >= 0 && end > start);
const tests = String.raw`
    const longDraftResults = [];
    for (const bundle of ['split', 'complete']) {
        await test('distinct-empty-statuses-' + bundle, async () => {
            await load('plain', { bundle });
            const bare = "'''Exemplo''' sem referências.";
            await driver.evaluate('__rw219UI.write(' + JSON.stringify(bare) + ')');
            await click(control);
            await idle();
            check(await archiveStatus() === 'Nenhuma referência elegível para arquivamento neste rascunho.',
                'The empty draft has its own state');
            const stored = "'''Exemplo''' usa fonte.<ref>{{Citar web|url=https://example.org/fonte|título=Fonte|arquivourl=https://web.archive.org/web/20201008030405/https://example.org/fonte|arquivodata=2020-10-08}}</ref>\n{{Referências}}";
            await driver.evaluate('__rw219UI.write(' + JSON.stringify(stored) + ')');
            await click(control);
            await idle();
            check(await archiveStatus() === 'As referências reconhecidas já têm cópias arquivadas.',
                'Existing archives have their own state');
            check(await source() === stored && await read('__rw219UI.outbound.length===0'),
                'The present archive is preserved without a provider request');
        });
        await test('provider-visible-while-waiting-' + bundle, async () => {
            await load('plain', { bundle, archive251: 'observe-fallback' });
            const before = await source();
            await click(control);
            await wait('typeof __rw219UI.finishArchiveFallback==="function"', 'Secondary provider started');
            check((await archiveStatus()).includes('Consultando Arquivo.pt'), 'Pending secondary provider is visible');
            await driver.evaluate('__rw219UI.finishArchiveFallback()');
            await idle();
            check(await archiveStatus() === 'Nenhuma cópia arquivada encontrada.', 'Well-formed empty responses settle');
            check(await source() === before, 'No capture preserves the article');
        });
        await test('pdf-proof-and-exact-undo-' + bundle, async () => {
            await load('plain', { bundle, archive251: 'cdx' });
            const before = "'''Exemplo''' usa fonte.<ref>{{Citar web|url=https://example.org/fonte.pdf|título=Fonte}}</ref>\n{{Referências}}";
            await driver.evaluate('__rw219UI.write(' + JSON.stringify(before) + '); __rw219UI.setSummary("Minúcias");');
            await click(control);
            await idle();
            check((await source()).includes('|arquivodata=2020-10-08'), 'An exact CDX record can prove the PDF capture');
            check(await read('__rw219UI.outbound.length===2'), 'Only availability and the bound metadata proof were requested');
            check(await summary() === 'Minúcias', 'An existing summary is preserved');
            await click('#revisawiki-archive-undo');
            check(await source() === before && await summary() === 'Minúcias', 'Undo restores the original draft exactly');
        });
    }
`;
const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(script.slice(0, start) + tests + script.slice(end), fixture);
