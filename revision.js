/* Fresh Planner · Revision schedule (the "Revision schedule" tab of planner.html).
   A student picks the subjects they sit, how much time they have and when their mocks start. It builds a day-by-day
   schedule of sessions: every syllabus topic (topics marked red get a second session), then past papers, shared out
   fairly between subjects. Sessions are ticked off and rated (got it / nearly / still stuck), which updates the topic
   checklist, and "Rebuild" fits whatever is left into the days that remain. Goals for the week come from the schedule,
   and students can add their own.
   Everything is saved in this browser only (localStorage key fresh:revision). Subjects: revision-data.js. */
(function () {
  'use strict';
  const SUBJ = window.FRESH_REVISION_SUBJECTS || [], BY = Object.fromEntries(SUBJ.map((s) => [s.id, s]));
  const KEY = 'fresh:revision', MOCKS = '2027-01-11';
  const app = document.getElementById('rvApp'); if (!app || !SUBJ.length) return;

  /* ---------- dates ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
  const between = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
  const today = () => dayKey(new Date());
  const mondayOf = (k) => addDays(k, -((parseDay(k).getDay() + 6) % 7));
  const nice = (k, o) => parseDay(k).toLocaleDateString('en-GB', o || { weekday: 'short', day: 'numeric', month: 'short' });
  const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmtMin = (m) => { const h = Math.floor(m / 60); return h ? `${h}h${m % 60 ? ' ' + (m % 60) + 'm' : ''}` : `${m}m`; };

  /* ---------- topics: the syllabus list plus the student's own ---------- */
  function topicsOf(sid) {
    const s = BY[sid]; if (!s) return [];
    const base = s.topics.map((t, i) => { const [name, n] = t.split(' | '); return { id: `${sid}:${i}`, name, n: +n || 1 }; });
    return base.concat((R.custom[sid] || []).map((c) => ({ id: c.id, name: c.name, n: 1, own: true })));
  }
  const topicName = (id) => { const sid = id.split(':')[0]; const t = topicsOf(sid).find((x) => x.id === id); return t ? t.name : 'Topic'; };

  /* ---------- state ---------- */
  const fresh = () => ({ v: 1, setup: { from: today(), mock: MOCKS, wd: 90, we: 180, len: 45, off: '', subs: {} }, topics: {}, custom: {}, plan: [], goals: [], view: 'setup' });
  function clean(o) {
    const out = fresh(); if (!o || typeof o !== 'object') return out;
    const s = o.setup || {};
    out.setup = { from: isDay(s.from) ? s.from : out.setup.from, mock: isDay(s.mock) ? s.mock : MOCKS, wd: Math.max(0, Math.min(600, +s.wd || 0)), we: Math.max(0, Math.min(720, +s.we || 0)),
      len: [30, 45, 60].includes(+s.len) ? +s.len : 45, off: /^[0-6]$/.test(String(s.off)) ? String(s.off) : '', subs: {} };
    if (s.wd === undefined) out.setup.wd = 90; if (s.we === undefined) out.setup.we = 180;
    for (const [k, v] of Object.entries(s.subs || {})) if (BY[k]) out.setup.subs[k] = [1, 2, 3].includes(+v) ? +v : 2;
    for (const [k, v] of Object.entries(o.topics || {})) if (BY[k] && v && typeof v === 'object') { out.topics[k] = {}; for (const [t, x] of Object.entries(v)) if ([0, 1, 2, 3].includes(+x)) out.topics[k][t] = +x; }
    for (const [k, v] of Object.entries(o.custom || {})) if (BY[k] && Array.isArray(v)) out.custom[k] = v.filter((c) => c && typeof c.name === 'string' && c.name.trim()).slice(0, 40).map((c) => ({ id: String(c.id || `${k}:c${uid()}`), name: c.name.slice(0, 80) }));
    if (Array.isArray(o.plan)) out.plan = o.plan.filter((x) => x && isDay(x.d) && BY[x.s]).slice(0, 4000).map((x) => ({ id: String(x.id || uid()), d: x.d, s: x.s, k: ['topic', 'more', 'paper', 'review'].includes(x.k) ? x.k : 'topic', t: Array.isArray(x.t) ? x.t.map(String).slice(0, 6) : [], p: typeof x.p === 'string' ? x.p.slice(0, 80) : '', done: !!x.done, r: [1, 2, 3].includes(+x.r) ? +x.r : 0 }));
    if (Array.isArray(o.goals)) out.goals = o.goals.filter((g) => g && typeof g.text === 'string' && g.text.trim()).slice(0, 60).map((g) => ({ id: String(g.id || uid()), text: g.text.slice(0, 140), done: !!g.done }));
    out.view = ['today', 'days', 'topics', 'setup'].includes(o.view) ? o.view : (out.plan.length ? 'today' : 'setup');
    return out;
  }
  let R; try { R = clean(JSON.parse(localStorage.getItem(KEY))); } catch { R = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch { say('Could not save: this browser is blocking storage.'); } };
  const say = (msg) => { const t = document.getElementById('plToast'); if (!t) return; t.textContent = msg; t.hidden = false; clearTimeout(say.h); say.h = setTimeout(() => { t.hidden = true; }, 2800); };
  const subsOn = () => Object.keys(R.setup.subs).filter((k) => BY[k]).sort((a, b) => SUBJ.indexOf(BY[a]) - SUBJ.indexOf(BY[b]));
  const stateOf = (sid, tid) => (R.topics[sid] || {})[tid] || 0;
  const setState = (tid, v) => { const sid = tid.split(':')[0]; (R.topics[sid] = R.topics[sid] || {})[tid] = v; };

  /* ---------- building the schedule ---------- */
  // keep what is done; fit everything else into the days from `start` to the day before the mocks
  function build() {
    const st = R.setup, t = today(), start = st.from > t ? st.from : t, end = addDays(st.mock, -1), subs = subsOn();
    const kept = R.plan.filter((x) => x.done);
    const covered = {}; kept.forEach((x) => x.t.forEach((id) => { covered[id] = (covered[id] || 0) + 1; }));
    const papersDone = {}; kept.filter((x) => x.k === 'paper').forEach((x) => { papersDone[x.s + '|' + x.p] = (papersDone[x.s + '|' + x.p] || 0) + 1; });
    // the slots: each day's time cut into sessions (minus sessions already done that day)
    const slots = [];
    for (let d = start; d <= end; d = addDays(d, 1)) {
      const wk = parseDay(d).getDay(); if (st.off !== '' && wk === +st.off) continue;
      let n = Math.floor((wk === 0 || wk === 6 ? st.we : st.wd) / st.len) - kept.filter((x) => x.d === d).length;
      for (let i = 0; i < n; i++) slots.push(d);
      if (slots.length > 3000) break;
    }
    // what each subject still needs: its topics (red ones twice), then its past papers
    const W = { 1: 0.75, 2: 1, 3: 1.45 };   // confident, some work, lots of work
    const Q = subs.map((sid) => {
      const learn = [], more = [];
      for (const tp of topicsOf(sid)) {
        const s = stateOf(sid, tp.id); if (s === 3) continue;
        const need = (s === 1 ? 2 : 1) * tp.n - (covered[tp.id] || 0);
        for (let i = 0; i < need; i++) (i === 0 || (tp.n > 1 && i < tp.n) ? learn : more).push({ k: i === 0 || i < tp.n ? 'topic' : 'more', t: [tp.id] });
      }
      const papers = [];
      BY[sid].papers.forEach((p) => { for (let i = (papersDone[sid + '|' + p] || 0); i < 2; i++) papers.push({ k: 'paper', p, t: [] }); });
      return { sid, w: W[st.subs[sid]] || 1, learn, more, papers };
    });
    const T = slots.length, need = Q.reduce((a, q) => a + q.learn.length + q.more.length + q.papers.length, 0);
    let spare = 0;
    if (need > T) {
      // too little time: share the slots by weight, then drop second sessions, fewer papers, and pair topics up
      const tot = Q.reduce((a, q) => a + q.w * (q.learn.length + q.more.length + q.papers.length), 0) || 1;
      Q.forEach((q) => { q.share = Math.max(Math.min(1, T), Math.floor(T * q.w * (q.learn.length + q.more.length + q.papers.length) / tot)); });
      let left = T - Q.reduce((a, q) => a + q.share, 0); for (const q of Q.slice().sort((a, b) => b.w - a.w)) { if (left <= 0) break; q.share++; left--; }
      Q.forEach((q) => {
        if (q.learn.length + q.more.length + q.papers.length <= q.share) return;
        q.more = q.more.slice(0, Math.max(0, q.share - q.learn.length - q.papers.length));
        if (q.learn.length + q.more.length + q.papers.length <= q.share) return;
        const keepP = Math.min(q.papers.length, Math.max(1, Math.floor(q.share / 4)), BY[q.sid].papers.length); q.papers = q.papers.filter((p, i, a) => a.findIndex((x) => x.p === p.p) === i).slice(0, keepP);
        const room = Math.max(1, q.share - q.papers.length - q.more.length), per = Math.ceil(q.learn.length / room), grouped = [];
        for (let i = 0; i < q.learn.length; i += per) grouped.push({ k: 'topic', t: [...new Set(q.learn.slice(i, i + per).flatMap((x) => x.t))].slice(0, 6) });
        q.learn = grouped;
      });
    } else {
      // time to spare: a review session per few topics, the rest left free
      Q.forEach((q) => { const n = Math.min(Math.floor((T - need) * q.w / Q.reduce((a, x) => a + x.w, 0)), Math.ceil(topicsOf(q.sid).length / 4)); q.review = Array.from({ length: Math.max(0, n) }, () => ({ k: 'review', t: [] })); });
    }
    // each subject's queue: topics in syllabus order, the second sessions spread through, papers and reviews at the end
    Q.forEach((q) => {
      const items = q.learn.slice(), gap = q.more.length ? Math.max(2, Math.floor(items.length / q.more.length)) : 0;
      q.more.forEach((m, i) => { const at = Math.min(items.length, (i + 1) * gap + i + 2); items.splice(at, 0, m); });
      // past papers from about 60% of the way through, so the last weeks mix papers with the final topics
      const base = items.length; q.papers.forEach((p, i) => { items.splice(Math.min(items.length, Math.round(base * (q.papers.length > 1 ? 0.55 + 0.45 * i / (q.papers.length - 1) : 1)) + i), 0, p); });
      q.items = items.concat(q.review || []); q.total = q.items.length; q.used = 0;
    });
    const all = Q.reduce((a, q) => a + q.total, 0); spare = Math.max(0, T - all);
    // hand out the slots: the subject furthest behind its fair pace goes next, mixing subjects within a day
    const plan = []; let dayCount = {}, lastDay = '', prev = '';
    const used = Math.min(T, all);
    // spread the sessions over the whole period: skip slots evenly when there is time to spare
    const pickSlots = []; for (let i = 0; i < used; i++) pickSlots.push(slots[Math.floor(i * T / Math.max(1, used))]);
    pickSlots.forEach((d, i) => {
      if (d !== lastDay) { dayCount = {}; lastDay = d; prev = ''; }
      const open = Q.filter((q) => q.used < q.total); if (!open.length) return;
      const behind = (q) => q.total * (i + 1) / used - q.used;
      const order = open.slice().sort((a, b) => behind(b) - behind(a));
      const q = order.find((x) => x.sid !== prev && (dayCount[x.sid] || 0) < 2) || order.find((x) => x.sid !== prev) || order[0];
      const it = q.items[q.used++]; dayCount[q.sid] = (dayCount[q.sid] || 0) + 1; prev = q.sid;
      plan.push({ id: uid(), d, s: q.sid, k: it.k, t: it.t, p: it.p || '', done: false, r: 0 });
    });
    R.plan = kept.concat(plan).sort((a, b) => a.d.localeCompare(b.d));
    return { sessions: plan.length, days: new Set(plan.map((x) => x.d)).size, spare, short: need > T };
  }

  /* ---------- the parts of a session ---------- */
  function label(x) {
    if (x.k === 'paper') return `${x.p}: past paper`;
    if (x.k === 'review') return 'Review your red and amber topics';
    const names = x.t.map(topicName);
    return (x.k === 'more' ? 'Exam questions: ' : '') + (names.length > 2 ? `${names.slice(0, 2).join(' · ')} +${names.length - 2} more` : names.join(' · '));
  }
  function hint(x) {
    if (x.k === 'paper') return 'Do it timed, then mark it with the mark scheme. Set any topic you lost marks on to red.';
    if (x.k === 'review') return 'Pick your reddest topics in the checklist: redo questions you got wrong and test yourself without notes.';
    if (x.k === 'more') return 'Exam-style questions on this topic, marked with the mark scheme. Rewrite anything you got wrong.';
    return 'Read your notes, make flashcards or a mind map, then try 5 to 10 exam questions without notes.';
  }
  const pastPapers = (s) => `https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-${s.cam}/past-papers/`;
  function sessionHtml(x, opts = {}) {
    const s = BY[x.s], t = today(), late = !x.done && x.d < t;
    return `<li class="rv-s${x.done ? ' is-done' : ''}${late ? ' is-late' : ''}" style="--hue:${s.hue}">
      <label class="rv-tick"><input type="checkbox" data-sdone="${x.id}"${x.done ? ' checked' : ''}><span class="visually-hidden">Done</span></label>
      <div class="rv-s-main"><span class="rv-s-sub">${esc(s.name)}${opts.date ? ` · ${nice(x.d)}` : ''}${late ? ' · missed' : ''}</span><b>${esc(label(x))}</b>
        ${opts.full ? `<small>${esc(hint(x))}</small>` : ''}
        ${x.done && x.k !== 'paper' && x.k !== 'review' ? `<span class="rv-rate" role="group" aria-label="How did it go?">${[[3, 'Got it'], [2, 'Nearly'], [1, 'Still stuck']].map(([v, l]) => `<button type="button" class="rv-r${v}${x.r === v ? ' is-on' : ''}" data-rate="${x.id}|${v}" aria-pressed="${x.r === v}">${l}</button>`).join('')}</span>` : ''}
        <span class="rv-links"><a href="${esc(s.url)}">Revise on Fresh</a>${x.k === 'paper' || opts.full ? `<a href="${pastPapers(s)}" target="_blank" rel="noopener">Past papers</a>` : ''}</span>
      </div><span class="rv-s-min">${R.setup.len}m</span></li>`;
  }

  /* ---------- views ---------- */
  const VIEWS = [['today', 'Today'], ['days', 'Day by day'], ['topics', 'Topic checklist'], ['setup', 'Set up']];
  function render() {
    if (!R.plan.length && (R.view === 'today' || R.view === 'days')) R.view = 'setup';
    const nav = `<div class="rv-nav" role="tablist" aria-label="Revision schedule">${VIEWS.map(([k, l]) => `<button type="button" role="tab" data-view="${k}" aria-selected="${R.view === k}"${!R.plan.length && (k === 'today' || k === 'days') ? ' disabled' : ''}>${l}</button>`).join('')}</div>`;
    app.innerHTML = nav + (R.view === 'today' ? vToday() : R.view === 'days' ? vDays() : R.view === 'topics' ? vTopics() : vSetup());
    if (R.view === 'setup') countSetup();
  }

  function vSetup() {
    const st = R.setup, on = st.subs, t = today();
    const mins = (v, max) => [0, 30, 45, 60, 90, 120, 150, 180, 240, 300, 360].filter((m) => m <= max).map((m) => `<option value="${m}"${m === v ? ' selected' : ''}>${m ? fmtMin(m) : 'None'}</option>`).join('');
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return `<div class="pl-card rv-intro"><h2>${R.plan.length ? 'Change your schedule' : 'Make your revision schedule'}</h2>
      <p class="pl-note">Pick the subjects you sit, say how much time you have and when your mocks start. Fresh splits every syllabus topic and past paper into sessions, day by day, fairly between your subjects. ${R.plan.length ? 'Rebuilding keeps every session you have ticked off.' : ''}</p></div>
    <form class="pl-card rv-setup" id="rvSetup">
      <h2>1 · When</h2>
      <div class="rv-fields">
        <label>Mock exams start<input type="date" name="mock" value="${st.mock}" min="${t}" required><small>GIS mocks: 11 to 22 January 2027</small></label>
        <label>Start revising from<input type="date" name="from" value="${st.from < t ? t : st.from}" min="${t}" required></label>
        <label>Study time on school days<select name="wd">${mins(st.wd, 300)}</select></label>
        <label>Study time on weekends<select name="we">${mins(st.we, 360)}</select></label>
        <label>Each session lasts<select name="len">${[30, 45, 60].map((m) => `<option value="${m}"${m === st.len ? ' selected' : ''}>${m} minutes</option>`).join('')}</select></label>
        <label>A day off each week<select name="off"><option value="">No day off</option>${days.map((d, i) => `<option value="${i}"${String(i) === st.off ? ' selected' : ''}>${d}</option>`).join('')}</select></label>
      </div>
      <h2>2 · Your subjects</h2>
      <p class="pl-note rv-tip">Tick each subject you sit, then say how much work it needs: subjects that need more get more sessions.</p>
      <ul class="rv-subs">${SUBJ.map((s) => { const v = on[s.id]; return `<li class="rv-sub${v ? ' is-on' : ''}" style="--hue:${s.hue}">
        <label class="rv-sub-name"><input type="checkbox" name="sub" value="${s.id}"${v ? ' checked' : ''}><span><b>${esc(s.name)}</b><small>${s.code} · ${s.topics.length} topics</small></span></label>
        <select name="pri-${s.id}" aria-label="How much work ${esc(s.name)} needs"${v ? '' : ' disabled'}>${[[3, 'Needs lots of work'], [2, 'Needs some work'], [1, 'Confident']].map(([k, l]) => `<option value="${k}"${(v || 2) === k ? ' selected' : ''}>${l}</option>`).join('')}</select></li>`; }).join('')}</ul>
      <p class="rv-count" id="rvCount" aria-live="polite"></p>
      <div class="pl-row"><button type="submit" class="pl-btn">${R.plan.length ? 'Rebuild my schedule' : 'Make my schedule'}</button>${R.plan.length ? '<button type="button" class="pl-chip pl-danger" data-act="reset">Start again from scratch</button>' : ''}</div>
    </form>
    <details class="pl-card rv-backup"><summary>Back up your revision schedule</summary><p class="pl-note">Your schedule, ratings and goals live in this browser only. Save a backup file here and load it on another device.</p>
      <div class="pl-row"><button type="button" class="pl-btn pl-btn-2" data-act="export">Save a backup file</button><label class="pl-btn pl-btn-2 pl-file">Load a backup file<input type="file" id="rvImport" accept=".json,application/json"></label></div></details>`;
  }
  function readSetup(f) {
    const fd = new FormData(f), subs = {};
    fd.getAll('sub').forEach((k) => { if (BY[k]) subs[k] = +fd.get('pri-' + k) || 2; });
    return { from: fd.get('from') || today(), mock: fd.get('mock') || MOCKS, wd: +fd.get('wd') || 0, we: +fd.get('we') || 0, len: +fd.get('len') || 45, off: fd.get('off') || '', subs };
  }
  function countSetup() {
    const f = document.getElementById('rvSetup'), out = document.getElementById('rvCount'); if (!f || !out) return;
    const s = readSetup(f), t = today(), start = s.from > t ? s.from : t; let slots = 0, days = 0;
    for (let d = start; d < s.mock && days < 400; d = addDays(d, 1)) { const wk = parseDay(d).getDay(); if (s.off !== '' && wk === +s.off) continue; days++; slots += Math.floor((wk === 0 || wk === 6 ? s.we : s.wd) / s.len); }
    const n = Object.keys(s.subs), topics = n.reduce((a, k) => a + BY[k].topics.reduce((b, x) => b + (+x.split(' | ')[1] || 1), 0) + BY[k].papers.length * 2, 0);
    out.innerHTML = !n.length ? 'Tick at least one subject.' : s.mock <= start ? 'Your mocks must be after the day you start.' :
      `<b>${slots} sessions</b> over ${days} days (${fmtMin(slots * s.len)}) for ${n.length} subject${n.length === 1 ? '' : 's'} with about ${topics} topic and past-paper sessions. ${slots >= topics ? 'That is enough time for every topic, with time to review.' : `That is not quite enough, so some topics will be paired up. More time each day would help.`}`;
  }

  function stats() {
    const t = today(), done = R.plan.filter((x) => x.done).length, all = R.plan.length;
    let streak = 0; for (let d = R.plan.some((x) => x.d === t && x.done) ? t : addDays(t, -1); R.plan.some((x) => x.d === d && x.done); d = addDays(d, -1)) streak++;
    return { done, all, streak, missed: R.plan.filter((x) => !x.done && x.d < t).length, left: between(t, R.setup.mock) };
  }
  function vToday() {
    const t = today(), S = stats(), mine = R.plan.filter((x) => x.d === t), wk = mondayOf(t), week = R.plan.filter((x) => x.d >= wk && x.d <= addDays(wk, 6));
    const pct = S.all ? Math.round(S.done / S.all * 100) : 0, next = R.plan.find((x) => x.d > t && !x.done);
    const goals = subsOn().map((sid) => { const xs = week.filter((x) => x.s === sid); if (!xs.length) return ''; const d = xs.filter((x) => x.done).length;
      const names = [...new Set(xs.filter((x) => x.k === 'topic' || x.k === 'more').flatMap((x) => x.t.map(topicName)))], pp = xs.filter((x) => x.k === 'paper').length;
      return `<li class="rv-goal${d === xs.length ? ' is-done' : ''}" style="--hue:${BY[sid].hue}"><div><b>${esc(BY[sid].name)}</b><span>${names.length ? esc(names.slice(0, 3).join(', ')) + (names.length > 3 ? ` and ${names.length - 3} more` : '') : ''}${names.length && pp ? ' · ' : ''}${pp ? `${pp} past paper${pp === 1 ? '' : 's'}` : ''}</span></div><span class="rv-bar"><i style="width:${(d / xs.length * 100).toFixed(0)}%"></i></span><small>${d} / ${xs.length}</small></li>`; }).join('');
    return `<div class="rv-stats">
        <div class="pl-card rv-stat"><span>Mocks in</span><b>${S.left > 0 ? S.left + ' day' + (S.left === 1 ? '' : 's') : S.left === 0 ? 'Today' : 'Done'}</b><small>${nice(R.setup.mock, { weekday: 'short', day: 'numeric', month: 'long' })}</small></div>
        <div class="pl-card rv-stat"><span>Schedule done</span><b>${pct}%</b><small>${S.done} of ${S.all} sessions</small><span class="rv-bar"><i style="width:${pct}%"></i></span></div>
        <div class="pl-card rv-stat"><span>Streak</span><b>${S.streak} day${S.streak === 1 ? '' : 's'}</b><small>with a session ticked off</small></div>
      </div>
      ${S.missed ? `<div class="pl-card rv-late"><p><b>${S.missed} missed session${S.missed === 1 ? '' : 's'}.</b> No problem: rebuild to fit ${S.missed === 1 ? 'it' : 'them'} into the days left. Done sessions stay.</p><button type="button" class="pl-btn" data-act="rebuild">Fit them back in</button></div>` : ''}
      <section class="pl-card"><div class="pl-row"><h2>Today · ${nice(t, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><small class="rv-muted">${mine.filter((x) => x.done).length} of ${mine.length} done</small></div>
        ${mine.length ? `<ul class="rv-list">${mine.map((x) => sessionHtml(x, { full: true })).join('')}</ul>` : `<p class="pl-empty">Nothing scheduled today.${next ? ` Next: <b>${esc(BY[next.s].name)}</b>, ${nice(next.d, { weekday: 'long' })}.` : ''}</p>`}
        ${mine.length && mine.every((x) => x.done) ? '<p class="rv-yay">Everything for today is done. Well done.</p>' : ''}
      </section>
      <section class="pl-card"><h2>This week’s goals</h2>${goals ? `<ul class="rv-goals">${goals}</ul>` : '<p class="pl-empty">No sessions this week.</p>'}
        <h3 class="rv-h3">My own goals</h3>
        <form class="pl-add" id="rvGoal"><label class="visually-hidden" for="rvGoalText">New goal</label><input id="rvGoalText" maxlength="140" placeholder="e.g. Score 70% on a Chemistry Paper 4" autocomplete="off"><button class="pl-btn" type="submit">Add</button></form>
        <ul class="rv-mygoals">${R.goals.map((g) => `<li class="pl-task${g.done ? ' is-done' : ''}"><label><input type="checkbox" data-goal="${g.id}"${g.done ? ' checked' : ''}><span>${esc(g.text)}</span></label><button type="button" class="pl-x" data-delgoal="${g.id}" aria-label="Delete goal: ${esc(g.text)}">×</button></li>`).join('') || '<li class="pl-empty">Add a goal you want to reach before the mocks.</li>'}</ul>
      </section>`;
  }
  function vDays() {
    const t = today(), byWeek = {};
    R.plan.forEach((x) => { (byWeek[mondayOf(x.d)] = byWeek[mondayOf(x.d)] || []).push(x); });
    const weeks = Object.keys(byWeek).sort();
    return `<p class="pl-note rv-tip">Tick a session when it is done, then say how it went: that updates your topic checklist. Missed one? Use <b>Fit them back in</b> on Today.</p>` + weeks.map((w) => {
      const xs = byWeek[w], d = xs.filter((x) => x.done).length, past = addDays(w, 6) < t, cur = w === mondayOf(t);
      const days = [...new Set(xs.map((x) => x.d))].sort();
      return `<details class="pl-card rv-week${cur ? ' is-now' : ''}"${cur || (!past && !weeks.some((k) => k === mondayOf(t))) ? ' open' : ''}><summary><b>Week of ${nice(w, { day: 'numeric', month: 'long' })}</b><span>${d} / ${xs.length} done</span><span class="rv-bar"><i style="width:${(d / xs.length * 100).toFixed(0)}%"></i></span></summary>
        ${days.map((k) => `<div class="rv-day${k === t ? ' is-today' : ''}"><h3>${k === t ? 'Today · ' : ''}${nice(k, { weekday: 'long', day: 'numeric', month: 'short' })}</h3><ul class="rv-list">${xs.filter((x) => x.d === k).map((x) => sessionHtml(x)).join('')}</ul></div>`).join('')}</details>`;
    }).join('');
  }
  function vTopics() {
    const subs = subsOn();
    if (!subs.length) return '<p class="pl-empty">Choose your subjects in <b>Set up</b> first.</p>';
    const L = { 0: 'Not started', 1: 'Still stuck', 2: 'Nearly', 3: 'Got it' };
    return `<p class="pl-note rv-tip">Rate every topic as you revise it. <b>Still stuck</b> topics get two sessions when you rebuild; <b>Got it</b> topics are left out, so your time goes where you need it.</p>` + subs.map((sid) => {
      const s = BY[sid], tps = topicsOf(sid), n = tps.filter((x) => stateOf(sid, x.id) === 3).length, cov = new Set(R.plan.filter((x) => x.done && x.s === sid).flatMap((x) => x.t));
      const cnt = [3, 2, 1, 0].map((v) => tps.filter((x) => stateOf(sid, x.id) === v).length);
      return `<details class="pl-card rv-topics" style="--hue:${s.hue}"${subs.length === 1 ? ' open' : ''}><summary><span class="rv-dot"></span><b>${esc(s.name)}</b><span class="rv-mini">${cnt[0]} got it · ${cnt[1]} nearly · ${cnt[2]} stuck · ${cnt[3]} not started</span><span class="rv-bar"><i style="width:${(n / Math.max(1, tps.length) * 100).toFixed(0)}%"></i></span></summary>
        <div class="rv-links rv-top-links"><a href="${esc(s.url)}">Revise ${esc(s.name)} on Fresh</a><a href="${pastPapers(s)}" target="_blank" rel="noopener">Cambridge ${s.code} past papers</a></div>
        <ol class="rv-tlist">${tps.map((tp) => { const v = stateOf(sid, tp.id); return `<li class="rv-t is-${v}"><span class="rv-tname">${esc(tp.name)}${cov.has(tp.id) ? ' <i class="rv-cov" title="Revised in a session">✓ revised</i>' : ''}</span>
          <span class="rv-rate" role="group" aria-label="${esc(tp.name)}: ${L[v]}">${[[3, 'Got it'], [2, 'Nearly'], [1, 'Stuck']].map(([k, l]) => `<button type="button" class="rv-r${k}${v === k ? ' is-on' : ''}" data-topic="${tp.id}|${k}" aria-pressed="${v === k}">${l}</button>`).join('')}</span>
          ${tp.own ? `<button type="button" class="pl-x" data-deltopic="${tp.id}" aria-label="Remove ${esc(tp.name)}">×</button>` : ''}</li>`; }).join('')}</ol>
        <form class="pl-add" data-addtopic="${sid}"><label class="visually-hidden" for="rvT-${sid}">Add a topic to ${esc(s.name)}</label><input id="rvT-${sid}" maxlength="80" placeholder="Add your own topic" autocomplete="off"><button class="pl-btn pl-btn-2" type="submit">Add</button></form>
      </details>`;
    }).join('');
  }

  /* ---------- events ---------- */
  app.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]'); if (v && !v.disabled) { R.view = v.dataset.view; save(); render(); return; }
    const r = e.target.closest('[data-rate]'); if (r) { const [id, k] = r.dataset.rate.split('|'), x = R.plan.find((y) => y.id === id); if (x) { x.r = +k; x.t.forEach((tid) => setState(tid, +k)); save(); render(); say(+k === 1 ? 'Marked as still stuck: it gets another session when you rebuild.' : 'Saved to your topic checklist.'); } return; }
    const tp = e.target.closest('[data-topic]'); if (tp) { const [id, k] = tp.dataset.topic.split('|'); setState(id, stateOf(id.split(':')[0], id) === +k ? 0 : +k); save(); render(); return; }
    const dt = e.target.closest('[data-deltopic]'); if (dt) { const sid = dt.dataset.deltopic.split(':')[0]; R.custom[sid] = (R.custom[sid] || []).filter((c) => c.id !== dt.dataset.deltopic); save(); render(); return; }
    const dg = e.target.closest('[data-delgoal]'); if (dg) { R.goals = R.goals.filter((g) => g.id !== dg.dataset.delgoal); save(); render(); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'rebuild') { const r2 = build(); save(); render(); say(`Rebuilt: ${r2.sessions} sessions from today to your mocks.`); }
    if (a.dataset.act === 'reset' && confirm('Delete your schedule, ratings, own topics and goals in this browser?')) { R = fresh(); save(); render(); say('Started again.'); }
    if (a.dataset.act === 'export') {
      const blob = new Blob([JSON.stringify({ app: 'fresh-revision', saved: new Date().toISOString(), ...R }, null, 1)], { type: 'application/json' });
      const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = `fresh-revision-${today()}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 1000);
    }
  });
  app.addEventListener('change', (e) => {
    const c = e.target.closest('[data-sdone]'); if (c) { const x = R.plan.find((y) => y.id === c.dataset.sdone); if (x) { x.done = c.checked; if (x.done) x.t.forEach((tid) => { if (!stateOf(tid.split(':')[0], tid)) setState(tid, 2); }); save(); render(); if (x.done) say(x.k === 'paper' || x.k === 'review' ? 'Ticked off. Nice work.' : 'Ticked off. How did it go? Rate it below.'); } return; }
    const g = e.target.closest('[data-goal]'); if (g) { const x = R.goals.find((y) => y.id === g.dataset.goal); if (x) { x.done = g.checked; save(); render(); if (x.done) say('Goal reached!'); } return; }
    if (e.target.name === 'sub') { const sel = e.target.closest('.rv-sub').querySelector('select'); sel.disabled = !e.target.checked; e.target.closest('.rv-sub').classList.toggle('is-on', e.target.checked); }
    if (e.target.closest('#rvSetup')) countSetup();
    if (e.target.id === 'rvImport') importFile(e.target);
  });
  app.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'rvSetup') {
      const s = readSetup(e.target), t = today();
      if (!Object.keys(s.subs).length) { say('Tick at least one subject.'); return; }
      if (s.mock <= (s.from > t ? s.from : t)) { say('Your mocks must be after the day you start.'); return; }
      R.setup = s; const r = build(); R.view = 'today'; save(); render();
      say(r.sessions ? `Your schedule is ready: ${r.sessions} sessions over ${r.days} days.` : 'No study time fits before your mocks. Add more time per day.');
      return;
    }
    if (e.target.id === 'rvGoal') { const i = document.getElementById('rvGoalText'), v = i.value.trim(); if (!v) return; R.goals.push({ id: uid(), text: v.slice(0, 140), done: false }); save(); render(); document.getElementById('rvGoalText').focus(); return; }
    const sid = e.target.dataset.addtopic; if (sid) { const i = e.target.querySelector('input'), v = i.value.trim(); if (!v) return; (R.custom[sid] = R.custom[sid] || []).push({ id: `${sid}:c${uid()}`, name: v.slice(0, 80) }); save(); render(); const again = document.getElementById('rvT-' + sid); if (again) { again.closest('details').open = true; again.focus(); } }
  });
  async function importFile(inp) {
    const f = inp.files[0]; inp.value = ''; if (!f) return;
    try { const o = JSON.parse(await f.text()); if (!o || o.app !== 'fresh-revision') throw 0; const d = clean(o);
      if (!confirm(`Replace the schedule in this browser with the backup (${d.plan.length} sessions)?`)) return; R = d; save(); render(); say('Backup loaded.'); } catch { say('That file is not a Fresh revision schedule backup.'); }
  }
  window.addEventListener('storage', (e) => { if (e.key === KEY) { try { R = clean(JSON.parse(e.newValue)); } catch { R = fresh(); } render(); } });
  render();
  // a new day: Today moves on by itself
  let day = today(); setInterval(() => { if (today() !== day) { day = today(); render(); } }, 60000);
})();
