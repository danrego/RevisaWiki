'use strict';

// Re-run the previous assertions with the new artifact identity. All fixtures
// and expected behavior remain in the original suites.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { spawnSync } = require('node:child_process');

const dist = path.resolve(process.argv[2] || path.join(__dirname, '../../dist/2.23.0'));
const suite = process.argv[3] || 'core';
const base = path.resolve(__dirname, '..');
const manifest = path.join(dist, 'MANIFESTO_RUNTIME.json');
const { version } = require(manifest);
const stem = 'v' + version.replaceAll('.', '_');
process.env.REVISAWIKI_RELEASE_DIR = dist;
process.env.REVISAWIKI_RELEASE_MANIFEST = manifest;
process.env.REVISAWIKI_CURRENT_CORE = path.join(dist, 'RevisaWiki_' + stem + (suite === 'complete' ? '_completo' : '') + '.js');

const candidates = {
    'core': [
        'hotfix22222.cjs', 'v2222/citation_archive_state.cjs', 'v2222/citation_reference_quote_flow.cjs',
        'v2222/reference_dead_link_retention.cjs', 'v2222/layout_talk_context.cjs',
        'v2222/infobox_regression.cjs', 'v2222/reference_citation_regression.cjs', 'v2222/citation_consumer_contracts.cjs',
    ],
    'complete': ['hotfix22222.cjs', 'v2222/reference_citation_regression.cjs', 'v2222/citation_consumer_contracts.cjs'],
    'bootstrap': ['v2221/bootstrap_contract.cjs'],
};
assert(candidates[suite]);
const chosen = process.argv[4] ? candidates[suite].filter(file => file === process.argv[4]) : candidates[suite];
assert(chosen.length);
if (!process.argv[4]) {
    for (const file of chosen) {
        const result = spawnSync(process.execPath, [__filename, dist, suite, file], { stdio: 'inherit' });
        if (result.error) throw result.error;
        assert.equal(result.status, 0, file);
    }
    process.exit(0);
}
const names = new Set(chosen.map(name => path.join(base, name)));
const adapterFiles = new Set(['v2222/harness.cjs', 'v2220/harness.cjs', 'v2222/release_test_adapter.cjs']
    .map(name => path.join(base, name)));
const originalLoad = Module._extensions['.cjs'] || Module._extensions['.js'];
Module._extensions['.cjs'] = function load(fileModule, file) {
    if (!names.has(file) && !adapterFiles.has(file)) return originalLoad(fileModule, file);
    let text = fs.readFileSync(file, 'utf8');
    if (file.endsWith('hotfix22222.cjs')) {
        text = text.replaceAll('2.22.2.2', version).replaceAll('v2_22_2_2', stem);
    } else if (suite === 'bootstrap') {
        text = text.replaceAll('2.22.1', version).replaceAll('v2_22_1', stem);
    } else {
        text = text.replace(/(?:assert\.equal\([^,\n]+\.version,|\.version[ \t]*===)[ \t]*['"]2\.22(?:\.[012]){1,2}['"]/g,
            identity => identity.replace(/['"]2\.22(?:\.[012]){1,2}['"]/, JSON.stringify(version)));
        if (file.endsWith('citation_reference_quote_flow.cjs')) {
            // The 2.22.2.1 hotfix preserved jornal. Keep the quote and reference
            // assertions with that already-published field and adjustment count.
            assert.equal(text.split('|obra=Revista').length - 1, 4);
            text = text.replaceAll('|obra=Revista', '|jornal=Revista')
                .replace('plain.replace(broken,fixed),2)', 'plain.replace(broken,fixed),1)')
                .replace('unchanged-native-book-language\',before,after,9)', 'unchanged-native-book-language\',before,after,6)');
        }
    }
    return fileModule._compile(text, file);
};
process.argv[2] = dist;
process.argv[3] = suite;
for (const entry of names) Module._load(entry, null, true);
