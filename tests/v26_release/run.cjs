'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2] ?? 'dist/2.6');
const manifest = require(path.join(runtime, 'MANIFESTO_RUNTIME.json'));
assert.equal(manifest.version, '2.6');
for (const [name, expected] of Object.entries(manifest.files)) {
    const raw = fs.readFileSync(path.join(runtime, name));
    assert.deepEqual({ bytes: raw.length, sha256: createHash('sha256').update(raw).digest('hex') }, expected, name);
}

function run(suite, format) {
    const args = [path.join(__dirname, suite), runtime, ...(format ? [format] : [])];
    const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status || 1);
}

run('syntax.cjs');
for (const format of ['split', 'complete']) {
    for (const suite of ['interface.cjs', 'layout.cjs', 'references.cjs', '../v251/archive.cjs']) run(suite, format);
}
