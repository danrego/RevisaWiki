'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const runtime = path.resolve(process.argv[2] || 'dist/2.4.1');
const mode = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.join(runtime, 'RevisaWiki_v2_4_1' + mode + '.js'));
const fixture = (box, heading = '') => heading + box + "\n'''Exemplo''' descreve uma questão de matemática.<ref>Fonte.</ref>\n\n{{Referências}}\n";
const portuguese = '{{Infobox|título=Exemplo|rótulo1=Área|dados1=[[Matemática]]|rótulo2=Ano|dados2=2020}}';
let checks = 0;
function calculate(source, options = {}) {
    const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext',
        pageTitle: 'Exemplo', autoPreview: false, registryDoiCheck: false, ...options };
    return api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
}

for (const box of [
    portuguese,
    portuguese.replace('Infobox', 'Predefinição:infobox'),
    portuguese.replace('rótulo2=Ano|dados2=2020', 'rótulo51=Ano|dados51=2020'),
]) {
    const result = calculate(fixture(box));
    assert.match(result.text, /\{\{(?:Predefinição:)?Infocaixa\b/);
    assert.match(result.text, /\[\[Matemática\]\]/);
    assert.match(result.text, /2020/);
    assert.ok(result.localCompositionSafety.accepted);
    assert.deepEqual(result.preservation, []);
    assert.equal(calculate(result.text).text, result.text);
    checks++;
}

for (const input of [
    fixture(portuguese.replace('título=', 'above=')),
    fixture(portuguese.replace('rótulo1=', 'label1=')),
    fixture(portuguese.replace('dados2=2020', 'dados2=')),
    fixture(portuguese.replace('dados2=2020', 'dados2=2020|dados2=2019')),
    fixture(portuguese.replace('dados2=2020', 'dados2=2020|class=hlist')),
    fixture(portuguese.replace('dados2=2020', 'dados2=2020<ref>Fonte na caixa.</ref>')),
    fixture(portuguese.replace('rótulo2=Ano|dados2=2020', 'rótulo52=Ano|dados52=2020')),
    fixture('{{Exemplo|caixa=' + portuguese + '}}'),
    fixture('<nowiki>' + portuguese + '</nowiki>'),
    fixture(portuguese, '== Seção ==\n'),
]) {
    assert.doesNotMatch(calculate(input).text, /\{\{Infocaixa\b/);
    checks++;
}

for (const option of ['infoboxes', 'multilingual']) {
    assert.doesNotMatch(calculate(fixture(portuguese), { [option]: false }).text, /\{\{Infocaixa\b/);
    checks++;
}

console.log(JSON.stringify({ suite: 'infobox-241', mode: mode || 'core', checks, status: 'passed' }));
