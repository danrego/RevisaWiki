'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.22.2.1';
const version = '2.22.2.2';
const baseline = path.join(root, 'dist', baseVersion);
const out = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const overlayPath = 'src/v2_22_2_2/reference_collectors.js';
const sha = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: Buffer.byteLength(raw), sha256: sha(raw) });
const read = name => fs.readFileSync(path.join(baseline, name));
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const manifest = JSON.parse(manifestBytes);

function replaceExact(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected exactly one matching source span');
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.22\.2\.1\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.22\.2\.1(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replace(/_v2_22_2_1(?!_\d)/g, '_v2_22_2_2')
        .replace(/RevisaWiki 2\.22\.2\.1(?=,| para)/g, 'RevisaWiki ' + version);
}

assert.equal(sha(manifestBytes), '91b3a254cb73a4576bc5366fd2ddffa9b0550c584aba2f4b5a5a77dfbf42bb65');
for (const [name, expected] of Object.entries(manifest.files)) assert.deepEqual(pin(read(name)), expected);
const rulesName = 'RevisaWiki_v2_22_2_1_regras.js';
const oldRules = require(path.join(baseline, rulesName));
const factory = oldRules.factory.toString();
assert.equal(sha(factory), manifest.additionalRulesFunctionSha256);

// Reuse the pinned factory's existing inputs without changing the core bridge.
const tree = parser.parseExpression(factory);
const bindings = tree.body.body[0].declarations[0].id.properties;
const aliases = new Map(bindings.map(binding => [binding.key.name, binding.value.name]));
const dependencies = ['v215TemplateTitle', 'parsedTemplate', 'v2216LayoutSlots',
    'v219NativeCitationStateInterface', 'v2111ReferenceFreeTemplate', 'v219NativeReferenceObserver',
    'v24SyntaxTemplates'];
const declarations = dependencies.map(name => {
    assert(aliases.has(name), 'Factory must already receive ' + name);
    const value = aliases.get(name);
    return value === name ? '' : 'const ' + name + ' = ' + value + ';\n';
}).join('');
const overlay = fs.readFileSync(path.join(root, overlayPath), 'utf8');
const replacement = saveSafeJavaScript(declarations + overlay).code;
const original = tree.body.body.find(node => node.type === 'FunctionDeclaration' &&
    node.id.name === 'v2221ReferenceCollectorEdits');
assert(original, 'The prior collector entry point must exist');
const originalCode = factory.slice(original.start, original.end);
const prior = originalCode.replace('function v2221ReferenceCollectorEdits(', 'function v22222PriorReferenceCollectorEdits(');
const newFactory = replaceExact(factory, originalCode, prior + '\n' + replacement);
parser.parseExpression(newFactory);
const factoryHash = sha(newFactory);
const newRules = bump(replaceExact(read(rulesName).toString(), factory, newFactory));

assert(!fs.existsSync(out), 'Use a new output directory');
fs.mkdirSync(out, { recursive: true });
const files = {};
for (const [name, expected] of Object.entries(manifest.files)) {
    const name22222 = name.replace('_v2_22_2_1', '_v2_22_2_2');
    let raw = read(name);
    if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
        let source = raw.toString();
        if (name === rulesName) source = newRules;
        else {
            if (name.endsWith('_completo.js')) source = replaceExact(source, read(rulesName).toString(), newRules);
            source = bump(source).replaceAll(manifest.additionalRulesFunctionSha256, factoryHash);
        }
        parser.parse(source);
        assert.equal(source.normalize('NFC'), source, 'Native NFC stability');
        assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(source), 'No native substitution trigger');
        raw = Buffer.from(source);
    } else {
        assert.deepEqual(pin(raw), expected, 'Fixed call or JSON shard is identical');
    }
    if (!name.endsWith('_completo.js')) assert(raw.length < 2097152, 'Native installation limit');
    const file = path.join(out, name22222);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, raw);
    files[name22222] = pin(raw);
}

const newRulesObject = require(path.join(out, rulesName.replace('_2_1', '_2_2')));
assert.equal(sha(newRulesObject.factory.toString()), factoryHash);
assert.deepEqual(newRulesObject.infoboxManifest, oldRules.infoboxManifest);
for (const [suffix, key] of [['dados', 'packed'], ['catalogo', 'data']]) {
    const oldData = require(path.join(baseline, 'RevisaWiki_v2_22_2_1_' + suffix + '.js'));
    const data = require(path.join(out, 'RevisaWiki_v2_22_2_2_' + suffix + '.js'));
    assert.equal(data.version, version);
    assert.deepEqual(data[key], oldData[key]);
}
const runtime = {
    version, distributionRevision: version, baseVersion, baseRuntimeManifestSha256: sha(manifestBytes),
    sourceInputs: { [overlayPath]: pin(overlay), 'scripts/build_hotfix_v22222.cjs': pin(fs.readFileSync(__filename)) },
    packedCatalogSha256: manifest.packedCatalogSha256, additionalCatalogSha256: manifest.additionalCatalogSha256,
    infoboxManifestSha256: manifest.infoboxManifestSha256, additionalRulesFunctionSha256: factoryHash,
    files, wikipediaWrites: 0,
};
fs.writeFileSync(path.join(out, 'MANIFESTO_RUNTIME.json'), JSON.stringify(runtime, null, 2) + '\n');
console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length }));
