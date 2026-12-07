/* Fresh Planner · Strength test (the "Strength test" tab of planner.html).
   A short multiple-choice check for each IGCSE subject (questions: strength-data.js). At the end it shows the score,
   the topics that went wrong and a suggested confidence tier. "Update my schedule" hands those to the Revision
   schedule through planner-start.js: missed topics are rated "stuck" (they come first, with a second session when there is time),
   topics answered correctly are rated "nearly", and the subject moves to the suggested tier.
   Results are saved in this browser only (localStorage key fresh:strength). No names, no server. */
(function () {
  'use strict';

  /* ---------- pure helpers (tested in tests/strength.test.mjs) ---------- */
  // the confidence tier a score suggests: 1 confident, 2 getting there, 3 need work
  const tierFor = (right, total) => { const p = total ? right / total : 0; return p >= 0.8 ? 1 : p >= 0.5 ? 2 : 3; };
  // topic ratings from a finished test: a missed topic is 1 (stuck); a topic answered right is 2 (nearly) unless it
  // is already rated "got it" (3) or "not in my mocks" (4). A topic in both a right and a wrong answer counts as missed.
  function ratingsFrom(sid, questions, got, current = {}) {
    const out = {}, missed = new Set(), hit = new Set();
    questions.forEach((q, i) => q[2].forEach((t) => (got[i] ? hit : missed).add(`${sid}:${t}`)));
    missed.forEach((id) => { out[id] = 1; });
    hit.forEach((id) => { if (!missed.has(id) && ![3, 4].includes(+current[id])) out[id] = 2; });
    return out;
  }
  function cleanResults(o, ids) {
    const out = {}; if (!o || typeof o !== 'object') return out;
    ids.forEach((id) => { const r = o[id]; if (r && /^\d{4}-\d{2}-\d{2}$/.test(r.d) && Number.isInteger(r.right) && Number.isInteger(r.total) && r.total > 0 && r.right >= 0 && r.right <= r.total) out[id] = { d: r.d, right: r.right, total: r.total, weak: Array.isArray(r.weak) ? r.weak.filter((t) => Number.isInteger(t) && t >= 0).slice(0, 60) : [] }; });
    return out;
  }
  const core = { tierFor, ratingsFrom, cleanResults };
  if (typeof module !== 'undefined') { module.exports = core; return; }

  /* ---------- state ---------- */
  const SUBJ = window.FRESH_REVISION_SUBJECTS || [], BANK = window.FRESH_STRENGTH || {}, app = document.getElementById('stApp');
  if (!app || !SUBJ.length) return;
  const BY = Object.fromEntries(SUBJ.map((s) => [s.id, s])), KEY = 'fresh:strength', TIER = ['', 'Confident', 'Getting there', 'Need work'];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const pad = (n) => String(n).padStart(2, '0'), today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const nice = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
  const topic = (sid, i) => (BY[sid].topics[i] || 'Topic').split(' | ')[0];
  let results = cleanResults(read(KEY), SUBJ.map((s) => s.id));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(results)); } catch { /* storage is blocked: the result still shows for this visit */ } };
  // what the Revision schedule and the setup have saved (read only)
  function plan() {
    const o = read('fresh:revision') || {}, st = o.setup && typeof o.setup === 'object' ? o.setup : {}, a = read('fresh:plan-start') || {};
    return { subs: st.subs && typeof st.subs === 'object' ? st.subs : {}, topics: o.topics && typeof o.topics === 'object' ? o.topics : {}, has: Array.isArray(o.plan) && o.plan.length > 0, mine: Array.isArray(a.mine) ? a.mine.filter((id) => BY[id]) : [] };
  }
  let T = null;   // the test in progress: { sid, qs, i, got: [], picks: [], order: [], done }

  /* ---------- views ---------- */
  function card(s, P) {
    const r = results[s.id], n = (BANK[s.id] || []).length, pri = P.subs[s.id] ? (+P.subs[s.id].pri || 2) : 0;
    return `<li class="st-card" style="--hue:${s.hue}"><div class="st-card-top"><b>${esc(s.name)}</b>${pri ? `<em class="ps-tag ps-tag-${pri}">${TIER[pri]}</em>` : ''}</div>
      ${r ? `<p class="st-score"><strong>${Math.round(r.right / r.total * 100)}%</strong><span>${r.right} of ${r.total} · ${nice(r.d)}</span></p><span class="rv-bar"><i style="width:${(r.right / r.total * 100).toFixed(0)}%"></i></span>`
        : `<p class="st-score st-none"><span>Not tested yet · ${n} questions, about ${Math.max(3, Math.round(n * 0.5))} minutes</span></p>`}
      <button type="button" class="pl-btn${r ? ' pl-btn-2' : ''}" data-st-start="${s.id}">${r ? 'Test again' : 'Start'}<span class="visually-hidden"> ${esc(s.name)}</span></button></li>`;
  }
  function vList() {
    const P = plan(), has = (s) => (BANK[s.id] || []).length > 0;
    const mine = SUBJ.filter((s) => has(s) && (P.subs[s.id] || P.mine.includes(s.id))).sort((a, b) => !!results[a.id] - !!results[b.id]), rest = SUBJ.filter((s) => has(s) && !mine.includes(s));
    const done = mine.filter((s) => results[s.id]).length;
    return `<div class="st-head"><div><h2>How strong are you in each subject?</h2><p>A short check for each subject. Topics you miss move to the front of your schedule, and your score suggests a confidence tier.</p></div>
        ${mine.length ? `<p class="st-progress"><b>${done} of ${mine.length}</b> tested</p>` : ''}</div>
      ${mine.length ? `<ul class="st-grid">${mine.map((s) => card(s, P)).join('')}</ul>` : ''}
      ${rest.length ? (mine.length ? `<details class="pl-card st-more"><summary>Other subjects</summary><ul class="st-grid">${rest.map((s) => card(s, P)).join('')}</ul></details>` : `<ul class="st-grid">${rest.map((s) => card(s, P)).join('')}</ul>`) : ''}`;
  }
  function vQuiz() {
    const s = BY[T.sid], q = T.qs[T.i], picked = T.picks[T.i], answered = picked !== undefined, right = picked === 0, last = T.i === T.qs.length - 1;
    return `<div class="pl-card st-quiz" style="--hue:${s.hue}">
      <div class="st-qtop"><span><b>${esc(s.name)}</b> · Question ${T.i + 1} of ${T.qs.length}</span><button type="button" class="pl-chip" data-st="leave">Leave the test</button></div>
      <span class="rv-bar st-qbar" role="progressbar" aria-valuemin="0" aria-valuemax="${T.qs.length}" aria-valuenow="${T.i + (answered ? 1 : 0)}" aria-label="Questions answered"><i style="width:${((T.i + (answered ? 1 : 0)) / T.qs.length * 100).toFixed(0)}%"></i></span>
      <h2 id="stQ" tabindex="-1">${esc(q[0])}</h2>
      <div class="st-opts" role="group" aria-labelledby="stQ">${T.order[T.i].map((k) => `<button type="button" class="st-opt${answered ? (k === 0 ? ' is-right' : k === picked ? ' is-wrong' : '') : ''}" data-st-pick="${k}"${answered ? ' disabled' : ''}>${esc(q[1][k])}${answered && k === 0 ? '<em>Correct answer</em>' : answered && k === picked ? '<em>Your answer</em>' : ''}</button>`).join('')}</div>
      ${answered ? `<div class="st-why ${right ? 'is-right' : 'is-wrong'}" role="status"><b>${right ? 'Correct.' : picked === -1 ? 'The answer is shown above.' : 'Not quite.'}</b> ${esc(q[3])}</div>
        <div class="pl-row st-next"><button type="button" class="pl-btn" data-st="next" id="stNext">${last ? 'See my result' : 'Next question'}</button></div>`
        : '<div class="pl-row st-next"><button type="button" class="pl-chip" data-st-pick="-1">I don’t know</button></div>'}</div>`;
  }
  function vResult() {
    const s = BY[T.sid], P = plan(), right = T.got.filter(Boolean).length, total = T.qs.length, tier = tierFor(right, total), inPlan = !!P.subs[s.id], now = inPlan ? (+P.subs[s.id].pri || 2) : 0;
    const weak = [...new Set(T.qs.flatMap((q, i) => (T.got[i] ? [] : q[2])))], strong = [...new Set(T.qs.flatMap((q, i) => (T.got[i] ? q[2] : [])))].filter((t) => !weak.includes(t));
    const line = right === total ? 'Every answer right.' : tier === 1 ? 'A strong result.' : tier === 2 ? 'A solid base, with some gaps.' : 'This one needs more time.';
    return `<div class="pl-card st-result" style="--hue:${s.hue}">
      <div class="st-rtop"><p class="st-big"><b>${right}</b><span>of ${total}</span></p><div><h2 id="stQ" tabindex="-1">${esc(s.name)}: ${Math.round(right / total * 100)}%</h2><p>${line}</p>
        <p class="st-tier">Suggested tier <em class="ps-tag ps-tag-${tier}">${TIER[tier]}</em>${now && now !== tier ? ` <span>you chose ${TIER[now]}</span>` : now ? ' <span>the same as you chose</span>' : ''}</p></div></div>
      ${weak.length ? `<h3>Topics to work on</h3><ul class="st-topics is-weak">${weak.map((t) => `<li>${esc(topic(s.id, t))}</li>`).join('')}</ul>` : ''}
      ${strong.length ? `<h3>Topics you got right</h3><ul class="st-topics">${strong.map((t) => `<li>${esc(topic(s.id, t))}</li>`).join('')}</ul>` : ''}
      ${T.applied ? `<p class="st-applied" role="status">${esc(T.applied)}</p><div class="pl-row"><button type="button" class="pl-btn" data-st="schedule">See my schedule</button><button type="button" class="pl-btn pl-btn-2" data-st="list">All subjects</button></div>`
        : inPlan ? `<p class="pl-note">Updating puts each topic to work on first, with a second session where there is time${now !== tier ? `, and moves ${esc(s.name)} to the suggested tier` : ''}. Sessions you have done, moved or added stay.</p>
          <div class="pl-row"><button type="button" class="pl-btn" data-st="apply">Update my schedule</button>${now !== tier ? '<button type="button" class="pl-btn pl-btn-2" data-st="apply-topics">Update topics, keep my tier</button>' : ''}<button type="button" class="pl-chip" data-st="list">Not now</button></div>`
          : `<p class="pl-note">${esc(s.name)} is not in your plan, so nothing changes in your schedule.</p><div class="pl-row"><button type="button" class="pl-btn" data-st="addplan">Add it to my plan</button><button type="button" class="pl-btn pl-btn-2" data-st="list">All subjects</button></div>`}
      <details class="st-review"><summary>Review my answers</summary><ol>${T.qs.map((q, i) => `<li class="${T.got[i] ? 'is-right' : 'is-wrong'}"><p>${esc(q[0])}</p><p><b>${T.got[i] ? 'Correct' : T.picks[i] === -1 ? 'Not answered' : 'You chose'}:</b> ${T.picks[i] === -1 ? '' : esc(q[1][T.picks[i]])}${T.got[i] ? '' : ` <b>Answer:</b> ${esc(q[1][0])}`}</p><p class="st-rwhy">${esc(q[3])}</p></li>`).join('')}</ol></details>
    </div>`;
  }
  function render(focus) {
    app.innerHTML = !T ? vList() : T.done ? vResult() : vQuiz();
    if (focus) { const el = document.getElementById(focus); if (el) el.focus({ preventScroll: focus === 'stNext' }); }
  }
  const toTop = () => { const y = app.getBoundingClientRect().top + window.scrollY - 150; if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y) }); };

  /* ---------- events ---------- */
  const shuffled = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function start(sid) { const qs = BANK[sid] || []; if (!qs.length) return; T = { sid, qs, i: 0, got: [], picks: [], order: qs.map(shuffled), done: false, applied: '' }; render('stQ'); toTop(); }
  function apply(withTier) {
    const s = BY[T.sid], P = plan(), right = T.got.filter(Boolean).length, tier = tierFor(right, T.qs.length), ratings = ratingsFrom(T.sid, T.qs, T.got, P.topics[T.sid] || {});
    const hard = Object.values(ratings).filter((v) => v === 1).length, moved = withTier && (+P.subs[T.sid].pri || 2) !== tier;
    const rebuilt = window.FreshStart && window.FreshStart.rate(T.sid, ratings, withTier ? tier : 0);
    // say what the rebuilt schedule really holds: a second session is only added where there is time
    const o = read('fresh:revision') || {}, pl = Array.isArray(o.plan) ? o.plan : [];
    const twice = Object.keys(ratings).filter((id) => ratings[id] === 1 && pl.filter((x) => x && Array.isArray(x.t) && x.t.includes(id)).length > 1).length;
    const first = hard ? `${hard} ${s.name} topic${hard === 1 ? ' now comes' : 's now come'} first${twice ? `, ${twice === hard ? (hard === 1 ? '' : 'each ') : `${twice} `}with a second session` : ''}.` : `No ${s.name} topics needed extra time.`;
    T.applied = `${rebuilt ? `Your schedule is rebuilt. ${first}` : `Saved to your topic checklist${hard ? `: ${hard} ${s.name} topic${hard === 1 ? '' : 's'} marked as stuck` : ''}.`}${moved ? ` ${s.name} moved to ${TIER[tier]}.` : ''}`;
    render('stQ');
  }
  app.addEventListener('click', (e) => {
    const st = e.target.closest('[data-st-start]'); if (st) { start(st.dataset.stStart); return; }
    const pk = e.target.closest('[data-st-pick]');
    if (pk && T && !T.done && T.picks[T.i] === undefined) { const k = +pk.dataset.stPick; T.picks[T.i] = k; T.got[T.i] = k === 0; render('stNext'); return; }
    const a = e.target.closest('[data-st]'); if (!a || !T) return;
    const act = a.dataset.st;
    if (act === 'next') {
      if (T.i < T.qs.length - 1) { T.i++; render('stQ'); toTop(); return; }
      T.done = true;
      results[T.sid] = { d: today(), right: T.got.filter(Boolean).length, total: T.qs.length, weak: [...new Set(T.qs.flatMap((q, i) => (T.got[i] ? [] : q[2])))] }; save();
      document.dispatchEvent(new CustomEvent('planner:data'));
      render('stQ'); toTop();
    } else if (act === 'leave' || act === 'list') { T = null; render(); toTop(); }
    else if (act === 'apply') apply(true);
    else if (act === 'apply-topics') apply(false);
    else if (act === 'schedule') { T = null; render(); if (window.FreshPlanner) window.FreshPlanner.showTab('revise'); window.scrollTo({ top: 0 }); }
    else if (act === 'addplan') { T = null; render(); if (window.FreshStart) window.FreshStart.open(); }
  });
  // the list shows the newest tiers and results: when the tab opens, the plan changes or another tab saves
  document.addEventListener('planner:tab', (e) => { if (e.detail === 'strength' && !T) render(); });
  window.addEventListener('storage', (e) => { if (e.key === KEY) results = cleanResults(read(KEY), SUBJ.map((s) => s.id)); if ([KEY, 'fresh:revision', 'fresh:plan-start', null].includes(e.key) && !T) render(); });
  window.FreshStrength = { start(sid) { if (window.FreshPlanner) window.FreshPlanner.showTab('strength'); start(sid); }, results: () => results };
  render();
})();
