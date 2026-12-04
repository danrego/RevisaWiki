'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const fixture = path.resolve(__dirname, '../v223/browser.cjs');
assert(process.argv[4], 'Supply a frozen local corpus: runtime browser corpus.json');
let script = fs.readFileSync(fixture, 'utf8');

const start = script.indexOf("    await test('split-installation-and-undo'");
const end = script.indexOf('    check(mutations === 0', start);
assert(start > 0 && end > start);
script = script.slice(0,start) + String.raw`
    const longDraftResults = [];
    const sha = text => createHash('sha256').update(text).digest('hex');
    const filters = process.env.RW_FINAL_BROWSER_CASES?.split(',');
    for (const [index, draft] of longDrafts.entries()) if (!filters || filters.includes(draft.key)) await test('saved-' + draft.key, async () => {
        console.log(JSON.stringify({event:'starting',key:draft.key}));
        await load('long-adjust', { title: draft.title, draft: String(index), watch: '1', bundle: process.env.RW_LARGE_MODE || 'core' });
        check(sha(await source()) === draft.sha256, 'Frozen input');
        await driver.evaluate('__rw219UI.startTrace()');
        await click('.ajg-run');
        let timedOut = false;
        try{
            await wait('!RevisaWiki.processing.active && __rw219UI.measure.jobs.length>0',
                'Browser completed large saved draft', Number(process.env.RW_LARGE_WAIT_MS) || 75000);
        }catch (error) {
            if(!String(error.message).startsWith('Browser completed large saved draft'))throw error;
            timedOut = true;
            await driver.evaluate('document.querySelector("#revisawiki-ptwiki .ajg-stop").click()');
            await wait('!RevisaWiki.processing.active','Browser still responsive and allows cancellation', 7000);
        }
        const status = await read('__rw219UI.collectTrace()');
        const result = await source();
        const outputSha = sha(result);
        check(status.providerRequests===0, 'Only isolated services');
        if(timedOut)check(outputSha===draft.sha256,'Cancelled draft preserved');
        if(outputSha!==draft.sha256){
            check(status.matchesWorker, 'Exact worker output was applied');
            check(status.workerPreservation===0 && status.workerAcceptance,'Accepted after preservation');
            check(status.workerCount>0 && status.count.startsWith(status.workerCount+' ajuste'), 'Exact count is already available');
        }
        const math = text => [...text.matchAll(/<(math|chem)\b[^>]*>[\s\S]*?<\/\1\s*>/gi)].map(item => item[0]);
        assert.deepEqual(math(result),math(draft.source),'Formula preservation in actual editor');
        const row={formulas:math(result).length,key:draft.key,bytes:draft.bytes,refs:draft.refs,tables:draft.tables,inputSha:draft.sha256,
            outputSha,delta:Buffer.byteLength(result)-draft.bytes,timedOut,...status};
        longDraftResults.push(row);
        console.log(JSON.stringify(row));
    });
` + script.slice(end);
const anchor = '    qa.outbound = [];';
assert.equal(script.split(anchor).length, 2);
script=script.replace(anchor,()=>String.raw`
    qa.outbound = [];
    qa.measure={jobs:[],timeline:[],requests:[]};
    const BaseWorker=window.Worker;
    window.Worker=class extends BaseWorker {
        constructor(...args){
            super(...args);
            this.addEventListener('message',({data})=>{
                if(data?.type==='started')qa.measure.jobs.at(-1).ack=performance.now()-qa.start;
                if(data?.type==='progress'){
                    const job=qa.measure.jobs.at(-1);
                    if(job.at!==undefined && job.timeline.at(-1)?.phase!==data.message && job.timeline.length<200)
                        job.timeline.push({at:performance.now()-qa.start,phase:data.message});
                }
                if(data?.type==='result'){
                    const result=data.result;
                    const job=qa.measure.jobs.at(-1);
                    job.done=performance.now()-qa.start;
                    job.checked={count:result.retainedAdjustments?.count??null, findings:result.preservation?.length??null,
                        accepted:result.localCompositionSafety?.accepted??null, recovery:!!result.automaticRecovery};
                    qa.workerResult=result;
                }
            });
        }
        postMessage(data,...args){
            if(data?.type==='calculate')qa.measure.jobs.push({kind:data.job?.kind,checkpoint:!!data.job?.v2215Checkpoint,
                pageScope:data.job?.options?.sectionOnly,at:performance.now()-qa.start,timeline:[]});
            return super.postMessage(data,...args);
        }
    };
    const Api=mw.Api;
    mw.Api=function(...args){
        const client=new Api(...args);
        for(const method of ['get','post']){
            const base=client[method];
            if(typeof base!=='function')continue;
            client[method]=args=>{
                qa.measure.requests.push({at:qa.start ? performance.now()-qa.start:null,action:args?.action,prop:args?.prop,
                    generator:args?.generator});
                return base.call(client,args);
            };
        }
        return client;
    };
    qa.startTrace=()=>{
        const gaps=[];
        let previous=performance.now();
        qa.start=previous;
        const handle=setInterval(()=>{
            const now=performance.now(),gap=now-previous;
            previous=now;
            if(gap>50)gaps.push([now-qa.start,gap,document.querySelector('.ajg-status')?.textContent]);
        },25);
        qa.collectTrace=()=>{
            const elapsedMs=performance.now()-qa.start;
            clearInterval(handle);
            const worker=qa.workerResult;
            return {elapsedMs,providerRequests:qa.outbound.length,workerStarts:qa.workerStarts,
                status:document.querySelector('.ajg-status')?.textContent,summary:qa.summary(),
                count:document.querySelector('.ajg-result-count')?.textContent,
                checked:document.querySelector('.ajg-run')?.dataset.codeChecked,
                matchesWorker:worker?.text===qa.read(),workerCount:worker?.retainedAdjustments?.count??null,
                workerPreservation:worker?.preservation?.length??null,workerAcceptance:worker?.localCompositionSafety?.accepted??null,
                jobs:qa.measure.jobs,requests:qa.measure.requests,
                longestGaps:gaps.sort((a,b)=>b[1]-a[1]).slice(0,8)};
        };
    };
`);

const runner = new Module(fixture, module);
runner.filename = fixture;
runner.paths = Module._nodeModulePaths(path.dirname(fixture));
runner._compile(script, fixture);
