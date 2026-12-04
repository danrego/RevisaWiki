'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.2');
const { version } = require(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
const expectedVersion = process.argv[3] || '2.4.2';
assert(['2.4.2', '2.4.3'].includes(expectedVersion));
assert.equal(version, expectedVersion);
const stem = 'RevisaWiki_v' + version.replaceAll('.', '_');

function run(file, ...args) {
    const result = spawnSync(process.execPath, [path.resolve(__dirname, file), ...args], { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, file);
}

run('../v24/release.cjs', runtime);
for (const mode of ['core', 'complete']) {
    run('infobox.cjs', runtime, mode, expectedVersion);
    const filename = stem + (mode === 'complete' ? '_completo' : '') + '.js';
    run('../v241/recovery.cjs', path.join(runtime, filename));
}
run('notes.cjs', runtime, expectedVersion);
console.log(JSON.stringify({version, status:'passed', wikipediaWrites:0}));
