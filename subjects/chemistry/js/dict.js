/* Quilio: Dictionary (#dictionary) and Flashcards (#flashcards), plus a "Key terms" block in every lecture.
   Rich entries come from window.QDICT (dict-igcse.js …). Levels without their own list yet use the definitions written in the lectures. */
(function () {
  'use strict';
  const GC = window.GC; if (!GC) return;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const il = s => (GC.inline ? GC.inline(s) : esc(s)), plain = s => (GC.plain ? GC.plain(s) : String(s));
  const norm = s => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const STAGES = () => GC.IDX ? GC.IDX.stages : [];
  const stageOf = id => STAGES().find(S => S.id === id);

  /* ---------- building the word list ---------- */
  const extra = {}; // stage id -> entries taken from lecture definitions
  function rich(stage) { return (window.QDICT || []).filter(e => e.s === stage); }
  // The dictionary and the old Definitions page are one now: a word with a rich entry also carries the exact
  // definition from its lecture (xd), so the wording worth learning word for word is never lost.
  function entries(stage) {
    const R = rich(stage), X = extra[stage] || [], byX = new Map(X.map(e => [norm(e.t), e])), have = new Set(R.map(e => norm(e.t)));
    R.forEach(e => { const x = byX.get(norm(e.t)); if (x) { e.xd = x.d; e.xl = x.l; e.l = [...new Set((e.l || []).concat(x.l))]; } });
    return R.concat(X.filter(e => !have.has(norm(e.t))));
  }
  function loadDefs(S) {
    if (extra[S.id]) return Promise.resolve(extra[S.id]);
    return GC.stageData(S).then(() => { const map = {};
      S.all.forEach(L => (L.defs || []).forEach(([t, d]) => { const k = norm(t); if (!map[k]) map[k] = { s: S.id, t: plain(t), d, l: [L.id], c: [], e: '', see: [], alt: [], fromLec: true }; else { if (!map[k].l.includes(L.id)) map[k].l.push(L.id); if (norm(d) !== norm(map[k].d) && !map[k].alt.some(a => norm(a[1]) === norm(d))) map[k].alt.push([L.id, d]); } }));
      return (extra[S.id] = Object.values(map)); });
  }
  const topicsOf = e => [...new Set(e.l.map(id => GC.BY[id]).filter(Boolean).map(L => L.topic))];
  const key = e => e.s + '|' + norm(e.t);

  /* ---------- the dictionary page ---------- */
  let dStage = 'igcse', dQ = '', dTopic = '', dSel = '';
  function page(view, h) {
    const m = /^dictionary(?:\/([a-z0-9]+))?(?:\/(.+))?$/.exec(h || ''); if (m && m[1] && stageOf(m[1])) dStage = m[1]; if (m && m[2]) dSel = decodeURIComponent(m[2]);
    view.innerHTML = `<div class="page dx">${crumb('Dictionary')}<header class="page-head"><h1>Dictionary</h1><p>Every key term and every definition from the lectures, in one place: what it means, the exact wording to learn word for word, which topic it belongs to, and the facts that go with it. Click a word to open it, or use <a href="#flashcards">Flashcards</a> for quick revision.</p></header>
      <div class="dx-bar"><input type="search" id="dxQ" placeholder="Search a word or a definition" autocomplete="off" value="${esc(dQ)}"><div class="seg" id="dxStage">${STAGES().map(S => `<button type="button" data-v="${S.id}" class="${S.id === dStage ? 'is-on' : ''}">${S.label}</button>`).join('')}</div><select id="dxTopic"><option value="">All topics</option></select></div>
      <div class="dx-az" id="dxAZ"></div><div class="dx-main"><div class="dx-list" id="dxList"><p class="def-wait">Loading…</p></div><article class="dx-card panel" id="dxCard"></article></div></div>`;
    $('#dxQ').addEventListener('input', e => { dQ = e.target.value; list(); });
    $('#dxStage').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; dStage = b.dataset.v; dTopic = ''; dSel = ''; $$('#dxStage button').forEach(x => x.classList.toggle('is-on', x === b)); fill(); });
    $('#dxTopic').addEventListener('change', e => { dTopic = e.target.value; list(); });
    $('#dxList').addEventListener('click', e => { const a = e.target.closest('[data-t]'); if (!a) return; e.preventDefault(); dSel = a.dataset.t; list(); show(); if (window.matchMedia('(max-width: 820px)').matches) $('#dxCard').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    $('#dxCard').addEventListener('click', e => { const a = e.target.closest('[data-see]'); if (!a) return; e.preventDefault(); const t = a.dataset.see, hit = entries(dStage).find(x => norm(x.t) === norm(t)); if (hit) { dSel = hit.t; dQ = ''; $('#dxQ').value = ''; list(); show(); } });
    $('#dxAZ').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const el = $(`#dxList [data-l="${b.dataset.l}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
    fill();
  }
  function fill() {
    const S = stageOf(dStage); if (!S) return; const ready = () => {
      const E = entries(dStage), tops = [...new Set(E.flatMap(topicsOf))].sort((a, b) => +a.n - +b.n);
      $('#dxTopic').innerHTML = '<option value="">All topics</option>' + tops.map(T => `<option value="${T.hash}" ${T.hash === dTopic ? 'selected' : ''}>${T.n}. ${esc(T.title)}</option>`).join('');
      list(); show(); };
    if (rich(dStage).length) ready();
    loadDefs(S).then(() => { if ($('#dxList')) ready(); }).catch(() => { if (!rich(dStage).length && $('#dxList')) $('#dxList').innerHTML = '<p class="def-wait">Could not load the words. Check your connection.</p>'; });
  }
  function filtered() {
    const q = norm(dQ); return entries(dStage).filter(e => (!dTopic || topicsOf(e).some(T => T.hash === dTopic)) && (!q || norm(e.t).includes(q) || norm(e.d).includes(q) || (e.xd && norm(e.xd).includes(q)))).sort((a, b) => plain(a.t).localeCompare(plain(b.t)));
  }
  function list() {
    const box = $('#dxList'); if (!box) return; const E = filtered(); let last = '';
    if (!dSel || !E.some(e => e.t === dSel)) dSel = E[0] ? E[0].t : '';
    box.innerHTML = E.length ? E.map(e => { const L = plain(e.t)[0].toUpperCase(), head = L !== last ? `<h4 data-l="${L}">${L}</h4>` : ''; last = L;
      return `${head}<a href="#dictionary" data-t="${esc(e.t)}" class="${e.t === dSel ? 'is-on' : ''}"><b>${esc(plain(e.t))}</b><span>${esc(plain(e.d)).slice(0, 80)}${plain(e.d).length > 80 ? '…' : ''}</span></a>`; }).join('') : '<p class="def-wait">No words match.</p>';
    const letters = [...new Set(E.map(e => plain(e.t)[0].toUpperCase()))]; $('#dxAZ').innerHTML = letters.map(l => `<button type="button" data-l="${l}">${l}</button>`).join('');
    $('#dxStage') && $$('#dxStage button').forEach(b => { const n = entries(b.dataset.v).length; b.title = n ? n + ' words' : ''; });
    const on = $('#dxList a.is-on'); if (on && box.scrollHeight > box.clientHeight) { const r = on.offsetTop - box.clientHeight / 2; if (on.offsetTop < box.scrollTop + 30 || on.offsetTop > box.scrollTop + box.clientHeight - 40) box.scrollTop = Math.max(0, r); }
    show();
  }
  function show() {
    const card = $('#dxCard'); if (!card) return; const e = entries(dStage).find(x => x.t === dSel); if (!e) { card.innerHTML = '<p class="def-wait">Pick a word.</p>'; return; }
    const S = stageOf(e.s), Ls = e.l.map(id => GC.BY[id]).filter(Boolean);
    card.innerHTML = `<p class="kicker">${esc(S ? S.label : '')} · ${topicsOf(e).map(T => esc(T.n + ' ' + T.title)).join(' · ')}</p><h2>${esc(plain(e.t))}</h2>
      <div class="dx-def">${il(e.d)}</div>
      ${e.xd && norm(e.xd) !== norm(e.d) ? `<div class="dx-exam"><span class="lbl">Learn this word for word</span><p>${il(e.xd)}</p></div>` : e.fromLec ? `<p class="dx-wfw">✍️ This is the lecture definition: learn it word for word.</p>` : ''}
      ${(e.alt || []).length ? `<h3>Also written as</h3><ul>${e.alt.map(a => { const L = GC.BY[a[0]]; return `<li>${il(a[1])}${L ? ` <small>(${esc(L.stage.label)} ${esc(L.code)})</small>` : ''}</li>`; }).join('')}</ul>` : ''}
      ${e.c.length ? `<h3>Characteristics and key facts</h3><ul>${e.c.map(c => `<li>${il(c)}</li>`).join('')}</ul>` : ''}
      ${e.e ? `<h3>Example</h3><p class="dx-ex">${il(e.e)}</p>` : ''}
      ${e.see.length ? `<h3>See also</h3><div class="dx-see">${e.see.map(t => `<a href="#dictionary" class="chip" data-see="${esc(t)}">${esc(t)}</a>`).join('')}</div>` : ''}
      <h3>In the lectures</h3><div class="dx-lec">${Ls.map(L => `<a href="#${L.id}" class="chip">${esc(L.stage.label)} ${esc(L.code)} · ${esc(L.title)}</a>`).join('')}</div>
`;
  }
  const crumb = t => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#chemistry">Chemistry</a><span>${t}</span></nav>`;

  /* ---------- flashcards ---------- */
  const FK = 'gc.fc';
  let box = {}; try { box = JSON.parse(localStorage.getItem(FK) || '{}'); } catch (e) { }
  const saveBox = () => { try { localStorage.setItem(FK, JSON.stringify(box)); } catch (e) { } };
  let fStage = 'igcse', fTopic = '', fMode = 'term', deck = [], cur = null, flipped = false, stats = { ok: 0, again: 0 };
  function cards(view) {
    view.innerHTML = `<div class="page fc">${crumb('Flashcards')}<header class="page-head"><h1>Flashcards</h1><p>Quick revision. Say the answer in your head, flip the card, then be honest: <b>Got it</b> or <b>Again</b>. Words you miss come back sooner. Your progress stays on this device.</p></header>
      <div class="dx-bar"><div class="seg" id="fcStage">${STAGES().map(S => `<button type="button" data-v="${S.id}" class="${S.id === fStage ? 'is-on' : ''}">${S.label}</button>`).join('')}</div><select id="fcTopic"><option value="">All topics</option></select>
      <div class="seg" id="fcMode"><button type="button" data-v="term" class="${fMode === 'term' ? 'is-on' : ''}">Word → meaning</button><button type="button" data-v="def" class="${fMode === 'def' ? 'is-on' : ''}">Meaning → word</button></div></div>
      <div id="fcHere"><p class="def-wait">Loading…</p></div></div>`;
    $('#fcStage').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fStage = b.dataset.v; fTopic = ''; $$('#fcStage button').forEach(x => x.classList.toggle('is-on', x === b)); prep(); });
    $('#fcMode').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fMode = b.dataset.v; $$('#fcMode button').forEach(x => x.classList.toggle('is-on', x === b)); draw(); });
    $('#fcTopic').addEventListener('change', e => { fTopic = e.target.value; start(); });
    prep();
  }
  function prep() {
    const S = stageOf(fStage); if (!S) return; const go = () => { const E = entries(fStage), tops = [...new Set(E.flatMap(topicsOf))].sort((a, b) => +a.n - +b.n);
      $('#fcTopic').innerHTML = '<option value="">All topics (' + E.length + ')</option>' + tops.map(T => `<option value="${T.hash}" ${T.hash === fTopic ? 'selected' : ''}>${T.n}. ${esc(T.title)} (${E.filter(e => topicsOf(e).includes(T)).length})</option>`).join(''); start(); };
    if (rich(fStage).length) go(); loadDefs(S).then(() => { if ($('#fcHere')) go(); }).catch(() => { });
  }
  function makeDeck(E) { const pri = e => (box[key(e)] || 0) + Math.random() * 0.9; return E.slice().sort((a, b) => pri(a) - pri(b)).slice(0, 20); }
  function start(E) { E = E || entries(fStage).filter(e => !fTopic || topicsOf(e).some(T => T.hash === fTopic)); deck = makeDeck(E); stats = { ok: 0, again: 0, total: deck.length }; next(); }
  function next() { cur = deck.shift() || null; flipped = false; draw(); }
  function cardHTML(e, back) {
    const T = topicsOf(e)[0], tag = T ? `<span class="fc-tag">${esc(T.n + ' ' + T.title)}</span>` : '';
    const word = `<div class="fc-word">${esc(plain(e.t))}</div>`, mean = `<div class="fc-def">${il(e.d)}</div>${e.c.length ? `<ul>${e.c.slice(0, 3).map(c => `<li>${il(c)}</li>`).join('')}</ul>` : ''}${e.e ? `<p class="fc-ex">${il(e.e)}</p>` : ''}`;
    const front = fMode === 'term' ? word : `<div class="fc-def">${il(e.d)}</div>`, rear = word + mean;
    return `${tag}${back ? rear : front}${back ? '' : '<p class="fc-hint">Tap the card (or press Space) to flip</p>'}`;
  }
  function draw(root) {
    const here = root || $('#fcHere'); if (!here) return;
    if (!cur) { here.innerHTML = stats.total ? `<div class="fc-done panel"><h2>Deck finished 🎉</h2><p><b>${stats.ok}</b> got it first time · <b>${stats.again}</b> to practise again</p><button type="button" class="btn" data-fc="again">Another 20 cards</button></div>` : '<p class="def-wait">No cards here yet.</p>'; return; }
    const left = deck.length + 1, lv = box[key(cur)] || 0;
    here.innerHTML = `<div class="fc-meta"><span>${stats.total - left + 1} / ${stats.total}${deck.some(d => d.again) ? '' : ''}</span><span class="fc-lv">${'●'.repeat(lv)}${'○'.repeat(4 - Math.min(4, lv))} known</span></div>
      <button type="button" class="fc-card panel${flipped ? ' is-back' : ''}" data-fc="flip" aria-live="polite">${cardHTML(cur, flipped)}</button>
      <div class="fc-btns">${flipped ? '<button type="button" class="btn ghost" data-fc="no">↺ Again</button><button type="button" class="btn" data-fc="yes">✓ Got it</button>' : '<button type="button" class="btn" data-fc="flip">Flip</button>'}</div>`;
  }
  function act(a, root) {
    if (a === 'flip') { flipped = !flipped; draw(root); return; }
    if (a === 'again') { start(root ? root._deck : null); draw(root); return; }
    if (!cur) return; const k = key(cur);
    if (a === 'yes') { box[k] = Math.min(4, (box[k] || 0) + 1); if (!cur.again) stats.ok++; }
    if (a === 'no') { box[k] = 0; if (!cur.again) stats.again++; cur.again = true; deck.splice(Math.min(deck.length, 3), 0, cur); }
    saveBox(); cur = deck.shift() || null; flipped = false; draw(root);
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; const pop = b.closest('.fc-pop'); act(b.dataset.fc, pop ? $('.fc-pop-in', pop) : null); });
  document.addEventListener('keydown', e => { if (!cur || !($('#fcHere') || $('.fc-pop'))) return; if (e.target.matches && e.target.matches('input, textarea, select')) return;
    const root = $('.fc-pop') ? $('.fc-pop .fc-pop-in') : null;
    if (e.key === ' ') { e.preventDefault(); act('flip', root); } else if (flipped && (e.key === 'ArrowRight' || e.key === '2')) act('yes', root); else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) act('no', root); else if (e.key === 'Escape' && $('.fc-pop')) closePop(); });

  /* ---------- in each lecture: key terms + flashcards ---------- */
  function lectureTerms(L) {
    const R = (window.QDICT || []).filter(e => e.l.includes(L.id)), have = new Set(R.map(e => norm(e.t)));
    (L.defs || []).forEach(([t, d]) => { if (!have.has(norm(t))) { have.add(norm(t)); R.push({ s: L.stage.id, t: plain(t), d, l: [L.id], c: [], e: '', see: [], fromLec: true }); } });
    return R;
  }
  function addBlock() {
    const c = GC.cur && GC.cur(); if (!c) return; const L = c.L, body = $('#lectBody'); if (!body || $('.kt-block', body)) return; const at = $('.done-row', body); if (!at) return;
    const T = lectureTerms(L); if (!T.length) return;
    const sec = document.createElement('section'); sec.className = 'block kt-block';
    sec.innerHTML = `<h2>Key terms <button type="button" class="chip" data-kt="fc">🃏 Flashcards (${T.length})</button> <a class="chip" href="#dictionary/${L.stage.id}">Open the dictionary</a></h2>
      <div class="kt-list">${T.map(e => `<details class="kt"><summary><b>${esc(plain(e.t))}</b><span>${esc(plain(e.d)).slice(0, 90)}${plain(e.d).length > 90 ? '…' : ''}</span></summary><div class="kt-body"><p>${il(e.d)}</p>${e.c.length ? `<ul>${e.c.map(x => `<li>${il(x)}</li>`).join('')}</ul>` : ''}${e.e ? `<p class="dx-ex">${il(e.e)}</p>` : ''}</div></details>`).join('')}</div>`;
    at.parentNode.insertBefore(sec, at);
    sec.querySelector('[data-kt="fc"]').addEventListener('click', () => openPop(T, `${L.stage.label} ${L.code} · ${L.title}`));
  }
  function openPop(T, title) {
    closePop(); const d = document.createElement('div'); d.className = 'fc-pop';
    d.innerHTML = `<div class="fc-pop-card panel" role="dialog" aria-modal="true" aria-label="Flashcards"><header><b>🃏 ${esc(title)}</b><button type="button" class="icon-btn" data-pop="x" aria-label="Close">✕</button></header><div class="fc-pop-in"></div></div>`;
    document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-pop="x"]')) closePop(); });
    const root = $('.fc-pop-in', d); root._deck = T; fMode = 'term'; deck = makeDeck(T); stats = { ok: 0, again: 0, total: deck.length }; cur = deck.shift() || null; flipped = false; draw(root);
  }
  function closePop() { const p = $('.fc-pop'); if (p) p.remove(); if (!$('#fcHere')) cur = null; }
  window.addEventListener('gc-view', () => setTimeout(addBlock, 60));
  window.addEventListener('hashchange', closePop);

  window.Dict = { page, cards, entries, lectureTerms };

  const st = document.createElement('style');
  st.textContent = `
.dx-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:6px 0 12px}
.dx-bar input[type=search]{flex:1 1 240px;height:40px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font:inherit;background:#fff}
.dx-bar select{height:40px;border:1px solid var(--line);border-radius:12px;padding:0 10px;font:inherit;background:#fff;max-width:100%}
.dx-az{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px}.dx-az button{border:1px solid var(--line-2);background:#fff;border-radius:8px;width:30px;height:28px;font:600 12.5px var(--sans,inherit);cursor:pointer;color:var(--ink-2)}
.dx-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:16px;align-items:start}
.dx-list{position:relative;max-height:72vh;overflow:auto;border:1px solid var(--line-2);border-radius:16px;background:#fff;padding:6px}
.dx-list h4{position:sticky;top:-6px;background:#fff;margin:0;padding:8px 10px 4px;font-size:12px;color:var(--ink-3);letter-spacing:.08em}
.dx-list a{display:grid;gap:2px;padding:9px 12px;border-radius:10px;text-decoration:none;color:inherit}.dx-list a:hover{background:rgba(10,36,64,.04)}
.dx-list a.is-on{background:var(--accent,#0b5fca);color:#fff}.dx-list a.is-on span{color:rgba(255,255,255,.85)}
.dx-list a b{font-size:14.5px}.dx-list a span{font-size:12.5px;color:var(--ink-3);line-height:1.35}
.dx-card{position:sticky;top:84px;padding:22px 24px}.dx-card h2{font-size:30px;margin:4px 0 10px}.dx-card h3{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);margin:18px 0 6px}
.dx-def{font-size:17px;line-height:1.55}.dx-card ul{margin:0;padding-left:20px;line-height:1.6}.dx-ex{background:rgba(217,165,32,.1);border:1px solid rgba(217,165,32,.35);border-radius:10px;padding:8px 12px;font-weight:600;margin:0}
.dx-see,.dx-lec{display:flex;flex-wrap:wrap;gap:6px}.dx-lec .chip{height:auto;min-height:32px;padding-top:5px;padding-bottom:5px;white-space:normal;max-width:100%;line-height:1.3}
@media (max-width:820px){.dx-main{grid-template-columns:minmax(0,1fr)}.dx-list{max-height:42vh}.dx-card{position:static}}
.fc-meta{display:flex;justify-content:space-between;max-width:640px;margin:6px auto 8px;font-size:13px;color:var(--ink-3)}.fc-lv{letter-spacing:2px;color:#1f8a4c}
.fc-card{display:block;width:100%;max-width:640px;min-height:280px;margin:0 auto;padding:30px 28px;text-align:left;border:1px solid var(--line-2);border-radius:22px;cursor:pointer;font:inherit;color:inherit;background:#fff;box-shadow:0 10px 30px rgba(10,36,64,.08);transition:transform .25s}
.fc-card:hover{transform:translateY(-2px)}.fc-card.is-back{background:linear-gradient(180deg,#f7fbff,#fff)}
.fc-tag{display:inline-block;font-size:11.5px;font-weight:600;padding:3px 10px;border-radius:99px;background:rgba(10,36,64,.07);color:var(--ink-2);margin-bottom:14px}
.fc-word{font-size:34px;font-weight:600;line-height:1.2;margin:28px 0 10px;text-align:center}.fc-card.is-back .fc-word{font-size:24px;text-align:left;margin:4px 0 10px}
.fc-def{font-size:18px;line-height:1.55}.fc-card ul{margin:10px 0 0;padding-left:20px;line-height:1.55;font-size:15px}.fc-ex{margin:12px 0 0;font-weight:600;font-size:14.5px;color:var(--ink-2)}
.fc-hint{margin:26px 0 0;text-align:center;font-size:12.5px;color:var(--ink-3)}
.fc-btns{display:flex;gap:10px;justify-content:center;margin:14px auto 0;max-width:640px}.fc-btns .btn{min-width:140px}
.fc-done{max-width:640px;margin:10px auto;padding:30px;text-align:center}
.fc-pop{position:fixed;inset:0;background:rgba(10,20,35,.45);z-index:80;display:grid;place-items:center;padding:16px}
.fc-pop-card{width:min(700px,100%);max-height:92vh;overflow:auto;padding:16px 18px 20px;border-radius:22px;background:#f6f9fc}
.fc-pop-card header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px}
.kt-block h2 .chip{vertical-align:middle;margin-left:6px}
.kt-list{display:grid;gap:6px}.kt{border:1px solid var(--line-2);border-radius:12px;background:#fff}
.kt>summary{cursor:pointer;list-style:none;display:grid;grid-template-columns:minmax(120px,auto) minmax(0,1fr);gap:12px;padding:10px 14px;align-items:baseline}.kt>summary::-webkit-details-marker{display:none}
.kt>summary span{font-size:13.5px;color:var(--ink-3)}.kt[open]>summary span{display:none}
.kt-body{padding:0 14px 12px}.kt-body p{margin:0 0 6px}.kt-body ul{margin:0 0 8px;padding-left:20px;line-height:1.55}
@media (max-width:640px){.kt>summary{grid-template-columns:minmax(0,1fr)}}`;
  document.head.appendChild(st);
})();
