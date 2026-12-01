// Audited ptwiki layout calls. The opening templates use their fields as
// presentation settings. Keep heading, free-form CSS and unknown fields opaque.
// Div col 54733928, InícioRef 69705531, closing div -fim 53629928.
const V2236_REFERENCE_LAYOUT = new Map([
    ['Div col', ['1', '2', 'col', 'cols', 'colunas', 'colwidth', 'separador', 'pequeno', 'small']],
    ['InícioRef', ['1', 'colwidth', 'largcol', 'larguracol', 'indent', 'indentar', 'indentação',
        'fontenormal', 'normalfont']],
    ['Refbegin', ['1', 'colwidth', 'largcol', 'larguracol', 'indent', 'indentar', 'indentação',
        'fontenormal', 'normalfont']],
    ['Div col fim', []],
    ['Div col end', []],
    ['RefFim', []],
    ['Refend', []],
]);

// These native navigation boxes contain links, labels and presentation
// options without calling either of Cite's reference tags.
// Revolução Cultural 72066001, Economia da China 73591769.
const V2236_REFERENCE_NAVIGATION = new Set(['Revolução Cultural', 'Economia da China']);

function v2236ReferenceLayoutNeutral(raw, title) {
    const keys = V2236_REFERENCE_LAYOUT.get(title);
    const navigation = V2236_REFERENCE_NAVIGATION.has(title);
    if (!keys && !navigation) return false;
    const call = v2221LayoutFields(raw);
    if (!call) return false;
    if (navigation) {
        return call.fields.every(field => field.key === 'state' &&
            /^(?:autocollapse|collapsed|expanded|plain|off)?$/.test(field.value.trim()));
    }
    return call.fields.every(field => keys.includes(field.key) &&
        /^(?:\d{1,3}(?:\.\d{1,2})?(?:px|em|rem|%)?|yes|no|sim|não|nao|s|n|true|false)?$/i.test(field.value.trim()));
}
