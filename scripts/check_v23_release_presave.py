"""Check the exact installable RevisaWiki package using native pre-save parsing."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path

from check_v223_presave import pin
from check_wiki_presave_v2222 import ENDPOINT, canonical, request_presave, strict_json

VERSION = '2.3'


def run(runtime, output, version=VERSION):
    manifest_raw = (runtime / 'MANIFESTO_RUNTIME.json').read_bytes()
    manifest = strict_json(manifest_raw)
    assert manifest['version'] == manifest['distributionRevision'] == version
    assert 'testBuild' not in manifest
    output.mkdir(exist_ok=False)

    def verify(item):
        name, expected = item
        raw = (runtime / name).read_bytes()
        assert pin(raw) == expected, name
        if name.endswith('_completo.js'):
            return name, None
        assert len(raw) < 2_097_152, name
        model = 'wikitext' if name.endswith('.json') else 'javascript'
        native = request_presave(raw, content_model=model)
        assert native == raw or raw.endswith(b'\n') and native == raw[:-1], name
        receipt = {'input': expected, 'contentModel': model, 'nativeOutput': pin(native),
                   'sourcePreservedExceptTerminalNewline': True}
        if name.endswith('.json'):
            as_json = request_presave(raw, content_model='json')
            assert canonical(strict_json(raw)) == canonical(strict_json(as_json)), name
            receipt['nativeJsonModel'] = {'contentModel': 'json', 'canonicalDataPreserved': True,
                                          'nativeOutput': pin(as_json)}
        return name, receipt

    with ThreadPoolExecutor(max_workers=2) as pool:
        entries = dict(pool.map(verify, manifest['files'].items()))
    receipt = {'kind': 'native-installable-script-pre-save', 'version': version, 'status': 'passed',
               'runtimeManifestSha256': pin(manifest_raw)['sha256'], 'endpoint': ENDPOINT,
               'gateSha256': pin(Path(__file__).read_bytes())['sha256'],
               'parserClientSha256': pin(Path(__file__).with_name('check_wiki_presave_v2222.py').read_bytes())['sha256'],
               'apiAction': 'parse', 'onlypst': True, 'authenticated': False,
               'scripts': {name: item for name, item in entries.items() if item is not None}, 'wikipediaWrites': 0}
    (output / 'PRESAVE_ROUNDTRIP.json').write_text(json.dumps(receipt, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'status': 'passed', 'files': len(receipt['scripts']), 'wikipediaWrites': 0}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('receipt_dir', type=Path)
    parser.add_argument('--version', choices=('2.3', '2.4', '2.4.1', '2.4.2', '2.4.3', '2.5', '2.5.1'), default=VERSION)
    args = parser.parse_args()
    run(args.runtime, args.receipt_dir, args.version)
