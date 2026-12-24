/* Fresh Planner · start (planner.html): the first-visit setup, the summary band and the Overview tab.
   Setup asks five things (the IGCSE subjects a student takes, mocks or own study, a tier list of how confident they
   are in each subject, what is in their mocks with a confidence rating for every topic, and when they are free: the days on a calendar, the hours a day, and
   spread out or packed in), then hands the answers to the Revision schedule (revision.js), which builds the sessions.
   The band and the Overview show what the Planner (fresh:planner) and the Revision schedule (fresh:revision) have
   saved. On the Overview's day a student ticks sessions, and adds and ticks to-do tasks (kept by planner.js).
   The answers are saved in this browser only (localStorage key fresh:plan-start). No names, no server. */
(function () {
  'use strict';

  /* ---------- pure helpers (tested in tests/planner-start.test.mjs) ---------- */
  // minutes a day, Sunday first: the same three weeks as the Revision schedule's Light, Steady and Intense
  const PACES = { light: [120, 45, 45, 45, 45, 45, 120], steady: [180, 90, 90, 90, 90, 90, 180], intense: [300, 150, 150, 150, 150, 120, 300] };
  // mock-date.js is the single place the GIS mock window is defined. In the browser it is a plain script
  // (window.FreshMockDate); the tests load this file in Node, where require is the way in.
  const MOCK_DATE = (function () {
    if (typeof window !== 'undefined' && window.FreshMockDate) return window.FreshMockDate;
    try { return require('./mock-date.js'); } catch (e) { /* loaded as a plain script and the module is missing */ }
    return { span: { from: '2027-01-11', to: '2027-01-22' } };
  })();
  const LEN = 45, BRK = 10, GIS_MOCKS = MOCK_DATE.span;
  const pad = (n) => String(n).padStart(2, '0');
  const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
  const between = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
  const mondayOf = (k) => addDays(k, -((parseDay(k).getDay() + 6) % 7));
  const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const fmtMin = (m) => { const h = Math.floor(m / 60); return h ? `${h}h${m % 60 ? ' ' + (m % 60) + 'm' : ''}` : `${m}m`; };
  // the sessions that fit from a day up to (not on) the end day, leaving out the days in `off` and Christmas Day (as revision.js does)
  function slotsFor(days, from, end, len = LEN, brk = BRK, off) {
    let sessions = 0, used = 0; const out = new Set(off || []);
    for (let d = from, i = 0; d < end && i < 400; d = addDays(d, 1), i++) { const k = out.has(d) || d.slice(5) === '12-25' ? 0 : Math.floor(((days[parseDay(d).getDay()] || 0) + brk) / (len + brk)); sessions += k; if (k) used++; }
    return { sessions, days: used };
  }
  // free days (the last setup question): the hours a day a student can pick, and the days the calendar shows
  const HOURS = [1, 2, 3, 4, 5, 6, 7, 8], MAXW = 26;
  const daysIn = (from, end) => { const out = []; for (let d = from; d < end && out.length < MAXW * 7; d = addDays(d, 1)) out.push(d); return out; };
  // those days as whole weeks, Monday first; a cell outside the plan is ''
  function freeCells(from, end) {
    const ds = daysIn(from, end); if (!ds.length) return [];
    const start = mondayOf(from), last = ds[ds.length - 1];
    return Array.from({ length: Math.ceil((between(start, last) + 1) / 7) * 7 }, (_, i) => { const k = addDays(start, i); return k >= from && k <= last ? k : ''; });
  }
  // every day from one day to another, whichever is first
  const span = (a, b) => { const [x, y] = a <= b ? [a, b] : [b, a], out = []; for (let d = x; d <= y && out.length < 400; d = addDays(d, 1)) out.push(d); return out; };
  // the sessions a full plan needs: one per topic and two per paper
  const needFor = (ids, subjects) => ids.reduce((a, id) => { const s = subjects.find((x) => x.id === id); return s ? a + s.topics.length - (s.gone || []).length + s.papers.length * 2 : a; }, 0);
  // the days a month view shows: whole weeks, Monday first
  function monthCells(ym) {
    const [y, m] = ym.split('-').map(Number), start = mondayOf(`${ym}-01`), last = dayKey(new Date(y, m, 0));
    return Array.from({ length: between(start, last) >= 35 ? 42 : 35 }, (_, i) => addDays(start, i));
  }
  const addMonths = (ym, n) => { const [y, m] = ym.split('-').map(Number), d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
  // accept only well-formed answers from storage
  function cleanStart(o, subjects) {
    const ok = (a) => (Array.isArray(a) ? [...new Set(a)].filter((id) => subjects.some((s) => s.id === id)) : []);
    const out = { v: 1, done: false, skipped: false, mode: 'mocks', mine: [], plan: [], pri: {}, conf: {}, checked: [], pace: 'steady', end: '', weeks: 8, off: [], hours: 2, spread: true };
    if (!o || typeof o !== 'object') return out;
    out.done = !!o.done; out.skipped = !!o.skipped; if (o.mode === 'own') out.mode = 'own';
    out.mine = ok(o.mine); out.plan = ok(o.plan).filter((id) => out.mine.includes(id));
    if (o.pri && typeof o.pri === 'object') out.plan.forEach((id) => { if ([1, 2, 3].includes(+o.pri[id])) out.pri[id] = +o.pri[id]; });
    // how confident in each topic (1 weak, 2 OK, 3 strong), and the subjects whose mock list has been checked.
    // Topics picked as "hard" before ratings existed count as weak.
    const topicOk = (id, t) => typeof t === 'string' && t.startsWith(id + ':') && /^\d+$/.test(t.slice(id.length + 1)) && +t.slice(id.length + 1) < subjects.find((x) => x.id === id).topics.length;
    if (o.weak && typeof o.weak === 'object') out.plan.forEach((id) => { if (Array.isArray(o.weak[id])) o.weak[id].forEach((t) => { if (topicOk(id, t)) out.conf[t] = 1; }); });
    if (o.conf && typeof o.conf === 'object') Object.entries(o.conf).forEach(([t, v]) => { const id = t.split(':')[0]; if (out.plan.includes(id) && topicOk(id, t) && [1, 2, 3].includes(+v)) out.conf[t] = +v; });
    out.checked = ok(o.checked).filter((id) => out.plan.includes(id));
    if (PACES[o.pace]) out.pace = o.pace; if (isDay(o.end)) out.end = o.end; if ([4, 8, 12].includes(+o.weeks)) out.weeks = +o.weeks;
    // free days: the days taken off, the hours on a free day, and spread out (or packed in)
    if (Array.isArray(o.off)) out.off = [...new Set(o.off.filter(isDay))].sort().slice(0, 400);
    out.hours = HOURS.includes(+o.hours) ? +o.hours : { light: 1, steady: 2, intense: 3 }[out.pace];
    if (o.spread === false) out.spread = false;
    return out;
  }
  // the Revision schedule's saved state with these answers put in (everything else it holds is kept)
  function compose(prev, a, t, subjects) {
    const o = prev && typeof prev === 'object' ? JSON.parse(JSON.stringify(prev)) : {};
    const st = o.setup = Object.assign({ len: LEN, brk: BRK, order: 'syllabus', per: 2, tWd: '16:30', tWe: '10:00', busy: [] }, o.setup && typeof o.setup === 'object' ? o.setup : {});
    const old = st.subs && typeof st.subs === 'object' ? st.subs : {};
    st.from = t; st.mock = a.end; st.days = HOURS.includes(a.hours) ? Array(7).fill(a.hours * 60) : PACES[a.pace].slice(); st.subs = {};
    st.off = (Array.isArray(a.off) ? a.off : []).filter((d) => isDay(d) && d >= t && d < a.end).sort(); st.pack = a.spread === false;
    a.plan.forEach((id) => {
      const s = subjects.find((x) => x.id === id), was = old[id] && typeof old[id] === 'object' ? old[id] : {}; if (!s) return;
      const mine = a.papers && Array.isArray(a.papers[id]) ? a.papers[id].filter((i) => Number.isInteger(i) && i >= 0 && i < s.papers.length) : [];
      st.subs[id] = { pri: a.pri[id] || 2, exam: a.mode === 'mocks' && isDay(was.exam) && was.exam > t ? was.exam : '', papers: mine.length ? mine : Array.isArray(was.papers) && was.papers.length ? was.papers : s.papers.map((_, i) => i) };
    });
    // what is in the mocks, and how confident (left alone when the student did not reach that question)
    o.topics = o.topics && typeof o.topics === 'object' ? o.topics : {};
    if (Array.isArray(a.skip)) {
      const skip = new Set(a.skip), conf = a.conf || {}, was0 = a.conf0 || {}; let mixed = false;
      a.plan.forEach((sid) => {
        const s = subjects.find((x) => x.id === sid); if (!s || !st.subs[sid]) return;
        const m = o.topics[sid] = o.topics[sid] && typeof o.topics[sid] === 'object' ? o.topics[sid] : {};
        // the parts of a topic left out ('biology:15.2'): rated 4, like a whole topic that is not in the mocks
        Object.keys(m).forEach((k) => { if (/^\d+\.\d+$/.test(k.slice(sid.length + 1))) delete m[k]; });
        skip.forEach((id) => { if (id.startsWith(sid + ':') && /^\d+\.\d+$/.test(id.slice(sid.length + 1))) m[id] = 4; });
        s.topics.forEach((_, i) => {
          if ((s.gone || []).includes(i)) return;   // a topic an old syllabus had: left as it was
          const id = `${sid}:${i}`, c = +conf[id], was = +m[id] || 0;
          if (skip.has(id)) { m[id] = 4; return; }
          if (c === 1 || c === 3) mixed = true;
          // a new rating, or a topic with no progress yet: weak is "stuck" (first, and a second session), strong is "nearly" (last).
          // A rating that has not changed leaves the topic checklist as it is, so progress is kept.
          if ([1, 2, 3].includes(c) && (was === 4 || was === 0 || c !== +was0[id])) m[id] = { 1: 1, 2: 0, 3: 2 }[c];
          else if (was === 4) m[id] = 0;
        });
      });
      if (mixed) st.order = 'weak';
      o.picked = true;
    }
    o.view = 'setup';
    return o;
  }

  const core = { PACES, HOURS, GIS_MOCKS, dayKey, addDays, between, mondayOf, fmtMin, slotsFor, needFor, daysIn, freeCells, span, monthCells, addMonths, cleanStart, compose };
  if (typeof module !== 'undefined') { module.exports = core; return; }

  /* ---------- what is saved ---------- */
  const SUBJ = window.FRESH_REVISION_SUBJECTS || [], BY = Object.fromEntries(SUBJ.map((s) => [s.id, s]));
  BY.other = { id: 'other', name: 'Other', hue: '#6b7a86', url: './', topics: [], papers: [] };
  // the parts of each topic and the GIS mock list (planner-syllabus.js)
  const SYL = window.FreshSyllabus || { data: {}, list: '', subs: () => [], off: () => [], left: () => [] };
  const SL = window.FreshSlots;   // the day's time slots (planner-slots.js)
  const KEY = 'fresh:plan-start', RKEY = 'fresh:revision', PKEY = 'fresh:planner';
  const stage = document.getElementById('psStage'), root = document.documentElement;
  if (!stage || !SUBJ.length) { root.classList.remove('ps-first'); return; }
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const today = () => dayKey(new Date());
  const nice = (k, o) => parseDay(k).toLocaleDateString('en-GB', o || { weekday: 'short', day: 'numeric', month: 'short' });
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const FP = () => window.FreshPlanner || { showTab() {} };
  const TK = () => (window.FreshPlanner && window.FreshPlanner.tasks) || null;   // the to-do list, kept by planner.js
  let A = cleanStart(read(KEY), SUBJ);
  const saveA = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch { /* storage is blocked: the plan still works for this visit */ } };
  // the Revision schedule's state, read only
  function getR() {
    const o = read(RKEY) || {}, st = o.setup && typeof o.setup === 'object' ? o.setup : {};
    return { setup: st, subs: st.subs && typeof st.subs === 'object' ? st.subs : {}, custom: o.custom && typeof o.custom === 'object' ? o.custom : {}, topics: o.topics && typeof o.topics === 'object' ? o.topics : {},
      plan: Array.isArray(o.plan) ? o.plan.filter((x) => x && isDay(x.d) && BY[x.s]) : [] };
  }
  const getTasks = () => { const o = read(PKEY) || {}; return Array.isArray(o.tasks) ? o.tasks.filter((x) => x && isDay(x.date) && typeof x.text === 'string') : []; };
  function topicName(R, id) {
    const [sid, i] = String(id).split(':'), s = BY[sid]; if (!s) return 'Topic';
    if (/^\d+$/.test(i)) return (s.topics[+i] || 'Topic').split(' | ')[0];
    const c = (Array.isArray(R.custom[sid]) ? R.custom[sid] : []).find((x) => x && x.id === id); return c ? c.name : 'Topic';
  }
  function label(R, x) {
    if (x.k === 'own') return x.p || 'My own session';
    if (x.k === 'paper') return `${x.p}: past paper`;
    if (x.k === 'review') return 'Review your stuck and nearly topics';
    const own = ownTitle(x); if (own) return own;   // "Revise The Cockroach" (planner-go.js)
    const n = (Array.isArray(x.t) ? x.t : []).map((id) => topicName(R, id));
    return (x.k === 'more' ? 'Exam questions: ' : '') + (n.length > 2 ? `${n.slice(0, 2).join(' · ')} +${n.length - 2} more` : n.join(' · '));
  }
  const ownTitle = (x) => { try { return x.k === 'topic' && window.FreshGo && window.FreshGo.title ? window.FreshGo.title(x) : ''; } catch { return ''; } };
  // the parts of a session's topics that the student left out of their mocks (not when the session names its own part)
  function leftHtml(R, x) {
    if ((x.k !== 'topic' && x.k !== 'more') || ownTitle(x)) return '';
    const out = (Array.isArray(x.t) ? x.t : []).flatMap((id) => SYL.left(R.topics[x.s], id));
    return out.length ? `<small class="ps-left">Leave out: ${esc(out.join(', '))}</small>` : '';
  }
  // clock times: every session has a time slot (planner-slots.js); the free ones fill from the day's start time
  const startOf = (R, d) => { const w = parseDay(d).getDay(), t = String((w === 0 || w === 6 ? R.setup.tWe : R.setup.tWd) || '16:30').split(':').map(Number); return (t[0] || 0) * 60 + (t[1] || 0); };
  const slotsOf = (R, d) => SL.times(R.plan, d, startOf(R, d));   // { id: minutes from midnight }
  function timesOf(R, d) { const at = slotsOf(R, d), out = {}; Object.keys(at).forEach((id) => { out[id] = SL.clock(at[id]); }); return out; }
  const isOwn = () => A.mode === 'own';
  // the days marked as exams on the calendar
  function examDays(R) {
    const out = {}, end = R.setup.mock; if (!isDay(end)) return out;
    if (isOwn()) { out[end] = 'Plan ends'; return out; }
    for (let d = end, i = 0; d <= (end === GIS_MOCKS.from ? GIS_MOCKS.to : end) && i < 30; d = addDays(d, 1), i++) { const w = parseDay(d).getDay(); if (w !== 0 && w !== 6) out[d] = d === end ? 'Mocks start' : 'Mocks'; }
    Object.entries(R.subs).forEach(([id, v]) => { if (BY[id] && v && isDay(v.exam)) out[v.exam] = `${BY[id].name} mock`; });
    return out;
  }

  /* ---------- the band: countdown, today and progress, on every tab ---------- */
  function band() {
    const el = $('#psBand'); if (!el) return;
    const R = getR(), t = today();
    if (!R.plan.length) {
      el.className = 'ps-band is-empty';
      el.innerHTML = `<div class="ps-cta"><div><b>You have no plan yet.</b><span>Answer five quick questions and Fresh builds your calendar: every topic and past paper, day by day.</span></div><button type="button" class="ps-btn" data-ps="setup">Build my plan</button></div>`;
      return;
    }
    // When the plan ends on the GIS mock start (the default), take the countdown from mock-date.js: the Business
    // mock screen reads the same module, so the two cannot disagree. For the default end the sum is the same
    // whole days to GIS_MOCKS.from; a student's own end date stays plan-relative.
    const end = R.setup.mock, own = isOwn();
    const left = isDay(end) ? (!own && end === GIS_MOCKS.from && MOCK_DATE.daysToMock ? MOCK_DATE.daysToMock() : between(t, end)) : 0;
    const done = R.plan.filter((x) => x.done).length, pct = Math.round(done / R.plan.length * 100);
    // "left today": the same count as the homepage and the Dashboard (fresh-progress.js), from the lists on screen here
    const FPr = window.FreshProgress, tasks = window.FreshPlanner ? FP().tasks.all() : [];
    const L = FPr ? FPr.leftToday(R.plan, tasks) : (() => { const m = R.plan.filter((x) => x.d === t), s = m.filter((x) => !x.done).length; return { left: s, sessions: s, todos: 0, today: m.length, done: m.length - s }; })();
    const next = R.plan.find((x) => !x.done && x.d > t);
    el.className = 'ps-band';
    el.innerHTML = `<div class="ps-stat ps-stat-main"><b>${left > 0 ? left : left === 0 ? 'Today' : '✓'}</b><span>${left > 0 ? `day${left === 1 ? '' : 's'} ${own ? 'left in your plan' : 'to your mocks'}` : left === 0 ? (own ? 'your plan ends' : 'your mocks start') : (own ? 'Your plan has finished' : 'Your mocks have started')}</span><small>${isDay(end) ? nice(end, { weekday: 'long', day: 'numeric', month: 'long' }) : ''}</small></div>
      <div class="ps-stat"><b>${L.left}</b><span>left today</span><small>${L.left ? [L.sessions && plural(L.sessions, 'session'), L.todos && plural(L.todos, 'to-do'), L.done && `${L.done} done`].filter(Boolean).join(' · ') : L.today ? 'All done for today' : next ? `Next: ${esc(BY[next.s].name)}, ${nice(next.d)}` : 'Nothing left to do'}</small></div>
      <div class="ps-stat"><b>${pct}%</b><span>of your plan done</span><small>${done} of ${plural(R.plan.length, 'session')}</small><i class="ps-prog"><i style="width:${pct}%"></i></i></div>`;
  }

  /* ---------- the Overview tab: month calendar, the chosen day, subjects ---------- */
  let ym = today().slice(0, 7), sel = today(), drawn = '', drawnSel = '';
  let moving = '';   // the session being moved to another slot
  // The days whose times the student has confirmed: { day: its session ids }. A day shows all its slots until then,
  // and again when its sessions change (a rebuilt timetable), because the ids no longer match.
  const SET = 'fresh:plan-set';
  const setDays = () => { try { const o = JSON.parse(localStorage.getItem(SET)); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch { return {}; } };
  const sig = (xs) => xs.map((x) => x.id).sort().join(',');
  function setDay(d, xs) {
    const o = setDays(), t = today(); Object.keys(o).forEach((k) => { if (k < t) delete o[k]; });
    if (xs) o[d] = sig(xs); else delete o[d];
    try { localStorage.setItem(SET, JSON.stringify(o)); } catch { /* the day stays open for this visit */ }
  }
  function home() {
    const el = $('#psHome'); if (!el) return;
    const R = getR(), tasks = getTasks(), t = today(), exams = examDays(R), cells = monthCells(ym), has = R.plan.length > 0;
    const byDay = {}; R.plan.forEach((x) => { (byDay[x.d] = byDay[x.d] || []).push(x); });
    const tByDay = {}; tasks.forEach((x) => { (tByDay[x.date] = tByDay[x.date] || []).push(x); });
    const offDays = new Set(has && Array.isArray(R.setup.off) ? R.setup.off : []), isOff = (k) => offDays.has(k) && k >= t && !(byDay[k] || []).length;
    const cal = cells.map((k) => {
      const xs = byDay[k] || [], ts = tByDay[k] || [], n = xs.length + ts.length, dots = xs.slice(0, 4).map((x) => `<i${x.done ? ' class="is-done"' : ''} style="--hue:${BY[x.s].hue}"></i>`).join('') + (xs.length < 4 && ts.length ? '<i class="is-task"></i>' : '') + (n > 4 ? `<small>+${n - 4}</small>` : '');
      const say = [nice(k, { weekday: 'long', day: 'numeric', month: 'long' }), xs.length ? plural(xs.length, 'session') : '', ts.length ? plural(ts.length, 'task') : '', exams[k] || '', isOff(k) ? 'not a revision day' : ''].filter(Boolean).join(', ');
      return `<button type="button" class="ps-day${k.slice(0, 7) !== ym ? ' is-out' : ''}${k === t ? ' is-today' : ''}${k === sel ? ' is-on' : ''}${exams[k] ? ' is-mock' : ''}${isOff(k) ? ' is-off' : ''}" data-psday="${k}" aria-pressed="${k === sel}" aria-label="${esc(say)}"><b>${parseDay(k).getDate()}</b><span class="ps-dots">${dots}</span></button>`;
    }).join('');
    const subs = Object.keys(R.subs).filter((id) => BY[id]).sort((a, b) => SUBJ.indexOf(BY[a]) - SUBJ.indexOf(BY[b]));
    const key = subs.map((id) => `<span><i style="--hue:${BY[id].hue}"></i>${esc(BY[id].name)}</span>`).join('') + (tasks.length ? '<span><i class="is-task"></i>To-do task</span>' : '') + (Object.keys(exams).length ? `<span><i class="is-mockkey"></i>${isOwn() ? 'Plan ends' : 'Mocks'}</span>` : '');

    // the chosen day: its sessions and tasks, ticked off right here
    const xs = byDay[sel] || [], ts = tByDay[sel] || [], at = slotsOf(R, sel), dayName = nice(sel, { weekday: 'long', day: 'numeric', month: 'long' }), late = tasks.filter((x) => !x.done && x.date < t).length;
    // The day's time slots. A session sits in one. "Move" picks it up; a tap on another slot then puts it there, and
    // a tap on another session swaps the two. The whole day shows until the student confirms the times; after that
    // only the hours round the sessions show (a past day is like that from the start).
    const mv = xs.find((x) => x.id === moving); if (!mv) moving = '';
    const isSet = xs.length > 0 && setDays()[sel] === sig(xs), small = isSet || sel < t;
    const used = xs.map((x) => at[x.id]), lo = Math.min(...used) - SL.STEP, hi = Math.max(...used) + SL.STEP, nowAt = sel === t ? new Date().getHours() * 60 : -1;
    const sess = (x) => `<div class="ps-sess${x.done ? ' is-done' : ''}${x.id === moving ? ' is-moving' : ''}" style="--hue:${BY[x.s].hue}"><input type="checkbox" data-pstick="${esc(x.id)}"${x.done ? ' checked' : ''} aria-label="Done: ${esc(BY[x.s].name)}, ${esc(label(R, x))}"><div><span>${esc(BY[x.s].name)}</span><b>${esc(label(R, x))}</b>${leftHtml(R, x)}${window.FreshGo ? window.FreshGo.html(x) : ''}</div>${mv ? (x === mv ? '<button type="button" class="pl-chip" data-tt="cancel">Cancel</button>' : `<button type="button" class="pl-chip" data-ttput="${at[x.id]}">Swap<span class="visually-hidden"> with ${esc(BY[x.s].name)} at ${SL.say(at[x.id])}</span></button>`) : x.done ? '' : `<button type="button" class="pl-chip" data-ttpick="${esc(x.id)}">Move<span class="visually-hidden"> ${esc(BY[x.s].name)}, ${SL.say(at[x.id])}, to another time</span></button>`}</div>`;
    const slots = xs.length ? `<div class="ps-tt">${mv ? `<p class="ps-tt-say" role="status"><b>Moving ${esc(BY[mv.s].name)}.</b> Choose its new time.</p>` : ''}
        <ol class="ps-slots">${SL.SLOTS.filter((m) => mv || !small || (m >= lo && m <= hi)).map((m) => { const here = xs.filter((x) => at[x.id] === m); return `<li class="ps-slot${here.length ? ' is-full' : ''}${m === nowAt ? ' is-now' : ''}"><time>${SL.clock(m)}</time>${here.length ? here.map(sess).join('') : mv ? `<button type="button" class="ps-put" data-ttput="${m}">Put it here<span class="visually-hidden"> at ${SL.say(m)}</span></button>` : '<i class="ps-gap" aria-hidden="true"></i>'}</li>`; }).join('')}</ol>
        ${mv || sel < t ? '' : isSet ? '<button type="button" class="ps-tt-more" data-tt="edit">Change these times</button>' : '<p class="ps-tt-ok"><button type="button" class="pl-btn" data-tt="ok">Confirm these times</button><small>Move a session to the time you want first.</small></p>'}</div>` : '';
    // reminders: a pop-up when a session's slot starts (planner-remind.js)
    const RM = window.FreshRemind, rs = RM ? RM.state() : 'off';
    const remind = has && RM ? `<div class="ps-remind"><span><b>Reminders</b><small>${rs === 'off' ? 'Off. Turn on to get a pop-up when a session starts.' : rs === 'system' ? 'On. A notification pops up when a session starts, while the Planner is open in a tab.' : 'On. A reminder pops up on this page when a session starts.'}</small>${rs === 'page' && RM.canAsk() ? '<button type="button" class="pl-chip" data-tt="allow">Allow notifications too</button>' : ''}</span><button type="button" class="ps-switch" role="switch" aria-checked="${rs !== 'off'}" data-tt="remind" aria-label="Remind me when a session starts"><i></i></button></div>` : '';
    const dayHtml = `<h2>${sel === t ? 'Today · ' : ''}${dayName}</h2>
      ${exams[sel] ? `<p class="ps-flag">${esc(exams[sel])}</p>` : ''}
      ${remind}${slots}
      ${ts.length ? `<ul class="ps-list">${ts.map((x) => `<li class="is-task${x.done ? ' is-done' : ''}"><input type="checkbox" data-pstask="${esc(x.id)}"${x.done ? ' checked' : ''} aria-label="Done: ${esc(x.text)}"><time>To do</time><div>${x.subject ? `<span>${esc(x.subject)}</span>` : ''}<b>${esc(x.text)}</b></div><button type="button" class="pl-x" data-psdel="${esc(x.id)}" aria-label="Delete task: ${esc(x.text)}">×</button></li>`).join('')}</ul>` : ''}
      ${xs.length || ts.length ? '' : `<p class="pl-empty">Nothing planned${sel === t ? ' today' : ' on this day'}.</p>`}
      <form class="ps-add" id="psAdd"><input type="text" id="psTask" maxlength="200" autocomplete="off" placeholder="Add a task for this day" aria-label="Add a task for ${esc(dayName)}"><button type="submit" class="pl-btn pl-btn-2">Add</button></form>
      ${sel === t && late ? `<p class="pl-note ps-late"><span>${plural(late, 'unfinished task')} from earlier days.</span><button type="button" class="pl-chip" data-ps="movelate">Move to today</button></p>` : ''}
      ${xs.length ? `<div class="pl-row ps-dayacts"><button type="button" class="pl-btn" data-ps="openday">${sel === t ? 'Start today’s sessions' : 'Open this day in the schedule'}</button></div>` : ''}`;

    // subjects: how far each one is through its sessions
    const also = A.mine.filter((id) => !R.subs[id]).map((id) => BY[id].name);
    const subHtml = subs.length ? `<section class="pl-card ps-subcard"><div class="pl-row"><h2>My subjects</h2><button type="button" class="pl-chip" data-ps="change">Change my plan</button></div>
      <ul class="ps-subs">${subs.map((id) => { const s = BY[id], all = R.plan.filter((x) => x.s === id), d = all.filter((x) => x.done).length, got = Object.values(R.topics[id] || {}).filter((v) => +v === 3).length, hard = Object.values(R.topics[id] || {}).filter((v) => +v === 1).length;
        return `<li style="--hue:${s.hue}"><i class="ps-dot"></i><b>${esc(s.name)}<em class="ps-tag ps-tag-${[1, 2, 3].includes(+R.subs[id].pri) ? +R.subs[id].pri : 2}">${['Confident', 'Getting there', 'Need work'][([1, 2, 3].includes(+R.subs[id].pri) ? +R.subs[id].pri : 2) - 1]}</em></b><span class="rv-bar"><i style="width:${all.length ? (d / all.length * 100).toFixed(0) : 0}%"></i></span><small>${d} / ${all.length} sessions${got ? ` · ${got} topic${got === 1 ? '' : 's'} got` : ''}${hard ? ` · ${hard} hard` : ''}</small>${s.url ? `<a href="${esc(s.url)}">Revise<span class="visually-hidden"> ${esc(s.name)} on Fresh</span></a>` : '<span class="ps-soon">In progress</span>'}</li>`; }).join('')}</ul>
      ${also.length ? `<p class="pl-note">Not in this plan: ${esc(also.join(', '))}.</p>` : ''}</section>` : '';

    const html = `${has ? '' : `<section class="ps-invite"><div><h2>Build your plan in a minute</h2><p>Tell Fresh your subjects and how much time you have. It lays out every topic and past paper on this calendar, finished before your mocks.</p></div><button type="button" class="ps-btn" data-ps="setup">Build my plan</button></section>`}
      <div class="ps-over">
        <section class="pl-card ps-cal"><div class="ps-calhead"><h2>${parseDay(`${ym}-01`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h2>
            <button type="button" class="pl-chip" data-ps="month:-1" aria-label="Previous month">←</button><button type="button" class="pl-chip" data-ps="month:1" aria-label="Next month">→</button><button type="button" class="pl-chip" data-ps="month:0">Today</button></div>
          <div class="ps-wd" aria-hidden="true">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<span>${d}</span>`).join('')}</div>
          <div class="ps-month">${cal}</div>
          ${key ? `<p class="ps-key">${key}</p>` : ''}${has ? '<div class="ps-rebuild"><button type="button" data-ps="rebuild"><b>Rebuild my timetable</b><span>Keeps what you have done and fits the rest into your free days.</span></button><button type="button" class="is-reset" data-ps="rb:new"><b>Reset my planner</b><span>Clears this timetable and takes you back to the Start page.</span></button></div>' : ''}</section>
        <section class="pl-card ps-dayp" aria-live="polite">${dayHtml}</section>
      </div>${subHtml}
      <div class="ps-quick"><button type="button" class="ps-q" data-ps="tab:revise"><b>Schedule</b><span>Every session, your topic checklist, rebuild</span></button>
        <button type="button" class="ps-q" data-ps="tab:tracker"><b>Timer</b><span>Time a session and see your week</span></button></div>`;
    // only redraw when something changed, and put back the focus and anything half typed
    if (html === drawn) return;
    const on = document.activeElement, box = $('#psTask'), typed = box && drawnSel === sel ? box.value : '';
    const back = on && el.contains(on) ? (on.id ? `#${on.id}` : ['psday', 'pstick', 'pstask', 'psdel', 'ttpick', 'ttput', 'tt', 'ps'].map((k) => (k in on.dataset ? `[data-${k}="${CSS.escape(on.dataset[k])}"]` : '')).find(Boolean)) : '';
    el.innerHTML = html; drawn = html; drawnSel = sel;
    if (typed) $('#psTask').value = typed;
    if (back) { const n = $(back, el); if (n) n.focus({ preventScroll: true }); }
  }
  const refresh = () => { band(); if (!$('#pl-home') || !$('#pl-home').hidden) home(); };
  let soon = 0; const later = () => { clearTimeout(soon); soon = setTimeout(refresh, 60); };

  // open a day inside the Revision schedule (its own day switcher takes any day)
  function openDay(k) {
    FP().showTab('revise'); const app = $('#rvApp'); if (!app) return;
    const v = app.querySelector('[data-view="today"]'); if (v && !v.disabled) v.click();
    const b = document.createElement('button'); b.hidden = true; b.dataset.day = k; app.append(b); b.click(); b.remove();
  }

  /* ---------- setup: intro, four questions, then the calendar builds ---------- */
  let W = null, step = 0, backTo = null;
  const LAST = 5, BUILD = 6;   // steps: 0 intro, 1 subjects, 2 mocks or own study, 3 tier list, 4 what is in the mocks, 5 time, 6 the build
  const hues = SUBJ.slice(0, 7).map((s) => s.hue);
  // five weeks of day cells, with a strip per session (real ones once the plan is built, sample ones on the intro)
  function weeksHtml(fill) {
    const t = today(), start = mondayOf(t);
    return `<div class="ps-weeks" aria-hidden="true">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="ps-wk">${d}</span>`).join('')}${Array.from({ length: 35 }, (_, i) => { const k = addDays(start, i), past = k < t;
      return `<div class="ps-cell${k === t ? ' is-today' : ''}${past ? ' is-past' : ''}" style="--i:${i}"><b>${parseDay(k).getDate()}</b>${past ? '' : fill(k, i).map((h, j) => `<i style="--hue:${h};--j:${j}"></i>`).join('')}</div>`; }).join('')}</div>`;
  }
  const sample = (k, i) => Array.from({ length: [3, 2, 1, 2, 1, 2, 2][parseDay(k).getDay()] }, (_, j) => hues[(i * 3 + j * 2) % hues.length]);
  function paint() {
    const body = $('#psBody'), t = today();
    stage.dataset.step = step;
    $('#psSteps').innerHTML = step >= 1 && step <= LAST ? [1, 2, 3, 4, 5].map((n) => `<li${n === step ? ' class="is-on" aria-current="step"' : n < step ? ' class="is-done"' : ''}><span class="visually-hidden">Step ${n} of 5${n === step ? ', this step' : ''}</span></li>`).join('') : '';
    $('#psSkip').textContent = A.done || getR().plan.length ? 'Close' : 'Skip for now';
    $('#psSkip').hidden = step === BUILD;
    const nav = (ok, nextLabel) => `<div class="ps-nav">${step > 1 ? '<button type="button" class="ps-btn ps-btn-2" data-ps="back">Back</button>' : '<span></span>'}<button type="button" class="ps-btn" data-ps="next"${ok ? '' : ' disabled'}>${nextLabel || 'Continue'}</button></div>`;
    if (step === 0) {
      body.innerHTML = `<div class="ps-intro"><div class="ps-intro-text"><h1 id="psTitle" tabindex="-1"><span>Your revision,</span> <span>planned in</span> <span>a minute.</span></h1>
        <p>Five quick questions. Then Fresh builds your calendar: every topic and past paper, day by day, around the time you have.</p>
        <div class="ps-nav"><button type="button" class="ps-btn ps-btn-big" data-ps="next">Start</button></div>
        <p class="ps-small">Saved in this browser only. No account, no names.</p></div>
        <div class="ps-intro-cal">${weeksHtml(sample)}</div></div>`;
    } else if (step === 1) {
      body.innerHTML = `<div class="ps-q1"><h2 id="psTitle" tabindex="-1">Which IGCSE subjects do you take?</h2><p class="ps-hint">Tap every subject you take.</p>
        ${[['IGCSE subjects', SUBJ.filter((s) => s.url)], ['More IGCSE subjects', SUBJ.filter((s) => !s.url)]].filter((g) => g[1].length).map(([name, list], i) => `${i ? '<h3 class="ps-more">More subjects</h3><p class="ps-small ps-more-note">No Fresh site for these yet. They still get sessions in your timetable.</p>' : ''}<div class="ps-tiles" role="group" aria-label="${name}">${list.map((s) => `<button type="button" class="ps-tile" style="--hue:${s.hue}" data-pick="${s.id}" aria-pressed="${W.mine.has(s.id)}"><b>${esc(s.name)}</b><small>${s.code}</small></button>`).join('')}</div>`).join('')}
        <p class="ps-count" id="psCount" aria-live="polite"></p>${nav(W.mine.size > 0)}</div>`;
      count1();
    } else if (step === 2) {
      const gis = GIS_MOCKS.from > t;
      body.innerHTML = `<div class="ps-q2"><h2 id="psTitle" tabindex="-1">What are you planning for?</h2><p class="ps-hint">You can switch later.</p>
        <div class="ps-modes" role="radiogroup" aria-label="What the plan is for">
          <div class="ps-mode${W.mode === 'mocks' ? ' is-on' : ''}"><button type="button" role="radio" aria-checked="${W.mode === 'mocks'}" data-mode="mocks"><b>Mock exams</b><span>Every topic and past paper, finished before your mocks start.</span></button>
            <label class="ps-field"${W.mode === 'mocks' ? '' : ' hidden'}>My mocks start on<input type="date" id="psMock" value="${esc(W.mock)}" min="${addDays(t, 1)}">${gis ? '<small>GIS mocks: 11 to 22 January 2027</small>' : ''}</label></div>
          <div class="ps-mode${W.mode === 'own' ? ' is-on' : ''}"><button type="button" role="radio" aria-checked="${W.mode === 'own'}" data-mode="own"><b>My own study</b><span>A steady routine through the syllabus, at your own pace.</span></button>
            <div class="ps-field"${W.mode === 'own' ? '' : ' hidden'}><span id="psWeeksLabel">Plan the next</span><div class="ps-seg" role="group" aria-labelledby="psWeeksLabel">${[4, 8, 12].map((n) => `<button type="button" data-weeks="${n}" aria-pressed="${W.weeks === n}">${n} weeks</button>`).join('')}</div></div></div>
        </div><p class="ps-err" id="psErr" role="alert" hidden></p>${nav(true)}</div>`;
    } else if (step === 3) {
      body.innerHTML = `<div class="ps-q3"><h2 id="psTitle" tabindex="-1">How confident are you in each subject?</h2><p class="ps-hint">Drag each subject into a tier, or tap it and then tap a tier. Subjects can share a tier. The less confident you are in a subject, the more sessions it gets.</p>
        <div class="ps-tiers" id="psTiers"></div><p class="ps-count" id="psCount" aria-live="polite"></p>${nav(W.plan.size > 0)}</div>`;
      paintTiers();
    } else if (step === 4) {
      // one subject on each page, the least confident first; the row of subjects jumps to any of them
      const subs = subs4(), mocks = W.mode === 'mocks';
      initMocks(); W.seen4 = true;
      if (!subs.some((x) => x.id === W.sub)) W.sub = (subs.find((x) => !subState(x).ok) || subs[0]).id;
      const s = BY[W.sub];
      body.innerHTML = `<div class="ps-q4" style="--hue:${s.hue}" data-msub="${s.id}"><h2 id="psTitle" tabindex="-1">${mocks ? `What is in your ${esc(s.name)} mock?` : `What do you want to revise in ${esc(s.name)}?`}</h2>
        <div class="ps-coach-slot" data-coachslot aria-live="polite">${coach ? '' : hintHtml(mocks)}</div>
        ${subs.length > 1 ? `<ol class="ps-mrail" aria-label="Your subjects">${subs.map((x) => `<li><button type="button" style="--hue:${x.hue}" data-msubj="${x.id}"${x.id === s.id ? ' aria-current="step"' : ''}${subState(x).ok ? ' class="is-ok"' : ''}><i aria-hidden="true"></i>${esc(x.name)}<span class="visually-hidden">${subState(x).ok ? ', done' : ''}</span></button></li>`).join('')}</ol>` : ''}
        <div class="ps-mbody" data-mbody="${s.id}"></div>
        <div class="ps-nav"><button type="button" class="ps-btn ps-btn-2" data-ps="back">Back</button>
          <div class="ps-mprog"><i class="ps-mbar" aria-hidden="true"><i data-mbar></i></i><p class="ps-count" id="psCount" aria-live="polite"></p></div>
          <button type="button" class="ps-btn" data-ps="next" disabled>Continue</button></div></div>`;
      fillBody(s.id);
      const rail = $('.ps-mrail', body), cur = rail && $('[aria-current]', rail); if (cur) rail.scrollLeft = cur.offsetLeft - rail.offsetLeft - 16;
    } else if (step === 5) {
      const cells = freeCells(t, endOf()), days = cells.filter(Boolean), end = W.mode === 'mocks' ? 'your mocks' : 'the end';
      W.days = new Set(days); W.off = new Set([...W.off].filter((d) => W.days.has(d)));
      body.innerHTML = `<div class="ps-q5"><h2 id="psTitle" tabindex="-1">When are you free to revise?</h2><p class="ps-hint">Every day starts as free. Tap a day to take it off. ${matchMedia('(pointer: coarse)').matches ? 'To change several days at once, swipe along a row, or hold a day and then drag.' : 'Drag across the calendar to change several days at once.'}</p>
        <div class="ps-when"><div class="ps-free">
          <div class="ps-free-top"><b id="psFreeN"></b><span class="ps-seg"><button type="button" data-fall="1">Every day</button><button type="button" data-fall="0">No days</button></span></div>
          <div class="ps-fgrid" id="psFree" role="group" aria-label="Days you are free to revise">${[1, 2, 3, 4, 5, 6, 0].map((w) => `<button type="button" class="ps-fwd" data-fwd="${w}" aria-label="Every ${WDAY[w]}: free or not">${WDAY[w].slice(0, 3)}</button>`).join('')}${cells.map((k) => (k ? `<button type="button" class="ps-fday${k === t ? ' is-today' : ''}" data-free="${k}" aria-pressed="${!W.off.has(k)}" aria-label="${nice(k, { weekday: 'long', day: 'numeric', month: 'long' })}">${parseDay(k).getDate() === 1 || k === days[0] ? `<small>${nice(k, { month: 'short' })}</small>` : ''}${parseDay(k).getDate()}</button>` : '<span></span>')).join('')}</div>
          ${between(t, endOf()) > days.length ? `<p class="ps-small">The first ${MAXW} weeks are shown. Later days count as free.</p>` : ''}</div>
        <div class="ps-how">
          <div class="ps-hours"><label for="psHours">On a free day I can study for about</label><output id="psHoursOut" for="psHours"></output>
            <input type="range" id="psHours" min="1" max="8" step="1" value="${W.hours}"><small id="psHoursNote"></small></div>
          <div class="ps-fit" role="radiogroup" aria-label="How to fit your sessions in">${[[1, 'Spread out', `Some on every free day, right up to ${end}.`, [55, 55, 55, 55, 55, 55, 55]], [0, 'Packed in', 'Full days from the start, so you finish early.', [100, 100, 100, 100, 0, 0, 0]]].map(([v, name, note, bars]) => `<button type="button" class="ps-fitb" role="radio" aria-checked="${W.spread === !!v}" data-fit="${v}"><span class="ps-bars" aria-hidden="true">${bars.map((h) => `<i style="--h:${h}%"></i>`).join('')}</span><b>${name}</b><span>${note}</span></button>`).join('')}</div>
        </div></div>
        <p class="ps-count" id="psCount" aria-live="polite"></p>${nav(true, 'Build my calendar')}</div>`;
      // a finger held on a day can then drag any way without the page scrolling
      $('#psFree').addEventListener('touchmove', (e) => { if (drag && drag.held && e.cancelable) e.preventDefault(); }, { passive: false });
      $('#psFree').addEventListener('contextmenu', (e) => e.preventDefault());
      paintFree();
    } else {
      body.innerHTML = `<div class="ps-build"><h2 id="psTitle" tabindex="-1">Building your calendar</h2><p class="ps-hint" id="psStatus" aria-live="polite">Reading your subjects</p>
        <div class="ps-build-cal" id="psBuildCal">${weeksHtml(() => [])}</div><div class="ps-result" id="psResult" hidden></div></div>`;
    }
    const h = $('#psTitle'); if (h) h.focus({ preventScroll: true });
    stage.scrollTop = 0;
  }
  // the tier list: confidence in each subject, which the Revision schedule turns into its share of the sessions
  const TIERS = [[1, 'Confident', 'Fewest sessions'], [2, 'Getting there', 'A fair share'], [3, 'Need work', 'Most sessions'], [0, 'Leave out', 'Not in this plan']];
  const tierOf = (id) => (W.plan.has(id) ? W.pri[id] || 2 : 0), tierName = (v) => TIERS.find((x) => x[0] === v)[1];
  let held = '';
  function paintTiers(focus) {
    const el = $('#psTiers'); if (!el) return;
    const mine = SUBJ.filter((s) => W.mine.has(s.id));
    el.classList.toggle('is-holding', !!held);
    el.innerHTML = TIERS.map(([v, name, note]) => `<div class="ps-tier" data-tier="${v}"><div class="ps-tier-name"><b>${name}</b><small>${note}</small></div>
      <div class="ps-tier-drop" role="group" aria-label="${name}">${mine.filter((s) => tierOf(s.id) === v).map((s) => `<button type="button" class="ps-chip${held === s.id ? ' is-held' : ''}" draggable="true" data-chip="${s.id}" style="--hue:${s.hue}" aria-pressed="${held === s.id}" aria-label="${esc(s.name)}: ${name}. Up and down arrows move it.">${esc(s.name)}</button>`).join('')}</div></div>`).join('');
    const n = TIERS.map(([v]) => mine.filter((s) => tierOf(s.id) === v).length), b = $('[data-ps="next"]', stage);
    $('#psCount').textContent = held ? `Now tap a tier for ${BY[held].name}.` : W.plan.size ? `${n[0]} confident · ${n[1]} getting there · ${n[2]} need work${n[3] ? ` · ${n[3]} left out` : ''}` : 'Put at least one subject in a tier above “Leave out”.';
    if (b) b.disabled = !W.plan.size;
    if (focus) { const c = $(`[data-chip="${focus}"]`, el); if (c) c.focus({ preventScroll: true }); }
  }
  function moveTo(id, v) { if (!W.mine.has(id)) return; if (v) { W.plan.add(id); W.pri[id] = v; } else W.plan.delete(id); held = ''; paintTiers(id); }
  function count1() { const n = W.mine.size, b = $('[data-ps="next"]', stage); $('#psCount').textContent = n ? `${plural(n, 'subject')} chosen` : 'Choose at least one subject.'; if (b) b.disabled = !n; }
  const endOf = () => (W.mode === 'mocks' ? W.mock : addDays(today(), W.weeks * 7));

  /* ---------- question 4: what is in the mocks, and how confident in each topic ---------- */
  const RATES = [[1, 'Weak'], [2, 'OK'], [3, 'Strong']];
  // The tour of this page, shown until it is finished or skipped (remembered in this browser). It has three steps and
  // each waits for the student to do the thing on the real list: untick a topic, rate one, then go on.
  const TIP = 'fresh:plan-tip5';   // a new number shows the tour once more to students who finished an older one
  /* The tour of the checklist page. A note points at one control at a time and says what it does; the student can use
     the control there and then, which moves the tour on, or press Next. A control that is not on the page (one
     subject only, nothing left to rate) is left out. */
  const TOUR = {
    tick: [(b) => { const li = $('.ps-mt:not(.is-out)', b); return li && $('.ps-mtick', li); }, (m) => `Untick a topic that is not ${m ? 'in your mock' : 'on your list'}`, 'Try it now. Your plan then spends its time on the topics that count.', 'Nothing to untick'],
    rate: [(b) => { const li = [...b.querySelectorAll('.ps-mt:not(.is-out)')].find((x) => !+x.dataset.c); return li && $('.ps-mrate', li); }, () => 'Rate each topic you keep', 'Tap Weak, OK or Strong. Weak topics come first and get more sessions, strong ones fewer.'],
    parts: [(b) => { const li = $('.ps-mt:not(.is-out)', b); return li && $('.ps-mchip', li); }, () => 'Leave out part of a topic', 'Open its parts and untick the ones you do not need.'],
    all: [(b) => $('.ps-mtools > .ps-seg', b), () => 'Tick or untick every topic', (b) => ($('[data-mall$="|g"]', b) ? 'GIS list goes back to the topics on the school’s mock list.' : 'Quicker when your test covers nearly everything, or only a few topics.')],
    fill: [(b) => $('.ps-mrest:not([hidden]) .ps-seg', b), () => 'Rate the rest in one tap', 'Every topic you have not rated yet gets the rating you tap here.'],
    pap: [(b) => $('.ps-mpap', b), () => 'Untick a paper you do not sit', 'Your plan then leaves out its practice papers.'],
    subj: [(b) => $('.ps-mrail', b), () => 'Each subject has its own page', 'Tap a subject to jump to it. A tick marks the ones you have finished.'],
    next: [(b) => $(':scope > .ps-nav [data-ps="next"]', b), () => 'Then go on', 'Once every ticked topic has a rating, this takes you to your next subject.'],
  };
  const ORDER = Object.keys(TOUR);
  let coach = (() => { try { return localStorage.getItem(TIP) !== '1'; } catch { return false; } })(), coachKey = ORDER[0], coachN = 1;   // coachN: how many steps the student has seen
  const hintHtml = (mocks) => `<p class="ps-hint"><b>Untick anything ${mocks ? 'that is not in your mock' : 'you do not need to revise'}</b>, then rate what is left. Weak topics come first and get more sessions, strong ones fewer. <button type="button" class="ps-how-link" data-coach="1">Show me how</button></p>`;
  // put the note beside the control it points at: under it, or over it for the button in the bar at the bottom
  function coachPlace() {
    const tip = $('.ps-tour', stage), el = $('.is-tourat', stage); if (!tip || !el) return;
    const host = tip.parentElement, h = host.getBoundingClientRect(), r = el.getBoundingClientRect(), w = tip.offsetWidth;
    const x = r.left - h.left + Math.min(r.width / 2, 72), left = Math.max(0, Math.min(h.width - w, x - 40));   // the arrow meets the start of a wide control
    tip.style.left = `${left}px`; tip.style.setProperty('--ax', `${Math.max(18, Math.min(w - 18, x - left))}px`);
    if (tip.classList.contains('is-up')) tip.style.bottom = `${h.bottom - r.top + 14}px`; else tip.style.top = `${r.bottom - h.top + 14}px`;
  }
  // draw the tour at its step, or the hint once it is over, without drawing the page again
  function coachDraw(show) {
    const box = $('.ps-q4', stage), slot = $('[data-coachslot]', stage); if (!box || !slot) return;
    const mocks = W.mode === 'mocks';
    box.querySelectorAll('.ps-tour').forEach((x) => x.remove());
    box.querySelectorAll('.is-tourat').forEach((x) => x.classList.remove('is-tourat'));
    if (!coach) { if (!$('.ps-hint', slot)) slot.innerHTML = hintHtml(mocks); return; }
    let el = TOUR[coachKey][0](box);
    while (!el && coachKey !== 'next') { coachKey = ORDER[ORDER.indexOf(coachKey) + 1]; el = TOUR[coachKey][0](box); }   // a control that is not here: the next one
    if (!el) return;
    const [, name, say, skip] = TOUR[coachKey], note = typeof say === 'function' ? say(box) : say, last = coachKey === 'next', up = !!el.closest('.ps-nav');
    const said = `Step ${coachN} of ${coachN + ORDER.slice(ORDER.indexOf(coachKey) + 1).filter((k) => TOUR[k][0](box)).length}`;   // this one and the ones still to come
    slot.innerHTML = `<p class="visually-hidden">${said}: ${esc(name(mocks))}. ${esc(note)}</p>`;   // read out; the note itself is drawn beside the control
    const tip = document.createElement('section');
    tip.className = `ps-tour${up ? ' is-up' : ''}`; tip.setAttribute('aria-label', 'How this page works');
    tip.innerHTML = `<i class="ps-tour-arrow" aria-hidden="true"></i><small>${said}</small><b>${esc(name(mocks))}</b><span>${esc(note)}</span>
      <p>${last ? '<button type="button" class="ps-btn" data-coach="0">Got it</button>' : `<button type="button" class="ps-btn" data-coach="next">${skip || 'Next'}</button><button type="button" class="ps-how-link" data-coach="0">Skip the tour</button>`}</p>`;
    (up ? el.closest('.ps-nav') : box).append(tip); el.classList.add('is-tourat');
    coachPlace();
    // a new step: bring the control and its note into view when they are off the screen or under the bar at the bottom
    if (show && !up) { const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom + tip.offsetHeight + 24 > innerHeight - 96) el.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' }); }
  }
  // on to the next step, or (end) out of the tour for good
  function coachGo(end) {
    if (!coach) return;
    if (end || coachKey === 'next') { coach = false; coachKey = ORDER[0]; coachN = 1; try { localStorage.setItem(TIP, '1'); } catch { /* it comes back next visit */ } } else { coachKey = ORDER[ORDER.indexOf(coachKey) + 1]; coachN++; }
    coachDraw(true);
  }
  // the student used the control a step points at: on to the next one
  const coachDid = (k) => { if (coach && coachKey === k) coachGo(); };
  // after anything on the page changed: the control may have moved, or gone (then the tour moves on)
  let coachTick = 0;
  function coachSync() {
    cancelAnimationFrame(coachTick);
    coachTick = requestAnimationFrame(() => { const el = $('.is-tourat', stage); if (!coach || !el) return; if (el.offsetParent === null || el.closest('[hidden]')) coachDraw(false); else coachPlace(); });
  }
  stage.addEventListener('click', coachSync); stage.addEventListener('change', coachSync); addEventListener('resize', coachSync);
  // a subject's topics, less any an old syllabus had (revision-data.js `gone`)
  const gone = (sid, i) => ((BY[sid] || {}).gone || []).includes(+i);
  // the GIS mock list, less topics an old syllabus had
  const offNow = (sid) => SYL.off(sid).filter((id) => !gone(sid, id.split(':')[1].split('.')[0]));
  const tids = (s) => s.topics.map((_, i) => `${s.id}:${i}`).filter((_, i) => !(s.gone || []).includes(i));
  const partIds = (tid) => { const [sid, i] = tid.split(':'); return SYL.subs(sid, i).map((_, j) => `${tid}.${j}`); };
  const isIn = (id) => !W.skip.has(id);
  // the first time a subject is shown: what was saved before, or the GIS mock list
  function initMocks() {
    const R = getR();
    SUBJ.filter((s) => W.plan.has(s.id) && !W.init.has(s.id)).forEach((s) => {
      const m = R.topics[s.id] && typeof R.topics[s.id] === 'object' ? R.topics[s.id] : {}, no = (SYL.data[s.id] || {}).papersOff || [], all = s.papers.map((_, i) => i);
      const had = A.checked.includes(s.id) || Object.values(m).some((v) => +v === 4), preset = !had && W.mode === 'mocks', sub = R.subs[s.id];
      if (preset) offNow(s.id).forEach((id) => W.skip.add(id));
      tids(s).forEach((id) => {
        const v = +m[id] || 0, parts = partIds(id);
        if (had) { if (v === 4) [id, ...parts].forEach((x) => W.skip.add(x)); else parts.forEach((x) => { if (+m[x] === 4) W.skip.add(x); }); }
        // the rating: the topic checklist comes first (stuck is weak, got it is strong), then the last answer here
        const c = v === 1 ? 1 : v === 3 ? 3 : v === 2 ? (A.conf[id] === 3 ? 3 : 2) : A.conf[id] || 0;
        if (c) W.conf[id] = W.conf0[id] = c;
      });
      W.pap[s.id] = new Set(had && sub && Array.isArray(sub.papers) && sub.papers.length ? sub.papers.filter((i) => all.includes(i)) : preset ? all.filter((i) => !no.includes(i)) : all);
      W.preset[s.id] = preset && (offNow(s.id).length > 0 || no.length > 0);
      W.init.add(s.id);
    });
  }
  // a topic is in when it is ticked; ticking or unticking it does the same to all its parts
  function tickTopic(id, on) { [id, ...partIds(id)].forEach((x) => { if (on) W.skip.delete(x); else W.skip.add(x); }); }
  function tickPart(pid, on) {
    const tid = pid.slice(0, pid.lastIndexOf('.'));
    if (on) W.skip.delete(pid); else W.skip.add(pid);
    if (partIds(tid).some(isIn)) W.skip.delete(tid); else W.skip.add(tid);
  }
  function subState(s) {
    const ids = tids(s).filter(isIn), un = ids.filter((id) => !W.conf[id]).length, pap = W.pap[s.id] ? W.pap[s.id].size : 0;
    return { n: ids.length, un, pap, ok: ids.length > 0 && !un && pap > 0 };
  }
  // the subjects of question 4 in page order (the least confident first), and the next one still to do after a subject
  const subs4 = () => SUBJ.filter((x) => W.plan.has(x.id)).sort((x, y) => tierOf(y.id) - tierOf(x.id));
  const subAfter = (sid) => { const subs = subs4(), i = subs.findIndex((x) => x.id === sid); return subs.slice(i + 1).concat(subs.slice(0, i)).find((x) => !subState(x).ok) || null; };
  const partsText = (n, all) => (n && n < all ? `${n} of ${all} parts` : plural(all, 'part'));
  // one subject's list: a line for each topic (tick, parts, rating); each section is two lists, side by side on a wide screen
  function mockBody(s) {
    const P = SYL.data[s.id] || {}, head = Object.fromEntries((P.groups || []).map(([i, name]) => [i, name])), gis = W.mode === 'mocks' && (offNow(s.id).length > 0 || (P.papersOff || []).length > 0);
    const cuts = [...new Set([0, ...Object.keys(head).map(Number)])].filter((i) => i < s.topics.length).sort((a, b) => a - b);
    const row = (tp, i) => { const id = `${s.id}:${i}`, name = tp.split(' | ')[0], parts = SYL.subs(s.id, i);
      return `<li class="ps-mt" data-mt="${id}">
          <label class="ps-mtick"><input type="checkbox" data-mtop="${id}"><span>${esc(name)}</span></label>
          ${parts.length ? `<button type="button" class="ps-mchip" data-mparts="${id}" aria-expanded="false" aria-controls="mp-${s.id}-${i}"></button>` : ''}
          <span class="ps-mrate" role="group" aria-label="How confident are you in ${esc(name)}?">${RATES.map(([v, l]) => `<button type="button" data-mconf="${id}|${v}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')}</span>
          ${parts.length ? `<small class="ps-mleft" data-mleft hidden></small><ul class="ps-mparts" id="mp-${s.id}-${i}" hidden>${parts.map((x, j) => `<li><label><input type="checkbox" data-mpart="${id}.${j}"><span>${esc(x)}</span></label></li>`).join('')}</ul>` : ''}</li>`; };
    return `<div class="ps-mhead">${W.preset[s.id] ? `<p class="ps-mnote">Filled in from the ${esc(SYL.list)}. Check it against what your teacher said.</p>` : `<p class="ps-mnote ps-mfull" data-mfull hidden>Every topic is ticked. Untick the ones ${W.mode === 'mocks' ? 'that are not in your mock' : 'you do not need to revise'}.</p>`}
      <div class="ps-mtools"><span class="ps-seg" role="group" aria-label="Tick ${esc(s.name)} topics"><button type="button" data-mall="${s.id}|1">Tick all</button><button type="button" data-mall="${s.id}|0">Untick all</button>${gis ? `<button type="button" data-mall="${s.id}|g">GIS list</button>` : ''}</span>
        <span class="ps-mrest" data-mrest="${s.id}"><span></span><span class="ps-seg" role="group" aria-label="Rate the topics not rated yet">${RATES.map(([v, l]) => `<button type="button" data-mfill="${s.id}|${v}">${l}</button>`).join('')}</span></span></div>
      <div class="ps-mpap" role="group" aria-label="Papers you sit"><b>Papers</b>${s.papers.map((p, i) => `<label><input type="checkbox" data-mpap="${s.id}|${i}"${W.pap[s.id].has(i) ? ' checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div></div>
      ${cuts.map((a, k) => { const b = k + 1 < cuts.length ? cuts[k + 1] : s.topics.length, rows = s.topics.slice(a, b).map((tp, j) => ((s.gone || []).includes(a + j) ? '' : row(tp, a + j))).filter(Boolean), half = Math.ceil(rows.length / 2);
        if (!rows.length) return '';
        return `${head[a] ? `<h3 class="ps-mg">${esc(head[a])}</h3>` : ''}<div class="ps-mcols"><ul class="ps-ml">${rows.slice(0, half).join('')}</ul>${rows.length > 1 ? `<ul class="ps-ml">${rows.slice(half).join('')}</ul>` : ''}</div>`; }).join('')}`;
  }
  // show one topic's row as it is saved: its tick (a dash when only some parts are in), its rating and its parts
  function syncRow(id) {
    const li = $(`[data-mt="${id}"]`, stage); if (!li) return;
    const parts = partIds(id), on = isIn(id), n = parts.filter(isIn).length, box = $('[data-mtop]', li), chip = $('[data-mparts]', li);
    li.classList.toggle('is-out', !on); li.dataset.c = on ? W.conf[id] || 0 : ''; box.checked = on; box.indeterminate = on && n < parts.length;
    li.querySelectorAll('[data-mconf]').forEach((b) => { b.setAttribute('aria-pressed', on && W.conf[id] === +b.dataset.v); b.disabled = !on; });
    li.querySelectorAll('[data-mpart]').forEach((c) => { c.checked = isIn(c.dataset.mpart); });
    if (!chip) return;
    // the parts stay folded away: the button says how many are in, and a line names the ones left out
    const names = SYL.subs(...id.split(':')), off = on ? names.filter((_, j) => !isIn(parts[j])) : [], left = $('[data-mleft]', li);
    chip.textContent = partsText(on ? n : 0, parts.length); chip.classList.toggle('is-part', off.length > 0);
    left.hidden = !off.length; left.textContent = off.length ? `Left out: ${off.join(', ')}` : '';
  }
  // the page of one subject: its bar, what is left to do, and where the big button goes next
  function syncSub(sid) {
    const s = BY[sid], st = subState(s), box = $(`.ps-q4[data-msub="${sid}"]`, stage); if (!box) return;
    const rest = $(`[data-mrest="${sid}"]`, box), bar = $('[data-mbar]', box), chip = $(`[data-msubj="${sid}"]`, box), b = $('.ps-nav [data-ps="next"]', box), nx = subAfter(sid);
    const out = tids(s).length - st.n, full = $('[data-mfull]', box);
    if (full) full.hidden = out > 0;
    if (bar) bar.style.width = `${st.n ? Math.round(((st.n - st.un) / st.n) * 100) : 0}%`;
    box.classList.toggle('is-ok', st.ok);
    if (rest) { rest.hidden = !st.un; rest.firstElementChild.textContent = st.un === st.n ? 'Rate all as' : 'Rate the rest as'; }
    if (chip) { chip.classList.toggle('is-ok', st.ok); chip.lastElementChild.textContent = st.ok ? ', done' : ''; }
    $('#psCount').textContent = !st.n ? 'Tick at least one topic.' : !st.pap ? 'Tick at least one paper.' : `${st.un ? `${st.n - st.un} of ${st.n} rated` : `All ${plural(st.n, 'topic')} rated`}${out ? `, ${out} left out` : ''}`;
    // the button says what is missing, then where it goes: the next subject still to do, or on to the free days
    if (b) { b.disabled = !st.ok; b.textContent = !st.n ? 'Tick a topic' : !st.pap ? 'Tick a paper' : st.un ? `Rate ${st.un} more` : nx ? `Next: ${nx.name}` : 'Continue'; }
  }
  function fillBody(sid) { const b = $(`[data-mbody="${sid}"]`, stage); if (!b) return; b.innerHTML = mockBody(BY[sid]); tids(BY[sid]).forEach(syncRow); syncSub(sid); coachDraw(false); }
  // the sessions the plan needs now: the topics in the mocks by their ratings (FreshSlots.per) and two per paper
  const needNow = () => SUBJ.filter((s) => W.plan.has(s.id)).reduce((a, s) => a + (W.pap[s.id] ? W.pap[s.id].size : s.papers.length) * 2 + SL.topicSessions(W.pri[s.id] || 2, tids(s).filter(isIn).map((id) => ({ id, state: ({ 1: 1, 3: 2 })[W.conf[id]] || 0 })), tids(s).length), 0);
  // the free-days step: show which days are on, the hours, and what that adds up to
  const WDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function freeRange(a, b, on, base) { if (base) W.off = new Set(base); span(a, b).forEach((d) => { if (W.days.has(d)) { if (on) W.off.delete(d); else W.off.add(d); } }); paintFree(); }
  function paintFree() {
    const grid = $('#psFree'); if (!grid) return;
    let n = 0, all = 0;
    grid.querySelectorAll('[data-free]').forEach((b) => { const on = !W.off.has(b.dataset.free); all++; if (on) n++; if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', on); });
    $('#psFreeN').textContent = `${n} of ${plural(all, 'day')} free`;
    $('#psHoursOut').textContent = plural(W.hours, 'hour'); $('#psHours').setAttribute('aria-valuetext', `${plural(W.hours, 'hour')} a day`);
    $('#psHoursNote').textContent = W.hours === 1 ? 'One session of 45 minutes' : `${W.hours} sessions of 45 minutes, with a break between`;
    const ids = [...W.plan], s = slotsFor(Array(7).fill(W.hours * 60), today(), endOf(), LEN, BRK, W.off), need = needNow(), b = $('[data-ps="next"]', stage);
    // packed in: the days a full run takes, with the review sessions the schedule adds (one for every four topics)
    const full = Math.ceil(Math.min(s.sessions, need + ids.reduce((a, id) => a + Math.ceil(tids(BY[id]).filter(isIn).length / 4), 0)) / W.hours);
    if (b) b.disabled = !s.sessions;
    $('#psCount').innerHTML = !s.sessions ? 'Choose at least one free day.' : `<b>${plural(s.sessions, 'session')}</b> of 45 minutes on ${plural(s.days, 'free day')} before ${W.mode === 'mocks' ? 'your mocks' : nice(endOf(), { day: 'numeric', month: 'long' })}. ${s.sessions >= need ? (W.spread || full >= s.days ? 'That covers every topic and past paper, with time left to review.' : `That covers every topic and past paper, with reviews, in about ${plural(full, 'full day')}: about ${plural(s.days - full, 'free day')} stay spare.`) : `A full run of ${plural(ids.length, 'subject')} needs about ${need}, so some topics will share a session: more free days or more hours give them room.`}`;
  }

  function open(first) {
    const R = getR(), t = today(), keep = Object.keys(R.subs).filter((id) => BY[id]);
    // the first time, the subjects the student chose on the homepage (fresh-me, read through fresh-progress.js) are ticked
    const P = window.FreshProgress, me = P && P.read('fresh-me'), home = me && Array.isArray(me.subjects) ? [...new Set(me.subjects.map(P.planId).filter((id) => id && BY[id]))] : [];
    const mine = A.mine.length ? A.mine : keep.length ? keep : home;
    W = { mine: new Set(mine), mode: A.mode, weeks: A.weeks, pace: A.pace, hours: A.hours, spread: A.spread, off: new Set(A.off), days: new Set(), pri: Object.assign({}, A.pri), plan: new Set(A.plan.length ? A.plan : keep),
      mock: A.mode === 'mocks' && A.end > t ? A.end : isDay(R.setup.mock) && R.setup.mock > t && !isOwn() ? R.setup.mock : GIS_MOCKS.from > t ? GIS_MOCKS.from : '' };
    Object.assign(W, { skip: new Set(), conf: {}, conf0: {}, pap: {}, preset: {}, init: new Set(), seen4: false });   // question 4, filled by initMocks()
    W.seen = new Set(A.plan.length || keep.length ? mine : []);
    keep.forEach((id) => { if (!W.pri[id] && R.subs[id]) W.pri[id] = [1, 2, 3].includes(+R.subs[id].pri) ? +R.subs[id].pri : 2; });
    step = first ? 0 : 1; held = ''; backTo = document.activeElement;
    stage.classList.add('is-open'); root.classList.add('ps-open'); root.classList.remove('ps-first');
    document.querySelectorAll('body > :not(#psStage):not(script)').forEach((n) => { n.inert = true; });
    paint();
  }
  function close(skipped) {
    if (skipped && !A.done) { A.skipped = true; saveA(); }
    stage.classList.remove('is-open'); root.classList.remove('ps-open');
    document.querySelectorAll('body > :not(#psStage):not(script)').forEach((n) => { n.inert = false; });
    const toast = $('#plToast'); if (toast) toast.hidden = true;
    refresh();
    if (backTo && backTo.isConnected && backTo !== document.body) backTo.focus({ preventScroll: true }); else { const h = $('.pl-head h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  }

  // hand the answers to the Revision schedule and let it build: it re-reads its saved state, then its own form is sent
  function build() {
    const t = today(), a = { mode: W.mode, end: endOf(), pace: W.pace, hours: W.hours, spread: W.spread, off: [...W.off], plan: SUBJ.filter((s) => W.plan.has(s.id)).map((s) => s.id), pri: W.pri };
    if (W.seen4) {   // what is in the mocks and the ratings, for the subjects in the plan
      a.skip = [...W.skip]; a.conf0 = W.conf0; a.conf = {}; a.papers = {};
      a.plan.forEach((id) => { tids(BY[id]).forEach((x) => { if (W.conf[x]) a.conf[x] = W.conf[x]; }); a.papers[id] = [...(W.pap[id] || [])].sort((x, y) => x - y); });
    }
    const json = JSON.stringify(compose(read(RKEY), a, t, SUBJ));
    try { localStorage.setItem(RKEY, json); } catch { return null; }
    A = cleanStart({ done: true, mode: a.mode, mine: [...W.mine], plan: a.plan, pri: a.pri, conf: a.conf || A.conf, checked: a.conf ? a.plan : A.checked, pace: a.pace, end: a.end, weeks: W.weeks, off: a.off.filter((d) => d < a.end), hours: a.hours, spread: a.spread }, SUBJ); saveA();
    window.dispatchEvent(new StorageEvent('storage', { key: RKEY, newValue: json }));
    const f = document.getElementById('rvSetup'); if (!f) return null;
    f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    window.scrollTo(0, 0);
    return getR();
  }
  function runBuild() {
    step = BUILD; paint();
    const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms)), status = (s) => { const el = $('#psStatus'); if (el) el.textContent = s; };
    const ids = SUBJ.filter((s) => W.plan.has(s.id)), topics = ids.reduce((a, s) => a + tids(s).filter(isIn).length, 0);
    (async () => {
      await wait(650); status(`Sorting ${plural(topics, 'topic')} from ${plural(ids.length, 'subject')}`);
      await wait(700);
      const R = build(), t = today();
      if (step !== BUILD) return;
      const left = R ? R.plan.filter((x) => !x.done && x.d >= t) : [];
      if (!left.length) {
        $('#psTitle').textContent = 'That did not fit'; status('');
        $('#psResult').hidden = false;
        $('#psResult').innerHTML = `<p class="ps-err">${R ? 'No study time fits before that date. Go back and pick a later date or a fuller week.' : 'The plan could not be built here. Open the Schedule tab and press “Make my schedule”.'}</p><div class="ps-nav"><button type="button" class="ps-btn ps-btn-2" data-ps="backlast">Back</button><button type="button" class="ps-btn" data-ps="done">Open my planner</button></div>`;
        return;
      }
      status(W.mode === 'mocks' ? 'Placing past papers before your mocks' : 'Spreading your subjects through each week');
      const byDay = {}; left.forEach((x) => { (byDay[x.d] = byDay[x.d] || []).push(BY[x.s].hue); });
      $('#psBuildCal').innerHTML = weeksHtml((k) => (byDay[k] || []).slice(0, 5));
      $('#psBuildCal').classList.add('is-filling');
      await wait(1900);
      if (step !== BUILD) return;
      const days = new Set(left.map((x) => x.d)).size, papers = left.filter((x) => x.k === 'paper').length, first = left[0], at = timesOf(R, first.d)[first.id];
      $('#psTitle').textContent = 'Your calendar is ready'; status('');
      $('#psResult').hidden = false;
      $('#psResult').innerHTML = `<ul class="ps-nums"><li><b>${left.length}</b><span>sessions</span></li><li><b>${days}</b><span>study days</span></li><li><b>${ids.length}</b><span>subject${ids.length === 1 ? '' : 's'}</span></li><li><b>${papers}</b><span>past papers</span></li></ul>
        <p class="ps-first-up">First up: <b>${esc(BY[first.s].name)}</b>, ${first.d === t ? 'today' : nice(first.d, { weekday: 'long', day: 'numeric', month: 'short' })}${at ? ` at ${at}` : ''}. ${esc(label(R, first))}.${left.length > 1 ? ` Your last session is on ${nice(left[left.length - 1].d, { weekday: 'long', day: 'numeric', month: 'long' })}.` : ''}</p>
        <div class="ps-nav"><span></span><button type="button" class="ps-btn ps-btn-big" data-ps="done">Open my planner</button></div>`;
      const b = $('[data-ps="done"]', stage); if (b) b.focus({ preventScroll: true });
    })();
  }

  /* ---------- rebuild my timetable: from today or with new answers; or reset the planner ---------- */
  function rebuildBox(show) {
    let d = $('#psRebuild');
    if (!d) {
      if (!show) return;
      d = document.createElement('dialog'); d.id = 'psRebuild'; d.className = 'ps-dlg'; d.setAttribute('aria-labelledby', 'psRebuildT');
      d.innerHTML = `<h2 id="psRebuildT">Rebuild my timetable</h2><div class="ps-dlg-opts">
        <button type="button" data-ps="rb:today"><b>Rebuild from today</b><span>Fits every session you have not done into your free days from today. Sessions you ticked, moved or added stay.</span></button>
        <button type="button" data-ps="rb:change"><b>Change my answers first</b><span>Go through the questions again: subjects, what is in your mocks, confidence, free days and hours. Ticked sessions stay.</span></button>
        <button type="button" class="is-reset" data-ps="rb:new"><b>Reset my planner</b><span>Clears your timetable, your ticks and your topic ratings, and takes you back to the Start page.</span></button>
      </div><button type="button" class="pl-chip" data-ps="rb:close">Cancel</button>`;
      d.addEventListener('click', (e) => { if (e.target === d) d.close(); });   // a click outside the box
      document.body.append(d);
    }
    if (!show) { if (d.open) d.close(); } else if (!d.open) d.showModal();
  }
  function rebuild(how) {
    if (how === 'new' && !confirm('Reset your planner? Your timetable, your ticks and your topic ratings are cleared, and you start again from the Start page. Your to-do tasks stay.')) return;
    rebuildBox(false);
    if (how === 'today') { const app = $('#rvApp'); if (app) { const b = document.createElement('button'); b.hidden = true; b.dataset.act = 'rebuild'; app.append(b); b.click(); b.remove(); } refresh(); return; }
    // a reset is a first visit again: no schedule, no answers, and the Start page
    if (how === 'new') { patchR((o) => { Object.keys(o).forEach((k) => { delete o[k]; }); }); A = cleanStart(null, SUBJ); saveA(); open(true); }
    if (how === 'change') open(false);
  }

  /* ---------- changes written into the Revision schedule's saved state ---------- */
  // it re-reads its state on a storage event and redraws itself
  function patchR(fn) {
    const o = read(RKEY); if (!o || typeof o !== 'object') return false;
    fn(o); const json = JSON.stringify(o);
    try { localStorage.setItem(RKEY, json); } catch { return false; }
    window.dispatchEvent(new StorageEvent('storage', { key: RKEY, newValue: json }));
    return true;
  }
  // put a session into a time slot; every session of that day then remembers its slot, so nothing else shifts
  function placeSession(id, at) {
    const R = getR(), x = R.plan.find((y) => y.id === id); if (!x) return false;
    const map = SL.place(R.plan, x.d, startOf(R, x.d), id, at);
    const ok = patchR((o) => { (Array.isArray(o.plan) ? o.plan : []).forEach((y) => { if (y && map[y.id] != null) y.at = map[y.id]; }); });
    if (ok && window.FreshRemind) window.FreshRemind.check();
    return ok;
  }
  // tick a session on the Overview: as in the schedule, its unrated topics become "nearly"
  function tickSession(id, on) {
    patchR((o) => {
      const x = (Array.isArray(o.plan) ? o.plan : []).find((y) => y && y.id === id); if (!x) return;
      x.done = !!on;
      if (on && Array.isArray(x.t)) x.t.forEach((tid) => { const sid = String(tid).split(':')[0]; o.topics = o.topics && typeof o.topics === 'object' ? o.topics : {}; const m = o.topics[sid] = o.topics[sid] && typeof o.topics[sid] === 'object' ? o.topics[sid] : {}; if (!m[tid]) m[tid] = 2; });
    });
  }

  /* ---------- events ---------- */
  function validStep() {
    if (step === 2 && W.mode === 'mocks') {
      const v = $('#psMock').value; W.mock = v;
      if (!isDay(v) || v <= today()) { const e = $('#psErr'); e.textContent = 'Choose the day your mocks start. It must be after today.'; e.hidden = false; $('#psMock').focus(); return false; }
    }
    // a subject new to the list goes into the plan; one taken off the list leaves it
    if (step === 1) { W.mine.forEach((id) => { if (!W.seen.has(id)) { W.seen.add(id); W.plan.add(id); } }); [...W.plan].forEach((id) => { if (!W.mine.has(id)) W.plan.delete(id); }); }
    return true;
  }
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-psday]'); if (d) { sel = d.dataset.psday; moving = ''; if (sel.slice(0, 7) !== ym) ym = sel.slice(0, 7); home(); const b = $(`[data-psday="${sel}"]`); if (b) b.focus({ preventScroll: true }); return; }
    const del = e.target.closest('[data-psdel]'); if (del) { if (TK()) TK().remove(del.dataset.psdel); home(); const i = $('#psTask'); if (i) i.focus({ preventScroll: true }); return; }
    const pick = e.target.closest('[data-pick]'); if (pick) { const id = pick.dataset.pick; W.mine.has(id) ? W.mine.delete(id) : W.mine.add(id); pick.setAttribute('aria-pressed', W.mine.has(id)); count1(); return; }
    const mode = e.target.closest('[data-mode]'); if (mode) { W.mode = mode.dataset.mode; if ($('#psMock')) W.mock = $('#psMock').value; paint(); $(`[data-mode="${W.mode}"]`).focus({ preventScroll: true }); return; }
    const wk = e.target.closest('[data-weeks]'); if (wk) { W.weeks = +wk.dataset.weeks; wk.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === wk)); return; }
    const chip = e.target.closest('[data-chip]'); if (chip) { held = held === chip.dataset.chip ? '' : chip.dataset.chip; paintTiers(chip.dataset.chip); return; }
    const tier = e.target.closest('.ps-tier'); if (tier) { if (held) moveTo(held, +tier.dataset.tier); return; }
    const mc = e.target.closest('[data-mconf]'); if (mc) { const [id, v] = mc.dataset.mconf.split('|'); W.conf[id] = +v; syncRow(id); syncSub(id.split(':')[0]); coachDid('rate'); return; }
    const mp = e.target.closest('[data-mparts]');   // show or hide the parts of a topic
    if (mp) { const ul = document.getElementById(mp.getAttribute('aria-controls')), on = mp.getAttribute('aria-expanded') !== 'true'; mp.setAttribute('aria-expanded', on); if (ul) ul.hidden = !on; coachDid('parts'); return; }
    const ma = e.target.closest('[data-mall]');
    if (ma) { const [sid, v] = ma.dataset.mall.split('|'), s = BY[sid], no = (SYL.data[sid] || {}).papersOff || [];
      tids(s).forEach((id) => tickTopic(id, v !== '0'));
      if (v === 'g') { offNow(sid).forEach((id) => W.skip.add(id)); W.pap[sid] = new Set(s.papers.map((_, i) => i).filter((i) => !no.includes(i))); }
      fillBody(sid); coachDid('all'); const again = $(`[data-mall="${ma.dataset.mall}"]`, stage); if (again) again.focus({ preventScroll: true }); return; }
    const mf = e.target.closest('[data-mfill]');
    if (mf) { const [sid, v] = mf.dataset.mfill.split('|'); tids(BY[sid]).filter((id) => isIn(id) && !W.conf[id]).forEach((id) => { W.conf[id] = +v; syncRow(id); }); syncSub(sid); coachDid('fill'); const n = $('.ps-q4 > .ps-nav [data-ps="next"]', stage); if (n && !n.disabled) n.focus({ preventScroll: true }); return; }
    const ms = e.target.closest('[data-msubj]'); if (ms) { W.sub = ms.dataset.msubj; paint(); coachDid('subj'); return; }   // jump to a subject's page
    const co = e.target.closest('[data-coach]');   // the tour of the checklist page: next step, skip it, or show it again
    if (co) { const v = co.dataset.coach; if (v === '1') { coach = true; coachKey = ORDER[0]; coachN = 1; coachDraw(true); } else coachGo(v !== 'next'); const f = $('.ps-tour button', stage) || $('[data-coachslot] button', stage); if (f) f.focus({ preventScroll: true }); return; }
    const fday = e.target.closest('[data-free]');   // from the keyboard (a tap or a drag is handled as it happens, below)
    if (fday) { if (eat) { eat = false; return; } const k = fday.dataset.free; if (e.shiftKey && lastFree) freeRange(lastFree, k, lastOn); else { lastOn = W.off.has(k); freeRange(k, k, lastOn); } lastFree = k; return; }
    const fwd = e.target.closest('[data-fwd]'); if (fwd) { const ds = [...W.days].filter((d) => parseDay(d).getDay() === +fwd.dataset.fwd), on = ds.some((d) => W.off.has(d)); ds.forEach((d) => { if (on) W.off.delete(d); else W.off.add(d); }); paintFree(); return; }
    const fall = e.target.closest('[data-fall]'); if (fall) { W.off = new Set(fall.dataset.fall === '1' ? [] : W.days); paintFree(); return; }
    const fit = e.target.closest('[data-fit]'); if (fit) { W.spread = fit.dataset.fit === '1'; stage.querySelectorAll('[data-fit]').forEach((b) => b.setAttribute('aria-checked', b === fit)); paintFree(); return; }
    // the day's time slots: pick a session up, put it into a slot, show the whole day, reminders on and off
    const tp = e.target.closest('[data-ttpick]'); if (tp) { moving = tp.dataset.ttpick; home(); const c = $('[data-tt="cancel"]'); if (c) c.focus({ preventScroll: true }); return; }
    const tu = e.target.closest('[data-ttput]');
    if (tu) { const id = moving, m = +tu.dataset.ttput; moving = ''; if (id && placeSession(id, m) && FP().toast) FP().toast(`Moved to ${SL.clock(m)}.`); refresh(); const b = id && $(`[data-ttpick="${CSS.escape(id)}"]`); if (b) b.focus({ preventScroll: true }); return; }
    const tt = e.target.closest('[data-tt]');
    if (tt) {
      const v = tt.dataset.tt, id = moving, again = () => { const b = $(`[data-tt="${v}"]`); if (b) b.focus({ preventScroll: true }); };
      if (v === 'cancel') { moving = ''; home(); const b = $(`[data-ttpick="${CSS.escape(id)}"]`); if (b) b.focus({ preventScroll: true }); }
      else if (v === 'ok') {   // the times are set: every session of the day keeps its slot, and the day closes up round them
        const R = getR(), xs = R.plan.filter((x) => x.d === sel), map = slotsOf(R, sel);
        patchR((o) => { (Array.isArray(o.plan) ? o.plan : []).forEach((y) => { if (y && map[y.id] != null) y.at = map[y.id]; }); });
        setDay(sel, xs); if (FP().toast) FP().toast('Times confirmed.'); refresh(); const b = $('[data-tt="edit"]'); if (b) b.focus({ preventScroll: true });
      }
      else if (v === 'edit') { setDay(sel, null); home(); const b = $('[data-tt="ok"]'); if (b) b.focus({ preventScroll: true }); }
      else if (v === 'allow' && window.FreshRemind) window.FreshRemind.ask().then(() => { home(); const b = $('[data-tt="remind"]'); if (b) b.focus({ preventScroll: true }); });
      else if (v === 'remind' && window.FreshRemind) window.FreshRemind.set(window.FreshRemind.state() === 'off').then(() => { home(); again(); });
      return;
    }
    const a = e.target.closest('[data-ps]'); if (!a) return;
    const act = a.dataset.ps;
    if (act === 'setup') open(!A.done && !getR().plan.length);
    else if (act === 'change') open(false);
    else if (act === 'rebuild') rebuildBox(true);
    else if (act.startsWith('rb:')) rebuild(act.slice(3));
    else if (act === 'days') { open(false); if (W.plan.size && isDay(endOf()) && endOf() > today()) { step = LAST; paint(); } }   // straight to the free-days calendar
    else if (act === 'skip') close(true);
    else if (act === 'next') {
      if (!validStep()) return;
      if (step === 4) coachDid('next');   // going on is the tour's last step
      if (step === 4) { const nx = subState(BY[W.sub]).ok ? subAfter(W.sub) : BY[W.sub]; if (nx) { W.sub = nx.id; paint(); return; } }   // the next subject's page
      if (step === 3) W.sub = '';
      if (step === LAST) runBuild(); else { step++; paint(); }
    }
    else if (act === 'back') {
      if (step === 2 && $('#psMock')) W.mock = $('#psMock').value;
      if (step === 4) { const subs = subs4(), i = subs.findIndex((x) => x.id === W.sub); if (i > 0) { W.sub = subs[i - 1].id; paint(); return; } }
      step--; paint();
    }
    else if (act === 'backlast') { step = LAST; paint(); }
    else if (act === 'done') { close(false); FP().showTab('home'); window.scrollTo(0, 0); requestAnimationFrame(() => window.scrollTo(0, 0)); const m = $('.pl-main'); if (m && !calm.matches) { m.classList.remove('ps-arrive'); void m.offsetWidth; m.classList.add('ps-arrive'); } }
    else if (act.startsWith('tab:')) { FP().showTab(act.slice(4)); window.scrollTo({ top: 0 }); }
    else if (act.startsWith('month:')) { const n = +act.slice(6); if (n) ym = addMonths(ym, n); else { ym = today().slice(0, 7); sel = today(); } home(); const b = $(`[data-ps="${act}"]`); if (b) b.focus({ preventScroll: true }); }
    else if (act === 'openday') openDay(sel);
    else if (act === 'movelate') { if (TK()) TK().moveLate(); home(); const i = $('#psTask'); if (i) i.focus({ preventScroll: true }); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && moving) { const id = moving; moving = ''; home(); const b = $(`[data-ttpick="${CSS.escape(id)}"]`); if (b) b.focus({ preventScroll: true }); } });
  // ticking a session or a task, and adding a task, on the Overview's day
  document.addEventListener('change', (e) => {
    const c = e.target.closest && e.target.closest('[data-pstick], [data-pstask]'); if (!c) return;
    if (c.dataset.pstick) tickSession(c.dataset.pstick, c.checked); else if (TK()) TK().done(c.dataset.pstask, c.checked);
    refresh();
  });
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'psAdd') return;
    e.preventDefault(); const i = $('#psTask');
    if (!TK() || !TK().add(sel, i.value)) { i.focus(); return; }
    i.value = ''; home(); $('#psTask').focus({ preventScroll: true });
  });
  // question 4: ticking a topic, a part of a topic or a paper
  stage.addEventListener('change', (e) => {
    const t = e.target, d = t.dataset || {};
    if (d.mtop) { tickTopic(d.mtop, t.checked); syncRow(d.mtop); syncSub(d.mtop.split(':')[0]); if (!t.checked) coachDid('tick'); }
    else if (d.mpart) { tickPart(d.mpart, t.checked); syncRow(d.mpart.slice(0, d.mpart.lastIndexOf('.'))); syncSub(d.mpart.split(':')[0]); }
    else if (d.mpap) { const [sid, i] = d.mpap.split('|'); if (t.checked) W.pap[sid].add(+i); else W.pap[sid].delete(+i); syncSub(sid); coachDid('pap'); }
  });
  stage.addEventListener('keydown', (e) => {
    const chip = e.target.closest('[data-chip]');
    if (chip && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {   // move a subject up or down a tier
      e.preventDefault(); const order = TIERS.map((x) => x[0]), i = order.indexOf(tierOf(chip.dataset.chip)) + (e.key === 'ArrowUp' ? -1 : 1);
      if (i >= 0 && i < order.length) moveTo(chip.dataset.chip, order[i]); return;
    }
    const fd = e.target.closest('[data-free]');
    if (fd && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {   // move around the free-days calendar
      e.preventDefault(); const to = $(`[data-free="${addDays(fd.dataset.free, { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key])}"]`, stage); if (to) to.focus(); return;
    }
    if (e.key === 'Escape' && held) { const id = held; held = ''; paintTiers(id); return; }
    if (e.key === 'Escape' && step !== BUILD) { close(true); return; }
    if (e.key !== 'Tab') return;   // keep the keyboard inside the setup
    const f = [...stage.querySelectorAll('button:not([disabled]), input')].filter((n) => n.offsetParent !== null); if (!f.length) return;
    if (e.shiftKey && (document.activeElement === f[0] || !stage.contains(document.activeElement) || document.activeElement.tabIndex === -1)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  // free days: a tap changes one day, a drag changes every day from where it started to where it is now.
  // Touch: a sideways swipe drags at once (up and down still scrolls the page); a held finger can then drag any way.
  let drag = null, lastFree = '', lastOn = true, eat = false;
  stage.addEventListener('input', (e) => { if (e.target.id === 'psHours') { W.hours = HOURS.includes(+e.target.value) ? +e.target.value : 2; paintFree(); } });
  stage.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('[data-free]'); if (!b || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const k = b.dataset.free; eat = true;
    if (e.shiftKey && lastFree) { freeRange(lastFree, k, lastOn); lastFree = k; return; }
    drag = { a: k, cur: k, on: W.off.has(k), base: new Set(W.off), id: e.pointerId, touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY, held: false, did: false, timer: 0 };
    if (!drag.touch) { freeRange(k, k, drag.on, drag.base); return; }
    drag.timer = setTimeout(() => { if (!drag) return; drag.held = true; const g = $('#psFree'); if (g) g.classList.add('is-held'); freeRange(drag.a, drag.cur, drag.on, drag.base); }, 260);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
    if (drag.touch && !drag.held) { if (dx + dy > 8) clearTimeout(drag.timer); if (!drag.did && dx <= dy) return; }
    const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest && el.closest('[data-free]');
    if (!b || b.dataset.free === drag.cur) return;
    drag.cur = b.dataset.free; drag.did = true; freeRange(drag.a, drag.cur, drag.on, drag.base);
  });
  function dragEnd(e, cancelled) {
    if (!cancelled) setTimeout(() => { eat = false; }, 350);   // the click that follows a tap is not counted twice
    if (!drag || e.pointerId !== drag.id) return;
    clearTimeout(drag.timer); const g = $('#psFree'); if (g) g.classList.remove('is-held');
    if (cancelled) { W.off = drag.base; eat = false; paintFree(); }   // the page scrolled instead
    else { if (drag.touch && !drag.did && !drag.held) freeRange(drag.a, drag.a, drag.on, drag.base); lastFree = drag.cur; lastOn = drag.on; }
    drag = null;
  }
  stage.addEventListener('pointerup', (e) => dragEnd(e, false));
  stage.addEventListener('pointercancel', (e) => dragEnd(e, true));
  // dragging a subject into a tier
  let dragging = '';
  stage.addEventListener('dragstart', (e) => { const c = e.target.closest && e.target.closest('[data-chip]'); if (!c) return; dragging = c.dataset.chip; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragging); c.classList.add('is-drag'); });
  stage.addEventListener('dragend', () => { dragging = ''; stage.querySelectorAll('.is-drag, .is-over').forEach((n) => n.classList.remove('is-drag', 'is-over')); });
  stage.addEventListener('dragover', (e) => { const t = dragging && e.target.closest && e.target.closest('.ps-tier'); if (!t) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; stage.querySelectorAll('.ps-tier.is-over').forEach((n) => { if (n !== t) n.classList.remove('is-over'); }); t.classList.add('is-over'); });
  stage.addEventListener('drop', (e) => { const t = dragging && e.target.closest && e.target.closest('.ps-tier'); if (!t) return; e.preventDefault(); const id = dragging; dragging = ''; moveTo(id, +t.dataset.tier); });
  // anything ticked, added or rebuilt on the page, in another tab, or while away: show it here too
  ['click', 'change', 'submit'].forEach((ev) => document.addEventListener(ev, (e) => { if (e.target.closest && e.target.closest('.pl-body, .pl-backup')) later(); }));
  window.addEventListener('storage', (e) => { if (e.key === KEY) A = cleanStart(read(KEY), SUBJ); if ([KEY, RKEY, PKEY, null].includes(e.key)) later(); });
  document.addEventListener('planner:tab', later);
  document.addEventListener('planner:data', later);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) later(); });

  /* ---------- start ---------- */
  window.FreshStart = { open: () => open(false), tick: (id) => { tickSession(id, true); refresh(); },
    // for the reminders (planner-remind.js): today's sessions with their slots, and a way to bring one into view
    todays() { const R = getR(), t = today(), at = slotsOf(R, t); return R.plan.filter((x) => x.d === t).map((x) => ({ id: x.id, at: at[x.id], done: !!x.done, subject: BY[x.s].name, hue: BY[x.s].hue, label: label(R, x), len: +R.setup.len || LEN })); },
    showDay(id) {
      sel = today(); ym = sel.slice(0, 7); moving = ''; FP().showTab('home'); home();
      const box = id && $(`[data-pstick="${CSS.escape(id)}"]`), row = box && box.closest('.ps-slot'); if (!row) return;
      row.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' }); row.classList.add('is-flash'); setTimeout(() => row.classList.remove('is-flash'), 1800);
    } };
  // someone who already made a schedule in the Revision schedule tab is set up
  if (!A.done && getR().plan.length) { A.done = true; A.mine = Object.keys(getR().subs).filter((id) => BY[id]); A.plan = A.mine.slice(); saveA(); }
  refresh();
  if (!A.done && !A.skipped && !getR().plan.length) open(true); else root.classList.remove('ps-first');
})();
