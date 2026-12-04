'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] || 'dist/2.4');
const manifest = require(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
assert(['2.4', '2.4.1', '2.4.2', '2.4.3'].includes(manifest.version));

function run(test, ...args) {
    const result = spawnSync(process.execPath, [path.resolve(__dirname, test), ...args], {stdio:'inherit'});
    if (result.error) throw result.error;
    assert.equal(result.status, 0, test);
}

for (const mode of ['core', 'complete']) {
    const filename = 'RevisaWiki_v' + manifest.version.replaceAll('.', '_') + (mode === 'complete' ? '_completo' : '') + '.js';
    const runtimeFile = path.join(runtime, filename);
    for (const test of ['performance', 'archive', 'discussion', 'infoboxes']) {
        run('../v23_release/' + test + '.cjs', runtime, mode);
    }
    for (const test of ['structure_release', 'inference', 'demo']) run(test + '.cjs', runtime, mode);
    for (const test of ['adjustment_recovery', 'category_banner', 'biography24']) {
        run('../v231/' + test + '.cjs', runtime, mode);
    }
    run('notes.cjs', runtimeFile);
    run('../v23_release/collections.cjs', mode, runtimeFile);
    run('../v2238_final.cjs', runtime, mode);
}
run('../v223/run.cjs', runtime);
console.log(JSON.stringify({version:manifest.version,status:'passed',wikipediaWrites:0}));
