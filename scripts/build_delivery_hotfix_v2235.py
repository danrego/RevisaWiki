"""Package the sister-project placement hotfix, updated manual and copy-and-paste index."""

import argparse
import json
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v2235_presave import VERSION, pin
from check_wiki_presave_v2222 import strict_json


BASE_VERSION = '2.23.4'
BASE = ROOT / 'dist' / BASE_VERSION
STEM = VERSION.replace('.', '_')
OLD_STEM = BASE_VERSION.replace('.', '_')
MANUAL_NOTE = (
    "'''Ajustar código''' move caixas do Commons e de outros projetos para o início de '''Ver também''' "
    "quando elas ocupam sozinhas um item de uma lista simples. O ajuste também se aplica às listas em "
    "colunas que o RevisaWiki reconhece. Os parâmetros das caixas e os demais itens são preservados."
)


def build(runtime, roundtrip, qa_path):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose a fresh release directory')
    presave_raw = (roundtrip / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_path.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate='check_v2235_presave.py')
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
    heading = '== Hotfix 2.23.4 =='
    assert manual.count(heading) == 1
    write(manual_name, manual.replace(heading, f'== Hotfix {VERSION} ==\n\n{MANUAL_NOTE}\n\n{heading}', 1), True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    write(features_name, f'# RevisaWiki {VERSION}\n\n'
          'Uma caixa de projeto irmão que ocupa sozinha um item de lista, como '
          '`* {{Commonscat|Example|Exemplo}}`, passa para a primeira linha de **Ver também** '
          'como `{{Commonscat|Example|Exemplo}}`. O endereço da categoria e o rótulo são mantidos.\n\n'
          + previous(features_name), True)

    install_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    installation = previous(install_name).replace(BASE_VERSION, VERSION, 1).replace(
        'é idêntica à 2.23.3', 'é idêntica à 2.23.4')
    write(install_name, installation, True)

    checks = qa['checks']
    report = (
        f'RevisaWiki {VERSION}\n\n'
        f'{checks["placementCasesPerBundle"]} casos de posicionamento e '
        f'{checks["preservationCasesPerBundle"]} casos de preservação em cada distribuição. '
        'O caso do acervo local preservou os endereços e a ordem dos itens adjacentes.\n\n'
        f'Chrome e Firefox passaram por {checks["browserCasesPerBrowser"]} fluxos cada. '
        'A contagem apareceu junto com o rascunho corrigido. Desfazer restaurou o texto original. '
        'A prévia nativa confirmou a caixa em Ver também e os links de Ligações externas.\n\n'
        f'A pré-gravação nativa conferiu {len(presave["scripts"])} arquivos instaláveis. '
        f'{checks["bootstrapCases"]} cenários verificaram a instalação e o bloqueio de arquivos incompatíveis.\n'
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
          'baseVersion': BASE_VERSION, 'validationScope': 'sister-project-list-placement', 'releaseGatesPassed': True,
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
