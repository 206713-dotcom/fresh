/* Fresh figures: puts each subject's diagrams and simulations into its lessons (figs/kit.js draws them; the list is places.js,
   written by figs/build.mjs). A site needs one line, <script src="…/figs/place.js?v=1" data-subject="history" defer></script>.
   It watches for the lesson being drawn, so the site's own code does not change. Nothing else loads until a lesson has a figure.
   On a phone it also loads zoom.js, which fits the site's own wide drawings to the screen. words.js and ../fresh-notes.css mark
   the key words in lesson notes. */
(() => {
  'use strict';
  const me = document.currentScript, base = new URL('.', me.src), V = '2', subject = me.dataset.subject;
  let list = null, live = new Map(), kit = null, wait = 0;
  const js = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL(f + '?v=' + V, base).href; s.dataset.subject = subject; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.appendChild(s); });
  const plain = s => s.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
  const here = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
  const shown = e => e.getClientRects().length > 0;

  // where a figure goes: after everything under its heading, before the next heading
  function spot(head) {
    const level = +head.tagName[1]; let at = head;
    while (at.parentElement && !at.nextElementSibling && at.parentElement !== document.body && at.parentElement.tagName !== 'SECTION' && at.parentElement.tagName !== 'ARTICLE') at = at.parentElement;   // a heading alone in its own box
    while (at.nextElementSibling) {
      const n = at.nextElementSibling;
      if (/^H[1-6]$/.test(n.tagName) && +n.tagName[1] <= level) break;
      if (/^(NAV|FOOTER)$/.test(n.tagName) || /^\s*(quick question|check yourself)/i.test(n.textContent) || [...n.querySelectorAll('h1,h2,h3,h4,h5')].some(h => +h.tagName[1] <= level)) break;
      at = n;
    }
    return at;
  }
  function find([, heading, o]) {
    if (o && o.sel) return [...document.querySelectorAll(o.sel)].find(shown) || null;
    const want = plain(heading), hs = [...document.querySelectorAll('h1,h2,h3,h4,h5')].filter(h => shown(h) && plain(h.textContent).includes(want));
    return hs.length ? spot(hs[0]) : null;
  }
  function scan() {
    wait = 0;
    for (const [id, x] of live) if (!x.host.isConnected || !x.ok()) { x.stop(); x.host.remove(); live.delete(id); }
    const h = here(), under = a => h === a || h.startsWith(a + '/');
    for (const [id, title, , at] of list) {
      if (live.has(id)) continue;
      const p = at.find(a => under(a[0])); if (!p) continue;
      if (!kit) { kit = js('kit.js').then(scan, () => { kit = null; }); return; }
      if (!window.FreshFig) return;
      const after = find(p); if (!after) continue;
      const host = document.createElement('div');
      host.className = 'fresh-fig'; host.dataset.fig = id; host.setAttribute('role', 'region'); host.setAttribute('aria-label', title);
      host.style.cssText = 'display:block;margin:20px 0;max-width:1160px;min-height:320px;clear:both;grid-column:1/-1;column-span:all;text-align:left';
      after.after(host);
      live.set(id, { host, ok: () => at.some(a => { const g = here(); return g === a[0] || g.startsWith(a[0] + '/'); }), stop: window.FreshFig.put(host, subject) });
    }
  }
  const soon = () => { if (!wait) wait = setTimeout(scan, 120); };
  if (matchMedia('(max-width: 700px)').matches) js('zoom.js').catch(() => { });
  const look = document.createElement('link'); look.rel = 'stylesheet'; look.href = new URL('../fresh-notes.css?v=' + V, base).href; document.head.appendChild(look);
  if (['english', 'sat', 'python', 'dtg', 'literature', 'ielts', 'mandarin', 'sociology', 'music'].includes(subject)) js('words.js').catch(() => { });
  js('places.js').then(() => {
    list = (window.FRESH_FIGS || {})[subject] || []; if (!list.length) return;
    new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
    addEventListener('hashchange', soon); scan();
  }, () => { });
})();
