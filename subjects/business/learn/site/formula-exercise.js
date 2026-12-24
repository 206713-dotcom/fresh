/* EcBiz Business — reusable "Test yourself" statement exercise.
 *
 * Takes a statement definition (a complete set of figures plus which cells are
 * gaps and which formula cards the ratio lines use) and renders a two-year
 * statement table, lettered input cells, Check and Show working. Every answer
 * and every worked line is computed from the definition's figures; nothing is
 * typed in by hand. Formula lines come from the 17 cards on the Formulas page
 * (window.BizFormulas.FORMULAS), referenced by card number.
 *
 * Public API (window.BizFormulaExercise):
 *   compute(def, formulas) – pure model: rows, totals, gaps, workings.
 *   mount(host, def, opts) – render into host and wire the controls; returns a
 *                            cleanup function.
 *   checkValue(gap, text)  – whether a typed answer is right for a gap: accepts
 *                            any value that rounds to the expected one at the
 *                            precision the student typed (see decimalsTyped).
 *   parseAnswer(gap, text) – the number the student's text stands for.
 */
(function () {
  'use strict';

  var MONEY_CARD_UNIT = '£';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function num(value, label) {
    var n = typeof value === 'number' ? value : Number(value);
    if (!isFinite(n)) throw new Error('Invalid number for ' + label + '.');
    return n;
  }

  function roundTo(value, dp) {
    var f = Math.pow(10, dp);
    return Math.round((value + (value >= 0 ? 1 : -1) * 1e-12) * f) / f;
  }

  function withCommas(text) {
    var parts = text.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function formatFixed(value, dp) {
    var s = Number(value).toFixed(dp);
    var neg = s.charAt(0) === '-';
    if (neg) s = s.slice(1);
    s = withCommas(s);
    return (neg ? '-' : '') + s;
  }

  function isWhole(n) {
    return Math.abs(n - Math.round(n)) < 1e-9;
  }

  function moneyDp(n) {
    return isWhole(n) ? 0 : 2;
  }

  function fmtPercent(value) {
    return formatFixed(roundTo(value, 1), 1) + '%';
  }

  function fmtRatio(value) {
    return formatFixed(roundTo(value, 2), 2) + ' : 1';
  }

  function getFormulas() {
    var list = window.BizFormulas && window.BizFormulas.FORMULAS;
    return Array.isArray(list) ? list : [];
  }

  function findCard(n, formulas) {
    for (var i = 0; i < formulas.length; i++) {
      if (formulas[i] && Number(formulas[i].n) === Number(n)) return formulas[i];
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Parsing and marking
   * ------------------------------------------------------------------ */
  function parseNumber(text) {
    var s = String(text == null ? '' : text).trim();
    if (!s) return NaN;
    s = s.replace(/[,\s$£]/g, '').replace(/%/g, '');
    if (!/^-?(?:\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return Number(s);
  }

  function parseAnswer(gap, text) {
    var s = String(text == null ? '' : text).trim();
    if (!s) return NaN;
    if (gap && gap.kind === 'ratio') {
      var compact = s.replace(/\s+/g, '');
      var m = /^(-?(?:\d+\.?\d*|\.\d+)):(-?(?:\d+\.?\d*|\.\d+))$/.exec(compact);
      if (m) {
        var b = Number(m[2]);
        return b === 0 ? NaN : Number(m[1]) / b;
      }
      return parseNumber(compact);
    }
    return parseNumber(s);
  }

  /* How many decimal places the student actually typed (d). A ratio typed as
     "a : b" is read through its left-hand number, so that number's decimals
     count. */
  function decimalsTyped(gap, text) {
    var s = String(text == null ? '' : text).trim();
    if (!s) return 0;
    if (gap && gap.kind === 'ratio') {
      var compact = s.replace(/\s+/g, '');
      var m = /^(-?(?:\d+\.?\d*|\.\d+)):(-?(?:\d+\.?\d*|\.\d+))$/.exec(compact);
      if (m) s = m[1];
    }
    s = s.replace(/[,\s$£]/g, '').replace(/%/g, '');
    var dot = s.indexOf('.');
    return dot < 0 ? 0 : s.length - dot - 1;
  }

  /* Rounding tolerance: an answer is right when it rounds to the expected value
     at the precision the student typed. With d decimal places typed, any answer
     within 0.5 × 10^-d of the expected value is accepted (a small epsilon so
     floating-point error never fails it). So 42 passes against 41.8, 16 against
     16.4, 1.7 against 1.71 and 1.1 against 1.12; 51 still fails against 32.5,
     and a whole number a full unit out is rejected. The same rule applies to
     money, percentages and both ratios. */
  function checkValue(gap, text) {
    var v = parseAnswer(gap, text);
    if (!isFinite(v)) return false;
    var expected = typeof gap.expected === 'number' ? gap.expected : gap.expectedRounded;
    var d = decimalsTyped(gap, text);
    var tolerance = 0.5 * Math.pow(10, -d) + 1e-9;
    return Math.abs(v - expected) <= tolerance;
  }

  /* ------------------------------------------------------------------ *
   * The model: every total, gap and worked line from the definition
   * ------------------------------------------------------------------ */
  var GROUPS = [
    { key: 'nonCurrentAssets', label: 'Non-current assets', totalId: 'totalNonCurrentAssets', totalLabel: 'Total non-current assets' },
    { key: 'currentAssets', label: 'Current assets', totalId: 'totalCurrentAssets', totalLabel: 'Total current assets' },
    { key: 'currentLiabilities', label: 'Current liabilities', totalId: 'totalCurrentLiabilities', totalLabel: 'Total current liabilities' },
    { key: 'nonCurrentLiabilities', label: 'Non-current liabilities', totalId: 'totalNonCurrentLiabilities', totalLabel: 'Total non-current liabilities' }
  ];

  function compute(def, formulas) {
    if (!def || typeof def !== 'object') throw new Error('A statement definition is required.');
    formulas = formulas || getFormulas();
    var years = Array.isArray(def.years) ? def.years.map(String) : [];
    if (!years.length) throw new Error('The statement needs at least one year.');
    var data = def.data || {};
    var currency = def.currency || '£';
    var scale = def.scale == null ? 1 : num(def.scale, 'scale');
    var unitLabel = def.unitLabel || (scale === 1000 ? currency + '000' : scale === 1 ? currency : currency + scale);

    function moneyRaw(v) { return formatFixed(v, moneyDp(v)); }
    function moneyWorking(v) { return formatFixed(v, moneyDp(v)); }

    /* Leaf rows, each with one figure per year. */
    var groupRows = {};
    GROUPS.forEach(function (g) {
      var rows = data[g.key];
      if (!Array.isArray(rows) || !rows.length) throw new Error('The statement definition is missing ' + g.key + '.');
      groupRows[g.key] = rows.map(function (row) {
        if (!row || !row.label) throw new Error('Each ' + g.key + ' row needs a label.');
        if (!Array.isArray(row.values) || row.values.length !== years.length) {
          throw new Error('Row "' + row.label + '" needs one value per year.');
        }
        return {
          id: row.id ? String(row.id) : '',
          label: String(row.label),
          values: row.values.map(function (v, i) { return num(v, row.label + ' ' + years[i]); })
        };
      });
    });

    function sumRows(rows) {
      return years.map(function (_, i) {
        var total = 0;
        rows.forEach(function (r) { total += r.values[i]; });
        return total;
      });
    }
    function addVectors(a, b) { return a.map(function (v, i) { return v + b[i]; }); }
    function subVectors(a, b) { return a.map(function (v, i) { return v - b[i]; }); }

    var totals = {};
    GROUPS.forEach(function (g) { totals[g.totalId] = sumRows(groupRows[g.key]); });
    totals.totalAssets = addVectors(totals.totalNonCurrentAssets, totals.totalCurrentAssets);
    totals.totalLiabilities = addVectors(totals.totalCurrentLiabilities, totals.totalNonCurrentLiabilities);
    totals.netAssets = subVectors(totals.totalAssets, totals.totalLiabilities);
    /* The balancing figure: total assets minus total liabilities. */
    totals.shareholdersEquity = totals.netAssets.slice();
    totals.capitalEmployed = addVectors(totals.shareholdersEquity, totals.totalNonCurrentLiabilities);

    years.forEach(function (y, i) {
      var diff = totals.totalAssets[i] - totals.totalLiabilities[i] - totals.shareholdersEquity[i];
      if (Math.abs(diff) > 1e-9) throw new Error('The statement does not balance in ' + y + '.');
    });

    /* Extract from the statement of profit or loss (for cards 13–15). */
    var extraRows = (data.profitOrLoss || []).map(function (row) {
      if (!row || !row.label) throw new Error('Each profitOrLoss row needs a label.');
      if (!Array.isArray(row.values) || row.values.length !== years.length) {
        throw new Error('Row "' + row.label + '" needs one value per year.');
      }
      return {
        id: row.id ? String(row.id) : '',
        label: String(row.label),
        values: row.values.map(function (v, i) { return num(v, row.label + ' ' + years[i]); })
      };
    });
    var extraById = {};
    extraRows.forEach(function (row) { if (row.id) extraById[row.id] = row; });
    function extraRow(id) {
      if (!extraById[id]) throw new Error('The statement definition needs a profitOrLoss row with id "' + id + '".');
      return extraById[id];
    }

    var inventoryRow = null;
    groupRows.currentAssets.forEach(function (row) {
      if (row.id === 'inventory' || /^inventory$/i.test(row.label)) inventoryRow = row;
    });

    /* Metadata for each computed statement line, in the order the lines read. */
    var meta = {};
    GROUPS.forEach(function (g) {
      var leaves = groupRows[g.key];
      meta[g.totalId] = {
        id: g.totalId,
        label: g.totalLabel,
        values: totals[g.totalId],
        formula: g.totalLabel + ' = ' + leaves.map(function (r) { return r.label; }).join(' + '),
        working: function (i) {
          return leaves.map(function (r) { return moneyWorking(r.values[i]); }).join(' + ') + ' = ' + moneyWorking(totals[g.totalId][i]);
        }
      };
    });
    meta.totalAssets = {
      id: 'totalAssets',
      label: 'Total assets',
      values: totals.totalAssets,
      formula: 'Total assets = Total non-current assets + Total current assets',
      working: function (i) {
        return moneyWorking(totals.totalNonCurrentAssets[i]) + ' + ' + moneyWorking(totals.totalCurrentAssets[i]) + ' = ' + moneyWorking(totals.totalAssets[i]);
      }
    };
    meta.totalLiabilities = {
      id: 'totalLiabilities',
      label: 'Total liabilities',
      values: totals.totalLiabilities,
      formula: 'Total liabilities = Total current liabilities + Total non-current liabilities',
      working: function (i) {
        return moneyWorking(totals.totalCurrentLiabilities[i]) + ' + ' + moneyWorking(totals.totalNonCurrentLiabilities[i]) + ' = ' + moneyWorking(totals.totalLiabilities[i]);
      }
    };
    meta.netAssets = {
      id: 'netAssets',
      label: 'Total assets less total liabilities',
      values: totals.netAssets,
      formula: 'Total assets less total liabilities = Total assets − Total liabilities',
      working: function (i) {
        return moneyWorking(totals.totalAssets[i]) + ' − ' + moneyWorking(totals.totalLiabilities[i]) + ' = ' + moneyWorking(totals.netAssets[i]);
      }
    };
    meta.shareholdersEquity = {
      id: 'shareholdersEquity',
      label: 'Shareholders equity',
      values: totals.shareholdersEquity,
      formula: 'Shareholders equity = Total assets − Total liabilities',
      working: function (i) {
        return moneyWorking(totals.totalAssets[i]) + ' − ' + moneyWorking(totals.totalLiabilities[i]) + ' = ' + moneyWorking(totals.shareholdersEquity[i]);
      }
    };

    /* Rows of the statement, in reading order. */
    var statementRows = [];
    statementRows.push({ type: 'group', label: GROUPS[0].label });
    groupRows.nonCurrentAssets.forEach(function (r) { statementRows.push({ type: 'leaf', label: r.label, values: r.values }); });
    statementRows.push({ type: 'subtotal', id: 'totalNonCurrentAssets', meta: meta.totalNonCurrentAssets });
    statementRows.push({ type: 'group', label: GROUPS[1].label });
    groupRows.currentAssets.forEach(function (r) { statementRows.push({ type: 'leaf', label: r.label, values: r.values }); });
    statementRows.push({ type: 'subtotal', id: 'totalCurrentAssets', meta: meta.totalCurrentAssets });
    statementRows.push({ type: 'total', id: 'totalAssets', meta: meta.totalAssets });
    statementRows.push({ type: 'group', label: GROUPS[2].label });
    groupRows.currentLiabilities.forEach(function (r) { statementRows.push({ type: 'leaf', label: r.label, values: r.values }); });
    statementRows.push({ type: 'subtotal', id: 'totalCurrentLiabilities', meta: meta.totalCurrentLiabilities });
    statementRows.push({ type: 'group', label: GROUPS[3].label });
    groupRows.nonCurrentLiabilities.forEach(function (r) { statementRows.push({ type: 'leaf', label: r.label, values: r.values }); });
    statementRows.push({ type: 'subtotal', id: 'totalNonCurrentLiabilities', meta: meta.totalNonCurrentLiabilities });
    statementRows.push({ type: 'total', id: 'totalLiabilities', meta: meta.totalLiabilities });
    statementRows.push({ type: 'total', id: 'netAssets', meta: meta.netAssets });
    statementRows.push({ type: 'equity', id: 'shareholdersEquity', meta: meta.shareholdersEquity });

    /* Letters and gaps. */
    var gapSpec = def.gaps || {};
    var ratioGapSpec = def.ratioGaps || {};
    var gaps = [];
    var gapByCell = {};
    var gapCount = 0;

    function nextLetter() {
      var n = gapCount++;
      var s = '';
      var x = n;
      while (x >= 0) {
        s = String.fromCharCode(65 + (x % 26)) + s;
        x = Math.floor(x / 26) - 1;
      }
      return s;
    }

    function gapYearMap(spec, id) {
      var map = {};
      if (!spec) return map;
      if (!Array.isArray(spec)) throw new Error('Gaps for ' + id + ' must be a list of year indexes.');
      spec.forEach(function (yi) {
        if (Math.floor(yi) !== yi || yi < 0 || yi >= years.length) throw new Error('Bad gap year for ' + id + '.');
        map[yi] = true;
      });
      return map;
    }

    function makeGap(line, i, opts) {
      var letter = nextLetter();
      var card = opts.card || null;
      var gap = {
        letter: letter,
        id: line.id,
        label: line.label,
        yearIndex: i,
        year: years[i],
        kind: opts.kind,
        card: card,
        sourceType: card ? 'card' : 'statement',
        sourceLabel: card ? (card.n + ' ' + card.name) : 'Statement total',
        unitLabel: opts.unitLabel,
        expected: opts.expected,
        expectedRounded: opts.expectedRounded,
        tolerance: opts.tolerance,
        feedbackValue: opts.feedbackValue,
        answerDisplay: opts.answerDisplay,
        formula: opts.formula,
        workingLines: opts.workingLines,
        inputAria: letter + ': ' + line.label + ', ' + years[i] + ', in ' + opts.unitLabel
      };
      gaps.push(gap);
      return gap;
    }

    statementRows.forEach(function (row) {
      if (!row.meta) return;
      var m = row.meta;
      var map = gapYearMap(gapSpec[m.id], m.id);
      years.forEach(function (_, i) {
        if (!map[i]) return;
        var gap = makeGap(m, i, {
          kind: 'money',
          unitLabel: unitLabel,
          expected: m.values[i],
          expectedRounded: m.values[i],
          tolerance: 1e-6,
          feedbackValue: moneyRaw(m.values[i]),
          answerDisplay: moneyWorking(m.values[i]),
          formula: m.formula,
          workingLines: ['= ' + m.working(i)]
        });
        gapByCell[m.id + ':' + i] = gap;
      });
    });

    function ratioFor(card, i) {
      switch (card.id) {
        case 'working-capital': {
          var ca = totals.totalCurrentAssets[i];
          var cl = totals.totalCurrentLiabilities[i];
          var wc = ca - cl;
          return {
            kind: 'money',
            unitLabel: unitLabel,
            raw: wc,
            expectedRounded: wc,
            tolerance: 1e-6,
            tableDisplay: moneyRaw(wc),
            feedbackValue: moneyRaw(wc),
            answerDisplay: moneyWorking(wc),
            workingLines: ['= ' + moneyWorking(ca) + ' − ' + moneyWorking(cl) + ' = ' + moneyWorking(wc)]
          };
        }
        case 'profit-margin': {
          var profit = extraRow('profit').values[i];
          var revenue = extraRow('revenue').values[i];
          if (revenue === 0) throw new Error('Revenue cannot be zero for the profit margin.');
          var pm = (profit / revenue) * 100;
          return {
            kind: 'percent',
            unitLabel: '%',
            raw: pm,
            expectedRounded: roundTo(pm, 1),
            tolerance: 0.05,
            tableDisplay: fmtPercent(pm),
            feedbackValue: fmtPercent(pm),
            answerDisplay: fmtPercent(pm),
            workingLines: ['= ' + moneyWorking(profit) + ' ÷ ' + moneyWorking(revenue) + ' × 100 = ' + fmtPercent(pm)]
          };
        }
        case 'gross-profit-margin': {
          var gp = extraRow('grossProfit').values[i];
          var rev = extraRow('revenue').values[i];
          if (rev === 0) throw new Error('Revenue cannot be zero for the gross profit margin.');
          var gpm = (gp / rev) * 100;
          return {
            kind: 'percent',
            unitLabel: '%',
            raw: gpm,
            expectedRounded: roundTo(gpm, 1),
            tolerance: 0.05,
            tableDisplay: fmtPercent(gpm),
            feedbackValue: fmtPercent(gpm),
            answerDisplay: fmtPercent(gpm),
            workingLines: ['= ' + moneyWorking(gp) + ' ÷ ' + moneyWorking(rev) + ' × 100 = ' + fmtPercent(gpm)]
          };
        }
        case 'roce': {
          var p = extraRow('profit').values[i];
          var ce = totals.capitalEmployed[i];
          if (ce === 0) throw new Error('Capital employed cannot be zero for ROCE.');
          var roce = (p / ce) * 100;
          return {
            kind: 'percent',
            unitLabel: '%',
            raw: roce,
            expectedRounded: roundTo(roce, 1),
            tolerance: 0.05,
            tableDisplay: fmtPercent(roce),
            feedbackValue: fmtPercent(roce),
            answerDisplay: fmtPercent(roce),
            workingLines: [
              'Capital employed = ' + moneyWorking(totals.shareholdersEquity[i]) + ' + ' + moneyWorking(totals.totalNonCurrentLiabilities[i]) + ' = ' + moneyWorking(ce),
              'ROCE = ' + moneyWorking(p) + ' ÷ ' + moneyWorking(ce) + ' × 100 = ' + fmtPercent(roce)
            ]
          };
        }
        case 'current-ratio': {
          var ca2 = totals.totalCurrentAssets[i];
          var cl2 = totals.totalCurrentLiabilities[i];
          if (cl2 === 0) throw new Error('Current liabilities cannot be zero for the current ratio.');
          var cr = ca2 / cl2;
          return {
            kind: 'ratio',
            unitLabel: 'ratio',
            raw: cr,
            expectedRounded: roundTo(cr, 2),
            tolerance: 0.005,
            tableDisplay: fmtRatio(cr),
            feedbackValue: fmtRatio(cr),
            answerDisplay: fmtRatio(cr),
            workingLines: ['= ' + moneyWorking(ca2) + ' : ' + moneyWorking(cl2) + ' = ' + fmtRatio(cr)]
          };
        }
        case 'acid-test-ratio': {
          if (!inventoryRow) throw new Error('The acid test needs an Inventory row in current assets.');
          var ca3 = totals.totalCurrentAssets[i];
          var cl3 = totals.totalCurrentLiabilities[i];
          var inv = inventoryRow.values[i];
          if (cl3 === 0) throw new Error('Current liabilities cannot be zero for the acid test ratio.');
          var at = (ca3 - inv) / cl3;
          return {
            kind: 'ratio',
            unitLabel: 'ratio',
            raw: at,
            expectedRounded: roundTo(at, 2),
            tolerance: 0.005,
            tableDisplay: fmtRatio(at),
            feedbackValue: fmtRatio(at),
            answerDisplay: fmtRatio(at),
            workingLines: ['= (' + moneyWorking(ca3) + ' − ' + moneyWorking(inv) + ') : ' + moneyWorking(cl3) + ' = ' + fmtRatio(at)]
          };
        }
        default:
          throw new Error('Formula card ' + card.n + ' (' + card.name + ') is not supported by the statement exercise.');
      }
    }

    var ratioRows = [];
    (def.ratios || []).forEach(function (n) {
      var card = findCard(n, formulas);
      if (!card) throw new Error('Formula card ' + n + ' is not among the 17 formulas on this page.');
      var rowLabel = (def.ratioLabels && def.ratioLabels[card.id]) || card.name;
      var map = gapYearMap(ratioGapSpec[card.id], card.id);
      var row = { type: 'ratio', id: card.id, card: card, label: rowLabel, cells: [] };
      years.forEach(function (_, i) {
        var calc = ratioFor(card, i);
        if (map[i]) {
          var gap = makeGap({ id: card.id, label: rowLabel }, i, {
            kind: calc.kind,
            card: card,
            unitLabel: calc.unitLabel,
            expected: calc.raw,
            expectedRounded: calc.expectedRounded,
            tolerance: calc.tolerance,
            feedbackValue: calc.feedbackValue,
            answerDisplay: calc.answerDisplay,
            formula: card.expr,
            workingLines: calc.workingLines
          });
          row.cells.push({ gap: gap, display: calc.tableDisplay });
        } else {
          row.cells.push({ value: calc.raw, display: calc.tableDisplay });
        }
      });
      ratioRows.push(row);
    });

    /* Turn the statement rows into cells (gap or value). */
    statementRows.forEach(function (row) {
      if (row.type === 'leaf') {
        row.cells = row.values.map(function (v) { return { value: v, display: moneyRaw(v) }; });
      } else if (row.meta) {
        row.cells = years.map(function (_, i) {
          var gap = gapByCell[row.id + ':' + i];
          if (gap) return { gap: gap };
          var v = row.meta.values[i];
          return { value: v, display: moneyRaw(v) };
        });
      }
    });

    return {
      def: def,
      years: years,
      currency: currency,
      scale: scale,
      unitLabel: unitLabel,
      heading: def.heading || 'Test yourself',
      title: def.title || '',
      subtitle: def.subtitle || 'Statement of financial position',
      note: def.note || '',
      statementRows: statementRows,
      extraRows: extraRows,
      ratioRows: ratioRows,
      gaps: gaps,
      totals: totals,
      moneyRaw: moneyRaw
    };
  }

  /* ------------------------------------------------------------------ *
   * Markup
   * ------------------------------------------------------------------ */
  function gapCellHtml(gap) {
    return '<td class="fx-gapcell" data-fx-cell="' + gap.letter + '">' +
      '<label class="fx-field">' +
      '<span class="fx-l" aria-hidden="true">' + gap.letter + '</span>' +
      '<input class="fx-input" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" data-fx-gap="' + gap.letter + '" aria-label="' + esc(gap.inputAria) + '" placeholder="?">' +
      '<span class="fx-suffix" aria-hidden="true">' + esc(gap.unitLabel) + '</span>' +
      '</label>' +
      '<span class="fx-fb" data-fx-fb="' + gap.letter + '" aria-live="polite"></span>' +
      '</td>';
  }

  function tableHtml(model) {
    var years = model.years;
    var labelWidth = years.length === 2 ? 42 : (years.length === 1 ? 50 : 40);
    var yearWidth = (100 - labelWidth) / years.length;
    var cols = '<col style="width:' + labelWidth + '%">' +
      years.map(function () { return '<col style="width:' + yearWidth.toFixed(4) + '%">'; }).join('');
    var head = '<thead><tr>' +
      '<th class="fx-rowhead" scope="col"><span class="fx-sr">Item</span></th>' +
      years.map(function (y) {
        return '<th scope="col">' + esc(y) + ' <span class="fx-yr-unit">(' + esc(model.unitLabel) + ')</span></th>';
      }).join('') +
      '</tr></thead>';
    var body = '';

    model.statementRows.forEach(function (row) {
      if (row.type === 'group') {
        body += '<tr class="fx-grp"><th colspan="' + (years.length + 1) + '" scope="rowgroup">' + esc(row.label) + '</th></tr>';
        return;
      }
      var cls = row.type === 'leaf' ? 'fx-leaf' : row.type === 'subtotal' ? 'fx-sub' : row.type === 'equity' ? 'fx-total fx-equity' : 'fx-total';
      var hasGap = row.cells.some(function (c) { return !!c.gap; });
      var rowLabel = row.label || (row.meta && row.meta.label) || '';
      var label = esc(rowLabel) + (hasGap ? '<span class="fx-tag">Statement total</span>' : '');
      body += '<tr class="' + cls + '" data-fx-row="' + esc(row.id || '') + '"><th scope="row">' + label + '</th>';
      row.cells.forEach(function (cell) {
        body += cell.gap ? gapCellHtml(cell.gap) : '<td class="fx-num">' + esc(cell.display) + '</td>';
      });
      body += '</tr>';
    });

    if (model.extraRows.length) {
      body += '<tr class="fx-grp fx-grp-extra"><th colspan="' + (years.length + 1) + '" scope="rowgroup">Additional information · statement of profit or loss</th></tr>';
      model.extraRows.forEach(function (row) {
        body += '<tr class="fx-leaf fx-extra-row"><th scope="row">' + esc(row.label) + '</th>' +
          row.values.map(function (v) { return '<td class="fx-num">' + esc(model.moneyRaw(v)) + '</td>'; }).join('') +
          '</tr>';
      });
    }

    if (model.ratioRows.length) {
      body += '<tr class="fx-grp fx-grp-ratio"><th colspan="' + (years.length + 1) + '" scope="rowgroup">Ratios · from the formula cards</th></tr>';
      model.ratioRows.forEach(function (row) {
        var label = '<span class="fx-rlabel"><span class="fx-cardn" aria-hidden="true">' + row.card.n + '</span> <span>' + esc(row.label) + '</span></span>';
        body += '<tr class="fx-ratio" data-fx-ratio="' + esc(row.card.id) + '"><th scope="row">' + label + '</th>';
        row.cells.forEach(function (cell) {
          body += cell.gap ? gapCellHtml(cell.gap) : '<td class="fx-num">' + esc(cell.display) + '</td>';
        });
        body += '</tr>';
      });
    }

    return '<div class="fx-sheet"><div class="fx-tablewrap"><table class="fx-table">' +
      '<caption class="fx-sr">' + esc(model.title ? model.title + ' — ' : '') + esc(model.subtitle) + '</caption>' +
      '<colgroup>' + cols + '</colgroup>' + head + '<tbody>' + body + '</tbody></table></div></div>';
  }

  function workHtml(model, uid) {
    var items = model.gaps.map(function (gap) {
      var src = gap.card
        ? '<span class="fx-src"><span class="fx-cardn" aria-hidden="true">' + gap.card.n + '</span> ' + esc(gap.card.name) + '</span>'
        : '<span class="fx-src fx-src-stmt">' + esc(gap.sourceLabel) + '</span>';
      return '<li class="fx-work-item" data-fx-work-item="' + gap.letter + '">' +
        '<div class="fx-work-top">' +
        '<span class="fx-l" aria-hidden="true">' + gap.letter + '</span>' +
        '<div class="fx-work-meta"><b>' + esc(gap.label) + ' · ' + esc(gap.year) + '</b>' + src + '</div>' +
        '</div>' +
        '<p class="fx-formula">' + esc(gap.formula) + '</p>' +
        gap.workingLines.map(function (line) { return '<p class="fx-subst">' + esc(line) + '</p>'; }).join('') +
        '<p class="fx-answer" data-fx-answer="' + gap.letter + '">Answer: <b>' + esc(gap.answerDisplay) + '</b></p>' +
        '</li>';
    }).join('');
    return '<aside class="fx-work" id="' + uid + '-work" data-fx-work hidden aria-label="Worked answers">' +
      '<div class="fx-work-head">' +
      '<h3>Worked answers</h3>' +
      '<span class="bf-unit fx-work-unit">' + esc(model.unitLabel) + '</span>' +
      '</div>' +
      '<ol class="fx-work-list">' + items + '</ol>' +
      '</aside>';
  }

  function rootHtml(model, uid) {
    var kicker = [model.title, model.subtitle].filter(Boolean).join(' · ');
    return '<section class="fx panel" data-fx aria-labelledby="' + uid + '-h">' +
      '<header class="fx-head">' +
      '<p class="fx-kicker">' + esc(kicker) + '</p>' +
      '<div class="fx-title-row"><h2 id="' + uid + '-h">' + esc(model.heading) + '</h2>' +
      '<span class="bf-unit fx-head-unit">' + esc(model.unitLabel) + '</span></div>' +
      '</header>' +
      (model.note ? '<p class="fx-lede">' + esc(model.note) + '</p>' : '') +
      tableHtml(model) +
      '<div class="fx-actions">' +
      '<button type="button" class="btn small" data-fx-check>Check</button>' +
      '<button type="button" class="btn small ghost" data-fx-show aria-expanded="false" aria-controls="' + uid + '-work">Show working</button>' +
      '<p class="fx-status" data-fx-status role="status"></p>' +
      '</div>' +
      workHtml(model, uid) +
      '</section>';
  }

  /* ------------------------------------------------------------------ *
   * Mount
   * ------------------------------------------------------------------ */
  function mount(host, def, opts) {
    if (typeof host === 'string') host = document.querySelector(host);
    if (!host) return function () { };
    opts = opts || {};
    var formulas = opts.formulas || getFormulas();
    var model;
    try {
      model = compute(def, formulas);
    } catch (err) {
      host.innerHTML = '<section class="fx panel"><p class="fx-error">' + esc((err && err.message) || 'This exercise could not be loaded.') + '</p></section>';
      return function () { };
    }
    var uid = 'fx-' + String(def.id || 'exercise').replace(/[^a-z0-9_-]/gi, '-');
    host.innerHTML = rootHtml(model, uid);

    var root = host.querySelector('[data-fx]');
    if (!root) return function () { };
    var checkBtn = root.querySelector('[data-fx-check]');
    var showBtn = root.querySelector('[data-fx-show]');
    var work = root.querySelector('[data-fx-work]');
    var status = root.querySelector('[data-fx-status]');
    var inputs = Array.prototype.slice.call(root.querySelectorAll('[data-fx-gap]'));
    var gapByLetter = {};
    model.gaps.forEach(function (g) { gapByLetter[g.letter] = g; });

    function fieldOf(input) { return input.closest ? input.closest('.fx-field') : null; }

    function runCheck() {
      var correct = 0;
      inputs.forEach(function (input) {
        var letter = input.getAttribute('data-fx-gap');
        var gap = gapByLetter[letter];
        var ok = checkValue(gap, input.value);
        var field = fieldOf(input);
        var fb = root.querySelector('[data-fx-fb="' + letter + '"]');
        if (field) {
          field.classList.toggle('is-right', ok);
          field.classList.toggle('is-wrong', !ok);
        }
        if (input.setAttribute) input.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (fb) {
          fb.textContent = ok ? '✓' : '✗ ' + gap.feedbackValue;
          fb.classList.toggle('is-right', ok);
          fb.classList.toggle('is-wrong', !ok);
        }
        if (ok) correct += 1;
      });
      if (status) status.textContent = correct + ' of ' + inputs.length + ' correct';
    }

    function onInput(event) {
      var input = event && event.target;
      if (!input || !input.getAttribute) return;
      var letter = input.getAttribute('data-fx-gap');
      if (!letter) return;
      var field = fieldOf(input);
      if (field) {
        field.classList.remove('is-right');
        field.classList.remove('is-wrong');
      }
      var fb = root.querySelector('[data-fx-fb="' + letter + '"]');
      if (fb) {
        fb.textContent = '';
        fb.classList.remove('is-right');
        fb.classList.remove('is-wrong');
      }
      if (input.removeAttribute) input.removeAttribute('aria-invalid');
      if (status) status.textContent = '';
    }

    function toggleWork() {
      var open = work.hidden;
      work.hidden = !open;
      root.classList.toggle('is-working', open);
      if (showBtn) {
        showBtn.textContent = open ? 'Hide working' : 'Show working';
        showBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    }

    if (checkBtn) checkBtn.addEventListener('click', runCheck);
    if (showBtn) showBtn.addEventListener('click', toggleWork);
    root.addEventListener('input', onInput);

    return function cleanup() {
      if (checkBtn) checkBtn.removeEventListener('click', runCheck);
      if (showBtn) showBtn.removeEventListener('click', toggleWork);
      root.removeEventListener('input', onInput);
    };
  }

  window.BizFormulaExercise = {
    compute: compute,
    mount: mount,
    checkValue: checkValue,
    parseAnswer: parseAnswer
  };
})();
