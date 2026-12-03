'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.resolve(process.argv[2] || 'dist/2.23.9.1');
const mode = process.argv[3] || 'core';
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'MANIFESTO_RUNTIME.json')));
const stem = 'RevisaWiki_v' + manifest.version.replaceAll('.', '_');
const api = require(path.join(dir, stem + (mode === 'complete' ? '_completo' : '') + '.js'));
assert.equal(api.version, '2.23.9.1');
const header = fields => '{{PD}}\n{{Marca de projeto|' + fields + '}}\n';
const defaults = { ...api.defaults, namespaceNumber: 1, discussionPage: true, contentModel: 'wikitext',
    pageTitle: 'Discussão:Exemplo', autoPreview: false, registryDoiCheck: false };
const run = (source, cfg = {}) => api.calculate({ kind: 'adjust', source, originalSource: source,
    options: { ...defaults, ...cfg } });
const cases = [
    ['missing overall quality before two verified projects',
        'Ciência da computação|?|Inteligência artificial|?', '?|Ciência da computação|?|Inteligência artificial|?'],
    ['single-project input on the normal additions path', 'Ciência da computação|?', '?|Ciência da computação|?|Biografia|?',
        { v2221TalkArticleSource: '{{Portal3|Biografias|Ciência da computação}}' }],
    ['already corrupted input with an orphan question mark and a duplicate',
        'Ciência da computação|?|?|Biografia|?|Ciência da computação|?|Tecnologias de informação|?',
        '?|Ciência da computação|?|Biografia|?|Tecnologias de informação|?'],
    ['an extra orphan question mark after a valid quality', '?|?|Ciência da computação|?', '?|Ciência da computação|?'],
    ['already corrupted input with only an orphan tail', 'Ciência da computação|?|?', '?|Ciência da computação|?'],
    ['real project importance in a shifted layout', 'Ciência da computação|3|Inteligência artificial|2',
        '?|Ciência da computação|3|Inteligência artificial|2'],
    ['project recovered before bot cleanup', 'Ciência da computação|2|bot=?/20120401|rev=20120401',
        '?|Ciência da computação|2'],
    ['recent human date and rating retained', 'Ciência da computação|2|rev=20251201',
        '?|Ciência da computação|2|rev=20251201'],
    ['valid assessment fields unchanged', '2|Ciência da computação|3|Inteligência artificial|2',
        '2|Ciência da computação|3|Inteligência artificial|2'],
    ['unverified positional interpretation unchanged', 'Tema livre sem confirmação|3',
        'Tema livre sem confirmação|3'],
    ['explicit numbered or named quality kept if ambiguous', '1=Ciência da computação|2=?|qualidade=2',
        '1=Ciência da computação|2=?|qualidade=2'],
    ['a shifted comment is kept', 'Ciência da computação<!-- comentário -->|?',
        '?|Ciência da computação<!-- comentário -->|?'],
    ['conflicting human importance is kept', '?|Esportes|3|Deportes|2',
        '?|Esportes|3|Deportes|2'],
    ['companion project remains distinct', '2|Desportos|?|Esportes|4|Eventos multidesportivos|2',
        '2|Desportos|4|Eventos multidesportivos|2'],
    ['computation aliases with a separate AI mark', '?|Informática|?|Computação|2|Inteligência artificial|?',
        '?|Informática|2|Inteligência artificial|?'],
    ['case-sensitive independent native marks are distinct', '?|ciência da computação|?|Tecnologias de informação|4',
        '?|ciência da computação|?|Tecnologias de informação|4'],
    ['an imported project misspelling has a verified destination', '?|Deportos|2', '?|Esporte|2'],
    ['a category of related projects is not a substitute', '?|Esporte|?|Automobilismo|3',
        '?|Esporte|?|Automobilismo|3'],
    ['native alias outside sports and computation', '?|Culinária|2|Alimentos|?',
        '?|Culinária|2'],
    ['article portals cannot add an equivalent alias again', '?|Esportes|2', '?|Esportes|2',
        { v2221TalkArticleSource: '{{Portal3|Desporto}}' }],
];
for (const [name, input, expected, cfg] of cases) {
    const before = header(input);
    const result = run(before, cfg);
    assert.equal(result.text, header(expected), name);
    assert.deepEqual(result.preservation, [], name);
    assert.equal(result.localCompositionSafety.accepted, true, name);
    assert.equal(run(result.text, cfg).text, result.text, name + ' is idempotent');
    if (result.text !== before) assert(result.retainedAdjustments.count > 0, name);
    else assert.equal(result.retainedAdjustments.count, 0, name);
}
const first = run(header(cases[0][1]));
assert.equal(first.retainedAdjustments.count, 1, 'one retained overall quality insertion');
assert.equal(api.v2222DiscussionSummary(header(cases[0][1]), first.text, defaults), '{{Marca de projeto}}');

const multiple = '{{PD}}\n{{Marca de projeto|?|Desportos|?}}\n{{Marca de projeto|?|Esportes|3|Cinema|2}}\n';
assert.equal(run(multiple).text, header('?|Desportos|3|Cinema|2'));
const conflict = multiple.replace('Desportos|?', 'Desportos|4');
assert.equal(run(conflict).text, conflict);
const simple = header(cases[0][1]);
for (const cfg of [{ sectionOnly: true }, { auxiliaryTemplates: false },
    { namespaceNumber: 0, discussionPage: false }]) {
    assert(run(simple, cfg).text.includes('{{Marca de projeto|' + cases[0][1] + '}}'));
}
const literal = '{{PD}}\n<nowiki>{{Marca de projeto|' + cases[0][1] + '}}</nowiki>\n';
assert(run(literal).text.includes(literal.slice(literal.indexOf('<nowiki>')).trimEnd()));
const translated = '{{Traduzido|página=Example|cód_idioma=en|oldid=123}}\n';
const body = '\n== Comentário ==\nTexto humano com pontuação preservada.\n';
assert.equal(run(simple + translated + body).text, header(cases[0][2]) + translated + body);
console.log(JSON.stringify({ suite: 'discussion-project-slots', version: api.version,
    mode, cases: cases.length + 8, wikipediaWrites: 0 }));
