'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.resolve(__dirname, '../v223/browser.cjs');
const entry = '    qa.outbound = [];';
const harness = fs.readFileSync(fixture, 'utf8').replace(entry, () => entry + String.raw`
    if (query.has('editorRetry')) {
        const using = mw.loader.using;
        qa.editorCalls = 0;
        mw.loader.using = modules => {
            if (Array.isArray(modules) && modules.includes('jquery.textSelection') && ++qa.editorCalls === 1) {
                return Promise.reject(new Error('Dependência de edição indisponível no primeiro carregamento'));
            }
            return using(modules);
        };
    }
`);
const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf('    check(mutations === 0', start);
assert(start > 0 && end > start);

const tests = String.raw`
    const longDraftResults = [];
    const bundle = process.env.REVISAWIKI_EXECUTION_BUNDLE || 'split';
    const adjusted = () => wait('!RevisaWiki.processing.active && !document.querySelector(".ajg-run").disabled', 'Adjustment returned control');
    const mode = { bundle, title: 'Exemplo' };
    await load('adjust', mode);
    const original = await source();
    await click('.ajg-run');
    await adjusted();
    const expected = await source();
    check(expected !== original, 'Normal worker applied expected caption and citation changes');

    for (const adapter of ['visual', '2017']) {
        await test('detached-editor-' + adapter, async () => {
            await driver.navigate(origin + '/?' + new URLSearchParams({ case: 'adjust', adapter, ...mode }));
            await wait('window.RevisaWiki?.uiStatus === "ready"', 'Editor initialized');
            if (adapter === 'visual') check(await read('!document.querySelector(".ajg-run")'), 'Active visual editing is protected');
            await driver.evaluate('(' + function () {
                const surface = document.querySelector('.ve-ui-surface');
                const form = document.getElementById('editform');
                const field = form.elements.namedItem('wpTextbox1');
                field.value = window.__rw219UI.model;
                field.hidden = false;
                form.elements.namedItem('wpSummary').value = 'Resumo do editor';
                surface.remove();
                mw.hook('ve.deactivationComplete').fire();
            }.toString() + ')()');
            await wait('document.querySelector("#revisawiki-adjust-before-publish")', 'Classical source form is active again');
            await click('#revisawiki-adjust-before-publish');
            await adjusted();
            check(await read('document.getElementById("wpTextbox1").value') === expected, 'Active source form owns the edit');
            check(await read('__rw219UI.modelWrites===0 && document.getElementById("wpSummary").value==="Resumo do editor"'), 'Detached model and manual summary remain untouched');
        });
    }

    await test('watch-and-native-editor-events', async () => {
        await load('adjust', mode);
        await driver.evaluate('(' + function () {
            const form = document.getElementById('editform');
            const outer = document.createElement('form');
            const decoy = document.createElement('input');
            const field = document.createElement('input');
            decoy.name = field.name = 'wpWatchthis';
            decoy.type = field.type = 'checkbox';
            outer.append(decoy);
            form.before(outer);
            form.append(field);
            window.__rw219UI.nativeEvents = [];
            for (const name of ['input', 'change']) document.getElementById('wpTextbox1')
                .addEventListener(name, () => window.__rw219UI.nativeEvents.push(name));
        }.toString() + ')()');
        await click('.ajg-run');
        await adjusted();
        check(await read('document.querySelector("#editform [name=wpWatchthis]").checked && !document.querySelector("form:not(#editform) [name=wpWatchthis]").checked'), 'Only the active form is watched');
        check(await read('__rw219UI.nativeEvents.includes("input") && __rw219UI.nativeEvents.includes("change")'), 'Native edit recovery listeners can observe the update');
        check(await read('!__rw219UI.requests.some(entry=>/^Portal:/i.test(entry.parameters.titles||""))'),
            'A draft with no portal candidates does not query unrelated destinations');
    });

    for (const state of ['started', 'progress']) {
        await test('worker-silent-after-' + state, async () => {
            await load('adjust', mode);
            await driver.evaluate('(' + function (state) {
                const set = window.setTimeout.bind(window);
                window.setTimeout = (callback, delay, ...args) =>
                    set(callback, delay === 40000 ? 250 : delay, ...args);
                const Parent = window.Worker;
                window.Worker = class extends Parent {
                    postMessage(message, ...args) {
                        if (message?.type !== 'calculate') return super.postMessage(message, ...args);
                        const signal = { id: message.id, type: state, message: 'Conferindo ajustes…' };
                        queueMicrotask(() => this.onmessage?.({ data: signal }));
                    }
                };
                window.__rw219UI.setSummary('Resumo do editor');
            }.toString() + ')(' + JSON.stringify(state) + ')');
            await click('.ajg-run');
            await adjusted();
            check(await source() === expected && await summary() === 'Resumo do editor', 'Staged fallback yields the exact normal edit');
            check(await read('RevisaWiki.processing.engine === "staged" && /deixou de responder/.test(RevisaWiki.processing.workerFailure)'), 'Fallback occurs after a real worker acknowledgment or progress');
        });
    }

    await test('no-op-after-archive-keeps-summary', async () => {
        await load('plain', mode);
        const draft = '[[Ficheiro:Vista.jpg|miniatura|Vista da cidade.]]\n\n' + base;
        await driver.evaluate('__rw219UI.write(' + JSON.stringify(draft) + ')');
        await click('.ajg-run');
        await adjusted();
        check(await summary() === 'Minúcias', 'Adjustment generated the default summary');
        await click(control);
        await idle();
        const archived = await source();
        check(archived.includes('arquivodata=2020-10-08') && await summary() === 'Minúcias', 'Archiving preserved the prior summary');
        await click('.ajg-run');
        await adjusted();
        check(await source() === archived && await summary() === 'Minúcias', 'A no-op is not a reason to clear the valid summary');
    });

    await test('count-and-byte-balance-use-the-same-click', async () => {
        await load('plain', mode);
        const draft = '[[Ficheiro:Vista.jpg|miniatura|Vista da cidade.]]\n\nTexto.<ref>{{Cite web|title=Fonte|url=https://example.org}}</ref>\n\n{{Referências}}\n';
        await driver.evaluate('__rw219UI.write(' + JSON.stringify(draft) + '); RevisaWikiConfig.markup=false;');
        await click('.ajg-run');
        await adjusted();
        const first = await source();
        check(first.includes('Vista da cidade.]]') && await read('document.querySelector(".ajg-bytes").textContent') === '+3 bytes',
            'The first click changes the citation only');
        await driver.evaluate('RevisaWikiConfig.markup=true');
        await click('.ajg-run');
        await adjusted();
        check(await source() === first.replace('Vista da cidade.]]', 'Vista da cidade]]') &&
            await read('document.querySelector(".ajg-result-count").textContent==="1 ajuste aplicado" && document.querySelector(".ajg-bytes").textContent==="−1 bytes"'),
        'The second click counts one edit and one byte removed');
        await click('.ajg-undo');
        check(await source() === draft, 'Undo still restores the initial draft of the two edits');
    });

    for (const [field, url, scoped] of [['', '1', false], ['1', '', true], [null, '1', true]]) {
        await test('native-section-field-' + JSON.stringify([field, url]), async () => {
            await load('adjust', { ...mode, nativeWitness: '1' });
            await driver.evaluate('(' + function (value, section) {
                const field = document.getElementById('wpSection');
                if (value === null) field.remove();
                else {
                    const native = document.createElement('input');
                    native.type = 'hidden';
                    native.setAttribute('name', 'wpSection');
                    native.value = value;
                    field.replaceWith(native);
                }
                const url = new URL(location.href);
                if (section) url.searchParams.set('section', section);
                history.replaceState(null, '', url);
            }.toString() + ')(' + JSON.stringify(field) + ',' + JSON.stringify(url) + ')');
            await click('.ajg-run');
            await adjusted();
            const scope = await read('({field:document.querySelector("#editform [name=wpSection]")?.value??null,url:new URL(location.href).searchParams.get("section"),jobs:__rw219UI.nativeWitnessJobs.filter(job=>job.job.kind==="adjust").map(job=>job.job.options.sectionOnly)})');
            check(scope.jobs[0] === scoped, 'The selected scope matches the actual form: ' + JSON.stringify(scope));
        });
    }

    await test('transient-editor-module-retry', async () => {
        await driver.navigate(origin + '/?' + new URLSearchParams({ case: 'adjust', ...mode, editorRetry: '1' }));
        await wait('window.RevisaWiki?.uiStatus==="error"', 'Dependency first reported failure');
        check(await read('__rw219UI.editorCalls===1 && !document.querySelector(".ajg-run")'), 'Failed mount did not leave an inactive button');
        await driver.evaluate('mw.hook("ve.wikitextInteractive").fire()');
        await wait('window.RevisaWiki?.uiStatus==="ready" && !!document.querySelector(".ajg-run")', 'A later editor event can mount');
        check(await read('__rw219UI.editorCalls===2 && document.querySelectorAll("#revisawiki-ptwiki").length===1'), 'Retry mounted exactly one panel');
        await click('.ajg-run');
        await adjusted();
        check(await source() === expected, 'Exactly the healthy revision was applied after remount');
    });

    await test('cancel-when-transport-abort-throws', async () => {
        await load('adjust', mode);
        const baseDraft = original + '\n== [[Tema de controle]] ==\nInformação separada.';
        await driver.evaluate('(' + function (draft) {
            const qa = window.__rw219UI;
            qa.write(draft);
            qa.setSummary('Resumo do editor');
            qa.headingCalls = 0;
            qa.headingAborts = 0;
            const OriginalApi = mw.Api;
            mw.Api = function (...args) {
                const api = new OriginalApi(...args);
                const get = api.get.bind(api);
                api.get = parameters => {
                    if (parameters.prop !== 'pageprops' || parameters.titles !== 'Tema de controle' || ++qa.headingCalls !== 1) {
                        return get(parameters);
                    }
                    const held = new Promise((resolve, reject) => { qa.finishHeading = () => get(parameters).then(resolve, reject); });
                    held.abort = () => { qa.headingAborts++; throw new Error('Falha simulada no cancelamento da consulta'); };
                    return held;
                };
                return api;
            };
        }.toString() + ')(' + JSON.stringify(baseDraft) + ')');
        await click('.ajg-run');
        await wait('__rw219UI.headingCalls === 1 && window.RevisaWiki.processing.active', 'A request is held before calculating');
        await click('.ajg-stop');
        await adjusted();
        check(await source() === baseDraft && await summary() === 'Resumo do editor' &&
            await read('__rw219UI.headingAborts===1'), 'Cancellation immediately releases controls and preserves the draft and summary');
        await driver.evaluate('__rw219UI.finishHeading(); true');
        check(await source() === baseDraft, 'The response from the cancelled task cannot apply text');
        await click('.ajg-run');
        await adjusted();
        check((await source()).includes('Vista da cidade]]') && await summary() === 'Resumo do editor',
            'The next operation can apply its independent correction');
    });

    await test('late-component-does-not-replace-verified-worker-input', async () => {
        await load('adjust', mode);
        await driver.evaluate('(()=>{for (const name of ["RevisaWikiDataV2","RevisaWikiCatalogV222","RevisaWikiRulesV222"]) window[name]={version:"0.0"}})()');
        await click('.ajg-run');
        await adjusted();
        check(await source() === expected && await read('window.RevisaWiki.processing.engine==="worker"'),
            'The mounted editor and worker keep using the components that passed verification');
    });
`;
const executable = new Module(fixture, module);
executable.filename = fixture;
executable.paths = Module._nodeModulePaths(path.dirname(fixture));
executable._compile(harness.slice(0, start) + tests + harness.slice(end), fixture);

