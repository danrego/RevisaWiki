'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.3');
assert.equal(require(path.join(runtime, 'MANIFESTO_RUNTIME.json')).version, '2.4.3');

function run(file, ...args) {
    const result = spawnSync(process.execPath, [path.resolve(__dirname, file), runtime, ...args],
        { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, file);
}

run('quotation_boundaries.cjs', 'core');
run('quotation_boundaries.cjs', 'complete');
run('../v242/release.cjs', '2.4.3');
