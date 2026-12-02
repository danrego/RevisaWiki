'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const parser = require('@babel/parser');
const { saveSafeJavaScript } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.6', version = '2.23.7';
const oldStem = 'v2_23_6', stem = 'v2_23_7';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const read = name => fs.readFileSync(path.join(base, name));
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = value => ({ bytes: Buffer.byteLength(value), sha256: sha(value) });
const manifestBytes = read('MANIFESTO_RUNTIME.json');
const previous = JSON.parse(manifestBytes);
assert.equal(sha(manifestBytes), 'fac8e1f4a8a84703c0407cc5e7ddb15aa30f68fcb790ab0418b7fd1db662a3f8');
assert.equal(previous.version, baseVersion);

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, 'Expected one source span at ' + before.slice(0, 100));
    return source.replace(before, () => after);
}

function bump(source) {
    return source.replace(/(['"])2\.23\.6\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.6(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.6(?=,| para)/g, 'RevisaWiki ' + version);
}

const sourceFiles = ['blockquotes.js', 'bibliography_editions.js', 'reference_footer.js', 'infobox_flags.js', 'flag_readers.json']
    .map(name => 'src/v2_23_7/' + name);
const sourceInputs = Object.fromEntries(sourceFiles.map(name => [name, fs.readFileSync(path.join(root, name))]));

function patchRules(factory) {
    const noteReader = 'function v2236ReferenceLayoutNeutral(raw, title) {';
    factory = replaceOnce(factory, noteReader, noteReader +
        '\n    const extra = v2237ReferenceLayoutContract(raw, title); if (extra !== null) return extra;');
    const producer = 'hasBody: node.depth === 0';
    factory = replaceOnce(factory, producer, producer + ' || v2237ReferenceVisibleWeatherNote(source, tree.nodes, node)');
    factory = replaceOnce(factory, 'n.close||n.typo||!v2221ReferenceOutside(e,n.start,n.end,r)', 'n.close||n.typo');
    factory = replaceOnce(factory, 'if(l===n.raw)continue;o.push({start:n.start',
        'if(l===n.raw||!v2221ReferenceOutside(e,n.start,n.end,r))continue;o.push({start:n.start');
    factory = replaceOnce(factory, 'const i=n(e,o),a=O(i),s=new Map;',
        'if(!o.length)return o;const i=n(e,o),a=O(i),s=new Map;');

    factory = replaceOnce(factory,
        'i=o&&(Mr.civilFlagFields[o.name]||fr[o.name]);if(!i||!v222FlagCivilian(e,o,cfg))return t;',
        'i=o&&v2237FlagFields(e,o,cfg,Mr.civilFlagFields[o.name]||fr[o.name]);if(!i)return t;');
    factory = replaceOnce(factory, 'a.fields.filter(e=>e.key===l.key).length!==1||!X(o,l))continue;',
        'a.fields.filter(e=>e.key===l.key).length!==1||!X(o,l)&&!v2237FlagNativeField(o,l))continue;');
    const begin = 'p=r(v).nodes.filter(e=>e.depth===0),m=[];if(p.length!==1)continue;';
    const finish = 'targetText:b}})}return{...t,text:n(e,s),edits:s}}';
    const at = factory.indexOf(begin), end = factory.indexOf(finish, at);
    assert(at >= 0 && end > at);
    factory = replaceOnce(factory, factory.slice(at, end + finish.length),
        'p=r(v).nodes.filter(e=>e.depth===0),m=v2237FlagValue(d,v,p,cr);if(!m.length)continue;' +
        "const x=n(d,m);s.push({start:c+f+1,end:o.node.start+l.end,text:x,count:m.length,kind:'v222-flag-country-text',proof:" +
        '{sourceHash:t.sourceHash,template:o.name,field:l.key,sourceCall:m.map(x=>x.key),targetText:x}})}return{...t,text:n(e,s),edits:s}}');
    const evidence = JSON.parse(sourceInputs['src/v2_23_7/flag_readers.json']);
    const overlays = 'const V2237_FLAG_NATIVE_DATA=' + JSON.stringify(evidence) + ';\n' +
        sourceFiles.filter(file => file.endsWith('.js')).map(file => sourceInputs[file].toString()).join('\n');
    return replaceOnce(factory, 'const Vr={', '\n' + saveSafeJavaScript(overlays).code +
        '\nconst Vr={v2237BlockquoteEnd,v2237ReferenceCallEdits,');
}

function patchCore(code) {
    code = replaceOnce(code, "a=o?n.lastIndex:e.length;if(!o){i=true;t('Bloco ",
        "a=o?(r.name==='blockquote'&&ya.v2237BlockquoteEnd(e,r.end,_)||n.lastIndex):e.length;if(!o){i=true;t('Bloco ");
    code = replaceOnce(code, 'i=n?t.lastIndex:e.length;o=!!n',
        "i=n?(a.name==='blockquote'&&ya.v2237BlockquoteEnd(e,a.end,_)||t.lastIndex):e.length;o=!!n");
    const begin = 'function v2217ReferenceCallEdits(e,cfg={}){';
    const start = code.indexOf(begin), end = code.indexOf('function v2217ReferenceHeadingChain(', start);
    assert(start >= 0 && end > start && !code.slice(start + begin.length, end).includes('function '));
    return replaceOnce(code, code.slice(start, end),
        begin + 'return ya.v2237ReferenceCallEdits(e,cfg,v2217BibleCall,v2217CitationCall,v2217CitationEditionCall)}');
}

assert(!fs.existsSync(output), 'Choose a fresh output folder');
for (const [name, expected] of Object.entries(previous.files)) assert.deepEqual(pin(read(name)), expected);
const oldRulesName = 'RevisaWiki_' + oldStem + '_regras.js';
const oldRulesSource = read(oldRulesName).toString();
const oldRules = require(path.join(base, oldRulesName));
const oldFactory = oldRules.factory.toString();
assert.equal(sha(oldFactory), previous.additionalRulesFunctionSha256);
const factory = patchRules(oldFactory);
parser.parseExpression(factory);
const factoryHash = sha(factory);
const rulesSource = bump(replaceOnce(oldRulesSource, oldFactory, factory));
const files = {};
fs.mkdirSync(output, { recursive: true });
for (const name of Object.keys(previous.files)) {
    const target = name.replace(oldStem, stem);
    let raw = read(name);
    if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
        let source = raw.toString();
        if (name === oldRulesName) source = rulesSource;
        else {
            if (name.endsWith('_completo.js')) source = replaceOnce(source, oldRulesSource, rulesSource);
            if (name === 'RevisaWiki_' + oldStem + '.js' || name.endsWith('_completo.js')) source = patchCore(source);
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
    const old = require(path.join(base, 'RevisaWiki_' + oldStem + '_' + suffix + '.js'));
    const updated = require(path.join(output, 'RevisaWiki_' + stem + '_' + suffix + '.js'));
    assert.equal(updated.version, version);
    assert.deepEqual(updated[key], old[key]);
}
const sources = Object.fromEntries(Object.entries(sourceInputs).map(([name, raw]) => [name, pin(raw)]));
sources[path.relative(root, __filename)] = pin(fs.readFileSync(__filename));
const manifest = { ...previous, version, distributionRevision: version, baseVersion,
    baseRuntimeManifestSha256: sha(manifestBytes), sourceInputs:sources, additionalRulesFunctionSha256:factoryHash, files };
fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify({ version, runtimeFiles:Object.keys(files).length, coreBytes:files['RevisaWiki_' + stem + '.js'].bytes }));
