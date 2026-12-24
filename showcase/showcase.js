// Fresh Showcase. One sky with an island for every build (data.js, ../community/isle.js, isles.js): pick one along the bottom and it flies to the front,
// and the sky and the words become its own. Scrolling goes on through the scenes of film.js. Below them, a wall of posters (posters/, drawn by posters.mjs); #<id> opens a build's own card. #send is the form.
(() => {
  const B = window.FRESH_BUILDS, $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';   // Fresh's general message form
  const V = 1;                                                                                                          // raise when posters or islands change
  const YOURS = { id: 'yours', isle: 'yours', sky: ['#f0b27c', '#306657', '#091a17', '#ffe6a8'], name: 'This one is yours', line: 'An empty island, waiting. Make a game, a site or something weird with AI, and it goes here.' };
  const L = [...B, YOURS], N = L.length, still = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const away = (b) => (/^https:/.test(b.href) ? ' target="_blank" rel="noopener"' : '');
  const night = (b) => `--h:${b.sky[0]};--m:${b.sky[1]};--t:${b.sky[2]}`, clear = () => history.replaceState(null, '', location.pathname + location.search);

  /* the first screen: the words for the island in front, and the row to pick from */
  const hero = $('sky'), dock = $('dock'), say = $('say'); let now = -1, sky = null, swap = 0;
  $('count').textContent = B.length;
  dock.innerHTML = L.map((b, i) => `<li><button type="button" data-i="${i}" title="${esc(b.name)}" aria-label="${esc(b.name)}"><img src="posters/s-${b.id}.webp?v=${V}" alt="" width="72" height="72"${i > 14 ? ' loading="lazy"' : ''} decoding="async"></button></li>`).join('');
  const dots = [...dock.querySelectorAll('button')];
  function front(i, quiet) {          // the island in front is number i
    dots.forEach((d, n) => d.toggleAttribute('data-on', n === i)); const b = L[i];
    const d = dots[i].parentNode, x = d.offsetLeft - (dock.clientWidth - d.offsetWidth) / 2; dock.scrollTo({ left: x, behavior: still || now < 0 ? 'auto' : 'smooth' });
    if (!sky) $('still').style.cssText = `${night(b)};--p:url("posters/${b.id}.webp?v=${V}")`; now = i; if (quiet) return;
    dots.forEach((x2, n) => (n === i ? x2.setAttribute('aria-current', 'true') : x2.removeAttribute('aria-current')));
    const put = () => {
      only('pick'); $('p-name').textContent = b.name; $('p-name').classList.toggle('is-long', b.name.length > 15); $('p-line').textContent = b.line;
      $('p-win').hidden = !b.award; $('p-win').innerHTML = b.award ? `${LAUREL}<span>${esc(b.award)}</span>` : '';
      const o = $('p-open'), h = $('p-how'), mine = b === YOURS; o.href = mine ? '#send' : b.href; o.textContent = mine ? 'Send us your build' : 'Open it'; if (/^https:/.test(b.href || '')) { o.target = '_blank'; o.rel = 'noopener'; } else o.removeAttribute('target');
      h.href = mine ? '../jam/' : '#' + b.id; h.textContent = mine ? 'Join the next Jam' : 'How we made it'; say.classList.remove('is-off');
    };
    clearTimeout(swap); if (still) put(); else { say.classList.add('is-off'); swap = setTimeout(put, 190); }
  }
  const LAUREL = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="m24 13 3.1 6.6 7.2.9-5.3 5 1.4 7.1L24 29.1l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/><path id="lf" d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/><path transform="matrix(-1 0 0 1 48 0)" d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/></svg>'.replace(' id="lf"', '');
  const mod = (n) => ((n % N) + N) % N;
  const pick = (i, step) => { i = mod(i); if (sky && sky.act && sky.act()) sky.turn(step); else if (sky) sky.go(i, step); else front(i); };
  const only = (id) => { for (const x of say.children) x.hidden = x.id !== id; };
  const hello = (i = Math.max(0, now), first) => { clearTimeout(swap); if (first || !$('hello').hidden) only('hello'); else { say.classList.add('is-off'); swap = setTimeout(() => { only('hello'); say.classList.remove('is-off'); }, 190); } front(i, true); };       // back at the top
  const act = (w) => { clearTimeout(swap); $('act-h').innerHTML = w.h; $('act-p').textContent = w.p; $('act-row').innerHTML = w.row; only('act'); };                                    // a scene's own words
  $('p-prev').onclick = () => pick(now - 1, -1); $('p-next').onclick = () => pick(now + 1, 1);
  dock.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  $('prev').onclick = () => pick(now - 1, -1); $('next').onclick = () => pick(now + 1, 1); $('start').onclick = () => { if (root.classList.contains('sc-film')) scrollTo({ top: hero.parentNode.offsetTop + innerHeight * .55, behavior: 'smooth' }), setTimeout(() => $('p-open').focus({ preventScroll: true }), 900); else { pick(now); $('p-open').focus({ preventScroll: true }); } };
  addEventListener('keydown', (e) => { if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || hero.getBoundingClientRect().bottom < innerHeight * .5) return; e.preventDefault(); const d = e.key === 'ArrowLeft' ? -1 : 1; pick(now + d, d); });
  front(0, true);
  // Freshly, the Game and GIS Points stand above the row while it is on the screen
  new IntersectionObserver((e) => document.body.classList.toggle('sc-lift', e[0].isIntersecting)).observe(dock);

  /* the wall */
  const KINDS = ['All', ...['Games', 'Space', 'Labs and tools', 'Study sites'].filter((k) => B.some((b) => b.kind === k))]; let kind = 'All';
  $('wall').innerHTML = L.map((b) => `<li class="sc-t${b.big === 2 ? ' is-big' : ''}${b === YOURS ? ' is-yours' : ''}" data-id="${b.id}" style="${night(b)}"><a href="#${b === YOURS ? 'send' : b.id}"><img src="posters/${b.id}.webp?v=${V}" alt="" width="640" height="800" loading="lazy" decoding="async"><span class="sc-w">${b.award ? `<span class="sc-win">${LAUREL}<span>NASA Space Apps: Best Global Connection, Kuala Lumpur</span></span>` : ''}<b>${esc(b.name)}</b><span class="sc-l">${esc(b === YOURS ? 'Made something with AI? Send it in.' : b.line)}</span></span></a></li>`).join('');
  const tiles = [...$('wall').children], text = (b) => `${b.name} ${b.line} ${b.kind} ${b.by} ${b.words || ''}`.toLowerCase();
  function show() {
    const q = $('find').value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    $('kinds').innerHTML = KINDS.map((k) => `<button type="button" aria-pressed="${k === kind}">${k}</button>`).join('');
    tiles.forEach((t, i) => { const b = L[i], on = b === YOURS ? !q.length : (kind === 'All' || b.kind === kind) && q.every((w) => text(b).includes(w)); t.hidden = !on; if (on && b !== YOURS) n++; });
    $('wall').classList.toggle('is-few', n < B.length); $('none').hidden = n > 0; $('none').textContent = n ? '' : 'Nothing with that name yet. Maybe you’ll be the one to build it.';
  }
  $('kinds').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; kind = b.textContent; show(); [...$('kinds').children].find((x) => x.textContent === kind).focus({ preventScroll: true }); $('all-title').scrollIntoView({ block: 'start' }); });
  $('find').addEventListener('input', () => { if ($('find').value && kind !== 'All') kind = 'All'; show(); }); show();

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
  box.addEventListener('close', () => { if (location.hash === '#send') history.replaceState(null, '', location.pathname); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const v = (k) => form.elements[k].value.trim();
    $('send-text').value = [form.elements.jam.checked ? 'JAM ENTRY' : 'SHOWCASE BUILD', `Name: ${v('title')}`, `Link: ${v('link')}`, `What you do in it: ${v('what')}`, v('ai') && `AI used: ${v('ai')}`, `Show my name as: ${v('by') || 'anonymous'}`].filter(Boolean).join('\n');
    let ok = false; try { await navigator.clipboard.writeText($('send-text').value); ok = true; } catch {}
    $('send-go').href = FORM; step(true); $('send-say').textContent = ok ? 'Copied. Now open the form, paste it in the message box and press Submit.' : 'Copy the text below, then paste it into the form.'; if (!ok) $('send-text').select(); $('send-go').focus();
  });
  $('send-back').onclick = () => step(false);
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#send"]'); if (a) { e.preventDefault(); openSend(); } });
  // to the wall at once, not through the whole film on the way
  document.addEventListener('click', (e) => { if (e.target.closest('a[href="#all"]')) { root.style.scrollBehavior = 'auto'; setTimeout(() => { root.style.scrollBehavior = ''; }, 100); } });
  function byHash() { const h = location.hash.slice(1), b = B.find((x) => x.id === h); if (h === 'send') openSend(); else if (b) open(b); else if (about.open) about.close(); }
  addEventListener('hashchange', byHash); byHash();

  /* the sky itself: sky.js, once the page is up. Without it (no WebGL, or it breaks) the front build's poster stands there and everything else works */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  const flat = () => { root.classList.remove('sc-film'); hero.classList.remove('is-live', 'is-act', 'is-pale', 'is-cut'); document.body.classList.remove('sc-act', 'sc-pale', 'sc-full'); say.classList.remove('is-fly'); if (sky) sky.st.frame = sky.st.size = null; sky = null; if ($('hello').hidden && $('pick').hidden) hello(); front(Math.max(0, now), !$('hello').hidden); };
  async function start() {
    try {
      await load('../practical/vendor/three.min.js'); await load('../community/isle.js?v=3'); await Promise.all([`isles.js?v=${V}`, 'blocks.js?v=2', 'sky.js?v=2', 'film.js?v=1'].map(load));
      const give = { v: 1, list: L, now: () => [now, $('hello').hidden], front, hello, act, pic: (b) => `img/${b.id}.webp?v=${V}`, poster: (b) => `posters/${b.id}.webp?v=${V}`, busy: () => document.hidden || !!document.querySelector('dialog[open]'), open: (i) => { if (L[i] === YOURS) openSend(); else location.hash = L[i].id; } };
      sky = await FreshSky(give); if (sky && sky.film) sky = await FreshFilm(sky, give);
    } catch (e) { console.warn('Showcase sky:', e); return flat(); }
    if (!sky) return flat(); window.__sky = sky; $('isles').addEventListener('isle-lost', flat);
  }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
