const V223_ARCHIVE_LAUNCH = 'RevisaWiki.archive.open.v1';

function v223ArchiveSummary(previous, count) {
    if (previous !== '' || !count) return previous;
    return 'Arquivamento de ' + count + (count === 1 ? ' referência' : ' referências');
}

function v223MountArchive({ panel, actions, editor, summary, context, contextSame, options, busy, archiveBusy, mw, document }) {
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
    const start = button('revisawiki-archive', label('Buscar cópias arquivadas', 'Find archived copies'));
    const cancel = button('revisawiki-archive-cancel', label('Cancelar', 'Cancel'));
    const use = button('revisawiki-archive-use', label('Usar as capturas encontradas', 'Use captures found'));
    const undo = button('revisawiki-archive-undo', label('Desfazer arquivamento', 'Undo archiving'));
    for (const control of [start, undo]) control.classList.add('ajg-archive-gated');
    const row = document.createElement('div');
    const status = document.createElement('span');
    const links = document.createElement('details');
    const heading = document.createElement('summary');
    const list = document.createElement('ul');
    row.className = 'ajg-actions';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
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

    const incomplete = label('Não foi possível concluir a busca.', 'The search could not be completed.');

    function showApplied(applied, archive) {
        const number = applied.changes.length;
        if (number) {
            status.textContent = label(number + (number === 1 ? ' referência arquivada no rascunho.' : ' referências arquivadas no rascunho.'),
                number + (number === 1 ? ' reference archived in the draft.' : ' references archived in the draft.'));
            if (archive.failed) status.textContent += ' ' + incomplete;
        } else if (archive.failed) {
            status.textContent = incomplete;
        } else if (!archive.total) {
            status.textContent = label('Nenhuma referência pôde ser consultada neste rascunho.', 'No references could be checked in this draft.');
        } else if (archive.matches.length) {
            status.textContent = label('Nenhuma cópia foi adicionada ao rascunho.', 'No copies were added to the draft.');
        } else {
            status.textContent = label('Nenhuma cópia arquivada encontrada.', 'No archived copies found.');
        }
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
        const token = { controller: new AbortController(), disposition: 'finish' };
        operation = token;
        let lifecycle;
        row.hidden = cancel.hidden = false;
        links.hidden = undo.hidden = use.hidden = true;
        status.textContent = label('Buscando cópias arquivadas…', 'Searching for archived copies…');
        try {
            archiveBusy(panel, true);
            const cfg = { ...options(), namespaceNumber: page.namespace, contentModel: page.model };
            const source = editor().read();
            lifecycle = new MutationObserver(() => {
                if (!connected()) {
                    token.disposition = 'discard';
                    token.controller.abort();
                }
            });
            lifecycle.observe(panel.parentNode, { childList: true });
            await new Promise(resolve => root.setTimeout(resolve, 0));
            if (!connected()) return;
            const archive = await v223ArchiveRun(source, cfg, {
                signal: token.controller.signal,
                progress({ done, total, found }) {
                    if (!connected() || token.disposition !== 'finish') return;
                    if (done > 0 && done < total) {
                        status.textContent = label('Referências consultadas ' + done + ' de ' + total,
                            'References checked ' + done + ' of ' + total);
                    }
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
                if (current.read() !== applied.text) {
                    status.textContent = label('O editor não confirmou as alterações.', 'The editor did not confirm the changes.');
                    return;
                }
                const record = { applied, owned: null, cfg };
                history = record;
                const field = summary();
                const before = field?.read();
                const after = typeof before === 'string' ? v223ArchiveSummary(before, applied.changes.length) : '';
                if (field && before !== after) {
                    field.write(after);
                    record.owned = { id: field.id, before, after };
                }
            }
            showApplied(applied, archive);
        } catch {
            status.textContent = incomplete;
        } finally {
            lifecycle?.disconnect();
            operation = null;
            use.hidden = cancel.hidden = true;
            undo.hidden = !history;
            archiveBusy(panel, false);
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
            if (field?.id === owned.id && field.read() === owned.after) field.write(owned.before);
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
