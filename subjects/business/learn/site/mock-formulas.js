/* EcBiz Business — "Study formulas": the revision tab inside Mock exams.
 *
 * The list is the official Cambridge 0264 "Formulas and ratios" set from
 * site/formulas.js (window.BizFormulas, 17 entries with their units), plus every
 * formula the glossary and the one-page sheets carry that the official list does
 * not: Added value, Capital employed, Productivity, Contribution per unit, Cost
 * of sales, Net cash flow, Closing balance, Total assets, Total liabilities,
 * Cost-plus price and the accounting equation. Nothing here is typed in by hand:
 * each item comes from one of those three shipped files, and where the official
 * list already has the formula its wording and unit win.
 *
 * Public API (window.BizMockFormulas):
 *   build()      – promise of the merged list (cached after the first call)
 *   list()       – the merged list, or [] before build() settles
 *   count()      – how many formulas the tab shows
 *   mount(host, opts) – render the tab into host; opts.onCount(n) fires when the
 *                       extras have loaded. Returns a cleanup function.
 */
(function () {
  'use strict';

  var DATA = '../data/';
  /* The official groups map onto the syllabus units so the tab groups by unit,
     like the rest of the Business site. */
  var UNIT_OF_GROUP = {
    marketing: 'Unit 3: Marketing',
    production: 'Unit 4: Operations management',
    finance: 'Unit 5: Financial information and decisions',
    liquidity: 'Unit 5: Financial information and decisions'
  };
  var GROUP_UNIT_NO = { marketing: 3, production: 4, finance: 5, liquidity: 5 };

  var MAGNIFIER = '<svg class="bf-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  var cache = null;      // the built list
  var building = null;   // the in-flight promise

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function clean(value) {
    return String(value == null ? '' : value).replace(/\*\*/g, '').replace(/^\s+|\s+$/g, '');
  }
  /* The key two spellings of one formula share: "Total Costs" and "total cost"
     are the same concept, "Total liabilities" and "Total assets" are not. */
  function key(name) {
    return String(name == null ? '' : name).toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\bformula\b/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/ +/g, ' ')
      .replace(/^ | $/g, '')
      .replace(/s$/, '');
  }
  function unitNo(unit) {
    var m = /Unit\s*(\d+)/i.exec(String(unit || ''));
    return m ? Number(m[1]) : 99;
  }
  /* examAdvice that only repeats the formula adds nothing under the formula */
  function tip(value) {
    var text = clean(value);
    return /^formula:/i.test(text) ? '' : text;
  }
  function fetchJSON(file) {
    return fetch(DATA + file, { cache: 'force-cache' }).then(function (r) {
      if (!r.ok) throw new Error(file + ' ' + r.status);
      return r.json();
    });
  }

  /* The stacked-fraction markup of site/formulas.js, so a card here looks and
     behaves exactly like a card on the Formulas page. */
  function mathHtml(f) {
    var result = '<span class="bf-eq">=</span><span class="bf-result">' + esc(f.unit) + '</span>';
    if (f.num && f.den) {
      var tail = f.tail ? '<span class="bf-tail">' + esc(f.tail) + '</span>' : '';
      return '<div class="bf-math"><span class="bf-lhs">' + esc(f.lhs) + '</span>' +
        '<span class="bf-frac"><span class="bf-num">' + esc(f.num) + '</span><span class="bf-den">' + esc(f.den) + '</span></span>' +
        tail + result + '</div>';
    }
    return '<div class="bf-math"><span class="bf-lhs">' + esc(f.lhs) + '</span>' +
      '<span class="bf-inline">' + esc(f.inline) + '</span>' + result + '</div>';
  }
  /* A glossary or sheet formula is a finished sentence ("Total Assets = ..."), so
     it is shown whole in the same monospace slot. */
  function plainMathHtml(expr) {
    return '<div class="bf-math"><span class="bf-inline">' + esc(expr) + '</span></div>';
  }

  function officialItems() {
    var F = (window.BizFormulas && window.BizFormulas.FORMULAS) || [];
    return F.map(function (f) {
      return {
        key: f.id,
        name: f.name,
        unitLabel: f.unit,
        unit: UNIT_OF_GROUP[f.group] || '',
        unitNo: GROUP_UNIT_NO[f.group] || 99,
        seq: f.n,
        math: f,
        expr: f.expr,
        note: f.note || '',
        example: '',
        tip: ''
      };
    });
  }
  function sheetEntries(sheets) {
    var out = [];
    (sheets || []).forEach(function (sheet) {
      (sheet.blocks || []).forEach(function (block) {
        (block.visuals || []).forEach(function (visual) {
          if (!visual) return;
          var unit = 'Unit ' + sheet.code + ': ' + sheet.title;
          if (visual.kind === 'formula' && visual.tokens && visual.tokens.length) {
            out.push({
              label: String(visual.title || '').replace(/\s*formula\s*$/i, ''),
              expr: visual.tokens.map(function (t) { return t.kind === 'operator' ? String(t.value || '') : String(t.label || ''); }).join(' '),
              note: clean(visual.note),
              unit: unit, unitNo: Number(sheet.code) || 99
            });
          } else if (visual.kind === 'metrics' && visual.items) {
            visual.items.forEach(function (m) {
              if (!m || !m.label || !m.formula) return;
              out.push({ label: m.label, expr: m.formula, note: clean(m.note), unit: unit, unitNo: Number(sheet.code) || 99 });
            });
          }
        });
      });
    });
    return out;
  }
  function merge(glossary, sheets) {
    var items = officialItems(), index = {};
    /* Index each official formula under its name and under its id, so a sheet
       label ("ROCE", "Acid test") finds the entry it belongs to. */
    items.forEach(function (item) {
      index[key(item.name)] = item;
      index[key(String(item.key).replace(/-/g, ' '))] = item;
    });
    /* Two more spellings that mean the same calculation. */
    var ALIAS = { 'added value': 'adding value', 'contribution': 'contribution per unit', 'acid test': 'acid test ratio' };
    function add(item) {
      if (!item.key || index[item.key]) return false;
      index[item.key] = item;
      items.push(item);
      return true;
    }

    /* the glossary: worked examples and exam advice for the official formulas,
       and the formulas the official list leaves out */
    (Array.isArray(glossary) ? glossary : []).forEach(function (term) {
      if (!term || !term.formula) return;
      var k = ALIAS[key(term.term)] || key(term.term);
      var hit = index[k];
      if (hit) {
        hit.example = clean(term.exampleContext);
        hit.tip = tip(term.examAdvice);
        return;
      }
      add({
        key: k, name: term.term, unitLabel: '', unit: term.unit || '',
        unitNo: unitNo(term.unit), seq: 200 + items.length,
        math: null, expr: term.formula, note: '',
        example: clean(term.exampleContext), tip: tip(term.examAdvice)
      });
    });

    /* the one-page sheets: only what neither of the other two has. "Choose by"
       in block 3.4 is a pricing decision rule, not a calculation. */
    sheetEntries(sheets).forEach(function (entry) {
      var k = ALIAS[key(entry.label)] || key(entry.label);
      if (k === 'choose by') return;
      add({
        key: k, name: entry.label, unitLabel: '', unit: entry.unit,
        unitNo: entry.unitNo, seq: 300 + items.length,
        math: null, expr: entry.expr, note: entry.note,
        example: '', tip: ''
      });
    });

    items.sort(function (a, b) {
      if (a.unitNo !== b.unitNo) return a.unitNo - b.unitNo;
      if (a.seq !== b.seq) return a.seq - b.seq;
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
    items.forEach(function (item) {
      item.haystack = [item.name, item.expr, item.unit, item.note, item.example, item.tip].join(' ').toLowerCase();
    });
    return items;
  }

  function build() {
    if (cache) return Promise.resolve(cache);
    if (building) return building;
    /* One missing file must not empty the tab: the official list still shows. */
    building = Promise.all([
      fetchJSON('glossary.json').catch(function () { return []; }),
      fetchJSON('one-page-sheets.json').catch(function () { return []; })
    ]).then(function (res) {
      cache = merge(res[0], res[1]);
      building = null;
      return cache;
    });
    return building;
  }

  function cardHtml(item, n) {
    var html = '<article class="bf-card panel" data-mf-card data-key="' + esc(item.key) + '" data-search="' + esc(item.haystack) + '">' +
      '<header class="bf-card-head"><span class="bf-n">' + n + '</span>' +
      '<h3 class="bf-name">' + esc(item.name) + '</h3>' +
      (item.unitLabel ? '<span class="bf-unit">' + esc(item.unitLabel) + '</span>' : '') +
      '</header>' +
      (item.math ? mathHtml(item.math) : plainMathHtml(item.expr));
    if (item.example) html += '<p class="mf-example"><b>Worked example</b>' + esc(item.example) + '</p>';
    if (item.tip) html += '<p class="bf-note">' + esc(item.tip) + '</p>';
    else if (item.note) html += '<p class="bf-note">' + esc(item.note) + '</p>';
    html += '<button type="button" class="mf-reveal" data-mf-reveal>Show formula</button></article>';
    return html;
  }
  function groupsHtml(items) {
    var html = '', unit = null, open = false, n = 0;
    items.forEach(function (item) {
      if (item.unit !== unit) {
        if (open) html += '</div></section>';
        var count = items.filter(function (x) { return x.unit === item.unit; }).length;
        html += '<section class="bf-group" data-mf-group data-unit="' + item.unitNo + '">' +
          '<h2 class="bf-group-head">' + esc(item.unit) + '<span class="bf-group-n">' + count + '</span></h2>' +
          '<div class="bf-grid">';
        unit = item.unit;
        open = true;
      }
      n += 1;
      html += cardHtml(item, n);
    });
    if (open) html += '</div></section>';
    return html;
  }
  function shellHtml() {
    return '<div class="bf mf" data-mf>' +
      '<div class="bf-bar panel">' +
        '<label class="bf-search">' + MAGNIFIER +
          '<input type="search" data-mf-q autocomplete="off" placeholder="Search formulas (break-even, ROCE, margin of safety)" aria-label="Search formulas">' +
        '</label>' +
        '<button type="button" class="chip mf-test-btn" data-mf-test aria-pressed="false">Hide the formulas</button>' +
        '<p class="bf-count" data-mf-count role="status"></p>' +
      '</div>' +
      '<div class="bf-groups" data-mf-body><p class="bf-empty">Loading formulas…</p></div>' +
      '<p class="bf-empty" data-mf-empty hidden></p>' +
      '<p class="mf-note">The official Cambridge 0264 “Formulas and ratios” list, plus the calculations the glossary and one-page sheets add. Hide the formulas to test yourself, then tap a card to check.</p>' +
      '</div>';
  }

  function mount(host, opts) {
    if (!host) return function () { };
    opts = opts || {};
    host.innerHTML = shellHtml();
    var root = host.querySelector('[data-mf]');
    var body = root.querySelector('[data-mf-body]');
    var input = root.querySelector('[data-mf-q]');
    var countEl = root.querySelector('[data-mf-count]');
    var emptyEl = root.querySelector('[data-mf-empty]');
    var testBtn = root.querySelector('[data-mf-test]');
    var items = [];
    var test = false;

    function cards() { return body.querySelectorAll('[data-mf-card]'); }
    function groups() { return body.querySelectorAll('[data-mf-group]'); }
    function countText(shown, total, q) {
      if (!total) return '';
      return q ? shown + ' of ' + total + ' formulas' : total + ' formulas';
    }
    function apply() {
      var q = String(input ? input.value : '').trim().toLowerCase();
      var shown = 0;
      Array.prototype.forEach.call(cards(), function (card) {
        var hit = !q || (card.getAttribute('data-search') || '').indexOf(q) >= 0;
        card.hidden = !hit;
        if (hit) shown += 1;
      });
      Array.prototype.forEach.call(groups(), function (group) {
        var visible = group.querySelectorAll('[data-mf-card]:not([hidden])').length;
        group.hidden = !visible;
        var badge = group.querySelector('.bf-group-n');
        if (badge) badge.textContent = String(visible);
      });
      if (countEl) countEl.textContent = countText(shown, items.length, q);
      if (emptyEl) {
        if (q && !shown) {
          emptyEl.textContent = 'No formula matches “' + input.value.trim() + '”';
          emptyEl.hidden = false;
        } else {
          emptyEl.hidden = true;
        }
      }
    }
    function paint() {
      if (!items.length) {
        body.innerHTML = '<p class="bf-empty">The formulas did not load. Reload the page to try again.</p>';
        return;
      }
      body.innerHTML = groupsHtml(items);
      apply();
    }

    body.innerHTML = '<p class="bf-empty">Loading formulas…</p>';
    build().then(function (list) {
      if (!root.isConnected) return;
      items = list;
      paint();
      if (typeof opts.onCount === 'function') opts.onCount(list.length);
    }, function () {
      if (!root.isConnected) return;
      paint();
    });

    if (input) input.addEventListener('input', apply);
    if (testBtn) testBtn.addEventListener('click', function () {
      test = !test;
      root.classList.toggle('is-test', test);
      testBtn.setAttribute('aria-pressed', test ? 'true' : 'false');
      testBtn.textContent = test ? 'Show the formulas' : 'Hide the formulas';
      Array.prototype.forEach.call(cards(), function (card) {
        card.removeAttribute('data-shown');
        var btn = card.querySelector('[data-mf-reveal]');
        if (btn) btn.textContent = 'Show formula';
      });
    });
    root.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-mf-reveal]');
      if (!btn) return;
      var card = btn.closest('[data-mf-card]');
      if (!card) return;
      var shown = card.getAttribute('data-shown') === 'true';
      if (shown) card.removeAttribute('data-shown');
      else card.setAttribute('data-shown', 'true');
      btn.textContent = shown ? 'Show formula' : 'Hide formula';
    });

    return function cleanup() {
      if (input) input.removeEventListener('input', apply);
    };
  }

  window.BizMockFormulas = {
    build: build,
    list: function () { return cache || []; },
    count: function () { return cache ? cache.length : 0; },
    mount: mount
  };
})();
