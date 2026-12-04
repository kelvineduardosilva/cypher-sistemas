export const siteConfig = {
  whatsappNumber: "",
  whatsappMessage:
    "Olá! Conheci a Cypher Sistemas pelo site e gostaria de solicitar um orçamento para desenvolver um site.",
  instagramUrl: "",
};

const blacklineAssets = "./portfolio-blackline";
const brasaAssets = "./portfolio-brasa";
const formaAssets = "./portfolio-forma";
const allureAssets = "./portfolio-allure";

export const projectPresentations = [
  {
    name: "Blackline — Estética Automotiva",
    category: "Landing Page",
    categoryDescription: "uma página personalizada para destacar seu negócio, conquistar a confiança do público e gerar mais contatos, orçamentos e vendas.",
    url: "https://landing-page-blackline.onrender.com",
    linkLabel: "Acessar site",
    budgetLinkLabel: "Solicite seu orçamento",
    showcaseLayout: "monitor-phone",
    showcases: [
      ["01", "Hero"],
      ["02", "Serviços"],
      ["03", "Resultados"],
      ["04", "Estúdio"],
      ["05", "Galeria"],
      ["06", "Perguntas frequentes"],
      ["07", "Contato"],
      ["08", "Rodapé"],
    ].map(([number, label]) => ({
      label,
      src: `${blacklineAssets}/showcases/blackline-showcase-${number}.webp`,
      width: 1600,
      height: 900,
    })),
    videos: [
      {
        device: "desktop",
        label: "Desktop",
        poster: `${blacklineAssets}/capas/blackline-desktop-hero.webp`,
        src: `${blacklineAssets}/videos/blackline-desktop.mp4`,
        width: 1920,
        height: 1080,
      },
      {
        device: "mobile",
        label: "Mobile",
        poster: `${blacklineAssets}/capas/blackline-mobile-hero.webp`,
        src: `${blacklineAssets}/videos/blackline-mobile.mp4`,
        width: 780,
        height: 1688,
      },
    ],
  },
  {
    name: "Brasa Steak — Restaurante e Delivery",
    category: "Cardápio Digital",
    categoryDescription: "um site de pedidos com personalização de pratos, pagamento online e acompanhamento da entrega.",
    url: "https://brasa-steak.onrender.com/",
    linkLabel: "Acessar site",
    budgetLinkLabel: "Solicite seu orçamento",
    showcaseLayout: "monitor-phone",
    showcases: [
      ["01", "Início"],
      ["02", "Destaques do cardápio"],
      ["03", "Cardápio digital"],
      ["04", "Personalização do pedido"],
      ["05", "Carrinho"],
      ["06", "Revisão do pedido"],
      ["07", "Acompanhamento do pedido"],
      ["08", "Rodapé"],
    ].map(([number, label]) => ({
      label,
      src: `${brasaAssets}/showcases/brasa-steak-showcase-${number}.webp`,
      width: 1600,
      height: 900,
    })),
    videos: [
      {
        device: "desktop",
        label: "Desktop",
        poster: `${brasaAssets}/capas/brasa-steak-desktop-hero.webp`,
        src: `${brasaAssets}/videos/brasa-steak-desktop.mp4`,
        width: 1920,
        height: 1080,
      },
      {
        device: "mobile",
        label: "Mobile",
        poster: `${brasaAssets}/capas/brasa-steak-mobile-hero.webp`,
        src: `${brasaAssets}/videos/brasa-steak-mobile-780x1688.mp4`,
        width: 780,
        height: 1688,
      },
    ],
  },
  {
    name: "FORMA. — Moda e Vestuário",
    category: "Loja Virtual",
    categoryDescription: "uma vitrine de moda com coleções editoriais, filtros de catálogo e uma jornada de compra da escolha do tamanho ao checkout.",
    url: "https://forma-wear.onrender.com",
    linkLabel: "Acessar site",
    budgetLinkLabel: "Solicite seu orçamento",
    showcaseLayout: "monitor-phone",
    showcases: [
      ["01", "Início"],
      ["02", "Categorias"],
      ["03", "Novidades"],
      ["04", "Editorial"],
      ["05", "Coleções editoriais"],
      ["06", "Mais vendidos"],
      ["07", "Coleções e benefícios"],
      ["08", "Rodapé"],
    ].map(([number, label]) => ({
      label,
      src: `${formaAssets}/showcases/forma-showcase-${number}.webp`,
      width: 1600,
      height: 900,
    })),
    videos: [
      {
        device: "desktop",
        label: "Desktop",
        poster: `${formaAssets}/capas/forma-desktop-hero.webp`,
        src: `${formaAssets}/videos/forma-desktop.mp4`,
        width: 1920,
        height: 1080,
      },
      {
        device: "mobile",
        label: "Mobile",
        poster: `${formaAssets}/capas/forma-mobile-hero.webp`,
        src: `${formaAssets}/videos/forma-mobile.mp4`,
        width: 780,
        height: 1688,
      },
    ],
  },
  {
    name: "Allure Beauty Studio — Beleza e Estética",
    category: "Site Institucional",
    categoryDescription: "apresente sua empresa, mostre seus serviços e explique como funciona o atendimento para despertar o interesse do público e gerar mais vendas.",
    url: "https://allure-beauty.onrender.com/",
    linkLabel: "Acessar site",
    budgetLinkLabel: "Solicite seu orçamento",
    showcaseLayout: "monitor-phone",
    showcases: [
      ["01", "Início"],
      ["02", "Sobre"],
      ["03", "Serviços"],
      ["04", "Espaço"],
      ["05", "Especialistas"],
      ["06", "Depoimentos"],
      ["07", "Contato"],
      ["08", "Rodapé"],
    ].map(([number, label]) => ({
      label,
      src: `${allureAssets}/showcases/allure-showcase-${number}.webp`,
      width: 1600,
      height: 900,
    })),
    videos: [
      {
        device: "desktop",
        label: "Desktop",
        poster: `${allureAssets}/capas/allure-desktop-hero.webp`,
        src: `${allureAssets}/videos/allure-desktop.mp4`,
        width: 1920,
        height: 1080,
      },
      {
        device: "mobile",
        label: "Mobile",
        poster: `${allureAssets}/capas/allure-mobile-hero.webp`,
        src: `${allureAssets}/videos/allure-mobile.mp4`,
        width: 780,
        height: 1688,
      },
    ],
  },
];

export const projects = [
  {
    number: "01",
    name: "Moda em movimento",
    category: "E-commerce",
    description:
      "Uma loja virtual de moda com linguagem editorial, categorias bem organizadas e uma experiência de compra simples.",
    visual: "fashion",
    tag: "Moda · Loja virtual",
  },
  {
    number: "02",
    name: "Apresentação de produto",
    category: "Landing page",
    description:
      "Uma página comercial para apresentar uma solução, destacar benefícios e levar o visitante ao próximo passo.",
    visual: "landing",
    tag: "Energia · Conversão",
  },
  {
    number: "03",
    name: "Barbearia",
    category: "Site comercial",
    description:
      "Serviços, preços e contato reunidos em uma presença digital com personalidade própria.",
    visual: "barber",
    tag: "Barbearia · Agenda",
  },
  {
    number: "04",
    name: "Restaurante",
    category: "Site comercial",
    description:
      "Um site de restaurante com apresentação do espaço, menu organizado e caminhos rápidos para contato.",
    visual: "restaurant",
    tag: "Restaurante · Menu",
  },
  {
    number: "05",
    name: "Beleza e estética",
    category: "Site comercial",
    description:
      "Serviços, galeria e informações comerciais em uma experiência leve para um estúdio de beleza.",
    visual: "beauty",
    tag: "Beleza · Serviços",
  },
  {
    number: "06",
    name: "Clínica de saúde",
    category: "Site institucional",
    description:
      "Uma apresentação clara de profissionais e serviços, com informações de atendimento fáceis de encontrar.",
    visual: "clinic",
    tag: "Saúde · Institucional",
  },
];

export const services = [
  {
    number: "1",
    title: "Landing pages",
    description:
      "Páginas para divulgar produtos, serviços ou ofertas, atrair clientes e incentivar ações como compras e contatos.",
  },
  {
    number: "2",
    title: "Sites institucionais",
    description:
      "Sites profissionais para apresentar sua empresa, seus serviços, transmitir confiança e fortalecer sua presença online.",
  },
  {
    number: "3",
    title: "Lojas virtuais",
    description:
      "Plataformas para vender produtos pela internet, com catálogo, páginas de produtos e uma experiência de compra organizada.",
  },
  {
    number: "4",
    title: "Projetos personalizados",
    description:
      "Soluções web desenvolvidas sob medida para atender às necessidades e aos objetivos específicos de cada negócio.",
  },
  {
    number: "5",
    title: "Cardápios digitais",
    description:
      "Cardápios online para restaurantes, lanchonetes e outros estabelecimentos, facilitando a visualização de produtos e pedidos.",
  },
  {
    number: "6",
    title: "Sistemas de agendamento",
    description:
      "Sistemas para organizar e facilitar agendamentos de consultas, serviços e atendimentos, de forma prática e online.",
  },
];

export const differentiators = [
  {
    number: "01",
    title: "Design personalizado",
    description:
      "Uma direção visual construída a partir da identidade, do posicionamento e das necessidades do seu negócio.",
    marker: "1",
  },
  {
    number: "02",
    title: "Experiência em qualquer dispositivo",
    description:
      "Navegação pensada para funcionar bem em computadores, tablets e smartphones.",
    marker: "2",
  },
  {
    number: "03",
    title: "Tecnologia e desempenho",
    description:
      "Cuidado com funcionalidade, velocidade, organização e experiência de navegação.",
    marker: "3",
  },
  {
    number: "04",
    title: "Investimento competitivo",
    description:
      "Qualidade profissional com propostas alinhadas às necessidades e à realidade de cada projeto.",
    marker: "4",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Conversamos",
    description:
      "Entendemos o negócio, as ideias, as necessidades e os objetivos do projeto.",
  },
  {
    number: "02",
    title: "Planejamos",
    description:
      "Definimos estrutura, funcionalidades, direção visual e os detalhes do site.",
  },
  {
    number: "03",
    title: "Desenvolvemos",
    description:
      "Construímos o site e fazemos os ajustes necessários com base no seu feedback.",
  },
  {
    number: "04",
    title: "Publicamos",
    description:
      "Com o projeto aprovado, preparamos o site para publicação.",
  },
];
