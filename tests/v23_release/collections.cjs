'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const { patch, patchFactory } = require('../../src/v2_3_release/collections.cjs');

const mode = process.argv[2] || 'core';
const installedCore = process.argv[3];

function loadBaselineWithOverlay() {
    const baseline = path.join(__dirname, '../../dist/2.23.9.1');
    const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'revisawiki-collections-'));
    const stem = 'RevisaWiki_v2_23_9_1';
    const rulesName = `${stem}_regras.js`;
    const rulesPath = path.join(baseline, rulesName);
    const originalRules = fs.readFileSync(rulesPath, 'utf8');
    const originalFactory = require(rulesPath).factory.toString();
    const newFactory = patchFactory(originalFactory);
    const newRules = originalRules.replace(originalFactory, () => newFactory);
    const sha = text => crypto.createHash('sha256').update(text).digest('hex');
    const complete = mode === 'complete';
    const bundleName = `${stem}${complete ? '_completo' : ''}.js`;
    try {
        for (const suffix of ['catalogo', 'dados']) {
            const name = `${stem}_${suffix}.js`;
            fs.symlinkSync(path.join(baseline, name), path.join(staging, name));
        }
        fs.writeFileSync(path.join(staging, rulesName), newRules);
        const bundle = fs.readFileSync(path.join(baseline, bundleName), 'utf8');
        const projected = patch(complete ? bundle.replace(originalRules, () => newRules) : bundle, complete);
        fs.writeFileSync(path.join(staging, bundleName), projected.replaceAll(sha(originalFactory), sha(newFactory)));
        return require(path.join(staging, bundleName));
    } finally {
        fs.rmSync(staging, { recursive: true, force: true });
    }
}

const api = installedCore ? require(path.resolve(installedCore)) : loadBaselineWithOverlay();
const cfg = { ...api.defaults, namespaceNumber: 0, contentModel: 'wikitext', pageTitle: 'Exemplo',
    autoPreview: false, registryDoiCheck: false };
const calculate = (source, options = cfg) => api.calculate({ kind: 'adjust', source, originalSource: source, options });
const collect = text => api.v2221ReferenceRows(text).map(row => row.raw);

const cases = [];
function add(id, input, check) { cases.push({ id, input, check }); }

for (const name of ['chave  válida', 'chave\tválida', ' chave válida ']) {
    const reuse = `<ref name="${name}" />`;
    add(`valid whitespace ${JSON.stringify(name)}`,
        `Primeira afirmação.<ref name="chave válida">Fonte recuperável.</ref> Outra afirmação.${reuse}\n\n{{Referências}}\n`,
        text => assert(text.includes(reuse)));
}
const ordinary = 'Texto.<ref name="s">Fonte simples.</ref> Uma explicação.{{Nre|Uma nota.}}';
add('genuinely missing owner', `${ordinary} Mais texto.<ref name="chave inexistente" />\n\n{{Referências}}\n`,
    text => assert(!text.includes('chave inexistente')));
add('separate groups with matching names',
    'Texto.<ref name="chave comum" group="nota">Uma nota.</ref> Mais texto.<ref name="chave  comum" />\n\n{{Notas}}\n{{Referências}}\n',
    text => assert(!text.includes('<ref name="chave  comum" />')));

const definition = '<ref name="a">Título da fonte.</ref>';
for (const key of ['referências', 'referencias', 'ref']) {
    add(`reference bank ${key}`, `Texto.<ref name="a" />\n\n{{Referências|${key}=${definition}}}\n`,
        text => assert.deepEqual(collect(text), [`{{Referências|refs=${definition}}}`]));
}
for (const field of [
    'ref=Legendas apenas',
    `ref=${definition}|refs=<ref name="a">Outra fonte.</ref>`,
    `ref=${definition}|ref=${definition}`,
]) {
    add(`reference bank false positive ${field}`, `Texto.<ref name="a" />\n\n{{Referências|${field}}}\n`,
        text => assert(text.includes(`{{Referências|${field}}}`)));
}

const excerpt = `{| class="wikitable"\n! Nome !! N.º\n|-\n| Exemplo || 3<ref group="tabela">Nota interna da tabela.</ref>\n|}`;
const custom = '{{Referências|grupo=tabela|nível=0}}';
add('ordinary pair with independent grouped table references',
    `${ordinary}\n\n${excerpt}\n\n${custom}\n{{Notas}}\n{{Referências}}\n`,
    text => assert.deepEqual(collect(text), [custom, '{{Notas e referências}}']));
add('ordinary pair with competing note collector stays separate',
    `${ordinary}\n\n{{Referências|grupo=nota|nível=0}}\n{{Notas}}\n{{Referências}}\n`,
    text => assert(!text.includes('{{Notas e referências}}')));
add('an exact empty colon-suffixed imported collector',
    'Texto.<ref>Fonte simples.</ref>\n\n== Referências ==\n{{References:}}\n',
    text => assert.deepEqual(collect(text), ['{{Referências}}']));
add('a colon-suffixed template with content cannot be converted',
    'Texto.<ref>Fonte simples.</ref>\n\n{{References:|Identificação não comprovada}}\n',
    text => assert(text.includes('{{References:|Identificação não comprovada}}')));
const columns = '{{Colunas-lista|2|2=\n{{Notas}}\n{{Referências}}\n}}';
add('an active default collector in columns prevents a duplicate footer', `${ordinary}\n\n${columns}\n`,
    text => assert.deepEqual(collect(text), ['{{Notas e referências}}']));
add('the reversed column pair uses the same combined collector',
    `${ordinary}\n\n{{Colunas-lista|2|2=\n{{Referências}}\n{{Notas}}\n}}\n`,
    text => assert.deepEqual(collect(text), ['{{Notas e referências}}']));
add('the column pair without actual notes uses only the reference list',
    `Texto.<ref>Fonte simples.</ref>\n\n${columns}\n`, text => assert.deepEqual(collect(text), ['{{Referências}}']));
add('a column collector cannot consume a later citation', `${ordinary}\n\n${columns}\n\nOutro.<ref>Segunda fonte.</ref>\n`,
    text => assert.equal(text.match(/\{\{Referências\}\}/g)?.length, 2));
add('an overridden column parameter does not prevent a required collector',
    `${ordinary}\n\n{{Colunas-lista|2|2=\n{{Notas}}\n{{Referências}}\n|2=Outra coisa}}\n`,
    text => assert(text.endsWith('\n\n{{Referências}}\n')));

const regularTable = '{| class="wikitable"\n! Nome !! Número\n|-\n| Um || 1\n|-\n| Dois || 2\n';
add('redundant mixed table closer', `Contexto.\n\n${regularTable}</table>\n|}\n\nTexto de fecho.\n`, text => {
    assert(!text.includes('</table>'));
    assert.equal(text.match(/^\|\}$/gm)?.length, 1);
    assert(text.includes('| Um || 1\n|-\n| Dois || 2\n|}'));
    assert(text.includes('Texto de fecho.'));
});
add('required repair when no wikitable closer is present',
    `Contexto.\n\n${regularTable}</table>\n\nTexto de fecho.\n`,
    text => assert.equal(text.match(/^\|\}$/gm)?.length, 1));
add('HTML table close remains', '<table>\n<tr><td>Exemplo</td></tr>\n</table>\n',
    text => assert(text.includes('<tr><td>Exemplo</td></tr>\n</table>')));
for (const comment of ['', '<!-- delimitação -->']) {
    const table = regularTable + '|}' + comment;
    add(`detach a heading after the table closer ${comment || '(plain)'}`,
        `Contexto.<ref>Fonte simples.</ref>\n\n${table}== Referências ==\n<references />\n`,
        text => {
            assert(text.includes(`| Um || 1\n|-\n| Dois || 2\n|}${comment}\n`));
            assert(!text.includes('|}' + comment + '== Referências'));
            assert.equal(text.match(/\{\{Referências\}\}/g)?.length, 1);
        });
}
add('heading example in protected code', `<nowiki>\n${regularTable}|}== Referências ==\n</nowiki>\n`,
    text => assert(text.includes(`${regularTable}|}== Referências ==`)));
add('adjacent end section title is isolated',
    `Contexto.\n\n${regularTable}|}== Ligações externas ==\n* [https://example.org Fonte]\n`,
    text => assert(text.includes('|}\n== Ligações externas ==\n* [https://example.org Fonte]')));
add('existing heading with the same target blocks a second heading',
    `Contexto.\n\n${regularTable}|}== Ligações externas ==\n\n== Ligações externas ==\n* [https://example.org Fonte]\n`,
    text => assert(text.includes('|}== Ligações externas ==')));

add('pinned specific stub replaces the generic stub after the portal',
    `Texto.\n\n{{Esboço-livro}}[[Categoria:Livros de ficção científica]]\n{{Esboço}}\n{{Portal3|Literatura}}\n` +
    '{{Taxonbar}}\n{{Coord|1|2|display=title}}\n{{ORDENAÇÃOPADRÃO:X}}\n[[Categoria:Romances]]\n',
    text => {
        assert(!text.includes('{{Esboço}}'));
        const order = ['{{Taxonbar}}', '{{Portal3|Literatura}}', '{{Esboço-livro}}', '{{Coord|1|2|display=title}}',
            '{{ORDENAÇÃOPADRÃO:X}}', '[[Categoria:Livros de ficção científica]]', '[[Categoria:Romances]]'];
        assert(order.every((call, index) => text.includes(call) && (!index || text.indexOf(call) > text.indexOf(order[index - 1]))));
    });
add('uncatalogued name does not act as a stub', 'Texto.\n\n{{Esboço-fictício|conteúdo importante}}\n{{Esboço}}\n{{Portal3|Literatura}}\n',
    text => assert(text.includes('{{Esboço-fictício|conteúdo importante}}') && text.includes('{{Esboço}}')));

for (const typo of ['miniaturada', 'miniaturada-imagem', 'miniaturada imagem']) {
    add(`correct a padded standalone image option ${typo}`,
        `[[Ficheiro:Exemplo.jpg| ${typo} |240px|alt=Vista local|Legenda nominal]]\n\nTexto.\n`,
        text => assert(text.includes('[[Ficheiro:Exemplo.jpg| miniatura |240px|alt=Vista local|Legenda nominal]]')));
}
add('image caption that looks like a typo', '[[Ficheiro:Exemplo.jpg|miniatura| miniaturada ]]\n\nTexto.\n',
    text => assert(text.includes('[[Ficheiro:Exemplo.jpg|miniatura| miniaturada ]]')));
add('image in editable table cell stays in its cell',
    '{| class="wikitable"\n! Imagem\n|-\n| [[Ficheiro:Exemplo.jpg| miniaturada |240px|Legenda nominal]]\n|}\n',
    text => assert(text.includes('| [[Ficheiro:Exemplo.jpg| miniaturada |240px|Legenda nominal]]\n|}')));

const cite = raw => `Texto.<ref>${raw}</ref>\n\n{{Referências}}\n`;
const spanishJournal = '{{Cita publicación|título=Estudo da várzea|publicación=Revista de estudos|volumen=7|número=3|apellidos=Ramos|nombre=María|fecha=2020|editorial=Casa de Livros|url=https://example.org/estudo|fechaacceso=2024-04-10|idioma=es}}';
add('Spanish journal wrapper preserves each bibliographic role', cite(spanishJournal), text => {
    assert(!text.includes('{{Cita publicación'));
    for (const field of ['|periódico=Revista de estudos', '|volume=7', '|número=3', '|publicado=Casa de Livros',
        '|último=Ramos', '|primeiro=María', '|acessodata=2024-04-10', '|língua=es', '|url=https://example.org/estudo']) assert(text.includes(field), field);
});
for (const raw of [spanishJournal.replace('}}', '|fecha-publicación=2020-04-05}}'),
    spanishJournal.replace('}}', '|titulo=Otro título}}'), spanishJournal.replace('|fecha=2020', '|fecha=11-1983'),
    spanishJournal.replace('|fecha=2020', '|fecha=2020-02-30')]) {
    add(`Spanish wrapper with unproved data stays complete ${raw.length}`, cite(raw), text => assert(text.includes(raw)));
}
const catalanWeb = '{{Ref-web|url=https://example.org|títol=Informe|obra=Portal|editor=Premsa|consulta=2024-01-03|llengua=ca}}';
add('Catalan web title and publisher survive together', cite(catalanWeb), text => {
    for (const field of ['{{Citar web', '|título=Informe', '|obra=Portal', '|publicado=Premsa', '|acessodata=2024-01-03', '|língua=ca']) assert(text.includes(field), field);
    assert(!text.includes('editor-sobrenome'));
});
const mixedCatalan = catalanWeb.replace('}}', '|título=Outro título}}');
add('conflicting localized title and Catalan title stay untouched', cite(mixedCatalan), text => assert(text.includes(mixedCatalan)));
const personalEditor = catalanWeb.replace('editor=Premsa', 'editor=Laura Martínez');
add('an editorial person is not converted to a publisher', cite(personalEditor), text => assert(text.includes(personalEditor)));
const catalanArchive = 'https://web.archive.org/web/20191008154706/https://example.org/origen';
add('the existing Catalina archive repair keeps access to typed fields',
    cite('{{Ref-web|url=https://example.org/origen|títol=Origen|arxiuurl=' + catalanArchive + '}}'),
    text => assert(text.includes('|título=Origen|arquivourl=' + catalanArchive + '|arquivodata=2019-10-08')));
for (const suffix of ['.', ';']) {
    add(`trailing ${suffix} in subscription`, cite(`{{Citar web|título=Assinatura|url=https://example.org/obra?a=1&b=2|url-access=subscription${suffix}}}`),
        text => assert(text.includes('|acessourl=subscrição}}') && text.includes('https://example.org/obra?a=1&b=2')));
}
add('non-enumerated access prose is not reinterpreted', cite('{{Citar web|título=Assinatura|url=https://example.org/obra|url-access=subscription. Consulte a página}}'),
    text => assert(text.includes('subscription. Consulte a página')));
for (const raw of [
    '{{citar enciclopédia|sobrenome=Exemplo|nome=Ana|artigo=Entrada de teste|enciclopédia=Enciclopédia de teste|ano=1987|url=https://example.org/entrada}}',
    '{{cite encyclopedia|last=Example|first=Ana|encyclopedia=Test Encyclopedia|chapter=Test entry|chapter-url=https://example.org/chapter|url=https://example.org/book|year=2008|publisher=Test Press}}',
]) {
    const entry = raw.includes('chapter=') ? 'Test entry' : 'Entrada de teste';
    add(`encyclopedia entry ${entry} needs no hostname used as title`, cite(raw), text => {
        assert(text.includes('|capítulo=' + entry));
        assert(!text.includes('|título=example.org'));
        assert(text.includes(raw.match(/\|url=([^|}]+)/)[0]));
        if (raw.includes('chapter-url')) assert(text.includes('|capítulourl=https://example.org/chapter'));
    });
}
add('the fallback still handles a web citation with only an address', cite('{{Citar web|url=https://example.org/entrada}}'),
    text => assert(text.includes('|url=https://example.org/entrada|título=example.org')));

const noteDefinition = '<ref name="fonte de nota" group="nota">Fonte bibliográfica integral.</ref>';
const detail = '<ref name="fonte de nota" group="nota" details="p. 2" />';
const follow = '<ref follow="fonte de nota" group="nota">Continuação integral.</ref>';
add('native subreference attributes remain attached to the original group',
    `Uma nota.${noteDefinition} Outro detalhe.${detail} Continuação.${follow} Fonte principal.<ref>Fonte comum.</ref>\n\n{{Notas}}\n\n{{Referências|col=2}}\n`,
    text => {
        for (const reference of [noteDefinition, detail, follow]) assert(text.includes(reference));
        assert(!text.includes('{{Referências|col=2}}'));
    });

const footerReference = '\n\n{{Referências}}\n';
const listOf = size => Array.from({ length: size }, (_, index) => `* [[Artigo ${index}]], [https://example.org/lista?id=${index}&idioma=pt Detalhes]`).join('\n');
for (const [heading, wrappers] of [
    ['== Ver também ==', ['plain', 'anonymous', 'explicit']],
    ['== Ligações externas ==\n\n=== Documentos ===', ['plain', 'anonymous', 'explicit', 'paired']],
    ['== Leitura adicional ==', ['plain', 'anonymous']],
]) {
    for (const size of [7, 8]) for (const wrap of wrappers) {
        const bullets = listOf(size);
        const list = {
            plain: bullets,
            anonymous: '{{Colunas-lista|2|\n' + bullets + '\n}}',
            explicit: '{{Colunas-lista|2|2=\n' + bullets + '\n}}',
            paired: '{{Div col|colunas=2}}\n' + bullets + '\n{{Div col fim}}',
        }[wrap];
        add(`${heading} ${size} intact query links ${wrap}`, `Texto.<ref>Fonte.</ref>\n\n${heading}\n${list}${footerReference}`, text => {
            assert.equal(/\{\{(?:Colunas-lista|Div col)\b/.test(text), size === 8);
            assert(text.includes(bullets));
            assert(text.includes(footerReference));
            if (text.includes('{{Colunas-lista|')) assert(text.includes('{{Colunas-lista|2|2=\n'));
        });
    }
}

for (const box of ['Commonscat|Tema|Rótulo', 'Correlatos|wikidata=Q1', 'Wikcionário|Tema', 'Wikiversidade|Tema', 'Wikinotícias|Tema']) {
    for (const headings of [['Ver também', 'Ligações externas', 'Leitura adicional'], ['Ligações externas', 'Leitura adicional'], ['Leitura adicional'], []]) {
        const call = '{{' + box + '}}';
        const sections = headings.map(heading => '== ' + heading + ' ==\n* [[Tema]]\n\n').join('');
        const desired = headings.length ? '== ' + headings[0] + ' ==' : '{{Referências}}';
        add(`${box} fallback ${headings[0] || 'reference collector'}`, 'Texto.<ref>Fonte.</ref>\n\n' + sections +
            '{{Referências}}\n\n' + call + '\n\n{{Portal3|Literatura}}\n', text => {
            assert(text.slice(text.indexOf(desired) + desired.length).trimStart().startsWith(call));
            assert.equal(text.split(call).length, 2);
        });
    }
}

add('Spanish Listaref does not import a numeric section title', 'Texto.<ref>Fonte.</ref>\n\n{{Listaref|2}}\n',
    text => assert.deepEqual(collect(text), ['{{Referências}}']));
add('a linked numeric heading stays intact', 'Veja [[#2]].<ref>Fonte.</ref>\n\n{{Listaref|2}}\n',
    text => assert(/\{\{(?:Listaref|Referências)\|2\}\}/.test(text) && text.includes('[[#2]]')));

let checks = 0;
for (const { id, input, check } of cases) {
    const result = calculate(input);
    try {
        check(result.text);
        assert.deepEqual(api.preservationAudit(input, result.text, cfg), []);
        assert.equal(calculate(result.text).text, result.text);
    } catch (error) {
        console.error(JSON.stringify({ id, input, output: result.text, issues: result.issues }, null, 2));
        throw error;
    }
    checks++;
}

async function checkHarvardPreparation() {
    const bundlePath = path.join(__dirname, '../../dist/2.23.9.1/RevisaWiki_v2_23_9_1.js');
    const bundle = installedCore ? fs.readFileSync(installedCore, 'utf8') : patch(fs.readFileSync(bundlePath, 'utf8'), false);
    const start = bundle.indexOf('async function v23TryHarvardProposals(');
    const end = bundle.indexOf('async function v210VerifyIndependentGroups(', start);
    assert(start >= 0 && end > start);
    const excerpt = bundle.slice(start, end) + '\nv210PrepareHarvardProofs;';
    const scenarios = [
        { proves: '2', expected: ['0', '1', '2'], retained: '2' },
        { proves: '5', expected: ['0', '1', '2', '3', '4'] },
        { proves: '2', failed: '1', expected: ['0', '1'] },
        { proves: '1', existing: true, expected: ['1'], retained: '1' },
        { proves: '1', disabled: true, expected: [] },
    ];
    for (const { proves, failed, existing, disabled, expected, retained } of scenarios) {
        const reads = [];
        const task = { source: '0', guard() {}, ...(existing ? { previewBaseline: { text: '0' } } : {}) };
        const context = {
            root: { DOMParser: function DOMParser() {} }, message() {},
            v210HarvardAnchorCandidates: () => ['1', '2', '3', '4', '5'].map(after => ({ start: 0, end: 1, after })),
            taskParse: async (_task, text) => {
                reads.push(text);
                if (text === failed) throw new Error('Falha simulada na prévia');
                return { text };
            },
            v210HarvardAnchorNativeProof: (source, candidate, before, after) => {
                assert.equal(source, before);
                assert.equal(candidate.after, after);
                return after === proves ? after : null;
            },
        };
        const prepare = vm.runInNewContext(excerpt, context);
        const result = await prepare(task, { namespaceNumber: 0, autoPreview: !disabled });
        assert.deepEqual(reads, expected);
        assert.equal(result.harvardAnchorProofs?.[0], retained);
        assert.equal(result.harvardAnchorProofs?.length, disabled ? undefined : retained ? 1 : 0);
        checks++;
    }
}

checkHarvardPreparation().then(() => console.log(JSON.stringify({ version: api.version, mode, proofs: checks })))
    .catch(error => { console.error(error); process.exitCode = 1; });
