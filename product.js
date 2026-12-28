/* The Product page only. Needs system.js first. */
/* ---- Create: pick what to make, see what goes in and what comes out ---- */
{
  const MAKE = [ // [name, the photo and what it shows, or the words, the ad and what it shows, where to crop it]
    { name: 'Product', from: ['img/story-desk.webp', 'A perfume bottle on a messy desk'], made: ['img/story-marble.webp', 'The same bottle on white marble', '50% 60%'] },
    { name: 'Room', from: ['img/room-before.jpg', 'An empty living room'], made: ['img/room-after.jpg', 'The same room, furnished', '50% 66%'] },
    { name: 'Poster', words: 'An event poster in huge silver letters on deep purple', made: ['img/poster.jpg', 'A purple poster with silver letters', '50% 40%'] },
    { name: 'Sticker', words: 'A friendly little fox sticker for my shop, thick clean lines', made: ['img/sticker.jpg', 'A fox sticker with thick clean lines', '50% 50%'] },
  ];
  const from = $('.from'), made = $('.made'), box = $('[data-make]');
  const pic = ([src, alt, at = '50% 50%']) => { const i = el(`<img class="new" alt="${alt}" style="object-position:${at}">`); i.src = src; return i; };
  const show = x => {
    from.firstElementChild.replaceWith(x.words ? el(`<p class="asked new">“${x.words}”</p>`) : pic(x.from)); $('figcaption', from).textContent = x.words ? 'Your words' : 'Your photo';
    made.firstElementChild.replaceWith(pic(x.made));
  };
  box.append(...MAKE.map((x, i) => { const b = el(`<button type="button" aria-pressed="${!i}">${x.name}</button>`); b.addEventListener('click', () => { press($$('button', box), b); show(x); $('[data-news]').textContent = `${x.words ? 'From your words' : 'From your photo'}: ${x.made[1]}`; }); return b; }));
}
/* ---- A link to a question opens it ---- */
{
  const open = () => { if (location.hash === '#connect') $('#connect').open = true; };
  addEventListener('hashchange', open); $$('a[href="#connect"]').forEach(a => a.addEventListener('click', () => { $('#connect').open = true; })); open();
}
/* ---- One solid button at a time: the header's waits until the first one has scrolled away ---- */
new IntersectionObserver(([e]) => $('.top').classList.toggle('past', !e.isIntersecting)).observe($('#lead'));
/* ---- Which tool: from each company's own site, December 27, 2026. No prices, they change every week ---- */
{
  const ROW = ['Made for', 'Best at', 'To start', 'Pick it if'], THEM = {
    Creatify: ['Creators, marketers and agencies', 'Video ads with AI actors', 'Chat with its AI ad agent', 'You want video ads, and an agent to launch them'],
    Higgsfield: ['Video and image creators', 'A big choice of AI models and effects', 'Pick an AI model or an app', 'You want to try the newest AI models'],
    Buzzy: ['People making longer videos', 'AI films and commercials', 'Pick an AI model or a template', 'You want to tell a story in video'],
    Acrylic: ['Marketing and design teams', 'Making and editing video together', 'Start a project with its AI agent', 'Your team edits video every week'],
  }, them = $('.them'), tabs = $('.tabs', them);
  const show = n => { $('.picked', them).textContent = n; $('dl', them).replaceChildren(...ROW.map((r, i) => el(`<div><dt>${r}</dt><dd>${THEM[n][i]}</dd></div>`))); };
  Object.keys(THEM).forEach((n, i) => { const l = el(`<label><input type="radio" name="versus"${i ? '' : ' checked'}>${n}</label>`); $('input', l).addEventListener('change', () => show(n)); tabs.append(l); });
  show('Creatify');
}
