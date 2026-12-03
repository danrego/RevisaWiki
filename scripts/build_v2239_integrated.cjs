'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const parser = require('@babel/parser');
const { format, saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.8';
const version = '2.23.9';
const base = path.join(root, 'dist', baseVersion);
const oldStem = baseVersion.replaceAll('.', '_');
const stem = version.replaceAll('.', '_');
const overlayFolder = 'src/v2_23_9_integrated';
const overlayNames = ['performance', 'preservation', 'editor', 'draft_scope', 'draft_archive', 'preflight'];
const expectedBase = 'a621dfdbc127450673e3be601888855bfd864ef610599fd8266621e481137a45';
const sha = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: Buffer.byteLength(raw), sha256: sha(raw) });

function replaceOnce(source, old, next) {
    assert.equal(source.split(old).length, 2, 'Missing or ambiguous source span');
    return source.replace(old, () => next);
}

function countryTable(source) {
    const marker = "Object.freeze([['Andorra','AD'";
    const begin = source.lastIndexOf(marker);
    const end = source.indexOf(']]);', begin) + 3;
    assert(begin >= 0 && end > begin);
    return source.slice(begin, end);
}

function relocateCountryTable(source, table) {
    const localTable = countryTable(source);
    function rows(text) {
        return parser.parseExpression(text).arguments[0].elements.map(row => row.elements.map(cell => {
            assert.equal(cell.type, 'StringLiteral');
            return cell.value;
        }));
    }
    assert.deepEqual(rows(localTable), rows(table), 'Country rows differ between distribution formats');
    const start = source.lastIndexOf('const ', source.lastIndexOf(localTable));
    const close = source.indexOf('function v2217CountryTarget(', start);
    assert(start >= 0 && close > start);
    const group = source.slice(start, close);
    const anchor = /const (\w+)=root\.RevisaWikiRulesV222\.factory\(\{V222_CATALOG:/.exec(source);
    assert(anchor && anchor.index > close);
    const factoryCall = source.indexOf('});', anchor.index) + 3;
    assert(factoryCall > anchor.index + anchor[0].length);
    parser.parse(source.slice(anchor.index, factoryCall));
    return source.slice(0, start) + source.slice(close, factoryCall) +
        replaceOnce(group, localTable, anchor[1] + '.v2239CountryRows') + source.slice(factoryCall);
}

async function build(output, overlaySelection) {
    assert(!fs.existsSync(output), 'Choose a fresh output directory');
    const requested = overlaySelection ? overlaySelection.split(',') : overlayNames;
    assert(requested.length && requested.every(name => overlayNames.includes(name)), 'Unknown development overlay');
    const selected = overlayNames.filter(name => requested.includes(name));
    const inputs = selected.map(name => overlayFolder + '/' + name + '.cjs');
    const overlays = inputs.map(name => require(path.join(root, name)));
    const apply = (target, source, extra) => overlays.reduce((current, overlay) =>
        overlay[target] ? overlay[target](current, extra) : current, source);
    const read = name => fs.readFileSync(path.join(base, name));
    const manifestRaw = read('MANIFESTO_RUNTIME.json');
    assert.equal(sha(manifestRaw), expectedBase);
    const baseline = JSON.parse(manifestRaw);
    const coreName = 'RevisaWiki_v' + oldStem + '.js';
    const rulesName = 'RevisaWiki_v' + oldStem + '_regras.js';
    const rulesSource = read(rulesName).toString();
    const baseRules = require(path.join(base, rulesName));
    const previousFactory = baseRules.factory.toString();
    assert.equal(sha(previousFactory), baseline.additionalRulesFunctionSha256);
    const rename = value => value.replaceAll(baseVersion, version).replaceAll(oldStem, stem);
    const country = countryTable(read(coreName).toString());
    let factory = apply('patchFactory', previousFactory, saveSafeJavaScript);
    factory = rename(replaceOnce(factory, 'const Vr={', 'const Vr={v2239CountryRows:' + country + ','));
    parser.parseExpression(factory);
    const factoryPin = sha(factory);
    const rules = replaceOnce(rulesSource, previousFactory, factory);
    const files = {};
    const artifacts = new Map();
    for (const [name, expected] of Object.entries(baseline.files)) {
        let raw = read(name);
        assert.deepEqual(pin(raw), expected, name);
        const filename = rename(name);
        const complete = name.endsWith('_completo.js');
        const core = name === coreName;
        if (name.endsWith('.js')) {
            let source = raw.toString();
            if (name === rulesName) source = rules;
            if (complete) source = replaceOnce(source, rulesSource, rules);
            if (core || complete) {
                source = apply('patchCore', source, { complete });
                source = relocateCountryTable(source, country);
            }
            if (name.startsWith('Carregador_')) source = apply('patchLoader', source);
            source = rename(source).replaceAll(baseline.additionalRulesFunctionSha256, factoryPin);
            if (core && Buffer.byteLength(source) >= 2_097_152) source = (await format(source)).code;
            parser.parse(source);
            assert.equal(source.normalize('NFC'), source, filename);
            assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(source), filename);
            raw = Buffer.from(source);
        }
        if (!complete) assert(raw.length < 2_097_152, filename + ' exceeds the page limit');
        files[filename] = pin(raw);
        artifacts.set(filename, raw);
    }
    for (const [name, raw] of artifacts) {
        const file = path.join(output, name);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, raw);
    }
    const builtRules = require(path.join(output, rename(rulesName)));
    assert.equal(builtRules.version, version);
    assert.equal(sha(builtRules.factory.toString()), factoryPin);
    assert.deepEqual(builtRules.infoboxManifest, baseRules.infoboxManifest);
    const sourceInputs = Object.fromEntries([
        'scripts/build_v2239_integrated.cjs', 'scripts/v2215_compact.cjs', ...inputs,
    ].map(name => [name, pin(fs.readFileSync(path.join(root, name)))]));
    const manifest = { ...baseline, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: expectedBase, sourceInputs, additionalRulesFunctionSha256: factoryPin, files };
    if (overlaySelection) manifest.testBuild = selected.join(',');
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length, coreBytes: files[rename(coreName)].bytes }));
}

build(path.resolve(process.argv[2] || path.join(root, 'dist', version)), process.argv[3])
    .catch(error => { console.error(error); process.exitCode = 1; });
