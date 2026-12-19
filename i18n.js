// ===== Traductions FR / EN =====
// Le français est écrit directement dans index.html (data-i18n="clé") : il est relu au
// chargement. Ici on ne garde que l'anglais des textes de la page, et les deux langues
// pour les textes générés par script.js (UI).

const EN = {
  'meta.title': 'Sydris Mahefa | Full Stack Web Developer',
  'meta.desc': 'Portfolio of Mahefa Sydris Solofonirina, full stack web developer (React, Laravel, WordPress, Shopify) based in Antananarivo.',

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
  'hero.pill': 'Available for new projects',
  'hero.title': 'Hi, I\'m <span class="grad">Sydris Mahefa Solofonirina</span>',
  'hero.role': 'Working as a',
  'hero.lead': 'Passionate full stack web developer, I build modern, fast and responsive websites and web apps. Front end: HTML, CSS, JavaScript, TypeScript, React and Next.js; back end: PHP and Laravel; CMS: WordPress and Shopify. I take my clients from design to launch.',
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
  'stats.yearsSub': 'Front-end, back-end &amp; CMS',
  'stats.projects': 'Websites built or maintained',
  'stats.projectsSub': 'At an agency and for my clients',
  'stats.langs': 'Languages spoken',
  'stats.langsSub': 'Malagasy, French, English',
  'stats.stack': 'CMS &amp; frameworks',
  'stats.stackSub': 'Laravel, WordPress, Shopify',

  // 01 Profil
  'profile.eyebrow': '01 . PROFILE',
  'profile.title': 'About <span class="grad">my journey</span>',
  'profile.sub': 'Clean code, polished interfaces and clients supported from start to finish.',
  'profile.role': 'Full Stack Web Developer',
  'profile.p1': 'Passionate full stack web developer, I spent five years at Allbyweb turning mockups into websites, building <b>WordPress</b> themes and <b>Shopify</b> stores, and developing and maintaining <b>Laravel</b> apps. Alongside that, I built interfaces and web apps in <b>React</b> and <b>Next.js</b> for other clients. I now bring this experience to new projects, guiding my clients from design to launch. I also follow artificial intelligence and automation closely, and bring them into my tools and projects.',
  'profile.whatLabel': '// WHAT I DO',
  'profile.what1': 'Turning mockups into responsive interfaces in HTML, CSS and JavaScript',
  'profile.what2': 'Custom WordPress themes and Shopify stores',
  'profile.what3': 'React and Next.js interfaces and web apps (TypeScript)',
  'profile.what4': 'Maintenance and evolution of Laravel websites and apps',
  'profile.what5': 'Ongoing maintenance and updates of client websites',
  'profile.what6': 'Full project management, from design to launch',
  'profile.what7': 'Automation and AI-assisted tools',
  'profile.outsideLabel': '// OUTSIDE OF CODE',
  'profile.h1': '🎹 Piano',
  'profile.h2': '📷 Photography',
  'profile.h3': '✈️ Travel',
  'profile.h4': '📚 Reading',
  'profile.h5': '🍳 Cooking',
  'profile.h6': '📱 Social media',
  'profile.h7': '🔭 Tech watch',
  'profile.h8': '🎛️ Beatmaking',
  'profile.photoAlt': 'Portrait of Sydris Mahefa',
  'profile.online': 'Online',
  'profile.idTitle': 'At a glance',
  'profile.idSub': 'Direct contact details',
  'profile.roleLabel': 'ROLE',
  'profile.roleValue': 'Full Stack Web Developer',
  'profile.phoneLabel': 'PHONE / WHATSAPP',
  'profile.locLabel': 'LOCATION',
  'profile.socialLabel': '// SOCIAL',
  'profile.seeCv': 'View resume',
  'profile.contactMe': 'Contact me',

  // 02 Parcours
  'journey.eyebrow': '02 . EXPERIENCE',
  'journey.title': 'Professional <span class="grad">experience</span>',
  'journey.sub': 'Five years of continuous collaboration with the Allbyweb agency, alongside projects for my own clients.',
  'journey.stack': '// TECH STACK',
  'journey.j2Date': 'JAN 2022 – NOV 2026',
  'journey.j2Title': 'Full Stack Developer',
  'journey.j2Org': 'Contractor for Allbyweb <span>·</span> web agency, France',
  'journey.j2a': 'Turning mockups into responsive websites with HTML, CSS and JavaScript',
  'journey.j2b': 'Custom WordPress themes',
  'journey.j2c': 'Shopify store development and customization (Liquid)',
  'journey.j2d': 'Laravel app development and maintenance (PHP)',
  'journey.j2e': 'Ongoing maintenance and updates of client websites',
  'journey.j3Date': 'JAN 2025 – NOV 2026',
  'journey.j3Title': 'Full Stack Developer — Client projects',
  'journey.j3Org': 'Self-employed <span>·</span> Antananarivo / remote',
  'journey.j3a': 'Designing interfaces and web apps in React and TypeScript',
  'journey.j3b': 'Fast, SEO-friendly websites with Next.js',
  'journey.j3c': 'Working directly with clients, from mockup to delivery',

  // 03 Projets
  'projects.eyebrow': '03 . WORK',
  'projects.title': 'Projects &amp; <span class="grad">references</span>',
  'projects.sub': 'Websites and apps I\'ve built or maintained, at an agency and for my own clients.',
  'projects.refsLabel': '// REFERENCES — VIA ALLBYWEB &amp; BEYABLE',
  'projects.refsText': 'Personalization campaigns and A/B test integration, plus maintenance and evolution of high-traffic websites.',
  'projects.fAll': 'All',
  'projects.fWp': 'WordPress &amp; CMS',

  // Stack
  'stack.cloudLabel': 'Interactive 3D cloud of technologies',

  // 04 Compétences
  'skills.eyebrow': '04 . EXPERTISE',
  'skills.title': 'Skills <span class="grad">matrix</span>',
  'skills.sub': 'The tools I use every day to bring projects to life.',
  'skills.level': '// PROFICIENCY',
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
  'contact.sub': 'A new website, a web app, a Shopify store, a redesign or a WordPress theme to customize? Drop me a line.',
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
  'contact.note': 'Your message comes straight to my inbox. I usually reply within 24 hours.',

  // Pied de page
  'footer.text': 'Sydris Mahefa Solofonirina. Designed and built with HTML, CSS &amp; JavaScript.',
  'footer.top': 'Back to top',
};

// Textes générés par script.js
const UI = {
  fr: {
    locale: 'fr-FR',
    roles: ['Full Stack', 'React', 'Laravel', 'WordPress'],
    codeRole: '"Développeur Web Full Stack"',
    codeYears: '// années',
    codeLaunch: '// Lancement du projet…',
    accents: ['Turquoise', 'Violet', 'Orange', 'Vert', 'Bleu', 'Rose', 'Jaune', 'Rouge'],
    sitesLabel: '// QUELQUES SITES',
    copied: '✓ Email copié',
    required: 'Merci de remplir les champs requis',
    opening: 'Ouverture de votre messagerie…',
    sending: 'Envoi en cours…',
    sent: '✓ Message envoyé, merci ! Je vous réponds rapidement.',
    sendError: "L'envoi a échoué. Écrivez-moi à sydris18@gmail.com",
  },
  en: {
    locale: 'en-GB',
    roles: ['full stack dev', 'React developer', 'Laravel developer', 'WordPress expert'],
    codeRole: '"Full Stack Web Developer"',
    codeYears: '// years',
    codeLaunch: '// Starting the project…',
    accents: ['Teal', 'Purple', 'Orange', 'Green', 'Blue', 'Pink', 'Yellow', 'Red'],
    sitesLabel: '// A FEW SITES',
    copied: '✓ Email copied',
    required: 'Please fill in the required fields',
    opening: 'Opening your email app…',
    sending: 'Sending…',
    sent: '✓ Message sent, thank you! I will get back to you soon.',
    sendError: 'Sending failed. Email me at sydris18@gmail.com',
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
