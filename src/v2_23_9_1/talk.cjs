'use strict';

const assert = require('node:assert/strict');
const { parse } = require('@babel/parser');
const { saveSafeJavaScript } = require('../../scripts/v2215_compact.cjs');
const projects = require('./project_aliases.json');

function replaceOnce(source, old, next) {
    assert.equal(source.split(old).length, 2, 'Missing or ambiguous discussion source span: ' + old.slice(0, 120));
    return source.replace(old, () => next);
}

function patchFunction(source, name, edit) {
    const start = source.indexOf('function ' + name + '(');
    // Locate the declaration inside its original scope without reparsing the whole bundle.
    const boundary = source.indexOf('}function ', start);
    assert(start >= 0 && boundary > start, name);
    const rough = source.slice(start, boundary + 1);
    const [node] = parse(rough).program.body;
    assert.equal(node.id.name, name);
    return source.slice(0, start) + edit(rough.slice(0, node.end)) + source.slice(start + node.end);
}

const helpers = String.raw`
const v22391ProjectNames = new Set(V22391_REGISTERED);
const v22391ProjectAliases = V22391_ALIASES;
const v22391ForeignProjectNames = Object.freeze({
    deportes: 'Esporte',
    deportos: 'Esporte',
    'ciencia da computacao': 'Ciência da computação',
});

function v22391ProjectSpelling(value) {
    return value.normalize('NFC').replace(/_/g, ' ').trim().replace(/[ \t]+/g, ' ').toLocaleLowerCase('pt');
}

// Match the two case attempts made by the native assessment module. A common
// target page is insufficient because separate marks can share that page.
function v22391ProjectTarget(value) {
    const original = value.normalize('NFC').trim();
    if (!original) return null;
    const spelling = v22391ProjectSpelling(original);
    const name = Object.hasOwn(v22391ForeignProjectNames, spelling)
        ? v22391ForeignProjectNames[spelling] : original;
    const [head, ...tail] = name;
    const rest = tail.join('');
    for (const first of [head.toLocaleLowerCase('pt'), head.toLocaleUpperCase('pt')]) {
        const native = first + rest;
        if (Object.hasOwn(v22391ProjectAliases, native)) return v22391ProjectAliases[native];
        if (v22391ProjectNames.has(native)) return native;
    }
    return null;
}

function v22391ProjectKey(value) {
    const target = v22391ProjectTarget(value);
    return target === null ? 'literal:' + value.normalize('NFC').trim() : 'native:' + target;
}

function v22391ProjectName(value) {
    return value && !/^[?\d]+$/.test(value) && !/[{}\[\]<>|#:=\r\n]/.test(value);
}

function v22391ProjectRegistered(value) {
    return v22391ProjectTarget(value) !== null;
}

function v22391ProjectSlotRepair(raw) {
    const unchanged = { raw, count: 0, blocked: false };
    const parsed = v2222TalkParts(raw);
    if (!parsed || parsed.fields.length > 256) return unchanged;
    const fields = parsed.fields;
    const numeric = fields.filter(field => /^\d+$/.test(field.key));
    const first = numeric.find(field => field.key === '1');
    if (!first) return unchanged;
    const literal = field => field && v2222CommentView(field.value).trim();
    const leading = literal(first);
    const shifted = v22391ProjectName(leading) && v22391ProjectRegistered(leading);
    const opaque = shifted ? { ...unchanged, blocked: true } : unchanged;
    if ((!shifted && leading !== '?') || numeric.length < 2 || numeric.some(field => !field.positional) ||
        fields.some(field => field.key === 'qualidade')) return opaque;

    const skipped = new Set();
    for (let index = shifted ? 0 : 1; index < numeric.length;) {
        const field = numeric[index];
        const name = literal(field);
        if (index && name === '?' && !skipped.size && !field.part.includes('<!--') &&
            (index === numeric.length - 1 ? shifted : v22391ProjectRegistered(literal(numeric[index + 1])))) {
            skipped.add(field);
            index++;
            continue;
        }
        const importance = literal(numeric[index + 1]);
        if (!v22391ProjectName(name) || importance === undefined || !/^[?1-4]?$/.test(importance)) return opaque;
        index += 2;
    }
    if (!shifted && !skipped.size) return unchanged;
    return {
        raw: '{{' + parsed.header + (shifted ? '|?' : '') +
            fields.filter(field => !skipped.has(field)).map(field => '|' + field.part).join('') + '}}',
        count: Number(shifted) + skipped.size,
        blocked: false,
    };
}

function v22391ProjectDisplay(value) {
    const spelling = v22391ProjectSpelling(value);
    return Object.hasOwn(v22391ForeignProjectNames, spelling) ? v22391ForeignProjectNames[spelling] : value;
}

function v22391ProjectPut(map, project) {
    const key = v22391ProjectKey(project.name);
    const current = map.get(key);
    if (current && current.rating !== '?' && project.rating !== '?' && current.rating !== project.rating) return false;
    if (!current) map.set(key, { ...project, name: v22391ProjectDisplay(project.name) });
    else if (current.rating === '?' && project.rating !== '?') map.set(key, { ...current, rating: project.rating });
    return true;
}
`;

function patchFactory(source) {
    const declarations = helpers.replace('V22391_REGISTERED', JSON.stringify(projects.registered))
        .replace('V22391_ALIASES', JSON.stringify(projects.aliases));
    const marker = 'function v2222TalkProjectPrerequisite(';
    source = replaceOnce(source, marker, saveSafeJavaScript(declarations).code + '\n' + marker);
    source = replaceOnce(source, 'const Vr={', 'const Vr={v22391ProjectKey,v22391ProjectSlotRepair,v22391ProjectPut,' );
    source = patchFunction(source, 'v2222TalkProjectPrerequisite', body => {
        body = replaceOnce(body, 'const t=v2222TalkParts(e);',
            'const recovery=v22391ProjectSlotRepair(e);if(recovery.blocked)return recovery;e=recovery.raw;const t=v2222TalkParts(e);');
        body = replaceOnce(body, 'if(!r.length)return{raw:e,count:0};', 'if(!r.length)return recovery;');
        return replaceOnce(body, 'count:r.length+a', 'count:r.length+a+recovery.count');
    });
    source = patchFunction(source, 'v2221LayoutTalkProject', body => {
        body = replaceOnce(body, 'e=t.raw;const n=', 'e=t.raw;if(t.blocked)return{mergeable:false,raw:e,slots:null,changes:0,opaque:true};const n=');
        return replaceOnce(body, '!n||!n.trim()||/[{}\\[\\]<>\\r\\n]/.test(n)',
            'typeof n!==\'string\'||!v22391ProjectName(n.trim())');
    });
    source = patchFunction(source, 'v2221LayoutTalkEdits', body =>
        replaceOnce(body, "const r=n.get(e.name);if(r&&r.rating!=='?'&&e.rating!=='?'&&r.rating!==e.rating)t=false;if(!r||r.rating==='?')n.set(e.name,e)",
            'if(!v22391ProjectPut(n,e))t=false'));
    source = patchFunction(source, 'v2221TalkAdditionsPlan', body =>
        replaceOnce(body, "identity=e=>e.normalize('NFC').toLocaleLowerCase('pt')", 'identity=v22391ProjectKey'));
    for (const name of ['v2222TalkArticleHeaderEdits', 'v2222TalkUncollectedProjectOwner']) {
        source = patchFunction(source, name, body =>
            replaceOnce(body, 'v2221LayoutContext(e)', 'v2221LayoutContext(v2222CommentView(e))'));
    }
    source = patchFunction(source, 'v2222CountTalkMergeProjects', body => {
        body = replaceOnce(body, 'const e=v2222TalkParts(n.raw);',
            'const recovery=v22391ProjectSlotRepair(n.raw);if(recovery.blocked)return false;const e=v2222TalkParts(recovery.raw);');
        body = replaceOnce(body, 'r.push({call:n,p:e,', 'r.push({call:n,p:e,recovery,');
        body = replaceOnce(body, "const e=i.get(t.name);if(e&&e!=='?'&&t.rating!=='?'&&e!==t.rating)return false;if(!e||e==='?')i.set(t.name,t.rating)",
            'if(!v22391ProjectPut(i,t))return false');
        body = replaceOnce(body, "JSON.stringify([...i])", "JSON.stringify([...i.values()].map(e=>[e.name,e.rating]))");
        return replaceOnce(body, "const c=r[0].p.fields.filter",
            "for(const item of r)for(let index=0;index<item.recovery.count;index++)n('project-slot-repair',item.call);const c=r[0].p.fields.filter");
    });
    return patchFunction(source, 'v2222CountTalkFields', body => replaceOnce(body,
        'const r=v2222TalkParts(e.raw),o=v2222TalkParts(t.raw);',
        "const recovery=e.family==='Marca de projeto'?v22391ProjectSlotRepair(e.raw):{raw:e.raw,count:0};" +
        "for(let index=0;index<recovery.count;index++)n('project-slot-repair',e);const r=v2222TalkParts(recovery.raw),o=v2222TalkParts(t.raw);"));
}

function patchCore(source) {
    const factory = /const (\w+)=root\.RevisaWikiRulesV222\.factory\(\{V222_CATALOG:/.exec(source)?.[1];
    assert(factory, 'Missing rules module binding');
    source = patchFunction(source, 'v2216TalkProjectRecord', body => {
        body = replaceOnce(body, 'let n=v2216LayoutSlots(t.raw);',
            'const recovery=' + factory + '.v22391ProjectSlotRepair(t.raw);if(recovery.blocked)return null;let n=v2216LayoutSlots(recovery.raw);');
        return replaceOnce(body, '!t||!t.trim()||/[{}\\[\\]<>\\n]/.test(t)',
            "!t||!t.trim()||/^[?\\d]+$/.test(t.trim())||/[{}\\[\\]<>\\n]/.test(t)");
    });
    source = patchFunction(source, 'v2216TalkProjects', body => replaceOnce(body,
        "const e=t.name.normalize('NFC').toLocaleLowerCase('pt'),n=a.get(e);if(n&&n.rating!=='?'&&t.rating!=='?'&&n.rating!==t.rating)return[];if(!n)a.set(e,{...t});else if(n.rating==='?'&&t.rating!=='?')n.rating=t.rating",
        'if(!' + factory + '.v22391ProjectPut(a,t))return[]'));
    return patchFunction(source, 'v2217TalkBotEdits', body => replaceOnce(body,
        'const e=v2216LayoutSlots(n.raw);',
        'const recovery=' + factory + '.v22391ProjectSlotRepair(n.raw);if(recovery.blocked)continue;const e=v2216LayoutSlots(recovery.raw);'));
}

module.exports = { patchCore, patchFactory };
