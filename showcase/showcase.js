// Fresh Showcase: one question on a screen, its answers in one list, one picture beside them, and Back. Each screen is a step with an address, and `up` is the
// step before it:
//   (nothing)  three doors: Play, Study or Make
//   #play      the games, labs and worlds                #study     which subject?, then #maths, #science, ... the sites in that group
//   #<id>      one build: its island, one button that opens it, and how it was made underneath
//   #make      learn how, send yours in, or join the Jam            #all   every build in one list, with a finder            #send   the form
// Play is peach, Study is green and Make is lime, on the front page's doors and on every step behind them.
// The picture of a step is one of SCENES, run by film.js. Without WebGL, or with reduced motion or low graphics mode, it is a still one.
(() => {
  const B = window.FRESH_BUILDS, $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';   // Fresh's general message form
  const V = 3;                                                                                                          // raise when a picture or an island changes
  const YOURS = { id: 'yours', isle: 'yours', sky: ['#f0b27c', '#306657', '#091a17', '#ffe6a8'], name: 'Yours', line: 'An empty island, waiting for you.' };
  const L = [...B, YOURS], root = document.documentElement, study = (b) => b.kind === 'Study sites', play = (b) => !study(b);

  /* the pictures of the steps. ground: the colours they stand on, from below up. light: dark words on a pale ground */
  const SCENES = [
    { id: 'front', ground: ['#14392f', '#0b1d1a'] },
    { id: 'float', ground: ['#f2ae74', '#fcd9ae'], light: true },
    { id: 'spine', ground: ['#1c4a3c', '#2c6a54'] },
    { id: 'sky', ground: ['#12352f', '#0b1d1a'] },
    { id: 'dust', ground: ['#071310', '#0f2f27'] },
    { id: 'hand', ground: ['#d3e092', '#f1f7cd'], light: true },
    { id: 'plain', ground: ['#0f2a24', '#0f2a24'] },
  ];
  // the groups of study sites. A site says in data.js which one it is in (`group`); the ones in `first` come first
  const GROUPS = [
    { id: 'maths', name: 'Maths', line: 'School, competitions and beyond', pic: 'elements', first: ['elements', 'vertex'] },
    { id: 'science', name: 'Science', line: 'Physics, Chemistry, Biology, Computing', pic: 'quilio', first: ['twistor'] },
    { id: 'languages', name: 'Languages', line: 'English, Chinese, IELTS, SAT', pic: 'xinyu', first: ['english', 'literature'] },
    { id: 'humanities', name: 'Humanities', line: 'History, Geography, Business and more', pic: 'history', first: ['history', 'geography', 'economics', 'business'] },
    { id: 'arts', name: 'Arts and sport', line: 'Design, Music, Drama, PE', pic: 'drama', first: ['blueprint', 'graphics', 'score-room'] },
  ];
  const DUST = ['since-1958', 'celestial-atlas', 'practical'];          // these stand as a hologram of dust, the others as an island of blocks

  /* every step. pick: its answers, each { href, name, line, pic }. show: which panels the spine carries */
  const STEPS = new Map(), step = (at, scene, o) => STEPS.set(at, { at, scene, ...o }), rank = (g, b) => (g.first.indexOf(b.id) + 1 || 99);
  const tile = (b) => ({ href: '#' + b.id, name: b.teaches || b.name, line: b.is || (b.teaches !== b.name ? b.name : ''), pic: b.id, build: b });
  const at = (id) => B.find((b) => b.id === id), door = (href, name, line, pic) => ({ href, name, line, pic }), sites = new Map(GROUPS.map((g) => [g.id, B.filter((b) => b.group === g.id).sort((a, b) => rank(g, a) - rank(g, b))]));
  step('', 'front', { pick: [door('#play', 'Play', 'Games, 3D labs and space', 'play'), door('#study', 'Study', 'A site for every subject', 'study'), door('#make', 'Make', 'Build your own with AI', 'make')] });
  step('play', 'float', { up: '', name: 'Play', h: 'Pick a <em>game.</em>', pick: B.filter(play).map(tile) });
  step('study', 'spine', { up: '', name: 'Study', h: 'Pick a <em>subject.</em>', pick: GROUPS.map((g) => door('#' + g.id, g.name, g.line, g.pic)), show: GROUPS.map((g) => g.id) });
  for (const g of GROUPS) step(g.id, 'spine', { up: 'study', name: g.name, h: `${g.name}.`, pick: sites.get(g.id).map(tile), show: sites.get(g.id).map((b) => b.id) });
  B.forEach((b, i) => step(b.id, DUST.includes(b.id) ? 'dust' : 'sky', { up: b.group || 'play', name: b.name, build: i }));
  step('make', 'hand', { up: '', name: 'Make', h: 'Your <em>turn.</em>', p: 'Make something with AI and it gets an island here too.', pick: [door('../build-with-ai/', 'Show me how', 'Never coded? Start here', 'pyquest'), door('#send', 'Send mine in', 'You’ve already made something', 'yours'), door('../jam/', 'Join the Jam', 'Build something in a weekend', 'world')] });
  step('all', 'plain', { up: '', name: 'Everything', h: `All ${B.length} <em>builds.</em>` });

  const LEAVES = 'd="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.5 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"', LAUREL = `<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="m24 13 3.1 6.6 7.2.9-5.3 5 1.4 7.1L24 29.1l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/><path ${LEAVES}/><path transform="matrix(-1 0 0 1 48 0)" ${LEAVES}/></svg>`;
  const out = (href) => (/^https:/.test(href) ? ' target="_blank" rel="noopener"' : ''), night = (b) => `--h:${b.sky[0]};--m:${b.sky[1]};--t:${b.sky[2]}`;
  const words = (c) => `<span><b>${esc(c.name)}</b>${c.line ? `<small>${esc(c.line)}</small>` : ''}</span>`;
  const li = (c, i = 0) => `<li class="sc-row" style="--i:${i}"${c.build ? ` data-id="${c.build.id}"` : ''}><a href="${esc(c.href)}"${out(c.href)}><img src="posters/c-${c.pic}.webp?v=${V}" alt="" width="200" height="200" decoding="async">${words(c)}</a></li>`;
  const big = (c) => `<li class="sc-door is-${c.pic}"><a href="${c.href}"><img src="img/h-${c.pic}.webp?v=${V}" alt="" width="600" height="900" decoding="async">${words(c)}</a></li>`;

  /* the bar on this page: Back on the left, everything else behind one Menu */
  const bar = document.querySelector('.fc-bar .fc-wrap'), tabs = [...bar.querySelectorAll('.fc-tab')], back = document.createElement('a'), menu = document.createElement('details');
  back.className = 'sc-back'; back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back'; menu.className = 'sc-menu'; menu.innerHTML = `<summary>Menu</summary><div><a href="#">Start again</a><a href="#all">Everything we’ve made</a><a href="#send">Send us your build</a></div>`;
  for (const t of tabs) if (!t.hasAttribute('aria-current')) { t.className = ''; const long = t.querySelector('.fc-long'); if (long) t.textContent = long.textContent; menu.lastChild.append(t); } else t.remove(); bar.querySelector('.fc-home').after(back); bar.append(menu);
  const shut = () => { menu.open = false; }; document.addEventListener('pointerdown', (e) => { if (!menu.contains(e.target)) shut(); }); menu.addEventListener('click', (e) => { if (e.target.closest('a')) shut(); }); menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') { shut(); menu.firstChild.focus(); } });

  try { history.scrollRestoration = 'manual'; } catch {}          // a step goes back to its own place
  /* puts step `next` on the page. With the film running this happens while the screen has only its colour, or at once where the picture stays the same */
  const hero = $('sky'), say = $('say'), home = document.title, left = {}; let now = null, next = null, was = null, film = null, how = '';
  const from = () => { try { return history.state && history.state.from; } catch { return undefined; } }, parent = (s) => { const f = from(); return s.build !== undefined && (f === 'all' || f === '') ? f : s.up; };
  function show() {
    const s = next, k = SCENES.find((v) => v.id === s.scene), first = !now, same = !first && now.scene === s.scene, b = s.build === undefined ? null : B[s.build], body = document.body; was = now; now = s;
    body.dataset.step = s.at; body.dataset.kind = b ? 'build' : s.at === '' ? 'front' : s.at === 'all' ? 'all' : 'ask'; body.classList.toggle('sc-pale', !!k.light); hero.classList.toggle('is-pale', !!k.light);
    $('title').hidden = $('question').hidden = s.at !== ''; $('ask').hidden = s.at === ''; $('line').hidden = !(b || s.p); $('win').hidden = !(b && b.award); $('open').hidden = $('more').hidden = $('how').hidden = !b; $('choose').hidden = !s.pick; $('every').hidden = s.at !== 'all';
    $('ask').innerHTML = b ? esc(b.name) : s.h || ''; $('ask').classList.toggle('is-long', !!b && b.name.length > 15); $('line').textContent = b ? b.line : s.p || '';
    if (b) {
      $('win').innerHTML = b.award ? `${LAUREL}<span>${esc(b.award)}</span>` : ''; for (const a of [$('open'), $('shot')]) { a.href = b.href; if (out(b.href)) { a.target = '_blank'; a.rel = 'noopener'; } else a.removeAttribute('target'); }
      $('made').textContent = b.made; $('by').textContent = `Made by ${b.by.replace(/^The /, 'the ')}`; $('shot').hidden = b.shot === false; if (b.shot !== false) $('shot').firstElementChild.src = `img/${b.id}.webp?v=1`; $('how').style.cssText = night(b);
    }
    if (s.pick) { $('picks').innerHTML = s.pick.map(s.at ? li : big).join(''); $('picks').className = s.at ? `sc-rows${s.pick.length < 4 ? ' is-few' : ''}` : 'sc-doors'; $('picks').style.setProperty('--n', s.pick.length); }
    hero.style.cssText = b ? `${night(b)};--w:${b.sky[2]};--p:url("posters/${b.id}.webp?v=1")` : `--p:url("img/p-${s.scene}.webp?v=${V}");--pt:url("img/p-${s.scene}-tall.webp?v=${V}");--w:${k.ground[0]};--h:${k.ground[0]};--m:${k.ground[0]};--t:${k.ground[1]}`;
    const up = parent(s); back.hidden = up === undefined; if (up !== undefined) { back.href = '#' + up; back.setAttribute('aria-label', up ? `Back to ${STEPS.get(up).name}` : 'Back to the start'); }
    document.title = s.name ? `${s.name} | ${home}` : home; scrollTo({ top: how === 'back' && left[s.at] || 0, behavior: 'instant' }); how = '';
    if (same) { say.classList.remove('is-new'); void say.offsetWidth; say.classList.add('is-new'); } if (!first && s.at) $('ask').focus({ preventScroll: true });
  }
  const hash = (s) => location.pathname + location.search + (s ? '#' + s : '');
  function go(s, way, from) { shut(); if (now) left[now.at] = scrollY; how = way || ''; const last = next; next = STEPS.get(s); if (next === now && next === last) { scrollTo({ top: 0 }); return; } if (film) film.open(SCENES.findIndex((v) => v.id === next.scene), { back: way === 'back', from }); else show(); }
  function push(s, way, from) { if (s !== now.at) try { history.pushState({ from: now.at }, '', hash(s)); } catch {} go(s, way, from); }
  $('more').onclick = () => $('how').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  // Back: the browser's own way back where it leads to the same place, so that the two never disagree
  back.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); const up = parent(now), was = now; if (from() !== up) return push(up, 'back'); history.back(); setTimeout(() => { if (next === was) push(up, 'back'); }, 400); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return; const h = a.getAttribute('href').slice(1);
    if (h === 'send') { e.preventDefault(); openSend(); } else if (STEPS.has(h)) { e.preventDefault(); push(h, '', a); }
  });
  function byHash(e) { const h = location.hash.slice(1), s = STEPS.has(h) ? h : ''; if (h === 'send') { if (!now) { next = STEPS.get(q.get('title') || q.get('link') || q.get('jam') ? 'make' : ''); show(); } return openSend(); } if (!now) { next = STEPS.get(s); show(); } else if (e && s !== next.at) go(s, 'back'); }

  /* the picture of a step is got ready as soon as someone reaches for the way there */
  for (const k of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(k, (e) => { const a = film && e.target.closest && e.target.closest('a[href^="#"]'), s = a && STEPS.get(a.getAttribute('href').slice(1)); if (s) film.build(SCENES.findIndex((v) => v.id === s.scene)); }, { passive: true });
  // and the answer that is pointed at (or reached with the keyboard) is shown in the picture
  const point = (e) => { if (film) { const a = e.type !== 'pointerleave' && e.type !== 'focusout' && e.target.closest('a'); film.hint(a ? a.getAttribute('href').replace(/^#/, '') : null); } };
  for (const k of ['pointerover', 'pointerleave', 'focusin', 'focusout']) $('choose').addEventListener(k, (e) => { if (e.pointerType !== 'touch') point(e); }, { passive: true });
  // Freshly and GIS Points wait until the first screen of a step has been read: they come when the page is scrolled down
  new IntersectionObserver((e) => document.body.classList.toggle('sc-top', e[e.length - 1].intersectionRatio > .55), { threshold: [0, .55, 1] }).observe(hero);

  /* every build, in the same groups as the steps */
  $('list').innerHTML = [{ name: 'Play', of: B.filter(play) }, ...GROUPS.map((g) => ({ name: g.name, of: sites.get(g.id) }))].map((g) => `<h3>${esc(g.name)}</h3><ul class="sc-rows">${g.of.map((b) => li(tile(b))).join('')}</ul>`).join('').replace(/decoding="async"/g, 'loading="lazy" decoding="async"');
  const text = (b) => `${b.name} ${b.teaches || ''} ${b.is || ''} ${b.line} ${b.kind} ${b.group || ''} ${b.by} ${b.words || ''}`.toLowerCase();
  $('find').addEventListener('input', () => {
    const w = $('find').value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    for (const ul of $('list').querySelectorAll('ul')) { let some = 0; for (const t of ul.children) { t.hidden = !w.every((x) => text(at(t.dataset.id)).includes(x)); some += !t.hidden; } ul.hidden = ul.previousElementSibling.hidden = !some; n += some; }
    $('none').hidden = n > 0; $('none').textContent = n ? '' : 'Nothing with that name yet. Maybe you’ll be the one to build it.';
  });

  /* Send us your build. Opens at #send, and ?title=&link=&jam=1 fill it in (Build with AI and the Jam link here) */
  const box = $('send-box'), form = $('send-form'), done = $('send-done'), KEY = 'fresh:showcase:send', q = new URLSearchParams(location.search);
  try { const d = JSON.parse(sessionStorage.getItem(KEY) || '{}'); for (const k in d) if (form.elements[k] && k !== 'jam') form.elements[k].value = d[k]; } catch {}
  const given = q.get('link'); if (q.get('title')) form.elements.title.value = q.get('title').slice(0, 60); if (given && /^https?:\/\//.test(given)) form.elements.link.value = given.slice(0, 400); if (q.get('jam')) form.elements.jam.checked = true;
  form.addEventListener('input', () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch {} });
  const half = (s) => { form.hidden = s; done.hidden = !s; };
  function openSend() { half(false); if (!box.open) box.showModal(); }
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-close]')) box.close(); });
  box.addEventListener('close', () => { if (location.hash === '#send') try { history.replaceState(null, '', location.pathname + (now.at ? '#' + now.at : '')); } catch {} });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const v = (k) => form.elements[k].value.trim();
    $('send-text').value = [form.elements.jam.checked ? 'JAM ENTRY' : 'SHOWCASE BUILD', `Name: ${v('title')}`, `Link: ${v('link')}`, `What you do in it: ${v('what')}`, v('ai') && `AI used: ${v('ai')}`, `Show my name as: ${v('by') || 'anonymous'}`].filter(Boolean).join('\n');
    let ok = false; try { await navigator.clipboard.writeText($('send-text').value); ok = true; } catch {}
    $('send-go').href = FORM; half(true); $('send-say').textContent = ok ? 'Copied. Now open the form, paste it in the message box and press Submit.' : 'Copy the text below, then paste it into the form.'; if (!ok) $('send-text').select(); $('send-go').focus();
  });
  $('send-back').onclick = () => half(false);
  addEventListener('hashchange', byHash); byHash();

  /* the pictures: film.js, once the page is up. Without it (no WebGL, or it breaks) every step has its still picture and everything else works */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  const flat = () => { root.classList.remove('sc-film'); hero.classList.remove('is-live', 'is-cut'); if (film) film.stop(); film = null; if (next !== now) show(); };
  async function start() {
    if (!root.classList.contains('sc-film')) return;
    try {
      await load('../practical/vendor/three.min.js'); await load('../community/isle.js?v=4'); await Promise.all([`isles.js?v=${V}`, 'film.js?v=5'].map(load));
      film = await FreshFilm({
        v: 4, scenes: SCENES, groups: GROUPS, list: L, view: show, lost: flat, at: () => SCENES.findIndex((v) => v.id === next.scene), pic: (b) => `img/${b.id}.webp?v=1`, ground: (old) => { const s = old ? now : next, b = s.build === undefined ? null : B[s.build]; return b && s.scene === 'sky' ? [b.sky[1], b.sky[2]] : SCENES.find((v) => v.id === s.scene).ground; }, door: () => was && [...document.querySelectorAll('#choose a')].find((a) => a.getAttribute('href') === '#' + was.at),
        step: () => next, go: (h) => { push(h); return -1; }, open: (i) => { if (L[i]) push(L[i] === YOURS ? 'make' : L[i].id); },
        // for film.js to show one moment of a scene: the first step that has it
        pose: (id) => { if (next.scene !== id) next = [...STEPS.values()].find((s) => s.scene === id); if (now !== next) show(); },
      });
    } catch (e) { console.warn('Showcase:', e); film = null; }
    if (!film) return flat(); window.__film = film; $('isles').addEventListener('isle-lost', flat);
  }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
