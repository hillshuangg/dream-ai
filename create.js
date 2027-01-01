/* Create: the homepage's box, signed in. Needs app.js, system.js, looks.js, starts.js and prices.js first. */
{
  const f = $('.box'), ta = $('#words'), ghost = $('.ghost', f), file = $('input[type=file]', f), note = $('#make-note'), bar = $('.bar', f);
  const SAMPLE = { perfume: { id: 'perfume', name: 'Amber perfume', photo: 'story-desk.webp', words: 'Show my perfume in soft morning light', out: 'story-sky.webp' }, loft: { id: 'loft', name: 'Brick loft', photo: 'loft-before.jpg', words: 'Furnish this loft with a leather sofa and two plants', out: 'loft-after.jpg' }, room: { id: 'room', name: 'Living room', photo: 'room-before.jpg', words: 'Furnish this living room, keep the walls and window', out: 'room-after.jpg' } };
  const now = { product: me.projects.find(p => p.id === query.get('p') && p.photo) || null, start: STARTS.find(x => x.id === query.get('t')) || null, look: '', size: 'Post', cost: 30, to: '' }; // to: the project it's saved in, empty means we pick
  const tell = t => note.textContent = t;

  const draw = () => {
    const p = now.product, recent = me.projects.filter(x => x.photo).slice(0, 4), id = p?.id || '';
    const kit = $('.kit', f); kit.hidden = !p && !now.start;
    kit.innerHTML = (p ? `<span class="item pic"><img class="${p.cut ? 'cut' : ''}" src="${src(p.photo)}" alt="${esc(p.name)}"><button type="button" data-off="product" aria-label="Remove the photo">${icon('x')}</button></span>` : '') + (now.start ? `<span class="item from">${face(now.start)}<em>${now.start.n}</em><button type="button" data-off="start" aria-label="Remove the template">${icon('x')}</button></span>` : '');
    const add = `${icon('photo')}<span>${p ? 'Change photo' : 'Add photo'}</span>`;
    bar.innerHTML = `<label class="agree" ${p?.mine && !me.ok ? '' : 'hidden'}><input type="checkbox">I have the right to use this photo</label>`
      + (recent.length ? `<div class="pick"><button type="button" class="chip slot-add" data-menu aria-expanded="false">${add}</button><div class="menu" hidden><button type="button" data-close data-upload>${icon('down', 'flip')}<span>Upload a photo</span></button>${recent.map(x => `<button type="button" data-close data-id="${esc(x.id)}"><img class="${x.cut ? 'cut' : ''}" src="${src(x.photo)}" alt=""><span>${esc(x.name)}</span></button>`).join('')}</div></div>` : `<button type="button" class="chip slot-add" data-upload>${add}</button>`) + '<i class="split" aria-hidden="true"></i>'
      + (now.start ? '' : pick('look', icon('spark'), now.look || 'Any look', lookMenu(id, now.look, p && { img: p.ads?.[0] ? cur(p.ads[0]).img : p.photo }), 'thumbs')) + pick('size', `<i class="shape" style="--r:${SIZES.find(s => s.n === now.size).r}"></i>`, now.size, sizeMenu(now.size))
      + `<button class="btn go" type="submit">Make my ad <small>${now.cost} credits</small></button>`;
    const l = looksOf(id).find(l => l.n === now.look); glow(now.start || (l ? l.fx ? { img: p.photo, fx: l.fx } : { img: l.tall } : p && (p.cut && p.ads?.[0] ? cur(p.ads[0]) : { img: p.photo })));
    drawHome();
    ghost.classList.toggle('off', !!ta.value || !!p || !!now.start); ta.placeholder = p && !ta.value ? 'How should it look? Or leave it to us' : ''; $$('.chip', bar).forEach(c => { const s = $('span', c)?.textContent, k = c.parentElement.dataset.pick; if (k) c.setAttribute('aria-label', `${{ look: 'Look', size: 'Size' }[k]}: ${s}`); });
  };
  /* the same product always lands in the same project. A new photo starts one, and anything without a photo waits in Unsorted */
  const inside = me.projects.find(p => p.id === query.get('p')); // came here from a project, so stay in it
  const home = () => now.to || (me.projects.includes(now.product) ? now.product.id : inside ? inside.id : now.product ? 'new' : 'loose');
  const drawHome = () => {
    const box = $('.save-to'), id = home(), name = id === 'new' ? 'a new project' : id === 'loose' ? 'Unsorted' : me.projects.find(p => p.id === id).name; box.hidden = !me.projects.length && !now.product; if (box.hidden) return;
    box.innerHTML = `<span>Saves to</span><div class="pick"><button type="button" class="chip" data-menu aria-expanded="false">${icon('projects')}<span>${esc(name)}</span>${icon('open')}</button><div class="menu" hidden>${[['new', 'A new project'], ...me.projects.filter(p => p.id !== 'loose').map(p => [p.id, p.name]), ['loose', 'Unsorted']].map(([k, n]) => `<button type="button" data-close data-home="${esc(k)}" role="menuitemradio" aria-checked="${k === id}"><span>${esc(n)}</span></button>`).join('')}</div></div>`;
    $$('[data-home]', box).forEach(b => b.onclick = () => { now.to = b.dataset.home; drawHome(); });
  };
  const set = (k, v) => { now[k] = v; if (k === 'product') { now.look = ''; now.to = ''; } tell(''); draw(); };
  f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if ('upload' in d) file.click(); else if (d.id) { set('product', me.projects.find(p => p.id === d.id)); ta.focus(); } else if (d.look) set('look', d.look === now.look ? '' : d.look); else if (d.size) set('size', d.size); else if (d.off) { if (d.off === 'start' && ta.value === now.start.words) ta.value = ''; set(d.off, null); ta.focus(); }
    if (d.look || d.size) $(`[data-pick=${d.look ? 'look' : 'size'}] .chip`, bar)?.focus();
  });
  ta.addEventListener('input', () => { ghost.classList.toggle('off', !!ta.value || !!now.product || !!now.start); tell(''); });
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } });

  const load = x => readPhoto(x, p => { const had = me.projects.find(x => x.photo === p.photo); set('product', had || { id: `u${Date.now()}`, ...p, mine: true }); if (had) tell(`You’ve used this photo before, so it goes in ${had.name}.`); ta.focus({ preventScroll: true }); }, tell);
  file.addEventListener('change', () => { if (file.files[0]) load(file.files[0]); file.value = ''; });
  ['dragover', 'dragleave', 'drop'].forEach(t => f.addEventListener(t, e => { e.preventDefault(); f.classList.toggle('over', t === 'dragover'); if (t === 'drop') load(e.dataTransfer.files[0]); }));
  document.addEventListener('paste', e => { const x = e.clipboardData?.files[0]; if (x) { e.preventDefault(); load(x); } });

  const near = t => { const w = t.toLowerCase().match(/[a-z]{4,}/g) || [], score = x => w.filter(k => `${x.n} ${x.words}`.toLowerCase().includes(k)).length; return STARTS.filter(x => x.words).reduce((a, b) => score(b) > score(a) ? b : a); };
  const open = (to, v, q, of) => { // put it in its project, then go and watch it being made
    const a = { ...A(`a${Date.now()}`, 'Today', { ...v, mid: 1 }), of, talk: [{ q, mid: 1, v: { ...v, mid: 1 } }] }; to.ads.unshift(a); me.projects = [to, ...me.projects.filter(x => x !== to)]; tidy(); try { sessionStorage.setItem('fresh', a.id); } catch {} return `p=${enc(to.id)}&a=${a.id}`;
  };
  f.addEventListener('submit', e => {
    e.preventDefault(); const text = ta.value.trim(), s = now.start; let p = now.product;
    if (!p && !text) { tell('Add a photo, or say what you’d like to see.'); return ta.focus(); }
    const box = $('.agree', bar); if (!box.hidden && !$('input', box).checked) { tell('Tick the box first.'); return $('input', box).focus(); }
    if (me.credits < now.cost) return topUp();
    me.ok ||= !!p?.mine; const where = home(), label = s?.n || text.split(/\s+/).slice(0, 4).join(' ').slice(0, 40); p ||= { id: `t${Date.now()}` };
    const place = where === 'loose' ? loose() : where === 'new' ? { id: me.projects.some(x => x.id === p.id) ? `u${Date.now()}` : p.id, name: p.name || label, photo: p.photo || '', cut: p.cut, ads: [] } : me.projects.find(x => x.id === where);
    if (!place.photo && p.photo && where !== 'loose') place.photo = p.photo;
    const id = p.id, old = p.ads?.[0] && cur(p.ads[0]), like = !s && !LOOKS[id] && !old && !p.photo && near(text); // what stands in for the AI: the template, the product's own looks, the photo itself, or the closest sample
    const base = s ? V(s.img, '', now.size, { at: s.at, sample: true }) : LOOKS[id] ? V(LOOKS[id][0].tall, LOOKS[id][0].n, now.size, { at: LOOKS[id][0].at, ink: LOOKS[id][0].ink }) : old ? { ...old, words: '', size: now.size } : p.photo ? V(p.photo, '', now.size, { fx: 'brightness(1.08) saturate(1.2)', sample: true }) : V(like.img, '', now.size, { at: like.at, sample: true });
    const v = { ...change(id, base, { text: s || like ? '' : text, look: now.look }), note: 'First version' };
    const to = open(place, v, text || (now.look ? `${now.look} look` : s ? s.n : 'Make me an ad'), LOOKS[id] ? id : 't'); spend(now.cost, { t: place.name, s: now.look || s?.n || 'New ad', img: v.img, to }); carry($('.kit .pic img, .kit .from img', f)); location.href = `edit.html?${to}`;
  });
  $$('[data-try]').forEach(b => b.addEventListener('click', () => { const x = SAMPLE[b.dataset.try], to = open({ id: x.id, name: x.name, photo: x.photo, ads: [] }, V(x.out, x.id === 'perfume' ? 'Sky' : '', 'Post', { ink: 'dark' }), x.words, x.id); save(); carry(b); location.href = `edit.html?${to}`; }));   // ours to show, so it's free

  /* the example words type themselves, like on the homepage */
  const SAYS = ['Show my perfume in soft morning light', 'My candle on a dark wooden table, warm light', 'A woman holding my curl cream in a bright bathroom', 'Furnish this empty living room']; let at = 0, n = 0;
  const type = () => { const s = SAYS[at % SAYS.length], out = $('span', ghost); if (!motion) return out.textContent = s; if (ghost.classList.contains('off')) return setTimeout(type, 600); out.textContent = s.slice(0, ++n); if (n < s.length) setTimeout(type, 38); else { at++; n = 0; setTimeout(type, 2600); } };
  document.addEventListener('motion', () => motion && type());

  if (now.start) ta.value = now.start.words; else if (query.get('words')) ta.value = query.get('words').slice(0, 300);
  const some = me.projects.length; $('.tries').hidden = !!some; $('.recent').hidden = !some; $('.recent .folders').innerHTML = me.projects.filter(p => p.ads.length || p.photo).slice(0, 4).map(folder).join('');
  const has = id => STARTS.find(x => x.id === id); $('.starts .ideas').innerHTML = ['curls', '30-coffee-beans', 'city', 'staging'].map(id => startCard(has(id))).join('');
  save(); draw(); type();
}
