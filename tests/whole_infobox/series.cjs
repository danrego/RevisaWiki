'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

const bundle = process.argv[3] === 'complete' ? '_completo' : '';
const api = require(path.resolve(process.argv[2], 'RevisaWiki_v2_4_3' + bundle + '.js'));
const defaults = { ...api.defaults, namespaceNumber: 0, pageTitle: 'Ciclone de exemplo',
    contentModel: 'wikitext', autoPreview: false, registryDoiCheck: false };
const originalTail = "\n\nTexto.<ref name=\"vizinha\">Fonte independente.</ref>\n\n<references />\n";
const citation = '<ref name="artigo">{{cite journal|title=Artigo de exemplo|author=Nome de Exemplo|' +
    'date=November 2006|journal=Periódico de exemplo|volume=12|issue=1|pages=3–5|doi=10.1000/example}}</ref>';
const header = '{{Infobox weather event|image=Catarina 2004-03-27 1630Z.jpg|caption=Imagem de satélite|' +
    'formed={{Start date|2004|3|24|df=y}}|dissipated={{End date|2004|3|28}}}}';
const winds = '{{Infobox weather event/SSHWS|winds=85|pressure=972|pressure-suffix=<br />Valores medidos}}';
const effects = '{{Infobox weather event/Effects|year=2004|damage=350000000|fatalities=3–11|' +
    'areas=[[Brasil]]|refs=' + citation + '}}';
const footer = '{{Infobox weather event/Footer|series=[[Ciclone tropical]]}}';
const chain = header + winds + '<!-- observação original -->' + effects + '\n' + footer;
let checks = 0;

function adjust(source, options = defaults) {
    const result = api.calculate({ kind: 'adjust', source, originalSource: source, options });
    assert.equal(result.localCompositionSafety?.accepted, true);
    assert.deepEqual(result.preservation, []);
    assert.match(result.text, /\{\{Referências\}\}/u);
    assert.match(result.text, /<ref name="vizinha">Fonte independente\.<\/ref>/u);
    checks += 4;
    return result.text;
}

const localized = adjust(chain + originalTail);
for (const expected of [
    '{{Info/Evento meteorológico', '{{Info/Evento meteorológico/SSHWS',
    '{{Info/Evento meteorológico/Efeitos', '{{Info/Evento meteorológico/Rodapé',
    '{{Data de início|2004|3|24}}', '{{Data de fim|2004|3|28}}',
    '<!-- observação original -->', '<ref name="artigo">{{Citar periódico', 'novembro de 2006',
    'doi=10.1000/example', '350000000', '972', '85', '3–11',
]) {
    assert(localized.includes(expected), expected);
    checks++;
}
assert.equal(adjust(localized), localized);
checks++;

for (const rejected of [
    header + winds + effects,
    header + effects + winds + footer,
    header + winds + effects.replace('|damage=', '|damage-currency=EUR|damage=') + footer,
    header + winds + effects + footer + '{{Infobox weather event/Outro|dados=Valor}}',
    header + '\nTexto fora da infocaixa.\n' + winds + effects + footer,
    header.replace('2004|3|24', '2004|2|31') + winds + effects + footer,
    header + winds + effects.replace('date=November 2006', 'date=Spring 2006') + footer,
    header + winds.replace('|winds=', '|winds=90|winds=') + effects + footer,
    header + winds.replace('|winds=', '|child=no|winds=') + effects + footer,
    '<nowiki>' + chain + '</nowiki>',
    '{|\n|-\n|' + chain + '\n|}',
]) {
    assert.doesNotMatch(adjust(rejected + originalTail), /\{\{Info\/Evento meteorológico/u);
    checks++;
}
assert.doesNotMatch(adjust(chain + originalTail, { ...defaults, v2221InfoboxSourceWiki: 'es' }), /\{\{Info\/Evento meteorológico/u);
assert.doesNotMatch(adjust(chain + originalTail, { ...defaults, automaticInfoboxValues: false }), /\{\{Info\/Evento meteorológico/u);
assert.doesNotMatch(adjust(chain + originalTail, { ...defaults, citations: false }), /\{\{Info\/Evento meteorológico/u);
checks += 3;

const pacificHeader = header.replace('{{Start date|2004|3|24|df=y}}', 'March 24, 2004')
    .replace('{{End date|2004|3|28}}', '28 March 2004');
const jma = '{{Infobox weather event/JMA|winds=80|pressure=960}}';
const jtwc = '{{Infobox weather event/JTWC|winds=75|pressure=967|basin=WPac}}';
const pacific = [pacificHeader, jma, jtwc, effects, footer].join('\n');
const localizedPacific = adjust(pacific + originalTail);
for (const expected of [
    'March 24, 2004', '28 March 2004',
]) {
    assert(localizedPacific.includes(expected), expected);
    checks++;
}
for (const [type, expected] of [
    ['JMA', { ventos: '80', pressão: '960' }],
    ['JTWC', { ventos: '75', pressão: '967', bacia: 'WPac' }],
]) {
    const component = api.v2221InfoboxPipelineNodes(localizedPacific, defaults)
        .filter(node => node.depth === 0).map(node => api.v2221InfoboxRead(node.raw))
        .find(call => call?.title === 'Info/Evento meteorológico/' + type);
    assert(component);
    for (const [key, value] of Object.entries(expected)) {
        assert.equal(component.fields.find(field => field.key === key)?.value.trim(), value);
        checks++;
    }
}
assert.equal(adjust(localizedPacific), localizedPacific);
checks++;
for (const unsafe of [
    pacific.replace(jma + '\n' + jtwc, jtwc + '\n' + jma),
    pacific.replace(jma + '\n', ''),
    pacific.replace(jma, jma + '\n' + jma),
    pacific.replace('|basin=WPac', '|basin=Unknown'),
    pacific.replace('March 24, 2004', 'February 30, 2004'),
]) {
    assert.doesNotMatch(adjust(unsafe + originalTail), /\{\{Info\/Evento meteorológico\/JMA/u);
    checks++;
}

// UV Persei, enwiki oldid 1377150726. The series must stay together.
const starOptions = { ...defaults, pageTitle: "UV Persei" };
const starParts = [
    "{{Starbox begin\n| name = UV Persei\n}}",
    "{{Starbox observe\n| epoch          = [[J2000]]<ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n| constell       = [[Perseus (constellation)|Perseus]]\n| ra             = {{RA|02|10|08.27}}<ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n| dec            = {{DEC|+57|11|20.9}}<ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n| appmag_v       = 11.0–18.2 (range)<ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n}}",
    "{{Starbox character\n| class          = [[Dwarf nova]] ([[SU Ursae Majoris variable|SU UMa]]-type)<ref name=\"AAVSO International Variable Star Index (VSX)\"/><ref name=\"Samus-2017\"/>\n| variable       = [[Cataclysmic variable star|UGSU]]<ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n}}",
    "{{Starbox astrometry\n| dist_pc     = 249±9<ref name=\"Gaia Collaboration-2018\"/><ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n}}",
    "{{Starbox catalog\n| names = UV Per, AAVSO 0203+56A<ref name=\"AAVSO International Variable Star Index (VSX)\"/>\n}}",
    "{{Starbox end}}",
];
const originalNames = ["AAVSO International Variable Star Index (VSX)","Samus-2017","Gaia Collaboration-2018"];
const definitions = originalNames.map(name => '<ref name="' + name + '">Fonte de controle.</ref>').join("");
const starGap = "<!-- separador original -->";
const starTail = "\n\n" + definitions + originalTail;
const starBefore = starParts.join("\n" + starGap + "\n");
const starOutput = adjust(starBefore + starTail, starOptions);
const starBoxes = api.v2221InfoboxPipelineNodes(starOutput, starOptions)
    .filter(node => node.depth === 0).map(node => api.v2221InfoboxRead(node.raw)).filter(Boolean);
assert.equal(starBoxes.filter(box => box.title === "Info/Estrela").length, 1);
assert(starBoxes.every(box => !box.title.startsWith("Starbox ")));
assert.equal(starOutput.split(starGap).length - 1, starParts.length - 1);
for (const marker of ["+57° 11′ 20.9″", "249±9", "[[Sistema Internacional de Referência Celeste|ICRS]]", definitions]) {
    assert(starOutput.includes(marker), marker);
}
assert.equal(adjust(starOutput, starOptions), starOutput);
const missingEnd = starParts.slice(0, -1).join("\n");
assert(!adjust(missingEnd + starTail, starOptions).includes("{{Info/Estrela"));
const embedded = "<ref>" + starBefore + "</ref>";
const protectedSource = embedded + starTail;
const protectedResult = api.calculate({kind: "adjust", source: protectedSource, originalSource: protectedSource, options: starOptions});
assert(protectedResult.text.startsWith(embedded));
assert(protectedResult.text.includes("{{Referências}}"));
checks += 11;

console.log(JSON.stringify({ bundle: bundle || 'split', checks, wikipediaWrites: 0 }));
