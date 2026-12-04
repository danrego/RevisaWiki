# RevisaWiki

Use **Ajustar código** para organizar o código-fonte da Wikipédia em português. O RevisaWiki confere notas, referências, infocaixas, tabelas, portais e o rodapé. Use **Arquivar referências** para buscar capturas existentes e acrescentá-las às fontes do rascunho.

[Copiar e colar](dist/2.5/INDICE.md) · [Instalação](docs/2.5/Instalacao_RevisaWiki_v2_5.txt) · [Manual](docs/2.5/Documentacao_RevisaWiki_v2_5.wiki) · [Funcionalidades](docs/2.5/Funcionalidades_RevisaWiki_2_5.md) · [Demonstração](docs/2.5/Demonstracao_RevisaWiki_2_5.md)

O **RevisaWiki 2.5** amplia a conversão de infocaixas, protege referências de listas independentes e recupera ajustes que podem ser confirmados mesmo quando outra parte da análise depende de consulta.

Confira a saída com **Mostrar alterações** e publique pelo editor quando estiver pronto. Quem usa a chamada fixa mantém o mesmo `common.js`. [Versão 2.5 no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.5) · [Testes da versão](docs/2.5/Relatorio_testes_RevisaWiki_v2_5.txt)

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, use `npm run build -- artifacts/runtime-2.5`. A construção usa a distribuição congelada 2.4.2 e as alterações em `src/v2_5/`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice. A edição histórica [2.3.0](dist/2.3.0/) continua disponível.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
