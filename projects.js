/* Projects: a folder for each thing you sell, with every ad made for it. Needs app.js and system.js first. */
{
  const main = $('#main'), DOTS = '<svg class="i dots" viewBox="0 0 20 20" aria-hidden="true"><circle cx="4" cy="10" r="1.600"/><circle cx="10" cy="10" r="1.600"/><circle cx="16" cy="10" r="1.600"/></svg>';
  const go = id => { history.pushState(null, '', id ? `?p=${enc(id)}` : 'projects.html'); draw(); scrollTo({ top: 0, behavior: 'instant' }); };
  const links = () => $$('[data-p]', main).forEach(a => a.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(a.dataset.p); });
  const adds = () => $('[data-add]', main).onclick = () => newProject(made => { go(made.length === 1 ? made[0].id : ''); say(made.length === 1 ? 'Project created.' : `${made.length} projects created.`); });
  const undo = (t, back) => { say(t); const b = el('<button type="button" class="undo">Undo</button>'); b.onclick = () => { back(); tidy(); save(); draw(); say('Undone.'); }; toast.append(b); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 8000); };

  const list = () => {
    if (!me.projects.length) { main.innerHTML = '<div class="none"><div class="fan"><img src="img/story-sand.webp" alt=""><img src="img/story-sky.webp" alt=""><img src="img/story-night.webp" alt=""></div><h1>Your ads will be here</h1><a class="btn" href="app.html">Make my first ad</a><button class="quiet" type="button" data-add>Or start an empty project</button></div>'; adds(); return; }
    main.innerHTML = `<div class="bar-row"><h1>Projects</h1><div class="tools"><div class="find">${icon('look')}<input class="input" type="search" aria-label="Search projects" placeholder="Search"></div><button class="btn small" type="button" data-add>New project</button></div></div><div class="folders"></div><p class="hint" role="status"></p>`;
    const fill = q => { const hits = me.projects.filter(p => p.name.toLowerCase().includes(q.trim().toLowerCase())); $('.folders').innerHTML = hits.map(folder).join(''); $('.hint', main).textContent = hits.length ? '' : 'No projects with that name.'; links(); };
    $('.find input').addEventListener('input', e => fill(e.target.value)); fill(''); adds();
  };

  const one = p => {
    const own = p.id !== 'loose';
    main.innerHTML = `<div class="bar-row"><div class="title"><a class="quiet" href="projects.html" data-p="" aria-label="All projects">${icon('back')}</a>${p.photo ? thumb(p) : ''}<div><h1>${esc(p.name)}</h1><p>${p.ads.length ? many(p.ads.length, 'ad') : 'No ads yet'}</p></div>${own ? `<div class="pick"><button type="button" class="chip" data-menu aria-expanded="false" aria-label="Project options">${DOTS}</button><div class="menu" hidden><button type="button" data-close data-name>Rename</button><button type="button" data-close data-photo>${p.photo ? 'Change' : 'Add'} product photo</button></div></div>` : ''}</div>
      <div class="tools" ${p.ads.length ? '' : 'hidden'}>${p.ads.length > 1 ? '<button type="button" class="btn light small" data-select aria-pressed="false">Select</button>' : ''}<a class="btn small" href="app.html${own ? `?p=${enc(p.id)}` : ''}">New ad</a></div></div>
      ${p.ads.length ? '' : `<div class="none short"><a class="btn" href="app.html?p=${enc(p.id)}">Make an ad</a></div>`}
      <div class="shots">${p.ads.map(a => { const v = cur(a); return `<div data-a="${a.id}"><a href="edit.html?p=${enc(p.id)}&a=${a.id}" aria-label="${esc(v.look || 'Ad')}, ${v.size}"><div style="--r:${ratio(v)}">${face(v)}${says(v)}<i class="check">${icon('tick')}</i></div></a><div class="meta"><small>${a.when}</small><div class="pick"><button type="button" class="chip" data-menu aria-expanded="false" aria-label="Ad options">${DOTS}</button><div class="menu" hidden><button type="button" data-close data-do="move">Move to another project</button><a href="${src(v.img)}" download>Download</a><button type="button" data-close data-do="bin">Delete</button></div></div></div></div>`; }).join('')}</div>
      <input class="sr" type="file" accept="image/*" tabindex="-1" aria-hidden="true"><div class="chosen" role="group" aria-label="Selected ads" hidden><span role="status"></span><button type="button" class="btn small" data-move>Move</button><button type="button" class="quiet" data-stop>Cancel</button></div>`;
    const ad = e => p.ads.find(a => a.id === e.target.closest('[data-a]').dataset.a), moved = (ads, to, made) => { draw(); undo(`Moved to ${to.name}.`, () => { to.ads = to.ads.filter(a => !ads.includes(a)); const back = me.projects.find(x => x.id === p.id) || (me.projects.push(p), p); back.ads.unshift(...ads); if (made && !to.ads.length) me.projects = me.projects.filter(x => x !== to); }); };
    $$('[data-do=move]', main).forEach(b => b.onclick = e => { const a = ad(e); moveAds([a], p, (to, made) => moved([a], to, made)); });
    $$('[data-do=bin]', main).forEach(b => b.onclick = e => { const a = ad(e), i = p.ads.indexOf(a); p.ads.splice(i, 1); tidy(); save(); draw(); undo('Ad deleted.', () => { if (!me.projects.includes(p)) me.projects.push(p); p.ads.splice(i, 0, a); }); });

    /* pick several, then move them together */
    const grid = $('.shots', main), bar = $('.chosen', main), pickB = $('[data-select]', main), on = new Set();
    const count = () => { bar.hidden = !grid.classList.contains('picking'); $('span', bar).textContent = on.size ? `${on.size} selected` : 'Pick the ads to move'; $('[data-move]', bar).disabled = !on.size; }, mode = v => { grid.classList.toggle('picking', v); pickB?.setAttribute('aria-pressed', v); if (!v) { on.clear(); $$('.on', grid).forEach(x => x.classList.remove('on')); } count(); };
    if (pickB) pickB.onclick = () => mode(!grid.classList.contains('picking')); $('[data-stop]', bar).onclick = () => mode(false);
    $$('a[href^="edit"]', grid).forEach(l => l.addEventListener('click', e => { if (!grid.classList.contains('picking')) return carry($('div', l)); e.preventDefault(); const a = ad(e); on.has(a) ? on.delete(a) : on.add(a); l.classList.toggle('on', on.has(a)); l.setAttribute('aria-current', on.has(a)); count(); }));
    $('[data-move]', bar).onclick = () => { const ads = p.ads.filter(a => on.has(a)); moveAds(ads, p, (to, made) => moved(ads, to, made)); };

    if (own) {
      const h = $('h1', main), stop = ok => { if (!h.isContentEditable) return; const n = h.textContent.trim().slice(0, 40); h.contentEditable = 'false'; if (ok && n) p.name = n; h.textContent = p.name; save(); }, f = $('input[type=file]', main);
      $('[data-name]', main).onclick = () => { h.contentEditable = 'plaintext-only'; h.focus(); getSelection().selectAllChildren(h); }; h.onblur = () => stop(true); h.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); stop(true); } if (e.key === 'Escape') stop(false); };
      $('[data-photo]', main).onclick = () => f.click(); f.onchange = () => f.files[0] && readPhoto(f.files[0], x => { p.photo = x.photo; p.cut = false; save(); one(p); say('Product photo changed.'); }, say);
    }
    links();
  };
  const draw = () => { const p = me.projects.find(x => x.id === new URLSearchParams(location.search).get('p')); p ? one(p) : list(); document.title = `${p ? p.name : 'Projects'} | Dreamshot`; };
  addEventListener('popstate', draw); tidy(); draw();
  const bin = me.bin; if (bin) { delete me.bin; undo('Ad deleted.', () => { const p = me.projects.find(p => p.id === bin.p) || loose(); p.ads.splice(bin.i, 0, bin.a); }); } save();
}
