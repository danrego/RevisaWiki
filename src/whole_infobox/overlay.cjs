'use strict';

const assert = require('node:assert/strict');
const { createInfoboxImporter } = require('./importer.cjs');
const { createParameterReaders } = require('./parameters.cjs');
const { planInfoboxCompound } = require('./compound.cjs');
const { officialInfoboxAddress } = require('./address.cjs');
const { verifiedSportMeasurement, wrestlingMeasurement } = require('./quantity.cjs');
const { normalizeMediaAccessRegistration } = require('./citation.cjs');
const { normalizeProvedArchivePrimary } = require('./archive.cjs');
const { verifiedGeologicDisplay } = require('./geology.cjs');
const { patchWikispeciesLayout } = require('./wikispecies.cjs');
const { approvedGenePages, createLiveInfoboxImport } = require('./live_import.cjs');
const { createLiveGeneProjector } = require('./live_gene.cjs');
const { createLiveSpeciesProjector } = require('./live_species.cjs');
const { compareLiveInfoboxParity } = require('./live_parity.cjs');

function replaceOnce(input, anchor, replacement) {
    assert.equal(input.split(anchor).length, 2, anchor);
    return input.replace(anchor, () => replacement);
}

function vWholeInfoboxHeaderName(header) {
    const firstComment = header.indexOf('\x3c!--');
    if (firstComment < 0) return header;
    let position = firstComment;
    while (position < header.length) {
        if (!header.startsWith('\x3c!--', position)) return null;
        const end = header.indexOf('--\x3e', position + 4);
        if (end < 0 || header.slice(position + 4, end).includes('\x3c!--')) return null;
        position = end + 3;
        while (position < header.length && /[ \t\r\n]/.test(header[position])) position++;
    }
    return header.slice(0, firstComment).replace(/[ \t\r\n]+$/, '');
}

function vWholeInfoboxCommentedHeader(raw) {
    return /^\{\{[^|{<]*\x3c!--/u.test(raw);
}

function patchFactory(factory, contracts, parameterSpellings, nativeConsumers, localizedHeaders = []) {
    const { dictionary, encoded } = nativeConsumers;
    const nativeConsumerLists = '((names,lists)=>lists.map(list=>list.map(key=>typeof key==="number"?names[key]:key)))(' +
        JSON.stringify(dictionary) + ',' + JSON.stringify(encoded) + ')';
    factory = replaceOnce(factory, 'date?.date.count && !date.date.text.includes', 'date?.date?.count && !date.date.text.includes');
    // Only the audited importer and its planner opt into commented headers.
    factory = replaceOnce(factory, 'function v2221InfoboxRead(e){', 'function v2221InfoboxRead(e,allowHeaderComments=false){');
    factory = replaceOnce(factory, String.raw`u=v2221InfoboxTrim(c),f=v2221InfoboxTitle(u);if(!f||/<!--|[{}\r\n]/.test(u))return null;`,
        String.raw`u=v2221InfoboxTrim(c),vHeaderName=allowHeaderComments?vWholeInfoboxHeaderName(u):u,f=v2221InfoboxTitle(vHeaderName);if(!f||/[{}\r\n]/.test(vHeaderName)||vHeaderName!==u&&!/^(?:Info\/|Infocaixa(?:[ /]|$)|Infobox(?:[ /]|$))/iu.test(f))return null;`);
    factory = replaceOnce(factory, 'literal:u,headerStart:d,headerEnd:d+u.length,fields:v',
        'literal:u,headerStart:d,headerEnd:d+vHeaderName.length,fields:v');
    factory = replaceOnce(factory, String.raw`const n=e.slice(t.start,t.equal),r=v2221InfoboxTrim(n);if(!r||/[{}<>|\[\]\r\n\u0000-\u001f\u007f]/.test(r))return null;const o=t.start+n.indexOf(r);v.push({...t,key:r,positional:false,keyStart:o,keyEnd:o+r.length,`,
        String.raw`const n=e.slice(t.start,t.equal),vLiteralKey=v2221InfoboxTrim(n),r=allowHeaderComments&&vLiteralKey.includes('\x3c!--')&&/^(?:Info\/|Infocaixa(?:[ /]|$)|Infobox(?:[ /]|$))/iu.test(f)?vWholeInfoboxHeaderName(vLiteralKey):vLiteralKey;if(!r||/[{}<>|\[\]\r\n\u0000-\u001f\u007f]/.test(r))return null;const o=t.start+n.indexOf(vLiteralKey);v.push({...t,key:r,...(r!==vLiteralKey&&{keyComment:true}),positional:false,keyStart:o,keyEnd:o+r.length,`);
    const owner = 'function v2221FocusedOwner(e){const t=v2221InfoboxRead(e);if(!t)return null;';
    const importer = `${vWholeInfoboxHeaderName.toString()}
${vWholeInfoboxCommentedHeader.toString()}
const vWholeInfoboxCitation=(${normalizeMediaAccessRegistration.toString()});
const vWholeInfoboxArchive=(${normalizeProvedArchivePrimary.toString()});
const vWholeLiveInfobox=(${createLiveInfoboxImport.toString()})({
        genePages:${JSON.stringify(approvedGenePages)},
        projectGene:(${createLiveGeneProjector.toString()})(),
        species:(${createLiveSpeciesProjector.toString()})(),
        compare:(${compareLiveInfoboxParity.toString()}),
        nodes:v2221FocusedNodes,read:v2221InfoboxRead,hash:f,
        inside:(source,offset)=>v24BioInside(source,offset),
    });
const vWholeInfoboxImporter=(${createInfoboxImporter.toString()})(${JSON.stringify(contracts)},{
        parameterReaders:(${createParameterReaders.toString()}),parameterSpellings:${JSON.stringify(parameterSpellings)},
        nativeConsumerLists:${nativeConsumerLists},localizedHeaders:${JSON.stringify(localizedHeaders)},read:raw=>v2221InfoboxRead(raw,true),apply:n,
        safeValue:value=>v2222InfoboxSafeValue(value),templates:value=>{
            const view=v2222InfoboxProgramView(value);
            return view===null?[]:v24SyntaxTemplates(view).nodes;
        },
        inside:(source,offset)=>v24BioInside(source,offset),
        references:source=>v219NativeReferenceObserver(source).refs,normalizeTitle:v2221InfoboxTitle,
        legacyConversion:(raw,source,parsed,options)=>{
            const route=v23ForeignBoxRows.get(parsed.title);
            if(!route)return null;
            const [wiki,,keys]=route;
            if(options.v2221InfoboxSourceWiki&&options.v2221InfoboxSourceWiki!==wiki)return false;
            const migrated=v24BioNativeBox(raw,source,options)||v23ForeignBoxRead(raw,options);
            if(migrated)return migrated;
            if(parsed.title==='Infobox software'||
                parsed.fields.some(field=>Object.hasOwn(keys,field.key)&&keys[field.key]!==field.key))return false;
            return null;
        },
        planCompound:(${planInfoboxCompound.toString()}),
        officialAddress:(${officialInfoboxAddress.toString()}),
        verifiedSportMeasurement:(${verifiedSportMeasurement.toString()}),
        wrestlingMeasurement:(${wrestlingMeasurement.toString()}),
        verifiedGeologicDisplay:(${verifiedGeologicDisplay.toString()}),
        normalizeArchivePrimary:(raw,options)=>vWholeInfoboxArchive(raw,options,{
            read:v2221InfoboxRead,plan:v2222CitationStatePlan,confirm:v2222CitationStateProof
        }),
        normalizeAliasedCitation:(raw,options)=>vWholeInfoboxCitation(raw,options,{
            read:v2221InfoboxRead,plan:e.v221CitationPlan,confirm:e.v221CitationPlanProof
        })
    });\n`;
    const ownerWithComments = owner.replace('Owner(e)', 'Owner(e,allowHeaderComments=false)')
        .replace('Read(e)', 'Read(e,allowHeaderComments)');
    let source = replaceOnce(factory, owner, importer + ownerWithComments +
        'if(vWholeInfoboxImporter.has(t.title))return{title:t.title,parsed:t,profile:U[a(t.title)]};' +
        'if(t.headerEnd<t.headerStart+t.literal.length)return null;');
    const transform = 'function v2221FocusedInfoboxTransform(e,t,cfg={},r=0){if(r>12)return null;';
    source = replaceOnce(source, transform, transform +
        'const imported=vWholeInfoboxImporter.rewrite(e,t,cfg,r);if(imported!==null)return imported||null;');
    const planned = 'const n=v2221FocusedNodes(e,boxContext),r=n.filter(t=>';
    const entry = source.indexOf('function v2221FocusedInfoboxPlan(');
    assert(entry >= 0);
    let plan = replaceOnce(source.slice(entry), planned,
        'const n=v2221FocusedNodes(e,boxContext);' +
        'const liveBox=vWholeLiveInfobox.plan(e,cfg);if(liveBox)t.push({...liveBox,kind:"focused-infobox-chain",proof:{sourceHash:f(e.slice(liveBox.start,liveBox.end))}});' +
        'for(const chain of vWholeInfoboxImporter.planSeries(e,n,cfg))t.push({...chain,kind:"focused-infobox-chain",proof:{sourceHash:f(e.slice(chain.start,chain.end))}});' +
        'const r=n.filter(t=>');
    plan = replaceOnce(plan, 'return sectionBox?v242GenericBoxHeader(raw):v2221FocusedOwner(raw)',
        'return sectionBox?v242GenericBoxHeader(raw):v2221FocusedOwner(raw,true)');
    // An ancestor newly readable through comment support reserves its descendants
    // only when it actually produces an edit.
    plan = replaceOnce(plan, 'r.some(e=>e.start<n.start&&n.end<e.end)',
        'r.some(parent=>parent.start<n.start&&n.end<parent.end&&v2221InfoboxRead(e.slice(parent.start,parent.end)))');
    plan = replaceOnce(plan, 'const split=sectionBox?null:v24InfoboxFollowingLead(e,n,cfg);',
        String.raw`const split=sectionBox||o.includes('\x3c!--')&&!v2221InfoboxRead(o)?null:v24InfoboxFollowingLead(e,n,cfg);`);
    plan = replaceOnce(plan, 'proof:{owner:v2221InfoboxRead(o)?.title,sourceHash:f(o)}',
        'proof:{owner:v2221InfoboxRead(o,true)?.title,sourceHash:f(o)}');
    source = source.slice(0, entry) + plan;
    return replaceOnce(patchWikispeciesLayout(source, replaceOnce), 'const Vr={', 'const Vr={vWholeInfoboxImporter,vWholeLiveInfobox,');
}

function patchCore(source) {
    const anchor = 'factory({V222_CATALOG:root.RevisaWikiCatalogV222.data,';
    let configured = replaceOnce(source, anchor, anchor +
        'v221CitationPlan:v221CitationPlan,v221CitationPlanProof:v221CitationPlanProof,');
    const factories = [...configured.matchAll(/const ([A-Za-z_$][\w$]*)=root\.RevisaWikiRulesV222\.factory\(/g)];
    assert.equal(factories.length, 1);
    const rules = factories[0][1];
    // A proved redirect and its target use the same fields. Reference
    // activation still checks new keys, new uses and collector groups.
    configured = replaceOnce(configured, 'c=norm(o?.redirectTo||o?.title||s?.target||i.name),u=[]',
        'c=norm(' + rules + '.vWholeInfoboxImporter.headerTarget(i.name,n)||o?.redirectTo||o?.title||s?.target||i.name),u=[]');
    const preflight = 'e.preflightRequests||=[];if(cfg.autoPreview!==false&&cfg.references&&cfg.namespaceNumber===0';
    const serialization = configured.indexOf('function serializableOptions(');
    const nextFunction = configured.indexOf('async function computeLocal(', serialization);
    assert(serialization >= 0 && nextFunction > serialization);
    const optionKeys = replaceOnce(configured.slice(serialization, nextFunction),
        "'v2221InfoboxSourceWiki','v2221TalkArticleSource','talkProjectProofs']",
        "'v2221InfoboxSourceWiki','v2221TalkArticleSource','talkProjectProofs','vWholeLiveInfoboxProof']");
    const authorizedOptions = replaceOnce(optionKeys,
        "'v231CategoryBannerProof','v24TaxonomyEvidence','v222CategoryContext','v2212PortalAvailability'",
        "'v231CategoryBannerProof','v24TaxonomyEvidence','v222CategoryContext','v2212PortalAvailability','vWholeLiveInfoboxProof'");
    const serializable = configured.slice(0, serialization) + authorizedOptions + configured.slice(nextFunction);
    return replaceOnce(serializable, preflight,
        'delete cfg.vWholeLiveInfoboxProof;const liveBox=await ' + rules +
        '.vWholeLiveInfobox.prepare(e,cfg,root);e.guard();' +
        'if(liveBox)cfg.vWholeLiveInfoboxProof=liveBox;' + preflight);
}

module.exports = { patchFactory, patchCore };
