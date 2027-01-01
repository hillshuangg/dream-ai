/* Templates: every starting point in one place. Needs app.js, system.js, looks.js and starts.js first. */
{
  const GROUPS = [['ads', 'Ads'], ['makeovers', 'Photo makeovers'], ['video', 'Video'], ['tools', 'Free tools']], box = $('[data-list]'), tabs = $('.tabs'), kinds = $('.kinds'), find = $('.find input'); let g = '', kind = '';
  const row = list => `<div class="ideas">${list.map(startCard).join('')}</div>`;
  const draw = () => {
    const q = find.value.trim().toLowerCase(), hit = x => !q || `${x.n} ${x.words || ''} ${x.kinds} ${GROUPS.find(k => k[0] === x.g)[1]}`.toLowerCase().includes(q); kinds.hidden = g !== 'ads'; $$('button', tabs).forEach(b => b.setAttribute('aria-pressed', b.dataset.g === g)); $$('button', kinds).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind));
    const out = GROUPS.filter(([k]) => !g || k === g).map(([k, n]) => { const all = STARTS.filter(x => x.g === k && hit(x) && (k !== 'ads' || !kind || g !== 'ads' || x.kinds.includes(kind))), cut = !g && !q && all.length > 4; return all.length ? `<section>${g ? (k === 'video' ? '<p class="hint">Video is paused for now. Picture ads work as usual.</p>' : '') : `<div class="row-head"><h2>${n}</h2>${cut ? `<button type="button" class="quiet" data-all="${k}">See all ${all.length}</button>` : k === 'video' ? '<span class="hint">Paused for now</span>' : ''}</div>`}${row(cut ? all.slice(0, 4) : all)}</section>` : ''; }).join('');
    box.innerHTML = out || '<p class="hint">Nothing matches. Try another word.</p>';
  };
  const show = (k, push = true) => { g = GROUPS.some(x => x[0] === k) ? k : ''; kind = ''; if (push) history.replaceState(null, '', g ? `#${g}` : location.pathname); draw(); };
  tabs.innerHTML = [['', 'All'], ...GROUPS].map(([k, n]) => `<button type="button" data-g="${k}">${n}</button>`).join(''); kinds.innerHTML = ['', ...Object.keys(SETS)].map(k => `<button type="button" data-k="${k}">${k || 'All'}</button>`).join('');
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.g); }; kinds.onclick = e => { const b = e.target.closest('button'); if (b) { kind = b.dataset.k; draw(); } };
  box.onclick = e => { const b = e.target.closest('[data-all]'); if (b) { show(b.dataset.all); scrollTo({ top: 0, behavior: 'instant' }); $('[aria-pressed=true]', tabs).focus(); } else if (e.target.closest('[data-video]')) say('Video is paused for now. Picture ads work as usual.'); };
  find.addEventListener('input', draw); addEventListener('hashchange', () => show(location.hash.slice(1), false)); save(); show(location.hash.slice(1), false);
}
