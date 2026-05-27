/* ═══════════════════════════════════════════════
   SEIF NADER PORTFOLIO — script.js
   All interactions: loader, theme, nav, typing,
   scroll reveal, skill bars, filters, form, etc.
═══════════════════════════════════════════════ */

'use strict';

/* ── 1. DOM READY ──────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initNavbar();
  initHeroReveal();
  initTyping();
  initScrollReveal();
  initSkillBars();
  initProjectFilter();
  initContactForm();
  initScrollTop();
  initFooterYear();
});

/* ── 2. LOADER ─────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loader-text');
  const phrases = ['loading', 'building', 'compiling', 'ready!'];
  let i = 0;

  // Cycle phrases
  const phraseInterval = setInterval(() => {
    i++;
    if (i < phrases.length && loaderText) {
      loaderText.textContent = phrases[i];
    } else {
      clearInterval(phraseInterval);
    }
  }, 400);

  // Hide after 1.8s (matches loader-fill animation)
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loader) loader.classList.add('hidden');
      // Trigger hero reveal after loader fades
      setTimeout(triggerHeroReveal, 300);
    }, 1800);
  });

  // Fallback: hide even if load fires before DOMContentLoaded
  setTimeout(() => {
    if (loader) loader.classList.add('hidden');
    setTimeout(triggerHeroReveal, 300);
  }, 2400);
}

/* ── 3. THEME TOGGLE ───────────────────────── */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const icon   = document.getElementById('theme-icon');
  const html   = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(saved);

  toggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (icon) {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }
}

/* ── 4. NAVBAR ─────────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const overlay   = document.getElementById('mobile-overlay');
  const links     = document.querySelectorAll('.nav-link');

  // Scrolled class
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
    updateActiveLink();
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Hamburger toggle
  const openMenu = () => {
    navLinks?.classList.add('open');
    overlay?.classList.add('visible');
    overlay && (overlay.style.display = 'block');
    hamburger?.classList.add('open');
    hamburger?.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    navLinks?.classList.remove('open');
    overlay?.classList.remove('visible');
    hamburger?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!overlay?.classList.contains('visible')) {
        overlay && (overlay.style.display = 'none');
      }
    }, 300);
  };

  hamburger?.addEventListener('click', () => {
    if (navLinks?.classList.contains('open')) closeMenu();
    else openMenu();
  });

  overlay?.addEventListener('click', closeMenu);

  // Close on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) closeMenu();
    });
  });

  // Active link tracking
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        current = section.id;
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
}

/* ── 5. HERO REVEAL ────────────────────────── */
function initHeroReveal() {
  // Will be triggered after loader
}

function triggerHeroReveal() {
  const items = document.querySelectorAll('.hero-content [data-reveal]');
  items.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('animated');
    }, i * 150);
  });
}

/* ── 6. TYPING EFFECT ──────────────────────── */
function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'embedded systems.',
    'machine learning models.',
    'deep learning pipelines.',
    'real-time software.',
    'intelligent solutions.',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let isDeleting = false;
  let delay = 100;

  const type = () => {
    const current = phrases[phraseIdx];

    if (isDeleting) {
      el.textContent = current.slice(0, --charIdx);
      delay = 50;
    } else {
      el.textContent = current.slice(0, ++charIdx);
      delay = 100;
    }

    if (!isDeleting && charIdx === current.length) {
      isDeleting = true;
      delay = 1800; // Pause before deleting
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  };

  // Start after hero reveals
  setTimeout(type, 1600);
}

/* ── 7. SCROLL REVEAL ──────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');

  // Exclude hero items (handled separately)
  const nonHeroItems = Array.from(elements).filter(
    el => !el.closest('#hero')
  );

  if (!('IntersectionObserver' in window)) {
    // Fallback: reveal all immediately
    nonHeroItems.forEach(el => el.classList.add('animated'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  // Stagger siblings in the same parent
  nonHeroItems.forEach((el, i) => {
    const siblings = Array.from(el.parentElement?.querySelectorAll('[data-reveal]') || []);
    const siblingIdx = siblings.indexOf(el);
    if (siblingIdx > 0) {
      el.style.transitionDelay = `${siblingIdx * 0.1}s`;
    }
    observer.observe(el);
  });
}

/* ── 8. SKILL BARS ─────────────────────────── */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.getAttribute('data-width');
          // Slight delay for visual effect
          setTimeout(() => {
            fill.style.width = `${width}%`;
          }, 200);
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach(fill => observer.observe(fill));
}

/* ── 9. PROJECT FILTER ─────────────────────── */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const matches  = filter === 'all' || category === filter;

        if (matches) {
          card.classList.remove('hidden');
          // Smooth re-appear
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          });
        } else {
          card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => card.classList.add('hidden'), 250);
        }
      });
    });
  });
}

/* ── 10. CONTACT FORM ──────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.querySelector('#cf-name')?.value.trim();
    const email   = form.querySelector('#cf-email')?.value.trim();
    const message = form.querySelector('#cf-message')?.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showNote('Please fill in all required fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showNote('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate submission (replace with real endpoint)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending...</span>';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Sent!</span>';
      showNote(`Thanks ${name}! I'll get back to you at ${email} soon.`, 'success');
      form.reset();
      setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
        if (note) { note.textContent = ''; note.className = 'form-note'; }
      }, 4000);
    }, 1500);
  });

  function showNote(msg, type) {
    if (!note) return;
    note.textContent = msg;
    note.className = `form-note ${type}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

/* ── 11. SCROLL TO TOP ─────────────────────── */
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── 12. FOOTER YEAR ───────────────────────── */
function initFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ── 13. SMOOTH HOVER: PROJECT CARD GLOW ──── */
document.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.project-card').forEach(card => {
    const rect  = card.getBoundingClientRect();
    const glow  = card.querySelector('.project-card-glow');
    if (!glow) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.left = `${x - 125}px`;
    glow.style.top  = `${y - 125}px`;
  });
});

/* ── 14. PARALLAX: HERO ORBS ────────────────── */
window.addEventListener('mousemove', (e) => {
  const orbs = document.querySelectorAll('.orb');
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 8;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
}, { passive: true });
