'use strict';

const assert = require('node:assert/strict');

async function taskParse(task, source, withCategories = v231ReferenceBannerHint(source)) {
    task.guard();
    if (!task.previewSession) {
        task.previewSession = onlineSession();
        task.previewSession.client = new mw.Api({ajax: {timeout: 8000}});
        task.previewSession.v2239PreviewOwner = task;
        task.previewParses = new Map();
    }
    const memo = task.previewParses;
    const slots = memo.get(source) || {};
    const kind = withCategories ? 'broad' : 'narrow';
    let pending = slots[kind] || (!withCategories && slots.broad);
    if (!pending) {
        pending = parseDraft(task.previewSession, source, withCategories).then(value => {
            if (withCategories && !Array.isArray(value.categories)) delete slots.broad;
            return value;
        }, error => {
            delete slots[kind];
            throw error;
        });
        slots[kind] = pending;
        if (memo.size < 12) memo.set(source, slots);
    }
    const parsed = await pending;
    task.guard();
    return parsed;
}

// These documents stay read-only. The category-banner proof uses a separate parser.
function v241PreviewReader(Reader) {
    const parser = new Reader();
    const documents = new Map();
    return class {
        parseFromString(html, type) {
            if (type !== 'text/html') return parser.parseFromString(html, type);
            if (!documents.has(html)) {
                if (documents.size === 3) documents.delete(documents.keys().next().value);
                documents.set(html, parser.parseFromString(html, type));
            }
            return documents.get(html);
        }
    };
}

function v241StructuralReferenceBindings(before, after, Reader) {
    const parser = new Reader();
    const signature = preview => {
        const document = parser.parseFromString(preview.text, 'text/html');
        const anchors = [...document.querySelectorAll('[id^="cite_ref-"],[id^="cite_note-"]')].map(node => [
            node.id,
            [...node.querySelectorAll('a[href^="#cite_"]')].map(link => link.getAttribute('href')),
            node.closest('ol.references')?.getAttribute('data-mw-group') ?? null,
            node.querySelector('.reference-text')?.textContent ?? null,
        ]);
        return JSON.stringify(anchors);
    };
    return signature(before) === signature(after);
}

async function verifyAutomaticResult(task, result, options) {
    const source = task.source;
    const context = v219SafetyTaskContext(task);
    const local = v219AutomaticResultSafety(source, result, context);
    if (!local.accepted) return v219AutomaticResultRollback(task, result, options, local);
    let requested;
    try {
        requested = JSON.parse(task.v2214RequestedOptionsSnapshot ?? JSON.stringify(options));
    } catch {
        throw new Error('As opções da análise não foram confirmadas.');
    }
    const effective = v2214EffectiveResultOptions(source, result, requested, context);
    if (!effective) throw new Error('A análise não corresponde às opções deste rascunho.');
    if (effective.autoPreview === false || result.text === source || discussionProtectionRanges(source, effective).length) return result;
    let rejected = false, best = null;
    const preserved = () => v2214PreservedResult({kind: 'adjust', source, options: requested, localSafetyContext: context});
    try {
        message('Conferindo os ajustes na pré-visualização, sem salvar...');
        const original = task.previewBaseline || taskParse(task, source);
        const candidate = taskParse(task, result.text).then(value => ({value}), error => ({error}));
        // A failed original cannot prove any candidate. Abort its still-pending siblings in finally.
        const [before, full] = await Promise.all([original, candidate]);
        task.guard();
        let reader;
        const inspect = async (text, cfg, preview) => {
            if (text === source) return {accepted: true, checked: true, status: 'unchanged'};
            v2214Remaining(task);
            const proof = syntaxRepairSourceProof(source, text, cfg);
            if (proof.applied && !proof.accepted) {
                return v241SyntaxPreviewWithProof(before, null, null, root.DOMParser, source, text, cfg, proof);
            }
            const after = preview || await taskParse(task, text);
            const intermediate = proof.applied && proof.accepted ?
                {...await taskParse(task, proof.baseline), source: proof.baseline} : null;
            v2214Remaining(task);
            reader ||= v241PreviewReader(root.DOMParser);
            return v241SyntaxPreviewWithProof(before, intermediate, after, root.DOMParser, source, text, cfg, proof, reader);
        };
        let failure;
        try {
            if (!full.value) throw full.error;
            failure = await inspect(result.text, effective, full.value);
            if (failure.accepted) {
                if (Array.isArray(full.value.categories)) task.v231ReferenceBannerPreview = full.value;
                result.previewCheck = {...failure, status: 'checked'};
                return result;
            }
        } catch (error) {
            task.guard();
            if (error?.noFallback) throw error;
        }
        rejected = true;
        const groups = V2214_RECOVERY_GROUPS.map(([group]) => group);
        let enabled = [], previousPolicy, previousTrial;
        const attempts = [], unavailable = new Set();
        const recover = async (selection, independent = false) => {
            v2214Remaining(task);
            const cfg = v2214RecoveryOptions(requested, selection);
            if (!cfg) return;
            const group = independent ? selection.join('+') : selection.find(group => !enabled.includes(group));
            let text;
            try {
                const policy = JSON.stringify(cfg);
                const trial = policy === previousPolicy ? previousTrial : await computeLocal(task, {
                    kind: 'adjust', source, originalSource: source, options: cfg, v2214Trial: true,
                    v2214PreserveRuntimeOptions: true, v2214EnabledGroups: selection,
                });
                previousPolicy = policy;
                previousTrial = trial;
                task.guard();
                if (!v219AutomaticResultSafety(source, trial, context).accepted) {
                    attempts.push({group, localAccepted: false});
                    return;
                }
                text = trial.text;
                if (text === source && (independent || best && best.text !== source)) return;
                const preview = independent ? await taskParse(task, text) : null;
                const native = await inspect(text, cfg, preview);
                unavailable.clear();
                const nativeAccepted = native.accepted && (!independent ||
                    v241StructuralReferenceBindings(before, preview, reader));
                attempts.push({group, localAccepted: true, nativeAccepted});
                if (!nativeAccepted) return;
                const certificate = v2214RecoveryCertificate(source, requested, cfg, selection, context);
                if (!certificate) return;
                best = {...trial, automaticRecovery: certificate, previewCheck: {...native, status: 'checked'}};
                enabled = selection;
            } catch (error) {
                task.guard();
                attempts.push({group, exception: true});
                if (error?.noFallback) return false;
                if (text !== undefined) unavailable.add(text);
                if (unavailable.size >= 2) return false;
            }
        };
        // A pending Cite repair must not make a fully proved structural edit incomplete.
        const relevant = failure?.introduced?.some(item =>
            /referência|chamadas|ajuste confirmado incompleto/i.test(item));
        const layout = relevant && (v2216LayoutColumns(source, requested).length ||
            requested.infoboxes !== false && /(?:^|\n)\{\{[ \t]*[Ii]nfobox[ \t\r\n]*\|/.test(source));
        if (layout && await recover(['biography', 'footer'], true) === false) {
            const accepted = best || preserved();
            accepted.v2214NativeRecoveryTrace = {attempts};
            return accepted;
        }
        for (const group of groups) {
            if (enabled.includes(group)) continue;
            if (await recover(groups.filter(candidate => enabled.includes(candidate) || candidate === group)) === false) break;
        }
        const accepted = best || preserved();
        accepted.v2214NativeRecoveryTrace = {attempts};
        return accepted;
    } catch (error) {
        task.guard();
        if (best) return best;
        if (rejected) return {...preserved(), v231Partial: true};
        if (error?.noFallback) throw error;
        result.previewCheck = {checked: false, status: 'incomplete', reason: onlineError(error)};
        return result;
    } finally {
        if (task.previewSession) task.previewSession.cancelled = true;
        for (const request of task.previewSession?.requests || []) request.abort?.();
        task.previewSession = null;
        task.previewParses = null;
    }
}

// Both spellings are native Language aliases in the pinned CS1 parameter contract.
// Keep conflicting values and decorated or non-literal inputs on the ordinary proof path.
function v241CitationLanguageKeys(entries, family) {
    if (!['citar web', 'citar periódico'].includes(family)) return entries;
    const language = entries.filter(entry =>
        !entry.positional && /^(?:(?:língua|lingua|idioma)[234]?|language|in|lang|codling|ling)$/u.test(entry.key));
    if (language.length !== 1 || !/^(?:língua|lingua|idioma)$/u.test(language[0].key) ||
        !/^[a-z]{2,3}(?:-[a-zA-Z0-9]{2,8}){0,2}$/.test(language[0].value.trim())) return entries;
    return entries.map(entry => entry === language[0] ? {...entry, key: 'língua'} : entry);
}

function v241EmptyCheckpoint(job, result) {
    if (!job.localSafetyContext || !v2214RecoveryJobAllowed(job) || result.text !== job.source ||
        result.localCompositionSafety?.accepted !== true || result.preservation?.length !== 0 || v231PartialAdjustment(result) || !result.v221Repairs ||
        !v2214EffectiveResultOptions(job.source, result, job.options, job.localSafetyContext)) return result;
    try {
        if (v2239FinalRepairText(job.source, job.options) === job.source) result.v241CheckpointEmpty = true;
    } catch {
        // An unavailable projection leaves the ordinary checkpoint in place.
    }
    return result;
}

function v241CanSkipCheckpoint(task, result) {
    return result.v241CheckpointEmpty === true && result.text === task.source && !v231PartialAdjustment(result) &&
        result.localCompositionSafety?.accepted === true && result.preservation?.length === 0 &&
        !!v2214EffectiveResultOptions(task.source, result,
            JSON.parse(task.v2214RequestedOptionsSnapshot), v219SafetyTaskContext(task));
}

function replaceOnce(source, before, after) {
    const matches = typeof before === 'string' ? source.split(before).length - 1 : [...source.matchAll(new RegExp(before.source, before.flags + 'g'))].length;
    assert.equal(matches, 1, String(before));
    return source.replace(before, after);
}

function patchCore(source, {complete = false} = {}) {
    source = replaceOnce(source, /async function taskParse\([\s\S]+?(?=const v2239DestinationCaches=)/, () => taskParse + '\n');
    source = replaceOnce(source, /if\((\w+)\)\{const (\w+)=JSON\.stringify\((\w+)\)\.length\*2;if\(\2<8e6\)/,
        (_, cache, size, data) => `if(${cache}&&(n.action!=='parse'||typeof ${data}.parse?.text==='string'&&(!n.prop?.split('|').includes('categories')||Array.isArray(${data}.parse?.categories)))){const ${size}=JSON.stringify(${data}).length*2;if(${size}<8e6)`);
    source = replaceOnce(source, /async function verifyAutomaticResult\([\s\S]+?(?=const \w+=new Set\(\['class','style')/, () =>
        [v241PreviewReader, v241StructuralReferenceBindings, verifyAutomaticResult].join('\n') + '\n');
    source = replaceOnce(source,
        'function syntaxPreviewDecision(e,t,n,r,a,i,o={}){e=v231BannerPreviewBaseline(e,n,r,a,o);const s=syntaxRepairSourceProof(a,i,o);',
        () => 'function syntaxPreviewDecision(e,t,n,r,a,i,o={}){return v241SyntaxPreviewWithProof(e,t,n,r,a,i,o,syntaxRepairSourceProof(a,i,o))}' +
            'function v241SyntaxPreviewWithProof(e,t,n,Reader,a,i,o,s,r=Reader){e=v231BannerPreviewBaseline(e,n,Reader,a,o);');
    source = replaceOnce(source, 'v231BannerPreviewBaseline(t,n,r,a,o),n,r,s.baseline,i)', 'v231BannerPreviewBaseline(t,n,Reader,a,o),n,r,s.baseline,i)');
    source = replaceOnce(source, 'function v24InventoryBody(e,cfg={}){', () => v241CitationLanguageKeys + '\nfunction v24InventoryBody(e,cfg={}){');
    source = replaceOnce(source,
        'const n=foreignEntries(t).map(e=>[parameterFamily(e.key),v24InventorySpace(e.value)]).sort((e,t)=>JSON.stringify(e).localeCompare(JSON.stringify(t)));return JSON.stringify([norm(a[t.name]),n])',
        'const family=norm(a[t.name]),n=v241CitationLanguageKeys(foreignEntries(t),family).map(e=>[parameterFamily(e.key),v24InventorySpace(e.value)]).sort((e,t)=>JSON.stringify(e).localeCompare(JSON.stringify(t)));return JSON.stringify([family,n])');
    source = replaceOnce(source, 'function v231AdjustmentCount(job, result, count) {', () =>
        [v241EmptyCheckpoint, v241CanSkipCheckpoint, 'function v231AdjustmentCount(job, result, count) {'].join('\n'));
    source = replaceOnce(source, 'return count(job, result);', 'return v241EmptyCheckpoint(job, count(job, result));');
    const result = complete ? 'u' : 'l';
    return replaceOnce(source, 'if(' + result + '.text===t){const e=await checkpoint()', 'if(' + result + '.text===t&&!v241CanSkipCheckpoint(r,' + result + ')){const e=await checkpoint()');
}

module.exports = {patchCore};
