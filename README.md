# RevisaWiki

Versão atual: **2.22.2.1**, hotfix restrito aos nomes de publicação nas citações.

[Copiar e colar](dist/2.22.2.1/INDICE.md) · [Instalação](docs/2.22.2.1/Instalacao_RevisaWiki_v2_22_2_1.txt) · [Manual](docs/2.22.2.1/Documentacao_RevisaWiki_v2_22_2_1.wiki) · [Funcionalidades](docs/2.22.2.1/Funcionalidades_RevisaWiki_2_22_2_1.md) · [Versão publicada](https://github.com/danrego/RevisaWiki/releases/tag/v2.22.2.1)

O hotfix preserva `jornal`, `periódico` e `revista`, traduz os aliases ingleses correspondentes e mantém `website → obra` e `publisher → publicado`. Os catálogos e a parte JSON de infocaixas não mudaram. Quem usa a chamada fixa mantém o common.js.

A validação desta atualização foi limitada aos casos afetados e à instalação. Os resultados amplos da 2.22.2 permanecem históricos e não são apresentados como uma nova execução. Veja os [testes focados](docs/2.22.2.1/Relatorio_testes_RevisaWiki_v2_22_2_1.txt).

## Desenvolvimento

Use Node.js 24 ou superior e as dependências travadas no package-lock.json. `npm test` executa somente os testes do hotfix. Para reproduzir o programa em um diretório novo, execute `node scripts/build_hotfix_v22221.cjs artifacts/hotfix-rebuild`. A distribuição 2.22.2 é a base imutável.

O arquivo completo é destinado aos testes locais. A publicação do repositório não publica nem instala páginas na Wikipédia.

Licença: [CC BY-SA 4.0](LICENSE). Os avisos de terceiros estão preservados na distribuição.
