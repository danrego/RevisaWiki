'use strict';

// The release builder applies these overlays to the matching readable or compact cores.
function replaceOne(source, anchor, replacement) {
  const match = typeof anchor === 'string' ? source.indexOf(anchor) : source.search(anchor);
  if (match < 0) throw new Error('2.5.1 syntax overlay anchor missing: ' + anchor);
  if (typeof anchor === 'string' && source.indexOf(anchor, match + anchor.length) >= 0) {
    throw new Error('2.5.1 syntax overlay anchor is ambiguous: ' + anchor);
  }
  return source.replace(anchor, replacement);
}

function firstReferenceEndingAfter(refs, offset) {
  let left = 0;
  let right = refs.length;
  while (left < right) {
    const middle = (left + right) >>> 1;
    if (refs[middle].end <= offset) left = middle + 1;
    else right = middle;
  }
  return left;
}

function findProseQuoteEnd(text, start, quote, scope) {
  let end = text.indexOf(quote, start + 1);
  if (quote !== '"' || text[start] !== quote) return end;
  const refs = scope.refs;
  for (let index = firstReferenceEndingAfter(refs, start); end >= 0 && index < refs.length; index++) {
    const ref = refs[index];
    if (ref.openingStart >= end) break;
    if (ref.openingStart > start && end < ref.end && v262SyntaxQuotationOwnerVisible(ref, scope)) {
      end = text.indexOf(quote, ref.end);
    }
  }
  return end;
}

function proseQuotationRanges(start, end, scope) {
  const ranges = [];
  for (let index = firstReferenceEndingAfter(scope.refs, start); index < scope.refs.length; index++) {
    const ref = scope.refs[index];
    if (ref.end > end) break;
    if (ref.openingStart < start || !v262SyntaxQuotationOwnerVisible(ref, scope)) continue;
    if (start < ref.openingStart) ranges.push({ start, end: ref.openingStart, kind: 'quotation' });
    start = ref.end;
  }
  if (start < end) ranges.push({ start, end, kind: 'quotation' });
  return ranges;
}

function imageLineHasInlineStructure(source, start, end, options) {
  const left = source.slice(source.lastIndexOf('\n', start - 1) + 1, start);
  const nextLine = source.indexOf('\n', end);
  const right = source.slice(end, nextLine < 0 ? source.length : nextLine);
  if (/^[ \t]*(?:[;:*#!]|={1,6}(?=\S|[ \t]+\S)|\{\||\|[}|+-])/.test(right)) return true;
  let emphasis = 0;
  for (const match of left.matchAll(/'{2,}/g)) {
    const count = match[0].length;
    if (count === 2) emphasis ^= 1;
    else if (count === 3 || count === 4) emphasis ^= 2;
    else if (count === 5) emphasis ^= 3;
    else return true;
  }
  if (emphasis && /\S/.test(right)) return true;
  if (!/\S/.test(left + right)) return false;
  if (options.some(option => /^(?:linha[ _]*de[ _]*base|top|bottom|text[ _-]?(?:top|bottom)|meio|fundo|topo)$/i.test(option))) {
    return true;
  }
  const framed = options.some(option => /^(?:thumb(?:nail)?|miniatura|frame|framed|moldura|left|right|center|esquerda|direita|centro)$/i.test(option));
  if (framed) return false;
  return options.some(option => /^(?:frameless|sem[ _]?moldura)$/i.test(option) ||
    /^(?:x?\d+(?:x\d+)?)px$/i.test(option) && Math.max(...option.match(/\d+/g).map(Number)) <= 128);
}

function genericBoxHasRowCollision(fields) {
  for (const [name, field] of fields) {
    const heading = /^tópico([1-9][0-9]*)$/.exec(name);
    if (heading && field.value.trim() && fields.get('dados' + heading[1])?.value.trim()) {
      return true;
    }
  }
  return false;
}

function nestedCitationNodes(nodes) {
  const nested = new Set();
  let previousEnd = -1;
  let groupStart = -1;
  let groupEnd = -1;
  for (const node of nodes.slice().sort((first, second) => first.start - second.start || second.end - first.end)) {
    if (node.start !== groupStart) {
      previousEnd = Math.max(previousEnd, groupEnd);
      groupStart = node.start;
      groupEnd = -1;
    }
    if (previousEnd >= node.end) nested.add(node);
    groupEnd = Math.max(groupEnd, node.end);
  }
  return nested;
}

function successionContentNodes(nodes, start, end) {
  let lower = 0;
  let upper = nodes.length;
  while (lower < upper) {
    const middle = (lower + upper) >>> 1;
    if (nodes[middle].start < start) lower = middle + 1;
    else upper = middle;
  }
  const content = [];
  for (let index = lower; index < nodes.length && nodes[index].start < end; index++) {
    if (nodes[index].end <= end) content.push(nodes[index]);
  }
  return content;
}

function observedAnchorIndex(source) {
  const scan = v2217Previous_v24SyntaxScan(source);
  const stray = new Set();
  for (const issue of scan.issues) {
    if (issue.code !== 'syntax-stray-tag' || !/^<\/a\s*>$/i.test(scan.view.slice(issue.start, issue.end))) {
      return null;
    }
    stray.add(issue.start);
  }
  return v219BuildSyntaxContextIndex(source, scan, stray);
}

const verifiedFieldTagOwners = {
  small: { 'info/partido político': 'cores' },
  div: { 'info/companhia aérea': 'hubs secundários', 'info/musical': 'apre notáveis' }
};

function verifiedInfoboxTagEdits(source) {
  if (!/<(?:small|div)\b/i.test(source) || !/\{\{[ \t]*Info\/(?:Partido político|Companhia aérea|Musical)\b/i.test(source)) return [];
  const scan = v24SyntaxScan(source);
  if (scan.html.length !== 1) return [];
  const opening = scan.html[0];
  const owners = verifiedFieldTagOwners[opening.name];
  const token = scan.tokens.find(token => token.start === opening.start);
  if (!owners || !token || token.templateDepth !== 1 || token.linkDepth || token.tableDepth || opening.typo) return [];
  const view = scan.view;
  const owner = v215BraceStructure(view).nodes.find(node =>
    node.size === 2 && node.depth === 0 && node.start < opening.start && opening.end < node.end);
  if (!owner || !/^[ \t]*$/.test(source.slice(source.lastIndexOf('\n', owner.start - 1) + 1, owner.start))) return [];
  const fields = v24SyntaxParts(view.slice(owner.start + 2, owner.end - 2));
  if (!fields || !Object.hasOwn(owners, v24SyntaxName(fields[0].text))) return [];
  const fieldName = owners[v24SyntaxName(fields[0].text)];
  const matching = fields.slice(1).filter(field => v24SyntaxName(field.text.split('=', 1)[0]) === fieldName);
  if (matching.length !== 1) return [];
  const field = matching[0];
  const valueOffset = field.text.indexOf('=') + 1;
  const start = owner.start + 2 + field.start + valueOffset;
  const end = owner.start + 2 + field.end;
  if (!valueOffset || start > opening.start || opening.end >= end || !/\r?\n[ \t]*$/.test(source.slice(start, end))) return [];
  const owned = source.slice(start, end);
  const tail = source.slice(opening.end, end).trimEnd();
  let at = opening.end + tail.length;
  let close = '</' + opening.name + '>';
  if (opening.name === 'small') {
    if (opening.raw !== '<small>' || !/^[ \t]+\([\p{L}\p{M} -]+\)$/u.test(tail)) return [];
  } else {
    if (scan.tokens.some(tag => tag.start > opening.start && tag.start < end && tag.name === opening.name)) return [];
    const attrs = v24SyntaxAttrs(opening.attrs);
    if (!attrs || Object.keys(attrs).some(name => !['class', 'style', 'id', 'lang', 'title'].includes(name)) ||
      Object.values(attrs).some(value => /[{}<>[\]|\r\n]/.test(value))) return [];
    if (!/^[ \t]*\r?\n/.test(tail) || source.slice(start, opening.start).trim()) return [];
    const lines = tail.split(/\r?\n/).map(line => line.trimEnd()).filter(line => line.trim());
    if (!lines.length || lines.some(line => !/^[*#:;]+[ \t]*\S/.test(line))) return [];
    // Leave any existing blank lines on the inside, before the new closing line.
    at = end - owned.match(/[^\r\n]*$/)[0].length;
    close += owned.includes('\r\n') ? '\r\n' : '\n';
  }
  if (!tail || v24SyntaxScan((owned.slice(0, at - start) + close + owned.slice(at - start)).trimStart()).issues.length) return [];
  return [{
    start: at, end: at, text: close, ruleId: 'syntaxFormattingClosers',
    proof: v24SyntaxProof('syntaxFormattingClosers', [
      'single unclosed tag within a verified native infobox field',
      'literal field boundary with no later matching tag',
      'field contents and independent syntax preserved'
    ], { openingStart: opening.start, field: fieldName, tags: [opening.name] })
  }];
}

function patchFactory(source) {
  source = replaceOne(source, 'if(!v242GenericBoxRows(l))return null;',
    'if(genericBoxHasRowCollision(l)||!v242GenericBoxRows(l))return null;');
  source = replaceOne(source, 'function v241PortugueseInfoboxEdit', genericBoxHasRowCollision.toString() + '\nfunction v241PortugueseInfoboxEdit');
  source = replaceOne(source, 'nos?|n\\.º|séc|jan|fev', 'nos?|n\\.º|séc|jr|júnior|snr|jnr|st|jan|fev');
  // A category match starts on its own line. Keep Unicode indentation but never scan the
  // remaining suffix of blank lines again at every subsequent line start.
  return replaceOne(source, '/^\\s*\\[\\[((?:Category|Catégorie|Kategorie|Categoría))',
    '/^[^\\S\\r\\n\\u2028\\u2029]*\\[\\[((?:Category|Catégorie|Kategorie|Categoría))');
}

function patchCore(source, { complete = false } = {}) {
  source = replaceOne(source, 'function v262SyntaxQuotationEnd',
    [firstReferenceEndingAfter, findProseQuoteEnd, proseQuotationRanges].map(helper => helper.toString()).join('\n')
    + '\nfunction v262SyntaxQuotationEnd');
  source = replaceOne(source, 'if(r===null)return e.indexOf(n,t+1);',
    'if(r===null)return findProseQuoteEnd(e,t,n,a);');
  source = replaceOne(source, /if\(r\.name===(["'])ref\1&&!r\.self\)\{if\(!r\.close\)/,
    "if(r.name==='ref'&&r.self&&!r.typo&&v262SyntaxQuoteReferenceAttrs(v24SyntaxAttrs(r.attrs))&&!o.length)t.push({openingStart:r.start,start:r.end,end:r.end});if(r.name==='ref'&&!r.self){if(!r.close)");
  source = replaceOne(source, /if\(([uc])>=0\)\{const e=\{start:a,end:\1\+1,kind:["']quotation["']\};t\.push\(e\);([oi])\.protected\.push\(e\);a=\1\+1;continue\}/,
    (_, end, scope) => {
      const limit = complete ? 'l' : 'c';
      return `if(${end}>=0){const ranges=${limit}===null&&r[a]==='"'&&r[${end}]==='"'&&r.indexOf('"',a+1)!==${end}?proseQuotationRanges(a,${end}+1,${scope}):[{start:a,end:${end}+1,kind:'quotation'}];t.push(...ranges);${scope}.protected.push(...ranges);a=${end}+1;continue}`;
    });
  source = replaceOne(source, 'function v2217SourceImages', imageLineHasInlineStructure.toString() + '\nfunction v2217SourceImages');
  source = replaceOne(source, /if\(!u&&!d&&!([\w$]+)\(t,r,o,c\)\)n\.push\(\{start:r,end:o,raw:s\}\)/,
    (_, protectedImage) => `if(!u&&!d&&!${protectedImage}(t,r,o,c)&&!imageLineHasInlineStructure(e,r,o,c))n.push({start:r,end:o,raw:s})`);
  source = replaceOne(source, 'function v219CitationEmptyPartsPlan',
    nestedCitationNodes.toString() + '\nfunction v219CitationEmptyPartsPlan');
  source = replaceOne(source, /const s=\[\];for\(const t of ([ai])\.nodes\)\{if\(\1\.nodes\.some\(e=>e\.start<t\.start&&e\.end>=t\.end\)\|\|o\.some/,
    (_, parsed) => `const s=[],nested=nestedCitationNodes(${parsed}.nodes);for(const t of ${parsed}.nodes){if(nested.has(t)||o.some`);
  source = replaceOne(source, 'function v2217SuccessionBlocks',
    successionContentNodes.toString() + '\nfunction v2217SuccessionBlocks');
  source = replaceOne(source, 'l=n.filter(e=>e.start>=a.end&&e.end<=o);', 'l=successionContentNodes(n,a.end,o);');
  source = replaceOne(source, 'if(r.some(e=>e.start<t&&e.end>t))continue;',
    'const spans=rangeIndex(r);if(spans.max[rangePosition(t-1,spans)]>t)continue;');
  source = replaceOne(source, 'function v2217NativeTableShadow', observedAnchorIndex.toString() + '\nfunction v2217NativeTableShadow');
  source = replaceOne(source, /const o=v24SyntaxApply\(e,n\);for\(const r of t\.view\.matchAll\(\/\<\\\/a\\s\*\>\/gi\)\)/,
    'const o=v24SyntaxApply(e,n);let anchorIndex;for(const r of t.view.matchAll(/<\\/a\\s*>/gi))');
  source = replaceOne(source, 'const a=v2217Previous_v24SyntaxScan(o.slice(0,r.index));',
    'if(anchorIndex===undefined)anchorIndex=observedAnchorIndex(o);const a=(anchorIndex&&v2239SyntaxContextAt(anchorIndex,r.index))||v2217Previous_v24SyntaxScan(o.slice(0,r.index));');
  source = replaceOne(source, 'function v24SyntaxFormattingEdits',
    'const verifiedFieldTagOwners=' + JSON.stringify(verifiedFieldTagOwners) + ';\n' + verifiedInfoboxTagEdits.toString() + '\nfunction v24SyntaxFormattingEdits');
  source = replaceOne(source, 'function v24SyntaxFormattingEdits(e){const t=v24SyntaxReferences(e),n=[];',
    'function v24SyntaxFormattingEdits(e){const t=v24SyntaxReferences(e),n=verifiedInfoboxTagEdits(e);');
  // Check the actual brace parse before a bad-looking suffix becomes a repair candidate.
  for (const name of ['v24SyntaxTemplateEdits', 'v25SafeMixedTemplateEdits']) {
    const start = source.indexOf('function ' + name + '(');
    if (start < 0) throw new Error('2.5.1 syntax repair route missing: ' + name);
    const end = source.indexOf('function ', start + 'function '.length);
    let body = source.slice(start, end);
    body = replaceOne(body, 'let i;while(i=a.exec(n))', 'let i,closed;while(i=a.exec(n))');
    body = replaceOne(body, 'l=v24SyntaxTemplateProfile(s);',
      'l=v24SyntaxTemplateProfile(s);if(l){closed??=new Set(v215BraceStructure(n).nodes.map(node=>node.start));if(closed.has(e))continue;}');
    source = source.slice(0, start) + body + source.slice(end);
  }
  // At a paired template closer, a preceding pipe belongs to an argument, not to a wikitable.
  const start = source.indexOf('function v219BuildSyntaxContextIndex');
  const end = source.indexOf('function ', start + 'function '.length);
  let body = source.slice(start, end);
  body = replaceOne(body, 'function v219BuildSyntaxContextIndex(e)', 'function v219BuildSyntaxContextIndex(e,observed,strayAnchors)');
  body = replaceOne(body, 'const t=v24SyntaxScan(e);if(t.issues.length&&', 'const t=observed??v24SyntaxScan(e);if(!observed&&t.issues.length&&');
  body = replaceOne(body, 'const n=t.issues.length?v219StructuralReadView(e):t.contextView??t.view;',
    'const n=t.issues.length&&!observed?v219StructuralReadView(e):t.contextView??t.view;');
  body = replaceOne(body, 'else return null;if(!remember(', `else if(!strayAnchors?.has(${complete ? 'i' : 'o'}))return null;if(!remember(`);
  body = replaceOne(body, /else if\(\(([yg])===["']\{\|["']\|\|\1===["']\|\}["']\)&&/,
    (_, token) => {
      const [stack, closes, position] = complete ? ['c', 'r', 'i'] : ['u', 'i', 'o'];
      return `else if((${token}==='{|'||${token}==='|}'&&!(${stack}&&${stack}.value.start===${closes}.get(${position}+1)?.start))&&`;
    });
  return source.slice(0, start) + body + source.slice(end);
}

module.exports = { patchCore, patchFactory };
