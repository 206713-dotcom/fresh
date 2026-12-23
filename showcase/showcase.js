// Fresh Showcase: the cards (data.js), the sky of islands at the top (../community/isle.js, loaded after the page), and Send us your build.
(() => {
  const B = window.FRESH_BUILDS, $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';   // Fresh's general message form
  const out = (b) => (/^https:/.test(b.href) ? ' target="_blank" rel="noopener"' : '');

  /* the cards */
  const LAUREL = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="m24 13 3.1 6.6 7.2.9-5.3 5 1.4 7.1L24 29.1l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/><g id="lf"><path d="M12 38c-4-1-6-3-7-6 4 0 6 2 7 6ZM7 30c-3-2-4-5-4-8 3 1 5 4 4 8ZM5.500 21c-2-3-2-6 0-9 2 3 2 6 0 9ZM8 13c0-4 1-6 4-8 1 3 0 6-4 8Z"/></g><use href="#lf" transform="matrix(-1 0 0 1 48 0)"/></svg>';
  const card = (b) => `<li class="sc-b is-${b.big || 0}" id="${b.id}"><span class="sc-pic"><img src="img/${b.id}.webp" alt="" width="960" height="600" loading="lazy" decoding="async"></span><div class="sc-words">${b.award && b.big === 2 ? `<p class="sc-award">${LAUREL}<span>${esc(b.award)}</span></p>` : ''}<h3><a href="${esc(b.href)}"${out(b)}>${esc(b.name)}</a></h3><p class="sc-line">${esc(b.line)}</p>${b.big === 2 ? `<a class="fc-btn sc-open" href="${esc(b.href)}">Open it</a>` : ''}<button type="button" class="sc-how" data-how="${b.id}" aria-label="How we made ${esc(b.name)}">How we made it</button></div></li>`;
  const KINDS = ['Everything', ...new Set(['Games', 'Space', 'Labs and tools', 'Study sites'].filter((k) => B.some((b) => b.kind === k)))];
  let kind = 'Everything';
  function draw() {
    $('kinds').innerHTML = KINDS.map((k) => `<button type="button" aria-pressed="${k === kind}">${k}</button>`).join('');
    const L = B.filter((b) => kind === 'Everything' || b.kind === kind);
    $('grid').innerHTML = L.map((b) => card(kind === 'Everything' ? b : { ...b, big: b.big === 2 ? 2 : L.length < 5 ? 1 : 0 })).join('');
  }
  $('kinds').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; kind = b.textContent; draw(); [...$('kinds').children].find((x) => x.textContent === kind).focus(); });
  draw();

  /* how it was made */
  const how = $('how');
  $('grid').addEventListener('click', (e) => { const h = e.target.closest('[data-how]'); if (h) showHow(B.find((b) => b.id === h.dataset.how)); });
  function showHow(b) {
    how.innerHTML = `<button type="button" class="fc-x" data-close aria-label="Close">×</button><h2 id="how-name">${esc(b.name)}</h2><dl><dt>What it is</dt><dd>${esc(b.line)}</dd><dt>How we made it</dt><dd>${esc(b.made)}</dd><dt>Made by</dt><dd>${esc(b.by)}</dd>${b.award ? `<dt>Awards</dt><dd>${esc(b.award)}</dd>` : ''}</dl><a class="fc-btn" href="${esc(b.href)}"${out(b)}>Open it</a>`;
    how.showModal();
  }
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));

  /* Send us your build. Opens at #send, and ?title=&link=&jam=1 fill it in (Build with AI and the Jam link here) */
  const box = $('send-box'), form = $('send-form'), done = $('send-done'), KEY = 'fresh:showcase:send', q = new URLSearchParams(location.search);
  try { const d = JSON.parse(sessionStorage.getItem(KEY) || '{}'); for (const k in d) if (form.elements[k] && k !== 'jam') form.elements[k].value = d[k]; } catch {}
  const given = q.get('link'); if (q.get('title')) form.elements.title.value = q.get('title').slice(0, 60); if (given && /^https?:\/\//.test(given)) form.elements.link.value = given.slice(0, 400); if (q.get('jam')) form.elements.jam.checked = true;
  form.addEventListener('input', () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch {} });
  const step = (s) => { form.hidden = s; done.hidden = !s; };
  const openSend = () => { step(false); if (!box.open) box.showModal(); };
  box.addEventListener('close', () => { if (location.hash === '#send') history.replaceState(null, '', location.pathname); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const v = (k) => form.elements[k].value.trim();
    $('send-text').value = [form.elements.jam.checked ? 'JAM ENTRY' : 'SHOWCASE BUILD', `Name: ${v('title')}`, `Link: ${v('link')}`, `What you do in it: ${v('what')}`, v('ai') && `AI used: ${v('ai')}`, `Show my name as: ${v('by') || 'anonymous'}`].filter(Boolean).join('\n');
    let ok = false; try { await navigator.clipboard.writeText($('send-text').value); ok = true; } catch {}
    $('send-go').href = FORM; step(true); $('send-say').textContent = ok ? 'Copied. Now open the form, paste it in the message box and press Submit.' : 'Copy the text below, then paste it into the form.'; if (!ok) $('send-text').select(); $('send-go').focus();
  });
  $('send-back').onclick = () => step(false);
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#send"]'); if (a) { e.preventDefault(); openSend(); } });
  const byHash = () => { if (location.hash === '#send') openSend(); }; addEventListener('hashchange', byHash); byHash();

  /* the sky */
  const isles = [...B.filter((b) => b.isle), { id: 'yours', isle: 'yours', name: 'Your build', line: 'This island is empty. What would you put on it?', href: '#send', go: 'Send it in' }];
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  async function sky() {
    try { await load('../practical/vendor/three.min.js'); await load('../community/isle.js?v=1'); } catch { return; }
    const cv = $('sky'), hero = cv.parentNode, F = window.FreshIsle, st = F && F.stage(cv, { horizon: .13, sun: [.93, .4], shade: 8, light: [8, 13, 12] }); if (!st) return;
    const N = isles.length, V = new THREE.Vector3();
    // where each island stands, by its place in the queue (0 is in front): across the free part of the screen and up it (-1 to 1), and how far away
    const WIDE = [[-1, -.25, -2.3, 15], [0, -.02, -.2, 18.5], [1, .7, .2, 30], [2, -.42, .34, 38], [3, .2, .5, 47], [4, .82, .56, 56], [5, -.3, .63, 66], [6, .44, .69, 78], [7, .04, .72, 92], [30, .2, .74, 140]];
    const TALL = [[-1, -.4, -2.3, 15], [0, 0, -.16, 21], [1, .68, .05, 48], [2, -.68, .07, 52], [3, .2, .15, 70], [4, -.3, .17, 86], [5, .84, .18, 96], [6, -.86, .18, 104], [30, 0, .22, 130]];
    const all = isles.map((b, i) => { const m = F.make[b.isle](), g = new THREE.Group(); g.add(m.group); g.traverse((o) => { o.userData.i = i; }); st.scene.add(g); return { b, m, g, hop: 0 }; });
    let at = 0, to = 0, held = null, idle = 0, now = -1, tall = false, side = .6, rise = st.still ? 1 : 0, look = [0, 0], ptr = [0, 0];
    const mod = (n) => ((n % N) + N) % N;
    function place(t, dt) {
      if (dt) { rise = Math.min(1, rise + dt / 2.2); if (!held) at += (to - at) * (1 - Math.exp(-dt * 4.2)); look[0] += (ptr[0] - look[0]) * dt * 2; look[1] += (ptr[1] - look[1]) * dt * 2; idle += dt; }
      const c = st.camera; c.position.set(0, 3.4, 18.5); c.lookAt(0, .4, 0); c.updateMatrixWorld();
      const K = tall ? TALL : WIDE, tan = Math.tan(c.fov * Math.PI / 360);
      all.forEach((o, i) => {
        const d = mod(i - at + 1) - 1; let j = 1; while (j < K.length - 1 && K[j][0] < d) j++;
        const A = K[j - 1], B2 = K[j], u = Math.max(0, Math.min(1, (d - A[0]) / (B2[0] - A[0]))), e = u * u * (3 - 2 * u), mix = (k) => A[k] + (B2[k] - A[k]) * (k === 3 ? u : e);
        const D = mix(3), X = mix(1) * side * tan * D * c.aspect, Y = mix(2) * tan * D, open = 1 - Math.pow(1 - Math.max(0, Math.min(1, rise * 1.6 - Math.min(d, 6) * .1)), 3), end = Math.min(1, Math.max(.001, (N - 1 - d) * 2));
        o.hop = Math.max(0, o.hop - dt * 1.6);
        V.set(X, Y - (1 - open) * D * .5, -D).applyMatrix4(c.matrixWorld);
        o.g.position.set(V.x, V.y - .6 + Math.sin(t * .7 + i * 1.9) * .1 + Math.sin(o.hop * Math.PI) * .7, V.z); o.g.scale.setScalar((.5 + .5 * open) * end); o.g.rotation.y = .32 - mix(1) * .5 + Math.sin(t * .22 + i) * .12; o.m.tick(t + i * 3);
      });
      const f = mod(Math.round(held ? at : to)); if (f !== now) { now = f; label(isles[f]); }
    }
    function label(b) { $('now-name').textContent = b.name; $('now-line').textContent = b.line; const a = $('now-go'); a.href = b.href; a.textContent = b.go || 'Open it'; if (/^https:/.test(b.href)) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); } }
    st.size = (w, h) => { tall = w < 761 || h > w; const c = st.camera; c.fov = tall ? Math.min(48, Math.max(28, 2 * Math.atan(3.25 / 21 / (w / h)) * 57.3)) : 32; side = tall ? 1 : .6;
      // the ring stands right of the words, or below them on an upright screen
      if (tall) c.setViewOffset(w, h, 0, 0, w, h); else c.setViewOffset(w, h, -w * .19, 0, w, h); };
    st.frame = place; st.fit(); hero.classList.add('is-live'); $('now').hidden = false; requestAnimationFrame(() => st.fit());
    const go = (n) => { to = Math.round(to) + n; idle = 0; if (st.still) { at = to; st.draw(); } };
    $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
    // drag to turn, tap to choose
    const ray = new THREE.Raycaster();
    cv.addEventListener('pointerdown', (e) => { held = { x: e.clientX, y: e.clientY, at, last: e.clientX, v: 0, id: e.pointerId }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); if (e.pointerType === 'mouse') ptr = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; if (!held) return; held.v = held.v * .6 + (e.clientX - held.last) * .4; held.last = e.clientX; at = held.at - (e.clientX - held.x) / Math.min(r.width * .3, 330); if (st.still) st.draw(); });
    const drop = (e) => { if (!held) return; const h = held; held = null; idle = 0;
      if (e.type === 'pointerup' && Math.hypot(e.clientX - h.x, e.clientY - h.y) < 8) { const r = cv.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, st.camera); at = h.at; const hit = ray.intersectObjects(all.map((o) => o.g), true)[0]; if (hit) { const i = hit.object.userData.i, d = mod(i - Math.round(at) + N / 2) - N / 2; all[i].hop = 1; if (d === 0) { if (isles[i].id === 'yours') openSend(); else showHow(isles[i]); } else to = Math.round(at) + d; } }
      else to = Math.round(at - Math.max(-1.2, Math.min(1.2, h.v * .05)));
      if (st.still) { at = to; st.draw(); } };
    cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('isle-lost', () => hero.classList.remove('is-live'));
    // until someone touches it, the sky turns by itself now and then
    if (!st.still) { let used = false; ['pointerdown', 'click', 'keydown'].forEach((k) => hero.addEventListener(k, () => { used = true; }, { passive: true })); setInterval(() => { if (!used && idle > 6.5) go(1); }, 500); }
    window.__sky = { st, go: (n) => { at = to = n; rise = 1; now = -1; }, all };
  }
  if (document.readyState === 'complete') sky(); else addEventListener('load', sky);
})();
