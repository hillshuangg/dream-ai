/* Everything someone can start from, in one list. Create and Templates both read it. Needs looks.js first. */
const STARTS = [];
{
  const put = (kind, [img, n, words, at]) => { const same = STARTS.find(x => x.img === img); same ? same.kinds.push(kind) : STARTS.push({ id: img.split('.')[0], g: 'ads', kinds: [kind], img, n, words, at }); };
  const sets = Object.entries(SETS).map(([k, set]) => [k, [...set, ...MORE.filter(m => m[0] === k).map(m => m.slice(1))]]);
  for (let i = 0; sets.some(([, s]) => s[i]); i++) sets.forEach(([k, s]) => s[i] && put(k, s[i]));   // one from each kind at a time, so the first screen shows the range
  const add = (g, list) => list.forEach(x => STARTS.push({ g, kinds: [], ...x }));
  add('makeovers', [
    { id: 'staging', n: 'Furnish a room', words: 'Furnish this empty room, keep the walls and the window as they are', img: 'loft-after.jpg', before: { img: 'loft-before.jpg' } },
    { id: 'restore', n: 'Restore an old photo', words: 'Fix the scratches and fading, and bring back the color', img: 'sea.webp', at: '50% 40%', before: { img: 'sea.webp', at: '50% 40%', fx: 'grayscale(1) sepia(.4) contrast(.8)' } },
    { id: 'headshot', n: 'Headshot', words: 'A clean, professional photo of me', img: 'podcast.webp', at: '50% 20%' },
  ]);
  add('video', [{ id: 'v-ad', n: 'Video ad', img: '27-candle-cover.webp' }, { id: 'v-talk', n: 'Make a photo talk', img: '12-language-app.webp' }, { id: 'v-move', n: 'Animate a photo', img: '28-sneaker-drop-cover.webp' }]);
  add('tools', [{ id: 'remove-background', n: 'Remove background', img: 'samples-sneaker-cutout.webp', cut: true }, { id: 'upscale', n: 'Make it bigger', img: 'front-laces-after.webp' }, { id: 'resize', n: 'Change the size', img: 'scene-sky.webp' }, { id: 'photo-editor', n: 'Fix light and color', img: 'samples-perfume.jpg' }]);
}
const startCard = x => {
  const pic = `<span class="${x.before ? 'two' : ''}">${x.before ? face(x.before) : ''}${face(x, x.cut ? 'cut' : '')}${x.g === 'video' ? '' : `<em>${x.g === 'tools' ? 'Open' : 'Use this'}</em>`}</span><b>${x.n}</b>`;
  return x.g === 'video' ? `<button type="button" class="idea" data-video>${pic}</button>` : `<a class="idea ${x.g}" href="${x.g === 'tools' ? `/tools/${x.id}` : `app.html?t=${x.id}`}">${pic}</a>`;
};
