'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { createHash } = require('node:crypto');
const { NativeChrome, NativeFirefox, delay } = require('../v261/browser/native_driver.cjs');
const clickFirefox = require('../v219/browser/stable_native_pointer_click.cjs');

const dist = path.resolve(process.argv[2]);
const browserName = process.argv[3];
const Driver = { Chrome: NativeChrome, Firefox: NativeFirefox }[browserName];
assert(Driver);
const driver = new Driver();
const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'MANIFESTO_RUNTIME.json')));
const stem = 'v' + manifest.version.replaceAll('.', '_');
const suppliedDrafts = process.argv[4] ? JSON.parse(fs.readFileSync(process.argv[4], 'utf8')) : null;
const longDrafts = suppliedDrafts ? [].concat(suppliedDrafts) : [];
const immediateCount = ['2.23.3', '2.23.4', '2.23.5', '2.23.6'].includes(manifest.version);
const fixture = path.resolve(__dirname, '../v219/browser');
const source1 = 'https://www.example.org/fontes/uma';
const source2 = 'https://www.example.org/fontes/duas';
const date = '20201008030405';
const html = fs.readFileSync(path.join(fixture, 'current_fixture.html'), 'utf8').replace('<nav>', '<nav id="p-cactions">')
    .replace('<!-- PRODUCTION_SCRIPTS -->', '<script src="/archive_fixture.js"></script><!-- PRODUCTION_SCRIPTS -->');
const nativeSources = {
    '/core.js': 'RevisaWiki_' + stem + '.js', '/complete.js': 'RevisaWiki_' + stem + '_completo.js',
    '/Dados.js': 'RevisaWiki_' + stem + '_dados.js', '/Regras.js': 'RevisaWiki_' + stem + '_regras.js',
    '/Catalogo.js': 'RevisaWiki_' + stem + '_catalogo.js',
};
const bytes = new Map();
for (const [url, file] of Object.entries(nativeSources)) {
    const raw = fs.readFileSync(path.join(dist, file));
    assert.equal(raw.length, manifest.files[file].bytes);
    assert.equal(createHash('sha256').update(raw).digest('hex'), manifest.files[file].sha256);
    const code = raw.toString()
        .replaceAll("host!=='pt.wikipedia.org'", "host!=='127.0.0.1'")
        .replaceAll("(root.location?.hostname||root.mw.config?.get('wgServerName'))!=='pt.wikipedia.org'",
            "(root.location?.hostname||root.mw.config?.get('wgServerName'))!=='127.0.0.1'")
        .replaceAll("root.location.hostname !== 'pt.wikipedia.org'", "root.location.hostname !== '127.0.0.1'")
        .replaceAll("root.location?.hostname !== 'pt.wikipedia.org'", "root.location?.hostname !== '127.0.0.1'");
    bytes.set(url, code);
}
for (const [url, file] of [
    ['/current_fixture.js', path.join(fixture, 'current_fixture.js')],
    ['/jquery.js', path.resolve(__dirname, '../v261/browser/jquery.js')],
    ['/textSelection.js', path.resolve(__dirname, '../v2222/text_selection_fixture.js')],
]) bytes.set(url, fs.readFileSync(file));

const cite = url => '{{Citar web|url=' + url + '|título=Documento público}}';
const base = "'''Exemplo''' tem fontes.<ref name=\"uma\">" + cite(source1) + '</ref>\n\n{{Referências}}\n';
const double = base.replace('\n\n{{Referências}}', '\nOutra frase.<ref name="duas">' + cite(source2) + '</ref>\n\n{{Referências}}');
const refAndImage = '[[Ficheiro:Vista.jpg|miniatura|Vista da cidade.]]\n\n' + base.replace(
    'título=Documento público', 'título=Documento público|wayb=https://web.archive.org/web/' + date + '/' + source1);
function setup(current, scenario, expected) {
    const qa = window.__rw219UI;
    const query = new URLSearchParams(location.search);
    qa.outbound = [];
    qa.expectedDraft = expected;
    if (expected !== null) {
        qa.firstApplied = null;
        new MutationObserver(() => {
            if (qa.firstApplied || qa.read() !== qa.expectedDraft) return;
            const count = document.querySelector('.ajg-result-count');
            qa.firstApplied = { count: count?.textContent, hidden: count?.hidden,
                pending: window.RevisaWiki?.processing?.counting === true,
                status: document.querySelector('.ajg-status')?.textContent };
        }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
    }
    if (document.getElementById('wpTextbox1')) qa.write(current);
    if (query.has('title')) {
        mw.config.set('wgTitle', query.get('title'));
        mw.config.set('wgPageName', query.get('title').replaceAll(' ', '_'));
    }
    mw.config.set('wgUserLanguage', query.get('lang') || 'pt-br');
    if (query.has('section')) document.getElementById('wpSection').value = query.get('section');
    if (query.has('watch')) {
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.id = 'wpWatchthis';
        document.getElementById('editform').append(check);
    }
    mw.util.addPortletLink = (portlet, href, text, id) => {
        const anchor = document.createElement('a');
        anchor.id = id;
        anchor.href = href;
        anchor.textContent = text;
        document.getElementById(portlet).append(anchor);
        return anchor;
    };
    mw.loader.getScript = (address) => new Promise((resolve, reject) => {
        const name = new URL(address, location.href).searchParams.get('title')?.split('/').pop();
        if (!/^(?:Regras|Catalogo|Dados)\.js$/.test(name || '')) { reject(new Error('Unexpected script')); return; }
        const script = document.createElement('script');
        script.src = '/' + name;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
    });
    if (query.has('theme')) document.documentElement.classList.add('skin-theme-clientpref-night');
    const nativeFetch = window.fetch;
    window.fetch = async (request, options) => {
        const address = new URL(request, location.href);
        if (address.origin === location.origin) return nativeFetch(request, options);
        const target = address.searchParams.get('url') || address.searchParams.get('versionHistory');
        qa.outbound.push({ endpoint: address.origin + address.pathname, target,
            credentials: options.credentials, mode: options.mode });
        if (!['https://archive.org/wayback/available', 'https://arquivo.pt/textsearch'].includes(address.origin + address.pathname)) {
            qa.forbiddenActions.push(String(address.origin));
            throw Error('Unexpected endpoint');
        }
        if (scenario === 'cancel' || (scenario === 'partial' || scenario === 'rebase') && target.includes('/duas')) {
            await new Promise((resolve, reject) => {
                const id = setTimeout(resolve, 900);
                options.signal.addEventListener('abort', () => { clearTimeout(id); reject(new DOMException('Cancelled', 'AbortError')); }, { once: true });
            });
        }
        const stamp = '20201008030405';
        const headers = { 'content-type': 'application/json' };
        if (scenario === 'fallback-archive' && address.hostname === 'archive.org') return new Response('{}', { headers });
        const value = address.hostname === 'archive.org'
            ? { archived_snapshots: { closest: { available: true, status: '200', timestamp: stamp,
                url: 'https://web.archive.org/web/' + stamp + '/' + target } } }
            : { response_items: [{ statusCode: 200, tstamp: stamp, originalURL: target,
                linkToArchive: 'https://arquivo.pt/wayback/' + stamp + '/' + target, mimeType: 'text/html' }] };
        return new Response(JSON.stringify(value), { headers });
    };
}

let mutations = 0;
const server = http.createServer((request, reply) => {
    const url = new URL(request.url, 'http://test.example');
    if (request.method !== 'GET') { mutations++; reply.writeHead(403).end(); return; }
    if (url.pathname === '/favicon.ico') { reply.writeHead(204).end(); return; }
    reply.setHeader('Cache-Control', 'no-store');
    reply.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; worker-src blob:; connect-src 'self'; form-action 'none'");
    if (['/', '/w/index.php'].includes(url.pathname)) {
        const scripts = url.searchParams.get('bundle') === 'complete' ? '<script src="/complete.js"></script>'
            : '<script src="/core.js"></script>';
        reply.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(html.replace('<!-- PRODUCTION_SCRIPTS -->', scripts));
    } else if (url.pathname === '/archive_fixture.js') {
        const args = new URL(request.headers.referer || 'http://test.example').searchParams;
        const flow = args.get('case') || 'plain';
        const longerDraft = flow === 'long-adjust' ? longDrafts[Number(args.get('draft') || 0)] : null;
        const draft = longerDraft ? longerDraft.source :
            ['partial', 'rebase'].includes(flow) ? double : flow === 'adjust' ? refAndImage : base;
        const argsForSetup = [draft, flow, longerDraft?.expected ?? null];
        reply.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' }).end(
            '(' + setup.toString() + ')(' + argsForSetup.map(value => JSON.stringify(value)).join(',') + ');');
    } else if (bytes.has(url.pathname)) {
        reply.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' }).end(bytes.get(url.pathname));
    } else reply.writeHead(404).end();
});
let origin;
let checks = 0;
const tests = [];
const check = (value, message) => { checks++; assert(value, message); };
const read = async expression => JSON.parse(await driver.evaluate('JSON.stringify(' + expression + ')'));
const click = selector => browserName === 'Firefox' ? clickFirefox(driver, selector) : driver.click(selector);
async function wait(expression, description, timeout = 30000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
        if (await read('Boolean(' + expression + ')')) return;
        await delay(70);
    }
    throw Error(description + '. ' + JSON.stringify(await read('({version:window.RevisaWiki?.version,error:window.__rw219UI?.errors,out:window.__rw219UI?.outbound,notices:window.__rw219UI?.notices})')));
}
const source = () => read('__rw219UI.read()');
const summary = () => read('__rw219UI.summary()');
const control = '#revisawiki-archive';
const idle = () => wait("document.querySelector('#revisawiki-archive')?.disabled===false", 'Archiving finished');
async function load(type, extra = {}) {
    await driver.navigate(origin + '/?' + new URLSearchParams({ case: type, ...extra }));
    if (extra.scenario !== 'view') await wait('window.RevisaWiki?.version===' + JSON.stringify(manifest.version) +
        "&&document.querySelector('#revisawiki-archive')", 'Editor started');
}
async function test(id, action) {
    await action();
    check(await read('__rw219UI.submits===0&&__rw219UI.saveClicks===0&&__rw219UI.errors.length===0&&__rw219UI.forbiddenActions.length===0'), id + ' safe editor');
    tests.push(id);
}

(async () => {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = 'http://127.0.0.1:' + server.address().port;
    await driver.start(origin);
    await test('split-installation-and-undo', async () => {
        await load('plain');
        check(await read('__rw219UI.outbound.length===0'), 'No provider before a click');
        await driver.evaluate('__rw219UI.setSummary("Revisão manual")');
        await click(control);
        await idle();
        check((await source()).includes('|arquivodata=2020-10-08'), 'Confirmed capture wrote to draft');
        check((await summary()) === 'Revisão manual · Arquivamento de 1 referência', 'Manual summary stays');
        check(await read('__rw219UI.outbound[0].credentials==="omit"&&__rw219UI.outbound.length===1'), 'Public provider only');
        await driver.evaluate('__rw219UI.write("Frase nova.\\n"+__rw219UI.read())');
        await click('#revisawiki-archive-undo');
        check(await source() === 'Frase nova.\n' + base && await summary() === 'Revisão manual', 'Undo restores only owned patch');
    });
    await test('section-complete-fallback-portuguese', async () => {
        await load('fallback-archive', { bundle: 'complete', section: '1', theme: 'dark', adapter: 'codemirror' });
        await click(control);
        await idle();
        check((await source()).includes('|arquivourl=https://arquivo.pt/'), 'Arquivo.pt fallback in section and CodeMirror adapter');
        check(await read('document.querySelectorAll(".ajg-actions details li").length===1'), 'Optional applied capture');
    });
    await test('cancel', async () => {
        await load('cancel', { bundle: 'complete' });
        await click(control);
        await wait("__rw219UI.outbound.length===1", 'Cancellation request in flight');
        await click('#revisawiki-archive-cancel');
        await idle();
        check(await source() === base && await summary() === '', 'Cancel preserves both draft and summary');
    });
    await test('apply-partial', async () => {
        await load('partial', { bundle: 'complete' });
        await click(control);
        await wait("document.querySelector('#revisawiki-archive-use')?.hidden===false", 'Partial captures available');
        await click('#revisawiki-archive-use');
        await idle();
        check((await source()).split('|arquivodata=').length === 2, 'Available capture applied once');
    });
    await test('save-manual-typing', async () => {
        await load('rebase', { bundle: 'complete' });
        await click(control);
        await wait('__rw219UI.outbound.length>0', 'Search census or request started');
        await driver.evaluate('__rw219UI.write(__rw219UI.read().replace("fontes/duas","fontes/terceira"))');
        await idle();
        check((await source()).includes('fontes/terceira') && (await source()).split('|arquivodata=').length === 2, 'Unchanged source alone receives archive');
    });
    await test('local-adjustment', async () => {
        await load('adjust', { watch: '1' });
        check(await read('document.querySelector(".ajg-run")!==null'), 'Ajustar código available');
        await click('.ajg-run');
        await wait("__rw219UI.read().includes('Vista da cidade]]')&&__rw219UI.read().includes('|arquivodata=2020-10-08')", 'Caption and existing archive cleaned in editor');
        check(await read('__rw219UI.outbound.length===0'), 'Ajustar código made no provider call');
        check(await read('document.getElementById("wpMinoredit").checked') && await summary() === 'Minúcias', 'Existing minor and summary behavior');
    });
    await test('article-entry', async () => {
        await load('plain', { scenario: 'view' });
        await wait("document.querySelector('#ca-revisawiki-archive') && !document.querySelector('.rw26-launch')", 'Read menu links to the source editor');
        check(await read('__rw219UI.outbound.length===0'), 'No view request before entering editor');
        await click('#ca-revisawiki-archive');
        await wait("location.pathname==='/w/index.php'&&window.__rw219UI?.read()?.includes('|arquivodata=2020-10-08')", 'Trusted launch started the editor lookup');
        check(await read('sessionStorage.getItem("RevisaWiki.archive.open.v1")===null'), 'Launch marker is one-shot');
    });
    const longDraftResults = [];
    for (const [index, longDraft] of longDrafts.entries()) await test('long-draft-adjustment-' + (index + 1), async () => {
        assert.notEqual(longDraft.source, longDraft.expected);
        await load('long-adjust', { title: longDraft.title, watch: '1', draft: String(index), nativeWitness: '1' });
        check(await source() === longDraft.source, 'Exact saved revision entered in the local editor');
        const started = performance.now();
        await click('.ajg-run');
        await wait('__rw219UI.read()===__rw219UI.expectedDraft', 'Exact verified draft applied', 240000);
        const adjustedMs = Math.round(performance.now() - started);
        check(await read('__rw219UI.outbound.length===0'), 'Long local analysis made no provider call');
        if (longDraft.count > 0) {
            if (immediateCount) {
                const label = longDraft.count + (longDraft.count === 1 ? ' ajuste aplicado' : ' ajustes aplicados');
                const first = await read('__rw219UI.firstApplied');
                check(first?.count === label && !first.hidden && !first.pending, 'Count visible at the first applied draft');
                const jobs = await read('__rw219UI.nativeWitnessJobs.map(value=>value.job.kind)');
                check(jobs.includes('adjust') && !jobs.includes('final-count') && !jobs.includes('presentation'),
                    'The editor did not request another counting job');
                if (['2.23.4', '2.23.5', '2.23.6'].includes(manifest.version)) {
                    check(first.status === 'Código ajustado.', 'Completion message and count arrived together');
                    check(await read('__rw219UI.nativeWitnessJobs.filter(row=>row.job.kind==="adjust").length===1' +
                        '&&!__rw219UI.nativeWitnessJobs.some(row=>row.job.v2215Checkpoint)'),
                        'One editor calculation for an accepted result');
                }
                const results = await read('__rw219UI.workerResults.filter(row=>row.result.text===' +
                    '__rw219UI.expectedDraft).map(row=>row.result.retainedAdjustments?.count)');
                check(results.includes(longDraft.count), 'Worker returned the draft and its count together');
            } else {
                await wait('new RegExp("^' + longDraft.count + '\\s").test(document.querySelector(".ajg-result-count")?.textContent.trim())',
                    'Applied adjustment count visible', 90000);
            }
            check(await summary() === 'Minúcias', 'Automatic summary was retained');
        }
        longDraftResults.push({ adjustedMs, countMs: immediateCount ? 0 : Math.round(performance.now() - started) - adjustedMs });
        if (immediateCount) {
            await click('.ajg-undo');
            check(await source() === longDraft.source && await summary() === '', 'Desfazer restored the exact source and summary');
            check(await read('document.querySelector(".ajg-result").hidden'), 'Undo cleared the applied count');
        }
    });
    check(mutations === 0, 'No form or network mutations');
    check(driver.errors.length === 0 && driver.blocked.length === 0, 'No browser or resource errors');
    console.log(JSON.stringify({ version: manifest.version, browser: browserName, browserVersion: driver.version,
        status: 'passed', cases: tests, checks, longDraft: longDraftResults.length === 1 ? longDraftResults[0] : longDraftResults, wikipediaWrites: 0 }));
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
    await driver.close();
    await new Promise(resolve => server.close(resolve));
});
