/* Fresh Planner · Revision schedule (the "Revision schedule" tab of planner.html).
   A student picks the subjects they sit (and, for each, how much work it needs, its own mock date and the papers they
   sit), their study time for each day of the week, any busy days or holidays, and when the mocks start. It builds a
   day-by-day schedule of timed sessions: every syllabus topic (more sessions for a subject that needs work or a topic rated "stuck", fewer for one the student is confident in), then past papers, shared
   fairly between subjects and finishing each subject by its own mock. Sessions are ticked off and rated, which updates
   the topic checklist; sessions can be moved, removed or added by hand, and "Rebuild" fits what is left into the days
   that remain, keeping everything done, moved or added. Goals for the week come from the schedule; students add their
   own too. Export: a calendar file (.ics) and a printable schedule.
   Everything is saved in this browser only (localStorage key fresh:revision). Subjects: revision-data.js. */
(function () {
  'use strict';
  const SUBJ = window.FRESH_REVISION_SUBJECTS || [], OTHER = { id: 'other', name: 'Other', hue: '#6b7a86', url: './', topics: [], papers: [] };
  const BY = Object.fromEntries(SUBJ.map((s) => [s.id, s])); BY.other = OTHER;
  const SYL = window.FreshSyllabus || { left: () => [] };   // the parts of each topic (planner-syllabus.js)
  const SL = window.FreshSlots || { isSlot: () => false, inOrder: (xs) => xs };   // the day's time slots (planner-slots.js)
  const KEY = 'fresh:revision', MOCKS = '2027-01-11';
  if (!SUBJ.length) return;

  /* ---------- dates and times ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
  const between = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
  const today = () => dayKey(new Date());
  const mondayOf = (k) => addDays(k, -((parseDay(k).getDay() + 6) % 7));
  const nice = (k, o) => parseDay(k).toLocaleDateString('en-GB', o || { weekday: 'short', day: 'numeric', month: 'short' });
  const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const isTime = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const clock = (m) => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmtMin = (m) => { const h = Math.floor(m / 60); return h ? `${h}h${m % 60 ? ' ' + (m % 60) + 'm' : ''}` : `${m}m`; };
  const WEEK = [1, 2, 3, 4, 5, 6, 0], DAYN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MINS = [0, 30, 45, 60, 90, 120, 150, 180, 210, 240, 300, 360, 420, 480];
  const minOpts = (v) => MINS.map((m) => `<option value="${m}"${m === v ? ' selected' : ''}>${m ? fmtMin(m) : 'No study'}</option>`).join('');

  /* ---------- topics: the syllabus list plus the student's own ---------- */
  function topicsOf(sid) {
    const s = BY[sid]; if (!s) return [];
    return s.topics.map((t, i) => { const [name, n] = t.split(' | '); return { id: `${sid}:${i}`, name, n: +n || 1, gone: (s.gone || []).includes(i) }; })
      .filter((x) => !x.gone).concat((R.custom[sid] || []).map((c) => ({ id: c.id, name: c.name, n: 1, own: true })));
  }
  const topicName = (id) => { const t = topicsOf(id.split(':')[0]).find((x) => x.id === id); return t ? t.name : 'Topic'; };
  // the parts of a topic the student left out of their mocks in the setup (planner-start.js)
  const leftOut = (ids) => ids.flatMap((id) => SYL.left(R.topics[id.split(':')[0]], id));

  /* ---------- state ---------- */
  const SKIP = 4;   // topic states: 0 not started, 1 stuck, 2 nearly, 3 got it, 4 not in my mocks
  const fresh = () => ({ v: 2, setup: { from: today(), mock: MOCKS, len: 45, brk: 10, order: 'syllabus', per: 2, days: [180, 90, 90, 90, 90, 90, 180], tWd: '16:30', tWe: '10:00', busy: [], off: [], pack: false, subs: {} },
    topics: {}, custom: {}, plan: [], goals: [], view: 'setup' });
  function clean(o) {
    const out = fresh(); if (!o || typeof o !== 'object') return out;
    const s = o.setup || {}, S = out.setup;
    if (isDay(s.from)) S.from = s.from; if (isDay(s.mock)) S.mock = s.mock;
    if ([30, 45, 60].includes(+s.len)) S.len = +s.len; if ([0, 5, 10, 15].includes(+s.brk)) S.brk = +s.brk;
    if (['syllabus', 'weak'].includes(s.order)) S.order = s.order; if ([1, 2, 3].includes(+s.per)) S.per = +s.per;
    if (Array.isArray(s.days) && s.days.length === 7) S.days = s.days.map((m) => MINS.includes(+m) ? +m : 0);
    else if (s.wd !== undefined || s.we !== undefined) { S.days = [0, 1, 2, 3, 4, 5, 6].map((i) => (i === 0 || i === 6 ? +s.we : +s.wd) || 0).map((m) => MINS.includes(m) ? m : 90); if (/^[0-6]$/.test(String(s.off))) S.days[+s.off] = 0; }   // the first version
    if (isTime(s.tWd)) S.tWd = s.tWd; if (isTime(s.tWe)) S.tWe = s.tWe;
    if (Array.isArray(s.busy)) S.busy = s.busy.filter((b) => b && isDay(b.from) && isDay(b.to) && b.to >= b.from).slice(0, 40).map((b) => ({ id: String(b.id || uid()), from: b.from, to: b.to, min: MINS.includes(+b.min) ? +b.min : 0, why: typeof b.why === 'string' ? b.why.slice(0, 60) : '' }));
    // days the student took off on the free-days calendar (planner-start.js), and packed in instead of spread out
    if (Array.isArray(s.off)) S.off = [...new Set(s.off.filter(isDay))].sort().slice(0, 400); S.pack = !!s.pack;
    for (const [k, v] of Object.entries(s.subs || {})) {
      if (!BY[k] || k === 'other') continue; const x = typeof v === 'object' && v ? v : { pri: v };
      S.subs[k] = { pri: [1, 2, 3].includes(+x.pri) ? +x.pri : 2, exam: isDay(x.exam) ? x.exam : '', papers: Array.isArray(x.papers) ? x.papers.map(Number).filter((i) => i >= 0 && i < BY[k].papers.length) : BY[k].papers.map((_, i) => i) };
    }
    for (const [k, v] of Object.entries(o.topics || {})) if (BY[k] && v && typeof v === 'object') { out.topics[k] = {}; for (const [t, x] of Object.entries(v)) if ([0, 1, 2, 3, 4].includes(+x)) out.topics[k][t] = +x; }
    for (const [k, v] of Object.entries(o.custom || {})) if (BY[k] && Array.isArray(v)) out.custom[k] = v.filter((c) => c && typeof c.name === 'string' && c.name.trim()).slice(0, 40).map((c) => ({ id: String(c.id || `${k}:c${uid()}`), name: c.name.slice(0, 80) }));
    if (Array.isArray(o.plan)) out.plan = o.plan.filter((x) => x && isDay(x.d) && BY[x.s]).slice(0, 4000).map((x) => ({ id: String(x.id || uid()), d: x.d, s: x.s,
      k: ['topic', 'more', 'paper', 'review', 'own'].includes(x.k) ? x.k : 'topic', t: Array.isArray(x.t) ? x.t.map(String).slice(0, 6) : [], p: typeof x.p === 'string' ? x.p.slice(0, 120) : '',
      done: !!x.done, r: [1, 2, 3].includes(+x.r) ? +x.r : 0, pin: !!x.pin, ...(SL.isSlot(x.at) ? { at: x.at } : {}) }));   // at: the slot the student put it in
    if (Array.isArray(o.goals)) out.goals = o.goals.filter((g) => g && typeof g.text === 'string' && g.text.trim()).slice(0, 60).map((g) => ({ id: String(g.id || uid()), text: g.text.slice(0, 140), done: !!g.done }));
    out.picked = !!o.picked;
    out.view = ['today', 'days', 'topics', 'setup'].includes(o.view) ? o.view : (out.plan.length ? 'today' : 'setup');
    return out;
  }
  let R; try { R = clean(JSON.parse(localStorage.getItem(KEY))); } catch { R = fresh(); }
  let cur = today();   // the day shown on the Today view (the day switcher changes it)
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch { say('Could not save: this browser is blocking storage.'); } };
  const say = (msg) => { const t = document.getElementById('plToast'); if (!t) return; t.textContent = msg; t.hidden = false; clearTimeout(say.h); say.h = setTimeout(() => { t.hidden = true; }, 2800); };
  const subsOn = () => Object.keys(R.setup.subs).filter((k) => BY[k]).sort((a, b) => SUBJ.indexOf(BY[a]) - SUBJ.indexOf(BY[b]));
  const stateOf = (tid) => (R.topics[tid.split(':')[0]] || {})[tid] || 0;
  const setState = (tid, v) => { const sid = tid.split(':')[0]; (R.topics[sid] = R.topics[sid] || {})[tid] = v; };
  const kept = (x) => x.done || x.pin || x.k === 'own';
  const endOf = (sid) => { const e = (R.setup.subs[sid] || {}).exam; return e && e > R.setup.from ? e : R.setup.mock; };
  const lastDay = () => subsOn().reduce((a, k) => (endOf(k) > a ? endOf(k) : a), R.setup.mock);
  // a plan made for own study (planner-start.js) runs to an end date instead of mocks
  const ownStudy = () => { try { return JSON.parse(localStorage.getItem('fresh:plan-start')).mode === 'own'; } catch { return false; } };

  /* ---------- how much time a day has ---------- */
  function minutesOn(d, st = R.setup) {
    if (d.slice(5) === '12-25') return 0;   // Christmas Day is never booked
    if (st.off && st.off.includes(d)) return 0;   // not a free day
    const b = st.busy.find((x) => d >= x.from && d <= x.to); if (b) return b.min;
    return st.days[parseDay(d).getDay()] || 0;
  }
  const startOf = (d) => { const w = parseDay(d).getDay(); return toMin(w === 0 || w === 6 ? R.setup.tWe : R.setup.tWd); };

  /* ---------- building the schedule ---------- */
  function build() {
    const st = R.setup, t = today(), start = st.from > t ? st.from : t, subs = subsOn(), last = lastDay();
    const keep = R.plan.filter(kept);
    const covered = {}; keep.forEach((x) => x.t.forEach((id) => { covered[id] = (covered[id] || 0) + 1; }));
    const papersHad = {}; keep.filter((x) => x.k === 'paper').forEach((x) => { papersHad[x.s + '|' + x.p] = (papersHad[x.s + '|' + x.p] || 0) + 1; });
    // the slots: each day's time cut into sessions, less what is already kept on that day
    const slots = [];
    for (let d = start; d < last && slots.length < 3000; d = addDays(d, 1)) {
      const n = Math.floor((minutesOn(d) + st.brk) / (st.len + st.brk)) - keep.filter((x) => x.d === d).length;
      for (let i = 0; i < n; i++) slots.push(d);
    }
    const W = { 1: 0.75, 2: 1, 3: 1.45 }, rank = { 1: 0, 0: 1, 2: 2 };
    const Q = subs.map((sid) => {
      const learn = [], more = [], end = endOf(sid);
      let tps = topicsOf(sid).filter((tp) => ![3, SKIP].includes(stateOf(tp.id)));
      if (st.order === 'weak') tps = tps.slice().sort((a, b) => rank[stateOf(a.id)] - rank[stateOf(b.id)]);
      // the ratings decide a topic's sessions (FreshSlots.topicPlan): the subject's and the topic's own, evened out by the
      // subject's size, so a subject that needs work gets more than one the student is confident in
      const pri = [1, 2, 3].includes(+st.subs[sid].pri) ? +st.subs[sid].pri : 2, n = topicsOf(sid).filter((x) => !x.own).length;
      const items = tps.map((tp) => ({ id: tp.id, state: stateOf(tp.id), had: covered[tp.id] || 0 }));
      const tpl = SL.topicPlan ? SL.topicPlan(pri, items, n) : { learn: items.filter((x) => !x.had).map((x) => [x.id]), more: [] };
      tpl.learn.forEach((t) => learn.push({ k: 'topic', t }));
      tpl.more.forEach((t) => more.push({ k: 'more', t }));
      const papers = [];
      (st.subs[sid].papers || []).forEach((pi) => { const p = BY[sid].papers[pi]; for (let i = papersHad[sid + '|' + p] || 0; i < 2; i++) papers.push({ k: 'paper', p, t: [] }); });
      const elig = slots.filter((d) => d < end).length;
      return { sid, w: W[st.subs[sid].pri] || 1, learn, more, papers, end, elig };
    });
    const T = slots.length;
    // each subject's room: its fair share of the slots before its own mock
    const want = (q) => q.learn.length + q.more.length + q.papers.length;
    // (the rating is already in what each subject wants, so it is not counted twice)
    const tot = Q.reduce((a, q) => a + want(q), 0) || 1;
    Q.forEach((q) => { q.share = Math.min(q.elig, Math.max(want(q) ? 1 : 0, Math.round(T * want(q) / tot))); });
    // shares that cannot be used (an early mock, little to do) go to the others
    let spareShare = T - Q.reduce((a, q) => a + q.share, 0);
    Q.forEach((q) => { if (q.share > want(q)) { spareShare += q.share - want(q); q.share = want(q); } });
    for (const q of Q.slice().sort((a, b) => b.w - a.w)) { const add = Math.min(Math.max(0, spareShare), Math.max(0, Math.min(want(q), q.elig) - q.share)); q.share += add; spareShare -= add; }
    Q.forEach((q) => {
      q.review = [];
      if (want(q) <= q.share) return;
      // too little time: drop second sessions, keep one of each paper, pair topics up
      q.more = q.more.slice(0, Math.max(0, q.share - q.learn.length - q.papers.length));
      if (want(q) <= q.share) return;
      const keepP = Math.min(q.papers.length, Math.max(1, Math.floor(q.share / 4))); q.papers = q.papers.filter((p, i, a) => a.findIndex((x) => x.p === p.p) === i).slice(0, keepP);
      // pair topics up evenly: the groups differ by at most one topic
      const room = Math.min(q.learn.length, Math.max(1, q.share - q.papers.length - q.more.length)), g = [];
      for (let k = 0, i = 0; k < room; k++) { const j = Math.round((k + 1) * q.learn.length / room); g.push({ k: 'topic', t: [...new Set(q.learn.slice(i, j).flatMap((x) => x.t))].slice(0, 6) }); i = j; }
      q.learn = g;
    });
    // time to spare: a review session for every few topics
    const free = Math.max(0, T - Q.reduce((a, q) => a + want(q), 0)), wsum = Q.reduce((a, x) => a + x.w, 0) || 1;
    // (at most 2, 4 or 6 by the subject's rating, not by the length of its topic list)
    Q.forEach((q) => { const n = Math.min(Math.floor(free * q.w / wsum), { 1: 2, 2: 4, 3: 6 }[st.subs[q.sid].pri] || 4, Math.max(0, q.elig - want(q))); q.review = Array.from({ length: Math.max(0, n) }, () => ({ k: 'review', t: [] })); });
    // the queue: topics, second sessions spread through, past papers from about 55% of the way, reviews at the end
    Q.forEach((q) => {
      const items = q.learn.slice(), gap = q.more.length ? Math.max(2, Math.floor(items.length / q.more.length)) : 0;
      q.more.forEach((m, i) => items.splice(Math.min(items.length, (i + 1) * gap + i + 2), 0, m));
      const base = items.length; q.papers.forEach((p, i) => items.splice(Math.min(items.length, Math.round(base * (q.papers.length > 1 ? 0.55 + 0.45 * i / (q.papers.length - 1) : 1)) + i), 0, p));
      q.items = items.concat(q.review); q.total = q.items.length; q.used = 0; q.seen = 0;
    });
    const used = Math.min(T, Q.reduce((a, q) => a + q.total, 0));
    // spread over the whole period (or packed into the first days), then hand each slot to the subject furthest behind its own pace
    const pick = []; for (let i = 0; i < used; i++) pick.push(slots[st.pack ? i : Math.floor(i * T / Math.max(1, used))]);
    const plan = []; let dc = {}, day = '', prev = '';
    pick.forEach((d) => {
      if (d !== day) { dc = {}; day = d; prev = ''; }
      Q.forEach((q) => { if (d < q.end) q.seen++; });
      const open = Q.filter((q) => q.used < q.total && d < q.end); if (!open.length) return;
      const behind = (q) => q.total * q.seen / Math.max(1, Math.min(q.elig, used)) - q.used;
      const order = open.slice().sort((a, b) => behind(b) - behind(a) || (a.end < b.end ? -1 : 1));
      const q = order.find((x) => x.sid !== prev && (dc[x.sid] || 0) < st.per) || order.find((x) => (dc[x.sid] || 0) < st.per) || order[0];
      const it = q.items[q.used++]; dc[q.sid] = (dc[q.sid] || 0) + 1; prev = q.sid;
      plan.push({ id: uid(), d, s: q.sid, k: it.k, t: it.t, p: it.p || '', done: false, r: 0, pin: false });
    });
    const left = Q.reduce((a, q) => a + q.total - q.used, 0);
    R.plan = keep.concat(plan).sort((a, b) => a.d.localeCompare(b.d) || (kept(b) - kept(a)));
    return { sessions: plan.length, days: new Set(plan.map((x) => x.d)).size, left, slots: T };
  }

  /* ---------- off the Planner page (the Fresh homepage builds a plan from the student's strengths) ---------- */
  // The same saved state and the same build as the Planner's own "Build" and "Rebuild": nothing here is a copy.
  const app = document.getElementById('rvApp');
  if (!app) {
    window.FreshRevision = {
      load() { try { R = clean(JSON.parse(localStorage.getItem(KEY))); } catch { R = fresh(); } return R; },
      set(o) { R = clean(o); return R; },
      build() { const r = build(); save(); return r; },
      label, topicName,
    };
    return;
  }

  /* ---------- a session ---------- */
  function label(x) {
    if (x.k === 'own') return x.p || 'My own session';
    if (x.k === 'paper') return `${x.p}: past paper`;
    if (x.k === 'review') return 'Review your stuck and nearly topics';
    const own = x.k === 'topic' && window.FreshGo && window.FreshGo.title ? window.FreshGo.title(x) : '';   // "Revise The Cockroach"
    if (own) return own;
    const n = x.t.map(topicName);
    return (x.k === 'more' ? 'Exam questions: ' : '') + (n.length > 2 ? `${n.slice(0, 2).join(' · ')} +${n.length - 2} more` : n.join(' · '));
  }
  function hint(x) {
    if (x.k === 'own') return '';
    if (x.k === 'paper') return 'Do it timed, then mark it with the mark scheme. Rate any topic you lost marks on as stuck.';
    if (x.k === 'review') return 'Open the topic checklist: redo questions on your stuck topics and test yourself without notes.';
    if (x.k === 'more') return 'Exam-style questions on this topic, marked with the mark scheme. Rewrite anything you got wrong.';
    return 'Read your notes, make flashcards or a mind map, then try 5 to 10 exam questions without notes.';
  }
  // a subject's own mock of a paper on Fresh, where planner-links.js names one (`papers`)
  const mockOf = (x) => { const L = (window.FRESH_PLANNER_LINKS || {})[x.s]; return (L && L.papers && L.papers[x.p]) || ''; };
  const pastPapers = (s) => s.cam ? `https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-${s.cam}/past-papers/` : '';
  // clock times: each session's time slot (planner-slots.js). Without that file: the day's start time, then one
  // session after another with a break between.
  function timesOf(d) {
    if (SL.times) return SL.times(R.plan, d, startOf(d));
    const out = {}; let m = startOf(d);
    R.plan.filter((x) => x.d === d).forEach((x) => { out[x.id] = m; m += R.setup.len + R.setup.brk; });
    return out;
  }
  function sessionHtml(x, opts = {}) {
    const s = BY[x.s], t = today(), late = !x.done && x.d < t, at = (opts.times || timesOf(x.d))[x.id];
    const go = window.FreshGo ? window.FreshGo.html(x) : '';   // links to the topic's notes and questions (planner-go.js)
    return `<li class="rv-s${x.done ? ' is-done' : ''}${late ? ' is-late' : ''}" style="--hue:${s.hue}">
      <label class="rv-tick"><input type="checkbox" data-sdone="${x.id}"${x.done ? ' checked' : ''}><span class="visually-hidden">Done: ${esc(label(x))}</span></label>
      <div class="rv-s-main"><span class="rv-s-sub">${at != null ? `<time>${clock(at)}</time> · ` : ''}${esc(s.name)}${late ? ' · missed' : ''}${x.pin && x.k !== 'own' ? ' · moved' : ''}</span><b>${esc(label(x))}</b>
        ${(x.k === 'topic' || x.k === 'more') && !(window.FreshGo && window.FreshGo.title && window.FreshGo.title(x)) && leftOut(x.t).length ? `<small class="rv-left">Leave out: ${esc(leftOut(x.t).join(', '))}</small>` : ''}
        ${opts.full && hint(x) ? `<small>${esc(hint(x))}</small>` : ''}
        ${x.done && (x.k === 'topic' || x.k === 'more') ? `<span class="rv-rate" role="group" aria-label="How did it go?">${[[3, 'Got it'], [2, 'Nearly'], [1, 'Still stuck']].map(([v, l]) => `<button type="button" class="rv-r${v}${x.r === v ? ' is-on' : ''}" data-rate="${x.id}|${v}" aria-pressed="${x.r === v}">${l}</button>`).join('')}</span>` : ''}
        ${go}<span class="rv-links">${!go && x.s !== 'other' && s.url ? `<a href="${esc(s.url)}">Revise on Fresh</a>` : ''}${x.k === 'paper' && mockOf(x) ? `<a href="${esc(mockOf(x))}" target="_blank" rel="noopener">Mock paper on Fresh</a>` : ''}${pastPapers(s) && (x.k === 'paper' || opts.full) ? `<a href="${pastPapers(s)}" target="_blank" rel="noopener">Past papers</a>` : ''}</span>
      </div>
      <details class="rv-edit"><summary aria-label="Change this session">⋯</summary><div class="rv-edit-box">
        <label>Move to<input type="date" data-move="${x.id}" value="${x.d}" min="${t}"></label>
        <button type="button" class="pl-chip pl-danger" data-remove="${x.id}">Remove</button></div></details></li>`;
  }

  /* ---------- views ---------- */
  const VIEWS = [['today', 'My day'], ['days', 'Whole schedule'], ['topics', 'Topic checklist'], ['setup', 'Set up']];
  let printing = false, picking = false;   // picking: the step between Set up and the schedule, where the student ticks the topics in their mocks
  function render() {
    if (!R.plan.length && (R.view === 'today' || R.view === 'days')) R.view = 'setup';
    const nav = `<div class="rv-nav" role="tablist" aria-label="Revision schedule">${VIEWS.map(([k, l]) => `<button type="button" role="tab" data-view="${k}" aria-selected="${R.view === k}"${!R.plan.length && (k === 'today' || k === 'days') ? ' disabled' : ''}>${l}</button>`).join('')}</div>`;
    if (picking) { app.innerHTML = vPick(); return; }
    app.innerHTML = nav + (R.view === 'today' ? vToday() : R.view === 'days' ? vDays() : R.view === 'topics' ? vTopics() : vSetup());
    if (R.view === 'setup') countSetup();
  }

  function vSetup() {
    const st = R.setup, on = st.subs, t = today();
    return `<div class="pl-card rv-intro"><h2>${R.plan.length ? 'Change your schedule' : 'Make your revision schedule'}</h2>
      <p class="pl-note">Pick your subjects and your time. Fresh turns every syllabus topic and past paper into timed sessions, day by day, shared fairly between your subjects and finished before each mock. ${R.plan.length ? '<b>Rebuilding keeps every session you have done, moved or added yourself.</b>' : 'You can change anything later.'}</p></div>
    <form id="rvSetup">
      <section class="pl-card"><h2>1 · Your mocks and sessions</h2>
        <div class="rv-fields">
          <label>${ownStudy() ? 'Plan ends' : 'Mocks start'}<input type="date" name="mock" value="${st.mock}" min="${t}" required>${ownStudy() ? '' : '<small>GIS mocks: 11 to 22 January 2027</small>'}</label>
          <label>Start revising from<input type="date" name="from" value="${st.from < t ? t : st.from}" min="${t}" required></label>
          <label>Each session lasts<select name="len">${[30, 45, 60].map((m) => `<option value="${m}"${m === st.len ? ' selected' : ''}>${m} minutes</option>`).join('')}</select></label>
          <label>Break between sessions<select name="brk">${[0, 5, 10, 15].map((m) => `<option value="${m}"${m === st.brk ? ' selected' : ''}>${m ? m + ' minutes' : 'No break'}</option>`).join('')}</select></label>
          <label>Topic order<select name="order"><option value="syllabus"${st.order === 'syllabus' ? ' selected' : ''}>Syllabus order</option><option value="weak"${st.order === 'weak' ? ' selected' : ''}>Weakest topics first</option></select></label>
          <label>Fit the sessions in<select name="pack"><option value="0"${st.pack ? '' : ' selected'}>Spread out over all my days</option><option value="1"${st.pack ? ' selected' : ''}>Packed into the first days</option></select></label>
          <label>Most sessions of one subject a day<select name="per">${[1, 2, 3].map((n) => `<option value="${n}"${n === st.per ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        </div></section>
      <section class="pl-card"><h2>2 · Your week</h2><p class="pl-note rv-tip">How long can you study each day? Pick a ready-made week or set each day yourself.</p>
        <span class="rv-quick"><button type="button" class="pl-chip" data-preset="light">Light</button><button type="button" class="pl-chip" data-preset="steady">Steady</button><button type="button" class="pl-chip" data-preset="intense">Intense</button></span>
        <div class="rv-week-grid">${WEEK.map((i) => `<label class="rv-wd${i === 0 || i === 6 ? ' is-we' : ''}"><span>${DAYN[i].slice(0, 3)}</span><select name="day${i}" aria-label="Study time on ${DAYN[i]}">${minOpts(st.days[i])}</select></label>`).join('')}</div>
        <div class="rv-fields rv-times"><label>School days: start at<input type="time" name="tWd" value="${st.tWd}" required></label><label>Weekends: start at<input type="time" name="tWe" value="${st.tWe}" required></label></div></section>
      <section class="pl-card"><h2>3 · Busy days and holidays</h2><p class="pl-note rv-tip">Add days with no study (a trip, a family day) or a different amount of time (more in the holidays). They override your week. Christmas Day is always left free.</p>
        <ul class="rv-busy">${st.busy.map((b) => `<li><b>${b.why ? esc(b.why) : 'Busy'}</b><span>${nice(b.from)}${b.to !== b.from ? ' to ' + nice(b.to) : ''} · ${b.min ? fmtMin(b.min) + ' a day' : 'no study'}</span><button type="button" class="pl-x" data-delbusy="${b.id}" aria-label="Remove ${esc(b.why || 'busy days')}">×</button></li>`).join('') || '<li class="pl-empty">None yet.</li>'}</ul>
        <div class="rv-busy-add"><label>From<input type="date" id="rvBFrom" min="${t}"></label><label>To<input type="date" id="rvBTo" min="${t}"></label><label>Study time<select id="rvBMin">${minOpts(0)}</select></label><label>What<input id="rvBWhy" maxlength="60" placeholder="e.g. Family trip"></label><button type="button" class="pl-btn pl-btn-2" data-act="addbusy">Add</button></div>
        <span class="rv-quick"><button type="button" class="pl-chip" data-hol="ny">New Year’s Day off</button></span>
        <p class="pl-note rv-tip rv-off">${(() => { const n = st.off.filter((d) => d >= t).length; return n ? `<b>${n} day${n === 1 ? '' : 's'}</b> marked as not free on your calendar.` : 'Away for a few days? Mark them on a calendar.'; })()} <button type="button" class="pl-chip" data-ps="days">Choose my free days</button></p></section>
      <section class="pl-card"><h2>4 · Your subjects</h2><p class="pl-note rv-tip">Tick each subject you sit. Set how much work it needs, its mock date if you know it (so it finishes in time) and the papers you sit.</p>
        <ul class="rv-subs">${SUBJ.map((s) => { const v = on[s.id]; return `<li class="rv-sub${v ? ' is-on' : ''}" style="--hue:${s.hue}">
          <label class="rv-sub-name"><input type="checkbox" name="sub" value="${s.id}"${v ? ' checked' : ''}><span><b>${esc(s.name)}</b><small>${s.code} · ${s.topics.length - (s.gone || []).length} topics</small></span></label>
          <div class="rv-sub-more"${v ? '' : ' hidden'}>
            <label>Needs<select name="pri-${s.id}">${[[3, 'Lots of work'], [2, 'Some work'], [1, 'Little work']].map(([k, l]) => `<option value="${k}"${((v || {}).pri || 2) === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
            <label>Its mock is on<input type="date" name="exam-${s.id}" value="${(v || {}).exam || ''}" min="${t}"></label>
            <fieldset><legend>Papers I sit</legend>${s.papers.map((p, i) => `<label class="rv-pp"><input type="checkbox" name="pp-${s.id}" value="${i}"${!v || v.papers.includes(i) ? ' checked' : ''}>${esc(p)}</label>`).join('')}</fieldset>
          </div></li>`; }).join('')}</ul></section>
      <div class="pl-card rv-go"><p class="rv-count" id="rvCount" aria-live="polite"></p>
        <div class="pl-row"><button type="submit" class="pl-btn">Next: choose your topics</button>${R.plan.length ? '<button type="button" class="pl-chip pl-danger" data-act="reset">Start again from scratch</button>' : ''}</div></div>
    </form>
    <details class="pl-card rv-backup"><summary>Back up your revision schedule</summary><p class="pl-note">Your schedule, ratings and goals live in this browser only. Save a backup file here and load it on another device.</p>
      <div class="pl-row"><button type="button" class="pl-btn pl-btn-2" data-act="export">Save a backup file</button><label class="pl-btn pl-btn-2 pl-file">Load a backup file<input type="file" id="rvImport" accept=".json,application/json"></label></div></details>`;
  }
  function vPick() {
    return `<form id="rvPick"><div class="pl-card rv-intro"><h2>Which topics will come up in your mocks?</h2>
      <p class="pl-note">Check what your teachers said is in each mock paper and untick anything that will not come up. Only ticked topics go into your schedule. Not sure? Leave them all ticked. You can change this later in the Topic checklist.</p></div>
      ${subsOn().map((sid) => { const s = BY[sid], tps = topicsOf(sid); return `<section class="pl-card rv-pick" style="--hue:${s.hue}" data-picksub="${sid}">
        <div class="pl-row"><h2><span class="rv-dot"></span> ${esc(s.name)}</h2><span class="rv-quick"><button type="button" class="pl-chip" data-pickall="${sid}|1">Tick all</button><button type="button" class="pl-chip" data-pickall="${sid}|0">Untick all</button></span></div>
        <ul class="rv-picklist">${tps.map((tp) => `<li><label class="rv-pp"><input type="checkbox" name="tp" value="${esc(tp.id)}"${stateOf(tp.id) === SKIP ? '' : ' checked'}>${esc(tp.name)}</label></li>`).join('')}</ul>
        <label class="rv-pickadd">A topic that is missing<input name="add-${sid}" maxlength="80" placeholder="Type it here (optional)" autocomplete="off"></label></section>`; }).join('')}
      <div class="pl-card rv-go"><div class="pl-row"><button type="submit" class="pl-btn">Make my schedule</button><button type="button" class="pl-chip" data-act="unpick">Back</button></div></div></form>`;
  }
  function readSetup(f) {
    const fd = new FormData(f), subs = {};
    fd.getAll('sub').forEach((k) => { if (BY[k]) subs[k] = { pri: +fd.get('pri-' + k) || 2, exam: fd.get('exam-' + k) || '', papers: fd.getAll('pp-' + k).map(Number) }; });
    return { ...R.setup, busy: R.setup.busy.slice(), off: (R.setup.off || []).slice(), pack: fd.get('pack') === '1', from: fd.get('from') || today(), mock: fd.get('mock') || MOCKS, len: +fd.get('len') || 45, brk: +fd.get('brk') || 0, order: fd.get('order') || 'syllabus', per: +fd.get('per') || 2,
      days: [0, 1, 2, 3, 4, 5, 6].map((i) => +fd.get('day' + i) || 0), tWd: isTime(fd.get('tWd')) ? fd.get('tWd') : '16:30', tWe: isTime(fd.get('tWe')) ? fd.get('tWe') : '10:00', subs };
  }
  function countSetup() {
    const f = document.getElementById('rvSetup'), out = document.getElementById('rvCount'); if (!f || !out) return;
    const s = readSetup(f), t = today(), start = s.from > t ? s.from : t, ks = Object.keys(s.subs);
    const last = ks.reduce((a, k) => (s.subs[k].exam > a ? s.subs[k].exam : a), s.mock); let slots = 0, days = 0;
    for (let d = start; d < last && days < 400; d = addDays(d, 1)) { const m = minutesOn(d, s); if (m) days++; slots += Math.floor((m + s.brk) / (s.len + s.brk)); }
    const need = ks.reduce((a, k) => { const n = BY[k].topics.length - (BY[k].gone || []).length; return a + (SL.topicSessions ? SL.topicSessions(s.subs[k].pri, Array.from({ length: n }, (_, i) => ({ id: i, state: 0 })), n) : n) + s.subs[k].papers.length * 2; }, 0);
    out.innerHTML = !ks.length ? 'Tick at least one subject above.' : s.mock <= start ? 'Your mocks must be after the day you start.' :
      `<b>${slots} sessions</b> on ${days} study days (${fmtMin(slots * s.len)}) for ${ks.length} subject${ks.length === 1 ? '' : 's'}, which need about <b>${need}</b>. ${slots >= need ? `That covers every topic${slots > need ? `, with ${slots - need} left for review` : ''}.` : `That is ${need - slots} short, so some topics will be paired up. More time, or rating topics you know as “got it”, will help.`}`;
  }

  function stats() {
    const t = today(), done = R.plan.filter((x) => x.done).length, all = R.plan.length;
    let streak = 0; for (let d = R.plan.some((x) => x.d === t && x.done) ? t : addDays(t, -1); R.plan.some((x) => x.d === d && x.done); d = addDays(d, -1)) streak++;
    return { done, all, streak, missed: R.plan.filter((x) => !x.done && x.d < t).length, left: between(t, R.setup.mock) };
  }
  function vToday() {
    const t = today(), S = stats(), mine = R.plan.filter((x) => x.d === cur), wk = mondayOf(cur), week = R.plan.filter((x) => x.d >= wk && x.d <= addDays(wk, 6));
    const pct = S.all ? Math.round(S.done / S.all * 100) : 0, next = R.plan.find((x) => x.d > cur && !x.done), times = timesOf(cur);
    const exams = subsOn().filter((k) => R.setup.subs[k].exam).map((k) => [k, R.setup.subs[k].exam]).filter(([, e]) => e >= t).sort((a, b) => a[1].localeCompare(b[1]));
    const strip = Array.from({ length: 7 }, (_, i) => addDays(wk, i)).map((k) => { const xs = R.plan.filter((x) => x.d === k), left = xs.filter((x) => !x.done).length;
      return `<button type="button" class="rv-dbtn${k === cur ? ' is-on' : ''}${k === t ? ' is-today' : ''}" data-day="${k}" aria-pressed="${k === cur}"><span>${nice(k, { weekday: 'short' })}</span><b>${parseDay(k).getDate()}</b><small>${xs.length ? (left ? left + ' to do' : 'done ✓') : '–'}</small></button>`; }).join('');
    const goals = subsOn().map((sid) => { const xs = week.filter((x) => x.s === sid); if (!xs.length) return ''; const d = xs.filter((x) => x.done).length;
      const names = [...new Set(xs.filter((x) => x.k === 'topic' || x.k === 'more').flatMap((x) => x.t.map(topicName)))], pp = xs.filter((x) => x.k === 'paper').length;
      return `<li class="rv-goal${d === xs.length ? ' is-done' : ''}" style="--hue:${BY[sid].hue}"><div><b>${esc(BY[sid].name)}</b><span>${names.length ? esc(names.slice(0, 3).join(', ')) + (names.length > 3 ? ` and ${names.length - 3} more` : '') : ''}${names.length && pp ? ' · ' : ''}${pp ? `${pp} past paper${pp === 1 ? '' : 's'}` : ''}</span></div><span class="rv-bar"><i style="width:${(d / xs.length * 100).toFixed(0)}%"></i></span><small>${d} / ${xs.length}</small></li>`; }).join('');
    return `<div class="rv-stats">
        <div class="pl-card rv-stat"><span>${ownStudy() ? 'Plan ends in' : 'Mocks in'}</span><b>${S.left > 0 ? S.left + ' day' + (S.left === 1 ? '' : 's') : S.left === 0 ? 'Today' : ownStudy() ? 'Ended' : 'Started'}</b><small>${exams.length ? `First: ${esc(BY[exams[0][0]].name)}, ${nice(exams[0][1])}` : nice(R.setup.mock, { weekday: 'short', day: 'numeric', month: 'long' })}</small></div>
        <div class="pl-card rv-stat"><span>Schedule done</span><b>${pct}%</b><small>${S.done} of ${S.all} sessions</small><span class="rv-bar"><i style="width:${pct}%"></i></span></div>
        <div class="pl-card rv-stat"><span>Streak</span><b>${S.streak} day${S.streak === 1 ? '' : 's'}</b><small>with a session ticked off</small></div>
      </div>
      ${!R.picked ? `<div class="pl-card rv-late rv-ask"><p><b>Which topics will come up in your mocks?</b> Tick the ones your teachers said are in each paper, and the schedule skips the rest.</p><span class="rv-quick"><button type="button" class="pl-btn" data-act="pick">Choose my topics</button><button type="button" class="pl-chip" data-act="nopick">All of them</button></span></div>` : ''}
      ${S.missed ? `<div class="pl-card rv-late"><p><b>${S.missed} missed session${S.missed === 1 ? '' : 's'}.</b> No problem: rebuild to fit ${S.missed === 1 ? 'it' : 'them'} into the days left. Everything done, moved or added stays.</p><button type="button" class="pl-btn" data-act="rebuild">Fit them back in</button></div>` : ''}
      <section class="pl-card">
        <div class="rv-daybar"><button type="button" class="pl-chip" data-day="${addDays(cur, -7)}" aria-label="Previous week">←</button><div class="rv-dstrip">${strip}</div><button type="button" class="pl-chip" data-day="${addDays(cur, 7)}" aria-label="Next week">→</button></div>
        <div class="pl-row rv-dayhead"><h2>${cur === t ? 'Today · ' : ''}${nice(cur, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>${cur !== t ? `<button type="button" class="pl-chip" data-day="${t}">Back to today</button>` : ''}<small class="rv-muted">${mine.length ? `${mine.filter((x) => x.done).length} of ${mine.length} done · ${fmtMin(mine.length * R.setup.len)}` : ''}</small></div>
        ${mine.length ? `<ul class="rv-list">${SL.inOrder(mine, times).map((x) => sessionHtml(x, { full: true, times })).join('')}</ul>` : `<p class="pl-empty">Nothing scheduled${cur === t ? ' today' : ' on this day'}.${next ? ` Next: <b>${esc(BY[next.s].name)}</b>, ${nice(next.d, { weekday: 'long', day: 'numeric', month: 'short' })}.` : ''}</p>`}
        ${mine.length && mine.every((x) => x.done) ? '<p class="rv-yay">Everything for this day is done. Well done.</p>' : ''}
        ${addOwnHtml(cur < t ? t : cur)}
      </section>
      <section class="pl-card"><h2>This week’s goals</h2>${goals ? `<ul class="rv-goals">${goals}</ul>` : '<p class="pl-empty">No sessions this week.</p>'}
        <h3 class="rv-h3">My own goals</h3>
        <form class="pl-add" id="rvGoal"><label class="visually-hidden" for="rvGoalText">New goal</label><input id="rvGoalText" maxlength="140" placeholder="e.g. Score 70% on a Chemistry Paper 4" autocomplete="off"><button class="pl-btn" type="submit">Add</button></form>
        <ul class="rv-mygoals">${R.goals.map((g) => `<li class="pl-task${g.done ? ' is-done' : ''}"><label><input type="checkbox" data-goal="${g.id}"${g.done ? ' checked' : ''}><span>${esc(g.text)}</span></label><button type="button" class="pl-x" data-delgoal="${g.id}" aria-label="Delete goal: ${esc(g.text)}">×</button></li>`).join('') || '<li class="pl-empty">Add a goal you want to reach before the mocks.</li>'}</ul>
      </section>`;
  }
  function addOwnHtml(d) {
    return `<details class="rv-own"><summary>+ Add my own session</summary><form class="rv-own-form" data-own>
      <label>Day<input type="date" name="d" value="${d}" min="${today()}" required></label>
      <label>Subject<select name="s">${subsOn().map((k) => `<option value="${k}">${esc(BY[k].name)}</option>`).join('')}<option value="other">Other</option></select></label>
      <label class="rv-own-what">What<input name="p" maxlength="120" placeholder="e.g. Finish chemistry homework" required></label><button class="pl-btn" type="submit">Add</button></form></details>`;
  }
  function vDays() {
    const t = today(), byWeek = {};
    R.plan.forEach((x) => { (byWeek[mondayOf(x.d)] = byWeek[mondayOf(x.d)] || []).push(x); });
    const weeks = Object.keys(byWeek).sort(), firstOpen = weeks.find((w) => addDays(w, 6) >= t);
    return `<div class="pl-card rv-tools"><p class="pl-note">Tick a session when it is done, then say how it went. Use <b>⋯</b> to move or remove one. Rebuild keeps everything done, moved or added.</p>
      <div class="pl-row"><button type="button" class="pl-btn pl-btn-2" data-act="ics">Add to my calendar</button><button type="button" class="pl-btn pl-btn-2" data-act="print">Print</button><button type="button" class="pl-chip" data-act="rebuild">Rebuild from today</button></div>
      ${addOwnHtml(t)}</div>` + weeks.map((w) => {
      const xs = byWeek[w], d = xs.filter((x) => x.done).length, days = [...new Set(xs.map((x) => x.d))].sort();
      return `<details class="pl-card rv-week${w === mondayOf(t) ? ' is-now' : ''}"${printing || w === firstOpen ? ' open' : ''}><summary><b>Week of ${nice(w, { day: 'numeric', month: 'long' })}</b><span>${d} / ${xs.length} done · ${fmtMin(xs.length * R.setup.len)}</span><span class="rv-bar"><i style="width:${(d / xs.length * 100).toFixed(0)}%"></i></span></summary>
        ${days.map((k) => { const tm = timesOf(k); return `<div class="rv-day${k === t ? ' is-today' : ''}"><h3>${k === t ? 'Today · ' : ''}${nice(k, { weekday: 'long', day: 'numeric', month: 'short' })}</h3><ul class="rv-list">${SL.inOrder(xs.filter((x) => x.d === k), tm).map((x) => sessionHtml(x, { times: tm })).join('')}</ul></div>`; }).join('')}</details>`;
    }).join('');
  }
  function vTopics() {
    const subs = subsOn();
    if (!subs.length) return '<p class="pl-empty">Choose your subjects in <b>Set up</b> first.</p>';
    const L = { 0: 'Not started', 1: 'Stuck', 2: 'Nearly', 3: 'Got it', 4: 'Not in my mocks' };
    return `<p class="pl-note rv-tip">Rate every topic. When you rebuild, <b>Stuck</b> topics get more sessions, <b>Got it</b> topics are left out, and topics <b>not in your mocks</b> are skipped, so your time goes where it matters.</p>` + subs.map((sid) => {
      const s = BY[sid], tps = topicsOf(sid), live = tps.filter((x) => stateOf(x.id) !== SKIP), n = live.filter((x) => stateOf(x.id) === 3).length, cov = new Set(R.plan.filter((x) => x.done && x.s === sid).flatMap((x) => x.t));
      const cnt = [3, 2, 1, 0, SKIP].map((v) => tps.filter((x) => stateOf(x.id) === v).length);
      return `<details class="pl-card rv-topics" style="--hue:${s.hue}"${subs.length === 1 || vTopics.open === sid ? ' open' : ''} data-sid="${sid}"><summary><span class="rv-dot"></span><b>${esc(s.name)}</b><span class="rv-mini">${cnt[0]} got it · ${cnt[1]} nearly · ${cnt[2]} stuck · ${cnt[3]} not started${cnt[4] ? ` · ${cnt[4]} skipped` : ''}</span><span class="rv-bar"><i style="width:${(n / Math.max(1, live.length) * 100).toFixed(0)}%"></i></span></summary>
        <div class="rv-links rv-top-links">${s.url ? `<a href="${esc(s.url)}">Revise ${esc(s.name)} on Fresh</a>` : ''}${pastPapers(s) ? `<a href="${pastPapers(s)}" target="_blank" rel="noopener">Cambridge ${s.code} past papers</a>` : ''}<button type="button" class="rv-linkbtn" data-allnew="${sid}">Reset ratings</button></div>
        <ol class="rv-tlist">${tps.map((tp) => { const v = stateOf(tp.id); return `<li class="rv-t is-${v}"><span class="rv-tname">${esc(tp.name)}${cov.has(tp.id) ? ' <i class="rv-cov">✓ revised</i>' : ''}${v !== SKIP && leftOut([tp.id]).length ? `<small class="rv-left">Left out: ${esc(leftOut([tp.id]).join(', '))}</small>` : ''}</span>
          <span class="rv-rate" role="group" aria-label="${esc(tp.name)}: ${L[v]}">${[[3, 'Got it'], [2, 'Nearly'], [1, 'Stuck'], [SKIP, 'Not in mocks']].map(([k, l]) => `<button type="button" class="rv-r${k}${v === k ? ' is-on' : ''}" data-topic="${tp.id}|${k}" aria-pressed="${v === k}">${l}</button>`).join('')}</span>
          ${tp.own ? `<button type="button" class="pl-x" data-deltopic="${tp.id}" aria-label="Remove ${esc(tp.name)}">×</button>` : ''}</li>`; }).join('')}</ol>
        <form class="pl-add" data-addtopic="${sid}"><label class="visually-hidden" for="rvT-${sid}">Add a topic to ${esc(s.name)}</label><input id="rvT-${sid}" maxlength="80" placeholder="Add your own topic" autocomplete="off"><button class="pl-btn pl-btn-2" type="submit">Add</button></form>
      </details>`;
    }).join('');
  }

  /* ---------- exports ---------- */
  function download(name, type, text) { const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([text], { type })); l.download = name; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 1000); }
  function ics() {
    const t = today(), xs = R.plan.filter((x) => !x.done && x.d >= t); if (!xs.length) { say('No sessions left to add.'); return; }
    const E = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), cache = {};
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fresh//Revision schedule//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Revision schedule'];
    xs.forEach((x) => { const tm = cache[x.d] = cache[x.d] || timesOf(x.d), a = tm[x.id], ds = x.d.replace(/-/g, '');
      lines.push('BEGIN:VEVENT', `UID:${x.id}@gisfresh.me`, `DTSTAMP:${stamp}`, `DTSTART:${ds}T${clock(a).replace(':', '')}00`, `DTEND:${ds}T${clock(a + R.setup.len).replace(':', '')}00`,
        `SUMMARY:${E(BY[x.s].name + ': ' + label(x))}`, `DESCRIPTION:${E(hint(x))}`,
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${E('Time to revise: ' + BY[x.s].name)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'); });
    lines.push('END:VCALENDAR');
    download(`revision-schedule-${t}.ics`, 'text/calendar', lines.join('\r\n'));
    say(`Saved ${xs.length} sessions. Open the file to add them to your calendar.`);
  }

  /* ---------- events ---------- */
  const PRESETS = { light: [120, 45, 45, 45, 45, 45, 120], steady: [180, 90, 90, 90, 90, 90, 180], intense: [300, 150, 150, 150, 150, 120, 300] };
  app.addEventListener('toggle', (e) => { const d = e.target.closest && e.target.closest('.rv-topics'); if (d && e.target === d) vTopics.open = d.open ? d.dataset.sid : (vTopics.open === d.dataset.sid ? '' : vTopics.open); }, true);
  app.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]'); if (v && !v.disabled) { R.view = v.dataset.view; if (R.view === 'today') cur = today(); save(); render(); return; }
    const dd = e.target.closest('[data-day]'); if (dd) { cur = dd.dataset.day; render(); return; }
    const r = e.target.closest('[data-rate]'); if (r) { const [id, k] = r.dataset.rate.split('|'), x = R.plan.find((y) => y.id === id); if (x) { x.r = +k; x.t.forEach((tid) => setState(tid, +k)); save(); render(); say(+k === 1 ? 'Marked as stuck: it gets another session when you rebuild.' : 'Saved to your topic checklist.'); } return; }
    const tp = e.target.closest('[data-topic]'); if (tp) { const [id, k] = tp.dataset.topic.split('|'); setState(id, stateOf(id) === +k ? 0 : +k); vTopics.open = id.split(':')[0]; save(); render(); return; }
    const an = e.target.closest('[data-allnew]'); if (an) { if (confirm(`Reset every ${BY[an.dataset.allnew].name} topic to “not started”?`)) { R.topics[an.dataset.allnew] = {}; save(); render(); } return; }
    const dt = e.target.closest('[data-deltopic]'); if (dt) { const sid = dt.dataset.deltopic.split(':')[0]; R.custom[sid] = (R.custom[sid] || []).filter((c) => c.id !== dt.dataset.deltopic); save(); render(); return; }
    const dg = e.target.closest('[data-delgoal]'); if (dg) { R.goals = R.goals.filter((g) => g.id !== dg.dataset.delgoal); save(); render(); return; }
    const rm = e.target.closest('[data-remove]'); if (rm) { R.plan = R.plan.filter((x) => x.id !== rm.dataset.remove); save(); render(); say('Removed. Rebuild to give its topic a new day.'); return; }
    const db = e.target.closest('[data-delbusy]'); if (db) { const s = readSetup(document.getElementById('rvSetup')); s.busy = s.busy.filter((b) => b.id !== db.dataset.delbusy); R.setup = s; save(); render(); return; }
    const pr = e.target.closest('[data-preset]'); if (pr) { PRESETS[pr.dataset.preset].forEach((m, i) => { const sel = app.querySelector(`[name=day${i}]`); if (sel) sel.value = String(m); }); countSetup(); return; }
    const hol = e.target.closest('[data-hol]'); if (hol) { const s = readSetup(document.getElementById('rvSetup')), y = +s.mock.slice(0, 4), d = hol.dataset.hol === 'xmas' ? `${y - 1}-12-25` : `${y}-01-01`;
      if (!s.busy.some((b) => b.from === d)) s.busy.push({ id: uid(), from: d, to: d, min: 0, why: hol.dataset.hol === 'xmas' ? 'Christmas Day' : 'New Year’s Day' }); s.busy.sort((a, b) => a.from.localeCompare(b.from)); R.setup = s; save(); render(); return; }
    const pa = e.target.closest('[data-pickall]'); if (pa) { const [sid, v] = pa.dataset.pickall.split('|'); app.querySelectorAll(`[data-picksub="${sid}"] input[name=tp]`).forEach((i) => { i.checked = v === '1'; }); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'unpick') { picking = false; render(); return; }
    if (a.dataset.act === 'pick') { picking = true; render(); window.scrollTo({ top: Math.max(0, app.getBoundingClientRect().top + window.scrollY - 90) }); return; }
    if (a.dataset.act === 'nopick') { R.picked = true; save(); render(); return; }
    const act = a.dataset.act;
    if (act === 'rebuild') { const r2 = build(); save(); render(); say(`Rebuilt: ${r2.sessions} sessions from today${r2.left ? ` (${r2.left} would not fit)` : ''}.`); }
    if (act === 'reset' && confirm('Delete your schedule, ratings, own topics and goals in this browser?')) { R = fresh(); save(); render(); say('Started again.'); }
    if (act === 'export') download(`fresh-revision-${today()}.json`, 'application/json', JSON.stringify({ app: 'fresh-revision', saved: new Date().toISOString(), ...R }, null, 1));
    if (act === 'ics') ics();
    if (act === 'print') { printing = true; render(); document.body.classList.add('rv-printing'); setTimeout(() => { window.print(); document.body.classList.remove('rv-printing'); printing = false; render(); }, 50); }
    if (act === 'addbusy') {
      const f = document.getElementById('rvBFrom').value, to = document.getElementById('rvBTo').value || f;
      if (!isDay(f) || to < f) { say('Choose a start date, and an end date on or after it.'); return; }
      const s = readSetup(document.getElementById('rvSetup')); s.busy.push({ id: uid(), from: f, to, min: +document.getElementById('rvBMin').value || 0, why: document.getElementById('rvBWhy').value.trim().slice(0, 60) });
      s.busy.sort((x, y) => x.from.localeCompare(y.from)); R.setup = s; save(); render(); say('Added.');
    }
  });
  app.addEventListener('change', (e) => {
    const c = e.target.closest('[data-sdone]'); if (c) { const x = R.plan.find((y) => y.id === c.dataset.sdone); if (x) { x.done = c.checked; if (x.done) x.t.forEach((tid) => { if (!stateOf(tid)) setState(tid, 2); }); save(); render(); if (x.done) say(x.k === 'topic' || x.k === 'more' ? 'Ticked off. How did it go? Rate it below.' : 'Ticked off. Nice work.'); } return; }
    const mv = e.target.closest('[data-move]'); if (mv) { const x = R.plan.find((y) => y.id === mv.dataset.move); if (x && isDay(mv.value)) { x.d = mv.value; x.pin = true; R.plan.sort((a, b) => a.d.localeCompare(b.d)); save(); render(); say(`Moved to ${nice(x.d, { weekday: 'long', day: 'numeric', month: 'short' })}.`); } return; }
    const g = e.target.closest('[data-goal]'); if (g) { const x = R.goals.find((y) => y.id === g.dataset.goal); if (x) { x.done = g.checked; save(); render(); if (x.done) say('Goal reached!'); } return; }
    if (e.target.name === 'sub') { const li = e.target.closest('.rv-sub'); li.classList.toggle('is-on', e.target.checked); li.querySelector('.rv-sub-more').hidden = !e.target.checked; }
    if (e.target.id === 'rvImport') { importFile(e.target); return; }
    if (e.target.closest('#rvSetup')) countSetup();
  });
  app.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'rvSetup') {
      const s = readSetup(e.target), t = today();
      if (!Object.keys(s.subs).length) { say('Tick at least one subject.'); return; }
      if (Object.values(s.subs).some((x) => !x.papers.length)) { say('Tick at least one paper for each subject.'); return; }
      if (s.mock <= (s.from > t ? s.from : t)) { say('Your mocks must be after the day you start.'); return; }
      R.setup = s;
      // the student's own press goes to the topic step; the first-visit setup (planner-start.js) sends this form itself and builds straight away
      if (!e.isTrusted) { const r0 = build(); R.view = 'today'; cur = today(); save(); render(); return; }
      picking = true; save(); render(); window.scrollTo({ top: Math.max(0, app.getBoundingClientRect().top + window.scrollY - 90) });
      return;
    }
    if (e.target.id === 'rvPick') {
      const on = new Set(new FormData(e.target).getAll('tp'));
      subsOn().forEach((sid) => {
        topicsOf(sid).forEach((tp) => { const v = stateOf(tp.id); if (!on.has(tp.id)) setState(tp.id, SKIP); else if (v === SKIP) setState(tp.id, 0); });
        const add = String(new FormData(e.target).get('add-' + sid) || '').trim(); if (add) (R.custom[sid] = R.custom[sid] || []).push({ id: `${sid}:c${uid()}`, name: add.slice(0, 80) });
      });
      if (!subsOn().some((sid) => topicsOf(sid).some((tp) => stateOf(tp.id) !== SKIP))) { say('Tick at least one topic.'); return; }
      picking = false; R.picked = true; const r = build(); R.view = 'today'; cur = today(); save(); render(); window.scrollTo({ top: Math.max(0, app.getBoundingClientRect().top + window.scrollY - 90) });
      say(r.sessions ? `Your schedule is ready: ${r.sessions} sessions over ${r.days} days.` : 'No study time fits before your mocks. Add more time per day.');
      return;
    }
    if (e.target.id === 'rvGoal') { const v = document.getElementById('rvGoalText').value.trim(); if (!v) return; R.goals.push({ id: uid(), text: v.slice(0, 140), done: false }); save(); render(); document.getElementById('rvGoalText').focus(); return; }
    if (e.target.matches('[data-own]')) { const fd = new FormData(e.target), d = fd.get('d'), s = fd.get('s'), p = String(fd.get('p') || '').trim(); if (!isDay(d) || !BY[s] || !p) return;
      R.plan.push({ id: uid(), d, s, k: 'own', t: [], p: p.slice(0, 120), done: false, r: 0, pin: true }); R.plan.sort((a, b) => a.d.localeCompare(b.d)); save(); render(); say(`Added to ${nice(d, { weekday: 'long', day: 'numeric', month: 'short' })}.`); return; }
    const sid = e.target.dataset.addtopic; if (sid) { const v = e.target.querySelector('input').value.trim(); if (!v) return; (R.custom[sid] = R.custom[sid] || []).push({ id: `${sid}:c${uid()}`, name: v.slice(0, 80) }); vTopics.open = sid; save(); render(); const again = document.getElementById('rvT-' + sid); if (again) again.focus(); }
  });
  async function importFile(inp) {
    const f = inp.files[0]; inp.value = ''; if (!f) return;
    try { const o = JSON.parse(await f.text()); if (!o || o.app !== 'fresh-revision') throw 0; const d = clean(o);
      if (!confirm(`Replace the schedule in this browser with the backup (${d.plan.length} sessions)?`)) return; R = d; save(); render(); say('Backup loaded.'); } catch { say('That file is not a Fresh revision schedule backup.'); }
  }
  window.addEventListener('storage', (e) => { if (e.key === KEY) { try { R = clean(JSON.parse(e.newValue)); } catch { R = fresh(); } render(); } });
  // a timetable made before Christmas Day was left free is rebuilt once around it, as "Rebuild my timetable" does
  // (what is done, pinned or the student's own stays), keeping the past as it was
  if (R.plan.some((x) => !kept(x) && x.d.slice(5) === '12-25' && x.d >= today())) {
    const past = R.plan.filter((x) => !kept(x) && x.d < today());
    build(); R.plan = past.concat(R.plan).sort((a, b) => a.d.localeCompare(b.d) || (kept(b) - kept(a))); save();
    setTimeout(() => say('Christmas Day is now left free: your timetable was rebuilt around it.'), 800);
  }
  render();
  // a new day: the day view moves on by itself
  let day = today(); setInterval(() => { if (today() !== day) { if (cur === day) cur = today(); day = today(); render(); } }, 60000);
})();
