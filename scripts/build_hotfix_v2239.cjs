'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.8', version = '2.23.9';
const oldStem = '2_23_8', stem = '2_23_9';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), '84397c0e5d14cb1282424e33095009376cd1657825ad96ccf6d1ab7e830807b6');
assert.equal(previous.version, baseVersion);
assert(!fs.existsSync(output), 'Choose a fresh output folder');

const overlayNames = [
    'portal_evidence.js', 'reference_repairs.js', 'performance.js', 'optional_reads.js', 'university_fields.js',
];
const sourceInputs = new Map(overlayNames.map(name => {
    const file = 'src/v2_23_9/' + name;
    return [file, fs.readFileSync(path.join(root, file), 'utf8')];
}));

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.8\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.8(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.8(?=,| para)/g, 'RevisaWiki ' + version);
}

function patchFactory(before) {
    const text = saveSafeJavaScript([...sourceInputs.values()].join('\n')).code;
    const blocks = parser.parse(text).program.body;
    const factory = parser.parseExpression(before);
    function declarationName(node) {
        if (node.type === 'FunctionDeclaration') return node.id.name;
        if (node.type === 'VariableDeclaration' && node.declarations.length === 1) return node.declarations[0].id.name;
    }
    const byName = new Map(factory.body.body.map(node => [declarationName(node), node]).filter(([name]) => name));
    const edits = [], newBlocks = [];
    for (const node of blocks) {
        const code = text.slice(node.start, node.end);
        const original = byName.get(declarationName(node));
        if (original) edits.push({ start: original.start, end: original.end, code });
        else newBlocks.push(code);
    }
    for (const { start, end, code } of edits.sort((left, right) => right.start - left.start)) {
        before = before.slice(0, start) + code + before.slice(end);
    }
    const citationCheck = 'v2238IndependentLiteralCitation(source, node, ref, context)';
    assert.equal(before.split(citationCheck).length, 3);
    before = before.replaceAll(citationCheck, 'v2238IndependentLiteralCitation(source, node, ref, context, cfg)');
    before = replaceOnce(before, 'return v222EditsPlan(source, [...edits, ...legacy]).edits;',
        'const previous = [...edits, ...legacy];\n    return v222EditsPlan(source, [...previous, ...v2239ReferenceDefaultTitleEdits(source, cfg, previous)]).edits;');
    before = replaceOnce(before, 'for(const e of Cr.keyRules||[]){if(o.title!==e.owner||!v2221InfoboxPin(e.native))continue;',
        'for(const e of v2239FocusedKeyRules(o.title,i,Cr.keyRules||[])){if(o.title!==e.owner||!v2221InfoboxPin(e.native))continue;');
    return replaceOnce(before, 'const Vr={', newBlocks.join('\n') + '\nconst Vr={v2239OptionalRead,');
}

function patchCore(source) {
    source = replaceOnce(source, 'function v24SyntaxProtected(e){return v219ProtectedSyntax(e)}',
        'function v24SyntaxProtected(e,t){return v219ProtectedSyntax(e,t)}');
    source = replaceOnce(source, 'function v219ProtectedSyntax(e){const t=e.length>=8192;',
        'function v219ProtectedSyntax(e,r){const t=e.length>=8192;');
    source = replaceOnce(source, 'return{view:n.view,ranges:n.ranges.map(e=>({...e})),unclosed:n.unclosed.map(e=>({...e}))}',
        'return r===true?n:{view:n.view,ranges:n.ranges.map(e=>({...e})),unclosed:n.unclosed.map(e=>({...e}))}');
    source = replaceOnce(source, '!inRange(e.start,n.filter(t=>t.start<e.start||t.end>e.end))',
        '!n.some(t=>t.start<=e.start&&e.start<t.end&&(t.start<e.start||t.end>e.end))');
    source = replaceOnce(source, 'const n=[];e.preflightRequests=n;const remember=e=>{n.push(e);return e};async function cachedRead',
        'const remember=t=>ya.v2239OptionalRead(e,t);async function cachedRead');
    source = replaceOnce(source, 'const read=async t=>{e.preflightRequests.push(t);try{const n=await t;e.guard();return n}finally{e.preflightRequests=e.preflightRequests.filter(e=>e!==t)}};',
        'const read=t=>ya.v2239OptionalRead(e,t);');
    return replaceOnce(source, 'e.preflightRequests||=[];e.preflightRequests.push(p);try{const v=await p;e.guard();l={time:Date.now(),data:v};if(_h.size>=25)_h.clear();_h.set(s,l)}finally{e.preflightRequests=e.preflightRequests.filter(e=>e!==p)}',
        'const v=await ya.v2239OptionalRead(e,p);l={time:Date.now(),data:v};if(_h.size>=25)_h.clear();_h.set(s,l)');
}

const oldRulesName = 'RevisaWiki_v' + oldStem + '_regras.js';
const oldRulesSource = read(oldRulesName).toString();
const oldRules = require(path.join(base, oldRulesName));
const oldFactory = oldRules.factory.toString();
assert.equal(sha(oldFactory), previous.additionalRulesFunctionSha256);
const factory = patchFactory(oldFactory);
parser.parseExpression(factory);
const factoryHash = sha(factory);
const rulesSource = bump(replaceOnce(oldRulesSource, oldFactory, factory));

const files = {};
for (const [name, expected] of Object.entries(previous.files)) {
    let raw = read(name);
    assert.deepEqual(pin(raw), expected, name);
    const target = name.replace(oldStem, stem);
    if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
        let code = raw.toString();
        if (name === oldRulesName) code = rulesSource;
        else {
            if (name.endsWith('_completo.js')) code = replaceOnce(code, oldRulesSource, rulesSource);
            if (name === 'RevisaWiki_v' + oldStem + '.js' || name.endsWith('_completo.js')) code = patchCore(code);
        }
        code = bump(code).replaceAll(previous.additionalRulesFunctionSha256, factoryHash);
        parser.parse(code);
        assert.equal(code.normalize('NFC'), code);
        assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(code));
        raw = Buffer.from(code);
    }
    if (!name.endsWith('_completo.js')) assert(raw.length < 2_097_152, target);
    const file = path.join(output, target);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, raw);
    files[target] = pin(raw);
}
const rules = require(path.join(output, oldRulesName.replace(oldStem, stem)));
assert.equal(rules.version, version);
assert.equal(sha(rules.factory.toString()), factoryHash);
assert.deepEqual(rules.infoboxManifest, oldRules.infoboxManifest);
const sources = Object.fromEntries([...sourceInputs].map(([name, code]) => [name, pin(code)]));
sources[path.relative(root, __filename)] = pin(fs.readFileSync(__filename));
const manifest = { ...previous, version, distributionRevision: version, baseVersion,
    baseRuntimeManifestSha256: sha(manifestBytes), sourceInputs: sources, additionalRulesFunctionSha256: factoryHash, files };
fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length, coreBytes: files['RevisaWiki_v' + stem + '.js'].bytes }));
