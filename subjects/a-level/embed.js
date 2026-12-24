/* Fresh A Level, inside a subject's own site. One line in the site's head puts the course there:
     <script src="../a-level/embed.js?v=13" data-subject="biology"></script>      (before the site's own scripts)
   data-look: a page of the site whose type to copy, where the first <main> does not have it.
   and the site's menu links to #a-level. Addresses: #a-level (the topics), #a-level/4.1 (a lesson), #a-level/cards, #a-level/test.
   Nothing else is loaded until one of them opens. The page then stands where the site's own page was, under the site's own bar:
   its fonts, colours and light or dark screen are read from the site, so it follows them when they change. It lives in a shadow
   root, so the site's CSS and this page's CSS cannot disturb each other.
   Its pages open with the site's own drawings: AL_ART in js/subjects.js says how each site hands one over, and `art` there says which.
   data-after: where to stand, for a site that draws its own <main> anew on every page. data-hide: what else of the site to put away while A Level is open. data-show: a bar the site keeps hidden on its start screen. */
(() => {
  'use strict';
  const V = 13, me = document.currentScript, base = new URL('.', me.src).href, id = me.dataset.subject, root = document.documentElement;
  const HIDE = ['main:not(.al-host)', me.dataset.hide].filter(Boolean).join(','), SHOW = me.dataset.show || '';
  const mine = () => /^#a-level(\/|$)/.test(location.hash);
  let host = null, engine = null, title = '';
  // while A Level is open, the IGCSE scripts already on the page must not fetch their question banks
  let releaseBanks = () => {};
  if (window.fetch) {
    const real = window.fetch.bind(window), held = [];
    window.fetch = (input, init) => {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (mine() && /paper[12]-index\.json(?:\.gz)?(?:[?#]|$)/.test(url)) return new Promise((ok, no) => held.push(() => real(input, init).then(ok, no)));
      return real(input, init);
    };
    releaseBanks = () => { if (!mine()) while (held.length) held.shift()(); };
  }

  const css = document.createElement('style');
  css.textContent = `html.al-on :is(${HIDE}) { display: none !important; } html:not(.al-on) .al-host { display: none; } html.al-on :is(.fn-bar, .fn-sheet) { --tone: var(--al-tone, #1673dc); } .al-host { display: block; min-height: 80vh; outline: none; }`;
  document.head.append(css);

  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `${base}${src}?v=${V}`; s.onload = ok; s.onerror = no; document.head.append(s); });
  // the site's own type and ink, read from a heading and a paragraph put for a moment where its pages go
  function look() {
    const at = document.querySelector(me.dataset.look || 'main:not(.al-host)') || document.querySelector(me.dataset.hide || 'body') || document.body, h = document.createElement('h2'), p = document.createElement('p');
    at.append(h, p); const H = getComputedStyle(h), P = getComputedStyle(p);
    const ink = P.color, n = (ink.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number), k = /^color\(srgb/.test(ink) ? 255 : 1, light = (n[0] * .3 + n[1] * .59 + n[2] * .11) * k > 140;
    host.style.setProperty('--ink', ink);
    // most sites are set in the shared type (../format.css); these keep the type and the weight of their own titles
    const own = ['history', 'music', 'design-and-technology'].includes(id); host.classList.toggle('own', own);
    for (const [k, v] of [['--h1', H.fontWeight], ['--ui', H.fontFamily], ['--serif', P.fontFamily]]) own ? host.style.setProperty(k, v) : host.style.removeProperty(k);
    host.classList.toggle('night', light); h.remove(); p.remove();
    let top = 0; for (const el of document.querySelectorAll('header, nav')) { const c = getComputedStyle(el), r = el.getBoundingClientRect(); if ((c.position === 'sticky' || c.position === 'fixed') && c.display !== 'none' && r.width > innerWidth * .6 && r.top < 80 && r.height < 160) top = Math.max(top, r.height + (parseFloat(c.top) || 0)); }
    host.style.setProperty('--top', `${Math.round(top)}px`);
  }
  async function start() {
    host = document.createElement('div'); host.className = 'al-host'; host.tabIndex = -1; host.id = 'al-host';
    const shade = host.attachShadow({ mode: 'open' });
    shade.innerHTML = `<link rel="stylesheet" href="${new URL('../nav.css', base)}?v=1"><link rel="stylesheet" href="${base}al.css?v=${V}"><div class="al-beta" role="status">A Level is still in beta.</div><p class="al-note" role="status" aria-live="polite"></p><main><p class="al-wait">Loading…</p></main>`;
    const site = document.querySelector(me.dataset.after || 'main'); site ? site.after(host) : document.body.append(host);
    look();
    let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => root.classList.contains('al-on') && look(), 80); }).observe(root, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
    // the shared way about (../nav.js), where the site's own page does not bring it
    if (!window.FreshNav) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `${new URL('../nav.css', base)}?v=1`; document.head.append(l); }
    await Promise.all(['js/subjects.js', 'js/parse.js', 'js/draw.js', 'js/pen.js', 'js/kit.js', 'js/app.js', ...(window.FreshNav ? [] : ['../nav.js'])].map(load)); await load(`worlds/${id}.js`);
    return window.AL_START({ main: shade.querySelector('main'), host, base, id });
  }
  const ready = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f, { once: true }) : f();
  function turn(returning) {
    const on = mine(), was = root.classList.contains('al-on');
    if (!on) { releaseBanks(); if (was) { root.classList.remove('al-on'); if (title) document.title = title; if (window.FreshNav) FreshNav.page(); } return; }
    if (!was) { ready(() => { title = document.title; }); ready(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))); }   // closes the menu it was opened from
    root.classList.add('al-on');
    ready(() => { (engine = engine || start()).then(go => go(returning), () => { engine = null; host.shadowRoot.querySelector('main').innerHTML = '<p class="al-wait">The A Level lessons did not load. Check your connection, then open them again.</p>'; host.remove(); }); });
  }
  // before the site's own listener, so that it leaves these addresses alone
  addEventListener('hashchange', e => { turn(mine() && window.FreshNav && FreshNav.went()); if (mine()) e.stopImmediatePropagation(); mark(); }, true);
  // A Level keeps the student: the site's own menus (header, phone bar, Menu panel) must not jump to an IGCSE route
  const tip = () => {
    const sr = host && host.shadowRoot; if (!sr) return;
    let el = sr.querySelector('.al-note');
    if (!el) { el = document.createElement('p'); el.className = 'al-note'; el.setAttribute('role', 'status'); sr.append(el); }
    el.textContent = "That's part of the IGCSE course. Tap the IGCSE tab to use it.";
    el.classList.add('on'); clearTimeout(tip.t); tip.t = setTimeout(() => el.classList.remove('on'), 3500);
  };
  // while A Level is open, the site's own menus land on an A Level page instead of an IGCSE one
  const LAND = {}, land = (to, hrefs) => { for (const h of hrefs) LAND[h] = to; };
  land('#a-level', ['#start', '#/', '#biology', '#economics', '#geography', '#drama', '#mandarin', '#home', '#main', '#level', '#course', '#learn', '#areas', '../../']);
  land('#a-level/practice', ['#practice', '#practise', '#revise', '#revise/notes', '#quiz', '#exam', '#exams']);
  land('#a-level/test', ['#tool/revision-test', '#tool/revision-drills']);
  land('#a-level/cards', ['#flashcards', '#definitions', '#terms', '#vocabulary', '#glossary']);
  land('#a-level/soon/videos', ['#films', '#videos']);
  land('#a-level/soon/diagrams', ['#diagrams']);
  land('#a-level/soon/lab', ['#lab', '#simulations']);
  land('#a-level/soon/notes', ['#record', '#me', '#notebook', '#mine', '#view', '#e-1-1']);
  land('#a-level/soon/models', ['#models']);
  land('#a-level/soon/mocks', ['#mocks']);
  land('#a-level/soon/papers', ['#tool/revision-papers']);
  land('#a-level/soon/revision', ['#tools', '#tool/games', '#tool/revision-checklist', '#tool/revision-corrections', '#tool/revision-diagrams', '#tool/revision-mistakes', '#tool/revision-review', '#tool/sources']);
  land('#a-level/soon/perform', ['#rehearse', '#extracts', '#create', '#listen']);
  land('#a-level/soon/cases', ['#cases', '#about', '#sources']);
  land('#a-level/soon/other-subject', ['../key-notes/', '../dt-graphics/', '../pyquest/']);
  land('#a-level/soon/planner', ['../../planner.html']);
  // Business only: rewrite its own header, phone bar and Menu links in place while A Level is open (and put them
  // back when it closes), so each button already points at an A Level page. The IGCSE tab in .tabs keeps #business.
  const BIZ = id === 'business' ? {} : null, saved = new Map();
  if (BIZ) {
    const map = (to, hrefs) => { for (const h of hrefs) BIZ[h] = to; };
    map('#a-level', ['#business', '#start']);
    map('#a-level/practice', ['#practice', '#practice/p2', '#quiz', '#tool/marker']);
    map('#a-level/test', ['#tool/drill', '#diagnostic']);
    map('#a-level/cards', ['#flashcards', '#terms']);
    map('#a-level/soon/videos', ['#films']);
    map('#a-level/soon/models', ['#models']);
    map('#a-level/soon/mocks', ['#tool/mocks']);
    map('#a-level/soon/papers', ['#pastpapers']);
    map('#a-level/soon/notes', ['#record']);
    map('#a-level/soon/revision', ['#tools', '#tool/formulas', '#tool/sheets', '#tool/compare', '#tool/checklist', '#tool/review', '#tool/progress', '#tool/boss', '#tool/achievements', '#tool/focus', '#tool/themes', '#help']);
    map('#a-level/soon/lab', ['lab/']);
    map('#a-level/soon/other-subject', ['../../key-notes/#business-studies']);
    map('#a-level/soon/planner', ['../../../planner.html']);
  }
  const chromeHrefs = () => {
    if (!BIZ) return;
    if (!mine()) {
      for (const [a, was] of saved) a.setAttribute('href', was);
      saved.clear();
      return;
    }
    for (const a of document.querySelectorAll('header a[href], nav a[href], [data-explore-grid] a[href]')) {
      const h = a.getAttribute('href') || '';
      // not in BIZ (the site logo ../../../, the external feedback form) or already A Level: left alone
      if (a.closest('.tabs') || /^#a-level(\/|$)/.test(h) || !BIZ[h]) continue;
      if (!saved.has(a)) saved.set(a, h);
      a.setAttribute('href', BIZ[h]);
    }
  };
  const PASS = new Set(['../../fresh.svg', '../../privacy.html']);   // not course content
  addEventListener('click', e => {
    if (!mine() || !e.target || !e.target.closest) return;
    const a = e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href') || '';
    if (/^#a-level(\/|$)/.test(h) || a.matches('[data-tool="igcse"]') || a.closest('.tabs')) return;   // the course tabs still work
    if (PASS.has(h)) return;
    const to = LAND[h] || (BIZ && BIZ[h]);
    if (to) { e.preventDefault(); e.stopPropagation(); location.hash = to.slice(1); return; }
    e.preventDefault(); e.stopPropagation(); tip();
  }, true);
  // one place lit in the site's menus: A Level while it is open. The site lights its own again when the student goes back to it.
  const mark = () => {
    const on = mine(); barOut(); chromeHrefs();
    for (const a of document.querySelectorAll('a[href="#a-level"]')) { on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); a.classList.toggle('is-on', on); a.classList.toggle('on', on); const n = on && a.parentElement; if (n && n.scrollWidth > n.clientWidth + 4 && n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }
    if (on) for (const a of document.querySelectorAll('header a:not([href="#a-level"]), nav a:not([href="#a-level"])')) { if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current'); a.classList.remove('is-on', 'on'); }
  };
  // a bar the site hides on its start screen stays out while A Level is open; the site hides it again itself
  const barOut = () => { const el = SHOW && document.querySelector(SHOW); if (el && el.hidden && mine()) el.hidden = false; return el; };
  if (SHOW) ready(() => { const el = barOut(); if (el) new MutationObserver(barOut).observe(el, { attributes: true, attributeFilter: ['hidden'] }); });
  if (BIZ) ready(() => {
    let t = 0;   // again whenever the site redraws its header, phone bar or Menu (debounced; a settled pass makes no edits)
    const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(chromeHrefs, 30); });
    for (const el of document.querySelectorAll('header, nav.bnav, nav.fresh-subject-bar, [data-explore]')) mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  });
  turn(); ready(mark); addEventListener('load', () => setTimeout(mark, 300));
})();
