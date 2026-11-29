/* EcBiz Business — native learn-site "Spaced flashcards" tool module.
 * Thin wrapper around the site's own spaced-repetition player in subjects/fresh-cards.js:
 * this is the very same FreshCards.mount(...) call that app.js vCards() uses, so the
 * Again / Hard / Good / Easy ratings, deck filters, progress gallery, mastered
 * counts and the biz.cards localStorage key are unchanged. No other study page
 * is opened. Cards/decks are the same ones vCards() builds: read from window.BIZ
 * when the learn site is up, or rebuilt from lessons.json + glossary.json through
 * LearnData.load when this module runs on its own. Plain ES5, no dependencies. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var STORE_KEY = 'biz.cards';
  var KICKER = 'Cambridge IGCSE Business Studies';
  var CRUMBS = '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>Flashcards</span></nav>';
  var SUBJECT = 'Business';

  /* Same old-to-new syllabus mapping app.js uses to attach glossary terms to lessons. */
  var OLD = { '1.1': ['1.1', '1.2'], '1.2': ['1.3'], '1.3': ['1.4'], '1.4': ['1.5'], '2.1': ['2.3'], '2.2': ['2.2'], '2.3': ['2.4'], '2.4': ['2.1'], '3.1': ['3.1'], '3.2': ['3.2'], '3.3': ['3.3'], '3.4': ['3.4'], '4.1': ['4.1'], '4.2': [], '4.3': ['4.2'], '4.4': ['4.3', '4.4'], '5.1': ['5.1'], '5.2': ['5.2'], '5.3': ['5.3'], '5.4': ['5.4', '5.5'], '6.1': ['6.1'], '6.2': ['6.3'], '6.3': ['6.2'], '6.4': ['6.2'] };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function load(name) {
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      return Promise.reject(new Error('Site data is not available.'));
    }
    try { return window.LearnData.load(name); } catch (e) { return Promise.reject(e); }
  }

  /* params is part of the LearnTools contract: a URLSearchParams-like object or
   * a plain map. A deck= (or section=) hint becomes FreshCards' startDeck. */
  function param(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') {
      try { var v = params.get(key); return v == null ? '' : String(v); } catch (e) { }
    }
    return params[key] == null ? '' : String(params[key]);
  }

  /* The native vCards() awards one point when a brand-new card is recalled. */
  function onRecall(c, before) {
    if (before !== 'new' || !window.FreshPoints || typeof window.FreshPoints.earn !== 'function') return;
    try {
      var p = window.FreshPoints.earn(SUBJECT, 1, 'Flashcard recalled', 'biz-card:' + c.id);
      if (p && typeof p.catch === 'function') p.catch(function () { });
    } catch (e) { /* points are optional */ }
  }

  function dispose(host) {
    var prev = host.__freshcardsCleanup;
    if (typeof prev === 'function') { try { prev(); } catch (e) { } }
    host.__freshcardsCleanup = null;
  }

  /* ---------- the exact card and deck lists vCards() passes to FreshCards ---------- */

  function fromBiz() {
    var BIZ = window.BIZ;
    if (!BIZ || !Array.isArray(BIZ.LESSONS) || !Array.isArray(BIZ.SECS)) return null;
    var seen = Object.create(null), cards = [];
    BIZ.LESSONS.forEach(function (L) {
      if (!L || !Array.isArray(L.cards)) return;
      var n = (L.sec && L.sec.n != null) ? L.sec.n : '';
      L.cards.forEach(function (g) {
        if (!g) return;
        var id = 'g' + g.id;
        if (seen[id]) return;
        seen[id] = 1;
        cards.push({
          id: id,
          front: g.term,
          back: g.definition,
          deck: 's' + n,
          where: 'Section ' + n + ' · ' + L.num + ' ' + L.title,
          link: '#' + L.id
        });
      });
    });
    var decks = BIZ.SECS.map(function (T, i) {
      return {
        key: 's' + T.n,
        label: T.title,
        short: 'Section ' + T.n,
        hue: 'var(--ch' + (T.i == null ? i : T.i) + ')'
      };
    });
    return { cards: cards, decks: decks };
  }

  /* Standalone rebuild of the same lists from the source JSON, using the same
   * term matching as app.js build() ([[term]] links and syllabusRef prefix). */
  function rebuild(lessons, glossary) {
    var terms = Array.isArray(glossary) ? glossary : [];
    var byTerm = Object.create(null), seen = Object.create(null), cards = [], decks = [];
    terms.forEach(function (g) {
      if (!g) return;
      var k = String(g.term == null ? '' : g.term).toLowerCase();
      byTerm[k] = g;
      byTerm[k.replace(/\s*\(.*\)$/, '')] = g;
    });
    function findTerm(t) {
      var k = String(t == null ? '' : t).toLowerCase();
      return byTerm[k] || byTerm[k.replace(/s$/, '')] || byTerm[k.replace(/ies$/, 'y')] || byTerm[k + 's'] || null;
    }
    var sections = Array.isArray(lessons) ? lessons : Object.keys(lessons || {}).map(function (k) { return lessons[k]; });
    sections.forEach(function (s, i) {
      if (!s) return;
      var n = String(s.code == null ? '' : s.code);
      decks.push({
        key: 's' + n,
        label: s.title == null ? '' : String(s.title),
        short: 'Section ' + n,
        hue: 'var(--ch' + i + ')'
      });
      (Array.isArray(s.lessons) ? s.lessons : []).forEach(function (l) {
        if (!l) return;
        var old = OLD[l.id] || [], picked = [];
        terms.forEach(function (g) {
          if (!g) return;
          var ref = String(g.syllabusRef == null ? '' : g.syllabusRef).split(' ')[0];
          if (old.indexOf(ref) !== -1 && picked.indexOf(g) === -1) picked.push(g);
        });
        (Array.isArray(l.concepts) ? l.concepts : []).forEach(function (c) {
          var text = String(c && c.text == null ? '' : c.text);
          var re = /\[\[(.+?)\]\]/g, m;
          while ((m = re.exec(text)) !== null) {
            var g = findTerm(m[1]);
            if (g && picked.indexOf(g) === -1) picked.push(g);
          }
        });
        picked.forEach(function (g) {
          var id = 'g' + g.id;
          if (seen[id]) return;
          seen[id] = 1;
          var num = String(l.id == null ? '' : l.id);
          cards.push({
            id: id,
            front: g.term,
            back: g.definition,
            deck: 's' + n,
            where: 'Section ' + n + ' · ' + num + ' ' + String(l.title == null ? '' : l.title),
            link: '#l' + num.replace('.', '-')
          });
        });
      });
    });
    return { cards: cards, decks: decks };
  }

  function mount(host, data, params) {
    var deck = param(params, 'deck') || param(params, 'startDeck');
    if (!deck) {
      var sec = param(params, 'section');
      if (sec) deck = 's' + sec;
    }
    var valid = ['all', 'due', 'new', 'learning'];
    data.decks.forEach(function (d) { valid.push(d.key); });
    if (valid.indexOf(deck) === -1) deck = 'all';
    var cleanup = window.FreshCards.mount(host, {
      storeKey: STORE_KEY,
      kicker: KICKER,
      crumbs: CRUMBS,
      cards: data.cards,
      decks: data.decks,
      startDeck: deck,
      onRecall: onRecall
    });
    host.__freshcardsCleanup = typeof cleanup === 'function' ? cleanup : null;
  }

  function showError(host, message, params) {
    host.innerHTML = '<div class="page">' +
      '<header class="page-head"><p class="kicker">' + esc(KICKER) + '</p><h1>Flashcards</h1></header>' +
      '<section class="panel def-wait"><p>' + esc(message) + '</p><div class="hm-row">' +
        '<button type="button" class="chip" data-fc-retry>Try again</button>' +
        '<a class="chip" href="#business">Back to Business</a>' +
      '</div></section></div>';
    var btn = host.querySelector('[data-fc-retry]');
    if (btn) btn.addEventListener('click', function () { render(host, params); });
  }

  function render(host, params) {
    if (!host) return;
    dispose(host);
    var ticket = (host.__freshcardsTicket || 0) + 1;
    host.__freshcardsTicket = ticket;

    if (!window.FreshCards || typeof window.FreshCards.mount !== 'function') {
      showError(host, 'The flashcard player is not available in this site. Reload the page and try again.', params);
      return;
    }
    var data = null;
    try { data = fromBiz(); } catch (e) { data = null; }
    if (data && data.cards.length) { mount(host, data, params); return; }

    host.innerHTML = '<div class="page">' +
      '<header class="page-head"><p class="kicker">' + esc(KICKER) + '</p><h1>Flashcards</h1></header>' +
      '<p class="def-wait">Loading your cards…</p></div>';
    var message = 'The flashcard data did not load. Check your connection and try again.';
    Promise.all([load('lessons'), load('glossary')]).then(function (parts) {
      if (host.__freshcardsTicket !== ticket) return;
      var built = null;
      try { built = rebuild(parts[0], parts[1]); } catch (e) { built = null; }
      if (!built || !built.cards.length) { showError(host, message, params); return; }
      mount(host, built, params);
    }).catch(function () {
      if (host.__freshcardsTicket !== ticket) return;
      showError(host, message, params);
    });
  }

  window.LearnTools['flashcards'] = { title: 'Spaced flashcards', render: render };
})();
