/* Fresh: moving about inside a subject, the same on every site (Linze, 23 December 2026: "make the navigation super comfortable").
   Look: nav.css. Loaded before the site's own app script. A site calls, each time it has drawn a page:
     FreshNav.lesson({ up: { href, title }, code, title, list: [{ href, code, title, done, on }], prev: { href, title, code }, next: { href, title, code, pic } })
     FreshNav.page()      for any page that is not a lesson
   What that gives: a slim bar with previous, the lesson's name (tap it for the topic's lessons) and next, shown on phones and upright
   tablets once the lesson's title has scrolled away; the last card of the lesson, in <div data-fn-end></div>: a big Next lesson and a
   small Previous and All lessons; the arrow keys left and right for the previous and next lesson, and / for search. On every page: Back
   returns to the place the student left, not to the top. prev and next may be left out: they are then worked out from list.
   A page drawn in a shadow root (A Level) gives that root as `root`, links nav.css inside it, and calls FreshNav.went() where it
   keeps a hashchange to itself: a number above 0 says that Back is returning to that place, so the page goes there and not to its top. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const L = I('M15 5l-7 7 7 7'), R = I('M9 5l7 7-7 7'), D = I('M6 9l6 6 6-6'), T = I('M5 12.5l4.5 4.5L19 7.5');
  /* ---- the Planner: a button beside Menu on the opening picture, and a link at a lesson's end (Linze: "make sure it links to the planner nicely") ---- */
  const me = document.currentScript, plan = me && !/\/(ielts|ielts-test|sat|pyquest|psychology)\//.test(location.pathname) ? new URL('../planner.html', me.src).href : '';   // those are not in the Planner
  let from = false; try { if (/\/planner\.html/.test(document.referrer)) sessionStorage.setItem('fresh:nav:plan', '1'); from = sessionStorage.getItem('fresh:nav:plan') === '1'; } catch { /* a private window */ }
  const P = I('M5 5.5h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1zM4 10h16M8.5 3v4M15.5 3v4M9 15l2 2 4-4');
  if (plan) { const go = () => document.querySelectorAll('.wow-menu').forEach(m => { const a = document.createElement('a'); a.className = m.className.replace('wow-menu', 'wow-plan'); a.href = plan; a.innerHTML = P + '<span>Planner</span>'; m.before(a); }); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); }
  let cur = null, bar = null, sheet = null, head = null, raf = 0, shown = false;

  /* ---- Back goes to the place you left ---- */
  const KEY = 'fresh:nav:y:' + location.pathname; let Y = {}, at = location.hash, back = false, want = null, tries = 0;
  try { Y = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { /* a private window: places are not kept */ }
  const keep = () => { try { const k = Object.keys(Y); if (k.length > 80) for (const x of k.slice(0, 40)) delete Y[x]; sessionStorage.setItem(KEY, JSON.stringify(Y)); } catch { /* full or private */ } };
  let last = 0; const note = () => { if (want === null) { Y[at] = Math.round(scrollY); const t = Date.now(); if (t - last > 700) { last = t; keep(); } } };
  function goBack() {   // the page may still be drawing: try until it is tall enough, or the student scrolls
    if (want === null) return; const max = document.documentElement.scrollHeight - innerHeight;
    if (max >= want - 2 || tries > 24) { scrollTo({ top: Math.min(want, Math.max(0, max)), behavior: 'instant' }); want = null; return; } tries++; setTimeout(goBack, 60);
  }
  let click = 0; addEventListener('click', () => { click = Date.now(); }, true); addEventListener('keydown', e => { if (e.key === 'Enter') click = Date.now(); }, true);
  addEventListener('popstate', () => { back = Date.now() - click > 500; });
  function went() { at = location.hash; hideSheet(); const to = back && Y[at] > 40; if (to) { want = Y[at]; tries = 0; setTimeout(goBack, 40); } back = false; return to ? Y[at] : 0; }
  addEventListener('hashchange', went);
  const rs = history.replaceState; history.replaceState = function () { const r = rs.apply(this, arguments); at = location.hash; return r; };   // a site that renames the address it is on
  for (const t of ['wheel', 'touchstart']) addEventListener(t, () => { want = null; }, { passive: true });
  addEventListener('pagehide', keep);

  /* ---- the slim lesson bar ---- */
  function build() {
    bar = document.createElement('nav'); bar.className = 'fn-bar'; bar.setAttribute('aria-label', 'This lesson'); bar.hidden = true;
    sheet = document.createElement('div'); sheet.className = 'fn-sheet'; sheet.hidden = true; document.body.append(bar, sheet);
    bar.addEventListener('click', e => { if (e.target.closest('.fn-mid')) { if (sheet.hidden) showSheet(); else hideSheet(true); } });
    sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('a, .fn-x')) hideSheet(!e.target.closest('a')); });
  }
  const link = (o, cls, icon, word) => o ? `<a class="${cls}" href="${esc(o.href)}" aria-label="${word}: ${esc(o.title)}">${icon}</a>` : `<span class="${cls} is-none" aria-hidden="true">${icon}</span>`;
  function showSheet() {
    const c = cur; if (!c) return;
    sheet.innerHTML = `<div class="fn-box" role="dialog" aria-modal="true" aria-label="Lessons"><header><b>${esc(c.up ? c.up.title : 'Lessons')}</b><button type="button" class="fn-x" aria-label="Close">${I('M6 6l12 12M18 6L6 18')}</button></header><ol>${c.list.map(l => `<li><a href="${esc(l.href)}"${l.on ? ' aria-current="page"' : ''}><i>${esc(l.code)}</i><span>${esc(l.title)}</span>${l.done ? `<em aria-label="Done">${T}</em>` : ''}</a></li>`).join('')}</ol>${c.up ? `<a class="fn-all" href="${esc(c.up.href)}">All of ${esc(c.up.title)}</a>` : ''}</div>`;
    sheet.hidden = false; bar.querySelector('.fn-mid').setAttribute('aria-expanded', 'true'); const on = sheet.querySelector('[aria-current]'); if (on) on.scrollIntoView({ block: 'center' }); sheet.querySelector('.fn-x').focus({ preventScroll: true });
  }
  function hideSheet(focus) { if (!sheet || sheet.hidden) return; sheet.hidden = true; const m = bar.querySelector('.fn-mid'); if (m) { m.setAttribute('aria-expanded', 'false'); if (focus) m.focus({ preventScroll: true }); } }
  function look() {
    raf = 0; if (!bar) return; if (cur && (!head || !head.isConnected)) head = (cur.root || document).querySelector(cur.head || '.lect-head, main h1');
    const on = !!cur && !!head && head.getBoundingClientRect().bottom < 40; if (on !== shown) { shown = on; bar.hidden = !on; if (!on) hideSheet(); document.documentElement.classList.toggle('fn-on', on); }
    if (on) { const f = document.querySelector('.bar, #bar'), s = f && getComputedStyle(f).position === 'sticky' && f.getClientRects().length ? Math.max(0, f.getBoundingClientRect().bottom) : 0; bar.style.top = s + 'px'; const h = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h) : 0); }
  }
  addEventListener('scroll', () => { note(); if (cur && !raf) raf = requestAnimationFrame(look); }, { passive: true }); addEventListener('resize', () => { if (cur && !raf) raf = requestAnimationFrame(look); });

  function end() {
    const c = cur; (c.root || document).querySelectorAll('[data-fn-end]').forEach(h => {
      h.className = 'fn-end'; const n = c.next || (c.up && { href: c.up.href, title: c.up.title, done: true });
      h.innerHTML = `${n ? `<a class="fn-next" href="${esc(n.href)}">${n.pic ? `<span class="fn-pic" aria-hidden="true">${n.pic}</span>` : ''}<span><small>${n.done ? 'Topic finished. Back to' : 'Next lesson'}</small><b>${n.code ? `<i>${esc(n.code)}</i> ` : ''}${esc(n.title)}</b></span>${R}</a>` : ''}
        <p>${c.prev ? `<a href="${esc(c.prev.href)}">${L}<span>${c.prev.code ? esc(c.prev.code) + ' ' : ''}${esc(c.prev.title)}</span></a>` : ''}${c.up && !(n && n.done) ? `<a href="${esc(c.up.href)}"><span>All of ${esc(c.up.title)}</span></a>` : ''}${plan ? `<a class="fn-plan" href="${esc(plan)}">${P}<span>${from ? 'Back to your Planner' : 'Planner'}</span></a>` : ''}</p>`;
    });
  }
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape' && sheet && !sheet.hidden) { hideSheet(true); return; }
    const t = e.composedPath()[0] || e.target; if (t.closest && t.closest('input, textarea, select, [contenteditable], [role=slider], [role=tab], [role=radiogroup], dialog[open], video, canvas')) return;
    if (e.key === '/') { const s = [...document.querySelectorAll('.bar input[type=search], #bar input, .search input, input[type=search]')].find(x => x.getClientRects().length); if (s) { e.preventDefault(); s.focus(); } return; }
    if (!cur || e.shiftKey) return; const to = e.key === 'ArrowLeft' ? cur.prev : e.key === 'ArrowRight' ? cur.next : null; if (to) { const a = document.createElement('a'); a.href = to.href; a.hidden = true; document.body.append(a); a.click(); a.remove(); }   // a real tap, so the site's own link rules apply
  });

  window.FreshNav = {
    went,
    lesson(o) {
      const i = (o.list || []).findIndex(l => l.on); cur = { list: [], ...o };
      if (!('prev' in o) && i > 0) cur.prev = o.list[i - 1]; if (!('next' in o) && i > -1 && i < o.list.length - 1) cur.next = o.list[i + 1];
      if (!bar) build(); head = null; const many = cur.list.length > 1;
      bar.innerHTML = `${link(cur.prev, 'fn-a', L, 'Previous lesson')}<button type="button" class="fn-mid" aria-expanded="false"${many ? '' : ' disabled'}><b>${cur.code ? `<i>${esc(cur.code)}</i> ` : ''}${esc(cur.title)}</b>${many ? D : ''}</button>${link(cur.next, 'fn-a', R, 'Next lesson')}`;
      shown = false; bar.hidden = true; end(); look();
    },
    page() { cur = null; shown = false; if (bar) { bar.hidden = true; hideSheet(); } document.documentElement.classList.remove('fn-on'); }
  };
})();
