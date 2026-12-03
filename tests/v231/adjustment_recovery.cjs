'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runtime = path.resolve(process.argv[2]);
const complete = process.argv[3] === 'complete';
const version = require(path.join(runtime, 'MANIFESTO_RUNTIME.json')).version;
const core = path.join(runtime, 'RevisaWiki_v' + version.replaceAll('.', '_') + (complete ? '_completo' : '') + '.js');
const cases = ['normal', 'late-writer-exception', 'template-writer-exception', 'rejected-candidate',
    'count-exception', 'fatal-interruption'];
if (!process.argv[4]) {
    const results = cases.map(id => {
        const result = spawnSync(process.execPath, [__filename, runtime, process.argv[3] || 'split', id],
            { encoding: 'utf8', timeout: 25000 });
        assert.ifError(result.error);
        assert.equal(result.status, 0, id + '\n' + result.stderr);
        return JSON.parse(result.stdout);
    });
    console.log(JSON.stringify({bundle:complete ? 'complete' : 'split', cases:results, wikipediaWrites:0}));
    process.exit(0);
}
const id = process.argv[4];
assert(cases.includes(id));
let code = fs.readFileSync(core, 'utf8');
function replace(from, to) {
    assert.equal(code.split(from).length, 2, from);
    code = code.replace(from, () => to);
}
const template = 'let i=citation(a.text,cfg,bump,warn);';
const cleanup = 'const M=stage(N.restore(A),(bump,warn)=>v219FinalLocalCleanup(N.restore(A),cfg,bump));';
if (id === 'late-writer-exception' || id === 'fatal-interruption') {
    replace(cleanup, 'const M=stage(N.restore(A),(bump,warn)=>{' +
        'bump("fixtureDiscardedUpdate");const error=new Error("Simulated cleanup exception");' +
        (id === 'fatal-interruption' ? 'error.noFallback=true;' : '') + 'throw error;});');
}
if (id === 'template-writer-exception') {
    replace(template, 'if(a.text.includes("Citação isolada")){bump("fixtureDiscardedUpdate");throw Error("Simulated isolated template exception");}' + template);
}
if (id === 'rejected-candidate') {
    replace(cleanup, cleanup.replace('=>v219FinalLocalCleanup(N.restore(A),cfg,bump)',
        '=>cfg.citationRepairs!==false?v219FinalLocalCleanup(N.restore(A),cfg,bump).replace("example.org/fonte","example.org/incorreto"):v219FinalLocalCleanup(N.restore(A),cfg,bump)'));
}
if (id === 'count-exception') {
    const counter = complete ? 'bh' : 'Ch';
    replace(`return v231AdjustmentCount(e,t,${counter})`,
        'return v231AdjustmentCount(e,t,()=>{throw Error("Simulated count exception")})');
}
const loaded = new Module(core, module);
loaded.filename = core;
loaded.paths = Module._nodeModulePaths(path.dirname(core));
loaded._compile(code, core);
const api = loaded.exports;
const source = "'''Exemplo''' é um verbete . Sobre [[Brasil|Brasil]]." +
    '<ref>{{Citar web|url=https://example.org/fonte|título=Citação isolada}}</ref>' +
    '\n\n== Referências ==\n<references />\n';
const cfg = api.v210SerializableOptions({ ...api.defaults, namespaceNumber:0, pageTitle:'Exemplo',
    contentModel:'wikitext', autoPreview:false, registryDoiCheck:false });
const context = 'fixture-context';
const job = { kind:'adjust', source, originalSource:source, options:cfg,
    localSafetyOptionsSnapshot:JSON.stringify(cfg), localSafetyContext:context };
if (id === 'fatal-interruption') {
    assert.throws(() => api.calculate(job), error => error.noFallback === true);
    console.log(JSON.stringify({id, interrupted:true}));
    process.exit(0);
}
const result = api.calculate(job);
const bound = api.v219BindLocalResultSafety(job, result);
assert.equal(bound.text, result.text);
assert.equal(api.v219AutomaticResultSafety(source, result, context).accepted, true);
assert.equal(api.v219AutomaticResultSafety(source, result, 'wrong-context').accepted, false);
assert.deepEqual(result.preservation, []);
assert(result.text.includes("é um verbete. Sobre [[Brasil]]."));
assert(result.text.includes('https://example.org/fonte'));
assert(!result.text.includes('incorreto'));
assert(result.text.includes('{{Referências}}'));
assert(!result.changes.some(change => change.id === 'fixtureDiscardedUpdate'));
assert.equal(result.byteMetrics.delta, Buffer.byteLength(result.text) - Buffer.byteLength(source));
if (id === 'normal') assert.equal(result.v231Partial, false);
else if (id === 'rejected-candidate') assert(result.automaticRecovery);
else assert.equal(result.v231Partial, true);
if (id === 'count-exception') assert(!result.retainedAdjustments?.exact);
else assert(result.retainedAdjustments?.exact && result.retainedAdjustments.count >= 2);
console.log(JSON.stringify({id, retained:result.retainedAdjustments?.count ?? null, delta:result.byteMetrics.delta}));
