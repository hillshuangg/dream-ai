/* The signed-in app: header, account menu, phone tab bar, sample account, and anything two app pages share. Loads before system.js. It's a mockup: nothing is sent, made or charged. */
const ICON = {
  make: '<path d="M10 4v12M4 10h12"/>', projects: '<path d="M2.500 6V4.800A1.300 1.300 0 0 1 3.800 3.500h3.400l1.800 2h7.200a1.300 1.300 0 0 1 1.300 1.300v8.400a1.300 1.300 0 0 1-1.300 1.300H3.800a1.300 1.300 0 0 1-1.300-1.300z"/>', templates: '<rect x="3" y="3" width="6" height="8" rx="1.300"/><rect x="11" y="3" width="6" height="5" rx="1.300"/><rect x="3" y="13" width="6" height="4" rx="1.300"/><rect x="11" y="10" width="6" height="7" rx="1.300"/>',
  photo: '<rect x="2.500" y="3.500" width="15" height="13" rx="2.500"/><path d="m3 14 4-4 3 3 2.500-2.500 4.500 4.500"/><circle cx="13" cy="7.300" r="1.200"/>', pen: '<path d="M3.500 16.500 4.300 13 13 4.300a1.400 1.400 0 0 1 2 0l.7.7a1.400 1.400 0 0 1 0 2L7 15.700z"/>',
  down: '<path d="M10 3v9.500M6 9l4 4 4-4M3.500 16.500h13"/>', x: '<path d="m6 6 8 8M14 6l-8 8"/>', back: '<path d="m12 5-5 5 5 5"/>', next: '<path d="m8 5 5 5-5 5"/>', open: '<path d="m6 8 4 4 4-4"/>', bin: '<path d="M4 5.500h12M8 5.500V3.800h4v1.700M5.500 5.500l.7 11h7.600l.7-11"/>', look: '<circle cx="9" cy="9" r="5.500"/><path d="m13 13 4 4"/>',
  redo: '<path d="M16 8H8a4 4 0 0 0 0 8h4M13 4.500 16.500 8 13 11.500"/>', results: '<path d="M4 16v-5M10 16V4M16 16V8.500"/>', size: '<path d="M3.500 7.500v-4h4M16.500 12.500v4h-4M3.500 3.500l5 5M16.500 16.500l-5-5"/>', link: '<path d="M8.500 11.500a3 3 0 0 0 4.300 0l2.700-2.700a3 3 0 0 0-4.300-4.300l-1 1M11.500 8.500a3 3 0 0 0-4.300 0l-2.700 2.700a3 3 0 0 0 4.300 4.300l1-1"/>', tick: '<path d="m4.500 10.500 3.500 3.500 7.500-8"/>',
  aim: '<circle cx="10" cy="10" r="6"/><path d="M10 2v4M10 14v4M2 10h4M14 10h4"/>',
  spark: '<path d="M10 3l1.700 5.300L17 10l-5.300 1.700L10 17l-1.700-5.300L3 10l5.300-1.700z"/>', words: '<path d="M4 5.500V4h12v1.500M10 4v12M7.500 16h5"/>', undo: '<path d="M4 8h8a4 4 0 0 1 0 8H8M7 4.500 3.500 8 7 11.500"/>',
  sun: '<circle cx="10" cy="10" r="3.500"/><path d="M10 2v1.800M10 16.200V18M2 10h1.800M16.200 10H18M4.300 4.300l1.300 1.300M14.400 14.400l1.300 1.300M4.300 15.700l1.300-1.300M14.400 5.600l1.300-1.300"/>', moon: '<path d="M16.500 12A7 7 0 0 1 8 3.500 7 7 0 1 0 16.500 12z"/>',
};
const icon = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 20 20" aria-hidden="true">${ICON[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), enc = encodeURIComponent;
const src = s => s.startsWith('data:') ? s : `img/${s}`;
const many = (n, one) => `${n.toLocaleString('en-US')} ${one}${n === 1 ? '' : 's'}`;

/* ---- Looks and sizes. tall is for Post and Story, wide for Square and Wide. Moods work on any picture ---- */
const SIZES = [{ n: 'Square', r: 1, for: 'For your feed and shop' }, { n: 'Post', r: .8, for: 'For Instagram and Facebook' }, { n: 'Story', r: .5625, for: 'For stories and reels' }, { n: 'Wide', r: 1.778, for: 'For YouTube and banners' }];
const LOOKS = {
  perfume: [{ n: 'Marble', tall: 'story-marble-wide.webp', wide: 'scene-marble.webp', at: '66% 100%', ink: 'dark' }, { n: 'Sky', tall: 'story-sky.webp', wide: 'scene-sky.webp', ink: 'dark' }, { n: 'Night', tall: 'story-night.webp', wide: 'scene-night.webp' }, { n: 'Sand', tall: 'story-sand.webp', wide: 'scene-sand.webp', ink: 'dark' }],
  sneaker: [{ n: 'Concrete', tall: 'samples-sneaker.jpg', wide: 'samples-sneaker.jpg' }, { n: 'Dust', tall: '28-sneaker-drop-cover.webp', wide: '28-sneaker-drop-cover.webp' }, { n: 'Street', tall: 'city.webp', wide: 'city.webp', at: '50% 30%' }],
};
const MOODS = [{ n: 'Warm', fx: 'sepia(.28) saturate(1.25)' }, { n: 'Bright', fx: 'brightness(1.14)' }, { n: 'Evening', fx: 'brightness(.66) saturate(1.15)' }, { n: 'Vivid', fx: 'saturate(1.5)' }];
const looksOf = id => LOOKS[id] || (id ? MOODS : LOOKS.perfume);
const RULES = {
  perfume: [[/clos|zoom/i, 'story-sky-close.webp'], [/podium|stand/i, 'story-sky-podium.webp'], [/arch/i, 'story-sky-arch.webp'], [/night|dark|evening/i, 'Night'], [/sand|sunny|beach/i, 'Sand'], [/marble|stone/i, 'Marble'], [/morning|sky|soft/i, 'Sky']],
  sneaker: [[/dust|smoke/i, 'Dust'], [/street|city|person|someone/i, 'Street'], [/concrete|ground/i, 'Concrete']],
};
const TRY = { perfume: ['Put it in an archway', 'On white marble', 'Come in closer', 'Make it night'], sneaker: ['Kick up some dust', 'Put it on the street', 'On bare concrete'] };
/* What the AI would send back: the version it starts from, plus the changes. Each version is kept */
const change = (id, from, { text = '', look, size, words }) => {
  const v = { ...from, note: text || [look, words && `“${words}”`, size].filter(Boolean).join(', ') || 'First version', size: size || from.size, words: words ?? from.words };
  const set = n => { const l = looksOf(id).find(l => l.n === n); if (!l) return; v.look = n; if (l.fx) v.fx = l.fx; else Object.assign(v, { fx: '', at: l.at, ink: l.ink, img: l.tall }); };
  if (look) set(look);
  const hit = text && RULES[id]?.find(([r]) => r.test(text)), mood = text && !hit && MOODS.find(m => new RegExp(m.n, 'i').test(text));
  if (hit) hit[1].includes('.') ? Object.assign(v, { img: hit[1], look: 'Sky', fx: '', at: '', ink: 'dark' }) : set(hit[1]); else if (mood) v.fx = mood.fx; else if (text) v.sample = true;
  const l = LOOKS.perfume.find(l => l.tall === v.img || l.wide === v.img), r = SIZES.find(s => s.n === v.size).r; if (l) { v.img = r >= 1 ? l.wide : l.tall; v.at = r >= 1 ? '' : l.at; }
  if (/^u/.test(id)) v.sample = true; return v;
};
/* Light is a slider, not a new picture: bright and warm each run from -1 to 1 */
const lit = v => [v.fx, v.bright ? `brightness(${1 + v.bright * .4})` : '', v.warm > 0 ? `sepia(${v.warm * .4}) saturate(${1 + v.warm * .35})` : v.warm < 0 ? `hue-rotate(${v.warm * -14}deg) saturate(${1 + v.warm * .35})` : ''].filter(Boolean).join(' ');
const cur = a => a.v[a.at ?? a.v.length - 1]; // an ad is one picture. v is its undo history, at is where you are in it
const ratio = v => SIZES.find(s => s.n === v.size)?.r || .8;
const face = (v, c = '') => `<img class="${c}" src="${src(v.img)}" alt="" style="object-position:${v.at || '50% 50%'}${lit(v) ? `;filter:${lit(v)}` : ''}">`;
const says = v => v.words ? `<p class="line-on ${v.ink || ''} ${v.low ? 'low' : ''}" style="--fit:${Math.min(ratio(v) >= 1 ? 7.5 : 11, 170 / v.words.length)}cqw">${esc(v.words)}</p>` : '';

/* ---- What's on a shop's page, for the sample shop link ---- */
const SHOP = [{ n: 'Green blender', img: 'samples-blender.jpg' }, { n: 'Coffee beans', img: '30-coffee-beans.webp' }, { n: 'Soy candle', img: '27-candle-cover.webp' }, { n: 'String lights', img: '19-string-lights-cover.webp' }, { n: 'Blue heels', img: '23-heels-unboxing-cover.webp' }, { n: 'Curl cream', img: 'curls.webp' }];

/* ---- The sample account. ?as=new shows a first visit, ?as=member one with work in it. Changes stay in this browser ---- */
const V = (img, look, size, more) => ({ img, look, size, words: '', note: 'First version', ...more }), A = (id, when, ...v) => ({ id, when, v });
const START = {
  new: { credits: 0, plan: '', ok: false, meta: false, projects: [], log: [] },
  member: { credits: 7790, plan: 'Creator', ok: true, meta: true, projects: [
    { id: 'perfume', name: 'Amber perfume', photo: 'story-desk.webp', ads: [
      { ...A('a1', 'Today', V('story-sky.webp', 'Sky', 'Post', { ink: 'dark', mid: 1 }), V('story-sky-podium.webp', 'Sky', 'Post', { ink: 'dark', mid: 2 }), V('story-night.webp', 'Night', 'Post', { mid: 3 }), V('story-night.webp', 'Night', 'Post', { mid: 3, words: 'After dark.' })),
        talk: [{ q: 'Show my perfume in soft morning light', mid: 1, v: V('story-sky.webp', 'Sky', 'Post', { ink: 'dark', mid: 1 }) }, { q: 'Put it on a podium', part: 'Bottle', mid: 2, v: V('story-sky-podium.webp', 'Sky', 'Post', { ink: 'dark', mid: 2 }) }, { q: 'Make it night', part: 'Background', mid: 3, v: V('story-night.webp', 'Night', 'Post', { mid: 3 }) }, { q: 'Add the words “After dark.”', free: true }] },
      A('a2', 'Yesterday', V('story-marble-wide.webp', 'Marble', 'Post', { at: '66% 100%', ink: 'dark' })), A('a3', 'Dec 28', V('story-sand.webp', 'Sand', 'Post', { ink: 'dark' })), A('a4', 'Dec 28', V('scene-sky.webp', 'Sky', 'Square', { ink: 'dark', words: 'New this week' })), A('a5', 'Dec 28', V('story-sky-arch.webp', 'Sky', 'Post', { ink: 'dark' })), A('a6', 'Dec 27', V('scene-night.webp', 'Night', 'Wide')), A('a7', 'Dec 27', V('story-sky-close.webp', 'Sky', 'Square', { ink: 'dark' }))] },
    { id: 'sneaker', name: 'White sneaker', photo: 'samples-sneaker-cutout.webp', cut: true, ads: [A('b1', 'Dec 22', V('samples-sneaker.jpg', 'Concrete', 'Square')), A('b2', 'Dec 22', V('28-sneaker-drop-cover.webp', 'Dust', 'Post')), A('b3', 'Dec 21', V('city.webp', 'Street', 'Story', { at: '50% 30%' }))] },
    { id: 'necklace', name: 'Gold necklace', photo: 'chain.webp', ads: [A('c1', 'Dec 19', V('sea.webp', '', 'Post', { at: '50% 40%' })), A('c2', 'Dec 19', V('chain.webp', '', 'Square', { at: '50% 70%' })), A('c3', 'Dec 18', V('07-gold-necklace.webp', '', 'Story'))] },
    { id: 'loft', name: 'Brick loft', photo: 'loft-before.jpg', ads: [A('d1', 'Dec 15', V('loft-after.jpg', '', 'Post'))] },
    { id: 'treats', name: 'Dog treats', photo: '05-dog-treats.webp', ads: [A('e1', 'Dec 13', V('treat.webp', '', 'Post')), A('e2', 'Dec 13', V('05-dog-treats.webp', '', 'Story'))] },
    { id: 'room', name: 'Living room', photo: 'room-before.jpg', ads: [A('f1', 'Dec 12', V('room-after.jpg', '', 'Post'))] },
  ], log: [
    { t: 'Amber perfume', s: 'Make it night', img: 'story-night.webp', c: -30, when: 'Today', to: 'p=perfume&a=a1' }, { t: 'Amber perfume', s: 'Put it on a podium', img: 'story-sky-podium.webp', c: -30, when: 'Today', to: 'p=perfume&a=a1' }, { t: 'Credits returned', s: 'That picture couldn’t be made', c: 30, when: 'Today' }, { t: 'Amber perfume', s: 'Come in closer', c: -30, when: 'Today', img: 'story-sky.webp', failed: true },
    { t: 'Amber perfume', s: 'Marble', img: 'story-marble-wide.webp', c: -30, when: 'Yesterday', to: 'p=perfume&a=a2' }, { t: 'Amber perfume', s: 'Sand', img: 'story-sand.webp', c: -30, when: 'Dec 28', to: 'p=perfume&a=a3' }, { t: 'Amber perfume', s: 'Sky', img: 'scene-sky.webp', c: -30, when: 'Dec 28', to: 'p=perfume&a=a4' }, { t: 'Amber perfume', s: 'Night', img: 'scene-night.webp', c: -30, when: 'Dec 27', to: 'p=perfume&a=a6' }, { t: 'Amber perfume', s: 'Sky', img: 'story-sky-close.webp', c: -30, when: 'Dec 27', to: 'p=perfume&a=a7' },
    { t: 'Creator plan', s: '$49, Visa', c: 8000, when: 'Dec 24', paid: true }, { t: 'White sneaker', s: 'Concrete', img: 'samples-sneaker.jpg', c: -30, when: 'Dec 22', to: 'p=sneaker&a=b1' }, { t: 'White sneaker', s: 'Dust', img: '28-sneaker-drop-cover.webp', c: -30, when: 'Dec 22', to: 'p=sneaker&a=b2' }, { t: 'Gold necklace', s: 'By the sea', img: 'sea.webp', c: -30, when: 'Dec 19', to: 'p=necklace&a=c1' }, { t: 'Small pack', s: '$10, Visa', c: 1000, when: 'Dec 10', paid: true }] },
};
const query = new URLSearchParams(location.search);
let me; try { me = JSON.parse(localStorage.getItem('app4')); } catch {}
if (START[query.get('as')] || !me) me = structuredClone(START[query.get('as')] || START.member);
const pics = c => many(Math.floor(c / 30), 'picture ad');
const save = () => {
  try { localStorage.setItem('app4', JSON.stringify(me)); } catch { say('This browser is out of room, so the newest picture won’t be kept.'); }
  $$('[data-credits]').forEach(e => e.textContent = me.credits ? many(me.credits, 'credit') : 'Get credits'); const box = $('.wallet'); if (!box) return;
  $('b', box).textContent = me.credits.toLocaleString('en-US'); $('.meter', box).style.setProperty('--at', `${Math.min(100, me.credits / (me.plan ? 80 : 10))}%`); $('small', box).textContent = me.credits ? `About ${pics(me.credits)}` : 'Top up to make your first ad'; $('[data-get]', box).textContent = me.credits ? 'Get more' : 'Get credits';
};
const spend = (c, x) => { me.credits -= c; me.log.unshift({ ...x, c: -c, when: 'Today' }); save(); };
const buy = x => { me.credits += x.credits; if (x.plan) me.plan = x.plan; me.log.unshift({ t: x.plan ? `${x.plan} plan` : x.n, s: `$${x.p}, Visa`, c: x.credits, when: 'Today', paid: true }); save(); say(`${many(x.credits, 'credit')} added. Nothing was charged, this is a mockup.`); };

/* ---- Get credits without leaving what you're doing. Needs prices.js ---- */
const topUp = done => {
  const d = el(`<dialog class="sheet" aria-labelledby="buy-t"><button class="quiet shut" type="button" aria-label="Close">${icon('x')}</button><h2 id="buy-t">Get credits</h2><p>Pay once. Your ad stays as it is.</p><form method="dialog"><div class="packs">${PACKS.map((p, i) => `<label><input type="radio" name="pack" value="${i}"${i ? '' : ' checked'}><b>$${p.p}</b><span>${p.c} picture ads</span></label>`).join('')}</div><button class="btn"></button></form></dialog>`);
  const pack = () => PACKS[$(':checked', d).value], draw = () => $('.btn', d).textContent = `Buy for $${pack().p}`; d.addEventListener('change', draw); draw();
  $('form', d).addEventListener('submit', () => { const p = pack(); buy({ ...p, credits: CREDITS[p.p] }); done?.(); }); $('.shut', d).onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
};

/* ---- Projects: a folder for each thing you sell. Anything made without a photo waits in Unsorted ---- */
const loose = () => me.projects.find(p => p.id === 'loose') || (me.projects.push({ id: 'loose', name: 'Unsorted', ads: [] }), me.projects.at(-1));
const tidy = () => { me.projects = [...me.projects.filter(p => p.id !== 'loose'), ...me.projects.filter(p => p.id === 'loose' && p.ads.length)]; };
const readPhoto = (f, done, fail) => {
  if (!f?.type.startsWith('image/')) return fail('That file isn’t a photo. Please choose a photo.');
  const im = new Image(); im.onerror = () => fail('That photo didn’t open. Try another one.');
  im.onload = () => { const k = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(im.src); const n = f.name.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').trim().slice(0, 40); done({ name: n ? n[0].toUpperCase() + n.slice(1) : 'My product', photo: c.toDataURL('image/jpeg', .8) }); };
  im.src = URL.createObjectURL(f);
};
const newProject = done => {
  const d = el(`<dialog class="sheet wide" aria-labelledby="add-t"><button class="quiet shut" type="button" aria-label="Close">${icon('x')}</button><h2 id="add-t">New project</h2><div data-step></div></dialog>`), step = $('[data-step]', d); let found = [], photo = '';
  const close = () => { d.close(); }, finish = list => { const made = list.map((x, i) => ({ id: `u${Date.now()}${i}`, name: x.name || x.n, photo: x.photo || x.img || '', ads: [] })); me.projects = [...made, ...me.projects]; tidy(); save(); close(); done(made); };
  const ask = () => {
    step.innerHTML = `<form class="fresh" novalidate><label for="name">Name</label><input class="input" id="name" maxlength="40" autocomplete="off" placeholder="Amber perfume"><button type="button" class="drop">${icon('photo')}<span>Add a product photo</span><small>Optional</small></button><button class="btn">Create project</button></form><p class="or"><span>or</span></p><form class="shop" novalidate><label for="shop">Make one for each product in your shop</label><div><input class="input" id="shop" inputmode="url" autocomplete="off" placeholder="yourshop.com"><button class="btn light small">Find products</button></div></form><label class="agree" hidden><input type="checkbox">I have the right to use these photos</label><p id="shop-note" role="status"></p><input class="sr" type="file" accept="image/*" tabindex="-1" aria-hidden="true">`;
    const note = $('#shop-note', d), file = $('[type=file]', d), name = $('#name', d), ok = () => { const row = $('.agree', d), box = $('input', row); if (me.ok || box.checked) return me.ok = true; row.hidden = false; note.textContent = 'Tick the box first.'; box.focus(); };
    const take = f => f && readPhoto(f, x => { photo = x.photo; name.value ||= x.name; $('.drop', d).innerHTML = `<img src="${photo}" alt=""><span>Change photo</span>`; $('.agree', d).hidden = me.ok; note.textContent = ''; }, t => note.textContent = t);
    $('.fresh', d).addEventListener('submit', e => { e.preventDefault(); const n = name.value.trim(); if (!n) { note.textContent = 'Give it a name first.'; return name.focus(); } if (photo && !ok()) return; finish([{ name: n, photo }]); });
    $('.shop', d).addEventListener('submit', e => { e.preventDefault(); if (!/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test($('#shop', d).value.trim())) { note.textContent = 'That link doesn’t look right. Try something like yourshop.com.'; return $('#shop', d).focus(); } if (!ok()) return; const b = $('.shop .btn', d); b.disabled = true; b.textContent = 'Looking'; setTimeout(pickSome, calm.matches ? 0 : 1100); });
    $('.drop', d).onclick = () => file.click(); file.onchange = () => take(file.files[0]); d.ondragover = e => e.preventDefault(); d.ondrop = e => { e.preventDefault(); take(e.dataTransfer.files[0]); };
  };
  const pickSome = () => {
    d.ondrop = e => e.preventDefault(); found = SHOP.filter(x => !me.projects.some(p => p.name === x.n)); $('h2', d).textContent = found.length ? `We found ${many(found.length, 'product')}` : 'They’re all here already';
    step.innerHTML = `<form><div class="found">${found.map((x, i) => `<label><input type="checkbox" value="${i}" checked>${face({ img: x.img })}<span>${x.n}</span><i>${icon('tick')}</i></label>`).join('')}</div><button class="btn"></button></form>`;
    const on = () => $$(':checked', step).map(c => found[c.value]), draw = () => { const n = on().length; $('.btn', step).textContent = n ? `Create ${many(n, 'project')}` : 'Close'; }; $('form', step).onchange = draw; draw(); $('form', step).onsubmit = e => { e.preventDefault(); on().length ? finish(on()) : close(); };
  };
  ask(); $('.shut', d).onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); }); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); $('#name', d).focus();
};

/* ---- Move ads to another project ---- */
const moveAds = (ads, from, done) => {
  const go = (to, made) => { from.ads = from.ads.filter(a => !ads.includes(a)); to.ads = [...ads, ...to.ads]; tidy(); save(); d.close(); done(to, made); };
  const d = el(`<dialog class="sheet" aria-labelledby="move-t"><button class="quiet shut" type="button" aria-label="Close">${icon('x')}</button><h2 id="move-t">Move to</h2><div class="places">${me.projects.filter(p => p !== from).map(p => `<button type="button" data-to="${esc(p.id)}">${thumb(p)}<span>${esc(p.name)}</span></button>`).join('')}</div><form class="fresh row" novalidate><label class="sr" for="into">New project</label><input class="input" id="into" maxlength="40" autocomplete="off" placeholder="New project"><button class="btn light small">Create and move</button></form></dialog>`);
  $$('[data-to]', d).forEach(b => b.onclick = () => go(me.projects.find(p => p.id === b.dataset.to)));
  $('form', d).onsubmit = e => { e.preventDefault(); const n = $('#into', d).value.trim(); if (!n) return $('#into', d).focus(); const to = { id: `u${Date.now()}`, name: n, photo: '', ads: [] }; me.projects.unshift(to); go(to, true); };
  $('.shut', d).onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
};

/* ---- Small menus: the button before .menu opens it ---- */
const shutMenus = but => $$('[data-menu][aria-expanded=true]').forEach(b => { if (b !== but) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-menu]'); if (!b) { if (!e.target.closest('.menu') || e.target.closest('.menu [data-close]')) shutMenus(); return; }
  const open = b.getAttribute('aria-expanded') !== 'true', m = b.nextElementSibling; shutMenus(b); b.setAttribute('aria-expanded', open); m.hidden = !open; if (!open) return;
  m.classList.toggle('up', 'up' in b.dataset || b.getBoundingClientRect().bottom + m.offsetHeight > innerHeight - 8 && b.getBoundingClientRect().top > m.offsetHeight + 80); m.classList.remove('in'); m.classList.toggle('in', !!m.closest('.quick') && m.getBoundingClientRect().right > innerWidth - 8); $('input:not([type=radio])', m)?.focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  const b = $('[data-menu][aria-expanded=true]'); if (!b) return; if (e.key === 'Escape') { shutMenus(); return b.focus(); }
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!step || e.target.matches('input')) return; const all = $$('button, a', b.nextElementSibling); e.preventDefault(); all[(all.indexOf(document.activeElement) + step + all.length) % all.length]?.focus();
});
const pick = (id, sign, label, body, cls = '') => `<div class="pick" data-pick="${id}"><button type="button" class="chip" data-menu aria-expanded="false">${sign}<span>${label}</span>${icon('open')}</button><div class="menu ${cls}" hidden>${body}</div></div>`;
const sizeMenu = now => SIZES.map(s => `<button type="button" data-close data-size="${s.n}" aria-checked="${s.n === now}" role="menuitemradio"><i class="shape" style="--r:${s.r}"></i><span>${s.n}<small>${s.for}</small></span></button>`).join('');
const lookMenu = (id, now, img) => looksOf(id).map(l => `<button type="button" data-close data-look="${l.n}" aria-pressed="${l.n === now}">${face(l.fx ? { ...img, fx: l.fx } : { img: l.tall, at: l.at || '50% 60%' })}${l.n}</button>`).join('');

/* ---- The room takes its color from the picture ---- */
const glow = v => {
  let room = $('.room'); if (!room) { room = el('<div class="room" aria-hidden="true"></div>'); $('.aurora').after(room); }
  const key = v ? v.img + lit(v) : ''; if (room.dataset.key === key) return; room.dataset.key = key; document.body.classList.toggle('lit', !!v);
  const old = $$('img', room); if (v) { const i = el(face(v)); room.append(i); i.decode().catch(() => {}).then(() => requestAnimationFrame(() => i.classList.add('on'))); } setTimeout(() => old.forEach(i => i.remove()), 1000); if (!v) old.forEach(i => i.classList.remove('on'));
};
/* the same picture carries over to the next page */
const carry = e => { if (e) e.style.viewTransitionName = 'picture'; };

const thumb = p => { const x = p.photo ? { img: p.photo } : p.ads[0] && cur(p.ads[0]); return x ? face(x, p.photo && p.cut ? 'cut' : '') : `<i class="blank">${icon('projects')}</i>`; };

/* ---- A project as a card, used on Create and Projects ---- */
const folder = p => {
  const top = p.ads.slice(0, 3).map(a => face(cur(a))); if (top.length < 3 && p.photo) top.push(face({ img: p.photo }, p.cut ? 'cut' : '')); if (!top.length) top.push(`<i class="blank">${icon('projects')}</i>`);
  return `<a href="projects.html?p=${enc(p.id)}" data-p="${esc(p.id)}"><div class="cover n${top.length}">${top.join('')}</div><b>${esc(p.name)}</b><small>${p.ads.length ? `${many(p.ads.length, 'ad')} · ${p.ads[0].when}` : 'No ads yet'}</small></a>`;
};

/* ---- Header, account menu, tab bar and the preview switch, the same on every app page ---- */
{
  const here = document.body.dataset.page, nav = [['app.html', 'make', 'Create'], ['templates.html', 'templates', 'Templates'], ['projects.html', 'projects', 'Projects'], ['results.html', 'results', 'Results']].map(([h, i, n]) => `<a href="${h}"${here === i ? ' aria-current="page"' : ''}>${icon(i)}<span>${n}</span></a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a>
  <header class="top">${here === 'edit' ? `<div class="wrap edit-top"><div class="title"><h1><a class="quiet">${icon('back')}<span></span></a></h1><small class="saved">${icon('tick')}<span>Saved</span></small></div>
    <div class="steps" role="group" aria-label="History"><button type="button" class="quiet" data-undo aria-label="Undo">${icon('undo')}</button><button type="button" class="quiet" data-redo aria-label="Redo">${icon('redo')}</button></div>
    <div class="pick"><button type="button" class="chip" data-menu aria-expanded="false" aria-label="More"><svg class="i dots" viewBox="0 0 20 20" aria-hidden="true"><circle cx="4" cy="10" r="1.600"/><circle cx="10" cy="10" r="1.600"/><circle cx="16" cy="10" r="1.600"/></svg></button><div class="menu" hidden><button type="button" data-close data-sharp><span>Make it extra sharp<small>50 credits</small></span></button><button type="button" data-close data-move>Move to another project</button><button type="button" data-close data-copy>Save as a separate ad</button><p>Free tools</p><a href="/tools/remove-background">Remove background</a><a href="/tools/upscale">Make it bigger</a><button type="button" data-bin>Delete this ad</button></div></div>
    <a class="btn small" data-save download aria-label="Download">${icon('down')}<span>Download</span></a>` : `<div class="wrap">
    <a class="brand" href="app.html" aria-label="Dreamshot"><i class="mark"></i><span>Dreamshot</span></a>
    <nav aria-label="Main">${nav}</nav>`}
    <div class="top-end"><a class="btn light small" href="account.html" data-credits></a><button class="me" type="button" popovertarget="me" aria-label="Your account">M</button></div>
  </div></header>
  <div id="me" class="pop" popover>
    <p><b>Maya Chen</b><small>maya@example.com</small></p>
    <div class="wallet"><div><span>Credits</span><a href="account.html#activity">Activity${icon('next')}</a></div><b></b><i class="meter"></i><small></small><a class="btn small" href="account.html" data-get></a></div>
    <a href="account.html">Account</a><a href="learn.html">Help</a><button class="theme" type="button">${icon('sun', 'sun')}${icon('moon', 'moon')}<span></span></button><a href="index.html">Sign out</a>
  </div>`);
  const isNew = !me.projects.length && !me.log.length;
  document.body.insertAdjacentHTML('beforeend', `${here === 'edit' ? '' : `<nav class="tabbar" aria-label="Main">${nav}</nav>`}<div class="preview" role="group" aria-label="Prototype view"><span>Preview</span><button type="button" data-as="new" aria-pressed="${here !== 'edit' && isNew}">First visit</button><button type="button" data-as="member" aria-pressed="${here !== 'edit' && !isNew}">With projects</button><button type="button" data-as="edit" aria-pressed="${here === 'edit'}">Changing an ad</button></div><div class="toast" role="status"></div>`);
  document.querySelectorAll('[data-as]').forEach(b => b.onclick = () => { if (b.dataset.as === 'edit') return location.href = 'edit.html?as=member&p=perfume&a=a1'; if (here === 'edit') return location.href = `app.html?as=${b.dataset.as}`; location.href = `${location.pathname}?as=${b.dataset.as}${here === 'account' ? location.hash : ''}`; if (location.search === `?as=${b.dataset.as}`) location.reload(); });
}
