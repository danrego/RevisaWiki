'use strict';

const assert = require('node:assert/strict');

function replaceOnce(source, anchor, replacement) {
    assert.equal(source.split(anchor).length, 2, 'Expected one archive source span: ' + anchor.slice(0, 95));
    return source.replace(anchor, () => replacement);
}

// Page-level eligibility keeps the editor button available before a draft is
// pasted. Only the shared text classifier can authorize a draft query.
function v223DraftArchivePage(title) {
    if (typeof title !== 'string') return false;
    const path = title.replace(/_/g, ' ');
    return /\/[^/\s]/u.test(path) && !/\.(?:js|css|json|lua)(?:\/|$)|\/(?:Predefinição|Template|Módulo|Module)(?::|\/|$)/iu.test(path);
}

function patchFactory(source) {
    const gate = String.raw`
function v223DraftArchiveScope(cfg, source) {
    return v223ArticleScope(cfg) || (typeof source === 'string' && cfg.markup !== false &&
        !cfg.discussionPage && e.v2215ArticleDraftContext(cfg, source));
}
`;
    const inventory = 'function v223ArchiveInventory(source, cfg, localOnly = false) {';
    source = replaceOnce(source, inventory + '\n    if (!v223ArticleScope(cfg) ||',
        gate + '\n' + inventory + '\n    if (!(localOnly ? v223ArticleScope(cfg) : v223DraftArchiveScope(cfg, source)) ||');
    source = replaceOnce(source, 'current !== previous.text && !v223ArticleScope(cfg)',
        'current !== previous.text && !v223DraftArchiveScope(cfg, current)');
    const start = 'function v223MountArchive({ panel, actions, editor, summary, context, contextSame, options, busy, archiveBusy, mw, document }) {';
    source = replaceOnce(source, start, v223DraftArchivePage.toString() + '\n\n' + start);
    source = replaceOnce(source,
        "    if (!adapter || page?.namespace !== 0 || page.model !== 'wikitext' || panel.querySelector('#revisawiki-archive')) return;",
        `    const draft = page?.namespace === 2 && page.section === null && v223DraftArchivePage(page.title);
    if (!adapter || (page?.namespace !== 0 && !draft) || page.model !== 'wikitext' ||
        panel.querySelector('#revisawiki-archive')) return;`);
    source = replaceOnce(source, '            const source = editor().read();\n            lifecycle = ',
        `            const source = editor().read();
            if (draft && !v223DraftArchiveScope(cfg, source)) {
                status.textContent = label('Nenhum rascunho de artigo reconhecido nesta página.', 'No article draft recognized on this page.');
                return;
            }
            lifecycle = `);
    return replaceOnce(source, '            root.sessionStorage.removeItem(V223_ARCHIVE_LAUNCH);\n            const next =',
        '            root.sessionStorage.removeItem(V223_ARCHIVE_LAUNCH);\n            if (draft) return;\n            const next =');
}

function patchCore(source) {
    // The self-contained offline bundle has no read-mode entry point.
    if (!source.includes('function v223ReadLauncher(root,mw){')) return source;
    const start = source.indexOf('function v223ReadLauncher(root,mw){');
    const end = source.indexOf('function v26InstallReadLauncher(', start);
    assert(end > start);
    let launcher = source.slice(start, end);
    launcher = replaceOnce(launcher,
        "mw.config.get('wgNamespaceNumber')!==0||",
        "![0,2].includes(mw.config.get('wgNamespaceNumber'))||");
    launcher = replaceOnce(launcher, "||root.document.getElementById('ca-revisawiki-archive')||!mw.util?.addPortletLink",
        "||!mw.util?.addPortletLink");
    launcher = replaceOnce(launcher, "const e=mw.config.get('wgPageName');if(!e)return;",
        "const e=mw.config.get('wgPageName'),draft=mw.config.get('wgNamespaceNumber')===2,id=draft?'ca-revisawiki-edit-draft':'ca-revisawiki-archive';if(!e||draft&&!v223DraftArchivePage(e)||root.document.getElementById(id))return;");
    launcher = replaceOnce(launcher, "?'Buscar cópias arquivadas':'Find archived copies';",
        "?(draft?'Revisar rascunho':'Buscar cópias arquivadas'):(draft?'Review draft':'Find archived copies');");
    launcher = replaceOnce(launcher, "t,n,'ca-revisawiki-archive');r?.addEventListener",
        't,n,id);if(draft)return;r?.addEventListener');
    return source.slice(0, start) + v223DraftArchivePage.toString() + '\n' + launcher + source.slice(end);
}

// The fixed loader does not load the core in read mode. Provide the same
// neutral navigation there without fetching content or setting the article
// launch marker. The source editor supplies the actual archive button.
function v223DraftReadLauncher(root, mw) {
    if (root.location.hostname !== 'pt.wikipedia.org' || mw.config.get('wgAction') !== 'view' ||
        mw.config.get('wgNamespaceNumber') !== 2 || mw.config.get('wgPageContentModel') !== 'wikitext') return;
    const title = mw.config.get('wgPageName');
    const query = new URL(root.location.href).searchParams;
    if (!v223DraftArchivePage(title) || query.has('oldid') || query.has('diff') ||
        mw.config.get('wgDiffNewId') || mw.config.get('wgIsRedirect') ||
        mw.config.get('wgIsProbablyEditable') === false) return;
    Promise.resolve(mw.loader.using('mediawiki.util')).then(() => {
        const id = 'ca-revisawiki-edit-draft';
        if (!mw.util || !mw.util.addPortletLink || root.document.getElementById(id)) return;
        const label = /^pt(?:-|$)/i.test(mw.config.get('wgUserLanguage') || 'pt') ? 'Revisar rascunho' : 'Review draft';
        mw.util.addPortletLink('p-cactions', mw.util.getUrl(title, { action: 'edit' }), label, id);
    }).catch(() => {});
}

function patchLoader(source) {
    const call = '    v26InstallReadLauncher(window,mw,loadRevisaWiki);';
    return replaceOnce(source, call, [
        v223DraftArchivePage.toString().split('\n').map(line => '    ' + line).join('\n'),
        v223DraftReadLauncher.toString().split('\n').map(line => '    ' + line).join('\n'),
        '    v223DraftReadLauncher(window, mw);',
        call
    ].join('\n'));
}

module.exports = { patchFactory, patchCore, patchLoader };
