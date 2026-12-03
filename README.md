# RevisaWiki

Use **Ajustar código** para organizar o código-fonte da Wikipédia em português. O RevisaWiki confere notas, referências, infocaixas, tabelas, portais e o rodapé. Use **Arquivar referências** para buscar capturas existentes e acrescentá-las às fontes do rascunho.

[Copiar e colar](dist/2.3/INDICE.md) · [Instalação](docs/2.3/Instalacao_RevisaWiki_v2_3.txt) · [Manual](docs/2.3/Documentacao_RevisaWiki_v2_3.wiki) · [Funcionalidades](docs/2.3/Funcionalidades_RevisaWiki_2_3.md) · [Demonstração](docs/2.3/Demonstracao_RevisaWiki_2_3.md)

A versão **2.3** sucede a 2.23.9.1. Reaproveita leituras do mesmo rascunho, protege mais referências já definidas e amplia os ajustes de notas, citações e infocaixas importadas. O arquivamento acompanha o progresso por fonte e permite aplicar as capturas confirmadas com a busca em andamento.

Confira a saída com **Mostrar alterações** e publique pelo editor quando estiver pronto. Quem usa a chamada fixa mantém o mesmo `common.js`. [Versão no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.3) · [Testes da versão](docs/2.3/Relatorio_testes_RevisaWiki_v2_3.txt)

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, use `npm run build -- artifacts/runtime-2.3`. A construção usa a distribuição publicada 2.23.9.1 e as alterações em `src/v2_3_release/`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice. A edição histórica [2.3.0](dist/2.3.0/) continua disponível.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
