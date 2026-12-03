'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    const anchor = source.indexOf(before);
    assert(anchor !== -1 && source.indexOf(before, anchor + before.length) === -1, before);
    return source.slice(0, anchor) + after + source.slice(anchor + before.length);
}

function patchFactory(source) {
    source = replaceOnce(source,
        "const start = button('revisawiki-archive', label('Buscar cópias arquivadas', 'Find archived copies'));",
        "const start = button('revisawiki-archive', label('Arquivar referências', 'Archive references'));");
    source = replaceOnce(source,
        'function v223MountArchive({ panel, actions, editor, summary, context, contextSame, options, busy, archiveBusy, mw, document }) {',
        'function v223MountArchive({ panel, actions, editor, summary, context, contextSame, writeDraft, options, busy, archiveBusy, mw, document }) {');
    source = replaceOnce(source, '                current.write(applied.text);', '                writeDraft(current, applied.text);');
    return replaceOnce(source, '        if (result.count) current.write(result.text);', '        if (result.count) writeDraft(current, result.text);');
}

function patchCore(source) {
    // The source editor invalidates an owned summary when the draft changes. Mark
    // an exact archive write before the adapter dispatches its input event.
    const start = source.indexOf('function updateAppliedResult(){');
    const end = source.indexOf('function v214NativeDiffControl(){', start);
    assert(start !== -1 && end > start);
    const result = source.slice(start, end);
    const ownership = /if\((\w+)&&e\?\.id===\1\.id&&t!==\1\.after&&/.exec(result);
    assert(ownership, 'Adjustment summary ownership');
    const [, last] = ownership;
    const guarded = replaceOnce(result, ownership[0], ownership[0] + 't!==' + last + '.archivedDraft&&');
    const helper = `function v22391WriteArchiveDraft(adapter,text){
    const last=${last},previous=adapter.read();
    const ownsSummary=last?.summary&&lastEditorContextMatches(adapter)&&
        (previous===last.after||previous===last.archivedDraft);
    const archivedDraft=last?.archivedDraft;
    if(ownsSummary)last.archivedDraft=text;
    try{adapter.write(text)}
    finally{
        if(ownsSummary){
            if(adapter.read()!==text)last.archivedDraft=archivedDraft;
            else if(text===last.after)delete last.archivedDraft;
        }
    }
    updateAppliedResult();
}
`;
    source = source.slice(0, start) + helper + guarded + source.slice(end);
    const mountAnchor = /v223MountArchive\(\{panel:\w+,actions:\w+,(?:editor:editor|editor),summary:summaryEditor,context:localEditorContext,contextSame:v219UIContextSame,/.exec(source);
    assert(mountAnchor, 'Archive editor mount');
    source = replaceOnce(source, mountAnchor[0], mountAnchor[0] + 'writeDraft:v22391WriteArchiveDraft,');
    const label = "'Buscar cópias arquivadas'):(draft?'Review draft':'Find archived copies')";
    if (source.includes('function v223ReadLauncher(')) {
        source = replaceOnce(source, label, "'Arquivar referências'):(draft?'Review draft':'Archive references')");
    }
    return source;
}

module.exports = { patchFactory, patchCore };
