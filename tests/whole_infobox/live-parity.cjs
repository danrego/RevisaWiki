'use strict';

const assert = require('node:assert/strict');
const {compareLiveInfoboxParity} = require('../../src/whole_infobox/live_parity.cjs');

const exampleFile = 'Example.jpg';
const imgUrl = '//thumb.wikimedia.org/wikipedia/commons/thumb/4/40/' + exampleFile;
const img = '<img src="' + imgUrl + '/250px-' + exampleFile +
    '?utm_source=en.wikipedia.org&amp;utm_campaign=parser&amp;utm_content=thumbnail" ' +
    'width="250" height="188" alt="Example photograph" srcset="' + imgUrl + '/500px-' + exampleFile + ' 2x" />';
const picture = '<a href="/wiki/File:' + exampleFile + '">' + img + '</a>';
const reference = '<sup id="cite_ref-paper_1-0"><a href="#cite_note-paper-1">[1]</a></sup>';
const refs = '<div class="mw-references-wrap"><ol class="references"><li id="cite_note-paper-1">' +
    '<span class="mw-cite-backlink"><a href="#cite_ref-paper_1-0">↑</a></span>' +
    '<span class="reference-text">Source, <a href="https://example.org/study?year=2019&amp;page=4">Example paper</a>.</span></li></ol></div>';
const open = '<div class="mw-content-ltr mw-parser-output">';
const start = '<table class="infobox"><tbody>';
const end = '</tbody></table>';
const row = html => '<tr><td>' + html + '</td></tr>';
const geneSource = open + start + row('Identifiers') +
    row('<a href="/wiki/Example">Example</a>' + reference) + row('') +
    row('<div style="position:relative;width:250px"><div style="position:absolute;left:42px;top:2px">' +
        picture + '</div></div>') +
    end + refs + '</div>';
const geneTarget = geneSource.replace('Identifiers', 'Identificadores')
    .replace('href="/wiki/Example"', 'href="https://en.wikipedia.org/wiki/Example"')
    .replace('/wiki/File:', '/wiki/Ficheiro:')
    .replace('utm_source=en.wikipedia.org', 'utm_source=pt.wikipedia.org')
    .replace(row(''), '');
const gene = {kind:'gene', labels:{Identifiers:'Identificadores'}};
assert.deepEqual(compareLiveInfoboxParity(geneSource, geneTarget, gene),
    {ok:true, counts:{values:3,images:1,links:3,references:1}});

const rejected = [
    geneTarget.replace('href="https://en.wikipedia.org/wiki/Example"', 'href="/wiki/Example"'),
    geneTarget.replace('>Example</a>', '>Other label</a>'),
    geneTarget.replace('#cite_note-paper-1', '#cite_note-other-1'),
    geneTarget.replace('href="#cite_ref-paper_1-0"', 'href="#cite_ref-paper_1-1"'),
    geneTarget.replace('year=2019', 'year=2020'),
    geneTarget.replace('>Example paper</a>', '>Other paper</a>'),
    geneTarget.replace('Example photograph', 'Other description'),
    geneTarget.replace('Example photograph', ''),
    geneTarget.replace(' alt="Example photograph"', ''),
    geneTarget.replace('height="188"', 'height="182"'),
    geneTarget.replace('left:42px', 'left:43px'),
    geneTarget.replace('500px-Example.jpg 2x', '500px-Example.jpg 1x').replace('srcset="',
        'srcset="//thumb.wikimedia.org/wikipedia/commons/a/a0/Unrelated.jpg 2x, '),
    geneTarget.replace('style="position:relative', 'style="display:none;position:relative'),
    geneTarget.replace('Identificadores', '<script>inert</script>'),
    geneTarget.replace('<img ', '<img onload="inert()" '),
    geneTarget.replace('href="https://en.wikipedia.org/wiki/Example"', 'href="javascript:void(0)"'),
    geneTarget.replace('<ol class="references">', 'Unrelated <ol class="references">'),
    geneTarget.replace('</tbody>', '</tfoot>'),
    geneTarget.replace(end, end + start + row('Duplicate box') + end),
];
for (const [index, malformed] of rejected.entries()) {
    assert.equal(compareLiveInfoboxParity(geneSource, malformed, gene).ok, false, 'gene mutation ' + index);
}

const speciesName = 'Arbor exemplaris';
const nav = '/wiki/Plantae';
const speciesPicture = picture.replace('utm_source=en.wikipedia.org', 'utm_source=species.wikimedia.org');
const speciesSource = open + '<figure>' + speciesPicture + '<figcaption>Example caption</figcaption></figure>' +
    '<div class="mw-heading"><h2 id="Taxonavigation">Taxonavigation</h2></div>' +
    '<table class="wikitable mw-collapsed"><tbody><tr><th>Taxonavigation: <a href="' + nav + '">Plantae</a></th></tr>' +
    row('Classification System: APG V<br />Regnum: <a href="' + nav + '">Plantae</a>') +
    end + '<p>Species: <i><a class="mw-selflink selflink">' + speciesName + '</a></i><br />' +
    'Subspecies (1): <i><a href="/wiki/Arbor_exemplaris_minor">A. e. minor</a></i></p>' +
    '<div class="mw-heading"><h2 id="Name">Name</h2></div>' +
    '<p><i>' + speciesName + '</i> <a href="/wiki/Exemplum">Ex.</a>, 1870.</p></div>';
const pair = (label, data) => '<tr><th>' + label + '</th><td>' + data + '</td></tr>';
const speciesTarget = open + start + row(speciesName) + row('Classificação científica') +
    row(speciesPicture.replace('/wiki/File:', '/wiki/Ficheiro:') + '<br />Example caption') +
    pair('Navegação taxonômica', '<a href="https://species.wikimedia.org/wiki/Plantae">Plantae</a>') +
    pair('Sistema de classificação', 'APG V') +
    pair('Reino', '<a href="https://species.wikimedia.org/wiki/Plantae">Plantae</a>') +
    pair('Espécie', '<i>' + speciesName + '</i>') +
    pair('Subespécies (1)', '<i><a href="https://species.wikimedia.org/wiki/Arbor_exemplaris_minor">A. e. minor</a></i>') +
    pair('Autoridade', '<i>' + speciesName + '</i> <a href="https://species.wikimedia.org/wiki/Exemplum">Ex.</a>, 1870.') +
    end + '</div>';
const species = {kind:'species', title:speciesName, labels:{Taxonavigation:'Navegação taxonômica',
    'Classification System':'Sistema de classificação', Regnum:'Reino', Species:'Espécie', Subspecies:'Subespécies'}};
assert.equal(compareLiveInfoboxParity(speciesSource, speciesTarget, species).ok, true);
assert.equal(compareLiveInfoboxParity(speciesSource.replace(' alt="Example photograph"', ''),
    speciesTarget.replace(' alt="Example photograph"', ''), species).ok, true);
assert.equal(compareLiveInfoboxParity(speciesSource.replace(' alt="Example photograph"', ''),
    speciesTarget.replace(' alt="Example photograph"', ' alt=""'), species).ok, false);
const speciesRejected = [
    speciesTarget.replace('Subespécies (1)', 'Subespécies (2)'),
    speciesTarget.replace('APG V', 'APG IV'),
    speciesTarget.replace('Example caption', 'Other caption'),
    speciesTarget.replace('>Ex.</a>, 1870.', '>Ex.</a>, 1871.'),
    speciesTarget.replace('wiki/Exemplum', 'wiki/Other_author'),
    speciesTarget.replace('>Reino', '>Família'),
    speciesTarget.replace('Classificação científica', '<a href="https://example.org">Classificação científica</a>'),
    speciesTarget.replace(row(speciesName), row('Arbor altera')),
    speciesTarget.replace('Example.jpg/250px-', 'Example.jpg/120px-').replace('width="250"', 'width="120"'),
];
for (const [index, malformed] of speciesRejected.entries()) {
    assert.equal(compareLiveInfoboxParity(speciesSource, malformed, species).ok, false, 'species mutation ' + index);
}
assert.equal(compareLiveInfoboxParity(speciesSource.replace('>Name</h2>', '><a href="/wiki/Name">Name</a></h2>'),
    speciesTarget, species).ok, false);
assert.equal(compareLiveInfoboxParity(speciesSource.replace('href="/wiki/Exemplum"',
    'class="new" href="/w/index.php?title=Exemplum&amp;action=edit&amp;redlink=1"'), speciesTarget, species).ok, false);

console.log('Live infobox preservation checks passed.');
