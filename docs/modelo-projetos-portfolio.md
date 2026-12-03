# Modelo do Blackline para os próximos projetos do portfólio

O Blackline é a referência visual para os próximos quatro projetos da Cypher Sistemas, cada um de um ramo diferente. Cada apresentação entra abaixo do Blackline, na ordem de cadastro, com a mesma estrutura, proporções, tipografia, posições, botões e controles em desktop e mobile. Para cada novo site, entram o nome, os textos, o endereço publicado, as imagens e os vídeos correspondentes.

## Estrutura de cada apresentação

1. **Categoria e frase** acima do nome. O Blackline usa “Landing Page” em azul claro, seguido de um traço e do texto em cinza. A linha usa fonte Rubik de 17 px e entrelinha de 1,4.
2. **Nome do projeto** com fonte de 20 a 28 px, conforme a largura da tela, e peso 500. No desktop, **Solicite seu orçamento** fica ao lado do nome e **Acessar site** no extremo direito. Em telas de até 680 px, os dois ficam na mesma linha abaixo do nome, com orçamento à esquerda e acesso ao site à direita.
3. **Carrossel de imagens** com mockups de monitor e celular. A barra tem uma seta antes dos indicadores, outra depois e o controle de pausa à direita. As setas têm área clicável de 44 × 44 px, com ícones de 19 px.
4. **Demonstrações em vídeo**, primeiro Desktop e depois Mobile. Cada vídeo tem capa, reprodução e pausa, botão de reinício e barra de progresso.

O botão de orçamento reaproveita o azul `#2463ff` e o ícone verde do WhatsApp. O texto tem 15 px, ou 14 px até 370 px de tela, com altura de 44 px no desktop e 48 px no mobile. **Acessar site** abre o endereço do projeto em nova aba. O texto tem 18 px, ou 17 px até 520 px de tela, e a área clicável tem 44 px de altura. [Estilos da apresentação](../src/styles.css) · [Componente da apresentação](../src/project-presentation.js)

## Layout e medidas

| Condição | Disposição |
| --- | --- |
| Desktop a partir de 901 px, com ponteiro preciso e suporte a hover | Carrossel à esquerda e painel de vídeos à direita, com colunas de 58% e 42% do espaço após descontar o vão de 14 px. A apresentação de mídias tem largura máxima de 1.296 px. Os dois vídeos ficam lado a lado. |
| De 681 a 900 px | Carrossel acima do painel de vídeos. O monitor e o celular continuam lado a lado na imagem. Os vídeos também ficam lado a lado. |
| Mobile até 680 px | Carrossel acima do painel de vídeos. Dentro de cada imagem, o monitor fica acima e o celular centralizado abaixo. Os vídeos ficam empilhados, com o Desktop ocupando a largura útil do painel e o Mobile centralizado. |

O painel de vídeos usa 8 px de padding no desktop e no mobile. O espaço entre vídeos é de 8 px no desktop e 14 px no mobile. A largura do vídeo Mobile no desktop varia de 108 a 166 px conforme a largura da apresentação. No mobile, ele ocupa 74% da largura útil do painel, com máximo de 288 px. O espaço entre apresentações é de 38 px, passando a 30 px até 520 px de tela. [Regras responsivas](../src/styles.css)

As medidas abaixo são em pixels CSS e estão arredondadas. O quadro do carrossel corresponde à área da imagem, acima dos controles. Os quadros dos vídeos excluem rótulos e controles.

| Tela | Apresentação de mídias, largura | Quadro do carrossel | Vídeo Desktop | Vídeo Mobile |
| --- | ---: | ---: | ---: | ---: |
| 1024 × 768 | 984 | 561 × 314 | 254 × 143 | 128 × 276 |
| 1440 × 900 | 1296 | 742 × 397 | 346 × 195 | 166 × 359 |
| 1920 × 1080 | 1296 | 742 × 397 | 346 × 195 | 166 × 359 |
| 820 × 1180 | 776 | 774 × 435 | 544 × 306 | 195 × 422 |
| 320 × 780 | 316 | 314 × 504 | 298 × 168 | 221 × 477 |
| 390 × 844 | 378 | 376 × 598 | 360 × 203 | 266 × 576 |
| 430 × 932 | 418 | 416 × 659 | 400 × 225 | 288 × 623 |

Em 1440 × 900, o monitor do carrossel ocupa cerca de 544 × 353 px e o celular, 170 × 350 px. Em 390 × 844, eles ocupam cerca de 358 × 233 px e 158 × 326 px, respectivamente. A comparação entre projetos deve usar a mesma largura de tela e o mesmo tipo de ponteiro.

## Arquivos de cada projeto

Crie uma pasta na raiz seguindo o padrão de nomes do [Blackline](../portfolio-blackline). Use nomes em minúsculas, com hífen e sem acentos. Substitua `novo-projeto` pelo identificador do site.

```text
portfolio-novo-projeto/
  showcases/
    novo-projeto-showcase-01.webp
    ...
    novo-projeto-showcase-08.webp
  capas/
    novo-projeto-desktop-hero.webp
    novo-projeto-mobile-hero.webp
  videos/
    novo-projeto-desktop.mp4
    novo-projeto-mobile.mp4
```

| Arquivo | Formato e dimensões | Conteúdo |
| --- | --- | --- |
| Imagens do carrossel | WebP com transparência, 1600 × 900 | Oito composições. Cada uma reúne as capturas desktop e mobile da mesma seção do novo site. |
| Capa Desktop | WebP, 1280 × 720 | Prévia horizontal do vídeo desktop. |
| Capa Mobile | WebP, 780 × 1688 | Prévia vertical do vídeo mobile. |
| Vídeo Desktop | MP4, 1920 × 1080, 16:9 | Gravação do site no computador. |
| Vídeo Mobile | MP4, 780 × 1688, vertical | Gravação do site no celular. |

O Blackline também guarda as capturas e os mockups de origem em `screenshots/desktop`, `screenshots/mobile` e `mockups`. Os arquivos publicados na apresentação são os de `showcases`, `capas` e `videos`.

### Enquadramento das imagens

Use as molduras do Blackline como gabarito e substitua o conteúdo das duas telas. Em cada WebP de 1600 × 900, preserve o monitor à esquerda, o celular à direita e a área transparente entre os dois. O CSS usa o corte em **x = 1200** para separar os aparelhos e reorganizá-los no mobile.

| Área na imagem original | Posição aproximada do contorno | Dimensões aproximadas |
| --- | --- | --- |
| Monitor | x de 70 a 1166, y de 104 a 816 | 1096 × 712 px |
| Celular | x de 1228 a 1520, y de 214 a 816 | 292 × 602 px |

Repita esse enquadramento nas oito imagens. A sequência do Blackline é **Hero → Serviços → Resultados → Estúdio → Galeria → Perguntas frequentes → Contato → Rodapé**. Para os próximos sites, associe cada indicador à seção mostrada e mantenha oito posições para reproduzir a mesma barra do carrossel. [Imagens de referência](../portfolio-blackline/showcases) · [Recorte e posicionamento no CSS](../src/styles.css)

## Cadastro dos próximos projetos

Adicione um objeto por site ao final de `projectPresentations` em [`src/config.js`](../src/config.js), depois do Blackline e dos projetos que já estiverem cadastrados. O componente renderiza essa lista na seção **Projetos**, antes da grade de estudos demonstrativos, que é alimentada pelo array `projects`. [Ordem das seções](../index.html) · [Chamada do componente](../src/main.js)

Use `showcaseLayout: "monitor-phone"` para reaproveitar o enquadramento do Blackline. Os campos `width` e `height` abaixo descrevem as dimensões de origem. Nas entradas de vídeo, eles também definem a proporção do player. Mantenha os rótulos **Desktop** e **Mobile** e apresente os vídeos nessa ordem.

```js
{
  name: "Nome do projeto — Ramo",
  category: "Landing Page",
  categoryDescription: "uma página personalizada para destacar seu negócio, conquistar a confiança do público e gerar mais contatos, orçamentos e vendas.",
  url: "https://exemplo.com.br",
  linkLabel: "Acessar site",
  budgetLinkLabel: "Solicite seu orçamento",
  showcaseLayout: "monitor-phone",
  showcases: [
    ["01", "Início"],
    ["02", "Nome da seção 2"],
    ["03", "Nome da seção 3"],
    ["04", "Nome da seção 4"],
    ["05", "Nome da seção 5"],
    ["06", "Nome da seção 6"],
    ["07", "Nome da seção 7"],
    ["08", "Rodapé"],
  ].map(([number, label]) => ({
    label,
    src: `./portfolio-novo-projeto/showcases/novo-projeto-showcase-${number}.webp`,
    width: 1600,
    height: 900,
  })),
  videos: [
    {
      device: "desktop",
      label: "Desktop",
      poster: "./portfolio-novo-projeto/capas/novo-projeto-desktop-hero.webp",
      src: "./portfolio-novo-projeto/videos/novo-projeto-desktop.mp4",
      width: 1920,
      height: 1080,
    },
    {
      device: "mobile",
      label: "Mobile",
      poster: "./portfolio-novo-projeto/capas/novo-projeto-mobile-hero.webp",
      src: "./portfolio-novo-projeto/videos/novo-projeto-mobile.mp4",
      width: 780,
      height: 1688,
    },
  ],
},
```

Cada projeto usa a mesma configuração de orçamento da Cypher em `siteConfig`. Enquanto `whatsappNumber` estiver vazio, o clique mostra o aviso de indisponibilidade. [Configuração global](../src/config.js) · [Comportamento do botão](../src/main.js)

## Conferência depois de cadastrar

- Compare com o Blackline a 1440 × 900 e 390 × 844. Verifique a posição dos botões, o enquadramento, a proporção dos vídeos e os controles. Em 320 px, confira a quebra do título e se as duas setas permanecem acessíveis.
- Percorra as oito imagens nas duas direções. O carrossel dá a volta na sequência, mantém cerca de 3 segundos de leitura por foto e usa uma transição de 600 ms na reprodução automática. Usar uma seta mantém o estado de reprodução. Selecionar um indicador pausa a rotação. Com movimento reduzido, a navegação manual continua disponível.
- Abra os dois vídeos e confira reprodução, pausa, reinício e mudança de posição na barra. Os arquivos de vídeo são solicitados ao pressionar o botão de reprodução.
- Confirme a ordem dos projetos, os links publicados e o botão de orçamento. Compare a composição com o Blackline usando a mesma largura de tela. [Instruções para abrir o site localmente](../README.md#executar-localmente)

## Pedido para a próxima implementação

> Use o guia `docs/modelo-projetos-portfolio.md` e o Blackline como modelo. Adicione **[nome do novo projeto]**, do ramo **[ramo]**, ao final de `projectPresentations`, com o endereço **[URL]** e a mídia que anexei. Reaproveite o mesmo componente, tipografia, dimensões, botões, carrossel e players no desktop e no mobile.
