/**
 * Better Off® Studio (BO®S) — Wireframe Globe Preloader -> Ivory Editorial + Giant Cropped Marquee
 * Editable Content & Motion Configuration
 */
const HERO_CONFIG = {
  brandName: 'Better Off',
  nav1: 'Overview',
  nav2: 'Work',
  nav3: 'Feed',
  navPricing: 'Pricing',
  asideCopy: 'Pick a plan, submit a job request, and your project will kickoff within 24 hours.',
  exploreLabel: 'Explore Plans',
  stmtLine1: 'Premium quality creative at lean rates',
  stmtLine2: 'for growing businesses. Packaged as',
  stmtLine3: 'subscriptions or bundled projects.',
  marqueeWord1: 'SUBSCRIBE',
  marqueeWord2: 'BUNDLED',
  preloaderHoldMs: 650,
  curtainLiftMs: 780,
  projects: {
    mobile: {
      tag: 'CASE STUDY · SUBSCRIPTION SPRINT',
      title: 'Kinetix Mobile OS & App Suite',
      desc: 'Designed 40+ custom tactile icons, motion transitions, and core product flows in 3 weeks under an active Pro Studio subscription.'
    },
    hardware: {
      tag: 'CASE STUDY · BUNDLED LAUNCH',
      title: 'FieldUnit Modular Hardware System',
      desc: 'End-to-end industrial art direction, photorealistic renders, packaging, and e-commerce flagship delivered on a fixed 5-week bundle.'
    }
  }
};

window.HERO_CONFIG = HERO_CONFIG;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function applyContentConfig() {
  document.querySelectorAll('[data-content]').forEach((el) => {
    const key = el.getAttribute('data-content');
    if (typeof HERO_CONFIG[key] === 'string') {
      el.textContent = HERO_CONFIG[key];
    }
  });
}

let timers = [];
function runGlobeIntro() {
  const preloader = document.getElementById('globePreloader');
  const hero = document.querySelector('.ivory-hero');
  if (!preloader || !hero) return;

  timers.forEach((id) => clearTimeout(id));
  timers = [];

  if (prefersReducedMotion.matches) {
    preloader.classList.add('is-lifting');
    hero.classList.add('is-revealed');
    return;
  }

  hero.classList.remove('is-revealed');
  preloader.style.transition = 'none';
  preloader.classList.remove('is-lifting');
  void preloader.offsetWidth;
  preloader.style.transition = '';

  // Frame 2 -> Frame 3: Lift dark #141414 curtain upward exposing warm ivory #E6E7DF from bottom up
  timers.push(
    setTimeout(() => {
      preloader.classList.add('is-lifting');
    }, HERO_CONFIG.preloaderHoldMs)
  );

  // Frame 4 -> Frame 6: Trigger line-mask editorial statement + rising horizontal giant marquee
  timers.push(
    setTimeout(() => {
      hero.classList.add('is-revealed');
    }, HERO_CONFIG.preloaderHoldMs + HERO_CONFIG.curtainLiftMs * 0.68)
  );
}

// Smooth 60fps Horizontally Moving Giant Marquee with Hover Slowdown & Scroll-Velocity Boost
function initGiantMarquee() {
  const track = document.getElementById('marqueeTrack');
  const band = document.querySelector('.giant-marquee-band');
  if (!track || !band || prefersReducedMotion.matches) return;

  let offset = -Math.round(window.innerWidth * 0.075);
  let baseSpeed = 0.85; // px per frame steady leftward glide matching Frames 4 -> 5 -> 6
  let hoverFactor = 1;
  let scrollBoost = 0;
  let lastScrollY = window.scrollY;

  band.addEventListener('pointerenter', () => {
    hoverFactor = 0.32;
  });
  band.addEventListener('pointerleave', () => {
    hoverFactor = 1;
  });

  window.addEventListener(
    'scroll',
    () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(5.5, dy * 0.14);
    },
    { passive: true }
  );

  function step() {
    const firstGroup = track.querySelector('.marquee-group');
    const groupWidth = firstGroup ? firstGroup.offsetWidth : 1200;

    scrollBoost *= 0.92;
    offset -= baseSpeed * hoverFactor + scrollBoost;

    if (Math.abs(offset) >= groupWidth) {
      offset += groupWidth;
    }

    track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

// Interactive Nav Highlighting, Plan Mode Switcher & Modal
function initInteractions() {
  const replayLink = document.getElementById('replayGlobeLink');
  replayLink?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'auto' });
    runGlobeIntro();
  });

  // Nav active state
  const navLinks = document.querySelectorAll('.center-nav-links a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

  // Subscription vs Bundled Project Pricing Toggle
  const priceCore = document.getElementById('priceCore');
  const pricePro = document.getElementById('pricePro');
  document.querySelectorAll('[data-plan-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-plan-mode]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const mode = btn.getAttribute('data-plan-mode');
      if (mode === 'bundled') {
        if (priceCore) priceCore.innerHTML = '$6,500<span>/sprint</span>';
        if (pricePro) pricePro.innerHTML = '$11,200<span>/bundle</span>';
      } else {
        if (priceCore) priceCore.innerHTML = '$4,800<span>/mo</span>';
        if (pricePro) pricePro.innerHTML = '$7,600<span>/mo</span>';
      }
    });
  });

  // Project Tile & Plan Kickoff Modal
  const modal = document.getElementById('studioModal');
  const closeBtn = document.getElementById('studioModalClose');
  const tagEl = document.getElementById('studioModalTag');
  const titleEl = document.getElementById('studioModalTitle');
  const descEl = document.getElementById('studioModalDesc');
  const form = document.getElementById('kickoffForm');
  const confirmEl = document.getElementById('kickoffConfirm');

  function openModal(tag, title, desc) {
    if (!modal) return;
    if (tagEl) tagEl.textContent = tag;
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (confirmEl) confirmEl.textContent = '';
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('.inline-media-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const key = tile.getAttribute('data-project');
      const proj = HERO_CONFIG.projects[key];
      if (proj) openModal(proj.tag, proj.title, proj.desc);
    });
  });

  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-select-plan');
      openModal(
        '24-HOUR KICKOFF',
        `Kickoff with ${planName}`,
        'Share your email and top priority below — your creative director will set up your workspace today.'
      );
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (confirmEl) {
      confirmEl.textContent = `Kickoff slot reserved for ${data.get('email')} — check your inbox shortly.`;
    }
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyContentConfig();
  initInteractions();
  initGiantMarquee();
  runGlobeIntro();
});
