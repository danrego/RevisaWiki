# Experimente o RevisaWiki 2.5

Use um rascunho de código-fonte para experimentar **Ajustar código**. Abra **Mostrar alterações** para conferir o antes e o depois. Cada trecho abaixo é independente.

## Coletor de referências

```wikitext
O trecho tem uma fonte.<ref>Relatório de exemplo.</ref>

<references />
```

A saída esperada usa `{{Referências}}` e mantém o corpo da fonte.

## Duas listas independentes

```wikitext
Primeiro trecho.<ref name="fonte">Referência de exemplo.</ref>

{{Referências}}

== Segundo trecho ==
Segundo trecho.<ref name="fonte">Referência de exemplo.</ref>

{{Referências}}
```

Cada lista mantém sua definição. A presença do mesmo nome em outra lista não fornece a fonte a esta lista.

## Campo de uma infocaixa

```wikitext
{{Info/Revista
|nome = Revista de exemplo
|language = português
}}
```

O campo passa a `idioma`. O valor continua o mesmo.

Use **Desfazer** para retornar ao texto anterior.
