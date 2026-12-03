'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    assert.equal(source.split(before).length, 2, before.slice(0, 115));
    return source.replace(before, () => after);
}

function v231ReferencePreserved(source, text, options) {
    return !v2214ReferenceActivationAudit(source, text, options).length &&
        !v2215NativeCitationReadAudit(source, text, options).length &&
        !v2215NamedDefinitionConsistencyAudit(source, text, options).length;
}

function v231PartialAdjustment(result) {
    return !!(result.v231Partial || result.syntaxIsolation ||
        result.v2214RecoveryTrace || result.v2214NativeRecoveryTrace ||
        result.v2214Outcome === 'independent-reference-recovery' ||
        result.automaticRecovery?.enabledGroups?.length < V2214_RECOVERY_GROUPS.length ||
        ['incomplete', 'local-rollback', 'rollback'].includes(result.previewCheck?.status));
}

function v231AdjustmentMessage(result, source) {
    if (v231PartialAdjustment(result)) return result.text === source
        ? 'O RevisaWiki não conseguiu concluir a análise. Seu rascunho foi mantido.'
        : 'Os ajustes confirmados foram aplicados. O RevisaWiki não conseguiu concluir parte da análise.';
    return result.text === source ? 'Nenhuma alteração automática aplicada.' : 'Código ajustado.';
}

function v231AdjustmentStage(before, write, bump, warn, skipped) {
    const changes = [], warnings = [];
    let after;
    try {
        after = write(id => changes.push(id), warning => warnings.push(warning));
    } catch (error) {
        if (error?.noFallback) throw error;
    }
    if (typeof after !== 'string') {
        skipped();
        return before;
    }
    changes.forEach(bump);
    warnings.forEach(warn);
    return after;
}

function v231AdjustmentCount(job, result, count) {
    try {
        return count(job, result);
    } catch (error) {
        if (job.kind !== 'adjust' || error?.noFallback) throw error;
        return { ...result, v231Partial: true };
    }
}

function isolateWriters(source) {
    const start = source.indexOf('function*v220LegacyCleanupStages(');
    const end = source.indexOf('function cleanup(e,t)', start);
    assert(start > 0 && end > start);
    let legacy = source.slice(start, end);
    legacy = replaceOnce(legacy, 'const warn=e=>i.add(e);let s=e;',
        'const warn=e=>i.add(e);let partial=false;const stage=(text,write)=>v231AdjustmentStage(text,write,bump,warn,()=>{partial=true});let s=e;');
    legacy = replaceOnce(legacy, 'A=mapTemplateTree(A,e=>{if(v215TemplatePageContext(cfg).definition)',
        'A=mapTemplateTree(A,e=>stage(e,(bump,warn)=>{if(v215TemplatePageContext(cfg).definition)');
    legacy = replaceOnce(legacy, 'return i});{const e=v219GeneratedReferenceBoundary(A)',
        'return i}));{const e=v219GeneratedReferenceBoundary(A)');
    for (const [decl, writer, input, args] of [
        ['A=', 'automaticRulesPass', 'A', 'cfg,bump,warn'],
        ['A=', 'normalizeRefs', 'A', 'cfg,bump,warn'],
        ['A=', 'automaticIdenticalReferences', 'A', 'cfg,bump'],
        ['A=', 'automaticTables', 'A', 'cfg,bump,warn'],
        ['A=', 'automaticSpelling', 'A', 'cfg,bump,warn'],
        ['const M=', 'v219FinalLocalCleanup', 'N.restore(A)', 'cfg,bump'],
        ['const B=', 'v219LatePortalPass', 'M', 'cfg,bump,warn'],
        ['const D=', 'v216EmptyEndHeadingCleanup', 'B', 'cfg,bump'],
        ['const H=', 'v214ProseSpacingCleanup', 'D', 'cfg,bump'],
        ['const j=', 'v218ProseGapCleanup', 'H', 'cfg,bump'],
    ]) {
        const call = `${writer}(${input},${args})`;
        legacy = replaceOnce(legacy, decl + call, `${decl}stage(${input},(bump,warn)=>${call})`);
    }
    legacy = replaceOnce(legacy, 'diagnostics(A,cfg,warn);structuralAudit(N.restore(A),cfg)',
        'stage(A,(bump,warn)=>{diagnostics(A,cfg,warn);return A});structuralAudit(N.restore(A),cfg)');
    legacy = replaceOnce(legacy, 'return{text:j,changes:', 'return{text:j,v231Partial:partial,changes:');
    return source.slice(0, start) + legacy + source.slice(end);
}

function patchCore(source, { complete }) {
    const helpers = [v231ReferencePreserved, v231PartialAdjustment, v231AdjustmentMessage,
        v231AdjustmentStage, v231AdjustmentCount];
    source = replaceOnce(source, 'function v219BindLocalResultSafety(e,t){',
        helpers.map(fn => fn.toString()).join('\n') + '\nfunction v219BindLocalResultSafety(e,t){');
    const failure = "throw new Error('A análise local não confirmou a preservação deste texto. Nenhum ajuste foi aplicado.');";
    const checks = ['v2214ReferenceActivationAudit', 'v2215NativeCitationReadAudit', 'v2215NamedDefinitionConsistencyAudit'];
    source = replaceOnce(source, checks.map(check => `if(e.kind==='adjust'&&${check}(n,t?.text,e.options||{}).length)` + failure).join(''),
        "if(e.kind==='adjust'&&!v231ReferencePreserved(n,t?.text,e.options||{}))" + failure);

    // The application binder must still check the result. Check the same raw draft and
    // requested options during local recovery so a refusal here can isolate the group.
    const opener = 'let a=null,i=null;try{a=yield*calculationSteps({...e,v2214Trial:true,v2234DeferCount:true})}';
    const verify = 'const verified=out=>v219AutomaticResultSafety(e.source,out,r).accepted&&v231ReferencePreserved(e.source,out.text,n);';
    source = replaceOnce(source, opener, verify + opener.replace('})}', '});if(!t||verified(a))return a}'));
    source = replaceOnce(source, 'if(!t)return a;if(a&&v219AutomaticResultSafety(e.source,a,r).accepted)return a;', '');
    const uncertain = 'const outside=yield* v23RecoverOutsideUncertainReferences(e,a);\n    if(outside)return outside;';
    if (source.includes(uncertain)) source = replaceOnce(source, uncertain,
        'try{const outside=yield* v23RecoverOutsideUncertainReferences(e,a);if(outside&&verified(outside))return outside}' +
        'catch(error){if(error?.noFallback)throw error}');
    const relocation = complete ? ['certificate', 'candidate'] : ['i', 'a'];
    const [certificate, relocated] = relocation;
    source = replaceOnce(source, `if(${certificate}&&v219AutomaticResultSafety(e.source,${relocated},r).accepted)return{...${relocated},automaticRecovery:${certificate}}`,
        `if(${certificate}&&verified(${relocated}))return{...${relocated},automaticRecovery:${certificate},v231Partial:true}`);
    const localTrial = 'c=v219AutomaticResultSafety(e.source,i,r);l.push({group:t,accepted:c.accepted,changed:i.text!==e.source});if(!c.accepted)continue;';
    source = replaceOnce(source, source.includes('const ' + localTrial) ? 'const ' + localTrial : ',' + localTrial,
        ';const accepted=verified(i);l.push({group:t,accepted,changed:i.text!==e.source});if(!accepted)continue;');
    source = isolateWriters(source);
    const count = complete ? 'bh' : 'Ch';
    const countEntry = `const t=yield*v2214RecoverLocalAdjustment(e);return ${count}(e,t)`;
    source = replaceOnce(source, countEntry,
        `const t=yield*v2214RecoverLocalAdjustment(e);return v231AdjustmentCount(e,t,${count})`);
    source = replaceOnce(source, `return e.v2234DeferCount?d:${count}(e,d)`,
        `return e.v2234DeferCount?d:v231AdjustmentCount(e,d,${count})`);

    // An isolated preview read failure is candidate-specific. A repeated failure for
    // distinct candidates is enough to keep the last verified result without more reads.
    const native = complete ? { best: 'o', trace: 'd', computed: 'a' } :
        { best: 'd', trace: 'f', computed: 'o' };
    const { best, trace, computed } = native;
    const first = complete ? 'p' : 'a';
    const firstDecision = complete ? 'a' : 'o';
    const initial = `let ${first};[u,${first}]=await Promise.all([e.previewBaseline||taskParse(e,e.source),taskParse(e,t.text)]);e.guard();const ${firstDecision}=await inspect(t.text,n,${first});`;
    const completed = `if(${firstDecision}.accepted){t.previewCheck={...${firstDecision},status:'checked'};return t}`;
    const cached = completed.replace('t.previewCheck=', `if(Array.isArray(${first}.categories))e.v231ReferenceBannerPreview=${first};t.previewCheck=`);
    const acceptedPreview = source.includes(initial + cached) ? cached : completed;
    source = replaceOnce(source, initial + acceptedPreview,
        "const [baseline,full]=await Promise.allSettled([e.previewBaseline||taskParse(e,e.source),taskParse(e,t.text)]);" +
        "e.guard();if(baseline.status==='rejected')throw baseline.reason;u=baseline.value;" +
        "try{if(full.status==='rejected')throw full.reason;" +
        `const ${first}=full.value,${firstDecision}=await inspect(t.text,n,${first});` + acceptedPreview +
        '}catch(error){e.guard();if(error?.noFallback)throw error}');
    source = replaceOnce(source, `l=true;let ${best}=[];const ${trace}=[];for(const[t]of V2214_RECOVERY_GROUPS)`,
        `l=true;let ${best}=[];const ${trace}=[],unavailable=new Set;for(const[t]of V2214_RECOVERY_GROUPS)`);
    source = replaceOnce(source, `let ${computed}=false;try{const ${complete ? 's' : 'n'}=await computeLocal(e,{kind:'adjust',source:e.source,originalSource:e.source,options:cfg,v2214Trial:true`,
        `let candidate;try{const ${complete ? 's' : 'n'}=await computeLocal(e,{kind:'adjust',source:e.source,originalSource:e.source,options:cfg,v2214Trial:true`);
    source = replaceOnce(source, `;e.guard();${computed}=true;if(!v219AutomaticResultSafety(e.source,`,
        ';e.guard();if(!v219AutomaticResultSafety(e.source,');
    const inspectOutput = complete ? 's' : 'n';
    const decision = complete ? 'l' : 's';
    source = replaceOnce(source, `const ${decision}=await inspect(${inspectOutput}.text,cfg);${trace}.push(`,
        `candidate=${inspectOutput}.text;const ${decision}=await inspect(candidate,cfg);unavailable.clear();${trace}.push(`);
    source = replaceOnce(source, `${trace}.push({group:t,exception:true});if(n?.noFallback)break;if(!${computed})continue;break`,
        `${trace}.push({group:t,exception:true});if(n?.noFallback)break;if(candidate!==undefined)unavailable.add(candidate);if(unavailable.size>=2)break`);
    source = replaceOnce(source, 'if(l)return preserved();if(n?.noFallback)throw n;',
        'if(l)return{...preserved(),v231Partial:true};if(n?.noFallback)throw n;');

    const result = complete ? 'u' : 'l';
    const last = complete ? 'wh' : 'Ih';
    const runAt = source.indexOf("async function run(){const e=editor();if(!e){message('Abra Editar código-fonte para ajustar o código.');");
    const runEnd = source.indexOf('function v2238ArchiveActive()', runAt);
    assert(runAt > 0 && runEnd > runAt);
    let run = source.slice(runAt, runEnd);
    assert.match(run, new RegExp(`lastEditorContextMatches\\(e\\)\\|\\|${last}\\.after!==t`));
    run = replaceOnce(run, 'source:t,originalSource:appliedBaseline(e,t),options:o',
        `source:t,originalSource:${last}?.semanticHistory?appliedBaseline(e,t):t,options:o`);
    run = replaceOnce(run, 'const e=await checkpoint(),a=JSON.parse(r.v2214RequestedOptionsSnapshot);',
        `const e=await checkpoint().catch(()=>{r.guard();${result}.v231Partial=true;return null}),a=JSON.parse(r.v2214RequestedOptionsSnapshot);`);
    run = replaceOnce(run, `v219SafetyTaskContext(r)))${result}=e}`,
        `v219SafetyTaskContext(r)))${result}={...e,v231Partial:v231PartialAdjustment(${result})}}`);
    run = replaceOnce(run, `r.guard();${result}.proposed=false;`,
        `r.guard();if(n!==v211FreshnessKey(currentOptions(false)))throw new Error('As opções mudaram.');${result}.proposed=false;`);
    run = replaceOnce(run, `v211MarkCheckedDraft(e,${result},false,n);message(${result}.text===t?'Nenhuma alteração automática aplicada.':'Código ajustado.')`,
        `if(!v231PartialAdjustment(${result}))v211MarkCheckedDraft(e,${result},false,n);message(v231AdjustmentMessage(${result},t))`);
    run = replaceOnce(run, "showReport(o);message('Código ajustado.');s=true",
        'showReport(o);message(v231AdjustmentMessage({...o,v231Partial:true},t));s=true');
    return source.slice(0, runAt) + run + source.slice(runEnd);
}

module.exports = { patchCore };
