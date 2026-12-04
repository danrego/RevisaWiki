'use strict';

const assert = require('node:assert/strict');

// Every field in this subset was read in the Portuguese template and
// exhibited the intended content in a native preview.
const portugueseFamilies = new Map([
    ['Infobox film', ['Info/Filme', {
        name: 'nome', image: 'imagem', caption: 'imagem_legenda',
        director: 'direção', producer: 'produção', screenplay: 'roteiro', writer: 'roteiro',
        based_on: 'baseado em', starring: 'elenco', music: 'música',
        cinematography: 'cinematografia', editing: 'edição', studio: 'estúdio',
        production_companies: 'companhia_produtora', distributor: 'distribuição', released: 'lançamento',
        runtime: 'duração', country: 'país', language: 'idioma', budget: 'orçamento', gross: 'receita',
        native_name: 'título-or', story: 'história',
    }]],
    ['Infobox television', ['Info/Televisão', {
        name: 'título', native_name: 'título-or', image: 'imagem', alt_name: 'outros_nomes',
        genre: 'gênero', creator: 'criador', developer: 'desenvolvedor',
        presenter: 'apresentador', judges: 'jurados', theme_music_composer: 'compositor_música_tema',
        open_theme: 'tema_de_abertura', country: 'país', language: 'idioma',
        num_seasons: 'temporadas', num_episodes: 'episódios', executive_producer: 'produtor_executivo',
        producer: 'produtor', runtime: 'duração', company: 'empresas_produção',
        network: 'emissora', first_aired: 'data_estreia', last_aired: 'data_fim',
        network2: 'emissora2', first_aired2: 'data_estreia2', last_aired2: 'data_fim2',
        network3: 'emissora3', first_aired3: 'data_estreia3', last_aired3: 'data_fim3',
    }]],
    ['Infobox airport', ['Info/Aeroporto', {
        name: 'nome', image: 'imagem', image2: 'imagem2', caption2: 'legenda2',
        IATA: 'código_IATA', ICAO: 'código_ICAO', FAA: 'código_FAA', elevation_m: 'altitude',
    }]],
    ['Infobox river', ['Info/Rio', {
        name: 'nome', image: 'imagem', image_caption: 'imagem_legenda', mouth: 'foz',
    }]],
    ['Infobox station', ['Info/Estação', {
        name: 'nome', image: 'imagem', caption: 'imagem_legenda', platforms: 'plataformas',
        tracks: 'vias', opened: 'inauguração', website: 'site',
    }]],
    ['Infobox rail line', ['Info/Ferrovia', {
        name: 'nome', image: 'imagem', caption: 'legenda_imagem', locale: 'local_de_operação',
        operator: 'operadora', electrification: 'eletrificação_ferrovia',
    }]],
    ['Infobox bridge', ['Info/Ponte', {
        bridge_name: 'nome', image: 'imagem', image_size: 'imagem_tamanho', caption: 'imagem_legenda',
        crosses: 'cruza', locale: 'localização', maint: 'mantida', material: 'material',
    }]],
    ['Infobox building', ['Info/Edifício', {
        name: 'nome', logo: 'logo', logo_size: 'logo_tamanho', image: 'imagem', image_size: 'imagem_tamanho',
        caption: 'imagem_legenda', image_alt: 'alt', architectural_style: 'estilo', floor_count: 'número_andares',
        elevator_count: 'elevadores', architect: 'arquiteto', website: 'website',
    }]],
    ['Infobox body of water', ['Info/Corpo de água', {
        name: 'nome', image: 'imagem', caption: 'legenda', location: 'localização',
    }]],
    ['Infobox island', ['Info/Ilha', {
        name: 'nome', image: 'imagem_topo', image_caption: 'imagem_topo_legenda', image_map: 'mapa',
        map_caption: 'mapa_legenda', country: 'país', country_admin_divisions_title: 'subdivisão_tipo1',
        country_admin_divisions: 'subdivisão_nome1', country_largest_city: 'maior_cidade',
    }]],
    ['Infobox mountain', ['Info/Montanha', {
        name: 'nome', image: 'imagem', image_caption: 'imagem_legenda', elevation_m: 'Altitude_n',
        prominence_m: 'Proeminência_n', range: 'cordilheira', easiest_route: 'melhor_rota',
    }]],
]);

function replaceOnce(source, from, to) {
    assert.equal(source.split(from).length, 2, from);
    return source.replace(from, () => to);
}

function patchFactory(source) {
    const families = [...portugueseFamilies].map(([from, [to, keys]]) => [from, ['en', to, keys]]);
    source = replaceOnce(source, 'const v23ForeignBoxNumeric = new Set([',
        'const v242ForeignBoxRows=new Set();\n' +
        'for(const [name,contract] of ' + JSON.stringify(families) +
        '){v23ForeignBoxRows.set(name,contract);v242ForeignBoxRows.add(name)}\n' +
        'const v23ForeignBoxNumeric = new Set([\n' +
        "    'altitude','Altitude_n','Proeminência_n','número_andares','elevadores',");
    const read = 'const migrated=v23ForeignBoxRead(e,cfg);';
    source = replaceOnce(source, read,
        "if(/^\\{\\{[ \\t]*(?:(?:Predefinição|Template)[ \\t]*:[ \\t]*)?Infobox[ _]/i.test(e)&&" +
        "v242ForeignBoxRows.has(v2221InfoboxRead(e)?.title)){const at=t.indexOf(e);" +
        "if(r||at<0||t.indexOf(e,at+e.length)>=0||v24BioInside(t,at))return null;}" + read);
    source = replaceOnce(source, "    } else if (!fields.some(([key, value]) => key === 'nome' && value.trim())) return null;",
        "    } else if (parsed.title !== 'Infobox television' && !fields.some(([key, value]) => key === 'nome' && value.trim())) return null;");
    source = replaceOnce(source, '    if (count < 2) return null;\n    const eol = raw.includes',
        '    if (count < 2 && !v242ForeignBoxRows.has(parsed.title)) return null;\n    const eol = raw.includes');
    const format = 'function v2221FocusedInfoboxFormat(e,cfg={}){';
    return replaceOnce(source, format, format +
        "if(/^\\{\\{[ \\t]*(?:(?:Predefinição|Template)[ \\t]*:[ \\t]*)?Infobox[ _]/i.test(e)&&" +
        "v242ForeignBoxRows.has(v2221InfoboxRead(e)?.title))return null;");
}

module.exports = { patchFactory, portugueseFamilies };
