/* Fresh A Level, inside a subject's own site. One line in the site's head puts the course there:
     <script src="../a-level/embed.js?v=4" data-subject="biology"></script>      (before the site's own scripts)
   data-look: a page of the site whose type to copy, where the first <main> does not have it.
   and the site's menu links to #a-level. Addresses: #a-level (the topics), #a-level/4.1 (a lesson), #a-level/cards, #a-level/test.
   Nothing else is loaded until one of them opens. The page then stands where the site's own page was, under the site's own bar:
   its fonts, colours and light or dark screen are read from the site, so it follows them when they change. It lives in a shadow
   root, so the site's CSS and this page's CSS cannot disturb each other.
   Its pages open with the site's own drawings: AL_ART in js/subjects.js says how each site hands one over, and `art` there says which.
   data-after: where to stand, for a site that draws its own <main> anew on every page. data-hide: what else of the site to put away while A Level is open. data-show: a bar the site keeps hidden on its start screen. */
(() => {
  'use strict';
  const V = 10, me = document.currentScript, base = new URL('.', me.src).href, id = me.dataset.subject, root = document.documentElement;
  const HIDE = ['main:not(.al-host)', me.dataset.hide].filter(Boolean).join(','), SHOW = me.dataset.show || '';
  const mine = () => /^#a-level(\/|$)/.test(location.hash);
  let host = null, engine = null, title = '';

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
    shade.innerHTML = `<link rel="stylesheet" href="${new URL('../nav.css', base)}?v=1"><link rel="stylesheet" href="${base}al.css?v=${V}"><main><p class="al-wait">Loading…</p></main>`;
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
    if (!on) { if (was) { root.classList.remove('al-on'); if (title) document.title = title; if (window.FreshNav) FreshNav.page(); } return; }
    if (!was) { ready(() => { title = document.title; }); ready(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))); }   // closes the menu it was opened from
    root.classList.add('al-on');
    ready(() => { (engine = engine || start()).then(go => go(returning), () => { engine = null; host.shadowRoot.querySelector('main').innerHTML = '<p class="al-wait">The A Level lessons did not load. Check your connection, then open them again.</p>'; host.remove(); }); });
  }
  // before the site's own listener, so that it leaves these addresses alone
  addEventListener('hashchange', e => { turn(mine() && window.FreshNav && FreshNav.went()); if (mine()) e.stopImmediatePropagation(); mark(); }, true);
  // one place lit in the site's menus: A Level while it is open. The site lights its own again when the student goes back to it.
  const mark = () => {
    const on = mine(); barOut();
    for (const a of document.querySelectorAll('a[href="#a-level"]')) { on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); a.classList.toggle('is-on', on); a.classList.toggle('on', on); const n = on && a.parentElement; if (n && n.scrollWidth > n.clientWidth + 4 && n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }
    if (on) for (const a of document.querySelectorAll('header a:not([href="#a-level"]), nav a:not([href="#a-level"])')) { if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current'); a.classList.remove('is-on', 'on'); }
  };
  // a bar the site hides on its start screen stays out while A Level is open; the site hides it again itself
  const barOut = () => { const el = SHOW && document.querySelector(SHOW); if (el && el.hidden && mine()) el.hidden = false; return el; };
  if (SHOW) ready(() => { const el = barOut(); if (el) new MutationObserver(barOut).observe(el, { attributes: true, attributeFilter: ['hidden'] }); });
  turn(); ready(mark); addEventListener('load', () => setTimeout(mark, 300));
})();
