'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.7', version = '2.23.8';
const oldStem = '2_23_7', stem = '2_23_8';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), '9023bc78aeaf72d89efc55a1886ddf8b09f9b58af8525be436c037528d0493d8');
assert.equal(previous.version, baseVersion);
assert(!fs.existsSync(output), 'Choose a fresh output folder');

const overlayNames = ['archive_boundary.js', 'archive_queue.js', 'archive_editor.js',
    'bibliography_editions.js', 'talk_cleanup.js', 'portal_evidence.js'];
const sourceInputs = new Map(overlayNames.map(name => {
    const file = 'src/v2_23_8/' + name;
    return [file, fs.readFileSync(path.join(root, file), 'utf8')];
}));

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.7\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.7(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.7(?=,| para)/g, 'RevisaWiki ' + version);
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
    const summaryPattern = byName.get('V223_SUMMARY');
    assert(summaryPattern);
    const edits = [{ start: summaryPattern.start, end: summaryPattern.end, code: '' }], newBlocks = [];
    for (const node of blocks) {
        const code = text.slice(node.start, node.end);
        const original = byName.get(declarationName(node));
        if (original) edits.push({ start: original.start, end: original.end, code });
        else newBlocks.push(code);
    }
    for (const { start, end, code } of edits.sort((left, right) => right.start - left.start)) {
        before = before.slice(0, start) + code + before.slice(end);
    }
    const previousOwnerCheck = 'if (!v2217ReferenceLiteralCall(source, node, context) && !v223HtmlBankAllows(source, node, ref, context)) continue;';
    before = replaceOnce(before, previousOwnerCheck,
        'if (!v2217ReferenceLiteralCall(source, node, context) && !v223HtmlBankAllows(source, node, ref, context) && (localOnly || !v2238IndependentLiteralCitation(source, node, ref, context))) continue;');
    const apply = 'function v223ArchiveApply(current, archive, cfg) {';
    before = replaceOnce(before, apply, apply + '\n    if (!archive.matches.length) return { text: current, changes: [] };');
    const stages = 'function v222CoreStages(){const e=[';
    before = replaceOnce(before, stages, stages + "['talk-indent','v2238TalkIndentPlan','v2238TalkIndentProof'],");
    const countBoundary = 's+=p.filter(e=>e.node&&e.node.raw!==e.raw)';
    before = replaceOnce(before, 'if(h===e)return[];' + countBoundary,
        "if(h===e||g&&e.startsWith(g)&&e.slice(g.length).replace(/^(?:[ \\t]*\\r?\\n)+/,'')===m)return[];" + countBoundary);
    const removePortal = "if(m)for(const e of r)t.push({start:e.start,end:e.end,text:'',count:1,kind:'talk-converted-portal-token'})";
    before = replaceOnce(before, 'const m=v!==null&&s;const g=[];',
        'const m=v!==null&&s,tail=m?v2238TalkPortalTail(e,r):-1;const g=[];');
    before = replaceOnce(before, removePortal,
        "if(tail>=0)t.push({start:tail,end:r.at(-1).end,text:'',count:r.length,kind:'talk-converted-portal-token'});else " + removePortal);
    before = replaceOnce(before, "text:g.join('\\n')+'\\n',count:(c?0:1)",
        "text:g.join('\\n')+(tail===0?'':'\\n'),count:(c?0:1)");
    before = replaceOnce(before, 'const i=[];if(o.length===1){const t=o[0],n=t.owner.title;',
        'const i=v2238PortalEvidence(e,cfg,r);if(o.length===1){const t=o[0],n=t.owner.title;');
    return replaceOnce(before, 'const Vr={', newBlocks.join('\n') + '\nconst Vr={v2238TalkIndentPlan,v2238TalkIndentProof,');
}

function patchCore(source) {
    const first = "apply('biography-footer-v223',ya.v223BiographyPlan,ya.v223BiographyProof);";
    source = replaceOnce(source, first, "apply('talk-indent',ya.v2238TalkIndentPlan,ya.v2238TalkIndentProof);" + first);
    source = replaceOnce(source, 'const i=r+(a?', 'if(t.length===1&&!t[0].start&&t[0].raw===r)return[];const i=r+(a?');
    source = replaceOnce(source, 'if(s===e)return[];let l=0,c=0;for(const e of r)',
        'if(s===e||e.startsWith(i))return[];let l=0,c=0;for(const e of r)');
    const owner = 'let v2238ArchiveOwner=null;function v2238ArchiveActive(){return !!(Ph&&Ph===v2238ArchiveOwner&&Ph.isConnected)}';
    source = replaceOnce(source, 'function updateBusyControls(){v2215ProgressIndicator();const e=Qh||qh;',
        owner + 'function updateBusyControls(){v2215ProgressIndicator();const e=Qh||qh||v2238ArchiveActive();');
    source = replaceOnce(source, "Ph.setAttribute('aria-busy',String(e))", "Ph.setAttribute('aria-busy',String(Qh||qh))");
    source = replaceOnce(source, ".ajg-apply-choices').forEach(t=>{t.disabled=e}", ".ajg-apply-choices,.ajg-archive-gated').forEach(t=>{t.disabled=e}");
    source = replaceOnce(source, 'cancelLocalAnalysis();if(Qh||qh)return;const e=editor()',
        'cancelLocalAnalysis();if(Qh||qh||v2238ArchiveActive())return;const e=editor()');
    source = replaceOnce(source, 's.disabled=Qh||qh||!l', 's.disabled=Qh||qh||v2238ArchiveActive()||!l');
    source = replaceOnce(source, 'function showAppliedChanges(){if(Qh||qh)', 'function showAppliedChanges(){if(Qh||qh||v2238ArchiveActive())');
    source = replaceOnce(source, 'function beginLocalAnalysis(e,t,n){if(Qh||qh)', 'function beginLocalAnalysis(e,t,n){if(Qh||qh||v2238ArchiveActive())');
    source = replaceOnce(source, 'Oh.disabled=Qh||qh;', 'Oh.disabled=Qh||qh||v2238ArchiveActive();');
    source = replaceOnce(source, 'isBusy:()=>Qh||qh,cancel()', 'isBusy:()=>Qh||qh||v2238ArchiveActive(),cancel()');
    return replaceOnce(source, 'busy:()=>Qh||qh,mw,document:root.document',
        'busy:()=>Qh||qh,archiveBusy:(p,a)=>{if(a)v2238ArchiveOwner=p;else if(v2238ArchiveOwner===p)v2238ArchiveOwner=null;updateBusyControls()},mw,document:root.document');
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
            if (code.includes('function v223ReadLauncher')) {
                code = replaceOnce(code, "'Arquivar referências' : 'Archive references'",
                    "'Buscar cópias arquivadas' : 'Find archived copies'");
            }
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
