'use strict';

function packInfoboxParameters(contracts, entries) {
    const consumers = [];
    const consumerIds = new Map();
    const spellings = [];
    const spellingIds = new Map();
    const idOf = spelling => {
        if (!spellingIds.has(spelling)) {
            spellingIds.set(spelling, spellings.length);
            spellings.push(spelling);
        }
        return spellingIds.get(spelling);
    };
    const routes = new Map(entries.map(entry => [JSON.stringify([entry.source, entry.target]), entry]));
    const records = contracts.map(({ provenance, nativeFixture, nativeFixtures, inventoryTarget, consumed, ...record }) => {
        // Variants for the same native reader share its ownership list.
        if (consumed) {
            const key = JSON.stringify(consumed);
            if (!consumerIds.has(key)) {
                consumerIds.set(key, consumers.length);
                consumers.push(consumed);
            }
            record.consumedIndex = consumerIds.get(key);
        }
        const route = routes.get(JSON.stringify([record.source || '', record.target]));
        if (!route) return record;
        const aliases = {};
        for (const [output, ...choices] of route.fields) {
            if (!Object.hasOwn(record.fields, output)) continue;
            const original = JSON.stringify([...record.fields[output]].sort());
            const match = choices.find(([keys]) => JSON.stringify(keys) === original);
            if (match) aliases[output] = match[1].map(idOf);
        }
        if (Object.keys(aliases).length) record.parameterAliases = aliases;
        if (route.sourceGuards) record.protectedSourceFields = route.sourceGuards;
        if (route.targetGuards) record.protectedTargetFields = route.targetGuards;
        return record;
    });
    return { records, spellings, consumers };
}

function packConsumerLists(lists) {
    const counts = new Map();
    for (const list of lists) {
        for (const name of list) counts.set(name, (counts.get(name) || 0) + 1);
    }
    const dictionary = [];
    const indices = new Map();
    for (const [name, count] of [...counts.entries()].sort((a, b) => b[1] - a[1])) {
        const bytes = Buffer.byteLength(JSON.stringify(name));
        const index = dictionary.length;
        const indexBytes = String(index).length;
        if (count * (bytes - indexBytes) <= bytes + 1) continue;
        dictionary.push(name);
        indices.set(name, index);
    }
    const encoded = lists.map(list => list.map(name => indices.get(name) ?? name));
    return { dictionary, encoded };
}

module.exports = { packInfoboxParameters, packConsumerLists };
