// Fresh Showcase. One sky with an island for every build (data.js, ../community/isle.js, isles.js): pick one along the bottom and it flies to the front,
// and the sky and the words become its own. Below it, a wall of posters (posters/, drawn by posters.mjs); #<id> opens a build's own card. #send is the form.
(() => {
  const B = window.FRESH_BUILDS, $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';   // Fresh's general message form
  const V = 1;                                                                                                          // raise when posters or islands change
  const YOURS = { id: 'yours', isle: 'yours', sky: ['#f0b27c', '#306657', '#091a17', '#ffe6a8'], name: 'This one is yours', line: 'An empty island, waiting. Make a game, a site or something weird with AI, and it goes here.' };
  const L = [...B, YOURS], N = L.length, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
      $('hello').hidden = true; $('pick').hidden = false; $('p-name').textContent = b.name; $('p-name').classList.toggle('is-long', b.name.length > 15); $('p-line').textContent = b.line;
      $('p-win').hidden = !b.award; $('p-win').innerHTML = b.award ? `${LAUREL}<span>${esc(b.award)}</span>` : '';
      const o = $('p-open'), h = $('p-how'), mine = b === YOURS; o.href = mine ? '#send' : b.href; o.textContent = mine ? 'Send us your build' : 'Open it'; if (/^https:/.test(b.href || '')) { o.target = '_blank'; o.rel = 'noopener'; } else o.removeAttribute('target');
      h.href = mine ? '../jam/' : '#' + b.id; h.textContent = mine ? 'Join the next Jam' : 'How we made it'; say.classList.remove('is-off');
    };
    clearTimeout(swap); if (still) put(); else { say.classList.add('is-off'); swap = setTimeout(put, 190); }
  }
  const LAUREL = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="m24 13 3.1 6.6 7.2.9-5.3 5 1.4 7.1L24 29.1l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/><path id="lf" d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/><path transform="matrix(-1 0 0 1 48 0)" d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/></svg>'.replace(' id="lf"', '');
  const mod = (n) => ((n % N) + N) % N;
  let mine = false;                   // true once the student has picked: the sky stops turning by itself
  const pick = (i, step) => { mine = true; i = mod(i); if (sky) sky.go(i, step); front(i); };
  dock.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  $('prev').onclick = () => pick(now - 1, -1); $('next').onclick = () => pick(now + 1, 1); $('start').onclick = () => { pick(now); $('p-open').focus({ preventScroll: true }); };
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
  function byHash() { const h = location.hash.slice(1), b = B.find((x) => x.id === h); if (h === 'send') openSend(); else if (b) open(b); else if (about.open) about.close(); }
  addEventListener('hashchange', byHash); byHash();

  /* the sky itself */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  async function start() {
    try { await load('../practical/vendor/three.min.js'); await load('../community/isle.js?v=2'); await load(`isles.js?v=${V}`); } catch { return; }
    const cv = $('isles'), F = window.FreshIsle, st = F && F.stage(cv, { horizon: .13, sun: [.93, .4], shade: 5.5, light: [8, 13, 12], look: L[now].sky }); if (!st) return;
    // where each island stands, by its place in the queue (0 is in front): across the free part of the screen and up it (-1 to 1), and how far away
    const WIDE = [[-1, -.25, -2.3, 15], [0, .02, -.12, 18.5], [1, .74, .3, 31], [2, -.44, .42, 40], [3, .16, .56, 50], [4, .84, .62, 60], [5, -.3, .68, 72], [6, .46, .72, 86]];
    // (on an upright screen the front one is fitted between the words and the row, whatever their height: see room)
    const TALL = [[-1, -.4, -2.3, 15], [0, 0, -.2, 21], [1, .66, .0, 50], [2, -.68, .02, 56], [3, .2, .1, 76], [4, -.3, .12, 92], [5, .84, .13, 104]];
    const v = new THREE.Vector3(), made = new Map(); let tall = false, side = .6, at = now, to = now, rise = still ? 1 : 0, sink = 0, jump = -1, held = null, idle = 0, tickN = 0, ptr = [0, 0], ease = [0, 0];
    const BACK = TALL.map((k) => k[2]); let gap = null;
    function room(tan, dt) {
      if (tickN % 10 === 1 || !gap || !dt) { const r = hero.getBoundingClientRect(), say = [$('hello'), $('pick')].find((x) => !x.hidden).getBoundingClientRect(), g = [(say.bottom - r.top + 8) / r.height, ($('dock').getBoundingClientRect().top - r.top - 6) / r.height]; room.to = g; if (!gap || !dt) gap = g; }
      const k = Math.min(1, dt * 5); gap = [gap[0] + (room.to[0] - gap[0]) * k, gap[1] + (room.to[1] - gap[1]) * k];
      const D = Math.max(21, Math.min(38, 7.4 / (2 * tan * Math.max(.1, gap[1] - gap[0])))); TALL[1][3] = D; TALL[1][2] = 1 - gap[0] - gap[1] + .1 / (tan * D);
      for (let q = 2; q < TALL.length; q++) TALL[q][2] = BACK[q] + Math.min(0, .7 - 2 * gap[0]);
    }
    const depth = () => (tall ? TALL : WIDE).length - 2;
    // islands are built when they come near and thrown away when they are long gone, so only about a dozen exist at once
    function isle(i) { let o = made.get(i); if (!o) { const m = F.make[L[i].isle](), g = new THREE.Group(); g.add(m.group); g.traverse((x) => { x.userData.i = i; x.castShadow = false; }); st.scene.add(g); o = { m, g, i, hop: 0, cast: false }; made.set(i, o); } o.used = tickN; return o; }
    function tidy() { if (made.size < 15) return; const old = [...made.values()].sort((a, b) => a.used - b.used)[0]; if (old.used > tickN - 60) return; st.scene.remove(old.g); old.g.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); }); made.delete(old.i); }
    function place(t, dt) {
      tickN++; const D0 = depth();
      if (dt) {
        ease[0] += (ptr[0] - ease[0]) * dt * 2; ease[1] += (ptr[1] - ease[1]) * dt * 2; idle += dt;
        if (jump >= 0) { sink = Math.min(1, sink + dt / .26); if (sink >= 1) { at = to = jump; jump = -1; sink = 0; rise = .2; } }
        else { rise = Math.min(1, rise + dt / 1.5); if (!held) at += (to - at) * (1 - Math.exp(-dt * 5)); }
      }
      const c = st.camera; c.position.set(ease[0] * .7, 3.4 + ease[1] * .3, 18.5); c.lookAt(ease[0] * .15, .4, 0); c.updateMatrixWorld();
      const K = tall ? TALL : WIDE, tan = Math.tan(c.fov * Math.PI / 360), base = Math.floor(at + .001), want = new Set(); let built = 0; if (tall) room(tan, dt);
      for (let q = -1; q <= D0 + 1; q++) { const i = mod(base + q), d = base + q - at; if (d <= -1 || d >= D0 + .98 || want.has(i)) continue; if (!made.has(i) && dt && d > .6) { if (built) continue; built++; } want.add(i);
        const o = isle(i); o.g.visible = true; let j = 1; while (j < K.length - 1 && K[j][0] < d) j++;
        const A = K[j - 1], B2 = K[j], u = Math.max(0, Math.min(1, (d - A[0]) / (B2[0] - A[0]))), e = u * u * (3 - 2 * u), mix = (k) => A[k] + (B2[k] - A[k]) * (k === 3 ? u : e);
        const D = mix(3), X = mix(1) * side * tan * D * c.aspect, Y = mix(2) * tan * D, up = 1 - Math.pow(1 - Math.max(0, Math.min(1, rise * 1.5 - Math.max(0, Math.min(d, 6)) * .08)), 3), open = up * (1 - sink * sink), end = Math.min(1, Math.max(.001, (D0 + 1 - d) * 1.6));
        o.hop = Math.max(0, o.hop - dt * 1.6);
        v.set(X, Y - (1 - open) * D * .42, -D).applyMatrix4(c.matrixWorld);
        o.g.position.set(v.x, v.y - .6 + Math.sin(t * .7 + i * 1.9) * .1 + Math.sin(o.hop * Math.PI) * .7, v.z); o.g.scale.setScalar((.55 + .45 * open) * end); o.g.rotation.y = .32 - mix(1) * .5 + Math.sin(t * .22 + i) * .12;
        if (d < 1.6 || !dt || (tickN + i) % 3 === 0) o.m.tick(t + i * 3);       // far islands move at a third of the rate: nobody can tell
        const cast = d < .7; if (cast !== o.cast) { o.cast = cast; o.g.traverse((x) => { if (x.isMesh && x.material.isMeshLambertMaterial) x.castShadow = cast; }); }
      }
      made.forEach((o) => { if (!want.has(o.i)) o.g.visible = false; }); if (tickN % 30 === 0) tidy();
    }
    st.size = (w, h) => { tall = w < 761 || h > w; const c = st.camera; c.fov = tall ? Math.min(50, Math.max(28, 2 * Math.atan(3.15 / 21 / (w / h)) * 57.3)) : 31; side = tall ? 1 : .6;
      if (tall) c.setViewOffset(w, h, 0, 0, w, h); else c.setViewOffset(w, h, -w * .2, h * .02, w, h); };
    st.frame = place; st.fit(); hero.classList.add('is-live');
    const turn = (n) => { to = Math.round(to) + n; idle = 0; st.look(L[mod(to)].sky); if (still) { at = to; st.draw(); } };
    sky = { st, go(i, dir) { idle = 0; const cur = mod(Math.round(to)); let d = mod(i - cur + Math.floor(N / 2)) - Math.floor(N / 2); if (dir) d = dir; if (d === 0) { const o = made.get(i); if (o) o.hop = 1; return; } st.look(L[i].sky); if (still) { at = to = i; st.draw(); } else if (d >= -1 && d <= 2) to = Math.round(to) + d; else { jump = i; sink = 0; } }, info: () => ({ made: made.size, calls: st.R.info.render.calls, tris: st.R.info.render.triangles }) };
    // drag the sky to turn it, tap an island to bring it to the front, tap the one in front to open its card
    const ray = new THREE.Raycaster();
    cv.addEventListener('pointerdown', (e) => { if (jump >= 0) return; held = { x: e.clientX, y: e.clientY, at, last: e.clientX, v: 0 }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); if (e.pointerType === 'mouse') ptr = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; if (!held) return; held.v = held.v * .6 + (e.clientX - held.last) * .4; held.last = e.clientX; at = held.at - Math.max(-1.4, Math.min(1.4, (e.clientX - held.x) / Math.min(r.width * .3, 330))); if (still) st.draw(); });
    const drop = (e) => { if (!held) return; const h = held; held = null; idle = 0;
      if (e.type === 'pointerup' && Math.hypot(e.clientX - h.x, e.clientY - h.y) < 8) { at = h.at; const r = cv.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, st.camera); const hit = ray.intersectObjects([...made.values()].filter((o) => o.g.visible).map((o) => o.g), true)[0]; if (!hit) return; const i = hit.object.userData.i; if (i !== now || !mine) pick(i); else if (L[i] === YOURS) openSend(); else location.hash = L[i].id; return; }
      const n = e.type === 'pointercancel' ? Math.round(h.at) : Math.round(at - Math.max(-1, Math.min(1, h.v * .05))); if (n === Math.round(h.at)) { to = n; if (still) { at = to; st.draw(); } return; } mine = true; to = n; st.look(L[mod(n)].sky); front(mod(n)); if (still) { at = to; st.draw(); } };
    cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('isle-lost', () => { hero.classList.remove('is-live'); sky = null; front(now, true); });
    // until someone touches it, the sky turns by itself now and then
    if (!still) { hero.addEventListener('pointerdown', () => { mine = true; }, { passive: true }); setInterval(() => { if (!mine && idle > 6 && !document.querySelector('dialog[open]') && !document.hidden) { turn(1); front(mod(to), true); } }, 500); }
    window.__sky = sky; if (now !== mod(Math.round(to))) sky.go(now);
  }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
