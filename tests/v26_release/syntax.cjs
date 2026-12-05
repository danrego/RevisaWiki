'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const directory = path.resolve(process.argv[2] || 'dist/2.6');
const stem = ['RevisaWiki_v2_6', 'RevisaWiki_v2_6_0', 'RevisaWiki_v2_5_1'].find(name =>
    fs.existsSync(path.join(directory, name + '.js')));
assert.ok(stem, 'Both release variants must be built');

for (const suffix of ['', '_completo']) {
    const api = require(path.join(directory, stem + suffix + '.js'));
    const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo',
        preset: 'all', registryDoiCheck: false, autoPreview: false };
    const syntax = source => api.syntaxRepairPlan(source, cfg);
    const health = source => api.v24SyntaxScan(source).issues.map(issue => issue.code);
    const adjust = source => api.calculate({ kind: 'adjust', source, originalSource: source, options: api.v210SerializableOptions(cfg) });
    const check = (before, after) => {
        assert.equal(syntax(before).text, after, 'Repair leaves all other source bytes intact');
        assert.equal(syntax(after).text, after, 'Repair is idempotent');
        assert.deepEqual(health(after), []);
    };

    for (const localOpen of ['{{TwoLegStart}}', '{{Lista de asteroides/topo}}', '{{Lista_de_asteroides/topo|top-link=no}}']) {
        const source = localOpen + '\n|-\n| Valor\n|}\n\n{{Referências}}';
        assert.deepEqual(health(source), []);
        assert.equal(syntax(source).text, source);
        assert.deepEqual(api.v219IndexedSyntaxContext(source, source.indexOf('| Valor')).tables, [0]);
    }
    for (const unknown of ['{{TwoLegStart|coleção=1}}', '{{Lista de asteroides/topo|unknown=no}}', '{{Inventada}}']) {
        const source = unknown + '\n| Dados\n|}\n\n';
        assert.ok(health(source).includes('syntax-stray-table-close'));
        assert.equal(syntax(source).text, source);
    }
    const twoLeg = '{{TwoLegStart}}\n{{TwoLegResult|A||1–0|B||1–0|0–0}}\n{{TwoLegEnd}}';
    assert.deepEqual(health(twoLeg), []);
    assert.deepEqual(api.v219IndexedSyntaxContext(twoLeg, twoLeg.indexOf('{{TwoLegResult')).tables, [0]);
    assert.equal(syntax(twoLeg).text, twoLeg);

    const block = '\n\n== História ==\n[[Ficheiro:Exemplo.png|miniatura|Legenda]]\n{{Referências}}';
    for (const inline of ['Uma [[Áudio|faixa com " no título]]', 'Depois de 16" em março.',
        'Texto.<ref>Apoio.</ref>{{sfn|Autor|2022|ps=Observação " sem fecho}}',
        'Texto afirmou "a mudança.']) {
        const source = inline + block;
        assert.deepEqual(health(source), []);
        assert.equal(syntax(source).text, source);
    }
    assert.ok(health('Exemplo de sintaxe: "texto' + block).includes('syntax-opaque-unclosed'));
    const literal = 'O manual diz "use {{Citar web|título=exemplo}]".';
    assert.equal(syntax(literal).text, literal);
    const citedQuotation = 'Citou "uma frase.<ref>{{Citar web|título="Um título": expressão|url=https://example.org}}</ref>" O contexto continua.' + block;
    assert.deepEqual(health(citedQuotation), []);
    assert.equal(api.v24SyntaxScan(citedQuotation).tokens.filter(token => token.name === 'ref').length, 2);
    assert.equal(syntax(citedQuotation).text, citedQuotation);

    const table = '{| class="wikitable"\n | style="text-align:center |{{Exemplo\n |imagem=Exemplo.png\n}}\n|}';
    assert.deepEqual(health(table), []);
    const preformatted = ' Exemplo {{Citar web| exemplo}]\nFim.';
    assert.equal(syntax(preformatted).text, preformatted);
    check('{| class="wikitable"\n|-\n| style="height:4px |\n|-\n| Valor\n|}',
        '{| class="wikitable"\n|-\n| style="height:4px "|\n|-\n| Valor\n|}');
    check('{| class="wikitable"\n! style="text-align:center”| Dado\n|-\n| Valor\n|}',
        '{| class="wikitable"\n! style="text-align:center"| Dado\n|-\n| Valor\n|}');
    check('| texto\n\n{| class="wikitable"\n| dado\n|}\'\'\'Legenda\'\'\'',
        '| texto\n\n{| class="wikitable"\n| dado\n|}\n\'\'\'Legenda\'\'\'');
    const open = '== Temporadas ==\n{| class="wikitable"\n! Ano\n|-\n| 2001\n|-\n| 2002\n\n== Referências ==\n{{Referências}}';
    check(open, open.replace('== Referências', '|}\n\n== Referências'));
    assert.equal(api.syntaxRepairPlan(open, { ...cfg, sectionOnly: true }).text, open);
    const champion = '{| class="wikitable"\n! Taça\n|-\n|<center>\'\'\'[[Vencedor]]\'\'\'<br />(primeiro título)\n|}';
    check(champion, champion.replace('título)', 'título)</center>'));
    const empty = '{| class="wikitable"\n! Ano\n|-\n| align=left|\n<small>\n|-\n| Resultado\n|}';
    check(empty, empty.replace('<small>', ''));
    const citedTable = 'Texto.<ref name="Fonte">Fonte.</ref>\n\n' + empty.replace('| Resultado',
        '|<small>Vencedor<ref name="Fonte" />') + '\n\n{{Referências|col=2}}';
    const tableResult = adjust(citedTable);
    assert.deepEqual(tableResult.preservation, []);
    assert.equal(tableResult.localCompositionSafety.accepted, true);
    assert.equal(tableResult.automaticRecovery, undefined);
    assert.match(tableResult.text, /Vencedor<ref name="Fonte"\s*\/>\s*<\/small>/);
    assert.match(tableResult.text, /\{\{Referências\}\}$/);
    assert.deepEqual(health(tableResult.text), []);
    const wrongGroup = tableResult.text.replace('{{Referências}}', '{{Referências|group=outras}}');
    assert.ok(api.preservationAudit(citedTable, wrongGroup, cfg).some(issue => issue.code === 'lost-source-reference-collector'));
    const wrongSource = tableResult.text.replace('>Fonte.</ref>', '>Sem relação.</ref>');
    assert.ok(api.preservationAudit(citedTable, wrongSource, cfg).some(issue => issue.code === 'lost-reference-binding'));
    const footer = '{{Crescimento populacional do Censo do Brasil|rodape=<div class="center">Censo<br />2022.\n}}';
    const citedFooter = footer.replace('2022.', '2022.<ref>Fonte.</ref>');
    check(citedFooter, citedFooter.replace('</ref>', '</ref></div>'));
    assert.equal(syntax(citedFooter.replace('rodape=', 'lucro=')).text, citedFooter.replace('rodape=', 'lucro='));
    const anthem = '{{Info/País\n|hino=<center>[[Ficheiro:Hino.ogg]]</div><center>\n|nome=País\n}}';
    check(anthem, anthem.replace('</div><center>', '</center>'));
    for (const ambiguous of [open.replace('| 2002', '| 2002\nParágrafo'),
        '{| class="wikitable"\n|-\n|<small>{{Bloco\n|1=Texto\n}}\n|}',
        '{| class="wikitable"\n! style="background:url(https://exemplo.invalid) | Valor\n|}',
        '{| class="wikitable"\n! style="width:20px || Outro\n|}',
        '{| class="wikitable"\n! style="height:4px | Texto "literal"\n|}']) {
        assert.equal(syntax(ambiguous).text, ambiguous);
    }

    const gallery = '<gallery mode="packed-hover>\nFicheiro:Exemplo.jpg|Legenda\nArquivo:Réplica.svg|[[A|B]]\n</gallery>';
    const goodGallery = gallery.replace('packed-hover>', 'packed-hover">');
    check(gallery, goodGallery);
    assert.ok(adjust(gallery).text.includes('<gallery mode="packed-hover">'));
    for (const ambiguous of [gallery.replace('packed-hover', 'qualquer'), gallery.replace('Arquivo:Réplica.svg', 'texto'),
        gallery.replace('</gallery>', ''), '<nowiki>' + gallery + '</nowiki>',
        '{{Exemplo|1=\n' + gallery + '\n}}']) {
        assert.equal(syntax(ambiguous).text, ambiguous);
    }

    const image = '[[Ficheiro:Exemplo.png|miniatura|<center>Legenda]]';
    check(image, image.replace('Legenda]]', 'Legenda</center>]]'));
    const alias = 'Texto.<ref name="Ex">Fonte.</ref> Outro.<ref. name="Ex" />';
    const aliasDraft = alias + '\n\n{{Referências}}';
    const aliasResult = adjust(aliasDraft);
    assert.equal(aliasResult.text, aliasDraft.replace('<ref.', '<ref'));
    assert.ok(aliasResult.changes.some(change => change.id === 'syntaxTagTypos' && change.count === 1));
    assert.equal(aliasResult.automaticRecovery, undefined);
    assert.deepEqual(aliasResult.preservation, []);
    assert.equal(api.v25SafeRepairPlan(aliasDraft, { ...cfg, references: false }).text, aliasDraft);
    const orphan = 'Texto recente</sub>.<ref>Fonte.</ref>';
    check(orphan, orphan.replace('</sub>', ''));
    for (const ambiguous of [alias.replace('name="Ex">', 'name="Ex" group="a">'),
        alias.replace('name="Ex">', 'name="Outro">'),
        alias.replace(' Outro.', '<ref name="Ex">Mais.</ref> Outro.'),
        '<nowiki>' + orphan + '</nowiki>', '<sub>' + orphan,
        image.replace('Legenda', 'Legenda <br/> com outro elemento')]) {
        assert.equal(syntax(ambiguous).text, ambiguous);
        if (ambiguous.includes('<ref.')) assert.equal(api.v25SafeRepairPlan(ambiguous, cfg).text, ambiguous);
    }
}

console.log('RevisaWiki 2.6 syntax proofs and preservation cases passed in both distributions.');
