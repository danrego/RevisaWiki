'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {parse} = require('@babel/parser');
const {patchCore} = require('../../src/v2_4_1/recovery.cjs');

function selectFunctions(source, decisions) {
    const selected = new Map();
    function walk(node) {
        if (!node || typeof node !== 'object') return;
        if (node.type === 'FunctionDeclaration' && decisions[node.id.name]?.(node)) {
            assert(!selected.has(node.id.name), node.id.name);
            selected.set(node.id.name, source.slice(node.start, node.end));
        }
        for (const [key, value] of Object.entries(node)) {
            if (key === 'loc') continue;
            if (Array.isArray(value)) value.forEach(walk);
            else walk(value);
        }
    }
    walk(parse(source));
    assert.equal(selected.size, Object.keys(decisions).length);
    return [...selected.values()].join('\n');
}

const wanted = Object.fromEntries([
    'taskParse', 'verifyAutomaticResult', 'v241PreviewReader', 'v241StructuralReferenceBindings',
    'v241EmptyCheckpoint', 'v241CanSkipCheckpoint', 'v241CitationLanguageKeys',
].map(name => [name, () => true]));
wanted.request = node => node.params.length === 4;

const optionSnapshot = JSON.stringify({autoPreview: true});
const newTask = () => ({
    source: 'Rascunho',
    guard() {},
    previewSession: {requests: new Set()},
    previewParses: new Map(),
    v2214RequestedOptionsSnapshot: optionSnapshot,
});
const tick = () => new Promise(resolve => setImmediate(resolve));
const selected = process.argv[2];
const cases = selected ? [selected] : ['RevisaWiki_v2_4.js', 'RevisaWiki_v2_4_completo.js'].map(file =>
    path.join(__dirname, '../../dist/2.4', file));

async function check(source, file) {
    const code = source.includes('function v241CanSkipCheckpoint(') ? source :
        patchCore(source, {complete: file.endsWith('completo.js')});
    let parseDraft;
    let worker;
    let nativeDecision;
    let composed = true;
    let projection;
    const requestMemory = new Map();
    let snapshots = 0;
    class Reader {
        parseFromString(html) {
            snapshots++;
            return {querySelectorAll: () => html.endsWith(' cite-removed') ? [] : [{
                id: 'cite_ref-source',
                closest: () => null,
                querySelector: () => null,
                querySelectorAll: () => [{getAttribute: () => '#cite_note-source'}],
            }]};
        }
    }
    const functions = selectFunctions(code, wanted);
    const requestSource = functions.slice(functions.indexOf('async function request('));
    const [, memoVariable] = /([$\w]+)\.get\([$\w]+\)/.exec(requestSource);
    const [, bytesVariable] = /([$\w]+)\+[$\w]+>1e7/.exec(requestSource);
    const scope = vm.createContext({
        [memoVariable]: requestMemory,
        [bytesVariable]: 0,
        parseDraft: (...args) => parseDraft(...args),
        v231ReferenceBannerHint: () => false,
        onlineSession: () => ({requests: new Set()}),
        mw: {Api: function Api() {}},
        root: {DOMParser: Reader},
        message() {},
        onlineError: error => error.message,
        v219SafetyTaskContext: () => 'ctx',
        v219AutomaticResultSafety: () => ({accepted: true}),
        v2214EffectiveResultOptions: (_source, _result, options) => composed ? options : null,
        discussionProtectionRanges: () => [],
        v2214Remaining: task => task.guard(),
        v2214PreservedResult: ({source: text}) => ({text, changes: []}),
        syntaxRepairSourceProof: (_source, text) => ({applied: text === 'Candidato total', accepted: false}),
        v241SyntaxPreviewWithProof: (...args) => nativeDecision(...args),
        v2216LayoutColumns: () => ['safe'],
        V2214_RECOVERY_GROUPS: [['syntax'], ['references'], ['biography'], ['footer']],
        v2214RecoveryOptions: (_requested, selection) => ({selection}),
        v2214RecoveryCertificate: (_source, _requested, _cfg, selection) => ({enabledGroups: selection}),
        computeLocal: (...args) => worker(...args),
        v2214RecoveryJobAllowed: job => !job.semanticHistory,
        v231PartialAdjustment: result => result.partial === true,
        v2239FinalRepairText: (...args) => projection(...args),
    });
    vm.runInContext(functions, scope);

    const calls = [];
    let omitCategories = false;
    parseDraft = async (_session, text, categories) => {
        calls.push({text, categories});
        return {text, ...(categories && !omitCategories ? {categories: []} : {})};
    };
    const task = newTask();
    const narrow = await scope.taskParse(task, 'Um', false);
    assert.equal(Object.hasOwn(narrow, 'categories'), false);
    assert.deepEqual((await scope.taskParse(task, 'Um', true)).categories, []);
    assert.deepEqual(calls.map(call => call.categories), [false, true]);
    const broad = await scope.taskParse(task, 'Dois', true);
    assert.equal(await scope.taskParse(task, 'Dois', false), broad);
    omitCategories = true;
    assert.equal(Object.hasOwn(await scope.taskParse(task, 'Três', true), 'categories'), false);
    omitCategories = false;
    assert.deepEqual((await scope.taskParse(task, 'Três', true)).categories, []);
    let globalCalls = 0;
    const client = {post: async () => {
        globalCalls++;
        return {parse: {text: 'Exemplo', ...(globalCalls > 1 ? {categories: []} : {})}};
    }};
    const session = {...task.previewSession, guard() {}, key: 'unique', client};
    const params = {action: 'parse', title: 'Exemplo', prop: 'text|categories'};
    assert(!Object.hasOwn((await scope.request(session, 'post', params)).parse, 'categories'));
    assert.deepEqual((await scope.request(session, 'post', params)).parse.categories, []);
    await scope.request(session, 'post', params);
    assert.equal(globalCalls, 2);

    let aborted = 0, candidateStarted = false, finishCandidate;
    parseDraft = (state, text) => {
        if (text === 'Rascunho') return Promise.reject(new Error('Prévia indisponível'));
        candidateStarted = true;
        state.requests.add({abort() { aborted++; }});
        return new Promise(resolve => {finishCandidate = resolve;});
    };
    const cancelled = newTask();
    let finished;
    const checkFailure = scope.verifyAutomaticResult(cancelled, {text: 'Candidato total'}, {autoPreview: true})
        .then(result => {finished = result;});
    await tick();
    assert(candidateStarted && finished, 'A falha do original não espera a resposta do candidato');
    assert.equal(finished.previewCheck.status, 'incomplete');
    assert.equal(finished.text, 'Candidato total');
    assert.equal(aborted, 1);
    assert.equal(cancelled.previewSession, null);
    finishCandidate({text: 'Resposta tardia'});
    await checkFailure;

    parseDraft = async (_session, text) => ({text});
    nativeDecision = (_base, _middle, _after, _raw, _origin, text, _cfg, proof, ReaderWithCache) => {
        if (proof.applied) return {accepted: false, introduced: ['Uma chamada de referência foi retirada.']};
        new ReaderWithCache().parseFromString(text, 'text/html');
        new ReaderWithCache().parseFromString(text, 'text/html');
        return {accepted: true};
    };
    worker = async (_task, {v2214EnabledGroups: groups}) => {
        if (groups.join('+') === 'biography+footer') return {text: 'Estrutura independente'};
        throw new Error('Ajuste não verificável');
    };
    const kept = await scope.verifyAutomaticResult(newTask(), {text: 'Candidato total'}, {autoPreview: true});
    assert.equal(kept.text, 'Estrutura independente');
    assert.equal(kept.previewCheck.status, 'checked');
    assert.equal(kept.v2214NativeRecoveryTrace.attempts[0].group, 'biography+footer');
    assert.equal(snapshots, 2, 'Each exact native HTML is parsed once by read-only checks');
    worker = async (_task, {v2214EnabledGroups: groups}) => {
        if (groups.join('+') === 'biography+footer') return {text: 'Estrutura independente cite-removed'};
        throw new Error('Ajuste não verificável');
    };
    const refused = await scope.verifyAutomaticResult(newTask(), {text: 'Candidato total'}, {autoPreview: true});
    assert.equal(refused.text, 'Rascunho');
    assert.equal(refused.v2214NativeRecoveryTrace.attempts[0].nativeAccepted, false);

    const result = {text: 'Rascunho', preservation: [], v221Repairs: {}, localCompositionSafety: {accepted: true}};
    const job = {source: 'Rascunho', options: {autoPreview: true}, localSafetyContext: 'ctx'};
    projection = () => 'Rascunho';
    assert.equal(scope.v241EmptyCheckpoint(job, {...result}).v241CheckpointEmpty, true);
    assert.equal(scope.v241CanSkipCheckpoint(newTask(), {...result, v241CheckpointEmpty: true}), true);
    projection = () => 'Alterado';
    assert(!scope.v241EmptyCheckpoint(job, {...result}).v241CheckpointEmpty);
    assert(!scope.v241EmptyCheckpoint({...job, semanticHistory: {}}, {...result}).v241CheckpointEmpty);
    assert(!scope.v241CanSkipCheckpoint(newTask(), {...result, partial: true, v241CheckpointEmpty: true}));
    projection = () => {throw new Error('Plano indisponível');};
    assert(!scope.v241EmptyCheckpoint(job, {...result}).v241CheckpointEmpty);
    composed = false;
    assert(!scope.v241CanSkipCheckpoint(newTask(), {...result, v241CheckpointEmpty: true}));

    const language = [{key: 'idioma', value: 'en'}];
    assert.equal(scope.v241CitationLanguageKeys(language, 'citar web')[0].key, 'língua');
    assert.equal(scope.v241CitationLanguageKeys(language, 'citar periódico')[0].key, 'língua');
    assert.equal(scope.v241CitationLanguageKeys(language, 'info/filme'), language);
    const ambiguous = [...language, {key: 'língua', value: 'pt'}];
    assert.equal(scope.v241CitationLanguageKeys(ambiguous, 'citar web'), ambiguous);
    const decorated = [{key: 'idioma', value: '<!-- target -->en'}];
    assert.equal(scope.v241CitationLanguageKeys(decorated, 'citar web'), decorated);
    console.log('Recovery and preview controls passed for ' + path.basename(file));
}

(async () => {
    for (const file of cases) await check(fs.readFileSync(file, 'utf8'), file);
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
