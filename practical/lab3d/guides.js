/* Fresh Practical: runs the guides, the "find it" search and the screen around the room.
   The guides themselves are in each lab's guides.js.
   A guide is a list of steps. list: things to fetch (the marker leads you to each one in turn).
   h: [hold, click, choose] says exactly what to do (or a function giving that, when it changes as you go).
      hold: an id, or '' for empty hands. click: an id, 'bench', or at('the tube with ...', which one).
      choose: the words on the menu button. The right button is marked in the menu. A fourth part says what the click is for.
   s: why, or what to watch for. ok(): is the step done? quiz: a question with its answers.
   f: what to point the marker at, only for steps without h. */
(function () {
  'use strict';
  const K = window.KIT, C = window.CHEM, L = window.LAB, W = window.WORLD, D = document, $ = s => D.querySelector(s);
  const esc = K.esc, fm = K.fm;
  if (!L) return;

  /* ---------------- looking at the room ---------------- */
  const amt = (v, k) => v.m[k] || 0, conc = C.conc;
  const ves = p => L.items.find(i => i.ves && p(i.v, i));
  let from = null;       // the newest note when this step began
  const did = re => { for (const n of L.notes) { if (n === from) return false; if (re.test(n.a + ' | ' + n.see)) return true; } return false; };
  const bun = () => L.items.find(i => i.kind === 'bunsen' && i.placed && L.lit(i));
  const V = W.V;
  // a good place to work: next to your burner or rack, or the nearest bench with a gas tap
  function spot() {
    const full = L.items.filter(i => i.placed && !i.parent && i.kind !== 'delivery').map(i => { const p = L.wpos(i); return [p.x, p.z, Math.max(i.r, i.dz)]; }), h = L.held(), R = h ? Math.max(h.r, h.dz) : 1;
    const clear = (x, z) => !full.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + R + 0.3) && ![-9, 3, 13].some(t => Math.abs(z - t) < 0.8 + R && W.BENCH.some(b => Math.abs(b.x - x) < 0.8 + R)), behind = (x, z) => full.some(q => Math.abs(q[1] - z) < q[2] + R && (q[0] - x) * (W.me.x - x) > 0), near = (list, a, c) => { let best = null, d = 1e9; list.forEach(([x, z]) => { const q = Math.hypot(x - a, z - c) + (clear(x, z) ? 0 : 60) + (behind(x, z) ? 12 : 0); if (q < d) { d = q; best = V(x, W.TOP, z); } }); return { p: best, h: 0.2 }; };
    const mine = L.items.find(i => i.placed && !i.parent && ['bunsen', 'rack', 'burette', 'tripod'].includes(i.kind)); if (mine) { const p = L.wpos(mine), b = W.BENCH.find(q => Math.abs(q.x - p.x) < 7), s = W.me.x < p.x ? -1 : 1; if (b) { const o = []; for (let z = -13; z <= 14; z += 1.5) [3.6, 1.6, -1.6, -3.6].forEach(x => o.push([b.x + x * s, z])); return near(o, p.x + 1.5 * s, p.z + (p.z > 6 ? -4.4 : 4.4)); } }
    const o = []; W.BENCH.forEach(b => [-6.5, 6, 9.8].forEach(z => [-3.7, 3.7].forEach(x => o.push([b.x + x, z])))); return near(o, W.me.x, W.me.z);
  }
  const put = (...ids) => () => { const m = ids.find(i => !L.out(i)); if (!m) return null; const w = L.whereIs(m); return w && w.tray != null ? spot() : w; };
  const placed = (...ids) => () => ids.every(i => L.out(i));
  const PUT = 'Choose it in your tray, then click the bench top.';
  const where = d => (d.type === 'chem' ? (typeof d.bay === 'string' ? (d.bay === 'X' ? "On the teacher's desk, at the front" : 'In the fume cupboards, front right') : `${window.ROOM_IS.store}, left wall: ${K.BAYS[d.bay]}`) : `${d.bay == null ? '' : `Apparatus wall, at the back: ${K.ABAYS[d.bay]}`}`);
  L.where = where;

  // one particular thing in the room: at('the tube with zinc sulfate', (v, i) => ...)
  const at = (n, p) => ({ n, get: () => L.items.find(i => p(i.v || C.empty(), i)) || null });
  const blank = (v, i) => i.placed && v.vol < 0.02 && !C.solidsIn(v).length, TUBE = at('an empty test tube', (v, i) => i.id === 'tube' && blank(v, i)), BTUBE = at('an empty boiling tube', (v, i) => i.id === 'btube' && blank(v, i));
  const has = (n, k, min) => at(n, (v, i) => i.ves && [].concat(k).reduce((a, q) => a + amt(v, q), 0) > (min || 0.01));
  const FEW = 'A few drops', CM = 'About 1 cm depth', THIRD = 'Fill about a third';
  // steps used again and again
  const setBunsen = [
    { t: 'Put the Bunsen burner on a bench', s: 'It joins itself to the nearest gas tap.', h: ['bunsen', 'bench'], ok: () => L.items.some(i => i.kind === 'bunsen' && i.placed && i.hose) },
    { t: 'Light the burner', s: 'Always light it with the air hole closed. This gives the yellow safety flame.', h: ['', 'bunsen', 'Light it (air hole closed)'], ok: () => !!bun() },
    { t: 'Open the air hole', s: 'This gives the hot blue flame you need.', h: ['', 'bunsen', 'Open the air hole (blue flame)'], ok: () => { const b = bun(); return b && b.mode === 'blue'; } }];
  const rackUp = (n, id) => [{ t: 'Put the test tube rack on a bench', h: ['rack', 'bench'], ok: placed('rack') }, { t: n > 1 ? `Stand ${n === 2 ? 'both' : `all ${n}`} tubes in the rack` : 'Stand the tube in the rack', h: () => { const t = L.items.find(i => (id ? id.includes(i.id) : i.id === 'tube') && !(i.parent && i.parent.kind === 'rack')); return [t ? t.id : id ? id[0] : 'tube', 'rack']; }, ok: () => L.items.filter(i => (id ? id.includes(i.id) : i.id === 'tube') && i.parent && i.parent.kind === 'rack').length >= n }];
  const out = (t, ...ids) => ({ t, h: () => { const m = ids.find(i => !L.out(i)); return m ? [m, 'bench'] : null; }, ok: placed(...ids) });
  const inOne = (v, ...ks) => ks.every(k => amt(v, k) > 1e-4);

  const G = []; let GROUPS = [], first = '', home = ['', []];
  const guide = (group, id, t, d, list, steps, end) => G.push({ group, id, t, d, steps: [{ t: 'Collect your equipment', list }].concat(steps), end });


  /* ---------------- running a guide ---------------- */
  const card = $('#guide'); let g = null, n = 0, sub = '', wrong = new Set(), stepped = 0, stay = -1, looking = null;
  const parse = s => { const [id, k] = s.split('*'); return { d: K.by[id], n: +(k || 1) }; };
  const haveIt = q => (q.d.id === 'goggles' ? !!L.goggles : L.all(q.d.id).length >= q.n);
  function start(id) { g = G.find(x => x.id === id); if (!g) return; n = 0; stay = -1; looking = null; wrong = new Set(); from = L.notes[0] || null; L.titres = []; L.samples = []; L.counts = []; if (L.drawRuns) { L.runs = []; L.drawRuns(); } L.flameLast = null; const b = $('#book'); if (b.open) b.close(); W.board(g.t, g.steps.slice(0, 5).map((s, i) => `${i + 1}. ${s.t}`)); card.classList.remove('min'); draw(); history.replaceState(null, '', '#' + id); }
  function stop() { g = null; card.hidden = true; L.find(null); history.replaceState(null, '', location.pathname + location.search); W.board(home[0], home[1]); }
  function go(k) { n = Math.max(0, k); wrong = new Set(); from = L.notes[0] || null; stepped = performance.now(); draw(); }
  // the step in three short lines: what to hold, what to click, what to choose
  const Click = W.coarse ? 'Tap' : 'Click', plan = s => { let h = null; try { h = s && (typeof s.h === 'function' ? s.h() : s.h); } catch (e) { console.error(e); } return h || null; };
  const goal = c => (!c || c === 'bench' ? null : typeof c === 'string' ? L.items.find(i => i.id === c && i.placed) || null : c.get()), called = c => (typeof c === 'string' ? (K.by[c].type === 'chem' ? K.by[c].n : 'the ' + K.by[c].n.replace(/ \(.*/, '').replace(/^[A-Z](?=[a-z])(?!unsen)/, m => m.toLowerCase())) : c.n);
  function how(h) {
    const [hold, click, pick, to] = h, cur = L.held(), row = [], li = (k, html) => row.push(`<li class="${k}"><i></i><span>${html}</span></li>`), b = s => `<b>${esc(s)}</b>`; let f = null, name = '', want = null, ready = true, mineIt = cur;
    const thing = click === 'bench' ? null : goal(click), spotOf = i => () => ({ p: L.wpos(i), h: i.h + (L.lit(i) ? 3.4 : 0) });
    if (hold) {
      const it = typeof hold === 'string' ? null : hold.get(), id = typeof hold === 'string' ? hold : it && it.id, nm = called(hold), mine = cur && (it ? cur === it : cur.id === id && !(it === null && typeof hold !== 'string')), slot = it ? L.tray.indexOf(it) : L.tray.findIndex(t => t && t.id === id); mineIt = mine ? cur : it || L.tray[slot] || L.items.find(i => i.id === id) || null;
      if (mine) li('ok', `Hold ${b(nm)}`);
      else { ready = false; if (slot >= 0) { want = id; li('now', `Hold ${b(nm)}: ${W.coarse ? `tap slot ${slot + 1}` : `press <kbd>${slot + 1}</kbd>`}`); } else { const pl = it || L.items.find(i => i.placed && i.id === id); if (pl) { const box = pl.parent && pl.parent.ves ? pl.parent : null, e = L.tray.indexOf(null); li('now', `Pick up ${b(nm)}: ${cur && L.act.options(cur, box || pl).length && e >= 0 ? (W.coarse ? `tap empty slot ${e + 1}, then ` : `press <kbd>${e + 1}</kbd> to empty your hands, then `) : ''}${Click.toLowerCase()} ${box ? 'the ' + esc(box.n.replace(/ \d+$/, '').toLowerCase()) + ' it is in' : 'it'}`); f = spotOf(pl); } else if (id) { li('now', `Fetch ${b(nm)}<small>${esc(where(K.by[id]))}</small>`); f = homeOf(K.by[id]); } name = nm; } }
    } else if (hold === '' && cur && thing && L.act.options(cur, thing).length) { ready = false; const e = L.tray.indexOf(null); li('now', e < 0 ? 'Empty your hands: put something down on the bench' : `Empty your hands: ${W.coarse ? `tap empty slot ${e + 1}` : `press <kbd>${e + 1}</kbd>`}`); }
    const near = !f; if (click) li(ready ? 'now' : '', `${Click} ${click === 'bench' ? '<b>the bench top</b>' : b(called(click))}${to ? ' ' + esc(to) : ''}`);
    // with only one thing to do there is no menu, so nothing to choose
    if (pick && !(thing && (hold ? (mineIt ? L.act.options(mineIt, thing) : []) : L.act.bare(thing)).length === 1)) li('', `Choose ${b('“' + pick + '”')}`);
    if (near) { f = click === 'bench' ? spot : thing ? spotOf(thing) : null; name = click === 'bench' ? 'Put it here' : click ? called(click).replace(/^./, m => m.toUpperCase()) : ''; }
    return { f, name, want, html: row.length ? `<ol class="do">${row.join('')}</ol>` : '' };
  }
  // the button the guide means, so that the menu can mark it
  L.choice = (h, t, o) => {
    if (!g || !g.steps[n]) return null; const p = plan(g.steps[n]); if (!p) return null;
    const it = p[0] && (typeof p[0] === 'string' ? (L.tray.some(q => q && q.id === p[0]) ? null : L.items.find(i => i.placed && i.id === p[0])) : p[0].get());      // first, pick up the thing to hold
    if (it && it.placed && it !== h && (t === it || t.ves && t === it.parent)) { const q = o.find(x => /^Take/.test(x.t)); return q ? q.t : null; }
    if (!p[2] || goal(p[1]) !== t) return null; if (p[0] && !(h && (typeof p[0] === 'string' ? h.id === p[0] : p[0].get() === h))) return null; return p[2];
  };
  function draw() {
    if (!g) return; card.hidden = false; const s = g.steps[n], N1 = g.steps.length;
    if (!s) {
      L.find(null); card.innerHTML = `<header><small>${esc(g.t)}</small><button type="button" data-g="x" aria-label="Close the guide">×</button></header><h2>Done!</h2>${g.end ? `<ul class="end">${g.end.map(e => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}<div class="g-acts">${window.EXAM && window.EXAM.for(g.id) ? '<button type="button" class="pri" data-g="exam">Try the exam question</button>' : ''}<button type="button" data-g="book">Choose another guide</button><button type="button" data-g="x">Explore freely</button></div>`; L.snd('done');
      try { const k = 'fresh:lab3d:done', d = JSON.parse(localStorage.getItem(k) || '{}'); d[g.id] = 1; localStorage.setItem(k, JSON.stringify(d)); } catch (e) { /* private window */ } sub = 'end'; return;
    }
    let f = s.f, name = '', body = '';
    if (s.list) { const L1 = s.list.map(parse), miss = L1.filter(q => !haveIt(q)).map(q => ({ q, w: L.whereIs(q.d.id) })), next = L1.find(q => !haveIt(q)); void miss; f = next ? homeOf(next.d) : null; name = next ? next.d.n : ''; body = '<ul class="need">' + L1.map(q => `<li class="${haveIt(q) ? 'ok' : q === next ? 'now' : ''}"><i><img src="${K.icon(q.d)}" alt="" width="30" height="30"></i><span>${esc(q.d.n)}${q.n > 1 ? ` × ${q.n}` : ''}${q === next ? `<small>${esc(where(q.d))}</small>` : ''}</span></li>`).join('') + '</ul>'; }
    else if (s.quiz) { const q = s.quiz(); body = `<p>${esc(q.q)}</p><div class="opts">${q.a.map((a, i) => `<button type="button" data-a="${i}"${wrong.has(i) ? ' class="no" disabled' : ''}>${esc(a)}</button>`).join('')}</div>${wrong.size ? '<p class="try">Not that one. Open your notebook and read what you saw, then try again.</p>' : ''}`; }
    else if (plan(s)) { const q = how(plan(s)); f = q.f; name = q.name; L.want = q.want; body = q.html + (s.s ? `<p>${esc(s.s)}</p>` : ''); }
    else { const w = typeof f === 'string' ? L.whereIs(f) : null; name = typeof f === 'string' ? K.by[f].n : 'Put it here'; body = (s.s ? `<p>${esc(s.s)}</p>` : '') + (w && w.tray != null ? `<p class="in">${esc(name)} is in slot ${w.tray + 1} of your tray.${W.coarse ? ' Tap it' : ` Press ${w.tray + 1}`} to hold it.</p>` : ''); }
    // already carrying it? then point at the thing to use it on
    if (typeof f === 'string') { const w = L.whereIs(f); L.want = w && w.tray != null ? f : null; if (L.want) { const t = target(f); f = t || null; name = t ? 'Use it here' : ''; } } else if (!plan(s)) L.want = null;
    const w = f && L.whereIs(f), can = !!(w && w.p);
    const html = `<header><small>${esc(g.t)} · step ${n + 1} of ${N1}</small><button type="button" data-g="min" aria-label="Make this smaller">–</button><button type="button" data-g="x" aria-label="Close the guide">×</button></header><div class="bar"><i style="width:${n / N1 * 100}%"></i></div><h2>${esc(s.t)}</h2><div class="g-body">${body}</div><div class="g-acts">${can ? `<button type="button" class="pri" data-g="go">${s.list || fetching(plan(s)) ? 'Fetch it for me' : 'Take me there'}<kbd class="k-desk">F</kbd></button>` : ''}${n ? '<button type="button" data-g="back">Back</button>' : ''}${s.quiz ? '' : `<button type="button" data-g="skip">${stay === n ? 'Next' : 'Skip'}</button>`}</div>`;
    if (html !== sub) { card.innerHTML = html; sub = html; } const key = JSON.stringify([n, name, typeof f]); if (!looking && (draw.key !== key || typeof f === 'function')) { draw.key = key; L.find(f || null, name); }
  }
  // one key (F) or one button: whatever the step needs next, get ready for it. It fetches from a shelf, or puts the right thing in your hand and walks you to the place; the practical itself is still yours to do
  const fetch1 = d => { const p = homeOf(d)().p; L.find(d.id, d.n); L.use({ type: 'shelf', d, p, dist: Math.hypot(p.x - W.me.x, p.z - W.me.z) }); };
  const slotOf = h => (typeof h === 'string' ? L.tray.findIndex(t => t && t.id === h) : L.tray.indexOf(h.get()));
  const fetching = p => { if (!p || !p[0]) return false; const id = typeof p[0] === 'string' ? p[0] : null; return !!id && !L.all(id).length; };
  function help() {
    if (L.isBusy()) return; if (looking) return fetch1(K.by[looking]); const s = g && g.steps[n];
    if (!s) return L.toast('Choose a guide or find something first. Then F takes you there.', 'ok'); if (s.quiz) return;
    if (s.list) { const q = s.list.map(parse).find(q => !haveIt(q)); if (q) fetch1(q.d); return; }
    const p = plan(s); if (p) {
      const cur = L.held(), thing = p[1] === 'bench' ? null : goal(p[1]);
      if (p[0]) { if (fetching(p)) return fetch1(K.by[p[0]]); const i = slotOf(p[0]), has = cur && (typeof p[0] === 'string' ? cur.id === p[0] : cur === p[0].get()); if (!has && i >= 0) L.select(i); else if (!has && cur && L.tray.includes(null)) L.select(L.tray.indexOf(null)); }
      else if (cur && thing && L.act.options(cur, thing).length && L.tray.includes(null)) L.select(L.tray.indexOf(null));
    }
    draw(); L.goTo();
  }
  const target = f => ['btube', 'tube', 'rack', 'flask', 'b100', 'basin', 'bunsen', 'burette'].map(k => L.items.find(i => i.id === k && i.placed)).filter(Boolean).sort((a, b) => (b.ves ? 1 : 0) - (a.ves ? 1 : 0)).slice(0, 1).map(t => () => ({ p: L.wpos(t), h: t.h + (L.lit(t) ? 3.4 : 0) }))[0] || (f ? spot : null);
  const homeOf = d => () => { if (d.id !== 'goggles' && d.type === 'chem') return L.whereIs(d.id); const H = K.HOME[d.id], q = H.slice().sort((a, b) => a.p.distanceTo(W.camera.position) - b.p.distanceTo(W.camera.position))[0]; return { p: q.p, h: d.h }; };
  function check() {
    if (!g) return; const s = g.steps[n]; if (!s) return; let ok = false; try { ok = s.list ? s.list.map(parse).every(haveIt) : s.ok ? !!s.ok() : false; } catch (e) { console.error(e); }
    if (L.flameSeen) L.flameLast = L.flameSeen;
    if (stay === n) { if (ok) return draw(); stay = -1; }      // you came back to look at a step that is done: it waits for you
    if (ok) { L.snd('done'); go(n + 1); } else draw();
  }
  L.quiet = () => { if (!g) return false; const a = g.steps[n], b = g.steps[n + 1]; return !!((a && a.quiz) || (b && b.quiz)); };
  L.on(check); setInterval(() => { if (g && g.steps[n] && !D.hidden) check(); }, 700);
  card.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const a = b.dataset.g; if (b.dataset.a != null) { const q = g.steps[n].quiz(), i = +b.dataset.a; if (q.a[i] === q.r) { L.toast('Correct.', 'ok'); go(n + 1); } else { wrong.add(i); draw(); } return; }
    if (a === 'x') stop(); if (a === 'go') { if (looking) { looking = null; draw.key = ''; draw(); } help(); } if (a === 'back') { stay = n - 1; go(n - 1); } if (a === 'skip') go(n + 1); if (a === 'min') card.classList.toggle('min'); if (a === 'book') openBook(); if (a === 'exam') window.EXAM.open(window.EXAM.for(g.id).id);
  });

  /* ---------------- lists and drawers ---------------- */
  // the mouse goes back to looking around when you close a window that you opened while walking
  let back = false; const free = () => { back = back || L.locked(); L.unlock(); }, again = () => { if (back) { back = false; L.lock(); } };
  // pictures are drawn only when they scroll into view, a few at a time
  const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); todo.push(e.target); if (todo.length === 1) setTimeout(paint, 0); } })), todo = [];
  function paint() { const t0 = performance.now(); while (todo.length && performance.now() - t0 < 12) { const m = todo.shift(); if (m.isConnected) m.src = K.icon(K.by[m.dataset.pic]); } if (todo.length) setTimeout(paint, 16); }
  const pics = el => el.querySelectorAll('img[data-pic]').forEach(m => eye.observe(m));
  // the thing that best says what a guide is about: the first item on its list that not every guide uses
  const used = {}, face = x => { if (!used.n) { used.n = 1; G.forEach(q => new Set(q.steps[0].list.map(a => a.split('*')[0])).forEach(a => { used[a] = (used[a] || 0) + 1; })); } return x.pic || x.steps[0].list.map(a => a.split('*')[0]).filter(a => K.by[a]).sort((a, b) => used[a] - used[b])[0]; };
  const book = $('#book');
  function openBook() {
    free(); let done = {}; try { done = JSON.parse(localStorage.getItem('fresh:lab3d:done') || '{}'); } catch (e) { /* private window */ }
    const left = G.filter(x => !done[x.id]), next = left[0], N2 = G.length - left.length;
    $('#bookL').innerHTML = `<div class="far"><span><b>${N2} of ${G.length}</b> done</span><i><u style="width:${N2 / G.length * 100}%"></u></i></div>` + GROUPS.filter(t => G.some(x => x.group === t)).map(t => `<section><h3>${t}</h3><div>${G.filter(x => x.group === t).map(x => `<button type="button" data-id="${x.id}" class="${done[x.id] ? 'done' : x === next ? 'next' : ''}"><img data-pic="${face(x)}" alt="" width="58" height="58"><span><b>${esc(x.t)}</b><span>${esc(x.d)}</span></span></button>`).join('')}</div></section>`).join(''); pics($('#bookL')); if (!book.open) book.showModal();
  }
  $('#bookL').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { start(b.dataset.id); hideStart(); } });
  $('#bGuides').addEventListener('click', openBook);
  const fd = $('#finder'), fi = $('#fq'), all = K.CHEM.concat(K.APP).slice().sort((a, b) => a.n.localeCompare(b.n)); let kindF = '';
  const plain = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  function drawFind() {
    const q = plain(fi.value), r = all.filter(d => (!kindF || (d.type === 'chem') === (kindF === 'chem')) && (!q || plain(d.n + (d.f || '')).includes(q)));
    $('#fl').innerHTML = r.map(d => `<div><button type="button" data-id="${d.id}"><img data-pic="${d.id}" alt="" width="46" height="46"><span><b>${esc(d.n)}</b>${d.f ? `<i>${fm(d.f)}</i>` : ''}<small>${esc(where(d))}</small></span></button><button type="button" class="get" data-get="${d.id}" aria-label="Fetch ${esc(d.n)}">Fetch</button></div>`).join('') || '<p>Nothing like that is in the lab. Try the formula, such as CuSO4.</p>'; $('#fl').scrollTop = 0; pics($('#fl'));
  }
  const kindEl = $('#fk'); kindEl.innerHTML = [['', 'Everything'], ['app', 'Apparatus'], ['chem', window.ROOM_IS.subject === 'biology' ? 'Foods and chemicals' : 'Chemicals']].map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === ''}">${t}</button>`).join(''); kindEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; kindF = b.dataset.k; kindEl.querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', String(q === b))); drawFind(); });
  const openFind = () => { free(); fi.value = ''; drawFind(); fd.showModal(); if (!W.coarse) fi.focus(); };
  $('#bFind').addEventListener('click', openFind); fi.addEventListener('input', drawFind); fi.addEventListener('keydown', e => { if (e.key === 'Enter') { const b = $('#fl .get'); if (b) b.click(); } });
  $('#fl').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; fd.close(); const d = K.by[b.dataset.id || b.dataset.get], w = L.whereIs(d.id); if (w && w.tray != null && d.type === 'chem') return L.toast(`${d.n} is in your tray, slot ${w.tray + 1}.`, 'ok');
    if (b.dataset.get && !(d.type === 'chem' && w && w.placed)) { fetch1(d); looking = d.id; return; } L.find(d.id, d.n); L.toast(`${d.n}: ${w && w.placed ? 'you put it on a bench' : where(d)}. Follow the green trail${W.coarse ? '' : ', or press F to fetch it'}.`, 'ok'); looking = d.id; });
  L.on(() => { if (looking && L.has(looking)) { looking = null; if (!g) L.find(null); else { draw.key = ''; draw(); } } });
  const notesEl = $('#notes'); const tgl = v => { notesEl.hidden = v != null ? !v : !notesEl.hidden; $('#bNotes').setAttribute('aria-expanded', String(!notesEl.hidden)); if (!notesEl.hidden) free(); else again(); }; $('#bNotes').addEventListener('click', () => tgl()); $('#notesX').addEventListener('click', () => tgl(false));
  const more = $('#more'); $('#bMore').addEventListener('click', () => { free(); more.showModal(); });
  D.querySelectorAll('dialog').forEach(d => { if (d.id === 'exam') return; d.addEventListener('close', again); let on = null; d.addEventListener('pointerdown', e => { on = e.target; }); d.addEventListener('click', e => { if (e.target === d && on === d || e.target.closest('.x')) d.close(); }); });
  const sw = (id, get, set) => { const b = $(id), up = () => b.setAttribute('aria-pressed', String(get())); b.addEventListener('click', () => { set(!get()); up(); W.kick(); }); up(); };
  sw('#oSound', () => L.sound, v => { L.sound = v; try { localStorage.setItem('fresh:lab3d:sound', v ? '1' : '0'); } catch (e) { /* private window */ } }); sw('#oLabels', () => L.labels, v => { L.labels = v; });
  sw('#oLights', () => !W.isDark(), () => L.lights());
  $('#oTidy').addEventListener('click', () => { more.close(); L.tidy(); });
  $('#mouse').addEventListener('click', () => L.lock());

  L.keys = { KeyF: help, KeyG: openBook, KeyN: () => tgl(), KeyC: openFind }; L.help = help; L.free = free;

  /* ---------------- the way in ---------------- */
  const st = $('#start'); const hideStart = () => { if (st.hidden) return; st.hidden = true; D.body.classList.add('in'); if (L.began) L.began(); };
  $('#sGuide').addEventListener('click', () => { hideStart(); start(first); L.lock(); }); $('#sFree').addEventListener('click', () => { hideStart(); L.lock(); }); $('#sAll').addEventListener('click', openBook);
  // called by the lab's guides.js once its guides are listed
  L.open = function (o) {
    GROUPS = o.groups; first = o.first; home = o.board; const alias = o.alias || {}, h = location.hash.slice(1), id = alias[h] || h; W.board(home[0], home[1]);
    if (id && G.some(x => x.id === id)) { hideStart(); start(id); }
    window.addEventListener('hashchange', () => { const k = alias[location.hash.slice(1)] || location.hash.slice(1); if (G.some(x => x.id === k) && (!g || g.id !== k)) { hideStart(); start(k); } });
  };
  L.guideKit = { guide, amt, conc, ves, did, bun, V, spot, put, placed, PUT, setBunsen, rackUp, out, inOne, at, blank, has, TUBE, BTUBE, FEW, CM, THIRD, K, C, L, W };
  if (W.TEST) L.plan = () => (g ? plan(g.steps[n]) : null);
  L.guides = G; L.start = start; L.guideAt = () => (g ? [g.id, n, g.steps.length] : null);
  if (W.TEST) L.go = go;
})();
