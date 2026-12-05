# RevisaWiki 2.6

Abra **Editar código-fonte**, clique em **Ajustar código** e confira a revisão em **Mostrar alterações**. O RevisaWiki reconhece hábitos de escrita do código-fonte em português e recupera ajustes que erros próximos podiam encobrir.

| O que melhora | Exemplo | O que é preservado |
| --- | --- | --- |
| Coletores de referências | `{{Referências\|Notas e referências}}` → `{{Referências}}` quando há referências e nenhuma nota | Definições, grupos ativos e títulos com destino próprio |
| Campos de citações | `publicado por=Instituição` → `publicado=Instituição` em `Citar web`, quando o campo de destino está livre | Título, endereço, datas e outros papéis da citação |
| Campos de livros | `localização=Lisboa` → `local=Lisboa` em `Citar livro` | O local e os demais dados bibliográficos |
| Definições e reusos | Corrige `<ref. name="fonte" />` no corpo quando existe uma única definição válida com aquele nome no grupo padrão | O nome e o vínculo com a mesma fonte |
| Delimitadores de tabela | Reconhece fechamentos que pertencem a tabelas abertas por predefinições conhecidas | Separação entre a tabela, as seções e o rodapé |
| Imagem múltipla | Localiza campos como `image1` e `caption1` na predefinição equivalente | Arquivos, legendas, dimensões, links e opções compatíveis |
| Campos de infocaixas | Recupera `VEI` como `IEV` em `Info/Erupção` e `produção` como `produções` numa lista de pelo menos duas produções datadas em `Info/Musical` | Valores, referências e grafias com significado diferente |
| Portais e categorias | Usa uma infocaixa de telescópio e categorias pertinentes como evidência para Astronomia | Portais existentes, escopo temático e chaves de ordenação |
| Títulos com links | Uma menção ao Óscar dentro de **Premiações** permanece um vínculo de contexto | A distinção entre a instituição e a seção dedicada ao assunto |
| Estado do editor | O segundo clique, sem alterações, deixa de mostrar a contagem do primeiro | O rascunho aceito e a opção de desfazer |
| Capturas arquivadas | Compara o original, o modo, o instante e o fragmento de duas capturas Wayback | Datas e destinos originais sem comprovação de equivalência |

A ferramenta mantém os valores concorrentes, as etiquetas cuja fronteira é ambígua e as definições que podem vir de predefinições. Quando o texto muda durante a análise, o editor preserva a versão recém-digitada. Consulte a demonstração para experimentar antes de revisar um artigo.
