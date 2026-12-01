const { gsap, ScrollTrigger } = window;

const revealSelector = [
  "[data-reveal]",
  ".portfolio-heading h2, .portfolio-heading .section-intro",
  ".services-intro > :is(h2, p), .services-demo",
  ".difference-top > *",
  ".process-heading :is(h2, p)",
  ".contact-copy > :is(h2, p)",
  ".footer-main > *, .footer-bottom",
].join(", ");

const ease = "power2.out";
const clearProps = "opacity,transform";

function playEntrance() {
  const root = document.documentElement;
  if (!root.classList.contains("intro-enabled")) return;
  if (window.scrollY > 12) {
    root.classList.remove("intro-enabled", "intro-fallback-started");
    return;
  }

  const order = (element) => Number(element.style.getPropertyValue("--intro-order"));
  const targets = gsap.utils.toArray("[data-enter]").sort((first, second) => order(first) - order(second));
  const fallback = targets[0].getAnimations?.().find(({ animationName }) => animationName === "cypher-intro");
  if (root.classList.contains("intro-fallback-started")
      || (fallback && fallback.currentTime >= fallback.effect.getTiming().delay)) return;

  const style = getComputedStyle(root);
  const y = parseFloat(style.getPropertyValue("--intro-y"));
  const duration = parseFloat(style.getPropertyValue("--intro-duration"));
  const stagger = parseFloat(style.getPropertyValue("--intro-stagger"));
  root.classList.remove("intro-enabled");

  gsap.fromTo(targets, { opacity: 0, y }, {
    opacity: 1,
    y: 0,
    duration,
    stagger,
    ease,
    clearProps,
  });
}

function setupReveals(context, seen) {
  const pending = gsap.utils.toArray(revealSelector).filter((element) => {
    if (!element.getClientRects().length) return false;
    if (element.getBoundingClientRect().top < window.innerHeight) seen.add(element);
    return !seen.has(element);
  });

  const reveal = context.add(null, (elements) => {
    const visible = elements.filter((element) => {
      element.classList.remove("is-reveal-pending");
      if (seen.has(element) || !element.getClientRects().length) return false;
      seen.add(element);
      const bounds = element.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top < window.innerHeight && !element.matches(":focus-within");
    });
    if (!visible.length) return;

    visible.forEach((element) => element.classList.add("is-revealing"));
    gsap.fromTo(visible, { opacity: 0, y: -34 }, {
      opacity: 1,
      y: 0,
      duration: 0.82,
      stagger: 0.11,
      ease,
      clearProps,
      onComplete: () => visible.forEach((element) => element.classList.remove("is-revealing")),
    });
  });

  ScrollTrigger.batch(pending, {
    start: "clamp(top 86%)",
    once: true,
    interval: 0.06,
    batchMax: 4,
    onEnter: reveal,
  });
  pending.forEach((element) => element.classList.add("is-reveal-pending"));

  return () => {
    pending.forEach((element) => element.classList.remove("is-reveal-pending", "is-revealing"));
  };
}

function setupProcess() {
  const anchor = document.querySelector("#processo");
  const section = anchor.querySelector(".process");
  const content = section.querySelector(".container");
  const steps = section.querySelector("[data-process-steps]");
  const fills = steps.querySelectorAll(".process-fill");
  const columns = window.matchMedia("(min-width: 681px)");
  const topOffset = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  // Let the top of the section scroll farther when the process content needs that space.
  const pinOffset = () => Math.min(topOffset(), window.innerHeight - content.offsetTop - content.offsetHeight);
  let mode;
  let processMotion;

  const sync = () => {
    const canPin = columns.matches && steps.offsetHeight + topOffset() <= window.innerHeight;
    const nextMode = canPin ? "pin" : columns.matches ? "horizontal" : "vertical";
    if (mode === nextMode) return;
    processMotion?.revert();
    mode = nextMode;

    processMotion = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "none", duration: 1 } });
      const scale = columns.matches ? "scaleX" : "scaleY";
      fills.forEach((fill) => timeline.to(fill, { [scale]: 1, force3D: false }));

      ScrollTrigger.create({
        id: "process-progress",
        animation: timeline,
        trigger: canPin ? anchor : steps,
        start: canPin ? () => `top ${pinOffset()}px` : "top 80%",
        end: canPin
          ? () => `clamp(top+=${gsap.utils.clamp(560, 860, window.innerHeight * 0.95)}px ${pinOffset()}px)`
          : "clamp(bottom 70%)",
        pin: canPin ? section : false,
        scrub: true,
        refreshPriority: 1,
      });
    });

    ScrollTrigger.refresh();
  };

  sync();
  const observer = new ResizeObserver(() => {
    sync();
    ScrollTrigger.refresh(true);
  });
  observer.observe(content);
  window.addEventListener("resize", sync);

  return () => {
    observer.disconnect();
    window.removeEventListener("resize", sync);
    processMotion.revert();
  };
}

export function initMotion() {
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const seen = new WeakSet();
  const root = document.documentElement;
  const query = root.classList.contains("motion-preview")
    ? "all"
    : "(prefers-reduced-motion: no-preference)";

  media.add(query, (context) => {
    playEntrance();
    const cleanupProcess = setupProcess();
    const cleanupReveals = setupReveals(context, seen);

    return () => {
      root.classList.remove("intro-enabled", "intro-fallback-started");
      cleanupReveals();
      cleanupProcess();
    };
  });
}
