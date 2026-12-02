'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const dir = path.resolve(process.argv[2] || 'dist/2.23.8');
const mode = process.argv[3] || 'core';
const { version } = require(path.join(dir, 'MANIFESTO_RUNTIME.json'));
const api = require(path.join(dir, 'RevisaWiki_v' + version.replaceAll('.', '_') +
    (mode === 'complete' ? '_completo.js' : '.js')));
const cfg = { ...api.defaults, pageTitle: 'Universidade de exemplo', namespaceNumber: 0,
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };

const refs = '<references group="nota"><ref name="a">Fonte A</ref><ref name="b">Fonte B</ref></references>' +
    '\n{{R|a}}\n{{Efn|Uma nota}}\n<ref name="unclosed">Fonte' + ' '.repeat(9000);
const readonly = api.v219NativeReferenceObserver(refs, true);
assert.equal(api.v219NativeReferenceObserver(refs, true), readonly);
assert(Object.isFrozen(readonly.refs[0].container.attrs));
assert(Object.isFrozen(readonly.helpers[0].calls));
const writable = api.v219NativeReferenceObserver(refs);
assert.equal(writable.refs[0].container, writable.refs[1].container);
writable.refs[0].container.attrs.group = 'outro';
writable.helpers[0].calls[0].value = 'outro';
writable.unclosed[0].attrs.name = 'outro';
assert.equal(readonly.refs[0].container.attrs.group, 'nota');
assert.equal(readonly.helpers[0].calls[0].value, 'a');
assert.equal(readonly.unclosed[0].attrs.name, 'unclosed');

const cite = '{{Citation|title=Fonte|newspaper=Jornal fictício}}';
const ref = '<ref name="fonte">' + cite + '</ref>';
const intro = "'''Exemplo''' tem uma fonte. ";
const footer = '\n\n{{Referências}}\n';
const samples = [
    intro + ref + footer,
    intro + '<nowiki>' + ref + '</nowiki>' + footer,
    intro + '\n\n[[Ficheiro:Exemplo.jpg|miniatura|Legenda ' + ref + ']]' + footer,
    intro + '\n\n{| class="wikitable"\n| Célula ' + ref + '\n|}' + footer,
    intro + '<ref><ref name="filha">' + cite + '</ref></ref>' + footer,
    intro + '\n\n<references>\n' + ref + '\n</references>',
    intro + '\n\n{{Referências|refs=\n' + ref + '\n}}',
];
const adjacent = intro + ref + '\n\n{{Referências|Referências}}\n';
const expected = intro.trimEnd() + ref + footer;
const adjust = (engine, source) => engine.calculate({
    kind: 'adjust', source, originalSource: source, options: cfg,
});
assert.equal(api.v2221ReferencePlan(adjacent, cfg).text, expected);

const baselineDir = process.argv[4] && path.resolve(process.argv[4]);
if (baselineDir) {
    const { version: baselineVersion } = require(path.join(baselineDir, 'MANIFESTO_RUNTIME.json'));
    const baseline = require(path.join(baselineDir, 'RevisaWiki_v' + baselineVersion.replaceAll('.', '_') +
        (mode === 'complete' ? '_completo.js' : '.js')));
    for (const source of [...samples, adjacent]) {
        const [before, after] = [baseline, api].map(engine => adjust(engine, source));
        assert.deepEqual(after, before, 'Same result and preservation witnesses on every reference context');
    }
} else {
    for (const source of samples) {
        const result = adjust(api, source);
        assert.equal(api.v219AutomaticResultSafety(source, result).accepted, true);
        assert.deepEqual(result.preservation, []);
    }
}
console.log(JSON.stringify({ version, mode, fixtures: samples.length + 1, wikipediaWrites: 0 }));
