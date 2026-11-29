"""Verify the exact hotfix files against ptwiki's anonymous pre-save parser."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path

from check_wiki_presave_v2222 import ENDPOINT, canonical, request_presave, strict_json
from hashlib import sha256


VERSION = '2.22.2.2'
DATA = 'RevisaWiki_v2_22_2_2_dados.js'


def pin(raw):
    return {'bytes': len(raw), 'sha256': sha256(raw).hexdigest()}


def json_bytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode()


def read_runtime(folder):
    raw_manifest = (folder / 'MANIFESTO_RUNTIME.json').read_bytes()
    manifest = strict_json(raw_manifest)
    assert manifest['version'] == VERSION and manifest['distributionRevision'] == VERSION
    assert DATA in manifest['files']
    return raw_manifest, manifest


def validate_receipt(folder, receipt):
    raw_manifest, manifest = read_runtime(folder)
    for key, value in {
        'kind': 'native-installable-script-pre-save', 'version': VERSION, 'status': 'passed',
        'runtimeManifestSha256': pin(raw_manifest)['sha256'],
        'gateScriptSha256': pin(Path(__file__).read_bytes())['sha256'],
        'apiAction': 'parse', 'onlypst': True, 'authenticated': False,
        'endpoint': ENDPOINT, 'wikipediaWrites': 0,
    }.items():
        assert receipt[key] == value, key
    expected = {name for name in manifest['files'] if not name.endswith('_completo.js')}
    assert set(receipt['scripts']) == expected
    for name in expected:
        parts = Path(name).parts
        assert len(parts) == 1 and name.endswith('.js') or (
            len(parts) == 2 and parts[0] == 'Infocaixas' and name.endswith('.json'))
        raw = (folder / name).read_bytes()
        row = receipt['scripts'][name]
        assert len(raw) < 2_097_152 and row['input'] == pin(raw) == manifest['files'][name]
        allowed = [pin(raw), pin(raw[:-1])] if raw.endswith(b'\n') else [pin(raw)]
        assert row['nativeOutput'] in allowed and row['sourcePreservedExceptTerminalNewline'] is True
        if name.endswith('.json'):
            assert row['contentModel'] == 'wikitext'
            assert row['nativeJsonModel']['canonicalDataPreserved'] is True
        else:
            assert row['contentModel'] == 'javascript'


def check(folder, roundtrip):
    raw_manifest, manifest = read_runtime(folder)
    roundtrip.mkdir(exist_ok=False, parents=True)

    def run(item):
        name, expected = item
        raw = (folder / name).read_bytes()
        assert pin(raw) == expected
        if name.endswith('_completo.js'):
            after = raw
            result = None
        else:
            assert len(raw) < 2_097_152
            model = 'wikitext' if name.endswith('.json') else 'javascript'
            after = request_presave(raw, content_model=model)
            assert after == raw or (raw.endswith(b'\n') and after == raw[:-1]), name
            result = {'input': expected, 'contentModel': model, 'nativeOutput': pin(after),
                      'sourcePreservedExceptTerminalNewline': True}
            if name.endswith('.json'):
                json_after = request_presave(raw, content_model='json')
                assert canonical(strict_json(raw)) == canonical(strict_json(json_after))
                result['nativeJsonModel'] = {'contentModel': 'json', 'canonicalDataPreserved': True,
                                             'nativeOutput': pin(json_after)}
        target = roundtrip / name
        target.parent.mkdir(exist_ok=True, parents=True)
        target.write_bytes(after)
        return name, result, pin(after)

    with ThreadPoolExecutor(max_workers=2) as pool:
        rows = list(pool.map(run, manifest['files'].items()))
    (roundtrip / 'MANIFESTO_RUNTIME.json').write_bytes(json_bytes(
        {**manifest, 'files': {name: output for name, _, output in rows}}))
    receipt = {'kind': 'native-installable-script-pre-save', 'version': VERSION, 'status': 'passed',
               'runtimeManifestSha256': pin(raw_manifest)['sha256'],
               'gateScriptSha256': pin(Path(__file__).read_bytes())['sha256'],
               'scripts': {name: details for name, details, _ in rows if details is not None},
               'endpoint': ENDPOINT, 'apiAction': 'parse', 'onlypst': True, 'authenticated': False,
               'wikipediaWrites': 0}
    validate_receipt(folder, receipt)
    (roundtrip / 'PRESAVE_ROUNDTRIP.json').write_bytes(json_bytes(receipt))
    return receipt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('roundtrip', type=Path)
    args = parser.parse_args()
    result = check(args.runtime, args.roundtrip)
    print(json.dumps({'version': VERSION, 'status': result['status'], 'installableFiles': len(result['scripts'])}))


if __name__ == '__main__':
    main()
