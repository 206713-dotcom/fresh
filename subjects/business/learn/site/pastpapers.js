/* EcBiz Business: verified Cambridge past-paper questions in the study site.
   Browse paper -> session/year -> question, show the official case context and
   PDF links, and hand the answer card to the shared practice marking flow.

   Data: LearnData.load('verified-questions' | 'verified-p1-cases' |
   'verified-p2-cases') (data/gz/*.json.gz first, plain JSON fallback). All three
   gz mirrors exist. If LearnData is not on the page, the plain JSON files are
   fetched directly. Nothing is invented: every shown question, case and link
   comes from those files.

   Marking is NOT implemented here. The answer card is rendered by
   BizPractice.questionHtml when available and wired with BizPractice.wire, so
   EC.autoMark and every shared practice feature remain in one place. onSelect
   publishes the selected question payload for the practice owner to wire
   extra shared flows (history, points, overrides). No eval, no dependencies. */
(function () {
  'use strict';
  if (window.BizPastPapers) return;

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var para = function (s) {
    return String(s == null ? '' : s).split(/\n+/).filter(function (p) { return p.trim(); })
      .map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  };
  var num = function (v, d) { var n = Number(v); return isFinite(n) ? n : (d || 0); };
  var isObj = function (v) { return !!v && typeof v === 'object' && !Array.isArray(v); };
  var paperOf = function (vq) { return num(vq && vq.paper, 1) === 2 ? 2 : 1; };
  var BP = function () { return window.BizPractice || null; };
  var DATA_NAMES = ['verified-questions', 'verified-p1-cases', 'verified-p2-cases'];

  /* Proper nouns from the case become AO2 application words, as in the
     original verified-paper adapter (js/views/paper1.js). This is data
     shaping only; the examiner itself stays in practice.js / EC.autoMark. */
  var STOP = {
    the: 1, and: 1, for: 1, with: 1, that: 1, this: 1, from: 1, into: 1,
    have: 1, has: 1, are: 1, was: 1, were: 1, not: 1, each: 1, than: 1,
    then: 1, they: 1, their: 1, which: 1, will: 1, business: 1,
    businesses: 1, company: 1, companies: 1, mark: 1, one: 1, two: 1,
    allowed: 1, need: 1, needed: 1, type: 1
  };
  var MODEL_NOTE = 'Refer to the official Cambridge mark scheme PDF linked in the case panel for indicative content.';

  var state = {
    host: null, opts: {}, gen: 0, unbind: null, wired: false,
    data: null, all: [], byId: Object.create(null),
    paper: 'all', session: 'all', selected: null, payload: null,
    selectSubs: [], markSubs: []
  };

  /* ---------- data access ---------- */
  function load(name) {
    var LD = window.LearnData;
    if (LD && typeof LD.load === 'function') {
      try { return Promise.resolve(LD.load(name)); } catch (e) { /* fall through */ }
    }
    return fetch('../data/' + name + '.json').then(function (r) {
      if (!r.ok) throw new Error(name + ' ' + r.status);
      return r.json();
    });
  }

  function safeUrl(u) {
    var s = String(u == null ? '' : u).trim();
    if (!/^https?:\/\/[^\s]+$/i.test(s)) return '';
    try {
      var url = new URL(s);
      return url.protocol === 'https:' || url.protocol === 'http:' ? s : '';
    } catch (e) { return s; }
  }

  /* Same key construction as the legacy verified adapter:
     P1 = paper_code|year|series|Q<number>, P2 = paper_code|year|series. */
  function caseFor(vq) {
    if (!vq || !state.data) return null;
    var m = /^(\d+)/.exec(String(vq.question || ''));
    var n = m ? m[1] : '1';
    var key = paperOf(vq) === 1
      ? [vq.paper_code, vq.year, vq.series, 'Q' + n].join('|')
      : [vq.paper_code, vq.year, vq.series].join('|');
    var bank = paperOf(vq) === 1 ? state.data.p1 : state.data.p2;
    return (bank && bank[key]) || null;
  }

  function fullContext(vq, cs) {
    if (!cs) return String(vq.case_context || 'General Cambridge business scenario.');
    var parts = [cs.businessTitle, cs.mainCase, cs.table];
    (cs.appendices || []).forEach(function (app) {
      parts.push((app.label || '') + ':\n' + (app.body || ''));
    });
    if (vq.case_context) parts.push(vq.case_context);
    return parts.filter(Boolean).join('\n\n');
  }

  function appWords(vq, cs) {
    var source = [(cs && cs.businessTitle), (cs && cs.mainCase), vq.case_context]
      .filter(Boolean).join(' ');
    var words = String(source).match(/\b[A-Z][A-Za-z0-9&]{2,}\b/g) || [], out = [];
    for (var i = 0; i < words.length; i++) {
      var w = words[i], low = w.toLowerCase();
      if (!STOP[low] && out.indexOf(w) < 0) out.push(w);
      if (out.length >= 12) break;
    }
    return out;
  }

  /* The shape BizPractice.questionHtml / wire / payload already understand. */
  function scenarioFor(vq) {
    var cs = caseFor(vq);
    var terms = [String(vq.question_paraphrase || vq.question || 'Knowledge of the syllabus topic.')];
    if (vq.case_context) terms.push(String(vq.case_context));
    return {
      scenario_id: 'VQ_' + vq.id,
      unit: String(vq.unit || ''),
      scenario_stem: fullContext(vq, cs),
      verified: vq,
      caseStudy: cs,
      questions: [{
        part: 'a',
        mark_value: num(vq.marks, 0),
        question_text: String(vq.question_paraphrase || vq.question || 'Question'),
        mark_scheme: { knowledge_max_2: terms },
        model_answer: MODEL_NOTE,
        qwen_marking_keys: { valid_app_words: appWords(vq, cs) }
      }]
    };
  }

  function qidOf(sc, q) {
    var P = BP();
    if (P && typeof P.qid === 'function') return P.qid(sc, q);
    return sc.scenario_id + ':' + (q.part || q.number || 'a');
  }

  function indexAll() {
    state.byId = Object.create(null);
    state.all.forEach(function (vq) {
      if (!vq || vq.id == null) return;
      var sc = scenarioFor(vq), q = sc.questions[0];
      state.byId[qidOf(sc, q)] = [sc, q, paperOf(vq)];
    });
  }

  /* Drop-in lookup for BizPractice.wire(root, find, onMarked). */
  function find(id) { return state.byId[String(id)] || null; }

  /* The stable inner container BizPractice.wire listens on. It is replaced
     only by a new render(), so a retry cannot leave two marking listeners. */
  function wireRoot() {
    return (state.host && state.host.querySelector('[data-pp-detail]')) || state.host;
  }

  function payloadFor(vq) {
    if (!vq) return null;
    var sc = scenarioFor(vq), q = sc.questions[0];
    return {
      source: 'verified',
      id: vq.id,
      qid: qidOf(sc, q),
      scenarioId: sc.scenario_id,
      paper: paperOf(vq),
      marks: num(vq.marks, 0),
      unit: sc.unit,
      questionText: q.question_text,
      caseStem: sc.scenario_stem,
      verified: vq,
      caseStudy: sc.caseStudy,
      scenario: sc,
      question: q,
      root: wireRoot(),
      find: find
    };
  }

  /* ---------- selection / subscriptions ---------- */
  function emitSelect() {
    state.payload = state.selected ? payloadFor(state.selected) : null;
    state.selectSubs.slice().forEach(function (f) {
      try { f(state.payload); } catch (e) { /* a listener must not break the UI */ }
    });
  }
  function emitMarked(id, result) {
    state.markSubs.slice().forEach(function (f) {
      try { f(id, result); } catch (e) { /* as above */ }
    });
  }
  function onSelect(cb) {
    if (typeof cb !== 'function') return function () { };
    state.selectSubs.push(cb);
    wirePractice(); /* also covers a practice script that loaded after render() */
    if (state.payload) { try { cb(state.payload); } catch (e) { } }
    return function () {
      var i = state.selectSubs.indexOf(cb);
      if (i > -1) state.selectSubs.splice(i, 1);
    };
  }
  function onMarked(cb) {
    if (typeof cb !== 'function') return function () { };
    state.markSubs.push(cb);
    return function () {
      var i = state.markSubs.indexOf(cb);
      if (i > -1) state.markSubs.splice(i, 1);
    };
  }

  /* ---------- browsing ---------- */
  function sessionKey(vq) { return String(vq.year || '') + '|' + String(vq.series || ''); }
  function sessionLabel(key) {
    var parts = String(key).split('|');
    return (parts[0] || 'Unknown year') + ' · ' + (parts[1] || 'Unknown series');
  }
  /* Display-only question label: "1a)" / "1a" -> "1(a)", leaving already
     bracketed "2(b)" / "2(b)(i)" and non-question strings untouched. Raw
     vq.question and caseFor's /^(\\d+)/ lookup are never mutated. */
  function qPartLabel(q) {
    var s = String(q == null || q === '' ? 'Question' : q).trim();
    s = s.replace(/^(\d+)\s*([a-zA-Z])\s*\)/, '$1($2)');
    s = s.replace(/^(\d+)([a-zA-Z])(?=\s|$|\[|·)/, '$1($2)');
    return s;
  }
  function availableSessions() {
    var out = [], seen = Object.create(null);
    state.all.forEach(function (vq) {
      if (!vq) return;
      if (state.paper !== 'all' && paperOf(vq) !== num(state.paper, 0)) return;
      var k = sessionKey(vq);
      if (!seen[k]) { seen[k] = 1; out.push(k); }
    });
    return out.sort(function (a, b) { return b.localeCompare(a); });
  }
  function visibleQuestions() {
    return state.all.filter(function (vq) {
      if (!vq || vq.id == null) return false;
      if (state.paper !== 'all' && paperOf(vq) !== num(state.paper, 0)) return false;
      return state.session === 'all' || sessionKey(vq) === state.session;
    });
  }
  function ensureSelection(list) {
    if (!list.length) { state.selected = null; return; }
    var keep = list.some(function (v) { return state.selected && v.id === state.selected.id; });
    if (!keep) state.selected = list[0];
  }

  function htmlPapers() {
    var counts = { all: state.all.length, 1: 0, 2: 0 };
    state.all.forEach(function (v) { if (v) counts[paperOf(v)]++; });
    var opts = [['all', 'All papers', counts.all], [1, 'Paper 1', counts[1]], [2, 'Paper 2', counts[2]]];
    return '<div class="pp-step"><p class="kicker">1 · Paper</p><div class="seg" role="group" aria-label="Paper">' +
      opts.map(function (o) {
        return '<button type="button" data-pp="paper" data-v="' + esc(o[0]) + '"' +
          (String(state.paper) === String(o[0]) ? ' class="is-on" aria-pressed="true"' : ' aria-pressed="false"') +
          '>' + esc(o[1]) + ' <small>(' + o[2] + ')</small></button>';
      }).join('') + '</div></div>';
  }
  function htmlSessions() {
    var keys = availableSessions();
    if (state.session !== 'all' && keys.indexOf(state.session) < 0) state.session = 'all';
    return '<div class="pp-step"><p class="kicker">2 · Session / year</p><div class="pp-chips" role="group" aria-label="Session">' +
      '<button type="button" class="chip wrap' + (state.session === 'all' ? ' is-on' : '') + '" data-pp="session" data-v="all">All sessions</button>' +
      keys.map(function (k) {
        return '<button type="button" class="chip wrap' + (state.session === k ? ' is-on' : '') +
          '" data-pp="session" data-v="' + esc(k) + '">' + esc(sessionLabel(k)) + '</button>';
      }).join('') + '</div></div>';
  }
  function htmlQuestions(list) {
    if (!list.length) return '<p class="def-wait">No verified questions in this view.</p>';
    /* Every chip names the paper and the session: "2025 May/Jun P1 1(a) 2 marks",
       so twenty "1(a) 2 marks" buttons can be told apart. */
    function label(v) {
      var parts = String(sessionKey(v)).split('|');
      var year = parts[0] || '', series = String(parts[1] || '').replace(/^\d{4}\s*/, '');
      var p = paperOf(v);
      return [year, series, p ? 'P' + p : '', qPartLabel(v.question)].filter(Boolean).join(' ') +
        ' · ' + num(v.marks, 0) + ' marks';
    }
    return '<div class="pp-chips pp-qlist" role="group" aria-label="Questions">' + list.map(function (v) {
      var on = state.selected && state.selected.id === v.id;
      return '<button type="button" class="chip wrap' + (on ? ' is-on' : '') + '" data-pp="question" data-v="' + esc(v.id) + '"' +
        (on ? ' aria-current="true"' : '') + ' title="' + esc(label(v)) + '">' + esc(label(v)) + '</button>';
    }).join('') + '</div>';
  }

  function pdfLinks(vq) {
    var links = [];
    var qpdf = safeUrl(vq.question_pdf), mpdf = safeUrl(vq.mark_scheme_pdf), ipdf = safeUrl(vq.insert_pdf);
    if (qpdf) links.push('<a class="btn small" href="' + esc(qpdf) + '" target="_blank" rel="noopener noreferrer">Question paper PDF ↗</a>');
    if (mpdf) links.push('<a class="chip" href="' + esc(mpdf) + '" target="_blank" rel="noopener noreferrer">Mark scheme PDF ↗</a>');
    if (ipdf) links.push('<a class="chip" href="' + esc(ipdf) + '" target="_blank" rel="noopener noreferrer">Case insert PDF ↗</a>');
    return links.length ? '<div class="hm-row" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' + links.join('') + '</div>' : '';
  }

  function contextHtml(vq, cs) {
    var out = [];
    if (cs) {
      if (cs.businessTitle) out.push('<p><b>' + esc(cs.businessTitle) + '</b></p>');
      if (cs.mainCase) out.push(para(cs.mainCase));
      if (cs.table) out.push('<pre style="white-space:pre-wrap;overflow-x:auto">' + esc(cs.table) + '</pre>');
      (cs.appendices || []).forEach(function (app) {
        var body = app.body != null ? app.body : app.content;
        out.push('<details class="bt-box"><summary>' + esc(app.label || 'Appendix') + '</summary>' +
          '<pre style="white-space:pre-wrap;overflow-x:auto">' + esc(body || '') + '</pre></details>');
      });
    }
    var extra = String(vq.case_context || '').trim();
    if (extra && (!cs || String(cs.mainCase || '').trim() !== extra)) out.push(para(extra));
    return out.length ? out.join('') : '<p class="def-wait">Refer to the official question paper PDF for the case context.</p>';
  }

  function fallbackQuestion(sc, q, paper) {
    var id = qidOf(sc, q);
    return '<div class="wq panel" data-wq="' + esc(id) + '"><div class="wq-top"><span class="tag">Paper ' + paper +
      ' · ' + esc(num(q.mark_value, 0)) + ' marks</span></div><p class="wq-q"><b>(a)</b> ' + esc(q.question_text) +
      ' <span class="mk">[' + esc(num(q.mark_value, 0)) + ']</span></p>' +
      '<textarea rows="5" aria-label="Your answer" placeholder="Write your answer here…"></textarea>' +
      '<div class="wq-row"><button type="button" class="btn small" data-wq-mark disabled>Mark my answer</button>' +
      '<span class="wq-status">Marking needs the practice module on this page.</span></div></div>';
  }

  function htmlDetail() {
    var vq = state.selected;
    if (!vq) {
      return '<div class="bt-empty panel"><h2>No verified questions in this view</h2>' +
        '<p>Try another paper or session, or reset the filters.</p>' +
        '<button type="button" class="btn small" data-pp="reset">Reset filters</button></div>';
    }
    var paper = paperOf(vq), cs = caseFor(vq), sc = scenarioFor(vq), q = sc.questions[0];
    var P = BP(), withMarking = !!(P && typeof P.questionHtml === 'function');
    var html = '<section class="case-box panel"><div class="case-head"><h2>' +
      esc((cs && cs.businessTitle) || 'Official case study') + '</h2><span class="tag">' +
      esc(vq.syllabus || '') + ' · ' + esc(vq.paper_code || '') + ' · ' + esc(vq.series || '') + ' ' + esc(vq.year || '') +
      '</span></div>' + contextHtml(vq, cs) + pdfLinks(vq) + '</section>';
    html += '<section style="display:grid;gap:10px;margin-top:14px"><div class="case-head">' +
      '<div><p class="kicker">' + esc(vq.unit || 'Official past paper') + '</p><h3 style="font:400 22px/1.2 var(--display);margin:4px 0">' +
      'Question ' + esc(vq.question ? qPartLabel(vq.question) : '') + ' · ' + esc(num(vq.marks, 0)) + ' marks</h3></div>' +
      '<span class="code-chip">' + esc(vq.id) + '</span></div>' +
      '<p class="hm-note">Practice only: the mark scheme shown here is indicative. Always check the official mark scheme PDF above.</p>';
    html += withMarking ? P.questionHtml(sc, q, paper) : fallbackQuestion(sc, q, paper);
    return html + '</section>';
  }

  function draw() {
    var host = state.host;
    if (!host || !state.data) return;
    var keys = availableSessions();
    if (state.session !== 'all' && keys.indexOf(state.session) < 0) state.session = 'all';
    var list = visibleQuestions();
    ensureSelection(list);
    var papers = host.querySelector('[data-pp-papers]'),
      sessions = host.querySelector('[data-pp-sessions]'),
      questions = host.querySelector('[data-pp-questions]'),
      detail = host.querySelector('[data-pp-detail]'),
      count = host.querySelector('[data-pp-count]');
    if (!papers || !sessions || !questions || !detail) return;
    papers.innerHTML = htmlPapers();
    sessions.innerHTML = htmlSessions();
    questions.innerHTML = htmlQuestions(list);
    detail.innerHTML = htmlDetail();
    if (count) count.textContent = list.length ? list.length + ' of ' + state.all.length + ' questions' : '';
    wirePractice();
  }

  function paint() {
    if (!state.host) return;
    state.host.innerHTML = '<div class="pp-root" style="display:grid;gap:14px">' +
      '<div class="panel bt-pad" style="display:grid;gap:12px"><div class="case-head"><div>' +
      '<p class="kicker">Past papers (verified)</p><h2 style="font:400 26px/1.2 var(--display);margin:4px 0 0">Browse verified Cambridge questions</h2></div>' +
      '<span class="tag" data-pp-count></span></div><div data-pp-papers></div><div data-pp-sessions></div>' +
      '<div class="pp-step"><p class="kicker">3 · Question</p><div data-pp-questions></div></div></div>' +
      '<div data-pp-detail></div></div>';
  }

  function wirePractice() {
    var root = wireRoot(), P = BP();
    if (!root || !state.data || state.wired || state.opts.autoWire === false) return;
    if (!P || typeof P.wire !== 'function') return;
    state.wired = true;
    /* All marking (EC.autoMark, result card, saved answers) stays in practice.js. */
    P.wire(root, find, emitMarked);
  }

  function onClick(e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-pp]') : null;
    if (!b || !state.host || !state.host.contains(b)) return;
    var a = b.getAttribute('data-pp'), v = b.getAttribute('data-v');
    if (a === 'retry') { render(state.host, state.opts); return; }
    if (a === 'reset') { state.paper = 'all'; state.session = 'all'; state.selected = null; draw(); emitSelect(); return; }
    if (a === 'paper') { state.paper = v || 'all'; state.session = 'all'; state.selected = null; draw(); emitSelect(); return; }
    if (a === 'session') { state.session = v || 'all'; state.selected = null; draw(); emitSelect(); return; }
    if (a === 'question') {
      var next = null;
      state.all.some(function (q) { if (q && String(q.id) === String(v)) { next = q; return true; } return false; });
      if (next) {
        state.selected = next;
        draw(); emitSelect();
        var detail = state.host.querySelector('[data-pp-detail]');
        if (detail && window.matchMedia && window.matchMedia('(max-width: 700px)').matches && detail.scrollIntoView) {
          detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  }

  function showFailure(host, err) {
    var msg = (err && err.message) || 'Something went wrong.';
    host.innerHTML = '<div class="bt-empty panel"><h2>The verified questions did not load</h2><p>' + esc(msg) +
      ' Check your connection and try again.</p><button type="button" class="btn small" data-pp="retry">Try again</button></div>';
  }

  /* ---------- public API ---------- */
  function render(host, opts) {
    if (!host || typeof host.innerHTML !== 'string') return function () { };
    opts = opts || {};
    if (typeof state.unbind === 'function') { state.unbind(); state.unbind = null; }
    var gen = ++state.gen;
    state.host = host; state.opts = opts; state.wired = false;
    state.data = null; state.all = []; state.byId = Object.create(null);
    state.selected = null; state.payload = null;
    state.paper = opts.paper === 1 || opts.paper === 2 ? opts.paper : 'all';
    state.session = opts.session ? String(opts.session) : 'all';
    host.innerHTML = '<p class="def-wait">Loading verified Cambridge past-paper questions…</p>';
    state.unbind = (function () {
      host.addEventListener('click', onClick);
      return function () { host.removeEventListener('click', onClick); };
    })();

    Promise.all(DATA_NAMES.map(load)).then(function (all) {
      if (gen !== state.gen) return;
      var qs = Array.isArray(all[0]) ? all[0] : [];
      var p1 = isObj(all[1]) ? all[1] : {};
      var p2 = isObj(all[2]) ? all[2] : {};
      if (!qs.length) {
        host.innerHTML = '<div class="bt-empty panel"><h2>No verified questions are available</h2>' +
          '<p>The question bank is empty. Check the data files and try again.</p>' +
          '<button type="button" class="btn small" data-pp="retry">Try again</button></div>';
        return;
      }
      state.data = { p1: p1, p2: p2 };
      state.all = qs.filter(function (v) { return isObj(v) && v.id != null; });
      indexAll();
      paint();
      draw();
      wirePractice();
      emitSelect();
    }, function (err) {
      if (gen === state.gen) showFailure(host, err);
    });

    return function () {
      if (typeof state.unbind === 'function') { state.unbind(); state.unbind = null; }
      if (state.host === host) { state.host = null; state.payload = null; }
    };
  }

  window.BizPastPapers = {
    render: render,
    onSelect: onSelect,
    onMarked: onMarked,
    find: find,
    getSelected: function () { return state.payload; },
    getRoot: function () { return state.host; },
    /* Only browse/data routes are owned here. The practice owner may pass
       autoWire:false to render() and call BizPractice.wire(root, find, cb). */
    dataNames: DATA_NAMES.slice()
  };
})();
