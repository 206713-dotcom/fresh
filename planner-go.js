/* Fresh Planner · from a session straight to its topic on the subject site.
   Every session with topics gets "Notes" and "Questions" links (planner-links.js says where each topic lives),
   and "Flashcards" where the subject's site has them. A topic with no page on Fresh yet says so.
   When a link is opened the Planner notes how far the student already is on that site; once the questions are
   done there, the session ticks itself. The checkbox always still works by hand.

   Saved in fresh:planner-go: { v: 1, trips: { 'sessionId|topicId': { at, base, ok, auto } } }
     at    when the link was first opened      base  the site's count at that moment
     ok    the questions were finished         auto  the Planner ticked the session for it */
(function () {
  'use strict';
  const SUBJ = window.FRESH_REVISION_SUBJECTS || [], LINKS = window.FRESH_PLANNER_LINKS || {};
  const BY = Object.fromEntries(SUBJ.map((s) => [s.id, s]));
  const KEY = 'fresh:planner-go', RKEY = 'fresh:revision', KEEP = 45 * 864e5;
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);

  function clean(o) {
    const trips = {};
    if (o && typeof o === 'object' && o.trips && typeof o.trips === 'object') Object.entries(o.trips).forEach(([k, t]) => { if (t && typeof t === 'object' && num(t.at) > 0) trips[k] = { at: t.at, base: num(t.base), ok: !!t.ok, auto: !!t.auto }; });
    return { v: 1, trips };
  }
  let G = clean(read(KEY));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch { /* private mode: links still work */ } };
  const plan = () => { const r = read(RKEY); return r && Array.isArray(r.plan) ? r.plan.filter((x) => x && typeof x === 'object') : []; };

  /* ---------- a topic on its subject site ---------- */
  function topic(tid) {
    const [sid, i] = String(tid).split(':'), L = LINKS[sid], s = BY[sid];
    if (!L || !s || !/^\d+$/.test(i) || !Array.isArray(L.topics[i])) return null;
    const pages = L.topics[i], tracked = typeof L.count === 'function' && !(L.quiet || []).includes(+i);
    return { L, pages, tracked, name: (s.topics[+i] || 'Topic').split(' | ')[0], need: Math.max(1, num(typeof L.need === 'function' ? L.need(pages) : L.need)), unit: L.unit || 'questions' };
  }
  const count = (T, since) => { try { return num(T.L.count(T.pages, since)); } catch { return 0; } };
  // how far a session's topic is: opened or not, how many done out of how many
  function state(sid, tid) {
    const T = topic(tid), t = G.trips[`${sid}|${tid}`];
    if (!T || !T.tracked) return null;
    if (!t) return { need: T.need, got: 0, open: false, ok: false, unit: T.unit };
    if (t.ok) return { need: T.need, got: T.need, open: true, ok: true, unit: T.unit };
    const n = count(T, t.at), before = !!T.L.whole && t.base >= T.need;   // "before": it was already complete when the link was opened
    const got = Math.max(0, Math.min(T.need, T.L.whole ? n : n - t.base));
    return { need: T.need, got, open: true, ok: !before && got >= T.need, before, unit: T.unit };
  }
  const chip = (st) => (!st || !st.open ? '' : st.ok ? 'Questions done' : st.before ? 'Done before: tick it yourself' : `${st.got}/${st.need} ${st.unit}`);
  const hasTopics = (x) => x && (x.k === 'topic' || x.k === 'more') && Array.isArray(x.t) && x.t.length > 0;
  // a syllabus topic's name, whether or not it has a page (a topic the student added has none here)
  const named = (tid) => { const [sid, i] = String(tid).split(':'), s = BY[sid]; return s && /^\d+$/.test(i) && s.topics[+i] ? s.topics[+i].split(' | ')[0] : ''; };
  const OWN = 'In progress on Fresh. Revise this one on your own for now.';

  // a topic whose pages are marked `each` (one poem per session, say) gives each of its sessions one page in turn,
  // or one group of pages (pages with the same `group`, such as chapters 1 to 3), by the session's place among the
  // plan's sessions of that topic (by day, then plan order)
  // When the list can tell which pages the student has finished (`done`, the Literature Desk's poems and chapters),
  // its sessions go round the finished ones only, so revision stays on what has been studied; until then, all in order.
  function turn(T, x, tid) {
    if (!T || !T.pages.each) return T;
    const base = T.pages;
    let pages = base, from = '';
    // parts the student left out of the topic checklist (a poem, a chapter: `part`, rated 4) are skipped
    if (pages.some((p) => Array.isArray(p.part))) {
      const st = (((read(RKEY) || {}).topics || {})[tid.split(':')[0]]) || {}, out = (id) => +st[id] === 4;
      const kept = pages.filter((p) => !Array.isArray(p.part) || !p.part.every(out));
      if (kept.length) pages = kept;
    }
    if (typeof base.done === 'function') {
      const fin = pages.filter((p) => { try { return base.done(p); } catch { return false; } });
      if (fin.length) pages = fin;
      from = fin.length ? 'From what you have finished: a new one each session.' : '';
    }
    if (pages.length < 2) return Object.assign({}, T, { pages, from });
    const groups = [];
    pages.forEach((p, k) => { const g = p.group || `#${k}`, last = groups[groups.length - 1]; if (last && last.g === g) last.pages.push(p); else groups.push({ g, pages: [p] }); });
    const mine = plan().filter((y) => hasTopics(y) && y.t.includes(tid)).map((y, k) => [y, k]).sort((a, b) => (String(a[0].d) < String(b[0].d) ? -1 : String(a[0].d) > String(b[0].d) ? 1 : a[1] - b[1]));
    const n = Math.max(0, mine.findIndex(([y]) => y.id === x.id));
    return Object.assign({}, T, { pages: groups[n % groups.length].pages, from });
  }

  /* ---------- a session's own title: what to do in it ("Revise The Cockroach"), where its topic's list says (`title`) ---------- */
  function title(x) {
    if (!hasTopics(x) || x.t.length !== 1) return '';
    const T0 = topic(x.t[0]);
    if (!T0 || typeof T0.pages.title !== 'function') return '';
    try { return String(T0.pages.title(turn(T0, x, x.t[0]).pages.map((p) => p.name)) || ''); } catch { return ''; }
  }

  /* ---------- a session's checklist ticks: { "<session>|<topic>": [step numbers] } ---------- */
  const SKEY = 'fresh:plan-steps';
  const steps = () => { try { const o = JSON.parse(localStorage.getItem(SKEY)); return o && typeof o === 'object' ? o : {}; } catch { return {}; } };
  const stepsOf = (sid, tid) => { const v = steps()[`${sid}|${tid}`]; return Array.isArray(v) ? v.map(Number) : []; };
  function tickStep(el) {
    const [sid, tid, k] = el.dataset.step.split('|'), o = steps(), key = `${sid}|${tid}`, on = new Set(Array.isArray(o[key]) ? o[key].map(Number) : []);
    if (el.checked) on.add(+k); else on.delete(+k);
    if (on.size) o[key] = [...on].sort(); else delete o[key];
    const ids = new Set(plan().map((y) => y.id)); Object.keys(o).forEach((x) => { if (!ids.has(x.split('|')[0])) delete o[x]; });   // forget removed sessions
    try { localStorage.setItem(SKEY, JSON.stringify(o)); } catch { /* the tick stays on screen only */ }
  }
  document.addEventListener('change', (e) => { if (e.target && e.target.matches && e.target.matches('input[data-step]')) tickStep(e.target); });

  /* ---------- the links under a session ---------- */
  function link(url, text, sid, tid, set, name) {
    return `<a href="${esc(url)}" target="_blank" rel="noopener" data-go="${esc(sid)}|${esc(tid)}"${set ? ` data-goset="${esc(JSON.stringify(set))}"` : ''}>${esc(text)}<span class="visually-hidden">: ${esc(name)}, opens in a new tab</span></a>`;
  }
  function html(x) {
    if (!hasTopics(x)) return '';
    const rows = x.t.map((tid) => {
      const T = turn(topic(tid), x, tid);
      if (!T) { const name = named(tid); return name ? `<p class="pg-t pg-own">${x.t.length > 1 ? `<i>${esc(name)}</i>` : ''}<span>${OWN}</span></p>` : ''; }
      const a = (url, text, set) => link(url, text, x.id, tid, set, T.name);
      // flashcards and a video where the site has them: beside each page when its pages have their own,
      // once for the topic when they share one (or the site only has one deck)
      const same = (k) => { const u = [...new Set(T.pages.map((p) => p[k] || ''))]; return T.pages.length > 1 && u.length === 1 ? u[0] : ''; };
      const cards = same('cards') || (T.pages.some((p) => p.cards) ? '' : T.L.deck || ''), video = same('video');
      const more = (p) => (!cards && p.cards ? a(p.cards, 'Flashcards', p.cset) : '') + (!video && p.video ? a(p.video, 'Video') : '');
      const links = T.pages.map((p) => {
        if (p.name && p.notes && p.quiz) return `<span class="pg-p"><i>${esc(p.name)}</i>${a(p.notes, 'Notes', p.nset)}${a(p.quiz, 'Questions', p.qset)}${more(p)}</span>`;
        return (p.notes ? a(p.notes, p.name || (p.both ? 'Notes and questions' : 'Notes'), p.nset) : '') + (p.quiz ? a(p.quiz, p.name ? `Questions: ${p.name}` : 'Questions', p.qset) : '') + more(p);
      }).join('') + (cards ? a(cards, 'Flashcards', T.pages[0].cset) : '') + (video ? a(video, 'Video') : '');
      const st = x.done ? null : state(x.id, tid);
      const from = T.from || '';
      // what to do in this session, ticked here (fresh:plan-steps, by session): pages with a `todo`
      const todo = T.pages.flatMap((p) => p.todo || []), ticks = stepsOf(x.id, tid);
      const list = todo.length ? `<ol class="pg-do" aria-label="What to do in this session">${todo.map((t, k) => `<li><label><input type="checkbox" data-step="${esc(x.id)}|${esc(tid)}|${k}"${ticks.includes(k) || x.done ? ' checked' : ''}${x.done ? ' disabled' : ''}> <span>${esc(t)}</span></label></li>`).join('')}</ol>` : '';
      return `<p class="pg-t">${x.t.length > 1 ? `<i>${esc(T.name)}</i>` : ''}${links}${T.tracked && !x.done ? `<em class="pg-n${st && st.ok ? ' is-ok' : ''}" data-gon="${esc(x.id)}|${esc(tid)}">${esc(chip(st))}</em>` : ''}</p>${list}${from ? `<small class="pg-auto">${esc(from)}</small>` : ''}`;
    }).join('');
    if (!rows) return '';
    const self = !x.done && x.t.every((tid) => { const T = topic(tid); return T && T.tracked; });
    return `<div class="pg">${rows}${self ? '<small class="pg-auto">Ticks itself when the questions are done.</small>' : ''}</div>`;
  }

  /* ---------- opening a link ---------- */
  function opened(a) {
    const [sid, tid] = a.dataset.go.split('|'), T = topic(tid);
    // the page reads this to open at the right pane or topic
    try { const set = JSON.parse(a.dataset.goset || 'null'); if (Array.isArray(set)) localStorage.setItem(String(set[0]), String(set[1])); } catch { /* the link still opens */ }
    const x = plan().find((y) => y.id === sid);
    if (!T || !T.tracked || !x || x.done || G.trips[`${sid}|${tid}`]) return;
    const at = Date.now();
    G.trips[`${sid}|${tid}`] = { at, base: count(T, at), ok: false, auto: false };
    save(); paint();
  }
  ['click', 'auxclick'].forEach((ev) => document.addEventListener(ev, (e) => { const a = e.target.closest && e.target.closest('a[data-go]'); if (a && (ev === 'click' || e.button === 1)) opened(a); }, true));

  /* ---------- seeing the questions done ---------- */
  function paint() {
    document.querySelectorAll('[data-gon]').forEach((el) => {
      const [sid, tid] = el.dataset.gon.split('|'), st = state(sid, tid), text = chip(st);
      if (el.textContent !== text) el.textContent = text;
      el.classList.toggle('is-ok', !!(st && st.ok));
    });
  }
  function check() {
    G = clean(read(KEY));
    const P = plan(), ids = new Set(P.map((x) => x.id)), now = Date.now();
    let changed = false;
    // forget links from sessions that have gone, or were opened long ago
    Object.keys(G.trips).forEach((k) => { if (!ids.has(k.split('|')[0]) || now - G.trips[k].at > KEEP) { delete G.trips[k]; changed = true; } });
    const ticked = [];
    P.forEach((x) => {
      if (x.done || !hasTopics(x)) return;
      const st = x.t.map((tid) => state(x.id, tid));
      st.forEach((s, i) => { const t = G.trips[`${x.id}|${x.t[i]}`]; if (s && s.ok && t && !t.ok) { t.ok = true; changed = true; } });
      const trips = x.t.map((tid) => G.trips[`${x.id}|${tid}`]);
      // every topic of the session finished: tick it once. If the student unticks it, it stays unticked.
      if (st.every((s) => s && s.ok) && trips.every(Boolean) && !trips.some((t) => t.auto)) { trips.forEach((t) => { t.auto = true; }); changed = true; ticked.push(x); }
    });
    if (changed) save();
    const S = window.FreshStart, F = window.FreshPlanner;
    if (ticked.length && S && S.tick) {
      ticked.forEach((x) => S.tick(x.id));
      if (F && F.toast) F.toast(ticked.length === 1 ? `Questions done: ${BY[ticked[0].s] ? BY[ticked[0].s].name : 'your'} session ticked.` : `Questions done: ${ticked.length} sessions ticked.`);
    }
    paint();
    if (changed) document.dispatchEvent(new CustomEvent('planner:data'));
  }
  let soon = 0; const later = () => { clearTimeout(soon); soon = setTimeout(check, 150); };
  // the subject site is open in another tab: its saves arrive here as storage events
  window.addEventListener('storage', (e) => { if (e.key !== KEY && e.key !== RKEY) later(); });
  window.addEventListener('focus', later);
  window.addEventListener('pageshow', later);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) later(); });
  document.addEventListener('DOMContentLoaded', later);

  window.FreshGo = { html, check, state, title };
})();
