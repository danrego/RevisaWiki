# Importação de infocaixas da Wikipédia em inglês

Ao acionar **Ajustar código**, o RevisaWiki pode trocar uma infocaixa copiada da Wikipédia em inglês pela predefinição correspondente em português. Em uma infocaixa já localizada, ele também pode recuperar campos escritos em inglês ou com traduções literais. Cada correção leva em conta a predefinição em que o campo aparece.

- Uma carreira de futebol reúne as temporadas, equipes e estatísticas nas linhas correspondentes, inclusive quando o total de gols é zero.
- Uma infocaixa de filme distingue uma duração em segundos de outra em minutos.
- Uma citação em uma infocaixa de álbum conserva autoria, URL e condições de acesso quando sua predefinição e seus parâmetros são localizados.
- Uma caixa de biblioteca pode preservar citações abreviadas junto ao dado que elas sustentam.
- Uma infocaixa meteorológica de várias chamadas é convertida em conjunto. Os componentes precisam estar completos e na ordem esperada. As observações entre as chamadas são preservadas.
- Um mapa pode receber as coordenadas nos campos nativos quando a equivalência com os dados de origem foi verificada. A apresentação segue a predefinição portuguesa.
- Uma temporada pode receber um vínculo que a predefinição inglesa gerava automaticamente. A regra exige o título de destino e todos os valores da chamada verificada.
- O endereço de um sítio oficial pode ser extraído de um link quando o rótulo for o próprio domínio, o endereço ou um nome já visível na caixa. A predefinição de destino gera o link.
- Uma citação que mostra a cópia arquivada como link principal pode preservar essa ordem após a conversão. A prova exige que o endereço original, a cópia, a data e a indicação de link inativo sejam compatíveis.
- Uma caixa de formação geológica pode recuperar nomes antigos dos campos de litologia. As conversões verificadas preservam as unidades, os intervalos de idade e a imagem.
- Em uma partida, um artista, um cavalo de corrida ou um santo, algumas formas exigem a correspondência exata com o artigo e seus campos. Assim, só os rótulos ou vínculos gerados e conferidos para aquele caso são acrescentados.
- Um campo ignorado como `ingredientes principais` pode passar a `ingredientes` em `Info/Alimento`. Uma escolha já presente no campo de destino prevalece.

O inventário tem 200 correspondências. A versão 2.5 inclui formas verificadas de conversão para essas famílias. Cada regra atua quando os campos da chamada correspondem ao leitor português. Campos preenchidos sem equivalente, leitores ambíguos, parâmetros concorrentes e estruturas que dependem de dados locais podem impedir a troca. Os ajustes independentes continuam sujeitos às verificações de preservação.

- Uma caixa meteorológica pode manter, na mesma cadeia, as medições de vento e pressão da JMA e do JTWC.
- Uma caixa de animangá pode converter em conjunto cabeçalho, publicações, adaptação e rodapé, sem preencher dados ausentes.
- Uma infocaixa pode recuperar campos preenchidos que a predefinição inglesa já ignora. O destino precisa ter um campo com o mesmo significado.
- Um parâmetro disponível no destino prevalece quando há outro parâmetro concorrente. A regra de reparo preserva o valor informado em qualquer uma das grafias.

A predefinição portuguesa usa seu próprio layout. Há casos em que o tamanho padrão da imagem muda ou algum link interno ainda conserva um título inglês. As formas que perderiam um dado preenchido, um mapa necessário ou uma ligação indispensável ao sentido da caixa ficam pendentes.

- Nas localidades verificadas, a referência geográfica, a posição dos marcadores e as camadas dos mapas são preservadas. As duas imagens estáticas podem aparecer em sequência, conforme o layout da caixa de destino.
- Uma sequência de `Starbox` pode se tornar uma única `Info/Estrela`, com as referências, o referencial celeste e a precisão das coordenadas.
- Nos casos em que a caixa especializada não exibe todos os dados, a regra pode usar uma predefinição portuguesa alternativa com os campos e destinos das ligações verificados.

Com a pré-visualização automática ativa, o RevisaWiki pode converter chamadas sem parâmetros de `Infobox gene` quando reconhece o artigo. A cada ajuste, consulta a revisão pública da Wikipédia em inglês, expande a chamada e prepara uma `Infocaixa` portuguesa. Compara as prévias para conferir os valores exibidos, as imagens, os destinos das ligações e as referências. O texto inserido fica com os valores verificados naquele momento.

## Campos com traduções ou grafias diferentes

O RevisaWiki compara o nome do campo com os parâmetros da infocaixa em que ele aparece. Reconhece diferenças de maiúsculas, acentos, espaços, hífens e sublinhados quando a grafia aponta para um único parâmetro. As traduções alternativas têm vínculos explícitos aos campos conferidos em cada família.

- Em uma infocaixa de filme, `roteiro cinematográfico` pode passar a `roteiro`. `tempo de projeção=46 segundos` em uma caixa importada usa `duração_seg=46`, preservando a unidade.
- O campo `responsável pela produção` pode virar `produção` em filmes e `produtor` em álbuns.
- Em software, o número de uma versão estável e a data da versão de testes seguem para seus campos próprios.
- A infocaixa chinesa distingue os caracteres simplificados da transcrição em Hanyu Pinyin, além de preservar a escrita e os sinais do valor informado.
- Em uma cadeia esportiva, o número da linha e o tipo de dado continuam determinando a coluna. Os ajustes de nomes preservam as estatísticas, incluindo os zeros.

O conversor preserva os dois valores quando uma tradução concorre com um campo já preenchido. As grafias ambíguas e as chamadas que exigem confirmação de origem seguem as proteções da família. As caixas ligadas a um exemplo verificado continuam exigindo o mesmo artigo, os mesmos campos e os mesmos valores. `Infobox gene` usa a consulta descrita acima em chamadas sem parâmetros.

Nas caixas que já usam a predefinição portuguesa, o reparo também pode recuperar a data da população em uma localidade, a resolução angular de um telescópio e o nome da administração de um cemitério. Campos em inglês que já funcionam, como a data de uma eleição e a pressão na caixa da JMA, só mudam quando a forma portuguesa produz a mesma saída. A regra preserva grafias concorrentes e valores cuja notação deixaria a leitura ambígua.

## Campos de infocaixas escritas em português

A própria Wikipédia em português tem infocaixas com nomes de campos diferentes para a mesma função. O **Ajustar código** usa o nome que a predefinição em questão lê e conserva o valor informado.

- Na caixa de escola, `imagem1` pode passar a `imagem` quando contém o nome do ficheiro. Na de Património Mundial, `imagem1` já é aceito. A regra preserva esse parâmetro e os campos de imagens secundárias.
- Na de titular de cargo, `antecessor2` pode passar a `antes2`, conservando o antecessor dos demais mandatos.
- Na de futebolista, `jovemclube` pode passar a `jovemclubes`, conservando a lista de clubes profissionais.
- Na de telemóvel, `câmera_frontal` pode passar a `câmera frontal`, mantendo a câmera traseira e as especificações.
- Na de corpo de água, `extensão_litoral` pode passar a `costa`, com o valor e a unidade que já estavam no código.
- Na de biblioteca, `número de filiais` pode passar a `num_filiais`. Na de estação, `data de encerramento` pode passar a `fechamento`.
- Na de ponte, `atravessa` pode passar a `cruza` e `transporta` a `via`. Assim, o rio atravessado e a estrada que passa pela ponte seguem em campos distintos.
- Na de revista científica, `e-ISSN` pode passar a `eISSN`, conservando o ISSN da edição impressa.
- Na de hospital, `número de camas` pode passar a `leitos`. Na de conector, nomes como `nome_pin4` mantêm o número ao passar a `pino4_nome`.

O reparo exige um destino confirmado para a predefinição e para a função do campo. Quando há dois nomes concorrentes, a regra preserva os dois, inclusive se um deles estiver vazio.

## Redirecionamentos e marcação irregular

Quando uma chamada usa um redirecionamento confirmado na Wikipédia em português, o RevisaWiki pode escrever diretamente o nome da infocaixa de destino. Uma conversão integral já verificada tem prioridade. Por exemplo, a troca de `Infobox Jornal` para `Info/Jornal` conserva os campos, as referências e um comentário junto ao cabeçalho. Uma referência que passa a ocupar outro campo ou outro grupo continua sujeita à verificação de ativação.

O nome de um parâmetro também pode ser corrigido em uma infocaixa isolada quando há marcação quebrada mais adiante no artigo. O RevisaWiki exige que o trecho até a infocaixa esteja estruturalmente completo e preserva a marcação posterior. Em uma caixa que envolve outra, um comentário no cabeçalho é mantido e a chamada interna ainda pode receber o ajuste que já se aplicava a ela.

O catálogo passou a recuperar, por exemplo, `endereço` em `Info/Estação` como `localização`, `perélio` em `Info/Planeta` como `periélio` e `language` em `Info/Revista` como `idioma`. Na infocaixa de órgão do governo, os campos de legenda do logotipo e do selo continuam independentes. Uma caixa importada de automóvel só recupera uma chamada antiga de medidas quando a equivalência de unidades e precisão foi conferida para a chamada completa.

## Wikispecies

O candidato reconhece a caixa `Wikispecies` e a posiciona com as demais caixas de projetos irmãos. A forma inglesa `Wikispecies inline` passa para `Wikispecies-inline` quando o destino está explícito. O destino e o rótulo informado são preservados.

A classificação copiada do Wikispecies pode se tornar uma `Infocaixa` quando o bloco coincide com o trecho publicado na origem e o título identifica o mesmo táxon. As prévias verificam a ordem dos táxons, a autoria, as imagens, as legendas e as ligações. Se as prévias divergirem ou a consulta falhar, o bloco permanece e os outros ajustes seguem normalmente. As consultas são anônimas. As prévias recebem o bloco público e a infocaixa proposta.

## Conversões integrais no candidato

- `Automatic taxobox` → `Automatic taxobox` com localização comprovada de campos e ligações
- `Chembox` → `Info/Química`
- `Infobox academic` → `Info/Biografia`
- `Infobox aircraft occurrence` → `Info/Acidente aéreo`
- `Infobox aircraft` → `Info/Aeronave`
- `Infobox airline` → `Info/Companhia aérea`
- `Infobox airport` → `Info/Aeroporto`
- `Infobox album` → `Info/Álbum`
- `Infobox algorithm` → `Info/Algoritmo`
- `Infobox animanga/Footer` → `Info/Animangá/Rodapé` como parte de uma cadeia verificada
- `Infobox animanga/Header` → `Info/Animangá/Cabeçalho` como parte de uma cadeia verificada
- `Infobox animanga/Print` → `Info/Animangá/Mangá` como parte de uma cadeia verificada
- `Infobox animanga/Video` → `Info/Animangá/Anime` como parte de uma cadeia verificada
- `Infobox artist discography` → `Info/Discografia de artista`
- `Infobox artist` → `Info/Artista`
- `Infobox artwork` → `Info/Obra de arte`
- `Infobox Australian place` → `Info/Lugar australiano`
- `Infobox automobile` → `Info/Automóvel`
- `Infobox award` → `Info/Prémio`
- `Infobox baseball biography` → `Info/Beisebolista`
- `Infobox basketball biography` → `Info/Jogador de basquete`
- `Infobox bilateral relations` → `Info/Relações bilaterais`
- `Infobox body of water` → `Info/Corpo de água`
- `Infobox book` → `Info/Livro`
- `Infobox boxer` → `Info/Boxeador`
- `Infobox bridge` → `Info/Ponte`
- `Infobox building` → `Info/Edifício`
- `Infobox cave` → `Info/Caverna`
- `Infobox cemetery` → `Info/Cemitério`
- `Infobox character` → `Info/Personagem fictícia`
- `Infobox cheese` → `Info/Queijo`
- `Infobox chess biography` → `Info/Enxadrista`
- `Infobox Chinese` → `Info/Chinês`
- `Infobox Christian leader` → `Info/Prelado da Igreja Católica`
- `Infobox church` → `Info/Edifício religioso`
- `Infobox civilian attack` → `Info/Atentado`
- `Infobox comic book title` → `Info/Banda desenhada`
- `Infobox comics character` → `Info/Personagem fictícia`
- `Infobox company` → `Info/Empresa`
- `Infobox computing device` → `Info/Computador`
- `Infobox computing device` → `Info/Console`
- `Infobox connector` → `Info/Conector`
- `Infobox constellation` → `Infocaixa` em formas verificadas com um destino alternativo
- `Infobox constituency` → `Círculo eleitoral`
- `Infobox country at games` → `Info/Portugal nos Jogos Olímpicos`
- `Infobox country` → `Info/País`
- `Infobox court case` → `Info/Caso judicial`
- `Infobox CPU` → `Info/Processador`
- `Infobox criminal` → `Info/Criminoso`
- `Infobox cycling championship` → `Info/Competição esportiva`
- `Infobox cycling race report` → `Prova ciclismo`
- `Infobox cyclist` → `Info/Ciclista`
- `Infobox dam` → `Info/Barragem`
- `Infobox diplomatic mission` → `Info/Missão diplomática`
- `Infobox drink` → `Info/Bebida`
- `Infobox drug` → `Infocaixa` em formas verificadas com um destino alternativo
- `Infobox earthquake` → `Info/Sismo`
- `Infobox election` → `Info/Eleição2`
- `Infobox enzyme` → `Info/Enzima`
- `Infobox eruption` → `Info/Erupção`
- `Infobox ethnic group` → `Info/Grupo étnico`
- `Infobox event` → `Info/Aluvião`
- `Infobox event` → `Info/Evento único`
- `Infobox fictional location` → `Info/Lugar fictício`
- `Infobox file format` → `Info/Formato de ficheiro`
- `Infobox film` → `Info/Filme`
- `Infobox food` → `Info/Alimento`
- `Infobox football biography` → `Info/Futebolista`
- `Infobox football club season` → `Info/Futebol/temporada`
- `Infobox football club` → `Info/Clube de futebol`
- `Infobox football league season` → `Info/Campeonato de futebol`
- `Infobox football league` → `Info/Torneio de Futebol`
- `Infobox football match` → `Info/Partida de futebol`
- `Infobox football tournament season` → `Info/Campeonato de futebol`
- `Infobox football tournament` → `Info/Torneio de Futebol`
- `Infobox French commune` → `Info/Assentamento` em formas verificadas com um destino alternativo
- `Infobox galaxy` → `Info/Galáxia`
- `Infobox German place` → `Info/Assentamento` em formas verificadas com um destino alternativo
- `Infobox gene` → `Infocaixa` com consulta e conferência das prévias no momento do ajuste
- `Infobox glacier` → `Info/Glaciar`
- `Infobox golfer` → `Info/Golfista`
- `Infobox government agency` → `Info/Agência do governo`
- `Infobox Grand Prix race report` → `Info/Corrida automobilística`
- `Infobox Grand Slam tournaments` → `Infocaixa` em formas verificadas com um destino alternativo
- `Infobox gridiron football biography` → `Info/JogadorNFLAtivo`
- `Infobox gymnast` → `Info/esporte/atleta`
- `Infobox handball biography` → `Info/Andebol/Jogador`
- `Infobox historic site` → `Info/Edifício`
- `Infobox holiday` → `Info/Efeméride`
- `Infobox hospital` → `Info/Hospital`
- `Infobox ice hockey biography` → `Info/Jogador de Hóquei no Gelo`
- `Infobox international football competition` → `Info/Campeonato de futebol`
- `Infobox islands` → `Info/Ilha`
- `Infobox Italian comune` → `Info/Assentamento/Itália` em formas verificadas com um destino alternativo
- `Infobox journal` → `Info/Revista científica`
- `Infobox language` → `Info/Língua`
- `Infobox legislative election` → `Info/Eleição parlamentar`
- `Infobox legislature` → `Info/Parlamento`
- `Infobox library` → `Info/Biblioteca`
- `Infobox lighthouse` → `Info/Farol`
- `Infobox locomotive` → `Info/Locomotiva`
- `Infobox magazine` → `Info/Revista`
- `Infobox martial artist` → `Info/Artista marcial`
- `Infobox medical condition` → `Info/Patologia`
- `Infobox military conflict` → `Info/Conflito militar`
- `Infobox military installation` → `Info/Instalação militar`
- `Infobox military person` → `Info/Militar`
- `Infobox military unit` → `Info/Unidade militar`
- `Infobox mobile phone` → `Info/Telemóvel`
- `Infobox mountain pass` → `Info/Passo de montanha`
- `Infobox mountain` → `Info/Montanha`
- `Infobox museum` → `Info/Museu`
- `Infobox musical artist` → `Info/Música/artista`
- `Infobox musical` → `Info/Musical`
- `Infobox name` → `Info/Nome`
- `Infobox newspaper` → `Info/Jornal`
- `Infobox noble` → `Info/Nobre`
- `Infobox NRHP` → `Info/NRHP`
- `Infobox observatory` → `Info/Observatório`
- `Infobox officeholder` → `Info/Titular de cargo`
- `Infobox official post` → `Info/Cargo político`
- `Infobox Olympic event` → `Info/Evento Olímpico`
- `Infobox Olympic games` → `Info/Evento multiesportivo`
- `Infobox organization` → `Info/Organização`
- `Infobox OS` → `Info/SO`
- `Infobox park` → `Info/Parque`
- `Infobox particle` → `Info/Partícula`
- `Infobox person` → `Info/Biografia`
- `Infobox physical quantity` → `Info/Grandeza física`
- `Infobox planet` → `Info/Planeta` em formas verificadas com um destino alternativo
- `Infobox play` → `Info/Peça de teatro`
- `Infobox podcast` → `Info/Podcast`
- `Infobox political party` → `Info/Partido político`
- `Infobox professional wrestler` → `Info/Lutador de wrestling profissional`
- `Infobox programming language` → `Info/Linguagem de programação`
- `Infobox protected area` → `Info/Área protegida`
- `Infobox public transit` → `Info/Transporte público`
- `Infobox racehorse` → `Info/Cavalo nomeado`
- `Infobox racing driver` → `Info/Piloto de automóvel`
- `Infobox radio show` → `Info/Programa de rádio`
- `Infobox radio station` → `Info/Emissora de rádio`
- `Infobox rail line` → `Info/Ferrovia`
- `Infobox record label` → `Info/Selo`
- `Infobox recurring event` → `Info/Evento`
- `Infobox religion` → `Info/Denominações cristãs`
- `Infobox religion` → `Info/Religião`
- `Infobox religious biography` → `Info/Biografia`
- `Infobox religious building` → `Info/Edifício religioso`
- `Infobox river` → `Info/Rio`
- `Infobox road` → `Info/Estrada`
- `Infobox rockunit` → `Info/Unidade geológica`
- `Infobox royalty` → `Info/Nobre`
- `Infobox rugby biography` → `Info/Jogador de rugby`
- `Infobox Rugby World Cup` → `Info/Competição esportiva` em formas verificadas com um destino alternativo
- `Infobox saint` → `Info/Santo`
- `Infobox school` → `Info/Escola`
- `Infobox scientist` → `Info/Biografia`
- `Infobox settlement` → `Info/Assentamento`
- `Infobox ship` → `Info/Navio`
- `Infobox software` → `Info/Software`
- `Infobox song` → `Info/Canção`
- `Infobox spaceflight` → `Info/Nave espacial`
- `Infobox sports competition event` → `Info/Competição esportiva`
- `Infobox sports league` → `Info/Liga esportiva`
- `Infobox sports season` → `Infobox temporada esportiva`
- `Infobox sportsperson` → `Info/esporte/atleta`
- `Infobox station` → `Info/Estação`
- `Infobox swimmer` → `Info/Nadador`
- `Infobox telescope` → `Info/Telescópio`
- `Infobox television channel` → `Info/Emissora de televisão`
- `Infobox television episode` → `Info/Episódio de série`
- `Infobox television season` → `Info/Temporada de série`
- `Infobox television` → `Info/Televisão`
- `Infobox tennis biography` → `Info/Tenista`
- `Infobox tennis tournament year` → `Info/Edição de Grand Slam de tênis`
- `Infobox tournament season` → `Info/Competição esportiva`
- `Infobox train` → `Info/Trem`
- `Infobox tunnel` → `Info/Túnel`
- `Infobox Turkey place` → `Info/Assentamento/Turquia`
- `Infobox UK legislation` → `Info/Legislação`
- `Infobox UK place` → `Info/Cidade do Reino Unido`
- `Infobox UNESCO World Heritage Site` → `Info/Património Mundial`
- `Infobox unit` → `Info/Unidade`
- `Infobox university` → `Info/Universidade`
- `Infobox US Supreme Court case` → `Caso da Suprema Corte dos EUA`
- `Infobox venue` → `Info/Edifício`
- `Infobox venue` → `Info/Local de encontro`
- `Infobox video game` → `Info/Jogo eletrônico`
- `Infobox volleyball biography` → `Info/Voleibol/Jogador`
- `Infobox waterfall` → `Info/Cachoeira`
- `Infobox weapon` → `Info/Arma`
- `Infobox weather event/Effects` → `Info/Evento meteorológico/Efeitos` como parte de uma cadeia verificada
- `Infobox weather event/Footer` → `Info/Evento meteorológico/Rodapé` como parte de uma cadeia verificada
- `Infobox weather event/JMA` → `Info/Evento meteorológico/JMA` como parte de uma cadeia verificada
- `Infobox weather event/JTWC` → `Info/Evento meteorológico/JTWC` como parte de uma cadeia verificada
- `Infobox weather event/NWS` → `Info/Evento meteorológico/NWS` como parte de uma cadeia verificada
- `Infobox weather event/SSHWS` → `Info/Evento meteorológico/SSHWS` como parte de uma cadeia verificada
- `Infobox weather event` → `Info/Evento meteorológico` como parte de uma cadeia verificada
- `Infobox website` → `Info/Sítio`
- `Infobox wildfire` → `Info/Incêndio florestal`
- `Infobox writer` → `Info/Biografia`
- `Infobox writing system` → `Info/Sistema de escrita`
- `Speciesbox` → `Speciesbox` com localização comprovada de campos e ligações
- `Starbox astrometry` → `Info/Estrela` como parte de uma cadeia verificada
- `Starbox begin` → `Info/Estrela` como parte de uma cadeia verificada
- `Starbox catalog` → `Info/Estrela` como parte de uma cadeia verificada
- `Starbox character` → `Info/Estrela` como parte de uma cadeia verificada
- `Starbox end` → `Info/Estrela` como parte de uma cadeia verificada
- `Starbox observe` → `Info/Estrela` como parte de uma cadeia verificada

## Reproduzir a compilação e os testes

O candidato é gerado a partir dos arquivos congelados da 2.4.3. O manifesto vincula o código e o catálogo usados nos dois formatos do pacote local.

```sh
node scripts/build_whole_infobox_candidate.cjs /tmp/revisawiki-infocaixas
node tests/whole_infobox/adjustment.cjs /tmp/revisawiki-infocaixas
node tests/whole_infobox/adjustment.cjs /tmp/revisawiki-infocaixas complete
node tests/whole_infobox/local-repairs.cjs /tmp/revisawiki-infocaixas
node tests/whole_infobox/contextual.cjs /tmp/revisawiki-infocaixas
node tests/whole_infobox/live-gene.cjs
node tests/whole_infobox/live-import.cjs
node tests/whole_infobox/live-parity.cjs
node tests/whole_infobox/wikispecies.cjs /tmp/revisawiki-infocaixas
node tests/whole_infobox/live-species.cjs
node tests/whole_infobox/series.cjs /tmp/revisawiki-infocaixas complete
node tests/whole_infobox/compound.cjs
node tests/whole_infobox/compound-runtime.cjs /tmp/revisawiki-infocaixas/RevisaWiki_v2_4_3.js
```

O teste `tests/whole_infobox/parameter-variants.cjs` aceita o inventário local, o pacote anterior e as chamadas guardadas para conferir a ampliação em cada família. O teste `tests/whole_infobox/native-parameter-witnesses.cjs` compara cada reparo com uma chamada canônica guardada e verifica também a preservação de campos conflitantes. As duas distribuições executam as mesmas regras. O manifesto identifica o código e o catálogo usados no teste. As prévias das predefinições foram feitas sem salvar na Wikipédia.
