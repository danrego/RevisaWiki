'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const tests = path.resolve(__dirname, '..');
const root = path.resolve(tests, '..');
const distribution = path.resolve(process.argv[2] || path.join(root, 'dist', '2.23.9'));
const version = JSON.parse(fs.readFileSync(path.join(distribution, 'MANIFESTO_RUNTIME.json'))).version;
assert.equal(version, '2.23.9');

function run(test, args) {
    const result = spawnSync(process.execPath, [path.join(tests, test), ...args], { stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, test);
}

for (const mode of ['core', 'complete']) {
    const suffix = mode === 'complete' ? '_completo' : '';
    run('v2238_final.cjs', [distribution, mode]);
    run('v2239_integrated/preflight.cjs', [distribution, mode]);
    run('v2239_integrated_performance.cjs', [distribution, suffix]);
    run('v2239_integrated_preservation.cjs', [path.join(distribution, 'RevisaWiki_v2_23_9' + suffix + '.js')]);
}
run('v2239_integrated/country_table.cjs', [distribution]);
run('v223/run.cjs', [distribution]);
console.log(JSON.stringify({ version, status: 'passed', wikipediaWrites: 0 }));
