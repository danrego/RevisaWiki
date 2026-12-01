'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const folder = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.6'));
const mode = process.argv[3] || 'core';
assert(['core', 'complete'].includes(mode));
const api = require(path.join(folder, 'RevisaWiki_v2_23_6' + (mode === 'complete' ? '_completo' : '') + '.js'));
assert.equal(api.version, '2.23.6');
const options = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Exemplo', contentModel: 'wikitext',
    autoPreview: false, registryDoiCheck: false };
const calculate = source => api.calculate({ kind: 'adjust', source, originalSource: source, options });
const notes = '{{Notas}}';
const refs = '{{Referências}}';
const combined = '{{Notas e referências}}';
const pair = notes + '\n' + refs;
const body = 'Primeira frase.<ref name="fonte">Publicação de exemplo.</ref> Segunda frase.';
const note = '{{Nota de rodapé|nota=Uma nota com sua própria fonte.<ref name="nota-1">Outra publicação.</ref>}}';
const head = body + note + '\n\n';
const bibliography = '== Bibliografia e leitura adicional ==\n';
const book = '* {{Citar livro|título=Referência bibliográfica|ano=2000}}\n';
const columns = bibliography + '{{Div col|2}}\n' + book + '{{Div col fim}}\n';
const navigation = '{{Revolução Cultural}}\n{{Economia da China}}\n{{Portal3|China|História}}\n';
const rows = source => api.v2221ReferenceRows(source).map(row => row.raw);

let changed = 0;
let guarded = 0;
let layout = 0;
for (const tail of [
    columns,
    columns + '\n' + navigation,
    bibliography + '{{Div col|colwidth=30em|small=sim}}\n' + book + '{{Div col end}}\n',
    bibliography + '{{InícioRef|colwidth=30em|indent=yes}}\n' + book + '{{RefFim}}\n',
    bibliography + '{{Refbegin|30em}}\n' + book + '{{Refend}}\n',
    navigation,
    '{{Economia da China|state=collapsed}}\n{{Revolução Cultural|state=plain}}\n',
]) {
    for (const renderers of [pair, notes + '\n\n{{Referências|col=2}}']) {
        const source = head + renderers + '\n\n' + tail;
        const plan = api.v2221ReferenceCollectorsPlan(source, options);
        assert.equal(plan.text, head + combined + '\n\n' + tail);
        assert(api.v2221ReferenceCollectorsProof(source, plan.text, plan, options));
        assert(!api.v2221ReferenceCollectorsProof(source, plan.text + 'X', plan, options));
        const result = calculate(source);
        assert.deepEqual(rows(result.text), [combined]);
        assert(result.text.includes(body + note));
        assert.deepEqual(result.preservation, []);
        assert.equal(api.v219AutomaticResultSafety(source, result).accepted, true);
        assert.equal(calculate(result.text).text, result.text);
        changed++;
    }
}
for (const renderers of [combined, pair, notes + '\n{{Referências|col=2}}']) {
    const source = body + '\n\n' + renderers + '\n\n' + columns + '\n' + navigation;
    assert.deepEqual(rows(calculate(source).text), [refs]);
    changed++;
}
for (const suffix of [
    '{{Modelo não catalogado}}',
    '{{Economia da China|state={{Modelo não catalogado}}}}',
    '{{Revolução Cultural|extra=outra informação}}',
    bibliography + '{{Div col|style=background:red}}\n' + book + '{{Div col fim}}',
    bibliography + '{{InícioRef|seção=Notas}}\n' + book + '{{RefFim}}',
    bibliography + '{{Div col|2}}\n' + book + '{{Div col fim}}\nNova fonte.<ref>Fonte posterior.</ref>',
    columns + '\nFim.{{Nota de rodapé|nota=Nota posterior.|grupo=nt}}',
    columns + '\n{{Referências|grupo=Nota|nível=0}}',
]) {
    const source = head + pair + '\n\n' + suffix + '\n';
    const plan = api.v2221ReferenceCollectorsPlan(source, options);
    assert(!plan.text.includes(combined), suffix);
    assert(!calculate(source).text.includes(combined), suffix);
    guarded++;
}
{
    const linked = head.replace('Segunda frase.', 'Ver [[#Notas]].');
    const source = linked + '== Notas ==\n' + notes + '\n\n== Referências ==\n' + refs + '\n\n' + columns;
    assert(!api.v2221ReferenceCollectorsPlan(source, options).text.includes(combined));
    guarded++;
}
{
    // Keep an explicit reference bank and references cited from a note.
    const bank = '<ref name="fonte">Fonte definida na lista.</ref>';
    const source = 'Frase.<ref name="fonte" />' + note + '\n\n' + notes +
        '\n{{Referências|refs=' + bank + '}}\n\n' + columns;
    const result = calculate(source);
    assert.deepEqual(rows(result.text), ['{{Notas e referências|refs=' + bank + '}}']);
    assert.equal(api.v219AutomaticResultSafety(source, result).accepted, true);
    changed++;
}

const links = Array.from({ length: 10 }, (_, i) => '* [https://example.org/' + i + ' Item ' + i + ']');
for (const raw of ['{{Correlatos|commonscat=Example|wikidata=Q42}}', '{{Wikcionário|exemplo}}',
    '{{Wikiversidade|Curso/Exemplo}}']) {
    // Include lower-priority sections in layouts that have a higher one.
    for (const [target, heading, prefix, suffix] of [
        ['== Ver também ==', 'Ligações externas',
            '== Ver também ==\n* [[Tema]]\n\n' + combined + '\n\n',
            '\n== Leitura adicional ==\n' + book],
        ['== Ligações externas ==', 'Ligações externas', combined + '\n\n',
            '\n== Leitura adicional ==\n' + book],
        ['== Leitura adicional ==', 'Leitura adicional', combined + '\n\n', ''],
        [combined, 'Bibliografia', combined + '\n\n', ''],
    ]) {
        for (const kind of ['list', 'div', 'columns']) {
            const list = kind === 'list' ? links.slice(0, 2) : links;
            const items = [list[0], '* ' + raw, ...list.slice(1)].join('\n');
            const sourceList = kind === 'columns' ? '{{Colunas-lista|2|2=\n' + items + '\n}}' :
                kind === 'div' ? '{{Div col|colunas=2}}\n' + items + '\n{{Div col fim}}' : items;
            const source = head + prefix + '== ' + heading + ' ==\n' + sourceList + '\n' + suffix;
            const result = calculate(source);
            const pos = result.text.indexOf(target);
            assert(pos >= 0);
            assert(result.text.slice(pos + target.length).trimStart().startsWith(raw));
            assert.equal(result.text.split(raw).length, 2);
            assert.deepEqual(result.text.match(/^\* \[https:\/\/example\.org[^\r\n]+/gm), list);
            assert.equal(api.v219AutomaticResultSafety(source, result).accepted, true);
            layout++;
        }
    }
}
console.log(JSON.stringify({ version: api.version, bundle: mode, changed, guarded, layout, wikipediaWrites: 0 }));
