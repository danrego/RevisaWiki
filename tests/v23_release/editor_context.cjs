'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.join(__dirname, '../v2239_integrated_editor.cjs');
let source = fs.readFileSync(fixture, 'utf8');
function replace(before, after) {
    assert.equal(source.split(before).length, 2);
    source = source.replace(before, () => after);
}

const start = source.indexOf("    if (!baseline) await test('archive-control-rebinds-same-editor-section'");
const end = source.indexOf(' + harness.slice(suiteEnd);', start);
assert(start > 0 && end > start);
source = source.slice(0, start) + String.raw`
    const userNamespace = 'Usuário' + ':';
    for (const [adapter, blankSection] of [
        ['classic', false], ['codemirror', false], ['classic', true], ['codemirror', true],
    ]) {
        const other = userNamespace + 'Outra conta fictícia/Primeira versão';
        await test('custom-third-party-draft-' + adapter + (blankSection ? '-blank-section' : ''), async () => {
            await topicForm({ storedHeight: 260, namespace: '2', wholePage: !blankSection,
                section: '', title: other, adapter });
            const before = "'''Exemplo''' é um verbete de teste.\n\nUma frase.<ref>{{Citar web|url=https://www.example.org/fontes/uma|título=Uma fonte}}</ref>\n\n== Referências ==\n{{Reflist}}\n";
            await driver.evaluate('__rw219UI.write(' + JSON.stringify(before) + ');');
            check(await read('document.querySelectorAll("#revisawiki-archive").length===1'), 'Archive action in an article draft');
            check(await read('__rw219UI.outbound.length===0'), 'Opening or pasting issues no provider request');
            await click('.ajg-run');
            await wait('!RevisaWiki.processing.active', 'Adjustment returns to the editor');
            const after = await source();
            check(after !== before && after.includes('{{Referências}}') && after.includes('título=Uma fonte'), 'Article repairs use the pasted draft and preserve the source');
            check(await read('__rw219UI.outbound.length===0'), 'Adjusting draft starts no archive service');
            check(await summary() === topic, 'Manual summary is preserved');
            await click(control);
            await idle();
            check((await source()).includes('|arquivodata=2020-10-08'), 'Explicit archive action uses the same current draft');
            check(await summary() === topic, 'Archiving preserves the manual summary');
        });
    }
    await test('discussion-in-a-user-subpage-never-archives', async () => {
        await topicForm({ storedHeight: 260, namespace: '2', wholePage: true, title: userNamespace + 'Conta fictícia/Anotações' });
        const before = 'Olá! Segue o comentário local. ' + '~'.repeat(4) +
            '\nUma fonte citada na conversa.<ref>{{Citar web|url=https://www.example.org/fontes/uma|título=Fonte}}</ref>\n';
        await driver.evaluate('__rw219UI.write(' + JSON.stringify(before) + ');');
        if (await read('!!document.querySelector("#revisawiki-archive")')) {
            await click(control);
            await idle();
            check((await archiveStatus()).startsWith('Nenhum rascunho de artigo'), 'Nonarticle input is handled in the local editor');
        }
        check(await source() === before && await summary() === topic, 'Conversation and summary remain exact');
        check(await read('__rw219UI.outbound.length===0'), 'A conversation cannot trigger an archive request');
    });
    await test('article-view-does-not-add-quick-editors', async () => {
        await load('plain', { scenario: 'view', bundle });
        if (bundle === 'split') {
            await wait('!!document.querySelector("#ca-revisawiki-archive")', 'Native view action added');
            check(await read('document.querySelector("#ca-revisawiki-archive").href.includes("action=edit")'), 'Read action opens the native editor');
        } else {
            await wait('!!window.RevisaWiki', 'Self-contained entry point initialized');
            check(await read('!document.querySelector("#ca-revisawiki-archive")'), 'Self-contained bundle retains its editor-only entry point');
        }
        check(await read('!document.querySelector(".rw26-launch,.rw26-lead-launch,.rw26-inline")'), 'Quick editors stay inactive');
        check(await read('__rw219UI.outbound.length===0'), 'Reading issues no archive request');
    });
` + source.slice(end - 1);

replace("const baseline = process.env.REVISAWIKI_EDITOR_BASELINE === '1';", 'const baseline = false;');
replace("        await driver.navigate(origin + '/?' + new URLSearchParams({ case: 'topic-layout', bundle,\n            section: 'new', namespace: '4', title: 'Wikipédia:Propostas de teste', ...parameters }));",
    `        const query = new URLSearchParams({ case: 'topic-layout', bundle,
            section: 'new', namespace: '4', title: 'Wikipédia:Propostas de teste', ...parameters });
        if (parameters.wholePage) query.delete('section');
        await driver.navigate(origin + '/?' + query);`);
replace("const nativeSizing = withoutScript || baseline;", "const nativeSizing = withoutScript || baseline;\n            const jobsBeforeReturn = await read('__rw219UI.workerStarts');");
replace("await click('#wpDiff');\n            await driver.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');\n            await click('#wpPreview');\n            await driver.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');",
    `const controls = experiment.adapter === 'codemirror' ? ['wpPreview', 'wpDiff'] : ['wpDiff', 'wpPreview'];
            for (const id of controls) {
                await click('#' + id);
                await driver.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
                const state = await layout();
                check(state.height === before.height && state.width === before.width, 'Each native return preserves dimensions');
            }`);
replace("after.native.join(',') === 'wpDiff,wpPreview'", "after.native.join(',') === controls.join(',')");
replace("            console.log(JSON.stringify({ case: 'new-topic-layout', bundle, baseline, ...experiment, height: after.height,",
    `            check(await read('__rw219UI.workerStarts') === jobsBeforeReturn, 'Native preview and diff do not start a RevisaWiki adjustment');
            check(await read('!document.querySelector(".rw26-launch,.rw26-inline") && __rw219UI.outbound.length===0'),
                'No quick editor or provider search was opened');
            console.log(JSON.stringify({ case: 'new-topic-layout', bundle, baseline, ...experiment, width: after.width, height: after.height,`);
replace("        qa.topicActions = [];",
    "        qa.topicActions = [];\n        if (query.has('submit')) mw.config.set('wgAction', 'submit');");
replace("{ storedHeight: 2, adapter: 'codemirror' },", "{ storedHeight: 2, adapter: 'codemirror', submit: '1' },");

const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(source, fixture);
