'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { createHash } = require('node:crypto');

const distribution = path.resolve(process.argv[2] || 'dist/2.3');
const complete = process.argv[3] === 'complete';
const suffix = complete ? '_completo' : '';
const base = require(path.resolve(__dirname, '../../dist/2.23.9.1/RevisaWiki_v2_23_9_1' + suffix + '.js'));
const { version } = require(path.join(distribution, 'MANIFESTO_RUNTIME.json'));
const candidate = require(path.join(distribution, 'RevisaWiki_v' + version.replaceAll('.', '_') + suffix + '.js'));
assert.equal(candidate.version, version);

function result(api, source, title = 'Exemplo', options = {}) {
    const cfg = api.v210SerializableOptions(api.pageContextOptions({
        ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: title,
        sectionOnly: false, autoPreview: false, registryDoiCheck: false, ...options,
    }));
    return api.calculate({ kind: 'adjust', source, originalSource: source, options: cfg });
}

const source = lines => lines.join('\n');
const cases = [
    ['title-case', source(['Texto tratado.', '{{DISPLAYTITLE:\'\'Exemplo\'\'}}', '{{DEFAULTSORT:Exemplo, Lema}}',
        '[[Categoria:Exemplos]]'])],
    ['heading-colon', source(['Texto tratado.', '{{ORDENAÇÃOPADRÃO:Exemplo: Parte}}', '[[Categoria:Exemplos]]'])],
    ['disambiguated-key', source(['Texto tratado.', '{{DEFAULTSORT：Exemplo}}', '[[Categoria:Exemplos]]'])],
    ['foreign-magic', source(['Texto tratado.', '{{SORTIERUNG:Exemplo}}', '{{PROTECTIONLEVEL:edit}}', '[[Categoria:Exemplos]]'])],
    ['identifiers', source(['Existe site exemplo.org/página?url=a&outro2=b#c.', 'Exemplo' + String.fromCodePoint(64) + 'test.example é um endereço reservado.',
        '[https://www.example.org/a?q=b Leia]', '{{Citar web|url=https://test.example|título=Exemplo válido}}'])],
    ['unicode', source(['A palavra preservada vem de çãçã.exemplo.', 'O nome recebido foi escritório@example.org.pt.',
        'Um domínio xxx.example e a sigla E.U.A.'])],
    ['anchors-with-scope', source(['Texto com <ref name="a">Fonte local.</ref>.', '[[#cite_note-a-1|Entrada]]',
        '[[en:Example#cite_note-a-1|Outro artigo]]', '<ref name="a" />', '{{Referências}}', 'Prosa protegida.\n'.repeat(250)])],
    ['anchors-encoded', source(['Texto com <ref name="a">Fonte local.</ref>.', '[[Exemplo#cite%255fnote-a-1|Entrada]]',
        '<ref name="a" />', '{{Referências}}', 'Prosa protegida.\n'.repeat(250)])],
    ['malformed-suffix', source(['== Dados ==', '{| class="wikitable"', '! Um !! Dois',
        ...Array.from({ length: 100 }, (_, index) => '|-\n| ' + index + ' || Texto independente.'),
        '|}', '<div>Texto que permanece'])],
    ['long-template', source(['== Ligações externas ==', '{{Colunas-lista|2|2=',
        ...Array.from({ length: 150 }, (_, index) => '* [https://test.example/item/' + index + ' Descrição longa e estável.]'),
        '}}'])],
    ['continuous-token', source(['== Ligações externas ==', '{{Colunas-lista|2|2=',
        'Sequência ' + 'qwgk'.repeat(2200), '}}'])],
];

const hash = text => createHash('sha256').update(text).digest('hex');
const observations = [];
for (const [name, draft] of cases) {
    const start = performance.now();
    const prior = result(base, draft);
    const previousMs = Math.round(performance.now() - start);
    const adjusted = performance.now();
    const current = result(candidate, draft);
    const candidateMs = Math.round(performance.now() - adjusted);
    assert.equal(current.text, prior.text, name + ' exact text');
    assert.deepEqual(current.preservation, prior.preservation, name + ' preservation findings');
    assert.equal(current.localCompositionSafety.accepted, prior.localCompositionSafety.accepted, name + ' safety outcome');
    assert.deepEqual(current.retainedAdjustments, prior.retainedAdjustments, name + ' retained count identity');
    observations.push({ name, sourceBytes: Buffer.byteLength(draft), outputSha256: hash(current.text),
        count: current.retainedAdjustments.count, previousMs, candidateMs });
}
const literal = '<ref name="local">{{Citar web|url=https://example.org/|título=Instalações <North America>|obra=Exemplo}}</ref>';
assert(base.v24SyntaxScan(literal).issues.length > 0, 'Original scanner mistakes literal title text for markup');
assert.deepEqual(candidate.v24SyntaxScan(literal).issues, []);
for (const wrong of [
    literal.replace('título=', 'local='),
    literal.replace('</ref>', '</refe>'),
    literal.replace('<North America>', '<span class="destaque">'),
    literal.replace('Citar web', 'Modelo de documentação'),
]) {
    assert.deepEqual(candidate.v24SyntaxScan(wrong).issues, base.v24SyntaxScan(wrong).issues,
        'Uncertain or broken markup still receives the same checks');
}
const literalArticle = source(["'''Exemplo''' tem uma fonte." + literal, 'Outra frase.<ref name="local"/>',
    '<nowiki>' + literal + '</nowiki>', '', '{{Referências}}']);
const adjustedLiteral = result(candidate, literalArticle);
assert(adjustedLiteral.text.includes('título=Instalações <North America>'));
assert(adjustedLiteral.text.includes('<nowiki>' + literal + '</nowiki>'));
assert.deepEqual(adjustedLiteral.preservation, []);
console.log(JSON.stringify({ version: candidate.version, complete, cases: observations,
    literalCitationControls: 9, status: 'passed', wikipediaWrites: 0 }));
