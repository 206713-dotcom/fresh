/* Fresh: the start screen and the Menu, shared by the subject sites (look: start.css).
   In the page: <nav class="fst-menu" id="fstMenu"> with a <section> for each group, opened by any [data-fst-menu] button;
   <dialog class="fst-note" id="…"> opened by any [data-fst-open="…"].
   FreshStart.go(lesson)      the one main button: Start learning, or Carry on: {href, code, title}
   FreshStart.cards(list)     the row under the first screen: [address, picture (html), name, one line]
   FreshStart.scene({order, now, set})  the arrows under the living picture */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const menu = $('#fstMenu'); let from = null;
  function here() {
    const h = location.hash || '#start', at = h.split('/')[0];
    $$('a', menu).forEach(a => { const to = a.getAttribute('href'), on = to === h || to === at; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  function close(back) {
    if (!menu || menu.hidden) return; menu.hidden = true; $$('[data-fst-menu]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (back && from && from.isConnected) from.focus({ preventScroll: true });
  }
  function open(b) {
    from = b; here(); const r = b.getBoundingClientRect(), top = Math.min(r.bottom + 10, innerHeight * .4);
    menu.style.setProperty('--n', $$('section', menu).length); menu.style.top = top + 'px'; menu.style.maxHeight = `calc(100dvh - ${Math.round(top) + 14}px)`;
    menu.style.right = Math.max(16, document.documentElement.clientWidth - r.right) + 'px';
    menu.hidden = false; menu.scrollTop = 0; b.setAttribute('aria-expanded', 'true'); const a = $('a, button', menu); if (a) a.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fst-menu]');
    if (b && menu) { e.preventDefault(); if (menu.hidden) open(b); else close(true); return; }
    if (menu && !menu.hidden && (!e.target.closest('#fstMenu') || e.target.closest('#fstMenu a, #fstMenu [data-fst-open], #fstMenu [data-close]'))) close();
    const n = !e.ctrlKey && !e.metaKey && !e.shiftKey && e.target.closest('[data-fst-open]'); if (n) { const d = document.getElementById(n.dataset.fstOpen); if (d && d.showModal && !d.open) { e.preventDefault(); d.showModal(); } return; }
    const d = e.target.closest('dialog.fst-note'); if (d && (e.target.closest('.fst-x, a[href]') || e.target === d)) d.close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu && !menu.hidden) { e.preventDefault(); close(true); } });
  if (menu) menu.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget) && !e.relatedTarget.closest('[data-fst-menu]')) close(); });
  addEventListener('hashchange', () => { close(); $$('dialog.fst-note[open]').forEach(d => d.close()); });
  addEventListener('resize', () => close());

  window.FreshStart = {
    go(last) {
      const a = $('#fstGo'); if (!a) return; if (!a.dataset.first) a.dataset.first = a.getAttribute('href');
      a.setAttribute('href', last ? last.href : a.dataset.first);
      a.innerHTML = last ? `<span><b>Carry on</b> <i>${esc(last.code ? last.code + ' ' : '')}${esc(last.title)}</i></span>${ARROW}` : `<span>Start learning</span>${ARROW}`;
    },
    cards(list) {
      const host = $('#fstCards'); if (!host || host.childElementCount) return;
      host.innerHTML = list.map(([to, pic, name, line, attr]) => `<a class="fst-card" href="${to}"${attr ? ' ' + attr : ''}><span class="fst-cp" aria-hidden="true">${pic}</span><b>${esc(name)}</b><span>${esc(line)}</span></a>`).join('');
    },
    scene(o) {
      $$('[data-fst-step]').forEach(b => b.addEventListener('click', () => { const i = o.order.indexOf(o.now()), n = o.order.length; o.set(o.order[(i + +b.dataset.fstStep + n) % n]); }));
    }
  };
})();
