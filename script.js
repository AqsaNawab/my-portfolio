/* ---------- Helpers ---------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- Mobile navigation ---------- */
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

// Close the menu after choosing a link or pressing Escape
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// Highlight the nav link for the section in view
const links = [...nav.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

/* ---------- Projects (data lives in projects.js) ---------- */
const CARD_COLORS = ['c-indigo', 'c-teal', 'c-amber'];
const STATUS_LABEL = { live: 'Live', wip: 'In progress' };

function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;
  grid.textContent = '';

  (window.PROJECTS || []).forEach((p, i) => {
    const card = el('article', 'card project ' + CARD_COLORS[i % CARD_COLORS.length]);

    const num = el('span', 'project-num', String(i + 1).padStart(2, '0'));
    num.setAttribute('aria-hidden', 'true');
    const status = p.status === 'live' ? 'live' : 'wip';
    const top = el('div', 'project-top');
    top.append(num, el('span', 'status ' + status, STATUS_LABEL[status]));

    card.append(top, el('h3', '', p.title), el('p', '', p.description));

    const stack = el('ul', 'stack');
    (p.stack || []).forEach((tech) => stack.append(el('li', '', tech)));
    card.append(stack);

    const buttons = [['View code →', p.github], ['Live demo →', p.demo]].filter(([, url]) => url);
    if (buttons.length) {
      const box = el('div', 'project-links');
      buttons.forEach(([label, url]) => {
        const a = el('a', 'link', label);
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        box.append(a);
      });
      card.append(box);
    }

    grid.append(card);
  });
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  if (reduceMotion) return;

  const targets = document.querySelectorAll([
    '.section > .container > .kicker',
    '.section > .container > h2',
    '.section > .container > .section-intro',
    '#about p',
    '.card',
    '.timeline-item',
    '.cta'
  ].join(', '));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      observer.unobserve(target);
      target.classList.add('in');
      const delay = parseInt(target.style.getPropertyValue('--d'), 10) || 0;
      // Remove the helper classes afterwards so hover effects work normally
      setTimeout(() => target.classList.remove('reveal', 'in'), 900 + delay);
    });
  }, { threshold: 0.15 });

  targets.forEach((target) => {
    const index = [...target.parentElement.children].indexOf(target);
    target.style.setProperty('--d', Math.min(index, 5) * 90 + 'ms');
    target.classList.add('reveal');
    observer.observe(target);
  });
}

/* ---------- Scroll progress bar ---------- */
function setupProgress() {
  const bar = el('div', 'progress');
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  let waiting = false;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? (window.scrollY / max) * 100 + '%' : '0%';
    waiting = false;
  }
  window.addEventListener('scroll', () => {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ---------- Start everything ---------- */
renderProjects();
setupReveal();
setupProgress();
document.getElementById('year').textContent = new Date().getFullYear();