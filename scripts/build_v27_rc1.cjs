'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { compress: compressLzma } = require('lzma');
const { spawnSync } = require('node:child_process');
const { Script, runInNewContext } = require('node:vm');
const parser = require('@babel/parser');

const root = path.resolve(__dirname, '..');
const baseline = path.join(root, 'dist', '2.6');
const manifestName = 'MANIFESTO_RUNTIME.json';
const baseStem = 'RevisaWiki_v2_6';
const stem = 'RevisaWiki_v2_7_0_rc_1';
const version = '2.7.0-rc.1';
const digest = raw => createHash('sha256').update(raw).digest('hex');
const pin = raw => ({ bytes: Buffer.byteLength(raw), sha256: digest(raw) });
function sourceSnapshot(file) {
    const filename = path.join(root, file);
    const identity = () => {
        const { dev, ino, mtimeNs, ctimeNs } = fs.statSync(filename, { bigint: true });
        return [dev, ino, mtimeNs, ctimeNs].join(':');
    };
    const before = identity();
    const content = pin(fs.readFileSync(filename));
    assert.equal(identity(), before, 'Build input changed while reading ' + file);
    return { content, identity: before };
}

const rename = text => text.replace(new RegExp(baseStem + '(?!\\d|_\\d)', 'g'), stem)
    .replace(/(['"])2\.6\1/g, (_, quote) => quote + version + quote)
    .replace(/RevisaWiki\.catalogs\.2\.6(?![\d.])/g, 'RevisaWiki.catalogs.' + version)
    .replace(/Carregador de RevisaWiki 2\.6(?![\d.])/g, 'Carregador de RevisaWiki ' + version);

function replaceOnce(text, before, after) {
    assert.equal(text.split(before).length, 2, 'Expected a unique runtime slot');
    return text.replace(before, () => after);
}

function safeData(source) {
    const child = spawnSync('python3', ['-c', [
        'import sys',
        'from wiki_safe_data import protect_data_module',
        'sys.stdout.buffer.write(protect_data_module(sys.stdin.buffer.read().decode("utf-8")).encode("utf-8"))',
    ].join('\n')], { cwd: __dirname, input: source, maxBuffer: 8 * 1024 * 1024 });
    if (child.error) throw child.error;
    assert.equal(child.status, 0, child.stderr.toString());
    return child.stdout;
}

// Compact internal lexical bindings while keeping the bootstrap function, API
// property keys, literal values and operations. The worker serializes the
// retained bootstrap and gets the same bindings in its own scope.
function internalBindings(source) {
    const names = new Set([...source.matchAll(/\bfunction\s+(v\d[\w$]{9,})\(/g)].map(([, name]) => name));
    const literalNames = new RegExp('\\b(?:' + [...names].join('|') + ')\\b','g');
    const visit = node => {
        if (!node || typeof node !== 'object') return;
        const value = node.type === 'StringLiteral' ? node.value : node.type === 'TemplateElement' ? node.value.cooked : null;
        if (typeof value === 'string') {
            for (const match of value.matchAll(literalNames)) names.delete(match[0]);
        }
        for (const [key, child] of Object.entries(node)) {
            if (['loc','extra','comments','tokens'].includes(key)) continue;
            if (Array.isArray(child)) child.forEach(visit);
            else if (child?.type) visit(child);
        }
    };
    visit(parser.parse(source));
    return [...names];
}

function poolRuntimeStrings(source, owner, scalar = false, minimumSavings = 8, objectKeys = false) {
    const name='rw27LiteralPool';
    const scalarName=index=>name+index;
    assert(!new RegExp('\\b'+name+'[0-9]*\\b').test(source),'Expected free lexical bindings for the literal pool');
    const visit=(node, inspect, parent=null, slot='')=>{
        if (!node?.type) return;
        inspect(node,parent,slot);
        for (const [key,value] of Object.entries(node)) {
            if (['loc','extra','comments','tokens','leadingComments','trailingComments','innerComments'].includes(key)) continue;
            if (Array.isArray(value)) value.forEach(child=>visit(child,inspect,node,key));
            else if (value?.type) visit(value,inspect,node,key);
        }
    };
    const read=text=>{
        const matches=[];
        visit(parser.parse(text),node=>{
            if (node.type==='FunctionExpression' && node.id?.name===owner) matches.push(node);
        });
        assert.equal(matches.length,1,'Expected the exact runtime function '+owner);
        return matches[0];
    };
    const original=read(source);
    const grouped=new Map();
    const add=(value,use)=>{
        const slots=grouped.get(value)??[];
        slots.push({...use,raw:source.slice(use.start,use.end)});
        grouped.set(value,slots);
    };
    visit(original.body,(node,parent,slot)=>{
        // A literal object key and the same computed string key denote the
        // same property. The special prototype setter keeps its original form.
        if (objectKeys && slot==='key' && parent.type==='ObjectProperty' && !parent.computed && !parent.shorthand) {
            const value=node.type==='Identifier'?node.name:node.type==='StringLiteral'?node.value:null;
            if (value?.length>=7 && value!=='__proto__') add(value,{start:node.start,end:node.end,kind:'key'});
            return;
        }
        // A lexical string constant is the same property key. Only literal
        // dot access is eligible, and optional access keeps its short circuit.
        if (scalar && ['MemberExpression','OptionalMemberExpression'].includes(node.type) && !node.computed &&
            node.object.type!=='Super' && node.property.type==='Identifier' && node.property.name.length>=7) {
            const start=node.object.end, optional=node.optional===true;
            const expected=(optional?'?.':'.')+node.property.name;
            if (source.slice(start,node.end)===expected)
                add(node.property.name,{start,end:node.end,kind:'member',optional});
            return;
        }
        // Literal object keys, paths, import attributes, directives and raw
        // template strings keep their syntax.
        if (node.type==='StringLiteral' && node.value.length>=(scalar?7:16) &&
            !['key','property','source','imported','exported','directive'].includes(slot) &&
            !/^(?:Import|Export|Directive)/.test(parent?.type??''))
            add(node.value,{start:node.start,end:node.end,kind:'value'});
    });
    const values=[], edits=[];
    for (const [value,uses] of grouped) {
        if (uses.length<2) continue;
        const index=values.length;
        const cost=uses.reduce((total,use)=>total+(scalar?3+(use.optional?2:0):5+String(index).length),0)+
            Buffer.byteLength(JSON.stringify(value))+(scalar?5:1);
        if (uses.reduce((sum,use)=>sum+Buffer.byteLength(use.raw),0)-cost<minimumSavings) continue;
        values.push(value);
        for (const use of uses) {
            const operand=scalar?scalarName(index):name+'['+index+']';
            const replacement=use.kind==='member'?(use.optional?'?.':'')+'['+operand+']':
                use.kind==='key'?'['+operand+']':'('+operand+')';
            edits.push({...use,replacement,index});
        }
    }
    if (!edits.length) return {code:source,receipt:null};
    edits.sort((a,b)=>a.start-b.start);
    const insert=original.body.directives.at(-1)?.end??original.body.start+1;
    const declaration='const '+(scalar?values.map((value,index)=>scalarName(index)+'='+JSON.stringify(value)).join(','):
        name+'='+JSON.stringify(values))+';\n';
    const parts=[source.slice(0,insert),declaration];
    let offset=insert;
    for (const edit of edits) {
        parts.push(source.slice(offset,edit.start),edit.replacement);
        offset=edit.end;
    }
    parts.push(source.slice(offset));
    const code=parts.join('');
    const parsed=read(code).body;
    const first=parsed.body[0];
    assert.equal(first.kind,'const');
    if (scalar) {
        assert.deepEqual(first.declarations.map(item=>item.id.name),values.map((_,index)=>scalarName(index)));
        assert.deepEqual(first.declarations.map(item=>item.init.value),values);
    } else {
        assert.equal(first.declarations[0].id.name,name);
        assert.deepEqual(first.declarations[0].init.elements.map(item=>item.value),values);
    }
    const replacements=[];
    const scalarNames=new Map(values.map((_,index)=>[scalarName(index),index]));
    visit(parsed,(node,parent,slot)=>{
        if (scalar && node.type==='Identifier' && scalarNames.has(node.name) &&
            !(parent.type==='VariableDeclarator' && slot==='id')) {
            const index=scalarNames.get(node.name);
            if (slot==='property' && parent.computed && ['MemberExpression','OptionalMemberExpression'].includes(parent.type))
                replacements.push({start:node.start-(parent.optional===true?3:1),end:node.end+1,index});
            else if (slot==='key' && parent.computed && parent.type==='ObjectProperty')
                replacements.push({start:node.start-1,end:node.end+1,index});
            else replacements.push({start:node.start-1,end:node.end+1,index});
        }
        if (!scalar && node.type==='MemberExpression' && node.computed && node.object?.name===name)
            replacements.push({start:node.start-1,end:node.end+1,index:node.property.value});
    });
    replacements.sort((a,b)=>a.start-b.start);
    assert.equal(replacements.length,edits.length);
    const restored=[code.slice(0,insert)];
    offset=insert+declaration.length;
    replacements.forEach((node,index)=>{
        assert.equal(node.index,edits[index].index);
        assert.equal(code.slice(node.start,node.end),edits[index].replacement);
        restored.push(code.slice(offset,node.start),edits[index].raw);
        offset=node.end;
    });
    restored.push(code.slice(offset));
    assert.equal(restored.join(''),source,
        'Restoring every pooled expression must reproduce the original runtime source');
    return {code,receipt:{literals:values.length,uses:edits.length,originalSha256:digest(source),scalar,members:edits.filter(use=>use.kind==='member').length}};
}

async function compactCore(source, format) {
    const options = {
        privateFunctionNames: internalBindings(source),
        canonicalPropertyKeys: true,
        shortestQuotes: true,
        shortByteEscapes: true,
        sparseMarkers: true,
    };
    let smallest;
    // Pooling more literals can lengthen binding names in the final file.
    // Keep the source round trip checks for each formatting attempt.
    for (const minimumSavings of [3,4,5,6]) {
        const pooled=poolRuntimeStrings(source,'RevisaWikiBoot',true,minimumSavings,true);
        const formatted=await format(pooled.code,options);
        if (pooled.receipt) formatted.proof.literalPool={...pooled.receipt,minimumSavings};
        const bytes=Buffer.byteLength(formatted.code);
        if (bytes<2_097_152) return formatted;
        if (!smallest||bytes<Buffer.byteLength(smallest.code)) smallest=formatted;
    }
    return smallest;
}

async function compactFactory(source, format) {
    const wrapper = '('+source+')';
    const formatted = await format(wrapper, {
        privateFunctionNames: internalBindings(wrapper),
        canonicalPropertyKeys: true,
        shortestQuotes: true,
        shortByteEscapes: true,
        sparseMarkers: true,
    });
    const [entry] = parser.parse(formatted.code).program.body;
    assert.equal(entry.expression.type,'FunctionExpression');
    return {code:formatted.code.slice(entry.expression.start,entry.expression.end),proof:formatted.proof};
}

async function additionalCatalogSupport(overlays, format) {
    const pieces = overlays.flatMap(overlay=>overlay.catalogSupport ? [overlay.catalogSupport] : []);
    if (!pieces.length) return null;
    const bindings = [...new Set(pieces.flatMap(piece=>piece.bindings ?? []))];
    const helperNames = pieces.flatMap(piece=>piece.functions.map(fn=>fn.name));
    const outputs = pieces.flatMap(piece=>piece.exports);
    assert.equal(new Set(helperNames).size,helperNames.length);
    assert(outputs.every(name=>helperNames.includes(name)) && new Set(outputs).size===outputs.length);
    const input='function RevisaWikiCatalogSupport({'+bindings.join(',')+'}){'+
        pieces.flatMap(piece=>piece.functions.map(fn=>fn.toString())).join('\n')+
        '\nreturn {'+outputs.join(',')+'};}';
    const pooled=poolRuntimeStrings('('+input+')','RevisaWikiCatalogSupport',true,8,true);
    const {code} = await compactFactory(pooled.code.slice(1,-1), format);
    return {code,sha256:digest(code)};
}

function packCatalogBytes(source) {
    const maxDistance = 65535;
    const lastPosition = new Int32Array(maxDistance+1).fill(-1);
    const previous = new Int32Array(source.length);
    const key = at => ((source[at] * 251 + source[at+1]) * 251 + source[at+2]) & maxDistance;
    const remember = at => {
        if (at+2 >= source.length) return;
        const hash = key(at);
        previous[at] = lastPosition[hash];
        lastPosition[hash] = at;
    };
    const lengths = new Uint8Array(source.length);
    const distances = new Uint16Array(source.length);
    const shortLengths = new Uint8Array(source.length);
    const shortDistances = new Uint8Array(source.length);
    const shortCode = 224;
    const extendedCode = 255;
    const ordinaryLimit = shortCode - 128 + 3;
    const shortLimit = extendedCode - shortCode + 3;
    for (let index=0;index<source.length;index++) {
        const limit = Math.min(131,source.length-index);
        let matched = 0;
        let distance = 0;
        if (limit >= 4) {
            let match = lastPosition[key(index)];
            for (let probes=0;match>=0 && index-match<=maxDistance && probes<512;probes++,match=previous[match]) {
                let length = 0;
                while (length < limit && source[match+length] === source[index+length]) length++;
                if (length > matched) {
                    matched = length;
                    distance = index-match;
                }
                const offset = index-match;
                if (offset<=255 && length>shortLengths[index]) {
                    shortLengths[index]=Math.min(length,shortLimit);
                    shortDistances[index]=offset;
                }
                if (length === limit) break;
            }
        }
        lengths[index]=matched;
        distances[index]=distance;
        remember(index);
    }

    // Choose the cheapest sequence of literal runs and back-references.
    // A locally longer match can split a literal run or hide a later match.
    const cost = new Uint32Array(source.length+1);
    const choice = new Uint8Array(source.length);
    const extendedLengths = new Uint8Array(source.length);
    for (let index=source.length-1;index>=0;index--) {
        let best=cost[index+1]+2;
        let control=0;
        const literalLimit=Math.min(128,source.length-index);
        for (let count=2;count<=literalLimit;count++) {
            const bytes=cost[index+count]+count+1;
            if (bytes<best) {
                best=bytes;
                control=count-1;
            }
        }
        for (let count=lengths[index];count>=4;count--) {
            const extended=count>ordinaryLimit;
            const bytes=cost[index+count]+(extended?4:3);
            if (bytes<best) {
                best=bytes;
                control=extended?extendedCode:128+count-4;
                if (extended) extendedLengths[index]=count;
            }
        }
        for (let count=shortLengths[index];count>=4;count--) {
            const bytes=cost[index+count]+2;
            if (bytes<best) {
                best=bytes;
                control=shortCode+count-4;
            }
        }
        cost[index]=best;
        choice[index]=control;
    }

    // Short, frequently repeated strings need a single distance byte. Keep
    // the longer distances and runs expressible without changing the data.
    const output=Buffer.allocUnsafe(cost[0]);
    for (let index=0,written=0;index<source.length;) {
        const control=choice[index];
        output[written++]=control;
        if (control===extendedCode) {
            const count=extendedLengths[index];
            output[written++]=count;
            output.writeUInt16LE(distances[index],written);
            written+=2;
            index+=count;
        } else if (control>=shortCode) {
            output[written++]=shortDistances[index];
            index+=control-shortCode+4;
        } else if (control>=128) {
            output.writeUInt16LE(distances[index],written);
            written+=2;
            index+=control-128+4;
        } else {
            const count=control+1;
            output.set(source.subarray(index,index+count),written);
            written+=count;
            index+=count;
        }
    }
    return output;
}

// Use an ASCII alphabet that excludes tag, template, link and signature
// delimiters. Its encoded string is part of a native Wiki JavaScript page.
const catalogAlphabet=Array.from({length:95},(_,index)=>String.fromCharCode(index+32))
    .filter(character=>!'"\'\\<>[]{}~'.includes(character)).join('');
assert.equal(catalogAlphabet.length,85);

function packCatalogText(bytes) {
    let encoded='';
    for (let index=0;index<bytes.length;index+=4) {
        let value=0;
        for (let byte=0;byte<4;byte++) value=value*256+(bytes[index+byte]??0);
        let group='';
        for (let digit=0;digit<5;digit++) {
            group=catalogAlphabet[value%85]+group;
            value=Math.floor(value/85);
        }
        encoded+=group;
    }
    return encoded;
}

function unpackCatalogText(encoded,size,alphabet) {
    if (encoded.length!==Math.ceil(size/4)*5) throw new Error('Comprimento inválido no transporte do catálogo.');
    const digits=new Int16Array(128).fill(-1);
    for (let index=0;index<alphabet.length;index++) digits[alphabet.charCodeAt(index)]=index;
    const bytes=new Uint8Array(size);
    for (let index=0,offset=0;index<encoded.length;index+=5,offset+=4) {
        let value=0;
        for (let digit=0;digit<5;digit++) {
            const code=digits[encoded.charCodeAt(index+digit)];
            if (code===undefined || code<0) throw new Error('Caractere inválido no transporte do catálogo.');
            value=value*85+code;
        }
        if (value>0xffffffff) throw new Error('Bloco inválido no transporte do catálogo.');
        for (let byte=0;byte<4;byte++) {
            const part=value>>>(24-8*byte)&255;
            if (offset+byte<size) bytes[offset+byte]=part;
            else if (part!==0) throw new Error('Preenchimento inválido no transporte do catálogo.');
        }
    }
    return bytes;
}

function catalogHuffmanCodes(lengths) {
    if (!/^[0-9a-f]{256}$/.test(lengths)) throw new Error('Códigos inválidos no catálogo.');
    const widths = Array.from(lengths, digit => parseInt(digit,16));
    const counts = new Uint16Array(16);
    for (const width of widths) if (width) counts[width]++;
    const longest = Math.max(...widths);
    const next = new Uint16Array(16);
    for (let width=1;width<=longest;width++) {
        next[width]=(next[width-1]+counts[width-1])*2;
        if (next[width]+counts[width]>1<<width) throw new Error('Códigos sobrepostos no catálogo.');
    }
    if (longest && next[longest]+counts[longest]!==1<<longest && !(longest===1 && counts[1]===1))
        throw new Error('Códigos incompletos no catálogo.');
    return {widths,longest,codes:widths.map(width=>width?next[width]++:0)};
}

function packCatalogHuffman(source) {
    const counts = new Uint32Array(256);
    for (const byte of source) counts[byte]++;
    const nodes=[];
    for (const [symbol,weight] of counts.entries()) if (weight) nodes.push({weight,symbol});
    while (nodes.length>1) {
        nodes.sort((a,b)=>a.weight-b.weight);
        const [left,right]=nodes.splice(0,2);
        nodes.push({weight:left.weight+right.weight,left,right});
    }
    const lengths = new Uint8Array(256);
    const measure = (node,depth) => {
        if (node.symbol!==undefined) lengths[node.symbol]=Math.max(depth,1);
        else { measure(node.left,depth+1); measure(node.right,depth+1); }
    };
    if (nodes.length) measure(nodes[0],0);
    if (Math.max(...lengths)>15) return null;
    const book=Array.from(lengths,length=>length.toString(16)).join('');
    const {codes}=catalogHuffmanCodes(book);
    const bitLength=lengths.reduce((total,width,symbol)=>total+width*counts[symbol],0);
    const bytes=Buffer.allocUnsafe(Math.ceil(bitLength/8));
    let buffer=0, pending=0, offset=0;
    for (const byte of source) {
        const width=lengths[byte];
        buffer=buffer<<width|codes[byte];
        pending+=width;
        while (pending>=8) bytes[offset++]=buffer>>>(pending-=8)&255;
    }
    if (pending) bytes[offset]=buffer<<(8-pending)&255;
    return {bytes,book,bitLength};
}

function unpackCatalogHuffman(bytes,size,book,bitLength,codesFor) {
    if (!Number.isSafeInteger(bitLength) || bitLength<0 || bytes.length!==Math.ceil(bitLength/8) ||
        bitLength<size || bitLength>size*15 || (bitLength%8 && bytes.at(-1)&(255 >>> (bitLength%8))))
        throw new Error('Comprimento inválido nos códigos do catálogo.');
    const {widths,codes,longest}=codesFor(book);
    if (!size && !longest) return new Uint8Array();
    if (!longest || !size) throw new Error('Códigos incompatíveis com o catálogo.');
    const lookup=new Uint16Array(1<<longest);
    for (const [symbol,width] of widths.entries()) {
        if (!width) continue;
        const shift=longest-width;
        lookup.fill((symbol<<4)|width,codes[symbol]<<shift,(codes[symbol]+1)<<shift);
    }
    const output=new Uint8Array(size);
    let buffer=0, pending=0, offset=0, consumed=0;
    for (let index=0;index<size;index++) {
        while (pending<longest && offset<bytes.length) { buffer=buffer<<8|bytes[offset++]; pending+=8; }
        const prefix=(pending>=longest?buffer>>>(pending-longest):buffer<<(longest-pending)) & (lookup.length-1);
        const code=lookup[prefix], width=code&15;
        if (!width || (consumed+=width)>bitLength) throw new Error('Sequência inválida nos códigos do catálogo.');
        output[index]=code>>>4;
        pending-=width;
    }
    if (consumed!==bitLength) throw new Error('Sequência incompleta nos códigos do catálogo.');
    return output;
}

function readPackedCatalog(encoded, size, unpack, packedSize, alphabet, expand, compressedSize, book, bitLength, codesFor) {
    const transport = unpack ? unpack(encoded,packedSize,alphabet) : atob(encoded);
    const bytes = expand ? expand(transport,compressedSize,book,bitLength,codesFor) : transport;
    const byteAt = typeof bytes === 'string' ? index=>bytes.charCodeAt(index) : index=>bytes[index];
    const text = new Uint8Array(size);
    let read = 0;
    let written = 0;
    while (read < bytes.length) {
        const control = byteAt(read++);
        const copy = control >= 128;
        const short = control >= 224 && control < 255;
        let count = short ? control-224+4 : copy ? control-128+4 : control+1;
        if (control===255) {
            count=byteAt(read++);
            if (!(count>=100 && count<=131)) throw new Error('Comprimento inválido no catálogo do RevisaWiki.');
        }
        const payload=short ? 1 : copy ? 2 : count;
        if (written+count > text.length || read+payload > bytes.length) {
            throw new Error('Comprimento inválido no catálogo do RevisaWiki.');
        }
        if (copy) {
            const distance = short ? byteAt(read) : byteAt(read) | byteAt(read+1) << 8;
            read += payload;
            if (!distance || distance > written) throw new Error('Posição inválida no catálogo do RevisaWiki.');
            const end = written+count;
            while (written < end) {
                text[written] = text[written-distance];
                written++;
            }
        } else {
            const end = read+count;
            while (read < end) text[written++] = byteAt(read++);
        }
    }
    if (written !== text.length) throw new Error('Catálogo incompleto do RevisaWiki.');
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(text));
}

function inflateCatalogBytes(bytes, size) {
    const invalid = () => new Error('Fluxo DEFLATE inválido no catálogo do RevisaWiki.');
    // Each length/distance pair expands to at most 258 bytes and uses at least two bits.
    if (!Number.isSafeInteger(size) || size<0 || size>bytes.length*1032) throw invalid();
    const output = new Uint8Array(size);
    let offset=0, buffer=0, pending=0, written=0;
    const fill = width => {
        while (pending<width && offset<bytes.length) {
            buffer |= bytes[offset++] << pending;
            pending += 8;
        }
    };
    const bits = width => {
        fill(width);
        if (pending<width) throw invalid();
        const value=buffer & ((1<<width)-1);
        buffer >>>= width;
        pending -= width;
        return value;
    };
    const tree = (lengths, allowSingle=false, allowEmpty=false) => {
        const counts = new Uint16Array(16);
        let longest=0;
        for (const width of lengths) {
            if (width>15) throw invalid();
            if (width) counts[width]++;
            longest=Math.max(longest,width);
        }
        if (!longest) {
            if (allowEmpty) return null;
            throw invalid();
        }
        const next = new Uint16Array(16);
        for (let width=1;width<=longest;width++) {
            next[width]=(next[width-1]+counts[width-1])*2;
            if (next[width]+counts[width]>1<<width) throw invalid();
        }
        if (next[longest]+counts[longest]!==1<<longest &&
            !(allowSingle && longest===1 && counts[1]===1)) throw invalid();
        const lookup=new Uint16Array(1<<longest);
        for (const [symbol,width] of lengths.entries()) {
            if (!width) continue;
            let code=next[width]++, reversed=0;
            for (let bit=0;bit<width;bit++,code>>>=1) reversed=reversed<<1 | (code&1);
            const step=1<<width;
            for (let index=reversed;index<lookup.length;index+=step) lookup[index]=symbol<<4 | width;
        }
        return {lookup,longest};
    };
    const symbol = table => {
        if (!table) throw invalid();
        fill(table.longest);
        const entry=table.lookup[buffer & (table.lookup.length-1)];
        const width=entry&15;
        if (!width || width>pending) throw invalid();
        buffer >>>= width;
        pending -= width;
        return entry>>>4;
    };
    let fixedLiteral, fixedDistance, last;
    do {
        last=bits(1);
        const kind=bits(2);
        if (!kind) {
            bits(pending&7);
            const count=bits(16);
            if (bits(16)!==(count^65535) || written+count>size) throw invalid();
            const end=written+count;
            while (written<end) output[written++]=bits(8);
            continue;
        }
        let literals, distances;
        if (kind===1) {
            literals=fixedLiteral??=tree(new Uint8Array(288).fill(8,0,144).fill(9,144,256).fill(7,256,280).fill(8,280));
            distances=fixedDistance??=tree(new Uint8Array(32).fill(5));
        } else if (kind===2) {
            const literalCount=bits(5)+257, distanceCount=bits(5)+1, codeCount=bits(4)+4;
            if (literalCount>286) throw invalid();
            const order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
            const codeLengths=new Uint8Array(19);
            for (let index=0;index<codeCount;index++) codeLengths[order[index]]=bits(3);
            const codes=tree(codeLengths);
            const lengths=new Uint8Array(literalCount+distanceCount);
            for (let index=0;index<lengths.length;) {
                const value=symbol(codes);
                if (value<16) {
                    lengths[index++]=value;
                    continue;
                }
                if (value===16 && !index) throw invalid();
                const count=value===18?bits(7)+11:bits(value===16?2:3)+3;
                if (index+count>lengths.length) throw invalid();
                if (value===16) lengths.fill(lengths[index-1],index,index+count);
                index+=count;
            }
            if (!lengths[256]) throw invalid();
            literals=tree(lengths.subarray(0,literalCount),true);
            distances=tree(lengths.subarray(literalCount),true,true);
        } else throw invalid();
        for (;;) {
            const token=symbol(literals);
            if (token<256) {
                if (written===size) throw invalid();
                output[written++]=token;
                continue;
            }
            if (token===256) break;
            if (token>285) throw invalid();
            const lengthCode=token-257;
            const lengthBits=(lengthCode>>>2)-1;
            const count=token===285?258:lengthCode<8?lengthCode+3:
                3+((4+(lengthCode&3))<<lengthBits)+bits(lengthBits);
            const distanceCode=symbol(distances);
            if (distanceCode>29) throw invalid();
            const distanceBits=(distanceCode>>>1)-1;
            const distance=distanceCode<4?distanceCode+1:
                1+((2+(distanceCode&1))<<distanceBits)+bits(distanceBits);
            if (distance>written || written+count>size) throw invalid();
            const end=written+count;
            while (written<end) {
                output[written]=output[written-distance];
                written++;
            }
        }
    } while (!last);
    if (written!==size || offset!==bytes.length || pending>7 || buffer) throw invalid();
    return output;
}

async function catalogLzmaReader() {
    const root=path.dirname(require.resolve('lzma/package.json'));
    const upstream=fs.readFileSync(path.join(root,'src','lzma-d.js'),'utf8');
    const license=fs.readFileSync(path.join(root,'LICENSE'),'utf8');
    assert.equal(digest(upstream),'5995a52fee48eb099976d754de8dda1d5d2b8f0400c2393faefacc4bbf7e6f7b');
    assert.equal(digest(license),'2a85a87a012b6f2099902bc20e94f4292c222a80f66072ecf5151d1377377385');
    const constants=upstream.slice(upstream.indexOf('        __4294967296 ='),
        upstream.indexOf('    function update_progress('));
    // The generated runtime needs only the pinned synchronous decoder. It
    // neither installs a worker listener nor decodes through a string first.
    let decoder=upstream.slice(upstream.indexOf('    function initDim('),upstream.indexOf('    function decode(utf)'));
    decoder=replaceOnce(decoder,'if (this$static.pos >= this$static.count)\n            return -1;',
        'if (this$static.pos >= this$static.count) throw invalid();');
    decoder=replaceOnce(decoder,'this$static.buf = initDim(32);','this$static.buf = new Uint8Array(size);');
    decoder=replaceOnce(decoder,'this$static._buffer = initDim(windowSize);',
        'this$static._buffer = new Uint8Array(windowSize);');
    decoder=replaceOnce(decoder,'arraycopy(buf, off, this$static.buf, this$static.count, len);',
        'if (this$static.count+len>size) throw invalid();\n'+
        'this$static.buf.set(buf.subarray(off,off+len),this$static.count);');
    // The fixed output buffer checks the declared length. Reading the end
    // marker as well rejects truncated streams and extraneous payload bytes.
    decoder=replaceOnce(decoder,'input, output, this$static.length_0);','input, output, N1_longLit);');
    const source=`function readCatalogLzma(bytes,size) {
        const invalid=()=>new Error('Fluxo LZMA inválido no catálogo do RevisaWiki.');
        if (!Number.isSafeInteger(size)||size<0||size>4194304||bytes.length<18||
            bytes[0]!==93||bytes[1]||bytes[2]||bytes[3]!==128||bytes[4]||
            bytes[5]+256*bytes[6]+65536*bytes[7]+16777216*bytes[8]!==size||
            bytes[9]||bytes[10]||bytes[11]||bytes[12]||bytes[13]) throw invalid();
        let ${constants}
        ${decoder}
        const input=$ByteArrayInputStream({},bytes);
        const output=$ByteArrayOutputStream({});
        const instance={};
        $init_0(instance,input,output);
        while($processChunk(instance.chunker)) {}
        if (output.count!==size||input.pos!==bytes.length) throw invalid();
        return output.buf;
    }`;
    const {format}=require('./v2215_compact.cjs');
    const {code}=await compactFactory(source,format);
    const notice=license.replace(/^© 2016 Nathan Rugg <[^>]+>/,'Copyright © 2016 Nathan Rugg');
    return {code,notice:'/* LZMA-JS 2.3.2 (MIT)\n'+notice+'*/\n'};
}

async function compactCatalogValues(source) {
    const read = code => {
        const context = {atob,TextDecoder};
        runInNewContext(code,context,{timeout:5000});
        return JSON.stringify(context.RevisaWikiCatalogV222);
    };
    const serialized = read(source);
    const bytes = Buffer.from(serialized,'utf8');
    const compressed=Buffer.from(compressLzma(bytes,7));
    const encoded=packCatalogText(compressed);
    const reader=await catalogLzmaReader();
    const unpack=runInNewContext('('+reader.code+')');
    const restored=unpack(unpackCatalogText(encoded,compressed.length,catalogAlphabet),bytes.length);
    assert.deepEqual(Buffer.from(restored),bytes,'The UTF-8 Catalog serialization must round-trip byte for byte');
    const transport='('+unpackCatalogText.toString()+')('+JSON.stringify(encoded)+','+compressed.length+','+
        JSON.stringify(catalogAlphabet)+')';
    const packed=reader.notice+'(function(root){const a=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(('+
        reader.code+')('+transport+','+bytes.length+')));';
    const registration = ';root.RevisaWikiCatalogV222=a;';
    const entry = '(function(root){const a=';
    const first = source.indexOf(entry), last=source.indexOf(registration);
    assert(first>=0 && last>first,'Expected the original non-module catalog initializer');
    const output = source.slice(0,first)+packed+source.slice(last+1);
    assert(Buffer.byteLength(output) < Buffer.byteLength(source),'The catalog data must save space');
    assert.equal(read(output),serialized,'Catalog data and its serialization must remain identical');
    return output;
}

function bindCatalogSupport(source, support, standalone) {
    // Keep the catalog's data checksum intact and authenticate relocation of executable helpers separately.
    const key = 'RevisaWikiCatalogV222';
    const registration = 'root.'+key+'=a;';
    if (standalone) {
        source = replaceOnce(source,registration,'Object.defineProperty(a,"support",{value:'+support.code+'});'+registration);
        const checksum = '[root.RevisaWikiRulesV222.factory.toString(),expectedRules]';
        source = replaceOnce(source,checksum,checksum+',[typeof root.'+key+'.support==="function"?'+
            'root.'+key+'.support.toString():"",'+JSON.stringify(support.sha256)+']');
    } else {
        const identity = 'function identity(){return root.'+key;
        source = replaceOnce(source,identity,'const rwCatalogSupport='+JSON.stringify(support.sha256)+';'+
            'function rwCatalogSource(){const fn=root.'+key+'?.support;return typeof fn==="function"?fn.toString():""}'+identity);
        const checks = source.match(/\|\|([\w$]+)\.createHash\("sha256"\)\.update\(root\.RevisaWikiRulesV222\.factory\.toString\(\)\)\.digest\("hex"\)!==[\w$]+/);
        assert(checks,'Expected checks on the staged rules package');
        source = replaceOnce(source,checks[0],checks[0]+'||'+checks[1]+
            '.createHash("sha256").update(rwCatalogSource()).digest("hex")!==rwCatalogSupport');
        const browser = 'throw new Error("Integridade do catálogo adicional não confirmada");';
        source = replaceOnce(source,browser,browser+
            'if(Array.from(new Uint8Array(await root.crypto.subtle.digest("SHA-256",new TextEncoder().encode(rwCatalogSource()))),'+
            'byte=>byte.toString(16).padStart(2,"0")).join("")!==rwCatalogSupport)'+browser);
    }
    const argument = /V222_CATALOG:([\w$]+)\.data,/g;
    const connections = [...source.matchAll(argument)];
    assert.equal(connections.length,1,'Expected one catalog dependency for the rules engine');
    const [[catalog,binding]] = connections;
    source = replaceOnce(source,catalog,catalog+'v27CatalogSupport:'+binding+'.support,');
    const worker = /(["'])globalThis\.RevisaWikiCatalogV222=\1\+JSON\.stringify\(([\w$]+)\)/.exec(source);
    assert(worker,'Expected serialization of the verified catalog for the worker');
    // The existing worker bootstrap receives code only after the editor has verified both catalog digests.
    return replaceOnce(source,worker[0],worker[0]+'+";\\nObject.defineProperty(globalThis.'+key+
        `,\\"support\\",{value:("+${worker[2]}.support.toString()+")})"`);
}

async function build() {
    const [directory, selection] = process.argv.slice(2);
    assert(directory && (!selection || selection.startsWith('--overlays=')), 'Usage: build_v27_release.cjs OUTPUT [--overlays=NAME,...]');
    const output = path.resolve(directory);
    assert(!fs.existsSync(output), 'Choose a fresh candidate directory');
    const all = ['syntax', 'nowrap_prose_boundaries', 'succession_box_boundaries', 'source_brace_boundaries', 'citation_local_boundaries', 'table_header_attributes', 'performance', 'nested_table_context_reuse', 'references', 'citation_scope', 'column_citation_spacing', 'bare_citations', 'infoboxes', 'layout', 'sports_subject_portals', 'composition',
        'convergence_local', 'footer_boundaries', 'generated_art_preview', 'one_click', 'opaque_harv_reference',
        'election_table_boundaries', 'native_coordinates', 'tennis_presentation', 'sports_statistics_wrappers',
        'box_office_table_prefix', 'quoted_book_titles', 'figure_reference_braces',
        'table_presentation_wrappers', 'isbn_cells_and_link_glosses', 'carnaval_table_presentation',
        'native_relationship_inputs', 'nested_wiki_notes', 'quoted_formula_and_bare_template',
        'football_table_boundaries', 'music_chart_columns', 'orphan_sub_reference', 'adjacent_missing_cite', 'retained_birth_category_proof', 'named_footnote_inventory',
        'government_table_boundaries', 'citation_prose_boundaries', 'infobox_table_boundaries',
        'cited_presentation_boundaries', 'wrapped_layout_previews', 'named_reference_continuation', 'preview_expansion_limits',
        'plain_wikilink_projection', 'citation_url_projection',
        'municipal_economy_table', 'nested_economy_table', 'cited_span_and_table_language', 'solar_stray_citation_closers',
        'caption_subscript_report_date', 'exoplanet_table_css_quotes', 'maritime_table_boundaries', 'inline_note_group',
        'standalone_citation_reference_start', 'cited_prose_quote', 'translated_note_closing_quote', 'applied_result_count',
        'track_list_missing_references', 'bilingual_named_citation_duplicates', 'numbered_set_list_closures',
        'municipal_generated_cite_collision', 'independent_inline_cite_claims',
        'festival_link_boundary', 'literal_archive_citation_alias', 'same_work_citation_names', 'separate_combined_collectors', 'authored_combined_notes',
        'citation_page_and_county_links', 'duplicate_citation_url_title', 'dictionary_citation_alias', 'legacy_presentation_colors', 'quoted_note_section_link',
        'verse_quote_boundaries', 'infobox_anthem_reference', 'book_title_alias', 'numeric_cell_alignment',
        'conference_url', 'table_and_citation_delimiters', 'centered_table_footer_cells', 'motorsport_section_wrappers', 'title_and_caption_boundaries', 'duplicate_reference_openers', 'reference_endpoints',
        'leading_infobox_boundary', 'named_definition_quote', 'citation_field_closers', 'literal_citation_title_angles',
        'reference_stage_continuation', 'reference_bank_presentation', 'native_citation_literal_bindings',
        'template_value_boundaries', 'census_reference_recovery', 'route_table_alignment', 'monarch_table_footer', 'political_infobox_fields', 'election_party_slots', 'party_source_boundaries', 'empty_citation_access_prefix', 'political_category_portals', 'white_table_cell_spans', 'sports_legend_boundaries', 'irish_citation_boundaries', 'legacy_football_result_cells', 'episode_quote_scopes', 'episode_summary_boundaries', 'episode_broadcast_presentation', 'painting_dimension_cells', 'literal_cite_boundary', 'award_table_centers', 'citation_binding_compound', 'empty_part_citation_binding', 'citation_literal_host_bracket', 'linked_header_reference_composition', 'cited_link_context', 'inactive_citation_alias_continuation', 'carnival_title_and_cell_closers',
        'parliament_small_cells', 'generated_talk_show_tables', 'player_roster_citation_composition', 'detached_episode_transclusion_closers',
        'caption_and_empty_quote_cell', 'linked_cell_and_prose_quotes', 'opaque_reference_bank_fields', 'custom_note_bank_chapter', 'citation_encoding_warning', 'year_cell_orphan',
        'verified_archive_citation_title', 'verified_encyclopedia_entry_title', 'citation_archive_host_spacing', 'certification_header_center', 'race_citation_boundaries',
        'authored_citation_months', 'sales_cell_template_read', 'external_label_literal_brackets', 'bounded_note_quote_owners', 'legacy_grouped_collectors', 'named_web_author_link',
        'scoped_attribute_quotes', 'ecoregion_image_reference', 'partitioned_note_collectors', 'empty_notelist_citation_headings', 'citation_calendars_after_recovery', 'duplicate_archive_destination',
        'episode_header_collector_proof', 'archive_special_status', 'video_people_credits', 'episode_regional_title_view',
        'episode_broadcast_date_alias', 'episode_citation_aliases', 'periodical_citation_syntax', 'citation_subscription_notices', 'nested_reference_sources', 'literal_prose_citation_bindings', 'adjacent_anonymous_book_sources', 'literal_book_place_mask', 'literal_harvard_shadows', 'book_coauthor_slot', 'adjacent_book_native_chain', 'missing_bibliography_anchors',
        'unclosed_article_transclusion', 'publisher_center_prelude', 'named_citation_opening_brace', 'literal_html_element_names', 'repeated_center_boundaries',
        'native_paragraph_boundaries', 'discography_table_cells', 'discography_citation_readers', 'minister_table_cells', 'related_list_anchors', 'related_reference_separator', 'infobox_nested_citation_roles',
        'portuguese_succession_rows', 'redundant_verified_portal_parts', 'native_navbox_child_duplicates',
        'citation_title_zero_width', 'italic_adaptation_link_closer', 'generic_book_vancouver_reading',
        'election_district_table_label', 'folded_bibliography_scope', 'adjacent_web_collector_preview', 'table_literal_note_binding', 'native_web_citation_slots', 'citation_publisher_and_archive_access', 'literal_citation_language_roles', 'late_table_syntax', 'native_structural_reference_context', 'archive_wayback_compaction'];
    const names = ['archive_wayback_compaction'];
    assert(names.every(name => all.includes(name)) && new Set(names).size === names.length);
    const paths = names.map(name => 'src/v2_7_release/' + name + '.cjs');
    const sourcePaths = new Set(['scripts/build_v27_rc1.cjs', 'scripts/v2215_compact.cjs',
        'scripts/wiki_safe_data.py', ...paths]);
    if (names.includes('references')) {
        sourcePaths.add('src/v2_7_release/gallery_note_groups.cjs');
        sourcePaths.add('src/v2_7_release/convergence_local.cjs');
        sourcePaths.add('src/v2_7_release/multi_note_collectors.cjs');
    }
    if (names.includes('references') || names.includes('layout')) sourcePaths.add('src/v2_7_release/bibliography_notes.cjs');
    if (names.includes('one_click')) {
        sourcePaths.add('src/v2_7_release/table_header_attributes.cjs');
        sourcePaths.add('src/v2_7_release/grouped_table_references.cjs');
    }
    const sources = new Map([...sourcePaths].map(file => [file, sourceSnapshot(file)]));
    const verifySources = () => {
        for (const [file, expected] of sources) {
            assert.deepEqual(sourceSnapshot(file), expected, 'Build input changed during compilation: ' + file);
        }
    };
    const { format, saveSafeJavaScript } = require('./v2215_compact.cjs');
    const overlays = paths.map(file => require(path.join(root, file)));
    verifySources();

    const baselineBytes = fs.readFileSync(path.join(baseline, manifestName));
    const baselineHash = digest(baselineBytes);
    assert.equal(baselineHash, 'a918d0ee2bb2cb85485842b735b4d799b36575733a5f1b349d819349377fae93');
    const manifest = JSON.parse(baselineBytes);
    const originalRulesName = baseStem + '_regras.js';
    const oldFactory = require(path.join(baseline, originalRulesName)).factory.toString();
    assert.equal(digest(oldFactory), manifest.additionalRulesFunctionSha256);
    const updatedFactory = rename(overlays.reduce((text, overlay) => overlay.patchFactory?.(text) ?? text, oldFactory));
    const pooledRules = poolRuntimeStrings('('+updatedFactory+')','RevisaWikiRulesFactory',true,8,true);
    const formattedFactory = await compactFactory(pooledRules.code.slice(1,-1), format);
    if (pooledRules.receipt) formattedFactory.proof.literalPool = pooledRules.receipt;
    const factory = formattedFactory.code;
    const factoryHash = digest(factory);
    const support = await additionalCatalogSupport(overlays, format);
    const files = {};
    let coreFormatting;

    fs.mkdirSync(output, { recursive: true });
    for (const [file, expected] of Object.entries(manifest.files)) {
        const original = fs.readFileSync(path.join(baseline, file));
        assert.deepEqual(pin(original), expected, file);
        let raw = original;
        const complete = file === baseStem + '_completo.js';
        const core = file === baseStem + '.js';
        if (file.endsWith('.js') && !file.startsWith('Chamada_fixa_')) {
            let source = original.toString();
            if (file === originalRulesName || complete) source = replaceOnce(source, oldFactory, factory);
            if (core || complete) {
                source = overlays.reduce((text, overlay) => overlay.patchCore?.(text, { complete }) ?? text, source);
                source = overlays.reduce((text, overlay) => overlay.patchFinalCore?.(text, { complete }) ?? text, source);
                if (support) source = bindCatalogSupport(source,support,complete);
            } else if (support && file === baseStem + '_catalogo.js') {
                const slot = 'root.RevisaWikiCatalogV222=a;';
                source = await compactCatalogValues(rename(source));
                source = replaceOnce(source,slot,'Object.defineProperty(a,"support",{value:'+support.code+'});'+slot);
            }
            source = rename(source).replaceAll(manifest.additionalRulesFunctionSha256, factoryHash);
            if (core) {
                const compact = await compactCore(source, format);
                source = compact.code;
                coreFormatting = compact.proof;
            } else if (complete || file === originalRulesName) {
                source = saveSafeJavaScript(source, { shortByteEscapes: true, sparseMarkers: true }).code;
            }
            new Script(source, { filename: file });
            raw = file === baseStem + '_dados.js' ? safeData(source) : Buffer.from(source);
        }
        if (!complete) assert(raw.length < 2_097_152, file + ' exceeds the installable page limit (' + raw.length + ')');
        const name = rename(file);
        const target = path.join(output, name);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, raw);
        files[name] = pin(raw);
    }
    const rules = require(path.join(output, rename(originalRulesName)));
    assert.equal(rules.version, version);
    assert.equal(digest(rules.factory.toString()), factoryHash);
    if (support) {
        const catalog = require(path.join(output,stem+'_catalogo.js'));
        assert.equal(digest(catalog.support.toString()),support.sha256);
    }
    for (const file of [stem + '.js', stem + '_completo.js']) {
        const result = spawnSync(process.execPath, ['-e',
            'require("node:assert/strict").equal(require(process.argv[1]).version, process.argv[2])',
            path.join(output, file), version], { stdio: 'inherit' });
        if (result.error) throw result.error;
        assert.equal(result.status, 0, file);
    }
    const sourceInputs = Object.fromEntries([...sources].map(([file, snapshot]) => [file, snapshot.content]));
    const next = { ...manifest, version, distributionRevision: version, baseVersion: '2.6',
        baseRuntimeManifestSha256: baselineHash, baseSourceInputs: manifest.sourceInputs, sourceInputs,
        additionalRulesFunctionSha256: factoryHash, files,
        ...(support ? {catalogSupportFactorySha256:support.sha256} : {}),
        installation: manifest.installation.map(row => ({ ...row, file: rename(row.file) })),
        coreFormatting: { ...coreFormatting, outputBytes: files[stem + '.js'].bytes },
        rulesFormatting: formattedFactory.proof };
    next.prerelease = true;
    verifySources();
    fs.writeFileSync(path.join(output, manifestName), JSON.stringify(next, null, 2) + '\n');
    console.log(JSON.stringify({ version, overlays: names, core: files[stem + '.js'].bytes }));
}

if (require.main === module) build().catch(error => { console.error(error); process.exitCode = 1; });

module.exports = {packCatalogBytes,readPackedCatalog,packCatalogText,unpackCatalogText,catalogAlphabet,packCatalogHuffman,unpackCatalogHuffman,catalogHuffmanCodes,inflateCatalogBytes,compactCatalogValues,catalogLzmaReader,poolRuntimeStrings};
