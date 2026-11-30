'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.22.2.2';
const version = '2.23.0';
const baseline = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const oldStem = 'v2_22_2_2';
const stem = 'v2_23_0';
const sha = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: Buffer.byteLength(raw), sha256: sha(raw) });
const read = name => fs.readFileSync(path.join(baseline, name));
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const manifest = JSON.parse(manifestBytes);
const rulesName = 'RevisaWiki_' + oldStem + '_regras.js';
const modules = ['captions', 'biography_footer', 'archive_sources', 'archive_references', 'archive_queue', 'editor'];
const overlays = Object.fromEntries([...modules, 'read_launcher'].map(name => [
    name, fs.readFileSync(path.join(root, 'src/v2_23', name + '.js'), 'utf8'),
]));

function replaceExact(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 90));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.22\.2\.2\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.22\.2\.2(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll('_' + oldStem, '_' + stem)
        .replace(/RevisaWiki 2\.22\.2(?:\.2)?(?=,| para)/g, 'RevisaWiki ' + version);
}

assert.equal(sha(manifestBytes), '7993f322c863650ec8b16e1b8f6effde3810495bc0b723909bb2a19bfd3b920b');
for (const [name, expected] of Object.entries(manifest.files)) assert.deepEqual(pin(read(name)), expected);

const oldRules = require(path.join(baseline, rulesName));
const factory = oldRules.factory.toString();
assert.equal(sha(factory), manifest.additionalRulesFunctionSha256);
const tree = parser.parseExpression(factory);
const bindings = new Map(tree.body.body[0].declarations[0].id.properties.map(
    entry => [entry.key.name, entry.value.name]));
const defined = new Set(tree.body.body.flatMap(node =>
    node.id ? [node.id.name] : (node.declarations || []).map(item => item.id.name)));
const dependencies = ['v24SyntaxProtected', 'v24SyntaxApply', 'v24SyntaxHash', 'v24SyntaxParts',
    'v24SyntaxTemplates', 'v24SyntaxTag', 'v24SyntaxContext', 'v24SyntaxReferences',
    'editorialWikiLinkRanges', 'norm', 'v215TemplateTitle', 'v218CitationDateValue',
    'v219SupplementalCitationDateValue', 'v219IndexedSyntaxContext', 'v2217ReferenceOwnerContext',
    'v2217ReferenceLiteralCall', 'v2215CitationReader', 'v2216LayoutSlots', 'v219NativeCitationRoles',
    'v219UnknownTemplateRanges'];
const aliases = dependencies.map(name => {
    assert(bindings.has(name), 'Missing dependency ' + name);
    const alias = bindings.get(name);
    return alias === name || defined.has(name) ? '' : 'const ' + name + ' = ' + alias + ';\n';
}).join('');
const featureStages = [['biography-footer-v223', 'v223BiographyPlan', 'v223BiographyProof'],
    ['archive-local-v223', 'v223ArchiveLocalPlan', 'v223ArchiveLocalProof'],
    ['image-captions-v223', 'v223CaptionPlan', 'v223CaptionProof']];
const apiNames = [...featureStages.flatMap(stage => stage.slice(1)), 'v223ArchiveAddress', 'v223ArchiveInventory',
    'v223ArchiveCitation', 'v223ArchiveCandidates', 'v223ArchiveRun', 'v223ArchiveApply', 'v223ArchiveUndo',
    'v223MountArchive'];
let newFactory = replaceExact(factory, 'function v222CoreStages(){const e=[', 'function v222CoreStages(){const e=[' +
    featureStages.map(stage => JSON.stringify(stage)).join(',') + ',');
newFactory = replaceExact(newFactory, 'const Vr={', '\n' +
    saveSafeJavaScript(aliases + modules.map(name => overlays[name]).join('\n')).code +
    '\nconst Vr={' + apiNames.join(',') + ',');
parser.parseExpression(newFactory);
const factoryHash = sha(newFactory);
const newRules = bump(replaceExact(read(rulesName).toString(), factory, newFactory));

const mountHook = "ya.v223MountArchive({panel:Ph,actions:o,editor,summary:summaryEditor,context:localEditorContext,contextSame:v219UIContextSame,options:()=>currentOptions(false),busy:()=>Qh||qh,mw,document:root.document});";
const mountLocation = "else(root.document.querySelector('#mw-content-text')||root.document.body).prepend(Ph);const x=";
const initialLocation = "apply('2.22.2-reference-link-prerequisite-initial',Fg,Mg);";
const finalLocation = "apply('2.22.2-prose-final',Cg,kg);return r}function v2212BaselineRepairProof";
const applyStage = ([label, plan, proof]) => "apply('" + label + "',ya." + plan + ',ya.' + proof + ');';
const viewLocation = 'function v26InstallReadLauncher(root,mw,e){';
const launcher = saveSafeJavaScript(overlays.read_launcher).code;

assert(!fs.existsSync(output), 'Use a new output directory');
fs.mkdirSync(output, { recursive: true });
const files = {};
for (const [name, expected] of Object.entries(manifest.files)) {
    const next = name.replace(oldStem, stem);
    let raw = read(name);
    if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
        let text = raw.toString();
        if (name === rulesName) text = newRules;
        else {
            if (name.endsWith('_completo.js')) text = replaceExact(text, read(rulesName).toString(), newRules);
            if (name === 'RevisaWiki_' + oldStem + '.js' || name.endsWith('_completo.js')) {
                text = replaceExact(text, initialLocation, featureStages.map(applyStage).join('') + initialLocation);
                text = replaceExact(text, finalLocation, "apply('2.22.2-prose-final',Cg,kg);" +
                    featureStages.slice(1).map(applyStage).join('') + 'return r}function v2212BaselineRepairProof');
                text = replaceExact(text, 'const api={v222CategoryProducerGuard', 'const api={' +
                    apiNames.filter(name => name !== 'v223MountArchive').map(name => name + ':ya.' + name).join(',') +
                    ',v222CategoryProducerGuard');
                text = replaceExact(text, mountLocation, mountLocation.slice(0, -8) + mountHook + 'const x=');
            }
            if (text.includes(viewLocation)) {
                text = replaceExact(text, viewLocation, launcher + viewLocation + 'v223ReadLauncher(root,mw);');
            }
            text = bump(text).replaceAll(manifest.additionalRulesFunctionSha256, factoryHash);
        }
        parser.parse(text);
        assert.equal(text.normalize('NFC'), text, 'Native NFC stability');
        assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(text), 'No native substitution trigger');
        raw = Buffer.from(text);
    } else {
        assert.deepEqual(pin(raw), expected, 'Fixed call or JSON shard is identical');
    }
    if (!name.endsWith('_completo.js')) assert(raw.length < 2097152, next + ' exceeds native limit');
    const file = path.join(output, next);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, raw);
    files[next] = pin(raw);
}

const newRulesObject = require(path.join(output, rulesName.replace(oldStem, stem)));
assert.equal(sha(newRulesObject.factory.toString()), factoryHash);
assert.deepEqual(newRulesObject.infoboxManifest, oldRules.infoboxManifest);
for (const [suffix, key] of [['dados', 'packed'], ['catalogo', 'data']]) {
    const oldData = require(path.join(baseline, 'RevisaWiki_' + oldStem + '_' + suffix + '.js'));
    const data = require(path.join(output, 'RevisaWiki_' + stem + '_' + suffix + '.js'));
    assert.equal(data.version, version);
    assert.deepEqual(data[key], oldData[key]);
}
const sources = Object.fromEntries(Object.entries(overlays).map(([name, text]) =>
    ['src/v2_23/' + name + '.js', pin(text)]));
const runtime = {
    version, distributionRevision: version, baseVersion, baseRuntimeManifestSha256: sha(manifestBytes),
    sourceInputs: { ...sources, 'scripts/build_v223.cjs': pin(fs.readFileSync(__filename)) },
    packedCatalogSha256: manifest.packedCatalogSha256, additionalCatalogSha256: manifest.additionalCatalogSha256,
    infoboxManifestSha256: manifest.infoboxManifestSha256, additionalRulesFunctionSha256: factoryHash,
    files, wikipediaWrites: 0,
};
fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(runtime, null, 2) + '\n');
console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length, output }));
