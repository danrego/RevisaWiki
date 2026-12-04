'use strict';

const assert = require('node:assert/strict');
const vm = require('node:vm');
const { createLiveGeneProjector } = require('../../src/whole_infobox/live_gene.cjs');

const project = createLiveGeneProjector();
const citation = '<ref name="source">[https://example.org Bibliography]</ref>';
const durable = '<table class="none"><tr><td><span title="A &amp; B">' +
    '[[File:Example.svg|250px|alt=Example]] [[d:Q1]]' + citation +
    '</span></td></tr></table>';
const synthetic = '<table class="infobox" style="width:26.4em">' +
    '<tr><th colspan="4">Verified title</th></tr>' +
    '<tr><th colspan="4">Identifiers</th></tr>' +
    '<tr><th scope="row">Aliases</th><td>[[Example_page|A label]]</td></tr>' +
    '<tr><td>' + durable + '</td></tr>' +
    '</table>[[Category:English maintenance]]';

let checks = 0;
const converted = project(synthetic);
assert.deepEqual(converted?.slots, {
    'título': 'Verified title',
    'tópico1': 'Identifiers',
    'rótulo2': 'Aliases',
    dados2: '[[:en:Example_page|A label]]',
    dados3: durable.replace('File:', 'Ficheiro:'),
});
assert.match(converted.text, /^\{\{Infocaixa\n/u);
assert.match(converted.text, /\n\}\}$/u);
assert.equal(converted.labels['Other label'], undefined);
assert.equal(converted.labels.Identifiers, 'Identificadores');
assert.equal(converted.text.includes('Category:'), false);
checks += 6;

const withVisibleChanges = synthetic.replace('>Identifiers<', '><span>Identifiers</span><')
    .replace('Example_page|A label', 'Example page|Gene ontology');
const visible = project(withVisibleChanges);
assert.equal(visible.slots['tópico1'], '<span>Identificadores</span>');
assert.equal(visible.slots.dados2, '[[:en:Example page|Ontologia gênica]]');
checks += 2;

const later = synthetic.replace('</td></tr></table>[[Category:', '</td><tr><td>Second row</td></tr></tr></table>[[Category:');
assert.equal(project(later)?.slots.dados4, 'Second row');
assert.equal(project(synthetic.replace('</table>[[Category:', '</table> Unexpected text [[Category:')), null);
checks += 2;

const stylesheet = '<templatestyles src="Module:Citation/CS1/styles.css"></templatestyles>';
assert.match(project(synthetic.replace(citation, stylesheet + citation)).text, /Módulo:Citação\/CS1\/styles\.css/u);
checks++;

for (const invalid of [
    123,
    'This is not a table',
    synthetic.replace('style="width:26.4em"', 'style="width:unknown"'),
    synthetic.replace('<span title=', '<span id="Extra" title='),
    synthetic.replace('<span title=', '<span onclick="unrecognized" title='),
    synthetic.replace('<span title=', '<span title="duplicate" title='),
    synthetic.replace('[[Example_page|A label]]', '{{Unexpected template}}'),
    synthetic.replace('[[Example_page|A label]]', 'A | B'),
    synthetic.replace('[[Example_page|A label]]', '<iframe></iframe>'),
    synthetic.replace('[[Example_page|A label]]', '[[unclosed link'),
    synthetic.replace('[[Example_page|A label]]', '[[File:Example.png|link=Unexpected]]'),
    synthetic.replace('[[Example_page|A label]]', '[[unrecognized:project]]'),
    synthetic.replace('[[Example_page|A label]]', '[[#missing]]'),
    synthetic.replace('https://example.org', 'https://' + 'user' + '@' + 'example.org'),
    synthetic.replace('https://example.org', 'irc://example.org'),
    synthetic.replace(citation, stylesheet.replace('Module:Citation', 'Module:Unexpected') + citation),
    synthetic.replace('<td>' + durable, 'Leaked text<td>' + durable),
    synthetic.replace('</td></tr></table>[[Category:', '</td><tr><th>Wrong nested footer</th></tr></tr></table>[[Category:'),
    synthetic.repeat(900),
]) {
    assert.equal(project(invalid), null);
    checks++;
}

const isolated = vm.runInNewContext('(' + createLiveGeneProjector.toString() + ')()', { URL });
assert.equal(isolated(synthetic).text, converted.text);
checks++;

console.log(JSON.stringify({ suite: 'live-gene-projector', checks, wikipediaWrites: 0 }));
