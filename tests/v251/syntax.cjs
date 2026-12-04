'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const directory = path.resolve(process.argv[2] || 'dist/2.5.1');
const stockDirectory = path.resolve(__dirname, '../../dist/2.5');
const optionsFor = api => ({
  ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Teste',
  preset: 'all', registryDoiCheck: false, autoPreview: false
});

function adjust(api, source, options) {
  return api.calculate({ kind: 'adjust', source, originalSource: source, options: api.v210SerializableOptions(options) });
}

for (const suffix of ['', '_completo']) {
  const api = require(path.join(directory, 'RevisaWiki_v2_5_1' + suffix + '.js'));
  const stock = require(path.join(stockDirectory, 'RevisaWiki_v2_5' + suffix + '.js'));
  const config = optionsFor(api);
  const quoted = '{{Info/Biografia/Wikidata}}\n\nCitou "um caso,<ref name="Fonte">{{citar revista |título=História com "aspas" |obra=Jornal}}</ref> que ocorreu".\n\n{{Referências}}';
  assert.deepEqual(api.v24SyntaxScan(quoted).issues, []);
  assert.deepEqual(api.v24SyntaxScan(quoted).tokens.filter(token => token.name === 'ref').map(token => token.close), [false, true]);
  assert.ok(api.v219IndexedSyntaxContext(quoted, 0));
  const consecutive = quoted.replace('</ref> que ocorreu', '</ref><ref name="Dois">Outra fonte.</ref> que ocorreu');
  assert.deepEqual(api.v24SyntaxScan(consecutive).issues, []);
  assert.deepEqual(api.v24SyntaxScan(consecutive).tokens.filter(token => token.name === 'ref').map(token => token.close),
    [false, true, false, true]);
  const reuse = 'Menciona "o caso<ref name="Fonte" /> citado".\nOutra.<ref name="Fonte">Fonte original.</ref>\n{{Referências}}';
  assert.equal(api.v24SyntaxScan(reuse).tokens.filter(token => token.name === 'ref').length, 3);
  for (const literal of ['"Exemplo {{small|texto}] literal".', '<nowiki>"Exemplo <ref name="a">texto</ref>. "</nowiki>']) {
    assert.equal(api.syntaxRepairPlan(literal, config).text, literal);
    assert.equal(api.v24SyntaxScan(literal).tokens.filter(token => token.name === 'ref').length, 0);
  }
  for (const other of [
    'Citou “uma passagem.<ref name="a">Fonte.</ref> Uma citação “no meio” e mais texto.',
    'Citou "uma passagem com uma referência simples.<ref>Fonte.</ref>" e continuou.'
  ]) {
    assert.deepEqual(api.v24SyntaxScan(other), stock.v24SyntaxScan(other));
  }

  const pipe = '{{s-start}}\n{{s-bef|1=Anterior\n|}}\n{{s-end}}\n\n{{Referências}}';
  assert.ok(api.v219SyntaxContextIndex(pipe));
  assert.deepEqual(api.v24SyntaxScan(pipe).issues, []);
  assert.deepEqual(api.v219IndexedSyntaxContext(pipe, pipe.indexOf('{{s-end}}')), {
    templates: [], html: [], tables: [0], links: [], external: []
  });
  assert.deepEqual(api.v24SyntaxScan('{|\n| Dados\n|}').issues, []);

  for (const closer of ['}', '}]', ']}']) {
    const body = '{{Citar web|url=https://exemplo.invalid|título=Fonte ' + closer;
    const valid = body + '\n|data=2020\n}}';
    assert.equal(api.automaticSyntaxRepairs(valid, config), valid, 'do not shorten a closed citation');
    const balanced = 'Texto.<ref>' + valid + '</ref>\n{{Referências}}';
    assert.match(adjust(api, balanced, config).text, /\|data=2020\s*}}/);
    const genuinelyOpen = body;
    assert.ok(adjust(api, genuinelyOpen, config).text.trimEnd().endsWith('}}'));
  }

  const image = '[[Ficheiro:Mapa.png|miniatura|Mapa da cidade]]';
  for (const suffix of [' ;termo', ' #lista', ' *lista', ' == Título ==', ' {| class="wikitable"']) {
    assert.deepEqual(api.v2217SourceImageLines(image + suffix), []);
  }
  assert.deepEqual(api.v2217SourceImageLines("Texto em ''itálico " + image + " continua''."), []);
  assert.deepEqual(api.v2217SourceImageLines('[[Ficheiro:Logo.png|96px]] Empresa cita outra empresa.'), []);
  assert.deepEqual(api.v2217SourceImageLines('[[Ficheiro:Logo.png|linhadebase|96px]] Empresa cita outra empresa.'), []);
  assert.equal(api.v2217SourceImageLines('Texto. ' + image + ' Texto.').length, 1);
  const caption = '[[Ficheiro:Exemplo.jpg|miniatura|Floyd Mayweather';
  assert.equal(api.v223CaptionPlan(caption + ' Jr.]]', config).text, caption + ' Jr.]]');
  assert.equal(api.v223CaptionPlan(caption + '.]]', config).text, caption + ']]');

  const colliding = '{{Infobox\n|header1=Animais\n|label1=Espécie\n|data1=[[Arara]]\n}}\n\nTexto.';
  assert.match(adjust(api, colliding, config).text, /\{\{Infobox\b/);
  assert.match(adjust(api, colliding.replace('header1', 'header2'), config).text, /\{\{Infocaixa\b/);
  const small = '{{Info/Partido político\n|nome=Partido\n|cores=Rosa <small> (tradicional)\n|sede=Lisboa\n}}\n\nTexto.';
  const div = '{{Info/Companhia aérea\n|hubs_secundários = <div>\n* [[Aeroporto internacional]]\n* Exemplo\n|nome=Aérea\n}}\n\nTexto.';
  const finalDiv = '{{Info/Musical\n|nome=Obra\n|apre_notáveis = <div class="lista">\n* [[Aeroporto internacional]]\n* Exemplo\n}}\n\nTexto.';
  for (const [source, after, expected] of [
    [small, 'tradicional)', 'tradicional)</small>'],
    [small.replace('Texto.', 'Texto <small>de apoio</small>.'), 'tradicional)', 'tradicional)</small>'],
    [div, '* Exemplo\n', '* Exemplo\n</div>\n'],
    [div.replace('* Exemplo\n', '* Exemplo\n\n'), '* Exemplo\n\n', '* Exemplo\n\n</div>\n'],
    [div.replace('* Exemplo', '* Exemplo<ref name="a">Fonte.</ref>'), '* Exemplo<ref name="a">Fonte.</ref>\n',
      '* Exemplo<ref name="a">Fonte.</ref>\n</div>\n'],
    [finalDiv, '* Exemplo\n', '* Exemplo\n</div>\n']
  ]) {
    assert.equal(api.automaticSyntaxRepairs(source, config), source.replace(after, expected));
    assert.ok(adjust(api, source, config).text.includes(expected.replace('\n\n</div>', '\n</div>')));
  }
  for (const source of [
    small.replace('cores=', 'sede='),
    small.replace('<small>', '<small class="exemplo">'),
    small.replace('Texto.', 'Texto.</small>'),
    div.replace('* Exemplo', 'Prosa sem lista.'),
    div.replace('<div>', '<nowiki><div></nowiki>'),
    div.replace('Texto.', 'Texto.</div>'),
    div.replace('* Exemplo', '* <ref name="v">Referência')
  ]) {
    assert.equal(api.automaticSyntaxRepairs(source, config), source);
  }

  for (const source of [
    '<a id="sentinela">Texto</a>.',
    'Texto</a> sem abertura.',
    '{{Small|<a id="sentinela">Texto</a>}}',
    '{| class="wikitable"\n| <a id="sentinela">Texto</a>\n|}',
    '[[Alvo|<a id="sentinela">Texto</a>]]',
    '<nowiki></a></nowiki>',
    'Uma "citação com <a>marcação</a>" antes de texto.</a>',
    '<a><b>Texto</a></b>'
  ]) {
    const expected = stock.v24SyntaxScan(source);
    const actual = api.v24SyntaxScan(source);
    for (const key of ['view', 'contextView', 'issues', 'boundaries', 'tokens', 'html', 'templates', 'links', 'external', 'tables']) {
      assert.deepEqual(actual[key], expected[key], 'anchor scan differs in ' + key + ' for ' + source);
    }
  }
  console.log('Syntax regression passed for ' + (suffix ? 'complete' : 'split'));
}
