# RevisaWiki

Use **Ajustar código** para organizar o código-fonte da Wikipédia em português. O RevisaWiki confere notas, referências, infocaixas, tabelas, portais e o rodapé. Use **Arquivar referências** para buscar capturas existentes e acrescentá-las às fontes do rascunho.

[Copiar e colar](dist/2.6/INDICE.md) · [Instalação](docs/2.6/Instalacao_RevisaWiki_v2_6.txt) · [Manual](docs/2.6/Documentacao_RevisaWiki_v2_6.wiki) · [Funcionalidades](docs/2.6/Funcionalidades_RevisaWiki_2_6.md) · [Demonstração](docs/2.6/Demonstracao_RevisaWiki_2_6.md)

O **RevisaWiki 2.6** recupera correções que ficavam bloqueadas por erros locais em tabelas, galerias e infocaixas. Também normaliza variantes de referências, melhora a seleção de portais e mostra a contagem da execução atual.

Confira a saída com **Mostrar alterações** e publique pelo editor quando estiver pronto. Quem usa a chamada fixa mantém o mesmo `common.js`. [Versão 2.6 no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.6) · [Testes da versão](docs/2.6/Relatorio_testes_RevisaWiki_v2_6.txt)

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, use `npm run build -- artifacts/runtime-2.6`. A construção usa a distribuição congelada 2.5.1 e as alterações em `src/v2_6_release/`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice. A edição histórica [2.3.0](dist/2.3.0/) continua disponível.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
