// English lives in index.html. Only the Portuguese version is kept here.
const PT = {
  "meta.title": "Alan Vitoriano | Software Engineer Full Stack",
  "meta.description":
    "Alan Vitoriano, software engineer full stack. Portfólio com aplicações web feitas com React, Node.js e PostgreSQL.",

  "nav.features": "Destaques",
  "nav.about": "Sobre",
  "nav.skills": "Habilidades",
  "nav.projects": "Projetos",
  "nav.contact": "Contato",
  "nav.language": "Idioma",
  "nav.theme": "Alternar modo escuro",
  "nav.open": "Abrir menu",
  "nav.close": "Fechar menu",

  "hero.title": "Software Engineer Full Stack",
  "hero.lead":
    "Construo aplicações web completas, da interface à API, ao banco de dados e ao pagamento.",
  "hero.projects": "Ver projetos",
  "hero.about": "Sobre mim",

  "features.title": "O que eu entrego",
  "features.lead":
    "Tudo o que é preciso para levar um produto web da ideia à produção.",
  "features.ui.title": "Interfaces responsivas",
  "features.ui.text":
    "Telas que se adaptam a celulares, tablets e computadores sem perder clareza.",
  "features.code.title": "Código limpo",
  "features.code.text":
    "Código legível e fácil de manter, seguindo os padrões atuais de desenvolvimento.",
  "features.speed.title": "Performance",
  "features.speed.text":
    "Carregamento rápido e interações fluidas, com código cuidadoso e arquivos otimizados.",
  "features.api.title": "APIs e bancos de dados",
  "features.api.text":
    "Serviços em Node.js com autenticação, pagamentos e dados no PostgreSQL.",

  "about.title": "Sobre mim",
  "about.p1":
    "Olá! Sou software engineer full stack, estudante de ciência da computação e apaixonado por tecnologia.",
  "about.p2":
    "Comecei no front-end e me capacitei para trabalhar na aplicação inteira. Hoje construo interfaces com React, Next.js e TypeScript, e também as APIs em Node.js, os bancos PostgreSQL e as integrações de pagamento por trás delas.",
  "about.p3":
    "Quando não estou programando, estou explorando novas tecnologias, contribuindo com projetos open source ou acompanhando as novidades da web.",
  "about.cta": "Fale comigo",
  "about.photo": "Retrato de Alan Vitoriano",

  "skills.title": "Minhas habilidades",
  "skills.lead": "Tecnologias que uso nos projetos abaixo.",
  "skills.front.title": "Front-end",
  "skills.front.text":
    "React, Next.js e TypeScript em tudo o que o usuário vê.",
  "skills.back.title": "Back-end",
  "skills.back.text":
    "APIs, dados e pagamentos que mantêm o produto funcionando.",
  "skills.ship.title": "Entrega",
  "skills.ship.text": "Versionado, verificado automaticamente e publicado.",

  "projects.title": "Projetos em destaque",
  "projects.lead": "Meus trabalhos full stack mais recentes.",
  "projects.more": "Mais projetos",
  "projects.view": "Ver projeto",
  "projects.code": "Código",
  "projects.github": "GitHub",
  "projects.wip": "Em andamento",
  "projects.mucuri.text":
    "Plataforma de delivery para várias lojas. O cliente faz o pedido e acompanha a entrega no mapa, a loja cuida dos produtos e pedidos em um painel próprio, e o entregador tem um portal dedicado. Pagamento por Pix e cartão com Mercado Pago.",
  "projects.mucuri.s1": "Loja",
  "projects.mucuri.s2": "Portal do entregador",
  "projects.mucuri.s3": "Cadastro de loja",
  "projects.casa.text":
    "Loja online de decoração de Natal, com vitrine animada, catálogo, carrinho, lista de desejos e cupons. O servidor calcula cada pedido e integra o Mercado Pago para pagamento e o AliExpress para produtos.",
  "projects.casa.s1": "Início",
  "projects.casa.s2": "Catálogo",
  "projects.casa.s3": "Coleções",
  "projects.mc.name": "Autoatendimento McDonald's",
  "projects.mc.text":
    "Aplicativo móvel de autoatendimento para pedidos, inspirado no McDonald's.",
  "projects.shop.name": "Joalheria",
  "projects.shop.text": "Loja online de joias e acessórios.",
  "projects.barber.name": "Gestão de barbearia",
  "projects.barber.text": "Agendamento e gestão de horários para barbeiros.",

  "contact.title": "Contato",
  "contact.lead":
    "Está contratando ou quer conversar sobre um projeto? Fale comigo.",
  "contact.location": "Localização",
  "contact.social": "Redes sociais",
  "contact.place": "Mucuri, Bahia, Brasil",
};

(function () {
  const ATTRS = ["content", "aria-label", "alt"];
  const targets = [];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    targets.push({ el, key: el.dataset.i18n, en: el.textContent.trim() });
  });
  ATTRS.forEach((attr) => {
    document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
      targets.push({
        el,
        attr,
        key: el.getAttribute(`data-i18n-${attr}`),
        en: el.getAttribute(attr),
      });
    });
  });

  function setLanguage(lang) {
    targets.forEach(({ el, attr, key, en }) => {
      const text = lang === "pt" ? PT[key] || en : en;
      if (attr) el.setAttribute(attr, text);
      else el.textContent = text;
    });
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }

  const select = document.getElementById("langSelect");
  const saved = localStorage.getItem("lang");
  const lang =
    saved || (navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en");

  select.value = lang;
  setLanguage(lang);

  select.addEventListener("change", () => {
    localStorage.setItem("lang", select.value);
    setLanguage(select.value);
  });
})();
