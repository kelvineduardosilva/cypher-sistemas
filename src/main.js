import { differentiators, processSteps, projects, services, siteConfig } from "./config.js";

const projectGrid = document.querySelector("[data-project-grid]");
const serviceList = document.querySelector("[data-service-list]");
const differenceList = document.querySelector("[data-difference-list]");
const processList = document.querySelector("[data-process-steps]");

const projectPreview = (project) => `
  <div class="project-preview preview-${project.visual}" aria-hidden="true">
    <span class="preview-label">Estudo demonstrativo · ${project.number}</span>
    <div class="preview-screen">
      <div class="preview-browserbar"><i></i><i></i><i></i></div>
      <div class="preview-content">
        <div class="mini-nav"><span>${project.name}</span><span>${project.tag}</span></div>
        <div class="mini-hero">
          <div>
            <p class="mini-heading">${project.visual === "fashion" ? "Vista o que inspira." : project.visual === "barber" ? "Seu estilo, em boas mãos." : project.visual === "restaurant" ? "Um lugar para saborear." : project.visual === "beauty" ? "Seu tempo de cuidado." : project.visual === "clinic" ? "Cuidado que acompanha você." : "Uma escolha que move."}</p>
            <div class="mini-lines"><i></i><i></i><i></i></div>
            <div class="mini-action"></div>
          </div>
          <div class="mini-art"><span>${project.category}</span></div>
        </div>
      </div>
    </div>
    <span class="preview-code">cypher / ${project.number}</span>
  </div>`;

projectGrid.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card" data-reveal>
        ${projectPreview(project)}
        <div class="project-meta">
          <h3 class="project-name">${project.name}</h3>
          <span class="project-category">${project.category}</span>
        </div>
        <p class="project-description">${project.description}</p>
      </article>`,
  )
  .join("");

serviceList.innerHTML = services
  .map(
    (service) => `
      <article class="service-item" data-reveal>
        <span class="service-number">${service.number}</span>
        <div><h3>${service.title}</h3><p>${service.description}</p></div>
      </article>`,
  )
  .join("");

differenceList.innerHTML = differentiators
  .map(
    (item) => `
      <article class="difference-item" data-reveal>
        <span class="difference-marker" aria-hidden="true">${item.marker}</span>
        <div><h3>${item.title}</h3><p>${item.description}</p></div>
      </article>`,
  )
  .join("");

processList.innerHTML = processSteps
  .map(
    (step) => `
      <li class="process-step" data-reveal>
        <span class="step-number">${step.number}</span>
        <h3>${step.title}</h3>
        <p>${step.description}</p>
      </li>`,
  )
  .join("");

document.querySelector("[data-year]").textContent = new Date().getFullYear();

const notice = document.querySelector("[data-notice]");
let noticeTimer;
const showNotice = (message) => {
  notice.textContent = message;
  notice.hidden = false;
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => {
    notice.hidden = true;
  }, 4300);
};

const phone = siteConfig.whatsappNumber.replace(/\D/g, "");
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  if (phone) {
    link.href = `https://wa.me/${phone}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return;
  }

  link.removeAttribute("href");
  link.setAttribute("role", "button");
  link.tabIndex = 0;
  link.setAttribute("aria-disabled", "true");
  link.setAttribute("aria-label", `${link.textContent.trim()}. WhatsApp ainda não disponível.`);
  link.classList.add("is-unavailable");
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showNotice("O WhatsApp da Cypher ainda não está disponível. Em breve, este canal estará ativo.");
  });
  link.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showNotice("O WhatsApp da Cypher ainda não está disponível. Em breve, este canal estará ativo.");
    }
  });
});

if (siteConfig.instagramUrl) {
  const instagram = document.createElement("a");
  instagram.href = siteConfig.instagramUrl;
  instagram.target = "_blank";
  instagram.rel = "noopener noreferrer";
  instagram.textContent = "Instagram ↗";
  document.querySelector(".footer-location").append(instagram);
}

const header = document.querySelector("[data-header]");
const setHeaderState = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");
const setMenuOpen = (open) => {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  navigation.classList.toggle("is-open", open);
  navigation.inert = !open && window.matchMedia("(max-width: 680px)").matches;
};

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
navigation.inert = window.matchMedia("(max-width: 680px)").matches;
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
window.matchMedia("(min-width: 681px)").addEventListener("change", () => setMenuOpen(false));

const servicesDemoRoot = document.querySelector("[data-services-demo]");
const servicesDemoBreakpoint = window.matchMedia("(min-width: 901px)");
const loadDesktopDemo = () => {
  if (!servicesDemoRoot || !servicesDemoBreakpoint.matches || servicesDemoRoot.dataset.loaded) return;

  servicesDemoRoot.dataset.loaded = "true";
  import("./demo-site.js")
    .then(({ initDemoSite }) => initDemoSite(servicesDemoRoot))
    .catch((error) => {
      delete servicesDemoRoot.dataset.loaded;
      console.error("Não foi possível carregar a demonstração de serviços.", error);
    });
};

servicesDemoBreakpoint.addEventListener("change", loadDesktopDemo);
loadDesktopDemo();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealItems = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -35px 0px", threshold: 0.08 },
  );

  revealItems.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 55}ms`);
    observer.observe(item);
  });
  document.documentElement.classList.add("reveal-ready");
}

