'use strict';

function officialInfoboxAddress(value, { ownerName, read }) {
    const text = value.trim();
    if (!text) return value;
    const pair = /^\[([^\s\[\]{}<>|]+)[ \t]+([^\r\n\[\]{}<>|]+)\]$/u.exec(text);
    let address = pair ? pair[1] : text;
    let label = pair ? pair[2].trim() : '';
    if (!pair && text.startsWith('{{')) {
        const box = read(text);
        if (box?.title !== 'URL' || box.fields.length > 2 ||
            new Set(box.fields.map(field => field.key)).size !== box.fields.length ||
            box.fields.some(field => !['1', '2'].includes(field.key))) return null;
        address = box.fields.find(field => field.key === '1')?.value.trim() || '';
        label = box.fields.find(field => field.key === '2')?.value.trim() || '';
    }
    if (!/^https?:\/\/[^\s\[\]{}<>|]+$/u.test(address) || /[\u0000-\u001f\u007f]/u.test(address)) return null;
    let url;
    try {
        url = new URL(address);
    } catch {
        return null;
    }
    if (url.username || url.password || !url.hostname.includes('.')) return null;
    const displayHostname = candidate => candidate.toLowerCase().replace(/^www\./u, '');
    const equivalentLabel = !label || label === address ||
        displayHostname(label) === displayHostname(url.hostname) ||
        typeof ownerName === 'string' && label.normalize('NFC') === ownerName.trim().normalize('NFC');
    if (!equivalentLabel) return null;
    const at = value.indexOf(text);
    return value.slice(0, at) + address + value.slice(at + text.length);
}

module.exports = { officialInfoboxAddress };
