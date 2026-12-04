'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] || 'dist/2.5');
const rawManifest = fs.readFileSync(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
const manifest = JSON.parse(rawManifest);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
assert.equal(manifest.version, '2.5');
assert.equal(manifest.distributionRevision, '2.5');
assert(!manifest.testBuild);

for (const [name, expected] of Object.entries(manifest.files)) {
    const actual = fs.readFileSync(path.join(runtime, name));
    assert.deepEqual({ bytes: actual.length, sha256: hash(actual) }, expected, name);
}
function run(file, ...args) {
    const result = spawnSync(process.execPath, [path.join(__dirname, file), ...args], { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, file);
}
assert.equal(require(path.join(runtime, 'RevisaWiki_v2_5_regras.js')).version, '2.5');
run('preservation.cjs', runtime);
for (const mode of ['core', 'complete']) {
    for (const suite of ['classification.cjs', 'content.cjs', 'execution-archive.cjs',
        '../v231/biography24.cjs', '../v243/quotation_boundaries.cjs', '../whole_infobox/adjustment.cjs',
        '../v23_release/archive.cjs', '../v23_release/infoboxes.cjs', '../v24/structure_release.cjs', '../v24/inference.cjs']) {
        run(suite, runtime, mode);
    }
    const file = 'RevisaWiki_v2_5' + (mode === 'complete' ? '_completo' : '') + '.js';
    const api = require(path.join(runtime, file));
    assert.equal(api.version, '2.5');
    const citation = require('../v2222/reference_citation_regression.cjs').run(api);
    assert.equal(citation.fixtures, 92);
    const nativeFields = require('../v2222/citation_consumer_contracts.cjs').run(api);
    assert.equal(nativeFields.cases, 150);
}
run('../v242/notes.cjs', runtime, '2.5');
console.log(JSON.stringify({ version: manifest.version, status: 'passed',
    runtimeManifestSha256: hash(rawManifest), coreAndComplete: true, wikipediaWrites: 0 }));
