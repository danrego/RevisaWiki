# Experimente o RevisaWiki 2.6

Cole um exemplo na sua página de testes, use **Ajustar código** e abra **Mostrar alterações** para ver o resultado. Depois da aplicação, clique outra vez para conferir a mensagem quando o exemplo já estiver ajustado.

## Um título antigo de referências num artigo sem notas

Antes

```wikitext
'''Exemplo''' tem uma fonte.<ref name="fonte">{{Citar livro|título=Exemplo de livro|localização=Lisboa|ano=2020}}</ref>

{{Referências|Notas e referências}}
```

Depois

```wikitext
'''Exemplo''' tem uma fonte.<ref name="fonte">{{Citar livro|título=Exemplo de livro|local=Lisboa|ano=2020}}</ref>

{{Referências}}
```

## Um campo de publicação com a grafia antiga

Antes

```wikitext
'''Exemplo''' está documentado.<ref>{{Citar web|url=https://example.org/fonte|título=Fonte|publicado por=Instituição}}</ref>

{{Referências}}
```

O campo passa a `publicado=Instituição`. O endereço e o título da fonte ficam no mesmo lugar.

## Cabeçalhos que usam um link para explicar o contexto

```wikitext
== Premiações ==
=== [[Óscar]] ===
A tabela reúne as indicações do filme.
```

O link identifica a premiação mencionada pela seção. O RevisaWiki conserva essa relação.

## Uma categoria em duas linhas idênticas

```wikitext
[[Categoria:Equipamentos ópticos|Exemplo]]
[[Categoria:Equipamentos ópticos|Exemplo]]
```

Uma única chamada mantém a categoria e a chave de ordenação. Chamadas com chaves diferentes permanecem para avaliação editorial.
