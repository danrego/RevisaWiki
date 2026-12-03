# RevisaWiki 2.3

Abra **Editar código-fonte**, clique em **Ajustar código** e confira o resultado em **Mostrar alterações**. Use **Arquivar referências** quando quiser procurar cópias existentes nas fontes elegíveis. Os comandos trabalham no rascunho, com cancelamento e opção de desfazer. A [demonstração](Demonstracao_RevisaWiki_2_3.md) mostra a saída gerada em exemplos completos.

| O que o RevisaWiki faz | Exemplo de um ajuste seguro |
| --- | --- |
| Organiza notas, referências e bibliografia | Reúne `{{Notas}}` e `{{Referências}}` quando os dois grupos são comuns e compatíveis. Mantém grupos especiais, atribuições e coletores em uso. |
| Protege as referências nomeadas | No grupo correspondente, reconhece os espaços equivalentes do nome usado pelo Cite. A definição permanece disponível para os reaproveitamentos. |
| Converte citações de outro idioma | Uma `{{Cita publicación}}` com título, publicação e campos mapeados pode virar `{{Citar periódico}}`. As informações bibliográficas continuam nos campos correspondentes. |
| Preserva os papéis da bibliografia | Em citação web, `website` pode virar `obra` e `publisher` pode virar `publicado`. Nome do periódico, nome da editora e sítio oficial de uma infocaixa têm funções próprias. |
| Confere citações abreviadas | Se o primeiro possível destino de uma citação Harvard falhar na prévia, o script pode tentar o seguinte usando a mesma revisão-base. Cada alteração exige prova própria. |
| Arquiva fontes | Mostra o andamento e oferece as capturas confirmadas enquanto as outras consultas continuam. Conserva `Minúcias` ou qualquer outro resumo já preenchido. |
| Reconhece infocaixas | Usa o contrato de cada família antes de ajustar campos. Por exemplo, numa biografia do Wikidata em que o campo é confirmado, `sepultamento` pode passar a `sepultura`. |
| Inclui e organiza portais | Uma categoria verificada de universidade na China pode indicar Educação e China. Uma infocaixa de biografia ou a identidade humana confirmada também pode fundamentar Biografias. |
| Ajusta tabelas e imagens | Remove um fechamento de tabela comprovadamente excedente e corrige a opção inválida `miniaturada` numa chamada inequívoca, mantendo legenda e tamanho. |
| Organiza o fim do artigo | Uma caixa `Commonscat` isolada numa lista pode ir para **Ver também**. Portais, navegação, esboço e categorias seguem a ordem aplicável ao rodapé. |
| Prepara a discussão | Consolida os avisos reconhecidos e completa o campo de avaliação geral em chamadas como `{{Marca de projeto|Ciência da computação|?}}`. Prosa, assinaturas e assunto de novo tópico ficam preservados. |
| Mantém o editor utilizável | Reaproveita análises do mesmo rascunho e apresenta a contagem com a saída. Uma alteração posterior no texto impede a aplicação de uma resposta antiga. |

Os catálogos abrangem famílias e parâmetros comprovados. Chamadas com campos ainda sem equivalente, papéis conflitantes ou renderização incerta ficam preservadas. O inventário de recursos das versões anteriores continua abaixo.
