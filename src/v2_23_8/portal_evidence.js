// Exact ptwiki consumers and destinations verified against their native revisions.
// The /Wikidata suffix alone never establishes a subject family or country.
const V2238_UNIVERSITY_TOPIC = ['Educação', 66910265];
const V2238_WIKIDATA_PORTALS = new Map([
    ['Info/Universidade/Wikidata', [69288441, ...V2238_UNIVERSITY_TOPIC]],
    ['Info/Filme/Wikidata', [73366083, 'Cinema', 67101661]],
    ['Info/Jornal/Wikidata', [56158925, 'Jornalismo', 65719633]],
    ['Info/Aeroporto/Wikidata', [71456942, 'Aviação', 69245888]],
    ['Info/Rio/Wikidata', [65665083, 'Geografia', 65693086]],
    ['Info/Empresa/Wikidata', [60995866, 'Empresas', 65747509]],
    ['Info/Rede de televisão/Wikidata', [59569432, 'Televisão', 65724310]],
    ['Info/Software/Wikidata', [73041150, 'Tecnologias de informação', 73555049]],
]);
const V2238_UNIVERSITY_COUNTRIES = new Map([
    ['Universidades da China', [38417729, 'China', 73597229]],
    ['Universidades da Alemanha', [34502993, 'Alemanha', 67878884]],
    ['Universidades da Argentina', [38417685, 'Argentina', 65724364]],
    ['Universidades da Espanha', [34884969, 'Espanha', 66420365]],
    ['Universidades da França', [34905975, 'França', 65685510]],
    ['Universidades da Itália', [34905538, 'Itália', 65686682]],
    ['Universidades da Rússia', [65511879, 'Rússia', 65686712]],
    ['Universidades de Portugal', [68414153, 'Portugal', 72053526]],
    ['Universidades do Brasil', [45793675, 'Brasil', 69918407]],
    ['Universidades do Canadá', [44192030, 'Canadá', 62639848]],
    ['Universidades do Japão', [39153898, 'Japão', 65724337]],
    ['Universidades do México', [44192027, 'México', 65724345]],
    ['Universidades do Reino Unido', [34975005, 'Reino Unido', 65686705]],
    ['Universidades dos Estados Unidos', [35530761, 'Estados Unidos', 66328192]],
]);
function v2238PortalEvidence(source, cfg, top) {
    const candidates = [];
    if (!/\/Wikidata|Universidades[ _]/i.test(source) ||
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
    if (contract && principal.box.fields.length === 0 &&
        !source.slice(0, principal.node.start).replace(/<!--[\s\S]*?-->/g, '').trim()) {
        const [revision, portal, portalRevision] = contract;
        candidates.push({ portal, kind: 'native-wikidata-box-theme', owner: boxTitle, revision, portalRevision });
    }

    // A country category must classify the article itself. Contacts, people
    // associated with a university and incidental country mentions never match.
    if (!/\[\[\s*(?:Categoria|Category)\s*:\s*Universidades[ _]/i.test(source) ||
        (boxTitle && !['Info/Universidade', 'Info/Universidade/Wikidata'].includes(boxTitle))) return candidates;
    const categories = new Map();
    for (const category of v222InferenceCategories(source)) {
        const mapping = V2238_UNIVERSITY_COUNTRIES.get(category.title);
        if (mapping) categories.set(category.title, mapping);
    }
    if (!categories.size) return candidates;
    const [[owner, [revision, country, countryRevision]]] = categories;
    candidates.push({ portal: V2238_UNIVERSITY_TOPIC[0], kind: 'native-university-category-theme', owner,
        revision, portalRevision: V2238_UNIVERSITY_TOPIC[1] });
    if (categories.size === 1) {
        candidates.push({ portal: country, kind: 'native-university-category-country', owner,
            revision, portalRevision: countryRevision });
    }
    return candidates;
}
