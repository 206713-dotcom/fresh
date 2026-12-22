// Guided practice for IGCSE Computer Science: one question after another, for as long as the student wants.
//
// - Questions come from every chosen topic: the lessons' multiple choice and written questions, and the Exam desk's
//   pseudocode output drills (generated, so they never run out).
// - After each answer the lesson's score moves (a moving average, so recent answers count most). The next lesson is
//   picked at random, weighted towards the weakest, so weak lessons come up most but every chosen topic still appears.
//   A question answered wrongly comes back a few questions later.
// - Written answers are marked on this device by ../local-marker.js: key words first, then the local AI checks the
//   points they missed. The section opens only once the local AI is downloaded (the one Chemistry uses).
// Everything is kept in this browser (localStorage); nothing is sent anywhere.
import {banks} from './exam/bank.mjs?v=3';
import {isCode, modelParts, mountCode, onFill, questionParts} from './question-parts.js?v=1';

const KEY = 'fresh:igcse-cs:guided:v1';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const MODES = [['mixed', 'Mixed'], ['written', 'Written only'], ['quick', 'Quick-fire']];
const DRILL_SUB = {trace: '7.6', func: '8.1d'};

let T = [], H = {}, box = null, pool = [], subs = new Map(), st = null, cur = null, ai = {phase: 'checking'}, session = {n: 0, got: 0, max: 0};

const blank = () => ({sel: null, mode: 'mixed', p: {}, seen: {}, redo: [], turn: 0});
function load() { try { return {...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch { return blank(); } }
function keep() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage unavailable */ } }

/* ---------------- the local AI: this section opens once it is downloaded ---------------- */
const engine = () => window.OwnMarker || null;   // the subject's own AI marker, when it has one
const marker = () => window.LocalMarker || null;
// st.solo: the student chose to start without the AI and mark their own written answers (../self-mark.js)
const opened = () => ai.phase === 'ready' || (st?.solo && !!window.SelfMark);
function watchAI() {
  const A = engine();
  if (!A || !marker()) { ai = {phase: 'none'}; return; }
  const d = A.device ? A.device() : {};
  if (d && d.blocked) { ai = {phase: 'blocked', why: String(d.blocked).replace(/Chemistry AI/g, 'local AI')}; return; }
  A.on(s => {
    const was = ai.phase;
    ai = s.saved || s.phase === 'ready' ? {phase: 'ready'} : s.phase === 'blocked' ? {phase: 'blocked', why: String(A.device().blocked || '')} : {phase: s.phase, loaded: s.loaded, total: s.total, error: s.error};
    if (!box?.isConnected) return;
    if (opened() && st?.solo) { if (was === 'checking') draw(); else paintBadge(); return; }   // never redraw while they write
    if ((ai.phase === 'ready' || ai.phase === 'blocked') && was !== ai.phase) draw();
    else if (ai.phase !== 'ready') paintLock();
  });
  A.check().then(saved => { ai = saved ? {phase: 'ready'} : A.state().phase === 'blocked' ? {phase: 'blocked', why: String(A.device().blocked || '')} : {phase: 'missing'}; if (box?.isConnected) draw(); }, () => { ai = {phase: 'missing'}; if (box?.isConnected) draw(); });
}
// start the model (about 400 MB) when the student starts a written answer, not when the page opens: loading it takes
// seconds, much longer without a fast graphics chip, and the page and multiple choice do not need it
function warm() { const A = engine(); if (A && !A.ready() && A.state().phase !== 'loading') A.load().catch(() => {}); }

/* ---------------- the question pool ---------------- */
function buildPool() {
  pool = []; subs = new Map();
  for (const t of T) {
    for (const s of t.subtopics) subs.set(s.id, {id: s.id, title: s.title, t: t.id});
    t.questions.forEach((q, i) => pool.push({id: `m:${t.id}:${i}`, kind: 'mcq', t: t.id, sub: q.sub, marks: 1, q, i}));
    t.written.forEach((w, i) => pool.push({id: `w:${t.id}:${i}`, kind: 'written', t: t.id, sub: w.sub, marks: w.marks, w, i}));
  }
}
// a pseudocode output drill from the Exam desk's endless bank (only the ones with a single right answer)
function drill(want) {
  const bank = banks.pseudocode;
  for (let tries = 0; tries < 60; tries++) {
    const n = (Math.random() * bank.length) | 0, d = bank.get(n);
    if (!d || d[3] == null || !d[2]) continue;
    const sub = /FUNCTION/.test(d[2]) ? DRILL_SUB.func : DRILL_SUB.trace;
    if (want && sub !== want) continue;
    return {id: `o:${n}`, kind: 'output', t: subs.get(sub).t, sub, marks: 1, d};
  }
  return null;
}

/* ---------------- how well each lesson is going ---------------- */
const score = sub => st.p[sub] || {p: 0.5, n: 0};
function record(item, got) {
  const r = item.marks ? got / item.marks : 0, e = score(item.sub);
  st.p[item.sub] = {p: e.n ? e.p * 0.65 + r * 0.35 : 0.5 * 0.4 + r * 0.6, n: e.n + 1};
  if (item.kind !== 'output') st.seen[item.id] = st.turn;
  st.redo = st.redo.filter(x => x.id !== item.id);
  if (item.kind !== 'output' && r < 0.6) st.redo.push({id: item.id, at: st.turn + 5 + ((Math.random() * 3) | 0)});
  session.n++; session.got += got; session.max += item.marks;
  keep();
}
const topicScore = t => {
  const done = t.subtopics.map(s => st.p[s.id]).filter(e => e && e.n);
  return done.length ? Math.round(done.reduce((a, e) => a + e.p, 0) / done.length * 100) : null;
};
const level = v => v < 50 ? 'lo' : v < 75 ? 'mid' : 'hi';
const chosen = () => new Set(st.sel && st.sel.length ? st.sel : T.map(t => t.id));

/* ---------------- choosing the next question ---------------- */
function kindFor(turn) {
  if (st.mode === 'written') return 'written';
  if (st.mode === 'quick') return turn % 4 === 3 ? 'output' : 'mcq';
  return turn % 3 === 2 ? 'written' : turn % 7 === 5 ? 'output' : 'mcq';
}
function pickFrom(list) {
  const fresh = list.filter(x => st.seen[x.id] == null);
  if (fresh.length) return fresh[(Math.random() * fresh.length) | 0];
  const old = [...list].sort((a, b) => st.seen[a.id] - st.seen[b.id]);
  return old[(Math.random() * Math.min(3, old.length)) | 0];
}
function next() {
  const sel = chosen();
  st.turn++;
  const due = st.redo.find(x => x.at <= st.turn && sel.has(x.id.split(':')[1]));
  if (due) {
    const item = pool.find(x => x.id === due.id);
    if (item) return start(item, 'again');
    st.redo = st.redo.filter(x => x !== due);
  }
  let kind = kindFor(st.turn);
  const drillSubs = [DRILL_SUB.trace, DRILL_SUB.func].filter(s => sel.has(subs.get(s).t));
  if (kind === 'output' && !drillSubs.length) kind = st.mode === 'written' ? 'written' : 'mcq';
  // the lessons that can give this kind of question, weighted towards the weakest
  const cands = new Map();
  if (kind === 'output') drillSubs.forEach(s => cands.set(s, []));
  else for (const x of pool) if (x.kind === kind && sel.has(x.t) && st.seen[x.id] !== st.turn - 1) (cands.get(x.sub) || cands.set(x.sub, []).get(x.sub)).push(x);
  if (!cands.size) { kind = 'mcq'; for (const x of pool) if (x.kind === 'mcq' && sel.has(x.t)) (cands.get(x.sub) || cands.set(x.sub, []).get(x.sub)).push(x); }
  const weight = s => { const e = score(s); return (1 - e.p) ** 2 + 0.25 / (1 + e.n); };
  const list = [...cands.keys()], total = list.reduce((a, s) => a + weight(s), 0);
  let roll = Math.random() * total, sub = list[list.length - 1];
  for (const s of list) { roll -= weight(s); if (roll <= 0) { sub = s; break; } }
  const item = kind === 'output' ? drill(sub) : pickFrom(cands.get(sub));
  if (!item) { const any = pool.filter(x => x.kind === 'mcq' && sel.has(x.t)); return start(pickFrom(any), reason(any[0].sub, sel)); }
  return start(item, reason(item.sub, sel));
}
function reason(sub, sel) {
  const e = score(sub);
  if (!e.n) return 'new';
  const tried = [...subs.values()].filter(s => sel.has(s.t) && score(s.id).n);
  const weakest = tried.reduce((a, s) => (score(s.id).p < score(a.id).p ? s : a), tried[0]);
  if (weakest && weakest.id === sub) return 'weakest';
  return e.p < 0.6 ? 'work' : 'mix';
}
function start(item, why) {
  cur = {item, why, done: false, pick: null, draft: '', result: null, busy: false};
  keep();
  return cur;
}
const WHY = {
  again: ['again', 'Second try: you missed this earlier'],
  weakest: ['weak', 'Your weakest lesson right now'],
  work: ['work', 'A lesson that needs work'],
  new: ['new', 'A lesson you have not tried here yet'],
  mix: ['mix', 'Mixing in a stronger lesson'],
};

/* ---------------- drawing ---------------- */
export function guidedPage() { return '<div id="gp-root" class="gp"></div>'; }

export function mountGuided(root, TOPICS, hooks) {
  T = TOPICS; H = hooks;
  box = root.querySelector('#gp-root');
  if (!box) return;
  if (!pool.length) buildPool();
  st ||= load();
  box.onclick = click;
  box.oninput = e => { if (cur?.item.w && onFill(e, () => cur.item.w)) return; if (e.target.matches('[data-gp-ans]') && cur) cur.draft = e.target.value; };
  box.onkeydown = key;
  box.onfocusin = e => { if (ai.phase === 'ready' && e.target.matches('textarea')) warm(); };
  if (ai.phase === 'checking') watchAI();
  draw();
}

function draw() {
  if (!box?.isConnected) return;
  if (!opened()) { box.innerHTML = lockPage(); paintLock(); return; }
  if (!cur || !chosen().has(cur.item.t)) next();
  box.innerHTML = head() + `<div class="gp-grid"><div class="gp-main">${question()}</div><aside class="gp-side" id="gp-side" aria-label="Your topics and settings">${side()}</aside></div>`;
  mountCode(box).catch(() => {});
}

const head = () => `<header class="topic-head gp-head"><p class="crumbs"><a href="#/">Computer Science</a><span>Guided practice</span></p>
  <div class="gp-title"><div><h1>Guided practice</h1>
    <p class="gp-lede">Exam questions with no end. Every answer updates your scores, and the next question goes for your weakest lesson.</p></div>
    ${badge()}</div></header>`;

// whether the local AI is downloaded, at the top of the page: questions open only once it is
function badge() {
  if (ai.phase === 'none') return '';   // this subject has no AI: nothing to say about one
  const pct = ai.total ? Math.min(100, Math.round(ai.loaded / ai.total * 100)) : 0;
  const [cls, html] = ai.phase === 'ready' ? ['on', '<b>Local AI downloaded.</b> Written answers are marked on this device.']
    : ai.phase === 'checking' ? ['', 'Checking for the local AI…']
      : ai.phase === 'downloading' ? ['busy', `<b>Downloading the local AI…</b> ${pct}%`]
        : ai.phase === 'verifying' ? ['busy', '<b>Checking the download…</b>']
          : ai.phase === 'blocked' ? ['off', '<b>The local AI cannot run on this device.</b>']
            : ['off', `<b>Local AI not downloaded.</b> ${st?.solo ? 'You mark your own written answers.' : 'Download it, or mark your own answers.'} <button type="button" class="btn btn-small" data-gp="dl">Download</button>`];
  return `<p class="gp-ai ${cls}" role="status"><i aria-hidden="true"></i><span>${html}</span></p>`;
}

/* A "Table: …" block at the top of a question's code (a database table, then the SQL) is drawn as a real table */
function codeAndTable(code) {
  const lines = String(code || '').split('\n'), named = /^\s*Table\b/i.test(lines[0] || ''), from = named ? 1 : 0;
  let end = lines.findIndex((l, i) => i > from && !l.trim()); if (end < 0) end = lines.length;
  const rows = lines.slice(from, end).map(l => l.trim().split(/\s{2,}/));
  // a table: a "Table: …" line, or a block of 3+ rows with the same 3+ columns and no code in it (a truth table, a list of fields)
  const grid = rows.length >= 3 && rows[0].length >= 3 && rows.every(r => r.length === rows[0].length) && !/[←=]|\b(IF|FOR|WHILE|OUTPUT|INPUT|SELECT)\b/.test(lines.slice(from, end).join(' '));
  if (!named && !grid) return H.codeBlock(code, /^\s*SELECT\b/im.test(code || '') ? 'sql' : 'code');
  const rest = lines.slice(end).join('\n').trim();
  return `<figure class="gp-table">${named ? `<figcaption>${esc(lines[0].trim())}</figcaption>` : ''}${H.table({head: rows[0] || [], rows: rows.slice(1)})}</figure>` +
    (rest ? H.codeBlock(rest, /^\s*SELECT\b/im.test(rest) ? 'sql' : 'code') : '');
}

const SOLO = quiet => window.SelfMark ? `<button type="button" class="btn${quiet ? ' btn-quiet' : ''}" data-gp="solo">Start and mark it myself</button>` : '';
function lockPage() {
  const A = engine(), size = Math.round((A?.model?.size || window.FreshAIModel?.size || 4e8) / 1e6);
  const body = ai.phase === 'none' ? '<p>Write your answer, then open the mark scheme and tick the points you made.</p><div class="gp-dl">' + SOLO() + '</div>'
    : ai.phase === 'blocked' ? `<p>${esc(ai.why)} You can still mark your own answers with the mark scheme.</p><div class="gp-dl">${SOLO()}</div>`
      : `<p>The local AI can mark your written answers on this device. Download it once (about ${size} MB), or start now and mark them yourself with the mark scheme.</p>
        <div class="gp-dl"><button type="button" class="btn" data-gp="dl">Download the local AI</button>${SOLO(true)}<button type="button" class="btn btn-quiet btn-small" data-gp="cancel" hidden>Cancel</button></div>
        <div class="gp-bar" hidden><i></i></div><p class="gp-meter gp-muted" aria-live="polite"></p>
        <p class="gp-muted">Best on Wi-Fi. Nothing you write leaves your device.</p>`;
  const how = [['Pick your topics', 'Any mix of the 10 topics, Paper 1, Paper 2 or all of them. Multiple choice, written answers and code to trace.'],
    ['It finds your weak spots', 'Each answer updates a score for its lesson. The next question goes for the lesson you know least, and questions you got wrong come back a few turns later.'],
    ['You see which points you made', 'Written answers are checked against every mark-scheme point, one by one.']];
  return head() + `<section class="card gp-lock"><div class="gp-lock-main"><span class="gp-lock-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.3v2"/></svg></span>
    <h2>${ai.phase === 'checking' ? 'Checking for the local AI…' : ai.phase === 'none' ? 'Mark your own answers' : 'Choose how your answers are marked'}</h2>${ai.phase === 'checking' ? '' : body}</div>
    <ol class="gp-how">${how.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join('')}</ol></section>`;
}
function paintBadge() { const top = box?.isConnected && box.querySelector('.gp-ai'); if (top) top.outerHTML = badge(); }
function paintLock() {
  if (!box?.isConnected || ai.phase === 'ready') return;
  const top = box.querySelector('.gp-ai'); if (top) top.outerHTML = badge();
  const lock = box.querySelector('.gp-lock') || box, q = s => lock.querySelector(s), dl = q('[data-gp="dl"]'), cancel = q('[data-gp="cancel"]'), bar = q('.gp-bar'), meter = q('.gp-meter');
  if (!dl) return;
  const busy = ai.phase === 'downloading' || ai.phase === 'verifying';
  dl.hidden = busy; cancel.hidden = ai.phase !== 'downloading'; bar.hidden = !busy;
  dl.textContent = ai.phase === 'error' ? 'Try again' : 'Download the local AI';
  const pct = ai.total ? Math.min(100, Math.round(ai.loaded / ai.total * 100)) : 0;
  bar.firstChild.style.width = pct + '%';
  meter.textContent = busy ? (ai.phase === 'verifying' ? 'Checking the download…' : `${Math.round(ai.loaded / 1e6)} of ${Math.round(ai.total / 1e6)} MB · ${pct}%`)
    : ai.phase === 'error' && ai.error ? 'The download stopped: ' + String(ai.error).replace(/Chemistry AI/g, 'local AI') : '';
}

function side() {
  const sel = chosen(), s = session;
  const weak = [...subs.values()].filter(x => sel.has(x.t) && score(x.id).n).sort((a, b) => score(a.id).p - score(b.id).p).slice(0, 3);
  return `<section class="gp-panel gp-session"><h2>This session</h2>
      <div class="gp-stats"><div><b>${s.n}</b><span>questions</span></div><div><b>${s.got}/${s.max}</b><span>marks</span></div><div><b>${s.max ? Math.round(s.got / s.max * 100) + '%' : '–'}</b><span>score</span></div></div></section>
    ${weak.length ? `<section class="gp-panel"><h2>Focus lessons</h2><ol class="gp-weak">${weak.map(x => `<li><span><b>${esc(x.id)}</b> ${esc(x.title)}</span><em class="${level(score(x.id).p * 100)}">${Math.round(score(x.id).p * 100)}%</em></li>`).join('')}</ol></section>` : ''}
    <details class="gp-panel gp-set"${matchMedia('(max-width: 900px)').matches ? '' : ' open'}><summary><h2>Topics and question types</h2></summary>
      <div class="gp-modes" role="radiogroup" aria-label="Question types">${MODES.map(([id, label]) => `<button type="button" role="radio" aria-checked="${st.mode === id}" data-gp-mode="${id}">${label}</button>`).join('')}</div>
      <div class="gp-all"><button type="button" class="gp-link" data-gp="all">All topics</button><button type="button" class="gp-link" data-gp="p1">Paper 1</button><button type="button" class="gp-link" data-gp="p2">Paper 2</button></div>
      <ul class="gp-topics">${T.map(t => { const v = topicScore(t); return `<li><label><input type="checkbox" data-gp-topic="${esc(t.id)}"${sel.has(t.id) ? ' checked' : ''}><span class="gp-tn"><b>${esc(t.id)}</b> ${esc(t.title)}</span><span class="gp-tb" aria-hidden="true"><i class="${v == null ? '' : level(v)}" style="width:${v ?? 0}%"></i></span><span class="gp-tv">${v == null ? '–' : v + '%'}</span></label></li>`; }).join('')}</ul>
      <p class="gp-muted gp-small">Scores are kept in this browser. Changes apply from the next question.</p></details>`;
}

function question() {
  const {item, why} = cur, sub = subs.get(item.sub), t = T.find(x => x.id === item.t), [cls, text] = WHY[why] || WHY.mix;
  const kind = item.kind === 'mcq' ? 'Multiple choice' : item.kind === 'output' ? 'Trace the code' : 'Written answer';
  const top = `<div class="gp-top"><span class="gp-why ${cls}">${text}</span><span class="gp-kind">${kind} · ${item.marks} mark${item.marks > 1 ? 's' : ''}</span></div>
    <p class="gp-where"><span class="chip">${esc(item.sub)}</span><span><b>${esc(sub?.title || '')}</b> <span class="gp-muted">Topic ${esc(t.id)}: ${esc(t.title)}</span></span></p>`;
  let body = '';
  if (item.kind === 'mcq') {
    const q = item.q;
    body = `<h2 tabindex="-1">${H.inline(q.q).replace(/\n/g, '<br>')}</h2>${q.code ? codeAndTable(q.code) : ''}
      <div class="options" role="radiogroup">${q.options.map((o, k) => `<button type="button" role="radio" aria-checked="${cur.pick === k}" class="option ${cur.done && k === q.correct ? 'right' : cur.done && k === cur.pick ? 'wrong' : ''}" data-gp-opt="${k}" ${cur.done ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${H.inline(o)}</span></button>`).join('')}</div>
      ${cur.done ? `<div class="gp-fb ${cur.pick === q.correct ? 'ok' : 'no'}"><b>${cur.pick === q.correct ? 'Correct.' : `Not quite. The answer is ${'ABCD'[q.correct]}.`}</b> ${H.inline(q.why)}</div>` : ''}`;
  } else if (item.kind === 'output') {
    const [title, prompt, code, answer, explain] = item.d;
    body = `<h2 tabindex="-1">${esc(prompt)}</h2><p class="gp-muted">${esc(title)}</p>${H.codeBlock(code, 'pseudocode')}
      <div class="gp-out"><label for="gp-out">Output</label><input id="gp-out" data-gp-ans autocomplete="off" spellcheck="false" value="${esc(cur.draft)}" ${cur.done ? 'disabled' : ''}>${cur.done ? '' : '<button type="button" class="btn btn-small" data-gp="check">Check</button>'}</div>
      ${cur.done ? `<div class="gp-fb ${cur.result.got ? 'ok' : 'no'}"><b>${cur.result.got ? 'Correct.' : `Not quite. The output is ${esc(answer)}.`}</b> ${esc(explain)}</div>` : ''}`;
  } else {
    const w = item.w;
    body = `<h2 tabindex="-1">${H.inline(w.q).replace(/\n/g, '<br>')}</h2>${questionParts(w, {...H, draft: cur.draft, disabled: cur.done || cur.busy})}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-gp-ans${isCode(w) && !cur.done && !cur.busy ? ' data-code' : ''} placeholder="Write your answer as you would in the exam…" aria-label="Your answer" ${cur.done || cur.busy ? 'disabled' : ''}>${esc(cur.draft)}</textarea>
      ${cur.done || cur.busy ? writtenResult(w) : `<div class="gp-act">${window.SelfMark ? '<button type="button" class="btn" data-gp="self">Mark it myself</button>' : ''}${ai.phase === 'none' || ai.phase === 'blocked' ? '' : `<button type="button" class="btn${window.SelfMark ? ' btn-quiet' : ''}" data-gp="mark">Mark with AI</button>`}<span class="gp-muted gp-small">${cur.empty ? 'Write an answer first.' : ''}</span></div>${cur.self ? selfPanel(w) : ''}`}`;
  }
  const nextBtn = cur.done ? `<div class="gp-next"><button type="button" class="btn" data-gp="next">Next question</button><span class="gp-muted gp-small">or press Enter</span></div>`
    : item.kind === 'written' && !cur.busy ? '<div class="gp-next"><button type="button" class="gp-link" data-gp="skip">Skip this question</button></div>' : '';
  const mini = session.n ? `<p class="gp-mini">This session: ${session.n} question${session.n > 1 ? 's' : ''} · ${session.got}/${session.max} marks <button type="button" class="gp-link" data-gp="side">Topics and scores</button></p>` : '<p class="gp-mini"><button type="button" class="gp-link" data-gp="side">Choose topics and question types</button></p>';
  return `${mini}<section class="card gp-q">${top}${body}${nextBtn}</section>`;
}

// Mark it myself: tick the points, save, and the question is done like any other
function selfPanel(w) {
  const mine = cur;
  return `<div class="gp-self">${window.SelfMark.html('gp', {max: w.marks, points: w.markScheme.map(H.inline), button: 'btn btn-small', save: v => {
    mine.result = {via: 'self', score: v.score, max: v.max, points: w.markScheme.map((text, i) => ({text, hit: v.hits[i], by: 'self'}))};
    mine.done = true;
    record(mine.item, v.score);
    H.onWritten(`${mine.item.t}:${mine.item.i}`, mine.result);
    if (cur === mine) { draw(); box.querySelector('[data-gp="next"]')?.focus({preventScroll: true}); }
  }})}</div>`;
}
function writtenResult(w) {
  const r = cur.result;
  if (!r) return '<p class="gp-marking" role="status"><span class="gp-spin" aria-hidden="true"></span>The local AI is reading your answer, one mark-scheme point at a time…</p>';
  const who = p => p.by === 'ai' ? 'local AI' : p.by === 'rules' ? 'fair-play rule' : 'key words';
  const by = r.via === 'self' ? 'Marked by you.' : r.via === 'ai' ? 'Marked by the local AI on your device: it checked every mark-scheme point.' : r.via === 'rules' ? 'Fair-play rule: ' + r.reason : 'Marked by key words on your device. ' + (r.reason || '');
  const said = p => p.by === 'self' ? '' : p.by === 'ai' ? (p.hit ? 'AI: found' : 'AI: not found') : p.hit ? who(p) : 'not found';
  return `<div class="gp-fb ${r.score >= r.max ? 'ok' : r.score ? 'part' : 'no'}"><b>${r.score}/${r.max} marks.</b> ${esc(by)}</div>
    <ul class="gp-pts">${r.points.map(p => `<li class="${p.hit ? 'hit' : ''}"><i aria-hidden="true">${p.hit ? '✓' : '·'}</i><span>${H.inline(p.text)}</span><small>${said(p)}</small></li>`).join('')}</ul>
    ${w.model && !cur.busy ? `<details class="gp-model"><summary>Model answer</summary>${modelParts(w, H.codeBlock)}</details>` : ''}`;
}

/* ---------------- answering ---------------- */
function focusQ() { box.querySelector('.gp-q h2')?.focus({preventScroll: true}); box.querySelector('.gp-q')?.scrollIntoView({block: 'nearest'}); }
function click(e) {
  const b = e.target.closest('button, input[type=checkbox]');
  if (!b || !box.contains(b)) return;
  const a = b.dataset.gp;
  if (a === 'dl') { const A = engine(); if (A?.gate) { A.gate().open(); return; } if (A) { A.download().then(() => A.load()).catch(() => {}); ai = {...ai, phase: 'downloading', loaded: 0, total: window.FreshAIModel?.size || 0}; paintLock(); } return; }
  if (a === 'cancel') { engine()?.cancel(); return; }
  if (a === 'solo') { st.solo = true; keep(); draw(); focusQ(); return; }
  if (a === 'side') { const set = box.querySelector('.gp-set'); if (set) set.open = true; box.querySelector('#gp-side')?.scrollIntoView({block: 'start'}); return; }
  if (b.dataset.gpOpt != null && cur && !cur.done) {
    cur.pick = Number(b.dataset.gpOpt); cur.done = true;
    const right = cur.pick === cur.item.q.correct;
    record(cur.item, right ? 1 : 0);
    if (right) H.onMcq(cur.item.t, cur.item.i);
    draw(); box.querySelector('[data-gp="next"]')?.focus({preventScroll: true});
    return;
  }
  if (a === 'check' && cur && !cur.done) return checkOutput();
  if (a === 'self' && cur && !cur.done && !cur.busy) {
    cur.draft = (box.querySelector('[data-gp-ans]')?.value || '').trim(); cur.empty = !cur.draft; cur.self = !cur.empty;
    if (cur.self) window.SelfMark.start('gp');
    draw(); box.querySelector(cur.self ? '.gp-self input, .gp-self .sm-pick button' : '[data-gp-ans]')?.focus({preventScroll: cur.self}); return;
  }
  if (a === 'mark' && cur && !cur.done) return markWritten();
  if (a === 'next' || a === 'skip') { if (a === 'skip') { st.seen[cur.item.id] = st.turn; keep(); } next(); draw(); focusQ(); return; }
  if (b.dataset.gpMode) { st.mode = b.dataset.gpMode; keep(); draw(); return; }
  if (b.dataset.gpTopic) {
    const sel = chosen(), id = b.dataset.gpTopic;
    if (b.checked) sel.add(id); else if (sel.size > 1) sel.delete(id); else b.checked = true;
    st.sel = [...sel]; keep();
    if (!cur.done && !sel.has(cur.item.t)) { next(); }
    draw(); box.querySelector(`[data-gp-topic="${CSS.escape(id)}"]`)?.focus();
    return;
  }
  if (a === 'all' || a === 'p1' || a === 'p2') {
    st.sel = T.filter(t => a === 'all' || t.paper === (a === 'p1' ? 1 : 2)).map(t => t.id); keep();
    if (!cur.done && !chosen().has(cur.item.t)) next();
    draw();
  }
}
function key(e) {
  if (e.key !== 'Enter' || e.target.matches('textarea')) return;
  if (e.target.matches('[data-gp-ans]') && cur && !cur.done) { e.preventDefault(); checkOutput(); return; }
  if (cur?.done && !e.target.closest('button, summary, a, input[type=checkbox]')) { e.preventDefault(); next(); draw(); focusQ(); }
}
function checkOutput() {
  const val = (box.querySelector('[data-gp-ans]')?.value || '').trim();
  if (!val) return;
  cur.draft = val; cur.done = true;
  const want = String(cur.item.d[3]).trim(), clean = s => s.replace(/^["']|["']$/g, '').replace(/\s+/g, ' ').toLowerCase();
  cur.result = {got: clean(val) === clean(want) ? 1 : 0};
  record(cur.item, cur.result.got);
  draw(); box.querySelector('[data-gp="next"]')?.focus({preventScroll: true});
}
async function markWritten() {
  const LM = marker(), A = engine(), mine = cur, w = mine.item.w;
  const answer = (box.querySelector('[data-gp-ans]')?.value || '').trim();
  mine.draft = answer;
  if (!answer) { mine.empty = true; draw(); box.querySelector('[data-gp-ans]')?.focus(); return; }
  mine.empty = false; mine.self = false;
  const subject = LM.subjectOf ? (markWritten.subject ||= LM.subjectOf(T)) : undefined;
  // the local AI decides every point (this section opens only once it is downloaded); key words only stand in if it fails
  mine.busy = true; mine.result = null; draw();
  try { mine.result = await LM.mark(w, answer, {subject, complete: A ? A.complete : undefined, reader: 'cs', aiAll: true, prepare: A?.reader ? A.load : null}); }
  catch { mine.result = await LM.mark(w, answer, {subject, why: ''}); }
  mine.busy = false; mine.done = true;
  record(mine.item, mine.result.score);
  if (mine.result.via !== 'rules') H.onWritten(`${mine.item.t}:${mine.item.i}`, mine.result);
  if (cur === mine) { draw(); box.querySelector('[data-gp="next"]')?.focus({preventScroll: true}); }
}
