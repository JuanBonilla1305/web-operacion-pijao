// ── FADE IN OBSERVER ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => observer.observe(el));

// ── ACTIVE NAV ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});

// ── VIDEO TABS ──
function showVideo(id) {
  document.querySelectorAll('.video-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.video-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}

// ── HAMBURGER MENU ──
const hamburger = document.querySelector('.nav-hamburger');
const navLinksEl = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
  });
}

// Close mobile menu on link click
navLinks.forEach(l => {
  l.addEventListener('click', () => navLinksEl.classList.remove('open'));
});

// ── STAGGER DELAY FOR CARDS ──
document.querySelectorAll('.mec-card, .galeria-card, .eq-card, .char-card').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
});
