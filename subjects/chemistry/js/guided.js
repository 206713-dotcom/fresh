/* Quilio: Guided practice (#guided). One exam-style question after another, for as long as the student wants.
   - Questions come from the lectures of the chosen level (KS3, IGCSE, AS or A Level) and topics: the lectures' own
     multiple choice, calculations and written questions with their mark schemes.
   - Every answer moves that lecture's score (a moving average, so recent answers count most). The next lecture is
     picked at random, weighted towards the weakest, so weak lectures come up most but every chosen topic still appears.
     Inside a lecture, a weak score brings easier questions first and a strong one the hardest. An answer under 60%
     comes back a few questions later.
   - Written answers are marked by the local AI on this device, every mark-scheme point checked by the AI
     (js/ai-marker.js, QuilioMarker.mark with every: true; its fair-play rules still apply). So the section opens only
     once the local AI is downloaded (js/ai-engine.js), and the download is offered on the page.
   - GIS Points as in the lectures (same claims, so nothing is paid twice). Scores are kept in this browser only. */
(function () {
  'use strict';
  const GC = window.GC; if (!GC || !GC.stageData) return;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = GC.esc, il = s => GC.inline(s), plural = GC.plural, store = GC.store;
  const KEY = 'gc.guided.v1';
  const MODES = [['mixed', 'Mixed'], ['written', 'Written'], ['quick', 'Quick-fire']];
  const KIND = { c: 'Multiple choice', n: 'Calculation', q: 'Written' };
  const WHY = {
    again: ['again', 'Second try: you missed this earlier'],
    weakest: ['weak', 'Your weakest lecture right now'],
    work: ['work', 'A lecture that needs work'],
    new: ['new', 'A lecture you have not tried here yet'],
    mix: ['mix', 'Mixing in a stronger lecture'],
  };
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.3v2"/></svg>';

  const blank = () => ({ stage: 'igcse', sel: {}, mode: 'mixed', p: {}, seen: {}, redo: [], turn: 0 });
  const st = Object.assign(blank(), store.get(KEY, {}) || {});
  const keep = () => store.set(KEY, st);
  // st.solo: the student chose to start without the AI and mark their own written answers (../../self-mark.js)
  const opened = () => ai.phase === 'ready' || !!(st.solo && window.SelfMark);
  let root = null, pool = [], poolStage = '', loading = null, cur = null, ai = { phase: 'checking' }, watching = false;
  const session = { n: 0, got: 0, max: 0 };
  const live = () => !!(root && root.isConnected);
  const stages = () => (GC.IDX ? GC.IDX.stages : []);
  const stage = () => stages().find(S => S.id === st.stage) || stages().find(S => S.id === 'igcse') || stages()[0];
  const chosen = () => { const S = stage(), sel = st.sel[S.id]; return new Set(sel && sel.length ? sel : S.topics.map(T => T.hash)); };

  /* ---------------- the local AI: this section opens once it is downloaded ---------------- */
  const engine = () => window.OwnMarker || null;   // the subject's own AI marker, when it has one
  const asAI = s => s.saved || s.phase === 'ready' || s.phase === 'loading' || s.phase === 'saved' ? { phase: 'ready' }
    : s.phase === 'blocked' ? { phase: 'blocked', why: String((engine() && engine().device().blocked) || '') }
    : { phase: s.phase === 'unknown' ? 'checking' : s.phase, loaded: s.loaded, total: s.total, error: s.error };
  function watchAI() {
    if (watching) return; const A = engine();
    if (!A || !window.QuilioMarker) { ai = { phase: 'none' }; return; }
    watching = true;
    const d = A.device ? A.device() : {};
    if (d && d.blocked && !A.state().saved) { ai = { phase: 'blocked', why: String(d.blocked) }; return; }
    ai = asAI(A.state());
    A.on(s => {
      const was = ai.phase; ai = asAI(s); if (!live()) return;
      if (st.solo && opened()) { if (was === 'checking') draw(); else paintBadge(); return; }   // never redraw while they write
      if (ai.phase === 'ready' && was !== 'ready') draw();
      else if (ai.phase !== 'ready') { if (was === 'ready' || !$('.gp-lock', root)) draw(); else paintLock(); }
    });
    A.check().then(saved => { if (saved) ai = { phase: 'ready' }; else if (ai.phase === 'checking') ai = { phase: 'missing' }; if (live()) draw(); },
      () => { if (ai.phase === 'checking') ai = { phase: 'missing' }; if (live()) draw(); });
  }
  // start the model while the student reads the first question, so the first written answer is not slow
  /* The model (about 400 MB) is read into memory when the student starts a written answer, not when the page opens:
     loading it takes seconds (much longer without a fast graphics chip) and the page and multiple choice do not need it. */
  function warm() { const A = engine(); if (A && !A.ready() && A.state().phase !== 'loading') A.load().catch(() => { }); }

  /* ---------------- the questions of one level ---------------- */
  function loadStage() {
    const S = stage();
    if (loading && loading.id === S.id) return;
    loading = { id: S.id };
    GC.stageData(S).then(G => {
      if (stage() !== S) return;
      const lv = it => (window.Revise && window.Revise.levelOf ? window.Revise.levelOf(it) : 2);
      pool = [];
      S.all.forEach(L => {
        const rec = G[L.id]; if (!rec) return;
        rec.c.forEach((q, i) => pool.push({ id: `c:${L.id}:${i}`, k: 'c', L, i, q, marks: 1 }));
        rec.n.forEach((q, i) => pool.push({ id: `n:${L.id}:${i}`, k: 'n', L, i, q, marks: q.k || 1 }));
        rec.q.forEach((q, i) => pool.push({ id: `q:${L.id}:${i}`, k: 'q', L, i, q, marks: q.k || 1 }));
      });
      pool.forEach(it => { it.lv = lv({ src: it.L.id, k: it.k, i: it.i }); });
      poolStage = S.id; loading = null; cur = null; draw();
    }, () => { loading = null; if (live()) { $('.gp-body', root).innerHTML = '<div class="panel gp-wait"><p>The questions did not load. Check your connection.</p><button type="button" class="btn small" data-gp="retry">Try again</button></div>'; } });
  }
  const has = k => pool.some(x => x.k === k);

  /* ---------------- how well each lecture is going ---------------- */
  const score = id => st.p[id] || { p: 0.5, n: 0 };
  const pc = v => Math.round(v * 100);
  const level = v => v < 50 ? 'lo' : v < 75 ? 'mid' : 'hi';
  function record(item, got) {
    const r = item.marks ? got / item.marks : 0, e = score(item.L.id);
    st.p[item.L.id] = { p: e.n ? e.p * 0.65 + r * 0.35 : 0.5 * 0.4 + r * 0.6, n: e.n + 1 };
    st.seen[item.id] = st.turn;
    st.redo = st.redo.filter(x => x.id !== item.id);
    if (r < 0.6) st.redo.push({ id: item.id, at: st.turn + 3 + (Math.random() * 3 | 0) });
    session.n++; session.got += got; session.max += item.marks;
    keep();
  }
  const topicScore = T => { const done = T.lectures.map(L => st.p[L.id]).filter(e => e && e.n); return done.length ? pc(done.reduce((a, e) => a + e.p, 0) / done.length) : null; };

  /* ---------------- choosing the next question ---------------- */
  function kindFor(turn) {
    if (st.mode === 'written') return 'q';
    if (st.mode === 'quick') return turn % 3 === 2 ? 'n' : 'c';
    return turn % 3 === 2 ? 'q' : turn % 5 === 4 ? 'n' : 'c';
  }
  // inside a lecture: new questions first; a weak score gets the easier ones, a strong score the hardest
  function pickFrom(list, id) {
    const e = score(id), fresh = list.filter(x => st.seen[x.id] == null);
    let from = fresh.length ? fresh : [...list].sort((a, b) => st.seen[a.id] - st.seen[b.id]).slice(0, Math.min(3, list.length));
    const want = !e.n ? null : e.p < 0.45 ? (x => x.lv <= 2) : e.p >= 0.75 ? (x => x.lv === 3) : null;
    if (want && from.some(want)) from = from.filter(want);
    return from[Math.random() * from.length | 0];
  }
  function next() {
    const sel = chosen(), fits = x => st.mode === 'quick' ? x.k !== 'q' : st.mode === 'written' && has('q') ? x.k === 'q' : true;
    const inSel = x => sel.has(x.L.topic.hash);
    st.turn++;
    // a missed question comes back when it is due, but never twice in a row, so new questions keep coming too
    const due = cur && cur.why === 'again' ? null : st.redo.find(x => x.at <= st.turn && pool.some(it => it.id === x.id && inSel(it) && fits(it)));
    if (due) return start(pool.find(it => it.id === due.id), 'again');
    let kind = kindFor(st.turn);
    const pick = k => { const m = new Map(); for (const x of pool) if (x.k === k && inSel(x) && st.seen[x.id] !== st.turn - 1) (m.get(x.L.id) || m.set(x.L.id, []).get(x.L.id)).push(x); return m; };
    let cands = pick(kind);
    for (const k of kind === 'q' ? ['n', 'c'] : kind === 'n' ? ['c', 'q'] : ['n', 'q']) { if (cands.size) break; kind = k; cands = pick(k); }
    if (!cands.size) { cur = null; return null; }
    // the lectures that can give this kind of question, weighted towards the weakest
    const weight = id => { const e = score(id); return (1 - e.p) ** 2 + 0.25 / (1 + e.n); };
    const ids = [...cands.keys()], total = ids.reduce((a, id) => a + weight(id), 0);
    let roll = Math.random() * total, id = ids[ids.length - 1];
    for (const x of ids) { roll -= weight(x); if (roll <= 0) { id = x; break; } }
    const item = pickFrom(cands.get(id), id);
    return start(item, reason(id, sel));
  }
  function reason(id, sel) {
    const e = score(id); if (!e.n) return 'new';
    const tried = stage().all.filter(L => sel.has(L.topic.hash) && score(L.id).n);
    const weakest = tried.reduce((a, L) => (score(L.id).p < score(a.id).p ? L : a), tried[0]);
    if (weakest && weakest.id === id) return 'weakest';
    return e.p < 0.6 ? 'work' : 'mix';
  }
  function start(item, why) { cur = { item, why, done: false, pick: null, draft: '', result: null, busy: false }; keep(); return cur; }

  /* ---------------- drawing ---------------- */
  function head() {
    const S = stage();
    return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#chemistry">Chemistry</a><span>Guided practice</span></nav>
      <header class="page-head gp-head"><p class="kicker">${S ? esc(S.label) + ' · ' : ''}Exam practice that follows you</p><h1>Guided practice</h1>
      <p>Exam questions with no end, from the level and topics you choose. The next question always aims at your weakest lecture.</p>${badge()}</header>`;
  }
  // whether the local AI is downloaded, at the top of the page: questions open only once it is
  function badge() {
    if (ai.phase === 'none') return '';   // this subject has no AI: nothing to say about one
    const pct = ai.total ? Math.min(100, Math.round(ai.loaded / ai.total * 100)) : 0;
    const [cls, html] = ai.phase === 'ready' ? ['on', '<b>Local AI downloaded.</b> Written answers are marked on this device.']
      : ai.phase === 'checking' ? ['', 'Checking for the local AI…']
        : ai.phase === 'downloading' ? ['busy', `<b>Downloading the local AI…</b> ${pct}%`]
          : ai.phase === 'verifying' ? ['busy', '<b>Checking the download…</b>']
            : ai.phase === 'blocked' ? ['off', '<b>The local AI cannot run on this device.</b>']
              : ['off', `<b>Local AI not downloaded.</b> ${st.solo ? 'You mark your own written answers.' : 'Download it, or mark your own answers.'} <button type="button" class="btn" data-gp="dl">Download</button>`];
    return `<p class="gp-ai ${cls}" role="status"><i aria-hidden="true"></i><span>${html}</span></p>`;
  }
  function draw() {
    if (!live()) return;
    const S = stage(); root.style.setProperty('--hue', `var(--${S.id})`); root.classList.toggle('is-on', opened());
    if (!opened()) { root.innerHTML = head() + lockPage(); paintLock(); return; }
    if (poolStage !== S.id) { root.innerHTML = head() + '<div class="gp-body"><div class="panel gp-wait"><p><span class="gp-spin" aria-hidden="true"></span>Loading the ' + esc(S.label) + ' questions…</p></div></div>'; loadStage(); return; }
    if (!cur || !chosen().has(cur.item.L.topic.hash) || cur.item.L.stage !== S) next();
    root.innerHTML = head() + `<div class="gp-body gp-grid"><div class="gp-main">${cur ? question() : '<div class="panel gp-wait"><p>There are no questions in these topics yet. Choose more topics.</p></div>'}</div><aside class="gp-side" id="gp-side" aria-label="Your scores and settings">${side()}</aside></div>`;
  }

  const SOLO = quiet => window.SelfMark ? `<button type="button" class="${quiet ? 'chip' : 'btn'}" data-gp="solo">Start and mark it myself</button>` : '';
  function lockPage() {
    const A = engine(), size = Math.round(((A && A.model) || window.FreshAIModel || {}).size / 1e6 || 400);
    const checking = ai.phase === 'checking';
    const body = ai.phase === 'none' ? '<p>Write your answer, then open the mark scheme and tick the points you made.</p><div class="gp-dl">' + SOLO() + '</div>'
      : ai.phase === 'blocked' ? `<p>${esc(ai.why)} You can still mark your own answers with the mark scheme.</p><div class="gp-dl">${SOLO()}</div>`
        : `<p>The local AI can mark your written answers, every mark-scheme point, on this device. Download it once (about ${size} MB), or start now and mark them yourself with the mark scheme.</p>
          <div class="gp-dl"><button type="button" class="btn" data-gp="dl">Download the local AI</button>${SOLO(true)}<button type="button" class="chip" data-gp="cancel" hidden>Cancel</button></div>
          <div class="meter gp-bar" hidden><i></i></div><p class="gp-meter gp-muted" aria-live="polite"></p>
          <p class="gp-muted">Best on Wi-Fi. Nothing you write leaves your device.</p>`;
    return `<div class="gp-body"><section class="panel gp-lock"><span class="gp-lock-ico">${LOCK}</span>
      <div><h2>${checking ? 'Checking for the local AI…' : ai.phase === 'none' ? 'Mark your own answers' : ai.phase === 'blocked' ? 'The local AI cannot run here' : 'Choose how your answers are marked'}</h2>${checking ? '' : body}</div>
      <ol class="gp-how"><li><b>Pick your level and topics</b><span>KS3, IGCSE, AS or A Level, any mix of topics.</span></li><li><b>Answer, one after another</b><span>Multiple choice, calculations and written questions, with no end.</span></li><li><b>It aims at your weak spots</b><span>Your weakest lectures come up most, and missed questions come back.</span></li></ol></section></div>`;
  }
  function paintBadge() { const top = live() && $('.gp-ai', root); if (top) top.outerHTML = badge(); }
  function paintLock() {
    if (!live() || ai.phase === 'ready') return;
    const top = $('.gp-ai', root); if (top) top.outerHTML = badge();
    const lock = $('.gp-lock', root) || root, dl = $('[data-gp="dl"]', lock), cancel = $('[data-gp="cancel"]', lock), bar = $('.gp-bar', lock), meter = $('.gp-meter', lock);
    if (!dl) return;
    const busy = ai.phase === 'downloading' || ai.phase === 'verifying';
    dl.hidden = busy; cancel.hidden = ai.phase !== 'downloading'; bar.hidden = !busy;
    dl.textContent = ai.phase === 'error' ? 'Try again' : 'Download the local AI';
    const pct = ai.total ? Math.min(100, Math.round(ai.loaded / ai.total * 100)) : 0;
    bar.style.setProperty('--v', pct + '%');
    meter.textContent = busy ? (ai.phase === 'verifying' ? 'Checking the download…' : `${Math.round(ai.loaded / 1e6)} of ${Math.round(ai.total / 1e6)} MB · ${pct}%`)
      : ai.phase === 'error' && ai.error ? 'The download stopped: ' + String(ai.error) : '';
  }

  function side() {
    const S = stage(), sel = chosen(), s = session;
    const weak = S.all.filter(L => sel.has(L.topic.hash) && score(L.id).n).sort((a, b) => score(a.id).p - score(b.id).p).slice(0, 3);
    const off = { q: !has('q'), n: !has('n') };
    return `<section class="panel gp-box"><h2>This session</h2>
        <div class="gp-stats"><div><b>${s.n}</b><span>${s.n === 1 ? 'question' : 'questions'}</span></div><div><b>${s.got}/${s.max}</b><span>marks</span></div><div><b>${s.max ? pc(s.got / s.max) + '%' : '–'}</b><span>score</span></div></div></section>
      ${weak.length ? `<section class="panel gp-box"><h2>Focus lectures</h2><ol class="gp-weak">${weak.map(L => { const v = pc(score(L.id).p); return `<li><a href="#${L.id}"><b>${esc(L.code)}</b> ${esc(L.title)}</a><em class="${level(v)}">${v}%</em></li>`; }).join('')}</ol></section>` : ''}
      <details class="panel gp-box gp-set"${matchMedia('(max-width: 900px)').matches ? '' : ' open'}><summary><h2>Level, topics and question types</h2></summary>
        <p class="gp-lbl">Level</p><div class="seg gp-seg" role="radiogroup" aria-label="Level">${stages().map(x => `<button type="button" role="radio" aria-checked="${x === S}" class="${x === S ? 'is-on' : ''}" data-gp-stage="${x.id}">${esc(x.label)}</button>`).join('')}</div>
        <p class="gp-lbl">Questions</p><div class="seg gp-seg" role="radiogroup" aria-label="Question types">${MODES.map(([id, label]) => `<button type="button" role="radio" aria-checked="${st.mode === id}" class="${st.mode === id ? 'is-on' : ''}" data-gp-mode="${id}"${id === 'written' && off.q ? ' disabled title="No written questions at this level"' : ''}>${label}</button>`).join('')}</div>
        <p class="gp-lbl gp-tl"><span>Topics</span><button type="button" class="gp-link" data-gp="all">All topics</button></p>
        <ul class="gp-topics">${S.topics.map(T => { const v = topicScore(T); return `<li><label><input type="checkbox" data-gp-topic="${T.hash}"${sel.has(T.hash) ? ' checked' : ''}><span class="gp-tn"><b>${esc(T.n)}</b> ${esc(T.title)}</span><span class="gp-tb" aria-hidden="true"><i class="${v == null ? '' : level(v)}" style="width:${v == null ? 0 : v}%"></i></span><span class="gp-tv">${v == null ? '–' : v + '%'}</span></label></li>`; }).join('')}</ul>
        <p class="gp-muted gp-small">Scores are kept in this browser. Changes apply from the next question.</p></details>`;
  }

  function question() {
    const { item, why } = cur, q = item.q, L = item.L, [cls, text] = WHY[why] || WHY.mix;
    const top = `<div class="gp-top"><span class="gp-why ${cls}">${text}</span><span class="gp-marks">${KIND[item.k]} · ${plural(item.marks, 'mark')}</span></div>
      <p class="gp-where"><a class="q-src" href="#${L.id}">${esc(L.stage.label)} ${esc(L.code)} · ${esc(L.title)}</a><span>Topic ${esc(L.topic.n)} · ${esc(L.topic.title)}</span></p>
      <h2 class="gp-stem" tabindex="-1">${il(q.q)}</h2>`;
    let body = '';
    if (item.k === 'c') {
      body = `<div class="opts gp-opts">${q.o.map((o, k) => `<button type="button" data-gp-opt="${k}" class="${cur.done && k === q.a ? 'is-right' : cur.done && k === cur.pick ? 'is-wrong' : ''}"${cur.done ? ' disabled' : ''}>${il(o)}</button>`).join('')}</div>
        ${cur.done ? `<div class="fb ${cur.pick === q.a ? 'ok' : 'no'}"><b>${cur.pick === q.a ? 'Correct.' : 'Not quite.'}</b> ${il(q.y)}</div>` : ''}`;
    } else if (item.k === 'n') {
      const steps = `<ol class="steps">${(q.st || []).map(s => `<li>${il(s.replace(/^[A-Z]\d\s+/, ''))}</li>`).join('')}</ol>`;
      body = `<div class="q-in gp-num"><input type="text" inputmode="decimal" autocomplete="off" data-gp-ans aria-label="Your answer, as a number" placeholder="your answer${q.u ? ' in ' + esc(q.u) : ''}" value="${esc(cur.draft)}"${cur.done ? ' disabled' : ''}>${cur.done ? '' : '<button type="button" class="btn small" data-gp="check">Check</button>'}</div>
        ${cur.note ? `<div class="fb">${esc(cur.note)}</div>` : ''}
        ${cur.done ? `<div class="fb ${cur.result.got ? 'ok' : 'no'}"><b>${cur.result.got ? 'Correct' : 'Not quite. The answer is'}: ${esc(q.a[0])}${q.u && !String(q.a[0]).includes(q.u) ? ' ' + esc(q.u) : ''}.</b>${steps}</div>` : ''}`;
    } else {
      body = `<textarea class="gp-ta" rows="${Math.min(12, 3 + item.marks)}" data-gp-ans placeholder="Write your answer as you would in the exam…" aria-label="Your answer"${cur.done || cur.busy ? ' disabled' : ''}>${esc(cur.draft)}</textarea>
        ${cur.done || cur.busy ? written() : `<div class="gp-act">${window.SelfMark ? '<button type="button" class="btn small" data-gp="self">Mark it myself</button>' : ''}${ai.phase === 'none' || ai.phase === 'blocked' ? '' : `<button type="button" class="${window.SelfMark ? 'chip' : 'btn small'}" data-gp="mark">Mark with AI</button>`}<span class="gp-muted gp-small">${cur.empty ? 'Write an answer first.' : ''}</span></div>${cur.self ? selfPanel() : ''}`}`;
    }
    const nextBtn = cur.done ? `<div class="gp-next"><button type="button" class="btn small" data-gp="next">Next question</button><span class="gp-muted gp-small">or press Enter</span></div>`
      : item.k !== 'c' && !cur.busy ? '<div class="gp-next"><button type="button" class="gp-link" data-gp="skip">Skip this question</button></div>' : '';
    const mini = `<p class="gp-mini">${session.n ? `This session: ${plural(session.n, 'question')} · ${session.got}/${session.max} marks` : ''}<button type="button" class="gp-link" data-gp="side">Level, topics and scores</button></p>`;
    return `${mini}<section class="panel gp-q" aria-live="polite">${top}${body}${nextBtn}</section>`;
  }
  // Mark it myself: tick the points, save, and the question is done like any other
  function selfPanel() {
    const mine = cur, q = mine.item.q;
    return `<div class="fb gp-self">${window.SelfMark.html('gp', { max: q.k, points: q.p.map(p => il(p[0])), save: v => {
      mine.result = { via: 'self', score: v.score, max: v.max, points: q.p.map((p, i) => ({ text: p[0], hit: v.hits[i], by: 'self' })) };
      mine.done = true; record(mine.item, v.score); if (v.score > 0) reward(mine.item, 10, 'Written practice marked');
      if (cur === mine && live()) { draw(); focusNext(); }
    } })}</div>`;
  }
  function written() {
    const r = cur.result, q = cur.item.q;
    if (!r) return `<p class="gp-marking" role="status"><span class="gp-spin" aria-hidden="true"></span><span data-gp-step>${esc(cur.step || 'Starting the local AI…')}</span></p>`;
    // a blank, one-word, copied or off-topic answer scores 0 by the fair-play rules before the AI is asked: say so plainly
    if (r.via === 'rules') return `<div class="fb no"><b>0 out of ${r.max}. Not sent to the AI.</b> ${esc(r.reason)}
      <p class="gp-model"><b>Model answer.</b> ${il(q.a)}</p></div>`;
    const who = p => p.by === 'self' ? '' : p.by === 'ai' ? (p.hit ? 'local AI' : 'local AI: not found') : p.hit ? 'key words' : 'not found';
    const by = r.via === 'self' ? 'Marked by you.' : r.via === 'ai' ? 'Marked by the local AI on your device: it checked every mark-scheme point.' : 'Marked by key words. ' + (r.reason || '');
    return `<div class="fb ${r.score >= r.max ? 'ok' : r.score ? '' : 'no'}"><b>${r.score} out of ${r.max}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}
      <ul class="pts gp-pts">${r.points.map(p => `<li class="${p.hit ? 'hit' : 'miss'}">${il(p.text)} <small>${who(p)}</small></li>`).join('')}</ul>
      <p class="gp-model"><b>Model answer.</b> ${il(q.a)}</p><p class="gp-by${r.via === 'ai' ? ' is-ai' : ''}">${esc(by)}</p></div>`;
  }

  /* ---------------- answering ---------------- */
  function focusQ() { const h = $('.gp-stem', root); if (h) h.focus({ preventScroll: true }); const q = $('.gp-q', root); if (q) q.scrollIntoView({ block: 'nearest' }); }
  function focusNext() { const b = $('[data-gp="next"]', root); if (b) b.focus({ preventScroll: true }); }
  function reward(item, amount, label) { try { if (window.FreshPoints) void window.FreshPoints.earn('Chemistry', amount, label, 'practice:' + item.L.id + ':' + item.k + ':' + item.i); } catch (e) { } }
  function goNext() { next(); draw(); focusQ(); }
  function onClick(e) {
    const b = e.target.closest('button, input[type=checkbox]'); if (!b || !root.contains(b)) return;
    const a = b.dataset.gp, A = engine();
    if (a === 'dl') { if (A && A.gate) { A.gate().open(); return; } if (A) { A.download().then(() => A.load()).catch(() => { }); ai = Object.assign({}, ai, { phase: 'downloading', loaded: 0, total: (window.FreshAIModel || {}).size || 0 }); paintLock(); } return; }
    if (a === 'cancel') { if (A) A.cancel(); return; }
    if (a === 'solo') { st.solo = true; keep(); draw(); focusQ(); return; }
    if (a === 'retry') { draw(); return; }
    if (a === 'side') { const set = $('.gp-set', root); if (set) set.open = true; const sd = $('#gp-side', root); if (sd) sd.scrollIntoView({ block: 'start' }); return; }
    if (b.dataset.gpOpt != null && cur && !cur.done) {
      cur.pick = +b.dataset.gpOpt; cur.done = true;
      const ok = cur.pick === cur.item.q.a;
      record(cur.item, ok ? 1 : 0); if (ok) reward(cur.item, 3, 'Correct quiz answer');
      draw(); focusNext(); return;
    }
    if (a === 'check' && cur && !cur.done) return checkNumber();
    if (a === 'self' && cur && !cur.done && !cur.busy) {
      const ta = $('textarea[data-gp-ans]', root); cur.draft = (ta ? ta.value : cur.draft).trim(); cur.empty = !cur.draft; cur.self = !cur.empty;
      if (cur.self) window.SelfMark.start('gp');
      draw(); const f = $(cur.self ? '.gp-self input, .gp-self .sm-pick button' : 'textarea[data-gp-ans]', root); if (f) f.focus({ preventScroll: cur.self }); return;
    }
    if (a === 'mark' && cur && !cur.done && !cur.busy) return markWritten();
    if (a === 'next' || a === 'skip') { if (a === 'skip') { st.seen[cur.item.id] = st.turn; keep(); } goNext(); return; }
    if (b.dataset.gpMode && !b.disabled) { st.mode = b.dataset.gpMode; keep(); if (cur && !cur.done && !cur.busy) next(); draw(); return; }
    if (b.dataset.gpStage) { if (cur && cur.busy) return; st.stage = b.dataset.gpStage; if (st.mode === 'written' && st.stage === 'ks3') st.mode = 'mixed'; cur = null; keep(); draw(); return; }
    if (b.dataset.gpTopic) {
      const S = stage(), sel = chosen(), id = b.dataset.gpTopic;
      if (b.checked) sel.add(id); else if (sel.size > 1) sel.delete(id); else b.checked = true;
      st.sel[S.id] = sel.size === S.topics.length ? null : [...sel]; keep();
      if (cur && !cur.done && !cur.busy && !sel.has(cur.item.L.topic.hash)) next();
      draw(); const box = root.querySelector(`[data-gp-topic="${id}"]`); if (box) box.focus(); return;
    }
    if (a === 'all') { st.sel[stage().id] = null; keep(); draw(); }
  }
  function onKey(e) {
    if (e.key !== 'Enter' || e.target.matches('textarea')) return;
    if (e.target.matches('input[data-gp-ans]') && cur && !cur.done) { e.preventDefault(); checkNumber(); return; }
    if (cur && cur.done && !e.target.closest('button, summary, a, input')) { e.preventDefault(); goNext(); }
  }
  function checkNumber() {
    const inp = $('input[data-gp-ans]', root), v = inp ? inp.value.trim() : '', q = cur.item.q, u = GC.num(v);
    cur.draft = v;
    if (isNaN(u)) { cur.note = 'Type a number first, for example 0.25 or 2.4 × 10^3.'; draw(); const i = $('input[data-gp-ans]', root); if (i) i.focus(); return; }
    cur.note = ''; cur.done = true;
    const ok = q.a.some(x => { const w = GC.num(x); return Math.abs(u - w) <= Math.abs(w) * 0.011 + 1e-12; });
    cur.result = { got: ok ? cur.item.marks : 0 };
    record(cur.item, cur.result.got); if (ok) reward(cur.item, 5, 'Calculation solved');
    draw(); focusNext();
  }
  // the local AI marks the answer: every mark-scheme point is put to it, one at a time (js/ai-marker.js)
  async function markWritten() {
    const QM = window.QuilioMarker, A = engine(), mine = cur, q = mine.item.q, ta = $('textarea[data-gp-ans]', root);
    const answer = (ta ? ta.value : mine.draft).trim(); mine.draft = answer;
    if (!answer) { mine.empty = true; draw(); const t = $('textarea[data-gp-ans]', root); if (t) t.focus(); return; }
    mine.empty = false; mine.self = false; mine.busy = true; mine.step = 'Starting the local AI…'; draw();
    const say = t => { mine.step = t; if (cur === mine && live()) { const el = $('[data-gp-step]', root); if (el) el.textContent = t; } };
    let ready = true;
    try { if (!A.ready()) await A.load(); } catch (e) { ready = false; }
    let n = 0; const total = q.p.length;
    const complete = (p, o) => { n++; say(`The local AI is checking point ${Math.min(n, total)} of ${total}…`); return A.complete(p, o); };
    say('The local AI is checking your answer…');
    let r;
    try { r = await QM.mark(q, answer, ready ? { complete, every: true, reader: A.reader, timeoutMs: (A.reader ? 60000 : 20000) + 9000 * total } : { why: 'The local AI could not start on this device.' }); }
    catch (e) { r = await QM.mark(q, answer, { why: 'The local AI could not run.' }); }
    mine.result = r; mine.busy = false; mine.done = true;
    record(mine.item, r.score); if (r.score > 0) reward(mine.item, 10, 'Written practice marked');
    if (cur === mine && live()) { draw(); focusNext(); const fb = $('.gp-q .fb', root); if (fb) fb.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------------- the page ---------------- */
  function page(view) {
    document.title = 'Guided practice · Quilio';
    view.innerHTML = '<div class="page gp" id="gp-root"></div>';
    root = $('#gp-root', view);
    root.addEventListener('click', onClick);
    root.addEventListener('input', e => { if (cur && e.target.matches('[data-gp-ans]')) cur.draft = e.target.value; });
    root.addEventListener('keydown', onKey);
    root.addEventListener('focusin', e => { if (ai.phase === 'ready' && e.target.matches('textarea')) warm(); });
    watchAI();
    draw();
  }
  window.Guided = { page };
  // opened straight at #guided before this file had loaded: show it now
  const view = $('#view');
  if (decodeURIComponent(location.hash.slice(1)) === 'guided' && GC.IDX && view && !view.hidden && !$('#gp-root', view)) page(view);
})();
