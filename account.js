/* Account. Needs app.js, system.js and prices.js first. */
{
  const body = $('[data-body]'), tabs = $$('[data-tab]'); let monthly = false;
  const ads = c => many(Math.floor(c / 30), 'picture ad');
  const offers = () => {
    const box = $('.offers'); box.replaceChildren(...(monthly ? PLANS : PACKS).map(x => {
      const mine = monthly && x.n === me.plan, c = el(`<article class="card offer"><h3>${x.n}</h3><b></b><p></p><small>${monthly ? 'New credits each month' : 'Credits don’t expire'}</small><button type="button" class="btn light">${mine ? 'Your plan' : monthly ? `Choose ${x.n}` : 'Buy'}</button></article>`);
      let s = x.sizes?.[0] || x; const draw = () => { $('b', c).innerHTML = `$${s.p}<small>${monthly ? 'a month' : 'once'}</small>`; $('p', c).textContent = ads(s.c * 30); }; draw();
      if (x.sizes) { const pick = el(`<select class="input" aria-label="Ads a month">${x.sizes.map((z, i) => `<option value="${i}">${many(z.c, 'ad')} a month</option>`).join('')}</select>`); pick.onchange = () => { s = x.sizes[pick.value]; draw(); }; $('p', c).replaceWith(pick, el('<p hidden></p>')); }
      const b = $('.btn', c); b.disabled = mine; b.onclick = () => { buy({ n: x.n, p: s.p, plan: monthly && x.n, credits: CREDITS[s.p] }); show('credits'); }; return c;
    }));
  };
  const VIEW = {
    credits() {
      body.innerHTML = `<section class="glass have"><div><b>${many(me.credits, 'credit')}</b><span>${me.credits ? `About ${pics(me.credits)}` : 'Enough for your first ad from $10'}</span></div>${me.plan ? `<div class="plan-now"><p>${me.plan} plan</p><span>8,000 more on Jan 24</span></div>` : ''}</section>
      <div class="row-head"><h2>Add credits</h2><div class="seg" role="radiogroup" aria-label="How to pay"><label><input type="radio" name="pay" value="once"${monthly ? '' : ' checked'}>Pay once</label><label><input type="radio" name="pay" value="month"${monthly ? ' checked' : ''}>Monthly</label></div></div><div class="glass offers"></div>`;
      $$('[name=pay]').forEach(r => r.addEventListener('change', () => { monthly = r.value === 'month'; offers(); })); offers();
    },
    activity() {
      if (!me.log.length) { body.innerHTML = '<div class="none"><h2>Nothing yet</h2><a class="btn" href="app.html">Make my first ad</a></div>'; return; }
      const made = me.log.filter(x => x.c < 0 && !x.failed), used = -me.log.filter(x => !x.paid).reduce((n, x) => n + x.c, 0);
      body.innerHTML = `<dl class="glass stats"><div><dt>Pictures made</dt><dd>${made.length}</dd></div><div><dt>Credits used</dt><dd>${used.toLocaleString('en-US')}</dd></div><div><dt>Credits left</dt><dd>${me.credits.toLocaleString('en-US')}</dd></div></dl><div class="row-head"><h2>Last 30 days</h2><div class="seg" role="radiogroup" aria-label="Show"><label><input type="radio" name="log" value="" checked>All</label><label><input type="radio" name="log" value="ads">Ads</label><label><input type="radio" name="log" value="paid">Payments</label></div></div><div data-log></div>`;
      const fill = k => { let day = '', out = ''; me.log.filter(x => !k || (k === 'paid' ? x.paid : !x.paid)).forEach(x => {
        if (x.when !== day) { out += `${day ? '</ul>' : ''}<h3>${x.when}</h3><ul class="rows">`; day = x.when; }
        const inner = `${x.img ? `<img src="${src(x.img)}" alt="">` : `<i>${icon(x.paid ? 'make' : 'undo')}</i>`}<div><b>${esc(x.t)}</b><small>${esc(x.s || '')}</small></div><span>${x.c > 0 ? '+' : '−'}${Math.abs(x.c).toLocaleString('en-US')}</span>`;
        out += `<li>${x.to ? `<a href="edit.html?${x.to}">${inner}${icon('next')}</a>` : inner + (x.paid ? `<button type="button" class="quiet" data-receipt aria-label="Receipt for ${esc(x.t)}">${icon('down')}</button>` : '')}</li>`; }); $('[data-log]').innerHTML = out ? `${out}</ul>` : '<p class="hint">No payments yet.</p>'; $$('[data-receipt]').forEach(b => b.onclick = () => say('The receipt would download here.')); };
      $$('[name=log]').forEach(r => r.addEventListener('change', () => fill(r.value))); fill('');
    },
    settings() {
      const row = (t, s, b) => `<li><div><b>${t}</b><small>${s}</small></div><button type="button" class="btn light small">${b}</button></li>`;
      body.innerHTML = `<ul class="rows">${row('Name', 'Maya Chen', 'Edit')}${row('Plan and payment', me.plan ? `${me.plan} plan` : 'No plan', 'Manage')}${row('Claude and ChatGPT', 'Make ads from your chats', 'Connect')}${row('Creator code', 'For your next purchase', 'Add')}${row('Delete account', 'Your profile, photos and ads', 'Delete')}</ul><p class="legal"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/report">Report misuse</a></p>`;
      $$('.rows button').forEach(b => b.onclick = () => say('That part isn’t in this mockup.'));
    },
  };
  const show = t => { press(tabs, tabs.find(b => b.dataset.tab === t)); VIEW[t](); };
  tabs.forEach(b => b.onclick = () => { history.replaceState(null, '', `#${b.dataset.tab}`); show(b.dataset.tab); });
  const read = () => show(VIEW[location.hash.slice(1)] ? location.hash.slice(1) : 'credits'); addEventListener('hashchange', read); save(); read();
}
