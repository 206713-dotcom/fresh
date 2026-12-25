/* Fresh: the old Economics and Business workspaces now live inside the new study sites.
   Loaded first in each workspace page. Opened on its own, the page sends the reader to the matching place in
   the new site. Opened inside the new site (an iframe from the same origin), it hides its own header, footer
   and points button, opens links to other pages in the whole window, and reports where it is so the new
   site's address stays in step. Usage: <script src="fresh-embed.js" data-site="economics|business|games|biology|dt"></script>
   With data-site="dt" (the old RM Revise page, design-and-technology/legacy.html) the page always goes to Blueprint, framed or not. */
(function () {
  'use strict';
  var me = document.currentScript, site = me && me.getAttribute('data-site');
  var base = new URL('./', me.src);   // the subjects/ folder
  var framed = false;
  try { framed = window.top !== window && window.parent.location.origin === location.origin; } catch (e) { framed = false; }

  function target() {
    if (site === 'dt') {
      // RM Revise (design-and-technology/legacy.html) → Blueprint: its pages live on as lessons, practice and workshop tools
      var d = decodeURIComponent(location.hash.slice(1));
      if (/^(sync|card|class)=/.test(d)) return new URL('design-and-technology/index.html#' + d, base).href;
      var dmap = { '': 'start', home: 'start', path: 'learn', topics: 'learn', joining: 'lab/joints', quiz: 'practise/mcq', written: 'practise/written' };
      var me = ['progress', 'syllabus', 'challenge', 'leaderboard', 'shop', 'profile', 'admin', 'privacy'];
      var tools = ['sketch', 'projection', 'design', 'drawing', 'materials', 'heat', 'tools', 'processes', 'joints', 'components', 'finishes', 'cadcam', 'safety', 'mechanisms', 'structures', 'electronics', 'success', 'exam', 'cheats'];
      var dto = Object.prototype.hasOwnProperty.call(dmap, d) ? dmap[d] : me.indexOf(d) >= 0 ? 'me/' + d : tools.indexOf(d) >= 0 ? 'lab/' + (d === 'drawing' ? 'sketch' : d) : 'start';
      return new URL('design-and-technology/index.html#' + dto, base).href;
    }
    if (site === 'games') return new URL('economics/index.html#tool/games', base).href;
    if (site === 'biology') {
      var b = decodeURIComponent(location.hash.slice(1)), lm = /^\/(?:learn|lesson)\/([\w-]+)/.exec(b), tm = /^\/topics\/(t\d+)/.exec(b);
      var bmap = { '': 'start', '/': 'start', '/topics': 'biology', '/practice': 'practice', '/flashcards': 'flashcards', '/glossary': 'terms' };
      var bto = lm ? lm[1] : tm ? tm[1] : Object.prototype.hasOwnProperty.call(bmap, b) ? bmap[b] : /^\//.test(b) ? 'tool/' + b : 'biology';
      return new URL('biology/index.html#' + bto, base).href;
    }
    if (site === 'economics') {
      var h = decodeURIComponent(location.hash.slice(1));
      var lesson = /^lesson\/(\d+)/.exec(h);
      var to = !h || h === 'home' || h === 'main' ? 'start' : lesson ? 'l' + lesson[1] : h === 'library' ? 'economics' : /^practice/.test(h) ? 'practice' : h === 'glossary' ? 'terms' : 'tool/' + h;
      return new URL('economics/index.html#' + to, base).href;
    }
    var p = new URLSearchParams(location.search), open = p.get('open') || p.get('tab') || '';
    var map = { '': 'start', overview: 'start', practice: 'practice', paper1: 'practice', paper2: 'practice/p2', lessons: 'business', videos: 'films', glossary: 'terms', 'boss-battle': 'tool/boss' };
    var l = p.get('lesson');
    var dest;
    if (p.has('open')) {
      // unchanged: the new site's vTool() still understands ?open=..., including ?open=checklist&section=n
      dest = open === 'lessons' && l ? 'l' + l.replace('.', '-') : Object.prototype.hasOwnProperty.call(map, open) ? map[open] : 'tool/' + location.search.slice(1);
    } else if (p.has('tab')) {
      // old tab links: checklist is the one that carried a section (see app.js vTool / tools.js PAGES.checklist)
      var sec = p.get('section');
      dest = open === 'checklist' ? 'tool/checklist' + (sec ? '/' + encodeURIComponent(sec) : '')
        : open === 'lessons' && l ? 'l' + l.replace('.', '-')
        : Object.prototype.hasOwnProperty.call(map, open) ? map[open] : 'start';
    } else if (p.has('view')) {
      dest = p.get('view') === 'practice' ? 'practice' : 'start';
    } else if (location.hash) {
      // bare hashes from old bookmarks -> the live routes in learn/site/app.js and chrome.js ROUTES
      var hmap = {
        checklist: 'tool/checklist', practice: 'practice', mocks: 'tool/mocks', films: 'films', progress: 'tool/progress',
        sections: 'business', lessons: 'business', glossary: 'terms', terms: 'terms', videos: 'films', flashcards: 'flashcards',
        quiz: 'quiz', tools: 'tools', models: 'models', record: 'record', review: 'tool/review', marker: 'tool/marker',
        papers: 'tool/papers', pastpapers: 'pastpapers', boss: 'tool/boss', 'boss-battle': 'tool/boss', focus: 'tool/focus', themes: 'tool/themes',
        achievements: 'tool/achievements', drill: 'tool/drill', compare: 'tool/compare', sheets: 'tool/sheets',
        home: 'start', main: 'start', overview: 'start', shop: 'tool/themes', mistakes: 'tool/review'
      };
      var h = decodeURIComponent(location.hash.slice(1)), hc = /^checklist\/(\d+)$/.exec(h);
      dest = hc ? 'tool/checklist/' + hc[1] : Object.prototype.hasOwnProperty.call(hmap, h) ? hmap[h] : 'start';
    } else {
      dest = 'start';
    }
    return new URL('business/learn/index.html#' + dest, base).href;
  }

  // the old Design & Technology app is never shown, framed or not: it always opens the new site instead
  if (!framed || site === 'dt') { (site === 'dt' && framed ? window.top.location : location).replace(target()); return; }

  document.documentElement.classList.add('fresh-embed');
  var css = document.createElement('style');
  css.textContent = [
    'html.fresh-embed .fresh-subject-bar, html.fresh-embed header.site-header, html.fresh-embed header.economics-nav,',
    'html.fresh-embed body > footer, html.fresh-embed .gisp-floating, html.fresh-embed .business-skip-link, html.fresh-embed body > a.skip,',
    'html.fresh-embed main.biology-host > a.back, html.fresh-embed main.biology-host > p { display: none !important; }',
    'html.fresh-embed body { padding-top: 0 !important; }',
    'html.fresh-embed main#main { margin-top: 0 !important; }'
  ].join('\n');
  document.head.appendChild(css);

  // a link to another page (another subject, the Fresh homepage) opens in the whole window
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || e.defaultPrevented) return;
    var u = new URL(a.getAttribute('href'), location.href);
    if (u.origin === location.origin && u.pathname === location.pathname) return;
    if (/^(mailto|tel|blob|data|javascript):/.test(u.protocol)) return;
    a.target = '_top';
  }, true);

  // keep the new site's address in step with where the reader is
  var last = '';
  function report() { if (location.href === last) return; last = location.href; try { window.parent.postMessage({ type: 'fresh-embed-nav', site: site, search: location.search, hash: location.hash }, location.origin); } catch (e) { } }
  setInterval(report, 600); addEventListener('hashchange', report); addEventListener('popstate', report);
})();
