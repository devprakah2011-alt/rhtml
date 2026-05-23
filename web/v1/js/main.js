// ============ NAVIGATION ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }
  updateScrollProgress();
  revealOnScroll();
  updateActiveNav();
});

if (hamburger) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
}
if (mobileNavClose) {
  mobileNavClose.addEventListener('click', () => mobileNav.classList.remove('open'));
}

// ============ SCROLL PROGRESS ============
function updateScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  bar.style.width = Math.min(scrolled, 100) + '%';
}

// ============ REVEAL ON SCROLL ============
function revealOnScroll() {
  document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('load', revealOnScroll);

// ============ ACTIVE NAV ============
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// ============ COUNTER ANIMATION ============
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const countersObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); countersObserver.disconnect(); } });
}, { threshold: 0.3 });
const statsSection = document.getElementById('stats');
if (statsSection) countersObserver.observe(statsSection);

// ============ FAQ ============
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ============ TESTIMONIAL SLIDER ============
let currentSlide = 0;
const slides = document.querySelectorAll('.testi-slide');
const dots = document.querySelectorAll('.testi-dot');

function goToSlide(n) {
  if (!slides.length) return;
  slides.forEach((s, i) => {
    s.style.display = i === n ? 'block' : 'none';
    s.style.opacity = i === n ? '1' : '0';
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === n));
  currentSlide = n;
}

function nextSlide() {
  goToSlide((currentSlide + 1) % slides.length);
}

if (slides.length) {
  goToSlide(0);
  setInterval(nextSlide, 5000);
  dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(i)));
}

// ============ FORM HANDLING ============
function handleForm(formId, successId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ Sent!';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
      const success = document.getElementById(successId);
      if (success) success.style.display = 'block';
      setTimeout(() => {
        btn.textContent = orig;
        btn.disabled = false;
        btn.style.background = '';
        if (success) success.style.display = 'none';
        form.reset();
      }, 4000);
    }, 1500);
  });
}
handleForm('contactForm', 'contactSuccess');
handleForm('leadForm', 'leadSuccess');

// ============ PAGE NAVIGATION ============
function showPage(id) {
  document.querySelectorAll('.page-section').forEach(p => p.style.display = 'none');
  const page = document.getElementById('page-' + id);
  if (page) { page.style.display = 'block'; window.scrollTo(0, 0); revealOnScroll(); }
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.querySelector(`.nav-links a[data-page="${id}"]`);
  if (navLink) navLink.classList.add('active');
  if (mobileNav) mobileNav.classList.remove('open');
}

// Blog navigation
function showBlogDetail(slug) {
  showPage('blog-detail');
}
function backToBlog() { showPage('blog'); }

// ============ SEARCH ============
const searchInput = document.getElementById('blogSearch');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(card => {
      const title = card.querySelector('.blog-title')?.textContent.toLowerCase() || '';
      card.style.display = title.includes(q) ? '' : 'none';
    });
  });
}

// ============ SMOOTH STAGGER ============
document.querySelectorAll('.stagger > *').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.1) + 's';
  el.classList.add('fade-up');
});

// ============ CURSOR GLOW (desktop) ============
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = 'position:fixed;width:400px;height:400px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(139,92,246,0.06) 0%,transparent 70%);transform:translate(-50%,-50%);z-index:0;transition:all 0.15s ease;top:-200px;left:-200px;';
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}
