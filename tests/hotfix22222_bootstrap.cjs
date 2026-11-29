'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const dist = path.resolve(process.argv[2] || path.join(__dirname, '../dist/2.22.2.2'));
const fixture = path.join(__dirname, 'v2221/bootstrap_contract.cjs');
const original = fs.readFileSync(fixture, 'utf8');
assert.equal(createHash('sha256').update(original).digest('hex'),
    'a083521448c59831c74ed6fbead21dd26e5f01a287459f2bfeb84a263a54479c');
process.env.REVISAWIKI_RELEASE_DIR = dist;
process.env.REVISAWIKI_RELEASE_MANIFEST = path.join(dist, 'MANIFESTO_RUNTIME.json');
const code = original.replaceAll('2.22.1', '2.22.2.2').replaceAll('2_22_1', '2_22_2_2');
const fixtureModule = new Module(fixture, module);
fixtureModule.filename = fixture;
fixtureModule.paths = Module._nodeModulePaths(path.dirname(fixture));
fixtureModule._compile(code, fixture);
