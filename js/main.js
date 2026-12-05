gsap.registerPlugin(ScrollTrigger);

// ── Hero fade in on load ──────────────────────────────────────────
const heroEls = gsap.utils.toArray('#hero .hero-eyebrow, #hero .hero-title, #hero .hero-sub, #hero .hero-buttons, #hero .hero-photo');
if (heroEls.length) {
  gsap.from(heroEls, { opacity: 0, y: 12, duration: 0.35, stagger: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' });
}

// ── ScrollTrigger fade-ins with stagger for grids ─────────────────
gsap.utils.toArray('.services-grid .card').forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
    opacity: 0, y: 24, duration: 0.55, delay: i * 0.08, ease: 'power3.out',
  });
});

gsap.utils.toArray('.chapter-card').forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
    opacity: 0, x: -16, duration: 0.5, delay: i * 0.07, ease: 'power3.out',
  });
});

gsap.utils.toArray('.contact-item').forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
    opacity: 0, y: 16, duration: 0.45, delay: i * 0.07, ease: 'power3.out',
  });
});

gsap.utils.toArray('.fade-in').forEach(el => {
  if (el.closest('.services-grid') || el.closest('.chapters-grid') || el.closest('.contact-links') || el.closest('#closing-cta')) return;
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none none' },
    opacity: 0, y: 20, duration: 0.6, ease: 'power3.out',
  });
});

// ── Navbar scroll state ───────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Hamburger menu ────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ── Glass nav glider (IntersectionObserver) ───────────────────────
const glider      = document.getElementById('nav-glider');
const navLinkEls  = document.querySelectorAll('#nav-links li');
const sectionIds  = ['services', 'resources-teaser', 'testimonials', 'about', 'contact'];
const sections    = sectionIds.map(id => document.getElementById(id));

const moveGlider = (index) => {
  const target = navLinkEls[index];
  if (!target) return;
  glider.style.width = `${target.offsetWidth}px`;
  glider.style.transform = `translateX(${target.offsetLeft}px)`;
  glider.classList.add('visible');
};

const hideGlider = () => glider.classList.remove('visible');

const updateGlider = () => {
  if (!glider || !navLinkEls.length) return;
  const line = window.innerHeight * 0.35;
  let active = -1;
  sections.forEach((s, i) => {
    if (s && s.getBoundingClientRect().top <= line) active = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sectionIds.length - 1;
  if (active === -1) hideGlider(); else moveGlider(active);
};

let gliderTick = false;
window.addEventListener('scroll', () => {
  if (gliderTick) return;
  gliderTick = true;
  requestAnimationFrame(() => { updateGlider(); gliderTick = false; });
}, { passive: true });
window.addEventListener('resize', updateGlider);
window.addEventListener('load', updateGlider);
updateGlider();

// ── Cyber toggle → dark/light mode ───────────────────────────────
const cyberInput = document.getElementById('cyber-toggle-input');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  cyberInput.checked = true;
}

cyberInput.addEventListener('change', () => {
  if (cyberInput.checked) {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
  }
});
