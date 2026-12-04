'use strict';

function verifiedGeologicDisplay(call, kind) {
    if (kind === 'age') {
        if (call.title === 'Snd' && !call.fields.length) return true;
        if (!['Fossilrange', 'Fossil range'].includes(call.title) || call.fields.length !== 2 ||
            call.fields.some(field => !field.positional || !/^\d{1,4}(?:\.\d{1,3})?$/u.test(field.value.trim()))) return false;
        const [older, younger] = call.fields.map(field => Number(field.value.trim()));
        return older <= 4600 && older >= younger;
    }
    if (kind !== 'length' || call.title !== 'Convert' || call.fields.length !== 4) return false;
    const [amount, from, to, label] = call.fields;
    if (!amount.positional || !from.positional || !to.positional || label.positional ||
        label.key !== 'abbr' || label.value.trim() !== 'on') return false;
    const value = amount.value.trim();
    const units = from.value.trim() + ':' + to.value.trim();
    return /^\d{1,7}(?:\.\d{1,3})?$/u.test(value) && ['km:ft', 'km:mi'].includes(units);
}

module.exports = { verifiedGeologicDisplay };
