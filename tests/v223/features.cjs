'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const distribution = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.0'));
const bundle = process.argv[3] || 'core';
const { version } = require(path.join(distribution, 'MANIFESTO_RUNTIME.json'));
const stem = 'v' + version.replaceAll('.', '_');
const api = require(path.join(distribution, 'RevisaWiki_' + stem + (bundle === 'complete' ? '_completo' : '') + '.js'));
assert.equal(api.version, version);
const cfg = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const original = 'https://www.example.org/fonte';
const stamp = '20201008030405';
const day = '2020-10-08';
const lookup = (url = original, time = stamp, mode = '', protocol = 'https') =>
    protocol + '://web.archive.org/web/' + time + mode + '/' + url;
const arquivo = (url = original, time = stamp) => 'https://arquivo.pt/wayback/' + time + '/' + url;
const makeCall = fields => '{{Citar web|' + fields + '}}';
const cite = (heading, fields) => '{{' + heading + '|' + fields + '}}';
const ref = (body, name = '') => '<ref' + (name ? ' name="' + name + '"' : '') + '>' + body + '</ref>';
const source = body => 'Uma frase enciclopédica.' + ref(body) + '\n\n{{Referências}}\n';
const json = (value, status = 200, headers = {}) => new Response(JSON.stringify(value),
    { status, headers: { 'content-type': 'application/json', ...headers } });
const available = (url = original, date = stamp, custom = {}) => json({ archived_snapshots: {
    closest: { available: true, timestamp: date, status: '200', url: lookup(url, date), ...custom } } });
const current = add => makeCall('título=Origem|url=' + original + (add ? '|' + add : ''));
const records = (rows = [{}]) => json({ response_items: rows.map(row => ({ statusCode: 200, originalURL: original,
    linkToArchive: arquivo(), tstamp: stamp, mimeType: 'text/html', ...row })) });
const run = (value, fetch, config = cfg, options = {}) => api.v223ArchiveRun(value, config,
    { delayMs: 0, retryMs: 1, timeoutMs: 500, fetch, ...options });
const calculate = (value, options = cfg) => api.calculate({ kind: 'adjust', source: value, originalSource: value, options });
const checks = { local: 0, images: 0, network: 0, structural: 0 };
const native = [];
function tally(area, id, actual, expected) {
    assert.equal(actual, expected, id);
    checks[area]++;
}
function equalSafety(input, output, id) {
    assert.deepEqual(api.preservationAudit(input, output, cfg), [], id);
    checks.structural++;
}
const locals = [
    ['missing date', current('arquivourl=' + lookup()), '|arquivodata=' + day],
    ['date timestamp', current('arquivourl=' + lookup() + '|arquivodata=' + stamp), '|arquivodata=' + day],
    ['plain wrapper', current('arquivourl=[' + lookup() + ' cópia arquivada]'), '|arquivourl=' + lookup() + '|arquivodata=' + day],
    ['old replay', current('arquivourl=http://web.archive.org/' + stamp + '/' + original), '|arquivodata=' + day],
    ['relative replay', current('arquivourl=//web.archive.org/web/' + stamp + '/' + original), '|arquivodata=' + day],
    ['quoted title', current('arquivourl=' + lookup() + '|autor=Autor Exemplo'), '|autor=Autor Exemplo|arquivodata=' + day],
    ['Arquivo.pt', current('arquivourl=' + arquivo()), '|arquivodata=' + day],
    ['archive.today', current('arquivourl=https://archive.ph/2020.10.08-030405/' + original), '|arquivodata=' + day],
    ['full wayb', current('wayb=' + lookup()), '|arquivourl=' + lookup() + '|arquivodata=' + day],
    ['mode and fragment', makeCall('título=Origem|url=' + original + '#page=13|wayb=' + lookup(original + '#page=13', stamp, 'id_')),
        '|arquivourl=' + lookup(original + '#page=13', stamp, 'id_') + '|arquivodata=' + day],
    ['recover original', makeCall('título=Origem|arquivourl=' + lookup()), '|url=' + original + '|arquivodata=' + day],
    ['swap original', makeCall('título=Origem|url=' + lookup() + '|arquivourl=' + original + '|url-status=dead'),
        '|url=' + original + '|arquivourl=' + lookup() + '|url-status=dead|arquivodata=' + day],
    ['duplicate original dead', makeCall('título=Origem|url=' + lookup() + '|arquivourl=' + lookup() + '|urlmorta=sim'),
        '|url=' + original + '|arquivourl=' + lookup() + '|urlmorta=sim|arquivodata=' + day],
    ['marker date', current() + '{{Dead link|date=November 2019}}', '|datali=novembro de 2019'],
    ['portuguese marker alias', current() + '{{Ligação inactiva|data=novembro de 2019}}', '|datali=novembro de 2019'],
    ['catalan fields', cite('Ref-web', 'url=' + original + '|títol=Origen|arxiuurl=' + lookup()),
        '|título=Origen|arquivourl=' + lookup() + '|arquivodata=' + day],
    ['italian second copy', cite('Cita web', 'url=' + original + '|titolo=Origine|urlarchivio=' + lookup() +
        '|dataarchivio=' + day + '|urlarchivio2=' + arquivo() + '|dataarchivio2=' + day),
        '{{Webarchive|url=' + arquivo() + '|date=' + day + '}}'],
    ['numeric duplicate', current('wayb=' + stamp + '|arquivourl=' + lookup() + '|arquivodata=' + day),
        '|arquivourl=' + lookup() + '|arquivodata=' + day],
];
for (const [id, body, fragment] of locals) {
    const input = source(body);
    const plan = api.v223ArchiveLocalPlan(input, cfg);
    tally('local', id + ' admitted', plan.text.includes(fragment), true);
    tally('local', id + ' proof', api.v223ArchiveLocalProof(input, plan.text, plan, cfg), true);
    tally('local', id + ' tampering', api.v223ArchiveLocalProof(input, plan.text + 'X', plan, cfg), false);
    tally('local', id + ' stable', api.v223ArchiveLocalPlan(plan.text, cfg).text, plan.text);
    if (['full wayb', 'missing date', 'marker date', 'catalan fields', 'italian second copy'].includes(id)) {
        const full = calculate(input);
        tally('local', id + ' integrated', full.text.includes(fragment), true);
        equalSafety(input, full.text, id);
    }
    native.push({ area: 'archive-local', id, before: input, after: plan.text });
}
const protectedRefs = [
    current('arquivourl=' + lookup('https://www.other.org/fonte')),
    current('arquivourl=' + lookup() + '|arquivodata=2020-10-09'),
    current('arquivourl=[' + lookup() + ' edição comentada]'),
    current('arquivourl=' + lookup() + '|archive-url=' + arquivo()),
    current('arquivourl=' + lookup() + '|archive-url=' + lookup()),
    current('wayb=' + lookup('https://www.other.org/fonte')),
    current('urlmorta=não') + '{{Ligação inativa|data=novembro de 2019}}',
    current() + '{{Dead link|url=https://www.example.org/outra|date=November 2019}}',
    current() + '{{Dead link|date=Novem 2019}}',
    current('arquivourl=https://arquivo.pt/textsearch?metadata=' + encodeURIComponent(original + '/' + stamp)),
    current() + '[https://www.other.org/fonte Segunda fonte]{{Dead link|date=November 2019}}',
];
for (const [i, body] of protectedRefs.entries()) {
    const input = source(body);
    tally('local', 'protected archive ' + i, api.v223ArchiveLocalPlan(input, cfg).text, input);
}
for (const [i, item] of [
    '<nowiki>' + source(current('wayb=' + lookup())) + '</nowiki>',
    '<syntaxhighlight lang="wikitext">' + source(current('wayb=' + lookup())) + '</syntaxhighlight>',
    '<!-- ' + source(current('wayb=' + lookup())) + '-->',
    ref(current('wayb=' + lookup()), 'a') + ref(current('wayb=' + arquivo()), 'a'),
    '<ref follow="x">' + current('wayb=' + lookup()) + '</ref>',
    'O texto literal apresenta ' + current('wayb=' + lookup()),
].entries()) tally('local', 'protected owner ' + i, api.v223ArchiveLocalPlan(item, cfg).text, item);
const metadata = 'Uma frase.' + ref('{{Webarchive|url=' + arquivo() + '|date=8 de outubro de 2020|url2=' +
    arquivo(original, '20201009000005') + '|date2=9 de outubro de 2020}}') + '\n\n{{Referências}}';
const nativeMetadata = api.v223ArchiveLocalPlan(metadata, cfg).text;
tally('local', 'multiple Webarchive dates', nativeMetadata.includes('date=' + day + '|url2=') &&
    nativeMetadata.includes('|date2=2020-10-09'), true);
native.push({ area: 'dates', id: 'multiple archive dates', before: metadata, after: nativeMetadata });

const imageCases = [
    ['miniatura', '[[Ficheiro:Vista.jpg|miniatura|240px|alt=Texto alternativo.|Vista da cidade.]]',
        '[[Ficheiro:Vista.jpg|miniatura|240px|alt=Texto alternativo.|Vista da cidade]]'],
    ['Imagem', '[[Imagem:Vista.jpg|thumb|Vista da [[Cidade]].|direita]]', '[[Imagem:Vista.jpg|thumb|Vista da [[Cidade]]|direita]]'],
    ['File', '[[File:Vista.jpg|thumb|Vista da cidade. ]]', '[[File:Vista.jpg|thumb|Vista da cidade ]]'],
    ['multiline infobox', '{{Info/Biografia\n|imagem=Vista.jpg\n|legenda=Vista da cidade.\n}}',
        '{{Info/Biografia\n|imagem=Vista.jpg\n|legenda=Vista da cidade\n}}'],
    ['gallery', '<gallery caption="Coisas vistas.">\nFile:Vista.jpg|alt=Outro texto.|Vista da cidade.\nFicheiro:Foto.jpg|Uma imagem secundária.\n</gallery>',
        '<gallery caption="Coisas vistas.">\nFile:Vista.jpg|alt=Outro texto.|Vista da cidade\nFicheiro:Foto.jpg|Uma imagem secundária\n</gallery>'],
    ...[['Biografia', 'legenda'], ['Futebolista', 'imagem_legenda'], ['Ator', 'descrição'], ['Filme', 'legenda']].map(
        ([box, param]) => [box, '{{Info/' + box + '|imagem=Vista.jpg|' + param + '=Vista da cidade.}}',
            '{{Info/' + box + '|imagem=Vista.jpg|' + param + '=Vista da cidade}}']),
];
for (const [id, before, after] of imageCases) {
    const p = api.v223CaptionPlan(before, cfg);
    tally('images', id + ' caption', p.text, after);
    tally('images', id + ' proof', api.v223CaptionProof(before, after, p, cfg), true);
    tally('images', id + ' unrelated edit stopped', api.v223CaptionProof(before, after + 'X', p, cfg), false);
    if (['miniatura', 'gallery'].includes(id)) {
        const applied = calculate(before);
        const expected = ['2.4', '2.4.1', '2.4.2', '2.4.3'].includes(version) && id === 'gallery' ? after.replace('\nFile:','\nFicheiro:') : after;
        tally('images', id + ' actual action', applied.text, expected);
        equalSafety(before, applied.text, id);
    }
    native.push({ area: 'images', id, before: before.replaceAll('Vista.jpg', 'Example.jpg').replaceAll('Foto.jpg', 'Example.jpg'),
        after: after.replaceAll('Vista.jpg', 'Example.jpg').replaceAll('Foto.jpg', 'Example.jpg') });
}
for (const [i, unchanged] of [
    '[[Ficheiro:Vista.jpg|alt=Não mexer.|250px]]', '[[Ficheiro:Vista.jpg|250px|Um texto.]]',
    '[[:Ficheiro:Vista.jpg|Veja a cidade.]]', '[[Ficheiro:Vista.jpg|thumb|Primeira frase. Segunda frase.]]',
    '[[Ficheiro:Vista.jpg|thumb|Registro de 300 a.C.]]', '[[Ficheiro:Vista.jpg|thumb|Reconstrução de D.]]',
    '[[Ficheiro:Vista.jpg|thumb|Vista na sede da ONU.]]', '[[Ficheiro:Vista.jpg|thumb|É possível ver?]]',
    '[[Ficheiro:Vista.jpg|thumb|Uma frase...]]', '[[Ficheiro:Vista.jpg|thumb|Uma frase com nota.<ref name=a />]]',
    '[[Ficheiro:Vista.jpg|thumb|Uma frase com {{Citar livro|título=Exemplo}}.]]', '[[Ficheiro:Vista.jpg|thumb|Uma frase. | Outro texto.]]',
    '<nowiki>[[Ficheiro:Vista.jpg|thumb|Uma frase.]]</nowiki>', '<!-- [[Ficheiro:Vista.jpg|thumb|Uma frase.]] -->',
    '<syntaxhighlight>[[Ficheiro:Vista.jpg|thumb|Uma frase.]]</syntaxhighlight>',
    '<gallery caption="Coisas vistas.">\nFile:Vista.jpg\n</gallery>',
    '{{Info/Biografia|imagem=Example.jpg|legenda=Uma frase.}}',
    '{{Info/Artista|imagem=Vista.jpg|legenda=Uma frase.}}',
    '{{Info/Filme|imagem=|legenda=Uma frase.}}',
    '{{Info/Ator|imagem=Vista.jpg|legenda=Outra frase.|descrição=Uma frase.}}',
].entries()) tally('images', 'protected media ' + i, api.v223CaptionPlan(unchanged, cfg).text, unchanged);

async function network() {
    const targets = ['Citar web', 'Citar jornal', 'Citar periódico', 'Citar livro', 'Citar enciclopédia',
        'Citar relatório técnico', 'Citar podcast', 'Cite web', 'Ref-web', 'Cita web'];
    for (const name of targets) {
        const title = name === 'Ref-web' ? 'títol' : name === 'Cita web' ? 'titolo' : 'título';
        const value = source(cite(name, title + '=Título conhecido|url=' + original + '|acessodata=2020-11-04'));
        const requests = [];
        const result = await run(value, async (address, options) => {
            requests.push(address);
            assert.equal(options.credentials, 'omit');
            assert.equal(options.referrerPolicy, 'no-referrer');
            assert.equal(options.redirect, 'error');
            return available();
        });
        const updated = api.v223ArchiveApply(value, result, cfg);
        tally('network', name + ' call found', updated.changes.length, 1);
        tally('network', name + ' accessed on date', new URL(requests[0]).searchParams.get('timestamp'), '20201104');
        tally('network', name + ' original and title retained', updated.text.includes(title + '=Título conhecido|url=' + original), true);
        tally('network', name + ' explicit archival fields', updated.text.includes('|arquivourl=' + lookup() + '|arquivodata=' + day), true);
        tally('network', name + ' undo', api.v223ArchiveUndo('Texto extra.\n' + updated.text, updated, cfg).text, 'Texto extra.\n' + value);
        tally('network', name + ' repeat', (await run(updated.text, async () => { throw Error('Unexpected lookup'); })).total, 0);
        if (name.startsWith('Citar ')) native.push({ area: 'archive', id: name, before: value, after: updated.text });
    }
    for (const [id, raw, capture, expected] of [
        ['detached', '[' + original + ' Fonte simples]', available, '{{Webarchive'],
        ['dead label', current() + '{{Dead link|date=November 2019}}', available, '|datali=novembro de 2019'],
        ['usurped', current('urlmorta=usurped'), available, '|urlmorta=usurped'],
        ['http compact', current(), () => available(original, stamp, { url: lookup(original, stamp, '', 'http') }), '|wayb=' + stamp],
        ['chapter only', cite('Citar livro', 'título=Livro|capítulo=Excerto|capítulourl=' + original), available, '|arquivourl='],
        ['tweet', cite('Citar tweet', 'number=1234567890|user=exemplo|title=Mensagem'),
            () => available('https://twitter.com/exemplo/status/1234567890'), '|arquivourl='],
        ['partial archive', current('arquivourl=https://web.archive.org/web/20201008/' + original), available, lookup()],
        ['calendar archive', current('arquivourl=https://web.archive.org/web/*/' + original), available, lookup()],
    ]) {
        const text = source(raw);
        const result = await run(text, async address => new URL(address).hostname === 'archive.org' ? capture() : records());
        const adjusted = api.v223ArchiveApply(text, result, cfg);
        tally('network', id + ' changed', adjusted.changes.length, 1);
        tally('network', id + ' semantics', adjusted.text.includes(expected), true);
        tally('network', id + ' no duplicate', (await run(adjusted.text, async () => json({}))).matches.length, 0);
        native.push({ area: 'archive', id, before: text, after: adjusted.text });
    }
    const named = 'Um registro.<ref name="a" group="nota" /> Outro.<ref name="b" />\n{{Notas e referências|refs=' +
        ref(current(), 'b') + '}}\n<references group="nota">' +
        '<ref group="nota" name="a">' + current() + '</ref></references>';
    const namedRun = await run(named, async () => available());
    const namedAfter = api.v223ArchiveApply(named, namedRun, cfg);
    tally('network', 'two definitions', namedAfter.changes.length, 2);
    tally('network', 'deduplicated query', namedRun.queries, 1);
    tally('network', 'unchanged reuses', namedAfter.text.startsWith('Um registro.<ref name="a" group="nota" /> Outro.<ref name="b" />'), true);
    const draft = source(current()) + '\n\n' + 'Outro texto.' + ref(current('obra=Outra edição'), 'segunda');
    const confirmed = await run(draft, async () => available());
    const newer = draft.replace('|obra=Outra edição', '|obra=Nova edição escolhida');
    const rebased = api.v223ArchiveApply(newer, confirmed, cfg);
    tally('network', 'manual edit skips only its citation', rebased.changes.length, 1);
    tally('network', 'manual edit stayed', rebased.text.includes('|obra=Nova edição escolhida'), true);
    tally('network', 'undo preserves newer prose', api.v223ArchiveUndo('Nova linha.\n' + rebased.text, rebased, cfg).text,
        'Nova linha.\n' + newer);
    const ambiguous = source(current()) + ref(current()) + 'Changed text';
    tally('network', 'ambiguous rebase rejects both owners', api.v223ArchiveApply(ambiguous, confirmed, cfg).changes.length, 0);

    for (const [i, bad] of [
        available('https://other.example.org/fonte'), available(original + '?edition=2'),
        available('http://www.example.org/fonte'), available('https://example.org/fonte'),
        available(original, stamp, { available: false }), available(original, stamp, { status: 404 }),
        available(original, stamp, { timestamp: '20201001020304' }),
        available(original, stamp, { url: 'https://www.example.org/redirect' }),
        available(original, stamp, { url: 'https://web.archive.org:8220/web/' + stamp + '/' + original }),
        available(original, '20200231030405'), available(original, '20991008030405'),
    ].entries()) {
        const result = await run(source(current()), async address => address.includes('archive.org') ? bad.clone() : records([]));
        tally('network', 'misleading provider response ' + i, result.matches.length, 0);
    }
    const credentials = new URL('https://www.example.org/a');
    credentials.username = 'fixture';
    credentials.password = 'fixture';
    const privateURLs = ['http://127.0.0.1:8080/doc', 'http://[::1]/a', 'https://intranet.local/doc',
        credentials.href, 'https://www.example.org/private/parts',
        'https://www.example.org/a?access_token=value', 'https://www.example.org/a?X-Amz-Signature=value',
        'https://www.example.org/a?X-Goog-Credential=value', 'https://www.example.org/a?sessionId=value',
        lookup(), 'javascript:payload', 'https://www.example.org:7788/a'];
    for (const [i, url] of privateURLs.entries()) {
        const value = source(makeCall('título=Fonte|url=' + url));
        const result = await run(value, async () => { assert.fail('No provider request for ineligible source'); });
        tally('network', 'private or ineligible source ' + i, result.total, 0);
    }
    const dates = [
        ['wrong archive date', 'arquivodata=2020-10-07'],
        ['before publication', 'data=2021-05-05'],
        ['invalid explicit day', 'arquivodata=23 de fevereiro de 202x'],
    ];
    for (const [id, fields] of dates) {
        const result = await run(source(current(fields)), async address => address.includes('archive.org') ? available() : records());
        tally('network', id, result.matches.length, 0);
    }
    const explicit = source(current('arquivodata=8 de outubro de 2020'));
    const explicitRun = await run(explicit, async () => available());
    tally('network', 'native archive date preserved', api.v223ArchiveApply(explicit, explicitRun, cfg).text.includes('|arquivodata=8 de outubro de 2020'), true);
    const fallback = source(makeCall('url=' + original));
    const fallbackRun = await run(fallback, async address => address.includes('archive.org') ? json({}) :
        records([{ title: 'Página &amp; documentação' }]));
    const fallbackAfter = api.v223ArchiveApply(fallback, fallbackRun, cfg);
    tally('network', 'known archived title', fallbackAfter.text.includes('|título=Página & documentação'), true);
    const aliasMetadata = source(current('arquivourl=https://arquivo.pt/textsearch?metadata=' + encodeURIComponent(original + '/' + stamp)));
    const aliasResult = await run(aliasMetadata, async address => { assert.equal(new URL(address).searchParams.get('metadata'), original + '/' + stamp); return records(); });
    tally('network', 'Arquivo.pt JSON converted to replay', api.v223ArchiveApply(aliasMetadata, aliasResult, cfg).text.includes('|arquivourl=' + arquivo()), true);
    const templateMeta = source('{{Webarchive|url=' + arquivo() + '|date=' + day + '|url2=https://arquivo.pt/textsearch?metadata=' +
        encodeURIComponent(original + '/' + '20201009030405') + '|date2=2020-10-09}}');
    const templateRun = await run(templateMeta, async () => records([{ tstamp: '20201009030405',
        linkToArchive: arquivo(original, '20201009030405') }]));
    const templateAfter = api.v223ArchiveApply(templateMeta, templateRun, cfg);
    tally('network', 'JSON address repaired within Webarchive', templateAfter.text.includes('|url2=' +
        arquivo(original, '20201009030405') + '|date2=2020-10-09'), true);
    tally('network', 'Webarchive undo keeps intervening prose', api.v223ArchiveUndo('Linha nova.\n' + templateAfter.text,
        templateAfter, cfg).text, 'Linha nova.\n' + templateMeta);
    const book = 'https://www.example.org/livro';
    const chapter = 'https://www.example.org/capitulo';
    const chapterText = source(cite('Citar livro', 'título=Uma obra|capítulo=Um trecho|capítulourl=' + chapter + '|url=' + book));
    const twoLookups = await run(chapterText, async address => available(new URL(address).searchParams.get('url')));
    const chapterAfter = api.v223ArchiveApply(chapterText, twoLookups, cfg);
    tally('network', 'two exact sources kept', chapterAfter.changes.length, 1);
    tally('network', 'separate chapter capture', chapterAfter.text.includes('|arquivourl=' + lookup(chapter)), true);
    tally('network', 'separate book capture', chapterAfter.text.includes('{{Webarchive|url=' + lookup(book)), true);
    native.push({ area: 'archive', id: 'separate book and chapter archives', before: chapterText, after: chapterAfter.text });
    const bookOnly = await run(chapterText, async address => new URL(address).searchParams.get('url') === book ? available(book) : records([]));
    const onlyAfter = api.v223ArchiveApply(chapterText, bookOnly, cfg);
    tally('network', 'book capture can apply alone', onlyAfter.text.includes('{{Webarchive|url=' + lookup(book)), true);
    tally('network', 'retry without chapter leaves the same book capture', (await run(onlyAfter.text,
        async () => records([]))).matches.length, 0);
    const bareList = '== Ligações externas ==\n* [' + original + ' Uma fonte] {{Dead link|date=November 2019}}\n';
    const bareRun = await run(bareList, async () => available());
    const bareAfter = api.v223ArchiveApply(bareList, bareRun, cfg);
    tally('network', 'dated liability preserved for bare links', bareAfter.text.includes('{{Webarchive|url=' + lookup() +
        '|date=' + day + '}} {{Dead link|date=November 2019}}'), true);
    tally('network', 'bare list undo keeps intervening prose', api.v223ArchiveUndo('Linha nova.\n'
        + bareAfter.text, bareAfter, cfg).text, 'Linha nova.\n' + bareList);
    const oldMarker = source(current('arquivourl=' + lookup() + '|arquivodata=' + day) + '{{Dead link|date=November 2019}}');
    const wrong = await run(oldMarker, async () => available(original, '20201009030405'));
    tally('network', 'exact lookup before old marker removal', api.v223ArchiveApply(oldMarker, wrong, cfg).text, oldMarker);
    const verified = await run(oldMarker, async () => available());
    const repaired = api.v223ArchiveApply(oldMarker, verified, cfg);
    tally('network', 'verified date marker removed', repaired.text.includes('{{Dead link'), false);
    tally('network', 'verified date marker conserved as data', repaired.text.includes('datali=novembro de 2019'), true);

    const retried = [];
    const retry = await run(source(current()), async address => {
        retried.push(address);
        return retried.length === 1 ? json({}, 429, { 'retry-after': '0' }) : available();
    });
    tally('network', 'bounded transient retry', retried.length, 2);
    tally('network', 'retry uses successful response', retry.matches.length, 1);
    const partial = new AbortController();
    const inProgress = source(current()) + '\n\n' + ref(current().replace('/fonte', '/outra'), 'different');
    const half = await run(inProgress, async (address, { signal }) => {
        if (new URL(address).searchParams.get('url') === original) return available();
        return new Promise((_, reject) => {
            if (signal.aborted) reject(new Error('Stopped'));
            else signal.addEventListener('abort', () => reject(new Error('Stopped')), { once: true });
        });
    }, cfg, { signal: partial.signal, progress({ found }) { if (found) partial.abort(); } });
    tally('network', 'partial work retains available capture', api.v223ArchiveApply(inProgress, half, cfg).changes.length, 1);
    tally('network', 'article only', (await run(source(current()), async () => available(), { ...cfg, namespaceNumber: 1 })).total, 0);
    const chapterSection = 'Texto de uma seção.' + ref(current());
    tally('network', 'section edit receives explicit refs', (await run(chapterSection, async () => available(), { ...cfg, sectionOnly: true })).matches.length, 1);
}

network().then(() => {
    if (process.env.REVISAWIKI_NATIVE_FIXTURES) fs.writeFileSync(process.env.REVISAWIKI_NATIVE_FIXTURES,
        JSON.stringify(native, null, 2) + '\n', { flag: 'wx' });
    console.log(JSON.stringify({ version: api.version, bundle, checks, nativeExamples: native.length, wikipediaWrites: 0 }));
}).catch(error => { console.error(error); process.exitCode = 1; });
