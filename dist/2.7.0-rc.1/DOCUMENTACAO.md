# RevisaWiki 2.7 RC 1

Use **Arquivar referências** no editor de código-fonte para procurar cópias arquivadas de fontes. O RevisaWiki aplica as capturas verificadas ao rascunho e oferece **Desfazer** para recuperar o texto anterior. Se o resumo já contém texto, por exemplo `Minúcias`, ele é preservado.

A RC mantém **Ajustar código** e os ajustes da base 2.6. Integra as seguintes melhorias de arquivamento:

| Caso | Resultado |
| --- | --- |
| Captura Wayback verificada para o endereço original e predefinição com suporte | Usa o identificador da captura em `wayb` quando a reconstrução do endereço é segura. |
| Referência com data de acesso e captura próxima | Consulta a data e verifica se a captura corresponde ao endereço solicitado. |
| Certas referências nomeadas, links simples em tabelas e chamadas antigas de `Vcite web`, `Vcite news` ou `Vcite journal` | Pode encontrar e registrar capturas mesmo nesses formatos. |
| Certas aspas malformadas junto do título ou parâmetro posicional vazio | Identifica o endereço quando a estrutura permite confirmar os limites da citação. |

Exemplo de formato compacto: `{citar web|url=https://example.org/relatorio|título=Relatório|wayb=20260102123456}`. O identificador neste exemplo é ilustrativo. Na edição, só entra o identificador devolvido pelo serviço e confirmado para o endereço.

Esta prévia é baseada na [2.6](https://github.com/danrego/RevisaWiki/releases/tag/v2.6) e tem validação própria. A bateria de validação da 2.7 final continua separada. Veja também a [instalação](INSTALACAO.md), o [índice de cópia](INDICE.md) e o [resultado dos testes](VALIDACAO.json).
