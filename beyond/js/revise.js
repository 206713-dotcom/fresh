/* Fresh Beyond: your record (the tracker), the welcome-back revision window, and flashcards.
   Forked from Quilio's revise.js (record, tracker and revision window) and the flashcards of Quilio's dict.js; the
   chemistry dictionary, past papers and Level Test are gone. Flashcards are made from every lecture's definitions (!def)
   and formulas (F:). Nothing leaves the browser: the record lives in localStorage under "bx.rec", the cards under "bx.fc". */
(function () {
  'use strict';
  const GC = window.GC; if (!GC || !GC.stageData) return;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = GC.esc, il = s => GC.inline(s), store = GC.store, view = $('#view'), html = document.documentElement, plural = GC.plural, ARROW = GC.ARROW;
  const KEY = 'bx.rec';
  const dayOf = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const name = L => `${esc(L.stage.short || L.stage.label)} ${esc(L.code)} · ${esc(L.title)}`;

  /* ================= the record ================= */
  function read() { const r = store.get(KEY, null); return r && r.v === 1 && r.L ? r : { v: 1, L: {}, days: [] }; }
  let R = read();
  const BEFORE = new Set(Object.keys(R.L)), save = () => store.set(KEY, R);
  function act(kind, id, x) { const t = Date.now(), d = dayOf(t); if (!R.log) R.log = []; if (kind === 'q') { R.dq = R.dq || {}; const v = R.dq[d] || [0, 0]; v[0]++; if (x) v[1]++; R.dq[d] = v; }
    const last = R.log[R.log.length - 1]; if (kind === 'open' && last && last[1] === 'open' && last[2] === id && t - last[0] < 36e5) return; R.log.push([t, kind, id || '', x == null ? '' : x]); if (R.log.length > 500) R.log.splice(0, R.log.length - 500); }
  const tick = s => { const d = dayOf(Date.now()); R.dm = R.dm || {}; R.dm[d] = (R.dm[d] || 0) + s; };
  function touch(id, visit) { const t = Date.now(); let e = R.L[id]; if (!e) e = R.L[id] = { a: t, t, n: 0, s: 0, q: {} }; e.t = t; if (visit) e.n++; const d = dayOf(t); if (R.days[R.days.length - 1] !== d) { R.days.push(d); if (R.days.length > 400) R.days.shift(); } return e; }
  // a lecture counts as studied after ten seconds on it, or as soon as a question is answered or it is marked as done
  let cur = null, lastAct = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'pointermove'].forEach(ev => window.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
  function count() { if (!cur || cur.counted) return; cur.counted = true; const e = touch(cur.id, true); e.s += cur.sec; tick(cur.sec); act('open', cur.id); save(); }
  setInterval(() => { if (!cur || document.hidden || M || Date.now() - lastAct > 120000) return; cur.sec += 5; if (!cur.counted) { if (cur.sec >= 10) count(); } else { touch(cur.id).s += 5; tick(5); save(); } }, 5000);
  function answer(id, key, ok) { if (cur && cur.id === id) count(); const e = touch(id), p = e.q[key] || [0, 0, 0]; e.q[key] = [ok ? 1 : 0, p[1] + 1, Date.now()]; act('q', id, ok ? 1 : 0); save(); }
  window.addEventListener('gc-view', () => { const c = GC.cur(); cur = c ? { id: c.L.id, sec: 0, counted: false } : null; if (c) setTimeout(() => keyBlock(c.L, c.rec), 0); });
  // every answer anywhere (a lecture, a practice set, the revision window) is recorded
  document.addEventListener('bx-answer', e => { const el = e.target.closest('.q'); if (!el || e.detail.ok === null) return; const id = el.dataset.src || (GC.cur() && GC.cur().L.id); if (id && GC.BY[id]) answer(id, el.dataset.k + el.dataset.i, e.detail.ok); });
  view.addEventListener('click', e => { const c = GC.cur(); if (c && e.target.closest('[data-act="done"]')) { count(); if (!GC.done.has(c.L.id)) { act('done', c.L.id); save(); } } });

  /* ================= question cards with a source (practice sets, revision, the hub) ================= */
  const REG = new Map();
  const itemsOf = (L, rec) => rec ? Guide.questions(rec).map(x => ({ src: L.id, k: x.k, i: x.i, q: x.q })) : [];
  function card(it, tag) {
    const L = GC.BY[it.src]; REG.set(it.src + '|' + it.k + '|' + it.i, it);
    const top = `<a class="q-src" href="#${L.id}">${tag ? `<b>${esc(tag)}</b>` : ''}${name(L)}</a>`;
    return GC.qHtml(it, top, it.src);
  }
  // capture phase, so that app.js (which marks against the open lecture) never sees these clicks
  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('.q[data-src]'); if (!el) return; if (e.target.closest('.q-src') || e.target.closest('.mx-keys') || e.target.closest('.mx-help')) return;
    const it = REG.get(el.dataset.src + '|' + el.dataset.k + '|' + el.dataset.i); if (!it) return; e.stopPropagation();
    GC.mark(e, el, it, `practice:${it.src}:${it.k}:${it.i}`);
  }, true);

  async function build(ids, n) {
    const Ls = ids.map(id => GC.BY[id]).filter(Boolean); if (!Ls.length) return [];
    await GC.lectData(Ls); const used = new Set();
    // wrong last time first, then never tried, then right last time; quick questions before long ones
    const rank = it => { const p = ((R.L[it.src] || {}).q || {})[it.k + it.i]; return (p ? (p[0] ? 1 : 3) : 2) + (it.k === 'c' ? .6 : it.k === 'x' ? .5 : it.k === 'n' || it.k === 'm' ? .4 : 0) + Math.random() * .5; };
    const pools = Ls.map(L => itemsOf(L, GC.REC[L.id]).map(it => [rank(it), it]).sort((a, b) => b[0] - a[0]).map(x => x[1]));
    const out = []; let moved = true;
    while (out.length < n && moved) { moved = false; for (const p of pools) { while (p.length && used.has(p[0].src + p[0].k + p[0].i)) p.shift(); if (p.length && out.length < n) { const it = p.shift(); used.add(it.src + it.k + it.i); out.push(it); moved = true; } } }
    return out;
  }

  /* ================= the revision window ================= */
  let M = null;
  function openWindow(items, o) {
    if (M || !items.length) return;
    const Ls = [...new Set(items.map(it => it.src))].map(id => GC.BY[id]), d = document.createElement('div'); d.className = 'rv';
    d.innerHTML = `<div class="rv-card" role="dialog" aria-modal="true" aria-labelledby="rvH" tabindex="-1">
      <header class="rv-head"><p class="kicker">${esc(o.kick)}</p><h2 id="rvH">${o.title}</h2><p class="rv-sub">${esc(o.sub)}</p><div class="rv-from">${Ls.map(L => `<span>${name(L)}</span>`).join('')}</div>
        <button type="button" class="rv-x" aria-label="Close the revision questions">×</button></header>
      <div class="rv-body"><div class="quiz">${items.map(it => card(it)).join('')}</div><div class="rv-end" hidden></div></div>
      <footer class="rv-foot"><span class="rv-score" aria-live="polite"></span><button type="button" class="chip" data-rvx>Close</button></footer></div>`;
    const held = []; [...document.body.children].forEach(c => { if (!c.matches('script, style, dialog') && !c.inert) { c.inert = true; held.push(c); } });
    document.body.appendChild(d); html.classList.add('rv-on');
    const prev = document.activeElement, cardEl = $('.rv-card', d);
    const tally = () => { const qs = $$('.q', d), dn = qs.filter(q => q.dataset.res), right = qs.filter(q => q.dataset.res === '1'); $('.rv-score', d).innerHTML = `<b>${dn.length}</b> of ${qs.length} answered · <b>${right.length}</b> correct`;
      if (dn.length === qs.length) { const end = $('.rv-end', d); end.hidden = false; end.innerHTML = `<p class="rv-end-big">${right.length} out of ${qs.length}</p><p>${right.length === qs.length ? 'All correct. It has stuck.' : right.length >= qs.length / 2 ? 'Most of it has stuck.' : 'This needs another look.'}</p>`; if (!d.dataset.logged) { d.dataset.logged = '1'; act('rv', '', right.length + '/' + qs.length); save(); } } };
    const close = () => { if (!M) return; M = null; d.classList.remove('in'); html.classList.remove('rv-on'); held.forEach(c => { c.inert = false; }); window.removeEventListener('hashchange', close); document.removeEventListener('keydown', onKey); setTimeout(() => d.remove(), 260); R.pop = Date.now(); save(); try { if (prev && prev.focus && prev.isConnected) prev.focus({ preventScroll: true }); } catch (e) { } if (location.hash === '#record') page(view); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    d.addEventListener('bx-answer', tally); $('.rv-x', d).addEventListener('click', close); $('[data-rvx]', d).addEventListener('click', close); document.addEventListener('keydown', onKey);
    d.addEventListener('pointerdown', e => { if (e.target === d) close(); });
    window.addEventListener('hashchange', close);
    M = { close }; tally(); requestAnimationFrame(() => { d.classList.add('in'); try { cardEl.focus({ preventScroll: true }); } catch (e) { } });
  }
  const recent = (ids, n) => { const s = ids.filter(id => GC.BY[id] && R.L[id]).sort((a, b) => R.L[b].t - R.L[a].t), out = s.slice(0, n); if (s.length > n) out.push(s[n + (Math.random() * (s.length - n) | 0)]); return out; };
  let tried = false;
  async function welcome() {
    if (tried || M || !GC.IDX) return; const h = location.hash.slice(1);
    if (html.classList.contains('intro') || h === 'record' || h.startsWith('practice-sets') || h.startsWith('flashcards')) return;
    tried = true; let seen = false; try { seen = sessionStorage.getItem('bx.rv') === '1'; sessionStorage.setItem('bx.rv', '1'); } catch (e) { }
    const ids = recent([...BEFORE], 3); if (seen || !ids.length) return;
    try { const items = await build(ids, 4); if (!items.length || html.classList.contains('intro')) return; openWindow(items, { kick: 'Welcome back', title: 'Do you still <em>remember</em> this?', sub: `${plural(items.length, 'quick question')} on what you studied last time.` }); } catch (e) { }
  }
  window.addEventListener('gc-intro-done', () => setTimeout(welcome, 700)); window.addEventListener('fresh-science-ready', () => setTimeout(welcome, 1200));
  async function reviseNow(ids, sub) { const items = await build(ids, 5); if (items.length) openWindow(items, { kick: 'Revision', title: 'Quick <em>revision</em>', sub: sub || `${plural(items.length, 'question')} from your record.` }); return items.length; }

  /* ================= the record page (tracker) ================= */
  function page(v) {
    document.title = 'Tracker · Fresh Beyond';
    const ids = Object.keys(R.L).filter(id => GC.BY[id]).sort((a, b) => R.L[b].t - R.L[a].t);
    let asked = 0, right = 0, secs = 0; ids.forEach(id => { const e = R.L[id]; secs += e.s; Object.values(e.q).forEach(p => { asked++; if (p[0]) right++; }); });
    const days = new Set(R.days), today = dayOf(Date.now()); let streak = 0, t = Date.now(); if (!days.has(today)) t -= 864e5; while (days.has(dayOf(t))) { streak++; t -= 864e5; }
    const mins = s => s < 60 ? 'under 1 min' : Math.round(s / 60) + ' min';
    const label = d => d === today ? 'Today' : d === dayOf(Date.now() - 864e5) ? 'Yesterday' : new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const groups = []; ids.forEach(id => { const d = dayOf(R.L[id].t); let g = groups[groups.length - 1]; if (!g || g.d !== d) groups.push(g = { d, ids: [] }); g.ids.push(id); });
    const row = id => { const L = GC.BY[id], e = R.L[id], qs = Object.values(e.q), ok = qs.filter(p => p[0]).length, isDone = GC.done.has(id);
      return `<div class="rec-row panel"><a class="rec-main" href="#${id}"><span class="tag">${esc(L.stage.short)} ${esc(L.code)}</span><b>${esc(L.title)}</b><small>Topic ${esc(L.topic.n)} · ${esc(L.topic.title)}</small></a><div class="rec-nums"><span>${e.n ? mins(e.s) : 'practised'}</span><span>${qs.length ? `${ok} of ${qs.length} correct` : 'no questions yet'}</span>${isDone ? '<span class="rec-done">Done ✓</span>' : ''}</div><button type="button" class="chip" data-rv="revise" data-id="${id}">Revise</button></div>`; };
    const courses = GC.IDX.stages.map(S => { const d = S.all.filter(l => GC.done.has(l.id)).length; return `<a class="rec-course${d ? ' is-begun' : ''}" href="#${S.hash}" data-sec="${S.sec}">${window.Atlas ? Atlas.svg(S.id, { list: S.all, done: GC.done, sec: S.sec }) : ''}<b>${esc(S.label)}</b><span>${d} of ${S.all.length}</span></a>`; }).join('');
    v.innerHTML = `<div class="page rec">${GC.crumbs([['', 'Tracker']])}<header class="page-head"><p class="kicker">Saved in this browser only</p><h1>Your tracker</h1><p>Every lecture you study is saved here, with your answers. The next time you open Fresh Beyond, it asks a few questions on what you studied last time.</p></header>
      <h2 class="rec-h">Your sky <small>${GC.done.size} of ${GC.ALL.length} stars lit</small></h2><div class="rec-courses">${courses}</div>
      ${ids.length ? `<div class="rec-stats">${[[ids.length, ids.length === 1 ? 'lecture studied' : 'lectures studied'], [asked, asked === 1 ? 'question answered' : 'questions answered'], [asked ? Math.round(right / asked * 100) + '%' : '–', 'correct, last try'], [streak, streak === 1 ? 'day in a row' : 'days in a row'], [secs < 3600 ? Math.round(secs / 60) : (secs / 3600).toFixed(1), secs < 3600 ? 'minutes of study' : 'hours of study']].map(x => `<div class="panel"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
      ${tracker(today)}
      <div class="rec-go"><button type="button" class="btn" data-rv="revise-all">Revise now ${ARROW}</button><span>Five questions from what you studied most recently.</span></div>
      ${groups.map(g => `<section class="rec-day"><h2>${label(g.d)}</h2>${g.ids.map(row).join('')}</section>`).join('')}
      <div class="rec-clear"><button type="button" class="chip" data-rv="clear">Clear my record</button></div>`
      : `<div class="panel empty"><h2>Nothing here yet</h2><p>Open any lecture. Once you have spent a little time on it, answered a question or marked it as done, it is saved here.</p><a class="btn" href="#start">Choose a course ${ARROW}</a></div>`}</div>`;
  }
  function tracker(today) {
    const dm = R.dm || {}, dq = R.dq || {}, log = R.log || [], DAY = 864e5, now = new Date(today + 'T12:00:00').getTime();
    const dow = (new Date(now).getDay() + 6) % 7, start = now - (25 * 7 + dow) * DAY, cells = [], months = []; let lastM = -1;
    for (let w = 0; w < 26; w++) for (let k = 0; k < 7; k++) { const t = start + (w * 7 + k) * DAY, d = dayOf(t), q = dq[d] || [0, 0], v = (dm[d] || 0) + q[0] * 30; cells.push({ d, t, v, s: dm[d] || 0, q, fut: t > now }); if (k === 0) { const m = new Date(t).getMonth(); if (m !== lastM) { months.push([w, new Date(t).toLocaleDateString('en-GB', { month: 'short' })]); lastM = m; } } }
    const lvl = v => !v ? 0 : v < 300 ? 1 : v < 900 ? 2 : v < 1800 ? 3 : 4;
    const tip = c => `${new Date(c.t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}: ${c.s ? Math.max(1, Math.round(c.s / 60)) + ' min' : 'no study'}${c.q[0] ? `, ${c.q[0]} answered (${c.q[1]} correct)` : ''}`;
    const heat = `<div class="trk-heat" role="img" aria-label="Study activity over the last 26 weeks"><div class="trk-months">${months.map(([w, m]) => `<span style="grid-column:${w + 1}">${m}</span>`).join('')}</div><div class="trk-grid">${cells.map(c => `<i class="l${c.fut ? 'x' : lvl(c.v)}${c.d === today ? ' is-today' : ''}" title="${esc(tip(c))}"></i>`).join('')}</div></div><div class="trk-key"><span>Less</span>${[0, 1, 2, 3, 4].map(n => `<i class="l${n}"></i>`).join('')}<span>More</span></div>`;
    const days14 = Array.from({ length: 14 }, (_, i) => { const t = now - (13 - i) * DAY, d = dayOf(t); return { t, d, m: Math.round((dm[d] || 0) / 60), q: (dq[d] || [0, 0]) }; }), top = Math.max(10, ...days14.map(x => x.m));
    const bars = `<div class="trk-bars">${days14.map(x => `<div class="trk-bar${x.d === today ? ' is-today' : ''}" title="${esc(`${x.m} min · ${x.q[0]} questions, ${x.q[1]} correct`)}"><b>${x.m || ''}</b><span style="height:${Math.max(x.m ? 4 : 0, x.m / top * 100)}%"></span><small>${new Date(x.t).toLocaleDateString('en-GB', { weekday: 'narrow' })}<br>${new Date(x.t).getDate()}</small></div>`).join('')}</div>`;
    const wk = days14.slice(7), wkM = wk.reduce((a, x) => a + x.m, 0), wkQ = wk.reduce((a, x) => a + x.q[0], 0), wkR = wk.reduce((a, x) => a + x.q[1], 0);
    const nm = id => { const L = GC.BY[id]; return L ? `<a href="#${id}">${name(L)}</a>` : ''; };
    const KIND = { open: id => `Studied ${nm(id)}`, q: (id, x) => `${x === 1 ? '<b class="ok">Correct</b>' : '<b class="no">Wrong</b>'} answer in ${nm(id)}`, done: id => `Marked ${nm(id)} as done`, rv: (id, x) => `Finished a revision round: <b>${esc(x)}</b> correct` };
    const feed = log.slice().reverse().filter(e => KIND[e[1]] && (!e[2] || GC.BY[e[2]])), shown = []; let lastD = '';
    feed.slice(0, 50).forEach(e => { const d = dayOf(e[0]); if (d !== lastD) { shown.push(`<li class="trk-fday">${d === today ? 'Today' : new Date(e[0]).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</li>`); lastD = d; } shown.push(`<li><time>${new Date(e[0]).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</time><span>${KIND[e[1]](e[2], e[3])}</span></li>`); });
    return `<section class="trk"><div class="trk-head"><h2>Activity</h2><p>${wkM || wkQ ? `This week: <b>${wkM} min</b> of study, <b>${wkQ}</b> ${wkQ === 1 ? 'question' : 'questions'} answered${wkQ ? `, ${Math.round(wkR / wkQ * 100)}% correct` : ''}.` : 'Nothing yet this week. Open a lecture to start the tracker.'}</p></div>
      <div class="trk-cards"><div class="panel trk-card"><h3>Every study day</h3>${heat}</div><div class="panel trk-card"><h3>The last 14 days <small>minutes per day</small></h3>${bars}</div></div>
      <div class="panel trk-card"><h3>Timeline</h3>${shown.length ? `<ol class="trk-feed">${shown.join('')}</ol>` : '<p class="fine">Your activity appears here as you study.</p>'}</div></section>`;
  }
  view.addEventListener('click', async e => {
    const b = e.target.closest('[data-rv]'); if (!b || b.closest('.q[data-src]')) return; const a = b.dataset.rv;
    if (a === 'revise-all') { if (!(await reviseNow(recent(Object.keys(R.L), 3)))) b.nextElementSibling.textContent = 'There are no questions for these lectures yet.'; }
    else if (a === 'revise') { const L = GC.BY[b.dataset.id]; if (!(await reviseNow([L.id], `Questions on ${L.code}, ${L.title}.`))) b.textContent = 'No questions'; }
    else if (a === 'clear') { if (b.dataset.sure) { R = { v: 1, L: {}, days: [], dm: {}, dq: {}, log: [] }; BEFORE.clear(); save(); page(view); } else { b.dataset.sure = '1'; b.textContent = 'Press again to clear everything'; b.classList.add('is-warn'); setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Clear my record'; b.classList.remove('is-warn'); } }, 4000); } }
  });

  /* ================= flashcards: definitions and formulas ================= */
  const FK = 'bx.fc'; let box = store.get(FK, {}); const saveBox = () => store.set(FK, box);
  const cardsOf = L => { const r = GC.REC[L.id]; if (!r) return []; const out = []; r.b.forEach(b => { if (b[0] === 'def') out.push({ id: L.id + '|d|' + GC.plain(b[1]), L, kind: 'Definition', front: b[1], back: b[2] }); else if (b[0] === 'thm' && b[1]) out.push({ id: L.id + '|t|' + GC.plain(b[1]), L, kind: 'Theorem', front: b[1], back: b[2] }); }); r.f.forEach(f => { if (f[1]) out.push({ id: L.id + '|f|' + f[0], L, kind: 'Formula', front: f[1], backTex: f[0], mixed: f[2] }); }); return out; };
  let deck = [], curC = null, flipped = false, stats = { ok: 0, again: 0, total: 0 }, root = null;
  async function cards(v, h) {
    document.title = 'Flashcards · Fresh Beyond';
    const want = h.split('/')[1] || '', stages = GC.IDX.stages, T0 = stages.flatMap(S => S.topics).find(T => T.hash === want);
    let S = T0 ? T0.stage : stages.find(s => s.hash === want) || (GC.BY[store.get('bx.last', '')] || {}).stage || stages.find(s => s.hash === 'calc1') || stages[0], T = T0 || null;
    v.innerHTML = `<div class="page fc">${GC.crumbs([['', 'Flashcards']])}<header class="page-head"><h1>Flashcards</h1><p>Every definition, theorem and formula from the lectures. Say the answer in your head, flip the card, then be honest: <b>Got it</b> or <b>Again</b>. The ones you miss come back sooner.</p></header>
      <div class="fc-bar"><label class="sr" for="fcS">Course</label><select id="fcS">${GC.IDX.sections.map(X => `<optgroup label="${esc(X.title)}">${stages.filter(s => s.sec === X.id && s.all.length).map(s => `<option value="${s.hash}"${s === S ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</optgroup>`).join('')}</select><label class="sr" for="fcT">Topic</label><select id="fcT"></select></div>
      <div id="fcHere"><p class="fine">Loading the cards…</p></div></div>`;
    root = $('#fcHere');
    const fill = async () => {
      await GC.stageData(S).catch(() => { }); if (!$('#fcT')) return;
      $('#fcT').innerHTML = `<option value="">All topics</option>` + S.topics.map(t => `<option value="${t.hash}"${T === t ? ' selected' : ''}>${esc(t.n)}. ${esc(t.title)} (${t.lectures.flatMap(cardsOf).length})</option>`).join('');
      start((T ? T.lectures : S.all).flatMap(cardsOf));
    };
    $('#fcS').addEventListener('change', e => { S = stages.find(s => s.hash === e.target.value); T = null; fill(); });
    $('#fcT').addEventListener('change', e => { T = S.topics.find(t => t.hash === e.target.value) || null; start((T ? T.lectures : S.all).flatMap(cardsOf)); });
    fill();
  }
  function start(E) { const pri = c => (box[c.id] || 0) + Math.random() * 0.9; deck = E.slice().sort((a, b) => pri(a) - pri(b)).slice(0, 20); stats = { ok: 0, again: 0, total: deck.length, all: E }; curC = deck.shift() || null; flipped = false; drawC(); }
  function face(c, back) {
    const tag = `<span class="fc-tag">${esc(c.kind)} · ${esc(c.L.code)} ${esc(c.L.title)}</span>`;
    return back ? `${tag}<div class="fc-word">${il(c.front)}</div><div class="fc-def">${c.backTex ? GC.fTex(c.backTex, c.mixed) : il(c.back)}</div>`
      : `${tag}<div class="fc-front">${il(c.front)}</div><p class="fc-hint">${c.kind === 'Formula' ? 'Write the formula' : c.kind === 'Theorem' ? 'State the theorem' : 'Give the definition'}, then tap to flip (or press Space)</p>`;
  }
  function drawC() {
    const here = root && root.isConnected ? root : null; if (!here) return;
    if (!curC) { here.innerHTML = stats.total ? `<div class="fc-done panel"><h2>Deck finished</h2><p><b>${stats.ok}</b> got it first time · <b>${stats.again}</b> to practise again</p><button type="button" class="btn" data-fc="again">Another 20 cards</button></div>` : '<div class="panel empty"><h2>No cards yet</h2><p>Cards appear here as the lectures of this course are published.</p></div>'; return; }
    const lv = box[curC.id] || 0;
    here.innerHTML = `<div class="fc-meta"><span>${stats.total - deck.length} / ${stats.total}</span><span class="fc-lv" aria-label="${lv} of 4 known">${'●'.repeat(Math.min(4, lv))}${'○'.repeat(4 - Math.min(4, lv))}</span></div>
      <button type="button" class="fc-card${flipped ? ' is-back' : ''}" data-fc="flip" aria-live="polite">${face(curC, flipped)}</button>
      <div class="fc-btns">${flipped ? '<button type="button" class="btn ghost" data-fc="no">Again</button><button type="button" class="btn" data-fc="yes">Got it</button>' : '<button type="button" class="btn" data-fc="flip">Flip</button>'}</div>`;
  }
  function fcAct(a) {
    if (a === 'flip') { flipped = !flipped; drawC(); return; }
    if (a === 'again') { start(stats.all || []); return; }
    if (!curC) return;
    if (a === 'yes') { box[curC.id] = Math.min(4, (box[curC.id] || 0) + 1); if (!curC.again) stats.ok++; }
    if (a === 'no') { box[curC.id] = 0; if (!curC.again) stats.again++; curC.again = true; deck.splice(Math.min(deck.length, 3), 0, curC); }
    saveBox(); curC = deck.shift() || null; flipped = false; drawC();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (b) fcAct(b.dataset.fc); });
  document.addEventListener('keydown', e => { if (!curC || !root || !root.isConnected || (e.target.matches && e.target.matches('input, textarea, select'))) return; if (e.key === ' ') { e.preventDefault(); fcAct('flip'); } else if (flipped && (e.key === 'ArrowRight' || e.key === '2')) fcAct('yes'); else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) fcAct('no'); });
  // in each lecture: the key terms and formulas, with a link to their flashcards
  function keyBlock(L) {
    const body = $('#lectBody'); if (!body || $('.kt-block', body)) return; const at = $('.done-row', body), C = cardsOf(L).filter(c => c.kind !== 'Formula'); if (!at || !C.length) return;
    const sec = document.createElement('section'); sec.className = 'block kt-block';
    sec.innerHTML = `<h2>Key terms <a class="chip" href="#flashcards/${L.topic.hash}">Flashcards for this topic</a></h2><div class="kt-list">${C.map(c => `<details class="kt"><summary><b>${il(c.front)}</b><span>${esc(c.kind)}</span></summary><div class="kt-body">${il(c.back)}</div></details>`).join('')}</div>`;
    at.parentNode.insertBefore(sec, at);
  }

  window.Revise = { card, itemsOf, item: el => REG.get(el.dataset.src + '|' + el.dataset.k + '|' + el.dataset.i), page, cards, cardsOf, open: ids => reviseNow(ids && ids.length ? ids : recent(Object.keys(R.L), 3)), record: () => R };
})();
