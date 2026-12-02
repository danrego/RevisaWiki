// Native template revisions for literal calls in a reference footer.
const V2237_REFERENCE_NAVIGATION = new Map([
    ['Blink-182', 73027690],
    ['Elementos da Natureza', 68935432],
    ['Matemática industrial e aplicada', 72463091],
    ['Studio Ghibli', 70857393],
    ['Tópicos da China', 69350033],
    ['Sistemas de medição', 68951469],
    ['Transportes da China', 73600598],
    ['Metros do mundo', 72090619],
    ['Metros do Mundo', 72090619],
    ['Amália Rodrigues', 71318683],
    ['Fernando Meirelles', 72798309],
    ['GPB de Cinema de melhor filme', 73120824],
    ['Prêmio de Melhor Filme do Festival de Cinema de Havana', 63885168],
    ['Satellite Award de Melhor Filme Estrangeiro', 71921206],
    ['Prémio Satellite de melhor filme estrangeiro', 71921206],
    ['Representantes do Brasil para o Oscar de melhor filme internacional', 73285739],
    ['Super Nintendo Entertainment System', 68780298],
    ['Consoles de jogos eletrônicos (quinta geração)', 68779997],
    ['Consoles da Nintendo', 71620461],
    ['PlayStation', 68780354],
    ['Playstation (console)', 69705250],
    ['Capitais da Suécia', 67434471],
    ['Cidades do condado de Estocolmo', 58229611],
    ['Comunas do condado de Estocolmo', 58229611],
    ['Cidades Globais', 73029586],
    ['Cidades globais', 73029586],
    ['Capitais da Europa', 64410563],
    ['Capitais dos Estados Membros da União Europeia', 68614156],
    ['Capitais dos Estados-membros da União Europeia', 68614156],
    ['Capitais Europeias da Cultura', 69044281],
    ['Capitais Europeias do Desporto', 69044185],
    ['Cidades sede dos Jogos Olímpicos de Verão', 72678323],
    ['Atrações turísticas de Estocolmo', 67844550],
    ['Atrações turísticas da Suécia', 69258115],
    ['Turismo na Suécia', 69258115],
]);

const V2237_REFERENCE_LAYOUT_ALIASES = new Map([['Dividir em colunas', 'Div col'], ['Ref begin', 'InícioRef']]);
const V2237_REFERENCE_EMPTY = new Set(['-fim', 'Dividir em colunas fim', 'Artigo destacado',
    'Controle de autoridade', 'Controlo de autoria', 'Limpar']);
const V2237_REFERENCE_FIELDS = new Set(['ISBN', 'Link', 'Commons category', 'Wikisource', 'Wikilivros',
    'Correlatos em barra', 'IMDb nome', 'IMDB name', 'Zh', 'Lang-zh']);

function v2237ReferenceVisibleWeatherNote(source, nodes, note) {
    if (note.depth !== 1) return false;
    const owner = nodes.find(node => node.size === 2 && node.depth === 0 &&
        node.start < note.start && note.end < node.end);
    if (!owner || v22222NoteTitle(source.slice(owner.start, owner.end)) !== 'Weather box') return false;
    // Weather box 73464124 renders location in the table header.
    const offset = owner.start + 2;
    const parts = v24SyntaxParts(source.slice(offset, owner.end - 2));
    const locations = parts?.slice(1).filter(part => /^[ \t\r\n]*location[ \t]*=/.test(part.text));
    if (locations?.length !== 1) return false;
    const location = locations[0];
    const valueStart = offset + location.start + location.text.indexOf('=') + 1;
    const valueEnd = offset + location.end;
    return note.start >= valueStart && note.end <= valueEnd &&
        /^[^\[\]{}<>|\r\n]+$/u.test(source.slice(valueStart, note.start).trim()) &&
        !source.slice(note.end, valueEnd).trim();
}

function v2237ReferenceLayoutContract(raw, title) {
    // Correlatos 70692962 ignores a leading empty positional field.
    if (title === 'Correlatos') {
        const visibleCall = raw.replace(/^(\{\{[^|{}]+)\|[ \t\r\n]*\|/, '$1|');
        return v222ReferenceHeadingFreeCorrelatos(visibleCall) || null;
    }
    if (title === 'Bloco de navegação') {
        // The native wrapper transcludes each supplied position as a title.
        const fields = v2221LayoutFields(raw)?.fields;
        return fields?.length > 0 && fields.length <= 30 &&
            fields.every(({key, value}, index) => key === String(index + 1) &&
                V2237_REFERENCE_NAVIGATION.has(value.trim())) || null;
    }
    const alias = V2237_REFERENCE_LAYOUT_ALIASES.get(title);
    if (!alias && !V2237_REFERENCE_FIELDS.has(title) && !V2237_REFERENCE_EMPTY.has(title) &&
        !V2237_REFERENCE_NAVIGATION.has(title)) return null;
    if (alias) {
        const fields = v2221LayoutFields(raw);
        if (!fields) return null;
        // The native redirects forward parameters unchanged.
        const allowed = V2236_REFERENCE_LAYOUT.get(alias);
        return fields.fields.every(field => allowed.includes(field.key) &&
            /^(?:\d{1,3}(?:\.\d{1,2})?(?:px|em|rem|%)?|yes|no|sim|não|nao|s|n|true|false)?$/i.test(field.value.trim())) || null;
    }
    const call = v2221LayoutFields(raw);
    if (!call) return null;
    const fields = call.fields;
    if (V2237_REFERENCE_NAVIGATION.has(title) ||
        V2237_REFERENCE_EMPTY.has(title)) {
        return fields.length === 0 || null;
    }
    if (title === 'ISBN') {
        return fields.length === 1 && fields[0].key === '1' && /^[0-9Xx -]{10,24}$/.test(fields[0].value.trim()) || null;
    }
    if (title === 'Link') {
        // Link 72099361 uses the supplied URL as an external link. Only
        // literal URL, language, title and site fields enter this contract.
        const allowed = ['1', '2', '3', '4', 'idioma', 'url', 'título', 'titulo', 'descrição', 'descricao'];
        const url = fields.filter(field => ['2', 'url'].includes(field.key) && field.value.trim());
        if (url.length !== 1 || !/^https?:\/\/[^\s{}<>\[\]]+$/i.test(url[0].value.trim())) return null;
        return fields.every(field => allowed.includes(field.key) &&
            !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
    }
    if (title === 'Commons category' || title === 'Wikisource' || title === 'Wikilivros' ||
        title === 'Correlatos em barra' || title === 'IMDb nome' || title === 'IMDB name') {
        if (!fields.length) return true;
        if (title === 'Correlatos em barra') {
            return fields.every(field => ['título', 'titulo', 'commons', 'commonscat', 'wikidata', 'wikiquote', 'wikisource',
                'wikilivros', 'wikcionario', 'wikcionário', 'wikinews', 'wikivoyage', 'wikispecies',
                'wikiversidade'].includes(field.key) && !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
        }
        if (title === 'IMDb nome' || title === 'IMDB name') {
            return fields.every(field => ['1','2','id','nome','name'].includes(field.key) &&
                !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
        }
        return fields.every(field => ['1', '2'].includes(field.key) &&
            !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
    }
    if (title === 'Zh' || title === 'Lang-zh') {
        return fields.every(field => ['1','2','3','s','t','p','c','first','links'].includes(field.key) &&
            !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
    }
    return null;
}

