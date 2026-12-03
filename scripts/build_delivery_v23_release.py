"""Package the verified RevisaWiki 2.3 runtime, guide, and copy-and-paste index."""

import argparse
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v223_presave import pin
from check_v23_release_presave import VERSION
from check_wiki_presave_v2222 import strict_json

BASE_VERSION = '2.23.9.1'
STEM = VERSION.replace('.', '_')
BASE_STEM = BASE_VERSION.replace('.', '_')
BASE = ROOT / 'dist' / BASE_VERSION
INPUTS = ROOT / 'docs' / 'release-inputs' / VERSION


def build(runtime, receipt_dir, qa_file):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose fresh release directories')

    presave_raw = (receipt_dir / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_file.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate='check_v23_release_presave.py')
    assert 'testBuild' not in manifest
    assert manifest['baseVersion'] == BASE_VERSION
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
        text = (BASE / name.replace(STEM, BASE_STEM)).read_text(encoding='utf-8')
        return ''.join(line if line.strip() else chr(10) if line.endswith(chr(10)) else ''
                       for line in text.splitlines(keepends=True))

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)

    manual_name = f'Documentacao_RevisaWiki_v{STEM}.wiki'
    manual = previous(manual_name)
    label = f'|última_versão         = {BASE_VERSION}\n'
    assert manual.count(label) == 1
    manual = manual.replace(label, f'|última_versão         = {VERSION}\n', 1)
    old_heading = f'== RevisaWiki {BASE_VERSION} =='
    assert manual.count(old_heading) == 1
    novelty = (INPUTS / 'novidades.wiki').read_text(encoding='utf-8').rstrip()
    write(manual_name, manual.replace(old_heading, novelty + '\n\n' + old_heading, 1), True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    latest = (INPUTS / 'funcionalidades.md').read_text(encoding='utf-8').rstrip()
    write(features_name, latest + '\n\n' + previous(features_name), True)
    installation_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    write(installation_name, (INPUTS / 'instalacao.txt').read_bytes(), True)
    demo_name = f'Demonstracao_RevisaWiki_{STEM}.md'
    write(demo_name, (INPUTS / 'demonstracao.md').read_bytes(), True)
    report_name = f'Relatorio_testes_RevisaWiki_v{STEM}.txt'
    report = [f'RevisaWiki {VERSION}', '', *qa['publicNotes'],
              f'A pré-gravação nativa conferiu {len(presave["scripts"])} arquivos instaláveis.',
              '', 'Nenhuma edição foi enviada à Wikipédia.', '']
    write(report_name, '\n'.join(report), True)

    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (BASE / name).read_bytes())

    copies = []
    for row in strict_json((BASE / 'MANIFESTO.json').read_bytes())['copyPayloads']:
        name = row['file'].replace(BASE_STEM, STEM)
        copies.append({**row, 'file': name, 'editSummary': row['editSummary'].replace(BASE_VERSION, VERSION),
                       **pin((output / name).read_bytes())})
    index = [
        '# RevisaWiki 2.3', '',
        'Copie cada arquivo completo na ordem abaixo. A chamada fixa instalada no common.js continua válida.',
        '', '| Ordem | Arquivo | Destino | Resumo |', '| --- | --- | --- | --- |',
    ]
    for order, row in enumerate(copies, start=1):
        name = row['file']
        index.append(f"| {order} | [{name}]({name}) | `{row['destination']}` | {row['editSummary']} |")
    index.extend(['', f'[Instalação]({installation_name}) · [Manual]({manual_name}) · '
                  f'[Funcionalidades]({features_name}) · [Demonstração]({demo_name}) · [Testes]({report_name})', ''])
    write('INDICE.md', '\n'.join(index))
    write('ARQUIVOS.json', json_bytes({'version': VERSION, 'distributionRevision': VERSION, 'files': manifest['files']}))
    files = {file.relative_to(output).as_posix(): pin(file.read_bytes())
             for file in sorted(output.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({
        'version': VERSION, 'distributionRevision': VERSION, 'baseVersion': BASE_VERSION,
        'validationScope': 'editor-references-performance-infoboxes-portals-and-archive', 'releaseGatesPassed': True,
        'runtimeManifestSha256': digest, 'qaSha256': pin(qa_raw)['sha256'],
        'copyPayloads': copies, 'files': files, 'wikipediaWrites': 0,
    }))
    with zipfile.ZipFile(output / f'RevisaWiki_{VERSION}.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
        for name in (*files, 'MANIFESTO.json'):
            member = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            member.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(member, (output / name).read_bytes())
    print(json_bytes({'status': 'packaged', 'version': VERSION, 'files': len(files) + 2}).decode(), end='')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('presave', type=Path)
    parser.add_argument('qa', type=Path)
    args = parser.parse_args()
    build(args.runtime, args.presave, args.qa)
