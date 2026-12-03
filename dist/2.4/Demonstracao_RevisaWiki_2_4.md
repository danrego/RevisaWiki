# Experimente o RevisaWiki 2.4

Os trechos abaixo podem ser testados num rascunho. Abra o editor de código-fonte, cole o exemplo e clique em **Ajustar código**.

## Recuperar uma nota

Antes

    Texto do verbete.{{Nota|Esta frase explica o alcance do termo.}}

    {{Notas e referências}}

Depois

    Texto do verbete.{{Nre|Esta frase explica o alcance do termo.}}

    {{Notas e referências}}

## Manter um banco de referências

Antes

    Texto do verbete.<ref name="fonte" />

    {{Notas e referências|refs=
    <ref name="fonte">Fonte de exemplo.</ref>
    }}

Depois

    Texto do verbete.<ref name="fonte" />

    {{Referências|refs=
    <ref name="fonte">Fonte de exemplo.</ref>
    }}

## Ajustar nomes de arquivo numa galeria

Antes

    <gallery mode="packed">
    File:Exemplo.jpg|Vista da cidade
    </gallery>

Depois

    <gallery mode="packed">
    Ficheiro:Exemplo.jpg|Vista da cidade
    </gallery>

## Ligar uma data biográfica

Antes

    '''Exemplo''' (2 de maio de 1940) foi um escritor.

Depois

    '''Exemplo''' ([[2 de maio]] de [[1940]]) foi um escritor.
