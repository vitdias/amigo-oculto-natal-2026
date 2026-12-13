# Amigo oculto de Natal — desenho

## Objetivo

Criar uma página estática compatível com GitHub Pages para revelar o resultado do amigo oculto de 11 participantes. Cada participante recebe um link individual cujo endereço não contém o nome sorteado. A página mostra o resultado somente depois de um clique e apresenta uma animação divertida com tema de Natal.

## Abordagem

A solução usa uma única página estática, hospedada no GitHub Pages, com um código aleatório por participante. A página associa cada código ao resultado correspondente. Não será necessário servidor nem banco de dados.

Como o GitHub Pages entrega arquivos estáticos, alguém que inspecione o código do site poderá descobrir a associação entre os códigos e os resultados. Esta limitação foi apresentada e aceita para este sorteio. Os telefones e os links pré-preenchidos do WhatsApp ficam em um arquivo local fora da pasta publicada.

## Experiência

- Um link individual abre a página em uma cena natalina responsiva, sem mostrar o nome sorteado.
- A cena mostra uma figura cômica de Natal, neve leve e um botão acessível com o texto “Revelar meu amigo oculto”.
- Ao clicar, um presente se abre e o nome sorteado aparece em destaque com uma animação curta de confete.
- A animação não usa som. A página respeita a preferência do sistema por movimento reduzido.
- Um código ausente ou inválido mostra uma mensagem amigável sem revelar nenhum resultado.

## Sorteio e links

- Os 11 participantes formam uma permutação: cada pessoa tira exatamente uma pessoa e cada nome aparece uma vez.
- Ninguém tira a si próprio. Não há outras restrições de pares.
- Cada link contém um código aleatório opaco, sem nome ou telefone. O código é único para cada participante.
- A página mantém o mesmo resultado se o link for aberto novamente; não há estado de uso único em uma hospedagem estática.
- Para cada participante, será preparada uma URL `wa.me` que abre a conversa com uma mensagem pré-preenchida contendo o link individual. O usuário revisa e envia cada mensagem manualmente; nada será enviado automaticamente.
- Os números serão formatados em dígitos internacionais para o WhatsApp. O número dos EUA será usado com o código de país `1`, e os números brasileiros com `55`.

## Organização e publicação

- Os arquivos públicos da experiência ficarão na pasta `site/`, destinada à publicação pelo GitHub Pages.
- A associação entre códigos e resultados será necessária no JavaScript público e, portanto, poderá ser inspecionada.
- O arquivo local com telefones e links de WhatsApp ficará fora de `site/` e será excluído do controle de versão. Ele não será publicado.
- A publicação final depende de um repositório GitHub e da ativação do GitHub Pages. Se não houver repositório conectado ou autenticação disponível, serão entregues os arquivos e instruções de publicação.

## Critérios de conclusão

1. Existem 11 códigos distintos e 11 links de revelação, sem nomes visíveis nos endereços.
2. O sorteio não contém auto-sorteio e usa cada participante uma única vez.
3. A página revela um único resultado depois do clique e trata códigos inválidos com clareza.
4. A página funciona em celular e computador, permite interação por teclado e reduz animações conforme a preferência do sistema.
5. Há 11 links de WhatsApp, um por participante, com o link secreto correto pré-preenchido e nenhum telefone incluído nos arquivos publicados.
6. Nenhuma mensagem é enviada sem ação manual do usuário.
