import { siteConfig } from "./config.js";

const iconPaths = {
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z"/>',
  heart: '<path d="M20.8 8.8c0 5.3-8.8 10.2-8.8 10.2S3.2 14.1 3.2 8.8A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8.8 1.8Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  spark: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  wand: '<path d="m15 4 5 5M13.5 5.5 18.5 10.5M4 20l11-11M3 7h4M5 5v4M16 17h4M18 15v4"/>',
};

const icon = (name, extraClass = "") =>
  `<svg class="demo-icon ${extraClass}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${iconPaths[name] ?? iconPaths.spark}</svg>`;

const services = [
  { value: "consultoria", title: "Orientação inicial", text: "Uma conversa para entender o cenário e encontrar um bom ponto de partida.", icon: "compass", detail: "Primeiro passo" },
  { value: "plano", title: "Solução sob medida", text: "Um plano pensado em torno das prioridades, do momento e dos objetivos do seu negócio.", icon: "layers", detail: "Feito para você" },
  { value: "acompanhamento", title: "Acompanhamento", text: "Apoio próximo para organizar decisões e avançar com mais clareza.", icon: "users", detail: "Suporte contínuo" },
  { value: "projeto", title: "Projeto completo", text: "Da primeira ideia à entrega, com cada etapa alinhada com você.", icon: "spark", detail: "Do início ao fim" },
];

const serviceOptions = services.map(({ value, title }) => `<option value="${value}">${title}</option>`).join("");
const serviceCards = services.map((service, index) => `
  <article class="demo-service-card">
    <div class="demo-card-top"><span class="demo-icon-wrap">${icon(service.icon)}</span><span class="demo-card-index">0${index + 1}</span></div>
    <p class="demo-card-detail">${service.detail}</p>
    <h4>${service.title}</h4>
    <p class="demo-service-description">${service.text}</p>
    <button class="demo-text-action" type="button" data-demo-book-service="${service.value}">Solicitar conversa ${icon("arrow")}</button>
  </article>`).join("");

const demoMarkup = `
  <div class="demo-site" data-demo-site role="region" aria-label="Site demonstrativo de Sua Marca">
    <header class="demo-site-header">
      <button class="demo-brand" type="button" data-demo-scroll="inicio" aria-label="Sua Marca, voltar ao início">
        <span class="demo-brand-mark" aria-hidden="true">S</span><span>Sua Marca<span class="demo-brand-period">.</span><small>soluções e serviços</small></span>
      </button>
      <nav class="demo-site-nav" aria-label="Navegação do site demonstrativo">
        <button type="button" data-demo-scroll="inicio" aria-current="location">Início</button>
        <button type="button" data-demo-scroll="sobre">Sobre</button>
        <button type="button" data-demo-scroll="servicos">Serviços</button>
        <button type="button" data-demo-scroll="diferenciais">Diferenciais</button>
        <button type="button" data-demo-scroll="depoimentos">Depoimentos</button>
        <button type="button" data-demo-scroll="contato">Contato</button>
      </nav>
      <button class="demo-header-cta" type="button" data-demo-whatsapp data-demo-message="Olá! Gostaria de conversar sobre uma solução para o meu negócio.">Fale conosco ${icon("arrow")}</button>
    </header>

    <div class="demo-content" data-demo-content>
      <main>
        <section class="demo-section demo-hero" id="demo-inicio" data-demo-section="inicio" aria-labelledby="demo-home-title">
          <div class="demo-hero-copy">
            <p class="demo-eyebrow"><span></span> SUA MARCA · SOLUÇÕES E SERVIÇOS</p>
            <h2 id="demo-home-title">Boas escolhas começam com <em>uma boa conversa.</em></h2>
            <p class="demo-hero-description">Entendemos o que você precisa e criamos um caminho claro para chegar lá. Atendimento próximo, soluções bem pensadas e cuidado em cada etapa.</p>
            <div class="demo-hero-actions">
              <button class="demo-button demo-button-primary" type="button" data-demo-scroll="agendamento">Solicitar atendimento ${icon("arrow")}</button>
              <button class="demo-button demo-button-quiet" type="button" data-demo-scroll="servicos">Conhecer serviços</button>
            </div>
            <div class="demo-hero-note">${icon("check")} Atendimento personalizado, do primeiro contato à entrega.</div>
          </div>
          <figure class="demo-hero-visual demo-photo">
            <img src="./imagens/demo/hero-studio.jpg" alt="Ambiente de trabalho contemporâneo, claro e acolhedor" width="1200" height="900" fetchpriority="high" decoding="async" />
            <span class="demo-image-fallback" aria-hidden="true">Sua Marca</span>
            <figcaption><span>01 / 04</span><span>Um espaço para boas ideias</span></figcaption>
          </figure>
          <div class="demo-hero-bottom"><span>ESCUTA ATENTA</span><i></i><span>PLANEJAMENTO CLARO</span><i></i><span>ENTREGA CUIDADOSA</span></div>
        </section>

        <section class="demo-section demo-about" id="demo-sobre" data-demo-section="sobre" aria-labelledby="demo-about-title">
          <div class="demo-section-heading">
            <p class="demo-eyebrow">SOBRE A SUA MARCA</p>
            <h2 id="demo-about-title">Seu negócio tem um jeito próprio. <em>Nosso trabalho começa por entendê-lo.</em></h2>
          </div>
          <div class="demo-about-grid">
            <figure class="demo-about-photo demo-photo">
              <img src="./imagens/demo/team-work.jpg" alt="Equipe reunida em uma conversa colaborativa" width="900" height="675" loading="lazy" decoding="async" />
              <span class="demo-image-fallback" aria-hidden="true">Trabalho em conjunto</span>
              <span class="demo-photo-caption">Pessoas no centro de cada decisão</span>
            </figure>
            <div class="demo-about-copy">
              <p>Acreditamos que uma boa solução não começa com respostas prontas. Começa com perguntas, escuta e uma compreensão real do que faz sentido para você.</p>
              <p>Por isso, trabalhamos lado a lado com cada cliente: alinhamos expectativas, organizamos as possibilidades e cuidamos para que cada detalhe tenha uma razão de estar ali.</p>
              <div class="demo-principles">
                <div><span>01</span><p><strong>Escuta próxima</strong><small>Entendemos antes de propor.</small></p></div>
                <div><span>02</span><p><strong>Escolhas conscientes</strong><small>Cada etapa tem um propósito.</small></p></div>
                <div><span>03</span><p><strong>Parceria de verdade</strong><small>Você participa de todo o processo.</small></p></div>
              </div>
            </div>
          </div>
          <div class="demo-value-strip"><span>UM JEITO CLARO DE TRABALHAR</span><p>Qualidade nos detalhes <b>·</b> Relações transparentes <b>·</b> Soluções que fazem sentido</p></div>
        </section>

        <section class="demo-section demo-services" id="demo-servicos" data-demo-section="servicos" aria-labelledby="demo-services-title">
          <div class="demo-section-heading demo-heading-row">
            <div><p class="demo-eyebrow">COMO PODEMOS AJUDAR</p><h2 id="demo-services-title">Soluções para <em>o próximo passo.</em></h2></div>
            <p>Um bom começo é escolher o tipo de apoio que combina com o que você precisa agora.</p>
          </div>
          <div class="demo-service-grid">${serviceCards}</div>
          <div class="demo-service-footnote">Cada proposta é conversada e ajustada às necessidades do seu negócio.</div>
        </section>

        <section class="demo-section demo-differentials" id="demo-diferenciais" data-demo-section="diferenciais" aria-labelledby="demo-differences-title">
          <div class="demo-difference-intro">
            <p class="demo-eyebrow">O CUIDADO ESTÁ NO CONJUNTO</p>
            <h2 id="demo-differences-title">Uma parceria que respeita <em>o seu jeito de fazer.</em></h2>
            <p>Trabalho bem feito também é saber ouvir, combinar expectativas e manter você por dentro do que acontece.</p>
          </div>
          <div class="demo-difference-list">
            <article><span class="demo-icon-wrap">${icon("heart")}</span><div><h3>Atendimento próximo</h3><p>Você conversa com quem acompanha cada etapa da solução.</p></div><span class="demo-difference-number">01</span></article>
            <article><span class="demo-icon-wrap">${icon("target")}</span><div><h3>Foco no que importa</h3><p>As escolhas partem das prioridades reais do seu negócio.</p></div><span class="demo-difference-number">02</span></article>
            <article><span class="demo-icon-wrap">${icon("shield")}</span><div><h3>Combinados transparentes</h3><p>Escopo, etapas e próximos passos ficam claros desde o início.</p></div><span class="demo-difference-number">03</span></article>
            <article><span class="demo-icon-wrap">${icon("wand")}</span><div><h3>Qualidade em cada detalhe</h3><p>Revisamos o conjunto para entregar uma experiência consistente.</p></div><span class="demo-difference-number">04</span></article>
          </div>
        </section>

        <section class="demo-section demo-testimonials" id="demo-depoimentos" data-demo-section="depoimentos" aria-labelledby="demo-testimonials-title">
          <div class="demo-section-heading">
            <p class="demo-eyebrow">RELAÇÕES FEITAS COM CUIDADO</p>
            <h2 id="demo-testimonials-title">Uma boa experiência <em>se constrói em conjunto.</em></h2>
            <p class="demo-demo-label">Os relatos abaixo são exemplos fictícios para demonstrar esta seção.</p>
          </div>
          <div class="demo-testimonial-grid">
            <blockquote><span class="demo-quote-mark">“</span><p>Desde a primeira conversa, senti que minhas necessidades foram levadas a sério. O processo ficou leve e muito bem organizado.</p><footer><span class="demo-avatar">MA</span><span><strong>Marina Alves</strong><small>Relato demonstrativo</small></span><span class="demo-stars" aria-label="5 de 5 estrelas">★★★★★</span></footer></blockquote>
            <blockquote><span class="demo-quote-mark">“</span><p>Foi ótimo ter clareza sobre cada etapa e saber que havia espaço para trocar ideias e ajustar o caminho.</p><footer><span class="demo-avatar">RC</span><span><strong>Rafael Costa</strong><small>Relato demonstrativo</small></span><span class="demo-stars" aria-label="5 de 5 estrelas">★★★★★</span></footer></blockquote>
            <blockquote><span class="demo-quote-mark">“</span><p>Encontrei uma equipe atenta, cuidadosa e aberta. O resultado refletiu muito melhor o que eu tinha em mente.</p><footer><span class="demo-avatar">LS</span><span><strong>Luiza Santos</strong><small>Relato demonstrativo</small></span><span class="demo-stars" aria-label="5 de 5 estrelas">★★★★★</span></footer></blockquote>
          </div>
        </section>

        <section class="demo-cta-band" aria-labelledby="demo-cta-title">
          <div><p class="demo-eyebrow">VAMOS CONVERSAR?</p><h2 id="demo-cta-title">Seu próximo passo pode começar <em>com uma conversa.</em></h2><p>Conte um pouco sobre o que você precisa. A gente ajuda a organizar as possibilidades.</p></div>
          <div class="demo-cta-actions"><button class="demo-button demo-button-light" type="button" data-demo-scroll="agendamento">Solicitar atendimento ${icon("arrow")}</button><button class="demo-button demo-button-outline" type="button" data-demo-whatsapp data-demo-message="Olá! Gostaria de conversar sobre um orçamento.">${icon("message")} Conversar no WhatsApp</button></div>
        </section>

        <section class="demo-section demo-booking" id="demo-agendamento" data-demo-section="agendamento" aria-labelledby="demo-booking-title">
          <div class="demo-section-heading"><p class="demo-eyebrow">ESCOLHA UM BOM MOMENTO</p><h2 id="demo-booking-title">Solicite um <em>horário para conversar.</em></h2><p>Escolha uma opção de data e horário. Nossa equipe confirma a disponibilidade com você.</p></div>
          <div class="demo-booking-layout">
            <form class="demo-form" data-demo-form="booking" novalidate>
              <div class="demo-form-grid">
                <label class="demo-field demo-field-wide"><span>Serviço de interesse <b>*</b></span><select name="service" required><option value="">Selecione uma opção</option>${serviceOptions}</select><small class="demo-field-error" data-error-for="service"></small></label>
                <label class="demo-field"><span>Seu nome <b>*</b></span><input name="name" autocomplete="name" required minlength="2" /><small class="demo-field-error" data-error-for="name"></small></label>
                <label class="demo-field"><span>Telefone / WhatsApp <b>*</b></span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(00) 00000-0000" required minlength="8" /><small class="demo-field-error" data-error-for="phone"></small></label>
                <label class="demo-field demo-field-wide"><span>E-mail <b>*</b></span><input name="email" type="email" autocomplete="email" required /><small class="demo-field-error" data-error-for="email"></small></label>
                <label class="demo-field"><span>Data desejada <b>*</b></span><input name="date" type="date" data-demo-date required /><small class="demo-field-hint">Data e horário são preferências.</small><small class="demo-field-error" data-error-for="date"></small></label>
                <label class="demo-field"><span>Horário desejado <b>*</b></span><select name="time" required><option value="">Escolha um horário</option><option>09:00</option><option>10:30</option><option>14:00</option><option>15:30</option><option>16:30</option></select><small class="demo-field-hint">A equipe confirma a disponibilidade.</small><small class="demo-field-error" data-error-for="time"></small></label>
                <label class="demo-field demo-field-wide"><span>Observação <small>(opcional)</small></span><textarea name="note" rows="3" placeholder="O que seria importante conversarmos?"></textarea></label>
              </div>
              <button class="demo-button demo-button-primary" type="submit">Preparar solicitação no WhatsApp ${icon("arrow")}</button>
              <p class="demo-form-status" data-demo-form-status role="status" aria-live="polite"></p>
            </form>
            <aside class="demo-booking-note"><span class="demo-icon-wrap">${icon("calendar")}</span><h3>Um pedido, não uma confirmação.</h3><p>As opções de data e horário são demonstrativas. A equipe vai confirmar com você pelo WhatsApp.</p><div><strong>Como funciona</strong><span>1. Envie sua preferência</span><span>2. Converse com a equipe</span><span>3. Confirme o melhor horário</span></div></aside>
          </div>
        </section>

        <section class="demo-section demo-contact" id="demo-contato" data-demo-section="contato" aria-labelledby="demo-contact-title">
          <div class="demo-section-heading"><p class="demo-eyebrow">FALE COM A SUA MARCA</p><h2 id="demo-contact-title">Conte o que você <em>tem em mente.</em></h2><p>Preencha os dados e continue a conversa pelo WhatsApp.</p></div>
          <p class="demo-direct-status" data-demo-direct-status role="status" aria-live="polite"></p>
          <div class="demo-contact-layout">
            <form class="demo-form demo-contact-form" data-demo-form="contact" novalidate>
              <div class="demo-form-grid">
                <label class="demo-field"><span>Nome completo <b>*</b></span><input name="name" autocomplete="name" required minlength="2" /><small class="demo-field-error" data-error-for="name"></small></label>
                <label class="demo-field"><span>E-mail <b>*</b></span><input name="email" type="email" autocomplete="email" required /><small class="demo-field-error" data-error-for="email"></small></label>
                <label class="demo-field"><span>Telefone / WhatsApp <b>*</b></span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(00) 00000-0000" required minlength="8" /><small class="demo-field-error" data-error-for="phone"></small></label>
                <label class="demo-field"><span>Serviço de interesse <b>*</b></span><select name="service" required><option value="">Selecione uma opção</option>${serviceOptions}</select><small class="demo-field-error" data-error-for="service"></small></label>
                <label class="demo-field demo-field-wide"><span>Assunto <b>*</b></span><input name="subject" required minlength="3" /><small class="demo-field-error" data-error-for="subject"></small></label>
                <label class="demo-field demo-field-wide"><span>Mensagem <b>*</b></span><textarea name="message" rows="4" required minlength="10" placeholder="Conte um pouco sobre o que você precisa."></textarea><small class="demo-field-error" data-error-for="message"></small></label>
              </div>
              <button class="demo-button demo-button-primary" type="submit">Continuar pelo WhatsApp ${icon("arrow")}</button>
              <p class="demo-form-status" data-demo-form-status role="status" aria-live="polite"></p>
            </form>
            <aside class="demo-contact-aside">
              <p class="demo-eyebrow">INFORMAÇÕES DEMONSTRATIVAS</p>
              <div><span class="demo-contact-icon">${icon("message")}</span><p><small>Telefone / WhatsApp</small><strong>Configurável pelo responsável</strong></p></div>
              <div><span class="demo-contact-icon">${icon("compass")}</span><p><small>Localização</small><strong>Atendimento digital e presencial sob consulta</strong></p></div>
              <div><span class="demo-contact-icon">${icon("calendar")}</span><p><small>Horário de atendimento</small><strong>Segunda a sexta, das 9h às 18h</strong><small>Exemplo demonstrativo</small></p></div>
              <div class="demo-demo-notice">Nome, relatos e informações de contato nesta página são ilustrativos e devem ser substituídos pelos dados reais do negócio.</div>
            </aside>
          </div>
        </section>
      </main>

      <footer class="demo-site-footer"><button class="demo-footer-brand" type="button" data-demo-scroll="inicio"><span class="demo-brand-mark">S</span> Sua Marca<span class="demo-brand-period">.</span></button><span>Soluções e serviços para você.</span><button type="button" data-demo-scroll="inicio">Voltar ao início ↑</button><small>Imagens: Unsplash · Site demonstrativo</small></footer>
    </div>
  </div>`;

export function initDemoSite(root) {
  if (!root) return () => {};

  const viewport = root.querySelector("[data-demo-viewport]");
  if (!viewport) return () => {};

  const desktopQuery = window.matchMedia("(min-width: 901px)");
  const lifecycle = new AbortController();
  let activePage;

  const destroy = () => {
    activePage?.abort();
    activePage = undefined;
    viewport.replaceChildren();
    root.setAttribute("aria-hidden", "true");
    root.inert = true;
  };

  const create = () => {
    if (!desktopQuery.matches || viewport.childElementCount) return;

    viewport.innerHTML = demoMarkup;
    root.setAttribute("aria-hidden", "false");
    root.inert = false;

    const site = viewport.querySelector("[data-demo-site]");
    const content = site.querySelector("[data-demo-content]");
    const pageController = new AbortController();
    activePage = pageController;
    const { signal } = pageController;
    const phoneNumber = String(siteConfig.whatsappNumber ?? "").replace(/\D/g, "");

    const setStatus = (element, message, kind = "info") => {
      if (!element) return;
      element.textContent = message;
      element.dataset.state = kind;
    };

    const scrollToSection = (name) => {
      const section = site.querySelector(`[data-demo-section="${name}"]`);
      if (!section) return;
      const top = section.offsetTop;
      content.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      site.querySelectorAll("[data-demo-scroll]").forEach((button) => {
        if (button.closest(".demo-site-nav")) {
          if (button.dataset.demoScroll === name) button.setAttribute("aria-current", "location");
          else button.removeAttribute("aria-current");
        }
      });
    };

    const sendToWhatsApp = (message, statusElement) => {
      if (!phoneNumber) {
        setStatus(statusElement ?? site.querySelector("[data-demo-direct-status]"), "O WhatsApp ainda precisa ser configurado. Nenhum dado foi enviado. Use os dados demonstrativos do responsável pelo site.", "error");
        return false;
      }
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus(statusElement ?? site.querySelector("[data-demo-direct-status]"), "A mensagem foi preparada no WhatsApp. Revise e envie por lá; o horário só será confirmado após o retorno da equipe.", "success");
      return true;
    };

    const serviceTitle = (value) => services.find((service) => service.value === value)?.title ?? "Não selecionado";
    const fieldError = (field) => {
      if (field.validity.valueMissing) return "Preencha este campo.";
      if (field.validity.typeMismatch) return "Confira o formato informado.";
      if (field.validity.tooShort) return `Informe pelo menos ${field.minLength} caracteres.`;
      if (field.name === "phone" && field.value.replace(/\D/g, "").length < 8) return "Informe um telefone válido.";
      return "Confira esta informação.";
    };

    site.addEventListener("click", (event) => {
      const scrollButton = event.target.closest("[data-demo-scroll]");
      if (scrollButton) {
        scrollToSection(scrollButton.dataset.demoScroll);
        return;
      }

      const whatsappButton = event.target.closest("[data-demo-whatsapp]");
      if (whatsappButton) {
        const status = site.querySelector("[data-demo-direct-status]");
        scrollToSection("contato");
        sendToWhatsApp(whatsappButton.dataset.demoMessage, status);
        return;
      }

      const serviceButton = event.target.closest("[data-demo-book-service]");
      if (!serviceButton) return;
      const bookingForm = site.querySelector('[data-demo-form="booking"]');
      bookingForm.elements.service.value = serviceButton.dataset.demoBookService;
      scrollToSection("agendamento");
      bookingForm.elements.name.focus({ preventScroll: true });
    }, { signal });

    site.addEventListener("submit", (event) => {
      const form = event.target.closest("form[data-demo-form]");
      if (!form) return;
      event.preventDefault();

      const status = form.querySelector("[data-demo-form-status]");
      const fields = [...form.querySelectorAll("input, select, textarea")].filter((field) => field.type !== "submit");
      let firstInvalid;
      fields.forEach((field) => {
        const error = form.querySelector(`[data-error-for="${field.name}"]`);
        field.setCustomValidity("");
        if (field.name === "phone" && field.value.trim() && field.value.replace(/\D/g, "").length < 8) {
          field.setCustomValidity("Informe um telefone válido.");
        }
        if (!field.checkValidity()) {
          if (error) error.textContent = fieldError(field);
          firstInvalid ??= field;
        } else if (error) error.textContent = "";
      });

      if (firstInvalid) {
        setStatus(status, "Confira os campos destacados antes de continuar.", "error");
        firstInvalid.focus({ preventScroll: true });
        firstInvalid.reportValidity();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const message = form.dataset.demoForm === "booking"
        ? [
            "Olá! Gostaria de solicitar um horário para conversar.",
            `Serviço: ${serviceTitle(data.service)}`,
            `Nome: ${data.name}`,
            `Telefone: ${data.phone}`,
            `E-mail: ${data.email}`,
            `Data desejada: ${data.date}`,
            `Horário desejado: ${data.time}`,
            data.note ? `Observação: ${data.note}` : "",
            "Sei que esta é uma solicitação e aguardo a confirmação da equipe.",
          ].filter(Boolean).join("\n")
        : [
            "Olá! Gostaria de conversar sobre uma solução.",
            `Nome: ${data.name}`,
            `E-mail: ${data.email}`,
            `Telefone: ${data.phone}`,
            `Serviço: ${serviceTitle(data.service)}`,
            `Assunto: ${data.subject}`,
            `Mensagem: ${data.message}`,
          ].join("\n");

      sendToWhatsApp(message, status);
    }, { signal });

    site.addEventListener("input", (event) => {
      const field = event.target.closest("input, textarea, select");
      if (!field) return;
      field.setCustomValidity("");
      const error = field.closest(".demo-field")?.querySelector(`[data-error-for="${field.name}"]`);
      if (error && field.checkValidity()) error.textContent = "";
      if (field.name === "phone") {
        const digits = field.value.replace(/\D/g, "").slice(0, 11);
        field.value = digits.length > 10
          ? digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "")
          : digits.length > 6
            ? digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "")
            : digits.length > 2 ? digits.replace(/(\d{2})(\d+)/, "($1) $2") : digits;
      }
    }, { signal });

    site.addEventListener("focusout", (event) => {
      const field = event.target.closest("input, select, textarea");
      if (!field || !field.required) return;
      const error = field.closest(".demo-field")?.querySelector(`[data-error-for="${field.name}"]`);
      if (error) error.textContent = field.value && field.checkValidity() ? "" : fieldError(field);
    }, { signal });

    site.querySelectorAll("img").forEach((image) => {
      image.addEventListener("error", () => image.closest(".demo-photo")?.classList.add("image-unavailable"), { once: true, signal });
    });

    const dateInput = site.querySelector("[data-demo-date]");
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().slice(0, 10);

    const navButtons = [...site.querySelectorAll(".demo-site-nav [data-demo-scroll]")];
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navButtons.forEach((button) => {
        if (button.dataset.demoScroll === visible.target.dataset.demoSection) button.setAttribute("aria-current", "location");
        else button.removeAttribute("aria-current");
      });
    }, { root: content, rootMargin: "-12% 0px -62% 0px", threshold: [0, 0.1, 0.35] });
    site.querySelectorAll("[data-demo-section]").forEach((section) => sectionObserver.observe(section));
    signal.addEventListener("abort", () => sectionObserver.disconnect(), { once: true });
  };

  const syncVisibility = () => {
    if (desktopQuery.matches) create();
    else destroy();
  };

  desktopQuery.addEventListener("change", syncVisibility, { signal: lifecycle.signal });
  window.addEventListener("pagehide", destroy, { signal: lifecycle.signal, once: true });
  syncVisibility();

  return () => {
    lifecycle.abort();
    destroy();
  };
}
