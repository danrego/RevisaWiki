"""Check every installable 2.23 file through anonymous MediaWiki pre-save."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
from pathlib import Path

from check_wiki_presave_v2222 import ENDPOINT, canonical, request_presave, strict_json


def pin(raw):
    return {'bytes': len(raw), 'sha256': sha256(raw).hexdigest()}


def run(source, output):
    manifest_bytes = (source / 'MANIFESTO_RUNTIME.json').read_bytes()
    manifest = strict_json(manifest_bytes)
    assert manifest['version'] == manifest['distributionRevision'] == '2.23.0'
    output.mkdir(exist_ok=False)

    def check(item):
        name, expected = item
        original = (source / name).read_bytes()
        assert pin(original) == expected
        details = None
        after = original
        if not name.endswith('_completo.js'):
            model = 'wikitext' if name.endswith('.json') else 'javascript'
            after = request_presave(original, content_model=model)
            assert after == original or original.endswith(b'\n') and after == original[:-1], name
            details = {'input': expected, 'contentModel': model, 'nativeOutput': pin(after),
                       'sourcePreservedExceptTerminalNewline': True}
            if model == 'wikitext':
                native_json = request_presave(original, content_model='json')
                assert canonical(strict_json(original)) == canonical(strict_json(native_json))
                details['nativeJsonModel'] = {'contentModel': 'json', 'canonicalDataPreserved': True,
                                              'nativeOutput': pin(native_json)}
        file = output / name
        file.parent.mkdir(exist_ok=True, parents=True)
        file.write_bytes(after)
        return name, pin(after), details

    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(check, manifest['files'].items()))
    transformed = {**manifest, 'files': {name: value for name, value, _ in results}}
    receipt = {'kind': 'native-installable-script-pre-save', 'version': manifest['version'], 'status': 'passed',
               'runtimeManifestSha256': pin(manifest_bytes)['sha256'], 'endpoint': ENDPOINT,
               'gateSha256': pin(Path(__file__).read_bytes())['sha256'],
               'parserClientSha256': pin(Path(__file__).with_name('check_wiki_presave_v2222.py').read_bytes())['sha256'],
               'apiAction': 'parse', 'onlypst': True, 'authenticated': False,
               'scripts': {name: row for name, _, row in results if row is not None}, 'wikipediaWrites': 0}
    for name, data in [('MANIFESTO_RUNTIME.json', transformed), ('PRESAVE_ROUNDTRIP.json', receipt)]:
        (output / name).write_text(json.dumps(data, indent=2) + '\n')
    print(json.dumps({'status': 'passed', 'files': len(receipt['scripts']), 'wikipediaWrites': 0}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('runtime', type=Path)
    parser.add_argument('roundtrip', type=Path)
    args = parser.parse_args()
    run(args.runtime, args.roundtrip)
