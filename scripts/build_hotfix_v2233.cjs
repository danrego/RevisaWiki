'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.2';
const version = '2.23.3';
const oldStem = 'v2_23_2';
const stem = 'v2_23_3';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), '892339b259ecc1d6865cf01b203f808536756d6f319d2b63f0e46a91fe984b0e');
assert.equal(previous.version, baseVersion);

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.2\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.2(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.2(?=,| para)/g, 'RevisaWiki ' + version);
}

function ruleFactory(factory, moduleSource) {
    assert.equal(sha(factory), previous.additionalRulesFunctionSha256);
    const tree = parser.parseExpression(factory);
    const statements = tree.body.body;
    const dependencies = new Map(statements[0].declarations[0].id.properties
        .map(entry => [entry.key.name, entry.value.name]));
    const inputs = {
        v2233SourceDiff: 'v27RawDiff',
        v2233SourceTokens: 'v27LexicalDiff',
        v2233IndexedContext: 'v219IndexedSyntaxContext',
        v2233ProtectedContext: 'v24SyntaxProtected',
        v2233SourceHash: 'v24SyntaxHash',
    };
    const aliases = Object.entries(inputs).map(([local, dependency]) => {
        assert(dependencies.has(dependency), dependency);
        return 'const ' + local + ' = ' + dependencies.get(dependency) + ';\n';
    }).join('');
    let program = factory;
    for (const [name, insert] of [
        ['v2222RetainedMetadata', params =>
            "if(" + params[0] + ".kind==='adjust'&&typeof " + params[1] +
            "?.text==='string')return v2233AttachAppliedCount(" + params.slice(0, 2).join(',') + ");"],
        ['v2222FinalSourceCount', params =>
            'if(' + params[2] + '.v2233ProjectionBudget&&' +
            params[2] + '.v2233ProjectionBudget.remaining--<=0)return null;'],
    ]) {
        const fn = statements.find(node => node.type === 'FunctionDeclaration' && node.id.name === name);
        assert(fn, name);
        const opening = factory.slice(fn.start, fn.body.start + 1);
        const names = fn.params.map(param => (param.left || param).name);
        program = replaceOnce(program, opening, opening + insert(names));
    }
    const endpoint = statements.find(node => node.id?.name === 'v2222EndpointCount');
    const originalEndpoint = factory.slice(endpoint.start, endpoint.end);
    const endpointWithEdits = replaceOnce(originalEndpoint, 'o={}){', 'o={},lexicalEdits=null){');
    program = replaceOnce(program, originalEndpoint, replaceOnce(endpointWithEdits,
        'o.v2222FinalBodyCount?v2222FinalLexicalDiff(e,t)',
        'o.v2222FinalBodyCount?(lexicalEdits||v2222FinalLexicalDiff(e,t))'));
    const heading = statements.find(node => node.id?.name === 'v2222CountHeadingRemainder');
    const originalHeading = factory.slice(heading.start, heading.end);
    const hash = dependencies.get('v24SyntaxHash');
    const [before, after] = heading.params.map(param => param.name);
    const cachedHeading = replaceOnce(originalHeading, 'const r=[],same=',
        'const beforeHash=' + hash + '(' + before + '),afterHash=' + hash + '(' + after + ');const r=[],same=');
    program = replaceOnce(program, originalHeading, replaceOnce(cachedHeading,
        'n.sourceHash===' + hash + '(' + before + ')&&n.outputHash===' + hash + '(' + after + ')',
        'n.sourceHash===beforeHash&&n.outputHash===afterHash'));
    program = replaceOnce(program, 'const Vr={',
        '\n' + saveSafeJavaScript(aliases + moduleSource).code + '\nconst Vr={v2233RetainedComponents,');
    parser.parseExpression(program);
    return program;
}

function coreWithImmediateCount(source) {
    const removed = new Set(['v2222StopCount', 'queueAppliedPresentation']);
    const spans = [];
    function collect(node) {
        if (!node || typeof node.type !== 'string') return;
        if (node.type === 'FunctionDeclaration' && removed.delete(node.id.name)) {
            spans.push({ start: node.start, end: node.end });
            return;
        }
        for (const value of Object.values(node)) {
            if (Array.isArray(value)) value.forEach(collect);
            else collect(value);
        }
    }
    collect(parser.parse(source));
    assert.equal(removed.size, 0);
    for (const { start, end } of spans.sort((a, b) => b.start - a.start)) {
        source = source.slice(0, start) + source.slice(end);
    }
    for (const [from, to] of [
        ['let ha=null;function v2222DiscussionEditor(', 'function v2222DiscussionEditor('],
        ['const api={v223BiographyPlan:', 'const api={v2233RetainedComponents:ya.v2233RetainedComponents,v223BiographyPlan:'],
        ['if(ha&&(wh!==ha.record||!lastEditorContextMatches(e)||t!==ha.record.after))v2222StopCount();', ''],
        ['v2222StopCount();const t=wh;', 'const t=wh;'],
        ['v2222StopCount();const r={id:++ey', 'const r={id:++ey'],
        ['i.sourceHash===v24SyntaxHash(c)&&i.outputHash===v24SyntaxHash(n)', 'i.sourceHash===v24SyntaxHash(t)&&i.outputHash===v24SyntaxHash(n)'],
        ['presentationDeferred:!m,presentationBinding:v211FreshnessKey(currentOptions(false)),', ''],
        ["a.hidden=!i&&!wh.presentationDeferred;a.textContent=i?r.text:wh.presentationDeferred?'Contando ajustes…':'';", "a.hidden=!i;a.textContent=i?r.text:'';"],
        ["host.querySelector('.ajg-undo').hidden=false;queueAppliedPresentation(wh)", "host.querySelector('.ajg-undo').hidden=false"],
    ]) source = replaceOnce(source, from, to);
    assert(!source.includes('Contando ajustes…') && !source.includes('v2222StopCount'));
    return source;
}

function build() {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    for (const [name, expected] of Object.entries(previous.files)) assert.deepEqual(pin(read(name)), expected);
    const modulePath = 'src/v2_23_3/applied_count.js';
    const moduleSource = fs.readFileSync(path.join(root, modulePath), 'utf8');
    const rulesName = 'RevisaWiki_' + oldStem + '_regras.js';
    const oldRulesSource = read(rulesName).toString();
    const oldRules = require(path.join(base, rulesName));
    const factory = ruleFactory(oldRules.factory.toString(), moduleSource);
    const factoryHash = sha(factory);
    const rulesSource = bump(replaceOnce(oldRulesSource, oldRules.factory.toString(), factory));
    const files = {};
    fs.mkdirSync(output, { recursive: true });
    for (const name of Object.keys(previous.files)) {
        const target = name.replace(oldStem, stem);
        let raw = read(name);
        if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
            let source = raw.toString();
            if (name === rulesName) source = rulesSource;
            else {
                if (name === 'RevisaWiki_' + oldStem + '.js' || name.endsWith('_completo.js')) {
                    source = coreWithImmediateCount(source);
                }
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
        sourceInputs: { [modulePath]: pin(moduleSource), [path.relative(root, __filename)]: pin(fs.readFileSync(__filename)) },
        additionalRulesFunctionSha256: factoryHash, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length }));
}

build();
