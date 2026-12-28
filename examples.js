/* The Examples page only. Needs system.js and looks.js first. */
const useWords = (a, words) => a.href = `index.html?words=${encodeURIComponent(words)}#make`;
/* ---- The pictures. Each kind of business has its own address, like examples.html#jewelry ---- */
{
  const slug = n => n.toLowerCase().replace(/ /g, '-'), all = [], FIRST = 8, more = $('.all'), grid = $('[data-gallery]'), tags = $('.tags'), box = $('.look');
  const put = (kind, [img, name, words, at]) => { const same = all.find(x => x.img === img); same ? same.kinds.push(kind) : all.push({ kinds: [kind], img, name, words, at }); };
  // one from each kind of business at a time, so the first screen shows the range
  const queues = Object.entries(SETS).map(([k, set]) => [k, [...set, ...MORE.filter(m => m[0] === k).map(m => m.slice(1))]]);
  for (let i = 0; queues.some(([, q]) => q[i]); i++) queues.forEach(([k, q]) => q[i] && put(k, q[i]));
  let shown = all, at = 0, full = false;
  const face = when => { const x = shown[at], pic = $('.look-pic img', box), b = when === 'before'; pic.src = `img/${b ? BEFORE[x.img] : x.img}`; pic.alt = b ? 'The photo it started from' : x.name; pic.style.objectPosition = b ? '50% 50%' : x.at; };
  $$('.look-pic input', box).forEach(r => r.addEventListener('change', () => face(r.value)));
  const open = i => {
    at = (i + shown.length) % shown.length; const x = shown[at]; $('.look-pic .seg', box).hidden = !BEFORE[x.img] || !!x.why; $('.look-pic [value=after]', box).checked = true; face('after'); $('h2', box).textContent = x.name;
    $('.hint', box).textContent = x.why || (/\b(my|our)\b/i.test(x.words) ? 'Change the product to yours. The rest can stay.' : 'Change any part to suit you.'); $('.built', box).textContent = `“${x.words}”`; useWords($('[data-use]', box), x.words); if (!box.open) box.showModal(); box.scrollTop = 0;
  };
  const show = kind => {
    const list = shown = kind ? all.filter(x => x.kinds.includes(kind)) : all; $$('button', tags).forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind));
    const on = $('[aria-pressed=true]', tags); tags.scrollLeft = on.offsetLeft - 20;
    const cut = !kind && !full; more.hidden = !cut; more.textContent = `Show all ${all.length}`; grid.replaceChildren(...(cut ? shown.slice(0, FIRST) : shown).map((x, i) => { const b = el(`<button type="button"><span><img src="img/${x.img}" alt="" loading="lazy" style="object-position:${x.at}"></span><b>${x.name}</b><small>${x.kinds.join(', ')}</small></button>`); b.addEventListener('click', () => { shown = list; open(i); }); return b; }));
    $('[data-news]').textContent = `${shown.length} examples`;
  };
  ['', ...Object.keys(SETS)].forEach(k => { const b = el(`<button type="button" data-kind="${k}">${k || 'All'}</button>`); b.addEventListener('click', () => { show(k); history.replaceState(null, '', k ? `#${slug(k)}` : location.pathname); }); tags.append(b); });
  more.addEventListener('click', () => { full = true; show(''); $$('button', grid)[FIRST].focus({ preventScroll: true }); });
  const asks = ASK.map(([q, why, img, name, words, at]) => ({ q, why, img, name: q, words, at }));
  $('[data-asks]').append(...asks.map((x, i) => { const b = el(`<button type="button"><span><img src="img/${x.img}" alt="" loading="lazy" style="object-position:${x.at}"></span><b>${x.q}</b><small>${x.why}</small></button>`); b.addEventListener('click', () => { shown = asks; open(i); }); return b; }));
  const read = () => show(Object.keys(SETS).find(k => `#${slug(k)}` === location.hash) || ''); addEventListener('hashchange', read); read();
  $$('[data-go]', box).forEach(b => b.addEventListener('click', () => open(at + +b.dataset.go)));
  box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); open(at + d); } });
  $('.shut', box).addEventListener('click', () => box.close()); box.addEventListener('click', e => { if (e.target === box) box.close(); });
}
/* ---- Three small answers make one good sentence ---- */
{
  const PART = { place: [['White marble', 'on white marble'], ['Wooden table', 'on a wooden table'], ['In a hand', 'in someone’s hand'], ['Outdoors', 'outdoors in the city']], light: [['Soft window light', 'soft window light'], ['Bright sun', 'bright sun'], ['Warm candlelight', 'warm candlelight'], ['Deep blue night', 'deep blue night light']] }, now = { place: 0, light: 0 }, thing = $('#thing');
  const draw = () => { const words = `Show my ${thing.value.trim().replace(/^my /i, '') || 'candle'} ${PART.place[now.place][1]}, in ${PART.light[now.light][1]}`; $('#words .built').textContent = `“${words}”`; useWords($('#words [data-use]'), words); };
  $$('[data-part]').forEach(box => { const k = box.dataset.part; box.append(...PART[k].map(([n], i) => { const b = el(`<button type="button" aria-pressed="${!i}">${n}</button>`); b.addEventListener('click', () => { press($$('button', box), b); now[k] = i; draw(); }); return b; })); });
  thing.addEventListener('input', draw); draw();
}
