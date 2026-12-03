'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const parser = require('@babel/parser');

const root = path.resolve(__dirname, '..');
const version = '2.23.9.1';
const baseVersion = '2.23.9';
const stem = baseVersion.replaceAll('.', '_');
const base = path.join(root, 'dist', baseVersion);
const baselineManifestPin = '698769ab1e9d9ce6afd2464a575946154698771f697c2ca769b22e41af5c3927';
const filesToLoad = ['src/v2_23_9_1/talk.cjs', 'src/v2_23_9_1/archive.cjs'];
const overlays = filesToLoad.map(name => require(path.join(root, name)));
const sha = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: raw.length, sha256: sha(raw) });
const rename = value => value.replaceAll(baseVersion, version).replaceAll(stem, version.replaceAll('.', '_'));

function replaceOnce(source, original, replacement) {
    assert.equal(source.split(original).length, 2, 'Missing or ambiguous runtime source span');
    return source.replace(original, () => replacement);
}

function build(output) {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    const read = name => fs.readFileSync(path.join(base, name));
    const manifestBytes = read('MANIFESTO_RUNTIME.json');
    assert.equal(sha(manifestBytes), baselineManifestPin);
    const old = JSON.parse(manifestBytes);
    const rulesName = 'RevisaWiki_v' + stem + '_regras.js';
    const originalRules = read(rulesName).toString();
    const originalFactory = require(path.join(base, rulesName)).factory.toString();
    assert.equal(sha(originalFactory), old.additionalRulesFunctionSha256);
    const factory = overlays.reduce((source, overlay) => overlay.patchFactory?.(source) ?? source, originalFactory);
    parser.parseExpression(factory);
    const rules = replaceOnce(originalRules, originalFactory, factory);
    const hash = sha(factory);
    const generated = new Map();
    for (const [name, proof] of Object.entries(old.files)) {
        const bytes = read(name);
        assert.deepEqual(pin(bytes), proof, name);
        let raw = bytes;
        const complete = name.endsWith('_completo.js');
        if (name.endsWith('.js')) {
            let source = raw.toString();
            if (name === rulesName) source = rules;
            if (complete) source = replaceOnce(source, originalRules, rules);
            if (name === 'RevisaWiki_v' + stem + '.js' || complete) {
                for (const overlay of overlays) source = overlay.patchCore?.(source, { complete }) ?? source;
            }
            const renamed = rename(source).replaceAll(old.additionalRulesFunctionSha256, hash);
            assert.equal(renamed.normalize('NFC'), renamed, name);
            assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(renamed), name);
            parser.parse(renamed);
            raw = Buffer.from(renamed);
        }
        if (name.startsWith('Chamada_fixa_')) assert.deepEqual(raw, bytes, name);
        if (!complete) assert(raw.length < 2_097_152, name + ' exceeds the page limit');
        generated.set(rename(name), raw);
    }
    const files = {};
    for (const [name, raw] of generated) {
        const target = path.join(output, name);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, raw);
        files[name] = pin(raw);
    }
    const rebuilt = require(path.join(output, rename(rulesName)));
    assert.equal(sha(rebuilt.factory.toString()), hash);
    assert.equal(rebuilt.version, version);
    const sourceInputs = Object.fromEntries([
        'scripts/build_v22391.cjs', 'scripts/v2215_compact.cjs',
        'src/v2_23_9_1/project_aliases.json', ...filesToLoad,
    ].map(name => [name, pin(fs.readFileSync(path.join(root, name)))]));
    const manifest = { ...old, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: baselineManifestPin, sourceInputs, additionalRulesFunctionSha256: hash, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, files: generated.size, coreBytes: files[rename('RevisaWiki_v' + stem + '.js')].bytes }));
}

build(path.resolve(process.argv[2] || path.join(root, 'artifacts', 'runtime-' + version)));
