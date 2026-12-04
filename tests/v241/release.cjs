'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.1');
const { version } = require(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
assert.equal(version, '2.4.1');

function run(file, ...args) {
    const result = spawnSync(process.execPath, [path.resolve(__dirname, file), ...args], { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, file);
}

run('../v24/release.cjs', runtime);
for (const mode of ['core', 'complete']) {
    const script = path.join(runtime, 'RevisaWiki_v2_4_1' + (mode === 'complete' ? '_completo' : '') + '.js');
    run('infobox.cjs', runtime, mode);
    run('notes.cjs', runtime, mode);
    run('recovery.cjs', script);
}
run('performance.cjs', runtime);
console.log(JSON.stringify({ version, status: 'passed', wikipediaWrites: 0 }));
