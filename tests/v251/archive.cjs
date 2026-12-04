'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dist = path.resolve(process.argv[2]);
const { version } = require(path.join(dist, 'MANIFESTO_RUNTIME.json'));
const stem = 'RevisaWiki_v' + version.replaceAll('.', '_');
const complete = process.argv[3] === 'complete';
const api = require(path.join(dist, stem + (complete ? '_completo' : '') + '.js'));
const cfg = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const address = 'https://example.org/fonte';
const stamp = '20201008030405';
const day = '2020-10-08';
const playback = target => 'https://web.archive.org/web/' + stamp + '/' + target;
const artigo = text => "'''Exemplo''' usa fontes.\n" + text + '\n\n{{Referências}}\n';
const citation = target => '{{Citar web|url=' + target + '|título=Documento público}}';
const named = (name, text) => '<ref name="' + name + '">' + text + '</ref>';
const plain = artigo(named('uma', citation(address)));
const json = (value, status = 200, headers = {}) => new Response(JSON.stringify(value),
    { status, headers: { 'content-type': 'application/json', ...headers } });
const available = target => json({ archived_snapshots: { closest: {
    available: true, status: '200', timestamp: stamp, url: playback(target),
} } });
const waybackEmpty = () => json({ archived_snapshots: {} });
const arquivoEmpty = () => json({ response_items: [] });
const historyRow = (url, statusCode = 200) => ({ originalURL: url, statusCode,
    linkToArchive: 'https://arquivo.pt/wayback/' + stamp + '/' + url, tstamp: stamp, mimeType: 'text/html' });
const isWayback = url => url.hostname === 'archive.org';
const isCdx = url => url.hostname === 'web.archive.org' && url.pathname === '/cdx/search/cdx';
const original = url => url.searchParams.get('url') || url.searchParams.get('versionHistory');
async function run(source, fetch, options = {}) {
    const result = await api.v223ArchiveRun(source, cfg, {
        fetch, delayMs: 1, retryMs: 1, timeoutMs: 40, ...options,
    });
    const applied = api.v223ArchiveApply(source, result, cfg);
    assert.equal(api.v223ArchiveUndo(applied.text, applied, cfg).text, source);
    return { result, applied };
}

async function main() {
    {
        const clean = await run(plain, address => isWayback(new URL(address)) ? waybackEmpty() : arquivoEmpty());
        assert.equal(clean.result.failed, 0);
        assert.equal(clean.applied.text, plain);
        const malformed = await run(plain, address => isWayback(new URL(address)) ?
            json({ archived_snapshots: { closest: [1] } }) : json({ response_items: [{ statusCode: '200' }] }));
        assert.equal(malformed.result.failed, 1);
        assert.equal(malformed.applied.text, plain);
    }
    {
        const pdf = address + '.pdf?q=verificado';
        const source = artigo(named('uma', citation(pdf + '#seção')));
        const tested = [];
        const samePdf = ['timestamp', 'original', 'mimetype', 'statuscode'];
        const prove = row => run(source, address => {
            const url = new URL(address);
            if (isWayback(url)) return available(pdf);
            if (!isCdx(url)) return arquivoEmpty();
            tested.push(url);
            return json([samePdf, row]);
        });
        const yes = await prove([stamp, pdf, 'application/pdf', '200']);
        assert.equal(yes.applied.changes.length, 1);
        assert(yes.applied.text.includes(playback(pdf) + '#se%C3%A7%C3%A3o'));
        assert.equal(tested[0].searchParams.get('url'), pdf);
        assert.equal(tested[0].searchParams.get('from'), stamp);
        assert.equal(tested[0].searchParams.get('to'), stamp);
        for (const row of [
            ['20201108030405', pdf, 'application/pdf', '200'],
            [stamp, pdf + '&extra=1', 'application/pdf', '200'],
            [stamp, pdf + '#outra', 'application/pdf', '200'],
            [stamp, pdf, 'text/html', '200'],
            [stamp, pdf, 'application/pdf', '302'],
        ]) {
            const no = await prove(row);
            assert.equal(no.result.failed, 1);
            assert.equal(no.applied.text, source);
        }
        const interstitial = await run(source, address => {
            const url = new URL(address);
            if (isWayback(url)) return available(pdf);
            if (isCdx(url)) return new Response('<html>Solicitação intermediária.</html>', {
                headers: { 'content-type': 'text/html' },
            });
            return arquivoEmpty();
        });
        assert.equal(interstitial.applied.text, source);
    }
    {
        function paging(next, last = true) {
            const requests = [];
            return run(plain, address => {
                const url = new URL(address);
                if (isWayback(url)) return waybackEmpty();
                requests.push(url);
                assert.equal(url.hostname, 'arquivo.pt');
                if (url.searchParams.has('offset') && last) return json({ response_items: [historyRow(original(url))] });
                const after = new URL(url.href);
                after.searchParams.set('offset', Number(url.searchParams.get('offset') || 0) + 20);
                return json({ response_items: Array.from({ length: 20 }, () => historyRow(original(url), 404)),
                    next_page: next(after.href) });
            }).then(result => ({ ...result, requests }));
        }
        const yes = await paging(url => url);
        assert.equal(yes.requests.length, 2);
        assert.equal(yes.applied.changes.length, 1);
        for (const mutation of [
            url => url.replace('arquivo.pt', 'example.org'),
            url => url.replace('versionHistory=', 'metadata='),
            url => url.replace('example.org', 'example.com'),
            url => url.replace(/offset=\d+/, 'offset=0'),
        ]) {
            const no = await paging(mutation);
            assert.equal(no.requests.length, 1);
            assert.equal(no.result.failed, 1);
            assert.equal(no.applied.text, plain);
        }
        const max = await paging(url => url, false);
        assert.equal(max.requests.length, 3);
        assert.equal(max.result.failed, 1);
    }
    {
        const long = artigo(Array.from({ length: 45 }, (_, index) =>
            named('r' + index, citation(address + '/' + index))).join('\n'));
        for (const mode of ['timeout', 'error']) {
            let failing = 0;
            let healthy = 0;
            const tested = await run(long, address => {
                const url = new URL(address);
                if (isWayback(url)) {
                    failing++;
                    return mode === 'timeout' ? new Promise(() => {}) : json({}, 503);
                }
                healthy++;
                return json({ response_items: [historyRow(original(url))] });
            }, { timeoutMs: 14 });
            assert.equal(healthy, 45);
            assert(failing <= 10, 'A healthy second origin can finish while the first origin is paused');
            assert.equal(tested.applied.changes.length, 45);
        }
    }
    {
        const source = artigo(Array.from({ length: 15 }, (_, index) =>
            named('r' + index, citation(address + '/' + index))).join('\n'));
        const recovered = await run(source, address => {
            const url = new URL(address);
            if (!isWayback(url)) return arquivoEmpty();
            const index = Number(original(url).split('/').at(-1));
            return index < 7 ? json({}, 503) : available(original(url));
        });
        assert.equal(recovered.applied.changes.length, 8, 'The origin is rechecked after its initial outage');
    }
    {
        let primary = 0;
        const pause = () => json({}, 429, { 'Retry-After': '1' });
        const recovered = await run(plain, address => {
            const url = new URL(address);
            if (isWayback(url)) { primary++; return pause(); }
            return json({ response_items: [historyRow(original(url))] });
        });
        assert.equal(primary, 1, 'The alternate does not wait for a retry of the paused provider');
        assert.equal(recovered.applied.changes.length, 1);
        let first;
        const retry = await run(plain, address => {
            const url = new URL(address);
            if (!isWayback(url)) return arquivoEmpty();
            if (first === undefined) { first = Date.now(); return pause(); }
            assert(Date.now() - first >= 975, 'Recovery respects Retry-After');
            return available(original(url));
        });
        assert.equal(retry.applied.changes.length, 1);
    }
    {
        const source = artigo(named('literal', address) + named('controle', address + '.'));
        const result = await run(source, address => available(original(new URL(address))));
        assert.equal(result.result.total, 1);
        assert.equal(result.applied.changes.length, 1);
        assert(result.applied.text.includes('<ref name="literal">' + address + ' {{Webarchive'));
        assert(result.applied.text.includes(named('controle', address + '.')));
        const existing = artigo(named('uma', citation(address).replace('}}', '|arquivourl=' + playback(address) +
            '|arquivodata=' + day + '}}')));
        const done = await run(existing, () => assert.fail('Already archived source cannot be queried'));
        assert.equal(done.result.total, 0);
        assert.equal(done.result.alreadyArchived, true);
    }
    {
        const kill = new AbortController();
        const source = artigo(named('uma', citation(address)) + named('duas', citation(address + '/2')));
        const output = await run(source, req => {
            const url = new URL(req);
            return original(url) === address ? available(address) : new Promise(() => {});
        }, { signal: kill.signal, progress: status => { if (status.found === 1) kill.abort(); } });
        assert.equal(output.applied.changes.length, 1);
        assert(output.applied.text.includes(named('duas', citation(address + '/2'))));
    }
    {
        const before = "'''Exemplo''' usa uma fonte.<ref name=\"banco\" />\n\n" +
            '{{Referências|refs=\n' + named('banco', citation(address)) + '\nhttps://example.org/endereco-solto\n}}';
        const result = await run(before, req => available(original(new URL(req))));
        assert.equal(result.applied.changes.length, 1);
        assert(result.applied.text.includes('https://example.org/endereco-solto\n}}'));
        const duplicate = before.replace('\nhttps://', '\n' + named('banco', citation(address)) + '\nhttps://');
        assert.equal(api.v223ArchiveCandidates(duplicate, cfg).length, 0);
        const grouped = before.replaceAll('name="banco"', 'name="banco" group="especial"');
        assert.equal(api.v223ArchiveCandidates(grouped, cfg).length, 0);
        const literal = artigo('<nowiki><small>' + named('uma', citation(address)) + '</nowiki>');
        assert.equal(api.v223ArchiveCandidates(literal, cfg).length, 0);
    }
    console.log(JSON.stringify({ version, complete, suite: 'archive metadata and provider recovery', wikipediaWrites: 0 }));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
