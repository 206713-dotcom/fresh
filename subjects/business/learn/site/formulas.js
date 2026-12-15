/* EcBiz Business — the Formulas and ratios reference page.
 *
 * The 17 formulas and ratios in the Cambridge IGCSE Business 0264 syllabus
 * ("Formulas and ratios", 2027–2029, pages 23–24), in syllabus order. This
 * file is dependency-free: no fetch, no localStorage, no build step. It is
 * mounted into the tools shell by tools.js and renders a searchable grid of
 * formula cards, grouped by syllabus area.
 *
 * Public API (window.BizFormulas):
 *   GROUPS   – [{ id, title }] in syllabus order.
 *   FORMULAS – the 17 formula objects (n, id, group, name, expr, unit, note,
 *              plus layout fields lhs / num / den / inline / tail).
 *   search(q) – pure filter: case-insensitive match on the formula name or the
 *               group title; an empty / whitespace query returns all 17.
 *   mount(host) – render into host, wire live search, return a cleanup
 *               function that removes the listener it added.
 */
(function () {
  'use strict';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ------------------------------------------------------------------ *
   * The data — Cambridge 0264 "Formulas and ratios", pages 23–24.
   * Do not add, remove, rename or "improve" any entry: exactly 17.
   * ------------------------------------------------------------------ */
  var GROUPS = [
    { id: 'marketing', title: 'Marketing' },
    { id: 'production', title: 'Production' },
    { id: 'finance', title: 'Business finance' },
    { id: 'liquidity', title: 'Liquidity ratios' }
  ];

  var FORMULAS = [
    {
      n: 1, id: 'market-share', group: 'marketing', name: 'Market share',
      expr: 'Market share = (sales revenue of the business / total sales revenue for the whole market) × 100 = %',
      unit: '%', note: '',
      lhs: 'Market share =', num: 'Sales revenue of the business', den: 'Total sales revenue for the whole market', tail: '× 100', inline: ''
    },
    {
      n: 2, id: 'labour-productivity', group: 'production', name: 'Labour productivity',
      expr: 'Labour productivity = output per period (units) / number of employees = units per employee',
      unit: 'units per employee', note: '',
      lhs: 'Labour productivity =', num: 'Output per period (units)', den: 'Number of employees', tail: '', inline: ''
    },
    {
      n: 3, id: 'total-variable-cost', group: 'production', name: 'Total variable cost',
      expr: 'Total variable cost = variable cost per unit × number of units = £',
      unit: '£', note: '',
      lhs: 'Total variable cost =', num: '', den: '', tail: '', inline: 'Variable cost per unit × number of units'
    },
    {
      n: 4, id: 'variable-cost-per-unit', group: 'production', name: 'Variable cost per unit',
      expr: 'Variable cost per unit = total variable cost / number of units = £',
      unit: '£', note: '',
      lhs: 'Variable cost per unit =', num: 'Total variable cost', den: 'Number of units', tail: '', inline: ''
    },
    {
      n: 5, id: 'total-cost', group: 'production', name: 'Total cost',
      expr: 'Total cost = total fixed costs + total variable costs = £',
      unit: '£', note: '',
      lhs: 'Total cost =', num: '', den: '', tail: '', inline: 'Total fixed costs + total variable costs'
    },
    {
      n: 6, id: 'average-cost', group: 'production', name: 'Average cost',
      expr: 'Average cost = total cost / number of units = £',
      unit: '£', note: '',
      lhs: 'Average cost =', num: 'Total cost', den: 'Number of units', tail: '', inline: ''
    },
    {
      n: 7, id: 'break-even-output', group: 'production', name: 'Break-even output',
      expr: 'Break-even output = fixed costs / contribution per unit = units',
      unit: 'units', note: 'Contribution per unit = selling price per unit − variable cost per unit.',
      lhs: 'Break-even output =', num: 'Fixed costs', den: 'Contribution per unit', tail: '', inline: ''
    },
    {
      n: 8, id: 'margin-of-safety', group: 'production', name: 'Margin of safety',
      expr: 'Margin of safety = actual number of sales − break-even number of sales = units',
      unit: 'units', note: '',
      lhs: 'Margin of safety =', num: '', den: '', tail: '', inline: 'Actual number of sales − break-even number of sales'
    },
    {
      n: 9, id: 'revenue', group: 'finance', name: 'Revenue',
      expr: 'Revenue = selling price per unit × number of units sold = £',
      unit: '£', note: '',
      lhs: 'Revenue =', num: '', den: '', tail: '', inline: 'Selling price per unit × number of units sold'
    },
    {
      n: 10, id: 'gross-profit', group: 'finance', name: 'Gross profit',
      expr: 'Gross profit = revenue − cost of sales = £',
      unit: '£', note: '',
      lhs: 'Gross profit =', num: '', den: '', tail: '', inline: 'Revenue − cost of sales'
    },
    {
      n: 11, id: 'profit', group: 'finance', name: 'Profit',
      expr: 'Profit = total revenue − total costs = £',
      unit: '£', note: 'Equivalently: gross profit − expenses.',
      lhs: 'Profit =', num: '', den: '', tail: '', inline: 'Total revenue − total costs'
    },
    {
      n: 12, id: 'working-capital', group: 'finance', name: 'Working capital',
      expr: 'Working capital = current assets − current liabilities = £',
      unit: '£', note: '',
      lhs: 'Working capital =', num: '', den: '', tail: '', inline: 'Current assets − current liabilities'
    },
    {
      n: 13, id: 'profit-margin', group: 'finance', name: 'Profit margin',
      expr: 'Profit margin = profit / revenue × 100 = %',
      unit: '%', note: '',
      lhs: 'Profit margin =', num: 'Profit', den: 'Revenue', tail: '× 100', inline: ''
    },
    {
      n: 14, id: 'gross-profit-margin', group: 'finance', name: 'Gross profit margin',
      expr: 'Gross profit margin = gross profit / revenue × 100 = %',
      unit: '%', note: '',
      lhs: 'Gross profit margin =', num: 'Gross profit', den: 'Revenue', tail: '× 100', inline: ''
    },
    {
      n: 15, id: 'roce', group: 'finance', name: 'Return on capital employed (ROCE)',
      expr: 'Return on capital employed (ROCE) = profit / capital employed × 100 = %',
      unit: '%', note: '',
      lhs: 'Return on capital employed (ROCE) =', num: 'Profit', den: 'Capital employed', tail: '× 100', inline: ''
    },
    {
      n: 16, id: 'current-ratio', group: 'liquidity', name: 'Current ratio',
      expr: 'Current ratio = current assets : current liabilities',
      unit: 'ratio', note: 'Or current assets / current liabilities. The answer can be given as a ratio (: 1) or as a number.',
      lhs: 'Current ratio =', num: '', den: '', tail: '', inline: 'Current assets : current liabilities'
    },
    {
      n: 17, id: 'acid-test-ratio', group: 'liquidity', name: 'Acid test ratio',
      expr: 'Acid test ratio = (current assets − inventory) : current liabilities',
      unit: 'ratio', note: 'Or (current assets − inventory) / current liabilities. The answer can be given as a ratio (: 1) or as a number.',
      lhs: 'Acid test ratio =', num: '', den: '', tail: '', inline: '(Current assets − inventory) : current liabilities'
    }
  ];

  function groupTitle(id) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i].title;
    return '';
  }

  /* ------------------------------------------------------------------ *
   * The shipped "Test yourself" exercise (site/formula-exercise.js).
   * One complete statement: the leaf figures below are the only stored
   * numbers; every subtotal, total, balancing equity figure, ratio answer
   * and worked line is computed from them. The gaps pick which computed
   * cells become lettered inputs, and the ratio lines reference the
   * formula cards above by number (12–17), never retyping them.
   * ------------------------------------------------------------------ */
  var EXERCISE = {
    id: 'sfp-harbour-supplies',
    heading: 'Test yourself',
    title: 'Harbour Supplies',
    subtitle: 'Statement of financial position as at 31 December',
    note: 'Fill in each lettered cell, then press Check. Figures are in $000; the ratio lines use the formula cards numbered 12–17.',
    currency: '$',
    scale: 1000,
    unitLabel: '$000',
    years: ['2024', '2025'],
    data: {
      nonCurrentAssets: [
        { label: 'Buildings', values: [48, 52] },
        { label: 'Machinery', values: [15, 19] }
      ],
      currentAssets: [
        { id: 'inventory', label: 'Inventory', values: [8, 10] },
        { label: 'Trade receivables', values: [11, 12] },
        { label: 'Cash', values: [6, 7] }
      ],
      currentLiabilities: [
        { label: 'Overdraft', values: [5, 4] },
        { label: 'Trade payables', values: [9, 13] }
      ],
      nonCurrentLiabilities: [
        { label: 'Long-term bank loan', values: [26, 30] }
      ],
      profitOrLoss: [
        { id: 'revenue', label: 'Revenue', values: [140, 165] },
        { id: 'grossProfit', label: 'Gross profit', values: [56, 69] },
        { id: 'profit', label: 'Profit for the year', values: [21, 27] }
      ]
    },
    gaps: {
      totalCurrentAssets: [0, 1],
      totalAssets: [1],
      totalLiabilities: [1],
      netAssets: [1],
      shareholdersEquity: [0, 1]
    },
    ratios: [12, 13, 14, 15, 16, 17],
    ratioLabels: { roce: 'ROCE' },
    ratioGaps: {
      'working-capital': [1],
      'profit-margin': [1],
      'gross-profit-margin': [1],
      'roce': [1],
      'current-ratio': [1],
      'acid-test-ratio': [1]
    }
  };

  /* Pure search: match on the formula name or its group title. */
  function search(query) {
    var q = String(query == null ? '' : query).trim().toLowerCase();
    if (!q) return FORMULAS.slice();
    return FORMULAS.filter(function (f) {
      return f.name.toLowerCase().indexOf(q) !== -1 || groupTitle(f.group).toLowerCase().indexOf(q) !== -1;
    });
  }

  /* ------------------------------------------------------------------ *
   * Markup
   * ------------------------------------------------------------------ */
  function mathHtml(f) {
    var result = '<span class="bf-eq">=</span><span class="bf-result">' + esc(f.unit) + '</span>';
    if (f.num && f.den) {
      var tail = f.tail ? '<span class="bf-tail">' + esc(f.tail) + '</span>' : '';
      return '<div class="bf-math">' +
        '<span class="bf-lhs">' + esc(f.lhs) + '</span>' +
        '<span class="bf-frac"><span class="bf-num">' + esc(f.num) + '</span><span class="bf-den">' + esc(f.den) + '</span></span>' +
        tail + result +
        '</div>';
    }
    return '<div class="bf-math">' +
      '<span class="bf-lhs">' + esc(f.lhs) + '</span>' +
      '<span class="bf-inline">' + esc(f.inline) + '</span>' +
      result +
      '</div>';
  }

  function cardHtml(f) {
    return '<article class="bf-card panel" data-bf-card data-name="' + esc(f.name.toLowerCase()) + '" data-group="' + esc(f.group) + '" data-n="' + f.n + '" aria-label="' + esc(f.expr) + '">' +
      '<header class="bf-card-head">' +
      '<span class="bf-n">' + f.n + '</span>' +
      '<h3 class="bf-name">' + esc(f.name) + '</h3>' +
      '<span class="bf-unit">' + esc(f.unit) + '</span>' +
      '</header>' +
      mathHtml(f) +
      (f.note ? '<p class="bf-note">' + esc(f.note) + '</p>' : '') +
      '</article>';
  }

  function sectionHtml(group) {
    var items = FORMULAS.filter(function (f) { return f.group === group.id; });
    return '<section class="bf-group" data-bf-section="' + esc(group.id) + '" data-count="' + items.length + '">' +
      '<h2 class="bf-group-head">' + esc(group.title) + '<span class="bf-group-n">' + items.length + '</span></h2>' +
      '<div class="bf-grid">' + items.map(cardHtml).join('') + '</div>' +
      '</section>';
  }

  var MAGNIFIER = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  function pageHtml() {
    return '<div class="bf" data-bf>' +
      '<div class="bf-bar panel">' +
      '<label class="bf-search">' + MAGNIFIER +
      '<input type="search" data-bf-q placeholder="Search formulas or groups" autocomplete="off" aria-label="Search formulas by name or group">' +
      '</label>' +
      '<p class="bf-count" data-bf-count role="status">' + FORMULAS.length + ' formulas</p>' +
      '</div>' +
      '<div class="bf-groups" data-bf-groups>' + GROUPS.map(sectionHtml).join('') + '</div>' +
      '<p class="bf-empty" data-bf-empty hidden></p>' +
      '<div data-bf-exercise></div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ *
   * Mount
   * ------------------------------------------------------------------ */
  function mount(host) {
    if (typeof host === 'string') host = document.querySelector(host);
    if (!host) return function () { };

    host.innerHTML = pageHtml();

    var input = host.querySelector('[data-bf-q]');
    var count = host.querySelector('[data-bf-count]');
    var empty = host.querySelector('[data-bf-empty]');
    var sections = Array.prototype.slice.call(host.querySelectorAll('[data-bf-section]'));
    var cards = Array.prototype.slice.call(host.querySelectorAll('[data-bf-card]'));
    var total = FORMULAS.length;

    function apply() {
      var raw = input ? input.value : '';
      var q = raw.trim();
      var matches = search(q);
      var shown = {};
      matches.forEach(function (f) { shown[f.n] = true; });

      cards.forEach(function (card) {
        card.hidden = !shown[card.getAttribute('data-n')];
      });

      sections.forEach(function (section) {
        var id = section.getAttribute('data-bf-section');
        var inGroup = 0;
        matches.forEach(function (f) { if (f.group === id) inGroup += 1; });
        section.hidden = !inGroup;
        /* The badge counts what is on screen: the whole group when the query is
           empty, only the matches while filtering, so "Business finance 7" never
           sits above two cards. */
        var badge = section.querySelector('.bf-group-n');
        if (badge) badge.textContent = String(q ? inGroup : Number(section.getAttribute('data-count')) || inGroup);
      });

      if (!q) {
        if (count) count.textContent = total + ' formulas';
        if (empty) { empty.hidden = true; empty.textContent = ''; }
      } else if (!matches.length) {
        if (count) count.textContent = '0 of ' + total + ' formulas';
        if (empty) { empty.textContent = 'No formula matches “' + q + '”'; empty.hidden = false; }
      } else {
        if (count) count.textContent = matches.length + ' of ' + total + ' formulas';
        if (empty) { empty.hidden = true; empty.textContent = ''; }
      }
    }

    if (input) input.addEventListener('input', apply);

    var exerciseHost = host.querySelector('[data-bf-exercise]');
    var stopExercise = null;
    if (exerciseHost && window.BizFormulaExercise && typeof window.BizFormulaExercise.mount === 'function') {
      stopExercise = window.BizFormulaExercise.mount(exerciseHost, EXERCISE);
    }

    return function cleanup() {
      if (input) input.removeEventListener('input', apply);
      if (typeof stopExercise === 'function') stopExercise();
    };
  }

  window.BizFormulas = { GROUPS: GROUPS, FORMULAS: FORMULAS, EXERCISE: EXERCISE, search: search, mount: mount };
})();
