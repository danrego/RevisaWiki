'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const runtime = path.resolve(process.argv[2]);
const version = require(path.join(runtime, 'MANIFESTO_RUNTIME.json')).version;
const api = require(path.join(runtime, 'RevisaWiki_v' + version.replaceAll('.', '_') + (process.argv[3] === 'complete' ? '_completo' : '') + '.js'));
const markdown = fs.readFileSync(path.resolve(__dirname, '../../docs/release-inputs/2.4/demonstracao.md'), 'utf8');
const examples = markdown.split(/^## /m).slice(1);
const options = api.v210SerializableOptions(api.pageContextOptions({
    ...api.defaults, namespaceNumber:0, contentModel:'wikitext', pageTitle:'Exemplo',
    autoPreview:false, registryDoiCheck:false,
}));
for (const example of examples) {
    const pair = example.split(/^(?:Antes|Depois)$/m).slice(1).map(text =>
        text.replace(/^ {4}/gm, '').trim());
    assert.equal(pair.length, 2, example);
    const [source, expected] = pair;
    const outcome = api.calculate({kind:'adjust',source,originalSource:source,options});
    assert.equal(outcome.text, expected);
    assert.deepEqual(outcome.preservation, []);
}
assert(examples.length >= 4);
console.log(JSON.stringify({version:api.version,documentationExamples:examples.length,wikipediaWrites:0}));
