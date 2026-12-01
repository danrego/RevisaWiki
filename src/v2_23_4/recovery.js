// A rejected relocation can be retried separately from the other reference
// repairs. The restricted result still requires the usual certificates.
function v2234RelocationRejected(initial, options) {
    return options.moveNamedRefs === true &&
        initial?.changes?.some(change => change.id === 'namedRefs') &&
        initial.preservation?.some(row => row.code === 'lost-repaired-reference' ||
            row.code === 'lost-native-citation-language');
}
