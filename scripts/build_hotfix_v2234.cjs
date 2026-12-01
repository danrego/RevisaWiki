'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { format, saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.3';
const version = '2.23.4';
const oldStem = 'v2_23_3';
const stem = 'v2_23_4';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), '9cd13ffe816d849f63771eede279d565b47e311c7631b7d8a154316a21768754');
assert.equal(previous.version, baseVersion);

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.3\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.3(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.3(?=,| para)/g, 'RevisaWiki ' + version);
}

function patchAnalysis(core, helpers) {
    const renamed = new Map([
        ['v219NativeReferenceObserver', 'v2234ReadNativeReferences'],
        ['v219QuotedTemplateRanges', 'v2234ReadQuotedTemplates'],
        ['v24SyntaxHash', 'v2234ReadSyntaxHash'],
        ['parsedTemplate', 'v2234ReadTemplate'],
    ]);
    const changes = [];
    function collect(node) {
        if (!node || typeof node.type !== 'string') return;
        if (node.type === 'FunctionDeclaration' && renamed.has(node.id.name)) {
            changes.push({ start: node.id.start, end: node.id.end, text: renamed.get(node.id.name) });
        }
        if (node.type === 'FunctionDeclaration' && node.id.name === 'v2217ProjectionKey') {
            changes.push({ start: node.start, end: node.end, text:
                "function v2217ProjectionKey(e,t){try{return ni(t).key+'\\u0000'+e}catch{return null}}" });
        }
        for (const value of Object.values(node)) {
            if (Array.isArray(value)) value.forEach(collect);
            else collect(value);
        }
    }
    collect(parser.parse(core));
    assert.equal(changes.length, renamed.size + 1);
    for (const { start, end, text } of changes.sort((a, b) => b.start - a.start)) {
        core = core.slice(0, start) + text + core.slice(end);
    }
    const observer = core.indexOf('function v2234ReadNativeReferences(');
    const end = core.indexOf('function v219NativeReferenceBraceView(', observer);
    assert(observer >= 0 && end > observer);
    let body = core.slice(observer, end);
    const call = /v219NativeReferenceRendererContext\(([^,]+),([^,]+),([^,]+),([^,()]+)\)/.exec(body);
    assert(call, 'Reference owner lookup');
    const [expression, view, offset, parsed, context] = call;
    const declaration = new RegExp('\\b' + context + '=new Map(?:\\(\\))?;');
    const anchor = declaration.exec(body);
    assert(anchor, 'Per-observation template index');
    body = replaceOnce(body, anchor[0], anchor[0] + 'const outside=v2234OutsideTemplateScope(' + parsed + ');');
    body = replaceOnce(body, expression, '(outside(' + offset + ')??' + expression + ')');
    core = core.slice(0, observer) + body + core.slice(end);
    return replaceOnce(core, 'const api={v2233RetainedComponents:',
        helpers + 'const api={v2233RetainedComponents:');
}

function patchRecovery(core) {
    core = replaceOnce(core, "'neutralReferenceNames','moveNamedRefs','bareReferences'",
        "'neutralReferenceNames','bareReferences'");
    const groups = core.indexOf('const V2214_RECOVERY_GROUPS=');
    const end = core.indexOf('function v2214RecoveryOptions(', groups);
    assert(groups >= 0 && end > groups);
    const groupCode = core.slice(groups, end);
    const last = groupCode.lastIndexOf(']]]);');
    assert(last > 0);
    const insert = groups + last + 2;
    core = core.slice(0, insert) + ",['reference-moves',['moveNamedRefs']]" + core.slice(insert);

    const start = core.indexOf('function*v2214RecoverLocalAdjustment(');
    const finish = core.indexOf('function v2214', start + 1);
    assert(start >= 0 && finish > start);
    let body = core.slice(start, finish);
    body = replaceOnce(body, "calculationSteps({...e,v2214Trial:true})",
        "calculationSteps({...e,v2214Trial:true,v2234DeferCount:true})");
    body = replaceOnce(body, "calculationSteps({...e,options:cfg,v2214Trial:true,localSafetyOptionsSnapshot:",
        "calculationSteps({...e,options:cfg,v2214Trial:true,v2234DeferCount:true,localSafetyOptionsSnapshot:");
    const fastRetry = "if(v2234RelocationRejected(a,n)){const selected=V2214_RECOVERY_GROUPS.map(e=>e[0]).filter(e=>e!=='reference-moves'),cfg=v2214RecoveryOptions(n,selected);if(cfg)try{const candidate=yield*calculationSteps({...e,options:cfg,v2214Trial:true,v2234DeferCount:true,localSafetyOptionsSnapshot:JSON.stringify(cfg)}),certificate=v2214RecoveryCertificate(e.source,n,cfg,selected,r);if(certificate&&v219AutomaticResultSafety(e.source,candidate,r).accepted)return{...candidate,automaticRecovery:certificate}}catch(error){if(error?.noFallback)throw error}}";
    body = replaceOnce(body, 'let o=null,s=[];', fastRetry + 'let o=null,s=[];');
    core = core.slice(0, start) + body + core.slice(finish);
    core = replaceOnce(core, "if(e.kind==='adjust'&&!e.v2214Trial)return yield*v2214RecoverLocalAdjustment(e);",
        "if(e.kind==='adjust'&&!e.v2214Trial){const t=yield*v2214RecoverLocalAdjustment(e);return bh(e,t)}");
    return replaceOnce(core, 'return bh(e,d)}function calculate(',
        'return e.v2234DeferCount?d:bh(e,d)}function calculate(');
}

function patchCheckpoint(core) {
    // A full, accepted result wins regardless of the speculative checkpoint.
    // Calculate the checkpoint only on the existing recovery paths.
    const begin = core.indexOf("const l=await computeLocal(r,{kind:'adjust',source:t,originalSource:t,options:o,v2215Checkpoint:true});");
    const finish = core.indexOf("let u=await computeLocal(r,", begin);
    assert(begin >= 0 && finish > begin);
    const original = core.slice(begin, finish);
    const load = "let backup;const checkpoint=()=>backup??=(async()=>{if(!o)return null;" + original.replace(
        'r.v2215Checkpoint=c;', 'return c;return null;') + "})();";
    const tryBegin = core.lastIndexOf('try{await v2222EnsureLoadedBase(r);', begin);
    assert(tryBegin >= 0);
    core = core.slice(0, tryBegin) + load + core.slice(tryBegin, begin) + core.slice(finish);
    core = replaceOnce(core, "if(u.text===t&&r.v2215Checkpoint){const e=r.v2215Checkpoint,a=JSON.parse(",
        "if(u.text===t){const e=await checkpoint(),a=JSON.parse(");
    core = replaceOnce(core, "if(n===v211FreshnessKey(currentOptions(false))&&v219AutomaticResultSafety(t,e,v219SafetyTaskContext(r)).accepted",
        "if(e&&n===v211FreshnessKey(currentOptions(false))&&v219AutomaticResultSafety(t,e,v219SafetyTaskContext(r)).accepted");
    core = replaceOnce(core, "if(!a&&r.v2215Checkpoint){try{", "if(!a&&!o?.noFallback){try{");
    return replaceOnce(core, 'const o=r.v2215Checkpoint;if(!v219AutomaticResultSafety(t,o,',
        'const o=await checkpoint();if(!o||!v219AutomaticResultSafety(t,o,');
}


async function build() {
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    for (const [name, expected] of Object.entries(previous.files)) assert.deepEqual(pin(read(name)), expected);
    const modulePath = 'src/v2_23_4/analysis_reads.js';
    const recoveryPath = 'src/v2_23_4/recovery.js';
    const referencePath = 'src/v2_23_4/reference_reads.js';
    const moduleSource = fs.readFileSync(path.join(root, modulePath), 'utf8');
    const recoverySource = fs.readFileSync(path.join(root, recoveryPath), 'utf8');
    const referenceSource = fs.readFileSync(path.join(root, referencePath), 'utf8');
    const rulesName = 'RevisaWiki_' + oldStem + '_regras.js';
    const oldRulesSource = read(rulesName).toString();
    const oldRules = require(path.join(base, rulesName));
    const oldFactory = oldRules.factory.toString();
    assert.equal(sha(oldFactory), previous.additionalRulesFunctionSha256);
    const factory = replaceOnce(oldFactory, 'const Vr={',
        '\n' + saveSafeJavaScript(referenceSource).code + '\nconst Vr={v2234CopyReferenceRead,');
    const factoryHash = sha(factory);
    const rulesSource = bump(replaceOnce(oldRulesSource, oldFactory, factory));
    const helpers = (await format(moduleSource + '\n' + recoverySource)).code;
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
                    source = patchCheckpoint(patchRecovery(patchAnalysis(source, helpers)));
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
        sourceInputs: { [modulePath]: pin(moduleSource), [recoveryPath]: pin(recoverySource),
            [referencePath]: pin(referenceSource), [path.relative(root, __filename)]: pin(fs.readFileSync(__filename)) },
        additionalRulesFunctionSha256: factoryHash, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ version, runtimeFiles: Object.keys(files).length }));
}

build().catch(error => { console.error(error); process.exitCode = 1; });
