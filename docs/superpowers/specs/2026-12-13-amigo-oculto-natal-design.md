# Amigo oculto de Natal — desenho

## Objetivo

Criar uma página estática compatível com GitHub Pages para revelar o resultado do amigo oculto de 12 participantes. Cada participante recebe um link individual cujo endereço não contém o nome sorteado. Depois do clique, a página revela o nome junto de uma animação divertida de Papai Noel extraída do vídeo fornecido pelo usuário.

## Abordagem

A solução usa uma única página estática, hospedada no GitHub Pages, com um código aleatório por participante. A página associa cada código ao resultado correspondente. Não será necessário servidor nem banco de dados.

Como o GitHub Pages entrega arquivos estáticos, alguém que inspecione o código do site poderá descobrir a associação entre os códigos e os resultados. Esta limitação foi apresentada e aceita para este sorteio. Os telefones e os links pré-preenchidos do WhatsApp ficam em um arquivo local fora da pasta publicada.

## Experiência

- Um link individual abre a página em uma cena natalina responsiva, sem mostrar o nome sorteado.
- Antes do clique, a página mostra a cena e um botão acessível com o texto “Revelar meu amigo oculto”; o nome e o vídeo ficam ocultos.
- Ao clicar, o vídeo recortado toca sem áudio ao lado do nome sorteado, que aparece em destaque com uma animação curta de confete. A máscara remove o fundo claro conectado ao painel e preserva as áreas brancas delimitadas pelo contorno do desenho.
- O clipe de 6,18 segundos não tem áudio. A página respeita a preferência do sistema por movimento reduzido, usando um quadro estático do Papai Noel quando o sistema pede menos movimento.
- Um código ausente ou inválido mostra uma mensagem amigável sem revelar nenhum resultado.

## Sorteio e links

- Os 12 participantes formam uma permutação: cada pessoa tira exatamente uma pessoa e cada nome aparece uma vez.
- A lista atualizada inclui Janete (mãe da Gisele) e usa os nomes “Vitor” e “Vitor 🇺🇸” para distinguir os dois participantes chamados Vitor.
- Ninguém tira a si próprio. Não há outras restrições de pares.
- Cada link contém um código aleatório opaco, sem nome ou telefone. O código é único para cada participante.
- A página mantém o mesmo resultado se o link for aberto novamente; não há estado de uso único em uma hospedagem estática.
- Para cada participante, será preparada uma URL wa.me que abre a conversa com uma mensagem pré-preenchida contendo o link individual. O usuário revisa e envia cada mensagem manualmente; nada será enviado automaticamente.
- Os números serão formatados em dígitos internacionais para o WhatsApp. O número dos EUA será usado com o código de país 1, e os números brasileiros com 55.

## Organização e publicação

- Os arquivos públicos da experiência ficarão na pasta site/, destinada à publicação pelo GitHub Pages. O recorte animado transparente e seu quadro estático ficarão em site/assets/; o vídeo original em docs/assets/ não será alterado.
- A associação entre códigos e resultados será necessária no JavaScript público e, portanto, poderá ser inspecionada.
- O arquivo local com telefones e links de WhatsApp ficará fora de site/ e será excluído do controle de versão. Ele não será publicado.
- A publicação final depende de um repositório GitHub e da ativação do GitHub Pages. Se não houver repositório conectado ou autenticação disponível, serão entregues os arquivos e instruções de publicação.

## Critérios de conclusão

1. Existem 12 códigos distintos e 12 links de revelação, sem nomes visíveis nos endereços.
2. O sorteio não contém auto-sorteio e usa cada participante uma única vez.
3. A página revela um único resultado depois do clique e trata códigos inválidos com clareza.
4. A página funciona em celular e computador, permite interação por teclado e reduz animações conforme a preferência do sistema.
5. O Papai Noel é recortado do vídeo fornecido, o fundo claro conectado desaparece, as partes brancas do desenho permanecem visíveis e o quadro estático é usado para movimento reduzido.
6. Há 12 links de WhatsApp, um por participante, com o link secreto correto pré-preenchido e nenhum telefone incluído nos arquivos publicados.
7. Nenhuma mensagem é enviada sem ação manual do usuário.
