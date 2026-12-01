# RevisaWiki

**RevisaWiki 2.23** reúne dois comandos no editor de código-fonte da Wikipédia em português. **Ajustar código** organiza wikitexto, notas, referências, infocaixas e rodapés. **Arquivar referências** encontra capturas existentes e as insere no rascunho.

[Copiar e colar](dist/2.23.5/INDICE.md) · [Instalação](docs/2.23.5/Instalacao_RevisaWiki_v2_23_5.txt) · [Manual](docs/2.23.5/Documentacao_RevisaWiki_v2_23_5.wiki) · [Funcionalidades e exemplos](docs/2.23.5/Funcionalidades_RevisaWiki_2_23_5.md) · [Versão no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.23.5)

Na **2.23.5**, **Ajustar código** move caixas do Commons e de outros projetos para o início de **Ver também** quando aparecem sozinhas em um item de lista.

## O que chegou na 2.23

- Busca na Wayback Machine e no Arquivo.pt, com andamento, cancelamento e opção de usar as capturas encontradas enquanto a fila está aberta.
- Recuperação de datas e endereços de arquivo que o próprio código já permite confirmar.
- Rodapés biográficos mais curtos com `{{NM}}` quando as categorias, as chaves e a autoridade são equivalentes.
- Legendas descritivas simples sem ponto final em imagens, galerias e infocaixas conferidas.

Depois de ajustar o rascunho, use **Mostrar alterações** para compará-lo e publique pelo editor. Quem usa a chamada fixa pode manter seu `common.js`. [Testes da versão](docs/2.23.5/Relatorio_testes_RevisaWiki_v2_23_5.txt).

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, execute `npm run build -- artifacts/revisawiki-2235`. A construção usa a distribuição 2.23.4 e o código em `src/v2_23_5`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
