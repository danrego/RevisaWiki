// Literal flags in the infobox fields that display a place name.
const V2237_FLAG_BIO_FIELDS = new Set(['nacionalidade', 'cidadania', 'local_nascimento', 'nascimento_local',
    'nascimento_país', 'local_morte', 'morte_local', 'local_falecimento', 'país_de_residência', 'pais_de_residencia']);
const V2237_FLAG_BIO_BOXES = new Set(['info/biografia','info/biografia/lua','info/cientista',
    'info/ator','info/escritor','info/político','info/titular de cargo','info/jornalista','info/autor']);
const V2237_FLAG_LITERAL_FIELDS = new Map([
    // Exact field readers examined in the native template source.
    ['info/filme', ['país']],                       // 73333197
    ['info/televisão', ['país']],                  // 73536009
    ['info/empresa', ['sede', 'local']],           // 73533125
    ['info/organização', ['sede']],                // 73533140
    ['info/ilha', ['país', 'países']],             // 72370863
    ['info/rio', ['país', 'país1', 'países', 'país_bacia', 'países_bacia']],  // 71962339
    ['info/lago', ['país', 'pais', 'países', 'paises']], // 66055013
    ['info/montanha', ['país', 'pais', 'países', 'paises', 'Países']],      // 73036070
    // Country of birth or death. National representation fields and flags
    // in sports statistics retain their separate scope.
    ['info/futebolista', ['nascimento_país', 'paisnatal', 'morte_país', 'paisdamorte']], // 73340185
]);
const V2237_FLAG_ICON_READERS = new Set(['Flagicon', 'ÍconeBandeira', 'Flagdeco']);
const V2237_FLAG_NATIVE_BANDEIRA = new Map(V2237_FLAG_NATIVE_DATA.bandeira);
const V2237_FLAG_SUFFIXED_ICONS = new Map(V2237_FLAG_NATIVE_DATA.suffixedIcons.map(([name, text]) => [name, text]));

function v2237FlagFields(source, box, cfg, prior) {
    const verified = V2237_FLAG_LITERAL_FIELDS.get(box.name);
    if (verified) return verified;
    if (!v222FlagCivilian(source, box, cfg)) return null;
    return V2237_FLAG_BIO_BOXES.has(box.name) ? [...V2237_FLAG_BIO_FIELDS] : prior;
}

function v2237FlagNativeField(box, field) {
    return V2237_FLAG_LITERAL_FIELDS.get(box.name)?.includes(field.key) ||
        ['info/biografia','info/cientista'].includes(box.name) && V2237_FLAG_BIO_FIELDS.has(field.key);
}

function v2237FlagCall(raw, catalog) {
    const key = v222FlagKey(raw);
    if (!key) return null;
    const original = catalog.get(key);
    if (original) return { key, text: original, icon: false };
    const [header, arg] = key.slice(2, -2).split('|');
    const mappedIcon = V2237_FLAG_SUFFIXED_ICONS.get(header);
    if (arg === undefined) return mappedIcon ? { key, text: mappedIcon, icon: true } : null;
    const country = catalog.get('{{Flagcountry|' + arg + '}}');
    if (!country) return null;
    if (V2237_FLAG_ICON_READERS.has(header)) return { key, text: country, icon: true };
    if (header === 'Bandeira') {
        const checked = V2237_FLAG_NATIVE_BANDEIRA.get(arg);
        return checked === country ? { key, text: checked, icon: true } : null;
    }
    if (header === 'Bandeira2') {
        const sameLabel = catalog.get('{{Flag|' + arg + '}}');
        const link = sameLabel && /^\[\[([^|\]#]+)(?:\|([^|\]#]+))?\]\]$/.exec(sameLabel);
        if (link) return { key, text: link[2] || link[1], icon: false };
    }
    return null;
}

function v2237FlagValue(value, view, nodes, catalog) {
    if (!nodes.length || nodes.length > 16) return [];
    const edits = [];
    for (const node of nodes) {
        const match = v2237FlagCall(value.slice(node.start, node.end), catalog);
        if (!match) return [];
        edits.push({ start: node.start, end: node.end, ...match });
    }
    if (view.slice(0, edits[0].start).trim()) return [];
    const last = edits.at(-1);
    const rest = view.slice(last.end).trim();
    if (rest && edits.length === 1 && last.icon) {
        const base = /^\[\[([^\[\]|#]+)(?:\|[^\[\]|#]+)?\]\]$/.exec(last.text);
        const same = /^\[\[([^\[\]|#]+)(?:\|[^\[\]|#]+)?\]\]$/.exec(rest);
        const actualLink = /^[ \t]*(?=\[\[)/.exec(value.slice(last.end));
        if (actualLink && base && same && base[1].replaceAll('_',' ') === same[1].replaceAll('_',' ')) {
            return [{...last, end:last.end + actualLink[0].length, text:''}];
        }
    }
    if (rest) return [];
    for (let n = 1; n < edits.length; n++) {
        const sep = view.slice(edits[n-1].end, edits[n].start);
        if (!/^[ \t\r\n]*(?:,|;|\/|<br\s*\/?>| [Ee] )[ \t\r\n]*$/.test(sep)) return [];
    }
    return edits;
}

