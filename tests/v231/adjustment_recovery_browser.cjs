'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.resolve(__dirname, '../v223/browser.cjs');
let harness = fs.readFileSync(fixture, 'utf8');
const anchor = '    const nativeFetch = window.fetch;';
assert.equal(harness.split(anchor).length, 2);
harness = harness.replace(anchor, () => String.raw`
    if (scenario.startsWith('adjustment-recovery')) {
        const Api = mw.Api;
        qa.checked = [];
        mw.Api = function (...args) {
            const instance = new Api(...args);
            const post = instance.post;
            instance.post = params => {
                if (params.action !== 'parse') return post(params);
                qa.checked.push(params.text);
                const hasLaterFix = params.text.includes('{{Portal3|Brasil}}');
                const movedBadField = params.text.includes('|acesso-url=registo');
                const linked = params.text.includes('[[Brasil]]');
                const settings = query.get('settings');
                if (settings === 'refused' && movedBadField) return result(true);
                if ((settings === 'refused' || settings === 'unavailable') && !linked &&
                    params.text.includes('[[Ficheiro:')) return Promise.reject(Error('Isolated preview failure'));
                if (settings === 'unavailable' && movedBadField) return Promise.reject(Error('Full-candidate preview failure'));
                if (settings === 'hold' && linked && !hasLaterFix) {
                    return new Promise(resolve => { qa.releasePreview = () => resolve(result(false)); });
                }
                return result(false);
                function result(error) {
                    const html = '<div class="mw-parser-output"><p>Texto exemplo.</p>' +
                        (error ? '<strong class="mw-ext-cite-error">Aviso fictício.</strong>' : '') + '</div>';
                    return Promise.resolve({parse:{title:params.title,text:html,parsewarnings:[]}});
                }
            };
            return instance;
        };
    }
    const nativeFetch = window.fetch;`);
const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf(".catch(error => { console.error(error); process.exitCode = 1; }).finally", start);
assert(start > 0 && end > start);
harness = harness.slice(0, start) + String.raw`
    const link = 'Texto com [[Brasil|Brasil]].';
    const fixedLink = link.replace('Brasil|Brasil', 'Brasil');
    const open = '{{Não fecha|1=\nOutro texto e [[Portugal|Portugal]].';
    const native = link + '<ref>{{Citar web|url=https://example.org/fonte|titulo=Fonte|url-acesso=registo}}</ref>' +
        '\n\n== Referências ==\n<references/>\n\n[[Image:Exemplo.jpg|thumb|Legenda]]\n\n{{Portal|Brasil}}';
    const status = () => read('document.querySelector(".ajg-status").textContent');
    const count = () => read('document.querySelector(".ajg-result-count").textContent');
    const write = text => driver.evaluate('__rw219UI.write(' + JSON.stringify(text) + ')');
    const done = () => wait('!RevisaWiki.processing.active && __rw219UI.workerStarts>0', 'Review completed');
    async function start(text, options = {}) {
        await load('adjustment-recovery', options);
        await write(text);
        await click('.ajg-run');
    }
    for (const bundle of ['split', 'complete']) {
        await test('partially-readable-draft-' + bundle, async () => {
            const original = link + '\n\n' + open;
            await start(original, {bundle});
            await done();
            assert.equal(await source(), fixedLink + '\n\n' + open);
            assert.match(await status(), /não conseguiu concluir parte da análise/);
            assert.equal(await count(), '1 ajuste aplicado');
            assert.match(await read('document.querySelector(".ajg-bytes").textContent'), /[−-]7\s*bytes/);
            assert.equal(await read('document.querySelector(".ajg-run").disabled'), false);
            await click('.ajg-undo');
            assert.equal(await source(), original);
        });
    }
    await test('no-safe-edits-in-unreadable-draft', async () => {
        await start(open);
        await done();
        assert.equal(await source(), open);
        assert.match(await status(), /Seu rascunho foi mantido/);
        assert.equal(await summary(), '');
    });
    await test('ordinary-completion', async () => {
        await start(link);
        await done();
        assert.equal(await source(), fixedLink);
        assert.equal(await status(), 'Código ajustado.');
    });
    await test('ordinary-no-op', async () => {
        await start(fixedLink);
        await done();
        assert.equal(await source(), fixedLink);
        assert.equal(await status(), 'Nenhuma alteração automática aplicada.');
    });
    for (const settings of ['refused', 'unavailable']) {
        await test('independent-preview-groups-' + settings, async () => {
            await start(native, {preview:'1', settings});
            await done();
            const actual = await source();
            const parses = await read('__rw219UI.checked');
            assert(actual.includes(fixedLink), 'Independent link fix survives');
            assert(actual.includes('{{Portal3|Brasil}}'), 'Footer group runs after a prior refusal');
            assert(actual.includes('|url-acesso=registo'), 'Unconfirmed edit is not applied');
            assert(parses.some(text => text.includes('|acesso-url=registo')), 'The initial candidate reached native verification');
            assert(parses.some(text => text.includes('{{Portal3|Brasil}}') &&
                text.includes('[[Brasil]]') && text.includes('|url-acesso=registo')), 'A distinct safe retry is native-checked');
            assert.match(await count(), /^[1-9]\d* ajustes? aplicados?$/);
            assert.match(await status(), /não conseguiu concluir parte da análise/);
            await click('.ajg-undo');
            assert.equal(await source(), native);
        });
    }
    await test('cancel-during-native-check', async () => {
        await start(link, {preview:'1',settings:'hold'});
        await wait('typeof __rw219UI.releasePreview==="function"', 'The candidate preview is pending');
        await click('.ajg-stop');
        await driver.evaluate('__rw219UI.releasePreview()');
        await wait('!RevisaWiki.processing.active', 'Cancelled review ended');
        assert.equal(await source(), link);
        assert.match(await status(), /cancelada/);
    });
    await test('typing-during-native-check', async () => {
        await start(link, {preview:'1',settings:'hold'});
        await wait('typeof __rw219UI.releasePreview==="function"', 'The candidate preview is pending');
        const edited = link + '\n\nParágrafo novo.';
        await write(edited);
        await driver.evaluate('__rw219UI.releasePreview()');
        await done();
        assert.equal(await source(), edited);
        assert.equal(await summary(), '');
    });
    check(mutations === 0 && driver.errors.length === 0 && driver.blocked.length === 0, 'No public mutations');
    console.log(JSON.stringify({version:manifest.version,browser:browserName,cases:tests,checks,wikipediaWrites:0}));
})()` + harness.slice(end);

const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness, fixture);
