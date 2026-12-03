"""Package the verified RevisaWiki 2.23.9.1 runtime, manual and copy index."""

import argparse
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v22391_presave import VERSION, pin
from check_wiki_presave_v2222 import strict_json


BASE_VERSION = '2.23.9'
STEM = VERSION.replace('.', '_')
BASE_STEM = BASE_VERSION.replace('.', '_')
BASE = ROOT / 'dist' / BASE_VERSION
INPUTS = ROOT / 'docs' / 'release-inputs' / VERSION
GATE = 'check_v22391_presave.py'


def build(runtime, roundtrip, quality):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose fresh release directories')

    presave_raw = (roundtrip / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = quality.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate=GATE)
    assert 'testBuild' not in manifest
    assert manifest['baseVersion'] == BASE_VERSION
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
        return (BASE / name.replace(STEM, BASE_STEM)).read_text(encoding='utf-8')

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)

    manual_name = f'Documentacao_RevisaWiki_v{STEM}.wiki'
    manual = previous(manual_name)
    assert manual.count(f'|última_versão         = {BASE_VERSION}\n') == 1
    manual = manual.replace(f'|última_versão         = {BASE_VERSION}\n', f'|última_versão         = {VERSION}\n', 1)
    heading = f'== RevisaWiki {BASE_VERSION} =='
    assert manual.count(heading) == 1
    novelty = (INPUTS / 'novidades.wiki').read_text(encoding='utf-8').rstrip()
    manual = manual.replace(heading, novelty + '\n\n' + heading, 1)
    history, separator, guide = manual.partition('== Novidades da 2.23 ==')
    assert separator
    guide = guide.replace('Buscar cópias arquivadas', 'Arquivar referências')
    guide = guide.replace(
        "O resumo mantém o texto que você escreveu e pode incluir '''Arquivamento de 3 referências'''.",
        "Se o resumo estiver vazio, o comando pode preenchê-lo com '''Arquivamento de 3 referências'''.",
    )
    write(manual_name, history + separator + guide, True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    features = f"""# RevisaWiki {VERSION}

- **Marca de projeto.** Uma chamada que começa por um nome de projeto recebe a interrogação da avaliação geral. Variantes cadastradas do mesmo projeto são reunidas quando as avaliações são compatíveis.
- **Arquivar referências.** O comando preserva o resumo já preenchido. Depois de **Ajustar código**, o resumo `Minúcias` continua no campo.

"""
    write(features_name, features + previous(features_name), True)

    installation_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    installation = previous(installation_name).replace(BASE_VERSION, VERSION, 1)
    installation = installation.replace('Buscar cópias arquivadas', 'Arquivar referências')
    write(installation_name, installation, True)

    report = [
        f'RevisaWiki {VERSION}', '',
        *qa.get('publicNotes', []),
        f'A pré-gravação nativa conferiu {len(presave["scripts"])} arquivos instaláveis.',
        '', 'Nenhuma edição foi enviada à Wikipédia.', '',
    ]
    write(f'Relatorio_testes_RevisaWiki_v{STEM}.txt', '\n'.join(report), True)

    write('INDICE.md', previous('INDICE.md').replace(BASE_VERSION, VERSION).replace(BASE_STEM, STEM))
    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (BASE / name).read_bytes())

    copies = []
    for row in strict_json((BASE / 'MANIFESTO.json').read_bytes())['copyPayloads']:
        name = row['file'].replace(BASE_STEM, STEM)
        copies.append({**row, 'file': name, 'editSummary': row['editSummary'].replace(BASE_VERSION, VERSION),
                       **pin((output / name).read_bytes())})
    write('ARQUIVOS.json', json_bytes({
        'version': VERSION, 'distributionRevision': VERSION, 'files': manifest['files'],
    }))
    files = {file.relative_to(output).as_posix(): pin(file.read_bytes())
             for file in sorted(output.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({
        'version': VERSION, 'distributionRevision': VERSION, 'baseVersion': BASE_VERSION,
        'validationScope': 'project-banner-and-archive-hotfix', 'releaseGatesPassed': True,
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
