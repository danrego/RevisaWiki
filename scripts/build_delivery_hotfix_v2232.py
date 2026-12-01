"""Package the source-reading hotfix, updated manual and copy-and-paste index."""

import argparse
import json
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v2232_presave import VERSION, pin
from check_wiki_presave_v2222 import strict_json


BASE_VERSION = '2.23.1'
BASE = ROOT / 'dist' / BASE_VERSION
STEM = VERSION.replace('.', '_')
OLD_STEM = BASE_VERSION.replace('.', '_')
MANUAL_NOTE = (
    'O RevisaWiki mantém as aspas e o texto dos localizadores em citações curtas de autor e ano. '
    'O limite do parâmetro permite continuar a revisar as seções seguintes.\n\n'
    '* Padroniza espaços em cabeçalhos simples, como <code>===Exemplo===</code> para <code>=== Exemplo ===</code>.\n'
    '* Usa o destino em português de redirecionamentos de citações conferidos. '
    'Por exemplo, <code><nowiki>{{Cite journal|título=Estudo}}</nowiki></code> vira '
    '<code><nowiki>{{Citar periódico|título=Estudo}}</nowiki></code>. '
    'Os argumentos conservam seus valores na troca do nome.'
)


def build(runtime, roundtrip, qa_path):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose a fresh release directory')
    presave_raw = (roundtrip / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_path.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate='check_v2232_presave.py')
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
    heading = '== Hotfix 2.23.1 =='
    assert manual.count(heading) == 1
    write(manual_name, manual.replace(heading, f'== Hotfix {VERSION} ==\n\n{MANUAL_NOTE}\n\n{heading}', 1), True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    write(features_name, f'# RevisaWiki {VERSION}\n\n'
          '- Aspas internas de um localizador de citação curta ficam no próprio campo. A análise segue pelas próximas seções.\n'
          '- `===Exemplo===` vira `=== Exemplo ===`. O texto e a âncora do cabeçalho ficam iguais.\n'
          '- `{{Cite journal|título=Estudo}}` vira `{{Citar periódico|título=Estudo}}`. '
          'A troca usa o destino do redirecionamento e conserva os argumentos.\n\n' + previous(features_name), True)

    install_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    installation = previous(install_name).replace(BASE_VERSION, VERSION, 1).replace(
        'é idêntica à 2.23.0', 'é idêntica à 2.23.1')
    write(install_name, installation, True)

    counts = qa['checks']
    report = (
        f'RevisaWiki {VERSION}\n\n'
        f'{counts["directedChecks"]} verificações dirigidas nas duas distribuições. '
        f'{counts["readerComparisons"]} comparações de leitores e {counts["offsetComparisons"]} de contextos.\n\n'
        f'{counts["savedReaderRuns"]} artigos do acervo passaram pela comparação de leitura. '
        f'{counts["wholeArticleRuns"]} execuções completas conferiram a preservação do texto. '
        f'{counts["nativePreviewPairs"]} pares de prévias anônimas passaram pela conferência de referências, '
        'categorias, links e imagens.\n\n'
        f'Chrome e Firefox passaram por {counts["browserCasesPerBrowser"]} fluxos cada. '
        f'A pré-gravação nativa confirmou os {len(presave["scripts"])} arquivos instaláveis. '
        f'{counts["bootstrapCases"]} cenários de instalação e componentes incompatíveis passaram.\n\n'
        'Quatro casos divergentes da suíte histórica de referências tiveram o mesmo resultado na 2.23.1 '
        'e na 2.23.2, nas duas distribuições.\n'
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
          'baseVersion': BASE_VERSION, 'validationScope': 'quotation-boundaries-and-native-source-normalization', 'releaseGatesPassed': True,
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
