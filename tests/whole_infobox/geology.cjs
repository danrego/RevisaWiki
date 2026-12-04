'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { verifiedGeologicDisplay } = require('../../src/whole_infobox/geology.cjs');

const api = require(path.resolve(process.argv[2], 'RevisaWiki_v2_4_3.js'));
const read = api.v2221InfoboxRead;
for (const call of ['{{Snd}}', '{{fossilrange|419|358}}', '{{Fossil range|419.5|358.75}}']) {
    assert.equal(verifiedGeologicDisplay(read(call), 'age'), true);
}
for (const call of ['{{Snd|extra}}', '{{fossilrange|358|419}}', '{{fossilrange|6700|358}}',
    '{{fossilrange|419|358|interval=358}}', '{{Convert|4|km|ft|abbr=on}}']) {
    assert.equal(verifiedGeologicDisplay(read(call), 'age'), false, call);
}
for (const call of ['{{Convert|4|km|ft|abbr=on}}', '{{convert|700|km|mi|abbr=on}}']) {
    assert.equal(verifiedGeologicDisplay(read(call), 'length'), true);
}
for (const call of ['{{Convert|four|km|ft|abbr=on}}', '{{Convert|4|cm|ft|abbr=on}}',
    '{{Convert|4|km|ft|abbr=off}}', '{{Convert|4|km|ft|abbr=on|sigfig=5}}']) {
    assert.equal(verifiedGeologicDisplay(read(call), 'length'), false, call);
}

console.log(JSON.stringify({ geologicControls: 14, wikipediaWrites: 0 }));
