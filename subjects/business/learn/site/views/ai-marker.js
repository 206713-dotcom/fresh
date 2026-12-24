/* EcBiz Business — native learn-site "AI marker" tool module.
 * Ported from the workspace AI Marker view, but rendered straight into the learn
 * site (no embedded page). All marking runs through the unchanged engine at
 * subjects/business/js/views/ai-marker.js — the same Qwen 3 0.6B GGUF / wllama
 * download, Cache Storage reuse, storage keys and Cambridge 0264 rule caps.
 * The engine owns its own CSP-safe module loader; this file only loads the
 * engine script (once), builds the UI and calls its public API. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var MARKER_SRC = '../js/views/ai-marker.js?v=fresh-15';
  var STYLE_ID = 'learn-ai-marker-style';

  /* ---------- tiny helpers (the engine expects a small EC shim) ---------- */

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function val(node) { return node ? String(node.value == null ? '' : node.value) : ''; }
  function connected(host) {
    try { return !!(host && document.documentElement.contains(host)); }
    catch (e) { return false; }
  }
  function text(node, s) { if (node) node.textContent = String(s == null ? '' : s); }

  /* The unchanged engine writes through EC.store (ecbiz_ prefix), calls
   * EC.register on load and uses EC.esc. Provide exactly what practice.js
   * provides when the workspace's EC object is not already on the page. */
  function ensureEC() {
    var ec = window.EC || {};
    ec.esc = ec.esc || esc;
    ec.views = ec.views || {};
    ec.register = ec.register || function (name, def) { this.views[name] = def; };
    ec.store = ec.store || {
      get: function (k, d) { try { var v = localStorage.getItem('ecbiz_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
      set: function (k, v) { try { localStorage.setItem('ecbiz_' + k, JSON.stringify(v)); } catch (e) { } },
      remove: function (k) { try { localStorage.removeItem('ecbiz_' + k); } catch (e) { } }
    };
    window.EC = ec;
    return ec;
  }

  /* ---------- load the existing engine exactly once ---------- */

  var markerPromise = null, aiSubscribed = false, mounts = [];

  function findMarkerScript() {
    var scripts = document.getElementsByTagName('script');
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].src || '';
      if (src.indexOf('views/ai-marker.js') !== -1) return scripts[i];
    }
    return null;
  }
  function markerReady() {
    return !!(window.EC && typeof window.EC.autoMark === 'function' && window.EC.ai);
  }
  function subscribeAi() {
    if (aiSubscribed || !markerReady() || typeof window.EC.ai.onChange !== 'function') return;
    aiSubscribed = true;
    /* One subscription for the whole site: fan out only to live module hosts. */
    window.EC.ai.onChange(function (state) {
      var s = state || (window.EC.ai.state ? window.EC.ai.state() : null);
      for (var i = mounts.length - 1; i >= 0; i--) {
        if (!connected(mounts[i].host)) { mounts.splice(i, 1); continue; }
        try { mounts[i].paint(s); } catch (e) { }
      }
    });
  }
  function waitForMarker() {
    return new Promise(function (resolve, reject) {
      var tries = 0;
      var timer = setInterval(function () {
        if (markerReady()) { clearInterval(timer); subscribeAi(); resolve(window.EC); return; }
        if (++tries >= 120) {
          clearInterval(timer); markerPromise = null;
          reject(new Error('The marker did not load. Check your connection and reload.'));
        }
      }, 100);
    });
  }
  function loadMarker() {
    if (markerReady()) return Promise.resolve(window.EC);
    if (markerPromise) return markerPromise;
    ensureEC();
    /* practice.js may already be loading the very same script — wait for it
     * rather than injecting a second copy of the engine. */
    markerPromise = findMarkerScript() ? waitForMarker() : new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = MARKER_SRC;
      s.setAttribute('data-am-marker', '1');
      s.onload = function () {
        if (markerReady()) { subscribeAi(); resolve(window.EC); }
        else { markerPromise = null; reject(new Error('The marker did not load. Check your connection and reload.')); }
      };
      s.onerror = function () { markerPromise = null; reject(new Error('The marker did not load. Check your connection and reload.')); };
      document.head.appendChild(s);
    });
    return markerPromise;
  }

  /* ---------- module-only styling ---------- */

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      '.am-tool{display:grid;gap:18px;max-width:980px}',
      '.am-tool h1{font-weight:300;font-size:clamp(30px,4vw,46px);line-height:1.05;letter-spacing:-.015em;margin:6px 0}',
      '.am-tool h2{font-size:22px;font-weight:500;margin:0 0 6px}',
      '.am-tool .am-intro{font:400 17px/1.5 var(--body);color:var(--ink-2);max-width:50em;margin:0}',
      '.am-tool .am-disclaimer{padding:12px 16px;border-left:4px solid var(--peach)}',
      '.am-tool .am-card{padding:18px 20px;display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center}',
      '.am-tool .am-card-main{display:grid;gap:5px;min-width:0;flex:1 1 320px}',
      '.am-tool .am-card-note{font:400 14px/1.5 var(--body);color:var(--ink-2);margin:0}',
      '.am-tool .am-act{display:grid;gap:8px;justify-items:start}',
      '.am-tool .am-act small{font:400 12px/1.4 var(--body);color:var(--ink-3);max-width:26em}',
      '.am-tool .am-bar{height:8px;border-radius:99px;background:rgba(19,44,39,.12);overflow:hidden;width:100%;margin-top:6px}',
      '.am-tool .am-bar i{display:block;height:100%;width:var(--v,0%);background:var(--accent);border-radius:99px;transition:width .3s}',
      '.am-tool #ec-ai-progress{display:none!important}',
      '.am-tool .am-bg{padding:10px 14px;border-left:4px solid #0284c7;background:#f0f9ff;color:#0c4a6e;border-radius:8px;margin:0}',
      '.am-tool .am-bg p{margin:6px 0 0}',
      '.am-tool .am-form{padding:18px 20px;display:grid;gap:14px}',
      '.am-tool .am-label{display:grid;gap:6px;font:500 14px var(--display);color:var(--ink)}',
      '.am-tool textarea,.am-tool input[type=text],.am-tool select{width:100%;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font:400 15px/1.5 var(--body);color:var(--ink);background:#fff}',
      '.am-tool textarea{resize:vertical;min-height:100px}',
      '.am-tool .am-row{display:flex;flex-wrap:wrap;gap:12px;align-items:end}',
      '.am-tool .am-row .am-label{flex:1 1 260px}',
      '.am-tool .am-context summary{cursor:pointer;font:500 15px var(--display);color:var(--ink)}',
      '.am-tool .am-context>div{display:grid;gap:10px;margin-top:12px}',
      '.am-tool .am-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:center}',
      '.am-tool .am-status{font:400 14px/1.4 var(--body);color:var(--ink-2);min-height:1.4em}',
      '.am-tool #ec-ai-stream{white-space:pre-wrap;font:400 13px/1.45 var(--mono);border:1px dashed var(--line);border-radius:10px;padding:10px 12px;max-height:260px;overflow:auto;color:var(--ink-2)}',
      '.am-tool .am-result{display:grid;gap:12px}',
      /* Mark by mark: the quote gets its own line and may break anywhere, so a
         long sentence still fits a phone without scrolling sideways. */
      '.am-tool .am-marks{margin:0;padding-left:20px;display:grid;gap:12px}',
      '.am-tool .am-marks blockquote{margin:4px 0;padding:2px 0 2px 10px;border-left:3px solid var(--line);color:var(--ink);overflow-wrap:anywhere}',
      '.am-tool .am-marks small,.am-tool .am-held li{color:var(--ink-2);overflow-wrap:anywhere}',
      '.am-tool .am-score{display:flex;flex-wrap:wrap;gap:14px;align-items:baseline;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid var(--line)}',
      '.am-tool .am-score b{font:500 30px/1 var(--display);color:var(--ink);font-variant-numeric:tabular-nums}',
      '.am-tool .am-ao{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}',
      '.am-tool .am-ao>div{padding:12px 13px;border:1px solid var(--line);border-radius:var(--r-s);background:var(--tint);display:grid;gap:6px}',
      '.am-tool .am-ao span{font:500 13px var(--display);color:var(--ink-2)}',
      '.am-tool .am-ao b{font-family:var(--mono);font-weight:500;color:var(--ink)}',
      '.am-tool .am-ao small{font:400 13px/1.45 var(--body);color:var(--ink-2)}',
      '.am-tool .am-sec h3{font-size:16px;margin:0 0 6px}',
      '.am-tool .am-sec ul{margin:0;padding-left:20px;font:400 14px/1.5 var(--body);color:var(--ink-2)}',
      '.am-tool details{border-top:1px solid var(--line-2);padding-top:8px}',
      '.am-tool details summary{cursor:pointer;font:500 14px var(--display);color:var(--accent)}',
      '.am-tool .am-foot{display:flex;flex-wrap:wrap;gap:8px}',
      '@media(max-width:700px){.am-tool .am-ao{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ---------- markup ---------- */

  var QUESTION_TYPES = [
    ['paper1_2m', 'Paper 1 · 2 marks (knowledge)'],
    ['paper1_4m', 'Paper 1 · 4 marks'],
    ['paper1_6m', 'Paper 1 · 6 marks'],
    ['paper1_8m', 'Paper 1 · 8 marks'],
    ['paper2_8m_a', 'Paper 2 (a) · 8 marks (levels)'],
    ['paper2_12m_b', 'Paper 2 (b) · 12 marks (levels)']
  ];

  function html(p) {
    var opts = QUESTION_TYPES.map(function (t) {
      return '<option value="' + t[0] + '"' + (p.questionType === t[0] ? ' selected' : '') + '>' + t[1] + '</option>';
    }).join('');
    var h = '<section class="am-tool" data-am-root>';
    h += '<header><p class="kicker">Practice feedback · not an official grade</p><h1>AI marker</h1>' +
      '<p class="am-intro">Paste any exam answer and get marked against the Cambridge IGCSE Business (0264) rules: knowledge, application, analysis and evaluation. Marking happens on this device.</p></header>';
    h += '<div class="call warn am-disclaimer"><b>Practice feedback only — not an official grade.</b> ' +
      'The instant marker always works. The optional local AI downloads a Qwen 3 0.6B model once to this browser and is shared with the Business workspace.</div>';

    h += '<div id="ec-ai-bg-banner" class="am-bg panel" style="display:none">' +
      '<b id="ec-ai-bg-size">Preparing Qwen 3 0.6B (~650 MB)…</b> <span id="ec-ai-bg-device">' + esc(aiReason()) + '</span>' +
      '<p id="ec-ai-bg-help">Downloading in the background — you can still mark immediately with the Instant Examiner.</p></div>';

    h += '<section class="am-card panel" data-am-card data-state="missing">' +
      '<div class="am-card-main"><p class="kicker">Local AI marking</p><h2 data-am-title>Loading the marker…</h2>' +
      '<p class="am-card-note" data-am-note>Answers are marked on your device with the Cambridge 0264 rules. Nothing is sent anywhere.</p>' +
      '<div class="am-bar" data-am-bar hidden><i></i></div></div>' +
      '<div class="am-act"><button type="button" class="btn small" id="ec-ai-dl" data-am-download>Download local AI</button>' +
      '<span class="seg" data-am-mode><button type="button" data-v="local">Local AI</button><button type="button" data-v="instant">Instant</button></span>' +
      '<small data-am-size>Qwen 3 0.6B, about 650 MB, once. The same model and cache are used across the site.</small></div>' +
      '<progress id="ec-ai-progress" max="100" value="0"></progress></section>';

    h += '<section class="am-form panel">' +
      '<label class="am-label" for="ec-ai-answer">Your answer <textarea id="ec-ai-answer" data-am-answer rows="9" placeholder="Paste your full exam answer here (2–12 mark question)…">' + esc(p.answer || '') + '</textarea></label>' +
      '<div class="am-row"><label class="am-label">Question type <select id="ec-ai-type" data-am-type>' + opts + '</select></label>' +
      '<span class="am-status" data-am-wc></span></div>' +
      '<details class="am-context"' + (p.questionText || p.caseMainStem || p.modelAnswer ? ' open' : '') + '><summary>Optional: question text, case facts and model answer (improve accuracy)</summary><div>' +
      '<label class="am-label">Question text<input id="ec-ai-q" type="text" data-am-q value="' + esc(p.questionText || '') + '" placeholder="e.g. Explain two benefits of division of labour…"></label>' +
      '<label class="am-label">Case facts for application (comma separated)<input id="ec-ai-app" type="text" data-am-app value="' + esc(Array.isArray(p.validAppWords) ? p.validAppWords.join(', ') : (p.validAppWords || '')) + '" placeholder="e.g. mill, loggers, £250,000, 4%"></label>' +
      '<label class="am-label">Case main stem<textarea id="ec-ai-case" data-am-case rows="3" placeholder="Paste the case scenario facts…">' + esc(p.caseMainStem || '') + '</textarea></label>' +
      '<label class="am-label">Model answer / mark scheme extract<textarea id="ec-ai-model" data-am-model rows="3" placeholder="Paste the official model answer or key mark-scheme points…">' + esc(p.modelAnswer || '') + '</textarea></label>' +
      '</div></details>' +
      '<div class="am-actions"><button type="button" class="btn" id="ec-ai-run" data-am-mark>Mark my answer</button>' +
      '<span class="am-status" role="status" data-am-status></span></div>' +
      '<div id="ec-ai-stream" aria-live="polite"></div>' +
      '<div id="ec-ai-file-notice" class="call warn" hidden>Open this page over HTTP/HTTPS to download browser AI models — browsers block the model loader on file:// URLs.</div>' +
      '</section>' +
      '<div class="am-result" data-am-result aria-live="polite"></div>' +
      '<nav class="am-foot"><a class="chip" href="#practice">Exam practice</a><a class="chip" href="#tools">All tools</a></nav>' +
      '</section>';
    return h;
  }

  function aiReason() {
    return (window.EC && window.EC.ai && typeof window.EC.ai.reason === 'function') ? window.EC.ai.reason() : 'Checking this device…';
  }

  /* ---------- result ---------- */

  function list(title, arr) {
    if (!arr || !arr.length) return '';
    var h = '<div class="am-sec"><h3>' + esc(title) + '</h3><ul>';
    for (var i = 0; i < arr.length; i++) h += '<li>' + esc(arr[i]) + '</li>';
    return h + '</ul></div>';
  }

  /* One plain line under the score when local AI is selected but the engine
   * fell back to the Instant Examiner (e.g. the model is not loaded yet). */
  function localFailNote(r) {
    var A = window.EC && window.EC.ai;
    var st = A && typeof A.state === 'function' ? A.state() : null;
    if (!r || r.isAiEvaluated || !st || st.localAiRequested !== true) return '';
    var reason = r.localAiNote;
    return '<p class="am-card-note">Marked by the Instant Examiner — local AI: ' + esc(reason || '') + '</p>';
  }

  function resultHtml(r) {
    if (!r) return '<div class="call warn">Marking failed. Please try again — the Instant Examiner is always available.</div>';
    var ao = r.aoBreakdown || {}, names = [
      ['ao1', 'AO1 · Knowledge'], ['ao2', 'AO2 · Application'],
      ['ao3', 'AO3 · Analysis'], ['ao4', 'AO4 · Evaluation']
    ];
    var h = '<section class="panel" style="padding:18px 20px;display:grid;gap:14px">';
    h += '<div class="am-score"><div><p class="kicker">' + esc(r.isAiEvaluated ? 'Local AI + Cambridge caps' : 'Instant Examiner') + '</p>' +
      '<b>' + esc(r.totalScore) + ' / ' + esc(r.maxMarks) + '</b> <span>(' + esc(r.percentage) + '%)</span></div>' +
      '<span class="tag">' + esc(r.level || '') + '</span></div>';
    h += localFailNote(r);
    h += '<p class="am-card-note">' + esc(r.levelDescription || (r.isAiEvaluated ? 'Local AI assisted, with the examiner caps enforced.' : 'Cambridge 0264 rule engine.')) + '</p>';
    h += '<div class="am-ao">';
    for (var i = 0; i < names.length; i++) {
      var a = ao[names[i][0]] || { score: 0, max: 0, feedback: '' };
      var pct = a.max ? Math.round(a.score / a.max * 100) : 0;
      h += '<div><span>' + names[i][1] + '</span><b>' + esc(a.score) + ' / ' + esc(a.max) + '</b>' +
        '<span class="meter"><i style="--v:' + pct + '%"></i></span>' +
        (a.feedback ? '<small>' + esc(a.feedback) + '</small>' : '') + '</div>';
    }
    h += '</div>';
    /* Mark by mark: the words that earned each mark, copied from the answer,
       and one line for every mark that was not awarded. */
    var awarded = r.marksAwarded || [];
    if (awarded.length) {
      h += '<div><strong>Mark by mark — the words that earned each mark</strong>' +
        '<p class="am-card-note" style="margin:4px 0 8px">Each quote is copied exactly from your answer. A mark with no quote is not awarded.</p>' +
        '<ol class="am-marks">';
      for (var ma = 0; ma < awarded.length; ma++) {
        var row = awarded[ma];
        h += '<li><b>' + esc(row.ao) + ' +' + esc(row.mark) + '</b>' +
          '<blockquote>' + esc(row.quote) + '</blockquote>' +
          '<small>' + esc(row.why) + '</small></li>';
      }
      h += '</ol></div>';
    }
    var withheld = r.marksWithheld || [];
    if (withheld.length) {
      h += '<div><strong>Marks withheld — what was missing</strong><ul class="am-held" style="margin:6px 0 0;padding-left:20px">';
      for (var mw = 0; mw < withheld.length; mw++) h += '<li>' + esc(withheld[mw]) + '</li>';
      h += '</ul></div>';
    }
    h += list('Strengths', r.strengths) + list('How to reach full marks', r.improvements);
    h += '<div class="call exam"><span class="lbl">Examiner feedback</span><p style="margin:6px 0 0">' + esc(r.examinerNotes || r.feedback || '') + '</p></div>';
    if (r.paragraphAudits && r.paragraphAudits.length) {
      h += '<details><summary>Paragraph-by-paragraph audit</summary><ul style="padding-left:20px">';
      for (var p = 0; p < r.paragraphAudits.length; p++) {
        var pa = r.paragraphAudits[p];
        h += '<li>P' + esc(pa.paragraph_number) + ': ' + esc(pa.subtotal) + '/3 — ' + esc(pa.critique) + '</li>';
      }
      h += '</ul></details>';
    }
    var rules = r.ruleEnforcement || {};
    if (rules.ruleNotes && rules.ruleNotes.length) h += detailsList('Rules applied (AO caps, duplicates, case facts)', rules.ruleNotes);
    if (r.modelAnswerSnippet) h += '<details><summary>Model answer / mark scheme extract</summary><p>' + esc(r.modelAnswerSnippet) + '</p></details>';
    h += '<p class="am-card-note">Practice feedback generated on this device. It is not an official Cambridge grade or examiner judgement.</p></section>';
    return h;
  }

  function detailsList(title, arr) {
    var h = '<details><summary>' + esc(title) + '</summary><ul style="padding-left:20px">';
    for (var i = 0; i < arr.length; i++) h += '<li>' + esc(arr[i]) + '</li>';
    return h + '</ul></details>';
  }

  /* ---------- module ---------- */

  window.LearnTools['ai-marker'] = {
    title: 'AI marker',
    render: function (host, params) {
      if (!host) return;
      injectStyle();
      var p = params || {};
      host.innerHTML = html(p);

      function q(sel) { return host.querySelector(sel); }
      var answerEl = q('[data-am-answer]'), typeEl = q('[data-am-type]'),
        qEl = q('[data-am-q]'), appEl = q('[data-am-app]'),
        caseEl = q('[data-am-case]'), modelEl = q('[data-am-model]'),
        statusEl = q('[data-am-status]'), wcEl = q('[data-am-wc]'),
        card = q('[data-am-card]'), titleEl = q('[data-am-title]'),
        noteEl = q('[data-am-note]'), bar = q('[data-am-bar]'),
        sizeEl = q('[data-am-size]'), modeEl = q('[data-am-mode]'),
        dlBtn = q('[data-am-download]'), markBtn = q('[data-am-mark]'),
        resultEl = q('[data-am-result]');

      function status(s) { text(statusEl, s); }
      function words() {
        var t = val(answerEl).trim();
        return t ? t.split(/\s+/).length : 0;
      }
      function wordCount() { text(wcEl, words() + ' words'); }

      var marking = '';
      function paint(state) {
        var A = window.EC && window.EC.ai;
        if (!A) {
          text(titleEl, 'Loading the marker…');
          dlBtn.hidden = true;
          modeEl.hidden = true;
          bar.hidden = true;
          return;
        }
        var st = state || (A.state ? A.state() : null) || {};
        var ready = !!A.isReady(), loading = !!A.isLoading();
        card.setAttribute('data-state', ready ? 'ready' : loading ? 'loading' : 'missing');
        text(titleEl, ready ? 'Local AI ready' : loading ? 'Downloading the local AI…' : 'Instant marking is ready. Download the local AI for deeper feedback.');
        text(noteEl, loading ? String(st.status || '').replace(/^Local AI:\s*/, '') :
          'Answers are marked on your device with the Cambridge 0264 rules. Nothing is sent anywhere.' + (A.reason ? ' ' + A.reason() : ''));
        dlBtn.hidden = ready || loading;
        modeEl.hidden = false;
        var localRequested = !!(st && st.localAiRequested === true);
        var buttons = modeEl.querySelectorAll('button[data-v]');
        for (var i = 0; i < buttons.length; i++) {
          var isLocal = buttons[i].getAttribute('data-v') === 'local';
          buttons[i].classList.toggle('is-on', isLocal ? localRequested : !localRequested);
          buttons[i].disabled = isLocal && !ready;
        }
        sizeEl.hidden = ready;
        bar.hidden = !loading;
        bar.querySelector('i').style.setProperty('--v', Math.max(0, Math.min(100, Number(st.percent) || 0)) + '%');
      }

      function payload() {
        var t = val(typeEl) || 'paper1_8m';
        var marks = /12m/.test(t) ? 12 : (/8m/.test(t) ? 8 : (/6m/.test(t) ? 6 : (/4m/.test(t) ? 4 : 2)));
        var keys = val(appEl).split(',').map(function (x) { return x.trim(); }).filter(Boolean);
        var stem = val(caseEl), qtext = val(qEl), model = val(modelEl);
        return {
          questionId: 'learn-ai-marker',
          answer: val(answerEl),
          markValue: marks, mark_value: marks,
          questionType: t,
          paper: /^paper2/.test(t) ? 2 : 1,
          questionText: qtext, question_text: qtext,
          caseStem: stem, caseMainStem: stem, scenario_stem: stem, case_stem: stem,
          modelAnswer: model, model_answer: model,
          markScheme: {}, mark_scheme: {},
          validAppWords: keys, qwen_marking_keys: { valid_app_words: keys }
        };
      }

      wordCount();
      answerEl.addEventListener('input', wordCount);
      mounts.push({ host: host, paint: paint });
      paint(window.EC && window.EC.ai && window.EC.ai.state ? window.EC.ai.state() : null);
      loadMarker().then(function () {
        paint(window.EC.ai.state ? window.EC.ai.state() : null);
      }, function (err) {
        text(titleEl, 'Instant marking is ready.');
        status((err && err.message) || 'The marker did not load.');
      });

      dlBtn.addEventListener('click', function () {
        function start() {
          var A = window.EC && window.EC.ai;
          if (!A) { status('The marker is still loading.'); return; }
          if (A.isBusy && A.isBusy()) { status('The local AI is already marking an answer.'); return; }
          /* The engine downloads only when the user asks for it. */
          A.load();
          paint(A.state ? A.state() : null);
        }
        if (!markerReady()) loadMarker().then(start, function (err) { status((err && err.message) || 'The marker did not load.'); });
        else start();
      });

      modeEl.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('button[data-v]') : null;
        if (!b || b.disabled) return;
        var next = b.getAttribute('data-v');
        if (!markerReady()) { loadMarker().then(apply, function (err) { status((err && err.message) || 'The marker did not load.'); }); }
        else apply();
        function apply() {
          window.EC.ai.setMode(next);
          paint(window.EC.ai.state ? window.EC.ai.state() : null);
        }
      });

      markBtn.addEventListener('click', function () {
        if (!val(answerEl).trim()) { status('Paste an answer first.'); return; }
        var A = window.EC && window.EC.ai;
        marking = (A && A.isReady() && A.getMode && A.getMode() !== 'instant')
          ? 'The local AI is marking your answer… this can take a minute.'
          : 'Marking…';
        status(marking);
        markBtn.disabled = true;
        loadMarker().then(function () {
          /* autoMark is synchronous in instant mode, a promise in local mode. */
          return Promise.resolve(window.EC.autoMark(payload()));
        }).then(function (r) {
          resultEl.innerHTML = resultHtml(r);
          status(r && r.isAiEvaluated ? 'Marked with the local AI and the Cambridge caps.' : 'Marked with the instant examiner.');
        }, function (err) {
          resultEl.innerHTML = resultHtml(null);
          status((err && err.message) || 'The answer could not be marked. Try again.');
        }).then(function () { marking = ''; markBtn.disabled = false; });
      });
    }
  };
})();
