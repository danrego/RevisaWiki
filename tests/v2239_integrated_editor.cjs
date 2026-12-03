'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

// Reuse the local editor server, pinned runtime bytes and browser guards.
const fixture = path.join(__dirname, 'v223', 'browser.cjs');
let harness = fs.readFileSync(fixture, 'utf8');
function replace(before, after) {
    assert.equal(harness.split(before).length, 2, before);
    harness = harness.replace(before, () => after);
}
const suiteStart = harness.indexOf("    await test('split-installation-and-undo'");
const suiteEnd = harness.indexOf("    check(mutations === 0", suiteStart);
assert(suiteStart > 0 && suiteEnd > suiteStart);
harness = harness.slice(0, suiteStart) + String.raw`
    const longDraftResults = [];
    const filled = '<blockquote>Texto fictício.</blockquote>\n\nComentário de teste. ' + '~'.repeat(4);
    const topic = 'Proposta de teste';
    const bundle = process.env.REVISAWIKI_EDITOR_BUNDLE || 'split';
    const baseline = process.env.REVISAWIKI_EDITOR_BASELINE === '1';
    function layout() {
        const state = () => {
            const form = document.getElementById('editform');
            const wrapper = form.querySelector('.wikiEditor-ui');
            const panel = form.querySelector('#revisawiki-ptwiki');
            const edit = form.querySelector('.qa-editor:not([hidden]),#wpTextbox1:not([hidden])');
            return { panels: form.querySelectorAll('#revisawiki-ptwiki').length,
                outside: !!panel && wrapper.previousElementSibling === panel,
                width: edit.getBoundingClientRect().width, height: edit.getBoundingClientRect().height,
                subject: document.getElementById('wpSummary').value, native: __rw219UI.topicActions.slice(),
                draft: __rw219UI.read(), focused: document.activeElement === edit };
        };
        return read('(' + state.toString() + ')()');
    }
    async function topicForm(parameters) {
        await driver.navigate(origin + '/?' + new URLSearchParams({ case: 'topic-layout', bundle,
            section: 'new', namespace: '4', title: 'Wikipédia:Propostas de teste', ...parameters }));
        if (!parameters.withoutScript) await wait('window.RevisaWiki?.version===' + JSON.stringify(manifest.version) +
            '&&document.querySelector(".ajg-run")', 'Source editor panel mounted');
        await driver.evaluate('__rw219UI.write(' + JSON.stringify(filled) + '); __rw219UI.setSummary(' + JSON.stringify(topic) + ');');
    }
    await test('new-topic-layout-and-native-return', async () => {
        for (const experiment of [
            { storedHeight: 260, withoutScript: '1' }, { storedHeight: 260 },
            { storedHeight: 2, withoutScript: '1' }, { storedHeight: 2 },
            { storedHeight: 2, adapter: 'codemirror' },
            { storedHeight: 260, section: '2' }, { storedHeight: 260, section: '' },
            { storedHeight: 2, namespace: '1', title: 'Discussão:Assunto de teste' },
        ]) {
            await topicForm(experiment);
            const before = await layout();
            const withoutScript = !!experiment.withoutScript;
            const nativeSizing = withoutScript || baseline;
            check(before.panels === Number(!withoutScript), 'One panel when the package is active');
            check(before.outside === !nativeSizing, 'New panel is outside the sizing wrapper');
            check(before.width > 200, 'The editable surface keeps a functional width');
            if (nativeSizing && experiment.storedHeight === 2) {
                check(before.height > 0 && before.height < 40, 'Persisted collapsed height is reproducible at native sizing');
            } else check(before.height >= 90, 'Source editor keeps a useful height');
            await click('#wpDiff');
            await driver.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
            await click('#wpPreview');
            await driver.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
            await driver.evaluate('document.querySelector(".qa-editor:not([hidden]),#wpTextbox1:not([hidden])").focus()');
            const after = await layout();
            check(after.draft === filled && after.subject === topic, 'Exact draft and Assunto survive both native control paths');
            check(after.focused && after.native.join(',') === 'wpDiff,wpPreview', 'Editable surface receives focus and both controls respond');
            check(after.panels === before.panels && after.outside === before.outside && after.height === before.height,
                'Editor return keeps panel placement and source height');
            console.log(JSON.stringify({ case: 'new-topic-layout', bundle, baseline, ...experiment, height: after.height,
                panelOutside: after.outside, draftPreserved: true }));
        }
    });
    if (!baseline) await test('archive-control-rebinds-same-editor-section', async () => {
        await load('plain', { bundle });
        await driver.evaluate('window.beforeSectionChange=document.querySelector("#revisawiki-archive");' +
            'const section=document.getElementById("wpSection");section.value="2";section.dispatchEvent(new Event("change",{bubbles:true}));');
        await wait('document.querySelector("#revisawiki-archive")!==window.beforeSectionChange', 'An archive control for the new section');
        check(await read('__rw219UI.outbound.length===0'), 'Changing sections issues no archive request');
        check(await read('document.querySelectorAll("#revisawiki-archive").length===1'), 'Only the current control remains');
        await click(control);
        await idle();
        check((await source()).includes('|arquivodata=2020-10-08'), 'Archive control writes the verified capture in the current editor');
    });
    if (!baseline) await test('notes-preflight-deadline-and-collector-skip', async () => {
        for (const noteProbe of ['hold', 'combined']) {
            await load('adjust', { bundle, noteProbe, preview: '1', nativeWitness: '1' });
            const original = await source();
            await click('.ajg-run');
            await wait('!!__rw219UI.releaseNote', 'A read-only preview starts');
            const started = await read('__rw219UI.nativeWitnessJobs?.length || 0');
            check(noteProbe === 'hold' ? started === 0 : started > 0,
                'Only a missing notes collector needs preview before local analysis');
            await click('.ajg-stop');
            await wait('!RevisaWiki.processing.active', 'Cancel releases controls while the preview is pending');
            check(await read('__rw219UI.noteAborts > 0'), 'Cancellation reaches the pending preview');
            await driver.evaluate('__rw219UI.releaseNote()');
            await delay(100);
            check(await source() === original && await summary() === '', 'Late preview cannot modify cancelled draft or summary');
        }
    });
` + harness.slice(suiteEnd);

replace('    qa.outbound = [];', String.raw`
    qa.outbound = [];
    const noteProbe = query.get('noteProbe');
    if (noteProbe) {
        if (noteProbe === 'combined') current = current.replace('{{Referências}}', '{{Notas e referências}}');
        current += '\nUma nota.<ref group="nota">Conteúdo da nota.</ref>\n';
        qa.noteAborts = 0;
        const Api = mw.Api;
        mw.Api = function (...args) {
            const api = new Api(...args);
            const post = api.post.bind(api);
            api.post = params => {
                if (params.action !== 'parse' || qa.releaseNote) return post(params);
                const response = new Promise((resolve, reject) => {
                    qa.releaseNote = () => { void post(params).then(resolve, reject); };
                });
                response.abort = () => { qa.noteAborts++; };
                return response;
            };
            return api;
        };
    }
    if (scenario === 'topic-layout') {
        mw.config.set('wgNamespaceNumber', Number(query.get('namespace')));
        qa.topicActions = [];
        const form = document.getElementById('editform');
        const field = document.getElementById('wpTextbox1');
        const subject = document.getElementById('wpSummary');
        subject.parentNode.firstChild.textContent = 'Assunto ';
        form.prepend(subject.parentNode);
        const toolbar = document.getElementById('wikiEditor-ui-toolbar');
        const wrapper = document.createElement('div');
        wrapper.className = 'wikiEditor-ui';
        toolbar.before(wrapper);
        const style = document.createElement('style');
        style.textContent = '.wikiEditor-ui textarea,.wikiEditor-ui .qa-editor{min-height:0}';
        document.head.append(style);
        const surface = form.querySelector('.cm-editor');
        wrapper.append(toolbar, field);
        if (surface) {
            surface.contentEditable = 'true';
            wrapper.append(surface);
        }
        const restore = () => {
            const height = Number(query.get('storedHeight'));
            field.style.height = height + 'px';
            if (surface) surface.style.height = height + 'px';
        };
        restore();
        for (const id of ['wpDiff', 'wpPreview']) {
            document.getElementById(id).addEventListener('click', event => {
                event.preventDefault();
                qa.topicActions.push(id);
                restore();
                mw.hook('wikipage.content').fire();
            });
        }
    }
`);
replace("const scripts = url.searchParams.get('bundle') === 'complete' ?",
    "const scripts = url.searchParams.has('withoutScript') ? '' : url.searchParams.get('bundle') === 'complete' ?");
const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness, fixture);
