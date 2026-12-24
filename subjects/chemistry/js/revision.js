/* Quilio: Revision (#flashcards). Build a flashcard deck from your weak spots, chosen topics or a whole level,
   then test yourself. Every definition, must-know mark-scheme point, multiple-choice question, written question
   and calculation in the lectures becomes a card. Cards you know come back later (spaced repetition: 1, 3, 7, 16,
   35 days); cards you miss come back the same session. Progress lives in this browser (localStorage "gc.rev"). */
(function () {
  'use strict';
  const GC = window.GC; if (!GC || !GC.stageData) return;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tidy = s => String(s == null ? '' : s).replace(/⟦([^⟧]*)⟧/g, (m, x) => '(' + x.replace(/¦/g, '|') + ')').replace(/\s*¦\s*/g, '  |  ');
  const il = s => (GC.inline ? GC.inline(tidy(s)) : esc(tidy(s)));
  const plain = s => (GC.plain ? GC.plain(s) : String(s));
  const norm = s => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const KEY = 'gc.rev', DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const STAGES = () => (GC.IDX ? GC.IDX.stages : []);

  let mem = {}; try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { mem = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } };
  const pref = mem._p || (mem._p = { stage: 'igcse', mode: 'smart', topics: [], kinds: ['def', 'must', 'mcq', 'written', 'calc'], size: 20 });

  // the five kinds of card, shown as little periodic-table tiles
  const KIND = {
    def: { sym: 'Df', name: 'Definition', col: '#16a37f', hint: 'Say the definition word for word' },
    must: { sym: 'Mk', name: 'Must know', col: '#1673dc', hint: 'Give the mark-scheme wording' },
    mcq: { sym: 'Mc', name: 'Multiple choice', col: '#f09a2e', hint: 'Pick an answer, then flip' },
    written: { sym: 'Wr', name: 'Written', col: '#5b55df', hint: 'List the marking points' },
    calc: { sym: 'Ca', name: 'Calculation', col: '#b0388c', hint: 'Work it out on paper first' }
  };
  const ORDER = ['def', 'must', 'mcq', 'written', 'calc'];

  /* ---------- building the cards of a level ---------- */
  const built = {};
  function build(S) {
    if (built[S.id]) return Promise.resolve(built[S.id]);
    return GC.stageData(S).then(G => {
      const out = [], seen = new Set();
      S.all.forEach(L => {
        const g = G[L.id] || {}, T = L.topic;
        const add = (kind, i, front, back, extra) => out.push(Object.assign({ id: kind[0] + ':' + L.id + ':' + i, kind, L, T, front, back }, extra || {}));
        (L.defs || []).forEach(([t, d], i) => { seen.add(norm(t)); add('def', i, `<span class="rq-term">${il(t)}</span>`, `<p class="rq-lead">${il(t)}</p><p>${il(d)}</p>`); });
        (g.m || []).forEach(([p, a], i) => add('must', i, il(p), `<p>${il(a)}</p>`));
        (g.c || []).forEach((c, i) => add('mcq', i, `${il(c.q)}<ol class="rq-opts">${(c.o || []).map(o => `<li>${il(o)}</li>`).join('')}</ol>`,
          `<p class="rq-lead"><b>${'ABCDEFG'[c.a]}</b> ${il((c.o || [])[c.a])}</p>${c.y ? `<p class="rq-why">${il(c.y)}</p>` : ''}`));
        (g.q || []).forEach((q, i) => add('written', i, `${il(q.q)} <em class="rq-mk">[${q.k || (q.p || []).length}]</em>`,
          `<ul class="rq-pts">${(q.p || []).map(p => `<li>${il(p[0])}</li>`).join('')}</ul>${q.a ? `<p class="rq-why"><b>Model answer.</b> ${il(q.a)}</p>` : ''}`));
        (g.n || []).forEach((n, i) => add('calc', i, il(n.q),
          `<p class="rq-lead">${il((n.a || []).join(' or '))}</p>${(n.st || []).length ? `<ol class="rq-steps">${n.st.map(s => `<li>${il(s.replace(/^[ABCM]\d\s+/, ''))}</li>`).join('')}</ol>` : ''}`));
      });
      // rich dictionary words for this level that no lecture defines
      (window.QDICT || []).filter(e => e.s === S.id && !seen.has(norm(e.t))).forEach(e => {
        const L = GC.BY && (e.l || []).map(id => GC.BY[id]).find(Boolean); if (!L) return;
        out.push({ id: 'x:' + S.id + ':' + norm(e.t), kind: 'def', L, T: L.topic, front: `<span class="rq-term">${il(e.t)}</span>`,
          back: `<p class="rq-lead">${il(e.t)}</p><p>${il(e.d)}</p>${(e.c || []).length ? `<ul class="rq-pts">${e.c.slice(0, 3).map(c => `<li>${il(c)}</li>`).join('')}</ul>` : ''}` });
      });
      return (built[S.id] = out);
    });
  }

  const st = c => mem[c.id];   // [box, due, lapses]
  const isDue = c => st(c) && st(c)[1] <= Date.now();
  const isWeak = c => st(c) && (st(c)[0] <= 1 || st(c)[2] >= 2);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // lectures from the Tracker record: wrong answers first, then lectures studied
  function studied() {
    let R = null; try { R = JSON.parse(localStorage.getItem('gc.rec') || 'null'); } catch (e) { }
    const L = (R && R.L) || {}, wrong = {}, seen = {};
    Object.entries(L).forEach(([id, r]) => { seen[id] = 1; Object.values(r.q || {}).forEach(v => { if (v && v[0] === 0) wrong[id] = (wrong[id] || 0) + 1; }); });
    return { wrong, seen };
  }
  function deckOf(all) {
    const ok = all.filter(c => pref.kinds.includes(c.kind)), n = pref.size || 1e5;
    if (pref.mode === 'topics') {
      const pool = ok.filter(c => pref.topics.includes(c.T.hash)), rank = c => (isDue(c) || isWeak(c) ? 0 : !st(c) ? 1 : 2);
      return shuffle(pool).sort((a, b) => rank(a) - rank(b)).slice(0, n);
    }
    if (pref.mode === 'all') return shuffle(ok.slice()).slice(0, n);
    const rec = studied();
    const due = shuffle(ok.filter(isDue)).sort((a, b) => st(a)[0] - st(b)[0]);
    const weak = shuffle(ok.filter(c => isWeak(c) && !isDue(c)));
    const fromWrong = shuffle(ok.filter(c => !st(c) && rec.wrong[c.L.id])).sort((a, b) => rec.wrong[b.L.id] - rec.wrong[a.L.id]);
    const fromSeen = shuffle(ok.filter(c => !st(c) && rec.seen[c.L.id]));
    // the rest in syllabus order (a beginner starts at the start), with each lecture's cards mixed
    const byL = new Map(); ok.forEach(c => { if (!st(c)) { if (!byL.has(c.L)) byL.set(c.L, []); byL.get(c.L).push(c); } });
    const rest = [...byL.values()].flatMap(g => shuffle(g));
    return [...new Set([...due, ...weak, ...fromWrong, ...fromSeen, ...rest])].slice(0, n);
  }

  /* ---------- screens ---------- */
  const tile = (sym, num, name, col) => `<span class="rq-el" style="--c:${col}"><i>${num}</i><b>${sym}</b><small>${name}</small></span>`;
  let run = null, view = null, cards = [], loading = false;

  function setup() {
    const S = STAGES().find(x => x.id === pref.stage) || STAGES()[1] || STAGES()[0];
    const all = cards, due = all.filter(isDue).length, learning = all.filter(c => st(c) && st(c)[0] < 4).length, mastered = all.filter(c => st(c) && st(c)[0] >= 4).length;
    const deck = loading ? [] : deckOf(all), cnt = k => all.filter(c => c.kind === k).length;
    const topics = (S.topics || []);
    const mode = (id, ico, t, s) => `<button type="button" class="rq-mode ${pref.mode === id ? 'on' : ''}" data-mode="${id}"><span class="rq-ico" aria-hidden="true">${ico}</span><b>${t}</b><small>${s}</small></button>`;
    return `<div class="page rq" style="--hue:var(--${S.id})">
      <header class="rq-head">
        <div class="rq-title"><p class="kicker">Revision</p><h1>Flashcards</h1><p>Choose what to revise, flip, and be honest. Missed cards come back soon; known ones come back later.</p></div>
        <div class="rq-tiles">${tile('Du', due, 'Due', '#cf4338')}${tile('Le', learning, 'Learning', '#f09a2e')}${tile('Ms', mastered, 'Mastered', '#16935a')}</div>
      </header>
      <div class="rq-stage" role="tablist" aria-label="Level">${STAGES().map(x => `<button type="button" role="tab" data-stage="${x.id}" aria-selected="${x.id === S.id}" class="${x.id === S.id ? 'on' : ''}" style="--c:var(--${x.id})">${esc(x.label)}</button>`).join('')}</div>
      <div class="rq-modes">
        ${mode('smart', '⚗️', 'Due &amp; weak spots', due ? `${due} due now` : 'your wrong answers first')}
        ${mode('topics', '🧪', 'Choose topics', pref.topics.filter(h => topics.some(T => T.hash === h)).length ? `${pref.topics.filter(h => topics.some(T => T.hash === h)).length} selected` : 'pick one or more')}
        ${mode('all', '⚛️', 'Everything', loading ? 'loading…' : `${all.length.toLocaleString()} cards, shuffled`)}
      </div>
      <div class="rq-topics" ${pref.mode === 'topics' ? '' : 'hidden'}>${topics.map(T => `<button type="button" data-topic="${T.hash}" class="${pref.topics.includes(T.hash) ? 'on' : ''}" aria-pressed="${pref.topics.includes(T.hash)}"><i>${T.n}</i>${esc(T.title)}</button>`).join('')}</div>
      <div class="rq-opts">
        <div class="rq-kinds" aria-label="Card types">${ORDER.map(k => `<button type="button" data-kind="${k}" class="${pref.kinds.includes(k) ? 'on' : ''}" aria-pressed="${pref.kinds.includes(k)}" style="--c:${KIND[k].col}" title="${KIND[k].name}"><b>${KIND[k].sym}</b><span>${KIND[k].name}</span><i>${loading ? '' : cnt(k)}</i></button>`).join('')}</div>
        <div class="rq-seg" aria-label="Cards per round">${[10, 20, 40, 0].map(n => `<button type="button" data-size="${n}" class="${pref.size === n ? 'on' : ''}">${n || 'All'}</button>`).join('')}</div>
      </div>
      <button type="button" class="rq-go" data-start ${deck.length ? '' : 'disabled'}><span class="rq-flask" aria-hidden="true"><i></i><i></i><i></i></span>${loading ? 'Loading cards…' : deck.length ? `Start · ${deck.length} cards` : pref.mode === 'topics' ? 'Choose a topic first' : 'Nothing here: try Everything'}</button>
    </div>`;
  }
  function cardScreen() {
    const d = run.deck, c = d[run.at], K = KIND[c.kind], s = st(c);
    const tag = s ? (s[0] >= 4 ? 'mastered' : s[2] >= 2 ? 'tricky' : 'learning') : 'new';
    const next = GAPS[Math.min(5, (s ? s[0] : 0) + 1)];
    return `<div class="page rq rq-play" style="--hue:var(--${c.L.stage.id});--k:${K.col}">
      <div class="rq-top"><button type="button" class="rq-x" data-quit aria-label="End this round">✕</button>
        <div class="rq-tube" aria-hidden="true"><i style="width:${(run.at / d.length) * 100}%"></i></div><span class="rq-n">${run.at + 1} / ${d.length}</span></div>
      <button type="button" class="rq-card ${run.flipped ? 'flip' : ''}" data-flip aria-label="${run.flipped ? 'Answer side' : 'Flip the card'}">
        <span class="rq-face rq-front"><span class="rq-meta">${tile(K.sym, '', K.name, K.col)}<span class="rq-where">${esc(c.L.code)} · ${esc(c.L.title)}</span><em class="rq-tag t-${tag}">${tag}</em></span>
          <span class="rq-q ${c.kind === 'def' ? 'big' : ''}">${c.front}</span><span class="rq-hint">${K.hint} · tap or space</span></span>
        <span class="rq-face rq-back"><span class="rq-meta">${tile(K.sym, '', 'Answer', K.col)}<span class="rq-where">${esc(c.T.n)}. ${esc(c.T.title)}</span><a class="rq-open" href="#${c.L.id}">Open lecture ↗</a></span><span class="rq-a">${c.back}</span></span>
      </button>
      <div class="rq-rate" ${run.flipped ? '' : 'hidden'}>
        <button type="button" data-rate="0" class="r0"><b>Missed it</b><small>1 · again soon</small></button>
        <button type="button" data-rate="1" class="r1"><b>Shaky</b><small>2 · tomorrow</small></button>
        <button type="button" data-rate="2" class="r2"><b>Knew it</b><small>3 · ${next} ${next === 1 ? 'day' : 'days'}</small></button>
      </div></div>`;
  }
  function doneScreen() {
    const sc = run.score, tot = sc[0] + sc[1] + sc[2], p = tot ? Math.round((sc[2] + sc[1] * 0.5) / tot * 100) : 0;
    return `<div class="page rq rq-done">
      <div class="rq-beaker" style="--p:${p}" aria-hidden="true"><span class="rq-liq"><i></i><i></i><i></i></span></div>
      <p class="rq-pc"><b>${p}%</b> this round</p>
      <h2>${p >= 85 ? 'Reaction complete.' : p >= 60 ? 'Good yield.' : 'Keep heating: go again.'}</h2>
      <p class="rq-sum"><b class="c2">${sc[2]}</b> knew · <b class="c1">${sc[1]}</b> shaky · <b class="c0">${sc[0]}</b> missed</p>
      <div class="rq-end">${run.again.length ? `<button type="button" class="rq-go" data-retry>Retry the ${run.again.length} missed</button>` : ''}<button type="button" class="rq-ghost" data-home>Back to Revision</button></div></div>`;
  }

  function paint() {
    if (!view || !view.isConnected) return;
    view.innerHTML = !run ? setup() : run.at >= run.deck.length ? doneScreen() : cardScreen();
    if (window.renderMathInElement && GC.tex) { /* lecture text is pre-rendered by GC.inline */ }
  }
  function load() {
    const S = STAGES().find(x => x.id === pref.stage) || STAGES()[0]; if (!S) return;
    if (built[S.id]) { cards = built[S.id]; loading = false; paint(); return; }
    loading = true; cards = []; paint();
    build(S).then(C => { if (pref.stage !== S.id) return; cards = C; loading = false; paint(); }).catch(() => { loading = false; if (view) view.innerHTML = '<div class="page rq"><p class="def-wait">Could not load the cards. Check your connection and try again.</p></div>'; });
  }
  function start(deck) { if (!deck.length) return; run = { deck, at: 0, flipped: false, again: [], score: [0, 0, 0] }; paint(); window.scrollTo(0, 0); }
  function flip() { if (!run || run.at >= run.deck.length) return; run.flipped = !run.flipped; const el = $('.rq-card', view); if (el) el.classList.toggle('flip', run.flipped); const r = $('.rq-rate', view); if (r) r.hidden = !run.flipped; }
  function rate(r) {
    if (!run || !run.flipped || run.busy) return;
    const c = run.deck[run.at], s = mem[c.id] || [0, 0, 0];
    if (r === 0) { s[0] = 0; s[1] = Date.now() + 10 * 6e4; s[2]++; run.again.push(c); }
    else if (r === 1) { s[0] = Math.max(1, Math.min(s[0], 2)); s[1] = Date.now() + DAY; }
    else { s[0] = Math.min(5, s[0] + 1); s[1] = Date.now() + GAPS[s[0]] * DAY; }
    run.score[r]++; mem[c.id] = s; save();
    const el = $('.rq-card', view), go = () => { run.busy = false; run.at++; run.flipped = false; paint(); };
    if (el && !RM.matches) { run.busy = true; el.classList.add(r === 0 ? 'out-l' : 'out-r'); setTimeout(go, 230); } else go();
  }

  function onClick(e) {
    if (!view || !view.contains(e.target)) return;
    const x = s => e.target.closest(s); let b;
    if (x('.rq-open')) return;
    if ((b = x('[data-stage]'))) { pref.stage = b.dataset.stage; save(); load(); }
    else if ((b = x('[data-mode]'))) { pref.mode = b.dataset.mode; save(); paint(); }
    else if ((b = x('[data-topic]'))) { const h = b.dataset.topic, i = pref.topics.indexOf(h); if (i < 0) pref.topics.push(h); else pref.topics.splice(i, 1); save(); paint(); }
    else if ((b = x('[data-kind]'))) { const k = b.dataset.kind, i = pref.kinds.indexOf(k); if (i < 0) pref.kinds.push(k); else if (pref.kinds.length > 1) pref.kinds.splice(i, 1); save(); paint(); }
    else if ((b = x('[data-size]'))) { pref.size = +b.dataset.size; save(); paint(); }
    else if (x('[data-start]')) start(deckOf(cards));
    else if (x('[data-flip]')) flip();
    else if ((b = x('[data-rate]'))) rate(+b.dataset.rate);
    else if (x('[data-retry]')) start(shuffle(run.again.slice()));
    else if (x('[data-home]') || x('[data-quit]')) { run = null; paint(); }
  }
  function onKey(e) {
    if (!view || !view.isConnected || !run || !$('.rq', view)) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if ((e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button, a'))) { e.preventDefault(); flip(); }
    else if (e.key === '1' || e.key === '2' || e.key === '3') rate(+e.key - 1);
    else if (e.key === 'Escape') { run = null; paint(); }
  }
  let wired = false;
  function page(v) {
    view = v; run = null;
    if (!wired) { wired = true; document.addEventListener('click', onClick); document.addEventListener('keydown', onKey); }
    load();
  }

  const css = document.createElement('style');
  css.textContent = `
.rq{--k:var(--hue);max-width:900px;margin:0 auto}
.rq-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:18px;margin:8px 0 18px}
.rq-title h1{margin:2px 0 6px;font:600 clamp(36px,5vw,54px)/1 var(--display);letter-spacing:-.03em}
.rq-title p{margin:0;max-width:52ch;color:var(--ink-2)}
.rq-tiles{display:flex;gap:8px}
.rq-el{--c:#1673dc;position:relative;display:grid;place-items:center;align-content:center;width:74px;height:78px;padding-top:6px;border-radius:12px;background:#fff;border:2px solid var(--c);box-shadow:0 8px 20px -12px var(--c);color:var(--c)}
.rq-el i{position:absolute;left:7px;top:5px;font:700 12px/1 var(--mono);font-style:normal;color:var(--ink)}
.rq-el b{font:700 27px/1 var(--display);letter-spacing:-.02em}
.rq-el small{margin-top:4px;font:600 10px/1 var(--display);letter-spacing:.04em;text-transform:uppercase;color:var(--ink-3)}
.rq-stage{display:inline-flex;flex-wrap:wrap;gap:4px;padding:4px;margin-bottom:14px;border-radius:14px;background:rgba(255,255,255,.7);border:1px solid var(--line-2)}
.rq-stage button{border:0;background:none;padding:8px 16px;border-radius:10px;font:600 14px var(--display);color:var(--ink-2);transition:background .2s,color .2s}
.rq-stage button.on{background:var(--c);color:#fff;box-shadow:0 8px 18px -10px var(--c)}
.rq-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.rq-mode{position:relative;overflow:hidden;display:grid;justify-items:start;gap:3px;padding:16px 18px;text-align:left;border:1.5px solid var(--line);border-radius:18px;background:var(--glass);box-shadow:var(--shadow);transition:transform .18s,border-color .2s,box-shadow .2s}
.rq-mode:hover{transform:translateY(-2px)}
.rq-mode b{font:600 16px var(--display)} .rq-mode small{color:var(--ink-3);font-size:12.5px}
.rq-ico{display:grid;place-items:center;width:40px;height:40px;margin-bottom:6px;border-radius:50%;background:var(--tint);font-size:19px}
.rq-mode.on{border-color:var(--hue);box-shadow:0 0 0 4px color-mix(in srgb,var(--hue) 16%,transparent),var(--shadow)}
.rq-mode.on::after{content:"";position:absolute;right:-30px;top:-30px;width:110px;height:110px;opacity:.13;background:radial-gradient(circle,var(--hue) 0 30%,transparent 31%) 0 0/22px 22px}
.rq-topics{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.rq-topics button{display:inline-flex;align-items:center;gap:7px;padding:6px 12px 6px 6px;border-radius:999px;border:1px solid var(--line);background:#fff;font:500 13.5px var(--display);transition:background .15s,color .15s}
.rq-topics i{display:grid;place-items:center;min-width:24px;height:24px;padding:0 4px;border-radius:7px;background:var(--tint);color:var(--hue);font:700 11.5px/1 var(--mono);font-style:normal}
.rq-topics button.on{background:var(--hue);border-color:var(--hue);color:#fff}.rq-topics button.on i{background:rgba(255,255,255,.22);color:#fff}
.rq-opts{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:16px}
.rq-kinds{display:flex;flex-wrap:wrap;gap:6px}
.rq-kinds button{--c:#1673dc;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border-radius:10px;border:1.5px solid var(--line);background:#fff;font:500 12.5px var(--display);color:var(--ink-3);transition:border-color .15s,color .15s,opacity .15s;opacity:.6}
.rq-kinds b{display:grid;place-items:center;width:26px;height:26px;border-radius:6px;border:1.5px solid currentColor;font:700 12px/1 var(--display)}
.rq-kinds i{font:600 11px var(--mono);font-style:normal;color:var(--ink-3)}
.rq-kinds button.on{opacity:1;border-color:var(--c);color:var(--c)}.rq-kinds button.on span{color:var(--ink)}
.rq-seg{display:inline-flex;padding:3px;border-radius:11px;background:rgba(10,36,64,.06)}
.rq-seg button{border:0;background:none;padding:6px 12px;border-radius:8px;font:600 12.5px var(--mono);color:var(--ink-3)}
.rq-seg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 4px rgba(10,36,64,.12)}
.rq-go{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin-top:20px;padding:16px;border:0;border-radius:16px;color:#fff;font:600 17px var(--display);
  background:linear-gradient(110deg,var(--hue),color-mix(in srgb,var(--hue) 60%,#2dd4bf));box-shadow:0 16px 30px -16px var(--hue);transition:transform .15s,filter .2s}
.rq-go:hover:not(:disabled){transform:translateY(-2px);filter:brightness(1.07)}
.rq-go:disabled{background:rgba(10,36,64,.09);color:var(--ink-3);box-shadow:none;cursor:default}
.rq-flask{position:relative;width:20px;height:22px;border:2px solid currentColor;border-top:0;border-radius:2px 2px 9px 9px;clip-path:polygon(30% 0,70% 0,70% 30%,100% 100%,0 100%,30% 30%)}
.rq-flask i{position:absolute;bottom:3px;width:4px;height:4px;border-radius:50%;background:currentColor;opacity:0;animation:rqbub 1.6s infinite}
.rq-flask i:nth-child(1){left:4px}.rq-flask i:nth-child(2){left:9px;animation-delay:.5s}.rq-flask i:nth-child(3){left:13px;animation-delay:1s}
@keyframes rqbub{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}
/* playing */
.rq-top{display:flex;align-items:center;gap:12px;margin:6px 0 16px}
.rq-x{width:38px;height:38px;border-radius:12px;border:1px solid var(--line);background:#fff;color:var(--ink-3)}
.rq-tube{position:relative;flex:1;height:14px;border-radius:999px;border:2px solid rgba(10,36,64,.18);background:rgba(255,255,255,.8);overflow:hidden}
.rq-tube i{position:absolute;left:0;top:0;bottom:0;border-radius:inherit;background:linear-gradient(90deg,color-mix(in srgb,var(--hue) 70%,#fff),var(--hue));transition:width .4s cubic-bezier(.2,.7,.2,1)}
.rq-tube i::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 60%,rgba(255,255,255,.7) 0 2px,transparent 3px) 0 0/14px 10px;animation:rqfizz 1.2s linear infinite}
@keyframes rqfizz{to{background-position:0 -10px}}
.rq-n{min-width:62px;text-align:right;font:600 13px var(--mono);color:var(--ink-3)}
.rq-card{position:relative;display:block;width:100%;min-height:370px;padding:0;border:0;background:none;perspective:1400px;text-align:left;animation:rqin .35s cubic-bezier(.2,.7,.2,1) both}
.rq-face{position:absolute;inset:0;display:flex;flex-direction:column;gap:14px;padding:clamp(20px,3.6vw,34px);border-radius:24px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:auto;transition:transform .55s cubic-bezier(.3,.9,.3,1.05)}
.rq-front{color:#eef6ff;background:
  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0L56 16v32L28 64 0 48V16zM28 64v33' fill='none' stroke='%23ffffff' stroke-opacity='.06' stroke-width='1.4'/%3E%3C/svg%3E"),
  radial-gradient(420px 240px at 100% 0%,color-mix(in srgb,var(--k) 40%,transparent),transparent 70%),linear-gradient(155deg,#0f2f57,#081a33);box-shadow:0 28px 50px -26px rgba(8,26,51,.85)}
.rq-back{background:#fff;border:1px solid var(--line);box-shadow:0 28px 50px -30px rgba(8,26,51,.5);transform:rotateY(180deg)}
.rq-card.flip .rq-front{transform:rotateY(-180deg)}.rq-card.flip .rq-back{transform:rotateY(0)}
.rq-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
.rq-meta .rq-el{width:auto;height:auto;padding:4px 10px 4px 4px;display:inline-flex;gap:8px;border-width:1.5px;border-radius:10px;box-shadow:none;background:rgba(255,255,255,.08)}
.rq-meta .rq-el b{display:grid;place-items:center;width:26px;height:26px;border-radius:6px;background:var(--c);color:#fff;font-size:13px}
.rq-meta .rq-el small{margin:0;color:inherit;font-size:11px}
.rq-front .rq-el{color:#fff}.rq-back .rq-meta .rq-el{background:#fff;color:var(--c)}
.rq-where{font:500 12.5px var(--display);color:#9fb6d6}.rq-back .rq-where{color:var(--ink-3)}
.rq-tag{margin-left:auto;padding:3px 9px;border-radius:999px;font:700 10px/1.4 var(--mono);font-style:normal;text-transform:uppercase;letter-spacing:.06em;background:rgba(255,255,255,.1);color:#cfe1f7}
.t-new{color:#ffd27a}.t-tricky{background:rgba(207,67,56,.3);color:#ffc2bd}.t-mastered{background:rgba(22,147,90,.3);color:#b9f1d2}
.rq-open{margin-left:auto;font:600 12.5px var(--display)}
.rq-q{flex:1;display:flex;flex-direction:column;justify-content:center;font:500 clamp(17px,2.2vw,21px)/1.5 var(--display)}
.rq-q.big{align-items:center;text-align:center}
.rq-term{font:600 clamp(30px,5vw,46px)/1.15 var(--display);letter-spacing:-.02em;color:#fff;text-shadow:0 0 30px color-mix(in srgb,var(--k) 70%,transparent)}
.rq-mk{color:#ffd27a;font:600 .8em var(--mono);font-style:normal}
.rq-opts{margin:14px 0 0;padding:0;list-style:none;display:grid;gap:7px;counter-reset:o}
.rq-opts li{counter-increment:o;display:flex;gap:10px;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);font-size:.85em}
.rq-opts li::before{content:counter(o,upper-alpha);font:700 13px/1.6 var(--mono);color:#ffd27a}
.rq-hint{color:#7f98bb;font:500 12px var(--display);text-align:center}
.rq-a{flex:1;display:block;font:400 17px/1.6 var(--body);color:var(--ink)}
.rq-a p{margin:0 0 10px}.rq-lead{font:600 19px/1.45 var(--display)!important;color:var(--k)}.rq-lead b{display:inline-grid;place-items:center;width:28px;height:28px;margin-right:6px;border-radius:8px;background:var(--k);color:#fff;font-size:15px}
.rq-why{color:var(--ink-2);font-size:15.5px}
.rq-pts,.rq-steps{margin:0 0 10px;padding-left:22px;display:grid;gap:6px}.rq-pts li::marker{content:"✓  ";color:var(--good);font-weight:700}
.rq-steps li::marker{color:var(--k);font:700 13px var(--mono)}
.rq-card.out-r{animation:rqoutr .23s ease-in forwards}.rq-card.out-l{animation:rqoutl .23s ease-in forwards}
@keyframes rqin{from{opacity:0;transform:translateY(16px) scale(.97)}}
@keyframes rqoutr{to{opacity:0;transform:translateX(70px) rotate(4deg)}}@keyframes rqoutl{to{opacity:0;transform:translateX(-70px) rotate(-4deg)}}
.rq-rate{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:16px;animation:rqin .25s both}
.rq-rate button{display:grid;gap:3px;padding:13px 8px;border-radius:15px;border:1.5px solid;background:#fff;font:600 15px var(--display);transition:transform .12s}
.rq-rate button:hover{transform:translateY(-2px)}.rq-rate small{font:500 11px var(--mono);opacity:.75}
.r0{border-color:#f3c2bd!important;background:var(--bad-tint)!important;color:var(--bad)}.r1{border-color:#f7d39b!important;background:var(--sun-tint)!important;color:#9a5a00}.r2{border-color:#a7e2c4!important;background:var(--good-tint)!important;color:var(--good)}
/* done */
.rq-done{text-align:center;padding-top:10px}
.rq-beaker{--p:0;position:relative;width:130px;height:150px;margin:6px auto 10px;border:4px solid rgba(10,36,64,.55);border-top:0;border-radius:0 0 22px 22px;background:rgba(255,255,255,.6);overflow:hidden}
.rq-beaker::before{content:"";position:absolute;left:-10px;right:-10px;top:0;height:4px;background:rgba(10,36,64,.55)}
.rq-liq{position:absolute;left:0;right:0;bottom:0;height:calc(var(--p)*1%);background:linear-gradient(180deg,color-mix(in srgb,var(--igcse) 55%,#2dd4bf),var(--igcse));animation:rqfill 1.2s cubic-bezier(.2,.7,.2,1) both}
.rq-liq i{position:absolute;bottom:6px;width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.75);animation:rqbub 1.8s infinite}
.rq-liq i:nth-child(1){left:25%}.rq-liq i:nth-child(2){left:55%;animation-delay:.6s}.rq-liq i:nth-child(3){left:75%;animation-delay:1.2s}
@keyframes rqfill{from{height:0}}
.rq-pc{margin:0;color:var(--ink-3)}.rq-pc b{font:700 34px var(--mono);color:var(--ink)}
.rq-done h2{margin:6px 0 4px;font:600 30px var(--display)}
.rq-sum{color:var(--ink-2)}.c2{color:var(--good)}.c1{color:#b07a1c}.c0{color:var(--bad)}
.rq-end{display:grid;gap:10px;max-width:420px;margin:18px auto 0}.rq-end .rq-go{margin:0}
.rq-ghost{padding:13px;border-radius:14px;border:1px solid var(--line);background:#fff;font:600 15px var(--display)}
@media (max-width:760px){.rq-modes{grid-template-columns:minmax(0,1fr);gap:8px}.rq-mode{grid-template-columns:40px 1fr;column-gap:12px;align-items:center;padding:12px 14px}.rq-ico{grid-row:span 2;margin:0}
 .rq-tiles{width:100%}.rq-tiles .rq-el{flex:1;width:auto}.rq-card{min-height:420px}.rq-kinds span{display:none}.rq-kinds button{padding:4px 8px 4px 4px}}
@media (prefers-reduced-motion:reduce){.rq-card,.rq-rate,.rq-liq,.rq-face{animation:none!important;transition:none!important}}`;
  document.head.appendChild(css);

  window.Revision = { page };
  // #flashcards now opens Revision (the lecture pop-up flashcards in dict.js stay as they are)
  const hook = () => { if (window.Dict) window.Dict.cards = page; };
  hook(); window.addEventListener('DOMContentLoaded', hook);
})();
