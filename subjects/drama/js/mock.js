/* Fresh Drama: mock papers (#mocks, #mock/<paper>, #mock/<paper>/marks), loaded only when opened (app.js, vTool). Styles are css/mock.css.
   Two original papers in the format of the 0411 written exam: Section A on Extract 1 (2 + 3 + 5 + 5 + 5 + 10 = 30), Section B on Extract 2
   (10, then one 15 from a choice of two), Section C on the student's own devised piece (10 + 15). 80 marks, 2 h 30. Papers are js/mocks/<id>.js:
   DramaMock.add({ id, t, qs: [{ n, sec, k: marks, les: lesson, q, from, to: the lines it is about, or: 1 for the 15-mark choice, … }] }) with
     p: [[point, keys]], a: model, w: note     2 and 3 marks: one mark a point, found by key words (js/kw.js); the student can change any tick
     ind: [what answers could cover], m: model answer in the top band, y: why it is there     5, 10 and 15 marks: the student chooses a band and a mark
   **bold** marks key words. The bands are Fresh's own wording, not Cambridge's. A saved answer goes by the question's number: never renumber.
   Saved in this browser: dr.mock.<id> { t: seconds used, on, end, pick, ans: {n: text}, self: {n: [ticks] or mark} }. test/mocks.js checks the papers. */
(function (root) {
  'use strict';
  const PAPERS = {}, add = P => { PAPERS[P.id] = P; }, MINS = 150;
  const BANDS = {
    5: [[4, 5, 'Detailed understanding of how to play or stage it, with **clear reference** to the text.'], [2, 3, 'A broad idea of how to do it, with **some reference** to the text.'], [1, 1, 'A general comment that could be about any play.']],
    10: [[9, 10, 'A **perceptive** idea, followed through. A wide range of precise, practical detail, always tied to lines and effects.'], [7, 8, '**Detailed** understanding. Several practical suggestions with clear reference to the text.'], [5, 6, '**Secure** understanding. Some practical suggestions, not all explained.'], [3, 4, 'Some understanding. General suggestions, or a lot of story.'], [1, 2, 'A few simple points with little practical detail.']],
    15: [[13, 15, 'A **perceptive** concept that shapes the whole answer. Precise, practical detail across the whole extract, always linked to its effect on the audience.'], [10, 12, '**Detailed** and practical. The idea is clear and well supported by the text.'], [7, 9, '**Secure**. Workable ideas, some developed, some only named.'], [4, 6, 'Some ideas, but general, or mostly telling the story.'], [1, 3, 'A few simple points with little link to the text.']],
    c10: [[9, 10, 'A **perceptive** account of the process. Specific moments, clear reasons, and what each decision changed.'], [7, 8, '**Detailed**. Several specific examples with reasons.'], [5, 6, '**Secure**. Some examples, with some explanation.'], [3, 4, 'A general description of what the group did.'], [1, 2, 'A few simple points, or only the story of the piece.']],
    c15: [[13, 15, 'A **perceptive** evaluation: fair judgement, precise moments, evidence from the audience, and useful improvements.'], [10, 12, '**Detailed** evaluation with well-chosen examples.'], [7, 9, '**Secure**. Some evaluation, but parts only describe.'], [4, 6, 'Mostly description, with simple judgements such as “it went well”.'], [1, 3, 'A few simple points, or only the story of the piece.']],
  };
  const bandsOf = Q => BANDS[(Q.sec === 'C' ? 'c' : '') + Q.k];
  const taken = (P, run) => P.qs.filter(Q => !Q.or || Q.n === run.pick);
  function mark(Q, ans, self, KW) {   // → { got, blank, hits, ticks, wait: the student still has to choose a mark }
    const s = String(ans || '').trim(); if (!s) return { got: 0, blank: true };
    if (!Q.p) return { got: self == null ? 0 : self, wait: self == null };
    const t = KW.norm(s), hits = Q.p.map(p => KW.hit(t, p[1])), ticks = Array.isArray(self) ? self : hits; return { got: Math.min(Q.k, ticks.filter(Boolean).length), hits, ticks };
  }
  // what can be counted in a long answer; a prompt, never a mark
  const VOC = 'volume pitch pace pause tone stress emphasis projection whisper silence gesture posture stance gait stillness proxemics level levels status eye contact facial expression tension climax contrast rhythm timing blocking upstage downstage centre stage thrust traverse end-on in the round proscenium sightlines entrance exit levels spotlight wash gel backlight silhouette fade blackout snap intensity colour texture fabric silhouette prop set cue soundscape recorded live ensemble unison physicality direct address dramatic irony subtext objective motivation characterisation structure flashback cyclical episodic stimulus improvisation hot-seating still image audience'.split(' ');
  function counts(Q, s) {
    const low = ' ' + s.toLowerCase().replace(/[^a-z0-9'’–-]+/g, ' ') + ' ', words = (s.match(/\S+/g) || []).length, cited = new Set(); (s.match(/\blines? ?\d+|\(\d{1,3}(?:[–-]\d{1,3})?\)/gi) || []).forEach(x => cited.add(x.replace(/\D+/, '')));
    const voc = [...new Set(VOC)].filter(v => v.length > 4 && low.includes(' ' + v + ' '));
    return { words, lines: cited.size, voc, why: (s.match(/\b(because|so that|this shows|which shows|suggests?|the audience|in order to|to show|to make)\b/gi) || []).length };
  }
  const api = { PAPERS, add, BANDS, bandsOf, taken, mark, counts, MINS };
  root.DramaMock = api;
  if (typeof document === 'undefined') { if (typeof module !== 'undefined' && module.exports) module.exports = api; return; }

  const KEY = id => 'dr.mock.' + id, IDS = ['1', '2'], NAMES = { A: 'Extract 1', B: 'Extract 2', C: 'Your devised piece' };
  const clock = s => { s = Math.max(0, Math.round(s)); return `${s / 3600 | 0}:${String((s % 3600) / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  const load = src => new Promise(ok => { const el = document.createElement('script'); el.src = src; el.onload = () => ok(true); el.onerror = () => { el.remove(); ok(false); }; document.head.appendChild(el); });
  let css = null; const style = () => css || (css = new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/mock.css?v=3'; l.onload = l.onerror = ok; document.head.appendChild(l); }));

  function hub(h) {
    document.title = 'Mock papers · Drama | Fresh';
    const state = id => { const r = h.store.get(KEY(id), null); if (!r) return 'Not started'; if (!r.end) return `In progress · ${clock(MINS * 60 - r.t)} left`; const T = r.sum; return T ? `Marked: ${T[0]} / 80${T[1] ? ` · ${h.plural(T[1], 'answer')} still to mark` : ''}` : 'Finished: ready to mark'; };
    h.view.innerHTML = `<div class="page">${h.setHead('x1-1', { hue: '--hue:var(--ex)', crumbs: [['#course', 'Drama'], ['', 'Mock papers']], kicker: '80 marks · 2 h 30 min', h1: 'Mock papers', lead: '<p>Two written papers in the layout of the real one. Both use the same two extracts, so read those first, as you would with the pre-release. Section C is on the piece you devised.</p>' })}
      <div class="ps-cta">${IDS.map(id => `<a class="ps-cta-card panel" href="#mock/${id}" style="--hue:var(--ex)">${h.pic(id === '1' ? 'x1-1' : 's1-1')}<b>Paper ${id}</b><span>${id === '1' ? 'Mara’s secret, a storm of sound, and a director’s 15-marker on dramatic irony or a set design.' : 'A brother and sister, the last light, and a 15-marker on physical comedy or costume, light and sound.'}</span><span class="dm-state">${state(id)}</span></a>`).join('')}${[[1, 'x1-2', 'de', 'The Last Ferry'], [2, 'x1-3', 'el', 'Room for Improvement']].map(([n, p, c, t]) => `<a class="ps-cta-card panel" href="#extract/${n}" style="--hue:var(--${c})">${h.pic(p)}<b>Read Extract ${n}</b><span>${t}</span></a>`).join('')}</div>
      <p class="dm-note">The questions, answers and bands were written for Fresh and are not Cambridge’s. Short answers are marked by key words; you mark the longer ones against the bands. Treat the total as a guide, not a grade.</p></div>`;
  }

  function show(h, hash) {
    style(); const [page, id, part] = hash.split('/'); let stop = null, dead = false;
    if (page === 'mocks' || !IDS.includes(id)) { hub(h); return null; }
    h.view.innerHTML = '<div class="page"><p class="def-wait">Opening the paper…</p></div>';
    Promise.all([style(), PAPERS[id] || load(`js/mocks/${id}.js?v=1`)]).then(() => {
      if (dead) return; if (!PAPERS[id]) { h.view.innerHTML = '<div class="page"><p class="def-wait">The paper did not load. Check your connection, then open it again.</p></div>'; return; }
      const P = PAPERS[id], run = h.store.get(KEY(id), null);
      stop = part === 'marks' && run && run.end ? review(h, P, run) : run && !run.end ? sit(h, P, run) : front(h, P, run);
    });
    return () => { dead = true; if (stop) stop(); };
  }

  function front(h, P, run) {
    document.title = `${P.t} · Drama | Fresh`;
    h.view.innerHTML = `<div class="page">${h.setHead(P.scene || 'x1-1', { cls: 'is-slim', hue: '--hue:var(--ex)', crumbs: [['#course', 'Drama'], ['#mocks', 'Mock papers'], ['', P.t]], kicker: 'Written exam practice', h1: P.t })}
      <section class="sheet dm-front"><table class="tb"><tr><th>Section</th><th>About</th><th>Answer</th><th>Marks</th></tr><tr><td>A</td><td>${h.esc(h.X[1].title)}</td><td>Questions 1 to 6</td><td>30</td></tr><tr><td>B</td><td>${h.esc(h.X[2].title)}</td><td>Question 7, then 8 <b>or</b> 9</td><td>25</td></tr><tr><td>C</td><td>Your own devised piece</td><td>Questions 10 and 11</td><td>25</td></tr></table>
      <ul><li>The clock starts at 2 h 30 min. You can pause it, close the page and come back.</li><li>The extracts are beside the questions, clean, without notes.</li><li>Give line numbers. That is how an examiner sees that your idea belongs to this play.</li></ul>
      <div class="q-in"><button type="button" class="btn" data-dm="start">${run ? 'Sit it again' : 'Start the paper'}</button>${run ? `<a class="btn ghost" href="#mock/${P.id}/marks">See my marked paper</a>` : ''}</div>${run ? '<p class="dm-note">Sitting it again clears the answers and marks from last time.</p>' : ''}</section></div>`;
    let stop = null;
    const click = e => { if (!e.target.closest('[data-dm="start"]')) return; h.view.removeEventListener('click', click); const r = { t: 0, on: 1, ans: {}, self: {}, pick: 0 }; h.store.set(KEY(P.id), r); stop = sit(h, P, r); };
    h.view.addEventListener('click', click); return () => { h.view.removeEventListener('click', click); if (stop) stop(); };
  }

  const speechQ = (h, Q) => h.inline(Q.q);
  function sit(h, P, run) {
    document.title = `${P.t} · Drama | Fresh`; let at = run.at || 1, side = 'q', last = performance.now(), arm = 0; run.on = 1; const LEFT = MINS * 60;
    const save = () => h.store.set(KEY(P.id), run), Qs = () => P.qs, sec = Q => Q.sec, done = Q => !!String(run.ans[Q.n] || '').trim();
    h.view.innerHTML = `<div class="page dm-sit"><div class="dm-bar"><div class="dm-clock"><b id="dmT"></b><button type="button" class="chip" data-dm="pause"></button><span class="grow"></span><button type="button" class="chip" data-dm="end">Finish</button></div><nav class="dm-qs" aria-label="Questions">${Qs().map(Q => `<button type="button" data-n="${Q.n}">${Q.n}</button>`).join('')}</nav><div class="dm-sw"><button type="button" data-side="q">Question</button><button type="button" data-side="x">Extract</button></div></div><p class="dm-late" id="dmLate" role="status"></p><div class="dm-two" id="dmTwo"><section class="sheet dm-q" id="dmQ"></section><section class="sheet dm-x" id="dmX" tabindex="0" aria-label="The extract"></section></div></div>`;
    let shown = '';
    const bar = () => { h.$('#dmT').textContent = clock(LEFT - run.t); h.$('[data-dm="pause"]').textContent = run.on ? 'Pause' : 'Carry on'; h.$('#dmLate').textContent = run.t >= LEFT ? 'Time is up. In the exam you would stop here; you can keep writing, or press Finish.' : ''; };
    const nav = () => h.$$('.dm-qs [data-n]', h.view).forEach(b => { const Q = P.qs[b.dataset.n - 1]; b.classList.toggle('has', done(Q)); b.classList.toggle('out', !!Q.or && !!run.pick && run.pick !== Q.n); if (Q.n === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); b.setAttribute('aria-label', `Question ${Q.n}, ${Q.k} marks${done(Q) ? ', answered' : ''}`); });
    const draw = top => {
      const Q = P.qs[at - 1], n = { A: 1, B: 2 }[sec(Q)], off = Q.or && run.pick !== Q.n; run.at = at; save();
      h.$('#dmTwo').className = `dm-two side-${n ? side : 'q'}${n ? '' : ' is-one'}`; h.$$('[data-side]', h.view).forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.side === side)); }); h.$('.dm-sw').hidden = !n;
      h.$('#dmQ').innerHTML = `<p class="kicker">Section ${Q.sec} · ${NAMES[Q.sec]}</p>${Q.or ? `<p class="dm-or">Answer question 8 <b>or</b> question 9.</p>` : ''}<h2><span>${Q.n}</span> ${speechQ(h, Q)} <b class="dm-k">[${Q.k}]</b></h2>
        ${off ? `<div class="q-in"><button type="button" class="btn small" data-dm="pick">${run.pick ? 'Switch to this one' : 'Choose this one'}</button></div>${run.pick ? `<p class="dm-note">You chose question ${run.pick}. Your answer there is kept, but only one is marked.</p>` : ''}` : `<label class="sr" for="dmA">Your answer</label><textarea id="dmA" rows="${Q.k < 5 ? 5 : Q.k === 5 ? 10 : 18}" placeholder="${Q.sec === 'C' ? 'Name your piece and its intention in a sentence, then answer.' : 'Line, choice, effect.'}">${h.esc(run.ans[Q.n] || '')}</textarea><p class="dm-w" id="dmW"></p>`}
        <div class="dm-nx"><button type="button" class="chip" data-go="-1"${at === 1 ? ' disabled' : ''}>Back</button><button type="button" class="chip" data-go="1"${at === P.qs.length ? ' disabled' : ''}>Next question</button></div>`;
      words(); const key = n ? n + ':' + (Q.from || 0) : '';
      if (n && key !== shown) { const X = h.X[n], box = h.$('#dmX'); if (shown[0] !== key[0]) box.innerHTML = `<h3>${h.esc(X.title)}</h3>${root.DramaStudio.front(X, h)}${root.DramaStudio.text(X, h)}`; h.$$('.xt-l', box).forEach(l => l.classList.toggle('is-in', !!Q.from && +l.dataset.n >= Q.from && +l.dataset.n <= Q.to)); shown = key; toLine(Q); }
      nav(); bar(); if (top) root.scrollTo(0, 0);
    };
    const toLine = Q => { const box = h.$('#dmX'), l = Q.from && h.$(`[data-n="${Q.from}"]`, box); box.scrollTop = l ? l.offsetTop - 60 : 0; };
    const words = () => { const a = h.$('#dmA'), Q = P.qs[at - 1]; if (a) h.$('#dmW').textContent = `${h.plural((a.value.match(/\S+/g) || []).length, 'word')} · about ${Math.round(Q.k * 1.8)} minutes for ${Q.k} marks`; };
    const tick = () => { const now = performance.now(), d = Math.min(5, (now - last) / 1000); last = now; if (!run.on || document.hidden) return; run.t += d; bar(); };
    const t1 = setInterval(tick, 1000), t2 = setInterval(save, 10000);
    const input = e => { if (e.target.id !== 'dmA') return; run.ans[at] = e.target.value; if (!run.on) { run.on = 1; last = performance.now(); } words(); nav(); save(); };
    const finish = () => { run.end = Date.now(); run.on = 0; save(); location.hash = `#mock/${P.id}/marks`; };
    const click = e => {
      const n = e.target.closest('#dmQ, .dm-qs') && e.target.closest('[data-n]'); if (n) { at = +n.dataset.n; side = 'q'; draw(true); return; }
      const g = e.target.closest('[data-go]'); if (g) { at += +g.dataset.go; side = 'q'; draw(true); return; }
      const s = e.target.closest('[data-side]'); if (s) { side = s.dataset.side; draw(false); if (side === 'x') toLine(P.qs[at - 1]); return; }
      const b = e.target.closest('[data-dm]'); if (!b) return; const k = b.dataset.dm;
      if (k === 'pause') { run.on = run.on ? 0 : 1; last = performance.now(); save(); bar(); }
      if (k === 'pick') { run.pick = at; draw(false); const a = h.$('#dmA'); if (a) a.focus(); }
      if (k === 'end') { const left = 10 - taken(P, run).filter(done).length; if (left > 0 && !arm) { arm = 1; b.textContent = `${left} not answered. Finish anyway?`; b.classList.add('is-warn'); setTimeout(() => { arm = 0; if (b.isConnected) { b.textContent = 'Finish'; b.classList.remove('is-warn'); } }, 5000); } else finish(); }
    };
    const hide = () => { if (document.hidden) save(); else last = performance.now(); };
    h.view.addEventListener('input', input); h.view.addEventListener('click', click); document.addEventListener('visibilitychange', hide); root.addEventListener('pagehide', save); draw(true);
    return () => { clearInterval(t1); clearInterval(t2); h.view.removeEventListener('input', input); h.view.removeEventListener('click', click); document.removeEventListener('visibilitychange', hide); root.removeEventListener('pagehide', save); if (!run.end) save(); };
  }

  function review(h, P, run) {
    document.title = `${P.t}: marks · Drama | Fresh`; const L = taken(P, run), para = s => String(s).split('\n').map(x => `<p>${h.inline(x)}</p>`).join('');
    const calc = () => { const R = L.map(Q => ({ Q, r: mark(Q, run.ans[Q.n], run.self[Q.n], h.KW) })); run.sum = [R.reduce((a, x) => a + x.r.got, 0), R.filter(x => x.r.wait).length]; h.store.set(KEY(P.id), run); return R; };
    const top = R => { const got = s => R.filter(x => x.Q.sec === s).reduce((a, x) => a + x.r.got, 0), weak = R.filter(x => !x.r.wait && x.r.got / x.Q.k < .6).sort((a, b) => b.Q.k - a.Q.k).filter((x, i, a) => a.findIndex(y => y.Q.les === x.Q.les) === i).slice(0, 4);
      return `<div class="dm-score"><b>${run.sum[0]}</b><span>out of 80${run.sum[1] ? ` · ${h.plural(run.sum[1], 'answer')} still to mark` : ''}</span></div><div class="dm-by">${[['A', 30], ['B', 25], ['C', 25]].map(s => `<div><span>Section ${s[0]}</span><b>${got(s[0])} / ${s[1]}</b><div class="meter"><i style="--v:${got(s[0]) / s[1] * 100}%"></i></div></div>`).join('')}<p>Time used: ${clock(run.t)}.${run.pick ? '' : ' You did not choose question 8 or 9.'}</p>${weak.length ? `<p><b>Go back to:</b> ${weak.map(x => `<a href="#${x.Q.les}">${h.esc(h.BY[x.Q.les].title)}</a>`).join(', ')}.</p>` : ''}</div>`; };
    const card = ({ Q, r }) => { const s = String(run.ans[Q.n] || '').trim(), self = run.self[Q.n]; let m;
      if (r.blank) m = ''; else if (Q.p) m = `<h4>Tick what you really said</h4><div class="dm-pts">${Q.p.map((p, i) => `<label><input type="checkbox" data-tk="${Q.n}:${i}"${r.ticks[i] ? ' checked' : ''}><span>${h.esc(p[0])}</span></label>`).join('')}</div><p class="dm-note">Key words found the first ticks. Change any that are wrong.${Q.w ? ' ' + h.esc(Q.w) : ''}</p>`;
      else { const c = counts(Q, s), ask = Q.sec === 'C' ? [['Words', c.words], ['Reasons and effects', c.why], ['Drama terms', c.voc.length]] : [['Words', c.words], ['Lines you named', c.lines], ['Reasons and effects', c.why], ['Drama terms', c.voc.length]];
        m = `<h4>Choose the band that fits, then the mark</h4><div class="dm-bands">${bandsOf(Q).map(b => `<div class="dm-band${self >= b[0] && self <= b[1] ? ' on' : ''}"><p>${h.inline(b[2])}</p><div>${Array.from({ length: b[1] - b[0] + 1 }, (_, i) => b[1] - i).map(v => `<button type="button" data-m="${Q.n}:${v}" aria-pressed="${self === v}" aria-label="${v} out of ${Q.k}">${v}</button>`).join('')}</div></div>`).join('')}</div><p class="dm-ct">${ask.map(a => `<span>${a[0]} <b>${a[1]}</b></span>`).join('')}</p><p class="dm-note">These are only counted, not judged. ${Q.sec !== 'C' && c.lines < 2 ? 'An answer that names few lines rarely reaches the top bands.' : 'More is not always better: ask whether each one explains something.'}</p>`; }
      return `<section class="sheet dm-rev" id="dmr-${Q.n}"><header><h2><span>${Q.n}</span> ${h.inline(Q.q)}</h2><b class="dm-got${r.wait ? ' wait' : ''}">${r.wait ? `– / ${Q.k}` : `${r.got} / ${Q.k}`}</b></header>
        <div class="dm-ans"><small>Your answer</small>${s ? s.split(/\n+/).map(x => `<p>${h.esc(x)}</p>`).join('') : '<p><i>No answer.</i></p>'}</div>${m}
        ${Q.ind ? `<details><summary>What a good answer could cover</summary><ul>${Q.ind.map(x => `<li>${h.esc(x)}</li>`).join('')}</ul><p class="dm-note">Other ideas can earn just as much if they fit the text.</p></details>` : ''}
        <details><summary>${Q.p ? 'A full-mark answer' : 'A top-band answer, and why'}</summary><div class="dm-model">${para(Q.m || Q.a)}</div>${Q.y ? `<p class="dm-why"><b>Why it is there.</b> ${h.esc(Q.y)}</p>` : ''}</details>
        <p class="dm-foot"><a href="#${Q.les}">Lesson: ${h.esc(h.BY[Q.les].title)}</a>${h.reportBtn(`Mock ${P.id}, question ${Q.n}`)}</p></section>`; };
    const R = calc(); h.view.innerHTML = `<div class="page dm-marks">${h.setHead('v2-3', { cls: 'is-slim', hue: '--hue:var(--ex)', crumbs: [['#course', 'Drama'], ['#mocks', 'Mock papers'], ['', `${P.t}: marks`]], h1: `${P.t}: your marks` })}<section class="sheet dm-top" id="dmTop">${top(R)}</section>${R.map(card).join('')}<div class="q-in"><a class="btn small" href="#mocks">All mock papers</a><a class="btn small ghost" href="#mock/${P.id}">Sit it again</a></div></div>`;
    if (!run.paid && L.filter(Q => String(run.ans[Q.n] || '').trim()).length >= 8) { run.paid = 1; h.store.set(KEY(P.id), run); h.earn(10, 'Finished a Drama mock paper', 'mock-' + P.id); }
    const again = n => { const R2 = calc(); h.$('#dmTop').innerHTML = top(R2); const el = h.$('#dmr-' + n), open = h.$$('details', el).map(d => d.open); el.outerHTML = card(R2.find(x => x.Q.n === n)); h.$$('#dmr-' + n + ' details', h.view).forEach((d, i) => { d.open = open[i]; }); };
    const click = e => { const b = e.target.closest('[data-m]'); if (!b) return; const [n, v] = b.dataset.m.split(':').map(Number); run.self[n] = v; again(n); const f = h.$(`[data-m="${n}:${v}"]`, h.view); if (f) f.focus({ preventScroll: true }); };
    const change = e => { const x = e.target.dataset.tk; if (!x) return; const [n, i] = x.split(':').map(Number), Q = P.qs[n - 1], T = mark(Q, run.ans[n], run.self[n], h.KW).ticks.slice(); T[i] = e.target.checked; run.self[n] = T; again(n); const f = h.$(`[data-tk="${x}"]`, h.view); if (f) f.focus({ preventScroll: true }); };
    h.view.addEventListener('click', click); h.view.addEventListener('change', change); root.scrollTo(0, 0);
    return () => { h.view.removeEventListener('click', click); h.view.removeEventListener('change', change); };
  }
  api.show = show;
})(typeof window !== 'undefined' ? window : globalThis);
