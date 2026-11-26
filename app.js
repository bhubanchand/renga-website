document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const parallaxImg = document.getElementById('parallaxImg');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ticking = false;
  const updateOnScroll = () => {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0 && progress) {
      progress.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', y > 30);
    }
    if (!reduceMotion && parallaxImg && y < window.innerHeight * 1.2) {
      parallaxImg.style.transform = `scale(${1 + y * 0.00022}) translateY(${y * 0.14}px)`;
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });
  updateOnScroll();

  // Luxury Mega Menu (hover + click + Escape)
  const navItems = document.querySelectorAll('.nav-item.has-mega');
  let closeTimer = null;

  const closeAllMega = () => {
    navItems.forEach((item) => {
      item.classList.remove('is-open');
      const btn = item.querySelector('.nav-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  };

  navItems.forEach((item) => {
    const trigger = item.querySelector('.nav-trigger');
    item.addEventListener('mouseenter', () => {
      clearTimeout(closeTimer);
      closeAllMega();
      item.classList.add('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    });
    item.addEventListener('mouseleave', () => {
      closeTimer = setTimeout(closeAllMega, 140);
    });
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.classList.contains('is-open');
        closeAllMega();
        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) closeAllMega();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllMega();
  });

  // Mobile Drawer
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    const toggleDrawer = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => toggleDrawer(!drawer.classList.contains('is-open')));
    drawer.addEventListener('click', (e) => { if (e.target === drawer) toggleDrawer(false); });
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => toggleDrawer(false)));
  }

  // Staggered Scroll Reveals
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
  }

  // Global Presence point <-> list synchronization
  const points = document.querySelectorAll('.presence-point');
  const rows = document.querySelectorAll('.presence-row');
  if (points.length && rows.length) {
    const activateHub = (hubId) => {
      points.forEach((p) => p.classList.toggle('is-active', p.dataset.hub === hubId));
      rows.forEach((r) => r.classList.toggle('is-active', r.dataset.hub === hubId));
    };
    points.forEach((p) => {
      p.addEventListener('mouseenter', () => activateHub(p.dataset.hub));
      p.addEventListener('focus', () => activateHub(p.dataset.hub));
      p.addEventListener('click', () => activateHub(p.dataset.hub));
    });
    rows.forEach((r) => {
      r.addEventListener('mouseenter', () => activateHub(r.dataset.hub));
      r.addEventListener('click', () => activateHub(r.dataset.hub));
    });
  }

  // Delivery step highlight
  const stepCards = document.querySelectorAll('.pipeline-step');
  stepCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      stepCards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
    });
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.classList.add('is-visible');
      contactForm.reset();
    });
  }
});
