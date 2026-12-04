'use strict';

function verifiedSportMeasurement(call, kind) {
    if (kind !== 'height' && kind !== 'weight') return false;
    const inputs = new Map(call.fields.map(field => [field.key, field.value.trim()]));
    if (inputs.size !== call.fields.length) return false;

    const number = value => /^\d{1,3}(?:\.\d{1,3})?$/u.test(value || '') && Number(value) > 0;
    const feet = value => /^[1-8]$/u.test(value || '');
    const inches = value => /^(?:[0-9]|1[01])$/u.test(value || '');
    if (call.title === 'Height' && kind === 'height') {
        return (inputs.size === 1 && number(inputs.get('m')) && Number(inputs.get('m')) <= 3) ||
            (inputs.size === 2 && feet(inputs.get('ft')) && inches(inputs.get('in')));
    }
    if (call.title !== 'Convert' ||
        !call.fields.every(field => field.positional || field.key === 'abbr' && inputs.get('abbr') === 'on')) return false;

    const args = call.fields.filter(field => field.positional).map(field => inputs.get(field.key));
    if (args.length > 3 && args.at(-1) === '0') args.pop();
    if (kind === 'height' && args.length === 5) {
        return feet(args[0]) && args[1] === 'ft' && inches(args[2]) && args[3] === 'in' && args[4] === 'cm';
    }
    if (args.length !== 3 || !number(args[0])) return false;
    const [amount, unit, output] = args;
    if (kind === 'height') {
        return output === 'ftin' &&
            (unit === 'm' && Number(amount) <= 3 || unit === 'cm' && Number(amount) <= 300);
    }
    return unit === 'kg' && ['lb', 'stlb', 'lb stlb', 'stlb lb'].includes(output) ||
        ['lb', 'lbs'].includes(unit) && output === 'kg';
}

function wrestlingMeasurement(core, kind) {
    if (kind !== 'height' && kind !== 'weight') return null;
    // The typed reader validates an existing call. Leave its spelling and
    // rounding choices in place.
    if (core.startsWith('{{')) return core;
    const measurement = kind === 'height' ?
        /^([1-8]) ft ([0-9]|1[01]) in(?=\s*(?:<ref\b|<!--|$))/u.exec(core) :
        /^(\d{2,3}(?:\.\d{1,2})?) (lbs?|kg)(?=\s*(?:<ref\b|<!--|$))/u.exec(core);
    if (!measurement) return null;

    const [literal, amount, unit] = measurement;
    if (!Number(amount)) return null;
    const conversion = kind === 'height' ? [amount, 'ft', unit, 'in', 'cm'] :
        [amount, unit, unit === 'kg' ? 'lb' : 'kg'];
    return '{{Convert|' + conversion.join('|') + '|0|abbr=on}}' + core.slice(literal.length);
}

module.exports = { verifiedSportMeasurement, wrestlingMeasurement };
