'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { Script } = require('node:vm');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseline = path.join(root, 'dist', '2.5');
const manifestName = 'MANIFESTO_RUNTIME.json';
const baseStem = 'RevisaWiki_v2_5';
const stem = baseStem + '_1';
const version = '2.5.1';
const digest = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: Buffer.byteLength(raw), sha256: digest(raw) });
const rename = text => text.replace(new RegExp(baseStem + '(?!\\d|_\\d)', 'g'), stem)
    .replace(/(['"])2\.5\1/g, (_, quote) => quote + version + quote)
    .replace(/RevisaWiki\.catalogs\.2\.5(?![\d.])/g, 'RevisaWiki.catalogs.' + version)
    .replace(/Carregador de RevisaWiki 2\.5(?![\d.])/g, 'Carregador de RevisaWiki ' + version);

function replaceOnce(text, before, after) {
    assert.equal(text.split(before).length, 2, 'Expected a unique runtime slot');
    return text.replace(before, () => after);
}

function safeData(source) {
    const child = spawnSync('python3', ['-c', [
        'import sys',
        'from wiki_safe_data import protect_data_module',
        'sys.stdout.buffer.write(protect_data_module(sys.stdin.buffer.read().decode("utf-8")).encode("utf-8"))',
    ].join('\n')], { cwd: __dirname, input: source, maxBuffer: 8 * 1024 * 1024 });
    if (child.error) throw child.error;
    assert.equal(child.status, 0, child.stderr.toString());
    return child.stdout;
}

// A value spelled exactly like its identifier key has the same value and
// insertion order in shorthand. Keep literal/prototype keys and comments.
function shortenIdentifierProperties(source) {
    const edits = [];
    function visit(node) {
        if (!node || typeof node.type !== 'string') return;
        if (node.type === 'ObjectProperty' && !node.shorthand && !node.computed &&
            node.key.type === 'Identifier' && node.value.type === 'Identifier' &&
            node.key.name === node.value.name && node.key.name !== '__proto__') {
            const { name } = node.key;
            const raw = source.slice(node.start, node.end);
            if (raw.replace(/\s/g, '') === name + ':' + name) edits.push({ start: node.start, end: node.end, name });
        }
        for (const [key, value] of Object.entries(node)) {
            if (key === 'loc' || key === 'extra') continue;
            if (Array.isArray(value)) value.forEach(visit);
            else if (value?.type) visit(value);
        }
    }
    visit(parser.parse(source));
    let text = source;
    for (const edit of edits.sort((a, b) => b.start - a.start)) {
        text = text.slice(0, edit.start) + edit.name + text.slice(edit.end);
    }
    return { text, properties: edits.length };
}

function build() {
    const [directory, selection] = process.argv.slice(2);
    assert(directory && (!selection || selection.startsWith('--overlays=')), 'Usage: build_v251.cjs OUTPUT [--overlays=NAME,...]');
    const output = path.resolve(directory);
    assert(!fs.existsSync(output), 'Choose a fresh candidate directory');
    const all = ['syntax', 'references', 'layout', 'archive'];
    const names = selection ? selection.slice('--overlays='.length).split(',').filter(Boolean) : all;
    assert(names.every(name => all.includes(name)) && new Set(names).size === names.length);
    const paths = names.map(name => 'src/v2_5_1/' + name + '.cjs');
    const overlays = paths.map(file => require(path.join(root, file)));

    const baselineBytes = fs.readFileSync(path.join(baseline, manifestName));
    const baselineHash = digest(baselineBytes);
    assert.equal(baselineHash, '4fec948ffae8937462dab51d8c52a0275b8677d730c9d98dfaebae35b6c4e4f1');
    const manifest = JSON.parse(baselineBytes);
    const originalRulesName = baseStem + '_regras.js';
    const oldFactory = require(path.join(baseline, originalRulesName)).factory.toString();
    assert.equal(digest(oldFactory), manifest.additionalRulesFunctionSha256);
    const updatedFactory = rename(overlays.reduce((text, overlay) => overlay.patchFactory?.(text) ?? text, oldFactory));
    const factoryWrapped = saveSafeJavaScript('(' + updatedFactory + ')', { shortByteEscapes: true, sparseMarkers: true }).code;
    const [expression] = parser.parse(factoryWrapped).program.body;
    assert.equal(expression.expression.type, 'FunctionExpression');
    const factory = factoryWrapped.slice(expression.expression.start, expression.expression.end);
    const factoryHash = digest(factory);
    const files = {};
    let coreFormatting;

    fs.mkdirSync(output, { recursive: true });
    for (const [file, expected] of Object.entries(manifest.files)) {
        const original = fs.readFileSync(path.join(baseline, file));
        assert.deepEqual(pin(original), expected, file);
        let raw = original;
        const complete = file === baseStem + '_completo.js';
        const core = file === baseStem + '.js';
        if (file.endsWith('.js') && !file.startsWith('Chamada_fixa_')) {
            let source = original.toString();
            if (file === originalRulesName || complete) source = replaceOnce(source, oldFactory, factory);
            if (core || complete) source = overlays.reduce((text, overlay) => overlay.patchCore?.(text, { complete }) ?? text, source);
            source = rename(source).replaceAll(manifest.additionalRulesFunctionSha256, factoryHash);
            if (core) {
                const compact = shortenIdentifierProperties(source);
                coreFormatting = { method: 'Identical identifier keys and values use JavaScript shorthand',
                    properties: compact.properties, inputBytes: Buffer.byteLength(source) };
                source = compact.text;
            }
            if (core || complete || file === originalRulesName) {
                source = saveSafeJavaScript(source, { shortByteEscapes: true, sparseMarkers: true }).code;
            }
            new Script(source, { filename: file });
            raw = file === baseStem + '_dados.js' ? safeData(source) : Buffer.from(source);
        }
        if (!complete) assert(raw.length < 2_097_152, file + ' exceeds the installable page limit (' + raw.length + ')');
        const name = rename(file);
        const target = path.join(output, name);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, raw);
        files[name] = pin(raw);
    }
    const rules = require(path.join(output, rename(originalRulesName)));
    assert.equal(rules.version, version);
    assert.equal(digest(rules.factory.toString()), factoryHash);
    for (const file of [stem + '.js', stem + '_completo.js']) {
        const result = spawnSync(process.execPath, ['-e',
            'require("node:assert/strict").equal(require(process.argv[1]).version, process.argv[2])',
            path.join(output, file), version], { stdio: 'inherit' });
        if (result.error) throw result.error;
        assert.equal(result.status, 0, file);
    }
    const sourceInputs = Object.fromEntries(['scripts/build_v251.cjs', 'scripts/v2215_compact.cjs',
        'scripts/wiki_safe_data.py', ...paths].map(file => [file, pin(fs.readFileSync(path.join(root, file)))]));
    const next = { ...manifest, version, distributionRevision: version, baseVersion: '2.5',
        baseRuntimeManifestSha256: baselineHash, baseSourceInputs: manifest.sourceInputs, sourceInputs,
        additionalRulesFunctionSha256: factoryHash, files,
        installation: manifest.installation.map(row => ({ ...row, file: rename(row.file) })),
        coreFormatting: { ...coreFormatting, outputBytes: files[stem + '.js'].bytes } };
    delete next.rulesFormatting;
    if (selection) next.testBuild = names;
    fs.writeFileSync(path.join(output, manifestName), JSON.stringify(next, null, 2) + '\n');
    console.log(JSON.stringify({ version, overlays: names, core: files[stem + '.js'].bytes }));
}

build();
