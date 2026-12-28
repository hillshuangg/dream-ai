/* Shared by every page: header, menu, messages, question topics, light or dark, footer. Safe on a page that lacks any of them. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let motion = !calm.matches;
const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));

/* ---- Links to pages that don't exist yet ---- */
const toast = $('.toast'); let toastT;
const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 3000); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="/"]'); if (a) { e.preventDefault(); say('That page isn’t part of this preview.'); } });
const top_ = $('.top'), bar = () => top_.classList.toggle('solid', scrollY > 12); addEventListener('scroll', bar, { passive: true }); bar();
/* one solid button at a time: the header's waits until the page's first one has gone behind it */
if ($('#lead')) new IntersectionObserver(es => top_.classList.toggle('past', !es.at(-1).isIntersecting), { rootMargin: '-72px 0px 0px' }).observe($('#lead'));
/* coming from another page to a section, like Pricing: land right on it. The smooth scroll gets lost while the page is still filling in */
addEventListener('load', () => { const to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (to && performance.getEntriesByType('navigation')[0]?.type === 'navigate') to.scrollIntoView({ behavior: 'instant' }); });
/* the menu shows where you are: the page, or the section on the homepage */
{ const page = l => l.pathname.replace(/\.html$/, ''); $$('.top nav a, #menu a, .cols a').forEach(a => { if (!a.hash && page(a) === page(location).replace(/guide-\w+$/, 'learn')) a.setAttribute('aria-current', 'page'); }); }
{ const links = $$('.top nav a').filter(a => a.getAttribute('href')[0] === '#' && $(a.hash)); const io = new IntersectionObserver(es => es.forEach(e => { const a = links.find(a => a.hash === '#' + e.target.id); e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54%' }); links.forEach(a => io.observe($(a.hash))); }
$$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').hidePopover()));
$$('.aura-pause').forEach((b, _, all) => b.addEventListener('click', () => {   // one switch for all motion, within reach wherever something moves
  const held = b.getAttribute('aria-pressed') !== 'true';
  $$('.aura, .aurora').forEach(c => c.aura?.hold(held)); motion = !held; document.documentElement.classList.toggle('held', held); document.dispatchEvent(new Event('motion'));
  all.forEach(x => { x.setAttribute('aria-pressed', held); x.setAttribute('aria-label', held ? 'Play the motion' : 'Pause the motion'); });
}));

/* ---- Questions, by topic ---- */
$$('.topics button').forEach((b, _, all) => b.addEventListener('click', () => { press(all, b); const t = b.dataset.topic; $$('.fig').forEach(f => f.hidden = f.dataset.fig !== t); $$('.faq-list > [data-topic]').forEach(d => d.hidden = d.dataset.topic !== t); }));

/* ---- Light or dark. The choice is remembered on this device ---- */
{
  const root = document.documentElement, all = $$('.theme');
  const label = () => { const next = root.dataset.theme === 'light' ? 'Dark' : 'Light'; all.forEach(b => { $('span', b).textContent = b.title = `${next} mode`; }); $('meta[name=theme-color]').content = root.dataset.theme === 'light' ? '#72a1ff' : '#05070c'; };
  all.forEach(b => b.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('theme', root.dataset.theme); } catch {} label(); document.dispatchEvent(new CustomEvent('theme')); }));
  label();
}

/* ---- Footer: open lists on a wide screen, tap to open on a phone ---- */
{
  const small = matchMedia('(max-width: 539px)'), heads = $$('.cols h2 button');
  const set = () => heads.forEach(b => { b.disabled = !small.matches; b.setAttribute('aria-expanded', !small.matches); });
  heads.forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
  small.addEventListener('change', set); set();
}
