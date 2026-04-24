/* ══════════════════════════════════════════
   SAMURAI JACK MARTIAL ARTS ACADEMY
   js/app.js — Hero Section
   ══════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

/* ── LENIS smooth scroll ─────────────────── */
const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ══════════════════════════════════════════
   LOADER
   ══════════════════════════════════════════ */

const loaderEl   = document.getElementById('loader');
const loaderFill = document.querySelector('.loader-fill');
const loaderGlow = document.querySelector('.loader-glow');
const loaderPct  = document.querySelector('.loader-pct');

const counter = { n: 0 };

gsap.to(counter, {
  n: 100,
  duration: 1.9,
  ease: 'power2.inOut',
  onUpdate() {
    const v = Math.round(counter.n);
    loaderFill.style.width   = v + '%';
    loaderGlow.style.left    = v + '%';
    loaderPct.textContent    = v + '%';
  },
  onComplete() {
    gsap.to(loaderEl, {
      opacity: 0,
      duration: 0.55,
      delay: 0.2,
      ease: 'power2.inOut',
      onComplete() {
        loaderEl.style.display = 'none';
        heroEntrance();
      }
    });
  }
});

/* ══════════════════════════════════════════
   CUSTOM CURSOR — 3 LAYER SYSTEM
   ══════════════════════════════════════════ */

const dotEl   = document.getElementById('cursor-dot');
const labelEl = document.getElementById('cursor-label');
const ringEl  = document.getElementById('cursor-ring');

// Raw mouse position (always current)
let mx = window.innerWidth / 2, my = window.innerHeight / 2;

// Lerped positions for label and ring
let lx = mx, ly = my;
let rx = mx, ry = my;

// Ring scale state
let ringScaleT = 1, ringScaleC = 1;

function lerp(a, b, f) { return a + (b - a) * f; }

// ── Raw mouse tracker ─────────────────────
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('mouseleave', () => {
  gsap.to([dotEl, labelEl, ringEl], { opacity: 0, duration: 0.3 });
});
document.addEventListener('mouseenter', () => {
  gsap.to([dotEl, labelEl, ringEl], { opacity: 1, duration: 0.3 });
});

// ── Ring scale: grow on interactive, shrink on text ──
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => { ringScaleT = 1.5; });
  el.addEventListener('mouseleave', () => { ringScaleT = 1.0; });
});
document.querySelectorAll('p, h1, h2, h3, li, .mf-sm, .mf-lg').forEach(el => {
  el.addEventListener('mouseenter', () => { ringScaleT = 0.5; });
  el.addEventListener('mouseleave', () => { ringScaleT = 1.0; });
});

// ── LAYER 1: rAF cursor tick via GSAP ticker ──
gsap.ticker.add(() => {
  // Label: lerp 0.06 (leads ring slightly)
  lx = lerp(lx, mx, 0.06);
  ly = lerp(ly, my, 0.06);

  // Ring: lerp 0.08
  rx = lerp(rx, mx, 0.08);
  ry = lerp(ry, my, 0.08);

  // Ring scale
  ringScaleC = lerp(ringScaleC, ringScaleT, 0.12);

  // Dot: instant, centered on hotspot
  gsap.set(dotEl,   { x: mx, y: my, xPercent: -50, yPercent: -50 });

  // Label: lerped, offset applied by inner span CSS
  gsap.set(labelEl, { x: lx, y: ly });

  // Ring: lerped + scaled, centered
  gsap.set(ringEl,  { x: rx, y: ry, xPercent: -50, yPercent: -50, scale: ringScaleC });
});

/* ══════════════════════════════════════════
   LAYER 2 — MAGNETIC BUTTONS
   Buttons and nav links pull toward cursor
   within 80px. Spring-return on mouseleave.
   ══════════════════════════════════════════ */

document.querySelectorAll('.nav-cta, .hero-cta, .tiers-cta, .nav a, .nav-cta').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = e.clientX - cx;
    const dy   = e.clientY - cy;
    const dist = Math.hypot(dx, dy);

    if (dist < 80) {
      gsap.to(el, {
        x:         dx * 0.3,
        y:         dy * 0.3,
        duration:  0.3,
        ease:      'power2.out',
        overwrite: 'auto'
      });
    }
  });

  el.addEventListener('mouseleave', () => {
    gsap.to(el, {
      x:        0,
      y:        0,
      duration: 0.8,
      ease:     'elastic.out(1.2, 0.4)'
    });
  });
});

// Hero CTA: 3D lift on mouseenter (same as close CTA)
const heroCta = document.querySelector('.hero-cta');
if (heroCta) {
  heroCta.addEventListener('mouseenter', () => {
    gsap.to(heroCta, { y: -4, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
  });
}

/* ══════════════════════════════════════════
   LAYER 3 — HERO MOUSE PARALLAX
   Headline drifts opposite to cursor (-15, -10px).
   Background drifts same direction (+8px).
   Very subtle lerp 0.04 — pure depth illusion.
   ══════════════════════════════════════════ */

const heroHeadlineEl = document.querySelector('.hero-headline');
const heroImgEl      = document.querySelector('.hero-img');

// Normalized mouse: -1 to +1
let hmx = 0, hmy = 0;

// Lerped output values
let htx = 0, hty = 0;   // headline
let hbx = 0, hby = 0;   // background

document.addEventListener('mousemove', e => {
  hmx = (e.clientX / window.innerWidth  - 0.5) * 2;
  hmy = (e.clientY / window.innerHeight - 0.5) * 2;
});

gsap.ticker.add(() => {
  // Only while hero is in view
  if (window.scrollY > window.innerHeight) return;

  // Headline drifts OPPOSITE to cursor
  htx = lerp(htx, -hmx * 15, 0.04);
  hty = lerp(hty, -hmy * 10, 0.04);

  // Background drifts SAME direction (diverges from headline = depth)
  hbx = lerp(hbx, hmx * 8, 0.04);
  hby = lerp(hby, hmy * 8, 0.04);

  gsap.set(heroHeadlineEl, { x: htx, y: hty });
  gsap.set(heroImgEl,      { x: hbx, y: hby });
});

/* ══════════════════════════════════════════
   SCROLL PROGRESS BAR
   ══════════════════════════════════════════ */

const progressFill = document.getElementById('progress-fill');
const progressDot  = document.getElementById('progress-dot');

ScrollTrigger.create({
  start: 'top top',
  end:   'bottom bottom',
  onUpdate(self) {
    const pct = self.progress * 100;
    progressFill.style.height = pct + '%';
    progressDot.style.top     = pct + '%';
  }
});

/* ══════════════════════════════════════════
   HEADER — blur on scroll
   ══════════════════════════════════════════ */

const headerEl = document.getElementById('header');

ScrollTrigger.create({
  start:      'top -70',
  onEnter:     () => headerEl.classList.add('scrolled'),
  onLeaveBack: () => headerEl.classList.remove('scrolled')
});

/* ══════════════════════════════════════════
   SPLITTING — char initialisation
   ══════════════════════════════════════════ */

Splitting();

const heroChars = gsap.utils.toArray('.hero-headline .char');

// Hold everything off-screen before entrance
gsap.set(heroChars,           { x: 80, skewX: 14, opacity: 0 });
gsap.set('.hero-cta',         { opacity: 0, y: 32 });
gsap.set('.scroll-indicator', { opacity: 0 });

/* ══════════════════════════════════════════
   HERO ENTRANCE (fires after loader)
   ══════════════════════════════════════════ */

function heroEntrance() {
  gsap.timeline({ defaults: { ease: 'power3.out' } })

    // Char-by-char: skew slides in from right
    .to(heroChars, {
      x: 0,
      skewX: 0,
      opacity: 1,
      stagger: 0.03,
      duration: 0.8
    })

    // CTA rises up
    .to('.hero-cta', {
      opacity: 1,
      y: 0,
      duration: 0.7
    }, '-=0.28')

    // Scroll indicator fades in
    .to('.scroll-indicator', {
      opacity: 1,
      duration: 0.55
    }, '-=0.18');
}

/* ══════════════════════════════════════════
   HERO SCROLL ANIMATIONS
   ══════════════════════════════════════════ */

// Text + CTA fades out and lifts as user scrolls down
gsap.to('.hero-content', {
  opacity: 0,
  y: -65,
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end:   '42% top',
    scrub: 1.3
  }
});

// Scroll indicator exits first
gsap.to('.scroll-indicator', {
  opacity: 0,
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end:   '18% top',
    scrub: 0.9
  }
});

// Background image: subtle scale parallax
gsap.to('.hero-img', {
  scale: 1.16,
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end:   'bottom top',
    scrub: 1.6
  }
});

/* ══════════════════════════════════════════
   LOGO — anime.js per-letter wobble on hover
   ══════════════════════════════════════════ */

(function initLogoAnime() {
  const logoEl = document.querySelector('.logo');

  // Split "SAMURAI JACK" into individual letter spans
  logoEl.innerHTML = [...logoEl.textContent].map(ch =>
    ch === ' '
      ? `<span class="lc" style="display:inline-block;width:0.32em"> </span>`
      : `<span class="lc" style="display:inline-block">${ch}</span>`
  ).join('');

  let isAnimating = false;

  logoEl.addEventListener('mouseenter', () => {
    if (isAnimating) return;
    isAnimating = true;

    anime({
      targets: '.lc',
      translateY: [0, -7, 3, 0],
      rotate:     [0, -6, 3, 0],
      duration:   550,
      delay:      anime.stagger(42, { from: 'first' }),
      easing:     'easeOutElastic(1, .55)',
      complete:   () => { isAnimating = false; }
    });
  });
})();

/* ══════════════════════════════════════════
   MARQUEE — scroll-driven
   ══════════════════════════════════════════ */

gsap.to('.mq-inner', {
  x: '-50%',
  ease: 'none',
  scrollTrigger: {
    trigger: '#marquee-belt',
    start:   'top bottom',
    end:     'bottom top',
    scrub:   0.4
  }
});

/* ══════════════════════════════════════════
   DISCIPLINES — split challenge text into words
   ══════════════════════════════════════════ */

document.querySelectorAll('.disc-challenge').forEach(el => {
  el.innerHTML = el.textContent.trim().split(/\s+/)
    .map(w => `<span class="wr">${w}</span>`).join(' ');
});

// Set initial hidden state for discipline chars + words
gsap.set('.disc-section .char', { x: 80, skewX: 14, opacity: 0 });
gsap.set('.wr',                  { opacity: 0, y: 16 });

/* ══════════════════════════════════════════
   DISCIPLINES — ScrollTrigger per section
   ══════════════════════════════════════════ */

document.querySelectorAll('.disc-section').forEach(section => {
  const chars = section.querySelectorAll('.char');
  const words = section.querySelectorAll('.wr');
  const accent = section.dataset.accent || '#C8102E';

  // Accent color tracks into progress bar as section enters viewport center
  ScrollTrigger.create({
    trigger:  section,
    start:    'top center',
    end:      'bottom center',
    onEnter:      () => setAccent(accent),
    onEnterBack:  () => setAccent(accent)
  });

  // Char entrance + word fade — fires once on scroll
  ScrollTrigger.create({
    trigger: section,
    start:   'top 62%',
    once:    true,
    onEnter() {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(chars, {
          x: 0, skewX: 0, opacity: 1,
          stagger:  0.03,
          duration: 0.8
        })
        .to(words, {
          opacity:  1,
          y:        0,
          stagger:  0.07,
          duration: 0.55,
          ease:     'power2.out'
        }, '-=0.25');
    }
  });
});

/* ══════════════════════════════════════════
   ACCENT COLOR TRACKER
   ══════════════════════════════════════════ */

function setAccent(color) {
  const fill = document.getElementById('progress-fill');
  const dot  = document.getElementById('progress-dot');
  fill.style.background  = color;
  fill.style.boxShadow   = `0 0 8px ${color}, 0 0 18px ${color}44`;
  dot.style.background   = color;
  dot.style.boxShadow    = `0 0 12px ${color}`;
}

// Reset to crimson when hero is in view
ScrollTrigger.create({
  trigger:     '#hero',
  start:       'top center',
  end:         'bottom center',
  onEnter:     () => setAccent('#C8102E'),
  onEnterBack: () => setAccent('#C8102E')
});

/* ══════════════════════════════════════════
   SECTION 3 — THE PATH (Stacking Cards)
   ══════════════════════════════════════════ */

// Cards 2 & 3 start below viewport
gsap.set('.path-card-2, .path-card-3', { yPercent: 100 });

// Accent: gold while path section is pinned
ScrollTrigger.create({
  trigger:     '.path-section',
  start:       'top center',
  end:         '+=300%',
  onEnter:     () => setAccent('#C9A84C'),
  onEnterBack: () => setAccent('#C9A84C')
});

// Main stacking timeline — pinned, 300vh scroll length
const pathTl = gsap.timeline({
  scrollTrigger: {
    trigger: '.path-section',
    start:   'top top',
    end:     '+=300%',
    scrub:   1,
    pin:     true
  }
});

// ── First transition (0 → 0.5): Card 2 rises, Card 1 scales back + parallaxes ──
pathTl
  .to('.path-card-2',     { yPercent:  0,   ease: 'none' }, 0)
  .to('.path-card-1',     { scale:     0.95, ease: 'none' }, 0)
  .to('.path-card-1-img', { yPercent: -20,  ease: 'none' }, 0)

// ── Second transition (0.5 → 1): Card 3 rises, Card 2 scales back + parallaxes ──
  .to('.path-card-3',     { yPercent:  0,   ease: 'none' }, 0.5)
  .to('.path-card-2',     { scale:     0.95, ease: 'none' }, 0.5)
  .to('.path-card-2-img', { yPercent: -20,  ease: 'none' }, 0.5)

// ── Card 3 internal parallax runs through second half ──
  .to('.path-card-3-img', { yPercent: -20,  ease: 'none' }, 0.5);

/* ══════════════════════════════════════════
   SECTION 4 — TESTIMONIALS
   ══════════════════════════════════════════ */

(function initTestimonials() {
  const stackEl = document.querySelector('.testi-stack');
  const cards   = [...document.querySelectorAll('.testi-card')];
  const dots    = [...document.querySelectorAll('.testi-dot')];
  const TOTAL   = cards.length;
  const THRESHOLD = 80;

  let activeIdx  = 0;
  let isDragging = false;
  let startX     = 0;
  let dragDelta  = 0;

  /* Slot 0 = active center, 1-2 = right fan, 3 = hidden back, 4-5 = left fan */
  const SLOTS = [
    { x: '0%',   rotation:   0, scale: 1.00, opacity: 1, zIndex: 10 },
    { x: '35%',  rotation:  10, scale: 0.92, opacity: 1, zIndex:  9 },
    { x: '60%',  rotation:  18, scale: 0.85, opacity: 1, zIndex:  8 },
    { x: '0%',   rotation:   0, scale: 0.60, opacity: 0, zIndex:  1 },
    { x: '-60%', rotation: -18, scale: 0.85, opacity: 1, zIndex:  8 },
    { x: '-35%', rotation: -10, scale: 0.92, opacity: 1, zIndex:  9 },
  ];

  function slot(cardIdx) {
    return ((cardIdx - activeIdx) % TOTAL + TOTAL) % TOTAL;
  }

  function cardAt(slotIdx) {
    return cards.find((_, i) => slot(i) === slotIdx);
  }

  function updateCards(animate) {
    cards.forEach((card, i) => {
      const cfg = SLOTS[slot(i)];
      const fn  = animate ? gsap.to : gsap.set;
      fn(card, {
        x:        cfg.x,
        rotation: cfg.rotation,
        scale:    cfg.scale,
        opacity:  cfg.opacity,
        zIndex:   cfg.zIndex,
        duration: animate ? 0.55 : 0,
        ease:     'back.out(1.4)',
        overwrite: 'auto'
      });
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
  }

  /* ── Initial layout (no animation) ─────── */
  updateCards(false);

  /* ── Drag helpers ───────────────────────── */
  const clientX = e => e.touches ? e.touches[0].clientX : e.clientX;

  function onStart(e) {
    isDragging = true;
    dragDelta  = 0;
    startX     = clientX(e);
    gsap.killTweensOf(cardAt(0));
  }

  function onMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    dragDelta = clientX(e) - startX;
    const progress = Math.min(Math.abs(dragDelta) / THRESHOLD, 1);

    /* Slide active card with finger/mouse */
    gsap.set(cardAt(0), { x: dragDelta, overwrite: 'auto' });

    /* Pull incoming card toward center */
    if (dragDelta < 0) {
      const incoming = cardAt(1);
      if (incoming) gsap.set(incoming, {
        x:        `${35 - 35 * progress}%`,
        rotation:  10 - 10 * progress,
        scale:     0.92 + 0.08 * progress,
        overwrite: 'auto'
      });
    } else if (dragDelta > 0) {
      const incoming = cardAt(5);
      if (incoming) gsap.set(incoming, {
        x:        `${-35 + 35 * progress}%`,
        rotation: -10 + 10 * progress,
        scale:     0.92 + 0.08 * progress,
        overwrite: 'auto'
      });
    }
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;

    if (Math.abs(dragDelta) >= THRESHOLD) {
      activeIdx = dragDelta < 0
        ? (activeIdx + 1) % TOTAL
        : (activeIdx - 1 + TOTAL) % TOTAL;
    }

    dragDelta = 0;
    updateCards(true);
  }

  /* Mouse */
  stackEl.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove',  onMove);
  window.addEventListener('mouseup',    onEnd);

  /* Touch */
  stackEl.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('touchmove',   onMove,  { passive: false });
  window.addEventListener('touchend',    onEnd);

  /* ── ScrollTrigger entrance ─────────────── */

  // Title chars: skew entrance
  const titleChars = gsap.utils.toArray('#testimonials .testi-title .char');
  gsap.set(titleChars, { x: 80, skewX: 14, opacity: 0 });

  ScrollTrigger.create({
    trigger: '#testimonials',
    start:   'top 70%',
    once:    true,
    onEnter() {
      gsap.to(titleChars, {
        x: 0, skewX: 0, opacity: 1,
        stagger: 0.025, duration: 0.8,
        ease: 'power3.out'
      });
    }
  });

  // Card stack: scale bloom entrance
  gsap.set(stackEl, { scale: 0.8, opacity: 0 });
  ScrollTrigger.create({
    trigger: '#testimonials',
    start:   'top 65%',
    once:    true,
    onEnter() {
      gsap.to(stackEl, {
        scale: 1, opacity: 1,
        duration: 0.85,
        ease: 'back.out(1.4)'
      });
    }
  });

  // Accent tracker: crimson while testimonials visible
  ScrollTrigger.create({
    trigger:     '#testimonials',
    start:       'top center',
    end:         'bottom center',
    onEnter:     () => setAccent('#C8102E'),
    onEnterBack: () => setAccent('#C8102E')
  });

})();

/* ══════════════════════════════════════════
   SECTION 5 — MEMBERSHIP TIERS
   ══════════════════════════════════════════ */

(function initTiers() {
  const stackEl = document.querySelector('.tiers-stack');
  const cards   = [...document.querySelectorAll('.tiers-card')];
  const dots    = [...document.querySelectorAll('.tiers-dot')];
  const TOTAL   = cards.length;   // 2
  const THRESHOLD = 80;

  let activeIdx  = 0;
  let isDragging = false;
  let startX     = 0;
  let dragDelta  = 0;

  /* Slot 0 = active center, slot 1 = fanned right */
  const SLOTS = [
    { x: '0%',  rotation:  0, scale: 1.00, opacity: 1, zIndex: 10 },
    { x: '35%', rotation: 10, scale: 0.92, opacity: 1, zIndex:  9 },
  ];

  function slot(cardIdx) {
    return ((cardIdx - activeIdx) % TOTAL + TOTAL) % TOTAL;
  }

  function cardAt(slotIdx) {
    return cards.find((_, i) => slot(i) === slotIdx);
  }

  function updateCards(animate) {
    cards.forEach((card, i) => {
      const cfg = SLOTS[slot(i)];
      const fn  = animate ? gsap.to : gsap.set;
      fn(card, {
        x:        cfg.x,
        rotation: cfg.rotation,
        scale:    cfg.scale,
        opacity:  cfg.opacity,
        zIndex:   cfg.zIndex,
        duration: animate ? 0.55 : 0,
        ease:     'back.out(1.4)',
        overwrite: 'auto'
      });
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
  }

  /* Initial layout */
  updateCards(false);

  /* ── Drag helpers ───────────────────────── */
  const clientX = e => e.touches ? e.touches[0].clientX : e.clientX;

  function onStart(e) {
    if (e.target.classList.contains('tiers-cta')) return;
    isDragging = true;
    dragDelta  = 0;
    startX     = clientX(e);
    gsap.killTweensOf(cardAt(0));
  }

  function onMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    dragDelta = clientX(e) - startX;
    const progress = Math.min(Math.abs(dragDelta) / THRESHOLD, 1);

    gsap.set(cardAt(0), { x: dragDelta, overwrite: 'auto' });

    if (dragDelta < 0) {
      const behind = cardAt(1);
      if (behind) gsap.set(behind, {
        x:        `${35 - 35 * progress}%`,
        rotation:  10 - 10 * progress,
        scale:     0.92 + 0.08 * progress,
        overwrite: 'auto'
      });
    }
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;

    if (Math.abs(dragDelta) >= THRESHOLD) {
      activeIdx = (activeIdx + 1) % TOTAL;
    }

    dragDelta = 0;
    updateCards(true);
  }

  /* Mouse */
  stackEl.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove',  onMove);
  window.addEventListener('mouseup',    onEnd);

  /* Touch */
  stackEl.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('touchmove',   onMove,  { passive: false });
  window.addEventListener('touchend',    onEnd);

  /* ── ScrollTrigger entrance ─────────────── */

  const titleChars = gsap.utils.toArray('#tiers .tiers-title .char');
  gsap.set(titleChars, { x: 80, skewX: 14, opacity: 0 });

  ScrollTrigger.create({
    trigger: '#tiers',
    start:   'top 70%',
    once:    true,
    onEnter() {
      gsap.to(titleChars, {
        x: 0, skewX: 0, opacity: 1,
        stagger: 0.025, duration: 0.8,
        ease: 'power3.out'
      });
    }
  });

  // Cards bloom in with stagger
  gsap.set(cards, { scale: 0.85, opacity: 0 });
  ScrollTrigger.create({
    trigger: '#tiers',
    start:   'top 65%',
    once:    true,
    onEnter() {
      updateCards(false);
      gsap.fromTo(cards,
        { scale: 0.85, opacity: 0 },
        {
          scale:    (i) => SLOTS[slot(i)].scale,
          opacity:  1,
          duration: 0.85,
          stagger:  0.1,
          ease:     'back.out(1.4)',
          overwrite: 'auto'
        }
      );
    }
  });

  // Accent: gold while tiers visible
  ScrollTrigger.create({
    trigger:     '#tiers',
    start:       'top center',
    end:         'bottom center',
    onEnter:     () => setAccent('#C9A84C'),
    onEnterBack: () => setAccent('#C9A84C')
  });

})();

/* ══════════════════════════════════════════
   SECTION 6 — MANIFESTO
   ══════════════════════════════════════════ */

// ── Per-line char entrance ────────────────

document.querySelectorAll('#manifesto .mf-line').forEach(line => {
  const chars = line.querySelectorAll('.char');
  gsap.set(chars, { x: 80, skewX: 14, opacity: 0 });

  ScrollTrigger.create({
    trigger: line,
    start:   'top 88%',
    once:    true,
    onEnter() {
      gsap.to(chars, {
        x:        0,
        skewX:    0,
        opacity:  1,
        stagger:  0.03,
        duration: 0.75,
        ease:     'power3.out'
      });
    }
  });
});

// ── Katana sticker — spring scale in, pre-rotated 45deg ──

gsap.set('#mf-katana', { rotation: 45, scale: 0, transformOrigin: 'center center' });
ScrollTrigger.create({
  trigger: '#mf-katana',
  start:   'top 88%',
  once:    true,
  onEnter() {
    gsap.to('#mf-katana', {
      scale:    1,
      duration: 0.7,
      ease:     'back.out(2.2)'
    });
  }
});

// ── Gold dot — spring scale in ───────────

gsap.set('#mf-dot', { scale: 0, transformOrigin: 'center center' });
ScrollTrigger.create({
  trigger: '#mf-dot',
  start:   'top 88%',
  once:    true,
  onEnter() {
    gsap.to('#mf-dot', {
      scale:    1,
      duration: 0.7,
      ease:     'back.out(2.2)'
    });
  }
});

// ── Accent tracker ───────────────────────

ScrollTrigger.create({
  trigger:     '#manifesto',
  start:       'top center',
  end:         'bottom center',
  onEnter:     () => setAccent('#C8102E'),
  onEnterBack: () => setAccent('#C8102E')
});

/* ══════════════════════════════════════════
   SECTION 7 — THE CLOSE
   ══════════════════════════════════════════ */

// ── Background parallax ──────────────────
gsap.to('.close-bg', {
  yPercent: 20,
  ease: 'none',
  scrollTrigger: {
    trigger: '#the-close',
    start:   'top bottom',
    end:     'bottom top',
    scrub:   true
  }
});

// ── Main entrance timeline ───────────────
(function initTheClose() {

  const line1Chars = [...document.querySelectorAll('#cl-1 .char')];
  const line2Chars = [...document.querySelectorAll('#cl-2 .char')];
  const line3Chars = [...document.querySelectorAll('#cl-3 .char')];

  // Set all hidden
  gsap.set([...line1Chars, ...line2Chars, ...line3Chars], { x: 80, skewX: 14, opacity: 0 });
  gsap.set('#close-divider',  { opacity: 0, scaleX: 0, transformOrigin: 'center' });
  gsap.set('#close-cta',      { opacity: 0, y: 30 });
  gsap.set('#close-reassure', { opacity: 0, y: 16 });

  ScrollTrigger.create({
    trigger: '#the-close',
    start:   'top 80%',
    once:    true,
    onEnter() {

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Line 1 — chars stagger
      tl.to(line1Chars, {
        x: 0, skewX: 0, opacity: 1,
        stagger:  0.03,
        duration: 0.75
      })

      // Line 2 — 0.3s after line 1 starts
      .to(line2Chars, {
        x: 0, skewX: 0, opacity: 1,
        stagger:  0.03,
        duration: 0.75
      }, '+=0.05')

      // Line 3 (crimson) — extra 0.5s pause for impact
      .to(line3Chars, {
        x: 0, skewX: 0, opacity: 1,
        stagger:  0.03,
        duration: 0.75
      }, '+=0.5')

      // Divider sweeps in
      .to('#close-divider', {
        opacity: 1,
        scaleX:  1,
        duration: 0.55,
        ease:    'power2.out'
      }, '-=0.1')

      // CTA rises up
      .to('#close-cta', {
        opacity:  1,
        y:        0,
        duration: 0.65,
        ease:     'back.out(1.4)'
      }, '-=0.1')

      // Reassurance fades last
      .to('#close-reassure', {
        opacity:  1,
        y:        0,
        duration: 0.5
      }, '-=0.2');
    }
  });

  // ── CTA: magnetic + 3D lift ──────────────
  const ctaEl = document.getElementById('close-cta');

  ctaEl.addEventListener('mousemove', e => {
    const rect = ctaEl.getBoundingClientRect();
    const dx   = e.clientX - (rect.left + rect.width  / 2);
    const dy   = e.clientY - (rect.top  + rect.height / 2);
    const dist = Math.hypot(dx, dy);

    if (dist < 80) {
      gsap.to(ctaEl, {
        x:         dx * 0.3,
        y:         dy * 0.3,
        duration:  0.3,
        ease:      'power2.out',
        overwrite: 'auto'
      });
    }
  });

  ctaEl.addEventListener('mouseenter', () => {
    gsap.to(ctaEl, {
      y:         -4,
      duration:  0.25,
      ease:      'power2.out',
      overwrite: 'auto'
    });
  });

  ctaEl.addEventListener('mouseleave', () => {
    gsap.to(ctaEl, {
      x:        0,
      y:        0,
      duration: 0.8,
      ease:     'elastic.out(1.2, 0.4)'
    });
  });

  // ── Accent tracker ───────────────────────
  ScrollTrigger.create({
    trigger:     '#the-close',
    start:       'top center',
    end:         'bottom center',
    onEnter:     () => setAccent('#C8102E'),
    onEnterBack: () => setAccent('#C8102E')
  });

})();
