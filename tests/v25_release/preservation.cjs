'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { patchCore, patchFactory } = require('../../src/v2_5_release/preservation.cjs');

function loadRuntimes(directory) {
    if (directory) {
        const version = process.argv[3] || '2_5';
        return [path.join(directory, 'RevisaWiki_v' + version + '.js'),
            path.join(directory, 'RevisaWiki_v' + version + '_completo.js')].map(require);
    }
    const baseline = path.resolve(__dirname, '../../dist/2.4.3');
    const factoryFile = 'RevisaWiki_v2_4_3_regras.js';
    const factory = require(path.join(baseline, factoryFile)).factory.toString();
    const nextFactory = patchFactory(factory);
    const checksum = value => createHash('sha256').update(value).digest('hex');
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'revisawiki-cite-'));
    try {
        const core = 'RevisaWiki_v2_4_3.js';
        const complete = 'RevisaWiki_v2_4_3_completo.js';
        for (const file of fs.readdirSync(baseline).filter(name => name.endsWith('.js'))) {
            let source = fs.readFileSync(path.join(baseline, file), 'utf8');
            if (file === factoryFile || file === complete) {
                assert.equal(source.split(factory).length, 2);
                source = source.replace(factory, () => nextFactory);
            }
            if (file === core || file === complete) source = patchCore(source, { complete: file === complete });
            fs.writeFileSync(path.join(temp, file), source.replaceAll(checksum(factory), checksum(nextFactory)));
        }
        return [require(path.join(temp, core)), require(path.join(temp, complete))];
    } finally {
        fs.rmSync(temp, { recursive: true, force: true });
    }
}

const reference = '<ref name="r">Fonte neutra.</ref>';
const citation = '<ref name="r" />';
const twoRegions = (first, second, collector, later = collector) =>
    'Primeiro.' + first + '\n\n' + collector + '\n\n== Depois ==\nSegundo.' + second + '\n\n' + later + '\n';
const collectors = ['<references />', '{{Referências}}', '{{Referências|nível=0}}',
    '{{Reflist}}', '<references responsive="1" />', '{{Notas e referências}}',
    '{{Colunas-lista|2|2=<references />}}', '<div class="references"><references /></div>',
    '{{PRE:Referências}}', '{{:PRE:Referências}}', '{{Template:Referências}}',
    '{{:Template:Referências}}', '{{Predefinição:Referências}}', '{{:Predefinição:Referências}}'];

function settings(api, options = {}) {
    return { ...api.defaults, pageTitle: 'Exemplo', namespaceNumber: 0, contentModel: 'wikitext',
        autoPreview: false, registryDoiCheck: false, ...options };
}

for (const api of loadRuntimes(process.argv[2] && path.resolve(process.argv[2]))) {
    const options = settings(api);
    const calculate = source => api.calculate({ kind: 'adjust', source, originalSource: source, options });
    for (const collector of collectors) {
        const source = twoRegions(reference, reference, collector);
        const corrupted = twoRegions(reference, citation, collector);
        const result = calculate(source);
        assert(result.text.includes('Segundo.' + reference), collector);
        assert(!api.v2221ReferenceDefinitionsPlan(source, options).edits.length, collector);
        assert(api.preservationAudit(source, corrupted, options).some(finding => finding.code === 'new-unresolved-reference'), collector);
        assert(api.safeComposition(source, corrupted, options), collector);
        assert(!result.preservation.length, collector);
    }

    const groupedDefinition = '<ref name="r" group="lower-greek">Fonte neutra.</ref>';
    const groupedUse = '<ref name="r" group="lower-greek" />';
    const group = '<references group="lower-greek" />';
    const grouped = twoRegions(groupedDefinition, groupedDefinition, group);
    assert(calculate(grouped).text.includes('Segundo.' + groupedDefinition));
    assert(api.safeComposition(grouped, twoRegions(groupedDefinition, groupedUse, group), options));

    const sameRegion = 'Primeiro.' + reference + ' Segundo.' + reference + '\n\n{{Referências}}\n';
    assert(calculate(sameRegion).text.includes('Segundo.' + citation));
    assert.equal(api.safeComposition(sameRegion, sameRegion.replace('Segundo.' + reference, 'Segundo.' + citation), options), '');

    const differentGroup = 'Primeiro.' + reference + '<ref group="nota">Nota.</ref>\n\n' +
        '<references group="nota" />\n\n== Depois ==\nSegundo.' + reference + '\n\n{{Referências}}\n';
    assert(calculate(differentGroup).text.includes('Segundo.' + citation));
    assert.equal(api.safeComposition(differentGroup, differentGroup.replace('Segundo.' + reference, 'Segundo.' + citation), options), '');

    const emptyNotesGroup = twoRegions(reference, reference, '{{Notas|grupo=}}', '{{Referências}}');
    assert(calculate(emptyNotesGroup).text.includes('Segundo.' + reference));
    const namedOrphan = twoRegions(reference, citation, '{{Referências}}');
    assert(!calculate(namedOrphan).text.includes(citation));
    assert(calculate(namedOrphan).text.includes('Primeiro.' + reference));

    const firstBank = '{{Referências|refs=' + reference + '}}';
    const separateBank = twoRegions(citation, citation, firstBank, '{{Referências}}');
    const repairedBank = calculate(separateBank).text;
    assert(repairedBank.includes('Primeiro.' + citation));
    assert(!repairedBank.includes('Segundo.' + citation));
    assert(repairedBank.includes(reference));

    for (const preserved of [
        twoRegions(reference, reference.replace('Fonte neutra.', 'Outra fonte.'), '{{Referências}}'),
        twoRegions(reference, reference.replace('"r"', '"s"'), '{{Referências}}'),
        '<nowiki>' + reference + '</nowiki> Segundo.' + reference + '\n\n{{Referências}}\n',
        'Primeiro.' + reference + ' Segundo.' + groupedDefinition + '\n\n{{Referências}}\n' + group + '\n'
    ]) assert(!api.v2221ReferenceDefinitionsPlan(preserved, options).edits.length, preserved);

    const uncertain = '<ref name="Hora&nbsp;local">Outra fonte.</ref><ref name="Hora&nbsp;local" />';
    const quoted = 'Texto.' + uncertain + '\n\n' +
        'Controle.<ref name=teste>{{Cite web|title=Fonte|url=https://example.org/}}</ref>\n\n' +
        '== Referências ==\n<references />\n\n[[Category:Teste]]\n';
    const quotedResult = calculate(quoted);
    assert(quotedResult.text.includes(uncertain));
    assert(quotedResult.text.includes('<ref name="teste">{{Citar web|'));
    assert(quotedResult.text.includes('\n{{Referências}}\n'));
    assert.equal(calculate(quotedResult.text).text, quotedResult.text);
    assert(api.safeComposition(quoted, quotedResult.text.replace('example.org', 'example.net'), options));

    for (const definition of ['<ref name="Nome&#32;composto">Fonte.</ref>', '<ref name="Café">Fonte.</ref>']) {
        const reuse = definition.includes('&#') ? '<ref name="Nome composto" />' : '<ref name="Cafe\u0301" />';
        assert(calculate('Texto.' + definition + '\nOutro.' + reuse + '\n\n{{Referências}}\n').text.includes(reuse));
    }

    const local = 'https://example.org/';
    const archived = 'https://web.archive.org/web/20200101000000/' + local;
    for (const pair of ['title=Fonte|título=Fonte', 'título=Fonte|title=Fonte',
        'título=Fonte|idioma=en|língua=en', 'título=Fonte|língua=en|idioma=en']) {
        const source = 'Texto.<ref name="r">{{Citar web|' + pair + '|url=' + local + '}}</ref>\n\n{{Referências}}\n';
        const result = calculate(source);
        assert(result.text.includes('título=Fonte') && !/[|](?:title|idioma)=/.test(result.text), pair);
        assert(!result.preservation.length, pair);
    }
    for (const conflict of ['title=Outro|título=Fonte', 'título=Fonte|língua=en|idioma=es']) {
        const source = 'Texto.<ref>{{Citar web|' + conflict + '|url=' + local + '}}</ref>\n\n{{Referências}}\n';
        assert(calculate(source).text.includes(conflict));
    }
    const english = '{{Citar web|title=Fonte|url=' + local +
        '|archive-date=2020-01-01|archive-url=' + archived + '|language=en}}';
    const native = '{{Citar web|título=Fonte|url=' + local +
        '|arquivodata=2020-01-01|arquivourl=' + archived + '|língua=en}}';
    for (const template of ['<ref><small>$</small></ref>', '<span class="plainlinks">$</span>', '{{Nota de rodapé|nota=$}}']) {
        const source = 'Texto.' + template.replace('$', english) + '\n\n{{Referências}}\n';
        assert(calculate(source).text.includes(template.replace('$', native)), template);
    }
    for (const template of ['<nowiki>$</nowiki>', '{{Função indefinida|1=$}}', '<span id="âncora">$</span>']) {
        const source = 'Texto.' + template.replace('$', english) + '\n\n{{Referências}}\n';
        assert(calculate(source).text.includes(template.replace('$', english)), template);
    }

    const note = '<ref group="nota">Nota neutra.</ref>';
    for (const bank of [reference.replace('neutra.', 'neutra.<!-- Comentar a fonte -->'),
        '<!-- Comentar o banco -->' + reference]) {
        const source = 'Texto.' + citation + note + '\n\n{{Notas}}\n{{Referências|refs=' + bank + '}}\n';
        const result = calculate(source);
        assert(result.text.includes('{{Notas e referências|refs=' + bank + '}}'));
        assert(!result.preservation.length);
        assert.equal(calculate(result.text).text, result.text);
    }
    const common = '<ref>Fonte comum.</ref>';
    for (const [body, target] of [[note, '{{Notas}}'], [common + note, '{{Notas e referências}}'],
        [common, '{{Notas|grupo=}}']]) {
        const source = 'Texto.' + body + '\n\n{{Notas|grupo=}}\n';
        assert(calculate(source).text.includes(target));
    }
    const annotated = 'Texto.' + common + note + '\n\n{{Notas}}\n{{Referências}}\n\n';
    for (const tag of ['pre', 'syntaxhighlight', 'nowiki']) {
        const literal = '<' + tag + '>\n=== Exemplo literal ===\n</' + tag + '>';
        assert(calculate(annotated + literal).text.includes('{{Notas e referências}}\n\n' + literal));
    }
    for (const title of ['=== Obras citadas ===', '=== Obras<!-- do assunto --> citadas ===']) {
        assert(!calculate(annotated + title).text.includes('{{Notas e referências}}'));
    }
    for (const footer of ['{{Portal|Ciência}}', '{{Esboço}}']) {
        assert(calculate(annotated + footer).text.includes('{{Notas e referências}}'));
        const noNotes = annotated.replace(note, '') + footer;
        assert(!calculate(noNotes).text.includes('{{Notas e referências}}'));
    }
    const missing = 'Texto.' + note + common + '\n\n{{Referências}}\n';
    for (const infobox of ['{{Info/Objeto|nome=Exemplo}}\n',
        '{{Info/Objeto\n|nome                  = Exemplo\n}}\n', '{{Info/Filme|nome=Exemplo|país=Brasil}}\n']) {
        const source = infobox + missing;
        const proofOptions = { ...options, noteRendererProofSource: source, noteRendererProofs: [{ group: 'nota', missing: true }] };
        const apply = (text, proof) => api.calculate({ kind: 'adjust', source: text, originalSource: text, options: proof });
        const result = apply(source, proofOptions);
        assert(result.text.includes('{{Notas e referências}}') && !result.preservation.length, infobox);
        assert(result.text.includes(note) && result.text.includes(common), infobox);
        assert(!apply(source, options).text.includes('{{Notas e referências}}'), infobox);
        assert(!apply(source, { ...proofOptions, noteRendererProofSource: source.replace('Fonte comum.', 'Outra fonte.') })
            .text.includes('{{Notas e referências}}'), infobox);
        assert(api.safeComposition(source, result.text.replace('Fonte comum.', 'Outra fonte.'), proofOptions), infobox);
        assert(api.safeComposition(source, result.text.replace('{{Notas e referências}}', '{{Notas|grupo=outro}}\n\n{{Referências}}'),
            proofOptions), infobox);
    }
}
console.log('Cite boundaries, collectors, citation roles, protected owners and recovery passed in both formats.');
