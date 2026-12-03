"""Package the verified RevisaWiki 2.23.9 runtime, manual and copy index."""

import argparse
import json
from pathlib import Path
import shutil
import zipfile

from build_delivery_v223 import ROOT, json_bytes, validate
from check_v2239_integrated_presave import VERSION, pin
from check_wiki_presave_v2222 import strict_json


BASE_VERSION = '2.23.8'
STEM = VERSION.replace('.', '_')
OLD_STEM = BASE_VERSION.replace('.', '_')
GATE = 'check_v2239_integrated_presave.py'
INPUTS = ROOT / 'docs' / 'release-inputs' / VERSION
BASE = ROOT / 'dist' / BASE_VERSION


def build(runtime, roundtrip, quality):
    output = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if output.exists() or docs.exists():
        raise FileExistsError('Choose a fresh release directory')
    presave_raw = (roundtrip / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = quality.read_bytes()
    presave, qa = strict_json(presave_raw), strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa, version=VERSION, gate=GATE)
    assert 'testBuild' not in manifest
    assert manifest['baseVersion'] == BASE_VERSION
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
    novelty = (INPUTS / 'novidades.wiki').read_text()
    manual_name = f'Documentacao_RevisaWiki_v{STEM}.wiki'
    manual = previous(manual_name).replace(BASE_VERSION, VERSION, 1)
    heading = f'== Hotfix {BASE_VERSION} =='
    assert manual.count(heading) == 1
    write(manual_name, manual.replace(heading, novelty + heading), True)

    features_name = f'Funcionalidades_RevisaWiki_{STEM}.md'
    next_features = f"""# RevisaWiki {VERSION}

- **Rascunhos.** Uma subpágina de testes com um artigo colado no editor pode receber os mesmos ajustes locais que um artigo reconhecido. O menu **Revisar rascunho** abre o editor. Consulte o manual sobre os dois comandos disponíveis.
- **Referências.** Uma referência separada pode receber aspas ou parâmetros de arquivo padronizados mesmo quando outro nome de referência na página precisa ser conservado. Por exemplo, `|archive-date=2020-10-08` pode virar `|arquivodata=2020-10-08` numa citação local confirmada.
- **Imagens e portais.** Cada destino é consultado de forma independente. Por exemplo, um artigo com várias ligações de ficheiro confirmadas não perde candidatos só porque o artigo também requer verificação de portais.
- **Páginas grandes.** As leituras de tabelas, células e inventários de referências são reaproveitadas. Os ajustes e seu total aparecem juntos. Um resultado tardio fica vinculado ao rascunho que foi analisado.

"""
    write(features_name, next_features + previous(features_name), True)

    installation_name = f'Instalacao_RevisaWiki_v{STEM}.txt'
    write(installation_name, previous(installation_name).replace(BASE_VERSION, VERSION, 1), True)
    report = [
        f'RevisaWiki {VERSION}', '',
        'Os testes comparam o rascunho, o resultado, o total de ajustes e as decisões de preservação.',
        f'A pré-gravação nativa conferiu os {len(presave["scripts"])} arquivos instaláveis.',
        *qa.get('publicNotes', []),
        '', 'Nenhuma edição foi enviada à Wikipédia.', '',
    ]
    write(f'Relatorio_testes_RevisaWiki_v{STEM}.txt', '\n'.join(report), True)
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
          'baseVersion': BASE_VERSION, 'validationScope': 'draft-editor-preservation-and-performance',
          'releaseGatesPassed': True, 'runtimeManifestSha256': digest, 'qaSha256': pin(qa_raw)['sha256'],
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
