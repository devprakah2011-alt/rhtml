// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateScrollProgress();
  revealOnScroll();
});

// SCROLL PROGRESS
function updateScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  bar.style.width = Math.min((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100, 100) + '%';
}

// REVEAL
function revealOnScroll() {
  document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('visible');
  });
}
window.addEventListener('load', () => { revealOnScroll(); });

// MOBILE NAV
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
if (hamburger) hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
if (mobileNavClose) mobileNavClose.addEventListener('click', () => mobileNav.classList.remove('open'));

// COUNTERS
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    const start = performance.now();
    const dur = 2200;
    (function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(ease * target);
      if (p < 1) requestAnimationFrame(step);
    })(start);
  });
}
const statsEl = document.getElementById('stats-section');
if (statsEl) {
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { animateCounters(); }
  }, { threshold: 0.3 }).observe(statsEl);
}

// FAQ
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// FORMS
function handleForm(formId, successId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '✓ Sent!';
      btn.style.background = '#0D5C3A';
      const s = document.getElementById(successId);
      if (s) s.style.display = 'block';
      setTimeout(() => {
        btn.innerHTML = orig; btn.disabled = false; btn.style.background = '';
        if (s) s.style.display = 'none';
        form.reset();
      }, 4000);
    }, 1400);
  });
}
handleForm('contactForm', 'contactSuccess');
handleForm('leadForm', 'leadSuccess');

// BLOG SEARCH
const searchInput = document.getElementById('blogSearch');
if (searchInput) {
  searchInput.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(c => {
      const t = c.querySelector('.blog-card-title')?.textContent.toLowerCase() || '';
      c.style.display = t.includes(q) ? '' : 'none';
    });
  });
}

// BLOG CATEGORY FILTER
function filterCat(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.className = 'cat-btn btn btn-outline-emerald';
    b.style.cssText = 'padding:8px 18px;font-size:13px;';
  });
  btn.className = 'cat-btn btn btn-emerald';
  btn.style.cssText = 'padding:8px 18px;font-size:13px;';
  document.querySelectorAll('.blog-card').forEach(c => {
    c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
  });
}

// STICKY BOTTOM (landing)
window.addEventListener('scroll', () => {
  const sb = document.getElementById('stickyBottom');
  if (sb) sb.style.display = window.scrollY > 700 ? 'flex' : 'none';
});

// TICKER CLONE
const ticker = document.querySelector('.ticker');
if (ticker) {
  ticker.innerHTML += ticker.innerHTML;
}

// STAGGER children
document.querySelectorAll('.stagger-children > *').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.08) + 's';
  el.classList.add('fade-up');
});
