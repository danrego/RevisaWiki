'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const fixture = path.join(__dirname, '../v223/browser.cjs');
let harness = fs.readFileSync(fixture, 'utf8');
function replace(before, after) {
    assert.equal(harness.split(before).length, 2);
    harness = harness.replace(before, () => after);
}

replace('    qa.outbound = [];', String.raw`
    qa.outbound = [];
    const fault = query.get('startupFault');
    const component = query.get('component');
    if (fault) {
        // This origin is an isolated editor fixture with a fresh browser profile.
        for (const key of Object.keys(localStorage)) {
            if (key.startsWith('RevisaWiki.catalogs.')) localStorage.removeItem(key);
        }
        qa.componentRequests = {};
        qa.componentAddresses = {};
    }
    const workerFault = query.get('workerFault');
    qa.syntheticPosts = qa.syntheticStops = 0;
    if (workerFault) {
        const Worker = window.Worker;
        window.Worker = class extends Worker {
            postMessage(job, ...rest) {
                if (job?.type !== 'calculate' || ++qa.syntheticPosts !== 1) return super.postMessage(job, ...rest);
                if (workerFault === 'send') throw new DOMException('Structured clone refused by fixture.', 'DataCloneError');
                if (workerFault === 'silent') return undefined;
                if (workerFault === 'error') {
                    queueMicrotask(() => this.onerror?.(new ErrorEvent('error', { message: 'Worker startup failed in fixture.' })));
                    return undefined;
                }
                return super.postMessage(job, ...rest);
            }
            terminate() {
                qa.syntheticStops++;
                return super.terminate();
            }
        };
    }
`);
replace('        const script = document.createElement(\'script\');\n        script.src = \'/\' + name;\n        script.onload = resolve;',
    String.raw`        if (fault) {
            qa.componentRequests[name] = (qa.componentRequests[name] || 0) + 1;
            (qa.componentAddresses[name] ||= []).push(address);
        }
        if (fault === 'transport' && name === component && qa.componentRequests[name] === 1) {
            reject(new Error('Synthetic transient transport error.'));
            return;
        }
        const script = document.createElement('script');
        script.src = '/' + name;
        script.onload = () => {
            if (fault === 'integrity' && name === component) {
                if (name === 'Dados.js') {
                    const entry = window.RevisaWikiDataV2;
                    window.RevisaWikiDataV2 = { ...entry, packed: { ...entry.packed, syntheticExtra: true } };
                } else if (name === 'Catalogo.js') {
                    const entry = window.RevisaWikiCatalogV222;
                    window.RevisaWikiCatalogV222 = { ...entry, data: { ...entry.data, syntheticExtra: true } };
                } else {
                    const entry = window.RevisaWikiRulesV222;
                    window.RevisaWikiRulesV222 = { ...entry, factory: () => ({}) };
                }
            }
            resolve();
        };`);

const start = harness.indexOf("    await test('split-installation-and-undo'");
const end = harness.indexOf('    check(mutations === 0', start);
assert(start > 0 && end > start);
const tests = String.raw`
    const longDraftResults = [];
    const componentNames = ['Dados.js', 'Catalogo.js', 'Regras.js'];
    for (const component of componentNames) {
        await test('retry-transport-' + component, async () => {
            await load('plain', { startupFault: 'transport', component });
            const requests = await read('__rw219UI.componentRequests');
            const addresses = await read('__rw219UI.componentAddresses');
            for (const name of componentNames) check(requests[name] === (name === component ? 2 : 1), 'Only the failed component is retried');
            check(addresses[component][0] === addresses[component][1], 'The same pinned component address is retried');
            check(await read('!RevisaWikiModuleError && document.querySelectorAll("#revisawiki-ptwiki").length===1'), 'A single healthy editor panel is available');
            check(await read('__rw219UI.outbound.length===0'), 'Initialization issues no archive lookup');
        });
        await test('reject-integrity-' + component, async () => {
            await driver.navigate(origin + '/?' + new URLSearchParams({ case: 'plain',
                startupFault: 'integrity', component }));
            await wait('!!window.RevisaWikiModuleError', 'Integrity failure reported');
            check(await read('!window.RevisaWiki && !document.querySelector(".ajg-run")'), 'Tampered component cannot mount actions');
            check((await read('__rw219UI.componentRequests'))[component] === 1, 'Integrity failure does not retry untrusted content');
            check(await read('__rw219UI.notices.some(note=>note.includes("RevisaWiki não carregou"))'),
                'Initialization failure is visible');
        });
    }

    await load('adjust');
    const before = await source();
    await click('.ajg-run');
    await wait('!RevisaWiki.processing.active && __rw219UI.read()!=='+JSON.stringify(before), 'Reference adjustment completed normally');
    const expected = await source();
    const normalSummary = await summary();
    for (const workerFault of ['send', 'silent', 'error']) {
        await test('recover-worker-' + workerFault, async () => {
            await load('adjust', { workerFault });
            const startTime = await read('performance.now()');
            await click('.ajg-run');
            await wait('!RevisaWiki.processing.active && __rw219UI.read()!=='+JSON.stringify(before), 'Fallback returns verified changes');
            const state = await read('RevisaWiki.processing');
            check(state.engine !== 'worker' && !!state.workerFailure, 'Fallback records the failed worker');
            check(await read('__rw219UI.syntheticPosts===1 && __rw219UI.syntheticStops>=1'), 'Release the original worker and do not restart the same task');
            check(await source() === expected && await summary() === normalSummary, 'Fallback keeps the exact normal draft and summary');
            check(await read('__rw219UI.outbound.length===0'), 'Worker recovery uses no archive provider');
            if (workerFault === 'silent') {
                const elapsed = await read('performance.now()') - startTime;
                check(elapsed >= 7900 && elapsed < 17000, 'Only the missing acknowledgment has a bounded watchdog');
            }
        });
    }
    await test('cancel-before-worker-acknowledgment', async () => {
        await load('adjust', { workerFault: 'silent' });
        await driver.evaluate('__rw219UI.setSummary("Resumo manual");');
        await click('.ajg-run');
        await wait('__rw219UI.syntheticPosts===1', 'Request reached the waiting worker');
        await click('.ajg-stop');
        await wait('!RevisaWiki.processing.active', 'Cancellation releases the editor before any timeout');
        check(await read('__rw219UI.syntheticStops>=1'), 'Cancelled worker is terminated');
        check(await source() === before && await summary() === 'Resumo manual', 'Cancellation preserves the draft and summary');
    });
`;
const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(harness.slice(0, start) + tests + harness.slice(end), fixture);
