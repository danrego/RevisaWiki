'use strict';

function normalizeProvedArchivePrimary(raw, options, { read, plan, confirm }) {
    const cite = read(raw);
    if (!cite || !['Cite web', 'Citar web'].includes(cite.title)) return null;
    const fields = cite.fields;
    const hasArchiveIntent = fields.some(field => /^(?:archive|arquiv|data.?arquiv|dead|datali$|status.?url|url.?(?:morta|morto|status|estado))/iu.test(field.key));
    if (!hasArchiveIntent) return raw;
    if (options.citations === false || options.citationRepairs === false ||
        options.multilingual === false || options.automaticParameterNames === false) return null;
    if (fields.some(field => field.positional) || new Set(fields.map(field => field.key)).size !== fields.length) return null;

    const states = fields.filter(field => /^(?:dead|datali$|status.?url|url.?(?:morta|morto|status|estado))/iu.test(field.key));
    if (states.length !== 1) return null;
    const state = states[0];
    const core = state.value.trim();
    const alreadyNative = state.key === 'urlmorta' && core === 'sim';
    if (!alreadyNative && !(state.key === 'url-status' && core === 'dead')) return null;
    const valueStart = state.valueStart + state.value.indexOf(core);
    const swap = (key, value) => raw.slice(0, state.keyStart) + key + raw.slice(state.keyEnd, valueStart) +
        value + raw.slice(valueStart + core.length);
    const foreign = alreadyNative ? swap('url-status', 'dead') : raw;
    const native = alreadyNative ? raw : swap('urlmorta', 'sim');
    const proposal = plan(foreign, options);
    if (!proposal || proposal.edits.length !== 1 || proposal.text !== native) return null;
    const [edit] = proposal.edits;
    if (edit.kind !== 'source-proved-native-archive-state' ||
        edit.proof?.reader !== 'Módulo:Citar web' || edit.proof.oldid !== 48965255 ||
        edit.proof.sourceValue !== 'dead' || edit.proof.targetValue !== 'sim' ||
        !confirm(foreign, native, proposal, options)) return null;
    return native;
}

module.exports = { normalizeProvedArchivePrimary };
