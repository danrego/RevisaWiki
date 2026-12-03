# RevisaWiki

**RevisaWiki 2.23.9.1** reúne dois comandos no editor de código-fonte da Wikipédia em português. **Ajustar código** organiza wikitexto, notas, referências, infocaixas e rodapés. **Arquivar referências** encontra capturas existentes e as insere no rascunho.

[Copiar e colar](dist/2.23.9.1/INDICE.md) · [Instalação](docs/2.23.9.1/Instalacao_RevisaWiki_v2_23_9_1.txt) · [Manual](docs/2.23.9.1/Documentacao_RevisaWiki_v2_23_9_1.wiki) · [Funcionalidades e exemplos](docs/2.23.9.1/Funcionalidades_RevisaWiki_2_23_9_1.md) · [Versão no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.23.9.1)

A **2.23.9.1** corrige o campo de avaliação geral de `{{Marca de projeto}}` e reúne variantes cadastradas do mesmo projeto com avaliações compatíveis. O comando **Arquivar referências** preserva o resumo já preenchido, inclusive **Minúcias**.

Na **2.23.9**, os dois comandos também abrangem rascunhos de artigos em páginas de testes. A versão reaproveita inventários de referências e posições de células em tabelas grandes. Imagens e portais têm consultas independentes.

## O que chegou na 2.23

- Busca na Wayback Machine e no Arquivo.pt, com andamento, cancelamento e opção de usar as capturas encontradas enquanto a fila está aberta.
- Recuperação de datas e endereços de arquivo que o próprio código já permite confirmar.
- Rodapés biográficos mais curtos com `{{NM}}` quando as categorias, as chaves e a autoridade são equivalentes.
- Legendas descritivas simples sem ponto final em imagens, galerias e infocaixas conferidas.

Depois de ajustar o rascunho, use **Mostrar alterações** para compará-lo e publique pelo editor. Quem usa a chamada fixa pode manter seu `common.js`. [Testes da versão](docs/2.23.9.1/Relatorio_testes_RevisaWiki_v2_23_9_1.txt).

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, execute `npm run build -- artifacts/runtime-2.23.9.1`. A construção usa a distribuição publicada 2.23.9 e a correção em `src/v2_23_9_1/`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
