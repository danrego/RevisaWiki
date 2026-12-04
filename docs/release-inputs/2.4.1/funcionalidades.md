# RevisaWiki 2.4.1

| O que o RevisaWiki faz | Exemplo |
| --- | --- |
| Reúne notas e referências que a leitura local deixou em chamadas separadas | Quando a prévia do rascunho completo confirma as mesmas entradas e ligações, `{{Notas}}` seguido de `{{Referências}}` pode virar `{{Notas e referências}}`. |
| Mantém definições e grupos durante a fusão | O conteúdo de `refs=` conserva as definições nomeadas. Um grupo explícito, quando validado, continua associado às mesmas notas. |
| Identifica outras chamadas válidas no rodapé | A fusão pode seguir com uma caixa de navegação reconhecida abaixo dos coletores. A caixa permanece em posição equivalente. |
| Recupera correções aprovadas separadamente | Uma proposta de referências sem prova suficiente pode ficar pendente enquanto a infocaixa ou uma lista curta recebe um ajuste comprovado. O painel conta as alterações aplicadas. |
| Corrige o nome de uma infocaixa genérica com campos portugueses | `{{Infobox\|título=Exemplo\|rótulo1=Área\|dados1=História}}` passa a usar `Infocaixa` e conserva os valores. |
| Reaproveita trabalho em rascunhos extensos | Leituras idênticas de vínculos e de predefinições podem ser reutilizadas na mesma análise. A contagem acompanha o resultado na interface. |

A fusão com prova em prévia exige o rascunho inteiro. Grupos destinados a um coletor próprio, chaves de infocaixa com destinos concorrentes e alterações sem comprovação conservam a marcação correspondente.
