'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const [directory = 'dist/2.6', mode] = process.argv.slice(2);
const rw = require(path.resolve(directory, 'RevisaWiki_v2_6' + (mode === 'complete' ? '_completo' : '') + '.js'));
assert.equal(rw.version, '2.6');
let checks = 0;
const eq = (left, right, label) => { assert.deepEqual(left, right, label); checks++; };
const base = { ...rw.defaults, pageTitle: 'Exemplo', namespaceNumber: 0, contentModel: 'wikitext', autoPreview: false };
const targets = (source, cfg = {}) =>
    rw.headingMainArticleCandidates(source, { ...base, ...cfg }).map(item => item.target);

eq(targets('== Bibliografia ==\n=== [[CRC]] ===\nLivro citado no texto.\n'), [], 'Bibliographic context stays intact');
eq(targets('== Fonte ==\n=== [[Londres 2012]] ===\n* Caso registrado no evento.\n',
    { pageTitle: 'Escândalos e controvérsias dos Jogos Olímpicos' }), [], 'Context about controversies is distinct from the event');
eq(targets('== Premiações ==\n=== [[Óscar|Oscar]] ===\n{| class="wikitable"\n| Fonte\n|}\n'),
    [], 'Contextual links in a nomination table are not promoted');
eq(targets('== Carreira ==\n=== [[Editora Alfa]] ===\nO autor desenhou um álbum na editora.\n'), [],
    'An organization linked from a career heading stays linked');
eq(targets('== Intermediários ==\n=== [[Carbenos|Carbeno]] ===\nGrupo de compostos.\n'),
    ['Carbenos'], 'Singular and plural preserve the subsection identity');
eq(targets('== Geografia ==\n=== [[Geminação de cidades|Cidades-irmãs]] ===\n{{dividir em colunas}}\n* [[Exemplo II]]\n'),
    ['Geminação de cidades'], 'Known municipal semantic alias');
eq(targets('== Obras ==\n=== [[Exemplo|Capítulo]] ===\nDefinição.\n'),
    [], 'Unrelated piped labels do not become main articles');
const explicit = '== Bibliografia ==\n=== [[CRC]] ===\n{{Artigo principal|CRC}}\nTexto.';
eq(rw.headingMainArticleCandidates(explicit, base)[0].existing, true, 'Existing authored main article can still be retained');
eq(targets('== [[Carbânion]] ==\nCorpo.\n', { sectionOnly: true }), [], 'Partial edit is restricted');

const original = 'Veja [[#Referências|a fonte]].\n\n{{referências|col=3}}\n';
const canonical = 'Veja [[#Referências|a fonte]].\n\n{{Referências}}\n';
eq(rw.v2217AnchorRawAudit(original, canonical, base), [], 'Ignored numbered col preserves the explicit destination');
eq(rw.v2217AnchorRawAudit(original, canonical.replace('Referências}}', 'Notas e referências}}'), base)
    .map(finding => finding.code), ['authored-heading-anchor-identity-changed'], 'Nested heading structure still protected');
eq(rw.v2217AnchorRawAudit(original, canonical.replace('Referências}}', 'Referências|título=Fontes}}'), base)
    .map(finding => finding.code), ['authored-heading-anchor-identity-changed'], 'Replacement heading still protected');
eq(rw.v2217AnchorRawAudit(original, canonical.replace('Referências}}', 'Referências|refs=<ref name="x">Corpo</ref>}}'), base)
    .map(finding => finding.code), ['authored-heading-anchor-identity-changed'], 'Named definitions remain an explicit proof input');
console.log(JSON.stringify({ suite: 'editor-heading-anchors', mode: mode ?? 'split', checks }));
