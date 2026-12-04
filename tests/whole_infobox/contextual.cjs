'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const distribution = process.argv.includes('complete') ? '_completo' : '';
const candidate = path.resolve(process.argv[2], 'RevisaWiki_v2_4_3' + distribution + '.js');
const api = require(candidate);
const tail = "\n\n'''Verbete''' tem fonte.<ref name=\"controle\">Fonte de controle.</ref>\n\n<references />\n";

const adjust = (box, pageTitle, config={}) => {
    const source = box + tail;
    const options = {...api.defaults, pageTitle, namespaceNumber: 0, contentModel: 'wikitext',
        autoPreview: false, registryDoiCheck: false, ...config};
    const result = api.calculate({kind: 'adjust', source, originalSource: source, options});
    assert(result.localCompositionSafety?.accepted, pageTitle);
    assert.deepEqual(result.preservation, [], pageTitle);
    assert(result.text.includes('<ref name="controle">Fonte de controle.</ref>'), pageTitle);
    assert(result.text.includes('{{Referências}}'), pageTitle);
    return result.text;
};

// enwiki oldid 1365033893. The initial unnamed values have distinct roles.
const bilateral = '{{Infobox bilateral relations|Japan–Laos|Japan|Laos}}';
const relation = 'Japan–Laos relations';
const placed = adjust(bilateral, relation);
const box = api.v2221InfoboxRead(placed.slice(0, placed.indexOf('}}') + 2));
assert.equal(box.title, 'Info/Relações bilaterais');
assert.deepEqual(
    Object.fromEntries(box.fields.filter(f => ['país1', 'país2', 'mapa', 'mapa_tamanho', 'cor1', 'cor2'].includes(f.key))
        .map(f => [f.key, f.value.trim()])),
    {'país1': 'Japão', 'país2': 'Laos', mapa: 'Japan Laos Locator.png', mapa_tamanho: '250px',
        cor1: '#339933', cor2: '#E08020'}
);
assert.match(adjust(bilateral, 'Outras relações'), /\{\{Infobox bilateral relations/u);
assert.match(adjust(bilateral, relation, {automaticInfoboxValues: false}), /\{\{Infobox bilateral relations/u);
assert.match(adjust('{{Infobox bilateral relations|1=Japan–Laos|2=Japan|3=Laos}}', relation), /\{\{Infobox bilateral relations/u);
assert.match(adjust('{{Infobox bilateral relations|Japan–Laos|Japan|Laos|2=Laos}}', relation), /\{\{Infobox bilateral relations/u);

// enwiki oldid 1347454039. Both editions use this name, but the author
// hyperlink needs a new destination and the target supports autoridade.
const species = '\n{{Speciesbox\n| image =\n| genus = Glenea\n| species = iriei\n| authority = [[Masao Hayashi|Hayashi]], 1971\n| synonyms = \n}}';
const localized = adjust(species, 'Glenea iriei');
assert.match(localized, /autoridade\s*=\s*\[\[:en:Masao Hayashi\|Hayashi\]\], 1971/u);
assert.match(adjust(species, 'Glenea completa'), /authority\s*=/u);
assert.match(adjust(species, 'Glenea iriei', {v2221InfoboxSourceWiki: 'fr'}), /authority\s*=/u);
assert.match(adjust(species.replace('1971','1972'), 'Glenea iriei'), /authority\s*=/u);
const protectedSpecies = '<nowiki>' + species + '</nowiki>';
assert(adjust(protectedSpecies, 'Glenea iriei').includes(protectedSpecies));

console.log(JSON.stringify({suite: 'whole-infobox-context', distribution: distribution || 'split', checks: 10}));
