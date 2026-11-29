"""Package only the focused hotfix evidence; never reuse full-corpus pass credit."""
from pathlib import Path
import hashlib
import json
import zipfile

ROOT = Path(__file__).resolve().parents[1]
VERSION = "2.22.2.1"
STEM = "v2_22_2_1"
D = ROOT / "dist" / VERSION
BASE = ROOT / "dist/2.22.2"
E = ROOT / "tests/evidence" / VERSION
DOC = ROOT / "docs" / VERSION

def raw(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()

def pin(data):
    return {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}

def write(name, text, documentation=False):
    data = text.encode() if isinstance(text, str) else text
    (D / name).write_bytes(data)
    if documentation:
        (DOC / name).write_bytes(data)

def main():
    DOC.mkdir(parents=True, exist_ok=True)
    runtime_bytes = (D / "MANIFESTO_RUNTIME.json").read_bytes()
    runtime = json.loads(runtime_bytes)
    assert runtime["version"] == VERSION
    for name, expected in runtime["files"].items():
        assert pin((D / name).read_bytes()) == expected
    reports = {}
    for name in ["FOCUSED_CORE.json", "FOCUSED_COMPLETE.json", "BOOTSTRAP.json", "PRESAVE_ROUNDTRIP.json"]:
        b = (E / name).read_bytes()
        report = json.loads(b)
        assert report["version"] == VERSION and report.get("status", "passed" if report.get("passed") else "failed") == "passed"
        assert report["wikipediaWrites"] == 0
        reports[name] = pin(b)
    qa = {"kind": "limited-hotfix-validation", "version": VERSION, "status": "passed", "runtimeManifestSha256": pin(runtime_bytes)["sha256"], "functionalCasesPerBundle": 14, "functionalChecksPerBundle": 50, "bundles": 2, "bootstrapScenarios": 7, "bootstrapChecks": 32, "fullCorpusRerun": False, "fullBrowserSuiteRerun": False, "cataloguesUnchanged": True, "evidencePins": reports, "wikipediaWrites": 0}
    write("QA_SUMMARY.json", raw(qa))
    note = "* Preserva os campos portugueses <code>jornal</code>, <code>periódico</code> e <code>revista</code>. Traduz <code>newspaper</code>, <code>journal</code> e <code>magazine</code> para esses campos, mantendo <code>website → obra</code> e <code>publisher → publicado</code>.\n"
    manual = (BASE / "Documentacao_RevisaWiki_v2_22_2.wiki").read_text()
    assert manual.count("|última_versão         = 2.22.2\n") == 1
    manual = manual.replace("|última_versão         = 2.22.2\n", "|última_versão         = " + VERSION + "\n")
    manual = manual.replace("== Novidades da 2.22.2 ==", "== Hotfix 2.22.2.1 ==\n\n" + note + "\nEsta atualização tem validação focada nas conversões afetadas e no carregamento. Os resultados amplos da 2.22.2 abaixo permanecem históricos.\n\n== Novidades da 2.22.2 ==", 1)
    write("Documentacao_RevisaWiki_" + STEM + ".wiki", manual, True)
    features = (BASE / "Funcionalidades_RevisaWiki_2_22_2.md").read_text()
    features = "# Hotfix 2.22.2.1\n\nPreserva jornal, periódico e revista. Os aliases ingleses correspondentes são traduzidos para esses campos. Website e work continuam como obra; publisher continua como publicado. As demais funcionalidades abaixo permanecem as da 2.22.2.\n\n" + features
    write("Funcionalidades_RevisaWiki_2_22_2_1.md", features, True)
    installation = "RevisaWiki 2.22.2.1\n\nAtualize os arquivos completos na ordem do índice. Dados.js, Catalogo.js, Regras.js, o programa e o carregador precisam pertencer a este pacote. Não altere hashes para forçar o carregamento.\n\nA parte JSON de infocaixas é idêntica à 2.22.2 e pode ser mantida se já estiver instalada. Quem usa a chamada fixa mantém o common.js.\n\nDepois de atualizar, recarregue sem cache, com Command + Shift + R no Firefox ou Chrome do Mac. O arquivo completo é destinado aos testes locais, não à página JavaScript da Wikipédia.\n\nA publicação no GitHub não instala nem publica arquivos na Wikipédia.\n"
    write("Instalacao_RevisaWiki_" + STEM + ".txt", installation, True)
    test_report = "RevisaWiki 2.22.2.1: validação limitada do hotfix\n\n14 casos e 50 verificações por versão do programa, nas versões separada e completa. Inclui os três campos portugueses, os três aliases ingleses, website, work, publisher, editora em livros, obra já existente, conflito entre campos, código protegido e modelo desconhecido. As citações também foram conferidas em uma segunda aplicação.\n\nSete cenários de carregamento e rejeição de componentes incompatíveis, com 32 verificações, passaram. Os arquivos de instalação alterados foram enviados somente à pré-gravação anônima, sem salvar. Foi mantida a mesma tolerância da 2.22.2: nenhuma alteração além de uma eventual quebra de linha no fim do arquivo.\n\nOs catálogos decodificados e a parte JSON de infocaixas são idênticos à 2.22.2. O corpo de regras difere apenas pela nova condição da função de nomes de campos; versões e hashes de integridade foram atualizados.\n\nNão houve nova rodada do corpus nem da suíte completa de navegadores, conforme o escopo limitado solicitado. Os resultados e limites históricos da 2.22.2 continuam disponíveis na versão anterior. Nenhuma edição na Wikipédia.\n"
    write("Relatorio_testes_RevisaWiki_" + STEM + ".txt", test_report, True)
    baseline = json.loads((BASE / "MANIFESTO.json").read_bytes())
    payloads = []
    for row in baseline["copyPayloads"]:
        next_row = dict(row)
        next_row["file"] = row["file"].replace("_v2_22_2", "_v2_22_2_1")
        next_row["editSummary"] = row["editSummary"].replace("2.22.2", VERSION)
        next_row.update(pin((D / next_row["file"]).read_bytes()))
        payloads.append(next_row)
    index = "# RevisaWiki 2.22.2.1\n\nHotfix dos nomes de publicação nas citações. Copie os arquivos completos na ordem abaixo. Quem usa a chamada fixa mantém o common.js. A parte JSON não mudou.\n\n| Ordem | Arquivo | Destino | Resumo |\n| --- | --- | --- | --- |\n"
    for i, row in enumerate(payloads, 1):
        name = row["file"]
        index += f"| {i} | [{name}]({name}) | `{row['destination']}` | {row['editSummary']} |\n"
    index += "\n[Instalação](Instalacao_RevisaWiki_v2_22_2_1.txt) · [Manual](Documentacao_RevisaWiki_v2_22_2_1.wiki) · [Funcionalidades](Funcionalidades_RevisaWiki_2_22_2_1.md) · [Testes focados](Relatorio_testes_RevisaWiki_v2_22_2_1.txt)\n"
    write("INDICE.md", index)
    for name in ["LICENSE", "THIRD_PARTY_NOTICES_2_22_2.md"]:
        write(name, (BASE / name).read_bytes())
    files = {p.relative_to(D).as_posix(): pin(p.read_bytes()) for p in sorted(D.rglob("*")) if p.is_file() and p.name not in {"MANIFESTO.json", "RevisaWiki_2.22.2.1.zip"}}
    manifest = {"version": VERSION, "distributionRevision": VERSION, "baseVersion": "2.22.2", "validationScope": "targeted-hotfix-only", "releaseGatesPassed": True, "runtimeManifestSha256": pin(runtime_bytes)["sha256"], "qaSha256": pin((D / "QA_SUMMARY.json").read_bytes())["sha256"], "copyPayloads": payloads, "files": files, "wikipediaWrites": 0}
    write("MANIFESTO.json", raw(manifest))
    with zipfile.ZipFile(D / "RevisaWiki_2.22.2.1.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for name in [*files, "MANIFESTO.json"]:
            entry = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(entry, (D / name).read_bytes())
    print(json.dumps({"status": "packaged", "version": VERSION, "files": len(files) + 2, "validationScope": manifest["validationScope"], "wikipediaWrites": 0}))

if __name__ == "__main__":
    main()
