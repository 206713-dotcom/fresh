// Fresh Dashboard (dashboard.html): a student's results and effort over a day, a week or a month, in every subject.
// Everything is read from this browser through fresh-progress.js: study time and GIS Points by day (gis-points.js
// writes them), the Planner's Timer and sessions, and strength from ratings and practice. Nothing is sent anywhere.
//   Tiles        study time, points, Planner sessions, active days and streak, days to mocks, each against the period before
//   Next steps   up to four things worth doing now, each a link
//   By day       stacked columns by subject (time, points or sessions), a daily average line, a tooltip and a table view
//   Planner      the period's sessions, done and still to do
//   Consistency  the last 16 weeks of study time, one square a day
//   Subjects     a row per subject with its numbers, strength and weakest topic; opens to every topic, rated in place
//   Strength     one line per subject over time (one reading a day, fresh:strength-log)
(() => {
  const P = window.FreshProgress;
  const body = document.querySelector('[data-db-body]');
  const tilesEl = document.querySelector('[data-db-tiles]');
  if (!P || !body) return;

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const { today, addDays } = P;
  const parse = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const nice = (k, o) => parse(k).toLocaleDateString('en-GB', o || { weekday: 'short', day: 'numeric', month: 'short' });
  const fmtMin = m => { m = Math.round(m); if (m < 60) return `${m}m`; const h = Math.floor(m / 60), r = m % 60; return r ? `${h}h ${String(r).padStart(2, '0')}m` : `${h}h`; };
  const fmtNum = n => new Intl.NumberFormat('en-GB').format(Math.round(n));
  const plural = (n, w) => `${fmtNum(n)} ${w}${n === 1 ? '' : 's'}`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- what to show ----------
  let range = 'week', anchor = today(), metric = 'time', openRow = '';
  try { const s = JSON.parse(localStorage.getItem('fresh:dash')); if (['day', 'week', 'month'].includes(s.range)) range = s.range; if (['time', 'points', 'sessions'].includes(s.metric)) metric = s.metric; } catch {}
  const remember = () => { try { localStorage.setItem('fresh:dash', JSON.stringify({ range, metric })); } catch {} };

  const mondayOf = k => addDays(k, -((parse(k).getDay() + 6) % 7));
  function daysOf(r, a) {
    if (r === 'day') return [a];
    if (r === 'week') { const m = mondayOf(a); return Array.from({ length: 7 }, (_, i) => addDays(m, i)); }
    const d = parse(a), n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    return Array.from({ length: n }, (_, i) => P.dayKey(new Date(d.getFullYear(), d.getMonth(), i + 1)));
  }
  const shift = (r, a, n) => {
    if (r === 'day') return addDays(a, n);
    if (r === 'week') return addDays(a, 7 * n);
    const d = parse(a); return P.dayKey(new Date(d.getFullYear(), d.getMonth() + n, 1));
  };
  function periodName(r, a) {
    const t = today(), days = daysOf(r, a);
    if (r === 'day') return a === t ? 'Today' : a === addDays(t, -1) ? 'Yesterday' : nice(a, { weekday: 'long', day: 'numeric', month: 'long' });
    if (r === 'week') return days.includes(t) ? 'This week' : days.includes(addDays(t, -7)) ? 'Last week' : `${nice(days[0], { day: 'numeric', month: 'short' })} – ${nice(days[6], { day: 'numeric', month: 'short' })}`;
    return parse(a).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  }
  const prevName = { day: 'the day before', week: 'last week', month: 'last month' };

  // ---------- the numbers ----------
  let A, T, S, L, planToHome;
  function readAll() {
    A = P.activity(); T = P.timerLogs(); S = P.sessions(); L = P.strengthLog();
    planToHome = {};
    P.subjects.forEach(s => { const p = P.planId(s.id); if (p) planToHome[p] = s.id; });
  }
  const timeOn = (d, id) => Math.max(((A.time[d] || {})[id] || 0) / 60, (T[d] || {})[id] || 0);
  const pointsOn = (d, id) => (A.points[d] || {})[id] || 0;
  const sessOn = (d, id) => (S[d] || []).filter(x => (planToHome[x.s] || 'other') === id);
  const value = (m, d, id) => (m === 'time' ? timeOn(d, id) : m === 'points' ? pointsOn(d, id) : sessOn(d, id).filter(x => x.done).length);
  const ids = () => {
    const mine = P.mine(), out = [...mine];
    const recent = Array.from({ length: 120 }, (_, i) => addDays(today(), -i));
    const seen = new Set();
    recent.forEach(d => {
      Object.keys(A.time[d] || {}).forEach(id => seen.add(id));
      Object.keys(A.points[d] || {}).forEach(id => seen.add(id));
      Object.keys(T[d] || {}).forEach(id => seen.add(id));
      (S[d] || []).forEach(x => seen.add(planToHome[x.s] || 'other'));
    });
    P.subjects.forEach(s => { if (seen.has(s.id) && !out.includes(s.id)) out.push(s.id); });
    if (seen.has('other')) out.push('other');
    return out;
  };
  const nameOf = id => (P.byId[id] ? P.byId[id].name : 'Other');
  const hueOf = id => (id === 'other' ? '#7b8a84' : P.hueOf(id));
  const sum = (days, list, m) => days.reduce((a, d) => a + list.reduce((b, id) => b + value(m, d, id), 0), 0);
  const active = d => Object.values(A.time[d] || {}).some(v => v >= 60) || Object.keys(T[d] || {}).length > 0 || Object.keys(A.points[d] || {}).length > 0 || (S[d] || []).some(x => x.done);
  function streak() {
    let n = 0, k = active(today()) ? today() : addDays(today(), -1);
    while (active(k) && n < 400) { n++; k = addDays(k, -1); }
    return n;
  }
  const strengthNow = {};
  function readStrength(list) {
    list.forEach(id => { strengthNow[id] = P.strength(id); });
    P.logStrength(Object.fromEntries(list.map(id => [id, strengthNow[id] && strengthNow[id].score])));
    L = P.strengthLog();
  }

  // ---------- tiles ----------
  function delta(now, before, fmt, word) {
    if (!before && !now) return `<span class="db-delta">Nothing ${word} yet</span>`;
    if (!before) return `<span class="db-delta is-up">▲ new vs ${word}</span>`;
    const d = now - before;
    if (Math.abs(d) < (fmt === fmtMin ? 1 : .5)) return `<span class="db-delta">Same as ${word}</span>`;
    return `<span class="db-delta ${d > 0 ? 'is-up' : 'is-down'}">${d > 0 ? '▲' : '▼'} ${fmt(Math.abs(d))} vs ${word}</span>`;
  }
  function tiles(list) {
    const days = daysOf(range, anchor), t0 = today();
    // while this period is still going, compare with the same stretch of the one before (Monday to today with last Monday to the same day)
    const going = range !== 'day' && days.includes(t0), sofar = going ? days.indexOf(t0) + 1 : days.length;
    const prev = daysOf(range, shift(range, anchor, -1)).slice(0, going ? sofar : undefined);
    const w = going ? `same days ${prevName[range]}` : prevName[range];
    const t = sum(days, list, 'time'), tp = sum(prev, list, 'time');
    const p = sum(days, list, 'points'), pp = sum(prev, list, 'points');
    const all = days.flatMap(d => S[d] || []), done = all.filter(x => x.done).length;
    const act = days.filter(d => d <= today() && active(d)).length, gone = days.filter(d => d <= today()).length;
    const M = window.FreshMockDate, toMock = M && M.status && M.status() === 'future' ? M.daysToMock() : null;
    tilesEl.innerHTML = `
      <div class="db-tile is-hero"><span class="db-tl">Study time</span><b>${fmtMin(t)}</b>${delta(t, tp, fmtMin, w)}</div>
      <div class="db-tile"><span class="db-tl">GIS Points earned</span><b>${fmtNum(p)}</b>${delta(p, pp, fmtNum, w)}</div>
      <div class="db-tile"><span class="db-tl">Planner sessions</span><b>${done}<small> / ${all.length}</small></b><span class="db-delta">${all.length ? `${Math.round(done / all.length * 100)}% done` : '<a href="planner.html">Make a plan</a>'}</span></div>
      <div class="db-tile"><span class="db-tl">${range === 'day' ? 'Streak' : 'Days active'}</span><b>${range === 'day' ? plural(streak(), 'day') : `${act}<small> / ${gone || days.length}</small>`}</b><span class="db-delta">${range === 'day' ? 'in a row with some revision' : `streak: ${plural(streak(), 'day')}`}</span></div>
      ${toMock != null ? `<div class="db-tile is-mock"><span class="db-tl">Mocks</span><b>${toMock === 0 ? 'Today' : plural(toMock, 'day')}</b><span class="db-delta">start ${esc(nice(M.span.from, { weekday: 'short', day: 'numeric', month: 'short' }))}</span></div>` : ''}`;
  }

  // ---------- next steps ----------
  function lastActive(id) {
    for (let i = 0; i < 60; i++) {
      const d = addDays(today(), -i);
      if (timeOn(d, id) >= 1 || pointsOn(d, id) > 0 || sessOn(d, id).some(x => x.done)) return i;
    }
    return null;
  }
  function steps(list) {
    const out = [];
    if (!P.mine().length) out.push(['Pick your subjects', 'Fresh puts them first, tracks them here and can plan your revision.', 'index.html?setup', 'Set up']);
    const todays = (S[today()] || []).filter(x => !x.done);
    if (todays.length) {
      const R = window.FreshRevision, names = todays.slice(0, 2).map(x => `${nameOf(planToHome[x.s] || 'other')}${R ? ': ' + R.label(x) : ''}`);
      out.push([`${plural(todays.length, 'Planner session')} left today`, names.join(' · '), 'planner.html', 'Open Planner']);
    }
    let weakest = null;
    list.forEach(id => { const s = strengthNow[id]; if (s) s.live.forEach(t => { if (t.score != null && (!weakest || t.score < weakest.t.score)) weakest = { id, t }; }); });
    if (weakest && weakest.t.score < 72) out.push([`Weakest topic: ${weakest.t.name}`, `${nameOf(weakest.id)} · ${P.word(weakest.t.score)}`, weakest.t.link || P.byId[weakest.id].url, 'Practise it']);
    const quiet = list.filter(id => P.mine().includes(id)).map(id => [id, lastActive(id)]).filter(([, n]) => n === null || n >= 5).sort((a, b) => (b[1] ?? 99) - (a[1] ?? 99))[0];
    if (quiet) out.push([`${nameOf(quiet[0])} has been quiet`, quiet[1] === null ? 'Nothing recorded yet.' : `Last studied ${quiet[1]} days ago.`, P.byId[quiet[0]].url, `Open ${nameOf(quiet[0])}`]);
    const thin = list.find(id => strengthNow[id] && !strengthNow[id].enough);
    if (thin && out.length < 4) out.push([`Rate a few ${nameOf(thin)} topics`, `So Fresh knows your strengths and can build your plan.`, '#subjects-table', 'Rate topics', thin]);
    if (!out.length) {
      const w = sum(daysOf('week', today()), list, 'time'), lw = sum(daysOf('week', addDays(today(), -7)), list, 'time');
      out.push(['Nice and steady', w > lw ? `${fmtMin(w - lw)} more study than last week so far.` : 'Keep a little revision going every day.', 'planner.html', 'Open Planner']);
    }
    return `<section class="db-card db-steps" aria-labelledby="db-steps-h"><h2 id="db-steps-h">Next steps</h2><ol>${out.slice(0, 4).map(([h, p, href, go, open]) =>
      `<li><div><b>${esc(h)}</b><span>${esc(p)}</span></div><a class="db-btn" href="${esc(href)}"${open ? ` data-open-row="${esc(open)}"` : ''}>${esc(go)} →</a></li>`).join('')}</ol></section>`;
  }

  // ---------- the chart: by day, stacked by subject ----------
  const METRIC = { time: ['Study time', fmtMin], points: ['GIS Points', fmtNum], sessions: ['Planner sessions done', fmtNum] };
  function niceMax(max, m) {
    if (m === 'time') { const steps = [15, 30, 60, 90, 120, 180, 240, 360, 480, 720]; const st = steps.find(s => s * 4 >= max) || 720; return [st * 4, st]; }
    const raw = Math.max(1, max) / 4, pow = 10 ** Math.floor(Math.log10(raw)), st = [1, 2, 2.5, 5, 10].map(x => x * pow).find(x => x >= raw);
    return [st * 4, Math.max(1, st)];
  }
  function chart(list) {
    const days = daysOf(range, anchor), [title, fmt] = METRIC[metric];
    const legend = list.map(id => `<li><i style="background:${hueOf(id)}"></i>${esc(nameOf(id))}</li>`).join('');
    const switcher = `<div class="db-seg" role="group" aria-label="Measure">${Object.entries(METRIC).map(([k, [n]]) => `<button type="button" data-metric="${k}" aria-pressed="${metric === k}">${k === 'sessions' ? 'Sessions' : k === 'points' ? 'Points' : 'Time'}</button>`).join('')}</div>`;
    return `<section class="db-card db-chart" aria-labelledby="db-chart-h">
      <div class="db-card-top"><h2 id="db-chart-h">${esc(title)} ${range === 'day' ? 'by subject' : 'by day'}</h2>${switcher}</div>
      ${range === 'day' ? '' : `<ul class="db-legend" aria-label="Subjects">${legend}</ul>`}
      <div class="db-plot" data-plot></div>
      <details class="db-table-view"><summary>Show as a table</summary><div data-table-view></div></details>
    </section>`;
  }
  function drawChart(list) {
    const host = $('[data-plot]'); if (!host) return;
    const days = daysOf(range, anchor), fmt = METRIC[metric][1];
    const W = Math.max(280, host.clientWidth), t = today();
    if (range === 'day') {
      const rows = list.map(id => [id, value(metric, anchor, id)]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
      host.innerHTML = rows.length ? `<ul class="db-hbars">${rows.map(([id, v]) => `<li><span class="db-hb-name"><i style="background:${hueOf(id)}"></i>${esc(nameOf(id))}</span><span class="db-hb-track"><span style="width:${(v / rows[0][1] * 100).toFixed(1)}%;background:${hueOf(id)}"></span></span><b>${fmt(v)}</b></li>`).join('')}</ul>`
        : `<p class="db-empty">Nothing recorded ${anchor === t ? 'yet today' : 'on this day'}. ${anchor === t ? 'Open a subject and it starts counting.' : ''}</p>`;
      $('[data-table-view]').innerHTML = rows.length ? `<table><thead><tr><th>Subject</th><th>${esc(METRIC[metric][0])}</th></tr></thead><tbody>${rows.map(([id, v]) => `<tr><td>${esc(nameOf(id))}</td><td>${fmt(v)}</td></tr>`).join('')}</tbody></table>` : '';
      return;
    }
    const H = 240, ml = 46, mr = 64, mt = 14, mb = 28, pw = W - ml - mr, ph = H - mt - mb;
    const totals = days.map(d => list.reduce((a, id) => a + value(metric, d, id), 0));
    const [max, step] = niceMax(Math.max(...totals), metric);
    const band = pw / days.length, bw = Math.min(24, band * .62);
    const y = v => mt + ph - v / max * ph;
    let g = '';
    for (let v = 0; v <= max + 1e-9; v += step) g += `<line class="db-grid" x1="${ml}" x2="${ml + pw}" y1="${y(v)}" y2="${y(v)}"/><text class="db-tick" x="${ml - 8}" y="${y(v) + 4}" text-anchor="end">${v ? fmt(v) : '0'}</text>`;
    const every = days.length > 10 ? 7 : 1;
    let bars = '', hits = '';
    days.forEach((d, i) => {
      const cx = ml + band * i + band / 2;
      const label = range === 'week' ? parse(d).toLocaleDateString('en-GB', { weekday: 'short' }) : String(parse(d).getDate());
      const ti = days.indexOf(t), nearToday = ti >= 0 && Math.abs(i - ti) === 1;
      if (range === 'week' || d === t || (i % every === 0 && !nearToday)) g += `<text class="db-xl${d === t ? ' is-today' : ''}" x="${cx}" y="${H - 8}" text-anchor="middle">${label}</text>`;
      let acc = 0;
      const segs = list.map(id => [id, value(metric, d, id)]).filter(([, v]) => v > 0);
      segs.forEach(([id, v], k) => {
        const y0 = y(acc), y1 = y(acc + v), top = k === segs.length - 1;
        const h = Math.max(0, y0 - y1 - (k ? 2 : 0)), x = cx - bw / 2, yy = y1;
        if (h > .5) bars += top ? `<path fill="${hueOf(id)}" d="M${x},${yy + h}V${yy + Math.min(4, h)}Q${x},${yy} ${x + Math.min(4, bw / 2)},${yy}H${x + bw - Math.min(4, bw / 2)}Q${x + bw},${yy} ${x + bw},${yy + Math.min(4, h)}V${yy + h}Z"/>`
          : `<rect fill="${hueOf(id)}" x="${x}" y="${yy}" width="${bw}" height="${h}"/>`;
        acc += v;
      });
      hits += `<rect class="db-hit" x="${ml + band * i}" y="${mt}" width="${band}" height="${ph}" data-day="${d}" tabindex="0" aria-label="${esc(nice(d))}: ${fmt(totals[i])}"/>`;
    });
    // the daily average over the days so far
    const past = days.map((d, i) => [d, totals[i]]).filter(([d]) => d <= t), avg = past.length ? past.reduce((a, [, v]) => a + v, 0) / past.length : 0;
    const ref = avg > 0 ? `<line class="db-ref" x1="${ml}" x2="${ml + pw}" y1="${y(avg)}" y2="${y(avg)}"/><text class="db-ref-t" x="${ml + pw + 6}" y="${y(avg) - 3}">Average</text><text class="db-ref-t is-v" x="${ml + pw + 6}" y="${y(avg) + 11}">${fmt(avg)}</text>` : '';
    const nothing = !totals.some(v => v > 0);
    host.innerHTML = `<svg class="db-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(METRIC[metric][0])} by day, ${esc(periodName(range, anchor))}">${g}${bars}${ref}${hits}</svg>
      ${nothing ? `<p class="db-empty db-over">Nothing recorded in ${esc(periodName(range, anchor).toLowerCase())}${metric === 'time' && A.since && anchor >= A.since ? '' : metric === 'time' ? '. Study time on Fresh is counted from now on' : ''}.</p>` : ''}
      <div class="db-tip" role="status" hidden></div>`;
    const tip = $('.db-tip', host);
    const show = el => {
      const d = el.dataset.day, rows = list.map(id => [id, value(metric, d, id)]).filter(([, v]) => v > 0);
      tip.innerHTML = `<b>${esc(nice(d, { weekday: 'long', day: 'numeric', month: 'short' }))}</b><span class="db-tip-total">${fmt(rows.reduce((a, [, v]) => a + v, 0))}</span>${rows.map(([id, v]) => `<span><i style="background:${hueOf(id)}"></i>${esc(nameOf(id))}<em>${fmt(v)}</em></span>`).join('') || '<span>Nothing recorded</span>'}`;
      tip.hidden = false;
      const r = el.getBoundingClientRect(), hr = host.getBoundingClientRect();
      const x = r.left - hr.left + r.width / 2;
      tip.style.left = `${Math.min(hr.width - tip.offsetWidth - 4, Math.max(4, x - tip.offsetWidth / 2))}px`;
      host.querySelectorAll('.db-hit').forEach(h => h.classList.toggle('is-on', h === el));
    };
    host.querySelectorAll('.db-hit').forEach(h => {
      h.addEventListener('pointerenter', () => show(h));
      h.addEventListener('focus', () => show(h));
    });
    host.addEventListener('pointerleave', () => { tip.hidden = true; host.querySelectorAll('.db-hit').forEach(h => h.classList.remove('is-on')); });
    $('[data-table-view]').innerHTML = `<div class="db-scroll"><table><thead><tr><th>Day</th>${list.map(id => `<th>${esc(nameOf(id))}</th>`).join('')}<th>Total</th></tr></thead><tbody>${days.map((d, i) => `<tr><td>${esc(nice(d))}</td>${list.map(id => `<td>${value(metric, d, id) ? fmt(value(metric, d, id)) : '–'}</td>`).join('')}<td><b>${totals[i] ? fmt(totals[i]) : '–'}</b></td></tr>`).join('')}</tbody></table></div>`;
  }

  // ---------- Planner and consistency ----------
  function planner() {
    const days = daysOf(range, anchor), list = days.flatMap(d => (S[d] || []).map(x => ({ ...x, d })));
    const has = Object.keys(S).length > 0, R = window.FreshRevision;
    if (!has) return `<section class="db-card db-plan"><h2>Planner</h2><p class="db-note">No plan yet. Rate topics on the homepage and Fresh builds one for you, or set one up yourself.</p><p><a class="db-btn" href="planner.html">Open Planner →</a></p></section>`;
    const done = list.filter(x => x.done).length, t = today();
    const up = list.filter(x => !x.done && x.d >= t).slice(0, 5), missed = list.filter(x => !x.done && x.d < t).length;
    const rated = list.filter(x => x.done && x.r), stuck = rated.filter(x => x.r === 1).length, got = rated.filter(x => x.r === 3).length;
    return `<section class="db-card db-plan" aria-labelledby="db-plan-h">
      <div class="db-card-top"><h2 id="db-plan-h">Planner</h2><a class="db-link" href="planner.html">Open Planner →</a></div>
      <div class="db-meter" role="img" aria-label="${done} of ${list.length} sessions done"><span style="width:${list.length ? done / list.length * 100 : 0}%"></span></div>
      <p class="db-note"><b>${done} of ${plural(list.length, 'session')}</b> done ${range === 'day' ? 'on this day' : 'in this ' + range}${missed ? ` · ${missed} missed` : ''}${rated.length ? ` · rated got it ${got}, stuck ${stuck}` : ''}</p>
      ${up.length ? `<ol class="db-sessions">${up.map(x => `<li><i style="background:${hueOf(planToHome[x.s] || 'other')}"></i><span class="db-s-day">${esc(x.d === t ? 'Today' : nice(x.d, { weekday: 'short', day: 'numeric' }))}</span><b>${esc(nameOf(planToHome[x.s] || 'other'))}</b><span class="db-s-what">${esc(R ? R.label(x) : '')}</span></li>`).join('')}</ol>` : `<p class="db-note">Nothing left to do ${range === 'day' ? 'on this day' : 'in this ' + range}.</p>`}
    </section>`;
  }
  function consistency(list) {
    const t = today(), end = addDays(mondayOf(t), 6), start = addDays(mondayOf(t), -15 * 7);
    const lvl = m => (m <= 0 ? 0 : m < 15 ? 1 : m < 45 ? 2 : m < 90 ? 3 : 4);
    let cells = '', total = 0, on = 0;
    for (let w = 0; w < 16; w++) {
      cells += '<span class="db-week">';
      for (let i = 0; i < 7; i++) {
        const d = addDays(start, w * 7 + i), m = list.reduce((a, id) => a + timeOn(d, id), 0), fut = d > t;
        if (!fut) { total += m; if (m > 0) on++; }
        cells += `<i class="l${fut ? 'x' : lvl(m)}${d === t ? ' is-today' : ''}" title="${esc(nice(d))}: ${fut ? '' : fmtMin(m)}"></i>`;
      }
      cells += '</span>';
    }
    return `<section class="db-card db-heat" aria-labelledby="db-heat-h">
      <div class="db-card-top"><h2 id="db-heat-h">Consistency</h2><span class="db-note">last 16 weeks</span></div>
      <div class="db-heat-grid" role="img" aria-label="Study time each day for the last 16 weeks: ${on} days with study, ${fmtMin(total)} in all">${cells}</div>
      <div class="db-heat-key" aria-hidden="true"><span>Less</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>More</span></div>
      <p class="db-note">${on} days with revision · ${fmtMin(total)} in all</p>
    </section>`;
  }

  // ---------- subjects ----------
  function subjects(list) {
    const days = daysOf(range, anchor);
    const first = days[0], strengthAt = (id, d) => { const keys = Object.keys(L).filter(k => k <= d && L[k][id] != null).sort(); return keys.length ? L[keys[keys.length - 1]][id] : null; };
    const rows = list.map(id => {
      const s = strengthNow[id], tm = days.reduce((a, d) => a + timeOn(d, id), 0), pt = days.reduce((a, d) => a + pointsOn(d, id), 0);
      const ss = days.flatMap(d => sessOn(d, id)), done = ss.filter(x => x.done).length;
      const was = strengthAt(id, addDays(first, -1)), now = s ? s.score : null, ch = was != null && now != null ? now - was : null;
      let weak = null; if (s) s.live.forEach(t => { if (t.score != null && t.score < 72 && (!weak || t.score < weak.score)) weak = t; });
      const sub = P.byId[id] || { url: '#', symbol: '•' };
      return `<tr class="db-row${openRow === id ? ' is-open' : ''}">
        <th scope="row"><span class="db-subj"><i style="background:${hueOf(id)}"></i><span class="db-sym" aria-hidden="true">${esc(sub.symbol)}</span>${esc(nameOf(id))}</span></th>
        <td data-l="Time">${tm >= 1 ? fmtMin(tm) : '–'}</td>
        <td data-l="Points">${pt ? fmtNum(pt) : '–'}</td>
        <td data-l="Sessions">${ss.length ? `${done}/${ss.length}` : '–'}</td>
        <td data-l="Strength">${s && now != null ? `<span class="db-str"><span class="db-bar"><span style="width:${now}%"></span></span><b>${now}%</b>${ch ? `<em class="${ch > 0 ? 'is-up' : 'is-down'}">${ch > 0 ? '▲' : '▼'}${Math.abs(ch)}</em>` : ''}</span><small>${esc(P.word(now))}</small>` : s ? '<small>Not enough yet</small>' : '<small>Not tracked</small>'}</td>
        <td data-l="Work on">${weak ? `<a href="${esc(weak.link || sub.url)}">${esc(weak.name)}</a>` : '<small>–</small>'}</td>
        <td class="db-acts">${s ? `<button type="button" class="db-btn-q" data-open-row="${id}" aria-expanded="${openRow === id}">Topics</button>` : ''}<a class="db-btn-q" href="${esc(sub.url)}">Open</a></td>
      </tr>${openRow === id && s ? `<tr class="db-topics-row"><td colspan="7">${topics(s)}</td></tr>` : ''}`;
    }).join('');
    return `<section class="db-card db-subjects" id="subjects-table" aria-labelledby="db-sub-h">
      <div class="db-card-top"><h2 id="db-sub-h">Your subjects ${range === 'day' ? 'on this day' : 'this ' + range}</h2><a class="db-link" href="index.html#mine" data-me-edit>Change subjects →</a></div>
      ${list.length ? `<div class="db-scroll"><table class="db-table"><thead><tr><th scope="col">Subject</th><th scope="col">Time</th><th scope="col">Points</th><th scope="col">Sessions</th><th scope="col">Strength</th><th scope="col">Work on</th><th scope="col"><span class="sr">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div>`
        : '<p class="db-note">No subjects yet. <a href="index.html?setup">Pick your subjects</a> and they show up here.</p>'}
    </section>`;
  }
  function topics(s) {
    return `<div class="db-topics"><p class="db-note">${s.known} of ${s.live.length} topics known. Tap how you feel about each one: it updates your strength and your plan.</p><ul>${s.live.map(t => `<li>
      <span class="db-t-name">${esc(t.name)}${t.practised ? `<small>${t.practised} done on the site</small>` : t.fromPlanner ? '<small>from your Planner</small>' : ''}</span>
      <span class="db-bar"><span style="width:${t.score || 0}%"></span></span>
      <span class="db-rate" role="group" aria-label="How strong: ${esc(t.name)}">${[[1, 'Weak'], [2, 'OK'], [3, 'Strong']].map(([v, w]) => `<button type="button" data-rate="${t.id}" data-v="${v}" aria-pressed="${t.r === v}">${w}</button>`).join('')}</span>
      ${t.link ? `<a class="db-link" href="${esc(t.link)}">Practise →</a>` : '<span></span>'}</li>`).join('')}</ul></div>`;
  }

  // ---------- strength over time ----------
  function strengthCard() {
    return `<section class="db-card db-lines" aria-labelledby="db-lines-h"><div class="db-card-top"><h2 id="db-lines-h">Strength over time</h2><span class="db-note" data-lines-note></span></div><div class="db-plot" data-lines></div></section>`;
  }
  function drawLines(list) {
    const host = $('[data-lines]'); if (!host) return;
    const pd = daysOf(range, anchor), end = pd.includes(today()) ? today() : pd[pd.length - 1];
    const span = range === 'day' ? 14 : range === 'week' ? 28 : pd.length;
    const days = Array.from({ length: span }, (_, i) => addDays(end, i - span + 1));
    const series = list.filter(id => strengthNow[id]).map(id => [id, days.map(d => (L[d] && L[d][id] != null ? L[d][id] : null))]).filter(([, v]) => v.some(x => x != null));
    $('[data-lines-note]').textContent = `${nice(days[0], { day: 'numeric', month: 'short' })} – ${nice(end, { day: 'numeric', month: 'short' })}`;
    const readings = series.reduce((a, [, v]) => a + v.filter(x => x != null).length, 0);
    if (!series.length || readings < 2) {
      const now = list.filter(id => strengthNow[id] && strengthNow[id].score != null);
      host.innerHTML = `<p class="db-empty">Fresh keeps one strength reading a day. Your line starts ${readings ? 'today: come back tomorrow to see it move' : 'once you rate some topics'}.</p>${now.length ? `<ul class="db-hbars">${now.map(id => `<li><span class="db-hb-name"><i style="background:${hueOf(id)}"></i>${esc(nameOf(id))}</span><span class="db-hb-track"><span style="width:${strengthNow[id].score}%;background:${hueOf(id)}"></span></span><b>${strengthNow[id].score}%</b></li>`).join('')}</ul>` : ''}`;
      return;
    }
    const W = Math.max(280, host.clientWidth), H = 220, ml = 40, mr = series.length <= 4 ? 120 : 16, mt = 12, mb = 26, pw = W - ml - mr, ph = H - mt - mb;
    const x = i => ml + (days.length === 1 ? pw / 2 : i / (days.length - 1) * pw), y = v => mt + ph - v / 100 * ph;
    let g = '';
    [0, 25, 50, 75, 100].forEach(v => { g += `<line class="db-grid" x1="${ml}" x2="${ml + pw}" y1="${y(v)}" y2="${y(v)}"/><text class="db-tick" x="${ml - 8}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`; });
    const every = days.length > 10 ? 7 : 1;
    days.forEach((d, i) => { if ((i % every === 0 && days.length - 1 - i >= 3) || i === days.length - 1) g += `<text class="db-xl" x="${x(i)}" y="${H - 6}" text-anchor="middle">${esc(nice(d, { day: 'numeric', month: 'short' }))}</text>`; });
    let lines = '', ends = [];
    series.forEach(([id, vals]) => {
      let dpath = '', last = null;
      vals.forEach((v, i) => { if (v == null) return; dpath += `${dpath ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`; last = [i, v]; });
      lines += `<path class="db-line" stroke="${hueOf(id)}" d="${dpath}"/>`;
      vals.forEach((v, i) => { if (v != null && (i === last[0] || vals.filter(z => z != null).length === 1)) lines += `<circle class="db-dot" cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${hueOf(id)}"><title>${esc(nameOf(id))}: ${v}% on ${esc(nice(days[i]))}</title></circle>`; });
      ends.push([id, last]);
    });
    // names at the line ends, pushed apart so they never overlap
    let labels = '';
    if (series.length <= 4) {
      // every line reaches today (the newest reading), so the names sit just past the right edge
      const placed = ends.map(([id, [i, v]]) => ({ id, ex: x(i), ey: y(v), ly: y(v) })).sort((a, b) => a.ey - b.ey);
      for (let k = 1; k < placed.length; k++) if (placed[k].ly - placed[k - 1].ly < 15) placed[k].ly = placed[k - 1].ly + 15;
      placed.forEach(p => { labels += `${Math.abs(p.ly - p.ey) > 2 ? `<line class="db-lead" x1="${p.ex + 6}" y1="${p.ey}" x2="${p.ex + 14}" y2="${p.ly}"/>` : ''}<text class="db-end" x="${p.ex + 16}" y="${p.ly + 4}">${esc(nameOf(p.id))} ${ends.find(e => e[0] === p.id)[1][1]}%</text>`; });
    }
    host.innerHTML = `${series.length > 4 ? `<ul class="db-legend">${series.map(([id]) => `<li><i style="background:${hueOf(id)}"></i>${esc(nameOf(id))}</li>`).join('')}</ul>` : ''}<svg class="db-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Strength in each subject over time">${g}${lines}${labels}</svg>`;
  }

  // ---------- page ----------
  function render() {
    readAll();
    const list = ids().filter(id => id !== 'other' || true);
    readStrength(list.filter(id => P.planId(id)));
    document.querySelectorAll('[data-range]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.range === range)));
    $('[data-db-period]').textContent = periodName(range, anchor);
    $('[data-step="1"]').disabled = daysOf(range, anchor).includes(today()) || anchor > today();
    const me = P.read('fresh-me'), h = new Date().getHours();
    $('[data-db-hello]').textContent = `${h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}${me && me.year ? ` · Year ${me.year}` : ''}`;
    tiles(list);
    body.innerHTML = `${steps(list)}${chart(list)}<div class="db-two">${planner()}${consistency(list)}</div>${subjects(list)}${strengthCard()}`;
    drawChart(list);
    drawLines(list);
    current = list;
  }
  let current = [];

  document.addEventListener('click', e => {
    const r = e.target.closest('[data-range]');
    if (r) { range = r.dataset.range; anchor = today(); remember(); render(); return; }
    const st = e.target.closest('[data-step]');
    if (st) { const n = +st.dataset.step; anchor = n ? shift(range, anchor, n) : today(); if (anchor > today()) anchor = today(); render(); return; }
    const m = e.target.closest('[data-metric]');
    if (m) { metric = m.dataset.metric; remember(); render(); const b = $(`[data-metric="${metric}"]`); if (b) b.focus({ preventScroll: true }); return; }
    const o = e.target.closest('[data-open-row]');
    if (o) {
      e.preventDefault();
      openRow = openRow === o.dataset.openRow && o.tagName === 'BUTTON' ? '' : o.dataset.openRow;
      render();
      const row = $(`.db-subjects [data-open-row="${openRow || o.dataset.openRow}"]`);
      if (row) { row.focus({ preventScroll: true }); if (o.tagName === 'A') row.closest('tr').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }
      return;
    }
    const rt = e.target.closest('[data-rate]');
    if (rt) {
      const on = rt.getAttribute('aria-pressed') === 'true', id = rt.dataset.rate, v = rt.dataset.v, top = rt.getBoundingClientRect().top;
      P.setRating(id, on ? 0 : +v);
      render();
      const again = $(`[data-rate="${id}"][data-v="${v}"]`);
      if (again) { scrollBy(0, again.getBoundingClientRect().top - top); again.focus({ preventScroll: true }); }
    }
  });
  document.addEventListener('keydown', e => {
    if (!e.target.closest || !e.target.closest('.db-range')) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const order = ['day', 'week', 'month'], i = order.indexOf(range) + (e.key === 'ArrowRight' ? 1 : -1);
    if (i < 0 || i > 2) return;
    range = order[i]; anchor = today(); remember(); render(); $(`[data-range="${range}"]`).focus();
  });
  let rz = 0;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { drawChart(current); drawLines(current); }, 150); });
  addEventListener('pageshow', e => { if (e.persisted) render(); });
  addEventListener('storage', e => { if (/^fresh(-me|:)/.test(e.key || '')) render(); });

  // first a picture from what is already here, then again once the Planner's files (topics, strength) have loaded
  readAll();
  render();
  P.load().then(render, () => {});
})();
