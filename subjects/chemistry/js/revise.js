/* Quilio: your record, the welcome-back revision window, and "More example questions".
   - Record (#record): every lecture you spend time on, answer a question in, or mark as done is saved in this browser.
   - Welcome back: on your next visit, a window asks a few questions on what you studied before. Nothing behind it can be
     clicked until it is closed with the × button. (The Periodic Table tab stays in reach, because the questions need it.)
   - More example questions: under a lecture's questions, one button lays out past paper questions, the rest of the
     topic's questions and Level Test questions.
   Nothing leaves the browser: the record lives in localStorage under "gc.rec". */
(function () {
  'use strict';
  const GC = window.GC; if (!GC || !GC.stageData || !GC.num) return;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = GC.esc, il = s => GC.inline(s), store = GC.store, view = $('#view'), html = document.documentElement;
  const plural = GC.plural || ((n, w) => `${n} ${w}${n === 1 ? '' : 's'}`);
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" width="26" height="26" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
  const KEY = 'gc.rec', LV = { 1: 'Entry', 2: 'Intermediate', 3: 'Advanced' };
  const dayOf = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const hue = L => `--hue:var(--${L.stage.id})`;

  /* ================= the record ================= */
  // R.L[lecture id] = { a: first time, t: last time, n: visits, s: seconds spent, q: { question key: [last answer right? 1/0, tries, time] } }
  function read() { const r = store.get(KEY, null); return r && r.v === 1 && r.L ? r : { v: 1, L: {}, days: [] }; }
  let R = read();
  const BEFORE = new Set(Object.keys(R.L));   // what had been studied before this visit began
  const save = () => store.set(KEY, R);
  // activity tracker: R.dm[day] = seconds studied, R.dq[day] = [answered, correct], R.log = [time, kind, lecture id, extra]
  function act(kind, id, x) { const t = Date.now(), d = dayOf(t); if (!R.log) R.log = []; if (kind === 'q') { R.dq = R.dq || {}; const v = R.dq[d] || [0, 0]; v[0]++; if (x) v[1]++; R.dq[d] = v; }
    const last = R.log[R.log.length - 1]; if (kind === 'open' && last && last[1] === 'open' && last[2] === id && t - last[0] < 36e5) return; R.log.push([t, kind, id || '', x == null ? '' : x]); if (R.log.length > 500) R.log.splice(0, R.log.length - 500); }
  const tick = s => { const d = dayOf(Date.now()); R.dm = R.dm || {}; R.dm[d] = (R.dm[d] || 0) + s; };
  function touch(id, visit) {
    const t = Date.now(); let e = R.L[id]; if (!e) e = R.L[id] = { a: t, t, n: 0, s: 0, q: {} };
    e.t = t; if (visit) e.n++; const d = dayOf(t); if (R.days[R.days.length - 1] !== d) { R.days.push(d); if (R.days.length > 400) R.days.shift(); }
    return e;
  }
  // a lecture counts as studied after ten seconds on it, or as soon as a question is answered or it is marked as done
  let cur = null, lastAct = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'pointermove'].forEach(ev => window.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
  function count() { if (!cur || cur.counted) return; cur.counted = true; const e = touch(cur.id, true); e.s += cur.sec; tick(cur.sec); act('open', cur.id); save(); }
  setInterval(() => {
    if (!cur || document.hidden || M || Date.now() - lastAct > 120000) return;
    cur.sec += 5; if (!cur.counted) { if (cur.sec >= 10) count(); } else { touch(cur.id).s += 5; tick(5); save(); }
  }, 5000);
  function answer(id, key, ok) {
    if (cur && cur.id === id) count(); const e = touch(id), p = e.q[key] || [0, 0, 0];
    e.q[key] = [ok ? 1 : 0, p[1] + 1, Date.now(), (p[3] || (p[1] && !p[0] ? 1 : 0)) + (ok ? 0 : 1)]; act('q', id, ok ? 1 : 0); save(); window.dispatchEvent(new CustomEvent('gc-answer', { detail: { id, key, ok } }));
  }
  window.addEventListener('gc-view', () => {
    const c = GC.cur(); cur = c ? { id: c.L.id, sec: 0, counted: false } : null;
    if (c) setTimeout(() => addMore(c.L), 0);
  });
  // answers in a lecture's own questions: app.js marks them, and this reads the result off the page afterwards
  view.addEventListener('click', e => {
    const c = GC.cur(); if (!c) return;
    if (e.target.closest('[data-act="done"]')) { count(); if (!GC.done.has(c.L.id)) { act('done', c.L.id); save(); } return; }
    const el = e.target.closest('.quiz .q'); if (!el || el.dataset.src) return; const fb = $('.fb', el); if (!fb || fb.hidden) return;
    const k = el.dataset.k, act = e.target.closest('[data-act]'), hasOk = fb.classList.contains('ok'), hasNo = fb.classList.contains('no'); let ok = null;
    if (k === 'c' && e.target.closest('[data-o]')) ok = hasOk;
    else if (k === 'n' && act && act.dataset.act === 'check' && (hasOk || hasNo)) ok = hasOk;
    else if (k === 'q' && act && act.dataset.act === 'mark' && $('textarea', el).value.trim()) ok = hasOk;
    if (ok !== null) answer(c.L.id, k + el.dataset.i, ok);
  });
  // a lecture question the student marked (Mark it myself, js/app.js) counts like any other
  document.addEventListener('self-marked', e => { const el = e.target.closest('.quiz .q'), c = GC.cur(); if (el && !el.dataset.src && c) answer(c.L.id, 'q' + el.dataset.i, e.detail.ok); });

  /* ================= question cards (used by the window and by "More example questions") ================= */
  const REG = new Map(), PP = new Map();
  // a part of an exam question (js/exam-questions.js) counts in the activity tracker only: its marks are kept with the question
  const record = (it, ok) => { if (it.exam) { act('q', it.src, ok ? 1 : 0); save(); } else answer(it.src, it.k + it.i, ok); };
  const itemsOf = (L, rec) => { const out = []; if (!rec) return out; rec.c.forEach((q, i) => out.push({ src: L.id, k: 'c', i, q })); rec.n.forEach((q, i) => out.push({ src: L.id, k: 'n', i, q })); rec.q.forEach((q, i) => out.push({ src: L.id, k: 'q', i, q })); ((window.QDiagrams || {})[L.id] || []).forEach((q, i) => out.push({ src: L.id, k: 'd', i, q })); return out; };
  const ltItems = () => ((window.LevelTest || {}).Q || []).map((q, i) => ({ src: q.lec, k: 'lt', i, q })).filter(x => GC.BY[x.src]);
  function card(it, tag) {
    const L = GC.BY[it.src], q = it.q, mc = it.k === 'c' || (it.k === 'lt' && q.o), marks = it.k === 'n' || it.k === 'q' || it.k === 'd' ? q.k : 1;
    REG.set(it.src + '|' + it.k + '|' + it.i, it);
    const src = it.exam ? '' : `<a class="q-src" href="#${L.id}" style="${hue(L)}">${tag ? `<b>${esc(tag)}</b>` : ''}${L.stage.label} ${L.code} · ${esc(L.title)}</a>`;
    const body = it.k === 'd' ? (window.QDiagram ? QDiagram.render(it) : '') : mc ? `<div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${il(o)}</button>`).join('')}</div>`
      : it.k === 'q' ? `<textarea aria-label="Your answer" placeholder="Write your answer here…"></textarea><div class="q-in"><button type="button" class="btn small" data-rv="self">Mark it myself</button><button type="button" class="chip" data-rv="mark">Mark with AI</button><button type="button" class="chip" data-rv="model">Show mark scheme</button></div>`
        : `<div class="q-in"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Your answer, as a number" placeholder="your answer${q.u ? ' in ' + esc(q.u) : ''}"><button type="button" class="btn small" data-rv="check">Check</button><button type="button" class="chip" data-rv="work">Show working</button></div>`;
    return `<div class="q xq" data-src="${it.src}" data-k="${it.k}" data-i="${it.i}">${src}<div class="q-top"><p>${it.l ? `<b class="eq-l">${esc(it.l)}</b> ` : ''}${il(q.q)}</p><i>${plural(marks, 'mark')}</i></div>${body}<div class="fb" hidden></div></div>`;
  }
  function reward(it, amount, label) { try { if (window.FreshPoints && it.k !== 'lt') void window.FreshPoints.earn('Chemistry', amount, label, 'practice:' + it.src + ':' + it.k + ':' + it.i); } catch (e) { } }
  // homework mode: the answer is saved and marked for the teacher, but nothing tells the student whether it was right
  function quietCard(e, el, it) {
    const q = it.q, fb = $('.fb', el), o = e.target.closest('[data-o]'), act = e.target.closest('[data-rv]'), a = act && act.dataset.rv;
    if (el.dataset.res) return; const note = t => { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = t; };
    let ok = null;
    if (o && !o.disabled) { const pick = +o.dataset.o; ok = pick === q.a; el.dataset.pick = pick; $$('.opts button', el).forEach(b => { b.disabled = true; }); o.classList.add('is-picked'); }
    else if (a === 'check' && (it.k === 'n' || it.k === 'lt')) { const inp = $('input', el), v = inp.value;
      if (isNaN(GC.num(v))) { note('Type a number first, for example 0.25 or 2.4 × 10^3.'); return; }
      if (it.k === 'n') { const u = GC.num(v); ok = q.a.some(x => { const w = GC.num(x); return Math.abs(u - w) <= Math.abs(w) * 0.011 + 1e-12; }); } else ok = window.LevelTest.isRight(q, v);
      inp.readOnly = true; act.disabled = true; act.textContent = 'Saved ✓'; }
    else if (it.k === 'd' && a === 'dreset') { QDiagram.reset(el, it); return; }
    else if (it.k === 'd' && a === 'dcheck') { if (!QDiagram.placed(el)) { note('Drag the cards into place first.'); return; }
      const r = QDiagram.grade(el, it); ok = r.ok; el.dataset.pts = r.bits.join(''); el.dataset.score = r.score; el.classList.add('dg-locked');
      act.disabled = true; act.textContent = 'Saved ✓'; const rs = $('[data-rv="dreset"]', el); if (rs) rs.remove(); }
    else if (a === 'mark' && it.k === 'q') { const ta = $('textarea', el), txt = ta.value.trim(); if (!txt) { note('Write your answer first.'); return; }
      const QM = window.QuilioMarker, hits = QM ? QM.instant(q, txt).hits : q.p.map(p => GC.hit(GC.norm(txt), p[1])); ok = Math.min(q.k, hits.filter(Boolean).length) === q.k; el.dataset.pts = hits.map(h => h ? 1 : 0).join('');
      ta.readOnly = true; act.disabled = true; act.textContent = 'Saved ✓';
      // homework stays quiet: the local AI (js/ai-marker.js) checks the answer, then it is saved for the teacher
      if (QM && QM.follow(el, q, txt, hits, { quiet: true, done: r => { act.textContent = 'Saved ✓'; el.dataset.res = r.ok ? '1' : '0'; el.classList.add('is-saved'); el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true })); } })) { act.textContent = 'Saving…'; return; } }
    if (ok === null) return; fb.hidden = true; el.dataset.res = ok ? '1' : '0'; el.classList.add('is-saved');
    el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true }));
  }
  function onCard(e) {
    const el = e.target.closest('.q[data-src]'), it = REG.get(el.dataset.src + '|' + el.dataset.k + '|' + el.dataset.i); if (!it) return;
    if (el.closest('.hw-quiet')) return quietCard(e, el, it);
    const q = it.q, fb = $('.fb', el), o = e.target.closest('[data-o]'), act = e.target.closest('[data-rv]'), a = act && act.dataset.rv;
    const show = (cls, h) => { fb.hidden = false; fb.className = 'fb' + (cls ? ' ' + cls : ''); fb.innerHTML = h; };
    let ok = null, seen = false;
    if (it.k === 'd') {
      if (a === 'dreset') { QDiagram.reset(el, it); fb.hidden = true; delete el.dataset.res; const b = $('[data-rv="dcheck"]', el); if (b) b.disabled = false; return; }
      if (a !== 'dcheck') return;
      if (!QDiagram.placed(el)) { show('', 'Drag the cards into place first.'); return; }
      const r = QDiagram.grade(el, it); ok = r.ok; el.dataset.pts = r.bits.join(''); el.dataset.score = r.score; act.disabled = true;
      show(ok ? 'ok' : r.score ? '' : 'no', QDiagram.show(el, it, r)); if (ok) reward(it, 3, 'Correct diagram question');
      record(it, ok); el.dataset.res = ok ? '1' : '0'; el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true })); return;
    }
    if (o && !o.disabled) {
      const pick = +o.dataset.o; ok = pick === q.a; $$('.opts button', el).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      show(ok ? 'ok' : 'no', `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${il(it.k === 'lt' ? q.w : q.y)}`); if (ok) reward(it, 3, 'Correct quiz answer');
    } else if (a && it.k === 'n') {
      const steps = `<ol class="steps">${q.st.map(s => `<li>${il(s.replace(/^[A-Z]\d\s+/, ''))}</li>`).join('')}</ol>`;
      if (a === 'work' && it.exam && window.SelfMark && $('input', el).value.trim() && el.dataset.res !== '1') {   // a wrong answer can still earn marks for its working
        const id = 'eq:' + it.i; window.SelfMark.start(id); $('input', el).readOnly = true; $('[data-rv="check"]', el).disabled = true;
        const near = q.k > 1; delete el.dataset.pts;
        show('', near ? window.SelfMark.html(id, { max: q.k, points: q.st.map(il), save: v => { el.dataset.pts = '1'.repeat(v.score); el.dataset.res = v.score === q.k ? '1' : '0'; record(it, v.score === q.k); el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true })); } }) : `<b>Working</b>${steps}`); seen = true; }
      else if (a === 'work') { if (it.exam) { $('input', el).readOnly = true; $('[data-rv="check"]', el).disabled = true; } show('', `<b>Working</b>${steps}<b>Answer: ${esc(q.a[0])}</b>`); seen = true; }
      else { const u = GC.num($('input', el).value); if (isNaN(u)) show('', 'Type a number first, for example 0.25 or 2.4 × 10^3.'); else { ok = q.a.some(x => { const v = GC.num(x); return Math.abs(u - v) <= Math.abs(v) * 0.011 + 1e-12; }); show(ok ? 'ok' : 'no', ok ? `<b>Correct: ${esc(q.a[0])}.</b> ${plural(q.k, 'mark')}.${steps}` : '<b>Not yet.</b> Check your working and the sign, then try again, or press Show working.'); if (ok) reward(it, 5, 'Calculation solved'); } }
    } else if (a && it.k === 'lt') {
      const ans = `<b>Answer: ${esc(String(q.a))}${q.u ? ' ' + esc(q.u) : ''}.</b> ${il(q.w)}`;
      if (a === 'work') { show('', ans); seen = true; }
      else { const v = $('input', el).value; if (isNaN(GC.num(v))) show('', 'Type a number first.'); else { ok = window.LevelTest.isRight(q, v); show(ok ? 'ok' : 'no', ok ? `<b>Correct.</b> ${il(q.w)}` : '<b>Not yet.</b> Try again, or press Show working.'); } }
    } else if (a && it.k === 'q') {
      const txt = $('textarea', el).value.trim(), model = `<p style="margin-top:8px"><b>Model answer.</b> ${il(q.a)}</p>`;
      if (a === 'self' && window.SelfMark) {   // ../self-mark.js: the student ticks their own points
        if (!txt) { show('', 'Write your answer first.'); $('textarea', el).focus(); return; }
        const id = 'rv:' + el.dataset.src + ':' + it.i; window.SelfMark.start(id);
        show('', window.SelfMark.html(id, { max: q.k, points: q.p.map(p => il(p[0])), model: il(q.a), save: v => { const full = v.score === q.k; el.dataset.pts = '1'.repeat(v.score); if (v.score > 0) reward(it, 10, 'Written practice marked'); record(it, full); el.dataset.res = full ? '1' : '0'; el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true })); } }));
        return;
      }
      if (a === 'model' || !txt) { show('', `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${il(p[0])}</li>`).join('')}</ul>${model}`); seen = true; }
      else { const t = GC.norm(txt), QM = window.QuilioMarker, hits = QM ? QM.instant(q, txt).hits : q.p.map(p => GC.hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length); ok = score === q.k;
        show(ok ? 'ok' : score ? '' : 'no', `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${il(p[0])}</li>`).join('')}</ul>${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key words, so check your answer against the model as well.</p>`); if (score > 0) reward(it, 10, 'Written practice marked');
        // js/ai-marker.js: who marked it; when the local AI checks the answer, it finishes the card (and tells the page) when done
        if (QM && QM.follow(el, q, txt, hits, { il, done: r => { if (r.score > 0 && !score) reward(it, 10, 'Written practice marked'); record(it, r.ok); el.dataset.res = r.ok ? '1' : '0'; el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true })); } })) return; }
    }
    if (ok !== null) { record(it, ok); el.dataset.res = ok ? '1' : '0'; } else if (seen && !el.dataset.res) el.dataset.res = 's';
    if (ok !== null || seen) el.dispatchEvent(new CustomEvent('rv-answer', { bubbles: true }));
  }
  // in the capture phase, so that app.js (which would mark the card against the open lecture) never sees these clicks
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.q[data-src]')) { e.stopPropagation(); onCard(e); } }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.q[data-src] input')) { e.preventDefault(); const b = $('[data-rv="check"]', e.target.closest('.q')); if (b) b.click(); } });

  /* ================= choosing questions to revise ================= */
  async function build(ids, n) {
    const Ls = ids.map(id => GC.BY[id]).filter(Boolean); if (!Ls.length) return [];
    const G = GC.lectData ? await GC.lectData(Ls) : {}; if (!GC.lectData) await Promise.all([...new Set(Ls.map(L => L.stage))].map(S => GC.stageData(S).then(g => { G[S.id] = g; })));
    const lt = ltItems(), used = new Set();
    // wrong last time first, then never tried, then right last time; quick questions before long ones
    const rank = it => { const p = ((R.L[it.src] || {}).q || {})[it.k + it.i]; return (p ? (p[0] ? 1 : 3) : 2) + (levelOf(it) - 1) * .55 + (it.k === 'c' ? .6 : it.k === 'lt' ? .5 : it.k === 'n' ? .4 : 0) + Math.random() * .5; };
    const pools = Ls.map(L => {
      let p = itemsOf(L, G[L.stage.id][L.id]).concat(lt.filter(x => x.src === L.id));
      if (!p.length) L.topic.lectures.forEach(l => { if (l !== L) p = p.concat(itemsOf(l, G[L.stage.id][l.id])); });
      return p.map(it => [rank(it), it]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    });
    const out = []; let moved = true;
    while (out.length < n && moved) { moved = false; for (const p of pools) { while (p.length && used.has(p[0].src + p[0].k + p[0].i)) p.shift(); if (p.length && out.length < n) { const it = p.shift(); used.add(it.src + it.k + it.i); out.push(it); moved = true; } } }
    return out;
  }

  /* ================= the revision window ================= */
  let M = null;
  function openWindow(items, o) {
    if (M || !items.length) return;
    const Ls = [...new Set(items.map(it => it.src))].map(id => GC.BY[id]);
    const d = document.createElement('div'); d.className = 'rv';
    d.innerHTML = `<div class="rv-card" role="dialog" aria-modal="true" aria-labelledby="rvH" tabindex="-1">
      <header class="rv-head"><p class="rv-kick">${esc(o.kick)}</p><h2 id="rvH">${o.title}</h2><p class="rv-sub">${esc(o.sub)}</p><div class="rv-from">${Ls.map(L => `<span>${L.stage.label} ${L.code} · ${esc(L.title)}</span>`).join('')}</div>
        <button type="button" class="rv-x" aria-label="Close the revision questions">×</button></header>
      <div class="rv-body"><div class="quiz">${items.map(it => card(it)).join('')}</div><div class="rv-end" hidden></div></div>
      <footer class="rv-foot"><span class="rv-score" aria-live="polite"></span><span class="rv-hint">Press <b>×</b> to close</span></footer></div>`;
    const held = []; [...document.body.children].forEach(c => { if (!c.matches('.qpt, .qpt-tab, script, style') && !c.inert) { c.inert = true; held.push(c); } });
    document.body.appendChild(d); html.classList.add('rv-on');
    const prev = document.activeElement, x = $('.rv-x', d), cardEl = $('.rv-card', d);
    const tally = () => {
      const qs = $$('.q', d), done = qs.filter(q => q.dataset.res), right = qs.filter(q => q.dataset.res === '1');
      $('.rv-score', d).innerHTML = `<b>${done.length}</b> of ${qs.length} answered · <b>${right.length}</b> correct`;
      if (done.length === qs.length) {
        const miss = [...new Set(qs.filter(q => q.dataset.res !== '1').map(q => q.dataset.src))].map(id => GC.BY[id]), end = $('.rv-end', d), all = right.length === qs.length;
        end.hidden = false; end.innerHTML = `<p class="rv-end-big">${right.length} out of ${qs.length}</p><p>${all ? 'All correct. It has stuck.' : right.length >= qs.length / 2 ? 'Most of it has stuck.' : 'This needs another look.'}${miss.length ? ' Worth reading again: ' + miss.map(L => `<a href="#${L.id}">${L.stage.label} ${L.code} ${esc(L.title)}</a>`).join(', ') + '.' : ''}</p><p class="rv-end-x">Press × at the top to carry on.</p>`;
        x.classList.add('is-go'); if (!d.dataset.logged) { d.dataset.logged = '1'; act('rv', '', right.length + '/' + qs.length); save(); }
      }
    };
    const close = () => {
      if (!M) return; M = null; d.classList.remove('in'); html.classList.remove('rv-on'); held.forEach(c => { c.inert = false; }); window.removeEventListener('hashchange', close);
      setTimeout(() => d.remove(), 260); R.pop = Date.now(); save(); try { if (prev && prev.focus && prev.isConnected) prev.focus({ preventScroll: true }); } catch (e) { }
      if (location.hash === '#record') page(view);
    };
    d.addEventListener('rv-answer', tally); x.addEventListener('click', close);
    // a click on the dimmed background does nothing except point at the ×
    d.addEventListener('pointerdown', e => { if (e.target === d) { x.classList.remove('nudge'); void x.offsetWidth; x.classList.add('nudge'); } });
    window.addEventListener('hashchange', close);   // a link inside the window was followed
    M = { close }; tally(); requestAnimationFrame(() => { d.classList.add('in'); try { cardEl.focus({ preventScroll: true }); } catch (e) { } });
  }
  const recent = (ids, n) => { const s = ids.filter(id => GC.BY[id] && R.L[id]).sort((a, b) => R.L[b].t - R.L[a].t), out = s.slice(0, n); if (s.length > n) out.push(s[n + (Math.random() * (s.length - n) | 0)]); return out; };

  // the next visit: once per browser session, after the entrance film, if anything was studied before
  let tried = false;
  async function welcome() {
    if (tried || M || !GC.IDX) return; const loading = document.getElementById('science-loading'), h = location.hash.slice(1);
    if (html.classList.contains('intro') || (window.GCIntro && window.GCIntro.playing) || (loading && !loading.hidden) || ['', 'start', 'enter', 'home', 'level-test'].includes(h) || h === 'record' || h === 'mistakes' || h.startsWith('hw=') || h.startsWith('teach')) return;
    if (/[?&]from=planner\b/.test(location.search)) { tried = true; return; }   // a topic link from the Fresh Planner opens the topic itself
    tried = true; let seen = false; try { seen = sessionStorage.getItem('gc.rv') === '1'; sessionStorage.setItem('gc.rv', '1'); } catch (e) { }
    const ids = recent([...BEFORE], 3); if (seen || !ids.length) return;
    html.classList.add('rv-pending');
    try {
      const items = await build(ids, 5); if (!items.length) return;
      if (html.classList.contains('intro') || ['', '#start', '#enter', '#home'].includes(location.hash)) { tried = false; try { sessionStorage.removeItem('gc.rv'); } catch (e) { } return; }
      openWindow(items, { kick: 'Welcome back', title: 'Do you still <b>remember</b> this?', sub: `${plural(items.length, 'quick question')} on what you studied last time. Answer them before you carry on.` });
    } catch (e) { } finally { html.classList.remove('rv-pending'); }
  }
  const later = ms => setTimeout(welcome, ms);
  window.addEventListener('gc-intro-done', () => later(700)); window.addEventListener('fresh-science-ready', () => later(900)); window.addEventListener('gc-view', () => later(900)); later(1300);
  async function reviseNow(ids, sub) {
    const items = await build(ids, 5);
    if (items.length) openWindow(items, { kick: 'Revision', title: 'Quick <b>revision</b>', sub: sub || `${plural(items.length, 'question')} from your record.` });
    return items.length;
  }

  /* ================= the record page ================= */
  function page(v) {
    document.title = 'Your record · Quilio';
    const ids = Object.keys(R.L).filter(id => GC.BY[id]).sort((a, b) => R.L[b].t - R.L[a].t);
    let asked = 0, right = 0, secs = 0; ids.forEach(id => { const e = R.L[id]; secs += e.s; Object.values(e.q).forEach(p => { asked++; if (p[0]) right++; }); });
    const days = new Set(R.days), today = dayOf(Date.now()); let streak = 0, t = Date.now(); if (!days.has(today)) t -= 864e5; while (days.has(dayOf(t))) { streak++; t -= 864e5; }
    const mins = s => s < 60 ? 'under 1 min' : Math.round(s / 60) + ' min';
    const label = d => d === today ? 'Today' : d === dayOf(Date.now() - 864e5) ? 'Yesterday' : new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const groups = []; ids.forEach(id => { const d = dayOf(R.L[id].t); let g = groups[groups.length - 1]; if (!g || g.d !== d) groups.push(g = { d, ids: [] }); g.ids.push(id); });
    const row = id => {
      const L = GC.BY[id], e = R.L[id], qs = Object.values(e.q), ok = qs.filter(p => p[0]).length, isDone = GC.done.has(id);
      return `<div class="rec-row panel" style="${hue(L)}"><a class="rec-main" href="#${id}"><span class="tag">${L.stage.label} ${L.code}</span><b>${esc(L.title)}</b><small>Topic ${L.topic.n} · ${esc(L.topic.title)}</small></a>
        <div class="rec-nums"><span>${e.n ? mins(e.s) : 'practised'}</span><span>${qs.length ? `${ok} of ${qs.length} correct` : 'no questions yet'}</span>${e.n > 1 ? `<span>${e.n} visits</span>` : ''}${isDone ? '<span class="rec-done">Done ✓</span>' : ''}</div>
        <button type="button" class="chip" data-rv="revise" data-id="${id}">Revise</button></div>`;
    };
    v.innerHTML = `<div class="page rec"><nav class="crumbs" aria-label="Breadcrumb"><a href="#chemistry">Chemistry</a><span>Your record</span></nav>
      ${window.GCNav ? GCNav('record') : ''}<header class="page-head"><p class="kicker">Saved in this browser only</p><h1>Your record</h1><p>Every lecture you study is saved here. The next time you open Quilio, it asks you a few questions on what you studied last time.</p></header>
      ${ids.length ? `<div class="rec-stats"><div class="panel"><b>${ids.length}</b><span>${ids.length === 1 ? 'lecture' : 'lectures'} studied</span></div><div class="panel"><b>${asked}</b><span>${asked === 1 ? 'question' : 'questions'} answered</span></div><div class="panel"><b>${asked ? Math.round(right / asked * 100) + '%' : '–'}</b><span>correct, last try</span></div><div class="panel"><b>${streak}</b><span>${streak === 1 ? 'day' : 'days'} in a row</span></div><div class="panel"><b>${secs < 3600 ? Math.round(secs / 60) : (secs / 3600).toFixed(1)}</b><span>${secs < 3600 ? 'minutes' : 'hours'} of study</span></div></div>
      ${tracker(today)}
      <div class="rec-go"><button type="button" class="btn" data-rv="revise-all">Revise now ${ARROW}</button><span>Five questions from what you studied most recently.</span></div>
      ${groups.map(g => `<section class="rec-day"><h2>${label(g.d)}</h2>${g.ids.map(row).join('')}</section>`).join('')}
      <div class="rec-clear"><button type="button" class="chip" data-rv="clear">Clear my record</button></div>`
      : `<div class="panel rec-empty"><h2>Nothing here yet</h2><p>Open any lecture. Once you have spent a little time on it, answered a question or marked it as done, it is saved here.</p><a class="btn" href="#chemistry">Go to the lectures ${ARROW}</a></div>`}</div>`;
  }
  /* ---------- the activity tracker on the record page ---------- */
  function tracker(today) {
    const dm = R.dm || {}, dq = R.dq || {}, log = R.log || [], DAY = 864e5, now = new Date(today + 'T12:00:00').getTime();
    // heatmap: the last 26 weeks, one column per week, Monday at the top
    const dow = (new Date(now).getDay() + 6) % 7, start = now - (25 * 7 + dow) * DAY, cells = [], months = [];
    let lastM = -1, best = 0;
    for (let w = 0; w < 26; w++) for (let k = 0; k < 7; k++) { const t = start + (w * 7 + k) * DAY, d = dayOf(t), q = dq[d] || [0, 0], v = (dm[d] || 0) + q[0] * 30; best = Math.max(best, v); cells.push({ d, t, v, s: dm[d] || 0, q, fut: t > now }); if (k === 0) { const m = new Date(t).getMonth(); if (m !== lastM) { months.push([w, new Date(t).toLocaleDateString('en-GB', { month: 'short' })]); lastM = m; } } }
    const lvl = v => !v ? 0 : v < 300 ? 1 : v < 900 ? 2 : v < 1800 ? 3 : 4;
    const tip = c => `${new Date(c.t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}: ${c.s ? Math.max(1, Math.round(c.s / 60)) + ' min' : 'no study'}${c.q[0] ? `, ${c.q[0]} answered (${c.q[1]} correct)` : ''}`;
    const heat = `<div class="trk-heat" role="img" aria-label="Study activity over the last 26 weeks"><div class="trk-months">${months.map(([w, m]) => `<span style="grid-column:${w + 1}">${m}</span>`).join('')}</div><div class="trk-days"><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span></span></div><div class="trk-grid">${cells.map(c => `<i class="l${c.fut ? 'x' : lvl(c.v)}${c.d === today ? ' is-today' : ''}" title="${esc(tip(c))}"></i>`).join('')}</div></div>
      <div class="trk-key"><span>Less</span>${[0, 1, 2, 3, 4].map(n => `<i class="l${n}"></i>`).join('')}<span>More</span></div>`;
    // the last 14 days: minutes as bars, questions answered as a dot count
    const days14 = Array.from({ length: 14 }, (_, i) => { const t = now - (13 - i) * DAY, d = dayOf(t); return { t, d, m: Math.round((dm[d] || 0) / 60), q: (dq[d] || [0, 0]) }; }), top = Math.max(10, ...days14.map(x => x.m));
    const bars = `<div class="trk-bars">${days14.map(x => `<div class="trk-bar${x.d === today ? ' is-today' : ''}" title="${esc(`${x.m} min · ${x.q[0]} questions, ${x.q[1]} correct`)}"><b>${x.m || ''}</b><span style="height:${Math.max(x.m ? 4 : 0, x.m / top * 100)}%"></span><em>${x.q[0] ? x.q[0] + 'q' : ''}</em><small>${new Date(x.t).toLocaleDateString('en-GB', { weekday: 'narrow' })}<br>${new Date(x.t).getDate()}</small></div>`).join('')}</div>`;
    const wk = days14.slice(7), wkM = wk.reduce((a, x) => a + x.m, 0), wkQ = wk.reduce((a, x) => a + x.q[0], 0), wkR = wk.reduce((a, x) => a + x.q[1], 0), pw = days14.slice(0, 7).reduce((a, x) => a + x.m, 0);
    // the activity feed
    const name = id => { const L = GC.BY[id]; return L ? `<a href="#${id}">${L.stage.label} ${L.code} · ${esc(L.title)}</a>` : ''; };
    const KIND = { open: ['📖', id => `Studied ${name(id)}`], q: ['✏️', (id, x) => `${x === 1 ? '<b class="ok">Correct</b>' : '<b class="no">Wrong</b>'} answer in ${name(id)}`], done: ['✅', id => `Marked ${name(id)} as done`], rv: ['🔁', (id, x) => `Finished a revision round: <b>${esc(x)}</b> correct`], more: ['➕', id => `Opened more example questions in ${name(id)}`] };
    const feed = log.slice().reverse().filter(e => KIND[e[1]] && (!e[2] || GC.BY[e[2]])), shown = []; let lastD = '';
    feed.slice(0, 60).forEach(e => { const d = dayOf(e[0]); if (d !== lastD) { shown.push(`<li class="trk-fday">${d === today ? 'Today' : d === dayOf(now - DAY) ? 'Yesterday' : new Date(e[0]).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</li>`); lastD = d; }
      shown.push(`<li><time>${new Date(e[0]).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</time><span class="trk-ic" aria-hidden="true">${KIND[e[1]][0]}</span><span>${KIND[e[1]][1](e[2], e[3])}</span></li>`); });
    return `<section class="trk"><div class="trk-head"><h2>Activity tracker</h2><p>${wkM ? `This week: <b>${wkM} min</b> of study${pw ? ` (${wkM >= pw ? '+' : '−'}${Math.abs(wkM - pw)} min on last week)` : ''}, <b>${wkQ}</b> ${wkQ === 1 ? 'question' : 'questions'} answered${wkQ ? `, ${Math.round(wkR / wkQ * 100)}% correct` : ''}.` : 'Nothing yet this week. Open a lecture to start the tracker.'}</p></div>
      <div class="trk-cards"><div class="panel trk-card"><h3>Every study day</h3>${heat}</div><div class="panel trk-card"><h3>The last 14 days <small>minutes per day</small></h3>${bars}</div></div>
      <div class="panel trk-card"><h3>Timeline</h3>${shown.length ? `<ol class="trk-feed">${shown.join('')}</ol>${feed.length > 60 ? `<p class="trk-more">Showing the latest 60 of ${feed.length} entries.</p>` : ''}` : '<p class="trk-none">Your activity appears here as you study: lectures opened, answers, revision rounds.</p>'}</div></section>`;
  }
  view.addEventListener('click', async e => {
    const b = e.target.closest('[data-rv]'); if (!b || b.closest('.q[data-src]')) return; const a = b.dataset.rv;
    if (a === 'revise-all') { if (!(await reviseNow(recent(Object.keys(R.L), 3)))) b.nextElementSibling.textContent = 'There are no questions for these lectures yet.'; }
    else if (a === 'revise') { const L = GC.BY[b.dataset.id]; if (!(await reviseNow([L.id], `Questions on ${L.stage.label} ${L.code}, ${L.title}.`))) b.textContent = 'No questions'; }
    else if (a === 'clear') { if (b.dataset.sure) { R = { v: 1, L: {}, days: [], dm: {}, dq: {}, log: [] }; BEFORE.clear(); save(); page(view); } else { b.dataset.sure = '1'; b.textContent = 'Press again to clear everything'; b.classList.add('is-warn'); setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Clear my record'; b.classList.remove('is-warn'); } }, 4000); } }
    else if (a === 'more') toggleMore(b);
    else if (a === 'pp-h' || a === 'pp-w') { const li = b.closest('li'), p = (PP.get(b.closest('.pp').dataset.pp) || { p: [] }).p[+b.dataset.k], fb = $('.fb', li); if (!p) return; const on = fb.dataset.on === a; fb.hidden = on; fb.dataset.on = on ? '' : a; fb.className = 'fb' + (a === 'pp-w' ? ' ok' : ''); fb.innerHTML = a === 'pp-h' ? `<b>Hint.</b> ${il(p.h)}` : `<b>Answer.</b> ${il(p.w)}`; }
  });

  /* ================= More example questions ================= */
  const fam = d => !d ? '' : d.startsWith('org') ? 'org' : d.startsWith('inorg') ? 'inorg' : d;
  let MORE = null;
  async function addMore(L) {
    const body = $('#lectBody'); if (!body || $('.more-q', body)) return; const at = $('.done-row', body); if (!at) return;
    const sec = document.createElement('section'); sec.className = 'more-q';
    sec.innerHTML = `<button type="button" class="more-btn" data-rv="more" aria-expanded="false" aria-controls="moreList"><span class="more-kick">Want more practice?</span><span class="more-big">More example <b>questions</b></span><span class="more-meta">Finding questions…</span><span class="more-go">${DOWN}</span></button><div class="more-list" id="moreList" hidden></div>`;
    at.parentNode.insertBefore(sec, at); MORE = null;
    /* the lecture comes first: look for extra questions only once the page is idle */
    await new Promise(ok => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 5000 }) : ok()), 2500));
    if (!sec.isConnected) return;
    let pool; try { pool = await gather(L); } catch (e) { pool = null; }
    const c = GC.cur(); if (!c || c.L !== L || !sec.isConnected) return;
    if (!pool || !pool.total) { sec.remove(); return; }
    MORE = pool; $('.more-meta', sec).innerHTML = `<b>${pool.total}</b> more ${pool.total === 1 ? 'question' : 'questions'} · ${pool.groups.map(g => g.short).filter(Boolean).map(esc).join(' · ')}`;
  }
  async function gather(L) {
    const T = L.topic, S = L.stage, f = fam(T.domain), G = {}; G[S.id] = await GC.stageData(S);
    const sibs = T.lectures.filter(l => l !== L), kin = GC.ALL.filter(l => l.topic !== T && fam(l.topic.domain) === f);
    await Promise.all([...new Set(kin.map(l => l.stage))].map(s => GC.stageData(s).then(g => { G[s.id] = g; }).catch(() => { })));
    if (GC.needOly) { try { await GC.needOly(); } catch (e) { } }
    const all = []; (window.OLY_PAST || []).forEach(P => P.qs.forEach(q => { if (q.s && q.p && q.p.length) all.push({ P, q }); }));
    const byLv = (a, b) => a.q.lv - b.q.lv || b.P.y - a.P.y;
    const direct = all.filter(x => (x.q.lec || []).includes(L.id)).sort(byLv).slice(0, 6);
    const near = new Set(sibs.concat(kin).map(l => l.id));
    const stretch = direct.length >= 3 ? [] : all.filter(x => !direct.includes(x) && (x.q.lec || []).some(id => near.has(id))).sort(byLv).slice(0, 3);
    const topic = arrange(sibs.flatMap(l => itemsOf(l, G[S.id][l.id])), 24);
    const order = ['ks3', 'igcse', 'as', 'a2'], dist = l => Math.abs(order.indexOf(l.stage.id) - order.indexOf(S.id));
    const other = kin.slice().sort((a, b) => dist(a) - dist(b)).flatMap(l => itemsOf(l, (G[l.stage.id] || {})[l.id]).slice(0, 2)).slice(0, Math.max(6, 16 - topic.length));
    const ids = new Set([L.id].concat(sibs.map(l => l.id))), lt = ltItems().filter(x => ids.has(x.src)).slice(0, 5);
    const rec = G[S.id][L.id], own = rec && rec.base ? itemsOf(L, rec).filter(it => it.i >= rec.base[it.k]) : [];
    const mixed = []; { const by = { c: own.filter(x => x.k === 'c'), n: own.filter(x => x.k === 'n'), q: own.filter(x => x.k === 'q') }; while (mixed.length < own.length) ['c', 'c', 'n', 'q'].forEach(k => { if (by[k].length) mixed.push(by[k].shift()); }); }
    const groups = [], dgs = ((window.QDiagrams || {})[L.id] || []).map((q, i) => ({ src: L.id, k: 'd', i, q }));
    if (dgs.length) groups.push({ short: 'diagrams', h: `Diagram questions: ${L.title}`, sub: 'Drag and drop, like the diagram questions on the exam papers. Press Check to mark it.', q: dgs });
    if (mixed.length) groups.push({ short: 'exam practice', h: `Exam practice: ${L.title}`, sub: 'Past-paper style questions on this lecture: multiple choice, calculations and written answers, marked here on your device.', q: mixed });
    if (direct.length) groups.push({ short: 'past papers', h: 'From past papers', sub: 'Real olympiad questions on this lecture, remade with new numbers. Easiest first.', pp: direct });
    if (topic.length) groups.push({ short: 'this topic', h: `More from Topic ${T.n}: ${T.title}`, sub: 'Exam-style questions from the other lectures in this topic, marked here on your device.', q: topic });
    if (lt.length) groups.push({ short: 'Level Test', h: 'Level Test questions', sub: 'The Level Test questions that check this topic.', q: lt });
    if (other.length) groups.push({ short: 'other levels', h: 'The same idea at other levels', sub: 'The same chemistry asked at the stages before and after this one.', q: other });
    if (stretch.length) groups.push({ short: 'past papers', h: direct.length ? 'More past papers on this theme' : 'Stretch: past papers on this theme', sub: 'Olympiad questions that build on this chemistry. Harder than this lecture: use the hints.', pp: stretch });
    const seen = new Set(); groups.forEach(g => { g.short = seen.has(g.short) ? '' : (seen.add(g.short), g.short); });
    return { total: groups.reduce((n, g) => n + (g.pp || g.q).length, 0), groups };
  }
  function ppCard(x) {
    const { P, q } = x, show = q.p.slice(0, 4); PP.set(q.id, q);
    return `<article class="pp panel" data-pp="${q.id}"><header><span class="pp-comp">${esc(P.comp)} · ${P.y}${P.round ? ' · ' + esc(P.round) : ''}</span><span class="ol-lv l${q.lv}">${LV[q.lv] || ''}</span></header><h4>Question ${q.n}: ${esc(q.t)}</h4><div class="pp-stem">${il(q.s)}</div>
      <ol class="pp-parts">${show.map((p, k) => `<li><p>${il(p.q)}</p><div class="pp-tools">${p.h ? `<button type="button" class="chip" data-rv="pp-h" data-k="${k}">Hint</button>` : ''}<button type="button" class="chip" data-rv="pp-w" data-k="${k}">Answer</button></div><div class="fb" hidden></div></li>`).join('')}</ol>
      <a class="pp-open" href="#olympiad-p-${q.id}">${q.p.length > show.length ? `${plural(q.p.length - show.length, 'more part')} in the full question` : 'Open the full question'}, with answer checking ${ARROW}</a></article>`;
  }
  function toggleMore(btn) {
    const list = $('#moreList'); if (!MORE || !list) return; const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open)); btn.classList.toggle('is-open', open); $('.more-kick', btn).textContent = open ? 'Here they come' : 'Want more practice?';
    if (!open) { list.hidden = true; return; }
    let i = 0; const cas = h => h.replace(/^<(\w+) class="/, (m, tag) => `<${tag} style="--i:${i++}" class="cas `);
    list.innerHTML = MORE.groups.map(g => cas(`<div class="more-h"><h3>${esc(g.h)}</h3><p>${esc(g.sub)}</p></div>`) + (g.pp ? g.pp.map(x => cas(ppCard(x))).join('') : `<div class="quiz">${g.q.map(it => cas(card(it))).join('')}</div>`)).join('');
    list.hidden = false; const c = GC.cur(); if (c) { act('more', c.L.id); save(); } if (c) { cur && cur.id === c.L.id && count(); }
    const top = list.getBoundingClientRect().top; if (top > innerHeight * .7) window.scrollBy({ top: top - innerHeight * .45, behavior: 'smooth' });
  }

  /* ---------- question levels: 1 foundation, 2 core, 3 upper Extended (js/qlevel.js; IGCSE rated, other stages count as core) ---------- */
  function levelOf(it) {
    const M = (window.QLEVEL || {})[it.src], s = M && M[it.k];
    if (s && s[it.i] && s[it.i] !== '0') return +s[it.i];
    if (it.k === 'lt') return it.q && it.q.lv ? Math.max(1, Math.min(3, +it.q.lv)) : 2;
    return 2;
  }
  // a set of n questions: mostly upper Extended, some core, a few foundation (about 6 : 3 : 1), warm-up first, hardest last
  const PATTERN = [3, 2, 3, 3, 1, 3, 2, 3, 2, 3];
  function arrange(items, n, opts) {
    const by = { 1: [], 2: [], 3: [] }, kindMix = list => { const k = {}; list.forEach(it => (k[it.k] = k[it.k] || []).push(it)); const out = []; let more = true; while (more) { more = false; Object.values(k).forEach(a => { if (a.length) { out.push(a.shift()); more = true; } }); } return out; };
    const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    items.forEach(it => by[levelOf(it)].push(it)); [1, 2, 3].forEach(l => { by[l] = kindMix(opts && opts.keep ? by[l] : shuf(by[l])); });
    const out = [], want = Math.min(n, items.length), take = l => { const order = l === 3 ? [3, 2, 1] : l === 2 ? [2, 3, 1] : [1, 2, 3]; for (const x of order) if (by[x].length) return by[x].shift(); return null; };
    for (let k = 0; out.length < want; k++) { const it = take(PATTERN[k % PATTERN.length]); if (!it) break; out.push(it); }
    return opts && opts.order === false ? out : out.sort((a, b) => levelOf(a) - levelOf(b));
  }
  // n questions from several lectures: the 6 : 3 : 1 level mix for the whole set, each level shared out across the lectures
  function mixAcross(pools, n) {
    const total = pools.reduce((a, p) => a + p.length, 0), want = Math.min(n, total);
    const lv = { 1: Math.round(want * .1), 2: Math.round(want * .3) }; if (want >= 6 && !lv[1]) lv[1] = 1; lv[3] = want - lv[1] - lv[2];
    const q = pools.map(p => { const by = { 1: [], 2: [], 3: [] }; arrange(p, p.length, { order: false }).forEach(it => by[levelOf(it)].push(it)); return by; });
    const out = [], have = l => q.reduce((a, b) => a + b[l].length, 0);
    // if one level runs short, the rest comes from the next level up (or down for the hardest)
    [3, 2, 1].forEach(l => { const short = Math.max(0, lv[l] - have(l)); lv[l] -= short; (l === 3 ? (lv[2] += short) : l === 2 ? (lv[3] += short) : (lv[2] += short)); });
    [3, 2, 1].forEach(l => { let k = 0, miss = 0; while (lv[l] > 0 && miss < q.length) { const b = q[k++ % q.length][l]; if (b.length) { out.push(b.shift()); lv[l]--; miss = 0; } else miss++; } });
    if (out.length < want) q.forEach(b => [3, 2, 1].forEach(l => { while (out.length < want && b[l].length) out.push(b[l].shift()); }));
    return out.sort((a, b) => levelOf(a) - levelOf(b));
  }
  window.Revise = { levelOf, arrange, mixAcross, card, itemsOf, ltItems, item: el => REG.get(el.dataset.src + '|' + el.dataset.k + '|' + el.dataset.i), page, open: ids => reviseNow(ids && ids.length ? ids : recent(Object.keys(R.L), 3)), welcome: () => { tried = false; try { sessionStorage.removeItem('gc.rv'); } catch (e) { } return welcome(); }, record: () => R };
})();
