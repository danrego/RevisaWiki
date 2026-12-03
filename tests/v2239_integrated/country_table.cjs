'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const parser = require('@babel/parser');

const target = path.resolve(process.argv[2] || 'dist/2.23.9');
const baseline = path.resolve(__dirname, '../../dist/2.23.8');
const source = fs.readFileSync(path.join(baseline, 'RevisaWiki_v2_23_8.js'), 'utf8');
const start = source.indexOf("Object.freeze([['Andorra','AD'");
const end = source.indexOf(']]);', start) + 3;
assert(start >= 0 && end > start);
const rows = parser.parseExpression(source.slice(start, end)).arguments[0].elements;
const inputs = [...new Set(rows.flatMap(row => row.elements[2].value.split('|')))];

function results(folder, stem, complete) {
    const program = `
        const fs = require('node:fs'), path = require('node:path');
        const [folder, stem, mode] = process.argv.slice(1);
        const api = require(path.join(folder, stem + (mode === 'complete' ? '_completo' : '') + '.js'));
        const values = JSON.parse(fs.readFileSync(0, 'utf8'));
        console.log(JSON.stringify(values.map(value => [
            api.v2217CountryTarget(value), api.v2217CountryTarget(value, false)
        ])));
    `;
    const run = spawnSync(process.execPath, ['-e', program, folder, stem, complete ? 'complete' : 'core'], {
        input: JSON.stringify(inputs), encoding: 'utf8'
    });
    assert.equal(run.status, 0, run.stderr);
    return JSON.parse(run.stdout);
}
const expected = results(baseline, 'RevisaWiki_v2_23_8', false);
for (const complete of [false, true]) assert.deepEqual(results(target, 'RevisaWiki_v2_23_9', complete), expected);
console.log(JSON.stringify({ suite: 'country-table-relocation', inputs: inputs.length, wikipediaWrites: 0 }));
