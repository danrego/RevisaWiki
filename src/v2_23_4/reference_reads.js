// Preserve the native observer's complete data and shared collector identity.
// The snapshot never escapes to a writer or to another caller.
function v2234CopyReferenceRead(observed) {
    const containers = new Map();
    const copyRow = row => {
        const copy = { ...row };
        if (row.attrs && typeof row.attrs === 'object') {
            copy.attrs = Object.assign(Object.create(Object.getPrototypeOf(row.attrs)), row.attrs);
        }
        if (row.renderer) copy.renderer = { ...row.renderer };
        if (row.close && typeof row.close === 'object') copy.close = { ...row.close };
        if (row.container) {
            if (!containers.has(row.container)) {
                containers.set(row.container, copyRow(row.container));
            }
            copy.container = containers.get(row.container);
        }
        return copy;
    };
    const helpers = observed.helpers.map(row => {
        const copy = { ...row, calls: row.calls.map(call => ({ ...call })) };
        if (row.fields) copy.fields = row.fields.map(field => ({ ...field }));
        return copy;
    });
    return {
        ...observed,
        refs: observed.refs.map(copyRow),
        empties: observed.empties.map(copyRow),
        unclosed: observed.unclosed.map(copyRow),
        helpers,
        shield: { ...observed.shield, unclosed: observed.shield.unclosed.map(copyRow) }
    };
}
