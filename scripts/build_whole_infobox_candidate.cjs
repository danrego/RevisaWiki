'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { Script } = require('node:vm');
const { patchFactory, patchCore } = require('../src/whole_infobox/overlay.cjs');
const { packInfoboxParameters, packConsumerLists } = require('./pack_whole_infobox_parameters.cjs');

const root = path.join(__dirname, '..');
const baseline = path.join(root, 'dist', '2.4.3');
const manifestName = 'MANIFESTO_RUNTIME.json';
const baselineVersion = '2.4.3';
const baselineStem = 'RevisaWiki_v2_4_3';
const rulesName = baselineStem + '_regras.js';
const baselineManifest = fs.readFileSync(path.join(baseline, manifestName));
const digest = raw => createHash('sha256').update(raw).digest('hex');
function verifyJson(raw, file) {
    const checked = spawnSync('python3', ['-c',
        'import sys; from check_wiki_presave_v2222 import strict_json; strict_json(sys.stdin.buffer.read())',
    ], { cwd: __dirname, input: raw });
    if (checked.error) throw checked.error;
    assert.equal(checked.status, 0, 'Invalid or ambiguous JSON in ' + file);
    return JSON.parse(raw);
}

const pin = raw => ({ bytes: raw.length, sha256: digest(raw) });
assert.equal(digest(baselineManifest), '5417959eedcd92f1cd3d589d7441ea199b3ffde4447328000c8c4c1984efbac9');

const args = process.argv.slice(2);
const [outputArg, suppliedContracts] = args.filter(arg => !arg.startsWith('--'));
const release = args.includes('--version=2.5');
const subset = args.find(arg => arg.startsWith('--overlays='))?.slice('--overlays='.length).split(',').filter(Boolean);
const overlayNames = ['preservation', 'classification', 'execution', 'content'];
assert(outputArg && args.filter(arg => !arg.startsWith('--')).length <= 2 &&
    args.filter(arg => arg.startsWith('--')).every(arg => arg === '--version=2.5' || arg.startsWith('--overlays=')) &&
    (!subset || release && subset.every(name => overlayNames.includes(name)) && new Set(subset).size === subset.length),
    'Usage: node scripts/build_whole_infobox_candidate.cjs OUTPUT [CONTRACTS] [--version=2.5] [--overlays=NAME,...]');
const version = release ? '2.5' : baselineVersion;
const stem = 'RevisaWiki_v' + version.replaceAll('.', '_');
const overlayPaths = release ? (subset ?? overlayNames).map(name => 'src/v2_5_release/' + name + '.cjs') : [];
const overlays = overlayPaths.map(file => require(path.join(root, file)));
const rename = value => release ? value.replaceAll(baselineStem, stem)
    .replace(/(['"])2\.4\.3\1/g, (_, quote) => quote + version + quote)
    .replaceAll('RevisaWiki.catalogs.' + baselineVersion, 'RevisaWiki.catalogs.' + version)
    .replaceAll('Carregador de RevisaWiki ' + baselineVersion, 'Carregador de RevisaWiki ' + version) : value;
const output = path.resolve(outputArg);
assert(!fs.existsSync(output), 'Choose a fresh candidate directory');
const contractFile = suppliedContracts || path.join(root, 'src/whole_infobox/contracts.json');
const contractBytes = fs.readFileSync(contractFile);
const contracts = release ? verifyJson(contractBytes, contractFile) : JSON.parse(contractBytes);
assert(Array.isArray(contracts) && contracts.length > 0);
const manifest = JSON.parse(baselineManifest);
const oldFactory = require(path.join(baseline, rulesName)).factory.toString();
assert.equal(digest(oldFactory), manifest.additionalRulesFunctionSha256);
// Reader revisions and fixtures stay with the editable contracts.
const aliasPath = path.join(root, 'src/whole_infobox/parameter_aliases.json');
const aliasBytes = fs.readFileSync(aliasPath);
const aliases = release ? verifyJson(aliasBytes, aliasPath) : JSON.parse(aliasBytes);
const localizedHeaders = contracts.flatMap(({ target, headerAliases = [] }) =>
    headerAliases.map(alias => [alias, target]));
const headerContractKeys = new Set(['target', 'localOnly', 'fields', 'headerAliases', 'provenance']);
const fieldContracts = contracts.filter(record => !(
    record.localOnly && record.headerAliases?.length && !Object.keys(record.fields).length &&
    Object.keys(record).every(key => headerContractKeys.has(key))
)).map(({ headerAliases, ...record }) => record);
const { records, spellings, consumers } = packInfoboxParameters(fieldContracts, aliases);
const { dictionary, encoded } = packConsumerLists(consumers);
const decoded = encoded.map(list => list.map(name => typeof name === 'number' ? dictionary[name] : name));
assert.deepEqual(decoded, consumers);
const candidateFactory = patchFactory(oldFactory, records, spellings, { dictionary, encoded }, localizedHeaders);
const factory = overlays.reduce((source, overlay) => overlay.patchFactory?.(source) ?? source, candidateFactory);
const wholeSourceInputs = [
    'scripts/build_whole_infobox_candidate.cjs', 'scripts/pack_whole_infobox_parameters.cjs',
    ...(release ? ['scripts/build_v23_release.cjs', 'scripts/check_wiki_presave_v2222.py',
        'scripts/v2215_compact.cjs', 'scripts/wiki_safe_data.py'] : []),
    'src/whole_infobox/overlay.cjs', 'src/whole_infobox/parameter_aliases.json',
    'src/whole_infobox/wikispecies.cjs',
    'src/whole_infobox/live_import.cjs', 'src/whole_infobox/live_gene.cjs',
    'src/whole_infobox/live_species.cjs', 'src/whole_infobox/live_parity.cjs',
    'src/whole_infobox/importer.cjs', 'src/whole_infobox/parameters.cjs', 'src/whole_infobox/compound.cjs', 'src/whole_infobox/citation.cjs', 'src/whole_infobox/geology.cjs', 'src/whole_infobox/archive.cjs', 'src/whole_infobox/address.cjs', 'src/whole_infobox/quantity.cjs',
];

function safeData(source) {
    const child = spawnSync('python3', ['-c', [
        'import sys', 'from wiki_safe_data import protect_data_module',
        'sys.stdout.buffer.write(protect_data_module(sys.stdin.buffer.read().decode("utf-8")).encode("utf-8"))',
    ].join('\n')], { input: source, cwd: __dirname, maxBuffer: 8 * 1024 * 1024 });
    if (child.error) throw child.error;
    assert.equal(child.status, 0, child.stderr.toString());
    return child.stdout;
}

async function build() {
    let releaseFactory = rename(factory);
    let rulesFormatting;
    const originalRules = fs.readFileSync(path.join(baseline, rulesName), 'utf8');
    if (release && Buffer.byteLength(originalRules) - Buffer.byteLength(oldFactory) +
            Buffer.byteLength(releaseFactory) >= 2097152) {
        const { code, proof } = await require('./v2215_compact.cjs').format('(' + releaseFactory + ')',
            { shortByteEscapes: true, canonicalPropertyKeys: true });
        const statements = require('@babel/parser').parse(code).program.body;
        assert(statements.length === 1 && statements[0].expression?.type === 'FunctionExpression');
        releaseFactory = code.slice(statements[0].expression.start, statements[0].expression.end);
        rulesFormatting = proof;
    }
    const hash = digest(releaseFactory);
    new Script('(' + releaseFactory + ')', { filename: rename(rulesName) });
    const replaceFactory = bytes => {
        const source = bytes.toString();
        assert.equal(source.split(oldFactory).length, 2);
        return Buffer.from(source.replace(oldFactory, () => releaseFactory));
    };
    const generated = {};
    let coreFormatting;
    for (const [file, expected] of Object.entries(manifest.files)) {
        const original = fs.readFileSync(path.join(baseline, file));
        assert.deepEqual(pin(original), expected, file);
        let bytes = original;
        const complete = file.endsWith('_completo.js');
        if (file === rulesName || complete) bytes = replaceFactory(bytes);
        if (file === baselineStem + '.js' || complete) {
            let source = patchCore(bytes.toString());
            for (const overlay of overlays) source = overlay.patchCore?.(source, { complete }) ?? source;
            bytes = Buffer.from(source);
        }
        if (file.endsWith('.js') && !file.startsWith('Chamada_fixa_')) {
            const source = rename(bytes.toString()).replaceAll(manifest.additionalRulesFunctionSha256, hash);
            bytes = release && file === baselineStem + '_dados.js' ? safeData(source) : Buffer.from(source);
        }
        if (release && file === baselineStem + '.js' && bytes.length >= 2097152) {
            const value = bytes.toString();
            const declarations = text => [...text.matchAll(/\bfunction[*\s]+(v25[A-Z]\w*)\(/g)].map(row => row[1]);
            const oldNames = new Set(declarations(original.toString()));
            const privateFunctionNames = [...new Set(declarations(value))].filter(name => !oldNames.has(name));
            const { code, proof } = await require('./v2215_compact.cjs').format(value, {
                shortByteEscapes: true, sparseMarkers: true, shortestQuotes: true, privateFunctionNames,
            });
            bytes = Buffer.from(code);
            coreFormatting = proof;
        }
        if (!complete) assert(bytes.length < 2097152, file + ' exceeds the installable-page limit (' + bytes.length + ' bytes)');
        const name = rename(file);
        const target = path.join(output, name);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, bytes);
        generated[name] = pin(bytes);
    }
    assert.equal(digest(require(path.join(output, rename(rulesName))).factory.toString()), hash);
    if (release) {
        manifest.version = manifest.distributionRevision = version;
        manifest.baseVersion = baselineVersion;
        manifest.baseRuntimeManifestSha256 = digest(baselineManifest);
        delete manifest.coreFormatting;
        if (coreFormatting) manifest.coreFormatting = coreFormatting;
        if (rulesFormatting) manifest.rulesFormatting = rulesFormatting;
    }
    manifest.files = generated;
    if (release) {
        const roles = [
            [stem + '_dados.js', 'data'],
            [stem + '_catalogo.js', 'catalog'],
            ...Object.keys(generated).filter(file => file.startsWith('Infocaixas/')).sort().map(file => [file, 'infobox-data']),
            [stem + '_regras.js', 'rules'],
            [stem + '.js', 'program'],
            ['Carregador_comunitario_' + stem + '.js', 'community-loader'],
            ['Chamada_fixa_RevisaWiki_common.js', 'community-installation'],
            ['Carregador_common_js_' + stem + '.js', 'personal-loader'],
            ['Chamada_fixa_RevisaWiki_copia_propria.js', 'personal-installation'],
            [stem + '_completo.js', 'complete'],
        ];
        assert.deepEqual(new Set(roles.map(([name]) => name)), new Set(Object.keys(generated)));
        manifest.installation = roles.map(([file, role]) => ({ file, role }));
    }
    manifest.additionalRulesFunctionSha256 = hash;
    if (!release || subset || suppliedContracts) manifest.testBuild = subset ?? ['whole-infobox-imports'];
    manifest.wholeInfoboxContracts = { count: contracts.length, ...pin(contractBytes) };
    manifest.candidateSourceInputs = Object.fromEntries([...wholeSourceInputs, ...overlayPaths].map(file =>
        [file, pin(fs.readFileSync(path.join(root, file)))]));
    if (release) {
        manifest.baseSourceInputs = manifest.sourceInputs;
        manifest.sourceInputs = manifest.candidateSourceInputs;
        if (!suppliedContracts) manifest.sourceInputs['src/whole_infobox/contracts.json'] = pin(contractBytes);
        delete manifest.candidateSourceInputs;
    }
    for (const name of [stem + '.js', stem + '_completo.js']) {
        const checked = spawnSync(process.execPath, ['-e',
            'require("node:assert/strict").equal(require(process.argv[1]).version, process.argv[2])',
            path.join(output, name), version], { stdio: 'inherit' });
        if (checked.error) throw checked.error;
        assert.equal(checked.status, 0, name + ' could not load the candidate contracts');
    }
    fs.writeFileSync(path.join(output, manifestName), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, contracts: contracts.length, status: manifest.testBuild ? 'candidate' : 'assembled',
        files: Object.keys(generated).length }));
}

build().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
