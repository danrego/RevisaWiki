'use strict';

// For a citation reached through an approved active-value template alias.
// Produces the old repair's exact value edit, or the exact original call.
function normalizeMediaAccessRegistration(raw, options, { read, plan, confirm }) {
    if (options.citations === false || options.multilingual === false) return raw;
    const citation = read(raw);
    if (!citation || !['Cite book', 'Citar livro'].includes(citation.title)) return raw;
    const field = citation.fields.find(x => !x.positional &&
        ['url-access', 'acessourl'].includes(x.key) && x.value.trim() === 'registration');
    if (!field) return raw;

    const change = plan(raw, options);
    if (change.edits.length !== 1 || change.edits[0].ruleId !== 'v221CitationURLAccessValue') return raw;
    if (!confirm(raw, change.text, change, options)) return raw;
    const expected = raw.slice(0, field.valueStart) + field.value.replace('registration', 'registro') +
        raw.slice(field.valueEnd);
    return change.text === expected ? expected : raw;
}

module.exports = { normalizeMediaAccessRegistration };
