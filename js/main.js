document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── NAVBAR scroll state ──────────────────────────────────────
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 60);
  }, { passive: true });

  // ─── MOBILE MENU ─────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('drawer');

  function openDrawer() {
    drawer.classList.add('drawer--open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }

  function closeDrawer() {
    drawer.classList.remove('drawer--open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  }

  hamburger.addEventListener('click', () => {
    drawer.classList.contains('drawer--open') ? closeDrawer() : openDrawer();
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      drawer.classList.contains('drawer--open') &&
      !drawer.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeDrawer();
    }
  });

  // ─── SCROLL REVEAL (Intersection Observer) ───────────────────
  if (!prefersReducedMotion) {
    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        // Stagger siblings inside grid containers
        const grid = el.closest('.coleccion__grid, .lookbook__grid');
        if (grid) {
          const siblings = Array.from(grid.querySelectorAll('.reveal'));
          const idx = siblings.indexOf(el);
          el.style.transitionDelay = `${idx * 80}ms`;
        }

        el.classList.add('revealed');
        observer.unobserve(el);
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -32px 0px',
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Skip animations — show everything immediately
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
  }

  // ─── HERO load animations ─────────────────────────────────────
  // Handled by CSS keyframes; prefers-reduced-motion handled via CSS media query.
  // JS only removes the animation-play-state pause if needed (none needed — CSS handles it).
});
