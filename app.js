// Runic Atelier — KO/EN copy switch.
// 버전·상태 문구를 바꿀 때는 index.html(한국어)과 아래 EN을 함께 고쳐요.

const EN = {
  navWorks: 'Projects',
  navAtelier: 'Atelier',
  navContact: 'Contact',
  heroTitle: 'Things we believe are worth making,<br>made to last.',
  heroLead: 'A one-person software atelier crafting quiet, sturdy tools that let people own their memories and their worlds.',
  heroCta: 'Get AKASHA free on Steam',
  heroCta2: 'Explore projects',
  akKicker: 'Flagship · No.01',
  akTagline: 'A lifelong personal archive',
  akBody: 'A local-first archive for the works, people, places and events in your life. Every record stays as a Markdown file in a folder on your own PC, never locked into a service, and an AI agent helps you keep it in order.',
  akFactPrice: 'Price',
  akFactPriceV: 'Free',
  akFactVer: 'Latest',
  akFactLang: 'Languages',
  akCta: 'Get it on Steam',
  akCta2: 'akashalibrary.com ↗',
  worksKicker: 'From the atelier',
  worksTitle: 'One atelier, three doors',
  w1Desc: 'A lifelong personal archive',
  w1Status: 'On Steam · v1.10.0',
  w2Desc: 'A fantasy world wiki built together',
  w2Status: 'Public web wiki live · Steam version in preparation',
  w3Desc: 'A compass for choosing by your own standards',
  w3Status: 'Web app live · v4.10',
  atKicker: 'What we hold to',
  atTitle: 'Not flashy.<br>Built to be used for years.',
  atBody: 'Runic Atelier is an independent studio run by one person. We record what we make, why we make it that way, and the trial and error along the way.',
  p1t: 'Records you own',
  p1b: 'Originals, sources and history stay in your hands, not tied to any platform or AI.',
  p2t: 'Honest longevity',
  p2b: 'No forced ads. We choose light, sturdy structures a one-person studio can stand behind for years.',
  p3t: 'An open workshop',
  p3b: 'We show not just the finished product, but the reasons behind each choice.',
  ctKicker: 'Contact',
  ctTitle: 'Ideas, bug reports, or just a kind word.',
  ftLegal: 'ARCHE policies',
  ftFont: 'Font license',
};

const nodes = [...document.querySelectorAll('[data-i18n]')];
const KO = Object.fromEntries(nodes.map((el) => [el.dataset.i18n, el.innerHTML]));

function setLang(lang) {
  const dict = lang === 'en' ? EN : KO;
  nodes.forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  try { localStorage.setItem('ra-lang', lang); } catch (_) {}
}

document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

const params = new URLSearchParams(location.search);
let initial = params.get('lang');
if (!initial) { try { initial = localStorage.getItem('ra-lang'); } catch (_) {} }
if (!initial && !navigator.language.toLowerCase().startsWith('ko')) initial = 'en';
if (initial === 'en') setLang('en');
