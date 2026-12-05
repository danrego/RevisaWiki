'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, pattern, replacement) {
    if (typeof pattern === 'string') assert.equal(source.split(pattern).length, 2, pattern.slice(0, 80));
    else assert.equal([...source.matchAll(new RegExp(pattern.source, pattern.flags.replaceAll('g', '') + 'g'))].length, 1, String(pattern));
    return source.replace(pattern, replacement);
}

function beforeBody(source, name, emit) {
    const pattern = new RegExp('function ' + name + '\\(([^)]*)\\)\\s*\\{');
    return replaceOnce(source, pattern, (header, params) =>
        header + emit(params.split(',').map(value => value.split('=')[0].trim())));
}

function wrap(source, name, signature, body) {
    return replaceOnce(source, 'function ' + name + '(', () =>
        'function ' + name + signature + '{' + body + '}\nfunction v26Original_' + name + '(');
}

function v26ParseGalleryCaption(raw, fields, canonical) {
    const aliases = canonical === 'multiple image' || canonical === 'imagem múltipla'
        ? {perrow:'porlinha',total_width:'largura_total',direction:'direção',align:'alinhar'}
        : {};
    const family = key => {
        const match = /^(image|caption|width|height)([1-9]\d?)$/.exec(key);
        if (!match) return null;
        return {image:'imagem',caption:'legenda',width:'largura',height:'altura'}[match[1]] + match[2];
    };
    if (canonical === 'photomontage' || canonical === 'montagem fotográfica') aliases.foot_montage = 'legenda';
    const changes = [];
    for (const field of fields) {
        if (field.positional) continue;
        const target = Object.hasOwn(aliases, field.key) ? aliases[field.key] : Object.hasOwn(aliases, 'perrow') ? family(field.key) : null;
        if (!target || !field.value.trim() || fields.filter(other => other.key === field.key).length !== 1 ||
            fields.some(other => other.key === target)) continue;
        changes.push({start:field.keyStart,end:field.keyEnd,text:target});
    }
    if (canonical === 'multiple image') {
        const header = /^(\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?)Multiple[ _]+image\b/i.exec(raw);
        if (header) changes.push({start:header[1].length,end:header[0].length,text:'Imagem múltipla'});
    }
    return changes;
}

function v26LayoutTemplateFields(source, cfg, context) {
    if (cfg.infoboxes === false && cfg.multilingual === false) return [];
    const edits = [];
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!/^\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?(?:(?:Multiple[ _]+image|Imagem[ _]+múltipla|Photomontage|Montagem[ _]+fotográfica|Commons)|Info[/ _](?:Pr[êé]mios de artista|Lista de pr[êé]mios|Documento de identificação|Erupção|Musical|Equipe de esporte eletrônico|País|Programa de rádio|Televisão|Série de televisão))[ \t\r\n]*(?=\||\}\})/i.test(raw.replace(/_/g,' ')) ||
            !v2221LayoutOutside(context, node.start, node.start+2)) continue;
        const parsed = v2221InfoboxRead(raw, true);
        if (!parsed) {
            // A reference in a different parameter name makes the general
            // reader reject the box. Only the isolated VEI field is edited.
            if (cfg.infoboxes !== false && cfg.automaticParameterNames !== false &&
                /^\{\{[ \t]*Info\/Erupção[ \t\r\n]*\|/i.test(raw)) {
                const parts = f(raw.slice(2,-2))?.slice(1)||[];
                const candidates = parts.filter(part=>/^\s*(?:VEI|IEV|índice de explosividade vulcânica)[ \t]*=/iu.test(part.text));
                if(candidates.length===1 && /^\s*VEI[ \t]*=\s*[0-8](?=\s|<ref\b|$)/u.test(candidates[0].text)) {
                    const field = candidates[0];
                    const start = node.start + 2 + field.start + field.text.indexOf('VEI');
                    if(!context.blocked(start,start+3)) edits.push(v2221LayoutEdit(start,start+3,'IEV',
                        'v26-verified-eruption-index',1,{owner:'Info/Erupção'}));
                }
            }
            continue;
        }
        const canonical = parsed.title.toLocaleLowerCase('pt').replace(/_/g, ' ');
        const changes = [];
        if (cfg.multilingual !== false) {
            changes.push(...v26ParseGalleryCaption(raw, parsed.fields, canonical));
            if (canonical === 'commons' && parsed.fields.length === 1 && parsed.fields[0].key === '1') {
                const target = parsed.fields[0];
                // Both native templates use the article title as the default display label.
                const match = /^([ \t]*)Category[ \t]*:[ \t]*([^\s{}<>\[\]#|][^{}<>\[\]#|\r\n]*?)([ \t]*)$/iu.exec(target?.value || '');
                const header = /^(\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?)Commons\b/i.exec(raw);
                if (match && header) {
                    changes.push({start:header[1].length,end:header[0].length,text:'Commonscat'});
                    changes.push({start:target.valueStart,end:target.valueEnd,text:match[1]+match[2]+match[3]});
                }
            }
        }
        if (cfg.infoboxes !== false && cfg.automaticParameterNames !== false) {
            const unique = (key, conflicts) => {
                const rows = parsed.fields.filter(field => field.key === key);
                return rows.length === 1 && !parsed.fields.some(field => conflicts.includes(field.key)) ? rows[0] : null;
            };
            if (['info/lista de prêmios','info/lista de prémios','info prêmios de artista','info prémios de artista',
                'info/prêmios de artista','info/prémios de artista'].includes(canonical)) {
                const field = unique('Tamanho da imagem',['tamanho da imagem','imagem_tamanho','img-tam','image_size','image size']);
                if (field && /^\s*[1-9]\d{1,3}px\s*$/i.test(field.value))
                    changes.push({start:field.keyStart,end:field.keyEnd,text:'tamanho da imagem'});
            }
            if (canonical === 'info/documento de identificação') {
                const field = unique('name',['Nome do documento','nome','nome do documento']);
                if (field && /^[ \t]*[^{}<>\[\]|\r\n]+[ \t]*$/.test(field.value) && field.value.trim())
                    changes.push({start:field.keyStart,end:field.keyEnd,text:'Nome do documento'});
            }
            if (canonical === 'info/erupção') {
                const field = unique('VEI',['IEV','iev','vei','índice de explosividade vulcânica']);
                if (field && /^\s*[0-8](?=\s|<ref\b|$)/i.test(field.value))
                    changes.push({start:field.keyStart,end:field.keyEnd,text:'IEV'});
            }
            if (canonical === 'info/musical') {
                const field = unique('produção',['produções','producoes','produção original','productions']);
                if (field && (field.value.match(/(?:^|\n|<br\s*\/?>)[ \t]*\*?[ \t]*(?:18|19|20)\d{2}(?!\d)/gi)||[]).length >= 2)
                    changes.push({start:field.keyStart,end:field.keyEnd,text:'produções'});
            }
            if (canonical === 'info/equipe de esporte eletrônico') {
                const field = unique('imagem_tamanho',['imagem-tamanho','imagem tamanho','image_size','imagesize']);
                if (field && /^\s*[1-9]\d{1,3}px\s*$/i.test(field.value))
                    changes.push({start:field.keyStart,end:field.keyEnd,text:'imagem-tamanho'});
            }
            if (canonical === 'info/país') {
                const old = parsed.fields.filter(field=>field.key==='moedaISO');
                const active = parsed.fields.filter(field=>field.key==='moeda_ISO');
                if (old.length===1 && active.length===1 && /^[A-Z]{3}$/.test(old[0].value.trim()) &&
                    old[0].value.trim()===active[0].value.trim()) {
                    const field = old[0];
                    if (raw[field.start-1]==='|') changes.push({start:field.start-1,end:field.end,text:''});
                }
            }
            if (cfg.automaticInfoboxValues !== false && cfg.infoboxFlags !== false &&
                ['info/programa de rádio','info/televisão','info/série de televisão'].includes(canonical)) {
                const field = unique('país',['pais','country']);
                const value = field?.value.trim();
                if (value && (/^\{\{POR\}\}$/i.test(value) ||
                    /^\{\{flagicon\|Portugal\}\}[ \t]+\[\[Portugal\]\]$/i.test(value))) {
                    const next = field.value.replace(/\S[\s\S]*\S|\S/, '[[Portugal]]');
                    changes.push({start:field.valueStart,end:field.valueEnd,text:next});
                }
            }
        }
        const safe = changes.filter(change=>!context.blocked(node.start+change.start,node.start+change.end));
        if (safe.length) edits.push(v2221LayoutEdit(node.start,node.end,t(raw,safe),
            'v26-verified-template-fields',safe.length,{owner:parsed.title}));
    }
    return edits;
}

function v26LayoutCategoryCalls(source, context, dynamic = true) {
    const category = /\[\[[ \t]*(?:Categoria|Category|Cat)[ \t]*:[ \t]*([^\[\]{}|<>\r\n]+)(?:\|((?:[^\[\]{}<>\r\n]|\{\{[ \t]*(?:PAGENAME|NOMEDAPÁGINA)[ \t]*\}\})*))?\]\]/gi;
    const rows = [];
    for (const match of context.view.matchAll(category)) {
        const start = match.index;
        const end = start + match[0].length;
        if ((!dynamic && /[{}]/.test(match[2] || '')) ||
            source[start-1] === '[' || source[end] === ']' ||
            !/^[ \t]*$/.test(context.view.slice(source.lastIndexOf('\n',start-1)+1,start)) ||
            !/^[ \t\r]*$/.test(context.view.slice(end,source.indexOf('\n',end)<0?source.length:source.indexOf('\n',end))) ||
            !v2221LayoutOutside(context,start,end)) continue;
        rows.push({start,end,raw:source.slice(start,end),role:'category'});
    }
    return rows;
}

function v26LayoutCategoryRepairs(source, cfg, context) {
    if (cfg.categories === false || cfg.endMatter === false || v251LayoutSensitiveTail(source)) return [];
    const edits = [];
    for (const match of context.view.matchAll(/^\[\[CategoriÁtomos(?:\|[^\[\]{}<>\r\n]*)?\]\][ \t]*(?=\r?$)/gm)) {
        const start = match.index, end = start + match[0].length;
        if (!/^[\s]*(?:\[\[(?:Categoria|Category):[^\[\]\r\n]+\]\][\s]*)*$/i.test(source.slice(end)) ||
            !v2221LayoutOutside(context,start,end)) continue;
        edits.push(v2221LayoutEdit(start+2,start+10,'Categoria:', 'v26-explicit-category-namespace',1,{keyPreserved:true}));
    }
    const rows = v26LayoutCategoryCalls(source,context,false);
    for (const row of rows) {
        const mark = row.raw.indexOf('\u200e');
        if (mark<0 || !/:(?:Consolas de jogos eletrónicos da sétima geração|Filmes premiados com o BAFTA de melhor filme em língua não inglesa)\u200e(?=[|\]])/u.test(row.raw)) continue;
        edits.push(v2221LayoutEdit(row.start+mark,row.start+mark+1,'','v26-category-title-direction-mark',1,{keyPreserved:true}));
    }
    if (rows.length < 2 || source.slice(rows.at(-1).end).trim()) return edits;
    const contiguous = [rows.at(-1)];
    for (let at=rows.length-2;at>=0;at--) {
        if (source.slice(rows[at].end,contiguous.at(-1).start).trim()) break;
        contiguous.push(rows[at]);
    }
    const repeated = new Set();
    for (const row of contiguous.reverse()) {
        if (repeated.has(row.raw)) edits.push(v2221LayoutEdit(row.start,row.end,'','v26-identical-footer-category',1,{keyPreserved:true}));
        repeated.add(row.raw);
    }
    return edits;
}

function v26LayoutImageFields(source, options, context) {
    if (options.images === false || options.markup === false || !/\|[ \t]*(?:miniaturada|miniatura|thumb|thumbnail)[ \t]*(?=\||\]\])/i.test(source)) return [];
    const edits = [];
    for (const match of context.view.matchAll(/^\[\[(?:Ficheiro|Arquivo|Imagem|File|Image):[^\r\n]+\]\][ \t]*(?=\r?$)/gmi)) {
        const start = match.index, end = start + match[0].trimEnd().length;
        if (!v2221LayoutOutside(context,start,end)) continue;
        const raw = source.slice(start,end);
        const parts = f(raw.slice(2,-2));
        if (!parts || parts.length < 3 || /[{}<>\[\]]/.test(parts[0].text)) continue;
        const mode = field => /^(?:thumb|thumbnail|miniatura|miniaturadaimagem|miniaturada|frame|framed|moldura|sem[ _]moldura|frameless)$/i.test(field.text.trim());
        const modes = parts.slice(1).filter(mode);
        const caption = parts.at(-1).text.trim();
        if (!caption || mode(parts.at(-1)) || /^(?:[\w-]+\s*=|\d+x?\d*px$|(?:esquerda|direita|left|right|center|centro|none|nenhum|borda|border)$)/i.test(caption)) continue;
        if (modes.length === 1 && /^miniaturada$/i.test(modes[0].text.trim()) &&
            parts.some(part=>/^\s*[1-9]\d{1,3}px\s*$/i.test(part.text))) {
            const part=modes[0];
            edits.push(v2221LayoutEdit(start+2+part.start,start+2+part.end,part.text.replace(/miniaturada/i,'miniatura'),
                'v26-unambiguous-thumbnail-option',1,{captionPreserved:true}));
        } else if (modes.length>1 && /^(?:thumb|thumbnail|miniatura|miniaturadaimagem)$/i.test(modes[0].text.trim()) &&
            modes.every(field=>field.text.trim().toLowerCase()===modes[0].text.trim().toLowerCase())) {
            for (const part of modes.slice(1)) edits.push(v2221LayoutEdit(start+1+part.start,start+2+part.end,'',
                'v26-repeat-thumbnail-option',1,{captionPreserved:true}));
        }
    }
    return edits;
}

function v26LayoutEmptyItems(source, options, context) {
    if (options.automaticProseGaps === false || options.markup === false) return [];
    const edits = [];
    for (const match of context.view.matchAll(/^[*;][ \t]*(?=\r?$)/gm)) {
        const start=match.index,end=start+match[0].length;
        const previousStart=start>1?source.lastIndexOf('\n',start-2)+1:0;
        if (start===0 || !/^[ \t\r]*$/.test(context.view.slice(previousStart,start-1))) continue;
        const newline=source.indexOf('\n',end);
        if (newline<0 || !/^[ \t\r]*(?:\n|$)/.test(context.view.slice(newline+1)) ||
            !v2221LayoutOutside(context,start,end)) continue;
        edits.push(v2221LayoutEdit(start,end,'','v26-empty-isolated-list-marker',1,{contentPreserved:true}));
    }
    return edits;
}

function v26LayoutAdditions(source, options = {}) {
    if (options.namespaceNumber !== 0 || options.sectionOnly || options.pageRedirect || options.pageDisambiguation ||
        !/\{\{|\[\[|^[*;][ \t]*$/m.test(source) || v251DraftRedirect(source)) return [];
    const context = v2221LayoutContext(source);
    const candidates = [
        ...v26LayoutTemplateFields(source,options,context),
        ...v26LayoutCategoryRepairs(source,options,context),
        ...v26LayoutImageFields(source,options,context),
        ...v26LayoutEmptyItems(source,options,context)
    ];
    const edits=[];
    for(const edit of candidates.sort((a,b)=>a.start-b.start||a.end-b.end))
        if(!edits.length||edit.start>=edits.at(-1).end) edits.push(edit);
    return edits;
}

function v26PortalCleanup(source, options) {
    if (options.endMatter === false || options.portals === false || !/\{\{[ \t]*Portal3[ \t]*\|/i.test(source)) return [];
    const context = v2221LayoutContext(source);
    const edits = [];
    for (const node of context.nodes) {
        const body = source.slice(node.start,node.end);
        if (!/(?:\|[ \t]*\}\}|Rleigião)/iu.test(body) || !v2221LayoutNamed(body,['Portal3']) || !v2222LayoutLoose(source,node) ||
            /[<>{}\[\]\r\n]/.test(body.slice(2,-2))) continue;
        const fields = v2221LayoutFields(body)?.fields;
        if (!fields?.length || !fields.every(field=>field.positional)) continue;
        let end = fields.length;
        while (end > 0 && !fields[end-1].value.trim()) end--;
        if (!end || fields.slice(0,end).some(field=>!field.value.trim())) continue;
        const verifiedReligion = fields.some(field=>/^religião$/iu.test(field.value.trim()));
        const corrections = [];
        if (verifiedReligion) for (const field of fields.slice(0,end)) {
            if (/^rleigião$/iu.test(field.value.trim()))
                corrections.push({start:1+field.part.start,end:2+field.part.end,text:''});
        }
        if (end<fields.length) corrections.push({start:1+fields[end].part.start,end:body.length-2,text:''});
        if (corrections.length) edits.push(v2221LayoutEdit(node.start,node.end,t(body,corrections),
            'v26-verified-portal-slot-cleanup',corrections.length,{namedSlotsPreserved:true}));
    }
    return edits;
}

function v26PortalIdentity(value) {
    const key = String(value).trim().replaceAll('_',' ').toLocaleLowerCase('pt');
    switch (key) {
        case 'asteca':
        case 'astecas': return 'Astecas';
        case 'dc':
        case 'dc comics': return 'DC Comics';
        case 'bd': return 'Banda desenhada';
        case 'trem':
        case 'trens':
        case 'comboio':
        case 'comboios':
        case 'ferrovia': return 'Trens';
        case 'país':
        case 'países': return 'Países';
        case 'série de televisão':
        case 'séries de televisão': return 'Séries de televisão';
        default: return null;
    }
}

function v26PortalTopicRows(source, options, nodes) {
    if (/^(?:lista|listas|anexo)(?:[ _: ]|$)/i.test(options.pageTitle||'') || !/\[\[[ \t]*(?:Categoria|Category)[ \t]*:/i.test(source)) return [];
    const categories = v222InferenceCategories(source).map(row => row.title);
    if (!categories.length) return [];
    const boxes = nodes.map(node=>({node, box:v2221InfoboxRead(source.slice(node.start,node.end))}))
        .filter(({box})=>/^(?:Info(?:\/| )|Infobox\b|Speciesbox$)/iu.test(box?.title || ''));
    if (!boxes.length || boxes.length>2 ||
        boxes.length===2 && !boxes.every(({box})=>/^Info\/(?:Programa de rádio|Televisão|Série de televisão)$/iu.test(box.title))) return [];
    const lead = v222InferenceOpening(source);
    const topics = [];
    const emit = (portal, owner) => topics.push({portal,owner,kind:'v26-template-and-category'});
    for (const {box} of boxes) {
        const title = box.title;
        if (/^Info\/Discografia de artista$/iu.test(title) && categories.some(name=>/^Discografias(?: |$)/iu.test(name))) emit('Música',title);
        if (/^Info\/Telescópio$/iu.test(title) && categories.some(name=>/^(?:Telescópios|Observatórios)(?: |$)/iu.test(name))) emit('Astronomia',title);
        if (/^Info\/Navio$/iu.test(title) && categories.some(name=>/^(?:Navios|Transatlânticos)(?: |$)/iu.test(name))) emit('Náutico',title);
        if (/^Info\/Televisão\/Temporada$/iu.test(title) &&
            categories.some(name=>/^Temporadas de (?:séries|programas) de televisão(?: |$)/iu.test(name))) emit('Séries de televisão',title);
        if (/^Info\/(?:Acidente aéreo|Acidente a[ée]reo)$/iu.test(title) &&
            categories.some(name=>/^(?:Acidentes e incidentes (?:aéreos|envolvendo)|(?:Acidentes|Incidentes) aeronáuticos)(?: |$)/iu.test(name))) {
            emit('Aviação',title);
            const location=box.fields.filter(field=>/^(?:local|local do acidente|localização)$/.test(field.key)&&field.value.trim());
            if (location.length===1 && /\b(?:Antártida|Antártica)\b/iu.test(location[0].value) &&
                categories.some(name=>/\b(?:Antártida|Antártica)\b/iu.test(name))) emit('Antártida',title);
        }
        if (/^Info\/Torneio de futebol$/iu.test(title) && categories.some(name=>/\bfutebol\b/iu.test(name))) {
            emit('Futebol',title);
            for (const country of ['Brasil','Estados Unidos'])
                if(categories.some(name=>new RegExp('(?:de |d[oa]s? )'+country+'$', 'iu').test(name)&&/\bfutebol\b/iu.test(name))) emit(country,title);
        }
        if (/^Info\/Estação REFER$/iu.test(title) && categories.some(name=>/^Estações ferroviárias (?:de|do|da|dos|das) /iu.test(name))) {
            emit('Trens',title);
            if (box.fields.some(field=>field.key==='concelho'&&field.value.trim()) &&
                categories.some(name=>/^Fundações em Portugal(?: |$)/iu.test(name))) emit('Portugal',title);
        }
        if (/^Info\/Pr[êé]mios$/iu.test(title) &&
            categories.some(name=>/^Categorias de premiação do Óscar$/iu.test(name)) &&
            categories.some(name=>/^Pr[êé]mios de cinema(?: |$)/iu.test(name))) emit('Cinema',title);
        if (/^Info\/Organização$/iu.test(title) && /\bconcurso (?:internacional )?de beleza\b/iu.test(lead) &&
            categories.some(name=>/^Miss Universo$/iu.test(name))) emit('Concursos de beleza',title);
        if (/^Info\/futebol\/clássico$/iu.test(title) &&
            categories.some(name=>/^Clássicos do futebol(?: |$)/iu.test(name))) emit('Futebol',title);
        if (/^Info\/Programa de rádio$/iu.test(title) &&
            categories.some(name=>/^(?:Programas de rádio|[12]\d{3} na rádio)(?: |$)/iu.test(name))) {
            emit('Rádio',title);
            const countries=boxes.flatMap(({box})=>box.fields.filter(field=>/^(?:país|pais|country)$/.test(field.key)&&field.value.trim()).map(field=>field.value.trim()));
            if (countries.length && countries.every(value=>/^(?:\[\[Portugal\]\]|Portugal|\{\{POR\}\}|\{\{flagicon\|Portugal\}\}[ \t]+\[\[Portugal\]\])$/i.test(value)) &&
                categories.some(name=>/\b(?:rádio em|programas de rádio de) Portugal$/iu.test(name))) emit('Portugal',title);
        }
        if (/^Speciesbox$/i.test(title) && /mamífero/iu.test(lead) &&
            categories.some(name=>/^Mamíferos(?: |$)/iu.test(name))) {
            for (const label of ['Biologia','Zoologia','Mamíferos']) emit(label,title);
        }
    }
    return topics;
}

function v26HasProtectedPortal(source) {
    if (!/\{\{[ \t]*(?:(?:Predefinição|Template)[ \t]*:[ \t]*)?(?:Navboxes|Bloco[ _]de[ _]navega[cç][aã]o|Barra[ _]de[ _]portal|Portal[ _]bar)[ \t]*\|/i.test(source)) return false;
    const presence = v2221LayoutPortalPresence(source);
    return presence.any.some(portal=>portal.nestedFooterPortal) ||
        presence.loose.some(portal=>v2221LayoutNamed(source.slice(portal.start,portal.end),['Barra de portal','Portal bar']));
}

function v26BiographyPortalSubject(source, options, box, hasIdentity, matchesTitle) {
    if (!options.pageTitle || hasIdentity) return true;
    const names = box.fields.filter(field => /^(?:nome(?:[ _](?:completo|comp|de nascimento))?|nometenista|name|full_name|birth_name)$/iu.test(field.key)
        && field.value.trim());
    if (names.length) return matchesTitle({
        fields:names.map(field=>({key:'nome',value:field.value.trim()}))
    },options.pageTitle);
    // A box backed by Wikidata for the page itself has no explicit name to compare.
    if (/^info\/biografia\/wikidata$/iu.test(box.name) &&
        !box.fields.some(field=>/^(?:qid|wikidata|entity|entityid|id)$/i.test(field.key)&&field.value.trim()))
        return true;
    const lead = /^[ \t\r\n]*'''([^'\r\n]+)'''/.exec(oa(source.slice(box.node.end,box.node.end+2048)));
    if (!lead || !matchesTitle({fields:[{key:'nome',value:lead[1]}]},options.pageTitle)) return false;
    return box.fields.some(field => /^(?:nascimento(?:[ _]data)?|data[ _]de[ _]nascimento|data[ _]nascimento|datadenascimento|birth[ _]date)$/iu.test(field.key)
        && field.value.trim());
}

function v26SkipGenericPortal(source, candidate) {
    const name = String(candidate).trim().toLocaleLowerCase('pt');
    if (!['jogos','esportes','desporto'].includes(name)) return false;
    const view = oa(source);
    const active = [];
    for (const row of view.matchAll(/^\{\{(?:Portal3?|Portal2|Barra de portal)[ \t]*\|([^{}\r\n]*)\}\}[ \t]*(?=\r?$)/gmi)) {
        const context = de(view,row.index);
        if (context.html.length||context.tables.length||context.templates.length||context.links.length||context.external.length) continue;
        const parts = J(row[0].trim());
        if (!parts.unsafe) active.push(...[...parts.slots.values()].map(field=>String(v23PortalDisplayIdentity(field.value)).toLocaleLowerCase('pt')));
    }
    if (!active.length) return false;
    const categories = v222InferenceCategories(source);
    if (name==='jogos') {
        return active.includes('jogos eletrônicos') &&
            categories.some(cat=>/^(?:Jogos eletrônicos|Videojogos)(?: |$)/iu.test(cat.title)) &&
            !categories.some(cat=>/^Jogos (?:de cartas|de tabuleiro|tradicionais)(?: |$)/iu.test(cat.title));
    }
    return active.some(portal=>/^(?:futebol|t[eêé]nis|basquetebol|voleibol|natação|patinação artística|ciclismo)$/iu.test(portal)) &&
        categories.some(cat=>/^(?:Clubes de futebol|Jogadores de basquete|Tenistas|Nadadores|Ciclistas)(?: |$)/iu.test(cat.title)) &&
        !categories.some(cat=>/^(?:Clubes poliesportivos|Clubes multidesportivos|Desportistas de várias modalidades)(?: |$)/iu.test(cat.title));
}

function patchFactory(source) {
    const helpers = [v26ParseGalleryCaption,v26LayoutTemplateFields,v26LayoutCategoryCalls,v26LayoutCategoryRepairs,
        v26LayoutImageFields,v26LayoutEmptyItems,v26LayoutAdditions,v26PortalCleanup,
        v26PortalIdentity,v26PortalTopicRows,v26HasProtectedPortal,v26BiographyPortalSubject,v26SkipGenericPortal];
    source=replaceOnce(source,'function v2222LayoutInlineSisterEdits(',()=>
        helpers.map(fn=>fn.toString()).join('\n')+'\nfunction v2222LayoutInlineSisterEdits(');
    source=wrap(source,'v2222LayoutInlineSisterEdits','(source,options={})',`
        const edits=v26Original_v2222LayoutInlineSisterEdits(source,options);
        return edits.concat(v26LayoutAdditions(source,options).filter(next=>!edits.some(edit=>edit.start<next.end&&next.start<edit.end)));
    `);
    source=wrap(source,'v2221LayoutCategoryItems','(source,context)',`
        const existing=v26Original_v2221LayoutCategoryItems(source,context);
        return existing.concat(v26LayoutCategoryCalls(source,context).filter(row=>row.raw.includes('{'+'{')&&!existing.some(old=>old.start===row.start))).sort((a,b)=>a.start-b.start);
    `);
    source=wrap(source,'v2222LayoutPortalEdits','(source,options={})',`
        const cleanup=v26PortalCleanup(source,options);
        if(!cleanup.length)return v26Original_v2222LayoutPortalEdits(source,options);
        const next=t(source,cleanup);
        const merged=v26Original_v2222LayoutPortalEdits(next,options);
        if(!merged.length)return cleanup;
        return [v2221LayoutEdit(0,source.length,t(next,merged),'v26-portal-layout',cleanup.concat(merged).reduce((n,edit)=>n+edit.count,0),
            {namedSlotsPreserved:true,commentBytesPreserved:true})];
    `);
    source=beforeBody(source,'v25KnownPortalIdentity',([value])=>`const linked=v26PortalIdentity(${value});if(linked)return linked;`);
    source=wrap(source,'v25SubjectPortalCandidates','(source,options,nodes)',`
        return v26Original_v25SubjectPortalCandidates(source,options,nodes).concat(v26PortalTopicRows(source,options,nodes));
    `);
    source=wrap(source,'v2221FocusedPortalCandidates','(source,options={})',`
        return v26Original_v2221FocusedPortalCandidates(source,options).filter(item=>!v26SkipGenericPortal(source,item.portal));
    `);
    source=beforeBody(source,'v2221FocusedPortalsPlan',([value])=>
        `if(v26HasProtectedPortal(${value}))return v222EditsPlan(${value},[]);`);
    source=beforeBody(source,'v222InferencePortalEdits',([value])=>
        `if(v26HasProtectedPortal(${value}))return [];`);
    source=replaceOnce(source,'v2222LayoutInlinePlan:v2222LayoutInlinePlan,',m=>m+'v26SkipGenericPortal:v26SkipGenericPortal,v26BiographyPortalSubject:v26BiographyPortalSubject,');
    return source;
}

function patchCore(source) {
    source=beforeBody(source,'v251KnownFooterRole',([raw])=>`
        if(/^\\{\\{\\s*(?:Título em itálico|Italic title)\\s*\\}\\}$/i.test(${raw}))return "boundary";
        if(/^\\{\\{\\s*(?:Forças Armadas de Portugal|Cetáceos)\\s*\\}\\}$/i.test(${raw}))return "navbox";
    `);
    source=beforeBody(source,'v2216BaselineOrderFooter',([value])=>`
        if(/^\\{\\{[ \\t]*(?:Título em itálico|Italic title)[ \\t]*\\}\\}[ \\t]*$/im.test(${value}))return ${value};
    `);
    source=beforeBody(source,'portalIdentity',([value])=>`
        const verified=({"asteca":"astecas","trem":"trens","comboio":"trens","comboios":"trens","ferrovia":"trens",
            "dc":"dc comics","bd":"banda desenhada","país":"países","série de televisão":"séries de televisão"})[norm(${value})];
        if(typeof verified==="string")return verified;
    `);
    const rules=/([\w$]+)\.v24MilitaryCountry\(/.exec(source)?.[1];
    assert(rules,'Missing catalogue access');
    source=beforeBody(source,'v211AppendConfirmedPortals',([value,,,candidates])=>`
        ${candidates}=${candidates}.filter(candidate=>!${rules}.v26SkipGenericPortal(${value},candidate));
    `);
    source=replaceOnce(source,'a=v2217PortalFieldReader(t);if(r&&cfg.automaticBiographyPortals!==false){',
        ()=>'a=v2217PortalFieldReader(t);if(r&&cfg.automaticBiographyPortals!==false&&'+rules+'.v26BiographyPortalSubject(e,cfg,t,v220BioHumanProof(e,cfg),biographySubjectMatchesTitle)){');
    source=replaceOnce(source,/(\b(?:[\w$]+),([\w$]+)\.namespaceNumber===0\?[\w$]+:v2217PortalCandidates)(\])/,
        (_match,prefix,cfg,suffix)=>prefix+',...('+cfg+'.namespaceNumber===0?[v2217PortalCandidates]:[])'+suffix);
    return source;
}

module.exports = { patchCore, patchFactory };
