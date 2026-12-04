# RevisaWiki 2.5.1

- **Categorias e ordenação.** Preserva a chave efetiva quando duas chamadas da mesma categoria têm chaves diferentes. Protege categorias perto de comentários e marcas de inclusão.
- **Citações e links.** Mantém referências de mesmo nome separadas por um coletor como «{{#tag:references|}}». Num link externo com uma barra vertical literal no endereço, conserva o destino lido pelo MediaWiki.
- **Correções independentes.** Se um fechamento isolado estiver fora de duas referências válidas, o RevisaWiki pode ajustar as aspas dos nomes e corrigir a imagem da página, preservando o fechamento autoral.
- **Sítios oficiais.** Usa o argumento explícito «1=» para um endereço que contém «=» na consulta, preservando o idioma ou rótulo em seu campo. Recupera chamadas com colchetes cruzados quando só existe um destino inequívoco.
- **Infocaixas e texto de exemplo.** Preserva a versão original de uma caixa genérica quando a conversão esconderia uma linha preenchida. Protege exemplos em chamadas de código literal e os valores de identificadores HTML.
- **Rodapé e discussão.** Reconhece aliases de controle de autoridade com a grafia original. Pode reposicionar um esboço colado a uma caixa de navegação quando os dois papéis estão confirmados. Conserva conversas antigas e evita cabeçalhos de avaliação em redirecionamentos ou arquivos.
- **Arquivar referências.** Distingue rascunho sem referências elegíveis, referências já arquivadas e busca incompleta. Aceita URL literal em referência verificável. Pode procurar após a primeira página do Arquivo.pt e confirmar o tipo de PDF com o registro exato do Wayback quando disponível.
