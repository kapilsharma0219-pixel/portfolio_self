// =========================================================
// YEAR
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// THEME TOGGLE (persists for the session)
// =========================================================
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const icon = themeToggle.querySelector('.toggle-icon');

function setTheme(mode) {
  root.setAttribute('data-theme', mode);
  icon.textContent = mode === 'dark' ? '☀️' : '🌙';
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(prefersDark ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// =========================================================
// MOBILE NAV
// =========================================================
const burger = document.getElementById('nav-burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// =========================================================
// ACTIVE NAV LINK ON SCROLL
// =========================================================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('[data-nav]');

function setActiveNav() {
  let currentId = sections[0].id;
  const scrollPos = window.scrollY + window.innerHeight * 0.3;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', setActiveNav);
setActiveNav();

// =========================================================
// SCROLL REVEAL
// =========================================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================================
// PROJECT FILTER
// =========================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const tags = card.dataset.tags.split(' ');
      const match = filter === 'all' || tags.includes(filter);
      card.classList.toggle('hidden', !match);
    });
  });
});

// =========================================================
// CONTACT FORM (front-end only — no backend wired up)
// =========================================================
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // This demo just confirms the message locally.
  // To actually send messages, connect this to a service like
  // Formspree, EmailJS, or your own backend endpoint.
  status.textContent = 'Thanks — your message looks good! (Demo form: connect a backend or service like Formspree to actually send it.)';
  form.reset();

  setTimeout(() => { status.textContent = ''; }, 6000);
});
