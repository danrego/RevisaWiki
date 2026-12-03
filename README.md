# RevisaWiki

Use **Ajustar código** para organizar o código-fonte da Wikipédia em português. O RevisaWiki confere notas, referências, infocaixas, tabelas, portais e o rodapé. Use **Arquivar referências** para buscar capturas existentes e acrescentá-las às fontes do rascunho.

[Copiar e colar](dist/2.4/INDICE.md) · [Instalação](docs/2.4/Instalacao_RevisaWiki_v2_4.txt) · [Manual](docs/2.4/Documentacao_RevisaWiki_v2_4.wiki) · [Funcionalidades](docs/2.4/Funcionalidades_RevisaWiki_2_4.md) · [Demonstração](docs/2.4/Demonstracao_RevisaWiki_2_4.md)

O **RevisaWiki 2.4** recupera notas ocultas pela sintaxe antiga, mantém os bancos de referências e pode aproveitar os ajustes confirmados quando uma etapa isolada falha. Amplia a revisão de biografias, galerias, infocaixas e rodapés.

Confira a saída com **Mostrar alterações** e publique pelo editor quando estiver pronto. Quem usa a chamada fixa mantém o mesmo `common.js`. [Versão no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.4) · [Testes da versão](docs/2.4/Relatorio_testes_RevisaWiki_v2_4.txt)

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, use `npm run build -- artifacts/runtime-2.4`. A construção usa a distribuição publicada 2.23.9.1 e as alterações em `src/v2_3_release/`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice. A edição histórica [2.3.0](dist/2.3.0/) continua disponível.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
