'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');

const filename = path.resolve(__dirname, '../v223/browser.cjs');
let code = fs.readFileSync(filename, 'utf8');
function replaceOnce(before, after) {
    assert.equal(code.split(before).length, 2, before);
    code = code.replace(before, () => after);
}

replaceOnce(
    "const optionalReadDeadline = manifest.version === '2.23.9' || manifest.baseVersion === '2.23.9';",
    "assert(['2.3','2.4','2.4.1','2.4.2','2.4.3','2.5','2.5.1','2.6'].includes(manifest.version)); const optionalReadDeadline = true; const stagedArchiveProgress = ['2.5.1','2.6'].includes(manifest.version);"
);
replaceOnce("const archiveFeedback = ['2.23.8', '2.23.9'].includes(manifest.version);", 'const archiveFeedback = true;');
replaceOnce("parameters.prop !== 'imageinfo' || !parameters.titles?.startsWith('Portal:')",
    "parameters.action !== 'query' || !parameters.titles?.startsWith('Portal:')");
code = code.replaceAll("'Buscar cópias arquivadas'", "'Arquivar referências'");
replaceOnce("await archiveStatus() === 'Buscando cópias arquivadas…'", "(stagedArchiveProgress ? (await archiveStatus()).startsWith('Referências consultadas 0 de 1 · Consultando') : await archiveStatus() === 'Referências consultadas 0 de 1')");

replaceOnce(
    "else if (['adjust', 'adjust-busy'].includes(flow) || flow.startsWith('stall-destination')) draft = refAndImage;",
    String.raw`else if (['adjust', 'adjust-busy'].includes(flow) || flow.startsWith('stall-destination')) {
        draft = refAndImage;
        if (['2.5','2.5.1','2.6'].includes(manifest.version) && flow.startsWith('stall-destination')) {
            draft = '{{Info/Aeroporto/Wikidata}}\n' + draft + '\n[[Categoria:Aeroportos do Japão]]\n';
        }
    }`
);

replaceOnce("'Nenhuma referência pôde ser consultada neste rascunho.'",
    "stagedArchiveProgress ? 'Nenhuma referência elegível para arquivamento neste rascunho.' : 'Nenhuma referência pôde ser consultada neste rascunho.'");
const marker = "            check(await source() === correct, 'The conversation is preserved exactly');";
replaceOnce(marker, marker + String.raw`
            const malformed = '{{PD}}\n{{Marca de projeto|Ciência da computação|?}}\n';
            const repaired = '{{PD}}\n{{Marca de projeto|?|Ciência da computação|?|Biografia|?}}\n';
            await driver.navigate(origin + '/?scenario=talk');
            await wait('window.RevisaWiki?.version===' + JSON.stringify(manifest.version) +
                '&&!!document.querySelector(".ajg-run")','Talk editor started');
            await driver.evaluate('__rw219UI.articleSource="{{Portal3|Biografias|Ciência da computação}}";' +
                '__rw219UI.queryPageOverrides={[mw.config.get("wgPageName").replaceAll("_"," ")]:{revisions:[{revid:100,slots:{main:{contentmodel:"wikitext",content:'+JSON.stringify(malformed)+'}}}]}};' +
                '__rw219UI.write('+JSON.stringify(malformed)+')');
            await click('.ajg-run');
            await wait('__rw219UI.read()==='+JSON.stringify(repaired)+'&&!window.RevisaWiki.processing.active',
                'Malformed project starts with its quality slot before deduplicated addition');
            check(await summary() === '{{Marca de projeto}}', 'Talk summary lists just the changed header');
`);

const testMarker = "    const longDraftResults = [];";
replaceOnce(testMarker, String.raw`
    if (manifest.version === '2.6') await test('count-belongs-to-current-click', async () => {
        await load('adjust');
        const before = await source();
        await click('.ajg-run');
        await wait('!RevisaWiki.processing.active&&__rw219UI.read()!==' + JSON.stringify(before) +
            '&&!document.querySelector(".ajg-result-count").hidden', 'Adjusted draft and count');
        const after = await source();
        await click('.ajg-run');
        await wait('!RevisaWiki.processing.active&&document.querySelector(".ajg-status").textContent' +
            '==="Nenhuma alteração automática aplicada."', 'Second click ends without changes');
        check(await source() === after, 'Second pass retains the same bytes');
        check(await read('document.querySelector(".ajg-result-count").hidden&&' +
            '!document.querySelector(".ajg-result-count").textContent&&document.querySelector(".ajg-bytes").hidden'),
            'Previous count and byte delta are cleared or hidden');
        check(await read('!document.querySelector(".ajg-undo").disabled'), 'Latest adjustment can still be undone');
        await click('.ajg-undo');
        await wait('__rw219UI.read()===' + JSON.stringify(before), 'Undo retains the original draft');
    });
` + testMarker);

const runner = new Module(filename, module);
runner.filename = filename;
runner.paths = Module._nodeModulePaths(path.dirname(filename));
runner._compile(code, filename);
