'use strict';

const assert = require('node:assert/strict');
const { createLiveSpeciesProjector } = require('../../src/whole_infobox/live_species.cjs');

// Synthetic expansion, kept separate from the live Wikispecies receipts.
const image = "{{Image|Sample.jpg|''Arbor exemplaris'', specimen from [[Example locality]]}}";
const block = [
    image,
    '=={{int:Taxonavigation}}==',
    '{{Arbor}}',
    "Species: ''[[Arbor exemplaris]]''",
    '',
    '=={{int:Name}}==',
    "''Arbor exemplaris'' {{a|Example author|Author}}, 1900.",
].join('\n');
const before = block + '\n\n\'\'\'Texto mantido.\'\'\'<ref name="fonte">Fonte.</ref>\n';
const expansion = [
    "[[File:Sample.jpg|thumb|220px|''Arbor exemplaris'', specimen from [[Example locality]]]]",
    '==Taxonavigation==',
    '{|class="wikitable mw-collapsible mw-collapsed"',
    '!Taxonavigation: [[Example order]]&nbsp;',
    '|-',
    '|Classification System: APG V',
    '__NOTOC__',
    '[[Category:Pages with taxonavigation templates]]',
    'Superregnum: [[Eukaryota]]<br/>',
    'Regnum: [[Plantae]]<br/>',
    '|}',
    'Genus: [[Arbor]]<br />',
    "Species: ''[[Arbor exemplaris]]''<br>",
    'Subspecies (1):',
    "''[[Arbor exemplaris minor|<abbr    title=\"<nowiki>Arbor</nowiki>\">A</abbr>.&nbsp;minor]]''<br>",
    '',
    '==Name==',
    "''Arbor exemplaris'' <span style=\"font-variant: small-caps;\" class=\"vcard\"><span class=\"fn n nickname\">[[Example author|Author]]</span></span>, [https://example.org/bibliography 1900].",
].join('\n');

const options = { namespaceNumber: 0, pageTitle: 'Árvore de exemplo' };
const projector = createLiveSpeciesProjector();
const location = projector.locate(before,options);
assert.deepEqual(location,{ start:0,end:block.length,raw:block,title:'Arbor exemplaris' });
assert(projector.locate(block,options));
const result = projector.project(location,expansion);
assert.match(result, /^\{\{Infocaixa\n/u);
assert.match(result, /\|imagem=\[\[Ficheiro:Sample\.jpg\|220px\]\]/u);
assert.doesNotMatch(result, /alt=/u);
assert.match(result, /\|legenda=''Arbor exemplaris'', specimen from \[\[:species:Example locality\|Example locality\]\]/u);
assert.match(result, /\|rótulo2=Sistema de classificação\n\|dados2=APG V/u);
assert.match(result, /\|rótulo3=Super-reino\n\|dados3=\[\[:species:Eukaryota\|Eukaryota\]\]/u);
assert.match(result, /\|rótulo6=Espécie\n\|dados6=''Arbor exemplaris''/u);
assert.match(result, /\|rótulo7=Subespécies \(1\)\n\|dados7=.*<abbr title="Arbor">A<\/abbr>/u);
assert.match(result, /\|rótulo8=Autoridade\n\|dados8=.*\[\[:species:Example author\|Author\]\]/u);
assert(result.includes('[https://example.org/bibliography 1900]'));
assert.doesNotMatch(result,/__NOTOC__|Category:/u);
assert.equal((result + before.slice(location.end)).slice(result.length),before.slice(location.end));
assert.equal(projector.locate(result + before.slice(location.end),options),null);

const currentData = expansion.replace('APG V','APG VI').replace('[[Arbor]]','[[Arbor (revised)|Arbor]]');
const regenerated = projector.project(location,currentData);
assert(regenerated.includes('|dados2=APG VI'));
assert(regenerated.includes('[[:species:Arbor (revised)|Arbor]]'));
assert.notEqual(regenerated,result);
assert(projector.project(location,expansion.replace('|220px|','|220px|alt=|')).includes('|220px|alt=]]'));
const summary = '<section>{{#ifeq:{{{1|keyword}}}|summary|<section begin=summarytaxa/>\u200e' +
    'Cladus: {{cbr|Sample}}\n<section end=summarytaxa/>}}\u200e</section>';
assert.equal(projector.project(location,expansion.replace('[[Plantae]]<br/>','[[Plantae]]<br/>' + summary)),result);

const crlf = before.replaceAll('\n','\r\n');
const windowsLocation = projector.locate(crlf,options);
assert(windowsLocation);
assert.equal(projector.project(windowsLocation,expansion),result.replaceAll('\n','\r\n'));

for (const override of [
    { namespaceNumber: 1 }, { sectionOnly: true }, { v2221InfoboxSourceWiki: 'en' },
    { infoboxes: false }, { multilingual: false }, { automaticInfoboxValues: false },
]) assert.equal(projector.locate(before,{...options,...override}),null);

for (const unrelated of [
    '{{Map}}\n' + before,
    '<nowiki>' + before + '</nowiki>',
    before.replace('\n\n\'\'\'Texto','\n{{Taxobox}}\n\n\'\'\'Texto'),
    before.replace('\n\n\'\'\'Texto','\n\n{{Taxobox}}\n\n\'\'\'Texto'),
    block + '\n* Outra autoria também integra o bloco.',
]) assert.equal(projector.locate(unrelated,options),null);

for (const altered of [
    expansion.replace('[[Plantae]]','[[Fungi]]'),
    expansion.replace('Superregnum:', 'Outra classificação:'),
    expansion.replace('[[Arbor]]','{{Taxonav/local}}'),
    expansion.replace('Example author|Author','../../foo|Author<script>alert(1)</script>'),
    expansion.replace('220px','link=File:Somewhere else'),
    expansion + '\n==References==\n* Fonte real.',
    expansion + ' <ref name="x">Fonte.</ref>',
    expansion.replace('[[Example locality]]','[https://' + 'user' + '@' + 'example.org/local unsafe]'),
    expansion.replace('[[Plantae]]<br/>','[[Plantae]]<br/>' + summary.replace('cbr|Sample','unknown-template')),
]) assert.equal(projector.project(location,altered),null);

assert.equal(Function('return ('+createLiveSpeciesProjector.toString()+')()')().project(location,expansion),result);
console.log('Wikispecies live projection and guards passed.');
