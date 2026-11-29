"""Prepare the validated note and reference hotfix, its manual and copy index."""

import argparse
import json
from pathlib import Path
import shutil
import zipfile

from check_hotfix_presave_v22222 import VERSION, json_bytes, pin, read_runtime, validate_receipt


ROOT = Path(__file__).resolve().parents[1]
BASE_VERSION = '2.22.2.1'
BASE = ROOT / 'dist' / BASE_VERSION
OLD_STEM = 'v' + BASE_VERSION.replace('.', '_')
STEM = 'v' + VERSION.replace('.', '_')
NOTE = """Quando as notas e as citações existem, <code>{{Notas}}</code> junto de <code>{{Referências}}</code> ou <code>{{Referências|col=2}}</code> se torna <code>{{Notas e referências}}</code>. A verificação reconhece notas criadas com <code>{{Nota de rodapé}}</code>. Quando é possível confirmar que não há notas, a lista de citações fica como <code>{{Referências}}</code>. Grupos especiais, chamadas posteriores e predefinições de efeito incerto podem exigir a estrutura original."""
EXAMPLE = """Com uma nota e uma citação no texto

<syntaxhighlight lang="wikitext">
{{Notas}}
{{Referências|col=2}}
</syntaxhighlight>

Resultado

<syntaxhighlight lang="wikitext">
{{Notas e referências}}
</syntaxhighlight>
"""


def build(runtime, pst_dir, qa_file):
    out = ROOT / 'dist' / VERSION
    docs = ROOT / 'docs' / VERSION
    if out.exists() or docs.exists():
        raise FileExistsError('Use a fresh release directory.')
    runtime_raw, manifest = read_runtime(runtime)
    presave_raw = (pst_dir / 'PRESAVE_ROUNDTRIP.json').read_bytes()
    validate_receipt(runtime, json.loads(presave_raw))
    qa_raw = qa_file.read_bytes()
    qa = json.loads(qa_raw)
    assert qa['version'] == VERSION and qa['status'] == 'passed'
    assert qa['runtimeManifestSha256'] == pin(runtime_raw)['sha256']
    assert qa['checks']['originalDrafts'] == 25 and qa['checks']['fullArticleRuns'] == 25
    assert qa['checks']['fullArticlePasses'] + qa['checks']['anchorProtectedDrafts'] == 25
    assert qa['checks']['changedPreviewPairs'] == 15
    assert qa['checks']['presaveFiles'] == len(json.loads(presave_raw)['scripts'])
    assert qa['checks']['nativeBootstrapScenarios'] == 7 and qa['wikipediaWrites'] == 0
    for filename, expected in manifest['files'].items():
        assert pin((runtime / filename).read_bytes()) == expected

    shutil.copytree(runtime, out)
    docs.mkdir(parents=True)

    def write(name, data, documentation=False):
        raw = data.encode() if isinstance(data, str) else data
        (out / name).write_bytes(raw)
        if documentation:
            (docs / name).write_bytes(raw)

    write('PRESAVE_ROUNDTRIP.json', presave_raw)
    write('QA_SUMMARY.json', qa_raw)
    manual_name = 'Documentacao_RevisaWiki_' + STEM + '.wiki'
    manual = (BASE / manual_name.replace(STEM, OLD_STEM)).read_text()
    heading = '== Hotfix ' + BASE_VERSION + ' =='
    assert heading in manual
    manual = manual.replace('|última_versão         = ' + BASE_VERSION + '\n',
                            '|última_versão         = ' + VERSION + '\n', 1)
    manual = manual.replace(heading, '== Hotfix ' + VERSION + ' ==\n\n' + NOTE +
                            '\n\n' + EXAMPLE + '\n' + heading, 1)
    write(manual_name, manual, True)
    features_name = 'Funcionalidades_RevisaWiki_' + VERSION.replace('.', '_') + '.md'
    features_before = BASE / features_name.replace(VERSION.replace('.', '_'), BASE_VERSION.replace('.', '_'))
    intro = """# Hotfix 2.22.2.2

- Com notas e citações presentes, `{{Notas}}` + `{{Referências}}` vira `{{Notas e referências}}`. O mesmo vale para `{{Referências|col=2}}` sem configuração especial.
- Se a ausência de notas for comprovada, `{{Notas e referências}}` ou o par de listas vira `{{Referências}}`.
- Reconhece `{{Nota de rodapé}}` na checagem. Preserva bancos de referências e mantém a estrutura original quando a presença de notas ou o efeito de um grupo especial não pode ser confirmado.

"""
    write(features_name, intro + features_before.read_text(), True)
    install_name = 'Instalacao_RevisaWiki_' + STEM + '.txt'
    installation = """RevisaWiki 2.22.2.2

Copie os arquivos completos na ordem do índice. Dados.js, Catalogo.js, Regras.js, RevisaWiki.js e Carregador.js precisam vir da mesma versão. Os hashes já vêm calculados no pacote.

Quem usa a chamada fixa mantém o common.js. A parte JSON de infocaixas é idêntica à 2.22.2.1 e pode ser mantida se já estiver instalada.

Após salvar os arquivos que você administra, recarregue o editor com Command + Shift + R no Firefox ou Chrome do Mac. O arquivo completo é para uso local.
"""
    write(install_name, installation, True)
    report_name = 'Relatorio_testes_RevisaWiki_' + STEM + '.txt'
    c = qa['checks']
    report = (
        f'RevisaWiki {VERSION}\n\n'
        f'{c["focusedCasesPerBundle"]} casos por distribuição e {c["referenceRegressionCases"]} casos de regressão '
        f'de referências. As duas distribuições passaram.\n\n'
        f'A ação completa foi executada em {c["fullArticleRuns"]} rascunhos. Em um deles, a proteção de âncoras '
        f'manteve as listas separadas. As {c["changedPreviewPairs"]} comparações de prévia mantiveram os marcadores, '
        'as entradas e os avisos de referências.\n\n'
        f'{c["presaveFiles"]} arquivos passaram pela pré-gravação nativa. '
        f'Os {c["nativeBootstrapScenarios"]} cenários de carregamento passaram com os bytes retornados. '
        'O botão foi exercitado no Firefox e no Chrome com um artigo de 162 KB. '
        'Artigos grandes ainda podem levar vários minutos.\n'
    )
    write(report_name, report, True)

    payloads = []
    for original in json.loads((BASE / 'MANIFESTO.json').read_bytes())['copyPayloads']:
        name = original['file'].replace(OLD_STEM, STEM)
        summary = original['editSummary'].replace(BASE_VERSION, VERSION)
        payloads.append({**original, 'file': name, 'editSummary': summary, **pin((out / name).read_bytes())})
    index = [
        '# RevisaWiki ' + VERSION, '',
        'Copie os arquivos completos na ordem abaixo. Quem usa a chamada fixa mantém o common.js.',
        '', '| Ordem | Arquivo | Destino | Resumo |', '| --- | --- | --- | --- |',
    ]
    for number, row in enumerate(payloads, 1):
        name = row['file']
        index.append(f"| {number} | [{name}]({name}) | `{row['destination']}` | {row['editSummary']} |")
    index.extend(['', f'[Instalação]({install_name}) · [Manual]({manual_name}) · '
                  f'[Funcionalidades]({features_name}) · [Testes]({report_name})', ''])
    write('INDICE.md', '\n'.join(index))
    for name in ('LICENSE', 'THIRD_PARTY_NOTICES_2_22_2.md'):
        write(name, (BASE / name).read_bytes())
    files = {file.relative_to(out).as_posix(): pin(file.read_bytes())
             for file in sorted(out.rglob('*')) if file.is_file()}
    write('MANIFESTO.json', json_bytes({
        'version': VERSION, 'distributionRevision': VERSION, 'baseVersion': BASE_VERSION,
        'validationScope': 'reference-collectors-hotfix', 'releaseGatesPassed': True,
        'runtimeManifestSha256': pin(runtime_raw)['sha256'], 'qaSha256': pin(qa_raw)['sha256'],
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
    parser.add_argument('pst', type=Path)
    parser.add_argument('qa', type=Path)
    options = parser.parse_args()
    build(options.runtime, options.pst, options.qa)
