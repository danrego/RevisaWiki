'use strict';

const assert = require('node:assert/strict');
const { verifiedSportMeasurement, wrestlingMeasurement } = require('../../src/whole_infobox/quantity.cjs');

function call(title, values) {
    let position = 0;
    const fields = values.map(arg => {
        const named = Array.isArray(arg);
        return named ? { key: arg[0], value: arg[1], positional: false } :
            { key: String(++position), value: arg, positional: true };
    });
    return { title, fields };
}

for (const [kind, args, title = 'Convert'] of [
    ['height', ['5', 'ft', '8', 'in', 'cm', '0', ['abbr', 'on']]],
    ['height', ['1.92', 'm', 'ftin', ['abbr', 'on']]],
    ['height', ['183', 'cm', 'ftin', '0', ['abbr', 'on']]],
    ['height', [['ft', '5'], ['in', '6']], 'Height'],
    ['height', [['in', '0'], ['ft', '6']], 'Height'],
    ['height', [['m', '1.66']], 'Height'],
    ['weight', ['143', 'lb', 'kg', '0']],
    ['weight', ['187', 'lbs', 'kg', '0', ['abbr', 'on']]],
    ['weight', ['109', 'kg', 'stlb', ['abbr', 'on']]],
    ['weight', ['88', 'kg', 'lb stlb', '0', ['abbr', 'on']]],
    ['weight', ['111', 'kg', 'stlb lb', ['abbr', 'on']]],
]) {
    assert(verifiedSportMeasurement(call(title, args), kind), JSON.stringify(args));
}

for (const [kind, args, title = 'Convert'] of [
    ['height', ['5', 'ft', '12', 'in', 'cm']],
    ['height', ['5', 'ft', '8', 'in', 'lb']],
    ['height', ['4.8', 'm', 'ftin']],
    ['height', ['0', 'cm', 'ftin']],
    ['height', ['-1', 'm', 'ftin']],
    ['height', [['ft', '5'], ['ft', '6'], ['in', '6']], 'Height'],
    ['height', [['ft', '5'], ['in', '06']], 'Height'],
    ['height', [['m', '1.66'], ['ft', '5']], 'Height'],
    ['height', [['m', '{{Some template}}']], 'Height'],
    ['weight', ['143', 'lb', 'kg', '3']],
    ['weight', ['143', 'lb', 'kg', ['abbr', 'off']]],
    ['weight', ['143', 'lb', 'kg', ['disp', 'out']]],
    ['weight', ['143', 'lb', ['3', 'kg']]],
    ['weight', ['143', 'lb', 'g']],
    ['weight', ['143', 'lb', 'kg', ['abbr', 'on'], ['abbr', 'on']]],
    ['weight', [['m', '1.66']], 'Height'],
    ['weight', ['143', 'lb', 'kg'], 'Mudar'],
    [undefined, ['143', 'lb', 'kg']],
]) {
    assert.equal(verifiedSportMeasurement(call(title, args), kind), false, JSON.stringify(args));
}

assert.equal(wrestlingMeasurement('5 ft 8 in', 'height'), '{{Convert|5|ft|8|in|cm|0|abbr=on}}');
assert.equal(wrestlingMeasurement('143 lb<ref name="billed"/>', 'weight'),
    '{{Convert|143|lb|kg|0|abbr=on}}<ref name="billed"/>');
assert.equal(wrestlingMeasurement('187 lbs <!-- altura anunciada -->', 'weight'),
    '{{Convert|187|lbs|kg|0|abbr=on}} <!-- altura anunciada -->');
assert.equal(wrestlingMeasurement('{{Height|ft=5|in=6}}', 'height'), '{{Height|ft=5|in=6}}');
assert.equal(wrestlingMeasurement('5 ft 8 in (walking)', 'height'), null);
assert.equal(wrestlingMeasurement('5 ft 15 in', 'height'), null);
assert.equal(wrestlingMeasurement('143 lb / 160 lb', 'weight'), null);
assert.equal(wrestlingMeasurement('00 lb', 'weight'), null);
assert.equal(wrestlingMeasurement('143 in', 'weight'), null);

console.log('Typed infobox measurement tests passed');
