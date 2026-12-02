// The API's own timeout remains in place. Cancel and the matching deadline
// also settle this await when the transport never reports back.
async function v2239OptionalRead(task, request) {
    task.preflightRequests ||= [];
    let rejectStop;
    const stopped = new Promise((resolve, reject) => { rejectStop = reject; });
    const pending = {
        abort() {
            rejectStop(new Error('Consulta encerrada.'));
            try { request.abort?.(); } catch {}
        }
    };
    task.preflightRequests.push(pending);
    const timer = root.setTimeout(pending.abort, 6000);
    try {
        const result = await Promise.race([request, stopped]);
        task.guard();
        return result;
    } finally {
        root.clearTimeout(timer);
        task.preflightRequests = task.preflightRequests.filter(item => item !== pending);
    }
}
