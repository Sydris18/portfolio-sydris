// ===== Données des projets (fr / en) =====
// sites : liens vers des sites en ligne [nom, adresse] ; le bouton affiche le nom
// role : rôle sur le projet, affiché après l'année
const PROJECTS = [
  {
    year: '2022 – 2026', cat: ['wordpress'],
    tags: ['WordPress', 'PHP', 'CSS', 'JavaScript'],
    sites: [
      ['vincententreprise.fr', 'https://www.vincententreprise.fr/'],
      ['maintenance-gmao.fr', 'https://www.maintenance-gmao.fr/'],
      ['madinina-web.fr', 'https://madinina-web.fr/'],
      ['ab-fonderie.fr', 'https://www.ab-fonderie.fr/'],
    ],
    fr: {
      title: 'Sites WordPress clients', badge: 'CLIENT',
      role: 'Allbyweb',
      desc: "Sites vitrines WordPress conçus chez Allbyweb pour les clients de l'agence, dont j'assure la maintenance et l'évolution.",
      feats: ['Mises à jour de WordPress, des thèmes et des extensions', "Corrections et ajustements d'intégration", 'Ajout de pages et de nouveaux contenus'],
    },
    en: {
      title: 'Client WordPress websites', badge: 'CLIENT',
      role: 'Allbyweb',
      desc: "WordPress showcase sites built at Allbyweb for the agency's clients, which I maintain and keep improving.",
      feats: ['WordPress, theme and plugin updates', 'Fixes and front-end adjustments', 'New pages and content'],
    },
  },
  {
    year: '2026', cat: ['web'],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PWA'],
    sites: [['arizato.fata.plus', 'https://arizato.fata.plus']],
    fr: {
      title: 'Arizato — fret aérien Chine → Madagascar', badge: 'CLIENT',
      role: 'Designer & intégrateur front-end (Fataplus × Riake)',
      desc: "Refonte du site et des outils d'Arizato, service de fret aérien de Canton vers Antananarivo (en préproduction).",
      feats: [
        'Site bilingue en Next.js : suivi de colis, devis, espace client',
        "Application d'équipe (PWA) utilisable hors ligne",
        'Back-office et design system commun',
      ],
    },
    en: {
      title: 'Arizato — air freight China → Madagascar', badge: 'CLIENT',
      role: 'Designer & front-end developer (Fataplus × Riake)',
      desc: 'Redesign of the website and tools of Arizato, an air freight service from Guangzhou to Antananarivo (in pre-production).',
      feats: [
        'Bilingual Next.js site: parcel tracking, quotes, customer area',
        'Offline-ready team app (PWA)',
        'Back office and shared design system',
      ],
    },
  },
];

// Texte de l'interface dans la langue courante (voir UI dans i18n.js)
const t = key => I18N.ui(key);

const CODE = () => [
  ['k', 'const '], ['v', 'developpeur'], ['p', ' = {\n'],
  ['p', '  nom: '], ['s', '"Sydris Mahefa"'], ['p', ',\n'],
  ['p', '  role: '], ['s', t('codeRole')], ['p', ',\n'],
  ['p', '  experience: '], ['n', '5'], ['p', ', '], ['c', t('codeYears')], ['p', '\n'],
  ['p', '  stack: [\n    '], ['s', '"HTML"'], ['p', ', '], ['s', '"CSS"'], ['p', ', '], ['s', '"JavaScript"'], ['p', ',\n    '],
  ['s', '"TypeScript"'], ['p', ', '], ['s', '"React"'], ['p', ', '], ['s', '"Next.js"'], ['p', ',\n    '],
  ['s', '"PHP"'], ['p', ', '], ['s', '"Laravel"'], ['p', ', '], ['s', '"WordPress"'], ['p', ',\n    '],
  ['s', '"Shopify"'], ['p', ', '], ['s', '"IA"'], ['p', '\n  ],\n};\n\n'],
  ['c', t('codeLaunch')],
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Thème =====
$('#themeToggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { }
});

// ===== Couleur d'accent =====
// Les noms des couleurs sont dans UI.accents (i18n.js), dans le même ordre
const ACCENTS = [
  ['#2dd4bf', '#38bdf8', '#818cf8'],
  ['#a855f7', '#c084fc', '#ec4899'],
  ['#f97316', '#fb923c', '#facc15'],
  ['#22c55e', '#4ade80', '#2dd4bf'],
  ['#3b82f6', '#38bdf8', '#818cf8'],
  ['#ec4899', '#f472b6', '#a855f7'],
  ['#eab308', '#facc15', '#f97316'],
  ['#ef4444', '#f87171', '#f97316'],
];
const pickerBtn = $('#pickerBtn'), pickerPanel = $('#pickerPanel'), pickerOptions = $('#pickerOptions');
pickerOptions.innerHTML = ACCENTS.map(([a, b, c], i) =>
  `<button class="swatch" data-i="${i}" style="--s1:${a};--s2:${b};--s3:${c}"></button>`).join('');
function nameSwatches() {
  $$('.swatch', pickerOptions).forEach((s, i) => { s.title = t('accents')[i]; s.setAttribute('aria-label', t('accents')[i]); });
}
nameSwatches();
function setAccent(i, save) {
  const cols = ACCENTS[i];
  cols.forEach((c, k) => document.documentElement.style.setProperty('--c' + (k + 1), c));
  $$('.swatch', pickerOptions).forEach(s => s.classList.toggle('active', +s.dataset.i === i));
  if (save) try { localStorage.setItem('accent', JSON.stringify(cols)); } catch (e) { }
}
const savedC1 = getComputedStyle(document.documentElement).getPropertyValue('--c1').trim().toLowerCase();
setAccent(Math.max(0, ACCENTS.findIndex(a => a[0] === savedC1)), false);
pickerBtn.addEventListener('click', e => {
  e.stopPropagation();
  const open = pickerPanel.classList.toggle('show');
  pickerBtn.setAttribute('aria-expanded', open);
});
pickerOptions.addEventListener('click', e => {
  const s = e.target.closest('.swatch');
  if (s) setAccent(+s.dataset.i, true);
});
document.addEventListener('click', e => {
  if (!e.target.closest('.picker')) { pickerPanel.classList.remove('show'); pickerBtn.setAttribute('aria-expanded', 'false'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') pickerPanel.classList.remove('show'); });

// ===== Menu mobile =====
const burger = $('#burger'), links = $('#navLinks');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('a', links).forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// ===== Scroll : nav, progression, lien actif =====
const nav = $('.nav'), progress = $('.scroll-progress');
const sections = $$('main section[id]');
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('scrolled', y > 10);
  progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  let current = sections[0].id;
  for (const s of sections) if (s.offsetTop - 120 <= y) current = s.id;
  if (current === 'formation') current = 'competences';
  $$('a', links).forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Lueur qui suit le curseur =====
const glow = $('.cursor-glow');
if (matchMedia('(pointer: fine)').matches && !reduced) {
  addEventListener('pointermove', e => {
    glow.style.opacity = 1;
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ===== Rôle tapé au clavier =====
// Les rôles sont relus à chaque mot : un changement de langue s'applique au mot suivant
const typed = $('#typed');
(function typeLoop(i = 0, j = 0, del = false) {
  const roles = t('roles'), word = roles[i % roles.length];
  if (reduced) { typed.textContent = roles[0]; return; }
  j = Math.min(j, word.length);
  typed.textContent = word.slice(0, j);
  let wait = del ? 45 : 95;
  if (!del && j === word.length) { del = true; wait = i % roles.length === 0 ? 4500 : 1600; }
  else if (del && j === 0) { del = false; i++; wait = 300; }
  else j += del ? -1 : 1;
  setTimeout(() => typeLoop(i, j, del), wait);
})();

// ===== Carte de code animée =====
const codeEl = $('#codeBody');
let codeShown = 0;                   // nombre de caractères déjà tapés
const codeTotal = () => CODE().reduce((n, [, txt]) => n + txt.length, 0);
function renderCode(chars) {
  codeShown = chars;
  let out = '', left = chars;
  for (const [tk, txt] of CODE()) {
    if (left <= 0) break;
    const part = txt.slice(0, left);
    left -= txt.length;
    out += `<span class="tk-${tk}">${part.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`;
  }
  codeEl.innerHTML = out;
}
if (reduced) renderCode(codeTotal());
else {
  const tick = () => { renderCode(codeShown + 2); if (codeShown < codeTotal()) setTimeout(tick, 18); };
  setTimeout(tick, 600);
}

// Inclinaison 3D de la carte
const card = $('#codeCard');
if (matchMedia('(pointer: fine)').matches && !reduced) {
  const wrap = card.parentElement;
  wrap.addEventListener('pointermove', e => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
  });
  wrap.addEventListener('pointerleave', () => { card.style.transform = ''; });
}

// ===== Projets + filtres =====
const grid = $('#projects');
let filter = 'all';
const ICON_DEMO = '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>';
function projectLinks(p) {
  if (!p.sites) return '';
  const label = p.sites.length > 1 ? `<span class="mono-label">${t('sitesLabel')}</span>` : '';
  return `<div class="p-links">${label}${p.sites.map(([name, url]) =>
    `<a class="btn btn-soft btn-sm" href="${url}" target="_blank" rel="noopener">${ICON_DEMO}${name}</a>`).join('')}</div>`;
}
function renderProjects() {
  grid.innerHTML = PROJECTS.map(p => {
    const l = p[I18N.lang];
    return `
  <article class="project" data-cat="${p.cat.join(' ')}">
    <div class="p-top"><span class="p-badge">${l.badge}</span></div>
    <h3>${l.title}</h3>
    <span class="p-year">${p.year}${l.role ? ` · ${l.role}` : ''}</span>
    <p>${l.desc}</p>
    <ul class="p-feats">${l.feats.map(f => `<li>${f}</li>`).join('')}</ul>
    <div class="tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    ${projectLinks(p)}
  </article>`;
  }).join('');
  applyFilter(false);
}
function applyFilter(animate) {
  $$('.project').forEach(el => {
    const show = filter === 'all' || el.dataset.cat.split(' ').includes(filter);
    el.classList.toggle('hide', !show);
    el.classList.remove('pop');
    if (show && animate) { void el.offsetWidth; el.classList.add('pop'); }
  });
}
renderProjects();

$$('#filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('#filters button').forEach(b => b.classList.toggle('active', b === btn));
  filter = btn.dataset.filter;
  applyFilter(true);
}));

// Halo sous le curseur sur les cartes
grid.addEventListener('pointermove', e => {
  const el = e.target.closest('.project');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', e.clientX - r.left + 'px');
  el.style.setProperty('--my', e.clientY - r.top + 'px');
});

// ===== Nuage d'icônes 3D (stack) =====
// Logos Simple Icons : [slug, mono] — "mono" = logo noir, recoloré selon le thème
const STACK = [
  ['html5'], ['css'], ['sass'], ['javascript'], ['typescript'], ['jquery'], ['react'], ['nextdotjs', 1],
  ['tailwindcss'], ['php'], ['laravel'], ['mysql'], ['wordpress'], ['shopify'], ['nodedotjs'],
  ['git'], ['github', 1], ['figma'],
];
const cloud = $('#iconCloud');
const ctx = cloud.getContext('2d');
const SIZE = 300;                                   // taille logique du canvas
const dpr = Math.min(window.devicePixelRatio || 1, 2);
cloud.width = SIZE * dpr; cloud.height = SIZE * dpr;

// Position des icônes sur une sphère de rayon 100 (spirale de Fibonacci)
const points = STACK.map((_, i) => {
  const off = 2 / STACK.length, y = i * off - 1 + off / 2, r = Math.sqrt(1 - y * y), phi = i * Math.PI * (3 - Math.sqrt(5));
  return { x: Math.cos(phi) * r * 100, y: y * 100, z: Math.sin(phi) * r * 100 };
});

// Chaque logo est pré-rendu dans un petit canvas rond de 40 px
let sprites = [];
function loadSprites() {
  const dark = document.documentElement.dataset.theme !== 'light';
  sprites = STACK.map(([slug, mono]) => {
    const c = document.createElement('canvas');
    c.width = c.height = 40 * dpr;
    const g = c.getContext('2d');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://cdn.simpleicons.org/${slug}${mono ? (dark ? '/ffffff' : '/111111') : ''}`;
    c.ready = false;
    img.onload = () => {
      g.clearRect(0, 0, c.width, c.height);
      g.beginPath(); g.arc(c.width / 2, c.height / 2, c.width / 2, 0, Math.PI * 2); g.closePath(); g.clip();
      g.drawImage(img, 0, 0, c.width, c.height);
      c.ready = true;
    };
    return c;
  });
}
loadSprites();
new MutationObserver(loadSprites).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

const rot = { x: 0, y: 0 };         // rotation courante
const mouse = { x: 0, y: 0 };       // position de la souris dans le canvas
const last = { x: 0, y: 0 };
let dragging = false, target = null;
const easeOutCubic = t => 1 - (1 - t) ** 3;

function project(p) {
  const cx = Math.cos(rot.x), sx = Math.sin(rot.x), cy = Math.cos(rot.y), sy = Math.sin(rot.y);
  const x = p.x * cy - p.z * sy, z = p.x * sy + p.z * cy, y = p.y * cx + z * sx;
  return { x, y, z };
}
function localPos(e) {
  const r = cloud.getBoundingClientRect();
  return { x: (e.clientX - r.left) * SIZE / r.width, y: (e.clientY - r.top) * SIZE / r.height };
}

cloud.addEventListener('pointerdown', e => {
  const m = localPos(e);
  // Clic sur une icône : on la ramène au premier plan
  for (const p of points) {
    const q = project(p), px = SIZE / 2 + q.x, py = SIZE / 2 + q.y, rad = 20 * ((q.z + 200) / 300);
    if ((m.x - px) ** 2 + (m.y - py) ** 2 < rad * rad) {
      const tx = -Math.atan2(p.y, Math.sqrt(p.x * p.x + p.z * p.z)), ty = Math.atan2(p.x, p.z);
      const dist = Math.sqrt((tx - rot.x) ** 2 + (ty - rot.y) ** 2);
      target = { x: tx, y: ty, sx: rot.x, sy: rot.y, t0: performance.now(), dur: Math.min(2000, Math.max(800, dist * 1000)) };
      return;
    }
  }
  dragging = true;
  last.x = e.clientX; last.y = e.clientY;
});
cloud.addEventListener('pointermove', e => {
  const m = localPos(e);
  mouse.x = m.x; mouse.y = m.y;
  if (dragging) {
    rot.x += (e.clientY - last.y) * .002;
    rot.y += (e.clientX - last.x) * .002;
    last.x = e.clientX; last.y = e.clientY;
  }
});
['pointerup', 'pointerleave', 'pointercancel'].forEach(t => cloud.addEventListener(t, () => { dragging = false; }));

function drawCloud() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, SIZE, SIZE);
  const c = SIZE / 2, dx = mouse.x - c, dy = mouse.y - c;
  // Vitesse : plus la souris est loin du centre, plus ça tourne vite, dans sa direction
  const speed = .003 + Math.sqrt(dx * dx + dy * dy) / Math.sqrt(2 * c * c) * .01;
  if (target) {
    const k = Math.min(1, (performance.now() - target.t0) / target.dur), e = easeOutCubic(k);
    rot.x = target.sx + (target.x - target.sx) * e;
    rot.y = target.sy + (target.y - target.sy) * e;
    if (k >= 1) target = null;
  } else if (!dragging) {
    rot.x += dy / SIZE * speed;
    rot.y += dx / SIZE * speed;
  }
  points.forEach((p, i) => {
    const q = project(p), s = (q.z + 200) / 300;
    const sp = sprites[i];
    if (!sp || !sp.ready) return;
    ctx.save();
    ctx.translate(c + q.x, c + q.y);
    ctx.scale(s, s);
    ctx.globalAlpha = Math.max(.2, Math.min(1, (q.z + 150) / 200));
    ctx.drawImage(sp, -20, -20, 40, 40);
    ctx.restore();
  });
  requestAnimationFrame(drawCloud);
}
requestAnimationFrame(drawCloud);

// ===== Points de langue =====
$$('.lang-dots').forEach(d => {
  d.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < +d.dataset.n ? 'on' : ''}"></i>`).join('');
});

// ===== Apparition au scroll, compteurs, barres =====
function countUp(el) {
  const end = +el.dataset.count, suffix = el.dataset.suffix || '';
  if (reduced) { el.textContent = end + suffix; return; }
  const t0 = performance.now(), dur = 1400;
  const step = now => {
    const k = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(entries => {
  for (const en of entries) {
    if (!en.isIntersecting) continue;
    const el = en.target;
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    $$('.bar', el).forEach(b => b.querySelector('i').style.setProperty('--w', b.dataset.level + '%'));
    io.unobserve(el);
  }
}, { threshold: 0.15 });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

// ===== Heure locale à Antananarivo =====
const timeEl = $('#localTime');
let fmt;
const setTimeFormat = () => { fmt = new Intl.DateTimeFormat(t('locale'), { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Indian/Antananarivo' }); };
setTimeFormat();
const tickTime = () => { timeEl.textContent = fmt.format(new Date()); };
tickTime(); setInterval(tickTime, 1000);
$('#year').textContent = new Date().getFullYear();

// ===== Toast + copier l'email =====
const toast = $('#toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
$$('.copy').forEach(b => b.addEventListener('click', async e => {
  e.preventDefault();
  try { await navigator.clipboard.writeText(b.dataset.copy); showToast(t('copied')); }
  catch { showToast(b.dataset.copy); }
}));

// ===== Formulaire de contact (ouvre la messagerie) =====
// Identifiant du formulaire Formspree (formspree.io/f/XXXX). Vide = ouverture de la messagerie.
const FORMSPREE_ID = 'mljnwqrz';

$('#contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  let ok = true;
  $$('[required]', form).forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) { showToast(t('required')); return; }
  const d = Object.fromEntries(new FormData(form));
  if (d._gotcha) return; // robot
  if (FORMSPREE_ID) {
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    showToast(t('sending'));
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      showToast(t('sent'));
    } catch {
      showToast(t('sendError'));
    } finally {
      btn.disabled = false;
    }
    return;
  }
  const subject = `${d.subject} (${d.name})`;
  const body = `${d.message}\n\n${d.name}\n${d.email}`;
  location.href = `mailto:sydris18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showToast(t('opening'));
});

// ===== Changement de langue =====
// i18n.js a déjà remplacé les textes de la page ; on refait ici ce que le script génère
I18N.onChange(() => {
  nameSwatches();
  renderProjects();
  renderCode(Math.min(codeShown, codeTotal()));
  setTimeFormat(); tickTime();
});
