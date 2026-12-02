const V2238_WIKIDATA_PORTALS = new Map([
    ['Info/Universidade/Wikidata', [69288441, ...V2238_UNIVERSITY_TOPIC]],
    ['Info/Filme/Wikidata', [73366083, 'Cinema', 67101661]],
    ['Info/Jornal/Wikidata', [56158925, 'Jornalismo', 65719633]],
    ['Info/Aeroporto/Wikidata', [71456942, 'Aviação', 69245888]],
    ['Info/Rio/Wikidata', [65665083, 'Geografia', 65693086]],
    ['Info/Empresa/Wikidata', [60995866, 'Empresas', 65747509]],
    ['Info/Rede de televisão/Wikidata', [59569432, 'Televisão', 65724310]],
    ['Info/Software/Wikidata', [73041150, 'Tecnologias de informação', 73555049]],
    ['Info/Obra de arte/Wikidata', [70912094, 'Arte', 73489637]],
    ['Info/Museu/Wikidata', [73366055, 'Cultura', 69016723]],
    ['Info/Livro/Wikidata', [59579623, 'Literatura', 66665262]],
    ['Info/Jogo eletrônico/Wikidata', [53655140, 'Jogos eletrônicos', 65724327]],
    ['Info/Biblioteca/Wikidata', [67170431, 'Cultura', 69016723]],
    ['Info/Teatro/Wikidata', [62320656, 'Teatro', 65724405]],
    ['Info/Montanha/Wikidata', [56850557, 'Geografia', 65693086]],
    ['Info/Animal/Wikidata', [59728731, 'Biologia', 72960309]],
    ['Info/Parque/Wikidata', [63747227, 'Geografia', 65693086]],
    ['Info/Lago/Wikidata', [64068456, 'Geografia', 65693086]],
]);

// Each column is the verified native revision for that exact category.
// Keep country and topic separate so conflicting countries still prove a topic.
const V2239_INSTITUTION_FAMILIES = [
    ['Aeroportos', 'Info/Aeroporto', 'Aviação', 69245888],
    ['Museus', 'Info/Museu', 'Cultura', 69016723],
    ['Universidades', 'Info/Universidade', 'Educação', 66910265],
];
// ptwiki redirect Predefinição:Info/Aeroporto2, revision 46857149.
const V2239_INSTITUTION_BOX_ALIASES = new Map([['Info/Aeroporto2', 'Info/Aeroporto']]);
const V2239_INSTITUTION_COUNTRIES = [
    ['da Alemanha', 'Alemanha', 67878884, 43176312, 37464286],
    ['da Argentina', 'Argentina', 65724364, 34750136, 37464205],
    ['da Austrália', 'Austrália', 67883787, 38350688, 37464214, 35197292],
    ['da Bélgica', 'Bélgica', 69187923, 42691592, 37464246, 35235567],
    ['da China', 'China', 73597229, 34750202, 37464211],
    ['da Coreia do Sul', 'Coreia do Sul', 65778795, 34750222, 49871343, 36779044],
    ['da Dinamarca', 'Dinamarca', 65685504, 34750256, 37464304, 35213470],
    ['da Espanha', 'Espanha', 66420365, 34590874, 37464369],
    ['da Finlândia', 'Finlândia', 67861985, 34750290, 37464316, 35200680],
    ['da França', 'França', 65685510, 34503597, 37464241],
    ['da Índia', 'Índia', 65719593, 38076603, 37464419, 44192094],
    ['da Itália', 'Itália', 65686682, 34750377, 37464307],
    ['da Noruega', 'Noruega', 69770381, 34590891, 37464276, 35233823],
    ['da Nova Zelândia', 'Nova Zelândia', 65747298, 34590890, 37464309, 38417752],
    ['da Rússia', 'Rússia', 65686712, 47340817, 37464230],
    ['da Suécia', 'Suécia', 69770473, 34590871, 37464288, 44192049],
    ['da Suíça', 'Suíça', 66951897, 34590872, 37464271, 35234567],
    ['de Angola', 'Angola', 65693105, 34750596, 37464208, 39934118],
    ['de Moçambique', 'Moçambique', 65718777, 42734491, 40952275, 65314549],
    ['de Portugal', 'Portugal', 72053526, 68839182, 60456395],
    ['do Brasil', 'Brasil', 69918407, 45138926, 69854597],
    ['do Canadá', 'Canadá', 62639848, 34489050, 37464217],
    ['do Japão', 'Japão', 65724337, 38075846, 37464361],
    ['do México', 'México', 65724345, 38348855, 37464347],
    ['do Reino Unido', 'Reino Unido', 65686705, 34521259, 37464244],
    ['dos Estados Unidos', 'Estados Unidos', 66328192, 34751027, 37464220],
    ['dos Países Baixos', 'Países Baixos', 69187926, 34751041, 37464416, 35232617],
];
const V2239_INSTITUTION_CATEGORIES = new Map([
    ...Array.from(V2238_UNIVERSITY_COUNTRIES, ([title, [revision, country, countryRevision]]) =>
        [title, { family: V2239_INSTITUTION_FAMILIES[2], revision, country, countryRevision }]),
    ...V2239_INSTITUTION_COUNTRIES.flatMap(([suffix, country, countryRevision, ...revisions]) =>
        V2239_INSTITUTION_FAMILIES.flatMap((family, index) => {
            const revision = revisions[index];
            return revision ? [[family[0] + ' ' + suffix, { family, revision, country, countryRevision }]] : [];
        })),
]);

// Only literal, standalone lead notices may precede a typed primary infobox.
const V2239_INFOBOX_LEAD_NOTICES = new Set(['Ver desambig', 'Distinguir', 'Sobre', 'Em construção', 'Sem fontes']);

function v2239PortalLeadPosition(source, lead, principal) {
    let previousEnd = 0;
    for (const { node, box } of lead) {
        if (node.start >= principal.start) break;
        const gap = source.slice(previousEnd, node.start).replace(/<!--[\s\S]*?-->/g, '');
        if (!V2239_INFOBOX_LEAD_NOTICES.has(box?.title) || gap.trim() || (previousEnd && !gap.includes('\n'))) return false;
        previousEnd = node.end;
    }
    const gap = source.slice(previousEnd, principal.start).replace(/<!--[\s\S]*?-->/g, '');
    return !gap.trim() && (!previousEnd || gap.includes('\n'));
}

function v2238PortalEvidence(source, cfg, top) {
    const candidates = [];
    if (!/\/Wikidata|(?:Universidades|Aeroportos|Museus)[ _]/i.test(source) ||
        /^(?:lista|listas|anexo)(?:[ _:]|$)/i.test(cfg.pageTitle || '')) return candidates;

    const lead = top.map(node => ({ node, box: v2221InfoboxRead(source.slice(node.start, node.end)) }));
    if (lead.some(({ box }) => /^(?:Desambig|Desambiguação|Desambiguar|Disambig|Disambiguation)$/.test(box?.title || ''))) {
        return candidates;
    }
    const boxes = lead.filter(({ box }) => /^(?:Info(?:\/|$)|Infobox(?:[\s/]|$))/.test(box?.title || ''));
    if (boxes.length > 1) return candidates;
    const principal = boxes[0];
    const boxTitle = principal?.box.title;
    const contract = V2238_WIKIDATA_PORTALS.get(boxTitle);
    if (contract && !principal.box.fields.length && v2239PortalLeadPosition(source, lead, principal.node)) {
        const [revision, portal, portalRevision] = contract;
        candidates.push({ portal, kind: 'native-wikidata-box-theme', owner: boxTitle, revision, portalRevision });
    }

    if (!/\[\[\s*(?:Categoria|Category)\s*:\s*(?:Universidades|Aeroportos|Museus)[ _]/i.test(source)) {
        return candidates;
    }
    const categories = new Map();
    const categoryBox = V2239_INSTITUTION_BOX_ALIASES.get(boxTitle) || boxTitle;
    for (const category of v222InferenceCategories(source)) {
        const mapping = V2239_INSTITUTION_CATEGORIES.get(category.title);
        if (!mapping) continue;
        const box = mapping.family[1];
        if (!categoryBox || categoryBox === box || categoryBox === box + '/Wikidata') categories.set(category.title, mapping);
    }
    const families = new Set(Array.from(categories.values(), mapping => mapping.family[0]));
    if (families.size !== 1) return candidates;

    const [[owner, { family, revision, country, countryRevision }]] = categories;
    candidates.push({ portal: family[2], kind: 'native-institution-category-theme', owner, revision, portalRevision: family[3] });
    if (categories.size === 1) {
        candidates.push({ portal: country, kind: 'native-institution-category-country', owner, revision, portalRevision: countryRevision });
    }
    return candidates;
}
