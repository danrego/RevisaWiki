'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { packInfoboxParameters } = require('../../scripts/pack_whole_infobox_parameters.cjs');

const [, , runtime, inventoryFile, ...args] = process.argv;
const previous = args.find(argument => !argument.startsWith('--'));
const flags = args.filter(argument => argument.startsWith('--'));
assert(runtime && inventoryFile, 'Usage: node tests/whole_infobox/parameter-variants.cjs CANDIDATE INVENTORY [PREVIOUS] [--complete] [--contracts=FILE] [--aliases=FILE] [--previous-contracts=FILE] [--specimens=FILE] [--pairs=N,N] [--integrated] [--expect-three] [--output=FILE]');
const flagValue = name => flags.find(flag => flag.startsWith(name + '='))?.slice(name.length + 1);
const bundle = flags.includes('--complete') ? '_completo' : '';
const open = directory => require(path.resolve(directory, 'RevisaWiki_v2_4_3' + bundle + '.js'));
const current = open(runtime);
const baseline = previous ? open(previous) : current;
const contracts = require(flagValue('--contracts') ? path.resolve(flagValue('--contracts')) : '../../src/whole_infobox/contracts.json');
const aliasesFile = flagValue('--aliases');
const aliasLedger = require(aliasesFile ? path.resolve(aliasesFile) : '../../src/whole_infobox/parameter_aliases.json');
const packed = packInfoboxParameters(contracts, aliasLedger);
const records = contracts.map((record, index) => ({
    ...record, testAliases: Object.fromEntries(Object.entries(packed.records[index].parameterAliases || {}).map(
        ([slot, identifiers]) => [slot, identifiers.map(id => packed.spellings[id])]
    )),
}));
const inventory = require(path.resolve(inventoryFile)).pairsList;
// Optional pinned calls use [{number, pageTitle, source}] from the local library.
const specimenFile = flagValue('--specimens');
const specimens = new Map();
for (const row of specimenFile ? require(path.resolve(specimenFile)) : []) {
    assert(Number.isInteger(row.number) && typeof row.pageTitle === 'string' && typeof row.source === 'string');
    specimens.set(row.number, [...(specimens.get(row.number) || []), row]);
}
assert.equal(inventory.length, 200);
assert.equal(new Set(inventory.map(({en, pt}) => en + '\n' + pt)).size, inventory.length);
const context = { ...current.defaults, namespaceNumber: 0, contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false, v2221InfoboxSourceWiki: 'en' };
const surrounding = '\n\nTexto de controle.<ref name="intocada">Fonte independente.</ref>\n\n<references />\n';
const unknown = 'campo-sem-equivalência-revisawiki';
const distinct = keys => [...new Set(keys)];
const oldContracts = flagValue('--previous-contracts');
const binding = (template, slot, alias) => [template, slot, alias].join('\n');
function indexedAliases(contracts, native) {
    return new Set(contracts.flatMap(record => {
        const template = native ? record.target : [record.source, record.target].join('\n');
        const declared = Object.entries(record.fields).flatMap(([slot, aliases]) =>
            [...aliases, ...(record.testAliases?.[slot] || [])].map(alias => binding(template, slot, alias)));
        if (native) return declared;
        const contextual = Object.entries(record.context?.parameterAliases || {}).flatMap(([key, aliases]) => {
            const slot = Object.entries(record.fields).find(([output, inputs]) =>
                output === key || inputs.includes(key) || record.nativeFields?.[output]?.includes(key))?.[0] || key;
            return aliases.map(alias => binding(template, slot, alias));
        });
        return declared.concat(contextual);
    }));
}
const previousRecords = oldContracts ? require(path.resolve(oldContracts)) : records;
const sourceAliasIndex = indexedAliases(records, false);
const nativeAliasIndex = indexedAliases(records, true);
const oldSourceAliases = indexedAliases(previousRecords, false);
const oldNativeAliases = indexedAliases(previousRecords, true);
const fieldEntries = record => Object.entries(record.fields).map(([output, keys]) =>
    [output, distinct([output, ...keys, ...(record.nativeFields?.[output] || []), ...(record.testAliases?.[output] || [])])]);

function spellings(key) {
    const cased = key.toLocaleLowerCase('pt');
    const unaccented = cased.normalize('NFD').replace(/\p{M}+/gu, '');
    const capitalized = cased[0].toUpperCase() + cased.slice(1);
    const parts = cased.split(/[ _-]+|(?<=\p{L})(?=\d+$)/u);
    const mixedCase = [...cased].map((letter, index) => index % 2 ? letter.toUpperCase() : letter).join('');
    const forms = [cased, capitalized, cased.toUpperCase(), mixedCase, unaccented, cased.normalize('NFD')];
    if (parts.length > 1) {
        forms.push(parts.join('_'), parts.join('-'), parts.join(' '), parts.join('  '),
            parts.map((part, index) => index === 0 ? part : part[0].toUpperCase() + part.slice(1)).join(''));
    }
    return distinct(forms).filter(value => value !== key);
}

function rawOf(title, fields, positionals = []) {
    return '{{' + title + Object.entries(fields).map(([key, value]) =>
        '|' + (positionals.includes(key) ? '' : key + '=') + value).join('') + '}}';
}

function fieldValue(record, slot, key) {
    const expected = record.select?.[key]?.[0];
    if (expected !== undefined) return expected;
    const literal = Object.keys(record.literals?.[slot] || {})[0];
    if (literal !== undefined) return literal;
    switch (record.values?.[slot]) {
        case 'bare-image': return 'Example.svg';
        case 'start-date': return '{{Start date|2019|4|5}}';
        case 'end-date': return '{{End date|2019|4|6}}';
        case 'official-url': return 'https://example.org/ajuste';
        case 'court-citation': return '[1953] AC 643';
        case 'start-date-or-literal': return '{{Start date|2019|4|5}}';
        case 'end-date-or-literal': return '{{End date|2019|4|6}}';
    }
    if (record.sportMeasurements?.[slot]) return '172 cm';
    const name = (slot + ' ' + key).normalize('NFD').toLowerCase().replace(/\p{M}+/gu, '');
    if (/lacuna|title|titulo|name|nome|legenda|caption|descricao|descri|abstract|author|ator|director|diretor/u.test(name)) {
        return 'Exemplo';
    }
    if (/periodo|data|date|form(e[dr])|dissipat|nasciment/u.test(name)) return '2019';
    if (/imagem|image|mapa|map|logo|retrato|coat of arms/u.test(name)) return 'Example.svg';
    if (/area|cidade|pais|country|region|regiao|local|venue|sede/u.test(name)) return '[[Lisboa]]';
    if (/site|url/u.test(name)) return 'https://example.org/ajuste';
    return '172';
}

function synthetic(record, extra = []) {
    const keys = distinct([...Object.keys(record.select || {}), ...(record.require || []), ...extra]);
    const byInput = new Map(fieldEntries(record).flatMap(([slot, inputs]) => inputs.map(key => [key, slot])));
    return Object.fromEntries(keys.map(key => [key, fieldValue(record, byInput.get(key) || key, key)]));
}

function single(record, fields = record.context?.fields) {
    const pageTitle = record.context?.pages[0] || 'Exemplo';
    const companion = record.context?.companion;
    const source = () => {
        if (!fields) return '';
        const own = rawOf(record.source, fields, record.mappedPositionals);
        return companion ? own + '\n' + rawOf(companion.title, companion.fields) : own;
    };
    return { record, fields, pageTitle, source };
}

function pinned(record, row) {
    const settings = { ...context, pageTitle: row.pageTitle };
    const nodes = baseline.v2221InfoboxPipelineNodes(row.source, settings);
    const titles = [record.source, ...(record.sourceAliases || [])];
    const own = nodes.find(node => node.depth === 0 && titles.includes(baseline.v2221InfoboxRead(node.raw)?.title));
    if (!own) return null;
    const parsed = baseline.v2221InfoboxRead(own.raw);
    if (new Set(parsed.fields.map(field => field.key)).size !== parsed.fields.length) return null;
    const fields = Object.fromEntries(parsed.fields.map(field => [field.key, field.value]));
    const positions = parsed.fields.filter(field => field.positional).map(field => field.key);
    return {
        record, fields, pageTitle: row.pageTitle, source: () => row.source,
        make: altered => row.source.slice(0, own.start) + rawOf(parsed.title, altered, positions) + row.source.slice(own.end),
    };
}

function testsForSeries(record, siblings) {
    const starts = siblings.filter(other => other.series.part === 'header');
    const seeds = [];
    for (const start of starts) {
        for (const sequence of [start.series.sequence, ...(start.series.additionalSequences || [])]) {
            if (!sequence.includes(record.series.part)) continue;
            const parts = sequence.map(part => {
                if (part === record.series.part) return record;
                if (part === 'header') return start;
                if (part === 'measurement' && sequence.includes('jma')) {
                    return siblings.find(other => other.source.endsWith('/JTWC'));
                }
                return siblings.find(other => part === other.series.part);
            });
            if (parts.some(other => !other)) continue;
            const examples = parts.map(other => {
                const additional = other.series.part === 'footer' && !other.series.allowEmpty ? ['series'] : [];
                const fields = other.context?.fields || synthetic(other, additional);
                return single(other, fields);
            });
            const index = parts.indexOf(record);
            const make = fields => examples.map((row, i) => rawOf(row.record.source, i === index ? fields : row.fields,
                row.record.mappedPositionals)).join('\n');
            seeds.push({ record, fields: examples[index].fields, pageTitle: examples[0].pageTitle,
                source: () => make(examples[index].fields), make });
        }
    }
    return seeds;
}

function outputs(api, source, settings) {
    return api.v2221InfoboxPipelineNodes(source, settings).filter(node => node.depth === 0)
        .map(node => api.v2221InfoboxRead(node.raw)).filter(Boolean)
        .map(box => [box.title, box.fields.map(field => [field.key, field.value.trim(), field.positional])]);
}

function inspect(api, source, pageTitle) {
    const settings = { ...context, pageTitle };
    const draft = source + surrounding;
    const applied = api.v2221FocusedInfoboxPlan(draft, settings).text;
    assert(applied.endsWith(surrounding), 'Focused infobox edits cannot alter adjacent content');
    return outputs(api, applied.slice(0, -surrounding.length), settings);
}

function mutation(fields, key, alias) {
    if (key !== alias && Object.hasOwn(fields, alias)) return null;
    return Object.fromEntries(Object.entries(fields).map(([name, value]) => [name === key ? alias : name, value]));
}

function attemptSource(seed, raw, engine = current) {
    const output = inspect(engine, raw, seed.pageTitle);
    if (!output.some(([title]) => title === seed.record.target)) return null;
    if (seed.record.target === seed.record.source && JSON.stringify(output) ===
        JSON.stringify(outputs(engine, raw, { ...context, pageTitle: seed.pageTitle }))) return null;
    return output;
}

function candidateSourceChecks(pair, routes, allSeries) {
    const aggregate = { cases: 0, accepted: 0, previousAccepted: 0, holds: 0, slots: 0,
        unknowns: 0, conflicts: 0, mixed: 0, semanticAdditions: 0, positives: [], unresolved: [] };
    const counts = new Map();
    for (const record of routes) {
        if (record.localOnly || record.foreignEnabled === false) continue;
        if (!Object.keys(record.fields).length && !record.context) continue;
        const entries = fieldEntries(record);
        const trials = record.series ? testsForSeries(record, allSeries.get(record.series.id)) :
            record.context ? [single(record)] :
                entries.map(([, names]) => single(record, synthetic(record, [names[1] || names[0]])));
        const saved = (specimens.get(pair.number) || []).map(row => pinned(record, row)).filter(Boolean);
        for (const seed of [...trials, ...saved]) {
            if (!seed.fields || !Object.keys(seed.fields).length) continue;
            const original = seed.source();
            const expected = attemptSource(seed, original, baseline);
            if (!expected) continue;
            assert.deepEqual(attemptSource(seed, original), expected, 'Existing source conversion: ' + pair.number + ' ' + pair.en);
            const make = seed.make || (fields => single(record, fields).source());
            const mixed = new Map();
            for (const [key, value] of Object.entries(seed.fields)) {
                if (record.mappedPositionals?.includes(key)) continue;
                const recognized = entries.find(([, aliases]) => aliases.includes(key)) ||
                    (record.context && Object.hasOwn(record.context.fields, key) ? [key, [key]] : undefined);
                if (!recognized) continue;
                const [slot, aliases] = recognized;
                const status = counts.get(slot) || new Map();
                const contextualAliases = record.context?.parameterAliases?.[key] || [];
                const variants = distinct([...spellings(key), ...aliases, ...contextualAliases, ...spellings(slot)])
                    .filter(name => name !== key);
                for (const alias of variants) {
                    if (status.get(alias)?.accepted) continue;
                    const input = mutation(seed.fields, key, alias);
                    if (!input) continue;
                    const source = make(input);
                    const actual = attemptSource(seed, source);
                    const before = baseline === current ? actual : attemptSource(seed, source, baseline);
                    if (actual) {
                        assert.deepEqual(actual, expected,
                            'Source alias must preserve all values and destinations: ' + pair.number + ' ' + slot + ' / ' + alias);
                        if (!aggregate.positives.length) {
                            aggregate.positives.push({ source, canonical: original, expected, pageTitle: seed.pageTitle });
                        }
                        if (mixed.size < 3 && !mixed.has(key) && ![...mixed.values()].includes(alias)) mixed.set(key, alias);
                    }
                    if (before) assert.deepEqual(actual, before,
                        'Previously accepted alias must remain stable: ' + pair.number + ' ' + slot + ' / ' + alias);
                    const registryKey = binding([record.source, record.target].join('\n'), slot, alias);
                    const semanticAddition = !before && sourceAliasIndex.has(registryKey) && !oldSourceAliases.has(registryKey);
                    if (!status.has(alias) || actual) {
                        status.set(alias, { accepted: Boolean(actual), previous: Boolean(before), semanticAddition });
                    }
                }
                counts.set(slot, status);
                if (aggregate.unknowns < 1 && seed.fields[key] && key !== unknown && record.source !== record.target) {
                    const refusal = make({ ...seed.fields, [unknown]: 'Dado sem equivalente' });
                    assert.equal(attemptSource(seed, refusal), null, 'Unmapped populated field: ' + pair.number);
                    assert(inspect(current, refusal, seed.pageTitle).some(([, fields]) => fields.some(([name, data]) =>
                        name === unknown && data === 'Dado sem equivalente')));
                    aggregate.unknowns++;
                }
                if (aggregate.conflicts < 1 && value.trim() && record.source !== record.target) {
                    const conflicting = variants.find(alias => !Object.hasOwn(seed.fields, alias));
                    if (!conflicting) continue;
                    const raw = make({ ...seed.fields, [conflicting]: 'Dado conflitante' });
                    assert.equal(attemptSource(seed, raw), null, 'Duplicate source slot: ' + pair.number);
                    aggregate.conflicts++;
                }
            }
            if (mixed.size >= 2 && aggregate.mixed < 1) {
                const input = Object.fromEntries(Object.entries(seed.fields).map(([key, value]) => [mixed.get(key) || key, value]));
                assert.deepEqual(attemptSource(seed, make(input)), expected,
                    'Joint source aliases must preserve roles: ' + pair.number);
                aggregate.mixed++;
            }
        }
    }
    aggregate.slots = counts.size;
    for (const [slot, variants] of counts) {
        for (const result of variants.values()) {
            aggregate.cases++;
            if (result.accepted) {
                aggregate.accepted++;
                if (result.semanticAddition) aggregate.semanticAdditions++;
            } else aggregate.holds++;
            if (result.previous) aggregate.previousAccepted++;
        }
        const covered = [...variants.values()].filter(result => result.accepted).length;
        if (covered < 3) aggregate.unresolved.push({ slot, variants: covered });
    }
    return aggregate;
}

function candidateNativeChecks(pair, routes) {
    const tests = new Map();
    const seen = new Set();
    const summary = { cases: 0, accepted: 0, previousAccepted: 0, holds: 0, conflicts: 0,
        semanticAdditions: 0, positives: [] };
    for (const record of routes) {
        if (!tests.has(record.target)) tests.set(record.target, new Set());
        const replacements = tests.get(record.target);
        for (const [slot, aliases] of fieldEntries(record)) {
            for (const alias of distinct([...aliases, ...spellings(slot)])) {
                const key = [record.target, slot, alias].join('\n');
                if (alias === slot || seen.has(key)) continue;
                seen.add(key);
                const fields = { [alias]: 'Dado preservado', [unknown]: 'Valor sem equivalente local' };
                const source = rawOf(record.target, fields);
                const [out] = inspect(current, source, 'Exemplo');
                const prior = baseline === current ? out : inspect(baseline, source, 'Exemplo')[0];
                assert.equal(out?.[0], record.target, 'Native principal template preserved: ' + pair.number);
                const values = new Map(out[1].map(([name, value]) => [name, value]));
                assert.equal(values.get(unknown), fields[unknown], 'Unrelated native field: ' + pair.number);
                const priorAccepted = prior[1].some(([name, data]) => name === slot && data === fields[alias]);
                if (values.has(slot) && !values.has(alias)) {
                    assert.equal(values.get(slot), fields[alias], 'Exact native field value: ' + pair.number + ' / ' + slot);
                    assert.equal(values.get(unknown), fields[unknown]);
                    summary.accepted++;
                    const registryKey = binding(record.target, slot, alias);
                    if (!priorAccepted && nativeAliasIndex.has(registryKey) && !oldNativeAliases.has(registryKey)) {
                        summary.semanticAdditions++;
                    }
                    if (!summary.positives.length) {
                        summary.positives.push({ source, expected: [out], pageTitle: 'Exemplo',
                            canonical: rawOf(record.target, { [slot]: fields[alias], [unknown]: fields[unknown] }) });
                    }
                    replacements.add(slot);
                    if (summary.conflicts < 1) {
                        const conflicting = rawOf(record.target, { [slot]: 'Original', [alias]: fields[alias] });
                        const [other] = inspect(current, conflicting, 'Exemplo');
                        assert.equal(other[0], record.target);
                        assert.deepEqual(new Map(other[1].map(([name, value]) => [name, value])),
                            new Map([[slot, 'Original'], [alias, fields[alias]]]), 'Native canonical slot disagreement: ' + pair.number);
                        summary.conflicts++;
                    }
                } else if (values.has(alias)) {
                    assert.equal(values.get(alias), fields[alias]);
                    assert.equal(values.get(unknown), fields[unknown]);
                    summary.holds++;
                } else {
                    const demonstrated = values.size === 2 && [...values.values()].includes(fields[alias]);
                    assert(demonstrated, 'Native input data lost: ' + pair.number + ' / ' + alias);
                    assert.deepEqual(out, prior, 'Unverified native alias reassignment: ' + pair.number + ' / ' + alias);
                    summary.holds++;
                }
                if (priorAccepted) {
                    assert(values.get(slot) === fields[alias], 'Previously known native alias: ' + pair.number + ' / ' + alias);
                    summary.previousAccepted++;
                }
                summary.cases++;
            }
        }
    }
    summary.slots = [...tests.values()].reduce((total, entries) => total + entries.size, 0);
    return summary;
}

function checkIntegrated(sample, number) {
    const settings = { ...context, pageTitle: sample.pageTitle };
    const adjust = source => {
        const draft = source + surrounding;
        const { text, preservation, localCompositionSafety } = current.calculate({
            kind: 'adjust', source: draft, originalSource: draft, options: settings,
        });
        assert.equal(localCompositionSafety.accepted, true, 'Integrated preservation: ' + number);
        assert.deepEqual(preservation, [], 'Integrated preservation: ' + number);
        assert(text.includes('<ref name="intocada">Fonte independente.</ref>'), 'Adjacent ref: ' + number);
        assert(text.includes('{{Referências}}'), 'Independent ref repair: ' + number);
        return outputs(current, text, settings);
    };
    const actual = adjust(sample.source);
    const canonical = adjust(sample.canonical);
    const matched = sample.expected.every(([title, fields]) =>
        actual.some(([name, preserved]) => title === name && fields.every(([key, value]) =>
            preserved.some(([found, data]) => key === found && value === data))));
    const equal = JSON.stringify(actual) === JSON.stringify(canonical);
    if (equal || matched) return { status: equal ? 'same-as-canonical' : 'expected-fields-retained' };
    return { status: 'different-from-canonical', actual, canonical, probe: sample.source,
        validCall: sample.canonical, pageTitle: sample.pageTitle };
}


function checkMeaningAndConflicts() {
    const cases = [
        ['{{Info/Filme|responsável pela produção=Produtora|roteiro cinematográfico=Roteirista}}',
            'Info/Filme', { produção: 'Produtora', roteiro: 'Roteirista' }],
        ['{{Info/Álbum|responsável pela produção=Produtora|gravadora do álbum=Gravadora}}',
            'Info/Álbum', { produtor: 'Produtora', gravadora: 'Gravadora' }],
        ['{{Info/Software|versão estável mais recente=3|versão de testes mais recente=4-beta|data da última versão estável=2023|data da versão de testes mais recente=2026}}',
            'Info/Software', { última_versão: '3', versão_beta: '4-beta', data_última_versão: '2023', data_versão_beta: '2026' }],
        ['{{Info/Empresa|página web oficial={{URL|https://example.org/ajuste}}|produtor responsável pelo filme=Pessoa}}',
            'Info/Empresa', { site: '{{URL|https://example.org/ajuste}}', 'produtor responsável pelo filme': 'Pessoa' }],
        ['{{Info/Futebolista|equipa atual=Sporting|número do uniforme=7|nome integral=Jogador}}',
            'Info/Futebolista', { actualclube: 'Sporting', clubenumero: '7', nomecompleto: 'Jogador' }],
        ['{{Infobox film|Nome do filme=A obra|ROTEIRO-CINEMATOGRÁFICO=Autora|Tempo de projeção=45 seconds|responsável pela produção=Produtor}}',
            'Info/Filme', { nome: 'A obra', roteiro: 'Autora', duração_seg: '45', produção: 'Produtor' }],
        ['{{Infobox book|Nome_do_livro=A obra|autoria_da_tradução=Tradutora|autoria artística da capa=Ilustrador|autoria do livro=Autora}}',
            'Info/Livro', { nome: 'A obra', tradutor: 'Tradutora', artista_capa: 'Ilustrador', autor: 'Autora' }],
        ['{{Info/Titular de cargo|título2=Titular original|cargo político 2=Dado diferente|cargo político 3=Presidente}}',
            'Info/Titular de cargo', { título2: 'Titular original', 'cargo político 2': 'Dado diferente', título3: 'Presidente' }],
        ['{{Info/Área protegida|cIdAdE=Lisboa|cidade mais próxima=Porto}}',
            'Info/Área protegida', { cIdAdE: 'Lisboa', 'cidade mais próxima': 'Porto' }],
        ['{{Info/Passo de montanha|Legenda_imagem=Legenda original|texto da legenda=Legenda distinta}}',
            'Info/Passo de montanha', { Legenda_imagem: 'Legenda original', 'texto da legenda': 'Legenda distinta' }],
        ['{{Infobox observatory|nome do primeiro telescópio=Zeiss di Merate|tipo do primeiro telescópio=Refletor}}',
            'Info/Observatório', { 'telescópio1_nome': 'Zeiss di Merate', 'telescópio1_tipo': 'Refletor' }],
        ['{{Infobox observatory|nome do primeiro telescópio=Outro nome|tipo do primeiro telescópio=Refletor}}',
            'Infobox observatory', { 'nome do primeiro telescópio': 'Outro nome', 'tipo do primeiro telescópio': 'Refletor' }],
        ['{{Infobox Chinese|romanização Hanyu Pinyin=Qílǐng Zhèn|escrita chinesa simplificada=岐岭镇}}',
            'Info/Chinês', { p: 'Qílǐng Zhèn', s: '岐岭镇' }],
        ['{{Infobox Chinese|pinyin=Qílǐng Zhèn|escrita chinesa simplificada=岐岭镇}}',
            'Infobox Chinese', { pinyin: 'Qílǐng Zhèn', 'escrita chinesa simplificada': '岐岭镇' }],
        ['{{Infobox film|nome=A obra|Nоme do filme=Dado obscuro|ROTEIRO-CINEMATOGRÁFICO=Autora}}',
            'Infobox film', { nome: 'A obra', 'Nоme do filme': 'Dado obscuro', 'ROTEIRO-CINEMATOGRÁFICO': 'Autora' }],
    ];
    for (const [source, target, expected] of cases) {
        const [actual] = inspect(current, source, 'Exemplo');
        assert.equal(actual[0], target);
        assert.deepEqual(Object.fromEntries(actual[1].map(([key, value]) => [key, value])), expected);
    }
    const protectedCall = '<nowiki>' + cases[5][0] + '</nowiki>' + surrounding;
    const protectedOptions = { ...context, pageTitle: 'Exemplo' };
    assert.equal(current.v2221FocusedInfoboxPlan(protectedCall, protectedOptions).text, protectedCall);
    return cases.length + 1;
}

const allSeries = new Map();
for (const record of records.filter(record => record.series)) {
    const list = allSeries.get(record.series.id) || [];
    allSeries.set(record.series.id, [...list, record]);
}
const requestedPairs = flagValue('--pairs');
const selected = new Set((requestedPairs || inventory.map(pair => pair.number).join(',')).split(',').map(Number));
assert([...selected].every(number => inventory.some(pair => pair.number === number)), 'Specify existing inventory numbers');
const result = [];
for (const pair of inventory.filter(row => selected.has(row.number))) {
    const routes = records.filter(record => record.source === pair.en && (record.inventoryTarget || record.target) === pair.pt);
    if (!routes.length) {
        assert.equal(pair.en, 'Infobox gene');
        const noArguments = '{{Infobox gene}}';
        const bad = rawOf('Infobox gene', { [unknown]: 'Dado não gerado' });
        assert.deepEqual(inspect(current, noArguments, 'Lactase'), [['Infobox gene', []]]);
        assert.deepEqual(inspect(current, bad, 'Lactase'), [['Infobox gene', [[unknown, 'Dado não gerado', false]]]]);
        result.push({ number: pair.number, sourceTitle: pair.en, target: pair.pt, reason: 'dynamic-no-parameters' });
        continue;
    }
    const source = candidateSourceChecks(pair, routes, allSeries);
    const native = candidateNativeChecks(pair, routes);
    const entry = { number: pair.number, sourceTitle: pair.en, target: pair.pt, source, native };
    const example = source.positives[0] || native.positives[0];
    if (example && flags.includes('--integrated')) entry.integrated = checkIntegrated(example, pair.number);
    delete source.positives;
    delete native.positives;
    result.push(entry);
    if (result.length % 25 === 0) console.error('Parameter variant audit: ' + result.length + ' inventory pairs');
}

function totals(label) {
    const sums = {};
    for (const field of ['cases', 'accepted', 'previousAccepted', 'holds', 'slots', 'unknowns', 'conflicts', 'mixed', 'semanticAdditions']) {
        sums[field] = result.reduce((total, row) => total + (row[label]?.[field] || 0), 0);
    }
    return sums;
}

const summary = { suite: 'whole-infobox-parameter-variants', distribution: bundle || 'split', inventory: result.length,
    source: totals('source'), native: totals('native'), wikiWrites: 0,
    focusedMeaningControls: flags.includes('--expect-three') ? checkMeaningAndConflicts() : 0,
    withThree: result.filter(row => (row.source?.accepted || 0) + (row.native?.accepted || 0) >= 3).length,
    foreignWithThree: result.filter(row => row.source?.accepted >= 3).length,
    nativeWithThree: result.filter(row => row.native?.accepted >= 3).length,
    tripledPriorCoverage: result.filter(row => row.source && row.native &&
        row.source.accepted + row.native.accepted >= Math.max(3, 3 * (row.source.previousAccepted + row.native.previousAccepted))).length,
    integrated: result.filter(row => row.integrated && row.integrated.status !== 'different-from-canonical').length,
    integratedHolds: result.filter(row => row.integrated?.status === 'different-from-canonical').map(row => row.number),
    coverageExceptions: result.filter(row => row.reason || (row.source?.accepted || 0) + (row.native?.accepted || 0) < 3)
        .map(row => ({ number: row.number, reason: row.reason || 'fewer-than-three-accepted-variants' })) };
const output = flagValue('--output');
if (output) fs.writeFileSync(path.resolve(output), JSON.stringify({ summary, pairs: result }, null, 2) + '\n');
console.log(JSON.stringify(summary));
if (flags.includes('--expect-three')) {
    assert.deepEqual(summary.coverageExceptions.filter(row => row.reason !== 'dynamic-no-parameters'), [],
        'Validate three viable parameter variants per applicable inventory entry');
    if (previous) {
        const applicable = result.filter(row => row.reason !== 'dynamic-no-parameters').length;
        assert.equal(summary.tripledPriorCoverage, applicable, 'The observed working forms must triple for each applicable pair');
    }
    assert.deepEqual(summary.integratedHolds, [], 'Variant and canonical edits must retain the same infobox data');
}
