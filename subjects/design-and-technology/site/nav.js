/* Getting around Blueprint and Graphics. Both sites load this file.
   DTNav.menu(extra): the Menu on phones (and under Search on wide screens): every place in the rail, in the rail's own groups, then
   the lists in `extra` ([heading, [[address, words], …]]). DTNav.tabs(page, label, list, current): the pages of one section, as tabs,
   and as one list to pick from on phones. */
(function () {
  'use strict';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function link(href, words, icon, on) { return '<a href="' + esc(href) + '"' + (on ? ' class="is-on" aria-current="page"' : '') + '>' + (icon || '') + '<span>' + esc(words) + '</span></a>'; }
  function menu(extra) {
    var groups = [], cur = null;
    document.querySelectorAll('#rail .rail-nav > *').forEach(function (x) {
      if (x.tagName === 'P') groups.push(cur = [x.textContent, []]);
      else if (x.tagName === 'A' && cur) cur[1].push(link(x.getAttribute('href'), x.textContent, x.querySelector('svg').outerHTML, x.classList.contains('is-on')));
    });
    (extra || []).forEach(function (g) { groups.push([g[0], g[1].map(function (l) { return link(l[0], l[1]); })]); });
    return '<nav class="menu-list" aria-label="Menu">' + groups.map(function (g) { return '<div><h2>' + esc(g[0]) + '</h2>' + g[1].join('') + '</div>'; }).join('') + '</nav>';
  }
  function tabs(page, label, list, current) {
    if (!page || page.querySelector(':scope > .sec-tabs')) return;
    var nav = document.createElement('nav'); nav.className = 'sec-tabs'; nav.setAttribute('aria-label', label);
    nav.innerHTML = list.map(function (t) { return '<a href="' + esc(t[1]) + '"' + (t[0] === current ? ' class="is-on" aria-current="page"' : '') + '>' + esc(t[2]) + '</a>'; }).join('') +
      '<select aria-label="' + esc(label) + ': choose a page">' + list.map(function (t) { return '<option value="' + esc(t[1]) + '"' + (t[0] === current ? ' selected' : '') + '>' + esc(t[2]) + '</option>'; }).join('') + '</select>';
    nav.querySelector('select').addEventListener('change', function (e) { location.hash = e.target.value; });
    page.prepend(nav);
  }
  window.DTNav = { menu: menu, tabs: tabs };
})();
