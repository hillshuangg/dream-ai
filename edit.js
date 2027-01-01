/* One ad: the picture, and the conversation that made it. Words, size and light change it on the spot, free, and stay out of the conversation. Asking for something new makes a new picture in its place. Click a part of the picture to talk about just that part. Needs app.js, system.js and prices.js first. */
{
  const p = me.projects.find(x => x.id === query.get('p')), a = p?.ads.find(x => x.id === query.get('a')); if (!a) location.replace('projects.html'); else {
  const shot = $('.shot'), f = $('.box'), ta = $('#words'), bar = $('.bar', f), side = $('.quick'), row = $('.suggest'), note = $('#make-note'), log = $('.log'), of = a.of || p.id, place = () => me.projects.find(x => x.ads.includes(a)); let part = null, pic = ''; // pic: a photo added to the next message
  let busy = false, last = '', when = 0; a.at ??= a.v.length - 1;
  if (!a.talk) { a.v.forEach(v => v.mid ??= 1); a.talk = [{ q: a.v[0].look ? `${a.v[0].look} look` : 'Make me an ad', mid: 1, v: { ...a.v[0] } }]; }
  const now = () => a.v[a.at];

  /* a typed request that's really a small change is done on the spot, and costs nothing */
  const small = t => {
    const q = t.match(/[“"]([^”"]{1,32})[”"]/), few = t.trim().split(/\s+/).length <= 6, v = now(); if (q) return { words: q[1] }; if (!few) return null;
    if (/\b(remove|delete|no|without)\b.*\b(words|text)\b/i.test(t)) return { words: '' };
    const size = [[/\bsquare\b/i, 'Square'], [/\b(story|stories|reels?|tall)\b/i, 'Story'], [/\b(wide|banner|youtube)\b/i, 'Wide'], [/\bpost\b/i, 'Post']].find(([r]) => r.test(t)); if (size) return { size: size[1] };
    const go = (k, d) => ({ [k]: Math.max(-1, Math.min(1, (v[k] || 0) + d)) });
    return /\bbright(er)?\b|\blighter\b/i.test(t) ? go('bright', .35) : /\bdarker\b/i.test(t) ? go('bright', -.35) : /\bwarm(er)?\b/i.test(t) ? go('warm', .5) : /\bcool(er)?\b|\bcolder\b/i.test(t) ? go('warm', -.5) : null;
  };
  /* every change saves itself, and the top of the page says so */
  let savedT; const keep = () => { save(); const s = $('.saved'); s.classList.add('now'); $('span', s).textContent = 'Saving'; clearTimeout(savedT); savedT = setTimeout(() => { s.classList.remove('now'); $('span', s).textContent = 'Saved'; }, 700); };
  const fit = v => { const l = LOOKS.perfume.find(l => l.tall === v.img || l.wide === v.img), r = ratio(v); if (l) { v.img = r >= 1 ? l.wide : l.tall; v.at = r >= 1 ? '' : l.at; } return v; };
  const push = v => { a.v.splice(a.at + 1); a.v.push(v); if (a.v.length > 30) a.v.shift(); a.at = a.v.length - 1; a.when = 'Today'; keep(); };
  const tweak = (x, key) => { const v = { ...now(), ...x }; if (x.size) fit(v); const same = key === last && Date.now() - when < 1500; last = key; when = Date.now(); if (same && a.at === a.v.length - 1) { a.v[a.at] = v; keep(); } else push(v); draw(); };

  const draw = () => {
    const v = now(), q = ta.value.trim(), free = q && !part && !pic && small(q); $('.hold').style.setProperty('--r', ratio(v)); shot.dataset.state = 'done';
    if (!shot.dataset.img || shot.dataset.img !== v.img + v.at) { shot.innerHTML = `${face(v)}<div class="parts" role="group" aria-label="Parts of the picture"></div><p class="line-on" role="button" tabindex="0" title="Change the words"></p>${v.sample ? '<span class="tag">Sample result</span>' : ''}`; shot.dataset.img = v.img + v.at; }
    $('img', shot).style.filter = lit(v) || 'none'; const w = $('.line-on', shot); w.textContent = v.words; w.hidden = !v.words; w.className = `line-on ${v.ink || ''} ${v.low ? 'low' : ''}`; w.style.setProperty('--fit', `${Math.min(ratio(v) >= 1 ? 7.5 : 11, 170 / Math.max(v.words.length, 1))}cqw`);
    glow(v); $('[data-undo]').disabled = a.at < 1; $('[data-redo]').disabled = a.at >= a.v.length - 1; $('[data-save]').href = src(v.img); drawParts(v); drawLog(v);
    $('.go', bar).innerHTML = free ? 'Change it' : 'Make it <small>30 credits</small>';
    row.innerHTML = (pic ? ['Add this logo', 'Put this next to it', 'Match this style'] : part ? part.try : TRY[of] || ['On a wooden table', 'Outside in the sun', 'In someone’s hand']).filter(t => !a.talk.some(m => m.q.toLowerCase() === t.toLowerCase())).slice(0, 3).map(t => `<button type="button">${t}</button>`).join('');
    sync(v);
  };
  /* parts of the picture you can click. The real app would find these itself, here they're marked by hand for the perfume. Anywhere else, it's the spot you clicked */
  const PARTS = v => {
    if (of !== 'perfume') return []; const x = ratio(v), close = /close/.test(v.img), k = x >= 1 ? 1.778 / x : .8 / x, box = (c, w, y, h) => [c - w * k / 2, y, w * k, h];
    const at = close ? [[58, 31, 12, 29], [56, 55, 40, 60]] : x >= 1 ? [[50, 9.5, 13, 20], [50, 18.5, 32, 44]] : [[49, 19, 23, 18], [48, 35, 40, 40]];
    return [{ n: 'Background', at: [0, 0, 100, 100], try: ['Make it night', 'Add an arch behind it', 'Warm sand'] }, { n: 'Table', at: [0, 74, 100, 26], try: ['White marble', 'Put it on a podium'] }, { n: 'Bottle', at: box(...at[1]), try: ['Make it bigger', 'Put it on a podium'] }, { n: 'Cap', at: box(...at[0]), try: ['Make it gold', 'Make it wooden'] }];
  };
  const aim = x => { part = x; note.textContent = ''; draw(); ta.focus({ preventScroll: true }); };
  const drawParts = v => {
    const box = $('.parts', shot), all = PARTS(v); $('.point').hidden = !!me.pointed;
    box.innerHTML = all.length ? all.map(x => `<button type="button" style="left:${x.at[0]}%;top:${x.at[1]}%;width:${x.at[2]}%;height:${x.at[3]}%" aria-label="Change the ${x.n.toLowerCase()}" aria-pressed="${part?.n === x.n}"><span>${x.n}</span></button>`).join('') : `<button type="button" class="any" aria-label="Change a spot">${part?.x ? `<i style="left:${part.x}%;top:${part.y}%"></i>` : ''}</button>`;
    $$('button', box).forEach((b, i) => b.onclick = e => { me.pointed = true; save(); if (all.length) return aim(part?.n === all[i].n ? null : all[i]); const q = box.getBoundingClientRect(); aim({ n: 'This spot', x: e.detail ? (e.clientX - q.left) / q.width * 100 : 50, y: e.detail ? (e.clientY - q.top) / q.height * 100 : 50, try: ['Remove this', 'Make it bigger'] }); });
    const kit = $('.kit', f); kit.hidden = !part && !pic;
    kit.innerHTML = (pic ? `<span class="item pic"><img src="${pic}" alt="The photo you added"><button type="button" data-drop aria-label="Remove the photo">${icon('x')}</button></span>` : '') + (part ? `<span class="item">${icon('aim')}<em>${part.n}</em><button type="button" data-whole aria-label="Talk about the whole picture">${icon('x')}</button></span>` : '');
    if (part) $('[data-whole]', kit).onclick = () => aim(null); if (pic) $('[data-drop]', kit).onclick = () => { pic = ''; draw(); ta.focus(); };
    ta.placeholder = pic ? 'What should we do with this photo?' : part ? (part.x ? 'What should change here?' : `What should change about the ${part.n.toLowerCase()}?`) : 'What should change?';
  };

  /* the conversation: only what you asked for, never every little tweak */
  let drawn = '';
  const drawLog = v => {
    const key = `${a.talk.length}|${v.mid}|${busy}|${place().id}|${a.talk.filter(m => m.kept).length}`; if (key === drawn) return; const grew = !drawn || drawn.split('|')[0] !== `${a.talk.length}` || busy; drawn = key;
    log.innerHTML = a.talk.map((m, i) => `<li class="you">${m.part ? `<small>${icon('aim')}${esc(m.part)}</small>` : ''}${m.pic ? `<img src="${m.pic}" alt="The photo you added">` : ''}<p>${esc(m.q)}</p></li><li class="us">${m.free ? '<p>Done.</p>' : busy && i === a.talk.length - 1 ? '<p class="wait"><i class="mark"></i>Making your picture</p>' : `<button type="button" data-mid="${m.mid}" aria-pressed="${m.mid === v.mid}" aria-label="Picture ${m.mid}">${face(m.v)}<span>${m.mid === v.mid ? 'Showing now' : 'Go back to this'}</span></button>${m.mid === v.mid ? '' : `<p class="kept">${m.kept ? 'Kept as a separate ad' : `<button type="button" data-keep="${m.mid}">Keep as separate ad</button>`}</p>`}${m !== a.talk.filter(x => !x.free).at(-1) ? '' : `<p class="kept">Saved in <a href="projects.html?p=${enc(place().id)}">${esc(place().name)}</a><button type="button" data-move>Move</button></p>`}`}</li>`).join('');
    $('.log-open').innerHTML = `${many(a.talk.length, 'message')}${icon('open')}`; if (grew) requestAnimationFrame(() => log.scrollTop = log.scrollHeight);
  };
  if (matchMedia('(hover: none)').matches) $('.point').textContent = 'Tap any part to change it';
  const move = () => { const from = place(); moveAds([a], from, to => { drawn = ''; history.replaceState(null, '', `?p=${enc(to.id)}&a=${a.id}`); head(); draw(); say(`Moved to ${to.name}.`); }); };
  log.addEventListener('click', e => { if (e.target.closest('[data-move]')) return move(); const k = e.target.closest('[data-keep]'); if (k) { const m = a.talk.find(m => m.mid === +k.dataset.keep); m.kept = true; copy(m.v); draw(); return say(`Kept. Both ads are in ${place().name}.`); } const b = e.target.closest('[data-mid]'); if (!b || busy || +b.dataset.mid === now().mid) return; const n = now(), m = a.talk.find(m => m.mid === +b.dataset.mid); part = null; push(fit({ ...m.v, words: n.words, low: n.low, size: n.size })); draw(); });
  $('.log-open').onclick = e => { const on = e.currentTarget.getAttribute('aria-expanded') !== 'true'; e.currentTarget.setAttribute('aria-expanded', on); $('.talk').classList.toggle('open', on); log.scrollTop = log.scrollHeight; };

  /* quick changes, beside the picture. They happen as you touch them */
  const range = (id, n) => `<label for="${id}">${n}</label><input id="${id}" type="range" min="-100" max="100" step="5">`;
  const build = () => {
    const tool = (id, i, n, body, cls) => `<div class="pick" data-pick="${id}"><button type="button" data-menu aria-expanded="false">${icon(i)}<span>${n}</span></button><div class="menu ${cls}" hidden>${body}</div></div>`, two = (name, x, y) => `<div class="seg"><label><input type="radio" name="${name}" value="0">${x}</label><label><input type="radio" name="${name}" value="1">${y}</label></div>`;
    side.innerHTML = tool('words', 'words', 'Words', `<label for="line">Words on the ad</label><input class="input" id="line" maxlength="32" autocomplete="off" placeholder="New this week">${two('low', 'Top', 'Bottom')}${two('ink', 'White', 'Dark')}`, 'say') + tool('size', 'size', 'Size', sizeMenu(now().size), '') + tool('light', 'sun', 'Light', range('bright', 'Brightness') + range('warm', 'Warmth') + '<button type="button" class="quiet" data-plain>Reset</button>', 'say');
    bar.innerHTML = `<label class="agree" hidden><input type="checkbox">I have the right to use this photo</label><button type="button" class="chip slot-add">${icon('photo')}<span>Add photo</span></button><button class="btn go" type="submit"></button>`;
    const file = $('[type=file]', f); $('.slot-add', bar).onclick = () => file.click(); file.onchange = () => { take(file.files[0]); file.value = ''; };
  };
  const sync = v => { // the controls follow undo and redo too
    const l = $('#line'); if (l !== document.activeElement) l.value = v.words; $(`[name=low][value="${v.low ? 1 : 0}"]`).checked = $(`[name=ink][value="${v.ink ? 1 : 0}"]`).checked = true; $$('[data-size]').forEach(b => b.setAttribute('aria-checked', b.dataset.size === v.size));
    ['bright', 'warm'].forEach(k => { const r = $(`#${k}`); r.value = (v[k] || 0) * 100; r.style.setProperty('--at', `${50 + (v[k] || 0) * 50}%`); });
  };
  side.addEventListener('input', e => { const t = e.target; if (t.id === 'line') tweak({ words: t.value }, 'words'); else if (t.type === 'range') tweak({ [t.id]: t.value / 100 }, t.id); else if (t.name === 'low') tweak({ low: t.value === '1' }, 'low'); else if (t.name === 'ink') tweak({ ink: t.value === '1' ? 'dark' : '' }, 'ink'); });
  side.addEventListener('keydown', e => { if (e.target.id === 'line' && e.key === 'Enter') { e.preventDefault(); shutMenus(); $('[data-pick=words] [data-menu]').focus(); } });
  side.addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.size) tweak({ size: b.dataset.size }, 'size'); else if (b && 'plain' in b.dataset) tweak({ bright: 0, warm: 0 }, 'plain'); });
  const words = e => { if (busy || !e.target.closest('.line-on')) return; e.stopPropagation(); const b = $('[data-pick=words] [data-menu]'); if (b.getAttribute('aria-expanded') !== 'true') b.click(); $('#line').focus(); $('#line').select(); };
  shot.addEventListener('click', words); shot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); words(e); } });

  const step = d => { if (busy || !a.v[a.at + d]) return; a.at += d; last = ''; part = null; keep(); draw(); };
  $('[data-undo]').onclick = () => step(-1); $('[data-redo]').onclick = () => step(1);
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.target.matches('textarea, input:not([type=range], [type=radio])')) { e.preventDefault(); step(e.shiftKey ? 1 : -1); } });

  const wait = (from, done) => { // the old one blurs, the new one wipes in, in the same place
    busy = true; drawn = ''; drawLog(now()); $('.talk').classList.remove('open'); $('.log-open').setAttribute('aria-expanded', 'false'); shutMenus(); glow(from); $('.edit').classList.add('busy'); f.inert = side.inert = row.inert = $('.steps').inert = true; const v = now(); $('.hold').style.setProperty('--r', ratio(v)); shot.dataset.state = 'busy'; shot.dataset.img = ''; shot.innerHTML = `${face(from, 'before')}${face(v, 'after')}<i class="mark"></i><span class="tag" role="status">Making your picture</span>`;
    setTimeout(() => { shot.dataset.state = 'done'; glow(v); setTimeout(() => { busy = false; $('.edit').classList.remove('busy'); f.inert = side.inert = row.inert = $('.steps').inert = false; drawn = ''; done(); }, calm.matches ? 0 : 1200); }, 2200);
  };
  const make = (v, cost, q) => { const from = now(), on = part; v.mid = Math.max(...a.talk.map(m => m.mid || 0)) + 1; a.talk.push({ q, part: on?.n, pic, mid: v.mid, v: { ...v } }); push(v); spend(cost, { t: place().name, s: q, img: v.img, to: `p=${enc(place().id)}&a=${a.id}` }); ta.value = ''; part = null; pic = ''; draw(); wait(from, draw); };
  f.addEventListener('submit', e => {
    e.preventDefault(); if (busy) return; const t = ta.value.trim(); if (!t) { note.textContent = pic ? 'Say what to do with the photo.' : 'Say what you’d like to change.'; return ta.focus(); }
    if (pic && !me.ok) { const ok = $('.agree input', bar); if (!ok.checked) { note.textContent = 'Tick the box first.'; return ok.focus(); } me.ok = true; $('.agree', bar).hidden = true; }
    const free = !part && !pic && small(t); if (free) { ta.value = ''; last = ''; a.talk.push({ q: t, free: true }); tweak(free, 'ask'); return ta.focus(); } if (me.credits < 30) return topUp(); make(change(of, now(), { text: t }), 30, t);
  });
  /* a logo, a second product, or a style to copy: things words can't show */
  const take = x => x && readPhoto(x, y => { pic = y.photo; $('.agree', bar).hidden = me.ok; note.textContent = ''; draw(); ta.focus({ preventScroll: true }); }, t => note.textContent = t);
  ['dragover', 'dragleave', 'drop'].forEach(t => f.addEventListener(t, e => { e.preventDefault(); f.classList.toggle('over', t === 'dragover'); if (t === 'drop') take(e.dataTransfer.files[0]); }));
  ta.addEventListener('input', () => { note.textContent = ''; draw(); }); ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } });
  const copy = v => { const h = place(); h.ads.splice(h.ads.indexOf(a) + 1, 0, { ...A(`a${Date.now()}`, 'Today', { ...v, mid: 1 }), of }); keep(); };
  row.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { ta.value = b.textContent; note.textContent = ''; draw(); $('.go', bar).focus(); } });
  $('[data-sharp]').onclick = () => { if (busy) return; if (me.credits < 50) return topUp(); make({ ...now() }, 50, 'Make it extra sharp'); };
  $('[data-copy]').onclick = () => { copy(now()); say(`Saved in ${place().name} as a separate ad.`); }; $('.edit-top [data-move]').onclick = move;
  const back = $('.edit-top .title a'), head = () => { const h = place(); back.href = `projects.html?p=${enc(h.id)}`; $('span', back).textContent = h.name; document.title = `${h.name} | Dreamshot`; }; head();
  $('[data-bin]').onclick = () => { const h = place(); me.bin = { p: h.id, i: h.ads.indexOf(a), a }; h.ads.splice(me.bin.i, 1); save(); location.href = back.href; };
  build(); save(); draw(); if (sessionStorage.getItem('fresh') === a.id) { sessionStorage.removeItem('fresh'); wait(p.photo ? { img: p.photo } : { ...a.v[0], fx: 'grayscale(1)' }, draw); }
  }
}
