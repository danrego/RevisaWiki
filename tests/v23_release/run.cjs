'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] || 'dist/2.3');
const run = (name, args) => {
    const result = spawnSync(process.execPath, [path.resolve(__dirname, name), ...args], { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, name);
};

for (const mode of ['core', 'complete']) {
    const filename = 'RevisaWiki_v2_3' + (mode === 'complete' ? '_completo' : '') + '.js';
    for (const test of ['performance.cjs', 'infoboxes.cjs', 'archive.cjs', 'discussion.cjs']) {
        run(test, [runtime, mode]);
    }
    run('collections.cjs', [mode, path.join(runtime, filename)]);
    run('../v2238_final.cjs', [runtime, mode]);
}
run('../v223/run.cjs', [runtime]);
console.log(JSON.stringify({ version: '2.3', status: 'passed', wikipediaWrites: 0 }));
