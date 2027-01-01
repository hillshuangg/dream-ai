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
