/* The guides. Each block only runs on the page that has its part. Needs system.js first. */
const facts = list => $('.facts-list').replaceChildren(...list.map(([t, v]) => el(`<div><dt>${t}</dt><dd>${v}</dd></div>`)));
/* ---- Sizes: pick a place, see the shape ---- */
if ($('.fit')) {
  // [name, shape, pixels, what to know, shape to pick in Dreamshot, covered at the top, covered at the bottom]
  const SPOT = [
    ['Instagram', '4:5', '1080 × 1350', 'For your feed. This is the tallest picture you can also pay to promote.', 'Square works here too, it’s just a little shorter.'],
    ['Stories', '9:16', '1080 × 1920', 'Your name covers the top and the button covers the bottom.', 'Pick Tall in Dreamshot.', 14, 20],
    ['Reels', '9:16', '1080 × 1920', 'Reels cover the most. If it fits here, it fits in stories too.', 'Pick Tall in Dreamshot.', 14, 35],
    ['Facebook', '1:1', '1080 × 1080', 'A square shows whole. Taller ones can get cropped.', 'Pick Square in Dreamshot.'],
    ['TikTok', '9:16', '1080 × 1920', 'Your caption covers the bottom, so keep it short and the product high.', 'Pick Tall in Dreamshot.', 14, 35],
    ['Etsy', '1:1', '2000 × 2000', 'Etsy wants at least one unedited photo of the real thing too.', 'Pick Square and Extra sharp in Dreamshot.'],
    ['Shopify', '1:1', '2048 × 2048', 'Use one shape for every first photo, so your shop lines up.', 'Pick Square and Extra sharp in Dreamshot.'],
    ['Amazon', '1:1', '2000 × 2000', 'Your first photo must be your own, on plain white with no words. Use ads for the other photos.', 'Pick Square and Extra sharp in Dreamshot.'],
  ], box = $('[data-spots]'), pic = $('.fit-pic .reel');
  const show = ([name, shape, px, note, pick, top, low]) => {
    const [w, h] = shape.split(':'); pic.style.setProperty('--r', w / h); pic.classList.toggle('clear', !top); pic.style.setProperty('--top', `${top}%`); pic.style.setProperty('--low', `${low}%`);
    $('.fit-text h2').textContent = name; $('.px').textContent = `${shape} shape, ${px.replace(/ /g, "\u00a0")} pixels`; $('.note-line').textContent = note + (top ? ' Stripes show what gets covered.' : ''); $('.pick-line').textContent = pick;
  };
  box.append(...SPOT.map((x, i) => { const b = el(`<button type="button" aria-pressed="${i === 2}">${x[0]}</button>`); b.addEventListener('click', () => { press($$('button', box), b); show(x); }); return b; })); show(SPOT[2]);
}
/* ---- Budget: ten sales' worth, over two weeks ---- */
if ($('#keep')) {
  const r = $('#keep'), draw = () => {
    const k = +r.value, all = k * 10, day = Math.round(all / 14); $('.dial output').textContent = `$${k}`; r.setAttribute('aria-valuetext', `$${k}`); r.style.setProperty('--at', `${(k - r.min) / (r.max - r.min) * 100}%`);
    $('.need').innerHTML = `<b>$${day}</b><strong>a day</strong><span>For two weeks, that’s about $${all.toLocaleString('en-US')}. Only spend what you can afford to lose.</span>`;
    facts([['Most an ad can cost per sale', `$${k}`], ['Spent by day 7', `$${all / 2}`]]);
  }; r.addEventListener('input', draw); draw();
}
/* ---- Results: the picture, the page, or leave it alone ---- */
if ($('.verdict')) {
  const f = ['spent', 'clicks', 'sales', 'keep'].map(k => $(`#r-${k}`)), read = i => parseFloat(i.value.replace(/[^\d.]/g, '')) || 0;
  const money = n => n < 1 ? `${Math.round(n * 100)}¢` : `$${n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 })}`;
  const draw = () => {
    const [spent, clicks, sales, keep] = f.map(read), click = clicks ? spent / clicks : 0, sale = sales ? spent / sales : 0, limit = keep / 50;   // about 1 visitor in 50 buys
    const say = !spent || !clicks || !keep ? ['Fill in all four', 'Then we can tell you what to do next.']
      : sales && sale <= keep ? (sales >= 5 ? ['Keep it running', 'Each sale costs less than it leaves you. You can raise the budget slowly.'] : ['Good so far', 'It’s paying off, but wait for five sales before you spend more.'])
      : clicks < 50 ? ['Too early to tell', 'Wait until about 50 people have clicked.']
      : click > limit ? ['Change the picture', `Clicks cost too much. Aim for about ${money(limit)} each. Try the product bigger, or in use.`]
      : clicks < 150 ? ['Give it more time', 'Clicks are a good price. Wait for about 150 before you judge the sales.']
      : ['Fix the page', 'People click but don’t buy. Check the price, the shipping cost and how fast the page loads.'];
    $('.verdict').innerHTML = `<strong>${say[0]}</strong><span>${say[1]}</span>`;
    facts([['One click costs', click ? money(click) : '–'], ['One sale costs', sale ? money(sale) : 'No sales yet']]);
  }; f.forEach(i => { i.addEventListener('input', draw); i.addEventListener('focus', () => i.select()); }); draw();
}
