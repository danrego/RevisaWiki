'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    const index = source.indexOf(before);
    assert(index >= 0 && source.indexOf(before, index + before.length) < 0, before.slice(0, 120));
    return source.slice(0, index) + after + source.slice(index + before.length);
}

// Category definitions and rendered destinations verified during the 2.4 investigation.
function taxonomyRules(hash, templates) {
    return String.raw`
const v24CategoryRules = [
    ['Mantos de gelo', 'Manto de gelo', 'science-geography', 35081218],
    ['Sistemas dinâmicos', 'Sistema dinâmico', 'science-mathematics', 40526569],
    ['Tratados de livre-comércio', 'Tratado de livre-comércio', 'treaties', 59116434],
    ['Lagos endorreicos', 'Lago endorreico', 'geography', 41452607],
    ['Lagos salgados', 'Lago salgado', 'geography', 34907385],
    ['Reprodutores de mídia', 'Reprodutor de mídia', 'software', 46911653],
].map(([target, topicTitle, profileId, revision]) => ({
    targetCategory: 'Categoria:' + target, profileId, revision,
    criterionHash: ${hash}('v24-category-class:' + target + ':' + topicTitle + ':' + revision),
    automatic: { property: 'P31', topicTitle, subjectKind: 'non-human' },
}));
const v24CategoryRuleByHash = new Map(v24CategoryRules.map(rule => [rule.criterionHash, rule]));

function v24CriterionTopics(body, contract, revision) {
    if (!contract.revision) return v222CategoryProducerCriterionTopics(body, contract);
    return contract.revision === revision && body.trim() ?
        [v222InferenceTitle(contract.automatic.topicTitle)] : [];
}

const v24CategoryRepairs = new Map([
    ['Aplicações de inteligêcia artificial', ['Aplicações de inteligência artificial']],
    ['Faculdades de direito do Brasil', ['Faculdades de direito no Brasil']],
    ['Sindicatos de empregadores dao Brasil', ['Sindicatos de empregadores do Brasil']],
    ['Banda desenhada do Brasil', ['Histórias em quadrinhos do Brasil', 56951562]],
]);

function v24CategoryHiddenTitle(title) {
    return /^!(?:CS1 [a-z]{2,3}-fontes em língua \([a-z]{2,3}\)|Esboços maiores que [1-9][0-9]* bytes|Esboços sobre [^!|<>]+)$/iu.test(title);
}

function v24CategoryState(source, cfg, rows) {
    const nonThematicCategories = [], thematicCategories = [];
    for (const row of rows) {
        if (typeof row?.category !== 'string') return null;
        const title = v222InferenceTitle(row.category);
        if (row.hidden === true && v24CategoryHiddenTitle(title)) nonThematicCategories.push(title);
        else if (v231CategoryBannerTracker(row) && v231CategoryBannerEdits(source, cfg).length) {
            nonThematicCategories.push(title);
        } else if (!row.hidden && !row.missing && /^(?:Nascidos|Mortos) em [1-9][0-9]{0,3}$/.test(title)) {
            thematicCategories.push(title);
        } else return null;
    }
    return { nonThematicCategories, thematicCategories };
}

function v24CategoryPlacementSafe(source, edit) {
    return v222InferenceTop(source, edit.start) && v222InferenceTop(source, source.length);
}

function v24CategoryRepairRows(source) {
    if (![...v24CategoryRepairs.keys()].some(title => source.includes(title) || source.includes(title.replaceAll(' ', '_')))) return [];
    const rows = v222InferenceCategories(source);
    return rows.filter(row => {
        const repair = v24CategoryRepairs.get(row.title);
        if (!repair || rows.filter(other => other.title === row.title || other.title === repair[0]).length !== 1) return false;
        const lineStart = source.lastIndexOf('\n', row.start - 1) + 1;
        const after = source.indexOf('\n', row.end);
        return !source.slice(lineStart, row.start).trim() &&
            !source.slice(row.end, after < 0 ? source.length : after).trim() &&
            !/[{}<>\[\]]/.test(row.raw.slice(2, -2));
    });
}

function v24CategoryRepairEdits(source, cfg) {
    const proof = cfg.v24TaxonomyEvidence;
    if (!proof?.repairs?.length || proof.sourceHash !== ${hash}(source) || proof.pageTitle !== cfg.pageTitle) return [];
    return v24CategoryRepairRows(source).flatMap(row => {
        const target = v24CategoryRepairs.get(row.title)[0];
        if (!proof.repairs.some(pair => pair[0] === row.title && pair[1] === target)) return [];
        const text = row.raw.replace(/^(\[\[[ \t]*(?:Categoria|Category)[ \t]*:[ \t]*)[^\[\]|]+/i, '$1' + target);
        return [{ start: row.start, end: row.end, text, kind: 'v24-category-name', count: 1 }];
    });
}

function v24EarlyCategoryPlan(source, cfg) {
    return v2222Plan(source, 'v24-category-source', (source, cfg) => {
        if (!v222InferenceScope(source, cfg) || cfg.categories === false || cfg.endMatter === false ||
            cfg.model && cfg.model !== 'wikitext') return [];
        const additions = v222InferenceCategoryEdits(source, cfg);
        const repairs = v24CategoryRepairEdits(source, cfg);
        const proof = cfg.v231CategoryBannerProof;
        const obsolete = additions.length > 0 ||
            proof?.pageTitle === cfg.pageTitle && proof?.sourceHash === ${hash}(source) &&
            typeof proof.category === 'string' && proof.category.startsWith('Categoria:');
        return additions.concat(repairs, obsolete ? v231CategoryBannerEdits(source, cfg) : []);
    }, cfg);
}

function v24EarlyCategoryProof(before, after, plan, cfg) {
    return v2222PlanProof(before, after, plan, cfg, v24EarlyCategoryPlan);
}

const v24PortalOwners = new Map([
    ['Info/Universidade/Wikidata', ['qid', /^universidade\b/iu,
        new Set(['Q3918', 'Q23002054', 'Q875538', 'Q98658352', 'Q16077796']), 'Educação', new Set(['Q43229'])]],
    ['Monumento', ['wikidata', /^s[ií]tio arqueol[oó]gico\b/iu, new Set(['Q839954']), 'Arqueologia', new Set(['Q10300916'])]],
    ['Info/Objeto/Wikidata', ['qid', /^(?:foguete|veículo lançador|veículo de lançamento)\b/iu,
        new Set(['Q110055303']), 'Exploração espacial']],
]);
const v24PortalCountries = new Map([
    ['Q148', 'China'], ['Q258', 'África do Sul'], ['Q794', 'Irão'], ['Q41', 'Grécia'],
]);
const v24VerifiedPortalAliases = new Map([
    ['Computação', 'Tecnologias de informação'],
    ['Ciência da computação', 'Tecnologias de informação'],
    ['Transportes', 'Transporte'],
]);

function v24PortalOwner(source, cfg) {
    if (!v222InferenceScope(source, cfg) || cfg.portals === false || cfg.endMatter === false ||
        cfg.automaticTopicPortals === false || !cfg.pageTitle ||
        !/\{\{[ \t]*(?:info[ /_](?:universidade|objeto)[ /_]wikidata|monumento)[\s|}]/i.test(source)) return null;
    const view = v222InferenceView(source);
    const heading = view.search(/^==/m);
    const lead = ${templates}(view).nodes.filter(node => node.depth === 0 &&
        (heading < 0 || node.start < heading) && v222InferenceTop(source, node.start)).map(node => ({
        node, box: v2221InfoboxRead(source.slice(node.start, node.end)),
    }));
    const boxes = lead.filter(item => /^Info\//i.test(item.box?.title || '') || v24PortalOwners.has(item.box?.title));
    if (boxes.length !== 1) return null;
    const { node, box } = boxes[0];
    const contract = v24PortalOwners.get(box.title);
    if (!contract || !v2239PortalLeadPosition(source, lead, node)) return null;
    const ids = box.fields.filter(field => /^(?:qid|wikidata|id)$/.test(field.key));
    if (ids.length > 1 || ids.length && (ids[0].key !== contract[0] || !/^Q[1-9]\d*$/.test(ids[0].value.trim()))) return null;
    const title = v222InferenceTitle(cfg.pageTitle);
    const opening = source.slice(node.end, Math.min(source.length, node.end + 1200))
        .replace(/^(?:\s*\[\[(?:ficheiro|imagem|file|image):[^\n]+\]\][ \t]*\r?\n)*/i, '');
    const description = /^[\s]*'''([^'{\[\]\n]+)'''(?:[ \t]+\([^\n]{1,260}\))?[ \t]+(?:é|foi)[ \t]+(?:um[ \t]+|uma[ \t]+)?([^\n]+)/u.exec(opening);
    if (!description || v222InferenceTitle(description[1]) !== title) return null;
    const definition = description[2].replace(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/u, (_, target, label) => label || target);
    if (!contract[1].test(definition) || /\b(?:fictíci[oa]|ficciona[li]|imaginári[oa])\b/iu.test(definition.slice(0, 160))) return null;
    return { box, id: ids[0]?.value.trim() || '', contract, definition };
}

function v24PortalEntityValues(entity, property) {
    const claims = v222CategoryProducerValues(entity, property);
    if (!claims || claims.rows.some(claim => Object.keys(claim.qualifiers || {}).length)) return [];
    return claims.values;
}

function v24PortalCountryMatches(country, owner, source) {
    const compatible = name => name === country || country === 'Irão' && name === 'Irã';
    const countryField = owner.box.fields.filter(field => /^(?:país|pais)$/.test(field.key) && field.value.trim());
    if (countryField.length > 1) return false;
    if (countryField.length) {
        const value = countryField[0].value.trim();
        const link = /^\[\[([^#|\]]+)\]\]$/.exec(value);
        return compatible(v222InferenceTitle(link?.[1] || value));
    }
    return [...owner.definition.matchAll(/\[\[([^#|\]]+)(?:\|[^\]]+)?\]\]/g)].some(match =>
        compatible(v222InferenceTitle(match[1]))) ||
        v222InferenceCategories(source).some(row => {
            const match = /^(?:Universidades|Sítios arqueológicos) (?:da|do|de) (.+)$/u.exec(row.title);
            return !!match && compatible(match[1]);
        });
}

async function v24ReadPortalEvidence(source, cfg, api, sourceHash) {
    const owner = v24PortalOwner(source, cfg);
    if (!owner) return null;
    const query = await v222CategoryProducerRead('ptwiki', { action: 'query', titles: cfg.pageTitle,
        prop: 'pageprops', ppprop: 'wikibase_item|disambiguation' }, api, sourceHash);
    const page = v222CategoryProducerPage(query?.query, cfg.pageTitle, 0);
    const id = page?.pageprops?.wikibase_item;
    if (!/^Q[1-9]\d*$/.test(id || '') || owner.id && owner.id !== id || page.redirect) return null;
    const data = await v222CategoryProducerRead('wikidata', { action: 'wbgetentities', ids: id,
        props: 'claims|sitelinks', sitefilter: 'ptwiki' }, api, sourceHash);
    const entity = data?.entities?.[id];
    if (entity?.id !== id || entity.missing !== undefined || entity.sitelinks?.ptwiki?.title !== page.title) return null;
    const types = v24PortalEntityValues(entity, 'P31');
    const documentedChineseSite = owner.box.title === 'Monumento' &&
        types.includes('Q10300916') && v222InferenceCategories(source).some(row => row.title === 'Sítios arqueológicos da China');
    if (!(documentedChineseSite || types.some(type => owner.contract[2].has(type))) ||
        types.some(type => !owner.contract[2].has(type) && !owner.contract[4]?.has(type))) return null;
    const proposed = [owner.contract[3]];
    const countries = v24PortalEntityValues(entity, 'P17');
    const country = countries.length === 1 && v24PortalCountries.get(countries[0]);
    if (country && v24PortalCountryMatches(country, owner, source)) proposed.push(country);
    const result = await v222CategoryProducerRead('ptwiki', { action: 'query',
        titles: proposed.map(portal => 'Portal:' + portal).join('|'), prop: 'info', redirects: 1 }, api, sourceHash);
    const portals = proposed.filter(portal => v222CategoryProducerPage(result?.query, 'Portal:' + portal, 100));
    return portals.length ? { id, owner: owner.box.title, portals } : null;
}

function v24PortalCandidates(source, cfg) {
    const proof = cfg.v24TaxonomyEvidence, portal = proof?.portal;
    if (!portal?.portals?.length || proof.pageTitle !== cfg.pageTitle ||
        proof.sourceHash !== (cfg.v2212OriginalDraftHash || ${hash}(source))) return [];
    const owner = v24PortalOwner(source, cfg);
    if (!owner || owner.box.title !== portal.owner || owner.id && owner.id !== portal.id) return [];
    return portal.portals.filter(value => value === owner.contract[3] || v24PortalCountryMatches(value, owner, source))
        .map(portal => ({ portal, kind: 'v24-native-entity', owner: owner.box.title }));
}

function v24MilitaryCountry(value) {
    const raw = value.trim();
    if (!/^\{\{[^{}\n]+\}\}$/.test(raw)) return [];
    const flag = v2237FlagCall(raw, cr);
    const target = flag && /^\[\[([^|#\]]+)(?:\|[^\]]+)?\]\]$/.exec(flag.text);
    return target ? [target[1]] : [];
}

async function v222PrepareCategoryEvidence(source, options = {}, api = {}) {
    const clean = { ...options };
    delete clean.v24TaxonomyEvidence;
    const cfg = await v24PrepareEarlierCategoryEvidence(source, clean, api);
    if (!v222InferenceScope(source, cfg) || !cfg.pageTitle || cfg.endMatter === false ||
        cfg.model && cfg.model !== 'wikitext') return cfg;
    const repairs = cfg.categories === false ? [] : v24CategoryRepairRows(source);
    if (!repairs.length && !v24PortalOwner(source, cfg)) return cfg;
    const sourceHash = ${hash}(source);
    const evidence = { sourceHash, pageTitle: cfg.pageTitle, repairs: [], portal: null };
    try {
        if (repairs.length) {
            const titles = [...new Set(repairs.flatMap(row => [row.title, v24CategoryRepairs.get(row.title)[0]]))];
            const data = await v222CategoryProducerRead('ptwiki', { action: 'query',
                titles: titles.map(title => 'Categoria:' + title).join('|'), prop: 'info|pageprops|revisions|templates',
                ppprop: 'hiddencat|disambiguation', rvprop: 'ids|content', rvslots: 'main', tllimit: 'max',
                tltemplates: 'Predefinição:Redirecionamento de categoria|Predefinição:Categoria ambígua|Predefinição:Categoria contêiner',
            }, api, sourceHash);
            if (!data?.continue && Array.isArray(data?.query?.pages)) {
                for (const row of repairs) {
                    const [target, redirectRevision] = v24CategoryRepairs.get(row.title);
                    const old = data.query.pages.find(item => item.ns === 14 && item.title === 'Categoria:' + row.title);
                    const next = v222CategoryProducerPage(data.query, 'Categoria:' + target, 14);
                    const redirectBody = redirectRevision && old?.revisions?.[0]?.revid === redirectRevision &&
                        v222CategoryProducerBody(old);
                    const exactRedirect = redirectBody &&
                        /^\{\{\s*[Rr]edirecionamento de categoria\s*\|\s*([^{}|\n]+?)\s*\}\}/u.exec(redirectBody.trim())?.[1] === target;
                    if (next?.title === 'Categoria:' + target && !next.redirect && !next.templates?.length &&
                        !Object.hasOwn(next.pageprops || {}, 'hiddencat') &&
                        (redirectRevision ? exactRedirect : old?.missing === true)) evidence.repairs.push([row.title, target]);
                }
            }
        }
    } catch {
        v222CategoryProducerGuard(api);
    }
    try {
        evidence.portal = await v24ReadPortalEvidence(source, cfg, api, sourceHash);
    } catch {
        v222CategoryProducerGuard(api);
    }
    if (evidence.portal) {
        const prior = cfg.v2212PortalAvailability;
        const exists = prior?.sourceHash === sourceHash && Array.isArray(prior.exists) ? prior.exists : [];
        cfg.v2212OriginalDraftHash = sourceHash;
        cfg.v2212PortalAvailability = { sourceHash, exists: [...new Set(exists.concat(evidence.portal.portals))] };
        cfg.v2212PortalProofRequired = true;
    }
    if (evidence.repairs.length || evidence.portal) cfg.v24TaxonomyEvidence = evidence;
    return cfg;
}
`;
}

function patchFactory(source) {
    const bindings = ['v24SyntaxHash', 'templates'].map(key => {
        const match = source.match(new RegExp('(?:[{,])' + key + ':([\\w$]+)[,}]'));
        assert(match, key);
        return match[1];
    });
    source = replaceOnce(source, 'async function v222PrepareCategoryEvidence(source, options = {}, api = {}) {',
        'async function v24PrepareEarlierCategoryEvidence(source, options = {}, api = {}) {');
    source = replaceOnce(source, 'const Vr={', taxonomyRules(...bindings) +
        '\nconst Vr={v24EarlyCategoryPlan,v24EarlyCategoryProof,v24MilitaryCountry,');
    source = replaceOnce(source, 'function v222CoreStages(){const e=[',
        "function v222CoreStages(){const e=[['category-source','v24EarlyCategoryPlan','v24EarlyCategoryProof'],");
    source = replaceOnce(source, '.map(v222CategoryContractData).filter(e=>e.automatic)}',
        '.map(v222CategoryContractData).filter(e=>e.automatic).concat(v24CategoryRules)}');
    source = replaceOnce(source, 'if(v222InferenceCategories(e).length)return cfg;const r=v222CategoryProducerAnchors',
        'const r=v222CategoryProducerAnchors');
    source = replaceOnce(source, 'if(g.size!==a.length)return cfg;const h=new Map',
        'const h=new Map');
    source = replaceOnce(source, 'v222CategoryProducerCriterionTopics(t.body,e.contract)',
        'v24CriterionTopics(t.body,e.contract,t.page.revisions[0].revid)');
    source = replaceOnce(source, 'v222CategoryProducerCriterionTopics(s.body,n)',
        'v24CriterionTopics(s.body,n,s.page.revisions[0].revid)');
    source = replaceOnce(source, "if(r.categories.length&&(!v231CategoryBannerEdits(e,cfg).length||!r.categories.every(v231CategoryBannerTracker)))return null;return{kind:'rendered-category-state'",
        "const selected=v24CategoryState(e,cfg,r.categories);if(!selected)return null;return{kind:'rendered-category-state'");
    source = replaceOnce(source, 'generatedCategoriesChecked:true,thematicCategories:[],parseWarnings:[],pageId:r.pageid',
        'generatedCategoriesChecked:true,...selected,parseWarnings:[],pageId:r.pageid');
    source = replaceOnce(source, "t.thematicCategories.length===0&&Array.isArray(t.parseWarnings)",
        "t.thematicCategories.every(title=>/^(?:Nascidos|Mortos) em [1-9][0-9]{0,3}$/.test(title))&&Array.isArray(t.parseWarnings)");
    source = replaceOnce(source, 't.nonThematicCategories.includes(e.title))}',
        '(t.nonThematicCategories.includes(e.title)||t.thematicCategories.includes(e.title)))}');
    source = replaceOnce(source, 'const r=sr.get(t.criterionHash);if(!r)return false;const o=v222CategoryContractData(r),i=o.automatic;',
        "const extra=v24CategoryRuleByHash.get(t.criterionHash),r=sr.get(t.criterionHash);if(!extra&&!r||extra&&extra.revision!==t.nativeCategoryRevision)return false;const o=extra||v222CategoryContractData(r),i=o.automatic;if(n.thematicCategories.length&&i?.property!=='P19')return false;");
    source = replaceOnce(source, "return[{start:r,end:e.length,text:o,count:t.length,kind:'v222-evidence-categories'",
        "if(!v24CategoryPlacementSafe(e,{start:r}))return[];return[{start:r,end:e.length,text:o,count:t.length,kind:'v222-evidence-categories'");
    source = replaceOnce(source, 'const t=v222InferenceTitle(e);return ir.get(t)||ar.get($(e))',
        'const t=v222InferenceTitle(e);return v24VerifiedPortalAliases.get(t)||ir.get(t)||ar.get($(e))');
    source = replaceOnce(source, 'const i=v2238PortalEvidence(e,cfg,r);if(o.length===1)',
        'const i=v2238PortalEvidence(e,cfg,r).concat(v24PortalCandidates(e,cfg));if(o.length===1)');
    return source;
}

function patchCore(source) {
    for (const anchor of ["'v222CategoryContext','v222CategoryProofs'", "'v222CategoryContext','v2212PortalAvailability'"]) {
        source = replaceOnce(source, anchor, "'v24TaxonomyEvidence'," + anchor);
    }
    const phase = source.match(/apply\('talk-indent',([\w$]+)\.v2238TalkIndentPlan,\1\.v2238TalkIndentProof\);/);
    assert(phase, 'original repair phase');
    const rules = phase[1];
    source = replaceOnce(source, 'r.text=i.text}apply',
        "r.text=i.text}apply('category-source'," + rules + '.v24EarlyCategoryPlan,' + rules + '.v24EarlyCategoryProof);apply');
    source = replaceOnce(source, '.map(e=>v2217CountryValues(e.value,true));if(e.length===1&&e[0].length===1)n.push(e[0][0]);',
        '.map(e=>{const t=v2217CountryValues(e.value,true);return t.length?t:' + rules +
        '.v24MilitaryCountry(e.value)});if(e.length===1&&e[0].length===1)n.push(e[0][0]);');
    const footer = source.match(/o=v2212PortalHeader\(i\.parts\[0\]\);if\(!Object\.hasOwn\(([\w$]+),o\)\)return null;const s=\1\[o\],l=foreignEntries\(i\);/);
    assert(footer, 'native footer role');
    const catalog = footer[1];
    return replaceOnce(source, footer[0], 'o=v2212PortalHeader(i.parts[0]);' +
        "const s=o==='Navecaixa'?{role:'navbox'}:Object.hasOwn(" + catalog + ",o)?" + catalog +
        '[o]:null;if(!s)return null;const l=foreignEntries(i);');
}

module.exports = { patchFactory, patchCore };
