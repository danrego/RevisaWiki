'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const { format } = require('./v2215_compact.cjs');

const root = path.resolve(__dirname, '..');
const baseVersion = '2.23.0';
const version = '2.23.1';
const oldStem = 'v2_23_0';
const stem = 'v2_23_1';
const base = path.join(root, 'dist', baseVersion);
const output = path.resolve(process.argv[2] || path.join(root, 'dist', version));
const overlayFile = 'src/v2_23_1/syntax_context_cache.js';
const read = name => fs.readFileSync(path.join(base, name));
const sha = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: Buffer.byteLength(raw), sha256: sha(raw) });
const priorRaw = read('MANIFESTO_RUNTIME.json');
const prior = JSON.parse(priorRaw);
assert.equal(sha(priorRaw), 'f5b64c6d2227e7468e9c34e612870d08c2412b92420c7eeeba5418885f03a4ba');
assert.equal(prior.version, baseVersion);

const original = 'function v24SyntaxContext(e,t){const n=v219IndexedSyntaxContext(e,t);if(n)return n;const r=v24SyntaxScan(e.slice(0,t));return{templates:r.templates,html:r.html,tables:r.tables,links:r.links,external:r.external}}';
const overlay = fs.readFileSync(path.join(root, overlayFile), 'utf8');

function replaceOnce(source, needle, replacement) {
    assert.equal(source.split(needle).length, 2, needle);
    return source.replace(needle, () => replacement);
}

function update(source, name, patch) {
    if (name === 'RevisaWiki_' + oldStem + '.js' || name.endsWith('_completo.js')) {
        source = replaceOnce(source, original, patch);
        source = replaceOnce(source, 'function scanProtectedView(e){const t=maskProtected(e,()=>{});',
            'function v2231LegacyProtectedView(e){const t=maskProtected(e,()=>{});');

        // These readers only act on delimiters. Preserve the original branch
        // bodies, including every check for malformed or protected syntax.
        source = replaceOnce(source, "let a=0,i=false;while(a<e.length){if(e.slice(a,a+4)",
            "let a=0,i=false;const rwBraceMarker=/[<[\\]{}]/g;while(a<e.length){rwBraceMarker.lastIndex=a;const hit=rwBraceMarker.exec(e);if(!hit)break;a=hit.index;if(e.slice(a,a+4)");
        source = replaceOnce(source, 'for(let e=0;e<n.length;){const t=v24SyntaxTag(n,e);if(t){u.push(',
            'const rwScanMarker=/[<[\\]{}|\\n]/g;for(let e=0;e<n.length;){rwScanMarker.lastIndex=e;const hit=rwScanMarker.exec(n);if(!hit)break;e=hit.index;const t=v24SyntaxTag(n,e);if(t){u.push(');
        source = replaceOnce(source, 'function v219LegacySyntaxProtected(e){const t=[],n=[];for(let r=0;r<e.length;){',
            "function v219LegacySyntaxProtected(e){const t=[],n=[];for(let r=0;(r=e.indexOf('<',r))>=0;){");
        source = replaceOnce(source, 'const t=[],n=[],r=[],a=new Map,i=new Map,o=[];for(let n=0;n<e.length;){const r=v24SyntaxTag(e,n);',
            "const t=[],n=[],r=[],a=new Map,i=new Map,o=[];for(let n=0;(n=e.indexOf('<',n))>=0;){const r=v24SyntaxTag(e,n);");
        source = replaceOnce(source, 'const r=v24SyntaxMaskRanges(e,n),a=[],i=[];for(let e=0;e<r.length;){const n=v24SyntaxTag(r,e);',
            "const r=v24SyntaxMaskRanges(e,n),a=[],i=[];for(let e=0;(e=r.indexOf('<',e))>=0;){const n=v24SyntaxTag(r,e);");
        source = replaceOnce(source, "let s='';for(let n=0;n<e.length;){if(e.slice(n,n+4)",
            "let s='';for(let n=0;n<e.length;){const marker=e.indexOf('<',n);if(marker<0){s+=e.slice(n);break}s+=e.slice(n,marker);n=marker;if(e.slice(n,n+4)");

        // Native trimming has the same whitespace semantics as the former
        // trailing-whitespace regex, including for long masked spans.
        source = replaceOnce(source, 'n=/\\s*$/.exec(e)[0],r=e.slice(t.length,e.length-n.length),a=[',
            'n=e.slice(e.trimEnd().length),r=e.slice(t.length,e.length-n.length),a=[');
        source = replaceOnce(source, 'const s=o[3],l=/^\\s*/.exec(s)[0].length,c=/\\s*$/.exec(s)[0].length,u=s.slice(l,s.length-c);',
            'const u=o[3].trim();');
    }
    return source.replace(/(['"])2\.23\.0\1/g, (_, quote) => quote + version + quote)
        .replace(/RevisaWiki\.catalogs\.2\.23\.0(?![.\d])/g, 'RevisaWiki.catalogs.' + version)
        .replaceAll(oldStem, stem)
        .replace(/RevisaWiki 2\.23\.0(?=,| para)/g, 'RevisaWiki ' + version);
}

async function build() {
    const patch = (await format(overlay)).code;
    assert(!fs.existsSync(output), 'Choose a fresh output folder');
    fs.mkdirSync(output, { recursive: true });
    const files = {};
    for (const [name, expected] of Object.entries(prior.files)) {
        let raw = read(name);
        assert.deepEqual(pin(raw), expected);
        const dest = name.replace(oldStem, stem);
        if (name.endsWith('.js') && !name.startsWith('Chamada_fixa_')) {
            const text = update(raw.toString(), name, patch);
            parser.parse(text);
            assert.equal(text.normalize('NFC'), text);
            assert(!/\{\{(?:safesubst|subst)\s*:|\x7e{3}/i.test(text));
            raw = Buffer.from(text);
        }
        if (!name.endsWith('_completo.js')) assert(raw.length < 2097152, dest);
        const file = path.join(output, dest);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, raw);
        files[dest] = pin(raw);
    }
    const rules = require(path.join(output, 'RevisaWiki_' + stem + '_regras.js'));
    assert.equal(rules.version, version);
    assert.equal(sha(rules.factory.toString()), prior.additionalRulesFunctionSha256);
    for (const [suffix, key] of [['dados', 'packed'], ['catalogo', 'data']]) {
        const before = require(path.join(base, 'RevisaWiki_' + oldStem + '_' + suffix + '.js'));
        const after = require(path.join(output, 'RevisaWiki_' + stem + '_' + suffix + '.js'));
        assert.equal(after.version, version);
        assert.deepEqual(after[key], before[key]);
    }
    const script = path.relative(root, __filename);
    const runtime = { ...prior, version, distributionRevision: version, baseVersion,
        baseRuntimeManifestSha256: sha(priorRaw), sourceInputs: { [overlayFile]: pin(overlay),
            [script]: pin(fs.readFileSync(__filename)) }, files };
    fs.writeFileSync(path.join(output, 'MANIFESTO_RUNTIME.json'), JSON.stringify(runtime, null, 2) + '\n');
    console.log(JSON.stringify({ version, files: Object.keys(files).length }));
}

build().catch(error => { console.error(error); process.exitCode = 1; });
