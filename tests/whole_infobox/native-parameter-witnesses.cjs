'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const [, , candidate, witnessPath, baseline, distribution] = process.argv;
assert(candidate && witnessPath && baseline,
    'Usage: node tests/whole_infobox/native-parameter-witnesses.cjs CANDIDATE WITNESSES BASELINE [complete]');
const suffix = distribution === 'complete' ? '_completo' : '';
function load(directory) {
    const { version } = require(path.resolve(directory, 'MANIFESTO_RUNTIME.json'));
    return require(path.resolve(directory, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js'));
}
const current = load(candidate);
const previous = load(baseline);
const witnesses = JSON.parse(fs.readFileSync(witnessPath, 'utf8'));
assert(Array.isArray(witnesses) && witnesses.length);
const adjacent = '\n\nTexto de controle.<ref name="controle-revisawiki">Referência de controle.</ref>\n\n<references />\n';
const coverage = new Map();
const counted = new Set();
const results = [];

function fields(engine, text, options) {
    return engine.v2221InfoboxPipelineNodes(text, options)
        .filter(node => node.depth === 0)
        .map(node => engine.v2221InfoboxRead(node.raw))
        .filter(Boolean)
        .map(call => [call.title, call.fields.map(field => [field.key, field.value.trim(), field.positional])]);
}

function verifyIntegrated(row, config) {
    const adjust = raw => {
        const source = raw + adjacent;
        const result = current.calculate({ kind: 'adjust', source, originalSource: source, options: config });
        assert(result.localCompositionSafety.accepted, row.title + ' preservation');
        assert.deepEqual(result.preservation, [], row.title + ' preservation');
        assert(result.text.includes('<ref name="controle-revisawiki">Referência de controle.</ref>'), row.title);
        assert(result.text.includes('{{Referências}}'), row.title + ' unrelated repair');
        return fields(current, result.text, config).filter(([title]) => title !== 'Referências');
    };
    assert.deepEqual(adjust(row.input), adjust(row.expected), row.title + ' full adjustment');
}

for (const row of witnesses) {
    const { number, title, revision, input, expected, association, kind } = row;
    assert(Number.isInteger(number) && typeof title === 'string' &&
        /^\d+$/u.test(String(revision)) && Number(revision) > 0 &&
        typeof input === 'string' && typeof expected === 'string');
    const config = { ...current.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: title,
        autoPreview: false, registryDoiCheck: false };
    const plan = engine => engine.v2221FocusedInfoboxPlan(input, config).text;
    const got = fields(current, plan(current), config);
    const desired = fields(current, expected, config);
    const label = number + ' / ' + title + ' / ' + (association || kind);
    if (kind === 'hold' && row.protectedFields) {
        const named = boxes => boxes.filter(([heading]) => heading === row.heading).flatMap(([, params]) => params);
        for (const [key, value] of Object.entries(row.protectedFields)) {
            assert.deepEqual(named(desired).filter(([name]) => name === key), [[key, value, false]], label);
            assert.deepEqual(named(got).filter(([name]) => name === key), [[key, value, false]], label);
        }
    } else {
        assert.deepEqual(got, desired, label);
    }
    const earlier = fields(previous, plan(previous), config);
    if (row.integrated) verifyIntegrated(row, config);
    let newRepair = false;
    if (kind !== 'hold') {
        const { heading, alias, output, value } = row;
        const hasParameter = (boxes, key) => boxes.some(([owner, params]) => owner === heading &&
            params.some(([name, currentValue]) => name === key && currentValue === value));
        assert(typeof association === 'string' && association.length > 0, label);
        assert(hasParameter(fields(current, input, config), alias), label + ' source value');
        assert(hasParameter(got, output) && !hasParameter(got, alias), label + ' mapped value');
        newRepair = !hasParameter(earlier, output) || hasParameter(earlier, alias);
        const key = number + '\n' + association;
        if (newRepair && !counted.has(key)) {
            coverage.set(number, (coverage.get(number) || 0) + 1);
            counted.add(key);
        }
    }
    results.push({ number, title, revision, association, kind, newRepair, integrated: !!row.integrated });
}

const summary = { distribution: suffix || 'split', cases: results.length,
    realObserved: results.filter(row => row.kind === 'observed').length,
    callVariants: results.filter(row => row.kind === 'variant').length,
    holds: results.filter(row => row.kind === 'hold').length,
    distinctRepairs: counted.size,
    withThree: [...coverage.values()].filter(total => total >= 3).length,
    coverage: Object.fromEntries(coverage), wikipediaWrites: 0 };
console.log(JSON.stringify(summary));
if (process.env.REVISAWIKI_NATIVE_WITNESSES_REPORT) {
    fs.writeFileSync(process.env.REVISAWIKI_NATIVE_WITNESSES_REPORT, JSON.stringify({ summary, results }, null, 2) + '\n');
}
