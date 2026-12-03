'use strict';

const assert = require('node:assert/strict');
const { parse } = require('@babel/parser');
const { saveSafeJavaScript } = require('../../scripts/v2215_compact.cjs');

function v2239ReadDestinations(mw, task, titles, type, optionalRead) {
    const api = new mw.Api({ ajax: { timeout: 6000 } });
    return optionalRead(task, api.get({
        action: 'query',
        formatversion: 2,
        redirects: true,
        titles: titles.join('|'),
        ...(type === 'file' && { prop: 'imageinfo', iiprop: 'url' }),
    }));
}

function v2239DestinationPages(response) {
    const query = response?.query;
    if (!Array.isArray(query?.pages)) return null;
    const aliases = new Map();
    for (const row of [...(query.normalized || []), ...(query.redirects || [])]) {
        if (typeof row.from !== 'string' || typeof row.to !== 'string' || aliases.has(row.from)) return null;
        aliases.set(row.from, row.to);
    }
    const pages = new Map();
    for (const page of query.pages) {
        if (typeof page?.title !== 'string') return null;
        pages.set(page.title, pages.has(page.title) ? null : page);
    }
    return title => {
        const seen = new Set();
        while (aliases.has(title)) {
            if (seen.has(title) || seen.size >= 8) return null;
            seen.add(title);
            title = aliases.get(title);
        }
        return pages.get(title);
    };
}

function v2239FileDestination(page) {
    if (!page || page.ns !== 6 || page.invalid === true ||
        !['local', 'shared'].includes(page.imagerepository) || !Array.isArray(page.imageinfo)) return false;
    return page.imageinfo.some(item => {
        if (!item || item.badfile === true || typeof item.url !== 'string' || !/^https?:\/\//.test(item.url)) return false;
        try {
            const url = new URL(item.url);
            return ['https:', 'http:'].includes(url.protocol) && !!url.hostname && !url.username && !url.password;
        } catch {
            return false;
        }
    });
}

function v2239RequestFileOrigin(request) {
    try {
        const url = new URL(request.target);
        return (url.hostname === 'pt.wikipedia.org' && /^\/wiki\/(?:File|Ficheiro|Arquivo):/u.test(url.pathname)) ||
            (url.hostname === 'commons.wikimedia.org' && /^\/wiki\/File:/u.test(url.pathname));
    } catch {
        return false;
    }
}

async function v2239DestinationResults(root, mw, task, titles, type, cache, optionalRead) {
    const unique = [...new Set(titles)];
    const results = new Map();
    const unresolved = [];
    for (const title of unique) {
        const previous = cache.get(title);
        if (previous && Date.now() - previous.time < 120000) results.set(title, previous.proof);
        else unresolved.push(title);
    }
    for (let offset = 0; offset < unresolved.length; offset += 40) {
        task.guard();
        const batch = unresolved.slice(offset, offset + 40);
        try {
            const response = await v2239ReadDestinations(mw, task, batch, type, optionalRead);
            task.guard();
            const resolve = v2239DestinationPages(response);
            if (!resolve) continue;
            let responseSha256;
            if (type === 'file') {
                if (!root.crypto?.subtle || !root.TextEncoder) continue;
                const raw = new root.TextEncoder().encode(JSON.stringify(response));
                const sum = await root.crypto.subtle.digest('SHA-256', raw);
                task.guard();
                responseSha256 = [...new Uint8Array(sum)].map(byte => byte.toString(16).padStart(2, '0')).join('');
            }
            for (const title of batch) {
                const page = resolve(title);
                if (!page) continue;
                const proof = type === 'portal'
                    ? page.ns === 100 && page.invalid !== true && page.missing !== true &&
                        Number.isSafeInteger(page.pageid) && page.pageid > 0
                    : v2239FileDestination(page) && {
                        repository: page.imagerepository, canonicalTitle: page.title, responseSha256,
                    };
                if (cache.size >= 512) cache.delete(cache.keys().next().value);
                cache.set(title, { time: Date.now(), proof });
                results.set(title, proof);
            }
        } catch {
            task.guard();
        }
    }
    return results;
}

async function v2239IndependentPreflight(root, mw, task, cfg, portals, requests, optionalRead, caches) {
    const eligible = requests.filter(v2239RequestFileOrigin);
    const [portalProofs, fileProofs] = await Promise.all([
        v2239DestinationResults(root, mw, task, portals.map(portal => 'Portal:' + portal), 'portal', caches.portals, optionalRead),
        v2239DestinationResults(root, mw, task, eligible.map(file => 'Ficheiro:' + file.fileName), 'file', caches.files, optionalRead),
    ]);
    task.guard();
    cfg.v2212PortalAvailability.exists = portals.filter(portal => portalProofs.get('Portal:' + portal) === true);
    for (const file of eligible) {
        const proof = fileProofs.get('Ficheiro:' + file.fileName);
        if (proof) cfg.v2212VerifiedFiles.push({
            sourceHash: cfg.v2212OriginalDraftHash, target: file.target, fileName: file.fileName,
            available: true, method: 'imageinfo', ...proof,
        });
    }
    return cfg;
}

function patchFactory(source) {
    const marker = 'const Vr={';
    assert.equal(source.split(marker).length, 2, 'Missing independent preflight rules export');
    const helper = [
        v2239ReadDestinations, v2239DestinationPages, v2239FileDestination,
        v2239RequestFileOrigin, v2239DestinationResults, v2239IndependentPreflight,
    ].map(String).join('\n');
    return source.replace(marker, () => saveSafeJavaScript(helper).code + '\n' + marker + 'v2239IndependentPreflight,');
}

function patchCore(source) {
    const start = source.indexOf('async function v2212PrepareEvidence(');
    const boundary = source.indexOf('async function prepareAutomaticProofs(', start);
    assert(start >= 0 && boundary > start, 'Missing destination preflight');
    const [declaration] = parse(source.slice(start, boundary)).program.body;
    assert.equal(declaration?.id?.name, 'v2212PrepareEvidence');
    const end = start + declaration.end;
    const old = source.slice(start, end);
    const cutoff = old.indexOf('const o=[...new Set(');
    const rules = /await (\w+)\.v2239OptionalRead\(e,p\)/.exec(old)?.[1];
    assert(cutoff > 0 && rules, 'Missing preflight destination binding');
    return source.slice(0, start) + 'const v2239DestinationCaches={portals:new Map,files:new Map};' +
        old.slice(0, cutoff) + 'return ' + rules + '.v2239IndependentPreflight(root,mw,e,cfg,a,i,' +
        rules + '.v2239OptionalRead,v2239DestinationCaches)}' + source.slice(end);
}

module.exports = { patchCore, patchFactory };
