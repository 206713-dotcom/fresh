// Fresh Showcase. The front page is one screen (every build's island round the title) with every link right under it. The big animations each have a page of
// their own, in VIEWS: an address (#play, #study, ...), a scene (scenes/<id>.js, run by film.js), a few words, and the builds it is about under it.
// #<id> opens a build's own card, #send is the form. Without WebGL, or with reduced motion or low graphics mode, each page shows a still picture instead (img/p-<id>.webp).
(() => {
  const B = window.FRESH_BUILDS, $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';   // Fresh's general message form
  const V = 1;                                                                                                          // raise when posters or islands change
  const YOURS = { id: 'yours', isle: 'yours', sky: ['#f0b27c', '#306657', '#091a17', '#ffe6a8'], name: 'This one is yours', line: 'An empty island, waiting. Make a game, a site or something weird with AI, and it goes here.' };
  const L = [...B, YOURS], N = L.length, still = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const away = (b) => (/^https:/.test(b.href) ? ' target="_blank" rel="noopener"' : '');
  const night = (b) => `--h:${b.sky[0]};--m:${b.sky[1]};--t:${b.sky[2]}`, clear = () => history.replaceState(null, '', location.pathname + location.search + (VIEWS[view] && VIEWS[view].at ? '#' + VIEWS[view].at : ''));

  /* the pages. at: the address. long: how far its scene scrolls, in screens. ground: its colours, which the curtain takes on. light: dark words on a pale ground.
     full: the picture goes under the bar at the top. list: which builds stand under it. A page with no `say` shows the words of the build in its picture */
  const study = (b) => b.kind === 'Study sites', play = (b) => !study(b), row = (...a) => a.map(([href, text], i) => (href ? `<a class="fc-btn${i ? ' is-quiet' : ''}" href="${href}">${text}</a>` : `<button type="button" class="fc-btn is-quiet" data-down>${text}</button>`)).join('');
  const VIEWS = [
    { id: 'front', at: '', name: 'Front page', long: 0, ground: ['#12352f', '#0b1d1a'] },
    { id: 'float', at: 'play', name: 'Play', long: 1.1, light: true, ground: ['#f6efd8', '#e9e6d2'], list: play, door: 'Games, space and 3D labs, adrift in zero gravity',
      say: { h: 'More than <em>homework.</em>', p: 'Games, 3D labs and a trip to space. Push them about, or turn the gravity back on.', row: '<button type="button" class="sc-switch" id="gravity" role="switch" aria-checked="true"><i aria-hidden="true"></i>Zero gravity</button>' } },
    { id: 'spine', at: 'study', name: 'Study sites', long: 2.6, full: true, ground: ['#1d4a3c', '#0f2d26'], list: study, door: 'Every subject, winding round a spine in flower',
      say: { h: 'Subjects <em>in bloom.</em>', p: `${B.filter(study).length} study sites wind round one glass spine. Spin it, and tap any of them to open it.`, row: row(['', 'See the list']) } },
    { id: 'sky', at: 'islands', name: 'Islands', long: 2.1, ground: ['#12352f', '#0b1d1a'], door: 'Each one breaks into blocks and builds the next' },
    { id: 'dust', at: 'hologram', name: 'Hologram', long: 1.2, ground: ['#0c2620', '#081512'], door: 'Glowing dust you can blow away' },
    { id: 'wall', at: 'wall', name: 'Endless wall', long: 1.1, full: true, ground: ['#10211d', '#070f0e'], door: 'Drag it any way. It never ends',
      say: { h: 'It never <em>ends.</em>', p: `All ${B.length} builds, over and over. Drag the wall any way you like, and tap one to open it.`, row: '' } },
    { id: 'hand', at: 'yours', name: 'Your turn', long: 1, light: true, ground: ['#e4eeb2', '#cfdc9a'], door: 'Made something with AI? Send it in',
      say: { h: 'Now it’s <em>your turn.</em>', p: 'Make a game, a site or something weird with AI, and it gets a place here too.', row: row(['#send', 'Send us your build'], ['../build-with-ai/', 'Show me how']) } },
  ];
  const hero = $('sky'), say = $('say'), home = document.title; let view = -1, now = 0, film = null, swap = 0, frontY = 0, restore = false;
  const LAUREL = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="m24 13 3.1 6.6 7.2.9-5.3 5 1.4 7.1L24 29.1l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/><path id="lf" d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/><path transform="matrix(-1 0 0 1 48 0)" d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/></svg>'.replace(' id="lf"', '');
  const only = (id) => { say.hidden = !id; for (const x of say.children) x.hidden = x.id !== id; }, mod = (n) => ((n % N) + N) % N;
  const link = (a, b, text) => { a.href = b === YOURS ? '#send' : b.href; a.textContent = text; if (/^https:/.test(b.href || '')) { a.target = '_blank'; a.rel = 'noopener'; } else a.removeAttribute('target'); };
  const shot = (v, tall) => `img/p-${v.id}${tall ? '-tall' : ''}.webp?v=${V}`;

  /* goes to page k: what is on it, and the top of it. With the film running, this happens behind its curtain */
  function show(k) {
    const v = VIEWS[k], body = document.body; view = k; clearTimeout(swap); body.dataset.view = v.id; hero.parentNode.style.setProperty('--film', v.long); hero.classList.toggle('is-act', k > 0); hero.classList.toggle('is-pale', !!v.light); body.classList.toggle('sc-act', k > 0); body.classList.toggle('sc-pale', !!v.light); body.classList.toggle('sc-full', !!v.full);
    $('title').hidden = $('cap').hidden = $('all').hidden = k > 0; if (v.say) { $('act-h').innerHTML = v.say.h; $('act-p').textContent = v.say.p; $('act-row').innerHTML = v.say.row; only('act'); } else if (k) { front(now, true); only('pick'); } else only('');
    [...$('acts').children].forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); const b = $('acts').children[k]; if (k) $('acts').scrollLeft = b.offsetLeft - ($('acts').clientWidth - b.offsetWidth) / 2;
    if (v.id !== 'sky') $('still').style.cssText = `--p:url("${shot(v)}");--pt:url("${shot(v, true)}");--w:${v.ground[0]};--h:${v.ground[0]};--m:${v.ground[0]};--t:${v.ground[1]}`;
    $('list').hidden = !v.list; [...$('posters').children].forEach((t, i) => { t.hidden = !v.list || (L[i] === YOURS ? v.id !== 'float' : !v.list(L[i])); }); [...$('doors').children].forEach((d) => { d.hidden = d.dataset.id === v.id || (k ? d.dataset.id === 'jam' : !!d.dataset.big); });
    document.title = k ? `${v.name} | ${home}` : home; scrollTo({ top: !k && restore ? frontY : 0, behavior: 'instant' }); restore = false;
  }
  function go(k, back) { if (k === view && !(film && film.busy())) { if (!back) scrollTo({ top: 0 }); return; } if (view === 0) frontY = scrollY; restore = !!back; if (film) film.open(k); else show(k); }

  /* the words for a build: the panel on the front page, and the big ones on Islands and Hologram */
  function cap(i, quick) { const b = L[i]; now = i; $('c-name').textContent = b.name; $('c-line').textContent = b.line; link($('c-open'), b, b === YOURS ? 'Send yours' : 'Open it'); $('cap').classList.toggle('is-quick', !!quick); }
  function front(i, at) {
    now = i; const b = L[i], put = () => {
      $('p-name').textContent = b.name; $('p-name').classList.toggle('is-long', b.name.length > 15); $('p-line').textContent = b.line;
      $('p-win').hidden = !b.award; $('p-win').innerHTML = b.award ? `${LAUREL}<span>${esc(b.award)}</span>` : '';
      const h = $('p-how'), mine = b === YOURS; link($('p-open'), b, mine ? 'Send us your build' : 'Open it'); h.href = mine ? '../jam/' : '#' + b.id; h.textContent = mine ? 'Join the next Jam' : 'How we made it'; say.classList.remove('is-off');
    };
    if (!film && view === 3) $('still').style.cssText = `${night(b)};--w:${b.sky[2]};--p:url("posters/${b.id}.webp?v=${V}")`; clearTimeout(swap); if (still || at) put(); else { say.classList.add('is-off'); swap = setTimeout(put, 190); }
  }
  const turn = (d) => { if (film) film.turn(d); else { const list = view === 4 ? [0, 1, 3, 4] : null; if (view) front(list ? list[(list.indexOf(now) + d + 4) % 4] : mod(now + d)); else cap(mod(now + d)); } };
  $('p-prev').onclick = $('c-prev').onclick = () => turn(-1); $('p-next').onclick = $('c-next').onclick = () => turn(1); $('c-spin').onclick = () => { if (film && film.act().spin) film.act().spin(); else cap(Math.floor(Math.random() * B.length)); };
  addEventListener('keydown', (e) => { if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || hero.getBoundingClientRect().bottom < innerHeight * .5) return; e.preventDefault(); turn(e.key === 'ArrowLeft' ? -1 : 1); });
  // Freshly, the Game and GIS Points stand above the panel or the row of pages while it is on the screen
  const low = new Set(), io = new IntersectionObserver((e) => { for (const x of e) if (x.isIntersecting) low.add(x.target); else low.delete(x.target); document.body.classList.toggle('sc-lift', low.size > 0); }, { rootMargin: '-84px 0px 0px 0px' }); io.observe($('cap')); io.observe($('acts'));

  /* every link, right under the front page: two groups, each opened by the picture of its page */
  const door = (v, big, href = '#' + v.at) => `<li class="sc-door${big ? ' is-big' : ''}" data-id="${v.id}"><a href="${href}"><img src="${v.img || `img/d-${v.id}.webp?v=${V}`}" alt="" width="720" height="450" loading="lazy" decoding="async"><span><b>${esc(v.name)}</b><small>${esc(v.door)}</small></span></a></li>`;
  const tile = (b) => `<li class="sc-link${b.award ? ' is-wide' : ''}" data-id="${b.id}" style="${night(b)}"><a href="${esc(b.href)}"${away(b)}><img src="posters/s-${b.id}.webp?v=${V}" alt="" width="240" height="240" loading="lazy" decoding="async"><b>${esc(b.name)}</b>${b.award ? `<span class="sc-win">${LAUREL}<span>Global Nominee, NASA Space Apps</span></span>` : ''}</a></li>`;
  $('play-links').innerHTML = door(VIEWS[1], true) + B.filter(play).map(tile).join(''); $('study-links').innerHTML = door(VIEWS[2], true) + B.filter(study).map(tile).join('');
  $('doors').innerHTML = [VIEWS[6], { id: 'build', name: 'Build with AI', door: 'Never coded? Make your first game today', img: '../build-with-ai/img/arcade.webp' }, { id: 'jam', name: 'Fresh Jam', door: 'Build something in a weekend', img: '../jam/img/still.webp' }].map((v) => door(v, false, v.at ? '#' + v.at : v.id === 'jam' ? '../jam/' : '../build-with-ai/')).concat([1, 2].map((k) => door(VIEWS[k]).replace('data-id', 'data-big="1" data-id')), [3, 4, 5].map((k) => door(VIEWS[k]))).join('');
  $('posters').innerHTML = L.map((b) => `<li class="sc-t${b.big === 2 ? ' is-big' : ''}${b === YOURS ? ' is-yours' : ''}" data-id="${b.id}" style="${night(b)}"><a href="#${b === YOURS ? 'send' : b.id}"><img src="posters/${b.id}.webp?v=${V}" alt="" width="640" height="800" loading="lazy" decoding="async"><span class="sc-w">${b.award ? `<span class="sc-win">${LAUREL}<span>NASA Space Apps: Best Global Connection, Kuala Lumpur</span></span>` : ''}<b>${esc(b.name)}</b><span class="sc-l">${esc(b === YOURS ? 'Made something with AI? Send it in.' : b.line)}</span></span></a></li>`).join('');
  $('acts').innerHTML = VIEWS.map((v) => `<a href="#${v.at}">${v.name}</a>`).join('');
  const tiles = [...document.querySelectorAll('.sc-link')], text = (b) => `${b.name} ${b.line} ${b.kind} ${b.by} ${b.words || ''}`.toLowerCase();
  $('find').addEventListener('input', () => {
    const q = $('find').value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0; for (const t of tiles) { t.hidden = !q.every((w) => text(B.find((b) => b.id === t.dataset.id)).includes(w)); n += !t.hidden; }
    document.querySelectorAll('.sc-grid .sc-door').forEach((d) => { d.hidden = q.length > 0; }); $('all').classList.toggle('is-few', q.length > 0); $('none').hidden = n > 0; $('none').textContent = n ? '' : 'Nothing with that name yet. Maybe you’ll be the one to build it.';
  });

  /* one build's own card: #<id> */
  const about = $('about');
  function open(b) {
    const i = B.indexOf(b), p = B[(i + B.length - 1) % B.length], n = B[(i + 1) % B.length];
    about.style.cssText = night(b);
    about.innerHTML = `<div class="sc-card"><img class="sc-art" src="posters/${b.id}.webp?v=${V}" alt="" width="640" height="800"><button type="button" class="fc-x" data-close aria-label="Close">×</button><div class="sc-info">${b.award ? `<p class="sc-win">${LAUREL}<span>${esc(b.award)}</span></p>` : ''}<h2 id="a-name">${esc(b.name)}</h2><p class="sc-big">${esc(b.line)}</p><a class="fc-btn" href="${esc(b.href)}"${away(b)}>Open it</a><h3>How we made it</h3><p>${esc(b.made)}</p><p class="sc-by">Made by ${esc(b.by.replace(/^The /, 'the '))}</p>${b.shot === false ? '' : `<a class="sc-shot" href="${esc(b.href)}"${away(b)} aria-label="Open ${esc(b.name)}"><img src="img/${b.id}.webp?v=${V}" alt="What ${esc(b.name)} looks like" width="1200" height="750" loading="lazy"></a>`}</div></div><nav class="sc-turn" aria-label="More builds"><a href="#${p.id}">‹ <span>${esc(p.name)}</span></a><a href="#${n.id}"><span>${esc(n.name)}</span> ›</a></nav>`;
    if (!about.open) about.showModal(); about.scrollTop = 0; about.querySelector('.sc-info .fc-btn').focus({ preventScroll: true });
  }
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
  about.addEventListener('close', () => { if (B.some((b) => '#' + b.id === location.hash)) clear(); });
  about.addEventListener('keydown', (e) => { const a = about.querySelectorAll('.sc-turn a'); if (e.key === 'ArrowLeft') a[0].click(); if (e.key === 'ArrowRight') a[1].click(); });
  // moving from card to card replaces the address, so Back closes the card
  about.addEventListener('click', (e) => { const a = e.target.closest('.sc-turn a'); if (a) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); byHash(); } });

  /* Send us your build. Opens at #send, and ?title=&link=&jam=1 fill it in (Build with AI and the Jam link here) */
  const box = $('send-box'), form = $('send-form'), done = $('send-done'), KEY = 'fresh:showcase:send', q = new URLSearchParams(location.search);
  try { const d = JSON.parse(sessionStorage.getItem(KEY) || '{}'); for (const k in d) if (form.elements[k] && k !== 'jam') form.elements[k].value = d[k]; } catch {}
  const given = q.get('link'); if (q.get('title')) form.elements.title.value = q.get('title').slice(0, 60); if (given && /^https?:\/\//.test(given)) form.elements.link.value = given.slice(0, 400); if (q.get('jam')) form.elements.jam.checked = true;
  form.addEventListener('input', () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch {} });
  const step = (s) => { form.hidden = s; done.hidden = !s; };
  const openSend = () => { step(false); if (about.open) about.close(); if (!box.open) box.showModal(); };
  box.addEventListener('close', () => { if (location.hash === '#send') history.replaceState(null, '', location.pathname + (VIEWS[view].at ? '#' + VIEWS[view].at : '')); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const v = (k) => form.elements[k].value.trim();
    $('send-text').value = [form.elements.jam.checked ? 'JAM ENTRY' : 'SHOWCASE BUILD', `Name: ${v('title')}`, `Link: ${v('link')}`, `What you do in it: ${v('what')}`, v('ai') && `AI used: ${v('ai')}`, `Show my name as: ${v('by') || 'anonymous'}`].filter(Boolean).join('\n');
    let ok = false; try { await navigator.clipboard.writeText($('send-text').value); ok = true; } catch {}
    $('send-go').href = FORM; step(true); $('send-say').textContent = ok ? 'Copied. Now open the form, paste it in the message box and press Submit.' : 'Copy the text below, then paste it into the form.'; if (!ok) $('send-text').select(); $('send-go').focus();
  });
  $('send-back').onclick = () => step(false);
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#send"]'); if (a) { e.preventDefault(); openSend(); } });
  /* the address. A tap on a link to a page goes to its top; the Back button goes back to where the front page was left */
  const page = (h) => VIEWS.findIndex((v) => v.at === h);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"], .fc-tab[aria-current]'); if (e.target.closest('[data-down]')) return $('list').scrollIntoView(); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const h = a.classList.contains('fc-tab') ? '' : a.getAttribute('href').slice(1), k = page(h); if (k < 0) return; e.preventDefault(); if (location.hash.slice(1) !== h) try { history.pushState(null, '', location.pathname + location.search + (h ? '#' + h : '')); } catch {} go(k);
  });
  // a scene is made ready as soon as someone reaches for its door
  for (const k of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(k, (e) => { const a = film && e.target.closest && e.target.closest('a[href^="#"]'), i = a ? page(a.getAttribute('href').slice(1)) : -1; if (i > 0) film.build(i); }, { passive: true });
  function byHash(e) {
    const h = location.hash.slice(1), b = B.find((x) => x.id === h), k = page(h); if (view < 0) show(Math.max(0, k)); if (h === 'send') return openSend(); if (b) return open(b); if (about.open) about.close();
    if (h === 'all') { if (view) go(0); else $('all').scrollIntoView(); } else if (k >= 0 && e) go(k, true);
  }
  addEventListener('hashchange', byHash); byHash(); cap(0);

  /* the pictures: film.js, once the page is up. Without it (no WebGL, or it breaks) every page has its still picture and everything else works */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  const flat = () => { root.classList.remove('sc-film'); hero.classList.remove('is-live', 'is-cut'); say.classList.remove('is-fly', 'is-off'); if (film) film.back(); film = null; show(Math.max(0, view)); };
  async function start() {
    if (!root.classList.contains('sc-film')) return;
    try {
      await load('../practical/vendor/three.min.js'); await load('../community/isle.js?v=3'); await Promise.all([`isles.js?v=${V}`, 'film.js?v=2'].map(load));
      film = await FreshFilm({ v: 2, views: VIEWS, list: L, at: () => view, now: () => now, view: show, lost: flat, cap, front, pic: (b) => `img/${b.id}.webp?v=${V}`, poster: (b) => `posters/${b.id}.webp?v=${V}`, open: (i) => { if (L[i] === YOURS) openSend(); else location.hash = L[i].id; } });
    } catch (e) { console.warn('Showcase:', e); film = null; }
    if (!film) return flat(); window.__film = film; $('isles').addEventListener('isle-lost', flat);
  }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
