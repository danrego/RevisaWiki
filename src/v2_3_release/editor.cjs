'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, original, replacement) {
    assert.equal(source.split(original).length, 2, original.slice(0, 110));
    return source.replace(original, () => replacement);
}

function patchCore(source, { complete = false } = {}) {
    if (!complete) {
        source = replaceOnce(source,
            "await root.mw.loader.getScript('/w/index.php?title='+encodeURIComponent(s)+l+'&action=raw&ctype=text/javascript&v='+encodeURIComponent(t+'-'+n));",
            `const requestAddress='/w/index.php?title='+encodeURIComponent(s)+l+'&action=raw&ctype=text/javascript&v='+encodeURIComponent(t+'-'+n);
try{await root.mw.loader.getScript(requestAddress)}catch{await root.mw.loader.getScript(requestAddress)}`);
    }
    source = replaceOnce(source, "new URL(root.location.href).searchParams.get('section')??null",
        "new URL(root.location.href).searchParams.get('section')||null");

    source = replaceOnce(source, 'function v2239EditorChanged(){\n    onMinorDraftChange();\n    updateAppliedResult();\n}',
        `function v2239EditorChanged(){
    const adapter=editor();
    const snapshot={adapter,source:adapter?.read()};
    onMinorDraftChange(snapshot);
    updateAppliedResult(snapshot);
}`);

    source = replaceOnce(source,
        'function v211FreshnessCurrent(){',
        'function v211FreshnessCurrent(snapshot){');
    source = replaceOnce(source,
        'const e=editor();return e?{editor:e.id,source:e.read(),revision:baseRevision()',
        'const e=snapshot?snapshot.adapter:editor();return e?{editor:e.id,source:snapshot?snapshot.source:e.read(),revision:baseRevision()');
    source = replaceOnce(source,
        'function v211SyncFreshness(){const e=v211FreshnessCurrent()',
        'function v211SyncFreshness(snapshot){const e=v211FreshnessCurrent(snapshot)');

    const applied = source.match(/function updateAppliedResult\(\)\{if\(!([\w$]+)\|\|([\w$]+)\)return;v211SyncFreshness\(\);const host=\1\.querySelector\('\.ajg-result'\);if\(!host\)return;const e=editor\(\),t=e\?\.read\(\);/);
    assert(applied);
    source = replaceOnce(source, applied[0],
        `function updateAppliedResult(snapshot){
    if(!${applied[1]}||${applied[2]})return;
    const e=snapshot?snapshot.adapter:editor(),t=snapshot?snapshot.source:e?.read();
    v211SyncFreshness({adapter:e,source:t});
    const host=${applied[1]}.querySelector('.ajg-result');
    if(!host)return;`);
    const minor = source.match(/function onMinorDraftChange\(\)\{const e=editor\(\);if\(([\w$]+)&&\(!e\|\|e\.read\(\)!==\1\.source\)\)restoreOwnedMinor\(\)\}/);
    assert(minor);
    source = replaceOnce(source, minor[0], `function onMinorDraftChange(snapshot){
    if(!${minor[1]})return;
    const adapter=snapshot?snapshot.adapter:editor();
    if(!adapter||(snapshot?snapshot.source:adapter.read())!==${minor[1]}.source)restoreOwnedMinor();
}`);

    source = replaceOnce(source,
        'try{const parsed=await pending;e.guard();return parsed}\ncatch(error){memo.delete(t);throw error}',
        `const parsed=await pending;
e.guard();
return parsed`);
    const personReads = [...source.matchAll(/const t='person-entity:'\+([ra]);let n=([\w$]+)\.get\(t\);if\(!n\|\|Date\.now\(\)-n\.time>=12e4\)/g)];
    assert.equal(personReads.length, 2, 'Expected the two native person-entity lookups');
    for (const [original, identifier, cache] of personReads) {
        source = replaceOnce(source, original,
            `const t='person-entity:'+${identifier};let n=${cache}.get(t)||v23ReusablePersonEntity(${cache},${identifier},e.title);if(!n||Date.now()-n.time>=12e4)`);
    }
    source = replaceOnce(source, 'async function prepareBiographyGender(', `function v23ReusablePersonEntity(cache,id,title){
    const entry=cache.get('v221-full-entity:'+id);
    const item=entry?.data;
    return entry&&Date.now()-entry.time<12e4&&item?.id===id&&item.type==='item'&&
        item.sitelinks?.ptwiki?.title===title&&item.claims&&Number.isSafeInteger(item.lastrevid)&&item.lastrevid>0
        ? entry : null;
}
async function prepareBiographyGender(`);
    return source;
}

module.exports = { patchCore };
