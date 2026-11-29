/* EcBiz Business — lightweight, per-question examiner panel for the live exam
 * practice cards (P1 / G17). No build step, no dependencies, no data edits.
 *
 * This module is DISPLAY ONLY. It never calls EC.autoMark, never touches a
 * textarea, draft, mark scheme, score, prompt, history key or the marker engine.
 * It reuses window.BizMarkingView read-only (it does not edit marking-view.js)
 * and calls only the guarded EC.ai.setMode('instant'|'local') for its selector.
 *
 *   - "who marked" comes from result.isAiEvaluated and result.localAiNote;
 *   - word-tier guidance is the Cambridge 0264 20/50/90/130-word rubric, read
 *     from BizMarkingView if that module ever exposes it, otherwise local and
 *     still read-only;
 *   - command-word guidance is the guidance BizMarkingView already provides;
 *   - the selector changes the examiner for the NEXT mark, never a past one.
 *
 * Exposed API: window.BizExaminerPanel = {
 *   mount(host, opts) -> unmount, update(result), unmount(), unmountAll(),
 *   setQuestion(q), examinerFor(result), examinerText(result),
 *   wordTarget(marks), wordTierHint(marks), guidanceHtml(q, marks), mode(),
 *   escapeHtml
 * }.
 */
(function () {
  'use strict';
  if (window.BizExaminerPanel) return;

  var STYLE_ID = 'biz-examiner-panel-style';
  var MODES = Object.freeze(['instant', 'local']);
  var instances = [];              /* { host, panel, questionId, questionText, marks, result, unwire } */
  var lastResult = null;
  var selectedMode = '';           /* '' = follow EC.ai.getMode() */

  /* --------------------------------------------------------------- helpers */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function num(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : (fallback || 0);
  }
  function markView() { return window.BizMarkingView || null; }
  function aiApi() {
    return (window.EC && window.EC.ai && typeof window.EC.ai === 'object') ? window.EC.ai : null;
  }
  function pickMode(value) {
    value = String(value == null ? '' : value).toLowerCase();
    return MODES.indexOf(value) >= 0 ? value : '';
  }

  function injectStyle() {
    if (!document || !document.head || document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.ep{box-sizing:border-box;width:100%;max-width:100%;padding:12px 14px;display:grid;gap:8px}',
      '.ep .ep-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}',
      '.ep .ep-head h4{margin:0;font:600 13px/1.3 var(--display);color:var(--ink)}',
      '.ep .ep-line{margin:0;overflow-wrap:anywhere}',
      '.ep .ep-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.ep .ep-mode button{cursor:pointer}',
      '.ep .ep-guide p{margin:0 0 6px}',
      '.ep .ep-note{margin:0}',
      '@media(max-width:480px){.ep{padding:10px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* --------------------------------------------------------- who marked it */
  function examinerFor(result) {
    if (result && result.isAiEvaluated === true) return 'local';
    return 'instant';
  }
  function examinerText(result) {
    if (!result) return 'Not marked yet — answers are marked by the Instant Examiner unless you switch to Local.';
    if (result.isAiEvaluated === true) {
      return 'Marked by the Local AI examiner (Qwen 3 0.6B).';
    }
    if (result.localAiNote) {
      return 'Marked by the Instant Examiner — local AI note: ' + String(result.localAiNote);
    }
    return 'Marked by the Instant Examiner (Cambridge 0264 rules).';
  }

  /* ------------------------------------------------------ word-tier guidance */
  /* 0264 answer-length rubric. Read-only and guidance only — the mark is still
     awarded by the unchanged marker. A future BizMarkingView.wordTarget() /
     .wordTier() is preferred when present; we never write to that module. */
  function wordTarget(marks) {
    var m = num(marks, 0), M = markView(), n, tier;
    if (M && typeof M.wordTarget === 'function') {
      try {
        n = num(M.wordTarget(m), 0);
        if (n > 0) return n;
      } catch (e) { /* fall through to the local rubric */ }
    }
    if (M && typeof M.wordTier === 'function') {
      try {
        tier = M.wordTier(m);
        n = tier && num(tier.words, 0);
        if (n > 0) return n;
      } catch (e) { /* fall through to the local rubric */ }
    }
    if (m <= 2) return 20;
    if (m <= 4) return 50;
    if (m <= 6) return 90;
    return 130;
  }
  function wordTierHint(marks) {
    var m = num(marks, 0);
    if (m <= 2) return 'A precise definition or a short list of points — no development needed.';
    if (m <= 4) return 'Two developed points, each applied to the case facts.';
    if (m <= 6) return 'Two or three points with case application and causal analysis.';
    return 'Both sides with case application, analysis and a justified conclusion.';
  }
  function guidanceHtml(question, marks) {
    var q = question || {}, M = markView(), out = '';
    var text = String(q.questionText || q.question_text || '');
    var target = wordTarget(marks);
    out += '<p class="am-card-note"><b>Word tier</b> · about ' + esc(target) +
      ' words for a ' + esc(num(marks, 0)) + '-mark answer. ' + esc(wordTierHint(marks)) + '</p>';
    /* Command-word guidance already lives in BizMarkingView / the question card.
       Reuse it read-only; never clone its interactive details widget. */
    if (M && typeof M.commandWordHelp === 'function') {
      try {
        var help = M.commandWordHelp(text);
        if (help && help.word) {
          out += '<p class="mark-scheme"><b>Command word</b> · ' + esc(help.word) + ' — ' +
            esc(help.guidance) + ' ' + esc(help.tariff) + '</p>';
        }
      } catch (e) { /* the question card still shows its own chip */ }
    }
    return '<div class="wr-sec ep-guide" data-ep-guide>' + out + '</div>';
  }

  /* --------------------------------------------------------------- painting */
  function currentMode() {
    var A = aiApi();
    if (selectedMode) return selectedMode;
    try {
      if (A && typeof A.getMode === 'function') return pickMode(A.getMode()) || 'instant';
    } catch (e) { /* marker not ready yet */ }
    return 'instant';
  }
  function resultOf(inst) { return inst.result || null; }
  function paint(inst) {
    if (!inst || !inst.panel) return;
    var mode = currentMode(), r = resultOf(inst), panel = inst.panel;
    function one(sel) { return panel.querySelector ? panel.querySelector(sel) : null; }

    var source = one('[data-ep-source]');
    if (source) source.textContent = r ? (r.isAiEvaluated === true ? 'Local AI' : 'Instant Examiner') : 'Ready';
    var line = one('[data-ep-line]');
    if (line) line.textContent = examinerText(r);
    var mark = one('[data-ep-mark]');
    if (mark) {
      var max = num((r && (r.maxMarks || r.max)) || inst.marks, 0);
      var score = r && r.totalScore != null ? num(r.totalScore, 0) : null;
      mark.textContent = score == null ? (max ? max + ' marks' : '') : score + (max ? ' / ' + max : '');
      mark.hidden = score == null;
    }
    var buttons = panel.querySelectorAll ? panel.querySelectorAll('[data-ep-v]') : [];
    for (var i = 0; i < buttons.length; i++) {
      var on = pickMode(buttons[i].getAttribute('data-ep-v')) === mode;
      if (buttons[i].classList) buttons[i].classList.toggle('is-on', on);
      if (buttons[i].setAttribute) buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var guide = one('[data-ep-guide]');
    if (guide) guide.outerHTML = guidanceHtml(inst, num(inst.marks, 0));
  }
  function repaintAll() {
    for (var i = 0; i < instances.length; i++) paint(instances[i]);
  }

  function panelHtml(inst) {
    return '<section class="panel ep" data-ep aria-label="Examiner panel">' +
      '<div class="ep-head"><h4>Examiner <span class="kicker" data-ep-source>Ready</span></h4>' +
      '<span class="chip" data-ep-mark hidden></span></div>' +
      '<p class="am-card-note ep-line" data-ep-line>' + esc(examinerText(inst.result)) + '</p>' +
      '<div class="ep-row"><span class="hm-note" style="margin:0">For the next mark</span>' +
      '<span class="seg ep-mode" data-ep-mode role="group" aria-label="Examiner for this question">' +
      '<button type="button" data-ep-v="instant" aria-pressed="false">Instant</button>' +
      '<button type="button" data-ep-v="local" aria-pressed="false">Local</button></span></div>' +
      guidanceHtml(inst, num(inst.marks, 0)) +
      '<p class="hm-note ep-note">Guidance only. Marks, prompts and scoring are unchanged — this card only says who marked and lets you switch examiner.</p>' +
      '</section>';
  }

  /* -------------------------------------------------------------- selecting */
  function choose(mode) {
    mode = pickMode(mode);
    if (!mode) return;
    selectedMode = mode;
    var A = aiApi();
    if (A && typeof A.setMode === 'function') {
      try { A.setMode(mode); } catch (e) { /* selector still reflects the choice */ }
    }
    repaintAll();
  }
  function onClick(inst, event) {
    if (!event || !event.target || typeof event.target.closest !== 'function') return;
    var b = event.target.closest('[data-ep-v]');
    if (!b || !inst.panel || !inst.panel.contains(b)) return;
    event.preventDefault();
    choose(b.getAttribute('data-ep-v'));
    if (typeof inst.opts.onExaminerChange === 'function') {
      inst.opts.onExaminerChange(selectedMode);
    }
  }

  /* --------------------------------------------------------------- lifecycle */
  function readOpts(opts) {
    opts = opts || {};
    return {
      questionId: opts.questionId != null ? opts.questionId : (opts.id != null ? opts.id : ''),
      questionText: opts.questionText != null ? opts.questionText : (opts.text != null ? opts.text : ''),
      marks: num(opts.marks != null ? opts.marks : (opts.markValue != null ? opts.markValue : opts.maxMarks), 0),
      result: opts.result || null,
      onExaminerChange: typeof opts.onExaminerChange === 'function' ? opts.onExaminerChange : null
    };
  }
  function updateInstance(inst, q) {
    q = q || {};
    if (q.questionId != null) inst.questionId = q.questionId;
    if (q.id != null) inst.questionId = q.id;
    if (q.questionText != null) inst.questionText = q.questionText;
    if (q.question_text != null) inst.questionText = q.question_text;
    if (q.marks != null) inst.marks = num(q.marks, 0);
    else if (q.markValue != null) inst.marks = num(q.markValue, 0);
    else if (q.maxMarks != null) inst.marks = num(q.maxMarks, 0);
    if (q.result) inst.result = q.result;
    if (inst.opts && q.onExaminerChange) inst.opts.onExaminerChange = q.onExaminerChange;
    paint(inst);
  }
  function removeInstance(inst) {
    var i = instances.indexOf(inst);
    if (i >= 0) instances.splice(i, 1);
    if (inst && inst.unwire) { try { inst.unwire(); } catch (e) { } }
    if (inst && inst.panel && inst.panel.parentNode) {
      try { inst.panel.parentNode.removeChild(inst.panel); } catch (e) { }
    }
  }

  function mount(host, opts) {
    if (!host || typeof host.appendChild !== 'function' || typeof host.querySelector !== 'function') return function () { };
    injectStyle();
    var parsed = readOpts(opts), inst = null, i;
    for (i = 0; i < instances.length; i++) {
      if (instances[i].host === host) { inst = instances[i]; break; }
    }
    if (!inst) {
      /* panelHtml() carries the full <section> markup; parse it in a detached
         holder so a host can be reused without ever duplicating the card. */
      var holder = document.createElement('div');
      holder.innerHTML = panelHtml(parsed);
      var panel = holder.firstElementChild || holder.firstChild;
      if (!panel) return function () { };
      host.appendChild(panel);
      inst = {
        host: host, panel: panel, opts: parsed,
        questionId: parsed.questionId, questionText: parsed.questionText,
        marks: parsed.marks, result: parsed.result, unwire: null
      };
      function handler(event) { onClick(inst, event); }
      if (panel.addEventListener) {
        panel.addEventListener('click', handler);
        inst.unwire = function () { try { panel.removeEventListener('click', handler); } catch (e) { } };
      }
      instances.push(inst);
    } else {
      inst.opts = parsed;
      updateInstance(inst, parsed);
    }
    paint(inst);
    return function () { removeInstance(inst); };
  }

  /* update(result) repaints the matching per-question card (by questionId /
     id when present, otherwise the most recently mounted one). It only reads
     the result — the mark was produced by the existing marker. */
  function update(result) {
    if (!result || typeof result !== 'object') return;
    lastResult = result;
    var id = result.questionId != null ? result.questionId : (result.question_id != null ? result.question_id : result.id);
    var i, target = null;
    if (id != null && String(id)) {
      for (i = 0; i < instances.length; i++) {
        if (String(instances[i].questionId) === String(id)) { instances[i].result = result; target = instances[i]; }
      }
    }
    if (!target && instances.length) {
      target = instances[instances.length - 1];
      target.result = result;
    }
    if (target) paint(target);
  }
  function setQuestion(q) {
    if (!q || typeof q !== 'object' || !instances.length) return;
    updateInstance(instances[instances.length - 1], q);
  }
  function unmount() { unmountAll(); }
  function unmountAll() {
    instances.slice().forEach(removeInstance);
    selectedMode = '';
    lastResult = null;
  }
  function mode() { return currentMode(); }

  window.BizExaminerPanel = Object.freeze({
    mount: mount,
    update: update,
    unmount: unmount,
    unmountAll: unmountAll,
    setQuestion: setQuestion,
    examinerFor: examinerFor,
    examinerText: examinerText,
    wordTarget: wordTarget,
    wordTierHint: wordTierHint,
    guidanceHtml: guidanceHtml,
    mode: mode
  });
}());
