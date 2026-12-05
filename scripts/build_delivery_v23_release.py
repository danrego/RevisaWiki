"""Package the verified RevisaWiki runtime, guide, and copy-and-paste index."""

import argparse
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v223_presave import pin
from check_v23_release_presave import VERSION
from check_wiki_presave_v2222 import strict_json


def build(runtime, receipt_dir, qa_file, version=VERSION):
    stem = version.replace('.', '_')
    inputs = ROOT / 'docs' / 'release-inputs' / version
    output = ROOT / 'dist' / version
    docs = ROOT / 'docs' / version
    base_version = {'2.6': '2.5.1', '2.5.1': '2.5', '2.5': '2.4.3', '2.4.3': '2.4.2', '2.4.2': '2.4.1', '2.4.1': '2.4'}.get(version, '2.23.9.1')
    base_stem = base_version.replace('.', '_')
    base = ROOT / 'dist' / base_version
    doc_base_version = '2.3' if version == '2.4' else base_version
    if output.exists() or docs.exists():
        raise FileExistsError('Choose fresh release directories')

    presave_raw = (receipt_dir / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_file.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=version, gate='check_v23_release_presave.py')
    assert 'testBuild' not in manifest
    assert manifest['baseVersion'] == base_version
    if version in ('2.5', '2.5.1', '2.6'):
        assert presave['version'] == version and presave['kind'] == 'native-installable-script-pre-save'
        for name, entry in presave['scripts'].items():
            original = (runtime / name).read_bytes()
            accepted = [pin(original)]
            if original.endswith(b'\n'):
                accepted.append(pin(original[:-1]))
            assert entry['nativeOutput'] in accepted, name
            assert entry['contentModel'] == ('wikitext' if name.endswith('.json') else 'javascript'), name
            if name.endswith('.json'):
                assert entry['nativeJsonModel']['contentModel'] == 'json', name
                assert entry['nativeJsonModel']['canonicalDataPreserved'] is True, name
    assert {row['browser'] for row in qa['browserChecks']} == {'Firefox', 'Chrome'}
    assert all(row['interfaceChecks'] and row['startupChecks'] and row['draftsApplied'] and
               row['preservationFindings'] == 0 for row in qa['browserChecks'])
    assert qa['coreAndComplete'] and qa['historicalRegressions']
    assert {file.relative_to(runtime).as_posix() for file in runtime.rglob('*') if file.is_file()} == (
        set(manifest['files']) | {'MANIFESTO_RUNTIME.json'}
    )

    shutil.copytree(runtime, output)
    docs.mkdir(parents=True)

    def write(name, content, documentation=False):
        raw = content.encode('utf-8') if isinstance(content, str) else content
        (output / name).write_bytes(raw)
        if documentation:
            (docs / name).write_bytes(raw)

    def previous(name):
        doc_base = ROOT / 'dist' / doc_base_version
        text = (doc_base / name.replace(stem, doc_base_version.replace('.', '_'))).read_text(encoding='utf-8')
        return ''.join(line if line.strip() else chr(10) if line.endswith(chr(10)) else ''
                       for line in text.splitlines(keepends=True))

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)

    manual_name = f'Documentacao_RevisaWiki_v{stem}.wiki'
    manual = previous(manual_name)
    label = f'|última_versão         = {doc_base_version}\n'
    assert manual.count(label) == 1
    manual = manual.replace(label, f'|última_versão         = {version}\n', 1)
    old_heading = f'== RevisaWiki {doc_base_version} =='
    assert manual.count(old_heading) == 1
    novelty = (inputs / 'novidades.wiki').read_text(encoding='utf-8').rstrip()
    write(manual_name, manual.replace(old_heading, novelty + '\n\n' + old_heading, 1), True)

    features_name = f'Funcionalidades_RevisaWiki_{stem}.md'
    latest = (inputs / 'funcionalidades.md').read_text(encoding='utf-8').rstrip()
    write(features_name, latest + '\n\n' + previous(features_name), True)
    installation_name = f'Instalacao_RevisaWiki_v{stem}.txt'
    write(installation_name, (inputs / 'instalacao.txt').read_bytes(), True)
    demo_name = f'Demonstracao_RevisaWiki_{stem}.md'
    write(demo_name, (inputs / 'demonstracao.md').read_bytes(), True)
    report_name = f'Relatorio_testes_RevisaWiki_v{stem}.txt'
    report = [f'RevisaWiki {version}', '', *qa['publicNotes'],
              f'A pré-gravação nativa conferiu {len(presave["scripts"])} arquivos instaláveis.',
              '', 'Nenhuma edição foi enviada à Wikipédia.', '']
    write(report_name, '\n'.join(report), True)

    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (base / name).read_bytes())

    copies = []
    inherited_copies = strict_json((base / 'MANIFESTO.json').read_bytes())['copyPayloads']
    if version in ('2.5', '2.5.1', '2.6'):
        runtime_order = [row['file'] for row in manifest['installation'] if row['role'] != 'complete']
        installed_names = [row['file'].replace(base_stem, stem) for row in inherited_copies
                           if not row['file'].endswith('.wiki')]
        assert installed_names == runtime_order
    for row in inherited_copies:
        name = row['file'].replace(base_stem, stem)
        copies.append({**row, 'file': name, 'editSummary': row['editSummary'].replace(base_version, version),
                       **pin((output / name).read_bytes())})
    index = [
        f'# RevisaWiki {version}', '',
        'Copie cada arquivo completo na ordem abaixo. A chamada fixa instalada no common.js continua válida.',
        '', '| Ordem | Arquivo | Destino | Resumo |', '| --- | --- | --- | --- |',
    ]
    for order, row in enumerate(copies, start=1):
        name = row['file']
        index.append(f"| {order} | [{name}]({name}) | `{row['destination']}` | {row['editSummary']} |")
    index.extend(['', f'[Instalação]({installation_name}) · [Manual]({manual_name}) · '
                  f'[Funcionalidades]({features_name}) · [Demonstração]({demo_name}) · [Testes]({report_name})', ''])
    write('INDICE.md', '\n'.join(index))
    write('ARQUIVOS.json', json_bytes({'version': version, 'distributionRevision': version, 'files': manifest['files']}))
    files = {file.relative_to(output).as_posix(): pin(file.read_bytes())
             for file in sorted(output.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({
        'version': version, 'distributionRevision': version, 'baseVersion': base_version,
        'validationScope': 'editor-references-performance-infoboxes-portals-and-archive', 'releaseGatesPassed': True,
        'runtimeManifestSha256': digest, 'qaSha256': pin(qa_raw)['sha256'],
        'copyPayloads': copies, 'files': files, 'wikipediaWrites': 0,
    }))
    with zipfile.ZipFile(output / f'RevisaWiki_{version}.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
        for name in (*files, 'MANIFESTO.json'):
            member = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            member.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(member, (output / name).read_bytes())
    print(json_bytes({'status': 'packaged', 'version': version, 'files': len(files) + 2}).decode(), end='')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('presave', type=Path)
    parser.add_argument('qa', type=Path)
    parser.add_argument('--version', choices=('2.3', '2.4', '2.4.1', '2.4.2', '2.4.3', '2.5', '2.5.1', '2.6'), default=VERSION)
    args = parser.parse_args()
    build(args.runtime, args.presave, args.qa, args.version)
