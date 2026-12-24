/* OCR test - side-by-side line comparison view.
 *
 * One ES module. No imports, no build step, no framework.
 * All model output is inserted with textContent / createElement only, so OCR
 * text can never inject markup.
 */

'use strict';

var PIPELINES = [
  { id: 'paddle', label: 'Paddle only' },
  { id: 'trocr', label: 'Paddle + TrOCR' }
];

var EMPTY_TEXT = 'Take a photo first. The two transcripts will appear here, line by line.';

/* ---------------------------------------------------------------- helpers */

function makeEl(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function makeButton(className, glyph, ariaLabel) {
  var b = document.createElement('button');
  b.type = 'button';
  b.className = className;
  b.textContent = glyph;
  b.setAttribute('aria-label', ariaLabel);
  return b;
}

/* Show/hide without depending on the stylesheet. Inline display:none wins over
 * any author display rule, and clearing it lets the CSS layout take over. */
function setVisible(node, on) {
  node.hidden = !on;
  node.style.display = on ? '' : 'none';
}

function fmtMs(ms) {
  if (typeof ms !== 'number' || !isFinite(ms) || ms < 0) return '';
  var rounded = Math.round(ms);
  return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' ms';
}

function tokenize(text) {
  if (typeof text !== 'string' || text === '') return [];
  var parts = text.split(/\s+/);
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    if (parts[i] !== '') out.push(parts[i]);
  }
  return out;
}

/* ------------------------------------------------------- word diff scoring */

/* Minimum number of word tokens that must be inserted, deleted or substituted
 * to turn `original` into `edited`. Deterministic; whitespace-insensitive.
 * Substitution costs 1, so "a b" -> "a c" counts as one fix. */
export function countWordDiff(original, edited) {
  var a = tokenize(original);
  var b = tokenize(edited);
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  /* Strip the shared prefix and suffix; those tokens never need editing. */
  var start = 0;
  var maxStart = a.length < b.length ? a.length : b.length;
  while (start < maxStart && a[start] === b[start]) start++;

  var endA = a.length;
  var endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }

  var n = endA - start;
  var m = endB - start;
  if (n === 0) return m;
  if (m === 0) return n;

  /* Two-row Levenshtein over the remaining tokens. */
  var prev = new Int32Array(m + 1);
  var cur = new Int32Array(m + 1);
  var i;
  var j;
  for (j = 0; j <= m; j++) prev[j] = j;

  for (i = 1; i <= n; i++) {
    cur[0] = i;
    var ai = a[start + i - 1];
    for (j = 1; j <= m; j++) {
      var cost = ai === b[start + j - 1] ? 0 : 1;
      var del = prev[j] + 1;
      var ins = cur[j - 1] + 1;
      var sub = prev[j - 1] + cost;
      var best = del < ins ? del : ins;
      if (sub < best) best = sub;
      cur[j] = best;
    }
    var swap = prev;
    prev = cur;
    cur = swap;
  }
  return prev[m];
}

/* --------------------------------------------------------------- mounting */

export function mountCompare(rootEl, options) {
  if (!rootEl || rootEl.nodeType !== 1) {
    throw new TypeError('mountCompare: rootEl must be a DOM element');
  }

  var opts = options || {};
  var onScoreChange = typeof opts.onScoreChange === 'function' ? opts.onScoreChange : null;
  var destroyed = false;
  var lineCount = 0;

  var wrap = makeEl('div', 'ocx-compare');
  var emptyEl = makeEl('div', 'ocx-empty', EMPTY_TEXT);

  var busyEl = makeEl('div', 'ocx-busy');
  busyEl.setAttribute('aria-live', 'polite');
  busyEl.hidden = true;

  var head = makeEl('div', 'ocx-compare-head');
  var gutter = makeEl('div', 'ocx-head-gutter');
  gutter.setAttribute('aria-hidden', 'true');
  head.appendChild(gutter);

  var abortEl = makeEl('div', 'ocx-abort', 'Run stopped early. Only the lines that finished are shown.');
  abortEl.hidden = true;

  var body = makeEl('div', 'ocx-compare-body');
  var totals = makeEl('div', 'ocx-compare-totals');
  var editors = makeEl('div', 'ocx-compare-editors');

  var state = {};
  var i;

  /* ---- head, totals, editors: one block per pipeline ---- */
  for (i = 0; i < PIPELINES.length; i++) {
    (function (p) {
      var colHead = makeEl('div', 'ocx-col-head');
      colHead.dataset.pipeline = p.id;
      var labelEl = makeEl('div', 'ocx-col-label', p.label);
      var timeEl = makeEl('div', 'ocx-col-time', '--');
      colHead.appendChild(labelEl);
      colHead.appendChild(timeEl);
      head.appendChild(colHead);

      var totalEl = makeEl('div', 'ocx-total');
      totalEl.dataset.pipeline = p.id;
      var totalLabel = makeEl('div', 'ocx-total-label', p.label);
      var totalMs = makeEl('div', 'ocx-total-ms', '--');
      var totalFixed = makeEl('div', 'ocx-total-fixed', '0 fixed');
      totalEl.appendChild(totalLabel);
      totalEl.appendChild(totalMs);
      totalEl.appendChild(totalFixed);
      totals.appendChild(totalEl);

      var editorEl = makeEl('div', 'ocx-editor');
      editorEl.dataset.pipeline = p.id;
      editorEl.dataset.manual = 'false';
      editorEl.appendChild(makeEl('div', 'ocx-editor-label', p.label + ' transcript'));

      var ta = document.createElement('textarea');
      ta.className = 'ocx-textarea';
      ta.rows = 6;
      ta.setAttribute('aria-label', p.label + ' transcript, editable');
      ta.setAttribute('spellcheck', 'false');
      editorEl.appendChild(ta);

      var fixbar = makeEl('div', 'ocx-fixbar');
      fixbar.appendChild(makeEl('span', 'ocx-fixlabel', 'words I had to fix'));
      var minus = makeButton('ocx-fix-minus', '-', 'Decrease words fixed for ' + p.label);
      var countEl = makeEl('span', 'ocx-fixcount', '0');
      countEl.setAttribute('aria-live', 'polite');
      countEl.setAttribute('aria-atomic', 'true');
      var autoEl = makeEl('span', 'ocx-fix-auto', '(auto)');
      var plus = makeButton('ocx-fix-plus', '+', 'Increase words fixed for ' + p.label);
      var note = makeEl('span', 'ocx-fixnote', 'counted automatically, tap +/- to correct');
      fixbar.appendChild(minus);
      fixbar.appendChild(countEl);
      fixbar.appendChild(autoEl);
      fixbar.appendChild(plus);
      fixbar.appendChild(note);
      editorEl.appendChild(fixbar);
      editors.appendChild(editorEl);

      state[p.id] = {
        label: p.label,
        original: '',
        manual: false,
        count: 0,
        totalMs: null,
        enabled: true,
        els: {
          head: colHead,
          time: timeEl,
          total: totalEl,
          totalMs: totalMs,
          totalFixed: totalFixed,
          editor: editorEl,
          textarea: ta,
          countEl: countEl,
          autoEl: autoEl
        }
      };

      ta.addEventListener('input', function () {
        var s = state[p.id];
        if (!destroyed && !s.manual) {
          s.count = countWordDiff(s.original, ta.value);
          updateCounter(p.id);
          updateTotals();
        }
        emit();
      });

      minus.addEventListener('click', function () { bump(p.id, -1); });
      plus.addEventListener('click', function () { bump(p.id, 1); });
    })(PIPELINES[i]);
  }

  var verdictEl = makeEl('div', 'ocx-verdict', '');
  verdictEl.dataset.verdict = 'tie';
  totals.appendChild(verdictEl);

  wrap.appendChild(emptyEl);
  wrap.appendChild(busyEl);
  wrap.appendChild(head);
  wrap.appendChild(abortEl);
  wrap.appendChild(body);
  wrap.appendChild(totals);
  wrap.appendChild(editors);

  setVisible(head, false);
  setVisible(body, false);
  setVisible(totals, false);
  setVisible(editors, false);
  setVisible(emptyEl, true);

  rootEl.appendChild(wrap);

  /* ------------------------------------------------------------ internals */

  function emit() {
    if (destroyed || !onScoreChange) return;
    try {
      onScoreChange(getScores());
    } catch (err) {
      /* A listener bug must not break typing. */
    }
  }

  function updateCounter(id) {
    var s = state[id];
    s.els.countEl.textContent = String(s.count);
    setVisible(s.els.autoEl, !s.manual);
    s.els.editor.dataset.manual = s.manual ? 'true' : 'false';
  }

  function verdictOf() {
    var a = state.paddle.count;
    var b = state.trocr.count;
    if (a < b) return 'paddle';
    if (b < a) return 'trocr';
    return 'tie';
  }

  function updateTotals() {
    for (var k = 0; k < PIPELINES.length; k++) {
      var s = state[PIPELINES[k].id];
      s.els.totalMs.textContent = fmtMs(s.totalMs) || '--';
      s.els.totalFixed.textContent = s.count + ' fixed';
    }
    var a = state.paddle.count;
    var b = state.trocr.count;
    var v = verdictOf();
    verdictEl.dataset.verdict = v;
    if (a === b) {
      verdictEl.textContent = 'Tie: both need ' + a + ' fix' + (a === 1 ? '' : 'es') + '.';
    } else {
      var win = a < b ? state.paddle : state.trocr;
      var diff = Math.abs(a - b);
      verdictEl.textContent = win.label + ' needs ' + diff + ' fewer fix' +
        (diff === 1 ? '' : 'es') + '.';
    }
  }

  function bump(id, delta) {
    if (destroyed) return;
    var s = state[id];
    s.manual = true;
    s.count = Math.max(0, s.count + delta);
    updateCounter(id);
    updateTotals();
    emit();
  }

  function applyEnabled(id) {
    var s = state[id];
    var off = s.enabled === false;
    s.els.head.classList.toggle('ocx-col-disabled', off);
    s.els.total.classList.toggle('ocx-col-disabled', off);
    s.els.editor.classList.toggle('ocx-col-disabled', off);
    for (var r = 0; r < body.children.length; r++) {
      var kids = body.children[r].children;
      for (var c = 0; c < kids.length; c++) {
        var kid = kids[c];
        if (kid.dataset && kid.dataset.pipeline === id) {
          kid.classList.toggle('ocx-col-disabled', off);
        }
      }
    }
  }

  function sumMs(lines, id) {
    var total = 0;
    var any = false;
    for (var n = 0; n < lines.length; n++) {
      var res = lines[n] && lines[n].results ? lines[n].results[id] : null;
      if (res && typeof res.ms === 'number' && isFinite(res.ms)) {
        total += res.ms;
        any = true;
      }
    }
    return any ? total : null;
  }

  function transcriptFor(lines, id) {
    var out = [];
    for (var n = 0; n < lines.length; n++) {
      var res = lines[n] && lines[n].results ? lines[n].results[id] : null;
      var text = res && !res.error && typeof res.text === 'string' ? res.text : '';
      out.push(text);
    }
    return out.join('\n');
  }

  function buildCell(line, id) {
    var cell = makeEl('div', 'ocx-cell');
    cell.dataset.pipeline = id;
    var res = line && line.results ? line.results[id] : null;
    var textEl = makeEl('div', 'ocx-text');
    var metaEl = makeEl('div', 'ocx-meta');

    if (!res) {
      cell.classList.add('ocx-cell-error');
      textEl.textContent = 'This pipeline returned no result for this line.';
      metaEl.textContent = 'not run';
    } else if (res.error) {
      cell.classList.add('ocx-cell-error');
      textEl.textContent = String(res.error);
      metaEl.textContent = 'failed';
    } else {
      var text = typeof res.text === 'string' ? res.text : '';
      if (text) {
        textEl.textContent = text;
      } else {
        cell.classList.add('ocx-cell-empty');
        textEl.textContent = '(no text)';
      }
      var bits = [];
      if (typeof res.ms === 'number' && isFinite(res.ms)) bits.push(fmtMs(res.ms));
      if (typeof res.score === 'number' && isFinite(res.score)) {
        bits.push('score ' + res.score.toFixed(2));
      }
      metaEl.textContent = bits.join(' / ');
    }

    cell.appendChild(textEl);
    cell.appendChild(metaEl);
    return cell;
  }

  function buildRow(line, index) {
    var row = makeEl('div', 'ocx-row');
    row.dataset.index = String(index);

    var thumb = makeEl('div', 'ocx-thumb');
    var url = line && typeof line.thumbnailDataUrl === 'string' ? line.thumbnailDataUrl : '';
    if (url) {
      var img = document.createElement('img');
      img.className = 'ocx-thumb-img';
      img.src = url;
      img.alt = 'line ' + (index + 1) + ' crop';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.style.display = 'block';
      img.style.width = '100%';
      thumb.appendChild(img);
    } else {
      thumb.appendChild(makeEl('div', 'ocx-thumb-missing', 'no crop'));
    }
    row.appendChild(thumb);

    for (var k = 0; k < PIPELINES.length; k++) {
      row.appendChild(buildCell(line, PIPELINES[k].id));
    }
    return row;
  }

  function resetInternal(message) {
    lineCount = 0;
    body.textContent = '';
    for (var k = 0; k < PIPELINES.length; k++) {
      var s = state[PIPELINES[k].id];
      s.original = '';
      s.manual = false;
      s.count = 0;
      s.totalMs = null;
      s.els.time.textContent = '--';
      s.els.textarea.value = '';
      updateCounter(PIPELINES[k].id);
    }
    emptyEl.textContent = message || EMPTY_TEXT;
    setVisible(emptyEl, true);
    setVisible(head, false);
    setVisible(body, false);
    setVisible(totals, false);
    setVisible(editors, false);
    setVisible(abortEl, false);
    updateTotals();
    emit();
  }

  function getScores() {
    var out = {};
    for (var k = 0; k < PIPELINES.length; k++) {
      var s = state[PIPELINES[k].id];
      out[PIPELINES[k].id] = {
        fixed: s.count,
        lines: lineCount,
        chars: s.els.textarea.value.length
      };
    }
    var a = out.paddle.fixed;
    var b = out.trocr.fixed;
    out.verdict = a < b ? 'paddle' : (b < a ? 'trocr' : 'tie');
    return out;
  }

  /* ------------------------------------------------------------------ api */

  var api = {
    render: function (result) {
      if (destroyed) return;
      var lines = result && Array.isArray(result.lines) ? result.lines : [];
      if (lines.length === 0) {
        resetInternal('No text lines were found in this photo.');
        return;
      }

      lineCount = lines.length;
      body.textContent = '';
      var frag = document.createDocumentFragment();
      for (var n = 0; n < lines.length; n++) {
        frag.appendChild(buildRow(lines[n], n));
      }
      body.appendChild(frag);

      for (var k = 0; k < PIPELINES.length; k++) {
        var p = PIPELINES[k];
        var s = state[p.id];
        var declared = result.totals ? result.totals[p.id] : null;
        var total = typeof declared === 'number' && isFinite(declared) ? declared : sumMs(lines, p.id);
        s.totalMs = total;
        s.els.time.textContent = fmtMs(total) || '--';
        s.original = transcriptFor(lines, p.id);
        s.manual = false;
        s.count = 0;
        s.els.textarea.value = s.original;
        updateCounter(p.id);
        applyEnabled(p.id);
      }

      setVisible(emptyEl, false);
      setVisible(head, true);
      setVisible(body, true);
      setVisible(totals, true);
      setVisible(editors, true);
      setVisible(abortEl, !!(result && result.aborted));

      updateTotals();
      emit();
    },

    setBusy: function (message) {
      if (destroyed) return;
      if (message === null || message === undefined || message === '') {
        busyEl.textContent = '';
        setVisible(busyEl, false);
        return;
      }
      busyEl.textContent = String(message);
      setVisible(busyEl, true);
    },

    reset: function () {
      if (destroyed) return;
      resetInternal(null);
    },

    getScores: function () {
      return getScores();
    },

    setColumnEnabled: function (id, enabled) {
      if (destroyed) return;
      var s = state[id];
      if (!s) return;
      s.enabled = enabled !== false;
      applyEnabled(id);
    },

    destroy: function () {
      if (destroyed) return;
      destroyed = true;
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }
  };

  return api;
}
