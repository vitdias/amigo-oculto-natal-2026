# Amigo oculto de Natal 2026

Página pública: [https://vitdias.github.io/amigo-oculto-natal-2026/](https://vitdias.github.io/amigo-oculto-natal-2026/)

## Como funciona

Cada participante recebe um link com um código individual. Ao abrir a página e tocar em **Revelar meu amigo oculto**, a pessoa vê seu resultado. O sorteio foi definido para manter os mesmos pares ao reabrir o link.

O site é estático: a associação entre os códigos e os nomes sorteados fica no JavaScript entregue ao navegador. Portanto, qualquer pessoa que inspecione o código-fonte público pode descobrir o mapa do sorteio. Os telefones e links de WhatsApp ficam fora da pasta publicada.

## Publicação

O GitHub Actions publica o conteúdo de `site/` no GitHub Pages quando há um push para `master`. O workflow também pode ser iniciado manualmente em **Actions → Deploy to GitHub Pages → Run workflow**. Ele configura Pages, envia somente `site/` como artefato e faz o deploy no ambiente `github-pages`; a URL publicada é reportada pela execução.

O repositório deve estar configurado para usar GitHub Actions como origem do GitHub Pages.

## Handout local

`links-whatsapp.html` contém os números e os links individuais pré-preenchidos. Ele é ignorado pelo Git e não deve ser publicado. Cada botão apenas abre a conversa; é necessário conferir e enviar a mensagem manualmente.
