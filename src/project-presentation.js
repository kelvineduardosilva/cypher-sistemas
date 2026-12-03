const showcaseHold = 3000;
const showcaseTransition = 600;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 5v14l11-7z"/></svg>';
const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5h3v14H8zm5 0h3v14h-3z"/></svg>';
const previousIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
const nextIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
const restartIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 1 2.6 6.4M3 5v7h7"/></svg>';

function showcaseAlt(project, slide) {
  return `${project.name} em desktop e mobile · ${slide.label}`;
}

function showcaseMarkup(project) {
  const first = project.showcases[0];
  const imageUrl = new URL(first.src, document.baseURI).href;
  const layout = project.showcaseLayout ? ` data-showcase-layout="${project.showcaseLayout}"` : "";
  return `
    <div class="project-showcase"${layout} role="group" aria-label="Showcases de ${project.name}">
      <div class="project-showcase-frame" data-project-media>
        <div class="project-showcase-slide" style="--showcase-image: url('${imageUrl}')">
          <img width="${first.width}" height="${first.height}" data-src="${first.src}"
            alt="${showcaseAlt(project, first)}" decoding="async">
        </div>
      </div>
      <div class="project-showcase-controls">
        <div class="project-showcase-navigation">
          ${project.showcases.length > 1 ? `
            <button class="project-media-icon" data-showcase-direction="-1" type="button"
              aria-label="Imagem anterior">${previousIcon}</button>` : ""}
          <div class="project-showcase-steps" role="group" aria-label="Seções da apresentação">
            ${project.showcases.map((slide, index) => `
              <button class="project-showcase-step" type="button" aria-label="${slide.label}"
                ${index === 0 ? 'aria-current="true"' : ""}><span></span></button>`).join("")}
          </div>
          ${project.showcases.length > 1 ? `
            <button class="project-media-icon" data-showcase-direction="1" type="button"
              aria-label="Próxima imagem">${nextIcon}</button>` : ""}
        </div>
        <button class="project-media-icon project-showcase-toggle" type="button"
          aria-label="Pausar carrossel">${pauseIcon}</button>
      </div>
    </div>`;
}

function videoMarkup(video, projectName) {
  const name = `vídeo ${video.label.toLowerCase()}`;
  return `
    <div class="project-video project-video--${video.device}" role="group" aria-label="Vídeo ${video.label} de ${projectName}">
      <div class="project-video-frame" style="--video-ratio: ${video.width} / ${video.height}">
        <img width="${video.width}" height="${video.height}" data-src="${video.poster}" alt="" decoding="async">
        <video width="${video.width}" height="${video.height}" data-src="${video.src}" preload="none" playsinline></video>
        <button class="project-video-toggle" type="button" aria-label="Reproduzir ${name}">
          <span>${playIcon}</span>
        </button>
        <p class="project-video-error" role="status" hidden></p>
      </div>
      <div class="project-video-meta">
        <span>${video.label}</span>
        <button class="project-media-icon project-video-restart" type="button" aria-label="Reiniciar ${name}" disabled>${restartIcon}</button>
      </div>
      <input class="project-video-seek" type="range" min="0" max="0" step="0.1" value="0"
        aria-label="Posição do ${name}" disabled>
    </div>`;
}

function initShowcase(showcase, project, visibilityObserver, callbacks) {
  const frame = showcase.querySelector(".project-showcase-frame");
  const navigation = showcase.querySelector(".project-showcase-navigation");
  const steps = [...showcase.querySelectorAll(".project-showcase-step")];
  const toggle = showcase.querySelector(".project-showcase-toggle");
  const slides = project.showcases;
  let current = 0;
  let currentImage = frame.querySelector("img");
  let nextImage;
  let animation;
  let timer;
  let revision = 0;
  let selection = 0;
  let pendingIndex;
  let visible = false;
  let paused = false;
  let focused = false;

  const canRotate = () => visible && pendingIndex === undefined && !paused && !focused
    && !reducedMotion.matches && !document.hidden && slides.length > 1;

  function loadSlide(index) {
    if (nextImage?.index === index) return nextImage.ready;

    const slide = slides[index];
    const image = new Image(slide.width, slide.height);
    image.alt = showcaseAlt(project, slide);
    image.decoding = "async";
    image.src = slide.src;
    const ready = image.decode().then(() => image).catch(() => {
      if (nextImage?.ready === ready) nextImage = undefined;
      return null;
    });
    nextImage = { index, ready };
    return ready;
  }

  function showSlide(index, image, animate) {
    animation?.finish();
    const previous = currentImage.parentElement;
    currentImage.setAttribute("aria-hidden", "true");
    const slide = document.createElement("div");
    slide.className = "project-showcase-slide";
    slide.style.setProperty("--showcase-image", `url("${image.src}")`);
    slide.append(image);
    frame.append(slide);
    currentImage = image;
    steps[current].removeAttribute("aria-current");
    steps[index].setAttribute("aria-current", "true");
    current = index;
    nextImage = undefined;

    if (!animate) {
      previous.remove();
      return;
    }

    animation = slide.animate([
      { opacity: 0, transform: "translateX(12px)" },
      { opacity: 1, transform: "translateX(0)" },
    ], {
      duration: showcaseTransition,
      easing: getComputedStyle(showcase).getPropertyValue("--ease-standard").trim(),
    });
    animation.finished.then(() => previous.remove());
  }

  function schedule() {
    window.clearTimeout(timer);
    const scheduled = ++revision;
    toggle.hidden = reducedMotion.matches || slides.length < 2;
    if (!canRotate()) {
      animation?.finish();
      return;
    }

    const index = (current + 1) % slides.length;
    const delay = showcaseHold + (animation?.playState === "running" ? showcaseTransition : 0);

    // Give every decoded frame a full reading interval, even on a slow connection.
    currentImage.decode().then(() => {
      if (scheduled !== revision || !canRotate()) return;
      const next = loadSlide(index);
      timer = window.setTimeout(async () => {
        const image = await next;
        if (scheduled !== revision || !canRotate()) return;
        if (image) showSlide(index, image, true);
        schedule();
      }, delay);
    }).catch(() => {});
  }

  function setPaused(value) {
    paused = value;
    toggle.setAttribute("aria-label", paused ? "Reproduzir carrossel" : "Pausar carrossel");
    toggle.innerHTML = paused ? playIcon : pauseIcon;
    schedule();
  }

  async function selectSlide(index, { pause = true } = {}) {
    const requested = ++selection;
    pendingIndex = index === current ? undefined : index;
    if (pause) setPaused(true);
    else schedule();
    if (pendingIndex === undefined) return;

    const image = await loadSlide(index);
    if (requested !== selection) return;
    pendingIndex = undefined;
    if (image) showSlide(index, image, false);
    schedule();
  }

  toggle.addEventListener("click", () => {
    selection += 1;
    pendingIndex = undefined;
    setPaused(!paused);
  });
  steps.forEach((step, index) => {
    step.addEventListener("click", () => selectSlide(index));
  });
  navigation.querySelectorAll("[data-showcase-direction]").forEach((button) => {
    const direction = Number(button.dataset.showcaseDirection);
    button.addEventListener("click", () => {
      const index = (pendingIndex ?? current) + direction;
      selectSlide((index + slides.length) % slides.length, { pause: false });
    });
  });

  showcase.addEventListener("focusin", ({ target }) => {
    if (steps.includes(target)) {
      focused = true;
      schedule();
    }
  });
  showcase.addEventListener("focusout", ({ relatedTarget }) => {
    if (focused && !steps.includes(relatedTarget)) {
      focused = false;
      schedule();
    }
  });

  reducedMotion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  callbacks.set(frame, (inView) => {
    visible = inView;
    if (visible && !currentImage.getAttribute("src")) currentImage.src = currentImage.dataset.src;
    schedule();
  });
  visibilityObserver.observe(frame);
  schedule();
}

function initVideo(player, { label, poster }) {
  const video = player.querySelector("video");
  const toggle = player.querySelector(".project-video-toggle");
  const restart = player.querySelector(".project-video-restart");
  const seek = player.querySelector(".project-video-seek");
  const error = player.querySelector(".project-video-error");
  const name = `vídeo ${label.toLowerCase()}`;

  function updatePlayback() {
    const playing = !video.paused && !video.ended;
    player.classList.toggle("is-playing", playing);
    toggle.setAttribute("aria-label", `${playing ? "Pausar" : "Reproduzir"} ${name}`);
    toggle.firstElementChild.innerHTML = playing ? pauseIcon : playIcon;
  }

  function updateSeek() {
    if (!Number.isFinite(video.duration)) return;
    restart.disabled = false;
    seek.disabled = false;
    seek.max = video.duration;
    seek.value = video.currentTime;
  }

  function showError() {
    error.textContent = "Vídeo indisponível. Toque para tentar novamente.";
    error.hidden = false;
    restart.disabled = true;
    seek.disabled = true;
    updatePlayback();
  }

  function play() {
    error.hidden = true;
    if (!video.getAttribute("src")) {
      video.poster = poster;
      video.src = video.dataset.src;
    } else if (video.error) {
      video.load();
    }
    video.play().catch((reason) => {
      if (reason.name !== "AbortError") showError();
    });
  }

  toggle.addEventListener("click", () => {
    if (video.paused || video.ended || video.error) play();
    else video.pause();
  });
  restart.addEventListener("click", () => {
    video.currentTime = 0;
    play();
  });
  seek.addEventListener("input", () => { video.currentTime = seek.valueAsNumber; });

  ["play", "pause", "ended"].forEach((event) => video.addEventListener(event, updatePlayback));
  ["durationchange", "timeupdate"].forEach((event) => video.addEventListener(event, updateSeek));
  video.addEventListener("loadeddata", () => { video.classList.add("is-ready"); });
  video.addEventListener("error", showError);
}

export function renderProjectPresentations(root, projects) {
  if (!root || !projects.length) return;

  root.innerHTML = projects.map((project) => `
    <article class="project-presentation-card" data-reveal>
      <div class="project-presentation-heading">
        <p class="project-category">${project.category}${project.categoryDescription
          ? ` <span class="project-category-description">— ${project.categoryDescription}</span>` : ""}</p>
        <h3 class="project-name">${project.name}</h3>
        ${project.budgetLinkLabel || project.url ? `
          <div class="project-presentation-actions">
            ${project.budgetLinkLabel ? `<a class="button button-primary project-presentation-budget" data-whatsapp href="#contato">
              ${project.budgetLinkLabel}<svg class="whatsapp-icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false"><use href="#whatsapp-nav-icon"/></svg></a>` : ""}
            ${project.url ? `<a class="text-link project-presentation-link" href="${project.url}" target="_blank" rel="noopener noreferrer">
              ${project.linkLabel} <span aria-hidden="true">↗</span></a>` : ""}
          </div>` : ""}
      </div>
      ${project.description ? `<p class="project-description">${project.description}</p>` : ""}
      <div class="project-presentation">
        ${showcaseMarkup(project)}
        <div class="project-videos" role="group" aria-label="Demonstrações de ${project.name}" data-project-media>
          ${project.videos.map((video) => videoMarkup(video, project.name)).join("")}
        </div>
      </div>
    </article>`).join("");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.querySelectorAll("img[data-src]").forEach((img) => { img.src = img.dataset.src; });
      observer.unobserve(target);
    });
  }, { rootMargin: "160px 0px" });
  root.querySelectorAll("[data-project-media]").forEach((element) => imageObserver.observe(element));

  const callbacks = new WeakMap();
  const visibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, intersectionRatio }) => callbacks.get(target)(intersectionRatio >= 0.15));
  }, { threshold: 0.15 });

  root.querySelectorAll(".project-presentation-card").forEach((card, index) => {
    const project = projects[index];
    initShowcase(card.querySelector(".project-showcase"), project, visibilityObserver, callbacks);
    card.querySelectorAll(".project-video").forEach((player, videoIndex) => initVideo(player, project.videos[videoIndex]));
  });
}
