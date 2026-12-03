"""Verify the exact 2.23.9.1 installation files through an anonymous pre-save."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path

from check_v223_presave import pin
from check_wiki_presave_v2222 import ENDPOINT, canonical, request_presave, strict_json


VERSION = '2.23.9.1'


def run(source, output):
    manifest_raw = (source / 'MANIFESTO_RUNTIME.json').read_bytes()
    manifest = strict_json(manifest_raw)
    assert manifest['version'] == manifest['distributionRevision'] == VERSION
    output.mkdir(exist_ok=False)

    def check(item):
        name, expected = item
        raw = (source / name).read_bytes()
        assert pin(raw) == expected
        after, details = raw, None
        if not name.endswith('_completo.js'):
            assert len(raw) < 2_097_152
            model = 'wikitext' if name.endswith('.json') else 'javascript'
            after = request_presave(raw, content_model=model)
            assert after == raw or (raw.endswith(b'\n') and after == raw[:-1]), name
            details = {'input': expected, 'contentModel': model, 'nativeOutput': pin(after),
                       'sourcePreservedExceptTerminalNewline': True}
            if name.endswith('.json'):
                native = request_presave(raw, content_model='json')
                assert canonical(strict_json(raw)) == canonical(strict_json(native))
                details['nativeJsonModel'] = {'contentModel': 'json', 'canonicalDataPreserved': True,
                                              'nativeOutput': pin(native)}
        destination = output / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(after)
        return name, pin(after), details

    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(check, manifest['files'].items()))
    transformed = {**manifest, 'files': {name: value for name, value, _ in results}}
    receipt = {'kind': 'native-installable-script-pre-save', 'version': VERSION, 'status': 'passed',
               'runtimeManifestSha256': pin(manifest_raw)['sha256'], 'endpoint': ENDPOINT,
               'gateSha256': pin(Path(__file__).read_bytes())['sha256'],
               'parserClientSha256': pin(Path(__file__).with_name('check_wiki_presave_v2222.py').read_bytes())['sha256'],
               'apiAction': 'parse', 'onlypst': True, 'authenticated': False,
               'scripts': {name: row for name, _, row in results if row is not None}, 'wikipediaWrites': 0}
    for name, value in [('MANIFESTO_RUNTIME.json', transformed), ('PRESAVE_ROUNDTRIP.json', receipt)]:
        (output / name).write_text(json.dumps(value, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'status': 'passed', 'files': len(receipt['scripts']), 'wikipediaWrites': 0}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('roundtrip', type=Path)
    args = parser.parse_args()
    run(args.runtime, args.roundtrip)
