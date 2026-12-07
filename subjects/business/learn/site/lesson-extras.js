/* EcBiz Business — G18 lesson extras for the LIVE learn site.
 * ONE new file. No frameworks, no build step, no data writes, no other source edits.
 *
 * window.BizLessonExtras = { mount(host, opts), unmount(host), resetProgress(opts),
 *   sortGlossary(host, dir), buildWordDrop(lesson), gapIsCorrect(gap, value),
 *   sameAnswer(a, b), ready(), version }
 *
 * Three independent utilities, all wired through the single idempotent mount(host, opts):
 *   1. Word-drop gap-fill — a faithful, dependency-free port of the old
 *      js/views/lessons.js exercise (<=12 gaps, <=3 per concept, >=5 decoys,
 *      seeded shuffle, interchangeable answers, tap OR drag, check / retry-wrong /
 *      start-over). READ-ONLY reference; the old file is never edited or loaded here.
 *   2. Global lesson reset — two-step inline confirm; clears the two live progress
 *      keys (ecbiz_interactive_lessons_progress_v1 and biz.done) and announces
 *      `biz:lesson-reset` so the shell can repaint. A native window.confirm is used
 *      too when present unless opts.confirm === false.
 *   3. Glossary A–Z sort control — NEW-ONLY improvement (the old glossary had no
 *      sort). Adds an A–Z / Z–A toggle that sorts .def-item nodes in place.
 *
 * mount() detects its job from opts (or from the DOM), so the same call works on a
 * lesson page and on #terms. Every injected node is scoped to a single .ble-root
 * child, and unmount() is the one teardown hook (also returned by mount()). */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.BizLessonExtras) return;

  var PROGRESS_KEY = 'ecbiz_interactive_lessons_progress_v1';
  var DONE_KEY = 'biz.done';
  var HINTS_KEY = 'ecbiz_interactive_lessons_hints_v1';
  var ACTIVE_KEY = 'ecbiz_interactive_lessons_active_v1';
  var STYLE_ID = 'biz-lesson-extras-style';
  var VERSION = 'biz-G18';

  /* Small scoped additions only. Everything else reuses learn classes (.panel,
     .chip, .kicker, .hm-note, .btn) and the live CSS custom properties. box-sizing
     + max-width keep every part inside a 390px viewport (no horizontal overflow). */
  var CSS = [
    '.ble-root{box-sizing:border-box;max-width:100%;}',
    '.ble-root *{box-sizing:border-box;max-width:100%;}',
    '.ble-worddrop{margin:14px 0;padding:14px 16px;border:1px solid var(--line,#d7ddcd);border-radius:12px;background:var(--surface-practice,#f6f9e8);overflow:hidden;}',
    '.ble-worddrop h3{margin:6px 0 0;font:600 17px/1.35 var(--display,inherit);color:var(--ink,#192e28);}',
    '.ble-head{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;justify-content:space-between;}',
    '.ble-gaps{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:8px;}',
    '.ble-gaps li{line-height:1.5;}',
    '.ble-gaps li strong{display:block;margin:0 0 6px;font:600 16px/1.3 var(--display,inherit);color:var(--ink,#192e28);}',
    '.ble-gap{display:inline-block;min-height:32px;min-width:88px;margin:0 3px;padding:3px 8px;border:1px dashed #96a48f;border-radius:8px;background:var(--surface,#fffefa);color:var(--ink,#192e28);font:inherit;cursor:pointer;vertical-align:baseline;}',
    '.ble-gap.is-filled{border-style:solid;border-color:#8ba577;box-shadow:0 0 0 1px rgba(139,165,119,.25);}',
    '.ble-gap.is-right{border-color:#5f8a4b;background:#e6f2dc;color:#2f5323;}',
    '.ble-gap.is-wrong{border-color:#b46a55;background:#f9e5de;color:#7b3b2b;}',
    '.ble-gap:disabled{cursor:default;}',
    '.ble-bank{margin-top:12px;padding:10px;border:1px solid var(--line,#d7ddcd);border-radius:10px;background:var(--surface,#fffefa);}',
    '.ble-bank-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}',
    '.ble-word{min-height:32px;padding:4px 10px;border:1px solid #b9c9a5;border-radius:8px;background:var(--surface,#fffefa);color:var(--ink,#192e28);font:inherit;cursor:grab;}',
    '.ble-word.is-selected{border-color:#203e32;background:#e4eeb2;color:#213b30;box-shadow:0 0 0 2px rgba(32,62,50,.25);}',
    '.ble-word.is-used{border-style:dashed;opacity:.5;text-decoration:line-through;cursor:default;}',
    '.ble-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;}',
    '.ble-status{padding:4px 8px;border-radius:8px;font:600 12px/1.4 var(--mono,monospace);background:#e6f2dc;color:#2f5323;}',
    '.ble-status.is-no{background:#f9e5de;color:#7b3b2b;}',
    '.ble-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0;padding:8px 10px;border:1px solid var(--line,#d7ddcd);border-radius:10px;}',
    '.ble-tools .chip{cursor:pointer;}',
    '.ble-root :focus-visible{outline:2px solid var(--sun,#a3701f);outline-offset:2px;}',
    '@media(max-width:480px){.ble-worddrop{padding:10px;}.ble-gap{min-width:76px;}.ble-gaps li{line-height:1.4;}}'
  ].join('\n');

  /* ---------------------------------------------------------- pure helpers */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function normalise(v) { return String(v == null ? '' : v).trim().toLowerCase(); }
  function has(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
  function imul(a, b) {
    var ah = (a >>> 16) & 0xffff, al = a & 0xffff, bh = (b >>> 16) & 0xffff, bl = b & 0xffff;
    return ((al * bl) + ((((ah * bl) + (al * bh)) << 16) >>> 0)) | 0;
  }
  function hashString(value) {
    var hash = 2166136261, i;
    value = String(value || '');
    for (i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = imul(hash, 16777619); }
    return hash >>> 0;
  }
  function seededShuffle(items, seed) {
    var result = items.slice(), s = seed || 1, i, j, tmp;
    for (i = result.length - 1; i > 0; i--) {
      s = (imul(s, 1664525) + 1013904223) >>> 0;
      j = s % (i + 1); tmp = result[i]; result[i] = result[j]; result[j] = tmp;
    }
    return result;
  }
  function splitConcept(text) {
    var tokens = [], re = /\[\[([^\]]+)\]\]/g, m, last = 0, index = 0;
    text = String(text == null ? '' : text);
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) tokens.push({ kind: 'text', value: text.slice(last, m.index) });
      tokens.push({ kind: 'term', value: m[1], index: index });
      index += 1; last = re.lastIndex;
    }
    if (last < text.length) tokens.push({ kind: 'text', value: text.slice(last) });
    return { tokens: tokens, count: index };
  }

  /* --------------------------------------------- word-drop (ported verbatim) */
  var MAX_GAPS = 12;
  var MAX_GAPS_PER_CONCEPT = 3;
  var MIN_DECOY_COUNT = 5;
  var DECOY_POOL = [
    'opportunity cost', 'cash flow', 'market share', 'interest rate', 'brand image',
    'supplier', 'revenue', 'profit margin', 'motivation', 'quality control',
    'break-even', 'liquidity', 'stakeholder', 'added value', 'division of labour',
    'fixed costs', 'variable costs', 'customer loyalty', 'net profit', 'market research',
    'sole trader', 'unlimited liability', 'limited liability', 'economies of scale',
    'span of control', 'chain of command', 'autocratic', 'democratic', 'job rotation',
    'job enrichment', 'piece rates', 'price skimming', 'penetration pricing',
    'focus group', 'batch production', 'flow production', 'lean production',
    'working capital', 'acid test', 'appreciation', 'depreciation', 'import tariff',
    'import quota', 'pressure group'
  ];
  /* Some answers are interchangeable — either slot earns the mark. */
  var SWAPPABLE_GROUPS = [
    ['growth', 'boom'],
    ['corporation tax', 'income tax'],
    ['change product mix', 'negotiate supplier terms']
  ];
  function sameAnswer(a, b) {
    var x = normalise(a), y = normalise(b), i, j, group, hasX, hasY;
    if (x === y) return true;
    for (i = 0; i < SWAPPABLE_GROUPS.length; i++) {
      group = SWAPPABLE_GROUPS[i]; hasX = false; hasY = false;
      for (j = 0; j < group.length; j++) {
        if (normalise(group[j]) === x) hasX = true;
        if (normalise(group[j]) === y) hasY = true;
      }
      if (hasX && hasY) return true;
    }
    return false;
  }
  function gapIsCorrect(gap, value) { return !!(value && sameAnswer(value, gap && gap.answer)); }
  function retryWrongGaps(st, gaps) {
    var next = {}, i, gap, value;
    for (i = 0; i < gaps.length; i++) {
      gap = gaps[i]; value = st.assignments[gap.id];
      if (gapIsCorrect(gap, value)) next[gap.id] = value;
    }
    st.assignments = next; st.selectedWord = null; st.checked = false;
  }
  function buildWordDrop(lesson) {
    var concepts = (lesson && lesson.concepts) || [];
    var parsed = [], selected = [], seen = {}, budget = MAX_GAPS;
    var i, j, k, termIndex, part, norm, picked;
    for (i = 0; i < concepts.length; i++) {
      var sp = splitConcept(concepts[i].text || '');
      parsed.push({ id: concepts[i].id, lead: concepts[i].lead, parts: sp.tokens });
      selected.push({});
    }
    for (i = 0; i < MAX_GAPS_PER_CONCEPT && budget > 0; i++) {
      picked = false;
      for (j = 0; j < parsed.length && budget > 0; j++) {
        termIndex = 0;
        for (k = 0; k < parsed[j].parts.length; k++) {
          part = parsed[j].parts[k];
          if (part.kind !== 'term') continue;
          norm = normalise(part.value);
          if (!has(selected[j], termIndex) && !has(seen, norm)) {
            selected[j][termIndex] = true; seen[norm] = true;
            budget -= 1; picked = true; break;
          }
          termIndex += 1;
        }
      }
      if (!picked) break;
    }
    var gaps = [], out = [], termIdx, segments, gapId;
    for (j = 0; j < parsed.length; j++) {
      termIdx = 0; segments = [];
      for (k = 0; k < parsed[j].parts.length; k++) {
        part = parsed[j].parts[k];
        if (part.kind === 'text') { segments.push({ kind: 'text', value: part.value }); continue; }
        if (has(selected[j], termIdx)) {
          gapId = parsed[j].id + '-gap-' + termIdx;
          gaps.push({ id: gapId, answer: part.value });
          segments.push({ kind: 'blank', value: part.value, gapId: gapId });
        } else {
          segments.push({ kind: 'term', value: part.value });
        }
        termIdx += 1;
      }
      out.push({ id: parsed[j].id, lead: parsed[j].lead, segments: segments });
    }
    var answers = [], decoyTarget, available, decoys, bank;
    for (i = 0; i < gaps.length; i++) answers.push(gaps[i].answer);
    decoyTarget = Math.max(MIN_DECOY_COUNT, Math.ceil(gaps.length * 0.5));
    available = DECOY_POOL.filter(function (w) {
      return !answers.some(function (a) { return normalise(a) === normalise(w); });
    });
    decoys = seededShuffle(available, hashString((lesson && lesson.id || 'lesson') + '-decoys')).slice(0, decoyTarget);
    bank = seededShuffle(answers.concat(decoys), hashString((lesson && lesson.id || 'lesson')));
    return { concepts: out, gaps: gaps, words: bank, decoyCount: decoys.length };
  }

  /* ------------------------------------------------------------ storage */
  function del(key) { try { if (window.localStorage) window.localStorage.removeItem(key); } catch (e) { } }
  function emit(name) {
    try {
      var ev;
      if (typeof window.CustomEvent === 'function') ev = new window.CustomEvent(name, { bubbles: true });
      else { ev = document.createEvent('Event'); ev.initEvent(name, true, true); }
      (document.body || document.documentElement).dispatchEvent(ev);
    } catch (e) { }
  }
  function resetProgress(o) {
    o = o || {};
    if (!o.force && o.confirm !== false && typeof window.confirm === 'function') {
      var ok;
      try { ok = window.confirm('Reset all lesson progress and lesson Done marks on this device? This cannot be undone.'); }
      catch (e) { ok = true; }
      if (!ok) return false;
    }
    del(PROGRESS_KEY);
    del(DONE_KEY);
    if (o.resetHints) { del(HINTS_KEY); del(ACTIVE_KEY); }
    emit('biz:lesson-reset');
    return true;
  }

  /* ------------------------------------------------------------ registry */
  var regs = [];
  var styleEl = null;
  function findReg(host) {
    for (var i = 0; i < regs.length; i++) if (regs[i].host === host) return regs[i];
    return null;
  }
  function injectStyle() {
    if (styleEl && styleEl.isConnected) return;
    styleEl = document.getElementById(STYLE_ID);
    if (!styleEl && document.createElement) {
      styleEl = document.createElement('style');
      styleEl.id = STYLE_ID; styleEl.textContent = CSS;
      (document.head || document.documentElement).appendChild(styleEl);
    }
  }
  function ensureLesson(o) {
    if (o.lesson && o.lesson.concepts) return o.lesson;
    if (o.concepts) return { id: o.lessonId || 'lesson', concepts: o.concepts };
    return null;
  }
  function detectMode(host, o) {
    if (o.mode === 'lesson' || o.mode === 'glossary' || o.mode === 'reset') return o.mode;
    if (o.lesson || o.concepts) return 'lesson';
    var scope = host && typeof host.querySelector === 'function' ? host : document;
    var hasList = false;
    try { hasList = !!(scope.querySelector('.def-list, .def-item') || (host.parentNode && host.parentNode.querySelector && host.parentNode.querySelector('.def-list'))); }
    catch (e) { }
    return hasList ? 'glossary' : 'reset';
  }

  /* ------------------------------------------------------- word-drop markup */
  function usedWords(st) {
    var out = [], key, w;
    for (key in st.assignments) {
      if (!has(st.assignments, key)) continue;
      w = normalise(st.assignments[key]);
      if (out.indexOf(w) < 0) out.push(w);
    }
    return out;
  }
  function assignWord(st, gapId, word) {
    if (st.checked) return;
    var next = {}, key, val;
    for (key in st.assignments) {
      if (!has(st.assignments, key)) continue;
      val = st.assignments[key];
      if (normalise(val) !== normalise(word)) next[key] = val;
    }
    next[gapId] = word; st.assignments = next; st.selectedWord = null;
  }
  function clearGap(st, gapId) { if (!st.checked) delete st.assignments[gapId]; }
  function resetLocal(st) { st.assignments = {}; st.selectedWord = null; st.checked = false; }

  function wordDropHtml(lesson, st) {
    var wd = buildWordDrop(lesson);
    if (!wd.gaps.length) return '';
    var out = [], i, j, filled = 0, correct = 0, used = usedWords(st);
    for (i = 0; i < wd.gaps.length; i++) {
      if (st.assignments[wd.gaps[i].id]) filled += 1;
      if (st.checked && gapIsCorrect(wd.gaps[i], st.assignments[wd.gaps[i].id])) correct += 1;
    }
    out.push('<section class="ble-worddrop" aria-label="Word drop gap-fill">');
    out.push('<div class="ble-head"><div><p class="kicker">Word drop · gap fill</p>' +
      '<h3>Drag the words into the gaps</h3>' +
      '<p class="hm-note">Tap a word then a gap, or drag it. ' + wd.decoyCount + ' extra words are decoys.</p></div>' +
      '<span class="ble-status' + (st.checked && correct !== wd.gaps.length ? ' is-no' : '') + '">' +
      (st.checked ? correct + '/' + wd.gaps.length + ' correct' : filled + '/' + wd.gaps.length + ' filled') + '</span></div>');
    out.push('<ol class="ble-gaps">');
    for (i = 0; i < wd.concepts.length; i++) {
      out.push('<li><strong>' + esc(wd.concepts[i].lead) + '</strong> ');
      var segs = wd.concepts[i].segments;
      for (j = 0; j < segs.length; j++) {
        var seg = segs[j];
        if (seg.kind === 'text') { out.push(esc(seg.value)); continue; }
        if (seg.kind === 'term') { out.push('<b>' + esc(seg.value) + '</b>'); continue; }
        var value = st.assignments[seg.gapId];
        var isRight = st.checked && gapIsCorrect({ answer: seg.value }, value);
        var isWrong = st.checked && value && !isRight;
        var cls = st.checked
          ? (isRight ? ' is-right' : isWrong ? ' is-wrong' : '')
          : (value ? ' is-filled' : '');
        out.push('<button type="button" class="ble-gap' + cls + '" data-le-action="gap" data-gap="' + esc(seg.gapId) + '"' +
          (st.checked ? ' disabled' : '') +
          ' aria-label="' + (value ? 'Gap filled with ' + esc(value) + '. Tap to remove.' : 'Empty gap. Tap to place the selected word.') + '">' +
          esc(value || 'drop here') + '</button>');
      }
      out.push('</li>');
    }
    out.push('</ol>');
    out.push('<div class="ble-bank"><div class="ble-head"><p class="kicker">Word bank — ' +
      (wd.words.length - used.length) + ' left</p></div><div class="ble-bank-list">');
    for (i = 0; i < wd.words.length; i++) {
      var word = wd.words[i], isUsed = used.indexOf(normalise(word)) >= 0;
      out.push('<button type="button" class="ble-word' + (isUsed ? ' is-used' : st.selectedWord === word ? ' is-selected' : '') + '"' +
        ' data-le-action="word" data-word="' + esc(word) + '"' +
        (isUsed || st.checked ? ' disabled' : ' draggable="true"') + '>' + esc(word) + '</button>');
    }
    out.push('</div></div>');
    out.push('<div class="ble-actions"><button type="button" class="btn small" data-le-action="word-check"' +
      (st.checked ? ' disabled' : '') + '>Check answers</button>' +
      '<button type="button" class="chip" data-le-action="word-reset">' +
      (st.checked ? (correct === wd.gaps.length ? 'Try again' : 'Retry wrong ones') : 'Clear') + '</button>');
    if (st.checked) {
      var resultEmpty = wd.gaps.length - filled;
      var resultText = filled === wd.gaps.length
        ? correct + ' of ' + wd.gaps.length + ' correct'
        : filled + ' of ' + wd.gaps.length + ' filled, ' + correct + ' correct. ' + resultEmpty + ' blank' + (resultEmpty !== 1 ? 's' : '') + ' still empty.';
      out.push('<span class="ble-status' + (resultEmpty !== 0 ? ' is-no' : '') + '">' + resultText + '</span>');
    }
    if (st.checked && correct !== wd.gaps.length) {
      out.push('<button type="button" class="chip" data-le-action="word-clear">Start over</button>');
      out.push('<span class="hm-note">Green gaps are correct and stay in place. Interchangeable answers such as growth/boom are accepted.</span>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  /* ------------------------------------------------------- controls markup */
  function toolsHtml(rel) {
    var out = [], o = rel.opts;
    if (rel.mode === 'glossary' && o.sort !== false) {
      out.push('<div class="ble-tools" role="group" aria-label="Sort glossary terms">' +
        '<span class="kicker">Sort</span>' +
        '<button type="button" class="chip" data-le-action="sort" data-sort="az" aria-pressed="' + (rel.sortDir !== 'za') + '">A–Z</button>' +
        '<button type="button" class="chip" data-le-action="sort" data-sort="za" aria-pressed="' + (rel.sortDir === 'za') + '">Z–A</button></div>');
    }
    if (o.reset !== false) {
      out.push('<div class="ble-tools" role="group" aria-label="Reset lesson progress">');
      if (rel.confirming) {
        out.push('<span class="hm-note">Reset all lesson progress on this device?</span>' +
          '<button type="button" class="btn small" data-le-action="reset-confirm">Confirm reset</button>' +
          '<button type="button" class="chip" data-le-action="reset-cancel">Cancel</button>');
      } else {
        out.push('<button type="button" class="chip" data-le-action="reset-toggle" ' +
          'title="Clear lesson progress and the lesson Done list">Reset lesson progress</button>');
      }
      out.push('</div>');
    }
    return out.join('');
  }
  function draw(rel) {
    if (!rel.root) return;
    var parts = [];
    if (rel.lesson && rel.opts.wordDrop !== false) parts.push(wordDropHtml(rel.lesson, rel.state));
    parts.push(toolsHtml(rel));
    rel.root.innerHTML = parts.join('');
  }

  /* --------------------------------------------------------- glossary sort */
  function findList(rel) {
    var o = rel.opts || {};
    if (o.list && typeof o.list.querySelectorAll === 'function') return o.list;
    var host = rel.host, scope = host && typeof host.querySelector === 'function' ? host : null;
    var list = null;
    if (scope) { try { list = scope.querySelector('.def-list') || scope.querySelector('.def-item'); } catch (e) { } }
    if (!list && host && host.parentNode && typeof host.parentNode.querySelector === 'function') {
      try { list = host.parentNode.querySelector('.def-list'); } catch (e) { }
    }
    if (!list) { try { list = document.querySelector('.def-list'); } catch (e) { } }
    /* A match on .def-item alone is not a list container — step up once. */
    if (list && /(?:^|\s)def-item(?:\s|$)/i.test(list.className || '') && list.parentNode) list = list.parentNode;
    if (!list || typeof list.querySelectorAll !== 'function') return null;
    return list;
  }
  function sortGlossary(host, dir) {
    var rel = findReg(host && typeof host === 'object' ? host : null);
    var list, items, i, termOf, key;
    if (!rel) {
      list = null;
      try { list = document.querySelector('.def-list'); } catch (e) { }
    } else list = findList(rel);
    if (!list || typeof list.querySelectorAll !== 'function') return 0;
    items = Array.prototype.slice.call(list.querySelectorAll('.def-item') || []);
    if (items.length < 2) return items.length;
    function keyOf(node) {
      var b = typeof node.querySelector === 'function' ? node.querySelector('b, strong') : null;
      return String((b ? b.textContent : node.textContent) || '').trim().toLowerCase();
    }
    items.sort(function (a, b) {
      termOf = keyOf(a); key = keyOf(b);
      if (typeof termOf.localeCompare === 'function') return termOf.localeCompare(key);
      return termOf < key ? -1 : termOf > key ? 1 : 0;
    });
    if (String(dir || 'az').toLowerCase() === 'za') items.reverse();
    if (typeof list.appendChild === 'function') for (i = 0; i < items.length; i++) list.appendChild(items[i]);
    if (rel) { rel.sortDir = String(dir || 'az').toLowerCase() === 'za' ? 'za' : 'az'; draw(rel); }
    return items.length;
  }

  /* ------------------------------------------------------------- delegation */
  function findAction(target, host) {
    var n = target;
    while (n && n !== host) {
      if (n.getAttribute && n.getAttribute('data-le-action')) return n;
      n = n.parentNode;
    }
    return null;
  }
  function onDragStart(rel, ev) {
    var node = findAction(ev.target, rel.host);
    if (!node || node.getAttribute('data-le-action') !== 'word' || node.disabled) return;
    var word = node.getAttribute('data-word');
    try { if (ev.dataTransfer) { ev.dataTransfer.setData('text/plain', word); ev.dataTransfer.effectAllowed = 'move'; } } catch (e) { }
    rel.state.selectedWord = word;
  }
  function clearOver(rel) {
    if (!rel.host || typeof rel.host.querySelectorAll !== 'function') return;
    var nodes = rel.host.querySelectorAll('[data-le-action="gap"]'), i;
    for (i = 0; i < nodes.length; i++) if (nodes[i].style) nodes[i].style.borderColor = '';
  }
  function onDragOver(rel, ev) {
    var node = findAction(ev.target, rel.host);
    if (!node || node.getAttribute('data-le-action') !== 'gap') return;
    if (ev.preventDefault) ev.preventDefault();
    clearOver(rel);
    if (node.style) node.style.borderColor = '#203e32';
  }
  function onDrop(rel, ev) {
    var node = findAction(ev.target, rel.host);
    if (!node || node.getAttribute('data-le-action') !== 'gap') return;
    if (ev.preventDefault) ev.preventDefault();
    var word = '';
    try { word = ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : ''; } catch (e) { }
    clearOver(rel);
    if (word) assignWord(rel.state, node.getAttribute('data-gap'), word);
    draw(rel);
  }
  function onClick(rel, ev) {
    var node = findAction(ev.target, rel.host);
    if (!node) return;
    var action = node.getAttribute('data-le-action'), wd, gapId, word, i;
    if (action === 'word') {
      word = node.getAttribute('data-word');
      rel.state.selectedWord = rel.state.selectedWord === word ? null : word;
      draw(rel); return;
    }
    if (action === 'gap') {
      gapId = node.getAttribute('data-gap');
      if (rel.state.assignments[gapId]) clearGap(rel.state, gapId);
      else if (rel.state.selectedWord) assignWord(rel.state, gapId, rel.state.selectedWord);
      draw(rel); return;
    }
    if (action === 'word-check') {
      if (!rel.lesson) return;
      rel.state.checked = true;
      draw(rel);
      return;
    }
    if (action === 'word-reset') {
      if (rel.state.checked && rel.lesson) retryWrongGaps(rel.state, buildWordDrop(rel.lesson).gaps);
      else resetLocal(rel.state);
      draw(rel); return;
    }
    if (action === 'word-clear') { resetLocal(rel.state); draw(rel); return; }
    if (action === 'sort') { sortGlossary(rel.host, node.getAttribute('data-sort')); return; }
    if (action === 'reset-toggle') { rel.confirming = true; draw(rel); return; }
    if (action === 'reset-cancel') { rel.confirming = false; draw(rel); return; }
    if (action === 'reset-confirm') {
      if (!resetProgress({ force: false })) return;
      rel.confirming = false; resetLocal(rel.state); draw(rel);
    }
  }

  /* ----------------------------------------------------------------- mount */
  function mount(host, opts) {
    if (!host || typeof host.appendChild !== 'function') return function () { };
    opts = opts || {};
    var rel = findReg(host);
    if (rel) {
      rel.opts = opts; rel.mode = detectMode(host, opts); rel.lesson = ensureLesson(opts);
      resetLocal(rel.state); rel.confirming = false; draw(rel);
      return rel.unmount;
    }
    injectStyle();
    rel = {
      host: host, opts: opts, mode: detectMode(host, opts), lesson: ensureLesson(opts),
      state: { assignments: {}, selectedWord: null, checked: false },
      confirming: false, sortDir: 'az', listeners: {}, root: null
    };
    rel.root = document.createElement('div');
    rel.root.className = 'ble-root';
    rel.root.setAttribute('data-biz-lesson-extras', '1');
    host.appendChild(rel.root);

    function on(type, fn) {
      if (typeof host.addEventListener !== 'function') return;
      host.addEventListener(type, fn, false);
      rel.listeners[type] = fn;
    }
    on('click', function (ev) { onClick(rel, ev); });
    on('dragstart', function (ev) { onDragStart(rel, ev); });
    on('dragover', function (ev) { onDragOver(rel, ev); });
    on('dragleave', function (ev) { clearOver(rel); });
    on('drop', function (ev) { onDrop(rel, ev); });
    on('dragend', function () { clearOver(rel); });

    rel.unmount = function () {
      var at = regs.indexOf(rel);
      if (at >= 0) regs.splice(at, 1);
      for (var type in rel.listeners) {
        if (has(rel.listeners, type) && typeof host.removeEventListener === 'function') host.removeEventListener(type, rel.listeners[type], false);
      }
      rel.listeners = {};
      if (rel.root && rel.root.parentNode) rel.root.parentNode.removeChild(rel.root);
      rel.root = null;
    };
    regs.push(rel);
    draw(rel);
    return rel.unmount;
  }
  function unmount(host) {
    if (host) { var rel = findReg(host); if (rel) rel.unmount(); return; }
    var all = regs.slice(), i;
    for (i = 0; i < all.length; i++) all[i].unmount();
  }

  window.BizLessonExtras = Object.freeze({
    mount: mount,
    unmount: unmount,
    resetProgress: resetProgress,
    sortGlossary: sortGlossary,
    buildWordDrop: buildWordDrop,
    gapIsCorrect: gapIsCorrect,
    sameAnswer: sameAnswer,
    ready: function () { return true; },
    version: VERSION
  });
})();
