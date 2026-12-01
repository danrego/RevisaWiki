"""Package the performance hotfix, updated manual and copy-and-paste index."""

import argparse
import json
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v2231_presave import VERSION, pin
from check_wiki_presave_v2222 import strict_json


BASE_VERSION = '2.23.0'
BASE = ROOT / 'dist' / BASE_VERSION
STEM = VERSION.replace('.', '_')
OLD_STEM = BASE_VERSION.replace('.', '_')
MANUAL_NOTE = (
    'O botão \'\'\'Ajustar código\'\'\' reaproveita a leitura de trechos já conferidos em artigos longos. '
    'As verificações de preservação do texto continuam ativas, inclusive em rascunhos com listas, '
    'citações, tabelas e predefinições incompletas.'
)


def build(runtime, roundtrip, qa_path):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose a fresh release directory')
    presave_raw = (roundtrip / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_path.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate='check_v2231_presave.py')
    shutil.copytree(runtime, output)
    docs.mkdir(parents=True)

    def write(name, content, doc=False):
        raw = content.encode() if isinstance(content, str) else content
        (output / name).write_bytes(raw)
        if doc:
            (docs / name).write_bytes(raw)

    def previous(name):
        return (BASE / name.replace(STEM, OLD_STEM)).read_text(encoding='utf-8')

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)
    manual_name = f'Documentacao_RevisaWiki_v{STEM}.wiki'
    manual = previous(manual_name).replace(
        '|última_versão         = ' + BASE_VERSION, '|última_versão         = ' + VERSION, 1)
    heading = '== Novidades da 2.23 =='
    assert manual.count(heading) == 1
    write(manual_name, manual.replace(heading, f'== Hotfix {VERSION} ==\n\n{MANUAL_NOTE}\n\n{heading}', 1), True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    write(features_name, f'# RevisaWiki {VERSION}\n\n'
          'A revisão de artigos longos reaproveita a leitura dos trechos que já foram conferidos. '
          'Os exemplos dos comandos e dos ajustes continuam no guia abaixo.\n\n' + previous(features_name), True)

    install_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    installation = previous(install_name).replace(BASE_VERSION, VERSION, 1).replace(
        'é idêntica à 2.22.2.2', 'é idêntica à 2.23.0')
    write(install_name, installation, True)

    counts = qa['checks']
    report = (
        f'RevisaWiki {VERSION}\n\n'
        f'{counts["readerComparisons"]} comparações de leitores e {counts["offsetComparisons"]} de contextos '
        'com a 2.23.0, somando o pacote separado e o completo.\n\n'
        f'{counts["articleRevisions"]} revisões do caso que motivou a atualização e '
        f'{counts["savedArticleComparisons"]} comparações do resultado completo com o corpus local. '
        'As leituras preservaram os trechos protegidos.\n\n'
        f'Chrome e Firefox passaram por {counts["browserCasesPerBrowser"]} fluxos cada. '
        f'A pré-gravação nativa confirmou os {len(presave["scripts"])} arquivos instaláveis. '
        f'{counts["bootstrapCases"]} cenários de instalação e componentes incompatíveis passaram.\n'
    )
    write(f'Relatorio_testes_RevisaWiki_v{STEM}.txt', report, True)
    write('INDICE.md', previous('INDICE.md').replace(BASE_VERSION, VERSION).replace(OLD_STEM, STEM))
    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (BASE / name).read_bytes())

    copies = []
    for row in strict_json((BASE / 'MANIFESTO.json').read_bytes())['copyPayloads']:
        name = row['file'].replace(OLD_STEM, STEM)
        copies.append({**row, 'file': name, 'editSummary': row['editSummary'].replace(BASE_VERSION, VERSION),
                       **pin((output / name).read_bytes())})
    write('ARQUIVOS.json', json_bytes({'version': VERSION, 'distributionRevision': VERSION, 'files': manifest['files']}))
    files = {file.relative_to(output).as_posix(): pin(file.read_bytes())
             for file in sorted(output.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({'version': VERSION, 'distributionRevision': VERSION,
          'baseVersion': BASE_VERSION, 'validationScope': 'large-draft-performance', 'releaseGatesPassed': True,
          'runtimeManifestSha256': digest, 'qaSha256': pin(qa_raw)['sha256'],
          'copyPayloads': copies, 'files': files, 'wikipediaWrites': 0}))
    with zipfile.ZipFile(output / f'RevisaWiki_{VERSION}.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
        for name in (*files, 'MANIFESTO.json'):
            member = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            member.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(member, (output / name).read_bytes())
    print(json.dumps({'status': 'packaged', 'version': VERSION, 'files': len(files) + 2}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('presave', type=Path)
    parser.add_argument('qa', type=Path)
    args = parser.parse_args()
    build(args.runtime, args.presave, args.qa)
