'use strict';

const {saveSafeJavaScript} = require('../../scripts/v2215_compact.cjs');

function replaceOnce(source, original, replacement) {
    if (!source.includes(original) || source.indexOf(original) !== source.lastIndexOf(original)) {
        throw new Error('Unexpected 2.4.1 performance anchor: ' + original.slice(0, 110));
    }
    return source.replace(original, () => replacement);
}

const readers = String.raw`
let v241ActiveReadings;

function v241TaskReadings(read, job) {
    const iterator = read(job);
    if (job.kind !== 'adjust' && job.kind !== 'final-count' || v241ActiveReadings) return iterator;
    const bucket = limit => ({limit, weight: 0, values: new Map()});
    const cache = {
        policies: new Map(), policyStrings: new Map(), policyStringChars: 0,
        misses: new Set(), missWeight: 0,
        templates: bucket(4 * 1024 * 1024), bindings: bucket(12 * 1024 * 1024),
        owners: bucket(5 * 1024 * 1024), spans: bucket(4 * 1024 * 1024)
    };
    const step = (method, value) => {
        const previous = v241ActiveReadings;
        v241ActiveReadings = cache;
        try { return iterator[method](value); }
        finally { v241ActiveReadings = previous; }
    };
    return {
        [Symbol.iterator]() { return this; },
        next(value) { return step('next', value); },
        return(value) { return step('return', value); },
        throw(error) { return step('throw', error); }
    };
}

// A policy must be ordinary scalar data. Leave arbitrary JS values, getters,
// inheritance and custom serializers on the original, uncached read path.
function v241ReadPolicy(cfg) {
    if (!cfg || typeof cfg !== 'object') return null;
    const prototype = Object.getPrototypeOf(cfg);
    if (prototype !== Object.prototype && prototype !== null) return null;
    const names = Reflect.ownKeys(cfg);
    if (names.length > 128) return null;
    let chars = 0;
    const entries = [], scope = v241ActiveReadings;
    for (const name of names) {
        if (typeof name !== 'string') return null;
        const descriptor = Object.getOwnPropertyDescriptor(cfg, name);
        if (!descriptor?.enumerable || !('value' in descriptor)) return null;
        const value = descriptor.value;
        if (typeof value === 'number' ? !Number.isFinite(value) || Object.is(value, -0) :
            value !== null && !['string','boolean','undefined'].includes(typeof value)) return null;
        chars += name.length;
        if (typeof value === 'string' && value.length > 8192) {
            // The worker may receive a large literal catalogue under its own
            // exact options key. Intern the exact string once in this task.
            let id = scope.policyStrings.get(value);
            if (id === undefined) {
                if (scope.policyStringChars + value.length > 2 * 1024 * 1024) return null;
                id = scope.policyStrings.size;
                scope.policyStrings.set(value, id);
                scope.policyStringChars += value.length;
            }
            entries.push([name, null, id]);
        } else {
            if (typeof value === 'string') chars += value.length;
            entries.push(value === undefined ? [name] : [name, value]);
        }
        if (chars > 8192) return null;
    }
    const key = JSON.stringify([prototype === null, entries]);
    const policies = scope.policies;
    if (policies.has(key)) return policies.get(key);
    if (policies.size >= 48) return null;
    const id = policies.size;
    policies.set(key, id);
    return id;
}

function v241StoreReading(bucket, input, key, value, resultWeight) {
    const weight = input.length * 2 + resultWeight + 128;
    if (weight > bucket.limit) return;
    if (bucket.weight + weight > bucket.limit) {
        bucket.values.clear();
        bucket.weight = 0;
    }
    const entries = bucket.values.get(input) || new Map();
    entries.set(key, value);
    bucket.values.set(input, entries);
    bucket.weight += weight;
}

function v241ReadMemo(kind, read, input, cfg, bank, topology) {
    const run = () => read(input, cfg, bank, topology);
    if (!v241ActiveReadings || typeof input !== 'string') return run();
    const scalar = kind === 'templates';
    if (input.length > (scalar ? 32768 : 1500000) || !scalar && typeof structuredClone !== 'function') return run();
    let policy;
    try { policy = v241ReadPolicy(cfg); }
    catch { return run(); }
    if (policy === null) return run();
    const key = policy * 4 + (bank ? 2 : 0) + (topology ? 1 : 0);
    const bucket = v241ActiveReadings[kind];
    const memo = bucket.values.get(input)?.get(key);
    if (memo !== undefined) return scalar ? memo : structuredClone(memo);
    const result = run();
    if (scalar) {
        if (typeof result === 'string') v241StoreReading(bucket, input, key, result, result.length * 2);
    } else {
        // The returned objects are caller-owned, including entries later
        // sorted by the counter. Each hit must return an independent copy.
        try {
            const weight = JSON.stringify(result).length * 2;
            if (weight + input.length * 2 + 128 <= bucket.limit) {
                v241StoreReading(bucket, input, key, structuredClone(result), weight);
            }
        } catch { /* Reading succeeded. Return it even if a cache snapshot cannot be made. */ }
    }
    return result;
}

function v241ReadTranslation(read, raw) {
    const scope = v241ActiveReadings;
    if (!scope || typeof raw !== 'string' || raw.length > 2048) return read(raw);
    if (scope.misses.has(raw)) return null;
    const result = read(raw);
    if (result === null && scope.misses.size < 4096 && scope.missWeight + raw.length <= 256 * 1024) {
        scope.misses.add(raw);
        scope.missWeight += raw.length;
    }
    return result;
}

// These owners are evidence for the retained-adjustment count only. Their
// boundaries grant no permission to change the source.
function v241CountImageSpans(source, at) {
    const stack = [], spans = [];
    for (let i = 0; i < at - 1; i++) {
        const pair = source.slice(i, i + 2);
        if (pair === '[[') { stack.push(i); i++; }
        else if (pair === ']]' && stack.length) {
            const start = stack.pop(), end = i + 2;
            if (/^\[\[(?:Ficheiro|Imagem|File|Image|Arquivo)\s*:[^\[\]{}<>|\r\n]+\|/i.test(source.slice(start, end))) {
                spans.push({start, end});
            }
            i++;
        }
    }
    return spans;
}

function v241CountGallerySpans(source) {
    return [...source.matchAll(/<center>[ \t\r\n]*<gallery\b[^{}<>]*>[\s\S]*?<\/gallery>[ \t\r\n]*<\/center>/gi)]
        .map(match => ({start: match.index, end: match.index + match[0].length}));
}

function v241CountSpans(source, at, readTables) {
    const bucket = v241ActiveReadings?.spans;
    const tables = () => readTables(source, true).tables.filter(table => !table.nested && table.attrs?.valid)
        .map(table => ({start: table.start, end: table.end}));
    if (!bucket || !Number.isInteger(at) || at < 0 || at > source.length || source.length > 1500000) {
        return [...v241CountImageSpans(source, at), ...v241CountGallerySpans(source.slice(0, at)),
            ...tables().filter(span => span.end <= at)];
    }
    let index = bucket.values.get(source)?.get(0);
    if (!index) {
        const galleries = v241CountGallerySpans(source);
        const ambiguousGalleries = [...source.matchAll(/<center>[ \t\r\n]*<gallery\b[^{}<>]*>/gi)]
            .some((open, i) => open.index !== galleries[i]?.start);
        const spans = [...v241CountImageSpans(source, source.length), ...tables(), ...(ambiguousGalleries ? [] : galleries)];
        spans.sort((a, b) => a.end - b.end);
        index = {spans, ambiguousGalleries};
        v241StoreReading(bucket, source, 0, index, spans.length * 48);
    }
    // In malformed or nested wrappers, match the literal prefix as before.
    const spans = index.spans.filter(span => span.end <= at);
    return index.ambiguousGalleries ? spans.concat(v241CountGallerySpans(source.slice(0, at))) : spans;
}

function v2222CountIndependentOwners(source, cfg = {}) {
    return v241ReadMemo('owners', v241UncachedCountIndependentOwners, source, cfg);
}
`;

function patchFactory(source) {
    const owners = 'function v2222CountIndependentOwners(e,cfg={}){';
    source = replaceOnce(source, owners,
        saveSafeJavaScript(readers).code + owners.replace('v2222CountIndependentOwners', 'v241UncachedCountIndependentOwners'));
    const sealed = /(?<=function v2222LayoutCountSealedHtml\(e,t,n,r\)\{[^\n]{0,750})const i=\[\];for\(let t=0;t<r-1;t\+\+\)\{.*?for\(const t of (\w+)\(e,true\)\.tables\)if\(!t\.nested&&t\.attrs\?\.valid&&t\.end<=r\)o\.push\(\{start:t\.start,end:t\.end\}\);/;
    const match = sealed.exec(source);
    if (!match) throw new Error('Unable to locate the literal count owners');
    source = replaceOnce(source, match[0], 'for(const span of v241CountSpans(e,r,' + match[1] + '))o.push(span);');
    const exports = 'v2222CountIndependentOwners:v2222CountIndependentOwners,';
    return replaceOnce(source, exports, exports + 'v241TaskReadings,v241ReadMemo,v241ReadTranslation,');
}

function patchCore(source) {
    const receiver = /return (\w+)\.v2239IndependentPreflight\(/.exec(source)?.[1];
    if (!receiver) throw new Error('Unable to locate the RevisaWiki rules receiver');
    const hook = (name, args, request, declaration = 'function ') => {
        const original = declaration + name + '(' + args + '){';
        const delegate = original.replace(name, 'v241Uncached' + name);
        const call = request.replace('@', receiver + '.').replace('#', 'v241Uncached' + name);
        source = replaceOnce(source, original, original + 'return ' + call + '}' + delegate);
    };
    hook('v219ReferenceBindingState', 'e,cfg={},t=false,n=false', "@v241ReadMemo('bindings',#,e,cfg,t,n)");
    hook('v24InventoryTemplate', 'e,cfg={}', "@v241ReadMemo('templates',#,e,cfg)");
    hook('translationProfile', 'e', '@v241ReadTranslation(#,e)');
    hook('calculationSteps', 'e', 'yield*@v241TaskReadings(#,e)', 'function*');
    return source;
}

module.exports = {patchCore, patchFactory};
