'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const parser = require('@babel/parser');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const version = args.find(arg => arg.startsWith('--version='))?.slice('--version='.length) || '2.3';
assert(['2.3', '2.3.1', '2.4'].includes(version), 'Choose 2.3, 2.3.1 or 2.4');
const baseVersion = '2.23.9.1';
const baseStem = baseVersion.replaceAll('.', '_');
const stem = version.replaceAll('.', '_');
const base = path.join(root, 'dist', baseVersion);
const baselineManifestPin = '510fe40b6ee3ae3acb7123f61be46cd0cd5d91c8a2eb330155d75cb9c119d7c3';
const overlayNames = ['performance', 'editor', 'infoboxes', 'collections', 'archive'];
if (version !== '2.3') overlayNames.push('category_banner', 'reference_banner', 'adjustment_recovery');
if (version === '2.4') overlayNames.push('structure24', 'notes24', 'biography24', 'inference24');
const outputArgs = args.filter(arg => !arg.startsWith('--'));
const flagNames = args.filter(arg => arg.startsWith('--')).map(arg => arg.split('=', 1)[0]);
assert(outputArgs.length <= 1 && flagNames.every(flag => ['--version', '--overlays'].includes(flag)) &&
    new Set(flagNames).size === flagNames.length && args.every(arg => !arg.startsWith('--') || arg.includes('=')),
    'Usage: build_v23_release.cjs OUTPUT [--version=2.4] [--overlays=list]');
const subset = args.find(arg => arg.startsWith('--overlays='))?.slice('--overlays='.length).split(',').filter(Boolean) ?? null;
assert(!subset || subset.every(name => overlayNames.includes(name)) && new Set(subset).size === subset.length);
const filesToLoad = overlayNames.filter(name => !subset || subset.includes(name)).map(name => 'src/v2_3_release/' + name + '.cjs');
const overlays = filesToLoad.map(name => require(path.join(root, name)));
const sha = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: raw.length, sha256: sha(raw) });
const rename = value => value.replaceAll(baseVersion, version).replaceAll(baseStem, stem);
const prefix = 'RevisaWiki_v' + baseStem;

function replaceOnce(source, original, replacement) {
    assert.equal(source.split(original).length, 2, 'Missing or ambiguous runtime source span');
    return source.replace(original, () => replacement);
}

function preserveInstallableData(source) {
    const result = spawnSync('python3', ['-c', [
        'import sys',
        'from wiki_safe_data import protect_data_module',
        'sys.stdout.buffer.write(protect_data_module(sys.stdin.buffer.read().decode("utf-8")).encode("utf-8"))',
    ].join('\n')], { input: source, cwd: path.join(root, 'scripts'), maxBuffer: 8 * 1024 * 1024 });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, result.stderr.toString('utf8'));
    return result.stdout;
}

function build(output) {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    const read = name => fs.readFileSync(path.join(base, name));
    const manifestBytes = read('MANIFESTO_RUNTIME.json');
    assert.equal(sha(manifestBytes), baselineManifestPin);
    const previous = JSON.parse(manifestBytes);
    const rulesName = prefix + '_regras.js';
    const originalRules = read(rulesName).toString();
    const originalFactory = require(path.join(base, rulesName)).factory.toString();
    assert.equal(sha(originalFactory), previous.additionalRulesFunctionSha256);
    const factory = overlays.reduce((source, overlay) => overlay.patchFactory?.(source) ?? source, originalFactory);
    parser.parseExpression(factory);
    const rules = replaceOnce(originalRules, originalFactory, factory);
    const generated = new Map();
    for (const [name, proof] of Object.entries(previous.files)) {
        const bytes = read(name);
        assert.deepEqual(pin(bytes), proof, name);
        let raw = bytes;
        const complete = name.endsWith('_completo.js');
        if (name.endsWith('.js')) {
            let source = raw.toString();
            if (name === rulesName) source = rules;
            if (complete) source = replaceOnce(source, originalRules, rules);
            if (name === prefix + '.js' || complete) {
                for (const overlay of overlays) {
                    if (overlay.patchCore) source = overlay.patchCore(source, { complete });
                    else if (overlay.patch) source = overlay.patch(source, complete);
                }
                // Explicit key quoting distinguishes JavaScript properties from
                // literal wiki destinations in publication and review tools.
                const accountProperty = 'user';
                for (const expression of ['e.user,pageid:e.pageid', "mw.config.get('wgUserName')"]) {
                    source = replaceOnce(source, accountProperty + ':' + expression,
                        JSON.stringify(accountProperty) + ':' + expression);
                }
            }
            const renamed = rename(source).replaceAll(previous.additionalRulesFunctionSha256, sha(rename(factory)));
            assert.equal(renamed.normalize('NFC'), renamed, name);
            assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(renamed), name);
            parser.parse(renamed);
            raw = name === prefix + '_dados.js' ? preserveInstallableData(renamed) : Buffer.from(renamed);
        }
        if (name.startsWith('Chamada_fixa_')) assert.deepEqual(raw, bytes, name);
        if (!complete) assert(raw.length < 2_097_152, name + ' exceeds the page limit (' + raw.length + ')');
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
    assert.equal(sha(rebuilt.factory.toString()), sha(rename(factory)));
    assert.equal(rebuilt.version, version);
    const sourceInputs = Object.fromEntries([
        'scripts/build_v23_release.cjs', 'scripts/v2215_compact.cjs', 'scripts/wiki_safe_data.py', ...filesToLoad,
    ].map(name => [name, pin(fs.readFileSync(path.join(root, name)))]));
    const manifest = { ...previous, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: baselineManifestPin, sourceInputs, additionalRulesFunctionSha256: sha(rename(factory)), files,
        ...(subset ? { testBuild: subset } : {}) };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, files: generated.size, coreBytes: files[rename(prefix + '.js')].bytes }));
}

build(path.resolve(outputArgs[0] || path.join(root, 'artifacts', 'runtime-' + version)));
