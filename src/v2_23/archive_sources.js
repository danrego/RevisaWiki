const V223_ARQUIVO_HOSTS = new Set(['archive.org', 'web.archive.org', 'arquivo.pt', 'archive.today',
    'archive.is', 'archive.ph', 'archive.fo', 'archive.li', 'archive.vn', 'archive.md',
    'webcitation.org', 'www.webcitation.org', 'perma.cc']);
const V223_ARCHIVE_FORMAT = /^[^{}\[\]<>\s|]+$/;

function v223URL(value, { relative = false, publicSource = false } = {}) {
    if (typeof value !== 'string') return null;
    let literal = value.trim().replace(/&(?:amp;|#0*38;|#x0*26;)/gi, '&');
    if (relative && literal.startsWith('//')) literal = 'https:' + literal;
    if (!/^https?:\/\//i.test(literal) || !V223_ARCHIVE_FORMAT.test(literal) || /[\\\u0000-\u001f\u007f]/.test(literal)) return null;
    try {
        const url = new URL(literal);
        if (url.username || url.password) return null;
        const host = url.hostname.toLowerCase().replace(/\.$/, '');
        if (publicSource && (!/^(?:[a-z0-9-]+\.)+[a-z][a-z0-9-]*$/i.test(host) ||
            /(?:^|\.)(?:local|localhost|lan|intranet|internal|home|test|invalid)$/.test(host) ||
            (url.port && !['80', '443'].includes(url.port)) || V223_ARQUIVO_HOSTS.has(host) ||
            /(?:^|\/)(?:private|my-account|intranet)(?:\/|$)|;jsessionid=/i.test(url.pathname) ||
            [...url.searchParams.keys()].some(key => /token|session|signature|password|passwd|credential|api[_-]?key|access[_-]?key|^(?:x-amz-|x-goog-)|^(?:auth|sig|saml|sso|ticket|jwt|key-pair-id|policy)$/i.test(key)))) return null;
        const fragment = url.hash;
        url.hash = '';
        return { href: url.href, fragment, literal, host };
    } catch { return null; }
}

function v223Date(value, kind = 'archive') {
    const raw = typeof value === 'string' ? value.trim() : '';
    if (!raw || /[<>{}[\]|]/.test(raw)) return null;
    const parsed = v218CitationDateValue(raw, kind) || v219SupplementalCitationDateValue(raw, kind);
    if (parsed?.precision !== 'day') return null;
    const { year, month, day } = parsed.identity;
    return [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');
}

function v223Stamp(stamp) {
    if (!/^[0-9]{14}$/.test(stamp)) return null;
    const date = stamp.slice(0, 4) + '-' + stamp.slice(4, 6) + '-' + stamp.slice(6, 8);
    const time = stamp.slice(8, 10) + ':' + stamp.slice(10, 12) + ':' + stamp.slice(12);
    const iso = date + 'T' + time + 'Z';
    const instant = new Date(iso);
    return Number.isFinite(instant.getTime()) && instant.toISOString() === date + 'T' + time + '.000Z' &&
        Number(stamp.slice(0, 4)) >= 1990 && instant.getTime() <= Date.now() ? date : null;
}

function v223WebCiteDate(key) {
    if (!/^[A-Za-z0-9]{9,10}$/.test(key) || /^\d+$/.test(key)) return null;
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let code = 0n;
    for (const char of key) code = code * 62n + BigInt(alphabet.indexOf(char));
    const value = new Date(Number(code.toString().slice(0, 10)) * 1000);
    return Number.isFinite(value.getTime()) && value.getUTCFullYear() >= 1990 && value.getTime() <= Date.now()
        ? value.toISOString().slice(0, 10) : null;
}

function v223ArchiveAddress(value) {
    const address = v223URL(value, { relative: true });
    if (!address) return null;
    const url = new URL(address.href);
    if (url.port) return null;
    const path = url.pathname + url.search;
    let match;
    let provider;
    if (address.host === 'web.archive.org') {
        provider = 'wayback';
        match = /^\/(?:web\/)?(\d{8,14}|\*)([a-z]+_)?\/(https?:\/\/.+)$/i.exec(path);
    } else if (address.host === 'arquivo.pt') {
        provider = 'arquivo';
        match = /^\/(?:wayback|noFrame\/replay)\/(\d{14})([a-z]+_)?\/(https?:\/\/.+)$/i.exec(path);
        if (url.pathname === '/textsearch' && [...url.searchParams].length === 1 && url.searchParams.has('metadata')) {
            const meta = /^(https?:\/\/.+)\/(\d{14})$/i.exec(url.searchParams.get('metadata'));
            const original = meta && v223URL(meta[1], { publicSource: true });
            const date = meta && v223Stamp(meta[2]);
            return original && date && !address.fragment ? { ...address, provider, stamp: meta[2], date, original,
                metadata: true, complete: false, mode: '' } : null;
        }
    } else if (/^archive\.(?:today|is|ph|fo|li|vn|md)$/.test(address.host)) {
        provider = 'archive-today';
        match = /^\/(\d{4}\.\d{2}\.\d{2}-\d{6})()(?:\/)(https?:\/\/.+)$/i.exec(path);
        if (!match && /^\/[a-z0-9]+$/i.test(path)) return { ...address, provider, complete: false, mode: '' };
    } else if (['webcitation.org', 'www.webcitation.org'].includes(address.host)) {
        provider = 'webcite';
        const key = /^\/([a-z0-9]+)$/i.exec(path)?.[1];
        return { ...address, provider, date: key ? v223WebCiteDate(key) : null, complete: false, mode: '' };
    }
    if (!match) return null;
    const original = v223URL(match[3] + address.fragment, { publicSource: true });
    if (!original) return null;
    const stamp = match[1].replace(/[.-]/g, '');
    const date = v223Stamp(stamp);
    if (!date && (provider !== 'wayback' || !/^(?:\d{8,13}|\*)$/.test(stamp))) return null;
    return { ...address, provider, stamp, date, original, mode: match[2] || '', complete: !!date, metadata: false };
}

function v223SameSource(a, b) {
    return !!(a && b && a.href === b.href && (!a.fragment || !b.fragment || a.fragment === b.fragment));
}

function v223Playback(capture, source) {
    return capture.href.replace(/^http:/i, 'https:') + (source.fragment || capture.fragment || '');
}

function v223LiteralURLFromField(value) {
    const text = value.trim();
    if (v223URL(text, { relative: true })) return text;
    const bracket = /^\[(https?:\/\/[^\s[\]<>]+)(?:[ \t]+(?:arquivo|archive|cópia arquivada|captura))?[ \t]*\]$/i.exec(text);
    return bracket?.[1] ?? null;
}

function v223MetadataCapture(row, entry) {
    if (!row || Number(row.statusCode) !== 200 || typeof row.linkToArchive !== 'string') return null;
    const capture = v223ArchiveAddress(row.linkToArchive);
    const reported = v223URL(row.originalURL, { publicSource: true });
    if (!capture?.complete || capture.provider !== 'arquivo' || !v223SameSource(reported, entry.target) ||
        !v223SameSource(capture.original, entry.target) || capture.stamp !== String(row.tstamp)) return null;
    return { ...capture, mime: typeof row.mimeType === 'string' ? row.mimeType.toLowerCase() : '',
        title: typeof row.title === 'string' ? row.title : '', rawFile: row.linkToOriginalFile || '' };
}

function v223ValidCapture(capture, entry, verifyStored = false) {
    if (!capture?.complete || !v223SameSource(capture.original, entry.target) ||
        (entry.publication && capture.date < entry.publication) ||
        (entry.archiveDay && capture.date !== entry.archiveDay) ||
        (entry.capture?.metadata && capture.stamp !== entry.capture.stamp) ||
        (/\.pdf(?:$|\?)/i.test(entry.target.href) && capture.mime && capture.mime !== 'application/pdf')) return false;
    return !verifyStored || (capture.stamp === entry.capture?.stamp && capture.provider === entry.capture.provider);
}
