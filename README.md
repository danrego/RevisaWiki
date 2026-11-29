# RevisaWiki

**RevisaWiki 2.22.2.2** corrige a organização de notas e referências.

[Copiar e colar](dist/2.22.2.2/INDICE.md) · [Instalação](docs/2.22.2.2/Instalacao_RevisaWiki_v2_22_2_2.txt) · [Manual](docs/2.22.2.2/Documentacao_RevisaWiki_v2_22_2_2.wiki) · [Funcionalidades](docs/2.22.2.2/Funcionalidades_RevisaWiki_2_22_2_2.md) · [Versão publicada](https://github.com/danrego/RevisaWiki/releases/tag/v2.22.2.2)

Quando o artigo tem notas e citações, `{{Notas}}` ao lado de `{{Referências}}` ou `{{Referências|col=2}}` pode virar `{{Notas e referências}}`. A checagem reconhece `{{Nota de rodapé}}`. Se a ausência de notas for confirmada, fica apenas `{{Referências}}`. Quem usa a chamada fixa mantém o `common.js`.

A atualização foi testada com rascunhos reais, variações de sintaxe e prévias nativas. [Veja os testes do hotfix](docs/2.22.2.2/Relatorio_testes_RevisaWiki_v2_22_2_2.txt).

## Desenvolvimento

Use Node.js 24 ou superior e as dependências travadas no package-lock.json. Execute `npm test` para testar as duas distribuições. Para reproduzir o programa em um diretório novo, execute `node scripts/build_hotfix_v22222.cjs artifacts/hotfix-rebuild`. O programa é construído a partir da distribuição 2.22.2.1.

O arquivo completo é destinado aos testes locais. A publicação do repositório não publica nem instala páginas na Wikipédia.

Licença: [CC BY-SA 4.0](LICENSE). Os avisos de terceiros estão preservados na distribuição.
