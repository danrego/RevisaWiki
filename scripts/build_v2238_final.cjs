'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const parser = require('@babel/parser');
const { format } = require('./v2215_compact.cjs');
const reference = require('../src/v2_23_8_final/reference_reads.cjs');
const owner = require('../src/v2_23_8_final/citation_owner.cjs');
const editor = require('../src/v2_23_8_final/editor_latency.cjs');

const root = path.resolve(__dirname, '..');
const version = '2.23.8';
const baseVersion = '2.23.9'; // Unpublished source snapshot.
const oldStem = '2_23_9';
const newStem = '2_23_8';
const baselinePin = 'fd0462ca98e79f4a0054c0f8a650272f72f505b0a584d61340286484a7c175e7';
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const replaceOnce = (source, before, after) => {
    assert.equal(source.split(before).length, 2, 'Expected a single source span');
    return source.replace(before, () => after);
};
const rename = source => source.replaceAll(baseVersion, version).replaceAll(oldStem, newStem);

function reproduceBaseline(scratch) {
    // Stage the earlier inputs in a disposable dist folder so the new
    // public 2.23.8 directory never shadows the unpublished 2.23.8 input.
    const scripts = path.join(scratch, 'scripts');
    fs.mkdirSync(scripts);
    fs.mkdirSync(path.join(scratch, 'dist'));
    for (const directory of ['src', 'node_modules']) {
        fs.symlinkSync(path.join(root, directory), path.join(scratch, directory), 'dir');
    }
    fs.symlinkSync(path.join(root, 'dist', '2.23.6'), path.join(scratch, 'dist', '2.23.6'), 'dir');
    fs.copyFileSync(path.join(__dirname, 'v2215_compact.cjs'), path.join(scripts, 'v2215_compact.cjs'));
    for (const stage of [7, 8, 9]) {
        const filename = 'build_hotfix_v223' + stage + '.cjs';
        fs.copyFileSync(path.join(__dirname, filename), path.join(scripts, filename));
        execFileSync(process.execPath, [path.join(scripts, filename)], { stdio: 'inherit' });
    }
    return path.join(scratch, 'dist', baseVersion);
}

async function build(base) {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    const read = name => fs.readFileSync(path.join(base, name));
    const originalManifest = read('MANIFESTO_RUNTIME.json');
    assert.equal(sha(originalManifest), baselinePin);
    const baseline = JSON.parse(originalManifest);
    assert.equal(baseline.version, baseVersion);
    const rulesName = 'RevisaWiki_v' + oldStem + '_regras.js';
    const rulesSource = read(rulesName).toString();
    const baselineRules = require(path.join(base, rulesName));
    const previousFactory = baselineRules.factory.toString();
    assert.equal(sha(previousFactory), baseline.additionalRulesFunctionSha256);
    const factory = rename(reference.patchFactory(previousFactory));
    parser.parseExpression(factory);
    const factoryPin = sha(factory);
    const updatedRules = replaceOnce(rulesSource, previousFactory, factory);

    const files = {}, artifacts = new Map();
    for (const [name, expected] of Object.entries(baseline.files)) {
        let raw = read(name);
        assert.deepEqual(pin(raw), expected, name);
        const filename = rename(name);
        if (name.endsWith('.js')) {
            let source = raw.toString();
            const complete = name.endsWith('_completo.js');
            const core = name === 'RevisaWiki_v' + oldStem + '.js';
            if (name === rulesName) source = updatedRules;
            if (complete) source = replaceOnce(source, rulesSource, updatedRules);
            if (core || complete) {
                source = editor.patchCore(editor.patchBootstrap(owner.patchCitationOwner(reference.patchCore(source))));
            }
            source = rename(source).replaceAll(baseline.additionalRulesFunctionSha256, factoryPin);
            if (core && Buffer.byteLength(source) >= 2_097_152) source = (await format(source)).code;
            parser.parse(source);
            assert.equal(source.normalize('NFC'), source, filename);
            assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(source), filename);
            raw = Buffer.from(source);
        }
        if (!name.endsWith('_completo.js')) assert(raw.length < 2_097_152, filename + ' exceeds the page limit');
        files[filename] = pin(raw);
        artifacts.set(filename, raw);
    }
    for (const [name, raw] of artifacts) {
        const file = path.join(output, name);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, raw);
    }
    const rules = require(path.join(output, rename(rulesName)));
    assert.equal(rules.version, version);
    assert.equal(sha(rules.factory.toString()), factoryPin);
    assert.deepEqual(rules.infoboxManifest, baselineRules.infoboxManifest);
    const sourceInputs = Object.fromEntries([
        'scripts/build_v2238_final.cjs', 'scripts/v2215_compact.cjs',
        'src/v2_23_8_final/reference_reads.cjs', 'src/v2_23_8_final/citation_owner.cjs',
        'src/v2_23_8_final/editor_latency.cjs',
    ].map(name => [name, pin(fs.readFileSync(path.join(root, name)))]));
    const manifest = { ...baseline, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: baselinePin, sourceInputs, additionalRulesFunctionSha256: factoryPin, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length, coreBytes: files['RevisaWiki_v' + newStem + '.js'].bytes }));
}

async function main() {
    const supplied = process.argv[3];
    if (supplied) return build(path.resolve(supplied));
    const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'revisawiki-build-'));
    try {
        await build(reproduceBaseline(scratch));
    } finally {
        fs.rmSync(scratch, { recursive: true, force: true });
    }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
