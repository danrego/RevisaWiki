# Experimente o RevisaWiki 2.5.1

Copie um exemplo para um editor de testes, clique em **Ajustar código** e confira **Mostrar alterações**.

## Uma ligação oficial com parâmetros no endereço

Antes

    {{Oficial|https://example.org/rota?idioma=pt|en}}

Depois

    {{Oficial|1=https://example.org/rota?idioma=pt|2=en}}

## Citações em duas listas

    Frase A.<ref name="fonte">Texto da fonte.</ref>

    {{#tag:references|}}

    Frase B.<ref name="fonte">Texto da fonte.</ref>

    {{Referências}}

    [[Image:Example.jpg|thumb|Legenda]]

A imagem pode passar para «Ficheiro» e «miniatura». A frase B mantém sua própria citação porque o coletor anterior encerra a primeira lista.

## Cabeçalho de seção

Antes

    Um parágrafo.
    ==''Exemplo''==
    Outro parágrafo.

Depois

    Um parágrafo.

    == ''Exemplo'' ==

    Outro parágrafo.
