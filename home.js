/* The homepage only. Needs system.js first. */
/* ---- 1. Hero: the prompt box ---- */
{
  // ---- What the box can do. Launch is photos only. ----
  // The Preview switch at the bottom of the page shows the same box after launch. Add ?preview to the address to see it.
  const KIND = { // what you can make
    picture: { live: true, name: 'Picture ad', hint: '30¢ or less' },
    video: { live: false, name: 'Video ad', hint: 'From a photo or a clip' },
  };
  const svg = d => `<svg class="i" viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;
  // What people can add. The box never lists these: it works out what each file is. A new type is one line here.
  const TYPES = [
    { is: /^image\//, name: 'Photo' }, { is: /^video\//, name: 'Video', icon: svg('<path d="M7 5v10l8-5z"/>') }, { is: /^audio\//, name: 'Sound', icon: svg('<path d="M8 15V5l7-1.500V13M8 15a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM15 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/>') },
    { is: /^link$/, name: 'Link', icon: svg('<path d="M8.500 11.500a3 3 0 0 0 4.300 0l2.700-2.700a3 3 0 0 0-4.300-4.300l-1 1M11.500 8.500a3 3 0 0 0-4.300 0l-2.700 2.700a3 3 0 0 0 4.300 4.300l1-1"/>') },
    { is: /./, name: 'File', icon: svg('<path d="M5 2.800h6.500L15.500 7v10.200H5zM11.500 2.800V7h4"/>') },
  ];
  const TEN = [ // shown by "With 10 files" in the preview switch. The first one is the main photo
    { type: 'image/webp', name: 'Marble', src: 'img/story-marble.webp' }, { type: 'image/webp', name: 'Sand', src: 'img/story-sand.webp' }, { type: 'image/webp', name: 'Night', src: 'img/story-night.webp' }, { type: 'link', name: 'yourshop.com' }, { type: 'video/mp4', name: 'Unboxing.mp4' },
    { type: 'application/pdf', name: 'Brand guide.pdf' }, { type: 'image/svg', name: 'Logo.svg', src: 'img/icon.svg' }, { type: 'audio/mp3', name: 'Jingle.mp3' }, { type: 'text/csv', name: 'Prices.csv' },
  ];
  const DESK = 'img/story-desk.webp';
  // in: the photo it starts from, if we have it
  const IDEA = {
    morning: { in: DESK, words: 'Show my perfume in soft morning light', out: 'img/story-sky.webp' },
    night: { in: DESK, words: 'Show my perfume at midnight, deep blue', out: 'img/story-night.webp' },
    marble: { in: DESK, words: 'Put my perfume on white marble', out: 'img/story-marble-wide.webp' },
    loft: { in: 'img/loft-before.jpg', words: 'Furnish this loft with a leather sofa and two plants', out: 'img/loft-after.jpg' },
    room: { in: 'img/room-before.jpg', words: 'Furnish this living room, keep the walls and window', out: 'img/room-after.jpg' },
    poster: { words: 'An event poster in huge silver letters on deep purple', out: 'img/poster.jpg' },
    fox: { words: 'A friendly little fox sticker for my shop, thick clean lines', out: 'img/sticker.jpg' },
    burger: { video: true, words: 'Our cheeseburger on a steel tray, cheese melting', out: 'img/16-burger-cover.webp' },
    heels: { video: true, words: 'A smiling woman unboxing my pale blue heels', out: 'img/heels.webp' },
    candle: { video: true, words: 'A match lighting my candle, warm light all around', out: 'img/27-candle-cover.webp' },
    sneaker: { video: true, in: 'img/samples-sneaker.jpg', words: 'My white sneaker landing with a puff of dust', out: 'img/28-sneaker-drop-cover.webp' },
  };
  const LOOKS = [[/marble/i, 'img/story-marble-wide.webp'], [/morning|sky|soft light/i, IDEA.morning.out], [/sand|sunny/i, 'img/story-sand.webp'], [/night|deep blue/i, 'img/story-night.webp']];
  const ideas = $$('[data-idea]'), SAYS = ideas.map(b => b.dataset.idea);
  const f = $('#make'), ta = $('#words'), ghost = $('.ghost', f), line = $('span', ghost), slot = $('[data-slot]', f), file = $('input[type=file]', f), note = $('#make-note'), cost = () => kind === 'video' ? '' : `${$('[data-price][aria-checked=true]', f).dataset.price} or less`, label = $('[data-make]', f), go = $('.go', f);
  const from = $('[data-from]', f), clip = $('[data-clip]', f), result = $('[data-result]', f), tag = $('[data-tag]', f);
  let grown = false, kit = [], all = false, kind = 'picture', idea = null, url = null, mine = null, run = 0, at = 1, timer, auto;
  const tell = (t, bad) => { note.textContent = t; note.toggleAttribute('data-error', !!bad); };

  // the example words type themselves, and the matching ad below lifts
  const showGhost = () => { f.classList.toggle('own', !idea && (!!url || !!kit.length || !!ta.value.trim())); ghost.classList.toggle('off', !!ta.value || !!url || !!idea || !!kit.length);  ta.placeholder = ghost.classList.contains('off') && !idea ? 'Now say how it should look, like “on white marble”' : ''; };
  const lift = id => { ideas.forEach(b => b.classList.toggle('now', b.dataset.idea === id)); if (id) document.dispatchEvent(new CustomEvent('look', { detail: id })); };
  const type = n => {
    clearTimeout(timer); const says = SAYS, id = says[at % says.length], s = IDEA[id].words;
    if (!motion) { line.textContent = s; return lift(); }
    if (ghost.classList.contains('off') || document.activeElement === ta) { lift(); return void (timer = setTimeout(() => type(n), 500)); }
    line.textContent = s.slice(0, n); lift(id);
    if (n < s.length) timer = setTimeout(() => type(n + 1), 38); else if (says.length > 1) timer = setTimeout(() => { at++; type(1); }, 2600);
  };
  document.addEventListener('motion', () => type(line.textContent.length));

  // everything after the first photo sits in one row under the words
  const drawKit = () => {
    const box = $('.kit', f); box.hidden = !grown || !!idea || !kit.length; if (box.hidden) return;
    const max = f.clientWidth > 740 ? 5 : f.clientWidth > 500 ? 4 : 2, cutOff = !all && kit.length > max, shown = cutOff ? kit.slice(0, max) : kit;
    box.replaceChildren(...shown.map(x => { const t = TYPES.find(t => t.is.test(x.type)), i = el(`<span class="item${x.src ? ' pic' : ''}">${x.src ? '<img alt="">' : t.icon + '<em></em>'}<button type="button">${svg('<path d="m6 6 8 8M14 6l-8 8"/>')}</button></span>`); if (x.src) { $('img', i).src = x.src; $('img', i).alt = x.name; } else $('em', i).textContent = x.name; $('button', i).setAttribute('aria-label', `Remove ${x.name}`); $('button', i).addEventListener('click', () => { if (x.blob) URL.revokeObjectURL(x.src); kit = kit.filter(y => y !== x); showGhost(); idle(); $('.slot-add', f).focus({ preventScroll: true }); }); return i; }));
    if (cutOff) { const b = el(`<button type="button" class="rest" aria-label="Show ${kit.length - max} more">+${kit.length - max}</button>`); b.addEventListener('click', () => { all = true; drawKit(); $('.slot-add', f).focus({ preventScroll: true }); }); box.append(b); }
  };
  const add = files => { files = [...files]; if (!files.length) return; if (!grown) return own(files[0]); for (const x of files) { if (!url && !idea && /^(image|video)\//.test(x.type)) { own(x); continue; } if (idea) { mine = null; drop(); if (/^(image|video)\//.test(x.type)) { own(x); continue; } } const pic = x.type.startsWith('image/'); kit.push({ type: x.type || 'file', name: x.name, blob: pic, src: pic ? URL.createObjectURL(x) : null }); } file.value = ''; if (url) { showGhost(); idle(); } else photo(null); };
  const adder = $('#adder'); let opener;
  const shutAdder = focus => { if (adder.hidden) return; adder.hidden = true; opener?.setAttribute('aria-expanded', 'false'); if (focus && opener?.isConnected) opener.focus({ preventScroll: true }); };
  const openAdder = b => { if (!adder.hidden) return shutAdder(true); opener = b; b.setAttribute('aria-expanded', 'true'); adder.hidden = false; const q = b.getBoundingClientRect(), p = f.getBoundingClientRect(); adder.style.left = Math.max(12, Math.min(q.left - p.left, p.width - adder.offsetWidth - 12)) + 'px'; const up = q.bottom + 8 + adder.offsetHeight > innerHeight - 8 && q.top - adder.offsetHeight > 80; adder.style.top = (up ? q.top - p.top - adder.offsetHeight - 8 : q.bottom - p.top + 8) + 'px'; $('[data-upload]').focus({ preventScroll: true }); };
  const addLink = () => { const i = $('#link'), v = i.value.trim().replace(/^https?:\/\//, '').replace(/\/$/, ''); if (!/^[^\s.]+\.[^\s]{2,}$/.test(v)) { i.setAttribute('aria-invalid', 'true'); i.focus(); return tell('That link doesn’t look right. Try something like yourshop.com.', true); } i.value = ''; i.removeAttribute('aria-invalid'); shutAdder(); if (idea) { mine = null; drop(); } kit.push({ type: 'link', name: v }); if (url) { showGhost(); idle(); } else photo(null); $('.slot-add', f).focus({ preventScroll: true }); };
  $('[data-upload]').addEventListener('click', () => { shutAdder(); file.click(); }); $('[data-link]').addEventListener('click', addLink);
  $('#link').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addLink(); } });
  adder.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); shutAdder(true); } });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('#adder, .slot-add')) shutAdder(); });

  const light = v => $('.aura').aura?.gather(v);
  const idle = () => {
    run++; f.dataset.state = 'idle'; label.textContent = 'Make my ad'; tag.textContent = idea ? 'Our photo' : url && !clip.hidden ? 'Your video' : 'Your photo'; light(false);
    slot.classList.toggle('has', !!url || !!IDEA[idea]?.in); result.removeAttribute('src'); result.alt = '';
    tell(''); drawKit(); $('[data-cost]', f).textContent = f.classList.contains('own') ? cost() : ''; $('[data-slot-name]', f).textContent = grown ? 'Add files' : url && !idea ? 'Change photo' : 'Add photo';
  };
  const photo = (src, isClip) => {
    clip.hidden = !isClip; if (isClip) { clip.src = src; if (motion) clip.play().catch(() => {}); } else clip.removeAttribute('src');
    if (src && !isClip) { from.src = src; from.alt = idea ? 'Our sample photo' : 'Your photo'; } else { from.removeAttribute('src'); from.alt = ''; }
    showGhost(); idle(); ideas.forEach(b => b.setAttribute('aria-pressed', b.dataset.idea === idea));
  };
  const drop = () => { if (url) { from.removeAttribute('src'); clip.removeAttribute('src'); clip.load(); URL.revokeObjectURL(url); } url = null; if (idea && ta.value === IDEA[idea].words) ta.value = ''; idea = null; file.value = ''; };
  const own = x => {
    if (!x) return; if (mine?.url) URL.revokeObjectURL(mine.url); mine = null; const isClip = x.type.startsWith('video/'); if (isClip ? !KIND.video.live : !x.type.startsWith('image/')) return tell('That file isn’t a photo. Please choose a photo.', true);
    drop(); if (isClip) pickKind('video'); url = URL.createObjectURL(x); photo(url, isClip); ta.focus({ preventScroll: true });
  };
  const pickKind = k => { kind = k; $('[data-quality]', f).hidden = k !== 'picture'; const c = $('[data-kinds]', f).previousElementSibling; $('[data-now]', c).textContent = KIND[k].name; c.setAttribute('aria-label', `Kind of ad: ${KIND[k].name}`); $$('[data-kind]', f).forEach(b => b.setAttribute('aria-checked', b.dataset.kind === k)); };

  document.addEventListener('use-words', e => { clearTimeout(auto); if (idea) { mine = null; drop(); photo(null); } pickKind('picture'); ta.value = e.detail.words; showGhost(); idle(); f.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'center' }); $('.slot-add', f).focus({ preventScroll: true }); });
  ideas.forEach(b => b.addEventListener('click', () => {
    if (!idea && (url || ta.value.trim())) { mine = { url, text: ta.value, isClip: !clip.hidden, kind }; url = null; }
    drop(); idea = b.dataset.idea; document.dispatchEvent(new CustomEvent('look', { detail: idea })); const x = IDEA[idea]; pickKind('picture'); ta.value = x.words; photo(x.in || null);
    // one tap shows the whole thing: the photo, the words, then the ad
    clearTimeout(auto); auto = setTimeout(() => idea === b.dataset.idea && f.dataset.state === 'idle' && f.requestSubmit(), calm.matches ? 0 : 1100);
    if (f.getBoundingClientRect().top < 80) f.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  }));
  $('.slot-add', f).addEventListener('click', () => grown ? openAdder($('.slot-add', f)) : file.click());
  const back = () => { const m = mine; mine = null; drop(); if (m) { pickKind(m.kind); url = m.url; ta.value = m.text; photo(url, m.isClip); } else photo(null); return !!m; };
  $('[data-clear]', f).addEventListener('click', () => { back(); $('.slot-add', f).focus({ preventScroll: true }); });
  ta.addEventListener('input', () => { clearTimeout(auto); showGhost(); idle(); });
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } });
  document.addEventListener('paste', e => { const x = [...(e.clipboardData?.files || [])][0]; if (x && f.getBoundingClientRect().bottom > 0) { e.preventDefault(); add(e.clipboardData.files); } });
  file.addEventListener('change', () => add(file.files));
  ['dragover', 'dragleave', 'drop'].forEach(t => f.addEventListener(t, e => { e.preventDefault(); f.classList.toggle('over', t === 'dragover'); if (t === 'drop') add(e.dataTransfer.files); }));

  // the preview switch: launch, after launch, and a full box
  const kindPick = $('.later', f); let sample = false;
  $('[data-kinds]', f).append(...Object.entries(KIND).map(([id, k], i) => el(`<button type="button" role="menuitemradio" aria-checked="${!i}" data-kind="${id}"><span>${k.name}<small>${k.hint}</small></span></button>`)));
  const mode = m => {
    grown = m !== '0'; f.classList.toggle('grown', grown); kindPick.hidden = !grown; KIND.video.live = grown; file.multiple = grown; file.accept = grown ? 'image/*,video/*,audio/*,.pdf' : 'image/*'; shutAdder();
    clearTimeout(auto); kit = []; all = false; if (sample || idea || (!grown && !clip.hidden)) { if (sample) ta.value = ''; mine = null; drop(); } sample = m === '10';
    if (!grown) pickKind('picture'); if (sample) { drop(); url = DESK; kit = [...TEN]; ta.value = IDEA.morning.words; }
    photo(url, !!url && !sample && !clip.hidden);
    $$('.preview button').forEach(b => b.setAttribute('aria-pressed', b.dataset.later === m));
  };
  const query = new URLSearchParams(location.search); $('.preview').hidden = !query.has('preview');
  $$('.preview button').forEach(b => b.addEventListener('click', () => { mode(b.dataset.later); if (f.getBoundingClientRect().top < 80 || f.getBoundingClientRect().bottom > innerHeight) scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); }));
  mode(query.has('later') ? '1' : '0');
  new IntersectionObserver(([e]) => $('.top').classList.toggle('past', !e.isIntersecting)).observe(f);

  // menus open under their button
  const menus = $$('[data-menu]', f).map(b => ({ b, m: b.nextElementSibling }));
  const shut = back => menus.forEach(({ b, m }) => { if (!m.hidden) { m.hidden = true; b.setAttribute('aria-expanded', 'false'); if (back) b.focus({ preventScroll: true }); } });
  menus.forEach(({ b, m }) => {
    const items = $$('button', m);
    b.addEventListener('click', () => { const open = m.hidden; shut(); if (open) { m.hidden = false; m.classList.remove('up'); m.classList.toggle('up', m.getBoundingClientRect().bottom > innerHeight - 8); b.setAttribute('aria-expanded', 'true'); ($('[aria-checked=true]', m) || items[0]).focus({ preventScroll: true }); } });
    m.addEventListener('keydown', e => {
      const i = items.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1 + items.length, Home: 0, End: items.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); items[to % items.length].focus(); } else if (e.key === 'Escape') { e.stopPropagation(); shut(true); } else if (e.key === 'Tab') shut();
    });
    items.forEach(x => x.addEventListener('click', () => {
      if (x.getAttribute('aria-disabled') === 'true') return;
      if (x.dataset.v) { items.forEach(y => y.setAttribute('aria-checked', y === x)); $('[data-now]', b).textContent = x.dataset.show || x.dataset.v; if (x.dataset.price && f.dataset.state === 'idle') idle(); b.setAttribute('aria-label', `${m.dataset.set}: ${x.dataset.v}`); const s = $('.shape', b); if (s) s.style.cssText = $('.shape', x).style.cssText; }
      shut(true); if (x.dataset.kind) { pickKind(x.dataset.kind); if (f.dataset.state === 'idle') idle(); }
    }));
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.pick')) shut(); });

  f.addEventListener('submit', async e => {
    e.preventDefault(); if (f.dataset.state === 'busy') return;
    if (f.dataset.state === 'done') { const had = back(); if (!had) file.click(); return (had ? ta : $('.slot-add', f)).focus({ preventScroll: true }); }
    if (!url && !idea && !kit.length && !ta.value.trim()) { tell('Add a photo or a few words first.', true); return ta.focus({ preventScroll: true }); }
    if (!idea) return say('This is where you’d sign in and get your ad. Sign-in isn’t part of this preview.');
    const x = IDEA[idea], src = x.in === DESK ? LOOKS.find(l => l[0].test(ta.value))?.[1] : ta.value.trim() === x.words ? x.out : null;
    if (!src) return tell(x.in === DESK ? 'For this photo, try the words marble, morning light, sand or midnight.' : 'This example only works with its own words. To change them, add your own photo.', true);
    const me = ++run; f.dataset.state = 'busy'; label.textContent = 'Making it'; tag.textContent = 'Making it'; slot.classList.add('has'); tell(''); light(true); result.src = src;
    await Promise.all([result.decode().catch(() => {}), new Promise(r => setTimeout(r, calm.matches ? 0 : 2300))]);
    if (me !== run) return;
    f.dataset.state = 'done'; result.alt = 'The finished example ad'; tag.textContent = x.video ? 'From our sample video' : 'Example ad'; setTimeout(() => light(false), 900); label.textContent = mine ? 'Back to mine' : 'Use my photo';
    tell('We made this one earlier.'); note.append(' ', el('<a href="#how">See what happens next</a>'));
  });
  line.textContent = IDEA[SAYS[0]].words; type(line.textContent.length);
}

/* ---- Any scene: keeps going round while you can see it. A press gives that scene longer, and the pause button stops it ---- */
{
  const box = $('.any'), imgs = $$('.any-view img', box), line = $('.any-view i', box), btns = $$('.any-pick button', box), HOLD = 2200, WIPE = { duration: 1400, easing: 'cubic-bezier(.65, 0, .35, 1)' };
  let now = 0, seen = false, timer = 0, moves = [];
  const show = i => {
    if (i === now) return;
    moves.forEach(m => m.finish()); imgs.forEach((m, k) => { m.classList.toggle('was', k === now); m.classList.toggle('on', k === i); });
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); now = i;
    moves = motion ? [imgs[i].animate({ clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'] }, WIPE), line.animate({ left: ['0%', '100%'], opacity: [1, 1] }, WIPE)] : [];
  };
  const wait = (hold = HOLD) => { clearTimeout(timer); if (motion && seen) timer = setTimeout(() => { show((now + 1) % imgs.length); wait(HOLD + WIPE.duration); }, hold); };
  btns.forEach((b, i) => b.addEventListener('click', () => { show(i); wait(6000); }));
  document.addEventListener('motion', () => wait());
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wait(); }, { threshold: .4 }).observe(box);
}

/* ---- 3. How it works: one ad that never leaves the stage. Every step asks for one pick. ---- */
{
  const ride = $('.ride'), items = $$('.steps li', ride), box = $('[data-choices]', ride), ask = $('#ask'), news = $('[data-news]', ride), imgs = $$('.ad img', ride);
  const LOOKS = { sky: ['Morning light', '“In soft morning light”', '$392'], night: ['Midnight', '“At midnight, all blue”', '$0'], marble: ['Marble', '“On white marble”', '$196'], sand: ['Warm sand', '“On warm, sunny sand”', '$98'] }, ORDER = Object.keys(LOOKS);
  const lookList = ORDER.map(k => [k, LOOKS[k][0], `img/story-${k}.webp`]);
  const STEPS = [
    { name: 'Create', ask: 'Pick a look', key: 'look', list: lookList, show: ['night', 'marble', 'sky'] },
    { name: 'Launch', ask: 'Pick where it goes', key: 'place', list: [['feed', 'Feed'], ['story', 'Stories'], ['shop', 'Your shop']], show: ['story', 'shop'] },
    { name: 'Track', ask: 'Pick an ad', key: 'look', list: lookList, show: ['marble', 'night', 'sky'] },
    { name: 'Grow', ask: 'Pick what to do', key: 'act', list: [['more', 'Make 3 more like it'], ['spend', 'Spend more on it'], ['pause', 'Pause the one that didn’t sell']], show: ['spend', 'pause'] },
  ], TIME = 8000;
  let step = 0, live = !calm.matches, seen = false, over = false, t = 0, last = 0, raf = 0, shown = 0, laps = 0;
  const fill = n => ride.style.setProperty('--fill', n);
  const paint = () => {
    const S = STEPS[step], look = step === 3 ? (ride.dataset.act === 'pause' ? 'night' : 'sky') : ride.dataset.look;
    imgs.forEach((m, i) => m.classList.toggle('on', ORDER[i] === look)); $('.words', ride).textContent = LOOKS[look][1]; $('[data-sold]', ride).textContent = LOOKS[look][2];
    $$('.bars-now li', ride).forEach(l => l.classList.toggle('on', l.dataset.l === look)); $$('button', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === ride.dataset[S.key]));
  };
  const pick = v => { ride.dataset[STEPS[step].key] = v; paint(); };
  const tell = v => news.textContent = ({ 0: LOOKS[v]?.[1], 1: `Shown in ${{ feed: 'the feed', story: 'stories', shop: 'your shop' }[v]}`, 2: `${LOOKS[v]?.[0]} sold ${LOOKS[v]?.[2]} from $70 in ads`, 3: { more: 'Three more ads in the same light', spend: 'From $5 a day to $6 a day', pause: 'Paused. $70 spent, nothing sold' }[v] })[step];
  const open = i => {
    step = i; t = 0; shown = 0; ride.dataset.step = i; const S = STEPS[i]; ask.textContent = S.ask; if (i === 3) ride.dataset.act = 'more';
    items.forEach((li, k) => { li.classList.toggle('on', k === i); const b = $('button', li); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    box.replaceChildren(...S.list.map(([v, name, img]) => { const b = el(`<button type="button" data-v="${v}">${img ? `<img src="${img}" alt="">` : ''}${name}</button>`); b.addEventListener('click', () => { stop(); pick(v); tell(v); }); return b; }));
    fill(0); paint();
  };
  const stop = () => { live = false; fill(0); };
  const tick = now => {
    raf = 0; const d = Math.min(100, now - last); last = now;
    if (live && seen && !over) {
      t += d; fill(Math.min(1, t / TIME)); const S = STEPS[step], due = Math.floor(t / TIME * (S.show.length + 1));
      if (due > shown && S.show[shown]) pick(S.show[shown++]);   // it presses its own choices, so you can see they press
      if (t >= TIME) { if (step === 3 && ++laps >= 1) { open(0); stop(); laps = 0; } else open((step + 1) % 4); }
    }
    run();
  };
  const run = () => { if (!raf && live && seen) raf = requestAnimationFrame(tick); };
  items.forEach((li, i) => $('button', li).addEventListener('click', () => { stop(); open(i); }));
  document.addEventListener('motion', () => { if (!motion) stop(); });
  const choose = $('.choose', ride); choose.addEventListener('pointerenter', () => over = true); choose.addEventListener('pointerleave', () => over = false); ride.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) stop(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = performance.now(); run(); }, { threshold: .45 }).observe($('.stage', ride));
  open(0);
}

/* ---- 2. Examples: everything at a glance, or one kind of business at a time ---- */
{
  const grid = $('.trades'), tags = $('.tags'), names = ['All', ...Object.keys(SETS)];
  const pic = ([img, , , at]) => `<img src="img/${img}" alt="" loading="lazy" style="object-position:${at}">`;
  const show = (name, focus) => {
    $$('button', tags).forEach(b => b.setAttribute('aria-pressed', b.dataset.tag === name)); const all = name === 'All'; grid.classList.toggle('few', !all); grid.style.setProperty('--n', all ? 5 : SETS[name].length);
    grid.replaceChildren(...(all ? Object.entries(SETS).map(([n, set]) => { const b = el(`<button type="button" aria-label="See ${n} examples">${pic(set[0])}<span>${n}</span></button>`); b.addEventListener('click', () => show(n, true)); return b; })
      : SETS[name].map(x => { const d = el(`<article>${pic(x)}<h3>${x[1]}</h3><button type="button" class="btn small" aria-label="Use this idea: ${x[1]}">Use this idea</button></article>`); $('button', d).addEventListener('click', () => document.dispatchEvent(new CustomEvent('use-words', { detail: { words: x[2] } }))); return d; })));
    const t = $(`[data-tag="${name}"]`, tags); tags.scrollTo?.({ left: t.offsetLeft - 20, behavior: calm.matches ? 'auto' : 'smooth' }); if (focus) t.focus({ preventScroll: true });
  };
  tags.append(...names.map(n => { const b = el(`<button type="button" data-tag="${n}" aria-pressed="false">${n}</button>`); b.addEventListener('click', () => show(n)); return b; })); show('All');
}

/* ---- 4. Pricing ---- */
{
  const box = $('.plans'), note = $('[data-paynote]');
  const card = (d, mode, i) => {
    const month = mode === 'month', a = el(`<article class="plan card${month && i === 1 ? ' mid' : ''}"><div class="plan-top"><h3>${d.n}</h3>${d.sizes ? `<div class="seg" role="radiogroup" aria-label="Dream Max size">${d.sizes.map((s, k) => `<label><input type="radio" name="max" value="${k}"${k ? '' : ' checked'}>$${s.p}</label>`).join('')}</div>` : ''}</div><p class="cost"></p><p class="count"></p><p class="perk"></p><a class="btn${month && i === 1 ? '' : ' light'}" href="${d.h}">${month ? `Start with ${d.n}` : `Buy for $${d.p}`}</a></article>`);
    const fill = s => { $('.cost', a).innerHTML = `$${s.p} <small>${month ? 'a month' : 'once'}</small>`; $('.count', a).innerHTML = `Up to ${s.c.toLocaleString('en-US')} ads<small>About ${s.e}¢ each</small>`; $('.perk', a).textContent = s.k || d.k || 'Credits don’t expire'; };
    fill(d.sizes?.[0] || d); $$('input', a).forEach(r => r.addEventListener('change', () => fill(d.sizes[r.value])));
    return a;
  };
  const draw = mode => { box.replaceChildren(...(mode === 'month' ? PLANS : PACKS).map((d, i) => card(d, mode, i))); note.textContent = `${mode === 'month' ? 'Cancel any time. ' : 'Nothing renews. '}Ad counts are for standard quality. For now, you need a Google account and must be in Canada or the US.`; };
  $$('input[name=pay]').forEach(r => r.addEventListener('change', () => draw(r.value))); draw('month');
}

/* ---- 4. Why Dreamshot: one alternative at a time ---- */
{
  const THEM = [
    ['Hiring someone', 'M8 56H512', '150 14 0 14 0 14 0 14 0 14 90 14 0 14 0 14 0 14 400', ['A photographer or designer', 'When they can fit you in', 'A fee for each job', 'It’s one big launch']],
    ['Doing it yourself', 'M8 56H90c40 0 40-44 16-44s-24 44 16 44h70c56 0 56-52 26-52s-30 52 26 52h60c36 0 36-38 14-38s-22 38 14 38h44c44 0 44-46 18-46s-18 46 18 46H512', '', ['A good photo and a design app', 'Once you’ve designed it', 'Your time, plus the app', 'You enjoy it and have the time']],
    ['AI video studios', 'M8 56H130M130 56c30 0 30-40 60-40h130M130 56h190M130 56c30 0 30 20 60 20h130M320 16c30 0 30 40 60 40h132M320 76c30 0 30-20 60-20', '', ['An AI model and the right settings', 'Quick, once you know the tool', 'Credits, more for some AI models', 'You mostly make video']],
  ], ROW = ['You need', 'First ad', 'You pay', 'Best if'], seg = $('.versus .tabs'), them = $('.them'), motions = $$('.ring animateMotion');
  if (calm.matches) $$('.ring circle').forEach(c => { c.setAttribute('cx', 512); c.setAttribute('cy', 56); });
  const show = (i, move) => { const [n, d, dash, a] = THEM[i], path = $('path', them); $('.picked', them).textContent = n; path.setAttribute('d', d); path.style.strokeDasharray = dash; motions[0].setAttribute('path', i === 2 ? 'M8 56H130c30 0 30-40 60-40h130c30 0 30 40 60 40h132' : d); $('dl', them).replaceChildren(...ROW.map((r, k) => el(`<div><dt>${r}</dt><dd>${a[k]}</dd></div>`))); if (calm.matches || move) $('.ring').classList.add('go'); if (move && !calm.matches) motions.forEach(m => m.beginElement()); const l = $$('label', seg)[i]; if (l) seg.scrollLeft = l.offsetLeft - 20; };
  THEM.forEach(([n], i) => { const l = el(`<label><input type="radio" name="versus"${i ? '' : ' checked'}>${n}</label>`); $('input', l).addEventListener('change', () => show(i, true)); seg.append(l); });
  show(0); new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); show($$('input', seg).findIndex(x => x.checked), true); } }, { threshold: .5 }).observe($('.ring'));
}

/* ---- Closing: a wall of finished ads, the same idea as the sign-in page ---- */
{
  const wall = $('.wall'), rows = $('div', wall), ADS = ['curls', '28-sneaker-drop-cover', 'tea', '30-coffee-beans', 'treat', 'chain', 'city', '27-candle-cover', 'podcast', '16-burger-cover', 'sea', 'story-night', 'heels', '19-string-lights-cover', 'roller', 'poster.jpg', 'story-marble'];
  // three ads to a column, shown three times so the loop has no seam; neighbours drift opposite ways, and an ad only comes back six columns later
  const col = c => { const set = [0, 1, 2].map(r => ADS[(c * 3 + r) % ADS.length]).map(n => `<img src="img/${n.includes('.') ? n : n + '.webp'}" alt="" decoding="async">`).join(''); return el(`<div>${set.repeat(3)}</div>`); };
  let n = 0; const fit = () => { const w = innerWidth <= 760 ? 152 : 216, need = Math.ceil(innerWidth / w) + 2; while (n < need) rows.append(col(n++)); };
  // nothing loads until the section is near, nothing moves until it is on screen
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); fit(); addEventListener('resize', fit); } }, { rootMargin: '1200px' }).observe(wall);
  new IntersectionObserver(([e]) => wall.classList.toggle('on', e.isIntersecting)).observe(wall);
}

/* ---- Words picked on the Examples page land in the prompt box ---- */
{ const words = new URLSearchParams(location.search).get('words'); if (words) addEventListener('load', () => document.dispatchEvent(new CustomEvent('use-words', { detail: { words: words.slice(0, 600) } }))); }
