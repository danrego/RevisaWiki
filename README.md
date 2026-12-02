# RevisaWiki

**RevisaWiki 2.23.8** reúne dois comandos no editor de código-fonte da Wikipédia em português. **Ajustar código** organiza wikitexto, notas, referências, infocaixas e rodapés. **Buscar cópias arquivadas** encontra capturas existentes e as insere no rascunho.

[Copiar e colar](dist/2.23.8/INDICE.md) · [Instalação](docs/2.23.8/Instalacao_RevisaWiki_v2_23_8.txt) · [Manual](docs/2.23.8/Documentacao_RevisaWiki_v2_23_8.wiki) · [Funcionalidades e exemplos](docs/2.23.8/Funcionalidades_RevisaWiki_2_23_8.md) · [Versão no GitHub](https://github.com/danrego/RevisaWiki/releases/tag/v2.23.8)

A **2.23.8** reaproveita a leitura das referências, localiza citações pelo índice do rascunho e sobrepõe o carregamento e as pré-visualizações independentes. A versão também inclui mais portais e correções de referências e infocaixas de universidades.

## O que chegou na 2.23

- Busca na Wayback Machine e no Arquivo.pt, com andamento, cancelamento e opção de usar as capturas encontradas enquanto a fila está aberta.
- Recuperação de datas e endereços de arquivo que o próprio código já permite confirmar.
- Rodapés biográficos mais curtos com `{{NM}}` quando as categorias, as chaves e a autoridade são equivalentes.
- Legendas descritivas simples sem ponto final em imagens, galerias e infocaixas conferidas.

Depois de ajustar o rascunho, use **Mostrar alterações** para compará-lo e publique pelo editor. Quem usa a chamada fixa pode manter seu `common.js`. [Testes da versão](docs/2.23.8/Relatorio_testes_RevisaWiki_v2_23_8.txt).

## Desenvolvimento

Use Node.js 24 ou superior. Instale as dependências fixadas com `npm ci` e execute `npm test` para verificar as duas distribuições. Para reproduzir o programa em um diretório novo, execute `npm run build -- artifacts/revisawiki-2238`. A construção usa a distribuição 2.23.6 e as etapas de código em `src/`.

O arquivo completo reúne a biblioteca, a lógica e os catálogos para uso local. A instalação na Wikipédia usa os componentes separados indicados no índice.

[Licença CC BY-SA 4.0](LICENSE) · [Avisos de terceiros](THIRD_PARTY_NOTICES_2_22_2.md)
