'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { format, saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.1';
const version = '2.23.2';
const oldStem = 'v2_23_1';
const stem = 'v2_23_2';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), '4ba46ccd65c73ca70c241180715e29f9502b4494890757a384548940bccc1164');
assert.equal(previous.version, baseVersion);

const locator = 'src/v2_23_2/short_locator_context.js';
const normalization = 'src/v2_23_2/source_normalization.js';
const oldRulesName = 'RevisaWiki_' + oldStem + '_regras.js';
const oldRulesSource = read(oldRulesName).toString();
const oldRules = require(path.join(base, oldRulesName));

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.1\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.1(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.1(?=,| para)/g, 'RevisaWiki ' + version);
}

function ruleFactory(overlay) {
    const factory = oldRules.factory.toString();
    assert.equal(sha(factory), previous.additionalRulesFunctionSha256);
    const tree = parser.parseExpression(factory);
    const dependencies = new Map(tree.body.body[0].declarations[0].id.properties
        .map(entry => [entry.key.name, entry.value.name]));
    const declared = new Set(tree.body.body.flatMap(node =>
        node.id ? [node.id.name] : (node.declarations || []).map(item => item.id.name)));
    const aliases = ['v215TemplateTitle', 'v24SyntaxHash', 'v24SyntaxProtected', 'v219IndexedSyntaxContext',
        'v24SyntaxAttrs', 'v24SyntaxLiteralIdentity', 'v2217ReferenceLiteralCall'].map(name => {
        assert(dependencies.has(name), name);
        const bound = dependencies.get(name);
        return bound === name || declared.has(name) ? '' : 'const ' + name + ' = ' + bound + ';\n';
    }).join('');
    let program = replaceOnce(factory, 'const Vr={',
        '\n' + saveSafeJavaScript(aliases + overlay).code + '\nconst Vr={');
    program = replaceOnce(program, 'if(!o)continue;if(/^citar noticia$/i.test(o.header.trim()))',
        'if(!o)continue;const redirect=v2232CitationRedirectEdit(e,r,o);if(redirect){t.push(redirect);continue}if(/^citar noticia$/i.test(o.header.trim()))');
    program = replaceOnce(program, 'function v2222CitationOwnerScope(e,cfg={}){const t=v2222CitationOwnerContext(e),n=[],r=[];',
        'function v2222CitationOwnerScope(e,cfg={},t=v2222CitationOwnerContext(e)){const n=[],r=[];');
    program = replaceOnce(program,
        'function v2222CitationOwnerEdits(e,t,cfg={}){if(!t.length)return t;const n=v2222CitationOwnerScope(e,cfg),',
        'function v2222CitationOwnerEdits(e,t,cfg={}){if(!t.length)return t;const source=e,context=v2222CitationOwnerContext(source),n=v2222CitationOwnerScope(source,cfg,context),');
    program = replaceOnce(program, "return!t.length||r.has(t[0].node.start+':'+t[0].node.end)})}",
        "return t.length?r.has(t[0].node.start+':'+t[0].node.end)||v2232VerifiedRefAlias(source,t[0],context,e):v2232UnprofiledCitationEdit(source,context,e)})}");
    program = replaceOnce(program,
        'completeRemissionList:true,referenceBoundaryPreserved:true}))}return r}function v2222LayoutEdits(',
        'completeRemissionList:true,referenceBoundaryPreserved:true}))}return r.concat(v2232PlainHeadingEdits(e,t,r))}function v2222LayoutEdits(');
    parser.parseExpression(program);
    return program;
}

function coreWithLocator(source, helper) {
    source = replaceOnce(source, 'function v262SyntaxQuotationScopes(e){',
        helper + 'function v262SyntaxQuotationScopes(e){');
    source = replaceOnce(source, 'return{refs:t,external:n,cells:r,templateRanges:f,',
        'return{refs:t,external:n,cells:r,locators:v2232LocatorRanges(e,d.nodes),templateRanges:f,');
    return replaceOnce(source, 'const i=[r,a].filter(e=>v262SyntaxQuotationOwnerVisible(e,n));',
        'const i=[r,a,v262SyntaxContainingRange(n.locators,t)].filter(e=>v262SyntaxQuotationOwnerVisible(e,n));');
}

async function build() {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    for (const [name, expected] of Object.entries(previous.files)) assert.deepEqual(pin(read(name)), expected);
    const sourceInputs = {};
    const sources = {};
    for (const file of [locator, normalization]) {
        sources[file] = fs.readFileSync(path.join(root, file), 'utf8');
        sourceInputs[file] = pin(sources[file]);
    }
    const helper = (await format(sources[locator])).code;
    const factory = ruleFactory(sources[normalization]);
    const factoryHash = sha(factory);
    const rulesSource = bump(replaceOnce(oldRulesSource, oldRules.factory.toString(), factory));
    const files = {};
    fs.mkdirSync(output, { recursive: true });
    for (const name of Object.keys(previous.files)) {
        const target = name.replace(oldStem, stem);
        let raw = read(name);
        if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
            let source = raw.toString();
            if (name === oldRulesName) source = rulesSource;
            else {
                if (name === 'RevisaWiki_' + oldStem + '.js' || name.endsWith('_completo.js')) {
                    source = coreWithLocator(source, helper);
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
    const rules = require(path.join(output, oldRulesName.replace(oldStem, stem)));
    assert.equal(rules.version, version);
    assert.equal(sha(rules.factory.toString()), factoryHash);
    assert.deepEqual(rules.infoboxManifest, oldRules.infoboxManifest);
    for (const [suffix, key] of [['dados', 'packed'], ['catalogo', 'data']]) {
        const before = require(path.join(base, 'RevisaWiki_' + oldStem + '_' + suffix + '.js'));
        const after = require(path.join(output, 'RevisaWiki_' + stem + '_' + suffix + '.js'));
        assert.equal(after.version, version);
        assert.deepEqual(after[key], before[key]);
    }
    sourceInputs[path.relative(root, __filename)] = pin(fs.readFileSync(__filename));
    const manifest = { ...previous, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: sha(manifestBytes), sourceInputs, additionalRulesFunctionSha256: factoryHash, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length }));
}

build().catch(error => { console.error(error); process.exitCode = 1; });
