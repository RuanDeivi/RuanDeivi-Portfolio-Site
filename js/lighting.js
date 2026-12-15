/* ==========================================================================
   SCROLL ANIMATION LIGHTING ENGINE (60fps GPU-composited)
   Drives:
   1. Top Scroll Filament Progress
   2. Hero Volumetric Lamp Beam spread + intensity on scroll
   3. 3D SaaS Showcase Stage perspective tilt (14deg -> 0deg) + rim backlight
   4. Section Horizon Rim Lights (--section-light: 0 -> 1)
   5. Sticky WinAudit Story Scroll-Sync
   6. Cursor-Tracking Spotlight Cards (--mx, --my)
   7. Subtle Ambient Light-Dust Particles Canvas
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initLightingEngine() {
  const root = document.documentElement;
  const header = document.getElementById('site-header');
  const heroSection = document.getElementById('inicio');
  const stageWrap = document.getElementById('showcase-stage-wrap');
  const litSections = Array.from(document.querySelectorAll('.lit-section'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  let ticking = false;
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function updateScrollLighting() {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const globalProgress = clamp(scrollY / docHeight, 0, 1);

    scrollVelocity = clamp(Math.abs(scrollY - lastScrollY) * 0.06, 0, 4);
    lastScrollY = scrollY;

    // 1. Global Scroll Progress Bar
    root.style.setProperty('--scroll-progress', globalProgress.toFixed(4));

    // 2. Sticky Header Glass Activation
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    // 3. Hero Lamp Beam & 3D SaaS Showcase Stage Animation
    if (!prefersReducedMotion && heroSection && stageWrap) {
      const stageRect = stageWrap.getBoundingClientRect();
      // Progress goes 0 -> 1 as showcase moves from below center to upper focus
      const start = vh * 0.92;
      const end = vh * 0.16;
      const stageProgress = clamp((start - stageRect.top) / (start - end), 0, 1);

      // Ease out cubic for smooth deceleration into flat lock
      const eased = 1 - Math.pow(1 - stageProgress, 3);
      const tiltDeg = (1 - eased) * 14.5;
      const scaleVal = 0.935 + eased * 0.065;
      const glowVal = 0.28 + eased * 0.72;

      root.style.setProperty('--stage-tilt', `${tiltDeg.toFixed(2)}deg`);
      root.style.setProperty('--stage-scale', scaleVal.toFixed(4));
      root.style.setProperty('--stage-glow', glowVal.toFixed(3));

      // Lamp beam widens subtly as you begin scrolling through hero
      const heroProgress = clamp(scrollY / Math.max(1, heroSection.offsetHeight * 0.65), 0, 1);
      const beamSpread = 0.94 + Math.sin(heroProgress * Math.PI) * 0.24;
      const beamOpacity = clamp(0.95 - heroProgress * 0.32, 0.45, 1);

      root.style.setProperty('--hero-progress', heroProgress.toFixed(3));
      root.style.setProperty('--beam-spread', beamSpread.toFixed(3));
      root.style.setProperty('--beam-opacity', beamOpacity.toFixed(3));
    } else {
      root.style.setProperty('--stage-tilt', '0deg');
      root.style.setProperty('--stage-scale', '1');
      root.style.setProperty('--stage-glow', '0.75');
    }

    // 4. Section Horizon Rim Lights & Active Nav Link
    let activeId = '';
    for (const sec of litSections) {
      const rect = sec.getBoundingClientRect();
      // Distance from section top to upper-middle viewport
      const centerDist = Math.abs(rect.top - vh * 0.36);
      const light = clamp(1 - centerDist / (vh * 0.72), 0, 1);
      sec.style.setProperty('--section-light', light.toFixed(3));

      if (rect.top <= vh * 0.42 && rect.bottom >= vh * 0.2) {
        activeId = sec.id;
      }
    }

    if (activeId) {
      for (const link of navLinks) {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${activeId}`);
      }
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollLighting);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  updateScrollLighting();

  // 5. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Cursor-Tracking Spotlight Cards (Linear / Raycast style)
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      },
      { passive: true }
    );
  });

  // 7. Ambient Light-Dust Canvas
  if (!prefersReducedMotion) {
    initAmbientParticles(() => {
      scrollVelocity *= 0.92;
      return scrollVelocity;
    });
  }
}

function initAmbientParticles(getVelocity) {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(44, Math.max(18, Math.floor(width / 34)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(Math.random() * 0.25 + 0.08),
      alpha: Math.random() * 0.45 + 0.15,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const vel = getVelocity();
    const styles = getComputedStyle(document.documentElement);
    const beamRgb = styles.getPropertyValue('--beam-rgb').trim() || '20, 226, 210';

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy - vel * 0.35;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${beamRgb}, ${p.alpha})`;
      ctx.fill();
    }

    window.requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.requestAnimationFrame(frame);
}
