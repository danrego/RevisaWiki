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

replace('const suppliedDrafts = process.argv[4] ?', 'const suppliedDrafts = false ?');
replace('    const nativeFetch = window.fetch;', String.raw`
    if (scenario === 'reference-banner') {
        const Api = mw.Api;
        qa.referenceBannerParses = [];
        mw.Api = function (...args) {
            const instance = new Api(...args);
            const post = instance.post;
            instance.post = params => {
                if (params.action !== 'parse') return post(params);
                qa.referenceBannerParses.push({text: params.text, prop: params.prop});
                const supplied = window.__rwReferenceBannerNative?.find(row => row.source === params.text);
                if (supplied) return Promise.resolve({parse: supplied.parse});
                const settings = query.get('settings');
                const withNotice = /^\s*\{\{(?:[Ff]ormatar referências?|[Ff]-(?:fontes|ref)|Predefinição:Formatar_referências)(?=[|}])/m.test(params.text);
                if (settings === 'offline' || settings === 'candidate-offline' && !withNotice) {
                    return Promise.reject(Error('Fixture network failure'));
                }
                const metadata = 'rft.btitle=Relato&amp;rft.au=Ana+Exemplo&amp;rft.date=2021';
                const cite = '<cite class="citation web"><a class="external text" href="https://example.org">Relato</a></cite>';
                const coins = '<span class="Z3988" title="' +
                    (settings === 'title-only' ? 'rft.btitle=Relato' : metadata) + '"></span>';
                const formatted = settings === 'bare-url' ? '<a class="external text" href="https://example.org">Relato</a>' :
                    settings === 'missing-ref' ? '<strong class="error mw-ext-cite-error">Referência sem definição</strong>' :
                    settings === 'empty' ? '' : cite + coins;
                const notes = settings === 'note' ? '<ol class="references" data-mw-group="nota">' +
                    '<li id="cite_note-2"><span class="reference-text">Nota explicativa.</span></li></ol>' : '';
                const body = '<p>Texto. <sup class="reference"><a href="#cite_note-1">1</a></sup></p>' +
                    '<table class="wikitable"><tr><td>' +
                    (settings === 'changed-table' && !withNotice ? 'Célula alterada' : 'Célula preservada') + '</td></tr></table>' +
                    notes + (formatted ? '<ol class="references"><li id="cite_note-1"><span class="reference-text">' +
                        formatted + '</span></li></ol>' : '');
                const box = '<style data-mw-deduplicate="TemplateStyles:r123">.mw-parser-output .ambox{border:1px}' +
                    '.mw-parser-output .ambox-style{color:inherit}</style><table class="box-Formatar&#95;referências ambox"' +
                    ' role="presentation"><tr><td class="mbox-text">Referências precisam de formatação</td></tr></table>';
                const text = '<div class="mw-parser-output">' + (withNotice && settings !== 'hidden' ? box : '') + body + '</div>';
                const categories = [{category: 'Tópico', sortkey: ''}];
                if (withNotice) categories.push({category:'!Artigos_que_carecem_de_formatação_de_referências', hidden:true});
                if (settings === 'hidden-warning') categories.push({category:'!CS1_manut:_Nomes_múltiplos:_lista_de_autores', hidden:true});
                return Promise.resolve({parse: {title: params.title, text, parsewarnings: [], categories}});
            };
            return instance;
        };
    }
    const nativeFetch = window.fetch;`);

replace('    if (document.getElementById(\'wpTextbox1\')) qa.write(current);', String.raw`
    if (document.getElementById('wpTextbox1')) qa.write(current);
    window.__rwReferenceBannerNative = [];
`);
const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf(".catch(error => { console.error(error); process.exitCode = 1; }).finally", start);
assert(start > 0 && end > start);
harness = harness.slice(0, start) + String.raw`
    const banner = '{{Formatar referências|data=junho de 2024}}';
    const citation = '{{Citar web|url=https://example.org|título=Relato|autor=Ana Exemplo|data=2021}}';
    const body = "'''Exemplo''' é um verbete.<ref>" + citation + '</ref>\n\n{{Referências}}\n';
    const withBanner = banner + '\n\n' + body;
    const clean = body;
    async function adjust(text, options = {}, nativeRows = []) {
        await load('reference-banner', { preview:'1', ...options });
        const input = JSON.stringify(text);
        await driver.evaluate('__rwReferenceBannerNative=' + JSON.stringify(nativeRows) + ';__rw219UI.write(' + input + ')');
        await click('.ajg-run');
        await wait('!RevisaWiki.processing.active && __rw219UI.workerStarts>0', 'Adjustment finished');
        return source();
    }
    async function assertResult(actual, expected, message) {
        const requests = await read('__rw219UI.referenceBannerParses');
        assert.equal(actual, expected, message + '. Requests: ' + JSON.stringify(requests.map(r => ({
            categories: r.prop.includes('categories'), withNotice: r.text.includes('Formatar referências'),
        }))) + '. Status: ' + await read('document.querySelector(".ajg-status").textContent'));
    }
    for (const bundle of ['split', 'complete']) {
        await test('forgotten-reference-banner-' + bundle, async () => {
            await assertResult(await adjust(withBanner, {bundle}), clean, 'Removes the notice from an already clean draft');
            check(await read('__rw219UI.referenceBannerParses.length===2'), 'Only bounded native before-and-after requests');
            check(await read('document.querySelector(".ajg-result-count")?.textContent.includes("1 ajuste ")'),
                'Reports one adjustment');
            await click('.ajg-undo');
            check(await source() === withBanner, 'Undo restores the whole draft');
        });
    }
    await test('other-fixes-also-applied', async () => {
        const original = withBanner.replace('é um verbete.', 'é um verbete .');
        await assertResult(await adjust(original), clean, 'Removes the notice after an independent automatic adjustment');
        check(await read('document.querySelector(".ajg-result-count")?.textContent.includes("2 ajustes")'),
            'Adds the banner to the same retained adjustment count');
        await click('.ajg-undo');
        check(await source() === original, 'Undo restores both changes');
    });
    for (const settings of ['bare-url', 'title-only', 'missing-ref', 'empty', 'hidden-warning',
        'changed-table', 'offline', 'candidate-offline']) {
        await test('keep-banner-' + settings, async () => {
            await assertResult(await adjust(withBanner, {settings}), withBanner, 'Keeps the notice if the check does not pass');
            if (['bare-url','title-only','missing-ref','empty','hidden-warning'].includes(settings)) {
                check(await read('__rw219UI.referenceBannerParses.length===1'), 'Skips the second parse when references need work');
            }
        });
    }
    await test('optional-failure-preserves-other-adjustments', async () => {
        const original = withBanner.replace('é um verbete.', 'é um verbete .');
        await assertResult(await adjust(original, {settings:'candidate-offline'}), withBanner,
            'A failed notice check keeps the unrelated punctuation fix');
    });
    for (const [id, original, settings] of [
        ['alias', withBanner.replace(banner, '{{f-fontes}}'), 'note'],
        ['prefix', withBanner.replace(banner, '{{Predefinição:Formatar_referências}}'), 'note'],
        ['hidden', withBanner.replace(banner, '{{Formatar referências|esconder=sim}}'), 'hidden'],
    ]) {
        await test(id, async () => {
            await assertResult(await adjust(original, {settings}), clean, 'Removes verified notice variation');
        });
    }
    for (const [id, original, options] of [
        ['no-notice', body, {}],
        ['preview-disabled', withBanner, {preview:'0'}],
        ['unverified-case', withBanner.replace('Formatar referências', 'Formatar Referências'), {}],
        ['nested', withBanner.replace(banner, '{{Exemplo|' + banner + '}}'), {}],
        ['comment', withBanner.replace(banner, '<!-- ' + banner + ' -->'), {}],
        ['nonliteral-argument', withBanner.replace('junho de 2024', '[[Junho]]'), {}],
    ]) {
        await test(id, async () => {
            check((await adjust(original, options)).includes(original.split('\n')[0]), 'Protected input stays as written');
            check(await read('__rw219UI.referenceBannerParses.length===0'), 'No notice preview needed');
        });
    }
    if (process.argv[4]) {
        const frozen = JSON.parse(fs.readFileSync(process.argv[4], 'utf8'));
        for (const item of frozen) {
            await test('native-' + item.id, async () => {
                await assertResult(await adjust(item.source, {title: item.title, settings:'offline'}, item.responses),
                    item.expected, item.id);
            });
        }
    }
    check(mutations === 0 && driver.errors.length === 0 && driver.blocked.length === 0, 'No writes or form submissions');
    console.log(JSON.stringify({version: manifest.version, browser: browserName, status:'passed', cases:tests, checks, wikipediaWrites:0}));
})()` + harness.slice(end);

const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness, fixture);
