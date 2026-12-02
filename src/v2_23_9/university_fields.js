const V2239_UNIVERSITY_FIELDS_NATIVE = {
    revision: 72732061,
    sha256: '6386a4a75e0674f11cab2bfa1c08f2ab4cc597df6f11218ba37097aa4c1c70b4',
};
const V2239_UNIVERSITY_FIELDS = [
    ['língua_nativa', 'nome_nativo_ling', ['nome_nativo_ling']],
    ['nome_anterior', 'nomes_anteriores', ['nomes_anteriores']],
    ['corpo_docente', 'docentes', ['Professores', 'professores', 'n_professores', 'docentes']],
    ['doutorado', 'estud_doutorado', ['doutoramento', 'estud_doutorado']],
    ['rótulo_livre', 'etiqueta_livre', ['etiqueta_livre']],
].map(([source, target, conflicts]) => ({
    owner: 'Info/Universidade', source, target, conflicts, native: V2239_UNIVERSITY_FIELDS_NATIVE,
}));

function v2239FocusedKeyRules(owner, fields, rules) {
    if (owner !== 'Info/Universidade') return rules;
    const selected = V2239_UNIVERSITY_FIELDS.filter(rule => {
        const value = fields.find(field => !field.positional && field.key === rule.source)?.value.trim();
        if (!value) return false;
        if (rule.source !== 'língua_nativa') return true;
        const name = fields.find(field => !field.positional && field.key === 'nome_nativo');
        return !!name?.value.trim() && /^[a-z]{2,3}(?:-[A-Za-z]{4})?(?:-(?:[A-Za-z]{2}|[0-9]{3}))?$/.test(value);
    });
    return selected.length ? rules.concat(selected) : rules;
}
