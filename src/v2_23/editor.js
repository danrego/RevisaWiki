const V223_ARCHIVE_LAUNCH = 'RevisaWiki.archive.open.v1';
const V223_SUMMARY = /(?:^| · )Arquivamento de \d+ referências?$/;

function v223ArchiveSummary(previous, count) {
    if (!count || /(?:^| · )Arquivamento de \d+ referências?(?:$| · )/.test(previous)) return previous;
    const note = 'Arquivamento de ' + count + (count === 1 ? ' referência' : ' referências');
    const separator = previous && !/\/\*[^*]*\*\/\s*$/.test(previous) ? ' · ' : previous && !/\s$/.test(previous) ? ' ' : '';
    const result = previous + separator + note;
    return result.length <= 500 ? result : previous;
}

function v223MountArchive({ panel, actions, editor, summary, context, contextSame, options, busy, mw, document }) {
    const adapter = editor();
    const page = context(adapter);
    if (!adapter || page?.namespace !== 0 || page.model !== 'wikitext' || panel.querySelector('#revisawiki-archive')) return;
    const english = !/^pt(?:-|$)/i.test(mw.config.get('wgUserLanguage') || 'pt');
    const label = (pt, en) => english ? en : pt;
    function button(id, text) {
        const item = document.createElement('button');
        item.id = id;
        item.type = 'button';
        item.className = 'ajg-btn';
        item.textContent = text;
        return item;
    }
    const start = button('revisawiki-archive', label('Arquivar referências', 'Archive references'));
    const cancel = button('revisawiki-archive-cancel', label('Cancelar', 'Cancel'));
    const use = button('revisawiki-archive-use', label('Usar as capturas encontradas', 'Use captures found'));
    const undo = button('revisawiki-archive-undo', label('Desfazer arquivamento', 'Undo archiving'));
    const row = document.createElement('div');
    const status = document.createElement('span');
    const links = document.createElement('details');
    const heading = document.createElement('summary');
    const list = document.createElement('ul');
    row.className = 'ajg-actions';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    heading.textContent = label('Capturas aplicadas', 'Applied captures');
    links.append(heading, list);
    row.append(status, use, cancel, undo, links);
    actions.append(start);
    panel.append(row);
    use.hidden = cancel.hidden = links.hidden = undo.hidden = row.hidden = true;
    let operation = null;
    let history = null;

    function connected() {
        return panel.isConnected && contextSame(page, context(editor()));
    }

    function showApplied(applied) {
        const number = applied.changes.length;
        status.textContent = number === 0 ? label('Nenhuma captura aplicada.', 'No captures applied.')
            : label(number + (number === 1 ? ' referência arquivada.' : ' referências arquivadas.'),
                number + (number === 1 ? ' reference archived.' : ' references archived.'));
        list.replaceChildren();
        const captures = applied.changes.flatMap(update => [update.url, update.secondary].filter(Boolean));
        for (const [index, url] of captures.entries()) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = url;
            link.rel = 'noopener noreferrer';
            link.target = '_blank';
            link.textContent = label('Captura ' + (index + 1), 'Capture ' + (index + 1));
            item.append(link);
            list.append(item);
        }
        links.hidden = number === 0;
        undo.hidden = !history;
    }

    async function run() {
        if (operation || busy() || !connected()) return;
        const cfg = { ...options(), namespaceNumber: page.namespace, contentModel: page.model };
        const source = editor().read();
        const token = { controller: new AbortController(), disposition: 'finish' };
        operation = token;
        const lifecycle = new MutationObserver(() => {
            if (!connected()) {
                token.disposition = 'discard';
                token.controller.abort();
            }
        });
        lifecycle.observe(panel.parentNode, { childList: true });
        row.hidden = cancel.hidden = false;
        links.hidden = undo.hidden = use.hidden = true;
        start.disabled = true;
        status.textContent = label('Buscando capturas…', 'Looking for captures…');
        try {
            await new Promise(resolve => root.setTimeout(resolve, 0));
            if (!connected()) return;
            const archive = await v223ArchiveRun(source, cfg, {
                signal: token.controller.signal,
                progress({ done, total, found }) {
                    if (!connected() || token.disposition !== 'finish') return;
                    status.textContent = label('Consultas concluídas ' + done + ' de ' + total,
                        'Lookups complete ' + done + ' of ' + total);
                    use.hidden = found === 0 || done >= total;
                },
            });
            if (!connected()) return;
            if (token.disposition === 'discard') {
                status.textContent = label('Arquivamento cancelado.', 'Archiving cancelled.');
                return;
            }
            const current = editor();
            const applied = v223ArchiveApply(current.read(), archive, cfg);
            if (applied.changes.length) {
                current.write(applied.text);
                if (current.read() !== applied.text) return;
                const field = summary();
                const before = field?.read();
                const after = typeof before === 'string' ? v223ArchiveSummary(before, applied.changes.length) : '';
                const owned = field && before !== after ? { id: field.id, before, after, suffix: after.slice(before.length) } : null;
                if (owned) field.write(after);
                history = { applied, owned, cfg };
            }
            showApplied(applied);
        } catch {
            status.textContent = label('Nenhuma captura aplicada.', 'No captures applied.');
        } finally {
            lifecycle.disconnect();
            operation = null;
            start.disabled = false;
            use.hidden = cancel.hidden = true;
            undo.hidden = !history;
        }
    }
    start.addEventListener('click', run);
    cancel.addEventListener('click', () => {
        if (!operation) return;
        operation.disposition = 'discard';
        operation.controller.abort();
    });
    use.addEventListener('click', () => {
        if (!operation) return;
        operation.disposition = 'use';
        operation.controller.abort();
    });
    undo.addEventListener('click', () => {
        if (!history || operation || busy() || !connected()) return;
        const current = editor();
        const { applied, owned, cfg } = history;
        const result = v223ArchiveUndo(current.read(), applied, cfg);
        if (result.count) current.write(result.text);
        if (owned && result.count === applied.changes.length) {
            const field = summary();
            if (field?.id === owned.id) {
                const text = field.read();
                if (text === owned.after) field.write(owned.before);
                else if (text.endsWith(owned.suffix) && V223_SUMMARY.test(text)) field.write(text.slice(0, -owned.suffix.length));
            }
        }
        history = null;
        list.replaceChildren();
        links.hidden = undo.hidden = true;
        status.textContent = result.count === 0 ? label('Nenhum trecho restaurado.', 'No changes restored.')
            : label('Arquivamento desfeito em ' + result.count + (result.count === 1 ? ' referência.' : ' referências.'),
                'Archiving undone in ' + result.count + (result.count === 1 ? ' reference.' : ' references.'));
    });
    try {
        const prior = root.sessionStorage.getItem(V223_ARCHIVE_LAUNCH);
        if (prior) {
            root.sessionStorage.removeItem(V223_ARCHIVE_LAUNCH);
            const next = JSON.parse(prior);
            if (typeof next?.at === 'number' && next.at <= Date.now() && Date.now() - next.at < 120000 &&
                next.page === page.title.replace(/_/g, ' ') && page.section === null) void run();
        }
    } catch {}
}
