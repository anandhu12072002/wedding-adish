const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ——— Utilities ——— */

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function progressThrough(el) {
  const rect = el.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  if (total <= 0) return 0;
  return clamp(-rect.top / total, 0, 1);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/* ——— Reveal on enter ——— */

const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
);
revealEls.forEach((el) => revealObserver.observe(el));

window.requestAnimationFrame(() => {
  document.querySelectorAll(".hero .reveal").forEach((el) => {
    el.classList.add("is-visible");
  });
});

/* ——— Scroll scenes (same on mobile + desktop) ——— */

const progressBar = document.querySelector(".scroll-progress span");
const nav = document.querySelector(".nav");
const hero = document.querySelector(".hero");
const heroMedia = document.querySelector(".hero-media");
const heroContent = document.querySelector(".hero-content");
const scrollHint = document.querySelector(".scroll-hint");

const hScroll = document.querySelector(".h-scroll");
const hTrack = document.querySelector("[data-h-track]");
const momentCards = [...document.querySelectorAll(".h-card")];

const zoomPin = document.querySelector(".temple-pin");
const templeMedia = document.querySelector("[data-temple-media]");

let ticking = false;

function getHorizontalDistance() {
  if (!hTrack) return 0;
  const styles = getComputedStyle(hTrack);
  const paddingRight = parseFloat(styles.paddingRight) || 0;
  return Math.max(0, hTrack.scrollWidth - window.innerWidth + paddingRight * 0.2);
}

function updateScrollScenes() {
  const doc = document.documentElement;
  const pageProgress =
    doc.scrollTop / Math.max(1, doc.scrollHeight - window.innerHeight);

  if (progressBar) {
    progressBar.style.width = `${pageProgress * 100}%`;
  }

  if (nav && hero) {
    const pastHero = hero.getBoundingClientRect().bottom <= 80;
    nav.classList.toggle("is-scrolled", pastHero);
  }

  if (reduceMotion) return;

  /* 1 — Hero parallax + fade */
  if (hero && heroMedia && heroContent) {
    const rect = hero.getBoundingClientRect();
    const p = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
    heroMedia.style.transform = `translate3d(0, ${p * 28}%, 0) scale(${1 + p * 0.08})`;
    heroContent.style.transform = `translate3d(0, ${p * -40}px, 0)`;
    heroContent.style.opacity = String(1 - p * 1.15);
    if (scrollHint) scrollHint.style.opacity = String(0.65 * (1 - p * 2.2));
  }

  /* 2 — Moments horizontal rail (vertical scroll drives it) */
  if (hScroll && hTrack) {
    const p = progressThrough(hScroll);
    const distance = getHorizontalDistance();
    hTrack.style.transform = `translate3d(${-distance * p}px, 0, 0)`;

    if (momentCards.length) {
      const index = Math.min(
        momentCards.length - 1,
        Math.round(p * (momentCards.length - 1))
      );
      momentCards.forEach((card, i) => {
        card.classList.toggle("is-active", i === index);
      });
    }
  }

  /* 3 — Guruvayoor temple cinematic zoom */
  if (zoomPin && templeMedia) {
    const p = progressThrough(zoomPin);
    const scale = lerp(1, 1.22, p);
    const y = lerp(0, -4, p);
    templeMedia.style.transform = `translate3d(0, ${y}%, 0) scale(${scale})`;
  }
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    updateScrollScenes();
    ticking = false;
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => {
  updateScrollScenes();
});
updateScrollScenes();

if (momentCards[0]) momentCards[0].classList.add("is-active");
