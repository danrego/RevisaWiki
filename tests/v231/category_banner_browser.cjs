'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.resolve(__dirname, '../v223/browser.cjs');
let harness = fs.readFileSync(fixture, 'utf8');
function replace(before, after) {
    assert.equal(harness.split(before).length, 2, before);
    harness = harness.replace(before, () => after);
}

replace('    const nativeFetch = window.fetch;', String.raw`
    if (scenario === 'category-banner') {
        const Api = mw.Api;
        mw.Api = function (...args) {
            const instance = new Api(...args);
            const post = instance.post;
            instance.post = params => {
                if (params.action !== 'parse') return post(params);
                const withNotice = params.text.includes('{{Sem categoria');
                const tableCell = query.has('tableRisk') && !withNotice
                    ? 'Célula alterada na prévia' : 'Conteúdo da tabela do artigo';
                const html = '<div class="mw-parser-output"><p>Texto fictício conferido.</p>' +
                    (withNotice ? '<table class="box-Sem&#95;cat ambox" role="presentation"><tr><td class="mbox-text">' +
                        '<b>Este artigo não está em nenhuma categoria</b></td></tr></table>' : '') +
                    '<table class="wikitable"><tr><td>' + tableCell + '</td></tr></table></div>';
                return Promise.resolve({parse:{title:params.title,text:html,parsewarnings:[]}});
            };
            return instance;
        };
    }
    const nativeFetch = window.fetch;`);
replace('        if (address.origin === location.origin) return nativeFetch(request, options);', String.raw`
        if (address.origin === location.origin) return nativeFetch(request, options);
        if (scenario === 'category-banner' && address.origin + address.pathname === 'https://pt.wikipedia.org/w/api.php') {
            if (options.credentials !== 'omit') throw Error('Unexpected credential use');
            const params = options.method === 'POST' ? options.body : address.searchParams;
            qa.outbound.push({method:options.method, action:params.get('action'), text:params.get('text')});
            const tracker = { category: '!Artigos_sem_categoria', hidden: true };
            if (params.get('action') === 'parse' && options.method === 'POST') {
                const categories = [tracker];
                if (params.get('text').includes('[[Categoria:Botânica]]')) categories.push({category:'Botânica'});
                return Response.json({parse:{title:params.get('title'),categories,parsewarnings:[]}});
            }
            if (params.get('action') === 'query' && options.method === 'GET' && params.get('titles') === 'Categoria:Botânica') {
                return Response.json({query:{pages:[{ns:14,title:'Categoria:Botânica',pageid:37}]}});
            }
            throw Error('Unexpected category read');
        }`);
const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf(".catch(error => { console.error(error); process.exitCode = 1; }).finally", start);
assert(start > 0 && end > start);
harness = harness.slice(0, start) + String.raw`
    const original = "{{Sem categoria}}\n\n'''Exemplo''' é um verbete.\n\n{{Portal3|Botânica}}\n\n[[Categoria:Botânica]]\n";
    const revised = original.slice(original.indexOf("'''"));
    for (const bundle of ['split', 'complete']) {
        await test('category-banner-' + bundle, async () => {
            await load('category-banner', {bundle, preview:'1'});
            await driver.evaluate('__rw219UI.write(' + JSON.stringify(original) + ')');
            await click('.ajg-run');
            await wait('!RevisaWiki.processing.active && __rw219UI.workerStarts>0',
                'The local adjustment completes');
            assert.equal(await source(), revised, 'The obsolete notice disappears after native preview');
            check(await read('__rw219UI.outbound.length===2'), 'Only the read-only draft parse and category lookup run');
            check(await read('__rw219UI.outbound[0].text===' + JSON.stringify(original)), 'Reads the current unsaved draft');
            check(await read('RevisaWiki.processing.engine==="worker" || RevisaWiki.processing.engine==="staged"'),
                'Runs through the installed calculation flow');
            check(await read('document.querySelector(".ajg-result-count")?.textContent.includes("1 ajuste")'),
                'The single removal is reported');
            await click('.ajg-undo');
            check(await source() === original, 'Undo restores the whole draft');
        });
    }
    await test('category-banner-still-needed', async () => {
        const noCategory = original.replace('[[Categoria:Botânica]]\n', '').trimEnd() + '\n';
        await load('category-banner', {preview:'1'});
        await driver.evaluate('__rw219UI.write(' + JSON.stringify(noCategory) + ')');
        await click('.ajg-run');
        await wait('!RevisaWiki.processing.active && __rw219UI.outbound.length===1', 'Maintenance-only read completed');
        check(await read('__rw219UI.read().includes("{{Sem categoria}}")'), 'The notice remains when the article has no thematic category');
    });
    await test('category-banner-preserves-table-safety', async () => {
        await load('category-banner', {preview:'1', tableRisk:'1'});
        await driver.evaluate('__rw219UI.write(' + JSON.stringify(original) + ')');
        await click('.ajg-run');
        await wait('!RevisaWiki.processing.active && __rw219UI.workerStarts>0', 'Native table verification completed');
        check(await source() === original, 'An unrelated cell change in the native preview still blocks the candidate');
    });
    check(mutations === 0 && driver.errors.length === 0 && driver.blocked.length === 0, 'No form or external mutations');
    console.log(JSON.stringify({ version: manifest.version, browser: browserName, status: 'passed', cases: tests, checks,
        wikipediaWrites: 0 }));
})()` + harness.slice(end);

const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness, fixture);
