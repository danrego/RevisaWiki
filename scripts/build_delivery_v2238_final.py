"""Package the verified RevisaWiki 2.23.8 runtime, manual and copy index."""

import argparse
import json
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v2238_final_presave import VERSION, pin
from check_wiki_presave_v2222 import strict_json


BASE_VERSION = '2.23.9'
STEM = VERSION.replace('.', '_')
OLD_STEM = BASE_VERSION.replace('.', '_')
PERFORMANCE_NOTE = (
    "* O analisador reaproveita a leitura das referências e usa suas posições para localizar as citações.\n"
    "* O carregamento dos arquivos de dados é paralelo. Quando a conferência precisa de duas "
    "pré-visualizações, as duas consultas podem ocorrer ao mesmo tempo."
)


def build(runtime, roundtrip, qa_path, documentation):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose a fresh release directory')
    presave_raw = (roundtrip / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_path.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate='check_v2238_final_presave.py')
    shutil.copytree(runtime, output)
    docs.mkdir(parents=True)

    def write(name, content, doc=False):
        raw = content.encode() if isinstance(content, str) else content
        (output / name).write_bytes(raw)
        if doc:
            (docs / name).write_bytes(raw)

    def previous(name):
        return (documentation / name.replace(STEM, OLD_STEM)).read_text(encoding='utf-8')

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)
    manual_name = f'Documentacao_RevisaWiki_v{STEM}.wiki'
    manual = previous(manual_name).replace(BASE_VERSION, VERSION)
    heading = f'== Hotfix {VERSION} =='
    assert manual.count(heading) == 2
    intro, first, second = manual.split(heading)
    manual = intro + heading + '\n\n' + PERFORMANCE_NOTE + '\n' + first.lstrip('\n') + second.lstrip('\n')
    write(manual_name, manual, True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    previous_features = previous(features_name)
    assert previous_features.startswith(f'# RevisaWiki {BASE_VERSION}\n\n')
    feature_body = previous_features.split('\n\n', 1)[1].replace(f'# RevisaWiki {VERSION}\n\n', '', 1)
    write(features_name, f'# RevisaWiki {VERSION}\n\n'
          '- **Desempenho.** Referências e posições de citações são reaproveitadas no mesmo rascunho. '
          'O carregamento dos arquivos de dados e as pré-visualizações independentes podem ocorrer em paralelo.\n'
          + feature_body.replace(BASE_VERSION, VERSION), True)
    install_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    installation = (previous(install_name).replace(BASE_VERSION, VERSION, 1)
                    .replace('é idêntica à 2.23.8', 'é idêntica à 2.23.6'))
    write(install_name, installation, True)

    checks = qa['checks']
    report = (
        f'RevisaWiki {VERSION}\n\n'
        f'O Firefox passou por {checks["firefoxChecks"]} verificações de interface. '
        f'A comparação de {checks["firefoxLargeDrafts"]} rascunhos grandes conferiu o texto final, '
        'a contagem e a decisão de preservação. As consultas do editor usaram respostas locais, '
        'incluindo casos de cancelamento e demora.\n\n'
        f'A pré-gravação nativa conferiu os {len(presave["scripts"])} arquivos instaláveis. '
        'Nenhuma edição foi enviada à Wikipédia.\n'
    )
    write(f'Relatorio_testes_RevisaWiki_v{STEM}.txt', report, True)
    write('INDICE.md', previous('INDICE.md').replace(BASE_VERSION, VERSION).replace(OLD_STEM, STEM))
    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (documentation / name).read_bytes())

    copies = []
    for row in strict_json((documentation / 'MANIFESTO.json').read_bytes())['copyPayloads']:
        name = row['file'].replace(OLD_STEM, STEM)
        copies.append({**row, 'file': name, 'editSummary': row['editSummary'].replace(BASE_VERSION, VERSION),
                       **pin((output / name).read_bytes())})
    write('ARQUIVOS.json', json_bytes({'version': VERSION, 'distributionRevision': VERSION, 'files': manifest['files']}))
    files = {file.relative_to(output).as_posix(): pin(file.read_bytes())
             for file in sorted(output.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({'version': VERSION, 'distributionRevision': VERSION,
          'baseVersion': BASE_VERSION, 'validationScope': 'equivalent-drafts-and-editor-performance', 'releaseGatesPassed': True,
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
    parser.add_argument('documentation', type=Path)
    args = parser.parse_args()
    build(args.runtime, args.presave, args.qa, args.documentation)
