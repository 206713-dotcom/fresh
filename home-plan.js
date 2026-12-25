// Fresh homepage: how strong you are in each subject and topic, and a revision plan that builds itself.
//
// Strength of a topic comes from what the browser already knows, nothing is sent anywhere:
//   - the student's own rating here (Weak, OK, Strong; kept in fresh:strength)
//   - the Planner's ratings (fresh:revision topic states, from ticked sessions) and its setup ratings (fresh:plan-start)
//   - practice done on the subject's own site, read the way the Planner reads it (planner-links.js `count`)
// When every subject the student picked has enough topics known, the plan is built here with the Planner's own
// scheduler (revision.js, FreshRevision) and saved where the Planner keeps it, so it is ready without opening the
// Planner, and rebuilt when the strengths change (sessions already done are kept, as the Planner's Rebuild does).
// A plan the student made themselves in the Planner is shown, never replaced. Without enough to go on, the card
// says what is missing and links to the Planner to set it up there.
// The Planner's files load only after the student has picked subjects, and only once the page is idle.
// Subjects, strength and loading the Planner's files are in fresh-progress.js, shared with the Dashboard.
(() => {
  const mine = document.querySelector('[data-me]');
  const grid = document.querySelector('.fresh-home .grid');
  if (!mine || !grid) return;

  // subjects, strength and the Planner's files come from fresh-progress.js (shared with the Dashboard)
  const P = window.FreshProgress;
  if (!P) return;
  const planId = P.planId, loadAll = P.load, setRating = P.setRating, subjectData = P.strengthOf;
  const AUTO = 'fresh:auto-plan', RKEY = 'fresh:revision', SKEY = 'fresh:plan-start', RATE = 'fresh:strength';
  const read = P.read, write = P.write;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // ---------- the plan ----------
  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dayKey(new Date());
  const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); };
  const nice = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };

  function mockEnd() {
    const M = window.FreshMockDate;
    const from = M && M.span && M.span.from;
    return from && from > addDays(today(), 3) ? { end: from, mode: 'mocks' } : { end: addDays(today(), 28), mode: 'own' };
  }
  // what kind of plan there is: 'auto' (built here), 'own' (made in the Planner), or none
  function planKind() {
    const R = read(RKEY), auto = read(AUTO);
    const has = R && Array.isArray(R.plan) && R.plan.length;
    if (auto && auto.at) return has ? 'auto' : 'none';
    return has ? 'own' : 'none';
  }
  // a topic's state for the scheduler: 1 stuck (first, twice), 0 to do, 2 nearly (last), 3 got it (left out)
  const stateFor = t => (t.score == null ? 0 : t.score < 45 ? 1 : t.score < 72 ? 0 : t.score < 86 ? 2 : 3);

  function autoBuild(subs) {
    const FR = window.FreshRevision;
    if (!FR || !subs.length) return false;
    const auto = read(AUTO) || {};
    const { end, mode } = mockEnd();
    const set = {};
    subs.forEach(d => d.live.forEach(t => { set[t.id] = stateFor(t); }));
    const pri = {};
    subs.forEach(d => { pri[d.sid] = d.score == null ? 2 : d.score < 50 ? 3 : d.score > 80 ? 1 : 2; });
    const sig = JSON.stringify([end, subs.map(d => d.sid), pri, set]);
    if (auto.sig === sig) return false;
    const R = FR.load();
    const was = auto.set || {};
    R.setup.from = today();
    R.setup.mock = end;
    R.setup.order = 'weak';
    const subsNow = {};
    subs.forEach(d => { const old = R.setup.subs[d.sid] || {}; subsNow[d.sid] = { pri: pri[d.sid], exam: old.exam || '', papers: Array.isArray(old.papers) && old.papers.length ? old.papers : (window.FRESH_REVISION_SUBJECTS.find(s => s.id === d.sid).papers || []).map((_, i) => i) }; });
    R.setup.subs = subsNow;
    // topic states: set the ones Fresh set before or nobody has set; a rating made in the Planner stays
    subs.forEach(d => {
      const m = R.topics[d.sid] = R.topics[d.sid] || {};
      d.topics.forEach(t => {
        if (t.out) { m[t.id] = 4; return; }
        const cur = m[t.id] || 0;
        if (!cur || (t.id in was && cur === was[t.id]) || !t.fromPlanner) m[t.id] = set[t.id];
      });
    });
    R.picked = true;
    R.view = 'today';
    FR.set(R);
    FR.build();
    const ids = subs.map(d => d.sid);
    const s = read(SKEY);
    if (!s || !s.done) write(SKEY, { v: 1, done: true, mode, mine: ids, plan: ids, pri, conf: {}, checked: [], pace: 'steady', end, weeks: 4, off: [], hours: 2, spread: true });
    write(AUTO, { at: today(), sig, set });
    return true;
  }

  // ---------- drawing ----------
  let box = null, open = '', last = [];
  const bar = (v, cls = '') => `<span class="sp-bar ${cls}" aria-hidden="true"><i style="width:${v == null ? 0 : v}%"></i></span>`;
  const word = v => (v == null ? 'Not enough yet' : v < 45 ? 'Needs work' : v < 72 ? 'Getting there' : v < 86 ? 'Good' : 'Strong');

  function planCard(subs) {
    const kind = planKind();
    if (kind !== 'none') {
      const R = read(RKEY) || {}, plan = (R.plan || []).filter(x => !x.done);
      const FR = window.FreshRevision;
      const t = today(), todayList = plan.filter(x => x.d === t), next = plan.find(x => x.d > t);
      const list = todayList.length ? todayList : next ? plan.filter(x => x.d === next.d) : [];
      const name = sid => ((window.FRESH_REVISION_SUBJECTS || []).find(s => s.id === sid) || {}).name || '';
      const hue = sid => ((window.FRESH_REVISION_SUBJECTS || []).find(s => s.id === sid) || {}).hue || '#486e57';
      const auto = read(AUTO), left = P.leftToday();   // the same count as the Planner and the Dashboard
      return `<div class="sp-plan is-ready">
        <div class="sp-plan-top">
          <div><p class="sp-k">${kind === 'auto' ? 'Built for you from your strengths' : 'Your Planner'}</p>
          <h3 class="sp-h">${todayList.length ? 'Today’s revision' : next ? `Next up · ${esc(nice(next.d))}` : 'All done for now'}</h3></div>
          <a class="me-btn me-btn-main" href="planner.html">Open Planner</a>
        </div>
        ${list.length ? `<ol class="sp-sessions">${list.slice(0, 4).map(x => `<li><i style="background:${esc(hue(x.s))}"></i><b>${esc(name(x.s))}</b><span>${esc(FR ? FR.label(x) : '')}</span></li>`).join('')}</ol>` : ''}
        <p class="sp-note">${left.left} left today · ${left.plan} session${left.plan === 1 ? '' : 's'} left in the whole plan${kind === 'auto' ? ` · updates itself when your strengths change${auto && auto.at ? ` · last built ${esc(nice(auto.at))}` : ''}` : ''}</p>
      </div>`;
    }
    const left = subs.filter(d => !d.enough);
    return `<div class="sp-plan">
      <div class="sp-plan-top">
        <div><p class="sp-k">Revision plan</p><h3 class="sp-h">Fresh can plan your revision for you</h3></div>
        <a class="me-btn me-btn-quiet" href="planner.html">Set it up in the Planner</a>
      </div>
      <p class="sp-note">Rate a few topics in each subject below, or practise them on the subject sites. Once Fresh knows enough, your plan builds itself here.</p>
      <ul class="sp-need">${left.map(d => `<li>${bar(Math.round(d.known / d.need * 100), 'is-need')}<b>${esc(d.name)}</b><span>${d.known} of ${d.need} topics</span></li>`).join('')}</ul>
    </div>`;
  }

  function topicList(d) {
    return `<div class="sp-topics" id="sp-${d.sid}">
      <p class="sp-note">${d.known} of ${d.live.length} topics known${d.topics.some(t => t.out) ? ' · topics not in your mocks are left out' : ''}. Tap how you feel about each one.</p>
      <ul>${d.live.map(t => `<li class="sp-row">
        <span class="sp-name">${esc(t.name)}${t.practised ? `<small>${t.practised} done on the site</small>` : t.fromPlanner ? '<small>from your Planner</small>' : ''}</span>
        ${bar(t.score)}
        <span class="sp-rate" role="group" aria-label="How strong: ${esc(t.name)}">${[[1, 'Weak'], [2, 'OK'], [3, 'Strong']].map(([v, w]) => `<button type="button" data-rate="${t.id}" data-v="${v}" aria-pressed="${t.r === v}">${w}</button>`).join('')}</span>
        ${t.link ? `<a class="sp-go" href="${esc(t.link)}" aria-label="Practise ${esc(t.name)}">Practise →</a>` : '<span></span>'}
      </li>`).join('')}</ul>
    </div>`;
  }

  function draw(picked) {
    last = picked;
    const ids = [...new Set(picked.map(planId).filter(Boolean))];
    if (box) box.remove();
    box = null;
    if (!ids.length || !window.FRESH_REVISION_SUBJECTS) return;
    let subs = ids.map(subjectData).filter(Boolean);
    if (subs.length && subs.every(d => d.enough) && planKind() !== 'own') {
      try { if (autoBuild(subs)) subs = ids.map(subjectData).filter(Boolean); } catch (e) { /* the plan stays as it was */ }
    }
    if (!subs.some(d => d.sid === open)) open = '';
    box = document.createElement('div');
    box.className = 'me sp';
    box.innerHTML = `${planCard(subs)}
      <div class="sp-str">
        <div class="sp-str-top"><h3 class="sp-h">How strong you are</h3><p class="sp-note">From your ratings and the practice you’ve done. Stays on this device.</p></div>
        <div class="sp-subs" role="tablist" aria-label="Subjects">${subs.map(d => `<button type="button" role="tab" class="sp-sub" data-open="${d.sid}" aria-selected="${open === d.sid}" aria-controls="sp-${d.sid}">
          <span class="sp-sub-top"><b>${esc(d.name)}</b><em>${d.score == null ? '–' : d.score + '%'}</em></span>${bar(d.score)}<small>${esc(word(d.score))}</small></button>`).join('')}</div>
        ${open ? topicList(subs.find(d => d.sid === open)) : ''}
      </div>`;
    grid.after(box);   // under every subject, so the links come first
    // one reading a day for the Dashboard's strength line
    P.logStrength(Object.fromEntries(subs.map(d => [(P.subjects.find(x => planId(x.id) === d.sid) || {}).id, d.score]).filter(([k]) => k)));
    // the subject tiles above get their strength too
    subs.forEach(d => {
      const homeId = (P.subjects.find(x => planId(x.id) === d.sid) || {}).id || '';
      const tile = mine.querySelector(`.me-tile[data-id="${homeId}"] .me-name small`);
      if (tile && d.score != null) tile.textContent = `${tile.dataset.code || (tile.dataset.code = tile.textContent)} · ${word(d.score).toLowerCase()}`;
    });
  }

  grid.parentNode.addEventListener('click', e => {
    const tab = e.target.closest('[data-open]');
    if (tab) {
      open = open === tab.dataset.open ? '' : tab.dataset.open;
      draw(last);
      const b = grid.parentNode.querySelector(`[data-open="${tab.dataset.open}"]`);
      if (b) b.focus({ preventScroll: true });
      return;
    }
    const r = e.target.closest('[data-rate]');
    if (r) {
      const id = r.dataset.rate, v = +r.dataset.v;
      setRating(id, r.getAttribute('aria-pressed') === 'true' ? 0 : v);
      const y = r.getBoundingClientRect().top;
      draw(last);
      const again = grid.parentNode.querySelector(`[data-rate="${id}"][data-v="${v}"]`);
      if (again) { scrollBy(0, again.getBoundingClientRect().top - y); again.focus({ preventScroll: true }); }
    }
  });

  document.addEventListener('fresh-me', e => {
    const picked = (e.detail && e.detail.picked) || [];
    if (!picked.some(planId)) { if (box) box.remove(); box = null; return; }
    const go = () => loadAll().then(() => draw(picked), () => {});
    if (window.FRESH_REVISION_SUBJECTS && window.FreshRevision) go();
    else ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 300));
  });
  // back from a subject site or the Planner: show what changed
  addEventListener('pageshow', e => { if (e.persisted && last.length) draw(last); });
  addEventListener('storage', e => { if ([RKEY, RATE, SKEY].includes(e.key) && last.length && window.FRESH_REVISION_SUBJECTS) draw(last); });
})();
