// Fresh · a student's progress, read from what this browser already keeps. Used by the homepage (home-plan.js) and
// the Dashboard (dashboard.js), so both show the same numbers. Nothing here is sent anywhere.
//
//   subjects        the homepage's subjects (the ids home-me.js saves in fresh-me), with the Planner's subject for each
//   mine()          the student's subjects: the homepage's (fresh-me), or the Planner's (fresh:plan-start) until those are set
//   strength(id)    how strong the student is in a subject and each of its topics, from their own ratings
//                   (fresh:strength), the Planner's ratings (fresh:revision, fresh:plan-start) and the practice each site
//                   saves (read as the Planner reads it, planner-links.js). Needs load() first.
//   activity()      study time and GIS Points by day and subject (fresh:activity:v1, written by gis-points.js)
//   sessions()      the Planner's sessions by day (fresh:revision)
//   timerLogs()     minutes from the Planner's Timer by day (fresh:planner)
//   leftToday()     what is left today, counted the same on the homepage, the Planner and the Dashboard
//   logStrength()   keeps one strength reading per subject per day (fresh:strength-log), for the line over time
(() => {
  const base = (document.currentScript && new URL('./', document.currentScript.src).href) || './';
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dayKey(new Date());
  const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); };

  // home id, name, symbol, address, the Planner's id (null: not in the Planner), and a colour where the Planner has none
  const SUBJECTS = [
    ['mathematics', 'Mathematics', '∑', 'subjects/mathematics.html', 'maths'],
    ['first-language-english', 'First Language English', 'Aa', 'subjects/english-language.html', 'english'],
    ['literature-in-english', 'Literature in English', '¶', 'english-study-desk/index.html', 'literature'],
    ['chinese', 'Chinese', '中', 'subjects/mandarin/index.html#enter', 'chinese'],
    ['ielts', 'IELTS', '9', 'subjects/ielts/index.html#enter', null, '#1d7f73'],
    ['biology', 'Biology', '✿', 'subjects/biology/index.html#enter', 'biology'],
    ['chemistry', 'Chemistry', '⚗', 'subjects/chemistry.html', 'chemistry'],
    ['physics', 'Physics', '⚡', 'subjects/physics.html', 'physics'],
    ['coordinated-science', 'Coordinated Science', '✦', 'subjects/coordinated-science/index.html', 'coordsci'],
    ['gcse-pe', 'GCSE PE', 'PE', 'subjects/physical-education.html', 'pe'],
    ['computer-science', 'Computer Science', '‹/›', 'subjects/igcse-cs/', 'cs'],
    ['python', 'Python', '›_', 'subjects/python.html', null, '#3b6ea8'],
    ['design-and-technology', 'Design & Technology', '◇', 'subjects/design-and-technology/index.html#enter', 'dt'],
    ['geography', 'Geography', '△', 'subjects/geography.html', 'geography'],
    ['history', 'History', '⌛', 'subjects/history.html', 'history'],
    ['sociology', 'Sociology', '◎', 'subjects/sociology.html', 'sociology'],
    ['music', 'Music', '♫', 'subjects/music/index.html', 'music'],
    ['drama', 'Drama', '◐', 'subjects/drama/index.html', 'drama'],
    ['esl', 'English as a Second Language', '✎', 'subjects/esl/index.html', 'esl'],
    ['french', 'French', 'é', 'subjects/french/index.html', 'french'],
    ['spanish', 'Spanish', 'ñ', 'subjects/spanish/index.html', 'spanish'],
    ['malay', 'Malay', 'Bm', 'subjects/malay/index.html', 'malay'],
    ['psychology', 'Psychology', 'ψ', 'subjects/psychology/index.html', null, '#7a4a8c'],
    ['art', 'Art & Design', '✿', 'subjects/art/index.html', 'art'],
    ['photography', 'Photography', '◉', 'subjects/photography/index.html', 'photography'],
    ['economics', 'Economics', '↗', 'subjects/economics/index.html#enter', 'economics'],
    ['business', 'Business', '◈', 'subjects/business/learn/index.html#enter', 'business'],
    ['sat', 'SAT', '✓', 'subjects/sat/', null, '#3e6f8a'],
    ['beyond', 'Beyond', '∫', 'beyond/', null, '#486e57'],
    ['extracurricular', 'Extracurricular', '♞', 'https://junyi-chai.github.io/fresh-extracurricular/', null, '#86703f'],
  ].map(([id, name, symbol, url, plan, hue]) => ({ id, name, symbol, url, plan, hue: hue || '' }));
  const BY = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

  const chineseCourse = () => {
    const t = read('xy.track');
    return { fl: 'chinese1', sl: 'chinese2', fo: 'mandarin' }[t && t.lang] || 'mandarin';
  };
  const planId = id => (BY[id] && BY[id].plan === 'chinese' ? chineseCourse() : (BY[id] && BY[id].plan) || null);
  const hueOf = id => {
    if (BY[id] && BY[id].hue) return BY[id].hue;
    const p = planId(id), S = (window.FRESH_REVISION_SUBJECTS || []).find(s => s.id === p);
    return (S && S.hue) || '#486e57';
  };
  // the subjects the student chose in the Planner (fresh:plan-start; an older timetable only has fresh:revision), as home ids
  const plannerMine = () => {
    const a = read('fresh:plan-start'), r = read('fresh:revision'), subs = r && r.setup && r.setup.subs;
    const ids = a && Array.isArray(a.mine) && a.mine.length ? a.mine : subs && typeof subs === 'object' ? Object.keys(subs) : [];
    const out = [];
    ids.forEach(p => { const s = SUBJECTS.find(x => x.plan === p || (x.plan === 'chinese' && ['mandarin', 'chinese1', 'chinese2'].includes(p))); if (s && !out.includes(s.id)) out.push(s.id); });
    return out;
  };
  // one list everywhere: the homepage's choice, or the Planner's while the homepage has none
  const mine = () => { const m = read('fresh-me'), own = m && Array.isArray(m.subjects) ? m.subjects.filter(id => BY[id]) : []; return own.length ? own : plannerMine(); };

  // ---------- the Planner's files, loaded once when needed ----------
  const FILES = ['revision-data.js?v=9', 'planner-syllabus.js?v=6', 'planner-slots.js?v=2', 'planner-links.js?v=24', 'mock-date.js?v=1', 'revision.js?v=13'];
  let loading = null;
  const load = () => loading || (loading = FILES.reduce((p, src) => p.then(() => new Promise((ok, no) => {
    const el = document.createElement('script');
    el.src = base + src; el.onload = ok; el.onerror = no;
    document.head.append(el);
  })), Promise.resolve()));

  // ---------- strength ----------
  const RATE = 'fresh:strength';
  const ratings = () => { const o = read(RATE); return o && typeof o.r === 'object' ? o.r : {}; };
  const setRating = (tid, v) => {
    const o = read(RATE) || { v: 1, r: {} };
    o.r = o.r || {};
    if (v) o.r[tid] = [v, Date.now()]; else delete o.r[tid];
    write(RATE, o);
  };
  const SCORE = { 1: 30, 2: 62, 3: 90 };
  const word = v => (v == null ? 'Not enough yet' : v < 45 ? 'Needs work' : v < 72 ? 'Getting there' : v < 86 ? 'Good' : 'Strong');

  // by the Planner's subject id
  function strengthOf(sid) {
    const S = (window.FRESH_REVISION_SUBJECTS || []).find(s => s.id === sid);
    if (!S) return null;
    const R = read('fresh:revision') || {}, states = (R.topics && R.topics[sid]) || {};
    const conf = (read('fresh:plan-start') || {}).conf || {};
    const own = ratings();
    const off = new Set(window.FreshSyllabus ? window.FreshSyllabus.off(sid).filter(t => !/\.\d+$/.test(t)) : []);
    const L = (window.FRESH_PLANNER_LINKS || {})[sid];
    // practice on the site, per topic (a site that only counts in total says nothing per topic)
    const done = S.topics.map((_, i) => {
      const pages = L && L.topics && L.topics[i];
      if (!pages || !L.count) return null;
      try {
        const n = +L.count(pages, 0) || 0;
        const need = typeof L.need === 'function' ? +L.need(pages) || 1 : +L.need || 1;
        return { n, need, link: pages[0].quiz || pages[0].notes || '' };
      } catch { return null; }
    });
    const perTopic = done.filter(Boolean).length > 1 && new Set(done.filter(Boolean).map(d => d.n)).size > 1;
    const topics = S.topics.map((t, i) => {
      if ((S.gone || []).includes(i)) return null;   // a topic an old syllabus had
      const id = `${sid}:${i}`, name = t.split(' | ')[0];
      const st = +states[id] || 0;
      if (st === 4 || off.has(id)) return { id, name, out: true };
      const r = own[id] ? own[id][0] : st === 1 ? 1 : st === 2 ? 2 : st === 3 ? 3 : [1, 2, 3].includes(+conf[id]) ? +conf[id] : 0;
      const d = done[i], c = d && perTopic ? Math.min(1, d.n / d.need) : 0;
      const known = !!r || c > 0;
      const score = !known ? null : r ? Math.round(c ? SCORE[r] * .75 + c * 100 * .25 : SCORE[r]) : Math.round(20 + 50 * c);
      return { id, name, r: own[id] ? own[id][0] : 0, fromPlanner: !own[id] && !!r, score, practised: d && perTopic ? d.n : 0, link: d ? d.link : '' };
    }).filter(Boolean);
    const live = topics.filter(t => !t.out), known = live.filter(t => t.score != null);
    const need = Math.min(live.length, Math.max(4, Math.ceil(live.length * .25)));
    return {
      sid, name: S.name, hue: S.hue, url: S.url, topics, live, known: known.length, need,
      score: known.length ? Math.round(known.reduce((a, t) => a + t.score, 0) / known.length) : null,
      enough: known.length >= need,
    };
  }
  // by the homepage's subject id
  const strength = id => { const p = planId(id); return p ? strengthOf(p) : null; };

  // ---------- activity, sessions and the strength log ----------
  function activity() {
    const a = read('fresh:activity:v1') || {};
    const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    return { since: typeof a.since === 'string' ? a.since : '', time: obj(a.t), points: obj(a.p) };
  }
  // the Planner's sessions: { day: [{ s (Planner id), done, r (1 stuck, 2 nearly, 3 got it) }] }
  function sessions() {
    const R = read('fresh:revision') || {}, out = {};
    (Array.isArray(R.plan) ? R.plan : []).forEach(x => { if (x && typeof x.d === 'string') (out[x.d] = out[x.d] || []).push({ id: x.id, s: x.s, done: !!x.done, r: +x.r || 0, k: x.k, t: x.t || [], p: x.p || '' }); });
    return out;
  }
  // the Planner's Timer (planner.js, fresh:planner): minutes by day and subject, its subject names turned into home ids
  const TIMER = { 'Mathematics': 'mathematics', 'English Language': 'first-language-english', 'English Literature': 'literature-in-english', 'Biology': 'biology', 'Chemistry': 'chemistry', 'Physics': 'physics', 'Computer Science': 'computer-science', 'Design & Technology': 'design-and-technology', 'Geography': 'geography', 'History': 'history', 'Sociology': 'sociology', 'Economics': 'economics', 'Business Studies': 'business', 'Additional Mathematics': 'mathematics', 'Co-ordinated Sciences': 'coordinated-science', 'Physical Education': 'gcse-pe', 'Music': 'music', 'Drama': 'drama', 'French': 'french', 'Spanish': 'spanish', 'Malay': 'malay', 'English as a Second Language': 'esl', 'Art & Design': 'art', 'Photography': 'photography', 'Psychology': 'psychology', 'Mandarin Chinese': 'chinese', 'Chinese as a Second Language': 'chinese', 'First Language Chinese': 'chinese', 'IELTS': 'ielts', 'Digital SAT': 'sat', 'Python': 'python', 'Other': 'other' };
  function timerLogs() {
    const o = read('fresh:planner') || {}, out = {};
    (Array.isArray(o.logs) ? o.logs : []).forEach(l => {
      if (!l || typeof l.date !== 'string' || !(+l.min > 0)) return;
      const id = TIMER[l.subject] || 'other', d = out[l.date] = out[l.date] || {};
      d[id] = (d[id] || 0) + Math.min(1440, +l.min);
    });
    return out;
  }
  // What is left today, one count for the homepage, the Planner and the Dashboard ("N left today"): today's Planner
  // sessions not yet done, plus the student's own to-dos (fresh:planner) not done that are due today or before.
  // The Planner passes its own lists; the others read them from this browser.
  //   { left, sessions (left today), todos (left), today (sessions today), done (of those), plan (sessions left in the whole plan) }
  function leftToday(plan, tasks) {
    const t = today();
    if (!Array.isArray(plan)) { const R = read('fresh:revision'); plan = R && Array.isArray(R.plan) ? R.plan : []; }
    if (!Array.isArray(tasks)) { const o = read('fresh:planner'); tasks = o && Array.isArray(o.tasks) ? o.tasks : []; }
    const mine = plan.filter(x => x && x.d === t), sessions = mine.filter(x => !x.done).length;
    const todos = tasks.filter(x => x && typeof x.text === 'string' && typeof x.date === 'string' && !x.done && x.date <= t).length;
    return { left: sessions + todos, sessions, todos, today: mine.length, done: mine.length - sessions, plan: plan.filter(x => x && !x.done).length };
  }
  const LOG = 'fresh:strength-log';
  function logStrength(scores) {   // scores: { homeId: number }
    const o = read(LOG) || {}, d = o.d && typeof o.d === 'object' ? o.d : {};
    const t = today(), keep = Object.fromEntries(Object.entries(scores).filter(([, v]) => typeof v === 'number'));
    if (!Object.keys(keep).length) return;
    d[t] = Object.assign(d[t] || {}, keep);
    const days = Object.keys(d).sort();
    days.slice(0, Math.max(0, days.length - 400)).forEach(k => { delete d[k]; });
    write(LOG, { v: 1, d });
  }
  const strengthLog = () => { const o = read(LOG) || {}; return o.d && typeof o.d === 'object' ? o.d : {}; };

  window.FreshProgress = {
    subjects: SUBJECTS, byId: BY, planId, hueOf, mine, load, ratings, setRating, strength, strengthOf, word,
    activity, sessions, timerLogs, leftToday, logStrength, strengthLog, read, write, today, addDays, dayKey,
  };
})();
