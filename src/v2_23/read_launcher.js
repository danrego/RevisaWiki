function v223ReadLauncher(root, mw) {
    if (mw.config.get('wgAction') !== 'view' || root.location?.hostname !== 'pt.wikipedia.org') return;
    const ready = () => {
        if (root.location.hostname !== 'pt.wikipedia.org' || mw.config.get('wgAction') !== 'view' ||
            mw.config.get('wgNamespaceNumber') !== 0 || mw.config.get('wgPageContentModel') !== 'wikitext' ||
            mw.config.get('wgDiffNewId') || mw.config.get('wgIsRedirect') ||
            new URL(root.location.href).searchParams.has('oldid') || new URL(root.location.href).searchParams.has('diff') ||
            mw.config.get('wgIsProbablyEditable') === false ||
            root.document.getElementById('ca-revisawiki-archive') || !mw.util?.addPortletLink) return;
        const page = mw.config.get('wgPageName');
        if (!page) return;
        const href = mw.util.getUrl(page, { action: 'edit' });
        const label = /^pt(?:-|$)/i.test(mw.config.get('wgUserLanguage') || 'pt') ? 'Arquivar referências' : 'Archive references';
        const entry = mw.util.addPortletLink('p-cactions', href, label, 'ca-revisawiki-archive');
        entry?.addEventListener('click', event => {
            if (!event.isTrusted || event.defaultPrevented || event.button || event.metaKey ||
                event.ctrlKey || event.shiftKey || event.altKey) {
                return;
            }
            try {
                root.sessionStorage.setItem('RevisaWiki.archive.open.v1',
                    JSON.stringify({ page: page.replace(/_/g, ' '), at: Date.now() }));
            } catch {}
        });
    };
    Promise.resolve(mw.loader.using('mediawiki.util')).then(ready).catch(() => {});
}
