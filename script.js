const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const CARD_COLORS = ['c-indigo', 'c-teal', 'c-amber'];
const STATUS_LABEL = { live: 'Live', done: 'Completed', wip: 'In progress' };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const pad = (n) => String(n).padStart(2, '0');
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const statusKey = (p) => (['live', 'done'].includes(p.status) ? p.status : 'wip');
const isUrl = (url) => /^https?:\/\//i.test(url || '');
const pageUrl = (p) => 'project.html?id=' + encodeURIComponent(p.id);

function linkButtons(p) {
  const items = [
    ['View Project', p.demo, 'btn-project'],
    ['Source Code', p.github, 'btn-source']
  ].filter(([, url]) => isUrl(url));
  if (!items.length) return null;

  const box = el('div', 'project-links');
  items.forEach(([label, url, cls]) => {
    const a = el('a', cls, label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    box.append(a);
  });
  return box;
}

const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

const navLinks = [...nav.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;
  grid.textContent = '';

  const list = window.PROJECTS || [];
  grid.style.setProperty('--cols-t', clamp(list.length, 1, 2));
  grid.style.setProperty('--cols-d', clamp(list.length, 1, 3));

  list.forEach((p, i) => {
    const card = el('article', 'card project ' + CARD_COLORS[i % CARD_COLORS.length]);

    const num = el('span', 'project-num', pad(i + 1));
    num.setAttribute('aria-hidden', 'true');
    const top = el('div', 'project-top');
    top.append(num, el('span', 'status ' + statusKey(p), STATUS_LABEL[statusKey(p)]));

    const title = el('h3');
    const titleLink = el('a', 'card-link', p.title);
    titleLink.href = pageUrl(p);
    title.append(titleLink);

    card.append(top, title, el('p', '', p.summary));

    const stack = el('ul', 'stack');
    (p.stack || []).forEach((tech) => stack.append(el('li', '', tech)));
    card.append(stack);

    const buttons = linkButtons(p);
    if (buttons) card.append(buttons);

    grid.append(card);
  });
}

function renderProjectPage() {
  const main = document.getElementById('project-page');
  if (!main) return;
  main.textContent = '';

  const list = window.PROJECTS || [];
  const id = new URLSearchParams(window.location.search).get('id');
  const index = list.findIndex((p) => p.id === id);

  if (index === -1) {
    const section = el('section', 'section');
    const box = el('div', 'container narrow');
    const back = el('a', 'btn btn-primary', 'Back to projects');
    back.href = 'index.html#projects';
    box.append(el('h1', '', 'Project not found'), el('p', 'lead', "That project doesn't exist yet."), back);
    section.append(box);
    main.append(section);
    document.title = 'Project not found | Aqsa Nawab';
    return;
  }

  const p = list[index];
  main.className = CARD_COLORS[index % CARD_COLORS.length];
  document.title = p.title + ' | Aqsa Nawab';
  const meta = document.querySelector('meta[name="description"]');
  if (meta && p.summary) meta.setAttribute('content', p.summary);

  const hero = el('section', 'hero hero-detail');
  const heroBox = el('div', 'container narrow hero-text');
  const back = el('a', 'back-link', '← All projects');
  back.href = 'index.html#projects';
  const statusRow = el('p');
  statusRow.append(el('span', 'status ' + statusKey(p), STATUS_LABEL[statusKey(p)]));
  heroBox.append(back, el('p', 'kicker', 'Project ' + pad(index + 1)), el('h1', '', p.title), statusRow, el('p', 'lead', p.summary));
  const buttons = linkButtons(p);
  if (buttons) heroBox.append(buttons);
  hero.append(heroBox);

  const body = el('section', 'section alt detail-body');
  const wrap = el('div', 'container narrow');

  const shot = el('figure', 'shot');
  if (p.screenshot) {
    const img = document.createElement('img');
    img.src = p.screenshot;
    img.alt = 'Screenshot of ' + p.title;
    shot.append(img);
  } else {
    shot.append(el('span', '', 'Screenshot coming soon'));
  }
  wrap.append(shot, el('h2', '', 'Overview'), el('p', '', p.overview || p.summary));

  if ((p.features || []).length) {
    const ul = el('ul', 'feature-list');
    p.features.forEach((f) => ul.append(el('li', '', f)));
    wrap.append(el('h2', '', 'Key features'), ul);
  }

  if ((p.stack || []).length) {
    const ul = el('ul', 'chips');
    p.stack.forEach((t) => ul.append(el('li', '', t)));
    wrap.append(el('h2', '', 'Tech stack'), ul);
  }

  if (p.learned) wrap.append(el('h2', '', 'What I learned'), el('p', '', p.learned));

  const footerNav = el('nav', 'page-nav');
  footerNav.setAttribute('aria-label', 'Project navigation');
  const all = el('a', 'back-link', '← All projects');
  all.href = 'index.html#projects';
  footerNav.append(all);
  if (list.length > 1) {
    const next = list[(index + 1) % list.length];
    const nextLink = el('a', 'back-link', 'Next: ' + next.title + ' →');
    nextLink.href = pageUrl(next);
    footerNav.append(nextLink);
  }
  wrap.append(footerNav);

  body.append(wrap);
  main.append(hero, body);
}

function setupTyping() {
  const node = document.getElementById('typed');
  if (!node || reduceMotion) return;

  const words = (node.dataset.words || '').split('|').map((s) => s.trim()).filter(Boolean);
  if (words.length < 2) return;

  let w = 0;
  let c = 0;
  let deleting = false;

  function tick() {
    const word = words[w];
    c += deleting ? -1 : 1;
    node.textContent = word.slice(0, c);

    let delay = deleting ? 40 : 85;
    if (!deleting && c === word.length) { deleting = true; delay = 1600; }
    else if (deleting && c === 0)      { deleting = false; w = (w + 1) % words.length; delay = 350; }
    setTimeout(tick, delay);
  }

  node.textContent = '';
  setTimeout(tick, 1100);
}

function setupParticles() {
  const hero = document.getElementById('home');
  if (!hero || reduceMotion) return;

  const canvas = el('canvas', 'hero-canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const spot = el('div', 'hero-spot');
  spot.setAttribute('aria-hidden', 'true');
  const overlay = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';
  canvas.style.cssText = overlay;
  spot.style.cssText = overlay;
  hero.prepend(canvas, spot);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const LINK = 120;
  const REACH = 160;
  const mouse = { x: -9999, y: -9999 };
  let w = 0, h = 0, particles = [], colors = ['#7c3aed', '#0d9488'];
  let raf = 0, visible = true;

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    colors = [cs.getPropertyValue('--violet').trim() || '#7c3aed', cs.getPropertyValue('--teal').trim() || '#0d9488'];
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    if (Math.abs(rect.width - w) < 1 && Math.abs(rect.height - h) < 1) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = clamp(Math.round((w * h) / 16000), 22, 70);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 1,
      c: Math.random() < 0.5 ? 0 : 1
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const d = Math.hypot(dx, dy);
      if (d < REACH && d > 1) {
        p.vx += (dx / d) * 0.012;
        p.vy += (dy / d) * 0.012;
      }
      p.vx *= 0.995;
      p.vy *= 0.995;
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.globalAlpha = (1 - d / LINK) * 0.28;
          ctx.strokeStyle = colors[a.c];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < REACH) {
        ctx.globalAlpha = (1 - dm / REACH) * 0.5;
        ctx.strokeStyle = colors[1 - a.c];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 0.75;
    for (const p of particles) {
      ctx.fillStyle = colors[p.c];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  hero.addEventListener('pointermove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    hero.style.setProperty('--hx', mouse.x + 'px');
    hero.style.setProperty('--hy', mouse.y + 'px');
    hero.classList.add('has-pointer');
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    mouse.x = mouse.y = -9999;
    hero.classList.remove('has-pointer');
  });

  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    visible ? start() : stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors);

  readColors();
  new ResizeObserver(resize).observe(hero);
  resize();
  start();
}

function setupTilt() {
  const card = document.querySelector('.profile-card');
  if (!card || reduceMotion || !finePointer) return;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    card.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg');
    card.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
    card.classList.add('tilting');
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.classList.remove('tilting');
  });
}

function setupMagnetic() {
  if (reduceMotion || !finePointer) return;

  document.querySelectorAll('.btn, .nav .nav-cta').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
      const y = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
      btn.style.setProperty('--bx', clamp(x, -8, 8).toFixed(1) + 'px');
      btn.style.setProperty('--by', clamp(y, -6, 6).toFixed(1) + 'px');
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--bx', '0px');
      btn.style.setProperty('--by', '0px');
    });
  });
}

function setupMarquee() {
  const track = document.querySelector('.marquee-track');
  const list = track && track.querySelector('.marquee-list');
  if (!list || reduceMotion) return;

  function build() {
    track.querySelectorAll('.marquee-list[aria-hidden="true"]').forEach((n) => n.remove());
    const shift = list.getBoundingClientRect().width;
    if (!shift) return;
    const copies = Math.ceil(window.innerWidth / shift) + 1;
    for (let i = 0; i < copies; i++) {
      const clone = list.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.append(clone);
    }
    track.style.setProperty('--shift', shift + 'px');
    track.style.animationDuration = (shift / 45).toFixed(1) + 's';
  }

  build();
  let timer;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(build, 200);
  });
}

function scramble(node) {
  const final = node.textContent;
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const steps = 18;
  let frame = 0;
  const timer = setInterval(() => {
    frame++;
    const done = Math.floor((final.length * frame) / steps);
    node.textContent = [...final]
      .map((ch, i) => (ch === ' ' || i < done ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
      .join('');
    if (frame >= steps) {
      clearInterval(timer);
      node.textContent = final;
    }
  }, 35);
}

function setupReveal() {
  document.querySelectorAll('.chips, .stack').forEach((list) => {
    [...list.children].forEach((li, i) => li.style.setProperty('--k', i));
  });

  const headings = document.querySelectorAll('.section h2');
  if (reduceMotion) {
    headings.forEach((h) => h.classList.add('in-view'));
  } else {
    const headingObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        headingObserver.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    headings.forEach((h) => headingObserver.observe(h));
  }

  if (reduceMotion) return;

  const targets = document.querySelectorAll([
    '.section > .container > .kicker',
    '.section > .container > h2',
    '.section > .container > .section-intro',
    '#about p',
    '.card',
    '.timeline-item',
    '.cta',
    '.detail-body .container > *'
  ].join(', '));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      observer.unobserve(target);
      target.classList.add('in');
      if (target.classList.contains('kicker')) scramble(target);
      const delay = parseInt(target.style.getPropertyValue('--d'), 10) || 0;
      setTimeout(() => target.classList.remove('reveal', 'in'), 1500 + delay);
    });
  }, { threshold: 0.15 });

  targets.forEach((target) => {
    const index = [...target.parentElement.children].indexOf(target);
    target.style.setProperty('--d', Math.min(index, 5) * 90 + 'ms');
    target.classList.add('reveal');
    observer.observe(target);
  });
}

function setupGlow() {
  if (reduceMotion) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - rect.left + 'px');
    card.style.setProperty('--my', e.clientY - rect.top + 'px');
  }, { passive: true });
}

function setupTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;

  const dotObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('lit');
      dotObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -35% 0px' });
  timeline.querySelectorAll('.timeline-item').forEach((item) => dotObserver.observe(item));

  if (reduceMotion) return;
  return function updateLine() {
    const rect = timeline.getBoundingClientRect();
    const progress = clamp((window.innerHeight * 0.75 - rect.top) / rect.height, 0, 1);
    timeline.style.setProperty('--draw', progress.toFixed(3));
  };
}

function setupScroll(extra) {
  const bar = el('div', 'progress');
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  let waiting = false;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? (window.scrollY / max) * 100 + '%' : '0%';
    if (extra) extra();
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

renderProjects();
renderProjectPage();
setupReveal();
setupScroll(setupTimeline());
setupMarquee();
setupParticles();
setupTilt();
setupMagnetic();
setupGlow();
setupTyping();

const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();