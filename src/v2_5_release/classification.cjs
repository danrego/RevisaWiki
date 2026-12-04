'use strict';

const assert = require('node:assert/strict');
const portalAliases = {
    'UE': 'União Europeia', 'Comboios': 'Trens', 'Xadrez': 'Enxadrismo',
    'Náutica': 'Náutico', 'Tênis': 'Ténis',
};
const categoryPins = {
    'Abugidas': 35151830, 'Passaportes': 35179820, 'Trens-unidades elétricos': 60593148,
    'Observatórios astronômicos do Arizona': 50449674, 'Formações geológicas do Brasil': 63331052,
    'Lagos da Bolívia': 37126388, 'Línguas da Tailândia': 34923693, 'Catedrais do Pará': 72432852,
    'Castelos da Inglaterra': 70332883, 'Bebidas alcoólicas do Brasil': 59081796,
    'Faculdades do estado de São Paulo': 66094003, 'Jornais de Santa Catarina': 66477736,
    'Ligas de basquetebol': 35195493, 'Óleo sobre tela': 62137069, 'Jogos eletrônicos de estratégia em tempo real': 47470802,
};

function v25KnownPortalIdentity(portal) {
    const key = String(portal).replaceAll('_', ' ').trim().replace(/[ \t]+/g, ' ').toLocaleLowerCase('pt');
    return v25PortalAliasIndex.get(key);
}

const portalIdentityHelpers = 'const v25PortalAliasIndex = new Map(' +
    JSON.stringify(Object.entries(portalAliases).flatMap(([alias, portal]) =>
        [[alias.toLocaleLowerCase('pt'), portal], [portal.toLocaleLowerCase('pt'), portal]])) + ');\n' +
    v25KnownPortalIdentity.toString() + '\n';

function replaceOnce(source, anchor, replacement) {
    const start = source.indexOf(anchor);
    assert(start >= 0 && source.indexOf(anchor, start + anchor.length) < 0,
        'Expected one classification anchor: ' + anchor.slice(0, 105));
    return source.slice(0, start) + replacement + source.slice(start + anchor.length);
}

function replaceFunction(source, name, next, replacement) {
    const start = source.indexOf('function ' + name + '(');
    const end = source.indexOf(next, start + 1);
    assert(start >= 0 && end > start, 'Incomplete classification function: ' + name);
    return source.slice(0, start) + replacement + '\n' + source.slice(end);
}

function v25CountryLink(target, label) {
    const key = v2217CountryKey(target);
    if (['congo', 'granada', 'georgia', 'portugália', 'portugalia', 'brasília', 'brasilia'].includes(key)) return null;
    const country = v2217CountryKnownTarget(target, false);
    if (!country) return null;
    const aliases = {
        'República Checa': 'Chéquia',
        'República Tcheca': 'Chéquia',
        'Irã': 'Irão',
        'Domínica': 'Dominica',
        'Estados Unidos da América': 'Estados Unidos',
        'Reino da Grã-Bretanha e Irlanda do Norte': 'Reino Unido',
    };
    if (key !== v2217CountryKey(country) && aliases[target.trim().replaceAll('_', ' ')] !== country) return null;
    if (label === undefined || v2217CountryKey(label) === key || v2217CountryKey(label) === v2217CountryKey(country)) return country;
    if (!label.trim() || /[\[\]{}<>\n]/.test(label)) return null;
    return v2217CountryKnownTarget(label, true) === country ||
        country === 'Estados Unidos' && /^(?:u\.?s\.?(?:a\.?)?|e\.?u\.?a\.?)$/i.test(label.trim()) ? country : null;
}

function patchCore(source, { complete } = {}) {
    const signature = 'function v2217CountryValues(e,t=false,n=false){';
    assert.equal(typeof complete, 'boolean', 'Identify the outer package');
    source = replaceOnce(source, signature, v25CountryLink.toString() + '\n' + signature);
    source = replaceOnce(source, 'for(const e of r.matchAll(/\\[\\[([^|\\]#]+)(?:\\|[^\\]]*)?\\]\\]/g)){const r=v2217CountryTarget(e[1],t,n);',
        'for(const e of r.matchAll(/\\[\\[([^|\\]#]+)(?:\\|([^\\]]*))?\\]\\]/g)){const r=v25CountryLink(e[1],e[2]);');
    source = replaceOnce(source, 'function v2217CountryTarget(e,t=true,n=t){const r=v2217CountryKey(e);',
        "function v2217CountryTarget(e,t=true,n=t){const r=v2217CountryKey(e);if(['congo','granada','georgia','portugália','portugalia','brasília','brasilia'].includes(r))return null;");
    source = replaceOnce(source, 'function portalIdentity(e){const t=norm(e);',
        portalIdentityHelpers + 'function portalIdentity(e){const identity=v25KnownPortalIdentity(e);if(identity)return norm(identity);const t=norm(e);');
    source = replaceOnce(source, "if(/^\\[\\[\\s*Categoria\\s*:/i.test(e))return'category';",
        "if(/^\\{\\{\\s*Mozilla\\s*\\}\\}$/i.test(e.trim()))return 'navbox';" +
        "if(/^\\{\\{\\s*esboço[-_ ]software\\s*\\}\\}$/i.test(e.trim()))return 'stub';" +
        "if(/^\\[\\[\\s*Categoria\\s*:/i.test(e))return'category';");
    return source;
}

function v25PortalOpening(source) {
    return source.slice(0, 1800)
        .replace(/^(?:[ \t\r\n]+|<!--[\s\S]*?-->|\[\[(?:ficheiro|imagem|file|image):[^\n]+?\]\](?=[ \t]*\r?\n))*/i, '');
}

function v25NamedOpening(opening, title) {
    const masked = V25_CLASSIFICATION_MASK(opening, V25_CLASSIFICATION_REFS(opening));
    const head = /^(?:[AO][ \t]+)?'''([^'{\[\]\n]+)'''([^\r\n]{0,480}?)[ \t]+(?:é|foi|são)[ \t]+(?:(?:um|uma|o|a|os|as)[ \t]+)?([^\r\n]+)/u.exec(masked);
    if (!head || v222InferenceTitle(head[1]) !== title.replace(/ \([^()]+\)$/u, '') &&
        v222InferenceTitle(head[1]) !== title || /<ref\b|[.!?][ \t]+[A-ZÁÉÍÓÚ]/iu.test(head[2])) return '';
    return head[3].replace(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/u, (_, target, label) => label || target)
        .replace(/^das universidades\b/iu, 'universidade');
}

function v25PortalOwnerDefinition(opening, title, box) {
    const definition = v25NamedOpening(opening, title);
    if (definition || !/^Info\/Museu(?:\/Wikidata)?$/iu.test(box.title)) return definition;
    const name = /^(?:[AO][ \t]+)?'''(Museu[^'\r\n]+)'''/u.exec(opening)?.[1];
    return name && (v222InferenceTitle(name) === title || v222InferenceTitle(name) === title.replace(/ \([^()]+\)$/u, '')) ?
        name + opening.slice(opening.indexOf(name) + name.length, 650) : '';
}

function v25ParanaMuseum(owner, source) {
    return /^Info\/Museu(?:\/Wikidata)?$/iu.test(owner.box.title) &&
        /\bCuritiba\s*,\s*capital (?:do estado )?do Paraná/iu.test(owner.definition.replace(/\[\[([^|\]#]+)\]\]/gu, '$1')) &&
        v222InferenceCategories(source).some(row => row.title === 'Museus de Curitiba');
}

function v25PortalCountryValues(value) {
    const countries = /^\s*\{\{[^{}\n]+\}\}\s*$/.test(value) ? v24MilitaryCountry(value) : vt(value, true, true);
    return countries.map(country => country === 'Irã' ? 'Irão' : country);
}

function v25PortalCountryMatches(country, owner, source) {
    const fields = owner.box.fields.filter(field => /^(?:país|pais|country|sede_país)$/.test(field.key) && field.value.trim());
    if (fields.length > 1) return false;
    const explicitCountry = fields.length ? v25PortalCountryValues(fields[0].value) : [];
    if (fields.length && (explicitCountry.length !== 1 || explicitCountry[0] !== country)) return false;
    // Only a predicate about the subject establishes location. A citation,
    // area of study, represented country, or exchange agreement does not.
    const definition = v222InferenceView(owner.definition)
        .replace(/^universidade mais prestigiadas(?=[ \t])/iu, 'universidade');
    const own = /^(?:universidade|museu|s[ií]tio arqueol[oó]gico|munic[ií]pio|cidade|estado|localidade|prov[ií]ncia|distrito|concelho)(?:[ \t]+(?:p[uú]blic[oa]|privad[oa]|federal|estadual|municipal|nacional|arqueol[oó]gic[oa]|hist[oó]ric[oa])){0,3}(?:[ \t]*,[ \t]*|[ \t]+)(?:(?:que se (?:situa|localiza)|(?:situad[oa]|localizad[oa]|sediad[oa])(?:[ \t]+atualmente)?)[ \t]+)?(?:em|n[ao]s?|d[ao]s?)[ \t]+(\[\[[^|\]#]+(?:\|[^\]]+)?\]\])(?:[ \t]+(?:,|em)?[ \t]*(\[\[[^|\]#]+(?:\|[^\]]+)?\]\])|[ \t]*,[ \t]*(\[\[[^|\]#]+(?:\|[^\]]+)?\]\]))?/iu.exec(definition);
    if (own) {
        const countries = v25PortalCountryValues([own[1], own[2] || own[3]].filter(Boolean).join(','));
        if (countries.length) return countries.length === 1 && countries[0] === country;
    }
    if (/\b(?:fora d[aeo]|exceto|n[aã]o (?:fic[aa]|se situa|se localiza|[eé]))\b/iu.test(definition)) return false;
    if (explicitCountry.length) return true;
    const adjective = /^(?:universidade|museu|cidade|município|província|estado)[ \t]+(brasileir[oa]|finland[eê]s[a]?|suec[oa]|suíç[oa]|chines[ae]?|indonési[oa])\b/iu.exec(
        definition.replace(/\[\[([^|\]#]+)\]\]/gu, '$1'))?.[1];
    if (adjective) return v25PortalCountryValues(adjective)[0] === country;
    const categories = v222InferenceCategories(source)
        .map(row => /^(?:Universidades|Aeroportos|Museus(?: de (?:arte|história|ciências?))?|Sítios arqueológicos|Municípios|Cidades|Estados|Províncias|Localidades|Distritos) (?:da|do|de|dos|das) (.+)$/u.exec(row.title)?.[1])
        .filter(Boolean)
        .flatMap(v25PortalCountryValues);
    return new Set(categories).size === 1 && categories[0] === country;
}

function v25PortalEntityValues(entity, property) {
    const claims = v222CategoryProducerValues(entity, property);
    if (!claims) return [];
    if (property !== 'P31') return claims.rows.some(row => Object.keys(row.qualifiers || {}).length) ? [] : claims.values;
    const plain = new Set(claims.rows.filter(row => !Object.keys(row.qualifiers || {}).length)
        .map(row => row.mainsnak.datavalue.value.id));
    for (const row of claims.rows) {
        const keys = Object.keys(row.qualifiers || {});
        if (keys.length && (!plain.has(row.mainsnak.datavalue.value.id) || keys.some(key => key !== 'P580'))) return [];
    }
    return [...plain];
}

function v25CategoryScientificAnchor(source, anchor, contract) {
    if (anchor.role !== 'definition-class' || anchor.topicTitle !== contract.topicTitle ||
        !v222InferenceActiveAnchor(source, anchor, contract.topicTitle) || !v222InferenceTop(source, anchor.start)) return false;
    const view = v222InferenceView(source);
    const heading = view.search(/^==/m);
    if (heading >= 0 && anchor.start >= heading) return false;
    const definition = /^'{3}[^'\n]+'{3}[ \t]*(?:\([^\n]*?\)[ \t]*)?(?:é|foi|são)[ \t]+(?:(?:um|uma|o|a|os|as)[ \t]+)?\[\[([^|\]#]+)(?:\|([^\]]*))?\]\]/u.exec(anchor.text);
    if (!definition || v222InferenceTitle(definition[1]) !== v222InferenceTitle(contract.topicTitle) ||
        definition[2] !== undefined && v222InferenceTitle(definition[2]).toLowerCase() !== v222InferenceTitle(contract.topicTitle).toLowerCase()) return false;
    if (/\b(?:não|possivelmente|provavelmente|supostamente|hipoteticamente|talvez|personagem|fictíci[oa])\b/iu.test(v222InferenceView(anchor.text))) return false;
    const prefix = view.slice(0, anchor.start);
    const templates = V25_CLASSIFICATION_TEMPLATES(prefix).nodes.filter(node => node.depth === 0);
    return !V25_CLASSIFICATION_MASK(prefix, templates).replace(/^[ \t]*\[\[(?:ficheiro|imagem|file|image):[^\n]+\]\][ \t]*$/gim, '').trim();
}

function v25CategoryPreview(cfg, reply) {
    const parse = reply?.parse;
    if (!parse || v222InferenceTitle(parse.title) !== v222InferenceTitle(cfg.pageTitle) ||
        !Array.isArray(parse.categories) || parse.parsewarnings !== undefined && !Array.isArray(parse.parsewarnings) ||
        (parse.parsewarnings || []).length ||
        parse.warnings && Object.keys(parse.warnings).length ||
        parse.categories.some(row => typeof row?.category !== 'string')) return null;
    return parse.categories.map(row => ({ ...row, title: v222InferenceTitle(row.category) }));
}

function v25CategoryNativeRisk(source) {
    const view = v222InferenceView(source);
    // A nonliteral category can be emitted by a parser function or a template.
    // If the source has only literal memberships, leave the existing repair path fast.
    return /\{\{|<includeonly\b/i.test(view);
}

function v25InstitutionCategoryPortal(candidate, source, cfg, top) {
    if (!['native-institution-category-theme', 'native-institution-category-country',
        'native-direct-subject-category', 'native-direct-country-category'].includes(candidate.kind)) return true;
    const lead = v222InferenceOpening(source);
    const expected = /^(?:Universidades|Educação)/u.test(candidate.owner) ? /^(?:universidade|instituiç[aã]o de ensino superior|faculdade)\b/iu :
        /^Museus/u.test(candidate.owner) ? /^museu\b/iu : /^Aeroportos/u.test(candidate.owner) ? /^(?:aeroporto|aer[oó]dromo)\b/iu : /^economia\b/iu;
    const leadDefinition = /^(?:é|foi|era|são)[ \t]+(?:(?:um|uma|o|a|os|as)[ \t]+)?(.+)/iu.exec(lead)?.[1] || '';
    if (leadDefinition && /^(?:filme|romance|aplicativ[oa]|software|satélite|livro|jogo|série|personagem|empresa|organização)\b/iu.test(leadDefinition)) return false;
    const rawBoxes = top.map(node => ({ node, box: v2221InfoboxRead(source.slice(node.start, node.end)) }))
        .filter(({ box }) => /^(?:Info(?:\/|$)|Infobox(?:[\s/]|$))/.test(box?.title || ''));
    if (rawBoxes.length > 1) return false;
    const box = rawBoxes[0]?.box;
    const entity = /^(?:Universidades|Aeroportos|Museus)/u.test(candidate.owner);
    const typed = box && (/^(?:Universidades|Educação)/u.test(candidate.owner) ? /^Info\/Universidade(?:\/Wikidata)?$/u.test(box.title) :
        /^Museus/u.test(candidate.owner) ? /^Info\/Museu(?:\/Wikidata)?$/u.test(box.title) :
        /^Aeroportos/u.test(candidate.owner) ? /^Info\/Aeroporto(?:2|\/Wikidata)?$/u.test(box.title) : false);
    // These two exact thematic memberships are already established proofs.
    // An unrelated definition above still rejects them, as does contrary geography.
    if (!box && !entity && candidate.kind.startsWith('native-direct-')) {
        if (candidate.kind === 'native-direct-subject-category') return true;
        if (/\b(?:fora d[aeo]|exceto|n[aã]o (?:fic[aa]|se situa|se localiza|[eé]))\b/iu.test(leadDefinition)) return false;
        const location = /\b(?:situad[oa]|sediad[oa]|localizad[oa])[ \t]+(?:em|n[ao])[ \t]+([^,.!?;]+)/iu.exec(leadDefinition)?.[1];
        const countries = location ? v25PortalCountryValues(location) : [];
        return countries.length === 0 || countries.length === 1 && countries[0] === candidate.portal;
    }
    const definition = rawBoxes[0] && v25PortalOpening(source.slice(rawBoxes[0].node.end))
        .replace(/^(?:[AO][ \t]+)?'''[^'\r\n]+'''[ \t]+(?:é|foi|era|são)[ \t]+(?:(?:um|uma|o|a|os|as)[ \t]+)?/iu, '');
    const subject = expected.test(leadDefinition) || definition && expected.test(definition);
    if (!subject && !typed || box && entity && !typed) return false;
    if (candidate.kind.endsWith('-theme') || candidate.kind === 'native-direct-subject-category') return true;
    if (!box) return subject && v25PortalCountryMatches(candidate.portal, { box: { fields: [] }, definition: leadDefinition }, '') ||
        candidate.owner === 'Economia da China' && subject && /\bda China\b/iu.test(cfg.pageTitle || '');
    return v25PortalCountryMatches(candidate.portal, { box, definition: definition || leadDefinition }, source);
}

function v25ThemeContracts() {
    // The second and third columns are independent structural and topical evidence.
    // The last column is used where the same box and category admit near misses.
    return [
        ['Música', /^(?:Info\/(?:Hino|Discografia|Canção|Gravadora|Selo musical|Álbum))$/iu, /^(?:Hinos|Discografias|Canções|Gravadoras|Selos musicais|Álbuns)(?: |$)/iu],
        ['Música erudita', /^Info\/(?:Composição musical|Obra musical)$/iu, /^(?:Composições de música erudita|Música erudita|Sinfonias|Sonatas|Concertos)(?: |$)/iu],
        ['Linguística', /^(?:Info\/Língua|Infobox language)$/iu, /^Línguas(?: |$)/iu],
        ['Relações internacionais', /^Info\/Missão diplomática$/iu, /^(?:Missões diplomáticas|Embaixadas)(?: |$)/iu],
        ['Energia', /^Info\/(?:Barragem|Usina hidrelétrica)$/iu, /^Usinas hidrelétricas(?: |$)/iu, /\b(?:usina hidrelétrica|central hidroelétrica|geração (?:de )?energia|gerador(?:es)? elétric[oa]s?)\b/iu],
        ['Trens', /^Info\/(?:Estação|Estação ferroviária|Ferrovia|Linha ferroviária|Locomotiva|Trem|Comboio|Ponte|Túnel)$/iu, /^(?:Estações ferroviárias|Estações do metrô|Estações do Metro|Linhas ferroviárias|Locomotivas|Trens-unidades|Comboios|Túneis ferroviários|Pontes ferroviárias)(?: |$)/iu],
        ['Náutico', /^Info\/Farol$/iu, /^Far[oó]is(?: |$)/iu],
        ['Tornados', /^Info\/Evento meteorológico$/iu, /^Tornados(?: |$)/iu],
        ['Ciclones tropicais', /^Info\/Evento meteorológico$/iu, /^(?:Ciclones tropicais|Furacões|Tufões|Tempestades tropicais)(?: |$)/iu],
        ['Enxadrismo', /^Info\/(?:Enxadrista|Xadrezista)$/iu, /^(?:Enxadristas|Xadrezistas|Grandes mestres de xadrez)(?: |$)/iu],
        ['Ténis', /^Info\/Torneio de t[êé]nis$/iu, /^(?:Circuito ATP|Torneios de t[êé]nis)(?: |$)/iu],
        ['Basquetebol', /^Info\/(?:Liga esportiva|Liga de basquete|Liga de basquetebol)$/iu, /^Ligas de basquetebol(?: |$)/iu],
        ['Aviação', /^Info\/Aeronave$/iu, /^(?:Aeronaves|Aviões|Helicópteros)(?: |$)/iu],
        ['Jogos eletrônicos', /^Info\/Equi(?:pe|pa) de (?:esporte|desporto) eletr[ôó]nico$/iu, /^Equi(?:pes|pas) de (?:esportes|desportos) eletr[ôó]nicos(?: |$)/iu],
        ['Arte', /^Info\/Obra de arte$/iu, /^(?:Pinturas|Esculturas)(?: |$)/iu],
        ['Teatro', /^Info\/(?:Musical|Peça de teatro)$/iu, /^(?:Musicais|Peças de teatro)(?: |$)/iu],
        ['Astronomia', /^Info\/(?:Estrela|Galáxia|Aster[oó]ide|Objeto astronômico|Corpo celeste)(?:\/.*)?$/iu, /^(?:Estrelas|Galáxias|Asteroides|Objetos astronômicos)(?: |$)/iu],
        ['Animangá', /^(?:(?:Info\/|Infobox ))?Animangá(?:\/Cabeçalho)?$/iu, /^(?:Animes|Mangás|Séries de anim[eê]|Séries de mang[áa])(?: |$)/iu],
        ['Bebidas', /^Info\/Bebida$/iu, /^(?:Bebidas|Coquetéis|Cocktails|Cervejas|Licores)(?: |$)/iu],
        ['Ciclismo', /^Info\/Ciclista$/iu, /^Ciclistas(?: |$)/iu],
        ['Exploração espacial', /^Info\/(?:Astronauta|Satélite|Nave espacial|Veículo espacial|Missão espacial|Sonda espacial)$/iu,
            /^(?:Satélites artificiais|Satélites dos Estados Unidos|Sondas espaciais|Astronautas|Cosmonautas|Missões espaciais|Programa espacial)(?: |$)/iu],
    ];
}

function v25SubjectPortalCandidates(source, cfg, top) {
    if (/^(?:lista|listas|anexo)(?:[ _:]|$)/i.test(cfg.pageTitle || '') || !/\[\[\s*(?:Categoria|Category)\s*:/i.test(source)) return [];
    const boxes = top.map(node => ({ node, box: v2221InfoboxRead(source.slice(node.start, node.end)) }))
        .filter(({ box }) => /^(?:Info\/|Infobox |Animangá(?:\/|$))/iu.test(box?.title || '') &&
            !/^Info\/Evento meteorológico\//iu.test(box.title) &&
            !/^(?:(?:Info\/|Infobox ))?Animangá\/(?!Cabeçalho$)/iu.test(box.title));
    if (boxes.length !== 1) return [];
    const { node, box } = boxes[0];
    const themeRows = v25ThemeRows.filter(row => row[1].test(box.title));
    const locality = /^Info\/(?:Assentamento(?:\/(?:Wikidata|Turquia))?|Localidade dos Estados Unidos)$/iu.test(box.title);
    if (!themeRows.length && !locality) return [];
    if (!v222InferenceTop(source, node.start)) return [];
    const categories = v222InferenceCategories(source);
    if (!categories.length) return [];
    const opening = v222InferenceOpening(source);
    const result = [];
    for (const [portal, , category, corroboration] of themeRows) {
        if (!categories.some(row => category.test(row.title))) continue;
        if (portal === 'Energia' && /\b(?:bombeamento|elevat[oó]ria)\b/iu.test(opening) &&
            !/\b(?:usina hidrelétrica|central hidroelétrica)\b/iu.test(opening)) continue;
        if (corroboration && !corroboration.test(opening) && !corroboration.test(v222InferenceView(source.slice(node.end, node.end + 400))) &&
            !box.fields.some(field => /^(?:nome|tipo|título)$/.test(field.key) && corroboration.test(v222InferenceView(field.value)))) continue;
        if (portal === 'Teatro' && /^(?:é|foi)[ \t]+(?:(?:uma|a)[ \t]+)?(?:canção|faixa|filme)\b/iu.test(opening)) continue;
        if (portal === 'Animangá' && /^(?:é|foi)[ \t]+(?:(?:um|uma)[ \t]+)?(?:jogo|grupo musical|personagem)\b/iu.test(opening)) continue;
        if (portal === 'Trens' && /\bestação(?: de)? rádio\b/iu.test(opening)) continue;
        if (portal === 'Música' && v25HasMusicPortal(source)) continue;
        if (portal === 'Astronomia' && /\{\{\s*Portal3?\s*\|[^{}\n]*\bSistema Solar\b/i.test(source)) continue;
        result.push({ portal, kind: 'v25-typed-category-theme', owner: box.title });
    }
    if (locality) {
        const countryFields = box.fields.filter(field => /^(?:país|pais|country)$/.test(field.key) && field.value.trim());
        const stateFields = box.fields.filter(field => /^(?:estado|state)$/.test(field.key) && field.value.trim());
        const ownCountries = countryFields.flatMap(field => v25PortalCountryValues(field.value));
        const place = /^(?:é|foi)[ \t]+(?:(?:um|uma)[ \t]+)?(?:pequen[oa][ \t]+)?(?:cidade|munic[ií]pio|localidade|povoaç[aã]o|comuna|distrito|província)\b/iu.test(opening) ||
            /^(?:cidade|munic[ií]pio|localidade|povoaç[aã]o|comuna|distrito|província)\b/iu.test(v25NamedOpening(v25PortalOpening(source.slice(node.end)), v222InferenceTitle(cfg.pageTitle)));
        if (place && (ownCountries.length === 1 && ownCountries[0] === 'Turquia' || !countryFields.length && box.title === 'Info/Assentamento/Turquia') &&
            categories.some(row => /^(?:Cidades|Localidades|Municípios|Distritos|Províncias) da Turquia(?: |$)/u.test(row.title))) {
            result.push({ portal: 'Turquia', kind: 'v25-typed-country', owner: box.title });
        }
        const usa = box.title === 'Info/Localidade dos Estados Unidos' || ownCountries.length === 1 && ownCountries[0] === 'Estados Unidos';
        if (place && usa && stateFields.length === 1 && categories.some(row => /^(?:Cidades|Vilas|Localidades) (?:de|da|do) /u.test(row.title))) {
            result.push({ portal: 'Estados Unidos', kind: 'v25-typed-country', owner: box.title });
            if (/^(?:\[\[)?Texas(?:\]\])?$/u.test(stateFields[0].value.trim()) &&
                categories.some(row => /^(?:Cidades|Vilas|Localidades) do Texas$/u.test(row.title))) {
                result.push({ portal: 'Texas', kind: 'v25-typed-region', owner: box.title });
            }
        }
    }
    return result;
}

function v25HasMusicPortal(source) {
    return [...source.matchAll(/\{\{\s*Portal(?:2|3)?\s*\|([^{}\n]*)\}\}/gi)]
        .some(call => call[1].split('|').some(value => /^(?:Música(?: pop| erudita)?|Rock|Heavy metal|Hip hop|Jazz)$/iu.test(value.trim())));
}

function v25MaintenanceCategory(title) {
    return /^!CS1 [\p{L}\p{M} -]{2,35}-fontes em língua \([a-z]{2,8}(?:-[a-z]{2,8})?\)$/iu.test(title) ||
        /^(?:!Páginas que utilizam a extensão Kartographer|!Páginas que usam hiperligações mágicas ISBN|Info\/Mapa interativo sem ID OSM no Wikidata)$/u.test(title);
}

function v25CategoryState(source, cfg, rows) {
    const thematicCategories = [], nonThematicCategories = [];
    for (const row of rows) {
        if (typeof row?.category !== 'string') return null;
        const title = v222InferenceTitle(row.category);
        if (!title) return null;
        if (row.hidden === true && (v24CategoryHiddenTitle(title) || v25MaintenanceCategory(title)) ||
            v231CategoryBannerTracker(row) && v231CategoryBannerEdits(source, cfg).length) {
            nonThematicCategories.push(title);
        } else if (row.hidden === true) {
            // Its editorial function has not been verified.
            return null;
        } else if (row.missing !== undefined && row.missing !== false || title.startsWith('!')) {
            return null;
        } else {
            thematicCategories.push(title);
        }
    }
    return { thematicCategories, nonThematicCategories };
}

async function v25CategoryCoverage(cfg, api, sourceHash, current, targets) {
    const direct = new Set(current.map(title => 'Categoria:' + title));
    const remaining = targets.filter(title => !direct.has(title));
    if (!remaining.length || !direct.size) return direct;
    if (direct.size > 40 || remaining.length > 20) return null;
    const data = await v222CategoryProducerRead('ptwiki', {
        action: 'query', titles: [...direct].join('|'), prop: 'categories', clcategories: remaining.join('|'), cllimit: 'max',
    }, api, sourceHash);
    if (data?.continue || !Array.isArray(data?.query?.pages)) return null;
    for (const title of [...direct]) {
        // Existing red, hidden and ambiguous pages are not valid topical coverage.
        const page = v222CategoryProducerPage(data.query, title, 14);
        if (!page || page.title !== title || page.redirect || page.categories !== undefined && !Array.isArray(page.categories)) return null;
        for (const parent of page.categories || []) {
            if (parent.ns !== 14 || typeof parent.title !== 'string') return null;
            if (remaining.includes(parent.title)) direct.add(parent.title);
        }
    }
    return direct;
}

function v25CategoryFacts() {
    // Explicit definitions, suitable structural context and relevant sourced
    // statements. More specific or equivalent native membership is checked later.
    return [
        ['Passaportes', /^Info\/(?:Passaporte|Documento)$/iu, /\bpassaporte (?:emitido|para|da|do)\b/iu, null],
        ['Trens-unidades elétricos', /^Info\/(?:Trem|Comboio)$/iu, /\b(?:automotora|unidade|trem|comboio)[^.!?\r\n]{0,100}\bel[eé]tric[oa]\b/iu, /\b(?:caten[áa]ria|pant[oó]grafo|captaç[aã]o|1[ .]?500 V)\b/iu],
        ['Observatórios astronômicos do Arizona', /^Info\/Observatório$/iu, /\bobservat[oó]rio\b[^.!?\r\n]{0,180}\bArizona\b/iu, /\bArizona\b/iu],
        ['Formações geológicas do Brasil', /^Info\/Unidade geológica$/iu, /\bformaç[aã]o geol[oó]gica\b[^.!?\r\n]{0,180}\b(?:Brasil|Minas Gerais)\b/iu, /\bformaç[aã]o geol[oó]gica\b/iu],
        ['Lagos da Bolívia', /^Info\/(?:Corpo de água|Lago)$/iu, /\b(?:lago|lagoa)(?: natural)?\b[^.!?\r\n]{0,140}\b(?:Bolívia|bolivian[oa])\b/iu, /\b(?:Bolívia|bolivian[oa])\b/iu],
        ['Línguas da Tailândia', /^Info\/Língua$/iu, /\b(?:língua|idioma) (?:oficial|naciona[li])\b[^.!?\r\n]{0,80}\bTailândia\b/iu, /\bTailândia\b/iu],
        ['Catedrais do Pará', /^Info\/(?:Edifício|Igreja)$/iu, /\b(?:catedral|sé episcopal)\b[^.!?\r\n]{0,200}\bPará\b/iu, /\bcatedral\b/iu],
        ['Castelos da Inglaterra', /^Info\/(?:Castelo|Edifício)$/iu, /\bcastelo\b[^.!?\r\n]{0,160}\bInglaterra\b/iu, /\b(?:Inglaterra|Essex)\b/iu],
        ['Bebidas alcoólicas do Brasil', /^Info\/Bebida$/iu, /\b(?:bebida alco[oó]lica|coquetel alco[oó]lico)\b[^.!?\r\n]{0,130}\b(?:Brasil|brasileir[oa])\b/iu, /\b(?:Brasil|brasileir[oa])\b/iu],
        ['Faculdades do estado de São Paulo', /^Info\/Universidade$/iu, /\b(?:é|são) (?:uma |as )?faculdades?\b[^.!?\r\n]{0,150}\bS[aã]o Paulo\b/iu, /\bS[aã]o Paulo\b/iu],
        ['Jornais de Santa Catarina', /^Info\/Jornal$/iu, /\b(?:é|foi) (?:um |o )?jornal\b[^.!?\r\n]{0,130}\bSanta Catarina\b/iu, /\bSanta Catarina\b/iu],
        ['Ligas de basquetebol', /^Info\/Liga esportiva$/iu, /\b(?:é|foi) (?:uma |a )?liga\b[^.!?\r\n]{0,100}\bbasquet(?:e|ebol)\b/iu, /\bbasquet(?:e|ebol)\b/iu],
        ['Óleo sobre tela', /^Info\/Obra de arte$/iu, /\bpintura\b[^.!?\r\n]{0,130}\b[oó]leo sobre tela\b/iu, /\b[oó]leo sobre tela\b/iu],
        ['Jogos eletrônicos de estratégia em tempo real', /^Info\/(?:Jogo eletrônico|Jogo eletrónico|Videojogo)$/iu,
            /\b(?:jogo eletrônico|jogo eletrónico|videojogo|jogo de computador)\b[^.!?\r\n]{0,110}\bestrat[ée]gia em tempo real\b/iu, /\bestrat[ée]gia em tempo real\b/iu],
    ];
}

function v25CategoryEditionYear(opening, box) {
    const result = [];
    const formats = [
        [/^Info\/Álbum$/iu, ['lançado', 'lancamento', 'lançamento', 'data de lançamento'], /\b(?:álbum|disco)\b[^.!?\r\n]{0,150}\b(?:foi )?lançad[oa]\b/iu, 'Álbuns de'],
        [/^Info\/(?:Jogo eletrônico|Jogo eletrónico|Videojogo)$/iu, ['lançamento', 'lancamento', 'data de lançamento'], /\b(?:jogo eletrônico|jogo eletrónico|videojogo)\b[^.!?\r\n]{0,150}\b(?:foi )?lançad[oa]\b/iu, 'Jogos eletrônicos de'],
        [/^Info\/Filme$/iu, ['lançamento', 'lancamento', 'data de lançamento', 'ano'], /\bfilme\b[^.!?\r\n]{0,150}\b(?:foi )?(?:lançado|estreou)\b/iu, 'Filmes de'],
        [/^Info\/Obra de arte$/iu, ['ano', 'data'], /\bpintura\b[^.!?\r\n]{0,150}\b(?:pintad[oa]|concluíd[oa]|executad[oa])\b/iu, 'Pinturas de'],
        [/^Info\/Musical$/iu, ['estreia', 'ano', 'data'], /\bmusical\b[^.!?\r\n]{0,150}\b(?:estreou|primeir[ao] (?:apresentaç[aã]o|montagem))\b/iu, 'Musicais de'],
    ];
    const years = text => [...new Set(text.match(/\b(?:1[0-9]{3}|20[0-9]{2})\b/g) || [])];
    if (/\b(?:beta|acesso antecipado|prévia|relançament[oa]|relançad[oa]|remasterizad[oa]|remontagem|restauro|adquirid[oa]|compatibilidade|cancelad[oa]|previst[oa])\b/iu.test(opening)) return result;
    for (const [family, fields, verb, label] of formats) {
        if (!family.test(box.title)) continue;
        const data = box.fields.filter(field => fields.includes(field.key) && field.value.trim());
        if (data.length !== 1 || !verb.test(opening)) continue;
        const dates = years(v222InferenceView(data[0].value));
        const leadDates = years(opening);
        if (dates.length === 1 && leadDates.length === 1 && leadDates[0] === dates[0]) result.push(label + ' ' + dates[0]);
    }
    return result;
}

function v25CategoryPrimaryArticle(definition, name) {
    const view = v222InferenceView(definition);
    return [...view.matchAll(/^\{\{\s*(?:Categoria com artigo|Artigo principal|Cat main)\s*\|\s*(?:\[\[([^|#\]\n]+)\]\]|([^{}\[\]\n|]+?))\s*(?:\|\s*extra\s*=\s*)?\}\}/gim)]
        .map(match => v222InferenceTitle(match[1] || match[2])).filter(Boolean).join('|') === name;
}

function v25DefinesAbugida(definition, box) {
    return /^Info\/(?:Sistema de escrita|Escrita)$/iu.test(box.title) &&
        /^(?:(?:escrita|sistema de escrita)[ \t]+(?:do tipo[ \t]+)?)?abugida\b/iu.test(definition);
}

function v25ForeignCategoryRows(source, box, definition) {
    const view = v222InferenceView(source), result = [];
    for (const row of view.matchAll(/^\s*\[\[((?:Category|Catégorie|Kategorie|Categoría))\s*:\s*([^\[\]{}<>|\r\n]+)(\|[^\[\]{}<>\r\n]*)?\]\][ \t]*$/gim)) {
        const left = row.index + row[0].indexOf('[['), right = row.index + row[0].lastIndexOf(']]') + 2;
        if (!v222InferenceTop(source, left)) continue;
        const foreign = v222InferenceTitle(row[2]);
        const prefix = row[1].toLowerCase();
        const abugida = v25DefinesAbugida(definition, box);
        const thai = /^Info\/Língua$/iu.test(box.title) && /\b(?:língua|idioma) (?:oficial|naciona[li])\b[^.!?\r\n]{0,80}\bTailândia\b/iu.test(definition);
        let title = null;
        if (abugida && { category: 'Abugida writing systems', 'catégorie': 'Alphasyllabaire',
            kategorie: 'Abugida' }[prefix] === foreign) title = 'Abugidas';
        if (thai && prefix === 'categoría' && foreign === 'Lenguas de Tailandia') title = 'Línguas da Tailândia';
        if (title) result.push({ title, route: 'translation', sort: row[3] || '', foreign, start: left, end: right });
    }
    return result.filter(row => result.filter(other => other.title === row.title).length === 1);
}

function v25CategoryDateParts(raw) {
    const normalized = v222InferenceView(raw).replace(/\[\[([^|\]#]+)(?:\|([^\]]+))?\]\]/gu, (_, title, label) => label || title);
    const date = /\b(?:(?:[1-9]|[12]\d|3[01]) de (?:janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de ([1-9]\d{3})|([1-9]\d{3})-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))\b/giu;
    return [...normalized.matchAll(date)].map(match => match[1] || match[2]);
}

function v25BirthplaceLead(source, cfg, principal) {
    if (!principal || !V25_CLASSIFICATION_PERSON(principal)) return null;
    const end = Math.min(source.length, principal.node.end + 1800);
    const after = source.slice(principal.node.end, end);
    const opening = v25PortalOpening(after);
    const head = /^(?:[AO][ \t]+)?'''([^'\r\n]+)'''[ \t]*\([ \t]*\[\[([^|\]#]+)(?:\|([^\]]+))?\]\][ \t]*,[ \t]*([^\r\n]{1,130})\)/u.exec(opening);
    if (!head || v222InferenceTitle(head[1]) !== v222InferenceTitle(cfg.pageTitle) ||
        head[3] !== undefined && v222InferenceTitle(head[3]) !== v222InferenceTitle(head[2]) ||
        !v25CategoryDateParts(head[4]).length || /\?|(?:cerca de|circa|aproximadamente|possivelmente)/iu.test(head[4])) return null;
    const city = v222InferenceTitle(head[2]);
    const placeFields = principal.fields.filter(field =>
        /^(?:local_nascimento|nascimento_local|local de nascimento|local_nasc|localnasc|nascimento_cidade|cidadenatal|birth_place)$/iu.test(field.key) &&
        field.value.trim());
    if (placeFields.length > 1 || placeFields.length && !v222InferenceHasLink(placeFields[0].value, city)) return null;
    const start = principal.node.end + after.length - opening.length;
    const text = source.slice(start, end).split(/\r?\n[ \t]*\r?\n|\r?\n==/, 1)[0];
    const referenceUrls = [...v222InferenceReferenceUrls(text, source)];
    return referenceUrls.length ? { start, end: start + text.length, text, role: 'birthplace-lead', topicTitle: city, referenceUrls } : null;
}

function v25BirthplaceLeadValid(source, anchor, contract, cfg) {
    const prior = v25BirthplaceLead(source, cfg, V25_CLASSIFICATION_PRINCIPAL(source, cfg));
    return !!prior && anchor.start === prior.start && anchor.end === prior.end && anchor.text === prior.text &&
        prior.topicTitle === v222InferenceTitle(contract.topicTitle) &&
        anchor.referenceUrls.every(url => prior.referenceUrls.includes(url));
}

function v25CategoryBirthDeath(source, cfg, opening, box) {
    if (!V25_CLASSIFICATION_PERSON(V25_CLASSIFICATION_PRINCIPAL(source, cfg))) return [];
    const head = /^(?:[AO][ \t]+)?'''[^'\r\n]+'''[ \t]*\(([^\r\n]{1,260})\)/u.exec(opening);
    if (!head || /\?|(?:cerca de|circa|aproximadamente|possivelmente)/iu.test(head[1])) return [];
    const leadYears = v25CategoryDateParts(head[1]);
    const institutional = /^Info\/Enxadrista$/iu.test(box.title) &&
        box.fields.find(field => /^fideid$/iu.test(field.key) && /^\d{4,12}$/.test(field.value.trim()));
    const confirmsProfile = institutional &&
        new RegExp('https://ratings\\.fide\\.com/profile/' + institutional.value.trim() + '(?:/top)?(?:[\\s|}<]|$)', 'i').test(source);
    const fact = [];
    for (const [label, index, keys] of [
        ['Nascidos em', 0, /^(?:data_nascimento|data de nascimento|datadenascimento|nascimento|birth_date)$/iu],
        ['Mortos em', 1, /^(?:data_morte|data de morte|data de falecimento|datamorte|falecimento|morte|death_date)$/iu],
    ]) {
        const fields = box.fields.filter(field => keys.test(field.key) && field.value.trim());
        if (fields.length !== 1) continue;
        const years = v25CategoryDateParts(fields[0].value);
        if (years.length !== 1 || years[0] !== leadYears[index] ||
            !confirmsProfile && !v222InferenceReferenceUrls(fields[0].value, source).size) continue;
        fact.push(label + ' ' + years[0]);
    }
    return fact;
}

function v25CategoryOwnWorkMatches(definition, box) {
    const families = [
        [/^(?:filme|curta-metragem|longa-metragem|documentário)\b/iu, /^Info\/Filme$/iu],
        [/^(?:livro|romance|conto|poema)\b/iu, /^Info\/(?:Livro|Poema)$/iu],
        [/^(?:aplicativo|programa de computador|software)\b/iu, /^Info\/Software$/iu],
        [/^(?:jogo eletrônico|jogo eletrónico|videojogo|jogo de computador)\b/iu, /^Info\/(?:Jogo eletrônico|Jogo eletrónico|Videojogo)$/iu],
        [/^(?:série de televisão|série televisiva|telenovela)\b/iu, /^Info\/Televisão$/iu],
        [/^(?:canção|álbum)\b/iu, /^Info\/(?:Canção|Álbum)$/iu],
    ];
    const work = families.find(([name]) => name.test(definition));
    return !work || work[1].test(box.title);
}

function v25CategoryLocalCandidates(source, cfg) {
    if (!v222InferenceScope(source, cfg) || cfg.categories === false || cfg.endMatter === false || !cfg.pageTitle ||
        /^(?:Lista|Anexo|Cronologia)(?:[ _:]|$)/i.test(cfg.pageTitle || '') ||
        !/\{\{\s*Info\s*\//i.test(source) || !/<ref\b|Info\/Evento histórico/i.test(source)) return [];
    const result = new Map();
    const sourceTitle = v222InferenceTitle(cfg.pageTitle);
    const present = new Set(v222InferenceCategories(source).map(row => row.title));
    const active = v222InferenceView(source);
    const heading = active.search(/^==/m);
    const lead = active.slice(0, Math.min(heading < 0 ? active.length : heading, 18500));
    const boxes = V25_CLASSIFICATION_TEMPLATES(lead).nodes.filter(node => node.depth === 0 &&
        v222InferenceTop(source, node.start)).map(node => ({ node, box: v2221InfoboxRead(source.slice(node.start, node.end)) }))
        .filter(({ box }) => /^(?:Info\/|Infobox |Animangá(?:\/|$))/iu.test(box?.title || ''));
    if (boxes.length !== 1) return [];
    const { node, box } = boxes[0];
    const opening = v222InferenceOpening(source);
    if (!opening || /\b(?:fictíci[oa]|ficciona[li]|hipotétic[oa]|fantasma)\b/iu.test(opening.slice(0, 150))) return [];
    const afterBox = v25PortalOpening(source.slice(node.end));
    const localDefinition = v25NamedOpening(afterBox, sourceTitle);
    if (/^Info\/Evento histórico$/iu.test(box.title) && localDefinition && !present.has(sourceTitle)) {
        result.set(sourceTitle, { title: sourceTitle, route: 'main', sort: '| ' });
    }
    const add = title => {
        if (title && !present.has(title)) result.set(title, { title, route: 'fact', sort: '' });
    };
    const refs = v222InferenceReferenceUrls(source.slice(node.end, Math.min(heading < 0 ? source.length : heading, node.end + 6500)), source);
    if (!localDefinition || !refs.size || !v25CategoryOwnWorkMatches(localDefinition, box)) return [...result.values()];
    const evidence = v222InferenceView(opening).slice(0, 800);
    const fields = lead.slice(node.start, node.end);
    if (v25DefinesAbugida(localDefinition, box)) add('Abugidas');
    for (const [title, family, typed, field] of v25CategoryFactRows) {
        if (family.test(box.title) && typed.test(evidence) && (!field || field.test(fields)) &&
            !/\b(?:não é|fora d[aeo]|supostamente|possivelmente|provavelmente|projetad[oa] para|propost[oa])\b/iu.test(evidence)) add(title);
    }
    for (const title of v25CategoryEditionYear(evidence, box)) add(title);
    for (const title of v25CategoryBirthDeath(source, cfg, afterBox, box)) add(title);
    for (const row of v25ForeignCategoryRows(source, box, localDefinition)) {
        if (!present.has(row.title)) result.set(row.title, row);
    }
    return [...result.values()];
}

async function v25CategoryLocalEvidence(source, cfg, api, sourceHash, candidates) {
    if (!candidates.length) return [];
    const requests = candidates.map(row => 'Categoria:' + row.title);
    const [native, destinations] = await Promise.all([
        v222CategoryProducerRead('ptwiki', { action: 'parse', title: cfg.pageTitle, text: source,
            contentmodel: 'wikitext', prop: 'categories|parsewarnings' }, api, sourceHash, source),
        v222CategoryProducerRead('ptwiki', { action: 'query', titles: requests.join('|'),
            prop: 'info|pageprops|revisions|templates', ppprop: 'hiddencat|disambiguation',
            rvprop: 'ids|content', rvslots: 'main', tllimit: 'max',
            tltemplates: 'Predefinição:Redirecionamento de categoria|Predefinição:Categoria ambígua|Predefinição:Categoria contêiner|Predefinição:Categoria genérica|Predefinição:Categoria muito ampla',
        }, api, sourceHash),
    ]);
    const rows = v25CategoryPreview(cfg, native);
    if (!rows || destinations?.continue || !destinations?.query) return [];
    const translated = new Set(candidates.filter(row => row.route === 'translation').map(row => row.foreign));
    const state = v25CategoryState(source, cfg, rows.filter(row => !translated.has(row.title)));
    if (!state) return [];
    const covered = await v25CategoryCoverage(cfg, api, sourceHash, state.thematicCategories, requests);
    if (!covered) return [];
    return candidates.filter(row => {
        const title = 'Categoria:' + row.title;
        const page = v222CategoryProducerPage(destinations.query, title, 14);
        const body = v222CategoryProducerBody(page);
        if (covered.has(title) || !page || page.title !== title || page.redirect || page.templates?.length ||
            Object.hasOwn(page.pageprops || {}, 'hiddencat') || body === null) return false;
        const pinned = v25CategoryPins.get(row.title);
        if (pinned && page.revisions[0].revid !== pinned) return false;
        return row.route === 'main' ? v25CategoryPrimaryArticle(body, row.title) :
            !/__HIDDENCAT__|\{\{\s*(?:Categoria (?:genérica|muito ampla|ambígua|contêiner)|Redirecionamento de categoria)\b/iu.test(body);
    });
}

function v25CategoryAdditionEdits(source, cfg, prior) {
    const proof = cfg.v24TaxonomyEvidence;
    if (!proof?.additions?.length || proof.sourceHash !== V25_CLASSIFICATION_HASH(source) || proof.pageTitle !== cfg.pageTitle) return prior;
    const confirmed = new Map(proof.additions.map(row => [row.title, row]));
    const matched = v25CategoryLocalCandidates(source, cfg).filter(row => {
        const approved = confirmed.get(row.title);
        return approved?.route === row.route && approved.sort === row.sort &&
            !prior.some(edit => edit.text.includes('[[Categoria:' + row.title + ']]'));
    });
    if (!matched.length) return prior;
    const translation = matched.filter(row => row.route === 'translation').map(row => ({
        start: row.start, end: row.end, text: '[[Categoria:' + row.title + row.sort + ']]',
        kind: 'v25-native-category-translation', count: 1,
    }));
    const additions = matched.filter(row => row.route !== 'translation');
    if (!additions.length) return prior.concat(translation);
    const lines = additions.map(row => '[[Categoria:' + row.title + row.sort + ']]').join('\n') + '\n';
    if (prior.length === 1 && prior[0].end === source.length) {
        return [{ ...prior[0], text: prior[0].text + lines, count: prior[0].count + additions.length }, ...translation];
    }
    const start = source.trimEnd().length;
    if (!v24CategoryPlacementSafe(source, { start })) return prior;
    return prior.concat(translation, { start, end: source.length, text: (start ? '\n\n' : '') + lines,
        kind: 'v25-native-category-additions', count: additions.length });
}

function patchFactory(source) {
    const templateBinding = source.match(/(?:[{,])templates:([\w$]+)[,}]/)?.[1];
    const hashBinding = source.match(/(?:[{,])v24SyntaxHash:([\w$]+)[,}]/)?.[1];
    const maskBinding = source.match(/(?:[{,])v24SyntaxMaskRanges:([\w$]+)[,}]/)?.[1];
    const refsBinding = source.match(/(?:[{,])refTokens:([\w$]+)[,}]/)?.[1];
    const principal = source.match(/(?:[{,])v2217PrincipalInfobox:([\w$]+)[,}]/)?.[1];
    const person = source.match(/(?:[{,])v2217VerifiedPersonBox:([\w$]+)[,}]/)?.[1];
    assert(templateBinding && hashBinding && maskBinding && refsBinding && principal && person, 'Classification factory bindings');
    const helpers = [
        v25PortalOpening, v25NamedOpening, v25PortalOwnerDefinition, v25ParanaMuseum,
        v25PortalCountryValues, v25PortalCountryMatches, v25PortalEntityValues,
        v25CategoryScientificAnchor, v25CategoryPreview, v25CategoryNativeRisk, v25InstitutionCategoryPortal,
        v25ThemeContracts, v25SubjectPortalCandidates, v25HasMusicPortal,
        v25MaintenanceCategory, v25CategoryState, v25CategoryCoverage, v25CategoryFacts, v25CategoryEditionYear,
        v25CategoryPrimaryArticle, v25DefinesAbugida, v25ForeignCategoryRows, v25CategoryDateParts, v25CategoryBirthDeath,
        v25BirthplaceLead, v25BirthplaceLeadValid, v25CategoryOwnWorkMatches,
        v25CategoryLocalCandidates, v25CategoryLocalEvidence, v25CategoryAdditionEdits,
    ].map(fn => fn.toString()).join('\n').replaceAll('V25_CLASSIFICATION_TEMPLATES', templateBinding)
        .replaceAll('V25_CLASSIFICATION_HASH', hashBinding).replaceAll('V25_CLASSIFICATION_PRINCIPAL', principal)
        .replaceAll('V25_CLASSIFICATION_PERSON', person).replaceAll('V25_CLASSIFICATION_MASK', maskBinding)
        .replaceAll('V25_CLASSIFICATION_REFS', refsBinding);
    source = replaceOnce(source, 'const v24PortalOwners = new Map([',
        portalIdentityHelpers + helpers + '\nconst v25ThemeRows = v25ThemeContracts();\n' +
        'const v25CategoryFactRows = v25CategoryFacts();\n' +
        'const v25CategoryPins = new Map(' + JSON.stringify(Object.entries(categoryPins)) + ');\n' +
        'const v25NativePortals = new Set([...v25ThemeRows.map(row => row[0]), "Turquia", "Texas", "Estados Unidos", "Indonésia", "Malásia", "Finlândia", "Suécia", "Suíça", "Brasil", "Paraná"]);\n' +
        'const v24PortalOwners = new Map([');
    source = replaceOnce(source, "props:'claims|sitelinks|labels|aliases'", "props:'info|claims|sitelinks|labels|aliases'");
    source = replaceOnce(source, 'const n=v222CategoryAutomaticTargets(),r=[],o=l(e,cfg);if(o&&c(o)){',
        'const n=v222CategoryAutomaticTargets(),r=[],o=l(e,cfg);const lead=v25BirthplaceLead(e,cfg,o);' +
        "if(lead)for(const contract of n)if(contract.automatic.property==='P19'&&lead.topicTitle===v222InferenceTitle(contract.automatic.topicTitle))r.push({contract,anchor:lead});" +
        'if(o&&c(o)){');
    source = replaceOnce(source, 'function v222CategoryBirthAnchor(e,t,n,cfg){',
        "function v222CategoryBirthAnchor(e,t,n,cfg){if(t.role==='birthplace-lead')return v25BirthplaceLeadValid(e,t,n,cfg);");
    source = replaceFunction(source, 'v24CategoryState', 'function v24CategoryPlacementSafe',
        'const v24CategoryState = v25CategoryState;');
    source = replaceOnce(source, "t.thematicCategories.every(title=>/^(?:Nascidos|Mortos) em [1-9][0-9]{0,3}$/.test(title))",
        "t.thematicCategories.every(title=>typeof title==='string'&&title&&!title.startsWith('!'))");
    source = replaceOnce(source, "if(n.thematicCategories.length&&i?.property!=='P19')return false;",
        "if(n.thematicCategories.includes(t.targetCategory.replace(/^Categoria:/u,'')))return false;");
    source = replaceOnce(source, 'const m=[],g=new Map;for(const e of a)',
        'const covered=await v25CategoryCoverage(cfg,api,o,v.thematicCategories,a);if(!covered)return cfg;const m=[],g=new Map;for(const e of a)');
    source = replaceOnce(source, 'if(!i||!s||!u||u.length!==1',
        'if(covered.has(n.targetCategory)||!i||!s||!u||u.length!==1');
    source = replaceOnce(source, 'const additions = v222InferenceCategoryEdits(source, cfg);',
        'const additions = v25CategoryAdditionEdits(source, cfg, v222InferenceCategoryEdits(source, cfg));');
    source = replaceOnce(source, 'if (!repairs.length && !v24PortalOwner(source, cfg)) return cfg;',
        'const local = v25CategoryLocalCandidates(source, cfg);\n    if (!repairs.length && !local.length && !v24PortalOwner(source, cfg)) return cfg;');
    source = replaceOnce(source, 'const evidence = { sourceHash, pageTitle: cfg.pageTitle, repairs: [], portal: null };',
        'const evidence = { sourceHash, pageTitle: cfg.pageTitle, repairs: [], additions: [], portal: null };\n' +
        '    try { evidence.additions = await v25CategoryLocalEvidence(source, cfg, api, sourceHash, local); }\n' +
        '    catch { v222CategoryProducerGuard(api); }');
    source = replaceOnce(source, 'if (evidence.repairs.length || evidence.portal) cfg.v24TaxonomyEvidence = evidence;',
        'if (evidence.repairs.length || evidence.additions.length || evidence.portal) cfg.v24TaxonomyEvidence = evidence;');
    source = replaceFunction(source, 'v222CategoryScientificAnchor', 'function v222CategoryBirthAnchor',
        'function v222CategoryScientificAnchor(source, anchor, contract) { return v25CategoryScientificAnchor(source, anchor, contract); }');
    source = replaceFunction(source, 'v24PortalEntityValues', 'async function v24ReadPortalEvidence',
        'const v24PortalEntityValues = v25PortalEntityValues, v24PortalCountryMatches = v25PortalCountryMatches;');
    source = replaceOnce(source, "const opening = source.slice(node.end, Math.min(source.length, node.end + 1200))\n" +
        "        .replace(/^(?:\\s*\\[\\[(?:ficheiro|imagem|file|image):[^\\n]+\\]\\][ \\t]*\\r?\\n)*/i, '');",
        'const opening = v25PortalOpening(source.slice(node.end));');
    const descriptionStart = source.indexOf('const description = ', source.indexOf('function v24PortalOwner('));
    const descriptionEnd = source.indexOf('    if (!contract[1].test(definition)', descriptionStart);
    assert(descriptionStart >= 0 && descriptionEnd > descriptionStart, 'Portal owner opening match');
    source = source.slice(0, descriptionStart) +
        'const definition = v25PortalOwnerDefinition(opening, title, box);\n    ' + source.slice(descriptionEnd).trimStart();
    source = replaceOnce(source, 'const v24PortalCountries = new Map([\n',
        'const v24PortalCountries = new Map([\n' +
        "    ['Q252', 'Indonésia'], ['Q833', 'Malásia'], ['Q33', 'Finlândia'], ['Q34', 'Suécia'], ['Q39', 'Suíça'], ['Q155', 'Brasil'],\n");
    source = replaceOnce(source, "    ['Info/Universidade/Wikidata', ['qid',",
        "    ...['Info/Assentamento/Wikidata', 'Info/Localidade'].map(box => [box, ['qid', /^(?:cidade|município|província|estado|localidade|capital|segunda maior província)\\b/iu,\n" +
        "        new Set(['Q748149', 'Q1549591', 'Q515', 'Q56061', 'Q34986717', 'Q3957', 'Q856076', 'Q3199141', 'Q5098']), null]]),\n" +
        "    ...['Info/Museu', 'Info/Museu/Wikidata'].map(box => [box, ['qid', /^museu\\b/iu,\n" +
        "        new Set(['Q33506', 'Q3196771', 'Q1497649', 'Q207694', 'Q2516357', 'Q41176']), null]]),\n" +
        "    ['Info/Universidade/Wikidata', ['qid',");
    source = replaceOnce(source, 'info[ /_](?:universidade|objeto)[ /_]wikidata|monumento',
        'info[ /_](?:universidade[ /_]wikidata|objeto[ /_]wikidata|assentamento[ /_]wikidata|localidade|museu(?:[ /_]wikidata)?)|monumento');
    source = replaceOnce(source, "const V2239_INFOBOX_LEAD_NOTICES = new Set(['Ver desambig', 'Distinguir', 'Sobre', 'Em construção', 'Sem fontes']);",
        "const V2239_INFOBOX_LEAD_NOTICES = new Set(['Ver desambig', 'Distinguir', 'Sobre', 'Em construção', 'Sem fontes',\n" +
        "    'Mais fontes', 'Mais notas', 'Sem infocaixa', 'Coord', 'Coor title dm', 'Coor title dms']);");
    source = replaceOnce(source, "return !gap.trim() && (!previousEnd || gap.includes('\\n'));",
        "return !gap.trim() && (!previousEnd || gap.includes('\\n') || /\\{\\{(?:Coord|Coor title dms?)\\b[^\\n]{1,220}\\}\\}[ \\t]*$/iu.test(source.slice(0, previousEnd)));");
    source = replaceOnce(source, "props: 'claims|sitelinks', sitefilter: 'ptwiki' }, api, sourceHash);",
        "props: 'info|claims|sitelinks', sitefilter: 'ptwiki' }, api, sourceHash);");
    source = replaceOnce(source, "if (entity?.id !== id || entity.missing !== undefined || entity.sitelinks?.ptwiki?.title !== page.title) return null;",
        "if (entity?.id !== id || entity.missing !== undefined || !Number.isSafeInteger(entity.lastrevid) || entity.lastrevid <= 0 ||\n" +
        "        entity.sitelinks?.ptwiki?.title !== page.title) return null;");
    source = replaceOnce(source, 'const proposed = [owner.contract[3]];', 'const proposed = owner.contract[3] ? [owner.contract[3]] : [];');
    source = replaceOnce(source, 'if (country && v24PortalCountryMatches(country, owner, source)) proposed.push(country);',
        'if (country && v24PortalCountryMatches(country, owner, source)) proposed.push(country);\n' +
        "    const localities = country === 'Brasil' && v25ParanaMuseum(owner, source) ? v24PortalEntityValues(entity, 'P131') : [];\n" +
        "    if (localities.length === 1 && localities[0] === 'Q4361') proposed.push('Paraná');");
    source = replaceOnce(source, 'portal.portals.filter(value => value === owner.contract[3] || v24PortalCountryMatches(value, owner, source))',
        'portal.portals.filter(value => value === owner.contract[3] || v24PortalCountryMatches(value, owner, source) || ' +
        "value === 'Paraná' && v25ParanaMuseum(owner, source))");
    source = replaceOnce(source, "    const result = await v222CategoryProducerRead('ptwiki', { action: 'query',\n        titles: proposed",
        "    if (!proposed.length) return null;\n    const result = await v222CategoryProducerRead('ptwiki', { action: 'query',\n        titles: proposed");
    source = replaceOnce(source, 'i=v2238PortalEvidence(e,cfg,r).concat(v24PortalCandidates(e,cfg))',
        'i=v2238PortalEvidence(e,cfg,r).filter(candidate=>v25InstitutionCategoryPortal(candidate,e,cfg,r)).concat(v24PortalCandidates(e,cfg),v25SubjectPortalCandidates(e,cfg,r))');
    source = replaceOnce(source, 'function v222InferencePortalIdentity(e){const t=v222InferenceTitle(e);',
        'function v222InferencePortalIdentity(e){const t=v222InferenceTitle(e),p=v25KnownPortalIdentity(t);if(p||v25NativePortals.has(t))return p||t;');
    source = replaceOnce(source, '    const name = v23NativePortalName(value);\n    if (v23PortalDisplayIdentities.has(name)) return null;',
        '    const name = v23NativePortalName(value);\n    if (v25KnownPortalIdentity(value) || v23PortalDisplayIdentities.has(name)) return null;');
    source = replaceOnce(source, 'return v23PortalDisplayIdentities.get(v23NativePortalName(value)) || $(value);',
        'return v25KnownPortalIdentity(value) || v23PortalDisplayIdentities.get(v23NativePortalName(value)) || $(value);');
    source = replaceOnce(source, "base[1].replaceAll('_',' ') === same[1].replaceAll('_',' ')",
        "base[1].replaceAll('_',' ') === same[1].replaceAll('_',' ') && " +
        "v25PortalCountryValues(rest.slice(rest.lastIndexOf('[[')))[0] === v25PortalCountryValues(last.text)[0] && " +
        "v25PortalCountryValues(last.text).length === 1");
    source = replaceOnce(source, "if (repairs.length) {\n            const titles =",
        "if (repairs.length) {\n" +
        "            const rows = v25CategoryNativeRisk(source) ? v25CategoryPreview(cfg, await v222CategoryProducerRead('ptwiki', {\n" +
        "                action: 'parse', title: cfg.pageTitle, text: source, contentmodel: 'wikitext', prop: 'categories|parsewarnings',\n" +
        "            }, api, sourceHash, source)) : [];\n" +
        "            const titles =");
    source = replaceOnce(source, "const [target, redirectRevision] = v24CategoryRepairs.get(row.title);",
        "const [target, redirectRevision] = v24CategoryRepairs.get(row.title);\n" +
        "                    if (!rows || rows.some(category => category.title === target)) continue;");
    source = replaceOnce(source, "concat(i.filter(e=>e.target!==t.target).map(e=>e.argument))",
        "concat(i.filter(row=>row.target!==t.target&&v222InferencePortalAvailable(e,cfg,row.target)).map(row=>row.argument))");
    source = replaceOnce(source, 'concat(n.map(e=>e.portal)),l)', 'concat(n.map(e=>e.portal)),l.concat(n.map(e=>e.portal)))');
    return source;
}

module.exports = { patchFactory, patchCore };
