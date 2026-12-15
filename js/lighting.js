/* ==========================================================================
   REDSUN SCROLL ANIMATION LIGHTING ENGINE (60fps GPU-composited)
   Drives:
   1. Top Solar Progress Filament
   2. Hero Solar Eclipse Arc expansion + glow pulse on scroll
   3. Overlapping SaaS Dashboard perspective flatten (10deg -> 0deg)
   4. Vertical Orange Funnel Beam intensification on scroll
   5. Scroll Reveal Animations + Cursor-Tracking Solar Spotlight Cards
   ========================================================================== */

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initRedSunLighting() {
  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const dashWrap = document.getElementById('hero-dashboard-wrap');
  const funnelCard = document.getElementById('funnel-card');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function update() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // 1. Scroll filament progress
    root.style.setProperty('--scroll-p', clamp(y / maxScroll, 0, 1).toFixed(4));

    // 2. Sticky Glass Navbar
    if (header) header.classList.toggle('is-scrolled', y > 24);

    if (!prefersReduced) {
      // 3. Hero Rising-Sun Eclipse Arc + Overlapping Dashboard 3D -> Flat Lock
      if (dashWrap) {
        const rect = dashWrap.getBoundingClientRect();
        const start = vh * 0.94;
        const end = vh * 0.14;
        const p = clamp((start - rect.top) / (start - end), 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);

        const tilt = (1 - eased) * 10;
        const scale = 0.955 + eased * 0.045;
        const eclipseScale = 0.96 + Math.sin(p * Math.PI) * 0.1;
        const eclipseGlow = 0.72 + eased * 0.42;

        root.style.setProperty('--dash-tilt', `${tilt.toFixed(2)}deg`);
        root.style.setProperty('--dash-scale', scale.toFixed(4));
        root.style.setProperty('--eclipse-scale', eclipseScale.toFixed(3));
        root.style.setProperty('--eclipse-glow', eclipseGlow.toFixed(3));
      }

      // 4. Bento Vertical Orange Funnel Spotlight intensification as card enters center
      if (funnelCard) {
        const rect = funnelCard.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height * 0.4 - vh * 0.5);
        const intensity = clamp(1 - dist / (vh * 0.75), 0.38, 1);
        root.style.setProperty('--funnel-intensity', intensity.toFixed(3));
      }
    } else {
      root.style.setProperty('--dash-tilt', '0deg');
      root.style.setProperty('--dash-scale', '1');
      root.style.setProperty('--funnel-intensity', '0.95');
    }

    // Active navbar highlight
    let currentId = '';
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= vh * 0.4 && r.bottom >= vh * 0.18) {
        currentId = sec.id;
      }
    }
    if (currentId) {
      for (const link of navLinks) {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Cursor-Tracking Warm Solar Spotlight on Cards
  document.querySelectorAll('.solar-card').forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      },
      { passive: true }
    );
  });
}
