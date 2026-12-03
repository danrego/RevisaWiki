# RevisaWiki 2.4

Abra **Editar código-fonte** e clique em **Ajustar código**. Use **Mostrar alterações** para rever o rascunho antes de publicar pelo editor.

- **Notas e referências.** Quando uma frase foi passada por engano à antiga `{{Nota}}`, o script pode recuperá-la como `{{Nre}}`. O coletor combinado fica quando há notas reais. Quando confirma que só há referências comuns e o coletor é compatível, a lista usa `{{Referências}}` e preserva o conteúdo de `|refs=`.
- **Avisos de manutenção.** O script pode retirar `{{Sem categoria}}` depois de confirmar uma categoria temática e `{{Formatar referências}}` depois de confirmar a formatação na prévia. Categorias de manutenção, referências incompletas e evidência insuficiente preservam o aviso correspondente.
- **Revisão parcial.** Uma falha recuperável pode deixar outros ajustes seguirem. O resultado mostra a contagem confirmada e o saldo em bytes. Quando parte da análise fica pendente, o painel avisa em uma única mensagem.
- **Galerias e bibliografia.** O prefixo `File:` de uma imagem numa galeria completa pode passar a `Ficheiro:`, com a legenda preservada. Uma bibliografia curta pode perder a configuração de colunas mantendo o estilo bibliográfico.
- **Limpeza estrutural.** Listas finais curtas podem ficar em uma coluna. Caixas idênticas do Commons e marcadores de lista soltos são tratados quando o contexto é inequívoco.

## O que muda nesta versão

| Situação | Ajuste automático |
|---|---|
| Uma nota em linha usa `{{Nota\|Esta nota explica a diferença entre os dois nomes.}}` e está livre de vínculos com o sistema antigo. | `{{Nre\|Esta nota explica a diferença entre os dois nomes.}}` recupera o texto quando o coletor é compatível. Com notas ativas, o coletor continua sendo `{{Notas e referências}}`. |
| O rascunho tem referências comuns, sem notas detectadas nem produtores incertos, e usa `{{Notas e referências\|refs=…}}`. | O coletor passa a `{{Referências\|refs=…}}` com o mesmo banco de fontes. |
| Uma nota cita uma fonte própria e as duas listas aparecem separadas. | O script pode reunir os coletores quando a estrutura de notas e o rodapé permitem confirmar o alcance da alteração. |
| Uma citação para revista repete a mesma data de calendário em `date=` e `data=`, com os outros campos de data desocupados. | A data equivalente fica uma vez no parâmetro nativo e o nome da revista permanece no campo de revista. |
| A abertura de uma biografia tem uma data completa como `2 de maio de 1940`. | Quando a identidade e o evento são inequívocos, a data pode aparecer como `[[2 de maio]] de [[1940]]`. Ligações de lugar podem ser reaproveitadas entre a abertura e a infocaixa quando descrevem o mesmo evento. |
| Uma infocaixa de linguagem de programação foi copiada em inglês. | Campos verificados são convertidos para o modelo em português. Por exemplo, `influenced_by=` passa a `influenciada_por=` e `influenced=` passa a `influenciou=`. |
| Uma infocaixa compatível termina imediatamente antes do nome em negrito na abertura. | A abertura ganha sua própria linha. |
| Uma categoria conhecida e incorreta tem chave de ordenação. | Se estiver no conjunto de destinos confirmados, o nome da categoria é corrigido e a chave é mantida. |
| Uma discussão de projeto já usa `{{Referências-discussão}}` sem parâmetros, depois das referências comuns. | O script reconhece o coletor existente e evita acrescentar outro. |
| A abertura, a infocaixa, a categoria e o item do Wikidata confirmam um sítio arqueológico na China. | Com os portais disponíveis, o rodapé pode receber `{{Portal3\|Arqueologia\|China}}`. |
| Uma tabela começa com `:{\|` ou uma citação usa as aspas `„…“`. | A leitura da estrutura considera a sintaxe válida e permite revisar os demais trechos. |
| Uma galeria completa usa `Image:` ou `File:`. | O prefixo pode passar a `Ficheiro:`, mantendo arquivo, opções, legenda e referências. |
| Um esboço de compositor aparece antes do portal num rodapé reconhecido. | O esboço pode passar para depois de `{{Portal3}}`, preservando a chamada `{{NF}}` e as categorias. |
| Dois avisos do Commons abrem o mesmo destino com o mesmo rótulo. | A chamada duplicada pode sair. |

Os mapeamentos de importação e de categorias cobrem os casos em que foi possível confirmar o significado dos campos e dos destinos. Quando há opções com efeito desconhecido, grupos de notas específicos, datas conflitantes ou campos sem equivalente confirmado, o texto correspondente é preservado.
