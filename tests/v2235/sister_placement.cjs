'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dir = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.5'));
const mode = process.argv[3] || 'core';
assert(['core', 'complete'].includes(mode));
const suffix = (mode === 'complete' ? '_completo' : '') + '.js';
const { version } = require(path.join(dir, 'MANIFESTO_RUNTIME.json'));
assert(['2.23.5', '2.23.6'].includes(version));
const api = require(path.join(dir, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix));
const previous = require(path.join(__dirname, '../../dist/2.23.4/RevisaWiki_v2_23_4' + suffix));
assert.equal(api.version, version);
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const calculate = (source, cfg = options) => api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
const links = ['* [https://example.org/dados?app=true&lang=pt Dados]', '* [https://example.org/outros Outros]'];
const related = '== Ver também ==\n* [[Tema relacionado]]\n\n';
const external = '== Ligações externas ==\n';
const box = '{{Commonscat|Example|Exemplo}}';
const make = (rows, prefix = related) => prefix + external + rows.join('\n') + '\n';
const verifySafe = (before, result) => {
    assert.deepEqual(result.preservation, []);
    assert.equal(api.v219AutomaticResultSafety(before, result).accepted, true);
    assert.equal(result.retainedAdjustments.pending, false);
};

let moves = 0;
let preserved = 0;
for (const raw of [box, '{{Correlatos|commonscat=Example|wikidata=Q42}}', '{{Commons|Example}}',
    '{{Wikcionário|exemplo}}', '{{Wikisource|Exemplo}}', '{{Wikiquote|Exemplo}}',
    '{{Wikiversidade|Curso/Exemplo}}', '{{Wikivoyage|Exemplo}}', '{{WikiNews|Exemplo}}']) {
    const before = make([links[0], '* ' + raw, links[1]]);
    const expected = make(links, related.replace('\n*', '\n' + raw + '\n*'));
    const plan = api.v2221LayoutSistersPlan(before, options);
    assert.equal(plan.text, expected);
    assert(api.v2221LayoutSistersProof(before, expected, plan, options));
    assert(!api.v2221LayoutSistersProof(before, expected + 'X', plan, options));
    const result = calculate(before);
    assert.equal(result.text, expected);
    verifySafe(before, result);
    assert.equal(result.retainedAdjustments.count, 1);
    assert.equal(calculate(expected).text, expected);
    moves++;
}

for (const [origin, rows] of [['short-list', links], ['long-list', Array.from({ length: 10 }, (_, i) =>
    '* [https://example.org/recurso/' + i + ' Recurso ' + i + ']')]]) {
    const withBox = [rows[0], '* ' + box, ...rows.slice(1)];
    for (const body of [withBox, ['{{Colunas-lista|2|2=', ...withBox, '}}'],
        ['{{Div col|colunas=2}}', ...withBox, '{{Div col fim}}']]) {
        const before = make(body);
        const result = calculate(before);
        verifySafe(before, result);
        assert(result.text.startsWith('== Ver também ==\n' + box + '\n'), origin);
        assert.equal(result.text.split(box).length, 2);
        assert.deepEqual(result.text.match(/^\* \[https:\/\/example\.org[^\r\n]+/gm), rows);
        assert.equal(result.text.includes('{{Colunas-lista'), rows.length >= 8);
        assert.equal(calculate(result.text).text, result.text);
        moves++;
    }
}

for (const bullet of ['*' + box, '*\t' + box + '  ']) {
    const before = make([links[0], bullet, links[1]]);
    const result = calculate(before);
    verifySafe(before, result);
    assert.equal(result.text, make(links, related.replace('\n*', '\n' + box + '\n*')));
    moves++;
}
{
    const before = make([links[0], '* ' + box, links[1]], '');
    const result = calculate(before);
    verifySafe(before, result);
    assert.equal(result.text, external + box + '\n' + links.join('\n') + '\n');
    assert.equal(result.retainedAdjustments.count, 1);
    moves++;
}
{
    const before = make([links[0], '* ' + box, links[1]]).replaceAll('\n', '\r\n');
    const plan = api.v2221LayoutSistersPlan(before, options);
    assert.equal(plan.text, make(links, related.replace('\n*', '\n' + box + '\n*')).replaceAll('\n', '\r\n'));
    assert(api.v2221LayoutSistersProof(before, plan.text, plan, options));
    moves++;
}
{
    const before = make([links[0], '* ' + box, links[1]], '== See also ==\n* [[Tema relacionado]]\n\n');
    const result = calculate(before);
    verifySafe(before, result);
    assert(result.text.startsWith('== Ver também ==\n' + box + '\n'));
    assert.deepEqual(result.text.match(/^\* \[https:\/\/example\.org[^\r\n]+/gm), links);
    moves++;
}

for (const item of [
    '* [[Tema]] ' + box,
    '* ' + box + ' — apresentação',
    '* ' + box + ' <!-- comentário -->',
    '* ' + box + '\n** [[Subitem]]',
    '* ' + box + '\n*: Complemento',
    '* ' + box + '\n* : Complemento',
    '* ' + box + '\n*# Complemento',
    '** ' + box,
    '*# ' + box,
    '# ' + box,
    ':* ' + box,
    '<nowiki>\n* ' + box + '\n</nowiki>',
    '<ref>\n* ' + box + '\n</ref>',
    '{| class="wikitable"\n|\n* ' + box + '\n|}',
    '{{Exemplo|lista=\n* ' + box + '\n}}',
    '* {{Commonscat|Example|le=s}}',
    '* {{Commonscat|1=Example|1=Outro exemplo}}',
    '* {{Commonscat|{{Exemplo}}}}',
    '* {{Outro projeto|Exemplo}}',
]) {
    const before = make([links[0], item, links[1]]);
    assert.equal(api.v2221LayoutSistersPlan(before, options).text, before, item);
    const result = calculate(before);
    verifySafe(before, result);
    assert.equal(result.text, previous.calculate({ kind: 'adjust', source: before, originalSource: before,
        options }).text, item);
    preserved++;
}
for (const cfg of [{ ...options, endMatter: false },
    { ...options, discussionPage: true, namespaceNumber: 1 },
    { ...options, contentModel: 'javascript' }]) {
    const before = make([links[0], '* ' + box, links[1]]);
    assert.equal(api.v2221LayoutSistersPlan(before, cfg).text, before);
    preserved++;
}
{
    const before = make([links[0], '* ' + box, links[1]], related.repeat(2));
    assert.equal(api.v2221LayoutSistersPlan(before, options).text, before);
    preserved++;
}
console.log(JSON.stringify({ version: api.version, bundle: mode, moves, preserved, wikipediaWrites: 0 }));
