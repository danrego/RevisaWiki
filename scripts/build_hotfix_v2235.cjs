'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.4';
const version = '2.23.5';
const oldStem = 'v2_23_4';
const stem = 'v2_23_5';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), '55c516efe92360b80c134b14c210da4522d308bb64a409bd04962656f6747182');
assert.equal(previous.version, baseVersion);

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.4\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.4(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.4(?=,| para)/g, 'RevisaWiki ' + version);
}

function patchSisters(factory, overlay) {
    const factoryBody = parser.parseExpression(factory).body.body;
    const dependencies = new Map(factoryBody[0].declarations[0].id.properties
        .map(entry => [entry.key.name, entry.value.name]));
    const declared = new Set(factoryBody.flatMap(node => node.id ? [node.id.name] :
        (node.declarations || []).map(declaration => declaration.id.name)));
    const aliases = ['v24SyntaxApply', 'templates'].map(name => {
        assert(dependencies.has(name), name);
        const local = dependencies.get(name);
        return local === name || declared.has(name) ? '' : 'const ' + name + ' = ' + local + ';\n';
    }).join('');
    const names = new Set(['v2221LayoutSisterEdits', 'v2221LayoutListPartition']);
    const replaced = factoryBody.filter(node => node.type === 'FunctionDeclaration' && names.has(node.id.name));
    assert.equal(replaced.length, names.size);
    for (const node of replaced.sort((a, b) => b.start - a.start)) {
        factory = factory.slice(0, node.start) + factory.slice(node.end);
    }
    factory = replaceOnce(factory, "of[['v2222ReferenceFamiliesCountProjected',",
        "of[['v2235SisterPlacementCountProjected',v2235CountSisterPlacement],['v2222ReferenceFamiliesCountProjected',");
    const added = saveSafeJavaScript(aliases + overlay).code;
    return replaceOnce(factory, 'const Vr={', '\n' + added + '\nconst Vr={');
}

function build() {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    for (const [name, expected] of Object.entries(previous.files)) assert.deepEqual(pin(read(name)), expected);
    const overlayPath = 'src/v2_23_5/sister_placement.js';
    const overlay = fs.readFileSync(path.join(root, overlayPath), 'utf8');
    const rulesName = 'RevisaWiki_' + oldStem + '_regras.js';
    const oldRulesSource = read(rulesName).toString();
    const oldRules = require(path.join(base, rulesName));
    const oldFactory = oldRules.factory.toString();
    assert.equal(sha(oldFactory), previous.additionalRulesFunctionSha256);
    const factory = patchSisters(oldFactory, overlay);
    parser.parseExpression(factory);
    const factoryHash = sha(factory);
    const rulesSource = bump(replaceOnce(oldRulesSource, oldFactory, factory));
    const files = {};
    fs.mkdirSync(output, { recursive: true });
    for (const name of Object.keys(previous.files)) {
        const target = name.replace(oldStem, stem);
        let raw = read(name);
        if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
            let source = raw.toString();
            if (name === rulesName) source = rulesSource;
            else {
                if (name.endsWith('_completo.js')) source = replaceOnce(source, oldRulesSource, rulesSource);
                source = bump(source).replaceAll(previous.additionalRulesFunctionSha256, factoryHash);
            }
            parser.parse(source);
            assert.equal(source.normalize('NFC'), source);
            assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(source));
            raw = Buffer.from(source);
        }
        if (!name.endsWith('_completo.js')) assert(raw.length < 2097152, target);
        const file = path.join(output, target);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, raw);
        files[target] = pin(raw);
    }
    const rules = require(path.join(output, rulesName.replace(oldStem, stem)));
    assert.equal(rules.version, version);
    assert.equal(sha(rules.factory.toString()), factoryHash);
    assert.deepEqual(rules.infoboxManifest, oldRules.infoboxManifest);
    for (const [suffix, key] of [['dados', 'packed'], ['catalogo', 'data']]) {
        const old = require(path.join(base, 'RevisaWiki_' + oldStem + '_' + suffix + '.js'));
        const updated = require(path.join(output, 'RevisaWiki_' + stem + '_' + suffix + '.js'));
        assert.equal(updated.version, version);
        assert.deepEqual(updated[key], old[key]);
    }
    const manifest = { ...previous, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: sha(manifestBytes),
        sourceInputs: { [overlayPath]: pin(overlay), [path.relative(root, __filename)]: pin(fs.readFileSync(__filename)) },
        additionalRulesFunctionSha256: factoryHash, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length }));
}

build();
