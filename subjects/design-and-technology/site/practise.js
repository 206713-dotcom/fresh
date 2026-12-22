/* Blueprint practise: multiple-choice sets, written exam questions marked on the device, timed mini papers in the
   style of Paper 1 and Paper 3, and RM Revise's challenge questions. */
import { $, $$, esc, plural, ARROW, store, KEYS, D, UNITS, UNIT, EDITIONS, ed, inEd, paperOf, lessonsNow, sheetNo, mcqMap, writtenMap, mcqNow, writtenNow, legacyBests, points, still } from './core.js?v=11';
import { cleanups, mcqHtml, answerMcq, writtenHtml, markWritten, renderResult, crumbs, head, where, countWords, MCQ } from './ui.js?v=11';
import { vMock } from './mock.js?v=11';
import { vWeak, weakSummary } from './weak.js?v=11';

const qPaper = q => q.lesson && D.byId[q.lesson] ? paperOf(D.byId[q.lesson]) : q.paper || (UNIT[q.unit] || {}).paper || 'p1';
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const crumbP = t => crumbs([['#practise', 'Practise'], ['', t]]);
let V = null;

/* Today's 10: mistakes first, then questions from the weakest lessons, then ones never tried. One set a day keeps a streak. */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function dailyState() {
  const days = (store.get('dt.daily', {}).days || []).filter(x => typeof x === 'string'), t = dayKey(), has = new Set(days);
  let streak = 0; const d = new Date(); if (!has.has(t)) d.setDate(d.getDate() - 1);
  while (has.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
  return { done: has.has(t), streak };
}
function dailySet() {
  const M = mcqMap(), all = mcqNow().filter(q => q.src !== 'challenge'), out = [], take = (xs, n) => { for (const q of shuffle(xs)) { if (n <= 0) break; if (!out.includes(q)) { out.push(q); n--; } } };
  take(all.filter(q => M[q.id] && !M[q.id].lastOk), 4);
  const weak = new Set(weakSummary().S.filter(x => x.st === 'weak' || x.st === 'mid').map(x => x.l.id));
  take(all.filter(q => weak.has(q.lesson)), 3);
  take(all.filter(q => !M[q.id]), 10 - out.length);
  take(all, 10 - out.length);
  return shuffle(out);
}
const dailyDone = () => { const o = store.get('dt.daily', {}), days = (o.days || []).filter(x => x !== dayKey()); days.push(dayKey()); store.set('dt.daily', { days: days.slice(-120) }); };

export function vPractise(view, sub, arg) {
  V = view;
  if (sub === 'mcq') return vMcq(arg);
  if (sub === 'challenge') return vMcq('challenge');
  if (sub === 'written') return arg && D.written.some(q => q.id === arg) ? vWrittenOne(arg) : vWritten(arg);
  if (sub === 'paper') return arg === '1' || arg === '3' ? vPaper(arg) : vPapers();
  if (sub === 'mock' || sub === 'mocks') return vMock(view, arg);
  if (sub === 'weak' || sub === 'weak-spots') return vWeak(view);
  return vHub();
}

/* ---------- the hub ---------- */
function vHub() {
  document.title = 'Practise · Blueprint';
  const M = mcqMap(), qs = mcqNow(), tried = qs.filter(q => M[q.id]), right = tried.filter(q => M[q.id].lastOk).length, W = writtenMap(), wq = writtenNow(), wd = wq.filter(q => (W[q.id] || []).length), P = store.get(KEYS.papers, []), best = legacyBests();
  const ch = qs.filter(q => q.src === 'challenge').length;
  V.innerHTML = `<div class="page">${head('Practise', 'Exam practice', `Questions for <b>${esc(EDITIONS[ed()].label)}</b>. Written answers are marked on this device against the mark scheme; nothing is sent anywhere.`)}
    <a class="ex-hint" href="#exams"><b>Got mocks coming up?</b><span>Exams &amp; mocks has a countdown, a four-step plan and every exam tool in one place.</span></a>
    <div class="job-grid">
      <a class="job" href="#practise/mcq"><span class="job-n">A</span><b>Quick questions</b><span>${plural(qs.length, 'multiple-choice question')} by unit or lesson, with the reason for every answer.</span><small>${tried.length ? `${right} / ${tried.length} right last time` : 'Not started'}</small></a>
      <a class="job" href="#practise/written"><span class="job-n">B</span><b>Written answers</b><span>${plural(wq.length, 'exam-style question')}. Write, then see which mark-scheme points you hit.</span><small>${wd.length ? `${wd.length} answered` : 'Not started'}</small></a>
      <a class="job" href="#practise/paper"><span class="job-n">C</span><b>Mini papers</b><span>Timed sets in the style of Paper 1 and Paper 3, marked at the end.</span><small>${P.length ? plural(P.length, 'paper') + ' done' : 'None yet'}</small></a>
      <a class="job" href="#practise/mock"><span class="job-n">D</span><b>Mock papers</b><span>Full papers in the real format for your exam year, against the clock, with a sketch area for the design question.</span><small>${(() => { const m = store.get(KEYS.mocks, []); const mine = Array.isArray(m) ? m.filter(x => x && x.edition === ed()) : []; return mine.length ? plural(mine.length, 'paper') + ' sat' : 'None yet'; })()}</small></a>
      ${(() => { const w = weakSummary(), n = w.S.filter(x => x.st === 'weak' || x.st === 'mid').length; return `<a class="job" href="#practise/weak"><span class="job-n">${ch ? 'F' : 'E'}</span><b>Weak spots</b><span>The lessons to fix first, the questions you got wrong and a map of every lesson, from your own answers.</span><small>${w.mistakes ? plural(w.mistakes, 'mistake') + ' to redo' : n ? plural(n, 'lesson') + ' to work on' : 'Answer a few questions first'}</small></a>`; })()}
      ${ch ? `<a class="job" href="#practise/challenge"><span class="job-n">E</span><b>Challenge</b><span>${plural(ch, 'harder question')} that make you apply what you know.</span><small>From RM Revise</small></a>` : ''}
    </div>
    <h2 class="sec-h">By unit</h2>
    <div class="unit-strip">${UNITS.map(u => { const uq = qs.filter(q => q.unit === u.key), ut = uq.filter(q => M[q.id]), ur = ut.filter(q => M[q.id].lastOk).length; return `<a class="unit-tile" href="#practise/mcq/${u.key}" style="--hue:${u.hue}"><b>${u.n} · ${esc(u.title)}</b><span>${plural(uq.length, 'question')}</span><span class="meter"><i style="width:${uq.length ? ur / uq.length * 100 : 0}%"></i></span><small>${ur} right of ${uq.length}</small></a>`; }).join('')}</div>
    ${best.length ? `<details class="legacy-best"><summary>Your RM Revise quiz bests</summary><ul>${best.map(([t, s]) => `<li><b>${esc(t)}</b> ${s} correct</li>`).join('')}</ul></details>` : ''}
  </div>`;
}

/* ---------- multiple choice ---------- */
function vMcq(arg) {
  document.title = 'Quick questions · Blueprint';
  const ui = store.get(KEYS.ui, {}), pre = arg || (ui.mcq || {}).scope || 'all';
  const ls = lessonsNow(), all = mcqNow();
  const nMis = (() => { const M = mcqMap(); return all.filter(q => M[q.id] && !M[q.id].lastOk).length; })();
  const scopeOpts = `<option value="all">Every unit</option><option value="daily">Today’s 10</option><option value="mistakes">My mistakes (${nMis})</option>${UNITS.map(u => `<optgroup label="${u.n} · ${esc(u.title)}"><option value="${u.key}">All of unit ${u.n}</option>${ls.filter(l => l.unit === u.key && (l.mcq || []).length).map(l => `<option value="${esc(l.id)}">${sheetNo(l)} ${esc(l.title)}</option>`).join('')}</optgroup>`).join('')}${all.some(q => q.src === 'challenge') ? '<option value="challenge">Challenge questions</option>' : ''}`;
  V.innerHTML = `<div class="page">${crumbP(arg === 'challenge' ? 'Challenge' : 'Quick questions')}${head('Practise', arg === 'challenge' ? 'Challenge questions' : 'Quick questions', 'Choose what to practise, then answer one at a time. Keys: 1–4 or A–D to answer, Enter for the next question.')}
    <form class="setup panel" id="mcqSetup">
      <label><span>Questions on</span><select id="mScope">${scopeOpts}</select></label>
      <label><span>From</span><select id="mSrc"><option value="all">Lessons and the RM Revise bank</option><option value="lesson">Lessons only</option><option value="rm">RM Revise bank only</option></select></label>
      <label><span>How many</span><select id="mN"><option>10</option><option>20</option><option>40</option></select></label>
      <label class="chk"><input type="checkbox" id="mNew"> <span>Only ones I have not tried or got wrong</span></label>
      <button class="btn" type="submit">Start ${ARROW}</button><span class="setup-n" id="mCount" aria-live="polite"></span>
    </form>
    <div id="session"><h2 class="sec-h">Or start with a unit</h2><div class="unit-strip">${UNITS.map(u => `<a class="unit-tile" href="#practise/mcq/${u.key}" style="--hue:${u.hue}"><b>${u.n} · ${esc(u.title)}</b><span>${plural(all.filter(q => q.unit === u.key).length, 'question')}</span></a>`).join('')}</div></div></div>`;
  const sc = $('#mScope'), src = $('#mSrc'), nn = $('#mN'), nw = $('#mNew');
  sc.value = [...sc.options].some(o => o.value === pre) ? pre : 'all'; src.value = (ui.mcq || {}).src || 'all'; nn.value = String((ui.mcq || {}).n || 10); nw.checked = !!(ui.mcq || {}).fresh;
  const pool = () => { const M = mcqMap(), s = sc.value; if (s === 'daily') return dailySet(); return all.filter(q => (s === 'all' ? q.src !== 'challenge' : s === 'mistakes' ? !!(M[q.id] && !M[q.id].lastOk) : s === 'challenge' ? q.src === 'challenge' : UNIT[s] ? q.unit === s && q.src !== 'challenge' : q.lesson === s) && (s === 'challenge' || s === 'mistakes' || src.value === 'all' || q.src === src.value) && (!nw.checked || !M[q.id] || !M[q.id].lastOk)); };
  const count = () => { $('#mCount').textContent = plural(pool().length, 'question') + ' match'; };
  [sc, src, nn, nw].forEach(x => x.addEventListener('change', count)); count();
  $('#mcqSetup').addEventListener('submit', e => { e.preventDefault(); const u = store.get(KEYS.ui, {}); if (sc.value !== 'daily') { u.mcq = { scope: sc.value, src: src.value, n: +nn.value, fresh: nw.checked }; store.set(KEYS.ui, u); } session(shuffle(pool()).slice(0, sc.value === 'daily' ? 10 : +nn.value), sc.value === 'daily'); });
  if (arg) session(shuffle(pool()).slice(0, arg === 'daily' ? 10 : +nn.value), arg === 'daily');
}
function session(list, daily) {
  const box = $('#session'); if (!list.length) { box.innerHTML = '<div class="empty-sheet"><b>No questions match.</b><p>Choose a different unit, or untick “only ones I have not tried”.</p></div>'; return; }
  let i = 0; const res = [];
  const show = () => {
    const q = list[i];
    box.innerHTML = `<section class="run panel" data-session aria-label="Question ${i + 1} of ${list.length}"><div class="run-top"><span>Question ${i + 1} of ${list.length}</span><span class="dots" aria-hidden="true">${list.map((_, k) => `<i class="${k < res.length ? (res[k].ok ? 'ok' : 'no') : k === i ? 'on' : ''}"></i>`).join('')}</span><span>${res.filter(r => r.ok).length} right</span></div>${mcqHtml(q, i + 1, { fresh: true, where: where(q) })}<div class="run-next" hidden><button type="button" class="btn" data-next>${i + 1 < list.length ? 'Next question' : 'See my score'} ${ARROW}</button>${q.lesson ? `<a class="chip" href="#${esc(q.lesson)}">Open the lesson</a>` : ''}</div></section>`;
    if (i) $('.opt', box).focus({ preventScroll: true });
  };
  const answer = k => { const fs = $('.mcq', box); if (!fs || fs.dataset.done) return; const ok = answerMcq(fs, k); res.push({ q: list[i], k, ok }); $('.run-next', box).hidden = false; $('[data-next]', box).focus({ preventScroll: true }); $$('.dots i', box)[i].className = ok ? 'ok' : 'no'; };
  const next = () => { i++; if (i < list.length) show(); else end(); };
  const end = () => {
    const n = res.filter(r => r.ok).length, wrong = res.filter(r => !r.ok);
    if (daily) dailyDone();
    window.dispatchEvent(new CustomEvent('dt-progress', { detail: { type: 'quiz', payload: { score: n, total: list.length } } }));
    if (list.length >= 10 && n / list.length >= 0.8) points(5, 'D&T quiz set completed', 'mcqset:' + Math.floor(Date.now() / 3600000));
    box.innerHTML = `<section class="run panel run-end" data-session><div class="score-big"><b>${n} / ${list.length}</b><span>${daily ? `Today’s 10 done · ${dailyState().streak}-day streak. ` : ''}${n === list.length ? 'Every one right.' : n / list.length >= 0.7 ? 'Good work.' : 'Keep going: the review below shows what to fix.'}</span></div>
      <div class="cta"><button type="button" class="btn" data-again>New set ${ARROW}</button>${wrong.length ? '<button type="button" class="btn ghost" data-retry>Retry the ones I got wrong</button>' : ''}</div>
      ${wrong.length ? `<h3>To review</h3><ol class="review">${wrong.map(r => `<li><b>${esc(r.q.q)}</b><span class="rv-no">You said: ${esc(r.q.options[r.k])}</span><span class="rv-ok">Answer: ${esc(r.q.options[r.q.answer])}</span>${r.q.why ? `<span class="rv-why">${esc(r.q.why)}</span>` : ''}${r.q.lesson ? `<a href="#${esc(r.q.lesson)}">Open the lesson</a>` : ''}</li>`).join('')}</ol>` : ''}</section>`;
    $('[data-again]', box).addEventListener('click', () => $('#mcqSetup').requestSubmit());
    const rt = $('[data-retry]', box); if (rt) rt.addEventListener('click', () => session(shuffle(wrong.map(r => r.q))));
  };
  box.onclick = e => { const o = e.target.closest('.opt'); if (o) answer(+o.dataset.opt); else if (e.target.closest('[data-next]')) next(); };
  const key = e => {
    if (!box.isConnected) { removeEventListener('keydown', key); return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || !$('[data-session] .mcq', box)) return;
    const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    if (k >= 0 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && k < list[i].options.length) { e.preventDefault(); answer(k); }
    else if ((e.key === 'Enter' || e.key === 'n') && !$('.run-next', box).hidden && document.activeElement.tagName !== 'A') { e.preventDefault(); next(); }
  };
  addEventListener('keydown', key); cleanups.push(() => removeEventListener('keydown', key));
  show(); box.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
}

/* ---------- written questions ---------- */
function vWritten(arg) {
  document.title = 'Written answers · Blueprint';
  const ui = store.get(KEYS.ui, {}), f = { unit: UNIT[arg] ? arg : (ui.wr || {}).unit || '', src: (ui.wr || {}).src || '', st: (ui.wr || {}).st || '' };
  V.innerHTML = `<div class="page">${crumbP('Written answers')}${head('Practise', 'Written answers, marked', 'Pick a question, write your answer, then press <b>Mark my answer</b>. The marker looks for each mark-scheme point in your words (it knows common synonyms) and ticks the ones you made. You can change any tick.')}
    <div class="filterbar"><label><span class="sr">Unit</span><select id="wU"><option value="">Every unit</option>${UNITS.map(u => `<option value="${u.key}">${u.n} · ${esc(u.title)}</option>`).join('')}</select></label>
    <label><span class="sr">Source</span><select id="wS"><option value="">Lessons and RM Revise</option><option value="lesson">Lessons only</option><option value="rm">RM Revise bank only</option></select></label>
    <label><span class="sr">Status</span><select id="wT"><option value="">Any status</option><option value="new">Not answered yet</option><option value="part">Not full marks yet</option></select></label><span class="hm-note" id="wN" aria-live="polite"></span></div>
    <ol class="wlist" id="wList"></ol></div>`;
  const u = $('#wU'), s = $('#wS'), t = $('#wT'); u.value = f.unit; s.value = f.src; t.value = f.st;
  const draw = () => {
    const W = writtenMap(), list = writtenNow().filter(q => (!u.value || q.unit === u.value) && (!s.value || q.src === s.value) && (!t.value || (t.value === 'new' ? !(W[q.id] || []).length : !(W[q.id] || []).some(a => a.score >= a.max))));
    const sorted = list.sort((a, b) => UNIT[a.unit].n - UNIT[b.unit].n || (a.src === 'lesson' ? 0 : 1) - (b.src === 'lesson' ? 0 : 1));
    $('#wN').textContent = plural(sorted.length, 'question');
    $('#wList').innerHTML = sorted.map(q => { const a = W[q.id] || [], best = a.length ? Math.max(...a.map(x => x.score)) : null; return `<li><a href="#practise/written/${esc(q.id)}" style="--hue:${UNIT[q.unit].hue}"><span class="wl-m">${q.marks}</span><span class="wl-t"><b>${esc(q.q)}</b><small>${esc(where(q))} · ${UNIT[q.unit].short}</small></span><span class="wl-s ${best == null ? '' : best >= q.marks ? 'full' : 'part'}">${best == null ? 'Not tried' : best + ' / ' + q.marks}</span></a></li>`; }).join('') || '<li class="empty-sheet"><b>No questions match.</b></li>';
    const x = store.get(KEYS.ui, {}); x.wr = { unit: u.value, src: s.value, st: t.value }; store.set(KEYS.ui, x);
  };
  [u, s, t].forEach(x => x.addEventListener('change', draw)); draw();
}
function vWrittenOne(id) {
  const q = D.written.find(x => x.id === id); document.title = 'Written answer · Blueprint';
  const W = writtenMap(), att = W[q.id] || [], same = writtenNow().filter(x => x.unit === q.unit), k = same.indexOf(q), nx = same[k + 1] || same[0];
  V.innerHTML = `<div class="page wq-page">${crumbs([['#practise', 'Practise'], ['#practise/written', 'Written answers'], ['', 'Question']])}
    <h1 class="sr">Written question, ${q.marks} marks</h1><p class="kicker">${esc(where(q))} · ${UNIT[q.unit].n} · ${esc(UNIT[q.unit].title)}${inEd(q) ? '' : ' · not in your exam year'}</p>
    ${writtenHtml(q)}
    ${att.length ? `<details class="history"><summary>Your earlier attempts (${att.length})</summary><ol>${att.slice().reverse().map(a => `<li><b>${a.score} / ${a.max}</b> <span>${new Date(a.t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}${a.from ? ' · ' + esc(a.from) : ''}${a.adjusted ? ' · ticks changed by you' : ''}</span>${a.a ? `<p>${esc(a.a)}</p>` : ''}</li>`).join('')}</ol></details>` : ''}
    <nav class="spec-pn"><a href="#practise/written"><small>Back</small><b>All written questions</b></a>${nx && nx !== q ? `<a class="nx" href="#practise/written/${esc(nx.id)}"><small>Next in this unit</small><b>${esc(nx.q.length > 70 ? nx.q.slice(0, 70) + '…' : nx.q)}</b></a>` : ''}</nav></div>`;
  countWords(V);
  const ta = $('textarea', V); if (ta && !ta.value) ta.focus({ preventScroll: true });
}

/* ---------- mini papers ---------- */
const PAPER = {
  1: { title: 'Paper 1 style · Product Design', units: ['design', 'systems'], key: 'p1', blurb: 'Designing, communicating ideas, making principles, structures, mechanisms and electronics.' },
  3: { title: () => `Paper 3 style · ${EDITIONS[ed()].p3}`, units: ['materials', 'making'], key: 'p3', blurb: 'Materials, processes, joining, finishing, manufacture and the use of technology.' },
};
const ptitle = p => typeof PAPER[p].title === 'function' ? PAPER[p].title() : PAPER[p].title;
function vPapers() {
  document.title = 'Mini papers · Blueprint';
  const P = store.get(KEYS.papers, []);
  const bank = p => writtenNow().filter(q => qPaper(q) === PAPER[p].key || PAPER[p].units.includes(q.unit));
  V.innerHTML = `<div class="page">${crumbP('Mini papers')}${head('Practise', 'Mini papers', 'A timed set of about 25 marks of written questions, about one and a quarter minutes a mark, like a section of the real paper. You see your marks at the end. For a whole paper in the real format, sit a <a href="#practise/mock">mock paper</a>.')}
    <div class="job-grid">${['1', '3'].map(p => { const n = bank(p); return `<a class="job" href="#practise/paper/${p}"><span class="job-n">${p}</span><b>${esc(ptitle(p))}</b><span>${esc(PAPER[p].blurb)}</span><small>${plural(n.length, 'question')} in the bank · ${plural(n.reduce((a, q) => a + q.marks, 0), 'mark')}</small></a>`; }).join('')}</div>
    ${P.length ? `<h2 class="sec-h">Your papers</h2><ol class="paper-log">${P.slice().reverse().slice(0, 20).map(x => `<li><b>${Math.round(x.score / Math.max(1, x.max) * 100)}%</b><span>${esc(x.title || 'Paper ' + x.paper)} · ${x.score} / ${x.max} · ${Math.round(x.secs / 60)} min</span><small>${new Date(x.t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</small></li>`).join('')}</ol>` : ''}</div>`;
}
function build(p) {
  const pool = shuffle(writtenNow().filter(q => qPaper(q) === PAPER[p].key || PAPER[p].units.includes(q.unit)));
  // lesson questions first (they match the new syllabus), a spread of mark values, about 25 marks
  pool.sort((a, b) => (a.src === 'lesson' ? 0 : 1) - (b.src === 'lesson' ? 0 : 1) || Math.random() - 0.5);
  const out = []; let m = 0; const units = new Set();
  for (const q of pool) { if (m >= 24) break; if (m + q.marks > 30) continue; if (units.has(q.unit + q.marks) && pool.length > 12 && out.length < 3) continue; out.push(q.id); m += q.marks; units.add(q.unit + q.marks); }
  return { paper: p, ids: out, start: Date.now(), marks: m };
}
function vPaper(p) {
  document.title = ptitle(p) + ' · Blueprint';
  let S = null; try { S = JSON.parse(sessionStorage.getItem('dt.paper') || 'null'); } catch (e) { }
  if (!S || S.paper !== p || S.done || !S.ids.every(id => D.written.some(q => q.id === id))) { S = build(p); save(); }
  function save() { try { sessionStorage.setItem('dt.paper', JSON.stringify(S)); } catch (e) { } }
  const qs = S.ids.map(id => D.written.find(q => q.id === id)), total = qs.reduce((a, q) => a + q.marks, 0), limit = Math.round(total * 1.25) * 60;
  if (!qs.length) { V.innerHTML = `<div class="page">${crumbP('Mini papers')}<div class="empty-sheet"><b>Not enough questions yet.</b><p>The question bank for this paper is still being written.</p></div></div>`; return; }
  V.innerHTML = `<div class="page paper" data-paper>${crumbs([['#practise', 'Practise'], ['#practise/paper', 'Mini papers'], ['', ptitle(p)]])}
    <header class="paper-head"><div><p class="kicker">${esc(EDITIONS[ed()].label)}</p><h1>${esc(ptitle(p))}</h1></div>
      <div class="clock" role="timer" aria-live="off"><b id="clk">--:--</b><span>left</span></div></header>
    <p class="paper-intro">${plural(qs.length, 'question')} · ${total} marks · ${Math.round(limit / 60)} minutes. Answer every question, then press <b>Finish and mark</b>.</p>
    <ol class="paper-qs">${qs.map((q, k) => `<li>${writtenHtml(q, { n: k + 1, noMark: true, where: '' })}</li>`).join('')}</ol>
    <div class="paper-end"><button type="button" class="btn" id="finish">Finish and mark ${ARROW}</button><button type="button" class="btn ghost" id="restart">New paper</button></div>
    <div id="paperRes"></div></div>`;
  // answers are kept for this paper as you type
  $$('.wq textarea', V).forEach(ta => { const id = ta.closest('.wq').dataset.wq; if (S.answers && S.answers[id] != null) ta.value = S.answers[id]; ta.addEventListener('input', () => { S.answers = S.answers || {}; S.answers[id] = ta.value; save(); }); });
  countWords(V);
  const clk = $('#clk'); let tm = 0;
  const tick = () => { if (!clk.isConnected) { clearInterval(tm); return; } const left = Math.round(limit - (Date.now() - S.start) / 1000), a = Math.abs(left); clk.textContent = `${left < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; clk.parentElement.classList.toggle('over', left < 0); clk.nextElementSibling.textContent = left < 0 ? 'over time' : 'left'; };
  tick(); tm = setInterval(tick, 1000); cleanups.push(() => clearInterval(tm));
  twoStep($('#restart'), 'Press again to clear this paper', () => { S = build(p); save(); vPaper(p); });
  const fin = $('#finish'); let armed = 0;
  fin.addEventListener('click', () => {
    const empty = $$('.wq textarea', V).filter(t => !t.value.trim()).length;
    if (empty && Date.now() - armed > 4000) { armed = Date.now(); fin.textContent = `${plural(empty, 'question')} without an answer: press again to finish`; return; }
    clearInterval(tm); const secs = Math.round((Date.now() - S.start) / 1000); let score = 0; const items = [];
    $$('.wq', V).forEach(box => { const q = D.written.find(x => x.id === box.dataset.wq), ta = $('textarea', box); let a; if (ta.value.trim().split(/\s+/).length >= 2) a = markWritten(box, true); else { a = { t: Date.now(), a: '', ticks: q.scheme.map(() => false), score: 0, max: q.marks }; renderResult(box, q, null, a); } ta.readOnly = true; score += a.score; items.push({ id: q.id, score: a.score, max: q.marks }); });
    const rec = { paper: p, title: ptitle(p), t: Date.now(), secs, score, max: total, items }, P = store.get(KEYS.papers, []); P.push(rec); store.set(KEYS.papers, P.slice(-50));
    window.dispatchEvent(new CustomEvent('dt-progress', { detail: { type: 'quiz', payload: { score, total } } }));
    S.done = true; save(); points(15, 'D&T mini paper completed', 'paper:' + p + ':' + Math.floor(Date.now() / 86400000));
    $('#finish').remove();
    const res = $('#paperRes'); res.innerHTML = `<section class="panel paper-total" aria-live="polite"><div class="score-big"><b>${score} / ${total}</b><span>${Math.round(score / total * 100)}% in ${Math.round(secs / 60)} minutes. Each answer below shows the points it scored; change a tick if you disagree and the total updates.</span></div></section>`;
    $('.paper-head', V).after(res); res.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    // ticks changed after marking update the saved attempt and the paper total
    V.querySelector('[data-paper]').addEventListener('change', e => {
      const t = e.target.closest('[data-tick]'); if (!t) return; const box = t.closest('.wq'), q = D.written.find(x => x.id === box.dataset.wq), W = writtenMap(), list = W[q.id] || [], a = list[list.length - 1]; if (!a) return;
      a.ticks[+t.dataset.tick] = t.checked; a.score = Math.min(q.marks, a.ticks.filter(Boolean).length); a.adjusted = true; store.set(KEYS.written, W);
      t.closest('li').classList.toggle('hit', t.checked); box.querySelector('.wq-score b').textContent = `${a.score} / ${q.marks}`; box.querySelector('.wq-bar i').style.width = a.score / q.marks * 100 + '%';
      const P2 = store.get(KEYS.papers, []), last = P2[P2.length - 1]; if (last && last.t === rec.t) { const it = last.items.find(x => x.id === q.id); if (it) it.score = a.score; last.score = last.items.reduce((s, x) => s + x.score, 0); store.set(KEYS.papers, P2); $('.paper-total b', V).textContent = `${last.score} / ${total}`; }
    });
  });
}
// a button that asks to be pressed twice before it does something that cannot be undone
function twoStep(btn, ask, fn) { const was = btn.innerHTML; let armed = 0, t = 0; btn.addEventListener('click', () => { if (Date.now() - armed < 4000) { clearTimeout(t); fn(); return; } armed = Date.now(); btn.textContent = ask; t = setTimeout(() => { btn.innerHTML = was; }, 4000); }); }
export { qPaper, MCQ };
