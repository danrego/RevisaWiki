# Instalação pessoal da 2.7 RC 1

1. Guarde uma cópia do seu `common.js` e do conjunto estável que usa hoje.
2. Preencha as páginas pessoais com os seis primeiros arquivos do [índice](INDICE.md). Grave o carregador por último, depois de todos os módulos.
3. No seu `common.js`, mantenha uma única chamada do RevisaWiki. Se já aponta para o seu carregador pessoal, mantenha a chamada existente. Se aponta para o carregador central, substitua apenas essa chamada pelo sétimo arquivo do índice. Preserve os outros scripts.
4. Recarregue o editor de código-fonte no Firefox e confirme que o painel indica `2.7.0-rc.1`. Teste primeiro com um rascunho e confira a diferença.

Instale o conjunto modular completo da mesma versão. O arquivo `RevisaWiki_v2_7_0_rc_1_completo.js` acompanha o pacote para inspeção e testes locais. A cópia pessoal usa os módulos separados, que cabem no limite de tamanho da wiki.

## Voltar à versão estável

Se antes usava a chamada central, reponha a chamada original no `common.js`. Se antes usava uma cópia pessoal, reponha todos os módulos da [versão 2.6](https://github.com/danrego/RevisaWiki/releases/tag/v2.6) na ordem do índice dessa versão e grave o carregador estável por último. Recarregue o editor e confira a versão no painel.
