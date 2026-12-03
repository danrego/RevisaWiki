'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, before, after) {
    const start = source.indexOf(before);
    assert(start >= 0 && source.indexOf(before, start + before.length) < 0,
        'Missing or duplicate infobox/portal anchor ' + before.slice(0, 95));
    return source.slice(0, start) + after + source.slice(start + before.length);
}

function replaceBetween(source, from, to, replacement) {
    const start = source.indexOf(from);
    const end = source.indexOf(to, start + from.length);
    assert(start >= 0 && end > start, 'Missing infobox/portal source span ' + from);
    return source.slice(0, start) + replacement + source.slice(end);
}

const nativeFields = String.raw`
// Native reader revisions checked in both the template source and unsaved rendering.
const v23NativeFieldPins = {
    'Info/Biografia/Wikidata': [73365969, '56e47c2e7fd12e1e0dee4a10f407fe83eca80df24190a9d4f5fb9da3a80c5918'],
    'Info/Biografia': [73545992, '581555b4eec4ef57289dffa7a015a145f09d73b35adc686e40bbcf2ba80ffbf8'],
    'Info/Titular de cargo': [72581852, '595b3670500abe76a116717727be7af1020354ca3df87387b088cb5a562dda28'],
    'Info/Taxonomia': [73483333, '1b5407486c3b952afbaeb13aee4dd27a87c5bb5b6c697269695a6a1b554ba1cb'],
    'Info/Língua': [73132007, '925c82916f53bff323428d79f827db1af3e84ed92e21a93f10817aa0de51762a'],
    'Info/Localidade dos Estados Unidos': [73552892, '8402c85ac7c7e6407a01fbcfc9b2d38e067d3ba3927407de786ee0be59e666e0'],
    'Info/Empresa': [73533125, '2e3908d02c6654138f8a1b340de6fedf5b92727e26899d94cf3686a22e2b7564'],
    'Info/Telescópio': [53745871, 'b5cdb7c6fea5756354cd792badd116b2943e83ddd557d02bee537b2ed01564b3'],
};
const v23NativeKeyRows = {
    'Info/Biografia/Wikidata': [['sepultamento', 'sepultura', 'resting_place'], ['resting_place', 'sepultura', 'sepultamento']],
    'Info/Biografia': [['workplaces', 'instituicoes_trabalho', 'instituições', 'institutions']],
    'Info/Cientista': [['workplaces', 'instituicoes_trabalho', 'instituições', 'institutions']],
    'Info/Taxonomia': [['status-system', 'sistema_estado', 'status_system'], ['status-ref', 'estado_ref', 'status_ref']],
    'Info/Língua': [['family', 'família']],
    'Info/Localidade dos Estados Unidos': [['mayor', 'prefeito', 'prefeita']],
    'Info/Empresa': [['sítio', 'site', 'website', 'homepage', 'pagina', 'página']],
    'Info/Telescópio': [['distância focal', 'distância_focal']],
};
function v2239FocusedKeyRules(owner, fields, rules) {
    const prior = v23PriorFocusedKeyRules(owner, fields, rules);
    const pin = v23NativeFieldPins[owner === 'Info/Cientista' ? 'Info/Biografia' : owner];
    if (!pin) return prior;
    const rows = (v23NativeKeyRows[owner] || []).slice();
    if (owner === 'Info/Titular de cargo') {
        for (const field of fields) {
            const vice = /^vice-título([2-8])$/.exec(field.key);
            if (vice) rows.push([field.key, 'vice_título' + vice[1]]);
        }
    }
    const fresh = [];
    for (const [source, target, ...conflicts] of rows) {
        const value = fields.find(field => !field.positional && field.key === source)?.value;
        if (!value?.trim() || !v2222InfoboxSafeValue(value) || /<\s*ref\b/i.test(value)) continue;
        if (owner === 'Info/Empresa' && (!/^(?:https?:\/\/|\[https?:\/\/|\{\{URL\|https?:\/\/)/i.test(value.trim()) ||
            /\r|\n/.test(value.trim()))) continue;
        fresh.push({ owner, source, target, conflicts: [target, ...conflicts], native: { revision: pin[0], sha256: pin[1] } });
    }
    return fresh.length ? prior.concat(fresh) : prior;
}
`;

const foreignFields = String.raw`
// Each row uses the exact language, source family, and destination fields demonstrated in preview.
// Unknown populated fields, colliding destination keys and opaque programs keep the whole call.
const v23ForeignBoxRows = new Map([
    ['Infobox company', ['en', 'Info/Empresa', {
        name: 'nome', native_name: 'nome_nativo', former_name: 'nome_anterior', industry: 'indústria',
        founded: 'fundação', founder: 'fundador', owner: 'proprietário', parent: 'empresa_mae',
        subsidiaries: 'subsidiárias', website: 'site'
    }]],
    ['Infobox software', ['en', 'Info/Software', {
        name: 'nome', developer: 'desenvolvedor', author: 'autor', released: 'lançamento',
        latest_release_version: 'última_versão', programming_language: 'linguagem', operating_system: 'sistema_operativo',
        repo: 'repositório', website: 'website'
    }]],
    ['Infobox settlement', ['en', 'Info/Assentamento', {
        name: 'nome', settlement_type: 'assentamento_tipo', native_name: 'nome_nativo', other_name: 'outro_nome',
        area_land_km2: 'área_terra_km2', area_water_km2: 'área_água_km2', area_total_km2: 'área_total_km2',
        population_total: 'população_total', population_as_of: 'população_em'
    }]],
    ["Infobox Cours d'eau", ['fr', 'Info/Rio', {
        nom: 'nome', longueur: 'comprimento_n', bassin: 'área_bacia_n', 'bassin collecteur': 'bacia',
        débit: 'débito_n', source: 'nascente', confluence: 'foz'
    }]],
    ['Ficha de película', ['es', 'Info/Filme', {
        título: 'nome', 'título original': 'título-or', dirección: 'direção', guion: 'roteiro',
        montaje: 'edição', fotografía: 'cinematografia', productora: 'companhia_produtora',
        año: 'ano', estreno: 'lançamento'
    }]],
    ['Infobox Cinéma (film)', ['fr', 'Info/Filme', {
        titre: 'nome', 'titre original': 'título-or', réalisation: 'direção', scénario: 'roteiro',
        production: 'companhia_produtora', sortie: 'lançamento', durée: 'duração'
    }]],
    ['Infobox Film', ['de', 'Info/Filme', {
        Originaltitel: 'título-or', Produktionsland: 'país', Originalsprache: 'idioma',
        Erscheinungsjahr: 'ano', Länge: 'duração', Regie: 'direção', Drehbuch: 'roteiro',
        Produzent: 'produção', Produktionsunternehmen: 'companhia_produtora'
    }]],
]);
const v23ForeignBoxNumeric = new Set([
    'área_terra_km2', 'área_água_km2', 'área_total_km2', 'população_total', 'população_em',
    'comprimento_n', 'área_bacia_n', 'débito_n', 'ano', 'duração'
]);
function v23ForeignBoxRead(raw, cfg) {
    if (cfg.multilingual === false || cfg.automaticParameterNames === false || cfg.infoboxes === false ||
        /<\s*ref\b|#cite_(?:ref|note)|<!--/.test(raw)) return null;
    const parsed = v2221InfoboxRead(raw);
    const contract = parsed && v23ForeignBoxRows.get(parsed.title);
    if (!contract || !parsed.fields.length || parsed.fields.length > 40) return null;
    const [wiki, owner, names] = contract;
    if (cfg.v2221InfoboxSourceWiki && cfg.v2221InfoboxSourceWiki !== wiki) return null;
    const knownTargets = new Set(Object.values(names));
    const translated = new Set();
    const fields = [];
    let count = 1;
    for (const field of parsed.fields) {
        if (field.positional) return null;
        const translatedKey = Object.hasOwn(names, field.key) ? names[field.key] : field.key;
        const value = field.value.trim();
        if (!knownTargets.has(translatedKey) || translated.has(translatedKey) ||
            !v2222InfoboxSafeValue(value) || v23ForeignBoxNumeric.has(translatedKey) &&
            value && !/^[0-9]+(?:\.[0-9]+)?$/.test(value)) return null;
        translated.add(translatedKey);
        fields.push([translatedKey, field.value]);
        if (translatedKey !== field.key) count++;
    }
    if (wiki === 'de') {
        // In the German reader Originaltitel identifies the film when no alternative title was supplied.
        const title = fields.find(([key]) => key === 'título-or')?.[1];
        if (!title?.trim()) return null;
        fields.unshift(['nome', title]);
        count++;
    } else if (!fields.some(([key, value]) => key === 'nome' && value.trim())) return null;
    if (count < 2) return null;
    const eol = raw.includes('\r\n') ? '\r\n' : '\n';
    const width = Math.max(22, ...fields.map(([key]) => key.length + 1));
    const text = '{{' + owner + eol + fields.map(([key, value]) =>
        '|' + key.padEnd(width) + '=' + v2221FocusedInfoboxSpacingValue(value) + eol).join('') + '}}';
    return { text, count };
}
`;

const draftEvidence = String.raw`
function v23ArticleDraftEvidence(source) {
    if (!/'''|\{\{\s*(?:info(?:\/|\s*[|}])|infobox\b|infocaixa\b)/i.test(source)) return false;
    const shield = t(source, true);
    const refs = z(shield.view);
    const view = s(shield.view, refs);
    const heading = /^={2,6}[ \t]*([^=\r\n][^\r\n]*?)={2,6}[ \t]*\r?$/m;
    const leadEnd = view.search(heading);
    const lead = leadEnd < 0 ? view : view.slice(0, leadEnd);
    const nodes = b(lead).nodes.filter(node => node.size === 2 && node.depth === 0 &&
        v222InferenceTop(source, node.start));
    const prose = s(lead, nodes).replace(/\[\[[ \t]*(?:Categoria|Category):[^\[\]\r\n]+\]\]/gi, '');
    const hasLeadSentence = /^[ \t]*(?:''')?[\p{L}\d][^\r\n]{10,}[.!?](?:[ \t]*$|[ \t])/mu.test(prose);
    const known = new Set(['Info/Biografia/Wikidata', 'Info/Universidade/Wikidata']);
    const hasBox = nodes.some(node => {
        const literal = source.slice(node.start, node.end);
        const box = v2221InfoboxRead(literal);
        return box && /^(?:Info\/|Infobox[ _])/i.test(box.title) &&
            (known.has(box.title) || v2221FocusedOwner(literal) || V2238_WIKIDATA_PORTALS.has(box.title));
    });
    if (hasBox && hasLeadSentence) return true;

    const opening = v222InferenceOpening(leadEnd < 0 ? source : source.slice(0, leadEnd));
    const subjectSentence = /^\p{L}[^\r\n]{10,}[.!?](?:[ \t]|$)/u.test(opening);
    if (!/^(?:é|foi|era|são|foram|nasceu|funciona|designa|constitui)[ \t]+\p{L}/iu.test(opening) &&
        !subjectSentence) return false;
    const articleHeading = /^={2,6}[ \t]*(?:História|Biografia|Carreira|Origem|Características|Referências|Bibliografia|Ligações externas|Ver também)[ \t]*={2,6}[ \t]*\r?$/gimu;
    return [...view.matchAll(articleHeading)].some(match => v222InferenceTop(source, match.index)) ||
        refs.some(ref => ref.body?.trim() && v222InferenceTop(source, ref.start));
}
`;

const portalDestinations = String.raw`
// These names were compared inside Portal3; page redirects alone are insufficient.
const v23PortalDisplayIdentities = new Map([
    ['biografia', 'biografias'], ['biographies', 'biografias'],
    ['ciência da computação', 'tecnologias de informação'], ['computação', 'tecnologias de informação'],
    ['transporte', 'transportes'], ['alimentação', 'alimentos'], ['taiuã', 'taiwan'], ['islão', 'islã'],
    ['história militar', 'guerra'], ['videojogos', 'jogos eletrônicos'], ['games', 'jogos eletrônicos'],
    ['vietname', 'vietnã'], ['trem', 'trens'], ['ferrovia', 'trens'], ['comboio', 'trens'], ['comboios', 'trens'],
    ['música clássica', 'j-music'], ['usa', 'estados unidos'], ['video games', 'jogos eletrônicos'],
    ['wwii', 'segunda guerra mundial'], ['ww2', 'segunda guerra mundial'], ['surfing', 'surfe'],
    ['canada', 'canadá'], ['belarus', 'bielorrússia'], ['moldova', 'moldávia'],
    ['virginia', 'virgínia'], ['pennsylvania', 'pensilvânia'], ['florida', 'flórida']
]);
const v23InactivePortalAliases = new Map([
    ['Biografías', 'Biografias'], ['Biographie', 'Biografias'], ['Biografien', 'Biografias'],
    ['Biografies', 'Biografias'], ['Biografie', 'Biografias'], ['Puerto Rico', 'Porto Rico'],
    ['España', 'Espanha'], ['Fútbol', 'Futebol'], ['Deportes', 'Desportos'], ['Aviación', 'Aviação'],
    ['US', 'Estados Unidos'], ['U.S.A.', 'Estados Unidos'], ['Meio ambiente', 'Ambiente']
]);
function v23NativePortalName(value) {
    return String(value).trim().normalize('NFC').toLocaleLowerCase('pt');
}
function v23PortalAlias(value, aliases) {
    const name = v23NativePortalName(value);
    if (v23PortalDisplayIdentities.has(name)) return null;
    return v23InactivePortalAliases.get(value) || (Object.hasOwn(aliases, value) ? aliases[value] :
        (Object.hasOwn(aliases, name) ? aliases[name] : null));
}
const v23PortalAliasTargets = new Set(v23InactivePortalAliases.values());
function v23PortalAliasTarget(value) {
    return v23PortalAliasTargets.has(value);
}
function v23PortalDisplayIdentity(value) {
    return v23PortalDisplayIdentities.get(v23NativePortalName(value)) || $(value);
}
`;

function patchFactory(source) {
    source = replaceOnce(source, 'function v2239FocusedKeyRules(owner, fields, rules) {',
        nativeFields + foreignFields + '\nfunction v23PriorFocusedKeyRules(owner, fields, rules) {');
    source = replaceOnce(source, "if(n&&v2221InfoboxTitle(n.title)===t.title||r&&v2221InfoboxPin(r))return{title:t.title,parsed:t,profile:n};",
        "if(n&&v2221InfoboxTitle(n.title)===t.title||r&&v2221InfoboxPin(r)||Object.hasOwn(v23NativeFieldPins,t.title)||t.title==='Info/Cientista'||v23ForeignBoxRows.has(t.title))return{title:t.title,parsed:t,profile:n};");
    source = replaceOnce(source, 'function v2221FocusedInfoboxTransform(e,t,cfg={},r=0){if(r>12)return null;',
        'function v2221FocusedInfoboxTransform(e,t,cfg={},r=0){if(r>12)return null;const migrated=v23ForeignBoxRead(e,cfg);if(migrated)return migrated;');
    source = replaceBetween(source, 'function v23ArticleDraftEvidence(source) {', 'function v23ArticleDraftContext(cfg, source) {',
        draftEvidence + '\n');
    source = replaceOnce(source, 'view.includes("\\u007b\\u007b\\u007b")', '/\\{\\{\\{(?![ \\t]*![ \\t]*\\}\\})/.test(view)');
    source = replaceOnce(source, 'function v2238PortalEvidence(source, cfg, top) {\n    const candidates = [];',
        String.raw`function v2238PortalEvidence(source, cfg, top) {
    const candidates = [];
    if (/\[\[\s*(?:Categoria|Category)\s*:\s*(?:Educação na China|Economia da China)\s*(?:\||\]\])/i.test(source) &&
        !/^(?:lista|listas|anexo)(?:[ _:]|$)/i.test(cfg.pageTitle || '')) {
        for (const category of v222InferenceCategories(source)) {
            const topic = category.title === 'Educação na China' ? 'Educação' :
                category.title === 'Economia da China' ? 'Negócios e economia' : null;
            if (topic) {
                candidates.push({ portal: topic, kind: 'native-direct-subject-category', owner: category.title });
                candidates.push({ portal: 'China', kind: 'native-direct-country-category', owner: category.title });
            }
        }
    }`);
    source = replaceOnce(source, 'if (contract && !principal.box.fields.length && v2239PortalLeadPosition(source, lead, principal.node)) {',
        String.raw`const explicitUniversityName = boxTitle === 'Info/Universidade/Wikidata' && principal.box.fields.length === 1 &&
        principal.box.fields[0].key === 'nome' && /^[\p{L}\p{N} .,'’()&–-]{2,180}$/u.test(principal.box.fields[0].value.trim());
    const contradictedUniversity = boxTitle === 'Info/Universidade/Wikidata' &&
        /^(?:é|foi|era)\s+(?:(?:um|uma|o|a)\s+)?(?:filme|romance|aplicativ[oa]|software|satélite)(?=[ \t.,;:]|$)/iu.test(v222InferenceOpening(source));
    if (contract && !contradictedUniversity && (!principal.box.fields.length || explicitUniversityName) &&
        v2239PortalLeadPosition(source, lead, principal.node)) {`);
    source = replaceOnce(source, 'if(!v222InferenceScope(e,cfg)||cfg.infoboxes===false||cfg.automaticInfoboxValues===false)return t;const o=l(e,cfg),i=o&&v2237FlagFields',
        'if((!v222InferenceScope(e,cfg)&&!v23DraftPortalScope(e,cfg))||cfg.infoboxes===false||cfg.automaticInfoboxValues===false)return t;const o=l(e,cfg),i=o&&v2237FlagFields');
    source = replaceOnce(source, 'function v2237FlagFields(source, box, cfg, prior) {',
        String.raw`const v23WikidataFlagFields = ['nacionalidade', 'cidadania', 'nascimento_local', 'local_nascimento',
    'morte_local', 'local_morte', 'local_falecimento', 'residência'];
function v2237FlagFields(source, box, cfg, prior) {
    if (box.name === 'info/biografia/wikidata') return v222FlagCivilian(source, box, cfg) ? v23WikidataFlagFields : null;`);
    source = replaceOnce(source, 'function v2237FlagNativeField(box, field) {',
        "function v2237FlagNativeField(box, field) {\n    if (box.name === 'info/biografia/wikidata') return v23WikidataFlagFields.includes(field.key);");
    source = replaceOnce(source, String.raw`const same = /^\[\[([^\[\]|#]+)(?:\|[^\[\]|#]+)?\]\]$/.exec(rest);`,
        String.raw`const same = /^(?:\[\[[^\[\]#]+\]\][ \t]*[,;][ \t]*)?\[\[([^\[\]|#]+)(?:\|[^\[\]|#]+)?\]\]$/.exec(rest);`);
    source = replaceOnce(source, 'const Vr={', portalDestinations +
        '\nconst Vr={v23PortalAlias,v23PortalAliasTarget,v23PortalDisplayIdentity,v23DraftPortalScope,');
    source = replaceOnce(source, '.sort((e,t)=>Number(e.key)-Number(t.key))){const t=e.value.trim();if(!t||/[{}\\[\\]\\r\\n|]/.test(t))return[];const n=$(t);',
        '.sort((e,t)=>Number(e.key)-Number(t.key))){const t=e.value.trim();if(Number(e.key)>10||!t||/[{}\\[\\]\\r\\n|]/.test(t))return[];const n=v23PortalDisplayIdentity(t);');
    source = replaceOnce(source, 'if(n.length===1&&!l)return[];const c="\\u007b\\u007bPortal3"+o.map',
        'if(o.length>10||n.length===1&&!l)return[];const c="\\u007b\\u007bPortal3"+o.map');
    return source;
}

const biographyPortalRules = String.raw`
const v23AmbiguousHistoricalCountries = new Set([
    'prússia', 'prussia', 'preußen', 'preussen', 'sérvia e montenegro', 'serbia and montenegro',
    'serbie-et-monténégro', 'serbien und montenegro'
]);
const v23VerifiedCountrySpellings = new Set([
    'czech republic', 'république tchèque', 'tschechische republik', 'česká republika', 'república checa', 'república tcheca'
]);
function v23BoxIdentity(box) {
    const fields = box?.fields.filter(field => ['qid', 'wikidata', 'entity', 'entityid', 'id'].includes(norm(field.key))) || [];
    if (!fields.length || fields.length === 1 && !fields[0].value.trim()) return { present: false };
    // A masked, repeated, or untranslated identity cannot be linked to a verified item.
    const value = fields[0].value.trim();
    return { present: true, id: fields.length === 1 && fields[0].key === 'qid' && /^Q[1-9]\d*$/.test(value) ? value : '' };
}

function v23NativeBiographyBox(box) {
    return box?.name !== 'info/atleta' && !!box && v2217VerifiedPersonBox(box) && /^info\//.test(box.name);
}
function v23BiographyPortalScope(source, cfg) {
    if (!(cfg.namespaceNumber === 0 || ba.v23DraftPortalScope(source, cfg)) ||
        cfg.sectionOnly || cfg.discussionPage || cfg.pageRedirect || cfg.pageDisambiguation ||
        Hl(source, cfg) || ba.v2221FocusedBiographyConflict(source, cfg)) return false;
    return !/^(?:é|foi|era)\s+(?:(?:um|uma)\s+)?(?:(?:dos|das)\s+(?:(?:maiores|principais|primeir[oa]s)\s+)?)?(?:empresas?|companhias?|organizaç(?:ão|ões)|aplicativos?|programas?)(?=[ \t.,;:!?]|$)/iu.test(ba.v222InferenceOpening(source));
}
function v23VerifiedHumanBox(source, cfg, box) {
    if (!box || !v23BiographyPortalScope(source, cfg)) return false;
    const names = box.fields.filter(field => ['nome', 'nome completo', 'nome_completo'].includes(norm(field.key)) &&
        field.value.trim());
    const trimmed = names.map(field => ({...field, value: field.value.trim()}));
    if (cfg.namespaceNumber === 0 && names.length &&
        !biographySubjectMatchesTitle({...box, fields: trimmed}, cfg.pageTitle || '')) return false;
    const identity = v23BoxIdentity(box);
    if (identity.present && !identity.id) return false;
    const proof = cfg.v220HumanProof || cfg.biographyGenderProof;
    return !!proof && (!Number.isSafeInteger(cfg.revisionId) || cfg.revisionId <= 0 || proof.revisionId === cfg.revisionId) &&
        (!identity.present || proof.entityId === identity.id) && v220BioHumanProof(source, cfg);
}

function v23TitlePortalAlias(source, cfg, target) {
    if (!target) return false;
    if (v2212PortalAvailable(source, cfg, target)) return true;
    if (cfg.v2212PortalProofRequired !== true) return true;
    const proof = cfg.v2212PortalAvailability;
    const original = cfg.citationOriginalSource || cfg.biographyOriginalSource || source;
    return proof?.sourceHash === (cfg.v2212OriginalDraftHash || v24SyntaxHash(original)) &&
        proof?.exists?.includes(target);
}

function v23TopicContradiction(source) {
    const opening = ba.v222InferenceOpening(source);
    return /^(?:é|era|foi|são|foram)\s+(?:(?:um|uma|o|a)\s+)?(?:software|programa de computador|aplicativ[oa]s?|linguagem de programação|empresa|organização)(?=[ \t.,;:!?]|$)/iu.test(opening);
}
`;

function patch(source, complete = false) {
    const selfContained = typeof complete === 'object' ? complete.complete : complete;
    const binding = selfContained ? 'ya' : 'ba';
    const person = selfContained ? 'Hl' : '$l';
    const conflict = selfContained ? 'Bl' : 'Hl';
    const portalAliases = selfContained ? 'cr' : 'fr';
    const portalTargets = selfContained ? 'vr' : 'hr';
    const television = selfContained ? 'gn' : 'yn';
    const focusedPortalRequests = selfContained ? '_l' : 'Ul';
    source = replaceOnce(source, 'Object.assign(cfg,{biographyPortal:false,automaticBiographyPortals:false,livingBirthAge:false,authorityControl:false,autoMinor:false});',
        'if(t!==2)Object.assign(cfg,{biographyPortal:false,automaticBiographyPortals:false});Object.assign(cfg,{livingBirthAge:false,authorityControl:false,autoMinor:false});');
    source = replaceOnce(source, `]:${focusedPortalRequests}(n,cfg)):[];cfg.v2212PortalProofRequired=true;`,
        `]:[...new Set([...${focusedPortalRequests}(n,cfg),...v2217PortalCandidates(n,cfg)])]):[];cfg.v2212PortalProofRequired=true;`);
    source = replaceOnce(source, 'function v2215ArticleDraftContext(cfg={},e=null){',
        biographyPortalRules.replace(/\bba\./g, binding + '.').replace('!Hl(', '!' + conflict + '(') + '\nfunction v2215ArticleDraftContext(cfg={},e=null){');
    source = replaceOnce(source, String.raw`const u=l.nodes.filter(e=>/^info\//.test(e.p.name)&&Object.hasOwn(d,e.p.name));if(u.length!==1)return t;const f=u[0],p=d[f.p.name];if(s.infobox!==f.p.name||!p.title||!v215LiteralTemplateIdentity(f.raw,p)||f.start>=c)return t;`,
        String.raw`const u=l.nodes.filter(e=>/^info\//.test(e.p.name)&&Object.hasOwn(d,e.p.name)||e.p.name==='info/biografia/wikidata');if(u.length!==1)return t;const f=u[0],p=d[f.p.name];const nativeWikidata=f.p.name==='info/biografia/wikidata'&&/^\{\{Info\/Biografia\/Wikidata(?=[ \t\r\n|}])/.test(f.raw)&&!/#cite_(?:note|ref)/i.test(e);if(s.infobox!==f.p.name||!nativeWikidata&&(!p?.title||!v215LiteralTemplateIdentity(f.raw,p))||f.start>=c)return t;`);
    source = replaceOnce(source, 'function v2217CountryTarget(e,t=true,n=t){const r=v2217CountryKey(e);if(!r)return null;',
        "function v2217CountryTarget(e,t=true,n=t){const r=v2217CountryKey(e);if(!r||v23AmbiguousHistoricalCountries.has(r))return null;if(v23VerifiedCountrySpellings.has(r))return 'Chéquia';");
    source = replaceOnce(source, "function v2217PrincipalInfobox(e,cfg={}){if(typeof e!=='string'||cfg.namespaceNumber!==0||",
        `function v2217PrincipalInfobox(e,cfg={}){if(typeof e!=='string'||cfg.namespaceNumber!==0&&!${binding}.v23DraftPortalScope(e,cfg)||`);
    source = replaceOnce(source, `function v2217VerifiedPersonBox(e){if(${person}(e))return true;`,
        `function v2217VerifiedPersonBox(e){if(e?.name==='info/atleta')return false;if(${person}(e))return true;`);
    source = replaceBetween(source, 'function biographyDetection(e,cfg={}){', 'function v2213PortalValueAllowed(',
        String.raw`function biographyDetection(e,cfg={}){
    if (typeof e !== 'string' || !/\{\{\s*(?:(?:Predefinição|Template)\s*:\s*)?(?:Info(?:\s*[/|}]|\s+)|Infocaixa\b|Infobox\b|Ficha\b)/i.test(e) ||
        !v23BiographyPortalScope(e,cfg)) return null;
    const box = v2217PrincipalInfobox(e,cfg);
    if (box?.name === 'info/atleta') return null;
    const identity = v23BoxIdentity(box);
    const generic = ['info', 'infocaixa', 'infobox'].includes(box?.name);
    if (identity.present || generic) {
        return (generic || v23NativeBiographyBox(box)) && v23VerifiedHumanBox(e,cfg,box) ?
            {infobox:box.name,verifiedFamily:true} : null;
    }
    const previous = v2217Previous_biographyDetection(e,cfg);
    if (previous) return previous;
    if (!v23NativeBiographyBox(box)) return null;
    return {infobox:box.name,verifiedFamily:true};
}`);
    source = replaceOnce(source, "if(cfg.automaticBiographyPortals!==false&&v220BioTitleSame(t.name,'Info/Biografia/Wikidata')&&t.profile.oldid===72589307)n.push('Biografias');",
        "if(cfg.biographyPortal!==false&&cfg.automaticBiographyPortals!==false&&v23BiographyPortalScope(e,cfg)&&v220BioTitleSame(t.name,'Info/Biografia/Wikidata')&&t.profile.oldid===72589307)n.push('Biografias');");
    source = replaceOnce(source, "if(cfg.automaticBiographyPortals!==false&&['Info','Infocaixa'].some(e=>v220BioTitleSame(t.name,e))&&v220BioHumanProof(e,cfg))n.push('Biografias')",
        "if(cfg.biographyPortal!==false&&cfg.automaticBiographyPortals!==false&&['Info','Infocaixa'].some(e=>v220BioTitleSame(t.name,e))&&v23VerifiedHumanBox(e,cfg,v2217PrincipalInfobox(e,cfg)))n.push('Biografias')");
    source = replaceOnce(source, "if(!cfg.biographyPortal||!cfg.portals||!cfg.endMatter||!biographyDetection(e,cfg))return e;",
        "if(!cfg.biographyPortal||cfg.automaticBiographyPortals===false||!cfg.portals||!cfg.endMatter||!biographyDetection(e,cfg)||!v23TitlePortalAlias(e,cfg,'Biografias'))return e;");
    source = replaceOnce(source, "const n=v24SyntaxProtected(e.source),r=templates(n.view).nodes.filter(e=>e.depth===0).some(t=>['Info','Infocaixa'].some(n=>v220BioTitleSame(parsedTemplate(e.source.slice(t.start,t.end)).parts[0],n)));if(!r)return cfg;const a=mw.config.get('wgWikibaseItemId');",
        "const box=v2217PrincipalInfobox(e.source,cfg),identity=v23BoxIdentity(box);if(!box||!v23BiographyPortalScope(e.source,cfg)||!['info','infocaixa','infobox'].includes(box.name)&&!(v23NativeBiographyBox(box)&&identity.present))return cfg;const a=mw.config.get('wgWikibaseItemId');if(identity.present&&identity.id!==a)return cfg;");
    source = replaceOnce(source, "const t={source:e.source,title:e.title,entityId:a,namespace:0,fullPage:e.section===null,",
        "const t={source:e.source,title:e.title,entityId:a,revisionId:cfg.revisionId,namespace:0,fullPage:e.section===null,");
    source = replaceOnce(source, "if(v220BioHumanProof(e.source,{...cfg,pageTitle:e.title,biographyOriginalSource:e.source,v220HumanProof:t}))cfg.v220HumanProof=t",
        "if(v23VerifiedHumanBox(e.source,{...cfg,pageTitle:e.title,biographyOriginalSource:e.source,v220HumanProof:t},box))cfg.v220HumanProof=t");
    source = replaceOnce(source, `for(const e of r.slots.values())if(Object.hasOwn(${portalAliases},e.value.trim()))n.push(${portalAliases}[e.value.trim()])`,
        `for(const e of r.slots.values()){const t=${binding}.v23PortalAlias(e.value.trim(),${portalAliases});if(t)n.push(t)}`);
    source = replaceOnce(source, `const t=n.value.trim();if(!Object.hasOwn(${portalAliases},t))continue;const r=${portalAliases}[t];if(!v2212PortalAvailable(e,cfg,r))continue;`,
        `const t=n.value.trim(),r=${binding}.v23PortalAlias(t,${portalAliases});if(!v23TitlePortalAlias(e,cfg,r))continue;`);
    source = replaceOnce(source, `return[...new Set(n)].filter(e=>Object.hasOwn(${portalTargets},e))}function v2212PortalAvailable`,
        `return[...new Set(n)].filter(e=>Object.hasOwn(${portalTargets},e)||${binding}.v23PortalAliasTarget(e))}function v2212PortalAvailable`);
    source = replaceOnce(source, "const t={source:e,sourceHash:typeof e==='string'?v24SyntaxHash(e):null,text:e,edits:[]};if(typeof e!=='string'||e.length>4194304||cfg.namespaceNumber!==0||cfg.sectionOnly||cfg.discussionPage||cfg.pageRedirect||cfg.pageDisambiguation||cfg.portals===false||cfg.endMatter===false||cfg.structuralRepairs===false",
        `const t={source:e,sourceHash:typeof e==='string'?v24SyntaxHash(e):null,text:e,edits:[]};if(typeof e!=='string'||e.length>4194304||cfg.namespaceNumber!==0&&!${binding}.v23DraftPortalScope(e,cfg)||cfg.sectionOnly||cfg.discussionPage||cfg.pageRedirect||cfg.pageDisambiguation||cfg.portals===false||cfg.endMatter===false||cfg.structuralRepairs===false`);
    source = replaceOnce(source, "if(!r||!Object.hasOwn(t,r[2].toLocaleLowerCase('pt')))continue;o.push({start:n.start+2+e.start+r[1].length,end:n.start+2+e.start+r[1].length+r[2].length,text:t[r[2].toLocaleLowerCase('pt')],ruleId:'v2215PortalAliases'})",
        `if(!r||cfg.endMatter===false||cfg.multilingual===false)continue;const target=${binding}.v23PortalAlias(r[2],t);if(!target)continue;o.push({start:n.start+2+e.start+r[1].length,end:n.start+2+e.start+r[1].length+r[2].length,text:target,ruleId:'v2215PortalAliases'})`);
    source = replaceOnce(source, "if(cfg.biographyPortal!==false)n.push('Biografias');n.push(...v2217BiographyCountries",
        "if(cfg.biographyPortal!==false&&v23TitlePortalAlias(e,cfg,'Biografias'))n.push('Biografias');n.push(...v2217BiographyCountries");
    source = replaceOnce(source, String.raw`/\b(?:governador|senador|deputad[oa]|prefeit[oa]|vereador|procurador-geral)\b/i.test(e.value)`,
        String.raw`!/\b(?:não|nunca|sem|not)\b/i.test(e.value)&&/\b(?:governadora?|senadora?|deputad[oa]|prefeit[oa]|vereadora?|procuradora?-geral)\b/i.test(e.value)`);
    source = replaceOnce(source, "function v211ProductionCountries(e){if(e.fields.some(",
        "function v211ProductionCountries(e){const production=e.fields.filter(f=>['país','pais'].includes(norm(f.key)));if(new Set(production.map(f=>f.key)).size!==production.length||production.length>1)return[];if(e.fields.some(");
    source = replaceOnce(source, 'function v219LatePortalPass(e,cfg={},t=()=>{},n=()=>{}){',
        'function v219LatePortalPass(e,cfg={},t=()=>{},n=()=>{}){if(cfg.automaticTopicPortals!==false&&v211PrincipalTopicBox(e,cfg)&&v23TopicContradiction(e))cfg={...cfg,automaticTopicPortals:false};');
    source = replaceOnce(source, "function v211TopicPortalCandidates(e,cfg={}){const t=v211PrincipalTopicBox(e,cfg);if(!t)return[];let n=[];",
        "function v211TopicPortalCandidates(e,cfg={}){const t=v211PrincipalTopicBox(e,cfg);if(!t||v23TopicContradiction(e))return[];let n=[];");
    source = replaceOnce(source, `const e=v211Field(t,['formato']);if(e.conflict||!${television}.has(e.value))return[];`,
        `const format=v211Field(t,['formato']),genre=v211Field(t,['gênero','género']);if(format.conflict||genre.conflict)return[];const e=${television}.has(format.value)?format:genre;if(!${television}.has(e.value))return[];`);
    return source;
}

module.exports = { patch, patchCore: patch, patchFactory };
