'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const historical = path.resolve(__dirname, '../v22391_talk.cjs');
const original = fs.readFileSync(historical, 'utf8');
const lock = "assert.equal(api.version, '2.23.9.1');";
assert.equal(original.split(lock).length, 2, 'Run the unchanged historical discussion cases');
const runner = new Module(historical, module);
runner.filename = historical;
runner.paths = Module._nodeModulePaths(path.dirname(historical));
const { version } = require(path.resolve(process.argv[2] || 'dist/2.3', 'MANIFESTO_RUNTIME.json'));
runner._compile(original.replace(lock, 'assert.equal(api.version, ' + JSON.stringify(version) + ');'), historical);
