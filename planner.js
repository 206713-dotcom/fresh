/* Fresh Planner: a day-by-day to-do list, the school's mock exam dates and a study-time tracker.
   Everything is saved in this browser only (localStorage key fresh:planner). No names, no accounts, no server.
   Backup: Save a backup file / Load a backup file moves it to another device. */
(function () {
  'use strict';

  /* School mock exams, filled in by the school. Format:
     { subject: 'Biology Paper 4', date: 'YYYY-MM-DD', time: '09:00', year: 'Y11' }  (time and year are optional) */
  const SCHOOL_EXAMS = [];

  const SUBJECTS = ['Mathematics', 'English Language', 'English Literature', 'Biology', 'Chemistry', 'Physics', 'Computer Science', 'Design & Technology', 'Geography', 'History', 'Sociology', 'Economics', 'Business Studies', 'Digital SAT', 'Python', 'Other'];
  const KEY = 'fresh:planner';

  /* ---------- pure helpers (tested in tests/planner.test.mjs) ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
  const mondayOf = (k) => { const d = parseDay(k); return addDays(k, -((d.getDay() + 6) % 7)); };
  const weekOf = (k) => { const m = mondayOf(k); return Array.from({ length: 7 }, (_, i) => addDays(m, i)); };
  const daysBetween = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
  const fmtMin = (m) => { m = Math.round(m); const h = Math.floor(m / 60); return h ? `${h}h ${pad(m % 60)}m` : `${m}m`; };
  const empty = () => ({ tasks: [], logs: [], timer: null });
  // accept only well-formed data from storage or a backup file
  function clean(o) {
    const out = empty(); if (!o || typeof o !== 'object') return out;
    const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
    if (Array.isArray(o.tasks)) out.tasks = o.tasks.filter((t) => t && isDay(t.date) && typeof t.text === 'string' && t.text.trim())
      .map((t) => ({ id: String(t.id || Math.random().toString(36).slice(2)), date: t.date, text: t.text.slice(0, 200), subject: SUBJECTS.includes(t.subject) ? t.subject : '', done: !!t.done }));
    if (Array.isArray(o.logs)) out.logs = o.logs.filter((l) => l && isDay(l.date) && Number.isFinite(+l.min) && +l.min > 0 && +l.min <= 1440)
      .map((l) => ({ id: String(l.id || Math.random().toString(36).slice(2)), date: l.date, subject: SUBJECTS.includes(l.subject) ? l.subject : 'Other', min: Math.round(+l.min) }));
    if (o.timer && SUBJECTS.includes(o.timer.subject) && Number.isFinite(+o.timer.acc)) out.timer = { subject: o.timer.subject, acc: +o.timer.acc, start: Number.isFinite(+o.timer.start) && o.timer.start ? +o.timer.start : null };
    return out;
  }
  const minutesOn = (logs, days) => { const s = new Set(days); return logs.filter((l) => s.has(l.date)).reduce((a, l) => a + l.min, 0); };
  const bySubject = (logs, days) => { const s = new Set(days), m = {}; logs.forEach((l) => { if (s.has(l.date)) m[l.subject] = (m[l.subject] || 0) + l.min; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const upcoming = (exams, today) => exams.filter((e) => e.date >= today).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));

  const core = { dayKey, addDays, mondayOf, weekOf, daysBetween, fmtMin, clean, minutesOn, bySubject, upcoming, SUBJECTS };
  if (typeof module !== 'undefined') { module.exports = core; return; }

  /* ---------- state ---------- */
  let S;
  try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { S = empty(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Could not save: this browser is blocking storage.'); } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const today = () => dayKey(new Date());
  let day = today();

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const dayName = (k, opt) => parseDay(k).toLocaleDateString('en-GB', opt || { weekday: 'short', day: 'numeric', month: 'short' });
  // the subjects the student chose in setup (planner-start.js) come first in every subject list
  function mySubjects() { try { const a = JSON.parse(localStorage.getItem('fresh:plan-start')), names = Object.fromEntries((window.FRESH_REVISION_SUBJECTS || []).map((s) => [s.id, s.name])); return (a && Array.isArray(a.mine) ? a.mine : []).map((id) => names[id]).filter((n) => SUBJECTS.includes(n)); } catch { return []; } }
  const ordered = () => { const mine = mySubjects(); return mine.concat(SUBJECTS.filter((s) => !mine.includes(s))); };
  const subjOptions = (sel, blank) => (blank ? `<option value="">${blank}</option>` : '') + ordered().map((s) => `<option${s === sel ? ' selected' : ''}>${esc(s)}</option>`).join('');
  function toast(msg) { const t = $('#plToast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 2600); }

  /* ---------- tabs ---------- */
  const TABS = ['home', 'plan', 'revise', 'exams', 'tracker'];
  function showTab(id) {
    if (!TABS.includes(id)) id = 'home';
    TABS.forEach((t) => { $('#pl-' + t).hidden = t !== id; const b = $(`[data-tab="${t}"]`); b.setAttribute('aria-selected', t === id); b.tabIndex = t === id ? 0 : -1; });
    if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
    document.dispatchEvent(new CustomEvent('planner:tab', { detail: id }));
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) { showTab(b.dataset.tab); b.focus(); } });
  $('.pl-tabs').addEventListener('keydown', (e) => {
    const i = TABS.indexOf(document.activeElement.dataset.tab); if (i < 0) return;
    const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!n) return;
    e.preventDefault(); const t = TABS[(i + n + TABS.length) % TABS.length]; showTab(t); $(`[data-tab="${t}"]`).focus();
  });
  window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

  /* ---------- plan: day-by-day to-do list ---------- */
  function renderPlan() {
    const t = today(), week = weekOf(day);
    $('#plPick').value = day;
    $('#plWeekLabel').textContent = `${dayName(week[0], { day: 'numeric', month: 'short' })} – ${dayName(week[6], { day: 'numeric', month: 'short', year: 'numeric' })}`;
    $('#plDays').innerHTML = week.map((k) => {
      const ts = S.tasks.filter((x) => x.date === k), left = ts.filter((x) => !x.done).length;
      return `<button type="button" class="pl-day${k === day ? ' is-on' : ''}${k === t ? ' is-today' : ''}" data-day="${k}" aria-pressed="${k === day}">
        <span>${dayName(k, { weekday: 'short' })}</span><b>${parseDay(k).getDate()}</b><small>${ts.length ? (left ? `${left} to do` : 'all done ✓') : '&nbsp;'}</small></button>`;
    }).join('');
    $('#plDayTitle').textContent = day === t ? `Today · ${dayName(day, { weekday: 'long', day: 'numeric', month: 'long' })}` : dayName(day, { weekday: 'long', day: 'numeric', month: 'long' });
    const list = S.tasks.filter((x) => x.date === day).sort((a, b) => a.done - b.done);
    $('#plTasks').innerHTML = list.length ? list.map((x) => `<li class="pl-task${x.done ? ' is-done' : ''}">
        <label><input type="checkbox" data-done="${x.id}"${x.done ? ' checked' : ''}><span>${esc(x.text)}</span></label>
        ${x.subject ? `<em>${esc(x.subject)}</em>` : ''}
        <button type="button" class="pl-x" data-del-task="${x.id}" aria-label="Delete: ${esc(x.text)}">×</button></li>`).join('')
      : `<li class="pl-empty">Nothing planned${day === t ? ' for today' : ''}. Add a task above.</li>`;
    const late = S.tasks.filter((x) => !x.done && x.date < t);
    $('#plLate').hidden = !late.length || day !== t;
    $('#plLateN').textContent = late.length === 1 ? '1 unfinished task' : `${late.length} unfinished tasks`;
  }
  $('#plAdd').addEventListener('submit', (e) => {
    e.preventDefault(); const inp = $('#plText'), text = inp.value.trim(); if (!text) { inp.focus(); return; }
    S.tasks.push({ id: uid(), date: day, text: text.slice(0, 200), subject: $('#plSubj').value, done: false }); save(); inp.value = ''; inp.focus(); renderPlan();
  });
  $('#pl-plan').addEventListener('click', (e) => {
    const d = e.target.closest('[data-day]'); if (d) { day = d.dataset.day; renderPlan(); return; }
    const del = e.target.closest('[data-del-task]'); if (del) { S.tasks = S.tasks.filter((x) => x.id !== del.dataset.delTask); save(); renderPlan(); return; }
    const w = e.target.closest('[data-week]'); if (w) { day = w.dataset.week === '0' ? today() : addDays(day, 7 * +w.dataset.week); renderPlan(); return; }
    if (e.target.closest('#plMoveLate')) { const t = today(); let n = 0; S.tasks.forEach((x) => { if (!x.done && x.date < t) { x.date = t; n++; } }); save(); day = t; renderPlan(); toast(`Moved ${n} task${n === 1 ? '' : 's'} to today.`); }
  });
  $('#pl-plan').addEventListener('change', (e) => { const c = e.target.closest('[data-done]'); if (c) { const x = S.tasks.find((y) => y.id === c.dataset.done); if (x) { x.done = c.checked; save(); renderPlan(); } } });
  $('#plPick').addEventListener('change', (e) => { if (e.target.value) { day = e.target.value; renderPlan(); } });

  /* ---------- mock exams ---------- */
  function renderExams() {
    const t = today(), years = [...new Set(SCHOOL_EXAMS.map((e) => e.year).filter(Boolean))].sort(), sel = $('#plYear');
    sel.parentElement.hidden = !years.length;
    if (years.length && sel.options.length !== years.length + 1) sel.innerHTML = '<option value="">All year groups</option>' + years.map((y) => `<option>${esc(y)}</option>`).join('');
    const list = upcoming(SCHOOL_EXAMS, t).filter((e) => !sel.value || !e.year || e.year === sel.value);
    const next = list[0];
    $('#plNext').innerHTML = next ? (() => { const n = daysBetween(t, next.date); return `<p class="pl-dday"><b>${n === 0 ? 'Today' : 'D-' + n}</b><span>Next: ${esc(next.subject)}, ${dayName(next.date, { weekday: 'long', day: 'numeric', month: 'long' })}${next.time ? ' at ' + esc(next.time) : ''}</span></p>`; })() : '';
    $('#plExams').innerHTML = list.length ? list.map((e) => { const n = daysBetween(t, e.date);
      return `<li class="pl-exam${n <= 7 ? ' is-soon' : ''}"><b class="pl-count">${n === 0 ? 'Today' : 'D-' + n}</b><div><strong>${esc(e.subject)}</strong><span>${dayName(e.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}${e.time ? ' · ' + esc(e.time) : ''}${e.year ? ' · ' + esc(e.year) : ''}</span></div>
        <button type="button" class="pl-chip" data-plan-exam="${esc(e.date)}|${esc(e.subject)}">Plan revision</button></li>`; }).join('')
      : `<li class="pl-empty">${SCHOOL_EXAMS.length ? 'No upcoming mock exams.' : 'Mock exam dates will appear here once the school adds them.'}</li>`;
  }
  $('#plYear').addEventListener('change', renderExams);
  // "Plan revision": put a revision task on each of the 3 days before the exam
  $('#pl-exams').addEventListener('click', (e) => {
    const b = e.target.closest('[data-plan-exam]'); if (!b) return;
    const [date, subject] = b.dataset.planExam.split('|'), t = today(), subj = SUBJECTS.find((s) => subject.startsWith(s)) || '';
    let n = 0; for (let i = 3; i >= 1; i--) { const k = addDays(date, -i); if (k < t) continue; const text = `Revise for ${subject}`; if (S.tasks.some((x) => x.date === k && x.text === text)) continue; S.tasks.push({ id: uid(), date: k, text, subject: subj, done: false }); n++; }
    save(); renderPlan(); toast(n ? `Added ${n} revision task${n === 1 ? '' : 's'} to your plan.` : 'Those revision tasks are already in your plan.');
  });

  /* ---------- study tracker ---------- */
  const running = () => S.timer && S.timer.start;
  const timerMs = () => S.timer ? S.timer.acc + (S.timer.start ? Date.now() - S.timer.start : 0) : 0;
  function tick() {
    const ms = timerMs(), s = Math.floor(ms / 1000);
    $('#plClock').textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    $('#plStart').textContent = running() ? 'Pause' : S.timer ? 'Resume' : 'Start';
    $('#plStart').classList.toggle('is-on', !!running());
    $('#plStop').disabled = !S.timer; $('#plTSubj').disabled = !!S.timer;
    document.title = running() ? `${$('#plClock').textContent} · Planner | Fresh` : 'Planner | Fresh';
  }
  $('#plStart').addEventListener('click', () => {
    if (!S.timer) S.timer = { subject: $('#plTSubj').value, acc: 0, start: Date.now() };
    else if (S.timer.start) { S.timer.acc += Date.now() - S.timer.start; S.timer.start = null; }
    else S.timer.start = Date.now();
    save(); tick();
  });
  $('#plStop').addEventListener('click', () => {
    if (!S.timer) return; const min = Math.round(timerMs() / 60000), subj = S.timer.subject; S.timer = null;
    if (min >= 1) { S.logs.push({ id: uid(), date: today(), subject: subj, min: Math.min(min, 1440) }); toast(`Saved ${fmtMin(min)} of ${subj}.`); } else toast('Under a minute, so nothing was saved.');
    save(); tick(); renderTracker();
  });
  $('#plLog').addEventListener('submit', (e) => {
    e.preventDefault(); const h = +$('#plH').value || 0, m = +$('#plM').value || 0, min = Math.round(h * 60 + m), date = $('#plLDate').value || today();
    if (min < 1 || min > 1440) { toast('Enter between 1 minute and 24 hours.'); return; }
    S.logs.push({ id: uid(), date, subject: $('#plLSubj').value, min }); save(); $('#plH').value = ''; $('#plM').value = ''; renderTracker(); toast(`Added ${fmtMin(min)}.`);
  });
  $('#pl-tracker').addEventListener('click', (e) => { const d = e.target.closest('[data-del-log]'); if (d) { S.logs = S.logs.filter((l) => l.id !== d.dataset.delLog); save(); renderTracker(); } });
  function renderTracker() {
    const t = today(), week = weekOf(t), mins = week.map((k) => minutesOn(S.logs, [k])), max = Math.max(60, ...mins);
    $('#plToday').textContent = fmtMin(minutesOn(S.logs, [t]));
    $('#plWeek').textContent = fmtMin(minutesOn(S.logs, week));
    const last = weekOf(addDays(t, -7)); $('#plLastWeek').textContent = fmtMin(minutesOn(S.logs, last));
    let streak = 0; for (let k = minutesOn(S.logs, [t]) ? t : addDays(t, -1); minutesOn(S.logs, [k]) > 0; k = addDays(k, -1)) streak++;
    $('#plStreak').textContent = streak === 1 ? '1 day' : `${streak} days`;
    $('#plBars').innerHTML = week.map((k, i) => `<li${k === t ? ' class="is-today"' : ''}><span class="pl-bar" style="--h:${(mins[i] / max * 100).toFixed(1)}%"><i>${mins[i] ? fmtMin(mins[i]) : ''}</i></span><small>${dayName(k, { weekday: 'short' })}</small></li>`).join('');
    $('#plBars').setAttribute('aria-label', 'Study time this week: ' + week.map((k, i) => `${dayName(k, { weekday: 'long' })} ${fmtMin(mins[i])}`).join(', '));
    const subs = bySubject(S.logs, week), top = subs.length ? subs[0][1] : 1;
    $('#plSubs').innerHTML = subs.length ? subs.map(([s, m]) => `<li><span>${esc(s)}</span><span class="pl-sbar"><i style="width:${(m / top * 100).toFixed(1)}%"></i></span><b>${fmtMin(m)}</b></li>`).join('') : '<li class="pl-empty">No study time this week yet. Start the timer or add time.</li>';
    const recent = S.logs.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
    $('#plRecent').innerHTML = recent.length ? recent.map((l) => `<li><span>${dayName(l.date)}</span><strong>${esc(l.subject)}</strong><b>${fmtMin(l.min)}</b><button type="button" class="pl-x" data-del-log="${l.id}" aria-label="Delete ${fmtMin(l.min)} of ${esc(l.subject)}">×</button></li>`).join('') : '<li class="pl-empty">Nothing logged yet.</li>';
  }

  /* ---------- backup ---------- */
  $('#plExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ app: 'fresh-planner', v: 1, saved: new Date().toISOString(), ...S }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `fresh-planner-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#plImport').addEventListener('change', async (e) => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try { const o = JSON.parse(await f.text()); if (!o || o.app !== 'fresh-planner') throw 0; const d = clean(o);
      if (!confirm(`Replace what is in this browser with the backup (${d.tasks.length} tasks, ${d.logs.length} study entries)?`)) return;
      S = d; save(); renderAll(); toast('Backup loaded.'); } catch { toast('That file is not a Fresh Planner backup.'); }
  });
  $('#plClear').addEventListener('click', () => { if (confirm('Delete every task and study entry in this browser? Save a backup first if you may want them back.')) { S = empty(); save(); renderAll(); toast('Cleared.'); } });
  // another tab changed the planner: show the same data here
  window.addEventListener('storage', (e) => { if (e.key === KEY) { try { S = clean(JSON.parse(e.newValue)); } catch { S = empty(); } renderAll(); } });

  /* ---------- start ---------- */
  function renderAll() { renderPlan(); renderExams(); renderTracker(); tick(); }
  function subjectLists() {
    $('#plSubj').innerHTML = subjOptions($('#plSubj').value, 'No subject');
    ['#plTSubj', '#plLSubj'].forEach((s) => { $(s).innerHTML = subjOptions(S.timer && s === '#plTSubj' ? S.timer.subject : $(s).value || ordered()[0]); });
  }
  subjectLists();
  window.addEventListener('storage', (e) => { if (e.key === 'fresh:plan-start') subjectLists(); });
  // for planner-start.js: switch tab, open a day in the to-do list, refresh the subject lists
  window.FreshPlanner = { showTab, goDay(k) { if (/^\d{4}-\d{2}-\d{2}$/.test(k)) { day = k; renderPlan(); } showTab('plan'); }, subjectLists };
  $('#plLDate').value = today(); $('#plLDate').max = today();
  renderAll(); showTab(location.hash.slice(1));
  setInterval(() => { if (S.timer) tick(); if (today() !== renderAll.day) { renderAll.day = today(); renderExams(); renderTracker(); } }, 1000);
  renderAll.day = today();
})();
