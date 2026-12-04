'use strict';

// Portuguese Wikispecies 69326509 reads only positional field 1.
// The English standalone box reads additional fields and has a search
// default. Keep standalone calls intact and move only the native shape.
function patchWikispeciesLayout(factory, replaceOnce) {
    const sister = "return rt(e)||v2221LayoutNamed(e,['Correlatos','Wikiversidade','Wikinotícias'])}";
    const supportedBox = String.raw`||v2221LayoutNamed(e,['Wikispecies'])&&
        !!v2221LayoutFields(e)?.fields.every(field=>field.key==='1'&&
            /^[^{}<>\[\]|\r\n]+$/u.test(field.value.trim()))`;
    let source = replaceOnce(factory, sister, sister.slice(0, -1) + supportedBox + '}');

    // English Wikispecies inline 1350885891 and Portuguese
    // Wikispecies-inline 61595533 pass the same literal arguments through.
    const inline = "const i=e.slice(o.start,o.end);if(!v2221LayoutNamed(i,['Commonscat em linha','Commonscat-inline'])";
    const alias = String.raw`const i=e.slice(o.start,o.end);
        if(cfg.multilingual!==false&&v2221LayoutNamed(i,['Wikispecies inline'])&&v2221LayoutOutside(t,o.start,o.end)){
            const fields=v2221LayoutFields(i)?.fields;
            if(fields?.some(field=>field.key==='1')&&fields.every(field=>['1','2'].includes(field.key)&&
                /^[^{}<>\[\]|\r\n]+$/u.test(field.value.trim()))){
                const renamed=i.replace(/^(\{\{[ \t]*)[^|{}\r\n]+?(?=[ \t]*(?:\||\}\}))/u,'$1Wikispecies-inline');
                if(renamed!==i)r.push(v2221LayoutEdit(o.start,o.end,renamed,
                    'whole-wikispecies-inline-alias',1,{linkArgumentsPreserved:true}));
            }
            continue;
        }
        if(!v2221LayoutNamed(i,['Commonscat em linha','Commonscat-inline'])`;
    return replaceOnce(source, inline, alias);
}

module.exports = { patchWikispeciesLayout };
