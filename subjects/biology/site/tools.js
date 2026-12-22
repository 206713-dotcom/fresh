/* Fresh Biology: the study tools, built natively for the site (no iframe, no old workspace).
   Exam centre, diagrams, mistakes notebook, progress, planner, syllabus coverage, settings and the practicals library.
   They read and write Biology's saved profile (fresh-biology-v1) through ctx.loadState / ctx.saveState, so the
   rest of the site and these pages share one record. Nothing here touches the DOM until a page function runs. */
import { gisDiagrams, renderGisDiagram, visibleLabels } from '../src/curriculum/gis-diagrams.js';
import { investigations, qualitative, sampleMeasurement, summariseRecords } from '../src/practicals/data.js';
import { questionBank as PQ, mocks as P6 } from '../src/practicals/assessment.js';
import { apparatusDiagram } from '../src/practicals/apparatus.js';
import { graph as dataGraph } from '../src/practicals/hub.js';
import { defaults, valid } from '../src/state.js';

/* ---------- fixed data and small helpers ---------- */
// the practical skills reference, as written for the Biology workspace's practical hub
const SKILLS = [
  ['Planning a fair test', 'State the independent variable and a suitable range with at least five values where practical. Define the dependent variable with measurement method and unit. State specific controls and how to maintain them. Use repeats, a mean, an appropriate control and a safety precaution.', 'planning'],
  ['Accuracy, precision, reliability and validity', 'Accuracy is closeness to an accepted value; precision is agreement of repeated measurements and is influenced by resolution. Reliability improves with consistent repeats and representative sampling. Validity depends on measuring the intended effect and controlling confounding factors. Repeats do not eliminate systematic error.', 'evaluation'],
  ['Repeats and anomalous results', 'For 12, 13, 12 and 28 s, check the 28 s reading against observations. Repeat the condition, report the anomaly transparently, and only exclude it with a justified reason. Mean of the other three = 12.3 s. Do not delete results simply because they contradict a prediction.', 'interpretation'],
  ['Tables and graphs', 'Put units in column headings, not every cell. Use consistent decimal places where appropriate. Independent variable on x-axis, dependent on y-axis; even scales, labelled axes, precise small crosses, suitable best-fit line or curve. Use bars for categories. Interpolate within data range; extrapolation is less reliable.', 'graph'],
  ['Drawing and magnification', 'Large clear single lines, no shading, accurate proportions, visible structures only; straight label lines touching structures. Magnification = image length / actual length, using the same units. 1 mm = 1000 µm. A 24 mm drawing of an 80 µm specimen gives ×300.', 'drawing'],
  ['Apparatus and evaluation', 'Read the bottom of a clear liquid meniscus at eye level. Choose an instrument with suitable range and resolution. A syringe can measure small volumes more precisely than a large cylinder. Give a specific error and corresponding improvement, not merely use better equipment.', 'measurement'],
  ['Dilution and rates', 'For a 20 cm³ final volume of 25% stock, use 5 cm³ stock and 15 cm³ diluent. Rate = change/time, with units. For a fixed endpoint, relative rate = 1/time. Percentage change = (final−initial)/initial ×100; retain negative signs.', 'calculation'],
];
const SKILL_NAMES = { interpretation: 'Interpreting results', 'planning-skills': 'Controlling variables', planning: 'Planning', evaluation: 'Evaluation', calculation: 'Calculations', graph: 'Graphs', measurement: 'Apparatus and measurement', drawing: 'Drawing and magnification' };
const REASONS = ['Knowledge gap', 'Misread', 'Calculation', 'Exam wording', 'Other'];
// which investigations also run as an interactive practical in the Biology Lab (site/lab.js)
const LABMAP = { 'food-tests': 'food-tests', benedict: 'food-tests', iodine: 'food-tests', biuret: 'food-tests', lipids: 'food-tests', osmosis: 'osmosis-potato', 'potato-length': 'osmosis-potato', 'enzyme-temperature': 'amylase-temperature', 'photosynthesis-light': 'pondweed-light', transpiration: 'potometer', microscopy: 'microscope', magnification: 'microscope' };
const WEEKDAYS = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat'], [0, 'Sun']];
const pad = n => String(n).padStart(2, '0');
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const parseDay = k => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
const addDays = (k, n) => { const d = new Date(parseDay(k)); d.setDate(d.getDate() + n); return dayKey(d.getTime()); };
const isDay = k => /^\d{4}-\d{2}-\d{2}$/.test(String(k || '')) && Number.isFinite(parseDay(k));
const fmtDate = t => t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const fmtDay = k => new Date(parseDay(k)).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uid = () => (globalThis.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const lsKeys = pre => { try { return Object.keys(localStorage).filter(k => k.startsWith(pre)); } catch (e) { return []; } };
const pct = (a, b) => b ? Math.round(a / b * 100) : null;
const fmtNum = v => Number(Number(v).toPrecision(5));
const mmss = s => Math.floor(s / 60) + ':' + pad(s % 60);
// typed labels: forgiving about case, punctuation, plurals, bracketed alternatives and small typos
const normL = s => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function labelVariants(t) { const out = new Set([normL(t)]); const bare = t.replace(/\([^)]*\)/g, ' '); out.add(normL(bare)); (t.match(/\(([^)]*)\)/g) || []).forEach(x => out.add(normL(x.slice(1, -1)))); bare.split(/\s*(?:\/|;|,| or )\s*/).forEach(x => out.add(normL(x))); out.delete(''); return [...out]; }
function labelMatch(answer, text) { const a = normL(answer).replace(/s\b/g, ''); if (!a) return false; return labelVariants(text).some(v => { const b = v.replace(/s\b/g, ''); if (a === b) return true; const tol = b.length >= 9 ? 2 : b.length >= 5 ? 1 : 0; return tol > 0 && lev(a, b) <= tol; }); }

export function createTools(ctx) {
  const { view, esc, crumbs, plural, ARROW, TICK, topics, lessons, TOPIC, BY, plate, topicPlate, tone } = ctx;
  const $ = (s, r) => (r || view).querySelector(s), $$ = (s, r) => [...(r || view).querySelectorAll(s)];
  const L = () => ctx.loadState(), save = s => ctx.saveState(s);
  const ok = x => ctx.eligible(x), ext = () => ctx.extended();
  const points = (a, l, c) => { try { ctx.points && ctx.points(a, l, c); } catch (e) { } };
  const R = (p, a) => esc('#' + p + (a != null && a !== '' ? '/' + a : ''));

  // a progress file from outside is only data: ids must be plain words, links must stay inside the site, numbers must be numbers
  const SAFE_ID = /^[\w.:-]{1,120}$/;
  function cleanImport(d) {
    const num = v => (Number.isFinite(+v) ? +v : 0);
    // numbers stay numbers wherever they are; text can never carry markup (< > " become look-alike characters)
    const NUM = new Set(['score', 'max', 'minutes', 'started', 'finished', 'paper', 'best', 'last', 'tries', 'at', 'due', 'ease', 'interval', 'reps', 'lapses', 'doneAt', 'marks', 'mark', 'total', 'percent', 'seconds', 'count', 'n', 'time', 'points', 'level', 'year']);
    const walk = (v, depth, key) => {
      if (depth > 10) return null;
      if (Array.isArray(v)) return v.map(x => walk(x, depth + 1, key === 'ticks' ? 'ticks' : ''));
      if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) { if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue; o[k] = walk(x, depth + 1, key === 'marks' || key === 'ticks' ? key : k); } return o; }
      if (key === 'ticks' || key === 'marks' || NUM.has(key)) return typeof v === 'boolean' ? v : (v == null ? v : num(v));
      if (typeof v === 'string') return v.replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”');
      if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
      return v;
    };
    for (const k of Object.keys(d)) d[k] = walk(d[k], 0, k === 'last' ? '' : k);   // the top-level 'last' is a lesson id
    if (d.last != null && !SAFE_ID.test(String(d.last))) d.last = null;
    d.attempts = (Array.isArray(d.attempts) ? d.attempts : []).filter(a => a && SAFE_ID.test(String(a.id))).map(a => { for (const f of ['score', 'max', 'minutes', 'started', 'finished', 'paper']) if (a[f] != null) a[f] = num(a[f]); return a; });
    if (Array.isArray(d.tasks)) d.tasks = d.tasks.filter(t => t && SAFE_ID.test(String(t.id || 'x'))).map(t => { if (t.href != null && !/^#[\w./:=-]*$/.test(String(t.href))) delete t.href; if (t.topicId != null && !SAFE_ID.test(String(t.topicId))) delete t.topicId; return t; });
    for (const key of ['read', 'mistakes', 'reviews', 'diagrams']) if (d[key] && typeof d[key] === 'object' && !Array.isArray(d[key])) for (const id of Object.keys(d[key])) if (!SAFE_ID.test(id)) delete d[key][id];
    return d;
  }
  const hue = t => t ? ctx.hueOf(t) : '';
  const tLabel = t => t ? `Topic ${t.n} · ${esc(t.name || t.title)}` : '';
  const lessonsOf = t => lessons.filter(l => l.topicId === t.id && ok(l));
  const lessonName = l => ok(l) ? `${ctx.num(l)} ${l.title}` : l.title;
  const setTitle = s => { document.title = s + ' · Fresh Biology'; };
  const PR = () => lsGet('bio.practice', {}) || {};
  const papers = ctx.papers || [];
  const paperOf = n => papers.find(p => p.n === +n);
  const labs = () => ((ctx.BioLab || window.BioLab || {}).list) || [];
  const labFor = m => { const id = LABMAP[m.id]; return id ? labs().find(x => x.id === id) || null : null; };
  const extChip = x => x && x.tier === 'supplement' ? '<span class="code-chip ext">Extended</span>' : '';

  const TOOLS = [['exams', 'Exam centre'], ['practicals', 'Practicals'], ['diagrams', 'Diagrams'], ['mistakes', 'Mistakes'], ['progress', 'Progress'], ['planner', 'Planner'], ['coverage', 'Syllabus coverage'], ['settings', 'Settings']];
  const toolNav = cur => `<nav class="bt-nav" aria-label="Study tools">${TOOLS.map(([k, n]) => `<a class="chip${k === cur ? ' is-on' : ''}" href="#${k}"${k === cur ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  const head = (kicker, h1, p) => `<header class="page-head">${kicker ? `<p class="kicker">${kicker}</p>` : ''}<h1>${h1}</h1>${p ? `<p>${p}</p>` : ''}</header>`;
  // every tool page: breadcrumbs, the tool switcher, then the page
  function paint(cur, trail, body, style) {
    view.innerHTML = `<div class="page bt-page"${style ? ` style="${style}"` : ''}>${crumbs([['#biology', 'Biology'], ...trail])}${toolNav(cur)}${body}</div>`;
    return $('.bt-page');
  }

  /* ---------- finding any question the student has met: the site bank, the practical bank, Paper 6 papers, saved mocks ---------- */
  let QM = null, QN = -1;
  const qmap = () => { if (!QM || QN !== ctx.questions.length) { QM = new Map(); ctx.questions.forEach(q => QM.set(q.id, q)); PQ.forEach(q => { if (!QM.has(q.id)) QM.set(q.id, q); }); P6.forEach(p => p.items.forEach(q => QM.set(q.id, q))); QN = ctx.questions.length; } return QM; };
  const finder = S => { const AQ = new Map(); ((S || L()).attempts || []).forEach(a => (a.items || []).forEach(q => { if (q && q.id && !AQ.has(q.id)) AQ.set(q.id, q); })); return id => qmap().get(id) || AQ.get(id) || null; };

  /* ---------- what the profile says about each topic ---------- */
  const cardStatus = r => !r ? 'new' : (r.rating === 'Good' || r.rating === 'Easy') && r.days >= 4 ? 'mastered' : 'learning';
  function cardsList() { try { const f = ctx.cardList || (window.BIO && window.BIO.cardList); return f ? f() : []; } catch (e) { return []; } }
  function topicStats(S) {
    S = S || L(); const find = finder(S), now = Date.now(), T = {};
    topics.forEach(t => { const ls = lessonsOf(t); T[t.id] = { t, lessons: ls.length, read: ls.filter(l => S.read[l.id]).length, got: 0, max: 0, answered: 0, cards: 0, mastered: 0, learning: 0, due: 0, open: 0 }; });
    for (const [id, r] of Object.entries(PR())) { const q = find(id); if (!q || !T[q.topicId] || !r || r.score == null) continue; const x = T[q.topicId], mx = r.max || q.max || 1; x.got += Math.min(r.score, mx); x.max += mx; x.answered++; }
    for (const c of cardsList()) { const x = T[c.deck]; if (!x) continue; x.cards++; const r = S.reviews[c.id], st = cardStatus(r); if (st === 'mastered') x.mastered++; else if (st === 'learning') x.learning++; if (r && r.due <= now) x.due++; }
    for (const m of Object.values(S.mistakes || {})) { if (!m || m.resolved) continue; const q = find(m.id); if (q && T[q.topicId] && ok(q)) T[q.topicId].open++; }
    for (const x of Object.values(T)) { x.acc = x.max >= 3 ? x.got / x.max : null; x.readFrac = x.lessons ? x.read / x.lessons : 0; x.weak = (x.acc == null ? 0.5 : 1 - x.acc) * 0.55 + (1 - x.readFrac) * 0.3 + Math.min(x.open, 5) / 5 * 0.15; }
    return T;
  }
  function activity(S) {
    const ts = [];
    Object.values(S.read || {}).forEach(v => { if (typeof v === 'number') ts.push(v); });
    Object.values(PR()).forEach(r => { if (r && r.at) ts.push(r.at); });
    (S.attempts || []).forEach(a => { if (a && a.submitted) ts.push(a.submitted); });
    Object.values(S.reviews || {}).forEach(r => ((r && r.history) || []).forEach(h => { if (h && h.at) ts.push(h.at); }));
    (S.tasks || []).forEach(t => { if (t && t.doneAt) ts.push(t.doneAt); });
    const days = new Set(ts.map(dayKey)), today = dayKey(Date.now());
    let streak = 0, k = days.has(today) ? today : addDays(today, -1); while (days.has(k)) { streak++; k = addDays(k, -1); }
    return { days, streak, last: ts.reduce((a, b) => Math.max(a, b), 0) };
  }

  /* ---------- mocks: shared by the exam centre, the mistakes notebook and progress ---------- */
  const PK = n => n <= 2 ? 'mcq' : n <= 4 ? 'theory' : 'practical';
  const routePapers = S => { const e = S.prefs.tier === 'extended'; return [e ? 2 : 1, e ? 4 : 3, S.prefs.paper === 5 ? 5 : 6]; };
  const scoreOf = a => { let got = 0, max = 0, pending = 0; for (const q of a.items || []) { const m = a.marks ? a.marks[q.id] : null; if (m == null) { pending += q.max || 0; continue; } got += m; max += q.max || 0; } return { got, max, pending, p: pct(got, max) }; };
  const attemptName = a => a.title || (a.paper ? `Paper ${a.paper} mini mock` : a.mode === 'paper6' ? 'Paper 6 practice paper' : a.mode === 'exam' ? 'Mini mock' : 'Practice session');
  const finished = S => (S.attempts || []).filter(a => a && a.submitted && Array.isArray(a.items)).sort((a, b) => b.submitted - a.submitted);
  const cloneQ = q => { const c = JSON.parse(JSON.stringify(q)); if (c.type === 'mcq' && Array.isArray(c.options)) c.options = shuffle(c.options); return c; };
  // Papers 3 and 4 are built from whole structured questions (each counted at its total), split into parts when the mock starts
  function sqPoolFor(n, topicId) {
    const core = n === 3; let pool = (ctx.sqPool ? ctx.sqPool() : []).filter(q => !core || q.tier !== 'supplement');
    if (topicId) pool = pool.filter(q => q.id.split('-')[1] === topicId);
    return pool.map(q => ({ id: q.id, topicId: q.id.split('-')[1], max: ctx.sqMarks(q), whole: q }));
  }
  const expand = items => items.flatMap(x => x.whole ? ctx.sqPartsOf(x.whole) : [x]);
  function poolFor(n, topicId) {
    if (PK(n) === 'theory') { const sq = sqPoolFor(n, topicId); if (sq.length) return sq; }
    const k = PK(n), core = n === 1 || n === 3;
    let pool = k === 'practical' ? PQ.slice() : ctx.questions.filter(q => !q.sq && (k === 'mcq' ? q.type === 'mcq' : q.type !== 'mcq') && (!core || q.tier !== 'supplement'));
    if (topicId) pool = pool.filter(q => q.topicId === topicId);
    return pool;
  }
  // questions taken in turn from each topic, so a short mock still covers the syllabus; then put in syllabus order
  function buildMock(pool, target) {
    const by = new Map(); shuffle(pool).forEach(q => { if (!by.has(q.topicId)) by.set(q.topicId, []); by.get(q.topicId).push(q); });
    const order = shuffle([...by.keys()]), out = []; let total = 0, moved = true;
    while (total < target && moved) { moved = false; for (const k of order) { const list = by.get(k); while (list.length) { const q = list.shift(); if (total + q.max <= target) { out.push(q); total += q.max; moved = true; break; } } if (total >= target) break; } }
    return out.sort((a, b) => ((TOPIC[a.topicId] || {}).n || 0) - ((TOPIC[b.topicId] || {}).n || 0));
  }
  // a mock with written answers: the AI is recommended before the paper opens, so the clock never runs behind the pop-up
  const offerFirst = (items, go) => (ctx.offerAI && items.some(q => q.type !== 'mcq' && q.type !== 'numeric') ? ctx.offerAI().then(go) : go());
  function startAttempt(items, meta) {
    const S = L(), a = { id: uid(), mode: meta.mode || 'exam', paper: meta.paper || 0, title: meta.title, items: items.map(cloneQ), responses: {}, marks: {}, ticks: {}, flags: [], checked: {}, index: 0, started: Date.now(), minutes: meta.minutes || 0, ends: meta.minutes ? Date.now() + meta.minutes * 60000 : 0, submitted: 0 };
    S.attempts.push(a);
    if (!save(S)) return false;
    location.hash = '#exams/r-' + a.id; return true;
  }
  function logMistakes(S, a, only) {
    for (const q of a.items) {
      if (only && q.id !== only) continue;
      const m = a.marks[q.id], old = S.mistakes[q.id];
      if ((m != null && m < q.max) || (a.flags || []).includes(q.id)) S.mistakes[q.id] = { ...old, id: q.id, history: [...new Set([...((old && old.history) || []).filter(Boolean), a.id])], resolved: false, last: Date.now() };
      else if (old && m === q.max && !old.resolved) { old.resolved = true; old.resolvedAt = Date.now(); }
    }
  }
  function finishAttempt(id) {
    let S = L(); const a = S.attempts.find(x => x.id === id); if (!a || a.submitted) return;
    const marks = {}, rec = [];
    for (const q of a.items) {
      const r = a.responses[q.id], blank = r == null || String(r).trim() === '';
      if (q.type === 'mcq') marks[q.id] = !blank && r === q.correct ? q.max : 0;
      else if (q.type === 'numeric') marks[q.id] = !blank && Number.isFinite(Number(r)) && Math.abs(Number(r) - Number(q.correct)) <= (q.tolerance || 0) ? q.max : 0;
      else marks[q.id] = blank ? 0 : null;   // written answers wait for the student's own marking
      if (!blank && marks[q.id] != null) rec.push([q, marks[q.id], q.type === 'mcq' ? ((q.options || []).find(o => o.id === r) || {}).text || r : String(r)]);
    }
    for (const [q, m, ans] of rec) { try { ctx.record(q, m, ans); } catch (e) { } }   // practice record, mistakes notebook, points
    S = L(); const b = S.attempts.find(x => x.id === id); if (!b) return;
    b.marks = marks; b.ticks = b.ticks || {}; b.submitted = Date.now(); logMistakes(S, b); save(S);
    points(10, 'Mock paper finished', 'mock:' + id);
  }
  function historyHtml(list, empty) {
    if (!list.length) return `<p class="hm-note">${empty || 'No mocks finished yet.'}</p>`;
    return `<div class="bt-scroll"><table class="bt-table"><thead><tr><th scope="col">Date</th><th scope="col">Mock</th><th scope="col">Score</th><th scope="col">Percent</th><th scope="col"><span class="sr">Open</span></th></tr></thead><tbody>${list.map(a => { const s = scoreOf(a); return `<tr><td>${fmtDate(a.submitted)}</td><td>${esc(attemptName(a))}</td><td>${s.got} / ${s.max}${s.pending ? ` <small>(${s.pending} to mark)</small>` : ''}</td><td>${s.p == null ? '–' : s.p + '%'}</td><td><a href="${R('exams', 'r-' + a.id)}">Review ${ARROW}</a></td></tr>`; }).join('')}</tbody></table></div>`;
  }

  /* =====================================================================================================
     EXAM CENTRE
     ===================================================================================================== */
  const SIZES = { mcq: [[10, '10 questions'], [20, '20 questions'], [40, 'Full length · 40']], theory: [[20, '20 marks'], [40, '40 marks'], [80, 'Full length · 80']], practical: [[20, '20 marks'], [40, 'Full length · 40']] };
  const paperDesc = p => ({
    1: `${p.marks} multiple-choice questions, one mark each, on Core content only.`,
    2: `${p.marks} multiple-choice questions, one mark each, on Core and Supplement content.`,
    3: 'Short-answer and structured questions on Core content only.',
    4: 'Short-answer and structured questions on Core and Supplement content.',
    5: 'A practical test done in a school laboratory under supervision. Here you prepare for it in writing.',
    6: 'A written paper on experimental skills: planning, recording, graphs, calculations and evaluation.',
  })[p.n] || '';
  function exams(arg) {
    arg = String(arg || '');
    if (arg.startsWith('r-')) return attemptPage(arg.slice(2));
    if (/^[1-6]$/.test(arg) && paperOf(+arg)) return paperPage(+arg);
    return examCentre();
  }
  function examCentre() {
    setTitle('Exam centre'); const S = L(), route = routePapers(S), done = finished(S), open = (S.attempts || []).filter(a => a && !a.submitted && Array.isArray(a.items) && ['exam', 'paper6', 'retry'].includes(a.mode));
    const best = n => { const xs = done.filter(a => a.paper === n).map(a => scoreOf(a).p).filter(v => v != null); return xs.length ? Math.max(...xs) : null; };
    paint('exams', [['', 'Exam centre']], `${head('Cambridge IGCSE Biology 0610', 'Exam centre', 'Timed mini mocks for all six papers, built from Fresh Biology’s question bank and set out like the real thing. Multiple choice marks itself; you mark written answers against the mark scheme, point by point.')}
      <div class="bt-route panel"><span>Your route: <b>${S.prefs.tier === 'extended' ? 'Extended' : 'Core'}</b>, Papers ${route.join(', ')}.</span><a class="chip" href="#settings">Change</a></div>
      ${open.length ? `<section class="block"><h2>Carry on</h2><div class="bt-list">${open.map(a => `<a class="bt-row panel" href="${R('exams', 'r-' + a.id)}"><b>${esc(attemptName(a))}</b><span>Started ${fmtDate(a.started)} · ${Object.keys(a.responses || {}).length} of ${a.items.length} answered</span><span class="go">Resume ${ARROW}</span></a>`).join('')}</div></section>` : ''}
      <div class="cards bt-papers">${papers.map(p => { const b = best(p.n), mine = route.includes(p.n); return `<a class="lcard panel" href="${R('exams', p.n)}" style="${tone(['cell', 'body', 'eco', 'mind', 'gene', 'plant'][p.n - 1])}"><div class="lcard-top"><b>${p.n}</b>${mine ? '<span class="code-chip">Your route</span>' : ''}</div><h3>Paper ${p.n} · ${esc(p.title)}</h3><p>${esc(paperDesc(p))}</p><div class="lcard-foot"><span>${p.min} min</span><span>${p.marks} marks</span><span>${p.weight}% of the grade</span><span>${b == null ? 'Not tried' : 'Best ' + b + '%'}</span></div></a>`; }).join('')}</div>
      <section class="block"><h2>Your mock history</h2>${historyHtml(done)}</section>
      <p class="hm-note bt-foot">These are practice sets written for Fresh Biology, not Cambridge papers, and they do not predict a grade. Cambridge publishes real past papers on its <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-biology-0610/past-papers/" target="_blank" rel="noopener">0610 past papers page</a>.</p>`);
  }
  function paperPage(n) {
    const p = paperOf(n), k = PK(n), S = L(); setTitle(`Paper ${n}`);
    const st = { size: SIZES[k][0][0], topic: '', timed: true };
    const done = finished(S).filter(a => a.paper === n);
    const root = paint('exams', [['#exams', 'Exam centre'], ['', 'Paper ' + n]], `${head(`Paper ${n} · ${p.min} minutes · ${p.marks} marks · ${p.weight}% of the grade`, esc(p.title), esc(paperDesc(p)))}
      ${n === 5 ? `<div class="call warn"><span class="lbl">Paper 5 is hands-on</span><p>The real Paper 5 is done at the bench, under supervision, following your school’s risk assessment. Use these written questions to practise the skills, and run the investigations in the <a href="#lab">Biology Lab</a> and the <a href="#practicals">practicals library</a>.</p></div>` : ''}
      <section class="panel bt-build" aria-labelledby="btBuildH"><h2 id="btBuildH">Build a mini mock</h2>
        <div class="bt-fields">
          <div class="bt-field"><span class="bt-flabel" id="btLenL">Length</span><div class="seg" role="group" aria-labelledby="btLenL" id="btLen">${SIZES[k].map(([v, t], i) => `<button type="button" data-v="${v}" class="${i ? '' : 'is-on'}" aria-pressed="${i ? 'false' : 'true'}">${t}</button>`).join('')}</div></div>
          <div class="bt-field"><label class="bt-flabel" for="btTop">Topics</label><select id="btTop" class="pr-select"><option value="">All ${topics.length} topics</option>${topics.filter(t => poolFor(n, t.id).length).map(t => `<option value="${t.id}">Only Topic ${t.n} · ${esc(t.name)}</option>`).join('')}</select></div>
          <div class="bt-field"><span class="bt-flabel">Timer</span><label class="bt-check"><input type="checkbox" id="btTimed" checked> Time me, at exam pace</label></div>
        </div>
        <p class="hm-note" id="btPrev" aria-live="polite"></p>
        <div class="hm-row"><button type="button" class="btn small" id="btStart">Start the mock ${ARROW}</button><span class="hm-note" id="btErr" role="alert"></span></div>
      </section>
      ${n === 6 ? `<section class="block"><h2>Full practice papers</h2><p class="sub">Five ready-made 40-mark papers, each built around three investigations. Graph and drawing questions need graph paper beside you.</p><div class="cards">${P6.map((pp, i) => `<div class="lcard panel" style="--hue:var(--ch3)"><div class="lcard-top"><b>${i + 1}</b>${(() => { const xs = done.filter(a => a.mode === 'paper6' && a.title === pp.title).map(a => scoreOf(a).p).filter(v => v != null); return xs.length ? `<span class="code-chip">Best ${Math.max(...xs)}%</span>` : ''; })()}</div><h3>${esc(pp.title)}</h3><p>${esc(pp.description)}</p><div class="lcard-foot"><span>${pp.items.length} questions</span><span>${pp.items.reduce((a, q) => a + q.max, 0)} marks</span><span>60 min</span></div><button type="button" class="btn small" data-p6="${i}">Start paper ${i + 1}</button></div>`).join('')}</div></section>` : ''}
      <section class="block"><h2>Your Paper ${n} history</h2>${historyHtml(done, `You have not finished a Paper ${n} mock yet.`)}</section>`);
    const preview = () => {
      const pool = poolFor(n, st.topic), have = pool.reduce((a, q) => a + q.max, 0), marks = Math.min(st.size, have), mins = Math.max(1, Math.round(p.min * marks / p.marks));
      $('#btPrev', root).textContent = !pool.length ? 'No questions match.' : `About ${plural(marks, 'mark')}${st.timed ? ` in ${plural(mins, 'minute')}` : ', untimed'}, drawn from a bank of ${plural(pool.length, 'question')}${have < st.size ? '. That is every mark available for this choice, so the mock is shorter' : ''}.`;
    };
    root.addEventListener('click', e => {
      const b = e.target.closest('#btLen button'); if (b) { st.size = +b.dataset.v; $$('#btLen button', root).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); preview(); return; }
      if (e.target.closest('#btStart')) {
        const items = expand(buildMock(poolFor(n, st.topic), st.size)), marks = items.reduce((a, q) => a + q.max, 0);
        if (!items.length) { $('#btErr', root).textContent = 'There are no questions for that choice.'; return; }
        const t = TOPIC[st.topic];
        offerFirst(items, () => { if (root.isConnected && !startAttempt(items, { paper: n, title: `Paper ${n} mini mock${t ? ` · Topic ${t.n}` : ''}`, minutes: st.timed ? Math.max(1, Math.round(p.min * marks / p.marks)) : 0 })) $('#btErr', root).textContent = 'Your browser would not save the mock. Free some space, or export your progress in Settings.'; });
        return;
      }
      const p6 = e.target.closest('[data-p6]'); if (p6) { const pp = P6[+p6.dataset.p6]; if (pp) offerFirst(pp.items, () => { if (root.isConnected && !startAttempt(pp.items, { paper: 6, mode: 'paper6', title: pp.title, minutes: st.timed ? 60 : 0 })) $('#btErr', root).textContent = 'Your browser would not save the mock.'; }); }
    });
    $('#btTop', root).addEventListener('change', e => { st.topic = e.target.value; preview(); });
    $('#btTimed', root).addEventListener('change', e => { st.timed = e.target.checked; preview(); });
    preview();
  }
  function attemptPage(id) {
    const S = L(), a = (S.attempts || []).find(x => x && x.id === id);
    if (!a || !Array.isArray(a.items)) { setTitle('Exam centre'); paint('exams', [['#exams', 'Exam centre'], ['', 'Not found']], `${head('', 'That mock is not on this device.', 'Mocks are saved in this browser only. It may have been reset, or started on another device.')}<a class="btn small" href="#exams">Back to the exam centre</a>`); return; }
    return a.submitted ? resultsPage(a) : runPage(a);
  }
  // sitting the mock: every question on one page, answers saved as you go, a timer that hands it in at zero
  function runPage(a) {
    setTitle(attemptName(a)); a.responses = a.responses || {}; a.flags = a.flags || [];
    const N = a.items.length, total = a.items.reduce((s, q) => s + (q.max || 0), 0);
    const input = (q, i) => {
      const r = a.responses[q.id];
      if (q.type === 'mcq') return `<div class="opts bt-opts" role="group" aria-label="Options for question ${i + 1}">${q.options.map((o, j) => `<button type="button" data-opt="${esc(o.id)}" aria-pressed="${r === o.id}" class="${r === o.id ? 'is-sel' : ''}"><span class="bt-letter" aria-hidden="true">${'ABCDEFGH'[j] || j + 1}</span><span>${esc(o.text)}</span></button>`).join('')}</div>`;
      if (q.type === 'numeric') return `<div class="wq-row"><input type="number" step="any" inputmode="decimal" class="pr-select bt-num" data-num aria-label="Your answer to question ${i + 1}" value="${esc(r == null ? '' : r)}"></div>`;
      return `<textarea class="bt-ta" rows="${q.max >= 4 ? 6 : 4}" data-text aria-label="Your answer to question ${i + 1}" placeholder="Write your answer here…">${esc(r || '')}</textarea>`;
    };
    const root = paint('exams', [['#exams', 'Exam centre'], ['', attemptName(a)]], `${head(a.paper ? `Paper ${a.paper} · ${plural(N, 'question')} · ${plural(total, 'mark')}` : `${plural(N, 'question')} · ${plural(total, 'mark')}`, esc(attemptName(a)), a.ends ? 'The timer keeps running if you leave this page. When it reaches zero your answers are handed in.' : 'Untimed. Your answers are saved as you go, so you can leave and come back.')}
      <div class="bt-runbar panel"><div class="bt-runinfo"><b id="btAns" aria-live="polite"></b>${a.ends ? `<span class="bt-timer" id="btTimer" role="timer" aria-label="Time left"></span>` : ''}</div><button type="button" class="btn small" data-finish>Hand in and mark</button></div>
      <p class="sr" id="btAlert" role="status" aria-live="assertive"></p>
      <nav class="bt-qnav" aria-label="Questions">${a.items.map((q, i) => `<button type="button" data-goq="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</nav>
      <div id="btConfirm" class="call warn bt-confirm" hidden></div>
      <ol class="bt-mock bt-plain">${a.items.map((q, i) => `${q.sq && (i === 0 || a.items[i - 1].sq !== q.sq) ? `<li class="bt-sqctx sq-body">${ctx.sqContext ? ctx.sqContext(q.sq) : ''}</li>` : ''}<li class="q bt-mq" id="mq-${i}" data-mq="${esc(q.id)}"><div class="q-top"><p><b>${i + 1}.</b> ${q.label ? `<b>${esc(q.label)}</b> ` : ''}${esc(q.stem)}</p><i>${plural(q.max, 'mark')}</i></div><p class="hm-note bt-qmeta">${tLabel(TOPIC[q.topicId])}${q.tier === 'supplement' ? ' · Extended' : ''}${q.skill && SKILL_NAMES[q.skill] ? ' · ' + SKILL_NAMES[q.skill] : ''}</p>${input(q, i)}<div class="wq-row"><button type="button" class="chip" data-flag aria-pressed="${a.flags.includes(q.id)}">${a.flags.includes(q.id) ? 'Flagged ⚑' : 'Flag to check later'}</button></div></li>`).join('')}</ol>
      <div class="hm-row bt-end"><button type="button" class="btn" data-finish>Hand in and mark ${ARROW}</button></div>`);
    if (ctx.fillArt) ctx.fillArt(root);
    let tSave = 0, timer = 0, gone = false, warned = 0;
    const answered = () => a.items.filter(q => a.responses[q.id] != null && String(a.responses[q.id]).trim() !== '').length;
    const flush = () => { clearTimeout(tSave); if (gone) return; const S = L(), x = S.attempts.find(y => y.id === a.id); if (!x || x.submitted) return; x.responses = a.responses; x.flags = a.flags; save(S); };
    const later = () => { clearTimeout(tSave); tSave = setTimeout(flush, 350); };
    const refresh = () => { $('#btAns', root).textContent = `${answered()} of ${N} answered`; $$('[data-goq]', root).forEach((b, i) => { const q = a.items[i], r = a.responses[q.id]; b.classList.toggle('is-done', r != null && String(r).trim() !== ''); b.classList.toggle('is-flag', a.flags.includes(q.id)); }); };
    const finish = () => { if (gone) return; flush(); gone = true; clearInterval(timer); finishAttempt(a.id); const S = L(), x = S.attempts.find(y => y.id === a.id); if (x) { resultsPage(x); window.scrollTo(0, 0); } };
    if (a.ends) {
      const tick = () => { const s = Math.max(0, Math.ceil((a.ends - Date.now()) / 1000)), el = $('#btTimer', root); if (el) { el.textContent = mmss(s) + ' left'; el.classList.toggle('is-low', s <= 300); } if (s <= 300 && warned < 1 && s > 60) { warned = 1; $('#btAlert', root).textContent = 'Five minutes left.'; } if (s <= 60 && warned < 2) { warned = 2; $('#btAlert', root).textContent = 'One minute left.'; } if (!s) finish(); };
      timer = setInterval(tick, 500); tick();
    }
    root.addEventListener('click', e => {
      const g = e.target.closest('[data-goq]'); if (g) { const el = $('#mq-' + g.dataset.goq, root); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); const f = $('button, textarea, input', el); if (f) setTimeout(() => f.focus({ preventScroll: true }), 300); } return; }
      const li = e.target.closest('[data-mq]'), q = li && a.items.find(x => x.id === li.dataset.mq);
      const o = e.target.closest('[data-opt]'); if (o && q) { a.responses[q.id] = o.dataset.opt; $$('[data-opt]', li).forEach(b => { const on = b === o; b.classList.toggle('is-sel', on); b.setAttribute('aria-pressed', on); }); refresh(); later(); return; }
      const fl = e.target.closest('[data-flag]'); if (fl && q) { const on = !a.flags.includes(q.id); a.flags = on ? [...a.flags, q.id] : a.flags.filter(x => x !== q.id); fl.setAttribute('aria-pressed', on); fl.textContent = on ? 'Flagged ⚑' : 'Flag to check later'; refresh(); later(); return; }
      if (e.target.closest('[data-finish]')) {
        const left = N - answered(), flagged = a.flags.length, box = $('#btConfirm', root);
        if (!left && !flagged) return finish();
        box.hidden = false; box.innerHTML = `<p><b>${left ? `${plural(left, 'question')} not answered yet.` : ''} ${flagged ? `${plural(flagged, 'question')} flagged to check.` : ''}</b> Unanswered questions score zero.</p><div class="hm-row"><button type="button" class="btn small" data-really>Hand it in now</button><button type="button" class="btn small ghost" data-keep>Keep going</button></div>`;
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); $('[data-really]', box).focus({ preventScroll: true }); return;
      }
      if (e.target.closest('[data-really]')) return finish();
      if (e.target.closest('[data-keep]')) { $('#btConfirm', root).hidden = true; }
    });
    root.addEventListener('input', e => { const li = e.target.closest('[data-mq]'); if (!li || !e.target.matches('[data-text], [data-num]')) return; const q = a.items.find(x => x.id === li.dataset.mq); if (!q) return; a.responses[q.id] = e.target.value; refresh(); later(); });
    refresh();
    return () => { clearInterval(timer); if (!gone) flush(); gone = true; };
  }
  // results: marks, a score by topic, and every answer reviewed; written answers marked with the site's own tick-list
  function resultsPage(a) {
    setTitle('Results · ' + attemptName(a)); a.marks = a.marks || {}; a.ticks = a.ticks || {}; a.responses = a.responses || {};
    const find = id => a.items.find(q => q.id === id);
    const revise = q => q.practicalId ? `<a href="${R('practicals', q.practicalId)}">Revise the investigation ${ARROW}</a>` : BY[q.lessonId] ? `<a href="#${q.lessonId}">Revise ${esc(lessonName(BY[q.lessonId]))} ${ARROW}</a>` : TOPIC[q.topicId] ? `<a href="#${q.topicId}">Revise Topic ${TOPIC[q.topicId].n} ${ARROW}</a>` : '';
    const item = (q, i) => {
      const r = a.responses[q.id], m = a.marks[q.id], blank = r == null || String(r).trim() === '';
      if (q.type === 'mcq' || q.type === 'numeric') {
        const good = m === q.max;
        const body = q.type === 'mcq' ? `<ul class="bt-ropts">${q.options.map((o, j) => `<li class="${o.id === q.correct ? 'is-right' : o.id === r ? 'is-wrong' : ''}"><span class="bt-letter" aria-hidden="true">${'ABCDEFGH'[j] || j + 1}</span><span>${esc(o.text)}</span>${o.id === q.correct ? '<em>Correct answer</em>' : o.id === r ? '<em>Your answer</em>' : ''}</li>`).join('')}</ul>` : `<p class="bt-ans">Your answer: <b>${blank ? 'none' : esc(r)}</b> · Correct answer: <b>${esc(q.correct)}</b></p>`;
        return `<article class="q bt-rq ${good ? 'is-ok' : 'is-no'}" id="rq-${i}"><div class="q-top"><p><b>${i + 1}.</b> ${q.label ? `<b>${esc(q.label)}</b> ` : ''}${esc(q.stem)}</p><i>${Number(m) || 0} / ${Number(q.max) || 0}</i></div><p class="hm-note bt-qmeta">${tLabel(TOPIC[q.topicId])}</p>${body}<div class="fb ${good ? 'ok' : 'no'}"><b>${good ? 'Correct.' : blank ? 'Not answered.' : 'Not quite.'}</b> ${esc(q.explanation || '')}</div><p class="hm-note">${revise(q)}</p></article>`;
      }
      if (blank) return `<article class="q bt-rq is-no" id="rq-${i}"><div class="q-top"><p><b>${i + 1}.</b> ${q.label ? `<b>${esc(q.label)}</b> ` : ''}${esc(q.stem)}</p><i>0 / ${Number(q.max) || 0}</i></div><p class="hm-note bt-qmeta">${tLabel(TOPIC[q.topicId])}</p><div class="fb no"><b>Not answered.</b> The mark scheme looks for:</div><ul class="bt-points">${(q.rubric || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="hm-note">${revise(q)}</p></article>`;
      return `<div class="bt-wr" id="rq-${i}" data-wr="${esc(q.id)}">${ctx.qHtml(q, i + 1)}<p class="bt-wstate" data-wstate aria-live="polite"></p><p class="hm-note">${revise(q)}</p></div>`;
    };
    const root = paint('exams', [['#exams', 'Exam centre'], ['', 'Results']], `${head(`Results · ${fmtDate(a.submitted)}${a.paper ? ` · Paper ${a.paper}` : ''}`, esc(attemptName(a)), 'Multiple choice and calculations are marked. Short written answers (up to 3 marks) are checked for you against the mark scheme; change a tick if a point was missed and save. Compare each longer answer with the mark scheme, tick your points and save. If the AI marker is on this device, it does this for you. Your score updates as you go, and anything short of full marks goes into your mistakes notebook.')}
      <div class="rec-grid" id="btSum"></div>
      <section class="block"><h2>Score by topic</h2><div id="btTopics"></div></section>
      <section class="block"><h2>Your answers</h2><nav class="bt-qnav" aria-label="Jump to a question">${a.items.map((q, i) => `<button type="button" data-goq="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</nav><div class="bt-review bt-plain" id="btReview">${a.items.map(item).join('')}</div></section>
      <div class="hm-row bt-end"><button type="button" class="btn small" data-retry>Retry the ones I missed</button>${a.paper ? `<a class="btn small ghost" href="${R('exams', a.paper)}">Another Paper ${a.paper} mock</a>` : ''}<a class="btn small ghost" href="#mistakes">Mistakes notebook</a><a class="chip" href="#exams">Exam centre</a></div><p class="hm-note" id="btRetryMsg" role="alert"></p>`);
    const paintSum = () => {
      const s = scoreOf(a), mins = Math.max(1, Math.round((a.submitted - a.started) / 60000)), wrong = a.items.filter(q => a.marks[q.id] == null ? false : a.marks[q.id] < q.max).length;
      $('#btSum', root).innerHTML = `<div class="rec-card panel" style="--hue:var(--ch0)"><span class="kicker">Score</span><b>${s.got} / ${s.max}</b><span>${s.p == null ? 'Mark your written answers' : s.p + '% of the marks marked so far'}</span><div class="meter"><i style="--v:${s.p || 0}%"></i></div></div><div class="rec-card panel" style="--hue:var(--ch3)"><span class="kicker">Still to mark</span><b>${s.pending}</b><span>${s.pending ? `${plural(s.pending, 'mark')} in written answers, below` : 'Everything is marked'}</span></div><div class="rec-card panel" style="--hue:var(--ch2)"><span class="kicker">To review</span><b>${wrong}</b><span>${plural(wrong, 'question')} short of full marks</span></div><div class="rec-card panel" style="--hue:var(--ch5)"><span class="kicker">Time</span><b>${mins} min</b><span>${a.minutes ? `of ${a.minutes} allowed` : 'untimed'}</span></div>`;
      const by = {}; a.items.forEach(q => { const x = by[q.topicId] = by[q.topicId] || { got: 0, max: 0, pend: 0 }; const m = a.marks[q.id]; if (m == null) x.pend += q.max; else { x.got += m; x.max += q.max; } });
      const rows = Object.entries(by).filter(([id]) => TOPIC[id]).sort((x, y) => TOPIC[x[0]].n - TOPIC[y[0]].n);
      $('#btTopics', root).innerHTML = `<ul class="bt-bars">${rows.map(([id, x]) => { const t = TOPIC[id], p = pct(x.got, x.max); return `<li style="${hue(t)}"><a href="#${id}">${tLabel(t)}</a><div class="meter" role="img" aria-label="${p == null ? 'not marked yet' : p + ' percent'}"><i style="--v:${p || 0}%"></i></div><span>${x.max ? `${x.got} / ${x.max}` : '–'}${x.pend ? ` <small>+${x.pend} to mark</small>` : ''}</span></li>`; }).join('')}</ul>`;
      $$('[data-goq]', root).forEach((b, i) => { const q = a.items[i], m = a.marks[q.id]; b.classList.toggle('is-ok', m != null && m === q.max); b.classList.toggle('is-no', m != null && m < q.max); b.classList.toggle('is-flag', m == null); });
    };
    const rv = $('#btReview', root);
    ctx.wirePractice(rv, find);
    // after the site's tick-list saves a mark, keep it in the mock too
    rv.addEventListener('click', e => {
      if (!e.target.closest('[data-bsave]')) return; const card = e.target.closest('[data-bq]'), wrap = e.target.closest('[data-wr]'); if (!card || !wrap) return;
      const q = find(card.dataset.bq); if (!q) return;
      const lvm = $('[data-lvmark]', card); if (lvm && lvm.value === '') return;   // a mark by levels: the one the student chose
      const ticks = $$('[data-rp]', card).filter(x => x.checked).map(x => +x.dataset.rp), n = lvm ? Math.min(q.max, +lvm.value) : Math.min(q.max, ticks.length);
      const S = L(), x = S.attempts.find(y => y.id === a.id); if (!x) return;
      x.marks = x.marks || {}; x.ticks = x.ticks || {}; x.marks[q.id] = n; x.ticks[q.id] = ticks; const ta = $('textarea', card); if (ta) x.responses[q.id] = ta.value.trim();
      logMistakes(S, x, q.id); save(S); a.marks[q.id] = n; a.ticks[q.id] = ticks;
      $('[data-wstate]', wrap).textContent = `Saved: ${n} / ${q.max}.`; if (rv.isConnected) paintSum();   // the AI may finish after the student has left
    });
    // open each written answer's mark scheme, ticking what was saved before
    $$('[data-wr]', rv).forEach(w => {
      const q = find(w.dataset.wr), card = $('[data-bq]', w), ta = $('textarea', w); if (!q || !card || !ta) return;
      ta.value = a.responses[q.id] || ''; ctx.selfMark(card, q);
      const saved = a.marks[q.id], tk = a.ticks[q.id];
      const lvm = $('[data-lvmark]', w); if (lvm && saved != null) lvm.value = String(saved);
      if (Array.isArray(tk)) { $$('[data-rp]', w).forEach(c => { c.checked = tk.includes(+c.dataset.rp); }); const c0 = $('[data-rp]', w); if (c0) c0.dispatchEvent(new Event('change', { bubbles: true })); }
      if (saved != null) { const b = $('[data-bsave]', w); if (b) { b.textContent = 'Saved ✓'; b.disabled = true; } $('[data-wstate]', w).textContent = `Saved: ${saved} / ${q.max}. Change the ticks to re-mark it.`; }
      else { $('[data-wstate]', w).textContent = 'Not marked yet.'; if (ctx.markerOn()) ctx.autoMark(card, q, true); else if (ctx.canCheck && ctx.canCheck(q)) ctx.keyCheck(card, q, true); }   // the AI marks them in turn, if it is on this device; short answers are checked by their points' key words
    });
    root.addEventListener('click', e => {
      const g = e.target.closest('[data-goq]'); if (g) { const el = $('#rq-' + g.dataset.goq, root); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (e.target.closest('[data-retry]')) {
        const miss = a.items.filter(q => (a.marks[q.id] != null && a.marks[q.id] < q.max) || (a.flags || []).includes(q.id));
        if (!miss.length) { $('#btRetryMsg', root).textContent = 'Nothing to retry: every marked question has full marks.'; return; }
        startAttempt(miss, { paper: a.paper, mode: 'retry', title: 'Retry · ' + attemptName(a).replace(/^Retry · /, ''), minutes: 0 });
      }
    });
    paintSum();
  }

  /* =====================================================================================================
     DIAGRAMS
     ===================================================================================================== */
  const DG = () => gisDiagrams.filter(ok).slice().sort((a, b) => ((TOPIC[a.topicId] || {}).n || 0) - ((TOPIC[b.topicId] || {}).n || 0));
  function diagrams(arg) {
    const d = DG().find(x => x.key === arg);
    if (d) return diagramPage(d);
    if (arg && gisDiagrams.some(x => x.key === arg)) { setTitle('Diagrams'); paint('diagrams', [['#diagrams', 'Diagrams'], ['', 'Extended only']], `${head('', 'This diagram is for the Extended course.', 'Switch to Extended in Settings to study it.')}<a class="btn small" href="#settings">Settings</a> <a class="btn small ghost" href="#diagrams">All diagrams</a>`); return; }
    return gallery();
  }
  function gallery() {
    setTitle('Diagrams'); const S = L(), rec = S.diagrams || {}, list = DG();
    const tops = topics.filter(t => list.some(d => d.topicId === t.id));
    const full = list.filter(d => (rec[d.key] || {}).best === 100).length;
    const root = paint('diagrams', [['', 'Diagrams']], `${head('Label the syllabus diagrams', 'Diagrams', `${list.length} labelled diagrams of the structures the 0610 syllabus asks you to identify. Study one with its labels, then hide them and test yourself: reveal them one by one, type them, or pick them from a list.`)}
      <div class="filterbar"><input type="search" id="dgQ" placeholder="Find a diagram" aria-label="Find a diagram" autocomplete="off"><select id="dgT" class="pr-select" aria-label="Topic"><option value="">All topics</option>${tops.map(t => `<option value="${t.id}">${t.n} · ${esc(t.name)}</option>`).join('')}</select><span class="seg" role="group" aria-label="Show" id="dgF">${[['', 'All'], ['new', 'Not tried'], ['part', 'Not yet 100%'], ['full', '100%']].map(([v, n], i) => `<button type="button" data-v="${v}" class="${i ? '' : 'is-on'}" aria-pressed="${!i}">${n}</button>`).join('')}</span><span class="hm-note" id="dgN" aria-live="polite"></span></div>
      <p class="hm-note">${full} of ${list.length} labelled perfectly.</p>
      <div class="cards bt-dgrid">${list.map(d => { const t = TOPIC[d.topicId], r = rec[d.key], n = visibleLabels(d, ext()).length; return `<a class="lcard panel bt-dcard" href="${R('diagrams', d.key)}" style="${hue(t)}" data-key="${d.key}" data-t="${d.topicId}" data-s="${!r ? 'new' : r.best === 100 ? 'full' : 'part'}" data-q="${esc((d.name + ' ' + d.description + ' ' + (t ? t.name : '')).toLowerCase())}"><div class="bt-thumb" aria-hidden="true">${renderGisDiagram(d, { hidden: true, extended: ext() })}</div><div class="lcard-top"><span class="kicker">Topic ${t ? t.n : ''}</span>${d.tier === 'supplement' ? '<span class="code-chip ext">Extended</span>' : ''}${r ? `<span class="code-chip${r.best === 100 ? ' bt-full' : ''}">Best ${Number(r.best) || 0}%</span>` : ''}</div><h3>${esc(d.name)}</h3><div class="lcard-foot"><span>${plural(n, 'label')}</span><span>${esc(t ? t.name : '')}</span></div></a>`; }).join('')}</div>`);
    // every drawn diagram (site/art/), by topic; a topic's drawings load when it is opened
    if (ctx.artAll) { const sec = document.createElement('section'); sec.className = 'block bt-artgal'; sec.innerHTML = '<h2>All drawn diagrams</h2><p class="sub">Every diagram drawn for the course, the same ones the lessons use.</p><div class="qr-list"><p class="hm-note">Loading…</p></div>'; root.append(sec);
      ctx.artAll().then(list => { const by = {}; list.forEach(a => { const l = BY[(a.lessons || [])[0]], tid = l ? l.topicId : ''; if (tid) (by[tid] = by[tid] || []).push(a); });
        const box = sec.querySelector('.qr-list'); box.innerHTML = topics.filter(t => by[t.id]).map(t => `<details class="qr-topic" data-art-t="${t.id}" style="${hue(t)}"><summary>${topicPlate(t)}<b>${t.n}</b><span>${esc(t.name)}</span><i>${plural(by[t.id].length, 'diagram')}</i></summary><div class="bio-art-host"></div></details>`).join('');
        box.addEventListener('toggle', e => { const d = e.target; if (!d.open || d.dataset.done) return; d.dataset.done = '1'; d.querySelector('.bio-art-host').innerHTML = by[d.dataset.artT].map(ctx.artFigure).join(''); }, true); }).catch(() => { sec.hidden = true; }); }
    const f = { q: '', t: '', s: '' };
    const apply = () => { let n = 0; $$('.bt-dcard', root).forEach(c => { const show = (!f.q || c.dataset.q.includes(f.q)) && (!f.t || c.dataset.t === f.t) && (!f.s || c.dataset.s === f.s || (f.s === 'part' && c.dataset.s !== 'full')); c.hidden = !show; if (show) n++; }); $('#dgN', root).textContent = plural(n, 'diagram'); };
    $('#dgQ', root).addEventListener('input', e => { f.q = e.target.value.trim().toLowerCase(); apply(); });
    $('#dgT', root).addEventListener('change', e => { f.t = e.target.value; apply(); });
    $('#dgF', root).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; f.s = b.dataset.v; $$('#dgF button', root).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); apply(); });
    apply();
  }
  function diagramPage(d) {
    setTitle(d.name); const t = TOPIC[d.topicId], list = DG(), k = list.indexOf(d), prev = list[k - 1], next = list[k + 1];
    const labels = visibleLabels(d, ext()), N = labels.length, names = labels.map(l => l[0]), choices = [...new Set(names)].sort((x, y) => x.localeCompare(y));
    const inLessons = lessons.filter(l => ok(l) && (l.visual === 'gis:' + d.key));
    const best = () => ((L().diagrams || {})[d.key] || null);
    const root = paint('diagrams', [['#diagrams', 'Diagrams'], ['', d.name]], `${head(`${tLabel(t)}${d.tier === 'supplement' ? ' · Extended' : ''}`, esc(d.name), esc(d.description))}
      <div class="bt-dtools"><span class="seg" role="group" aria-label="Mode" id="dgMode">${[['study', 'Study'], ['reveal', 'Reveal'], ['type', 'Type'], ['pick', 'Pick']].map(([v, n], i) => `<button type="button" data-mode="${v}" class="${i ? '' : 'is-on'}" aria-pressed="${!i}">${n}</button>`).join('')}</span><span class="hm-note" id="dgBest"></span></div>
      <div class="bt-dg"><div class="bio-fig bt-dfig" id="dgFig"></div><aside class="bt-dside panel" id="dgSide" aria-live="polite"></aside></div>
      <p class="hm-note bt-dlinks">${t ? `<a href="#${t.id}">Topic ${t.n} lessons ${ARROW}</a>` : ''}${inLessons.map(l => ` · <a href="#${l.id}">${esc(lessonName(l))}</a>`).join('')} · Original schematic drawing, not to scale.</p>
      <nav class="lect-nav" aria-label="Diagrams">${prev ? `<a href="${R('diagrams', prev.key)}"><small>Previous diagram</small><b>${esc(prev.name)}</b></a>` : '<span></span>'}${next ? `<a href="${R('diagrams', next.key)}"><small>Next diagram</small><b>${esc(next.name)}</b></a>` : '<span></span>'}</nav>`, hue(t));
    const fig = $('#dgFig', root), side = $('#dgSide', root);
    fig.innerHTML = renderGisDiagram(d, { hidden: true, extended: ext() });
    const tmp = document.createElement('div'); tmp.innerHTML = renderGisDiagram(d, { hidden: false, extended: ext() });
    const groups = $$('.gis-label', fig), fullT = $$('.gis-label text', tmp), hidT = groups.map(g => $('text', g).cloneNode(true));
    const show = (i, on, cls) => { const g = groups[i]; if (!g) return; const cur = $('text', g), nx = (on ? fullT[i] : hidT[i]).cloneNode(true); g.replaceChild(nx, cur); g.classList.remove('is-ok', 'is-no', 'is-new'); if (cls) g.classList.add(cls); };
    groups.forEach((g, i) => { g.dataset.i = i; g.classList.add('bt-gl'); });
    let mode = 'study', knew = [];
    const bestTxt = () => { const b = best(); $('#dgBest', root).textContent = b ? `Best score ${b.best}% · ${b.tries} ${b.tries === 1 ? 'try' : 'tries'}` : 'Not tested yet.'; };
    const record = n => { const S = L(); S.diagrams = S.diagrams || {}; const o = S.diagrams[d.key] || {}, p = Math.round(n / N * 100); S.diagrams[d.key] = { best: Math.max(o.best || 0, p), last: p, tries: (o.tries || 0) + 1, at: Date.now() }; save(S); if (p === 100) points(5, 'Diagram labelled', 'diagram:' + d.key); bestTxt(); return p; };
    const resultLine = (n, p) => `<div class="fb ${p === 100 ? 'ok' : 'no'}" role="status"><b>${n} of ${N} correct (${p}%).</b> ${p === 100 ? 'Every label right.' : 'Study the ones you missed, then try again.'}</div>`;
    const draw = () => {
      knew = Array(N).fill(null);
      groups.forEach((g, i) => show(i, mode === 'study'));
      fig.classList.toggle('is-quiz', mode !== 'study');
      if (mode === 'study') side.innerHTML = `<h2>The labels</h2><ol class="bt-labels">${labels.map(l => `<li>${esc(l[0])}${l[5] === 'supplement' ? ' <span class="code-chip ext">Extended</span>' : ''}</li>`).join('')}</ol><button type="button" class="btn small" data-mode="reveal">Test yourself ${ARROW}</button>`;
      else if (mode === 'reveal') side.innerHTML = `<h2>Reveal them</h2><p class="hm-note">Say each label to yourself, then reveal it and be honest: did you know it? Tap a number on the diagram or use the list.</p><ol class="bt-labels bt-rev">${labels.map((l, i) => `<li data-li="${i}"><button type="button" class="chip" data-rev="${i}">Reveal ${i + 1}</button></li>`).join('')}</ol><div class="hm-row"><button type="button" class="chip" data-revall>Reveal all</button><button type="button" class="chip" data-again>Start again</button></div><div data-out></div>`;
      else side.innerHTML = `<h2>${mode === 'type' ? 'Type the labels' : 'Pick the labels'}</h2><div class="bt-lab-in">${labels.map((l, i) => `<div class="bt-li" data-li="${i}"><label for="dgIn${i}">${i + 1}</label>${mode === 'type' ? `<input id="dgIn${i}" class="pr-select" autocomplete="off" spellcheck="false" data-in="${i}">` : `<select id="dgIn${i}" class="pr-select" data-in="${i}"><option value="">Choose…</option>${choices.map(c => `<option>${esc(c)}</option>`).join('')}</select>`}<span class="bt-li-fix" hidden></span></div>`).join('')}</div><div class="hm-row"><button type="button" class="btn small" data-check>Check</button><button type="button" class="chip" data-again>Clear</button></div><div data-out></div>`;
    };
    const judge = () => { if (knew.some(v => v == null)) return; const n = knew.filter(Boolean).length, p = record(n); $('[data-out]', side).innerHTML = resultLine(n, p); };
    const reveal = i => {
      if (knew[i] != null || $(`[data-li="${i}"] [data-knew]`, side)) return; show(i, true, 'is-new');
      const li = $(`[data-li="${i}"]`, side); li.innerHTML = `<b>${esc(names[i])}</b><span class="hm-row"><button type="button" class="chip" data-knew="${i}" data-v="1">I knew it</button><button type="button" class="chip" data-knew="${i}" data-v="0">I didn’t</button></span>`;
      $('[data-knew]', li).focus();
    };
    root.addEventListener('click', e => {
      const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; $$('#dgMode button', root).forEach(x => { const on = x.dataset.mode === mode; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); }); draw(); return; }
      const g = e.target.closest('.bt-gl'); if (g) { const i = +g.dataset.i; if (mode === 'reveal') reveal(i); else if (mode !== 'study') { const el = $('#dgIn' + i, side); if (el) el.focus(); } return; }
      const rv = e.target.closest('[data-rev]'); if (rv) { reveal(+rv.dataset.rev); return; }
      const kn = e.target.closest('[data-knew]'); if (kn) { const i = +kn.dataset.knew, v = kn.dataset.v === '1'; knew[i] = v; show(i, true, v ? 'is-ok' : 'is-no'); $(`[data-li="${i}"]`, side).innerHTML = `<b>${esc(names[i])}</b> <span class="bt-mark ${v ? 'ok' : 'no'}">${v ? 'Knew it' : 'Missed'}</span>`; judge(); const nx = $('[data-rev]', side); if (nx) nx.focus(); return; }
      if (e.target.closest('[data-revall]')) { labels.forEach((_, i) => { if (knew[i] == null) { show(i, true, 'is-new'); $(`[data-li="${i}"]`, side).innerHTML = `<b>${esc(names[i])}</b>`; } }); $('[data-out]', side).innerHTML = '<p class="hm-note">All revealed, so this round is not scored. Start again to test yourself.</p>'; knew = knew.map(v => v == null ? false : v); return; }
      if (e.target.closest('[data-again]')) { draw(); return; }
      if (e.target.closest('[data-check]')) {
        let n = 0, empty = 0;
        labels.forEach((l, i) => { const el = $('#dgIn' + i, side), v = el.value.trim(), right = mode === 'type' ? labelMatch(v, l[0]) : v === l[0], box = el.closest('[data-li]'), fix = $('.bt-li-fix', box); if (!v) empty++; if (right) n++; box.classList.toggle('is-ok', right); box.classList.toggle('is-no', !right); el.setAttribute('aria-invalid', !right); fix.hidden = right; fix.textContent = right ? '' : names[i]; show(i, true, right ? 'is-ok' : 'is-no'); });
        if (empty === N) { $('[data-out]', side).innerHTML = '<p class="hm-note">Fill in some labels first.</p>'; labels.forEach((_, i) => show(i, false)); $$('[data-li]', side).forEach(b => { b.classList.remove('is-ok', 'is-no'); $('.bt-li-fix', b).hidden = true; }); return; }
        $('[data-out]', side).innerHTML = resultLine(n, record(n));
      }
    });
    side.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[data-in]')) { e.preventDefault(); const nx = $('#dgIn' + (+e.target.dataset.in + 1), side); if (nx) nx.focus(); else { const c = $('[data-check]', side); if (c) c.click(); } } });
    bestTxt(); draw();
  }

  /* =====================================================================================================
     MISTAKES NOTEBOOK
     ===================================================================================================== */
  function mistakes() {
    setTitle('Mistakes notebook'); const f = Object.assign({ status: 'open', topic: '', reason: '', kind: '', q: '' }, lsGet('bio.mis.filter', {}));
    const root = paint('mistakes', [['', 'Mistakes notebook']], `${head('Learn from what went wrong', 'Mistakes notebook', 'Every question you got wrong or flagged, in lessons, practice and mocks. Say why it went wrong, write what you will do differently, then retry it here. Get it right and it is marked resolved.')}
      <div class="rec-grid" id="misSum"></div>
      <div class="filterbar bt-misf"><input type="search" id="misQ" placeholder="Search your mistakes" aria-label="Search your mistakes" value="${esc(f.q)}" autocomplete="off">
        <span class="seg" role="group" aria-label="Status" id="misS">${[['open', 'To review'], ['resolved', 'Resolved'], ['', 'All']].map(([v, n]) => `<button type="button" data-v="${v}" class="${f.status === v ? 'is-on' : ''}" aria-pressed="${f.status === v}">${n}</button>`).join('')}</span>
        <select id="misT" class="pr-select" aria-label="Topic"><option value="">All topics</option>${topics.map(t => `<option value="${t.id}"${f.topic === t.id ? ' selected' : ''}>${t.n} · ${esc(t.name)}</option>`).join('')}</select>
        <select id="misK" class="pr-select" aria-label="Question type">${[['', 'All types'], ['mcq', 'Multiple choice'], ['written', 'Written'], ['practical', 'Practical']].map(([v, n]) => `<option value="${v}"${f.kind === v ? ' selected' : ''}>${n}</option>`).join('')}</select>
        <select id="misR" class="pr-select" aria-label="Reason">${[['', 'Any reason'], ['none', 'No reason given'], ...REASONS.map(r => [r, r])].map(([v, n]) => `<option value="${esc(v)}"${f.reason === v ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
        <span class="hm-note" id="misN" aria-live="polite"></span></div>
      <div class="hm-row bt-misact"><button type="button" class="btn small" id="misTest">Test me on these</button><span class="hm-note" id="misMsg" role="alert"></span></div>
      <div id="misList" class="bt-mislist bt-plain"></div>`);
    const list = $('#misList', root);
    let find = finder(L());
    const entries = () => { const S = L(); find = finder(S); return Object.values(S.mistakes || {}).filter(m => m && m.id).map(m => ({ m, q: find(m.id) })).filter(x => x.q && ok(x.q)).sort((a, b) => (b.m.last || 0) - (a.m.last || 0)); };
    const kindOf = q => q.practicalId ? 'practical' : q.type === 'mcq' ? 'mcq' : 'written';
    const shown = all => all.filter(({ m, q }) => (!f.status || (f.status === 'open' ? !m.resolved : !!m.resolved)) && (!f.topic || q.topicId === f.topic) && (!f.kind || kindOf(q) === f.kind) && (!f.reason || (f.reason === 'none' ? !m.reason : m.reason === f.reason)) && (!f.q || (q.stem + ' ' + (m.note || '')).toLowerCase().includes(f.q)));
    const sums = all => {
      const open = all.filter(x => !x.m.resolved), byT = {}, byR = {};
      open.forEach(({ m, q }) => { byT[q.topicId] = (byT[q.topicId] || 0) + 1; if (m.reason) byR[m.reason] = (byR[m.reason] || 0) + 1; });
      const tt = Object.entries(byT).sort((a, b) => b[1] - a[1])[0], rr = Object.entries(byR).sort((a, b) => b[1] - a[1])[0];
      $('#misSum', root).innerHTML = `<div class="rec-card panel" style="--hue:var(--ch2)"><span class="kicker">To review</span><b>${open.length}</b><span>${plural(all.length, 'question')} in the notebook</span></div><div class="rec-card panel" style="--hue:var(--ch0)"><span class="kicker">Resolved</span><b>${all.length - open.length}</b><span>put right since</span><div class="meter"><i style="--v:${pct(all.length - open.length, all.length) || 0}%"></i></div></div>${tt && TOPIC[tt[0]] ? `<a class="rec-card panel" href="#${tt[0]}" style="${hue(TOPIC[tt[0]])}"><span class="kicker">Most mistakes</span><b>Topic ${TOPIC[tt[0]].n}</b><span>${esc(TOPIC[tt[0]].name)}: ${tt[1]} to review</span></a>` : ''}${rr ? `<div class="rec-card panel" style="--hue:var(--ch5)"><span class="kicker">Most common reason</span><b class="bt-small-b">${esc(rr[0])}</b><span>${plural(rr[1], 'question')}</span></div>` : ''}`;
    };
    const lastAns = (m, q) => { const r = PR()[q.id]; if (r && r.answer) return r.answer; const S = L(), a = (S.attempts || []).filter(x => x.submitted && x.responses && x.responses[q.id] != null).sort((x, y) => y.submitted - x.submitted)[0]; if (!a) return ''; const v = a.responses[q.id]; return q.type === 'mcq' ? ((q.options || []).find(o => o.id === v) || {}).text || '' : String(v); };
    const right = q => q.type === 'mcq' ? ((q.options || []).find(o => o.id === q.correct) || {}).text : q.type === 'numeric' ? String(q.correct) : null;
    const itemHtml = ({ m, q }) => {
      const t = TOPIC[q.topicId], S = L(), srcs = (m.history || []).filter(Boolean).map(id => (S.attempts || []).find(a => a.id === id)).filter(Boolean), la = lastAns(m, q), n = Math.max(1, (m.history || []).filter(Boolean).length);
      const rev = q.practicalId ? `<a class="chip" href="${R('practicals', q.practicalId)}">The investigation</a>` : BY[q.lessonId] ? `<a class="chip" href="#${q.lessonId}">Revise ${esc(lessonName(BY[q.lessonId]))}</a>` : t ? `<a class="chip" href="#${t.id}">Topic ${t.n}</a>` : '';
      return `<article class="panel bt-mis${m.resolved ? ' is-done' : ''}" data-mid="${esc(m.id)}" style="${hue(t)}">
        <div class="bt-mis-top"><span class="kicker">${tLabel(t)}</span>${q.practicalId ? '<span class="code-chip">Practical</span>' : ''}${extChip(q)}<span class="bt-state${m.resolved ? ' ok' : ''}">${m.resolved ? `${TICK} Resolved` : 'To review'}</span></div>
        <h3>${esc(q.stem)}</h3>
        <p class="hm-note">${plural(q.max, 'mark')} · last wrong ${fmtDate(m.last)}${srcs.length ? ` · in ${srcs.slice(0, 2).map(a => `<a href="${R('exams', 'r-' + a.id)}">${esc(attemptName(a))}</a>`).join(', ')}` : ''}${n > 1 ? ` · ${n} times` : ''}</p>
        ${la || right(q) ? `<details class="bt-mis-ans"><summary>Your answer and the right one</summary>${la ? `<p><b>You wrote:</b> ${esc(la)}</p>` : ''}${right(q) ? `<p><b>Answer:</b> ${esc(right(q))}</p>` : q.rubric ? `<p><b>The mark scheme looks for:</b></p><ul>${q.rubric.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${q.explanation ? `<p class="hm-note">${esc(q.explanation)}</p>` : ''}</details>` : ''}
        <div class="bt-mis-grid"><div class="bt-field"><label class="bt-flabel" for="mr-${esc(m.id)}">Why did it go wrong?</label><select class="pr-select" id="mr-${esc(m.id)}" data-reason><option value="">Choose a reason</option>${REASONS.map(r => `<option${m.reason === r ? ' selected' : ''}>${r}</option>`).join('')}</select></div><div class="bt-field"><label class="bt-flabel" for="mn-${esc(m.id)}">What will you do differently?</label><textarea class="bt-ta" id="mn-${esc(m.id)}" rows="2" data-note placeholder="For example: learn the definition word for word.">${esc(m.note || '')}</textarea></div></div>
        <div class="hm-row"><button type="button" class="btn small" data-retry aria-expanded="false">Retry it</button><button type="button" class="chip" data-resolve>${m.resolved ? 'Reopen' : 'Mark resolved'}</button>${rev}<span class="hm-note" data-saved aria-live="polite"></span></div>
        <div class="bt-retry" data-retrybox hidden></div></article>`;
    };
    const draw = () => {
      lsSet('bio.mis.filter', f); const all = entries(), rows = shown(all); sums(all);
      $('#misN', root).textContent = plural(rows.length, 'question');
      $('#misTest', root).disabled = !rows.length; $('.bt-misact', root).hidden = !all.length;
      list.innerHTML = rows.length ? rows.map(itemHtml).join('') : `<div class="panel bt-empty"><h2>${all.length ? 'Nothing matches.' : 'No mistakes yet.'}</h2><p>${all.length ? 'Change the filters to see more.' : 'Questions you get wrong in lessons, <a href="#practice">practice</a> and <a href="#exams">mocks</a> collect here, ready to retry.'}</p></div>`;
    };
    const setM = (id, fn) => { const S = L(), m = S.mistakes[id]; if (!m) return null; fn(m); save(S); return m; };
    const resolveUI = (card, on) => { card.classList.toggle('is-done', on); const s = $('.bt-state', card); s.classList.toggle('ok', on); s.innerHTML = on ? `${TICK} Resolved` : 'To review'; $('[data-resolve]', card).textContent = on ? 'Reopen' : 'Mark resolved'; };
    ctx.wirePractice(list, id => find(id));
    list.addEventListener('click', e => {
      const card = e.target.closest('[data-mid]'); if (!card) return; const id = card.dataset.mid, q = find(id);
      if (e.target.closest('[data-retry]')) { const box = $('[data-retrybox]', card), b = e.target.closest('[data-retry]'); if (!box.hidden) { box.hidden = true; box.innerHTML = ''; b.setAttribute('aria-expanded', 'false'); b.textContent = 'Retry it'; return; } box.hidden = false; box.innerHTML = ctx.qHtml(q); const ta = $('textarea', box); if (ta) ta.value = ''; b.setAttribute('aria-expanded', 'true'); b.textContent = 'Close'; const f0 = $('button[data-bo], textarea, input', box); if (f0) f0.focus(); return; }
      if (e.target.closest('[data-resolve]')) { const m = setM(id, x => { x.resolved = !x.resolved; x.resolvedAt = x.resolved ? Date.now() : undefined; }); if (m) { resolveUI(card, m.resolved); sums(entries()); } return; }
      // the site's practice wiring has just marked a retry; a full-marks answer resolves the mistake
      let full = null;
      const o = e.target.closest('[data-bo]'); if (o && q) full = o.dataset.bo === q.correct;
      if (e.target.closest('[data-bcheck]') && q) { const v = Number(($('[data-bn]', card) || {}).value); full = Number.isFinite(v) && Math.abs(v - q.correct) <= (q.tolerance || 0); }
      if (e.target.closest('[data-bsave]') && q) full = Math.min(q.max, $$('[data-rp]:checked', card).length) >= q.max;
      if (full == null) return;
      const m = setM(id, x => { if (full) { x.resolved = true; x.resolvedAt = Date.now(); } else { x.resolved = false; x.last = Date.now(); } });
      if (m) { resolveUI(card, m.resolved); $('[data-saved]', card).textContent = full ? 'Full marks: marked resolved.' : 'Not yet. It stays in the notebook.'; sums(entries()); }
    });
    let nt = 0;
    list.addEventListener('input', e => { if (!e.target.matches('[data-note]')) return; const card = e.target.closest('[data-mid]'), v = e.target.value; clearTimeout(nt); nt = setTimeout(() => { setM(card.dataset.mid, x => { x.note = v; }); $('[data-saved]', card).textContent = 'Note saved.'; }, 400); });
    list.addEventListener('change', e => { if (!e.target.matches('[data-reason]')) return; const card = e.target.closest('[data-mid]'); setM(card.dataset.mid, x => { x.reason = e.target.value; }); $('[data-saved]', card).textContent = 'Reason saved.'; sums(entries()); });
    $('#misQ', root).addEventListener('input', e => { f.q = e.target.value.trim().toLowerCase(); draw(); });
    $('#misS', root).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; f.status = b.dataset.v; $$('#misS button', root).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); });
    [['#misT', 'topic'], ['#misK', 'kind'], ['#misR', 'reason']].forEach(([s, k]) => $(s, root).addEventListener('change', e => { f[k] = e.target.value; draw(); }));
    $('#misTest', root).addEventListener('click', () => { const rows = shown(entries()).slice(0, 40); if (!rows.length) return; if (!startAttempt(rows.map(x => x.q), { mode: 'retry', title: `Mistakes retest · ${plural(rows.length, 'question')}`, minutes: 0 })) $('#misMsg', root).textContent = 'Your browser would not save the retest.'; });
    draw();
    return () => clearTimeout(nt);
  }

  /* =====================================================================================================
     PROGRESS
     ===================================================================================================== */
  function progress() {
    setTitle('Progress'); const S = L(), T = topicStats(S), act = activity(S), all = Object.values(T), done = finished(S);
    const Ls = all.reduce((a, x) => a + x.lessons, 0), Rd = all.reduce((a, x) => a + x.read, 0), got = all.reduce((a, x) => a + x.got, 0), mx = all.reduce((a, x) => a + x.max, 0), nq = all.reduce((a, x) => a + x.answered, 0);
    const cl = cardsList(), now = Date.now(); let cm = 0, clrn = 0, cdue = 0; cl.forEach(c => { const r = S.reviews[c.id], s = cardStatus(r); if (s === 'mastered') cm++; else if (s === 'learning') clrn++; if (r && r.due <= now) cdue++; });
    const scored = done.map(a => scoreOf(a)).filter(s => s.p != null), avg = scored.length ? Math.round(scored.reduce((a, s) => a + s.p, 0) / scored.length) : null;
    const open = Object.values(S.mistakes || {}).filter(m => m && !m.resolved).length;
    const tried = all.filter(x => x.acc != null).sort((a, b) => a.acc - b.acc), weakest = tried.slice(0, 5), unstarted = all.filter(x => !x.read && !x.answered);
    const dgs = DG(), dgFull = dgs.filter(d => ((S.diagrams || {})[d.key] || {}).best === 100).length, prDone = investigations.filter(m => ((S.practical || {}).done || {})[m.id]).length;
    const today = dayKey(now), cells = Array.from({ length: 56 }, (_, i) => addDays(today, i - 55)), active = cells.filter(k => act.days.has(k)).length;
    const chartList = done.slice().reverse().filter(a => scoreOf(a).p != null).slice(-12);
    const chart = () => {
      if (chartList.length < 2) return '';
      const W = 640, H = 200, l = 34, b = 26, top = 12, slot = (W - l - 6) / chartList.length, bw = Math.min(34, slot - 10), y = v => top + (H - top - b) * (1 - v / 100);
      return `<figure class="bt-chart"><figcaption class="hm-note">Your last ${chartList.length} mocks, percentage of marks</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of your last ${chartList.length} mock scores. The table below lists them.">${[0, 50, 100].map(v => `<path d="M${l} ${y(v)}H${W - 4}" class="bt-grid"/><text x="${l - 6}" y="${y(v) + 4}" text-anchor="end" class="bt-axis">${v}%</text>`).join('')}${chartList.map((a, i) => { const s = scoreOf(a), x = l + slot * i + (slot - bw) / 2, yy = y(s.p), h = Math.max(2, y(0) - yy); return `<g class="bt-bar"><rect x="${x}" y="${yy}" width="${bw}" height="${h}" rx="4"/><rect x="${l + slot * i}" y="${top}" width="${slot}" height="${H - top - b}" fill="transparent"><title>${esc(attemptName(a))}, ${fmtDate(a.submitted)}: ${s.p}%</title></rect><text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" class="bt-axis">${new Date(a.submitted).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</text></g>`; }).join('')}</svg></figure>`;
    };
    paint('progress', [['', 'Progress']], `${head('What you have done on this device', 'Progress', 'Lessons, practice, flashcards and mocks in one place, and the topics that need you most.')}
      <div class="rec-grid">
        <div class="rec-card panel" style="--hue:var(--ch0)"><span class="kicker">Lessons read</span><b>${Rd} / ${Ls}</b><span>${pct(Rd, Ls) || 0}% of your ${S.prefs.tier === 'extended' ? 'Extended' : 'Core'} course</span><div class="meter"><i style="--v:${pct(Rd, Ls) || 0}%"></i></div></div>
        <a class="rec-card panel" href="#practice" style="--hue:var(--ch1)"><span class="kicker">Practice accuracy</span><b>${pct(got, mx) == null ? '–' : pct(got, mx) + '%'}</b><span>${got} of ${plural(mx, 'mark')} on ${plural(nq, 'question')}</span></a>
        <a class="rec-card panel" href="#flashcards" style="--hue:var(--ch3)"><span class="kicker">Flashcards</span><b>${cm} / ${cl.length}</b><span>mastered · ${clrn} learning · ${cdue} due</span><div class="meter"><i style="--v:${pct(cm, cl.length) || 0}%"></i></div></a>
        <a class="rec-card panel" href="#exams" style="--hue:var(--ch5)"><span class="kicker">Mocks</span><b>${done.length}</b><span>${avg == null ? 'none marked yet' : `average ${avg}% · best ${Math.max(...scored.map(s => s.p))}%`}</span></a>
        <a class="rec-card panel" href="#mistakes" style="--hue:var(--ch2)"><span class="kicker">Mistakes</span><b>${open}</b><span>to review</span></a>
        <div class="rec-card panel" style="--hue:var(--ch4)"><span class="kicker">Streak</span><b>${plural(act.streak, 'day')}</b><span>${act.last ? 'Last studied ' + fmtDate(act.last) : 'Nothing yet: start with a lesson'}</span></div>
      </div>
      <section class="block"><h2>The last eight weeks</h2><p class="sub">You studied on ${active} of the last 56 days.</p><div class="bt-heat" aria-hidden="true">${cells.map(k => `<span class="${act.days.has(k) ? 'on' : ''}${k === today ? ' today' : ''}" title="${fmtDay(k)}${act.days.has(k) ? ': studied' : ''}"></span>`).join('')}</div></section>
      <section class="block"><h2>Topics to work on</h2>${weakest.length ? `<p class="sub">Your lowest practice scores, with at least three marks answered.</p><div class="bt-weak">${weakest.map(x => `<div class="panel bt-wcard" style="${hue(x.t)}"><span class="kicker">Topic ${x.t.n}</span><b>${esc(x.t.name)}</b><span>${Math.round(x.acc * 100)}% on ${plural(x.max, 'mark')} · ${x.read} of ${x.lessons} lessons read${x.open ? ` · ${x.open} mistakes` : ''}</span><div class="meter"><i style="--v:${Math.round(x.acc * 100)}%"></i></div><div class="hm-row"><a class="chip" href="#${x.t.id}">Revise</a><a class="chip" href="#practice" data-prtopic="${x.t.id}">Practise</a><a class="chip" href="#flashcards" data-fctopic="${x.t.id}">Flashcards</a></div></div>`).join('')}</div>` : '<p class="sub">Answer some <a href="#practice">practice questions</a> and your weakest topics will show here.</p>'}
        ${unstarted.length ? `<p class="hm-note">Not started yet: ${unstarted.map(x => `<a href="#${x.t.id}">Topic ${x.t.n}</a>`).join(', ')}.</p>` : ''}</section>
      <section class="block"><h2>Every topic</h2><div class="bt-scroll"><table class="bt-table bt-ptable"><thead><tr><th scope="col">Topic</th><th scope="col">Lessons read</th><th scope="col">Practice</th><th scope="col">Flashcards mastered</th><th scope="col">Mistakes</th></tr></thead><tbody>${all.map(x => `<tr style="${hue(x.t)}"><th scope="row"><a href="#${x.t.id}"><b>${x.t.n}</b> ${esc(x.t.name)}</a></th><td><div class="bt-cell"><div class="meter"><i style="--v:${Math.round(x.readFrac * 100)}%"></i></div><span>${x.read} / ${x.lessons}</span></div></td><td>${x.max ? `${pct(x.got, x.max)}% <small>of ${x.max}</small>` : '–'}</td><td>${x.cards ? `${x.mastered} / ${x.cards}${x.due ? ` <small>${x.due} due</small>` : ''}` : '–'}</td><td>${x.open ? `<a href="#mistakes">${x.open}</a>` : '–'}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="block"><h2>Mock history</h2>${chart()}${historyHtml(done)}</section>
      <section class="block"><h2>Practicals and diagrams</h2><div class="rec-grid"><a class="rec-card panel" href="#practicals" style="--hue:var(--ch3)"><span class="kicker">Practicals reviewed</span><b>${prDone} / ${investigations.length}</b><div class="meter"><i style="--v:${pct(prDone, investigations.length) || 0}%"></i></div></a><a class="rec-card panel" href="#diagrams" style="--hue:var(--ch4)"><span class="kicker">Diagrams labelled perfectly</span><b>${dgFull} / ${dgs.length}</b><div class="meter"><i style="--v:${pct(dgFull, dgs.length) || 0}%"></i></div></a><a class="rec-card panel" href="#planner" style="--hue:var(--ch1)"><span class="kicker">Study plan</span><b>${(S.tasks || []).filter(t => t.done).length} / ${(S.tasks || []).length}</b><span>tasks done</span></a></div></section>`);
  }

  /* =====================================================================================================
     PLANNER
     ===================================================================================================== */
  function makePlan(S) {
    const today = dayKey(Date.now()), end = isDay(S.prefs.date) ? S.prefs.date : addDays(today, 42);
    if (end <= today) return { error: 'Your exam date is today or already past. Choose a later date.' };
    const study = new Set(Array.isArray(S.prefs.days) && S.prefs.days.length ? S.prefs.days : [0, 1, 2, 3, 4, 5, 6]);
    const dates = []; for (let k = today; k < end && dates.length < 800; k = addDays(k, 1)) if (study.has(new Date(parseDay(k)).getDay())) dates.push(k);
    if (!dates.length) return { error: 'There are no study days before the exam. Choose more days of the week.' };
    const MAXD = 56, capped = dates.length > MAXD, use = dates.slice(0, MAXD);
    const T = topicStats(S), budget = Math.max(5, Math.min(180, Number(S.prefs.minutes) || 25));
    const w = {}, used = {}, unread = {}, step = {}, alt = {}, dgs = {};
    topics.forEach(t => { w[t.id] = 0.4 + T[t.id].weak * 2; used[t.id] = 0; step[t.id] = 0; alt[t.id] = 0; unread[t.id] = lessonsOf(t).filter(l => !S.read[l.id]); });
    DG().forEach(d => (dgs[d.topicId] = dgs[d.topicId] || []).push(d));
    const route = routePapers(S), examDays = capped ? 0 : Math.min(14, Math.floor(use.length / 4)), open = Object.values(S.mistakes || {}).filter(m => m && !m.resolved).length;
    const tasks = []; let mi = 0;
    use.forEach((date, di) => {
      let left = budget; const add = o => { const m = Math.max(5, Math.min(o.minutes, left)); tasks.push({ id: uid(), date, done: false, auto: true, ...o, minutes: m }); left -= m; };
      const late = di >= use.length - examDays;
      if (late && (use.length - di) % 2 === 1) { const n = route[mi++ % route.length], p = paperOf(n); if (p) add({ kind: 'mock', title: `Paper ${n} mini mock: ${p.title}`, minutes: Math.round(p.min * (PK(n) === 'mcq' ? 10 : 20) / p.marks), href: R('exams', n) }); }
      if (open && di % 7 === 6 && left >= 5) add({ kind: 'mistakes', title: `Retry your mistakes (${open} to review)`, minutes: 10, href: '#mistakes' });
      let guard = 0;
      while (left >= 5 && guard++ < 6) {
        const t = topics.slice().sort((a, b) => w[b.id] / (1 + used[b.id]) - w[a.id] / (1 + used[a.id]))[0]; used[t.id]++; const s = ++step[t.id];
        let o;
        if (unread[t.id].length && !late && s % 2 === 1) { const l = unread[t.id].shift(); o = { kind: 'lesson', topicId: t.id, title: `Read ${ctx.num(l)} ${l.title}`, minutes: (l.minutes || 5) + 5, href: '#' + l.id }; }
        else { const opts = ['practice', 'cards', ...(dgs[t.id] ? ['diagram'] : [])], j = alt[t.id]++, kind = opts[j % opts.length];
          if (kind === 'practice') o = { kind, topicId: t.id, title: `Practise Topic ${t.n}: ${t.name}`, minutes: 15, href: '#practice' };
          else if (kind === 'cards') o = { kind, topicId: t.id, title: `Flashcards: Topic ${t.n} ${t.name}`, minutes: 10, href: '#flashcards' };
          else { const d = dgs[t.id][Math.floor(j / opts.length) % dgs[t.id].length]; o = { kind, topicId: t.id, title: `Label the diagram: ${d.name}`, minutes: 10, href: R('diagrams', d.key) }; } }
        add(o);
      }
    });
    return { tasks, capped, days: use.length, end };
  }
  function planner() {
    setTitle('Study planner'); let S = L(); const today = dayKey(Date.now());
    // tasks from the Biology workspace had no id or date; give them an id so they can be ticked here
    let fixed = false; (S.tasks || []).forEach(t => { if (!t.id) { t.id = uid(); fixed = true; } }); if (fixed) save(S);
    const days = Array.isArray(S.prefs.days) && S.prefs.days.length ? S.prefs.days : [0, 1, 2, 3, 4, 5, 6];
    const root = paint('planner', [['', 'Study planner']], `${head('Plan up to the exam', 'Study planner', `Set your exam date and how long you can study each day. The plan spreads the ${topics.length} topics over the days you have, and gives more time to the topics you find hardest: low practice scores, unread lessons and open mistakes.`)}
      <section class="panel bt-build" aria-labelledby="plH"><h2 id="plH">Your plan settings</h2>
        <div class="bt-fields">
          <div class="bt-field"><label class="bt-flabel" for="plDate">Exam date</label><input type="date" id="plDate" class="pr-select" value="${esc(S.prefs.date || '')}" min="${today}"></div>
          <div class="bt-field"><label class="bt-flabel" for="plMin">Minutes a day</label><input type="number" id="plMin" class="pr-select" min="5" max="180" step="5" value="${esc(S.prefs.minutes || 25)}"></div>
          <div class="bt-field"><span class="bt-flabel" id="plDaysL">Study days</span><div class="seg" role="group" aria-labelledby="plDaysL" id="plDays">${WEEKDAYS.map(([d, n]) => `<button type="button" data-d="${d}" class="${days.includes(d) ? 'is-on' : ''}" aria-pressed="${days.includes(d)}">${n}</button>`).join('')}</div></div>
        </div>
        <div class="hm-row"><button type="button" class="btn small" id="plMake">Make my plan ${ARROW}</button><span class="hm-note" id="plMsg" role="status" aria-live="polite"></span></div>
      </section>
      <div id="plBody"></div>`);
    const body = $('#plBody', root);
    const taskRow = t => `<li class="bt-task${t.done ? ' is-done' : ''}" data-tid="${esc(t.id)}"><label><input type="checkbox" data-task${t.done ? ' checked' : ''}><span>${esc(t.title)}</span></label><span class="bt-min">${Number(t.minutes) ? Number(t.minutes) + ' min' : ''}</span>${t.href ? `<a class="chip" href="${esc(t.href)}"${t.kind === 'practice' && t.topicId ? ` data-prtopic="${esc(t.topicId)}"` : ''}${t.kind === 'cards' && t.topicId ? ` data-fctopic="${esc(t.topicId)}"` : ''}>Open</a>` : ''}${!t.auto ? `<button type="button" class="chip" data-del aria-label="Remove ${esc(t.title)}">Remove</button>` : ''}</li>`;
    const draw = () => {
      S = L(); const T = S.tasks || [], dated = T.filter(t => isDay(t.date)), undated = T.filter(t => !isDay(t.date));
      const todays = dated.filter(t => t.date === today), missed = dated.filter(t => t.date < today && !t.done), future = dated.filter(t => t.date > today).sort((a, b) => a.date < b.date ? -1 : 1);
      const dleft = isDay(S.prefs.date) ? Math.round((parseDay(S.prefs.date) - parseDay(today)) / 86400000) : null;
      const doneN = T.filter(t => t.done).length, stats = topicStats(S), focus = Object.values(stats).sort((a, b) => b.weak - a.weak).slice(0, 4);
      const byDay = {}; future.forEach(t => (byDay[t.date] = byDay[t.date] || []).push(t));
      const dayKeys = Object.keys(byDay).sort(), weeks = []; dayKeys.forEach(k => { const wk = Math.floor((parseDay(k) - parseDay(today)) / (7 * 86400000)); (weeks[wk] = weeks[wk] || []).push(k); });
      body.innerHTML = `<div class="rec-grid">
          <div class="rec-card panel" style="--hue:var(--ch2)"><span class="kicker">Exam</span><b>${dleft == null ? 'No date' : dleft <= 0 ? 'Today' : plural(dleft, 'day')}</b><span>${dleft == null ? 'Set your exam date above' : fmtDate(parseDay(S.prefs.date))}</span></div>
          <div class="rec-card panel" style="--hue:var(--ch0)"><span class="kicker">Plan done</span><b>${doneN} / ${T.length}</b><span>${T.length ? plural(T.length, 'task') + ' in the plan' : 'No plan yet'}</span><div class="meter"><i style="--v:${pct(doneN, T.length) || 0}%"></i></div></div>
          <div class="rec-card panel" style="--hue:var(--ch3)"><span class="kicker">Today</span><b>${todays.reduce((a, t) => a + (t.minutes || 0), 0)} min</b><span>${todays.filter(t => t.done).length} of ${plural(todays.length, 'task')} done</span></div>
        </div>
        ${T.length ? '' : `<div class="panel bt-empty"><h2>No plan yet.</h2><p>Choose your exam date and daily minutes, then make your plan. Without a date you get a six-week plan.</p></div>`}
        <section class="block"><h2>Today · ${fmtDay(today)}</h2>${todays.length ? `<ul class="bt-tasks">${todays.map(taskRow).join('')}</ul>` : '<p class="sub">Nothing planned for today.</p>'}
          <form class="bt-add" id="plAdd"><label class="sr" for="plAddT">Add your own task for today</label><input id="plAddT" class="pr-select" placeholder="Add your own task for today" maxlength="120" autocomplete="off"><label class="sr" for="plAddM">Minutes</label><input id="plAddM" class="pr-select" type="number" min="5" max="180" step="5" value="15" aria-label="Minutes"><button type="submit" class="btn small ghost">Add</button></form></section>
        ${missed.length ? `<section class="block"><h2>Missed</h2><p class="sub">${plural(missed.length, 'task')} from earlier days not ticked off.</p><div class="hm-row"><button type="button" class="btn small" data-movemissed>Move them to today</button><button type="button" class="chip" data-rebuild>Rebuild the plan from today</button></div><ul class="bt-tasks">${missed.map(t => taskRow(t).replace('<label>', `<label><small class="bt-tdate">${esc(new Date(parseDay(t.date)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }))}</small>`)).join('')}</ul></section>` : ''}
        ${dayKeys.length ? `<section class="block"><h2>Coming up</h2>${weeks.map((ks, wi) => ks ? `<details class="panel bt-week"${wi === 0 ? ' open' : ''}><summary><b>${wi === 0 ? 'This week' : wi === 1 ? 'Next week' : 'Week ' + (wi + 1)}</b><span>${plural(ks.reduce((a, k) => a + byDay[k].length, 0), 'task')} · ${ks.reduce((a, k) => a + byDay[k].filter(t => t.done).length, 0)} done</span></summary>${ks.map(k => `<div class="bt-day"><h3>${fmtDay(k)}</h3><ul class="bt-tasks">${byDay[k].map(taskRow).join('')}</ul></div>`).join('')}</details>` : '').join('')}</section>` : ''}
        ${undated.length ? `<section class="block"><h2>Other tasks</h2><ul class="bt-tasks">${undated.map(taskRow).join('')}</ul></section>` : ''}
        <section class="block"><h2>Where the time goes</h2><p class="sub">The plan gives most time to these topics.</p><ul class="bt-bars">${focus.map(x => `<li style="${hue(x.t)}"><a href="#${x.t.id}">${tLabel(x.t)}</a><div class="meter" role="img" aria-label="Priority ${Math.round(x.weak * 100)} out of 100"><i style="--v:${Math.round(x.weak * 100)}%"></i></div><span>${x.acc == null ? 'no practice yet' : Math.round(x.acc * 100) + '% practice'} · ${x.read}/${x.lessons} read${x.open ? ` · ${x.open} mistakes` : ''}</span></li>`).join('')}</ul></section>`;
    };
    const msg = t => { $('#plMsg', root).textContent = t; };
    const savePrefs = () => { const S2 = L(), d = $('#plDate', root).value, m = Number($('#plMin', root).value); S2.prefs.date = isDay(d) ? d : ''; S2.prefs.minutes = Math.max(5, Math.min(180, Number.isFinite(m) && m > 0 ? Math.round(m) : 25)); S2.prefs.days = $$('#plDays button', root).filter(b => b.classList.contains('is-on')).map(b => +b.dataset.d); save(S2); return S2; };
    const build = () => { const S2 = savePrefs(), plan = makePlan(S2); if (plan.error) { msg(plan.error); return; } S2.tasks = [...(S2.tasks || []).filter(t => t.done || !t.auto), ...plan.tasks]; if (!save(S2)) { msg('Your browser would not save the plan.'); return; } msg(`Planned ${plural(plan.days, 'study day')}${plan.capped ? ' (the next eight weeks; make the plan again later to go further)' : isDay(S2.prefs.date) ? ' up to your exam' : ' (six weeks: set your exam date for a full plan)'}.`); draw(); };
    root.addEventListener('click', e => {
      const d = e.target.closest('#plDays button'); if (d) { const on = !d.classList.contains('is-on'); if (!on && $$('#plDays .is-on', root).length === 1) { msg('Keep at least one study day.'); return; } d.classList.toggle('is-on', on); d.setAttribute('aria-pressed', on); savePrefs(); return; }
      if (e.target.closest('#plMake') || e.target.closest('[data-rebuild]')) { build(); return; }
      if (e.target.closest('[data-movemissed]')) { const S2 = L(); (S2.tasks || []).forEach(t => { if (isDay(t.date) && t.date < today && !t.done) t.date = today; }); save(S2); draw(); return; }
      const del = e.target.closest('[data-del]'); if (del) { const id = del.closest('[data-tid]').dataset.tid, S2 = L(); S2.tasks = S2.tasks.filter(t => t.id !== id); save(S2); draw(); }
    });
    root.addEventListener('change', e => {
      if (e.target.matches('[data-task]')) { const li = e.target.closest('[data-tid]'), S2 = L(), t = (S2.tasks || []).find(x => x.id === li.dataset.tid); if (!t) return; t.done = e.target.checked; t.doneAt = t.done ? Date.now() : undefined; save(S2); li.classList.toggle('is-done', t.done); if (t.done) points(2, 'Study task done', 'task:' + t.id); return; }
      if (e.target.matches('#plDate, #plMin')) { savePrefs(); msg('Saved. Make the plan again to use the new settings.'); }
    });
    root.addEventListener('submit', e => { if (!e.target.matches('#plAdd')) return; e.preventDefault(); const title = $('#plAddT', root).value.trim(), m = Math.max(5, Math.min(180, Number($('#plAddM', root).value) || 15)); if (!title) { $('#plAddT', root).focus(); return; } const S2 = L(); S2.tasks = [...(S2.tasks || []), { id: uid(), date: today, title, minutes: m, done: false, auto: false, kind: 'own' }]; save(S2); draw(); const f = $('#plAddT', root); if (f) f.focus(); });
    draw();
  }

  /* =====================================================================================================
     SYLLABUS COVERAGE
     ===================================================================================================== */
  let SYL = null;
  async function syllabusData() {
    if (SYL) return SYL; let obj = Array.isArray(ctx.syllabus) && ctx.syllabus.length ? ctx.syllabus : null, sub = ctx.subtopics || null;
    if (!obj || !sub) { try { const r = await fetch(new URL('./extra/syllabus.json', import.meta.url)); if (r.ok) { const d = await r.json(); obj = obj || d.objectives; sub = sub || d.subtopics; } } catch (e) { } }
    SYL = { obj: Array.isArray(obj) ? obj : [], sub: sub || {} }; return SYL;
  }
  const covOf = id => { try { return ((ctx.coverage && ctx.coverage(id)) || []).filter(x => BY[x]); } catch (e) { return []; } };
  // "(a) … (b) …" inside an objective becomes a list
  function objText(text) { const parts = String(text).split(/\s\(([a-z])\)\s/); if (parts.length < 5) return `<p>${esc(text)}</p>`; const out = [`<p>${esc(parts[0])}</p><ol type="a" class="bt-oparts">`]; for (let i = 1; i < parts.length; i += 2) out.push(`<li>${esc(parts[i + 1] || '')}</li>`); return out.join('') + '</ol>'; }
  function coverage() {
    setTitle('Syllabus coverage'); let alive = true;
    const root = paint('coverage', [['', 'Syllabus coverage']], `${head('Cambridge IGCSE Biology 0610 · 2026–2028', 'Syllabus coverage', 'Every learning objective in the syllabus, topic by topic, with the lessons that teach it. Read those lessons and the objective is ticked off.')}<p class="def-wait" id="covWait">Loading the syllabus…</p><div id="covBody"></div>`);
    syllabusData().then(({ obj, sub }) => {
      if (!alive) return;
      const wait = $('#covWait', root); if (wait) wait.remove();
      if (!obj.length) { $('#covBody', root).innerHTML = '<div class="panel bt-empty"><h2>The syllabus list did not load.</h2><p>Check your connection and open this page again.</p></div>'; return; }
      const S = L(), read = id => !!S.read[id];
      const rows = obj.filter(o => o && o.id).map(o => { const [tn, sn] = String(o.id).split('.'), t = topics.find(x => String(x.n) === tn), ls = covOf(o.id), r = ls.filter(read).length; return { o, t, sub: tn + '.' + sn, ls, state: !ls.length ? 'gap' : r === ls.length ? 'read' : r ? 'part' : 'todo' }; }).filter(x => x.t);
      const f = { q: '', tier: ext() ? '' : 'core', st: '' };
      const lessonLink = id => { const l = BY[id]; return `<a href="#${id}" class="bt-ol${read(id) ? ' is-read' : ''}">${read(id) ? `<span class="tick is-done" aria-hidden="true">${TICK}</span>` : ''}${esc(lessonName(l))}${l.tier === 'supplement' ? ' <span class="code-chip ext">Ext</span>' : ''}${read(id) ? '<span class="sr"> (read)</span>' : ''}</a>`; };
      const stateLabel = { read: 'Read', part: 'Partly read', todo: 'Not read yet', gap: 'No lesson yet' };
      $('#covBody', root).innerHTML = `
        <div class="rec-grid" id="covSum"></div>
        <div class="filterbar bt-covf"><input type="search" id="covQ" placeholder="Search the objectives" aria-label="Search the objectives" autocomplete="off">
          <span class="seg" role="group" aria-label="Tier" id="covTier">${[['', 'Core and Supplement'], ['core', 'Core'], ['supplement', 'Supplement']].map(([v, n]) => `<button type="button" data-v="${v}" class="${f.tier === v ? 'is-on' : ''}" aria-pressed="${f.tier === v}">${n}</button>`).join('')}</span>
          <select id="covSt" class="pr-select" aria-label="Show"><option value="">Every objective</option><option value="todo">Not read yet</option><option value="read">Read</option><option value="gap">No lesson yet</option></select>
          <span class="hm-note" id="covN" aria-live="polite"></span></div>
        <div class="hm-row bt-covact"><button type="button" class="chip" data-openall>Open every topic</button><button type="button" class="chip" data-closeall>Close every topic</button><button type="button" class="chip" data-print>Print the checklist</button></div>
        <nav class="bt-covjump" aria-label="Topics" id="covJump"></nav>
        <div id="covTopics">${topics.map(t => { const rs = rows.filter(x => x.t === t), subs = [...new Set(rs.map(x => x.sub))]; return `<details class="cov panel bt-cov" id="cov-${t.id}" data-topic="${t.id}" style="${hue(t)}"><summary>${topicPlate(t)}<span class="bt-covh"><span class="kicker">Topic ${t.n}</span><b>${esc(t.name)}</b></span><span class="bt-covc" data-count></span><div class="meter"><i data-meter style="--v:0%"></i></div></summary>
          ${subs.map(s => `<section class="bt-sub" data-sub><h3><span>${esc(s)}</span> ${esc(String(sub[s] || '').replace(/\s+continued$/i, ''))}</h3><ul class="bt-objs">${rs.filter(x => x.sub === s).map(x => `<li class="bt-obj is-${x.state}" data-tier="${x.o.tier === 'supplement' ? 'supplement' : 'core'}" data-st="${x.state}" data-q="${esc((x.o.id + ' ' + x.o.text + ' ' + x.ls.map(id => BY[id].title).join(' ')).toLowerCase())}"><div class="bt-ohead"><b class="bt-oid">${esc(x.o.id)}</b>${x.o.tier === 'supplement' ? '<span class="code-chip ext">Supplement</span>' : '<span class="code-chip">Core</span>'}<span class="bt-ostate is-${x.state}">${x.state === 'read' ? `<span class="tick is-done" aria-hidden="true">${TICK}</span>` : ''}${stateLabel[x.state]}</span></div>${objText(x.o.text)}<div class="bt-olinks">${x.ls.length ? `<span class="bt-otaught">Taught in</span>${x.ls.map(lessonLink).join('')}` : '<span class="bt-otaught">Not taught in a lesson yet</span>'}</div></li>`).join('')}</ul></section>`).join('')}<p class="hm-note bt-none" hidden>No objectives here match.</p><div class="hm-row"><a class="chip" href="#${t.id}">Topic ${t.n} lessons ${ARROW}</a><a class="chip" href="#practice" data-prtopic="${t.id}">Practise Topic ${t.n}</a></div></details>`; }).join('')}</div>`;
      const apply = () => {
        let shownN = 0; const inTier = x => !f.tier || (x.o.tier === 'supplement' ? 'supplement' : 'core') === f.tier, tierRows = rows.filter(inTier);
        $$('.bt-obj', root).forEach(li => { const sh = (!f.tier || li.dataset.tier === f.tier) && (!f.st || (f.st === 'todo' ? li.dataset.st === 'todo' || li.dataset.st === 'part' : li.dataset.st === f.st)) && (!f.q || li.dataset.q.includes(f.q)); li.hidden = !sh; if (sh) shownN++; });
        $$('[data-sub]', root).forEach(s => { s.hidden = !$$('.bt-obj', s).some(li => !li.hidden); });
        $$('.bt-cov', root).forEach(d => { const t = TOPIC[d.dataset.topic], rs = tierRows.filter(x => x.t === t), taught = rs.filter(x => x.ls.length).length, rd = rs.filter(x => x.state === 'read').length, any = $$('.bt-obj', d).some(li => !li.hidden); $('[data-count]', d).innerHTML = `<b>${rd} / ${rs.length}</b> read · ${taught} taught`; $('[data-meter]', d).style.setProperty('--v', (pct(rd, rs.length) || 0) + '%'); $('.bt-none', d).hidden = any; d.classList.toggle('is-empty', !rs.length); if ((f.q || f.st) && any) d.open = true; });
        const tot = tierRows.length, taught = tierRows.filter(x => x.ls.length).length, rd = tierRows.filter(x => x.state === 'read').length, core = rows.filter(x => x.o.tier !== 'supplement').length;
        $('#covSum', root).innerHTML = `<div class="rec-card panel" style="--hue:var(--ch0)"><span class="kicker">Objectives</span><b>${tot}</b><span>${f.tier ? (f.tier === 'core' ? 'Core' : 'Supplement') + ' only' : `${core} Core · ${rows.length - core} Supplement`}</span></div><div class="rec-card panel" style="--hue:var(--ch3)"><span class="kicker">Taught</span><b>${pct(taught, tot) || 0}%</b><span>${taught} of ${tot} have a lesson</span><div class="meter"><i style="--v:${pct(taught, tot) || 0}%"></i></div></div><div class="rec-card panel" style="--hue:var(--ch2)"><span class="kicker">You have read</span><b>${pct(rd, tot) || 0}%</b><span>${rd} of ${tot} objectives fully read</span><div class="meter"><i style="--v:${pct(rd, tot) || 0}%"></i></div></div>`;
        $('#covJump', root).innerHTML = topics.map(t => { const rs = tierRows.filter(x => x.t === t), rd2 = rs.filter(x => x.state === 'read').length; return `<a href="#coverage" data-jumpt="${t.id}" class="panel" style="${hue(t)}" aria-label="Topic ${t.n}, ${esc(t.name)}: ${rd2} of ${rs.length} read"><b>${t.n}</b><div class="meter"><i style="--v:${pct(rd2, rs.length) || 0}%"></i></div><small>${rd2}/${rs.length}</small></a>`; }).join('');
        $('#covN', root).textContent = plural(shownN, 'objective');
      };
      root.addEventListener('click', e => {
        const tb = e.target.closest('#covTier button'); if (tb) { f.tier = tb.dataset.v; $$('#covTier button', root).forEach(x => { x.classList.toggle('is-on', x === tb); x.setAttribute('aria-pressed', x === tb); }); apply(); return; }
        const j = e.target.closest('[data-jumpt]'); if (j) { e.preventDefault(); const d = $('#cov-' + j.dataset.jumpt, root); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); $('summary', d).focus({ preventScroll: true }); } return; }
        if (e.target.closest('[data-openall]')) { $$('.bt-cov', root).forEach(d => { d.open = true; }); return; }
        if (e.target.closest('[data-closeall]')) { $$('.bt-cov', root).forEach(d => { d.open = false; }); return; }
        if (e.target.closest('[data-print]')) { $$('.bt-cov', root).forEach(d => { d.open = true; }); setTimeout(() => window.print(), 50); }
      });
      $('#covQ', root).addEventListener('input', e => { f.q = e.target.value.trim().toLowerCase(); apply(); });
      $('#covSt', root).addEventListener('change', e => { f.st = e.target.value; apply(); });
      apply();
    });
    return () => { alive = false; };
  }

  /* =====================================================================================================
     SETTINGS
     ===================================================================================================== */
  function settings() {
    setTitle('Settings'); const S = L(), P = S.prefs;
    const segH = (id, label, opts, cur) => `<div class="seg" role="group" aria-label="${label}" id="${id}">${opts.map(([v, n]) => `<button type="button" data-v="${v}" class="${String(cur) === String(v) ? 'is-on' : ''}" aria-pressed="${String(cur) === String(v)}">${n}</button>`).join('')}</div>`;
    const sizes = () => { const S2 = L(), pr = PR(); return [['Lessons read', Object.keys(S2.read || {}).length], ['Lesson notes', Object.values(S2.notes || {}).filter(v => String(v || '').trim()).length], ['Practice answers', Object.keys(pr).length], ['Flashcards rated', Object.keys(S2.reviews || {}).length], ['Mocks', (S2.attempts || []).length], ['Mistakes', Object.keys(S2.mistakes || {}).length], ['Plan tasks', (S2.tasks || []).length]]; };
    const root = paint('settings', [['', 'Settings']], `${head('Fresh Biology', 'Settings', 'Your course, your exam and your saved progress. Everything is kept in this browser on this device; there is no account.')}
      <section class="panel bt-set" aria-labelledby="stC"><h2 id="stC">Your course</h2>
        <div class="bt-field"><span class="bt-flabel">Course</span>${segH('stTier', 'Course', [['core', 'Core'], ['extended', 'Extended']], P.tier)}<p class="hm-note">Core: Papers 1 and 3, grades C–G. Extended: Papers 2 and 4, grades A*–G, and the Supplement content in every topic.</p></div>
        <div class="bt-field"><span class="bt-flabel">Practical paper</span>${segH('stPaper', 'Practical paper', [[5, 'Paper 5 · Practical Test'], [6, 'Paper 6 · Alternative to Practical']], P.paper)}<p class="hm-note">Your school decides which one you sit. Ask your teacher if you are not sure.</p></div>
        <div class="bt-fields">
          <div class="bt-field"><label class="bt-flabel" for="stYear">Exam year</label><select id="stYear" class="pr-select">${[2026, 2027, 2028].map(y => `<option${+P.year === y ? ' selected' : ''}>${y}</option>`).join('')}</select></div>
          <div class="bt-field"><label class="bt-flabel" for="stDate">Exam date</label><input type="date" id="stDate" class="pr-select" value="${esc(P.date || '')}"></div>
          <div class="bt-field"><label class="bt-flabel" for="stMin">Study minutes a day</label><input type="number" id="stMin" class="pr-select" min="5" max="180" step="5" value="${esc(P.minutes || 25)}"></div>
        </div>
        <p class="hm-note" id="stMsg" role="status" aria-live="polite"></p>
      </section>
      <section class="panel bt-set" aria-labelledby="stD"><h2 id="stD">Your saved progress</h2>
        <dl class="bt-dl" id="stSizes">${sizes().map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <p class="hm-note">Save a copy before clearing your browser, or to move to another device.</p>
        <div class="hm-row"><button type="button" class="btn small" id="stExport">Download my progress</button><label class="btn small ghost bt-file" for="stFile">Load progress from a file</label><input type="file" id="stFile" accept=".json,application/json" class="sr"></div>
        <div id="stImport" class="call key bt-confirm" hidden></div>
        <p class="hm-note" id="stDMsg" role="status" aria-live="polite"></p>
      </section>
      <section class="panel bt-set bt-danger" aria-labelledby="stR"><h2 id="stR">Start again</h2><p class="hm-note">Deletes lessons read, notes, bookmarks, practice answers, flashcard ratings, your own flashcards, mocks, mistakes, practical readings and your plan, on this device. Your course and exam settings stay.</p>
        <div class="hm-row"><button type="button" class="btn small ghost" id="stReset">Reset my progress</button></div>
        <div id="stConfirm" class="call warn bt-confirm" hidden><p><b>Delete all your Biology progress on this device?</b> This cannot be undone. Download a copy first if you might want it back.</p><div class="hm-row"><button type="button" class="btn small" id="stYes">Yes, delete my progress</button><button type="button" class="btn small ghost" id="stNo">Cancel</button></div></div>
        <p class="hm-note" id="stRMsg" role="status" aria-live="polite"></p>
      </section>`);
    const msg = (id, t) => { $(id, root).textContent = t; };
    const setPref = (k, v, rerender) => { const S2 = L(); S2.prefs[k] = v; if (!save(S2)) { msg('#stMsg', 'Could not save. Your browser storage may be full.'); return; } msg('#stMsg', 'Saved.'); if (rerender) dispatchEvent(new HashChangeEvent('hashchange')); };
    const seg = (id, key, conv, rerender) => $('#' + id, root).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#' + id + ' button', root).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); setPref(key, conv(b.dataset.v), rerender); });
    seg('stTier', 'tier', v => v, true); seg('stPaper', 'paper', Number, false);
    $('#stYear', root).addEventListener('change', e => setPref('year', Number(e.target.value)));
    $('#stDate', root).addEventListener('change', e => setPref('date', isDay(e.target.value) ? e.target.value : ''));
    $('#stMin', root).addEventListener('change', e => { const m = Math.max(5, Math.min(180, Math.round(Number(e.target.value)) || 25)); e.target.value = m; setPref('minutes', m); });
    $('#stExport', root).addEventListener('click', () => {
      const S2 = L(), lab = {}; lsKeys('bio.lab.').forEach(k => { lab[k] = lsGet(k, null); });
      const data = { ...S2, _fresh: { app: 'Fresh Biology', exported: new Date().toISOString(), practice: PR(), lab } };
      try { const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })), a = document.createElement('a'); a.href = url; a.download = `fresh-biology-progress-${dayKey(Date.now())}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); msg('#stDMsg', 'Downloaded. Keep the file somewhere safe.'); } catch (e) { msg('#stDMsg', 'The download did not start.'); }
    });
    let pending = null;
    $('#stFile', root).addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0]; e.target.value = ''; if (!file) return;
      try {
        if (file.size > 20 * 1024 * 1024) throw Error('big');
        const d = JSON.parse(await file.text()), extra = d && d._fresh; if (d) delete d._fresh;
        if (!valid(d)) throw Error('invalid');
        cleanImport(d);
        pending = { d, extra };
        const box = $('#stImport', root); box.hidden = false;
        box.innerHTML = `<p><b>Replace your progress with this file?</b> It has ${plural(Object.keys(d.read).length, 'lesson')} read, ${plural(d.attempts.length, 'mock')} and ${plural(Object.keys(d.mistakes).length, 'mistake')}${extra && extra.exported ? `, saved on ${fmtDate(Date.parse(extra.exported))}` : ''}. What is on this device now will be replaced.</p><div class="hm-row"><button type="button" class="btn small" id="stImpYes">Replace my progress</button><button type="button" class="btn small ghost" id="stImpNo">Cancel</button></div>`;
        $('#stImpYes', box).focus();
      } catch (er) { pending = null; msg('#stDMsg', er.message === 'big' ? 'That file is too large to be a Fresh Biology progress file.' : 'That file is not a Fresh Biology progress file.'); }
    });
    root.addEventListener('click', e => {
      if (e.target.closest('#stImpYes') && pending) {
        const { d, extra } = pending; pending = null;
        if (!save(d)) { msg('#stDMsg', 'Could not save. Your browser storage may be full.'); return; }
        if (extra && extra.practice && typeof extra.practice === 'object') {   // only plain numbers and text, so a shared file can never put markup on the page
          const clean = {}; for (const [k, v] of Object.entries(extra.practice)) { if (!/^[\w.-]{1,80}$/.test(k) || !v || typeof v !== 'object') continue; const n = x => (Number.isFinite(+x) ? +x : 0); clean[k] = { score: n(v.score), max: n(v.max), answer: String(v.answer == null ? '' : v.answer).slice(0, 4000), at: n(v.at) }; }
          lsSet('bio.practice', clean);
        }
        if (extra && extra.lab && typeof extra.lab === 'object') Object.entries(extra.lab).forEach(([k, v]) => { if (/^bio\.lab\.[\w-]+$/.test(k)) lsSet(k, v); });
        $('#stImport', root).hidden = true; msg('#stDMsg', 'Progress loaded.'); dispatchEvent(new HashChangeEvent('hashchange')); return;
      }
      if (e.target.closest('#stImpNo')) { pending = null; $('#stImport', root).hidden = true; msg('#stDMsg', 'Nothing changed.'); return; }
      if (e.target.closest('#stReset')) { $('#stConfirm', root).hidden = false; $('#stNo', root).focus(); return; }
      if (e.target.closest('#stNo')) { $('#stConfirm', root).hidden = true; $('#stReset', root).focus(); msg('#stRMsg', 'Nothing deleted.'); return; }
      if (e.target.closest('#stYes')) {
        const keep = L().prefs, fresh = defaults(); fresh.prefs = { ...fresh.prefs, ...keep };
        if (!save(fresh)) { msg('#stRMsg', 'Could not reset. Try again.'); return; }
        try { ['bio.practice', 'bio.pr', 'bio.fcstart', 'bio.mis.filter', 'bio.place', ...lsKeys('bio.lab.')].forEach(k => localStorage.removeItem(k)); } catch (er) { }
        $('#stConfirm', root).hidden = true; $('#stSizes', root).innerHTML = sizes().map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); msg('#stRMsg', 'Your progress has been deleted.');
      }
    });
  }

  /* =====================================================================================================
     PRACTICALS
     ===================================================================================================== */
  const prData = S => { S.practical = S.practical && typeof S.practical === 'object' ? S.practical : {}; ['records', 'bookmarks', 'done'].forEach(k => { if (!S.practical[k] || typeof S.practical[k] !== 'object') S.practical[k] = {}; }); return S.practical; };
  const graphKind = m => m.id === 'variation' ? 'hist' : m.id === 'ecology' ? 'bars' : 'line';
  const table = (heads, rows, cap) => `<div class="bt-scroll"><table class="bt-table">${cap ? `<caption>${cap}</caption>` : ''}<thead><tr>${heads.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function sampleTable(m) {
    if (!m.x) return table([m.xLabel, m.yLabel], qualitative[m.id] || []);
    return table([m.xLabel, 'Repeat 1', 'Repeat 2', 'Repeat 3', 'Mean'], m.x.map((x, i) => { const y = [0, 1, 2].map(t => sampleMeasurement(m, i, t)); return [x, ...y, fmtNum(y.reduce((a, b) => a + b, 0) / 3)]; }), `${esc(m.yLabel)}, three repeats at each value of ${esc(m.xLabel)}`);
  }
  const sentences = s => String(s || '').split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(x => x.trim()).filter(Boolean);
  function practicals(arg) {
    arg = String(arg || '');
    if (arg === 'skills') return prSkills();
    if (arg === 'bank' || arg.startsWith('bank-')) return prBank(arg.slice(5));
    const m = investigations.find(x => x.id === arg);
    return m ? prOne(m) : prLibrary();
  }
  function prLibrary() {
    setTitle('Practicals'); const S = L(), P = prData(S), f = Object.assign({ q: '', t: '', k: '' }, lsGet('bio.prlib', {}));
    const tops = topics.filter(t => investigations.some(m => m.topicId === t.id)), sorted = investigations.slice().sort((a, b) => ((TOPIC[a.topicId] || {}).n || 0) - ((TOPIC[b.topicId] || {}).n || 0));
    const nDone = investigations.filter(m => P.done[m.id]).length;
    const root = paint('practicals', [['', 'Practicals']], `${head('Papers 5 and 6', 'Practicals', `${investigations.length} investigations, each with its aim, apparatus, method, variables, risks, sample data, analysis and exam questions. Those marked Lab also run as interactive practicals in the Biology Lab.`)}
      <div class="call warn"><span class="lbl">Safety</span><p>Paper 5 is done in a school laboratory under supervision. Follow your school’s risk assessment and use only materials your teacher approves. The sample data here are illustrative, not real measurements.</p></div>
      <div class="toolrow bt-prrow"><a class="toolcard panel" href="#lab" style="${tone('cell')}">${plate('lab')}<b>Biology Lab</b><span>${labs().length} interactive investigations: measure, graph and conclude.</span></a><a class="toolcard panel" href="${R('practicals', 'bank')}" style="${tone('gene')}">${plate('paper')}<b>Paper 6 question bank</b><span>${PQ.length} structured questions, marked against the mark scheme.</span></a><a class="toolcard panel" href="${R('practicals', 'skills')}" style="${tone('eco')}">${plate('graph')}<b>Practical skills</b><span>Fair tests, accuracy, anomalies, graphs, drawing and rates.</span></a><a class="toolcard panel" href="${R('exams', 6)}" style="${tone('fuel')}">${plate('paper')}<b>Timed Paper 6 mocks</b><span>Five 40-mark papers, 60 minutes each.</span></a></div>
      <div class="filterbar"><input type="search" id="plQ" placeholder="Find an investigation" aria-label="Find an investigation" value="${esc(f.q)}" autocomplete="off"><select id="plT" class="pr-select" aria-label="Topic"><option value="">All topics</option>${tops.map(t => `<option value="${t.id}"${f.t === t.id ? ' selected' : ''}>${t.n} · ${esc(t.name)}</option>`).join('')}</select><select id="plK" class="pr-select" aria-label="Show">${[['', 'Every investigation'], ['quant', 'With numbers and a graph'], ['qual', 'Observations'], ['lab', 'In the Biology Lab'], ['saved', 'Bookmarked'], ['todo', 'Not reviewed yet']].map(([v, n]) => `<option value="${v}"${f.k === v ? ' selected' : ''}>${n}</option>`).join('')}</select><span class="hm-note" id="plN" aria-live="polite"></span></div>
      <p class="hm-note">${nDone} of ${investigations.length} reviewed.</p>
      <div class="cards" id="plList">${sorted.map(m => { const t = TOPIC[m.topicId], lab = labFor(m), nq = PQ.filter(q => q.practicalId === m.id).length; return `<a class="lcard panel" href="${R('practicals', m.id)}" style="${hue(t)}" data-id="${m.id}" data-t="${m.topicId}" data-k="${m.x ? 'quant' : 'qual'}${lab ? ' lab' : ''}${P.bookmarks[m.id] ? ' saved' : ''}${P.done[m.id] ? '' : ' todo'}" data-q="${esc((m.title + ' ' + m.aim + ' ' + (t ? t.name : '')).toLowerCase())}">${t ? topicPlate(t) : ''}<div class="lcard-top"><b>${t ? t.n : ''}</b><span class="bt-chips">${lab ? '<span class="live-dot">Lab</span>' : ''}${P.bookmarks[m.id] ? '<span class="code-chip">Bookmarked</span>' : ''}${P.done[m.id] ? `<span class="tick is-done" title="Reviewed">${TICK}</span>` : ''}</span></div><h3>${esc(m.title)}</h3><p>${esc(m.aim)}</p><div class="lcard-foot"><span>${m.x ? 'Data and graph' : 'Observations'}</span><span>${plural(nq, 'question')}</span><span>${esc(t ? t.name : '')}</span></div></a>`; }).join('')}</div>`);
    const apply = () => { lsSet('bio.prlib', f); let n = 0; $$('#plList [data-id]', root).forEach(c => { const sh = (!f.q || c.dataset.q.includes(f.q)) && (!f.t || c.dataset.t === f.t) && (!f.k || c.dataset.k.split(' ').includes(f.k)); c.hidden = !sh; if (sh) n++; }); $('#plN', root).textContent = plural(n, 'investigation'); };
    $('#plQ', root).addEventListener('input', e => { f.q = e.target.value.trim().toLowerCase(); apply(); });
    $('#plT', root).addEventListener('change', e => { f.t = e.target.value; apply(); });
    $('#plK', root).addEventListener('change', e => { f.k = e.target.value; apply(); });
    apply();
  }
  function prOne(m) {
    setTitle(m.title); const S = L(), P = prData(S), t = TOPIC[m.topicId], lab = labFor(m), list = investigations, k = list.indexOf(m), prev = list[k - 1], next = list[k + 1];
    const qs = PQ.filter(q => q.practicalId === m.id), steps = sentences(m.method), kit = String(m.apparatus || '').split(/;\s*/).map(s => s.replace(/\.$/, '').trim()).filter(Boolean);
    const secs = [['aim', 'Aim and hypothesis'], ['kit', 'Apparatus'], ['method', 'Method'], ['vars', 'Variables'], ['risk', 'Risks'], ['data', 'Sample data'], ['yours', 'Your readings'], ['analysis', 'Analysis'], ['questions', 'Exam questions']];
    const root = paint('practicals', [['#practicals', 'Practicals'], ['', m.title]], `${head(`Practical · ${tLabel(t)}`, esc(m.title), esc(m.aim))}
      <div class="hm-row bt-practs">${lab ? `<a class="btn small" href="#lab/${lab.id}">Run it in the Biology Lab ${ARROW}</a>` : ''}<button type="button" class="chip" id="prBm" aria-pressed="${!!P.bookmarks[m.id]}">${P.bookmarks[m.id] ? 'Bookmarked ✓' : 'Bookmark'}</button><button type="button" class="chip" id="prDone" aria-pressed="${!!P.done[m.id]}">${P.done[m.id] ? 'Reviewed ✓' : 'Mark as reviewed'}</button>${t ? `<a class="chip" href="#${t.id}">Topic ${t.n} lessons</a>` : ''}</div>
      <nav class="sec-chips bt-secs" aria-label="Sections">${secs.filter(([id]) => id !== 'questions' || qs.length).map(([id, n], i) => `<a class="chip" href="${R('practicals', m.id)}" data-gosec="pr-${id}">${i + 1}. ${n}</a>`).join('')}</nav>
      <section class="block" id="pr-aim"><h2>Aim and hypothesis</h2><div class="call key"><span class="lbl">Hypothesis</span><p>${esc(m.hypothesis)}</p></div></section>
      <section class="block" id="pr-kit"><h2>Apparatus</h2><div class="bt-kit"><div class="bio-fig">${apparatusDiagram(m.diagram)}<p class="hm-note">Schematic, not to scale.</p></div><ul class="bt-points">${kit.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
      <section class="block" id="pr-method"><h2>Method</h2><ol class="bt-steps">${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>
      <section class="block" id="pr-vars"><h2>Variables</h2><dl class="bt-vars"><div><dt>Independent variable: what you change</dt><dd>${esc(m.xLabel)}</dd></div><div><dt>Dependent variable: what you measure or observe</dt><dd>${esc(m.yLabel)}</dd></div><div><dt>Controlled variables: kept the same</dt><dd>${esc(m.controls)}</dd></div><div><dt>Control</dt><dd>${esc(m.control)}</dd></div></dl></section>
      <section class="block" id="pr-risk"><h2>Risks and safety</h2><div class="call warn"><span class="lbl">Safety</span><p>${esc(m.safety)}</p></div></section>
      <section class="block" id="pr-data"><h2>Sample data</h2><p class="sub">Illustrative results to practise with, not real measurements.</p><div class="bio-fig bt-data">${sampleTable(m)}${m.x ? dataGraph(m, m.x.map((x, i) => ({ x, y: m.y[i] })), graphKind(m)) : ''}</div></section>
      <section class="block" id="pr-yours"><h2>Collect your own readings</h2><p class="sub">Take simulated readings, write each one down yourself, and build your own results table${m.x ? ' and graph' : ''}. Readings vary a little between repeats, as real ones do.</p><div class="panel bt-dl-lab" id="prLab"></div></section>
      <section class="block" id="pr-analysis"><h2>Analysis</h2><div class="call key"><span class="lbl">What the results show</span><p>${esc(m.interpretation)}</p></div><div class="call eg"><span class="lbl">Worked calculation</span><p>${esc(m.calculation)}</p></div><div class="call exam"><span class="lbl">Conclusion</span><p>${esc(m.observations)}</p></div><div class="call think"><span class="lbl">Limitations and improvements</span><p>${esc(m.limitations)}</p></div><div class="call warn"><span class="lbl">Common exam mistake</span><p>${esc(m.mistake)}</p></div></section>
      ${qs.length ? `<section class="block" id="pr-questions"><h2>Exam questions</h2><p class="sub">Write your answer, then tick the mark-scheme points it makes. Anything short of full marks goes into your <a href="#mistakes">mistakes notebook</a>.</p><div class="quiz" id="prQs">${qs.map(q => ctx.qHtml(q)).join('')}</div></section>` : ''}
      <nav class="lect-nav" aria-label="Investigations">${prev ? `<a href="${R('practicals', prev.id)}"><small>Previous investigation</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="${R('practicals', next.id)}"><small>Next investigation</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav>`, hue(t));
    if ($('#prQs', root)) ctx.wirePractice($('#prQs', root), id => qs.find(q => q.id === id));
    const toggle = (key, btn, on, off, pts) => { const S2 = L(), P2 = prData(S2); P2[key][m.id] = !P2[key][m.id]; save(S2); const v = P2[key][m.id]; btn.textContent = v ? on : off; btn.setAttribute('aria-pressed', v); if (v && pts) points(5, 'Practical reviewed', 'practical:' + m.id); };
    $('#prBm', root).addEventListener('click', e => toggle('bookmarks', e.currentTarget, 'Bookmarked ✓', 'Bookmark'));
    $('#prDone', root).addEventListener('click', e => toggle('done', e.currentTarget, 'Reviewed ✓', 'Mark as reviewed', true));
    root.addEventListener('click', e => { const g = e.target.closest('[data-gosec]'); if (!g) return; e.preventDefault(); const el = $('#' + g.dataset.gosec, root); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    // the data lab: the old workspace's virtual laboratory, one investigation at a time
    const box = $('#prLab', root), conds = m.x ? m.x.map(String) : (qualitative[m.id] || []).map(r => r[0]);
    let last = null;
    const recs = () => (prData(L()).records[m.id] || []);
    const drawLab = () => {
      const rs = recs(), means = m.x ? summariseRecords(rs) : [];
      box.innerHTML = `<div class="bt-fields"><div class="bt-field"><label class="bt-flabel" for="labC">${esc(m.x ? m.xLabel : 'Condition')}</label><select id="labC" class="pr-select">${conds.map((c, i) => `<option value="${i}">${esc(c)}</option>`).join('')}</select></div><div class="bt-field"><span class="bt-flabel">&nbsp;</span><button type="button" class="btn small" id="labTake">${m.x ? 'Take a reading' : 'Observe'}</button></div></div>
        <p class="bt-reading" id="labRead" aria-live="polite">${last ? `${m.x ? 'Reading' : 'You see'}: <b>${esc(last.value)}</b>` : 'No reading taken yet.'}</p>
        <div class="bt-fields"><div class="bt-field bt-grow"><label class="bt-flabel" for="labIn">Record it${m.x ? ` (${esc(m.yLabel)})` : ''}</label><input id="labIn" class="pr-select" ${m.x ? 'type="number" step="any" inputmode="decimal"' : 'type="text"'} autocomplete="off"${last ? '' : ' disabled'}></div><div class="bt-field"><span class="bt-flabel">&nbsp;</span><button type="button" class="btn small ghost" id="labRec"${last ? '' : ' disabled'}>Record</button></div></div>
        <p class="hm-note" id="labMsg" role="status"></p>
        ${rs.length ? `${table([m.x ? m.xLabel : 'Condition', m.x ? m.yLabel : 'Observation', 'Repeat'], rs.map(r => [r.x != null ? r.x : r.condition, r.y, (r.trial || 0) + 1]), 'Your readings')}${m.x && means.length ? `${table([m.xLabel, 'Mean ' + m.yLabel, 'Readings'], means.map(r => [r.x, fmtNum(r.y), r.n]), 'Your means')}<div class="bio-fig">${dataGraph(m, means, graphKind(m))}</div>` : ''}<div class="hm-row"><button type="button" class="chip" id="labClear">Clear my readings</button></div><div id="labConfirm" class="call warn bt-confirm" hidden><p>Delete all your readings for this investigation?</p><div class="hm-row"><button type="button" class="btn small" id="labYes">Delete them</button><button type="button" class="btn small ghost" id="labNo">Keep them</button></div></div>` : ''}`;
    };
    box.addEventListener('click', e => {
      if (e.target.closest('#labTake')) { const i = +$('#labC', box).value, trial = recs().filter(r => r.index === i).length; try { last = { index: i, trial, x: m.x ? m.x[i] : undefined, condition: m.x ? undefined : conds[i], value: m.x ? sampleMeasurement(m, i, trial) : (qualitative[m.id][i] || [])[1] }; } catch (er) { last = null; } drawLab(); $('#labC', box).value = String(i); const inp = $('#labIn', box); if (inp && !inp.disabled) inp.focus(); return; }
      if (e.target.closest('#labRec')) { if (!last) return; const v = $('#labIn', box).value.trim(); if (!v || (m.x && !Number.isFinite(Number(v)))) { $('#labMsg', box).textContent = m.x ? 'Type the reading as a number.' : 'Write down what you saw.'; $('#labIn', box).focus(); return; } const S2 = L(), P2 = prData(S2); (P2.records[m.id] = P2.records[m.id] || []).push({ index: last.index, trial: last.trial, x: last.x, condition: last.condition, y: m.x ? Number(v) : v }); save(S2); const i = last.index; last = null; drawLab(); $('#labC', box).value = String(i); $('#labMsg', box).textContent = 'Recorded. Take another reading, or repeat this one.'; return; }
      if (e.target.closest('#labClear')) { $('#labConfirm', box).hidden = false; $('#labNo', box).focus(); return; }
      if (e.target.closest('#labNo')) { $('#labConfirm', box).hidden = true; return; }
      if (e.target.closest('#labYes')) { const S2 = L(); prData(S2).records[m.id] = []; save(S2); last = null; drawLab(); }
    });
    box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('#labIn')) { e.preventDefault(); $('#labRec', box).click(); } });
    drawLab();
  }
  function prSkills() {
    setTitle('Practical skills');
    paint('practicals', [['#practicals', 'Practicals'], ['', 'Practical skills']], `${head('Papers 5 and 6 · AO3 experimental skills', 'Practical skills', 'The skills every practical question tests. Read one, then practise it in the question bank.')}
      <div class="bt-skills">${SKILLS.map(([h, p, sk], i) => `<section class="panel bt-skill" style="--hue:var(--ch${i % 6})"><span class="kicker">Skill ${i + 1}</span><h2>${esc(h)}</h2><p>${esc(p)}</p><a class="chip" href="${R('practicals', 'bank-' + sk)}">Practise: ${esc(SKILL_NAMES[sk] || sk)} ${ARROW}</a></section>`).join('')}</div>
      <div class="toolrow bt-prrow"><a class="toolcard panel" href="${R('practicals', 'bank')}" style="${tone('gene')}">${plate('paper')}<b>Paper 6 question bank</b><span>Every practical question.</span></a><a class="toolcard panel" href="${R('exams', 6)}" style="${tone('fuel')}">${plate('paper')}<b>Timed Paper 6 mocks</b><span>Put the skills together under time.</span></a><a class="toolcard panel" href="#practicals" style="${tone('cell')}">${plate('lab')}<b>All investigations</b><span>Method, data and analysis for each one.</span></a></div>`);
  }
  function prBank(skill) {
    setTitle('Paper 6 question bank'); const f = { sk: SKILL_NAMES[skill] ? skill : '', t: '', d: '', q: '', n: 15 };
    const tops = topics.filter(t => PQ.some(q => q.topicId === t.id)), skills = Object.keys(SKILL_NAMES).filter(k => PQ.some(q => q.skill === k));
    const root = paint('practicals', [['#practicals', 'Practicals'], ['', 'Paper 6 question bank']], `${head('Papers 5 and 6', 'Paper 6 question bank', `${PQ.length} structured practical questions on planning, data, graphs, calculations, drawing and evaluation. Write your answer, then compare it with the mark scheme, or let the AI mark it.`)}
      <div class="filterbar"><input type="search" id="pbQ" placeholder="Search the questions" aria-label="Search the questions" autocomplete="off"><select id="pbS" class="pr-select" aria-label="Skill"><option value="">Every skill</option>${skills.map(k => `<option value="${k}"${f.sk === k ? ' selected' : ''}>${SKILL_NAMES[k]}</option>`).join('')}</select><select id="pbT" class="pr-select" aria-label="Topic"><option value="">All topics</option>${tops.map(t => `<option value="${t.id}">${t.n} · ${esc(t.name)}</option>`).join('')}</select><select id="pbD" class="pr-select" aria-label="Difficulty"><option value="">Any difficulty</option><option value="foundation">Foundation</option><option value="standard">Standard</option><option value="challenge">Challenge</option></select><span class="hm-note" id="pbN" aria-live="polite"></span></div>
      <div class="quiz" id="pbList"></div><div class="hm-row"><button type="button" class="btn small ghost" id="pbMore" hidden>Show more</button><a class="chip" href="${R('exams', 6)}">Timed Paper 6 mocks ${ARROW}</a></div>`);
    const list = $('#pbList', root), match = () => PQ.filter(q => (!f.sk || q.skill === f.sk) && (!f.t || q.topicId === f.t) && (!f.d || q.difficulty === f.d) && (!f.q || q.stem.toLowerCase().includes(f.q)));
    const draw = (more) => { const all = match(), from = more ? $$('[data-bq]', list).length : 0; if (!more) f.n = 15; const part = all.slice(from, f.n); if (more) list.insertAdjacentHTML('beforeend', part.map(q => ctx.qHtml(q)).join('')); else list.innerHTML = part.map(q => ctx.qHtml(q)).join('') || '<p class="def-wait">No questions match.</p>'; $('#pbN', root).textContent = `${plural(all.length, 'question')}${all.length > f.n ? `, showing ${f.n}` : ''}`; $('#pbMore', root).hidden = all.length <= f.n; };
    ctx.wirePractice(list, id => PQ.find(q => q.id === id));
    $('#pbQ', root).addEventListener('input', e => { f.q = e.target.value.trim().toLowerCase(); draw(); });
    [['#pbS', 'sk'], ['#pbT', 't'], ['#pbD', 'd']].forEach(([s, k]) => $(s, root).addEventListener('change', e => { f[k] = e.target.value; draw(); }));
    $('#pbMore', root).addEventListener('click', () => { f.n += 15; draw(true); });
    draw();
  }

  return { exams, diagrams, mistakes, progress, planner, coverage, settings, practicals };
}
