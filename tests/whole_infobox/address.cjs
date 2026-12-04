'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { officialInfoboxAddress } = require('../../src/whole_infobox/address.cjs');
const api = require(path.resolve(process.argv[2], 'RevisaWiki_v2_4_3.js'));
const options = { ownerName: 'Prêmio Exemplo', read: api.v2221InfoboxRead };
const url = 'https://www.example.org/prize?a=1#history';
const credentialExample = new URL(url);
credentialExample.username = 'exemplo';
credentialExample.password = 'ficticio';

for (const [before, after] of [
    [url, url],
    [' [' + url + ' example.org] \n', ' ' + url + ' \n'],
    ['[' + url + ' Prêmio Exemplo]', url],
    ['{{URL|1=' + url + '|2=Prêmio Exemplo}}', url],
    ['{{URL|1=' + url + '}}', url],
]) assert.equal(officialInfoboxAddress(before, options), after);

for (const before of [
    '[' + url + ' Resultados de 2024]',
    '[' + url + ' [[Rótulo]]]',
    '[' + url + ' example.org] [' + url + ' outro]',
    '{{URL|1=' + url + '|1=https://example.org/other}}',
    '{{URL|1=' + url + '|3=controle}}',
    credentialExample.href,
    'ftp://www.example.org/prize',
    'https://localhost/prize',
]) assert.equal(officialInfoboxAddress(before, options), null, before);

console.log(JSON.stringify({ checks: 13, status: 'passed' }));
