'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dist = path.resolve(process.argv[2]);
const manifest = require(path.join(dist, 'MANIFESTO_RUNTIME.json'));
const stem = 'RevisaWiki_v' + manifest.version.replaceAll('.', '_');
const complete = process.argv[3] === 'complete';
const api = require(path.join(dist, stem + (complete ? '_completo' : '') + '.js'));
const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo' };
const sourceUrl = 'https://www.example.org/documento';
const stamp = '20201008030405';
const archiveUrl = 'https://web.archive.org/web/' + stamp + '/' + sourceUrl;
const raw = (url = sourceUrl, extra = '') => '{{Citar web|url=' + url + '|título=Documento' + extra + '}}';
const cite = rawCitation => 'Frase.<ref>' + rawCitation + '</ref>';
const article = (...lines) => ["'''Exemplo''' tem fontes.", '', ...lines, '', '{{Referências}}', ''].join('\n');
const archive = (text, fetch = provider) =>
    api.v223ArchiveRun(text, cfg, { fetch, delayMs: 0, retryMs: 1, timeoutMs: 300 });
const apply = (text, result) => api.v223ArchiveApply(text, result, cfg);
const undo = (text, result) => api.v223ArchiveUndo(text, result, cfg);
const json = (value, status = 200, headers = {}) =>
    new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json', ...headers } });

function provider(input) {
    const address = new URL(input);
    if (address.hostname === 'arquivo.pt') return json({ response_items: [] });
    assert.equal(address.origin, 'https://archive.org');
    const source = address.searchParams.get('url');
    return json({ archived_snapshots: { closest: {
        url: 'https://web.archive.org/web/' + stamp + '/' + source, status: '200', available: true, timestamp: stamp,
    } } });
}

async function main() {
    for (const [fields, allowed] of [
        ['|data=junho–julho de 2024|ano=2024', false],
        ['|data=[[2024]]|ano=2024', false],
        ['|ano=2024', false],
        ['|data=2024-06-01|ano=2024', false],
        ['|data=2019-12-01|ano=2024', false],
        ['|data=[[2019]]|ano=2019', true],
        ['|ano=2019', true],
    ]) {
        const source = article(cite(raw(sourceUrl, fields)));
        const result = apply(source, await archive(source));
        assert.equal(result.changes.length, Number(allowed), fields);
        assert.equal(result.text.includes(archiveUrl), allowed, fields);
        assert.equal(undo(result.text, result).text, source, fields);
    }

    const firstSection = '== Primeira seção ==';
    const secondSection = '== Segunda seção ==';
    const first = cite(raw());
    const alreadyArchived = cite(raw(sourceUrl, '|arquivourl=' + archiveUrl + '|arquivodata=2020-10-08'));
    const source = article(firstSection, first, '', secondSection, alreadyArchived);
    const saved = apply(source, await archive(source));
    assert.equal(saved.changes.length, 1);
    assert.equal(undo(saved.text, saved).text, source);
    const removed = saved.text.replace(firstSection + '\n' + alreadyArchived, firstSection);
    assert.equal(undo(removed, saved).text, removed, 'An existing capture in a different section is not ours');
    assert.equal(undo(removed, saved).remaining.length, 1);

    const repeated = article(firstSection, first, '', secondSection, first);
    const captures = await archive(repeated);
    assert.equal(captures.queries, 1);
    const shifted = 'Parágrafo não relacionado.\n\n' + repeated;
    const shiftedApplied = apply(shifted, captures);
    assert.equal(shiftedApplied.changes.length, 2);
    assert.equal(undo(shiftedApplied.text, shiftedApplied).text, shifted);
    const ambiguous = article(firstSection, first, first);
    const planned = await archive(ambiguous);
    const edited = ambiguous.replace(first + '\n' + first, first);
    assert.equal(apply(edited, planned).text, edited, 'Removing one indistinguishable occurrence prevents rebasing');
    const indistinguishable = article(firstSection, first, alreadyArchived);
    const indistinguishableApplied = apply(indistinguishable, await archive(indistinguishable));
    const oneLeft = indistinguishableApplied.text.replace(alreadyArchived + '\n' + alreadyArchived, alreadyArchived);
    assert.equal(undo(oneLeft, indistinguishableApplied).text, oneLeft);

    const sources = ['uma', 'duas', 'tres', 'quatro'].map(value => 'https://www.example.org/' + value);
    const outageDraft = article(...sources.map(url => cite(raw(url, '|ano=2019'))));
    const requests = [];
    const surviving = apply(outageDraft, await archive(outageDraft, input => {
        const address = new URL(input);
        if (address.hostname !== 'archive.org') return provider(input);
        const target = address.searchParams.get('url');
        requests.push(target);
        return target !== sources[3] ? json({}, 503) : provider(input);
    }));
    assert.equal(surviving.changes.length, 1);
    assert(surviving.text.includes('/' + stamp + '/' + sources[3]));
    assert.equal(requests.filter(url => url === sources[3]).length, 1);
    for (const url of sources.slice(0, 3)) assert(requests.filter(value => value === url).length <= 2);

    const rateLimited = await archive(outageDraft, input => {
        const address = new URL(input);
        return address.hostname === 'archive.org'
            ? json({}, 429, { 'Retry-After': '120' })
            : provider(input);
    });
    assert.equal(rateLimited.matches.length, 0);
    assert(rateLimited.failed > 0);
    assert.equal(apply(outageDraft, rateLimited).text, outageDraft);
    console.log(JSON.stringify({ version: manifest.version, complete, archiveControls: 'passed', wikipediaWrites: 0 }));
}
main().catch(error => { console.error(error); process.exitCode = 1; });

