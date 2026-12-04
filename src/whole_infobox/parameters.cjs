'use strict';

function createParameterReaders(record, inputs, controls, spellings, consumed) {
    const fieldKey = key => {
        if (key.length > 120 || !/^[\p{Script=Latin}\p{M}\d _\t-]+$/u.test(key) || !/\p{Script=Latin}/u.test(key)) return '';
        return key.normalize('NFD').replace(/[\p{M} _\t-]/gu, '').toLowerCase();
    };
    const add = (index, name, value) => {
        const key = fieldKey(name);
        if (!key) return;
        const owners = index.get(key) || new Set();
        owners.add(value);
        index.set(key, owners);
    };
    const unique = (index, name) => {
        const owners = index.get(fieldKey(name));
        return owners?.size === 1 ? owners.values().next().value : undefined;
    };
    const source = new Map();
    const target = new Map();
    const protectedTarget = new Map();
    const aliases = record.parameterAliases || {};
    for (const [key, output] of inputs) {
        add(source, key, output);
        add(target, key, output);
    }
    for (const [output, keys] of Object.entries(aliases)) {
        for (const id of keys) {
            const key = spellings[id];
            add(source, key, output);
            add(target, key, output);
        }
    }
    for (const key of [...consumed, ...(record.protectedTargetFields || [])]) {
        add(protectedTarget, key, inputs.get(key) || key);
    }
    const special = new Set([
        ...(record.require || []), ...Object.keys(record.select || {}),
        ...(record.officialLabelSource ? [record.officialLabelSource] : []),
    ]);
    const expected = record.context ? Object.keys(record.context.fields) : [...special];
    const expectedSet = new Set(expected);
    const expectedNames = new Map();
    const expectedSlots = new Map();
    for (const key of expected) {
        add(expectedNames, key, key);
        for (const alias of record.context?.parameterAliases?.[key] || []) add(expectedNames, alias, key);
        const output = inputs.get(key);
        if (!output) continue;
        const names = expectedSlots.get(output) || [];
        names.push(key);
        expectedSlots.set(output, names);
    }
    const keep = new Set([
        ...controls, ...(record.omittedEmpty || []), ...(record.protectedSourceFields || []),
        ...Object.keys(record.select || {}), ...(record.commentOnlyFields || []),
        ...(record.representedFields || []),
    ]);
    const reserved = new Map();
    for (const key of keep) if (!inputs.has(key) && !expectedSet.has(key)) add(reserved, key, key);
    const acceptedNative = new Set(consumed);
    const canonicalForeign = (key, output) => {
        const names = expectedSlots.get(output);
        return names?.length === 1 ? names[0] : names?.length ? key : output;
    };
    const compoundFields = record.compound === 'football-career'
        ? ['youth_years', 'youth_clubs', 'years', 'clubs', 'caps', 'goals',
            'national_years', 'national_team', 'national_caps', 'national_goals']
        : (record.columnGroups || []).flatMap(group => group.prefixes);
    const compoundNames = new Map();
    if (compoundFields.length) {
        for (const prefix of compoundFields) {
            for (let i = 1; i <= 30; i++) add(compoundNames, prefix + i, prefix + i);
        }
    }
    const compoundKeys = new Set([
        ...compoundFields, ...controls,
        ...(record.compound ? ['image', 'caption', 'upright', 'image_size', 'imagesize', 'image_upright',
            'alt', 'image_alt', 'position', 'term_start', 'term_end', 'monarch'] : []),
        ...(record.fixedCompound?.sources || []), ...(record.fixedCompound?.conflicts || []),
    ]);
    for (const key of compoundKeys) add(compoundNames, key, key);

    function sourceField(key) {
        if (expectedSet.has(key) || controls.has(key)) return key;
        const direct = inputs.get(key);
        if (direct) {
            const names = expectedSlots.get(direct);
            return names?.length === 1 ? names[0] : key;
        }
        if (reserved.has(fieldKey(key))) return key;
        const owned = expectedNames.get(fieldKey(key));
        if (owned?.size > 1) return key;
        const expectedName = unique(expectedNames, key);
        const compoundName = unique(compoundNames, key);
        const output = unique(source, key);
        if (expectedName !== undefined) {
            if (source.has(fieldKey(key)) && (output === undefined || inputs.get(expectedName) !== output)) return key;
            return expectedName;
        }
        if (compoundName !== undefined && !source.has(fieldKey(key))) return compoundName;
        return output === undefined ? key : canonicalForeign(key, output);
    }

    function targetField(key, normalized = fieldKey(key)) {
        if (!normalized) return null;
        const candidates = target.get(normalized);
        const protectedFields = protectedTarget.get(normalized);
        if (!candidates && !protectedFields) return null;
        const owners = new Set([...(candidates || []), ...(protectedFields || [])]);
        const output = owners.size === 1 ? owners.values().next().value : null;
        // A contextual generic layout is only valid for its verified full input.
        const supported = output && Object.hasOwn(record.fields, output) && record.target !== 'Infocaixa' &&
            (!record.context || acceptedNative.has(output));
        return { output, supported, owners };
    }

    return { sourceField, targetField, normalizeField: fieldKey };
}

module.exports = { createParameterReaders };
