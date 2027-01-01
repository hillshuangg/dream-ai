/* Results: what each ad brought back, and one next step. Sample numbers, the same four ads as the Product page. Needs app.js and system.js first. */
{
  const main = $('#main'), ADS = [ // spent and orders over the last two weeks
    { n: 'Morning light', img: 'story-sky.webp', spent: 70, sold: 8, words: 'Show my perfume in soft morning light' }, { n: 'Marble', img: 'story-marble-wide.webp', at: '66% 100%', spent: 70, sold: 4, words: 'Put my perfume on white marble' },
    { n: 'Warm sand', img: 'story-sand.webp', spent: 70, sold: 2, words: 'Show my perfume on warm, sunny sand' }, { n: 'Midnight', img: 'story-night.webp', spent: 70, sold: 0, words: 'Show my perfume at midnight, deep blue' }];
  me.price ??= 49; me.cost ??= 24; me.did ||= [];
  const usd = n => `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`, each = n => `$${n ? n.toFixed(2) : 0}`;
  const advise = (x, even) => x.sold === 0 ? ['Pause it', `${usd(x.spent)} spent, no sales`] : x.sold >= 6 && x.sold * me.price / x.spent > even ? ['Add $1 a day', `${many(x.sold, 'sale')}, and it’s making money`] : [null, x.sold < 3 ? `${many(x.sold, 'sale')}, too early to tell` : `Only ${many(x.sold, 'sale')} so far, so leave it`];

  const start = () => {
    main.innerHTML = `<div class="none"><div class="fan"><img src="img/story-sand.webp" alt=""><img src="img/story-sky.webp" alt=""><img src="img/story-night.webp" alt=""></div><h1>See which ads sell</h1><button class="btn" type="button">Connect Instagram and Facebook</button><ul class="ticks"><li>${icon('tick')}We can see your ads, not change them</li><li>${icon('tick')}We never see your password</li></ul></div>`;
    $('.btn', main).onclick = () => { me.meta = true; save(); draw(); say('Connected. These are sample numbers.'); };
  };
  const show = () => {
    const keep = me.price - me.cost, even = keep > 0 ? me.price / keep : Infinity, back = x => x.sold * me.price / x.spent, top = Math.max(...ADS.map(back), 1), spent = ADS.reduce((n, x) => n + x.spent, 0), orders = ADS.reduce((n, x) => n + x.sold, 0), left = orders * keep - spent, line = Math.min(even / top, 1);
    const todo = ADS.map(x => [x, ...advise(x, even)]).filter(x => x[1]), due = todo.filter(([x]) => !me.did.includes(x.n)), won = ADS.filter(x => back(x) > even).length;
    main.innerHTML = `<div class="bar-row"><h1>Results</h1><p class="hint">Last two weeks. Sample numbers.</p></div>
    <dl class="glass stats"><div><dt>Spent on ads</dt><dd>${usd(spent)}</dd></div><div><dt>Sold</dt><dd>${usd(orders * me.price)}</dd></div><div><dt>${left < 0 ? 'Lost after costs' : 'Kept after costs'}</dt><dd>${usd(Math.abs(left))}</dd></div></dl>
    <div class="row-head"><h2>${due.length ? `${many(due.length, 'change')} to make this week` : 'You’re all set this week'}</h2></div>
    <ul class="moves">${due.map(([x, what, why]) => `<li class="card">${face(x)}<div><h3>${what}</h3><p>${x.n}. ${why}.</p></div><div class="acts"><a class="btn light small" href="https://adsmanager.facebook.com" target="_blank" rel="noopener">Open Ads Manager</a><button type="button" class="quiet" data-did="${x.n}">${icon('tick')}Done</button></div></li>`).join('')}</ul>
    <div class="row-head"><h2>What each $1 brought back</h2><div class="pick"><button type="button" class="chip" data-menu aria-expanded="false"><span>Your costs</span>${icon('open')}</button><div class="menu say" hidden><label for="price">You sell it for</label><input class="input" id="price" type="number" min="1" inputmode="decimal" value="${me.price}"><label for="cost">It costs you, with shipping</label><input class="input" id="cost" type="number" min="0" inputmode="decimal" value="${me.cost}"></div></div></div>
    <div class="glass"><div class="card"><p class="total"><b>${won} of ${ADS.length} ads</b> made money</p><p class="key"><i aria-hidden="true"></i>${even < Infinity ? `Past this line, ${each(even)}, the ad made money` : 'At this price, no ad can make money'}</p>
      <ul class="back" style="--line:${line}">${ADS.map(x => `<li title="${x.n}: ${usd(x.spent)} spent, ${usd(x.sold * me.price)} sold">${face(x)}<div><b>${x.n}</b><small>${usd(x.spent)} spent, ${many(x.sold, 'sale')}</small><i class="bar-even" style="--v:${back(x) / top}"></i></div><strong>${each(back(x))}</strong>${back(x) > even ? `<a class="btn light small" href="app.html?p=perfume&words=${enc(x.words)}" aria-label="Make more like ${x.n}">Make more</a>` : '<span></span>'}</li>`).join('')}</ul></div></div>`;
    $$('[data-did]').forEach(b => b.onclick = () => { me.did.push(b.dataset.did); save(); show(); say('Nice. We’ll check how it goes.'); });
    $$('#price, #cost').forEach(i => i.onchange = () => { const v = +i.value; if (!(v >= 0) || (i.id === 'price' && !v)) return i.value = me[i.id]; me[i.id] = v; save(); show(); });
  };
  const draw = () => me.meta ? show() : start(); save(); draw();
}
