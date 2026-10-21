// ===== Données des projets (fr / en) =====
// demo : adresse de la démo (les démos légères sont servies depuis demos/)
// repo : nom du dépôt sur GitHub ; le bouton « Code » s'affiche dès que GITHUB_USER est rempli
const GITHUB_USER = 'Sydris18';
const PROJECTS = [
  {
    year: '2022 – 2026', icon: '🌐', cat: ['wordpress'],
    tags: ['WordPress', 'PHP', 'CSS', 'JavaScript'],
    fr: {
      title: 'Sites WordPress clients', badge: 'CLIENT',
      desc: "Création, refonte et maintenance de sites vitrines sous WordPress pour des clients d'Allbyweb puis en freelance : restauration, énergie solaire, sites de présentation.",
      feats: ['Thèmes personnalisés et templates PHP', 'Intégration de maquettes pixel-perfect', 'Mises à jour et maintenance continue'],
    },
    en: {
      title: 'Client WordPress websites', badge: 'CLIENT',
      desc: 'Building, redesigning and maintaining WordPress showcase sites for Allbyweb clients and then as a freelancer: restaurants, solar energy, company websites.',
      feats: ['Custom themes and PHP templates', 'Pixel-perfect mockup integration', 'Ongoing updates and maintenance'],
    },
  },
  {
    year: '2025', icon: '🧩', cat: ['wordpress'],
    tags: ['Gutenberg', 'PHP', 'JavaScript', 'CSS'],
    fr: {
      title: 'Blocs Gutenberg sur mesure', badge: 'WORDPRESS',
      desc: "Blocs WordPress personnalisés (liste de partenaires, actualités…) que les clients modifient eux-mêmes depuis l'éditeur, sans toucher au code.",
      feats: ['block.json, styles éditeur et front', 'Templates PHP réutilisables', 'Contenu éditable par le client'],
    },
    en: {
      title: 'Custom Gutenberg blocks', badge: 'WORDPRESS',
      desc: 'Custom WordPress blocks (partner lists, news…) that clients edit themselves in the editor, without touching any code.',
      feats: ['block.json, editor and front-end styles', 'Reusable PHP templates', 'Client-editable content'],
    },
  },
  {
    year: '2025', icon: '🛒', cat: ['wordpress'],
    tags: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    fr: {
      title: 'Thème Shopify', badge: 'E-COMMERCE',
      desc: "Personnalisation d'un thème Shopify et d'un tunnel d'ajout au panier en JavaScript, avec un aide-mémoire Liquid pour aller plus vite.",
      feats: ['Sections et snippets Liquid', 'Ajout au panier dynamique', 'Mise en page responsive'],
    },
    en: {
      title: 'Shopify theme', badge: 'E-COMMERCE',
      desc: 'Customizing a Shopify theme and a JavaScript add-to-cart flow, with a Liquid cheat sheet to work faster.',
      feats: ['Liquid sections and snippets', 'Dynamic add to cart', 'Responsive layout'],
    },
  },
  {
    year: '2026', icon: '🎹', cat: ['music', 'web'],
    tags: ['JavaScript', 'Web Audio', 'Web MIDI', 'IndexedDB'],
    repo: 'accords-piano',
    fr: {
      title: 'Accords : méthode de piano', badge: 'MUSIQUE',
      desc: "Application pour apprendre le piano : l'accord joué est reconnu et expliqué en direct, avec portée, quiz, morceaux, lecture de notes et oreille. Son du Salamander Grand Piano.",
      feats: ['Clavier MIDI, souris, tactile ou clavier AZERTY', 'Parcours de leçons, XP, badges et révision espacée', 'Import MIDI, enregistrement, métronome et accompagnement'],
    },
    en: {
      title: 'Accords: piano method', badge: 'MUSIC',
      desc: 'A piano learning app that recognizes and explains the chord you play in real time, with a staff, quizzes, songs, note reading and ear training. Sound from the Salamander Grand Piano.',
      feats: ['MIDI keyboard, mouse, touch or computer keyboard', 'Lesson path, XP, badges and spaced repetition', 'MIDI import, recording, metronome and backing tracks'],
    },
  },
  {
    year: '2026', icon: '🤪', cat: ['web'],
    tags: ['TypeScript', 'Vite', 'Vitest', 'i18n'],
    demo: 'demos/excusator/', repo: 'excusator',
    fr: {
      title: 'Excusator', badge: 'PERSONNEL',
      desc: "Générateur d'excuses absurdes en français, anglais et malgache. Chaque excuse a une seed dans l'URL : un lien partagé réaffiche exactement la même.",
      feats: ['Génération par règles, sans serveur', 'Traduction instantanée en 3 langues', '~20 Ko, sans cookie ni traceur'],
    },
    en: {
      title: 'Excusator', badge: 'PERSONAL',
      desc: 'A generator of absurd excuses in French, English and Malagasy. Each excuse has a seed in the URL, so a shared link shows the exact same one.',
      feats: ['Rule-based generation, no server', 'Instant translation in 3 languages', '~20 KB, no cookies or trackers'],
    },
  },
  {
    year: '2026', icon: '⏳', cat: ['web'],
    tags: ['TypeScript', 'Vite', 'Canvas', 'localStorage'],
    demo: 'demos/jmoins/', repo: 'jmoins',
    fr: {
      title: 'J-moins', badge: 'PERSONNEL',
      desc: 'Comptes à rebours personnels sur fond animé : vacances, anniversaire, Noël. Partage en un lien et pluie de confettis le jour J.',
      feats: ['Sauvegarde locale, sans compte', 'Événements annuels récurrents', '~12 Ko de code compressé'],
    },
    en: {
      title: 'J-moins', badge: 'PERSONAL',
      desc: 'Personal countdowns on an animated background: holidays, birthdays, Christmas. Share them with one link, with confetti on the big day.',
      feats: ['Saved locally, no account', 'Recurring yearly events', '~12 KB of compressed code'],
    },
  },
  {
    year: '2026', icon: '📥', cat: ['node'],
    tags: ['Node.js', 'Express', 'Python', 'yt-dlp'],
    repo: 'youtube-downloader',
    fr: {
      title: 'YouTube Downloader', badge: 'OUTIL',
      desc: 'Application locale pour télécharger vidéos, playlists et pistes audio YouTube depuis une interface web simple, en version Node.js et en version Python.',
      feats: ['Multi-liens et playlists complètes', 'MP4, WebM, MP3, M4A, WAV', 'Choix de la qualité audio/vidéo'],
    },
    en: {
      title: 'YouTube Downloader', badge: 'TOOL',
      desc: 'A local app to download YouTube videos, playlists and audio tracks from a simple web interface, in both a Node.js and a Python version.',
      feats: ['Multiple links and full playlists', 'MP4, WebM, MP3, M4A, WAV', 'Audio/video quality selection'],
    },
  },
  {
    year: '2026', icon: '🎼', cat: ['music', 'node'],
    tags: ['Python', 'MIDI', 'Typer', 'YAML'],
    repo: 'melodygen',
    fr: {
      title: 'melodygen', badge: 'MUSIQUE',
      desc: 'Générateur de morceaux courts basé sur la théorie musicale, sans IA : accords, mélodie et basse, exportés en MIDI multipiste.',
      feats: ['8 modes et 5 styles en YAML', '4/4, 3/4, 6/8 et seed reproductible', 'CLI en Python, testé avec pytest'],
    },
    en: {
      title: 'melodygen', badge: 'MUSIC',
      desc: 'A short-piece generator built on music theory, without AI: chords, melody and bass, exported as multitrack MIDI.',
      feats: ['8 modes and 5 styles in YAML', '4/4, 3/4, 6/8 and reproducible seed', 'Python CLI, tested with pytest'],
    },
  },
  {
    year: '2025', icon: '🎵', cat: ['music', 'web'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Audio'],
    demo: 'demos/piano/', repo: 'piano-interactif',
    fr: {
      title: 'Piano interactif', badge: 'MUSIQUE',
      desc: 'Un piano jouable dans le navigateur, à la souris ou au clavier, construit en trois itérations pour affiner le rendu et le son.',
      feats: ['Jeu au clavier et à la souris', 'Web Audio API', 'Touches animées en CSS'],
    },
    en: {
      title: 'Interactive piano', badge: 'MUSIC',
      desc: 'A piano you can play in the browser with the mouse or keyboard, built in three iterations to refine the look and the sound.',
      feats: ['Keyboard and mouse play', 'Web Audio API', 'CSS-animated keys'],
    },
  },
  {
    year: '2025', icon: '🎸', cat: ['music', 'node'],
    tags: ['Python', 'Flask', 'HTML', 'JavaScript'],
    repo: 'ample-riffer-generator',
    fr: {
      title: 'Générateur d’arpèges', badge: 'MUSIQUE',
      desc: "Générateur de patterns d'arpèges et de riffs pour le plugin de guitare Ample Riffer 4, avec une interface web et un export direct en fichiers .griff.",
      feats: ['Cascades, montées et descentes', 'Accords et tempos paramétrables', 'Interface web + version standalone'],
    },
    en: {
      title: 'Arpeggio generator', badge: 'MUSIC',
      desc: 'An arpeggio and riff pattern generator for the Ample Riffer 4 guitar plugin, with a web interface and direct export to .griff files.',
      feats: ['Cascades, rises and falls', 'Configurable chords and tempos', 'Web interface + standalone version'],
    },
  },
  {
    year: '2024 – 2025', icon: '⚛️', cat: ['web'],
    tags: ['React', 'JavaScript', 'CSS'],
    fr: {
      title: 'Applications React', badge: 'APPRENTISSAGE',
      desc: "Série d'applications React pour progresser sur les composants et l'état : application de recettes, suivi des dépenses, console de gestion.",
      feats: ['Composants et hooks', "Gestion d'état et formulaires", 'Interfaces responsive'],
    },
    en: {
      title: 'React apps', badge: 'LEARNING',
      desc: 'A series of React apps to practice components and state: a recipe app, an expense tracker, a management console.',
      feats: ['Components and hooks', 'State management and forms', 'Responsive interfaces'],
    },
  },
];

// Texte de l'interface dans la langue courante (voir UI dans i18n.js)
const t = key => I18N.ui(key);

const CODE = () => [
  ['k', 'const '], ['v', 'developpeur'], ['p', ' = {\n'],
  ['p', '  nom: '], ['s', '"Sydris Mahefa"'], ['p', ',\n'],
  ['p', '  role: '], ['s', t('codeRole')], ['p', ',\n'],
  ['p', '  experience: '], ['n', '4'], ['p', ', '], ['c', t('codeYears')], ['p', '\n'],
  ['p', '  stack: [\n    '], ['s', '"HTML"'], ['p', ', '], ['s', '"CSS"'], ['p', ', '], ['s', '"JavaScript"'], ['p', ',\n    '],
  ['s', '"PHP"'], ['p', ', '], ['s', '"WordPress"'], ['p', ', '], ['s', '"IA"'], ['p', '\n  ],\n'],
  ['p', '  freelance: '], ['k', 'true'], ['p', ',\n};\n\n'],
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
  if (current === 'formation' || current === 'stack') current = 'competences';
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
  if (!del && j === word.length) { del = true; wait = 1600; }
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
const ICON_CODE = '<svg viewBox="0 0 24 24"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg>';
function projectLinks(p) {
  const code = GITHUB_USER && p.repo ? `https://github.com/${GITHUB_USER}/${p.repo}` : '';
  if (!p.demo && !code) return '';
  return `<div class="p-links">
      ${p.demo ? `<a class="btn btn-soft btn-sm" href="${p.demo}" target="_blank" rel="noopener">${ICON_DEMO}${t('demo')}</a>` : ''}
      ${code ? `<a class="btn btn-ghost btn-sm" href="${code}" target="_blank" rel="noopener">${ICON_CODE}${t('code')}</a>` : ''}
    </div>`;
}
function renderProjects() {
  grid.innerHTML = PROJECTS.map(p => {
    const l = p[I18N.lang];
    return `
  <article class="project" data-cat="${p.cat.join(' ')}">
    <div class="p-top"><span class="p-icon">${p.icon}</span><span class="p-badge">${l.badge}</span></div>
    <h3>${l.title}</h3>
    <span class="p-year">${p.year}</span>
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
  ['html5'], ['css'], ['javascript'], ['typescript'], ['php'], ['wordpress'], ['woocommerce'], ['shopify'],
  ['react'], ['vite'], ['vitest'], ['nodedotjs'], ['express', 1], ['python'], ['flask', 1], ['git'],
  ['github', 1], ['sass'], ['bootstrap'], ['tailwindcss'], ['jquery'], ['mysql'], ['figma'], ['npm'],
  ['markdown', 1], ['json', 1],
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
$('#contactForm').addEventListener('submit', e => {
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
