/* EcBiz Business: Official Past Papers mode switch inside main Paper 1 practice.

   Public API — window.BizPastPapersMode (every method is safe before mount):

     mount(host, opts) -> cleanup function
       Renders the segmented "Practice bank | Official past papers" switch and a
       body it owns; leaves the existing practice DOM untouched in practice mode.
       opts.mode            'practice' (default) | 'pastpapers'
       opts.paper           1 (default) | 2 | 'all' -> initial reader filter
       opts.practiceHost    element/selector hidden in past-papers mode;
       opts.practiceHosts   array of the same (defaults to host's existing nodes)
       opts.onSelect(payload)             per verified-question selection
       opts.onMarked(id, result, detail, sharedPayload)  forwarded from marking
       opts.autoWire        false skips BizPractice.wire (default true)
     setMode(mode) / getMode() / unmount()
     find(id)          read-only window.BizPastPapers.find passthrough
     getPayload(ans)   window.BizPractice.payload for the selected question
     resultHtml(r, q)  window.BizPractice.resultHtml passthrough
     dataNames()       the reader's real data file names (read-only)
     available()       { practice: bool, pastpapers: bool }

   Read-only by design: browsing, the 189 verified questions, the case files and
   the official question / mark-scheme / insert PDF links come from
   BizPastPapers.render / onSelect / find. Answering and marking stay in
   BizPractice (setHtml / questionHtml / wire / payload / resultHtml), so the
   timers, draft autosave, per-question history and examiner are the very same
   ones main practice uses. No marking logic, data file or shared module is
   edited here; every outside call is guarded. */
(function () {
  'use strict';
  if (window.BizPastPapersMode) return;

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* Same URL rule as the reader: only real http(s) links are ever put in href. */
  var safeUrl = function (u) {
    var s = String(u == null ? '' : u).trim();
    if (!/^https?:\/\/[^\s]+$/i.test(s)) return '';
    try {
      var url = new URL(s);
      return url.protocol === 'https:' || url.protocol === 'http:' ? s : '';
    } catch (e) { return s; }
  };
  var P = function () { return window.BizPractice || null; };
  var PP = function () { return window.BizPastPapers || null; };
  var closest = function (el, sel) {
    return el && typeof el.closest === 'function' ? el.closest(sel) : null;
  };

  var state = {
    host: null, opts: {}, mode: 'practice', gen: 0,
    switchEl: null, statusEl: null, bodyEl: null, papersEl: null, answerEl: null,
    targets: [], click: null,
    ppStop: null, ppUnselect: null,
    payload: null, sharedEl: null, unwire: null, lastResult: null
  };

  /* ---------- mode switch markup: existing learn classes only ---------- */
  function switchHtml(mode) {
    var btn = function (v, label) {
      var on = mode === v;
      return '<button type="button" data-ppm="' + v + '"' +
        (on ? ' class="is-on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + label + '</button>';
    };
    return '<div class="quiz-top pr-top" data-ppm-switch>' +
      '<span class="seg" role="group" aria-label="Practice question source">' +
      btn('practice', 'Practice bank') + btn('pastpapers', 'Official past papers') + '</span>' +
      '<span class="quiz-score" data-ppm-status></span></div>';
  }

  /* Official PDFs for the *selected verified question*. An empty insert (or
     any missing/invalid URL) is omitted, never rendered as an empty link. */
  function pdfLinks(vq) {
    if (!vq || typeof vq !== 'object') return '';
    var items = [
      ['Question paper PDF ↗', vq.question_pdf, 'btn small'],
      ['Mark scheme PDF ↗', vq.mark_scheme_pdf, 'chip'],
      ['Case insert PDF ↗', vq.insert_pdf, 'chip']
    ], out = [];
    items.forEach(function (it) {
      var url = safeUrl(it[1]);
      if (url) out.push('<a class="' + it[2] + '" href="' + esc(url) +
        '" target="_blank" rel="noopener noreferrer">' + it[0] + '</a>');
    });
    return out.length
      ? '<div class="hm-row" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' + out.join('') + '</div>'
      : '';
  }

  /* ---------- practice-bank visibility (restored exactly on switch back) ---------- */
  function resolveTargets(host, opts) {
    var out = [], seen = [];
    function add(v) {
      if (!v || v === host) return; /* never hide the switch or its own body */
      if (typeof v === 'string') {
        try { v = document.querySelector(v); } catch (e) { return; }
      }
      if (v.nodeType === 1) {
        if (seen.indexOf(v) < 0) { seen.push(v); out.push(v); }
      } else if (v.length && typeof v !== 'string') {
        for (var i = 0; i < v.length; i++) add(v[i]);
      }
    }
    if (opts.practiceHosts) {
      (Array.isArray(opts.practiceHosts) ? opts.practiceHosts : [opts.practiceHosts]).forEach(add);
    } else if (opts.practiceHost) add(opts.practiceHost);
    else Array.prototype.slice.call(host.children || host.childNodes || []).forEach(add);
    return out;
  }
  function hideTargets(on) {
    state.targets.forEach(function (el) {
      if (!el || !el.parentNode) return;
      if (on) {
        if (el.getAttribute && el.getAttribute('data-ppm-display') === null) {
          el.setAttribute('data-ppm-display', (el.style && el.style.display) || '');
          el.setAttribute('data-ppm-hidden', el.hidden ? '1' : '0');
        }
        el.hidden = true; /* works in every DOM; inline display covers authored CSS */
        if (el.style) el.style.display = 'none';
      } else if (el.getAttribute && el.getAttribute('data-ppm-display') !== null) {
        if (el.style) el.style.display = el.getAttribute('data-ppm-display') || '';
        el.hidden = el.getAttribute('data-ppm-hidden') === '1';
        el.removeAttribute('data-ppm-display');
        el.removeAttribute('data-ppm-hidden');
      }
    });
  }

  /* ---------- paint ---------- */
  function paintSwitch() {
    if (!state.switchEl || typeof state.switchEl.querySelectorAll !== 'function') return;
    var all = state.switchEl.querySelectorAll('[data-ppm]');
    for (var i = 0; i < all.length; i++) {
      var on = all[i].getAttribute('data-ppm') === state.mode;
      all[i].classList.toggle('is-on', on);
      all[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function paintStatus() {
    if (!state.statusEl) return;
    var p = state.payload;
    state.statusEl.textContent = state.mode !== 'pastpapers' ? ''
      : p ? 'Paper ' + (Number(p.paper) === 2 ? 2 : 1) + ' · ' + (Number(p.marks) || 0) + ' marks'
        : 'Choose a verified question';
  }
  /* The reader renders its own inert answer card (autoWire:false). Hide it so
     there is exactly one live card — the one wired through BizPractice below. */
  function hideReaderCard() {
    if (!state.papersEl || typeof state.papersEl.querySelectorAll !== 'function') return;
    var cards = state.papersEl.querySelectorAll('[data-pp-detail] [data-wq]');
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].hidden !== true) cards[i].hidden = true;
      if (cards[i].style) cards[i].style.display = 'none';
    }
  }

  /* ---------- shared practice answer card ---------- */
  function unwireAnswer() {
    if (typeof state.unwire === 'function') {
      try { state.unwire(); } catch (e) { }
    }
    state.unwire = null; state.sharedEl = null;
  }
  function answerFind(id) {
    if (window.BizPastPapers && typeof window.BizPastPapers.find === 'function') {
      var hit = window.BizPastPapers.find(id);
      if (hit) return hit;
    }
    var p = state.payload;
    return p && String(p.qid) === String(id) ? [p.scenario, p.question, p.paper] : null;
  }
  function onMarked(id, result, detail) {
    var p = state.payload;
    state.lastResult = result || null;
    var shared = null;
    if (window.BizPractice && typeof window.BizPractice.payload === 'function' && p) {
      try {
        shared = window.BizPractice.payload(p.scenario, p.question, p.paper,
          detail && detail.answer != null ? detail.answer : '');
      } catch (e) { }
    }
    if (state.answerEl && window.BizPractice && typeof window.BizPractice.resultHtml === 'function' && result) {
      var box = state.answerEl.querySelector('[data-ppm-review]');
      if (box) {
        /* The live result card below already owns the self-assessment control;
           this read-only feedback copy must not show a second, dead button. */
        try { box.innerHTML = window.BizPractice.resultHtml(result, (p && p.question) || {}, undefined, { selfAssess: false }); } catch (e) { }
        box.hidden = true;
        var chip = state.answerEl.querySelector('[data-ppm-review-toggle]');
        if (chip) { chip.hidden = false; chip.textContent = 'Marking feedback'; }
      }
    }
    paintStatus();
    var cb = state.opts.onMarked;
    if (typeof cb === 'function') {
      try { cb(id, result, detail, shared); } catch (e) { }
    }
  }
  function renderAnswer() {
    var el = state.answerEl, p = state.payload;
    if (!el) return;
    unwireAnswer();
    if (!p) {
      el.innerHTML = '<p class="def-wait">Choose a verified question above to write an answer here.</p>';
      return;
    }
    var vq = p.verified || {};
    var head = '<div class="panel bt-pad"><div class="case-head"><div>' +
      '<p class="kicker">Official past paper · shared practice flow</p>' +
      '<h3 style="font:400 20px/1.2 var(--display);margin:4px 0">Question ' +
      esc(p.questionText || vq.question || '') + '</h3></div>' +
      '<span class="code-chip">' + esc(p.id || p.qid || '') + '</span></div>' +
      pdfLinks(vq) + '<div class="hm-row" style="margin-top:8px">' +
      '<button type="button" class="chip" data-ppm-review-toggle hidden>Marking feedback</button>' +
      '</div></div>';
    el.innerHTML = head + '<div data-ppm-review hidden></div>';

    if (!window.BizPractice) {
      el.insertAdjacentHTML('beforeend',
        '<p class="def-wait">The practice module has not loaded, so answers cannot be marked yet.</p>');
      return;
    }
    /* A fresh child per selection: wire() listeners belong to that child and
       go away with it, so navigation cannot stack duplicate mark handlers. */
    var shared = document.createElement('div');
    shared.setAttribute('data-ppm-shared', '');
    el.appendChild(shared);
    state.sharedEl = shared;
    /* The reader's read-only find(id) is the canonical [scenario, question,
       paper] lookup; the selection payload is only the fallback. */
    var hit = answerFind(p.qid);
    var sc = (hit && hit[0]) || p.scenario;
    var q = (hit && hit[1]) || p.question;
    var paper = Number((hit && hit[2]) || p.paper) === 2 ? 2 : 1;
    try {
      /* The exact renderer main practice uses (layout bar, case, questionHtml,
         history panel, timers and draft hints). questionHtml is the fallback. */
      if (window.BizPractice && typeof window.BizPractice.setHtml === 'function') {
        shared.innerHTML = window.BizPractice.setHtml(sc, paper);
      } else if (window.BizPractice && typeof window.BizPractice.questionHtml === 'function') {
        shared.innerHTML = '<div class="bp-layout bp-stacked">' + window.BizPractice.questionHtml(sc, q, paper) + '</div>';
      } else {
        shared.innerHTML = '<p class="def-wait">The practice answer card is not available yet.</p>';
        return;
      }
    } catch (e) {
      shared.innerHTML = '<p class="def-wait">The practice answer card could not be drawn.</p>';
      return;
    }
    hideReaderCard();
    /* One marking path for both modes: EC.autoMark, resultHtml, drafts, timers,
       saved answers and past attempts all stay inside BizPractice.wire. */
    if (state.opts.autoWire !== false && window.BizPractice && typeof window.BizPractice.wire === 'function') {
      try { state.unwire = window.BizPractice.wire(shared, answerFind, onMarked); } catch (e) { state.unwire = null; }
    }
  }

  /* ---------- read-only delegation to the verified-paper reader ---------- */
  function onSelect(payload) {
    state.payload = payload || null;
    paintStatus();
    var cb = state.opts.onSelect;
    if (typeof cb === 'function') {
      try { cb(state.payload); } catch (e) { }
    }
    renderAnswer();
  }
  function ensurePastPapers() {
    if (state.ppStop || !state.papersEl) return;
    var R = window.BizPastPapers;
    if (!R || typeof R.render !== 'function') {
      state.papersEl.innerHTML = '<div class="bt-empty panel"><h2>Official past papers are not available yet</h2>' +
        '<p>The verified past-paper reader has not loaded on this page. Reload to try again.</p></div>';
      return;
    }
    var paper = state.opts.paper === 'all' ? 'all' : (Number(state.opts.paper) === 2 ? 2 : 1);
    var opts = { autoWire: false, paper: paper };
    try {
      state.ppStop = window.BizPastPapers.render(state.papersEl, opts);
      if (typeof window.BizPastPapers.onSelect === 'function') {
        state.ppUnselect = window.BizPastPapers.onSelect(onSelect);
      }
      /* onSelect replays the current payload; a reader that already loaded its
         data synchronously needs the same nudge (getSelected is read-only). */
      if (typeof window.BizPastPapers.getSelected === 'function') {
        var current = window.BizPastPapers.getSelected();
        if (current) onSelect(current);
      }
    } catch (e) {
      state.papersEl.innerHTML = '<div class="bt-empty panel"><h2>The past papers could not be opened</h2><p>' +
        esc((e && e.message) || 'Try again.') + '</p></div>';
    }
  }

  /* ---------- events / lifecycle ---------- */
  function onClick(e) {
    var t = e && e.target;
    if (!t || !state.host || typeof t.closest !== 'function') return;
    var b = closest(t, '[data-ppm]');
    if (b && state.host.contains(b)) {
      var mode = b.getAttribute('data-ppm');
      if (mode === 'practice' || mode === 'pastpapers') { e.preventDefault(); setMode(mode); return; }
    }
    var rv = closest(t, '[data-ppm-review-toggle]');
    if (rv && state.answerEl && state.answerEl.contains(rv)) {
      var box = state.answerEl.querySelector('[data-ppm-review]');
      if (box) {
        box.hidden = !box.hidden;
        rv.textContent = box.hidden ? 'Marking feedback' : 'Hide feedback';
      }
    }
  }
  function applyMode() {
    var on = state.mode === 'pastpapers';
    hideTargets(on);
    if (state.bodyEl) {
      state.bodyEl.hidden = !on;
      if (state.bodyEl.style) state.bodyEl.style.display = on ? '' : 'none';
    }
    paintSwitch(); paintStatus();
    if (on) ensurePastPapers();
  }
  function setMode(mode) {
    if (mode !== 'practice' && mode !== 'pastpapers') return state.mode;
    if (mode === state.mode) return state.mode;
    state.mode = mode;
    applyMode();
    return state.mode;
  }
  function unmount() {
    if (typeof state.ppUnselect === 'function') { try { state.ppUnselect(); } catch (e) { } }
    if (typeof state.ppStop === 'function') { try { state.ppStop(); } catch (e) { } }
    unwireAnswer();
    if (state.click && state.host && typeof state.host.removeEventListener === 'function') {
      try { state.host.removeEventListener('click', state.click); } catch (e) { }
    }
    [state.switchEl, state.bodyEl].forEach(function (el) {
      if (el && el.parentNode && typeof el.parentNode.removeChild === 'function') {
        try { el.parentNode.removeChild(el); } catch (e) { }
      }
    });
    hideTargets(false);
    state.host = null; state.opts = {}; state.mode = 'practice';
    state.switchEl = null; state.statusEl = null; state.bodyEl = null;
    state.papersEl = null; state.answerEl = null; state.targets = []; state.click = null;
    state.ppStop = null; state.ppUnselect = null;
    state.payload = null; state.lastResult = null;
  }
  function mount(host, opts) {
    if (!host || typeof host.innerHTML !== 'string') return function () { };
    unmount();
    opts = opts || {};
    var gen = ++state.gen;
    state.host = host; state.opts = opts;
    state.mode = opts.mode === 'pastpapers' ? 'pastpapers' : 'practice';
    state.targets = resolveTargets(host, opts);
    state.payload = null; state.lastResult = null;
    state.ppStop = null; state.ppUnselect = null;

    var tmp = document.createElement('div');
    tmp.innerHTML = switchHtml(state.mode) + '<div data-ppm-body></div>';
    state.switchEl = tmp.firstElementChild;
    state.bodyEl = tmp.querySelector('[data-ppm-body]');
    if (!state.switchEl || !state.bodyEl) return function () { };
    if (typeof host.insertBefore === 'function') host.insertBefore(state.switchEl, host.firstChild);
    else host.appendChild(state.switchEl);
    host.appendChild(state.bodyEl);
    state.statusEl = state.switchEl.querySelector('[data-ppm-status]');
    state.bodyEl.innerHTML = '<div data-ppm-papers></div>' +
      '<div data-ppm-answer style="display:grid;gap:10px;margin-top:14px"></div>';
    state.papersEl = state.bodyEl.querySelector('[data-ppm-papers]');
    state.answerEl = state.bodyEl.querySelector('[data-ppm-answer]');
    state.click = onClick;
    if (typeof host.addEventListener === 'function') host.addEventListener('click', onClick);
    if (!state.answerEl) return function () { unmount(); };
    applyMode();
    return function () { if (gen === state.gen) unmount(); };
  }

  window.BizPastPapersMode = {
    mount: mount,
    setMode: setMode,
    getMode: function () { return state.mode; },
    unmount: unmount,
    find: function (id) {
      return window.BizPastPapers && typeof window.BizPastPapers.find === 'function'
        ? window.BizPastPapers.find(id) : null;
    },
    getPayload: function (answer) {
      var p = state.payload;
      return p && window.BizPractice && typeof window.BizPractice.payload === 'function'
        ? window.BizPractice.payload(p.scenario, p.question, p.paper, answer || '') : null;
    },
    resultHtml: function (r, q) {
      return window.BizPractice && typeof window.BizPractice.resultHtml === 'function'
        ? window.BizPractice.resultHtml(r, q || {}) : '';
    },
    dataNames: function () {
      var R = PP();
      return R && Array.isArray(R.dataNames) ? R.dataNames.slice() : [];
    },
    available: function () {
      return { practice: !!P(), pastpapers: !!(PP() && typeof PP().render === 'function') };
    }
  };
})();
