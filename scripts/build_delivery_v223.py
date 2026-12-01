"""Package the verified RevisaWiki 2.23 runtime and installation payloads."""

import argparse
from hashlib import sha256
import json
from pathlib import Path
import shutil
import zipfile

from check_v223_presave import pin
from check_wiki_presave_v2222 import strict_json


ROOT = Path(__file__).resolve().parents[1]
VERSION = '2.23.0'
BASE_VERSION = '2.22.2.2'
STEM = 'v2_23_0'
OLD_STEM = 'v2_22_2_2'
BASE = ROOT / 'dist' / BASE_VERSION
INPUTS = ROOT / 'docs' / 'release-inputs' / VERSION
LIMIT = 2_097_152


def json_bytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode()


def validate(runtime, presave, quality, *, version=VERSION, gate='check_v223_presave.py'):
    raw = (runtime / 'MANIFESTO_RUNTIME.json').read_bytes()
    manifest = strict_json(raw)
    for name, expected in manifest['files'].items():
        value = (runtime / name).read_bytes()
        assert pin(value) == expected, name
        if not name.endswith('_completo.js'):
            assert len(value) < LIMIT, name
    assert manifest['version'] == manifest['distributionRevision'] == version
    assert presave['status'] == 'passed' and presave['apiAction'] == 'parse' and presave['onlypst']
    assert not presave['authenticated'] and presave['wikipediaWrites'] == 0
    assert presave['gateSha256'] == pin((ROOT / 'scripts' / gate).read_bytes())['sha256']
    assert presave['parserClientSha256'] == pin((ROOT / 'scripts/check_wiki_presave_v2222.py').read_bytes())['sha256']
    digest = sha256(raw).hexdigest()
    assert presave['runtimeManifestSha256'] == quality['runtimeManifestSha256'] == digest
    assert quality['version'] == version and quality['status'] == 'passed' and quality['wikipediaWrites'] == 0
    installable = set(manifest['files']) - {f"RevisaWiki_v{version.replace('.', '_')}_completo.js"}
    assert set(presave['scripts']) == installable
    for name in installable:
        assert presave['scripts'][name]['input'] == manifest['files'][name], name
        assert presave['scripts'][name]['sourcePreservedExceptTerminalNewline']
    return digest, manifest


def build(runtime, receipt_dir, qa_file):
    out = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if out.exists() or docs.exists():
        raise FileExistsError('Use a fresh output for the release')
    presave_raw = (receipt_dir / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    qa_raw = qa_file.read_bytes()
    presave = strict_json(presave_raw)
    qa = strict_json(qa_raw)
    digest, manifest = validate(runtime, presave, qa)
    shutil.copytree(runtime, out)
    docs.mkdir(parents=True)

    def write(name, value, documentation=False):
        value = value.encode() if isinstance(value, str) else value
        (out / name).write_bytes(value)
        if documentation:
            (docs / name).write_bytes(value)

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)
    manual_name = f'Documentacao_RevisaWiki_{STEM}.wiki'
    before = (BASE / manual_name.replace(STEM, OLD_STEM)).read_text()
    before = before.replace('|última_versão         = ' + BASE_VERSION, '|última_versão         = ' + VERSION, 1)
    novelty = (INPUTS / 'novidades.wiki').read_text()
    heading = '== Hotfix ' + BASE_VERSION + ' =='
    assert before.count(heading) == 1
    write(manual_name, before.replace(heading, novelty + '\n' + heading), True)
    features_name = f'Funcionalidades_RevisaWiki_{STEM[1:]}.md'
    earlier_features = BASE / features_name.replace(STEM[1:], OLD_STEM[1:])
    features = """# RevisaWiki 2.23

- **Arquivar referências** consulta capturas existentes da Wayback Machine e do Arquivo.pt. O comando pode reaproveitar uma cópia da mesma fonte já registrada no rascunho.
- **Capturas aplicadas** mostra os links que entraram. **Cancelar** preserva o rascunho. **Usar as capturas encontradas** encerra a fila e aproveita as verificações que já terminaram.
- **Ajustar código** completa dados verificáveis. Por exemplo, uma cópia de 8 de outubro de 2020 pode acrescentar `|arquivodata=2020-10-08` a uma chamada que já tem o endereço correspondente.
- **Rodapé com NM** pode reunir controle de autoridade, `Nascidos em 1990`, `Pessoas vivas` e a chave global em `{{NM|1990|VIVA|Exemplo, Pessoa}}`. Uma chave específica de categoria é conservada.
- **Legendas simples** perdem o ponto final, como em `[[Ficheiro:Vista.jpg|miniatura|Vista da cidade]]`. Iniciais, abreviaturas e legendas com várias frases mantêm a pontuação.

"""
    write(features_name, features + earlier_features.read_text(), True)
    installation_name = f'Instalacao_RevisaWiki_{STEM}.txt'
    installation = """RevisaWiki 2.23.0

A versão usa Dados.js, Catalogo.js, Regras.js, RevisaWiki.js e Carregador.js do mesmo pacote. Copie os arquivos inteiros na ordem do índice. Quem já usa a chamada fixa mantém o common.js.

A parte JSON de infocaixas é idêntica à 2.22.2.2 e pode ser mantida se já estiver instalada. O arquivo completo reúne o programa e os dados para uso local.

Para uma primeira instalação, cole a chamada fixa apropriada no seu common.js. A chamada do índice carrega a cópia comunitária. Para administrar uma cópia própria, use o carregador de cópia própria e confira seus destinos no índice.

Depois de salvar os arquivos que você administra, recarregue o editor com Command + Shift + R no Chrome ou Firefox do Mac. Em Editar código-fonte, os botões Ajustar código e Arquivar referências devem aparecer no painel do artigo.
"""
    write(installation_name, installation, True)
    test_name = f'Relatorio_testes_RevisaWiki_{STEM}.txt'
    summary = qa['checks']
    largest = f'{summary["largestSourceBytes"]:,}'.replace(',', '.')
    report = (
        f'RevisaWiki {VERSION}\n\n'
        f'{summary["directAssertions"]} verificações dirigidas nas duas distribuições e '
        f'{summary["inheritedAssertions"]} verificações de regressão herdada.\n\n'
        f'{summary["corpusArticles"]} revisões salvas foram examinadas, com '
        f'{summary["wholeArticlePasses"]} execuções completas concluídas e '
        f'{largest} bytes no maior texto examinado.\n\n'
        f'{summary["nativePreviewPairs"]} comparações entre prévias nativas. Os '
        f'{summary["presaveFiles"]} arquivos instaláveis passaram pelo retorno nativo de pré-gravação. '
        f'Chrome e Firefox passaram por {summary["browserCasesPerBrowser"]} fluxos cada.\n'
    )
    for line in qa.get('notes', []):
        report += '\n' + line + '\n'
    write(test_name, report, True)

    payloads = []
    for original in strict_json((BASE / 'MANIFESTO.json').read_bytes())['copyPayloads']:
        name = original['file'].replace(OLD_STEM, STEM)
        summary = original['editSummary'].replace(BASE_VERSION, VERSION)
        payloads.append({**original, 'file': name, 'editSummary': summary, **pin((out / name).read_bytes())})
    index = [
        '# RevisaWiki 2.23.0', '',
        'Copie os arquivos completos na ordem abaixo. Quem usa a chamada fixa mantém o common.js.',
        '', '| Ordem | Arquivo | Destino | Resumo |', '| --- | --- | --- | --- |',
    ]
    for number, row in enumerate(payloads, 1):
        name = row['file']
        index.append(f"| {number} | [{name}]({name}) | `{row['destination']}` | {row['editSummary']} |")
    index.extend(['', f'[Instalação]({installation_name}) · [Manual]({manual_name}) · '
                  f'[Funcionalidades]({features_name}) · [Testes]({test_name})', ''])
    write('INDICE.md', '\n'.join(index))
    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (BASE / name).read_bytes())
    write('ARQUIVOS.json', json_bytes({'version': VERSION, 'distributionRevision': VERSION, 'files': manifest['files']}))
    files = {file.relative_to(out).as_posix(): pin(file.read_bytes())
             for file in sorted(out.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({
        'version': VERSION, 'distributionRevision': VERSION, 'baseVersion': BASE_VERSION,
        'validationScope': 'archiving-biographical-footer-image-captions', 'releaseGatesPassed': True,
        'runtimeManifestSha256': digest, 'qaSha256': pin(qa_raw)['sha256'],
        'copyPayloads': payloads, 'files': files, 'wikipediaWrites': 0,
    }))
    with zipfile.ZipFile(out / f'RevisaWiki_{VERSION}.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
        for name in (*files, 'MANIFESTO.json'):
            member = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            member.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(member, (out / name).read_bytes())
    print(json.dumps({'status': 'packaged', 'version': VERSION, 'files': len(files) + 2}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('presave', type=Path)
    parser.add_argument('qa', type=Path)
    args = parser.parse_args()
    build(args.runtime, args.presave, args.qa)
