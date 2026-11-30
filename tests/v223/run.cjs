'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const dist = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.0'));
const cases = [
    ['features.cjs', 'core'], ['features.cjs', 'complete'],
    ['biography.cjs', 'core'], ['biography.cjs', 'complete'],
    ['legacy.cjs', 'core'], ['legacy.cjs', 'complete'], ['legacy.cjs', 'bootstrap'],
];
for (const [file, mode] of cases) {
    const result = spawnSync(process.execPath, [path.join(__dirname, file), dist, mode], { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, file + ' in ' + mode);
}
