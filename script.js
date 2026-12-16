(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    const en = document.documentElement.lang === 'en';
    toggle.setAttribute('aria-label', open ? (en ? 'Close menu' : '메뉴 닫기') : (en ? 'Open menu' : '메뉴 열기'));
    mobileNav.hidden = !open;
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  window.matchMedia('(min-width:681px)').addEventListener('change', event => {
    if (event.matches) setMenu(false);
  });
  // Language switch: Korean lives in index.html, English below. Edit both together.
  const EN = {
    skip: 'Skip to content',
    brandAria: 'Runic Atelier, back to top',
    name: 'Runic Atelier',
    navAbout: 'About',
    navProjects: 'Projects',
    navApproach: 'Approach',
    navContact: 'Contact',
    heroTitle: 'What we believe in,<br><span>we make ourselves.</span>',
    heroDesc: 'From tools that hold personal records to worlds imagined together.<br>Across disciplines, we build projects that matter.',
    heroCta: 'Explore projects <span aria-hidden="true">↗</span>',
    heroCta2: 'About the atelier <span aria-hidden="true">→</span>',
    logoAria: 'Runic Atelier logo: a golden arch with a rune',
    tagline: 'Where ideas take shape.',
    aboutTitle: 'The reason first,<br>the field second.',
    aboutBody: '<p>Runic Atelier starts from projects we believe are worth making. We aim for things anyone can approach easily, and whose meaning people can appreciate even if they never use them.</p><p>Our first project is <a href="#akasha">AKASHA</a>, a personal archive. We are also building <a href="#arche">ARCHE</a>, a fantasy world grown together, and <a href="#pharos">Pharos</a>, a compass for choosing by your own standards.</p><p>We value not only the finished result, but the questions the process leaves behind.</p>',
    projTitle: 'Projects and ideas.',
    projNote: 'One idea, one world.',
    akArtAria: 'AKASHA official website, opens in a new tab',
    akArtSub: 'A UNIVERSE OF RECORDS',
    akType: 'First project · Personal archive',
    akKo: '',
    akLead: 'A personal archive for your life<br>and the world as you saw it.',
    akDesc: 'From works you love to moments you want to keep.<br>Gather your experiences and thoughts around what matters,<br>and meet them again as time goes by.',
    akFacts: '<span>Free on Steam</span><span>v1.10.0</span><span>한국어 · English · 日本語 · 中文</span>',
    akSteam: 'Get it on Steam',
    akMore: 'Learn about AKASHA',
    newTab: ' (opens in a new tab)',
    arStatus: 'Public wiki live',
    arName: 'ARCHE',
    arDesc: '<p>Build stories together, then create your own.</p><p>A fantasy world we grow and debate together, one that anyone can carry into their own creative work. The public wiki is open to read without signing in.</p>',
    arNote: 'A Steam version is in preparation.',
    arLink: 'Open the ARCHE wiki',
    phStatus: 'Web app live',
    phName: 'Pharos',
    phDesc: '<p>Not the average. Your standards.</p><p>A curation compass for apps, games and AI tools that puts your own priorities ahead of ads and average star ratings.</p>',
    phNote: 'Runs in your browser · v4.10',
    phLink: 'Open Pharos',
    apTitle: 'What matters to us<br class="mobile-break"> while we make things.',
    p1t: 'Easy to approach.',
    p1b: 'We look at how things are used and how hard they are to start. We lower the threshold so interest turns into real experience.',
    p2t: 'Keeping the reason we make it.',
    p2b: 'We respect the original purpose, and change course when a better reason appears. We keep asking what we are making it for.',
    p3t: 'Built to keep going.',
    p3b: 'We reduce the burden of upkeep and look for structures we can run for a long time. Choices made to sustain the work are weighed against why we make it.',
    ctTitle: 'Ideas, bug reports,<br>or just a kind word.',
    ftLine: 'We make projects<br>we believe are worth making.',
    top: 'Back to top',
    copy: '© 2026 Runic Atelier',
    font: 'Font license',
  };
  const textNodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const ariaNodes = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  const KO_TEXT = textNodes.map(el => el.innerHTML);
  const KO_ARIA = ariaNodes.map(el => el.getAttribute('aria-label'));
  const KO_TITLE = document.title;
  const langButtons = document.querySelectorAll('.lang-switch button');
  const setLang = (lang) => {
    const en = lang === 'en';
    textNodes.forEach((el, i) => {
      const v = en ? EN[el.dataset.i18n] : KO_TEXT[i];
      if (v !== undefined) el.innerHTML = v;
    });
    ariaNodes.forEach((el, i) => el.setAttribute('aria-label', en ? EN[el.dataset.i18nAria] : KO_ARIA[i]));
    document.documentElement.lang = en ? 'en' : 'ko';
    document.title = en ? 'Runic Atelier | Projects and the reasons we make them' : KO_TITLE;
    langButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('runic-lang', lang); } catch (_) {}
    const url = new URL(location.href);
    if (en) url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  };
  langButtons.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let initial = new URLSearchParams(location.search).get('lang');
  if (!initial) { try { initial = localStorage.getItem('runic-lang'); } catch (_) {} }
  if (!initial && navigator.language && !navigator.language.toLowerCase().startsWith('ko')) initial = 'en';
  if (initial === 'en') setLang('en');

  if ('IntersectionObserver' in window) {
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('#top, #about, #projects, #approach, #contact').forEach(section => observer.observe(section));
  }
})();
