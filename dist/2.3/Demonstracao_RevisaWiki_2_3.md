# Experimente o RevisaWiki 2.3

Cada exemplo tem dois blocos. Abra um caso para comparar o código original com o resultado calculado pelo RevisaWiki.

<details>
<summary>Reunir notas e referências</summary>

**Antes**

```wikitext
Exemplo.<ref>Fonte de demonstração.</ref> Uma explicação.{{Nre|Nota de demonstração.}}

{{Notas}}
{{Referências}}
```

**Depois**

```wikitext
Exemplo.<ref>Fonte de demonstração.</ref> Uma explicação.{{Nre|Nota de demonstração.}}

{{Notas e referências}}
```

</details>

<details>
<summary>Preservar um título e completar a data de uma captura</summary>

**Antes**

```wikitext
Exemplo.<ref>{{Citar web|url=https://www.example.org/documento|título=Documento de exemplo|wayb=https://web.archive.org/web/20201008030405/https://www.example.org/documento}}</ref>

{{Referências}}
```

**Depois**

```wikitext
Exemplo.<ref>{{Citar web|url=https://www.example.org/documento|título=Documento de exemplo|arquivourl=https://web.archive.org/web/20201008030405/https://www.example.org/documento|arquivodata=2020-10-08}}</ref>

{{Referências}}
```

</details>

<details>
<summary>Remover o fechamento duplicado de uma tabela</summary>

**Antes**

```wikitext
Texto.

{| class="wikitable"
! Nome !! Número
|-
| Um || 1
|-
| Dois || 2
</table>
|}

Final.
```

**Depois**

```wikitext
Texto.

{| class="wikitable"
! scope="col" | Nome !! scope="col" | Número
|-
| Um || 1
|-
| Dois || 2
|}

Final.
```

</details>

<details>
<summary>Corrigir a opção de imagem e preservar a legenda</summary>

**Antes**

```wikitext
Exemplo.

[[Ficheiro:Exemplo.jpg|miniaturada |Cidade de exemplo.]]
```

**Depois**

```wikitext
Exemplo.

[[Ficheiro:Exemplo.jpg|miniatura |Cidade de exemplo]]
```

</details>

<details>
<summary>Restaurar a avaliação inicial da Marca de projeto</summary>

**Antes**

```wikitext
{{PD}}
{{Marca de projeto|Ciência da computação|?|Inteligência artificial|?}}
```

**Depois**

```wikitext
{{PD}}
{{Marca de projeto|?|Ciência da computação|?|Inteligência artificial|?}}
```

</details>
