/* Elements — what each student keeps in this browser: their courses, time spent on the site, when each lesson is
   next due for review, question sets, a study plan and test results. There are no accounts: everything lives in
   localStorage, so it stays on this device and in this browser. */
(function () {
  const EL = window.EL;
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  EL.get = get; EL.put = put;

  /* ---------- local dates (never toISOString, which is UTC) ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  EL.day = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  EL.dayDate = parse;
  EL.dayAdd = (s, n) => { const t = parse(s); t.setDate(t.getDate() + n); return EL.day(t); };
  EL.dayDiff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  EL.dayName = (s, long) => { const t = parse(s); return `${WD[t.getDay()]} ${t.getDate()} ${MON[t.getMonth()]}${long ? ' ' + t.getFullYear() : ''}`; };
  EL.mins = (sec) => { const m = Math.round(sec / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${pad(m % 60)} min`; };

  /* ---------- my courses: el-my = { c: ['ig', 'fm'], o: ['fp1', 'fs1'] } ----------
     o lists the Further Mathematics option units a student takes; empty means all of them. */
  const FURTHER_CORE = ['cp1', 'cp2'];
  EL.options = () => EL.chapters.fm.filter(([u]) => !FURTHER_CORE.includes(u));
  let my = get('el-my', null);
  EL.my = {
    chosen: () => !!(my && my.c && my.c.length),
    courses: () => (my && my.c && my.c.length ? EL.books.map((b) => b.id).filter((b) => my.c.includes(b)) : []),
    opts: () => (my && my.o) || [],
    set(c, o) { my = { c: c.slice(), o: (o || []).slice() }; put('el-my', my); },
    has: (b) => EL.my.courses().includes(b),
    /* is this lesson part of what the student takes? (every lesson counts until courses are chosen) */
    takes(t) {
      if (typeof t === 'string') t = EL.byId[t];
      if (!t) return false;
      if (!EL.my.chosen()) return true;
      if (!EL.my.has(t.b)) return false;
      const o = EL.my.opts();
      return t.b !== 'fm' || FURTHER_CORE.includes(t.ch) || !o.length || o.includes(t.ch);
    },
    topics: (b) => EL.topics.filter((t) => (!b || t.b === b) && EL.my.takes(t))
  };

  /* ---------- time on the site: el-act = { 'yyyy-mm-dd': { s, ig, ma, fm, q, c, l } } ----------
     s is active seconds (the tab is visible and you touched it in the last two minutes, or a lecture is playing),
     ig/ma/fm split s by course, q and c count answers and right answers, l is lecture seconds. Only one tab counts. */
  const A = get('el-act', {});
  let lastTouch = Date.now(), course = null, lecture = false, dirty = false;
  const touch = () => { lastTouch = Date.now(); };
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, touch, { passive: true }));
  let mv = 0; addEventListener('pointermove', () => { const n = Date.now(); if (n - mv > 4000) { mv = n; touch(); } }, { passive: true });
  addEventListener('scroll', () => { const n = Date.now(); if (n - mv > 4000) { mv = n; touch(); } }, { passive: true });
  const today = () => { const d = EL.day(); return A[d] || (A[d] = { s: 0 }); };
  const TICK = 10;
  function trim() { const keys = Object.keys(A).sort(); while (keys.length > 400) delete A[keys.shift()]; }
  setInterval(() => {
    if (document.hidden) return;
    const n = Date.now();
    if (n - lastTouch > 120000 && !lecture) return;
    let other = 0; try { other = +localStorage.getItem('el-act-tick') || 0; } catch (e) {}
    if (n - other < TICK * 1000 * 0.7) return;           /* another tab counted this moment */
    try { localStorage.setItem('el-act-tick', String(n)); } catch (e) {}
    const o = today(); o.s += TICK; if (course) o[course] = (o[course] || 0) + TICK; if (lecture) o.l = (o.l || 0) + TICK;
    dirty = true;
  }, TICK * 1000);
  const flush = () => { if (!dirty) return; dirty = false; trim(); put('el-act', A); };
  setInterval(flush, 30000);
  addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  EL.act = {
    at(b) { course = b || null; },
    lecture(on) { lecture = !!on; touch(); },
    answer(ok) { const o = today(); o.q = (o.q || 0) + 1; if (ok) o.c = (o.c || 0) + 1; dirty = true; flush(); },
    get: (d) => A[d] || { s: 0 },
    /* the last n days, oldest first: [{ d, s, ig, ma, fm, q, c, l }] */
    days(n) { const out = [], t = EL.day(); for (let k = n - 1; k >= 0; k--) { const d = EL.dayAdd(t, -k); out.push(Object.assign({ d, s: 0 }, A[d])); } return out; },
    /* days in a row (ending today, or yesterday if today has not started) with at least five minutes */
    streak() {
      let d = EL.day(), n = 0;
      const sec = (x) => (A[x] && A[x].s) || 0;
      if (sec(d) < 300) d = EL.dayAdd(d, -1);
      while (sec(d) >= 300) { n++; d = EL.dayAdd(d, -1); }
      return n;
    },
    all: () => A
  };

  /* ---------- review dates for each studied lesson: el-rev = { id: { iv: days, due: day, n } } ---------- */
  const RV = get('el-rev', {});
  EL.rev = {
    /* a lesson joins the review queue the day after it is first studied */
    add(id) { if (RV[id]) return; RV[id] = { iv: 1, due: EL.dayAdd(EL.day(), 1), n: 0 }; put('el-rev', RV); },
    has: (id) => !!RV[id],
    due() { const t = EL.day(); return Object.keys(RV).filter((id) => EL.byId[id] && EL.my.takes(id) && RV[id].due <= t).sort((a, b) => (RV[a].due < RV[b].due ? -1 : 1)); },
    next(id) { return RV[id] ? RV[id].due : null; },
    /* r: 0 forgot, 1 hazy, 2 knew it. Intervals grow roughly 1, 3, 7, 16, 35 days when you know it. */
    rate(id, r) {
      const o = RV[id] || { iv: 1, n: 0 };
      o.iv = r === 0 ? 1 : r === 1 ? Math.max(2, Math.round(o.iv * 1.4)) : Math.max(3, Math.round(o.iv * 2.3));
      o.n = (o.n || 0) + 1; o.due = EL.dayAdd(EL.day(), o.iv); RV[id] = o; put('el-rev', RV);
      return o.due;
    },
    all: () => RV
  };

  /* ---------- Welcome back: el-back = { id: { need, done, due, miss } }, and the new lessons of each day ----------
     Every lesson studied comes back as a question on a later visit until it has been answered right `need` times:
     2 to begin with, one more each time it is answered wrong, at most 5. Right answers space it out (1, 3, 7, 14
     days); a wrong one brings it back the next day. el-new = { day, ids } counts the lessons first studied today. */
  const BK = get('el-back', {}), GAPS = [1, 3, 7, 14, 30];
  let NEW = get('el-new', { day: '', ids: [] });
  EL.back = {
    add(id) { if (BK[id]) return; BK[id] = { need: 2, done: 0, due: EL.dayAdd(EL.day(), 1), miss: 0 }; put('el-back', BK); },
    /* lessons with a question waiting today, the longest waiting first (only lessons with a question generator) */
    due(n = 5) {
      const t = EL.day();
      Object.keys(RV).forEach((id) => { if (!BK[id] && EL.byId[id]) { BK[id] = { need: 2, done: 0, due: RV[id].due, miss: 0 }; put('el-back', BK); } });
      return Object.keys(BK).filter((id) => EL.byId[id] && EL.gens[id] && EL.my.takes(id) && BK[id].done < BK[id].need && BK[id].due <= t)
        .sort((a, b) => (BK[a].due < BK[b].due ? -1 : BK[a].due > BK[b].due ? 1 : 0)).slice(0, n);
    },
    /* ok: answered right at the first go */
    mark(id, ok) {
      const o = BK[id] || { need: 2, done: 0, miss: 0 };
      if (ok) { o.done++; o.due = EL.dayAdd(EL.day(), GAPS[Math.min(GAPS.length - 1, o.done - 1)]); }
      else { o.miss = (o.miss || 0) + 1; o.need = Math.min(5, o.need + 1); o.due = EL.dayAdd(EL.day(), 1); }
      BK[id] = o; put('el-back', BK); return o;
    },
    get: (id) => BK[id] || null,
    /* the lessons first studied today */
    fresh() { return NEW.day === EL.day() ? NEW.ids : []; },
    started(id) { if (NEW.day !== EL.day()) NEW = { day: EL.day(), ids: [] }; if (!NEW.ids.includes(id)) { NEW.ids.push(id); put('el-new', NEW); } }
  };
  /* a lesson studied for the first time joins Welcome back, and counts as today's new lesson */
  const revAdd = EL.rev.add;
  EL.rev.add = (id) => { if (!RV[id]) EL.back.started(id); revAdd(id); EL.back.add(id); };

  /* ---------- question sets: el-sets = [{ id, name, items: [item], at }] ----------
     An item is { k: 'bank', q: 'lesson:3' } or { k: 'gen', t: lesson, s: seed }. "Mistakes" fills itself. */
  let S = get('el-sets', null);
  if (!S) S = [{ id: 'mistakes', name: 'My mistakes', items: [], at: EL.day(), auto: true }];
  const saveSets = () => put('el-sets', S);
  const same = (a, b) => a.k === b.k && (a.k === 'bank' ? a.q === b.q && (a.s || 0) === (b.s || 0) : a.t === b.t && a.s === b.s);
  EL.sets = {
    all: () => S,
    get: (id) => S.find((x) => x.id === id),
    create(name) { const id = 's' + Date.now().toString(36); S.push({ id, name: String(name || 'New set').slice(0, 60), items: [], at: EL.day() }); saveSets(); return id; },
    rename(id, name) { const s = EL.sets.get(id); if (s && !s.auto) { s.name = String(name).slice(0, 60); saveSets(); } },
    remove(id) { S = S.filter((x) => x.id !== id || x.auto); saveSets(); },
    add(id, item) { const s = EL.sets.get(id); if (!s || s.items.some((x) => same(x, item))) return false; s.items.push(item); if (s.items.length > 300) s.items.shift(); saveSets(); return true; },
    drop(id, item) { const s = EL.sets.get(id); if (!s) return; s.items = s.items.filter((x) => !same(x, item)); saveSets(); },
    holds: (id, item) => { const s = EL.sets.get(id); return !!s && s.items.some((x) => same(x, item)); },
    mistake(item) { EL.sets.add('mistakes', item); },
    fixed(item) { EL.sets.drop('mistakes', item); }
  };

  /* ---------- the study plan: el-plan = { exam, start, wd: [weekdays], ids: [lessons], days: { day: [task] }, done: { 'day:i': 1 } } ----------
     A task is { k: 'lesson', id } | { k: 'review' } | { k: 'test', b, ch }. */
  EL.plan = {
    get: () => get('el-plan', null),
    clear() { try { localStorage.removeItem('el-plan'); } catch (e) {} },
    save(p) { put('el-plan', p); },
    /* spread the lessons over the study days before the exam, keeping the last stretch for revision */
    make({ exam, wd, ids, from }) {
      const start = from || EL.day(), days = [];
      for (let d = start; d < exam; d = EL.dayAdd(d, 1)) if (wd.includes(EL.dayDate(d).getDay()) && d.slice(5) !== '12-25') days.push(d);   /* never Christmas Day, as in the Planner */
      if (!days.length) return null;
      const nRev = ids.length ? Math.min(14, Math.max(days.length >= 6 ? 2 : 0, Math.round(days.length * 0.2))) : days.length;
      const learn = days.slice(0, days.length - nRev), rev = days.slice(days.length - nRev), plan = { exam, start, wd, ids, days: {}, done: {}, made: EL.day() };
      const per = learn.length ? Math.ceil(ids.length / learn.length) : 0;
      let k = 0;
      learn.forEach((d, i) => {
        const tasks = [];
        for (let j = 0; j < per && k < ids.length; j++) tasks.push({ k: 'lesson', id: ids[k++] });
        if (i > 0) tasks.push({ k: 'review' });
        plan.days[d] = tasks;
      });
      /* lessons that did not fit (no learning days left) go onto the revision days */
      while (k < ids.length && rev.length) { const d = rev[k % rev.length]; (plan.days[d] = plan.days[d] || []).push({ k: 'lesson', id: ids[k++] }); }
      const units = [];
      ids.forEach((id) => { const t = EL.byId[id], key = t.b + '/' + t.ch; if (!units.includes(key)) units.push(key); });
      rev.forEach((d, i) => {
        const tasks = plan.days[d] || [];
        if (units.length) { const [b, ch] = units[i % units.length].split('/'); tasks.push({ k: 'test', b, ch }); }
        tasks.push({ k: 'review' });
        plan.days[d] = tasks;
      });
      plan.per = per; plan.rev = nRev;
      return plan;
    },
    /* rebuild from today with what is not yet ticked */
    replan(p) {
      const left = [];
      Object.keys(p.days).sort().forEach((d) => p.days[d].forEach((t, i) => { if (t.k === 'lesson' && !p.done[d + ':' + i]) left.push(t.id); }));
      const keep = {}; Object.keys(p.days).forEach((d) => { if (d < EL.day()) keep[d] = p.days[d]; });
      const np = EL.plan.make({ exam: p.exam, wd: p.wd, ids: left, from: EL.day() });
      if (!np) return p;
      np.days = Object.assign(keep, np.days); np.done = {}; Object.keys(p.done).forEach((key) => { if (key.split(':')[0] < EL.day()) np.done[key] = 1; });
      np.ids = p.ids; return np;
    }
  };

  /* ---------- test results: el-tests = [{ at, when, b, ids, n, of, got, auto, lim, used, d, calc, items }] ---------- */
  EL.tests = {
    all: () => get('el-tests', []),
    add(r) { const L = get('el-tests', []); L.unshift(r); while (L.length > 40) L.pop(); put('el-tests', L); },
    set(i, r) { const L = get('el-tests', []); if (L[i]) { L[i] = r; put('el-tests', L); } },
    get: (i) => get('el-tests', [])[i]
  };
})();
