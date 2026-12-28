/* The Pricing page only. Needs system.js and prices.js first. */
/* ---- How many ads: the smallest thing that covers it ---- */
{
  const STEPS = [5, 13, 20, 33, 50, 75, 100, 150, 200, 266, 350, 550, 800, 1100, 1500], range = $('#many'), go = $('#lead');
  const MONTHLY = PLANS.flatMap(d => (d.sizes || [d]).map(s => ({ n: d.n, h: d.h, ...s })));
  const pace = n => n < 30 ? `About ${Math.round(n * 7 / 30)} a week` : `About ${Math.round(n / 30)} a day`, num = n => n.toLocaleString('en-US');
  const draw = () => {
    const n = STEPS[range.value], big = PACKS.at(-1), each = big.p / big.c, plan = MONTHLY.find(m => m.c >= n);
    $('.finder output').textContent = num(n); range.setAttribute('aria-valuetext', `${num(n)} ads a month`); range.style.setProperty('--at', `${range.value / range.max * 100}%`);
    const pack = n * each < MONTHLY[0].p && (PACKS.find(p => p.c >= n * 2) || big);   // under about 75 a month, a pack that never expires costs less than any plan
    const x = pack || plan, months = pack && Math.floor(pack.c / n);
    $('.finder .need').innerHTML = `<b>$${x.p}</b><strong>${pack ? 'once' : 'a month'}</strong><span>${pack ? `The ${x.n.toLowerCase()} has ${x.c} ads, enough for about ${months} month${months === 1 ? '' : 's'}. They don’t expire.` : `${x.n} gives you up to ${num(x.c)} ads a month, about ${x.e}¢ each.`}</span>`;
    // a smaller plan and a pack now and then can cost less. Say so
    const small = !pack && MONTHLY[MONTHLY.indexOf(plan) - 1], mix = small && Math.round(small.p + (n - small.c) * each);
    $('.tip').textContent = mix && plan.p - mix >= 5 ? `To save a little: the $${small.p} plan plus a $${big.p} pack when you run out comes to about $${mix} a month.` : `${pace(n)}.`;
    go.textContent = pack ? `Buy for $${x.p}` : `Start with ${x.n}`; go.href = x.h;
  };
  range.addEventListener('input', draw); draw();
  const line = (x, credits) => { const ads = credits === 30 ? x.c : x.s; return el(`<li><a href="${x.h}"><span><b>$${x.p}</b><small>${x.n}</small></span><span><b>${num(ads)} ads</b><small>${Math.round(x.p / ads * 100)}¢ each</small></span><svg class="i" viewBox="0 0 20 20" aria-hidden="true"><path d="m8 5 5 5-5 5"/></svg></a></li>`); };
  const list = credits => { $('[data-list=month]').replaceChildren(...MONTHLY.map(x => line(x, credits))); $('[data-list=once]').replaceChildren(...PACKS.map(x => line(x, credits))); };
  $$('input[name=sharp]').forEach(r => r.addEventListener('change', () => list(+r.value))); list(30);
}

/* ---- How many sales pay for it ---- */
{
  const PLAN = 19, money = n => '$' + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }), cents = n => Math.round(n * 100) / 100;
  const DIAL = [['price', 'What you sell it for', 300, 1], ['cost', 'What it costs to make and send', 300, 1], ['ads', 'Ad money for the month', 2000, 10]];
  const shop = { price: 49, cost: 24, ads: 280 }, ui = {}, rows = $('.sum-up'), tips = $('.tips'); let idea = null;
  const many = (n, u = 'sale') => `${n.toLocaleString('en-US')} ${u}${n === 1 ? '' : 's'}`;
  const pace = n => n < 4 ? 'Less than one a week' : n <= 26 ? `About ${Math.round(n * 7 / 30)} a week` : `About ${Math.round(n / 30)} a day`;
  DIAL.forEach(([k, name, max, step]) => {
    const d = el(`<div class="dial"><label for="d-${k}">${name}</label><input class="input" id="d-${k}" type="text" inputmode="decimal" autocomplete="off"><input type="range" min="0" max="${max}" step="${step}" aria-label="${name}, slider"></div>`), [t, r] = $$('input', d);
    const read = () => { const v = parseFloat(t.value.replace(/[^\d.]/g, '')); return isNaN(v) ? null : Math.min(99999, cents(v)); };
    const set = v => { if (v == null) return; shop[k] = v; idea = null; draw(); };
    r.addEventListener('input', () => set(r.valueAsNumber)); t.addEventListener('focus', () => t.select()); t.addEventListener('input', () => set(read())); t.addEventListener('blur', () => t.value = money(shop[k])); t.addEventListener('keydown', e => e.key === 'Enter' && t.blur());
    ui[k] = { t, r, max }; $('#payback .dials').append(d);
  });
  function draw() {
    const s = { ...shop }, base = cents(shop.price - shop.cost), bill = s.ads + PLAN, needBase = base > 0 ? Math.ceil(cents(bill) / base) : null;
    const list = []; // only when the numbers are hard on the seller
    if (needBase === null) list.push(['price', `Try a price of ${money(Math.ceil(s.cost + Math.max(10, bill / 30)))}`]);
    else if (needBase > 30) { const n = Math.max(2, Math.ceil(10 / base)); if (n <= 6) list.push(['set', `Sell ${n} as a set`, n]); if (s.ads) list.push(['posts', 'Post for free, no ads']); }
    const pick = list.find(x => x[0] === idea); let unit = 'sale';
    if (pick?.[0] === 'price') s.price = Math.ceil(s.cost + Math.max(10, bill / 30)); if (pick?.[0] === 'set') { s.price *= pick[2]; s.cost *= pick[2]; unit = 'set'; } if (pick?.[0] === 'posts') s.ads = 0;
    const keep = cents(s.price - s.cost), owe = s.ads + PLAN, need = keep > 0 ? Math.ceil(cents(owe) / keep) : null;
    DIAL.forEach(([k]) => { const { t, r, max } = ui[k]; if (document.activeElement !== t) t.value = money(shop[k]); r.value = shop[k]; r.setAttribute('aria-valuetext', money(shop[k])); r.style.setProperty('--at', `${Math.min(100, shop[k] / max * 100)}%`); });
    $('#payback .need').innerHTML = need === null ? `<strong>Nothing left over yet</strong><span>${keep < 0 ? `You lose ${money(keep)} on each one.` : 'It sells for just what it costs you.'}</span>`
      : `<b>${need.toLocaleString('en-US')}</b><strong>${unit}${need === 1 ? '' : 's'} a month</strong><span>${pace(need)}. After that, you keep ${money(keep)} from every ${unit}.</span>`;
    rows.replaceChildren(...[[s.ads ? 'Your ads and Starter plan' : 'Your Starter plan', money(owe)], [`Left from each ${unit}`, `${keep < 0 ? '-' : ''}${money(keep)}`]].map(([t, v]) => el(`<div><dt>${t}</dt><dd>${v}</dd></div>`)));
    tips.replaceChildren(...(list.length ? [el(`<span>${needBase === null ? 'Your price needs to be higher than your costs.' : `${many(needBase)} is a lot to ask of ads.`}</span>`), ...list.map(x => { const b = el(`<button type="button" aria-pressed="${idea === x[0]}">${x[1]}</button>`); b.addEventListener('click', () => { idea = idea === x[0] ? null : x[0]; draw(); $$('button', tips)[list.indexOf(x)]?.focus({ preventScroll: true }); }); return b; })] : []));
  }
  draw();
}
