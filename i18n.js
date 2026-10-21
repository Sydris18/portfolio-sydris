// ===== Traductions FR / EN =====
// Le français est écrit directement dans index.html (data-i18n="clé") : il est relu au
// chargement. Ici on ne garde que l'anglais des textes de la page, et les deux langues
// pour les textes générés par script.js (UI).

const EN = {
  'meta.title': 'Sydris Mahefa | Web Developer',
  'meta.desc': 'Portfolio of Mahefa Sydris Solofonirina, front-end and WordPress web developer based in Antananarivo.',

  // Navigation
  'nav.home': 'Home',
  'nav.profile': 'Profile',
  'nav.journey': 'Experience',
  'nav.projects': 'Projects',
  'nav.skills': 'Skills',
  'nav.contact': 'Contact',
  'nav.langLabel': 'Lire en français',
  'nav.accent': 'Accent color',
  'nav.accentTitle': 'ACCENT COLOR',
  'nav.theme': 'Toggle theme',
  'nav.cv': 'Resume',
  'nav.menu': 'Menu',

  // Hero
  'hero.pill': 'Available for freelance work',
  'hero.title': 'Hi, I\'m <span class="grad">Sydris&nbsp;Mahefa</span>',
  'hero.role': 'Working as a',
  'hero.lead': 'Front-end web developer specialized in HTML, CSS, JavaScript and WordPress. I take my clients from the first idea to launch, with modern, fast and responsive websites.',
  'hero.degree': 'Master\'s in Computer Science',
  'hero.ctaTalk': 'Let\'s talk about your project',
  'hero.ctaCv': 'Download my resume',
  'hero.log1': 'Build: success, 0 errors',
  'hero.log2': 'Lighthouse: responsive checked',
  'hero.badgeWp': 'Custom themes &amp; blocks',
  'hero.badgeAzTitle': 'End to end',
  'hero.badgeAz': 'Mockup → launch',

  // Chiffres
  'stats.years': 'Years of experience',
  'stats.yearsSub': 'Front-end &amp; WordPress',
  'stats.projects': 'Projects delivered',
  'stats.projectsSub': 'Client &amp; personal',
  'stats.langs': 'Languages spoken',
  'stats.langsSub': 'Malagasy, French, English',
  'stats.responsive': 'Responsive',
  'stats.responsiveSub': 'Mobile-first, on every screen',

  // 01 Profil
  'profile.eyebrow': '01 . PROFILE',
  'profile.title': 'About <span class="grad">my journey</span>',
  'profile.sub': 'Clean code, polished interfaces and clients supported from start to finish.',
  'profile.role': 'Front-End &amp; WordPress Developer',
  'profile.p1': 'Front-end web developer specialized in <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b> and <b>WordPress</b>. With solid experience building and maintaining websites, I guide my clients from design to launch.',
  'profile.p2': 'After four years at Allbyweb integrating mockups, building WordPress themes and maintaining client sites, I now work as a freelancer. I follow artificial intelligence and automation closely, and bring them into my tools and projects.',
  'profile.whatLabel': '// WHAT I DO',
  'profile.what1': 'Modern, responsive websites in HTML, CSS and JavaScript',
  'profile.what2': 'WordPress setup, configuration and customization',
  'profile.what3': 'Turning mockups into working interfaces',
  'profile.what4': 'Ongoing website maintenance and updates',
  'profile.what5': 'Full project management, from design to delivery',
  'profile.what6': 'Automation and AI-assisted tools',
  'profile.outsideLabel': '// OUTSIDE OF CODE',
  'profile.h1': '🎹 Piano',
  'profile.h2': '📷 Photography',
  'profile.h3': '✈️ Travel',
  'profile.h4': '📚 Reading',
  'profile.h5': '🍳 Cooking',
  'profile.h6': '📱 Social media',
  'profile.h7': '🔭 Tech watch',
  'profile.photoAlt': 'Portrait of Sydris Mahefa',
  'profile.online': 'Online',
  'profile.idTitle': 'At a glance',
  'profile.idSub': 'Direct contact details',
  'profile.roleLabel': 'ROLE',
  'profile.roleValue': 'Freelance Web Developer',
  'profile.phoneLabel': 'PHONE / WHATSAPP',
  'profile.locLabel': 'LOCATION',
  'profile.socialLabel': '// SOCIAL',
  'profile.seeCv': 'View resume',
  'profile.contactMe': 'Contact me',

  // 02 Parcours
  'journey.eyebrow': '02 . EXPERIENCE',
  'journey.title': 'Professional <span class="grad">experience</span>',
  'journey.sub': 'Four years building websites, then the move to freelance.',
  'journey.j1Date': 'JAN 2026 – PRESENT',
  'journey.live': '● CURRENT',
  'journey.j1Title': 'Freelance Web Developer',
  'journey.j1Org': 'Self-employed <span>·</span> Antananarivo / remote',
  'journey.j1a': 'Design and development of modern, responsive websites',
  'journey.j1b': 'Front-end integration with HTML, CSS and JavaScript',
  'journey.j1c': 'WordPress site setup and configuration',
  'journey.j1d': 'Full project management, from design to delivery',
  'journey.stack': '// TECH STACK',
  'journey.aiTag': 'AI automation',
  'journey.j2Date': 'JAN 2022 – JAN 2026',
  'journey.j2Title': 'Front-End Web Developer',
  'journey.j2a': 'Responsive websites built with HTML, CSS and JavaScript',
  'journey.j2b': 'WordPress site development and customization',
  'journey.j2c': 'Ongoing maintenance and updates of client websites',
  'journey.j2d': 'Turning mockups into working interfaces',

  // 03 Projets
  'projects.eyebrow': '03 . WORK',
  'projects.title': 'Selected <span class="grad">projects</span>',
  'projects.sub': 'Client websites, web tools and creative music experiments.',
  'projects.fAll': 'All',
  'projects.fWp': 'WordPress &amp; CMS',
  'projects.fMusic': 'Music',

  // Stack
  'stack.title': 'I\'ve been working as a web developer for over 4 years, with production experience building:',
  'stack.s1': 'Showcase websites and custom WordPress themes (PHP)',
  'stack.s2': 'Custom Gutenberg blocks that clients edit themselves',
  'stack.s3': 'Front-end integration in HTML, CSS and JavaScript',
  'stack.s4': 'Figma mockups turned into responsive interfaces',
  'stack.s5': 'Shopify theme customization (Liquid)',
  'stack.s6': 'TypeScript web apps with Vite, tested with Vitest',
  'stack.s7': 'Small servers and local tools in Node.js / Express and Python',
  'stack.s8': 'Version control and collaboration with Git and GitHub',
  'stack.s9': 'Automation and AI-assisted tools',
  'stack.cloudLabel': 'Interactive 3D cloud of technologies',

  // 04 Compétences
  'skills.eyebrow': '04 . EXPERTISE',
  'skills.title': 'Skills <span class="grad">matrix</span>',
  'skills.sub': 'The tools I use every day to bring projects to life.',
  'skills.level': '// PROFICIENCY',
  'skills.gutenberg': 'Gutenberg blocks',
  'skills.toolsTitle': 'Tools &amp; AI',
  'skills.ai': 'Artificial Intelligence',
  'skills.aiAuto': 'AI automation',
  'skills.langsLabel': '// LANGUAGES',
  'skills.mg': 'Malagasy',
  'skills.mgLevel': 'Native',
  'skills.fr': 'French',
  'skills.frLevel': 'Fluent',
  'skills.en': 'English',
  'skills.enLevel': 'Intermediate',

  // 05 Formation
  'edu.eyebrow': '05 . EDUCATION',
  'edu.title': 'Degrees &amp; <span class="grad">education</span>',
  'edu.sub': 'A university background in computer science, from programming to software architecture.',
  'edu.e1Date': 'JAN 2020 – AUG 2021',
  'edu.e1Title': 'Master\'s in Computer Science',
  'edu.e1a': 'In-depth software architecture and web development',
  'edu.e1b': 'Advanced algorithms, databases and information systems',
  'edu.e1c': 'Technical team projects',
  'edu.e2Date': 'JAN 2017 – AUG 2019',
  'edu.e2Title': 'Bachelor\'s in Computer Science',
  'edu.e2a': 'Programming and web development fundamentals',
  'edu.e2b': 'Core languages and technologies: HTML, CSS, JS, SQL…',
  'edu.e2c': 'Introduction to networks, systems and databases',

  // 06 Contact
  'contact.eyebrow': '06 . CONTACT',
  'contact.title': 'Let\'s work <span class="grad">together</span>',
  'contact.sub': 'A new website, a redesign, a WordPress theme to customize? Drop me a line.',
  'contact.copy': 'Copy',
  'contact.copyLabel': 'Copy email address',
  'contact.localTime': '// LOCAL TIME · ANTANANARIVO',
  'contact.name': 'Name',
  'contact.namePh': 'Your name',
  'contact.emailPh': 'you@example.com',
  'contact.subject': 'Subject',
  'contact.subjectPh': 'e.g. A new WordPress website',
  'contact.message': 'Message',
  'contact.messagePh': 'Tell me about your project…',
  'contact.send': 'Send message',
  'contact.note': 'The message opens in your email app.',

  // Pied de page
  'footer.text': 'Mahefa Sydris Solofonirina. Designed and built with HTML, CSS &amp; JavaScript.',
  'footer.top': 'Back to top',
};

// Textes générés par script.js
const UI = {
  fr: {
    locale: 'fr-FR',
    roles: ['Front-End', 'WordPress', 'Freelance', 'Intégrateur', 'passionné d’IA'],
    codeRole: '"Développeur Web Front-End"',
    codeYears: '// années',
    codeLaunch: '// Lancement du projet…',
    accents: ['Turquoise', 'Violet', 'Orange', 'Vert', 'Bleu', 'Rose', 'Jaune', 'Rouge'],
    demo: 'Démo',
    code: 'Code',
    copied: '✓ Email copié',
    required: 'Merci de remplir les champs requis',
    opening: 'Ouverture de votre messagerie…',
  },
  en: {
    locale: 'en-GB',
    roles: ['front-end dev', 'WordPress expert', 'freelancer', 'UI integrator', 'creative coder'],
    codeRole: '"Front-End Web Developer"',
    codeYears: '// years',
    codeLaunch: '// Starting the project…',
    accents: ['Teal', 'Purple', 'Orange', 'Green', 'Blue', 'Pink', 'Yellow', 'Red'],
    demo: 'Live demo',
    code: 'Code',
    copied: '✓ Email copied',
    required: 'Please fill in the required fields',
    opening: 'Opening your email app…',
  },
};

const I18N = (() => {
  const LANGS = ['fr', 'en'];
  // [attribut data-*, attributs HTML qu'il remplit]
  const ATTRS = [['i18n-label', ['aria-label', 'title']], ['i18n-aria', ['aria-label']], ['i18n-ph', ['placeholder']], ['i18n-alt', ['alt']]];
  const FR = {
    'meta.title': document.title,
    'meta.desc': document.querySelector('meta[name="description"]').content,
  };
  const dict = { fr: FR, en: EN };
  const listeners = [];

  // Relecture du français écrit dans la page
  document.querySelectorAll('[data-i18n]').forEach(el => { FR[el.dataset.i18n] ??= el.innerHTML.trim(); });
  for (const [data, [attr]] of ATTRS) {
    document.querySelectorAll(`[data-${data}]`).forEach(el => { FR[el.getAttribute('data-' + data)] ??= el.getAttribute(attr); });
  }

  // Langue : ?lang=en dans l'URL > choix enregistré > langue du navigateur
  function initial() {
    const param = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(param)) return param;
    try { const saved = localStorage.getItem('lang'); if (LANGS.includes(saved)) return saved; } catch (e) { }
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }
  let lang = initial();

  const text = key => dict[lang][key] ?? FR[key] ?? '';

  function apply() {
    const root = document.documentElement;
    root.lang = lang;
    document.title = text('meta.title');
    document.querySelector('meta[name="description"]').content = text('meta.desc');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = text(el.dataset.i18n); });
    for (const [data, attrs] of ATTRS) {
      document.querySelectorAll(`[data-${data}]`).forEach(el => {
        const v = text(el.getAttribute('data-' + data));
        attrs.forEach(a => el.setAttribute(a, v));
      });
    }
    // Le bouton affiche l'autre langue
    const btn = document.getElementById('langToggle');
    const other = lang === 'fr' ? 'en' : 'fr';
    btn.textContent = other.toUpperCase();
    btn.lang = other;
    listeners.forEach(cb => cb(lang));
  }

  function set(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) { }
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); history.replaceState(null, '', url); }
    apply();
  }

  if (lang !== 'fr') apply();
  else document.getElementById('langToggle').lang = 'en';
  document.getElementById('langToggle').addEventListener('click', () => set(lang === 'fr' ? 'en' : 'fr'));

  return {
    get lang() { return lang; },
    ui: key => UI[lang][key],
    onChange: cb => listeners.push(cb),
  };
})();
