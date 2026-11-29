/* EcBiz Business learn site: native "Sections and chapters" tool.
   Port of the Sections view in subjects/business/js/views/misc.js. Plain ES5:
   no framework, no build step, no embedded browsers, no eval or dynamic code.
   Data: LearnData.load('syllabus-sections', 'syllabus-static', 'one-page-sheets').
   Storage: LearnData.store('revised_topics') -> ecbiz_revised_topics, the same
   key and JSON-array format the workspace Sections view used for per-topic
   revise ticks. Navigation stays inside this site: tool hashes for sheets and
   compare, #practice for topic practice (using the same biz.pr defaults the
   study site reads). */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var LD = window.LearnData;
  var LT = window.LearnTools;
  var STYLE_ID = 'learn-sections-style';
  var REVISED_KEY = 'revised_topics';
  var RAW_REVISED = 'ecbiz_revised_topics';
  var SECTION_CODES = ['1', '2', '3', '4', '5', '6'];

  /* Consolidation documents from syllabus-sections.json (fallback for section 6). */
  var DOCS = {
    '1': 'https://docs.google.com/document/d/1vhY8qBmVvCjDHAq8BbR1SblXaNw8lv5hrxvEcioENOw/edit?tab=t.0',
    '2': 'https://docs.google.com/document/d/1CPrZbJA-8uhA_tP45FKHjo3pWFHPYnE2q7zL--IYPT8/edit?tab=t.0',
    '3': 'https://docs.google.com/document/d/1Qc3OYlT0VTAUUckaefMS7ynq3h41SvmqpdaZZBf_yWM/edit?tab=t.0',
    '4': 'https://docs.google.com/document/d/141lWIHYvK53CSvJDF9SfmAjYvqRA0MKgX_-ixOUT58A/edit?tab=t.0',
    '5': 'https://docs.google.com/document/d/1PdKDA-jKsDHv-ndiCXo4Ema7J-YQwkOznqjDIYWDlIs/edit?tab=t.0'
  };

  var VISUAL_LABELS = {
    '1': 'Factors of Production & Rewards',
    '2': 'People & Organisation Visuals',
    '3': 'Marketing & Strategy Visuals',
    '4': 'Operations & Break-Even Visuals',
    '5': 'Finance & Accounts Visuals',
    '6': 'Economy & Global Trade Visuals'
  };

  /* ---------- small helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }
  function param(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') { try { return params.get(key) || ''; } catch (e) { } }
    if (typeof params === 'string') {
      var parts = params.replace(/^#/, '').split(/[?&]/), i, at, k, v;
      for (i = 0; i < parts.length; i++) {
        at = parts[i].indexOf('=');
        if (at < 0) continue;
        try { k = decodeURIComponent(parts[i].slice(0, at)); v = decodeURIComponent(parts[i].slice(at + 1)); } catch (e) { continue; }
        if (k === key) return v;
      }
    } else if (typeof params === 'object') {
      return params[key] == null ? '' : String(params[key]);
    }
    return '';
  }
  /* Deep link may be passed as params, or already sit in the site hash. */
  function sectionParam(params) {
    var v = param(params, 'section');
    if (!v && location && location.hash) v = param(location.hash, 'section');
    return SECTION_CODES.indexOf(String(v)) >= 0 ? String(v) : '';
  }

  /* ---------- module-only styling; site classes do the heavy lifting ---------- */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.lsect{display:grid;gap:16px}',
      '.lsect .lsect-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.lsect .lsect-pills{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
      '.lsect .lsect-pills .chip{height:30px;padding:0 11px}',
      '.lsect .lsect-label{font:500 11px var(--display);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}',
      '.lsect .lsect-cards{display:grid;gap:16px}',
      '.lsect .lsect-card{padding:18px 20px;display:grid;gap:16px;scroll-margin-top:90px}',
      '.lsect .lsect-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,340px);gap:16px;align-items:start}',
      '.lsect .lsect-tags{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}',
      '.lsect .lsect-counts{font:400 12.5px var(--display);color:var(--ink-3);font-variant-numeric:tabular-nums}',
      '.lsect .lsect-title{font:400 27px/1.2 var(--display);color:var(--ink)}',
      '.lsect .lsect-strap{font:400 14.5px/1.5 var(--body);color:var(--ink-2);margin:6px 0 0;max-width:60ch}',
      '.lsect .lsect-opts{display:grid;gap:6px}',
      '.lsect .lsect-opt{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;align-items:center;text-align:left;padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:500 13px var(--display);cursor:pointer;text-decoration:none}',
      '.lsect .lsect-opt:hover{border-color:var(--accent);background:var(--tint)}',
      '.lsect .lsect-opt b{font-weight:500}',
      '.lsect .lsect-opt small{display:block;font:400 11px var(--display);color:var(--ink-3)}',
      '.lsect .lsect-opt.compare{border-color:rgba(176,64,80,.35);background:#fff5f5}',
      '.lsect .lsect-opt.summary{background:var(--fresh,#132c27);border-color:transparent;color:#e4eeb2}',
      '.lsect .lsect-opt.summary small{color:rgba(228,238,178,.75)}',
      '.lsect .lsect-opt.visual{border-color:rgba(180,120,40,.4);background:#fffaf0}',
      '.lsect .lsect-opt.doc{border-style:dashed}',
      '.lsect .lsect-keyhead{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:baseline;border-top:1px solid var(--line-2);padding-top:12px}',
      '.lsect .lsect-hint{font-size:12px;color:var(--ink-3)}',
      '.lsect .lsect-topics{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}',
      '.lsect .lsect-topic{display:flex;flex-direction:column;justify-content:space-between;gap:12px;padding:12px 13px;border:1px solid var(--line);border-radius:12px;background:#fff;cursor:pointer}',
      '.lsect .lsect-topic:hover{border-color:var(--accent);box-shadow:0 3px 10px rgba(10,36,64,.07)}',
      '.lsect .lsect-topic.revised{background:#f2faf5;border-color:rgba(22,147,90,.35)}',
      '.lsect .lsect-topic-top{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:8px}',
      '.lsect .lsect-topic h3{font:500 15px/1.3 var(--display);color:var(--ink);margin:0 0 6px}',
      '.lsect .lsect-topic.revised h3{text-decoration:line-through;opacity:.8}',
      '.lsect .lsect-concepts{font:400 12px/1.5 var(--body);color:var(--ink-2);margin:0 0 6px}',
      '.lsect .lsect-tcount{font:500 11px var(--display);color:var(--ink-3);font-variant-numeric:tabular-nums}',
      '.lsect .lsect-revise{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--line);border-radius:99px;background:#fff;color:var(--ink-3);font:500 10.5px var(--display);cursor:pointer;white-space:nowrap}',
      '.lsect .lsect-revise.on{background:var(--good);border-color:var(--good);color:#fff}',
      '.lsect .lsect-foot{display:flex;justify-content:space-between;gap:8px;border-top:1px solid var(--line-2);padding-top:8px;font:500 11px var(--display);color:var(--ink-3)}',
      '.lsect .lsect-foot em{font-style:normal;color:var(--accent)}',
      '.lsect .lsect-empty{padding:24px;text-align:center}',
      '@media(max-width:820px){.lsect .lsect-head{grid-template-columns:minmax(0,1fr)}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- storage: same array under ecbiz_revised_topics ---------- */
  function loadRevised() {
    var out = [], data = null;
    try { data = LD && LD.store ? LD.store.get(REVISED_KEY, null) : null; } catch (e) { }
    if (data == null && LD && LD.raw) {
      try { data = LD.raw.get(RAW_REVISED, LD.raw.get(REVISED_KEY, null)); } catch (e) { }
    }
    if (isArray(data)) out = data.slice();
    else if (data && typeof data === 'object') {
      for (var k in data) if (has(data, k)) out.push(k);
    }
    var seen = {}, result = [];
    out.forEach(function (v) { var s = String(v); if (s && !seen[s]) { seen[s] = 1; result.push(s); } });
    return result;
  }
  function saveRevised(next) { try { if (LD && LD.store) LD.store.set(REVISED_KEY, next); } catch (e) { } }

  /* ---------- data: merge syllabus sections + static points + sheet blocks ---------- */
  var ready = null, lastHost = null, model = null;
  var st = { active: '1', mode: 'focused', revised: [] };

  function guarded(promise) {
    try { return Promise.resolve(promise).catch(function () { return []; }); } catch (e) { return Promise.resolve([]); }
  }
  function loadAll() {
    if (ready) return ready;
    if (!LD || typeof LD.load !== 'function') {
      ready = Promise.resolve(null);
      return ready;
    }
    ready = Promise.all([
      guarded(LD.load('syllabus-sections')),
      guarded(LD.load('syllabus-static')),
      guarded(LD.load('one-page-sheets'))
    ]).then(function (parts) { return build(parts[0], parts[1], parts[2]); });
    return ready;
  }
  function build(rawSections, rawPoints, rawSheets) {
    var sections = [], byCode = {}, i, j;
    function blank(code) {
      return { code: code, title: 'Section ' + code, desc: '', strap: '', doc: DOCS[code] || '', topics: [], count: 0 };
    }
    (isArray(rawSections) ? rawSections : []).forEach(function (s) {
      var code = String(s && s.code || '');
      if (!code) return;
      var out = blank(code);
      out.title = String(s.title || out.title);
      out.desc = String(s.description || '');
      out.doc = String(s.consolidationDocUrl || DOCS[code] || '');
      (isArray(s.topics) ? s.topics : []).forEach(function (t) {
        out.topics.push({
          code: String(t && t.code || ''),
          title: String(t && t.title || ''),
          concepts: isArray(t && t.keyConcepts) ? t.keyConcepts.slice() : [],
          points: 0,
          questions: num(t && t.sampleQuestionsCount)
        });
      });
      byCode[code] = out;
      sections.push(out);
    });
    SECTION_CODES.forEach(function (code) {
      if (!byCode[code]) { byCode[code] = blank(code); sections.push(byCode[code]); }
    });
    sections.sort(function (a, b) { return num(a.code) - num(b.code); });

    /* One-page sheets give the section blurb and the topic order/concepts. */
    (isArray(rawSheets) ? rawSheets : []).forEach(function (sh) {
      var s = byCode[String(sh && sh.code || '')];
      if (!s) return;
      if (sh.title) s.title = String(sh.title);
      if (sh.strap) s.strap = String(sh.strap);
      var fromSheet = [], sheetSeen = {};
      (isArray(sh.blocks) ? sh.blocks : []).forEach(function (b) {
        var code = String(b && b.code || ''), concepts = [];
        (isArray(b && b.points) ? b.points : []).forEach(function (p) {
          if (p && p.title) concepts.push(String(p.title));
        });
        if (!concepts.length && b && b.eyebrow) concepts.push(String(b.eyebrow));
        if (code) sheetSeen[code] = 1;
        fromSheet.push({ code: code, title: String(b && b.title || ''), concepts: concepts, points: 0, questions: 0 });
      });
      var merged = [];
      fromSheet.forEach(function (t) {
        var meta = null;
        for (i = 0; i < s.topics.length; i++) if (s.topics[i].code === t.code) { meta = s.topics[i]; break; }
        if (meta) {
          t.title = t.title || meta.title;
          t.questions = meta.questions;
          meta.concepts.forEach(function (c) { if (t.concepts.indexOf(c) < 0) t.concepts.push(c); });
        }
        merged.push(t);
      });
      s.topics.forEach(function (t) { if (!sheetSeen[t.code]) merged.push(t); });
      if (merged.length) s.topics = merged;
    });

    /* Static syllabus statements supply the point counts (section and topic). */
    (isArray(rawPoints) ? rawPoints : []).forEach(function (p) {
      var s = byCode[String(p && p.sectionCode || '')];
      if (!s) return;
      s.count++;
      var tc = String(p && p.topicCode || '');
      for (j = 0; j < s.topics.length; j++) {
        if (s.topics[j].code === tc) { s.topics[j].points++; break; }
      }
    });
    return { sections: sections, byCode: byCode };
  }

  /* ---------- site navigation (never a workspace query string) ---------- */
  function toolHash(name, extra) {
    var parts = ['open=' + encodeURIComponent(name)], k;
    for (k in extra) {
      if (has(extra, k) && extra[k] != null && extra[k] !== '') {
        parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(extra[k]));
      }
    }
    return '#tool/' + parts.join('&');
  }
  function setHash(hash, replace) {
    if (location.hash === hash) return;
    try {
      if (replace && window.history && window.history.replaceState) window.history.replaceState(null, '', hash);
      else location.hash = hash;
    } catch (e) { try { location.hash = hash; } catch (e2) { } }
  }
  /* If the native module is loaded, hand straight over to it. Otherwise leave
     the route for the site router to dispatch (or fall back to the old tool). */
  function openTool(name, extra, aliases) {
    extra = extra || {};
    var route = name, candidates = [name].concat(aliases || []), i, mod, hash;
    try { if (LT && typeof LT.open === 'function') { LT.open(name, extra); return; } } catch (e) { }
    for (i = 0; i < candidates.length; i++) {
      mod = LT && LT[candidates[i]];
      if (mod && typeof mod.render === 'function' && lastHost && document.body.contains(lastHost)) {
        route = candidates[i];
        hash = toolHash(route, extra);
        setHash(hash, true);
        try { mod.render(lastHost, extra); } catch (e2) { setHash(hash); }
        return;
      }
    }
    setHash(toolHash(route, extra));
  }
  function openDiagram(code) {
    var extra = { section: code };
    try { if (LT && typeof LT.open === 'function') { LT.open('section-diagram', extra); return; } } catch (e) { }
    var chain = ['section-diagram', 'diagram', 'checklist'], i, mod;
    for (i = 0; i < chain.length; i++) {
      mod = LT && LT[chain[i]];
      if (mod && typeof mod.render === 'function' && lastHost && document.body.contains(lastHost)) {
        var hash = toolHash(chain[i], extra);
        setHash(hash, true);
        try { mod.render(lastHost, extra); } catch (e2) { setHash(hash); }
        return;
      }
    }
    /* The checklist hosts the section concept visuals. */
    setHash(toolHash('checklist', extra));
  }
  function goPractice(section, topic) {
    try {
      if (LD && LD.raw) {
        var p = LD.raw.get('biz.pr', {}) || {};
        p.unit = section || 'all';
        p.q = topic || '';
        LD.raw.set('biz.pr', p);
      }
    } catch (e) { }
    setHash('#practice');
  }
  function syncSectionHash(code) {
    var h = location.hash || '';
    if (h.indexOf('open=sections') < 0) return;
    var next = /([?&])section=[^&]*/.test(h)
      ? h.replace(/([?&])section=[^&]*/, '$1section=' + encodeURIComponent(code))
      : h + '&section=' + encodeURIComponent(code);
    setHash(next, true);
  }

  /* ---------- markup ---------- */
  function pillHtml() {
    return '<span class="lsect-label">Sections:</span>' + SECTION_CODES.map(function (code) {
      return '<button type="button" class="chip" data-act="select" data-code="' + code +
        '" aria-pressed="' + (st.active === code ? 'true' : 'false') + '">Sec ' + code + '</button>';
    }).join('');
  }
  function topicCard(section, topic) {
    var code = esc(topic.code), revised = st.revised.indexOf(topic.code) >= 0;
    var concepts = topic.concepts.slice(0, 5).join(' · ') || topic.title;
    var counts = [];
    if (topic.points) counts.push(plural(topic.points, 'syllabus point'));
    if (topic.questions) counts.push(plural(topic.questions, 'sample question'));
    return '<article class="lsect-topic' + (revised ? ' revised' : '') + '" data-act="practice" data-code="' +
      code + '" data-section="' + esc(section.code) + '" role="button" tabindex="0" aria-label="Practise topic ' + code + '">' +
      '<div><div class="lsect-topic-top"><span class="code-chip">Topic ' + code + '</span>' +
      '<button type="button" class="lsect-revise' + (revised ? ' on' : '') + '" data-act="revise" data-code="' + code +
      '" title="Mark as revised/unrevised" aria-label="Mark as revised/unrevised" aria-pressed="' + (revised ? 'true' : 'false') + '">' +
      '<span aria-hidden="true">' + (revised ? '✓' : '○') + '</span>' + (revised ? 'Revised' : 'To Revise') + '</button></div>' +
      '<h3>' + esc(topic.title || topic.code) + '</h3>' +
      '<p class="lsect-concepts"><b>Core key concepts:</b> ' + esc(concepts) + '</p>' +
      (counts.length ? '<p class="lsect-tcount">' + esc(counts.join(' · ')) + '</p>' : '') + '</div>' +
      '<div class="lsect-foot"><span>Syllabus Section ' + esc(section.code) + '</span><em>Practice →</em></div></article>';
  }
  function sectionCard(s) {
    var code = esc(s.code), doc = String(s.doc || '');
    var topics = s.topics.length
      ? s.topics.map(function (t) { return topicCard(s, t); }).join('')
      : '<p class="hm-note">No topics listed for this section yet.</p>';
    var docHtml = doc
      ? '<a class="lsect-opt doc" href="' + esc(doc) + '" target="_blank" rel="noopener noreferrer">' +
        '<span aria-hidden="true">📄</span><span><b>Consolidation Document</b><small>Google Docs ↗</small></span></a>'
      : '<span class="lsect-opt doc"><span aria-hidden="true">📄</span><span><b>Blank for now</b><small>No consolidation document yet</small></span></span>';
    var visual = VISUAL_LABELS[s.code] || 'Section Concept Visuals';
    return '<section class="panel lsect-card" id="lsect-sec-' + code + '" aria-labelledby="lsect-title-' + code + '">' +
      '<div class="lsect-head"><div>' +
        '<div class="lsect-tags"><span class="tag">Section ' + code + ' breakdown</span>' +
        '<span class="lsect-counts">' + plural(s.topics.length, 'key syllabus topic') +
        (s.count ? ' · ' + plural(s.count, 'syllabus point') : '') + '</span></div>' +
        '<h2 class="lsect-title" id="lsect-title-' + code + '">' + esc(s.title) + '</h2>' +
        (s.strap || s.desc ? '<p class="lsect-strap">' + esc(s.strap || s.desc) + '</p>' : '') +
      '</div><div class="lsect-opts">' +
        '<button type="button" class="lsect-opt compare" data-act="compare" data-code="' + code + '">' +
          '<span aria-hidden="true">⚖️</span><span><b>Advantages &amp; Disadvantages</b><small>Section ' + code + ' revision</small></span></button>' +
        '<button type="button" class="lsect-opt summary" data-act="sheet" data-code="' + code + '">' +
          '<span aria-hidden="true">📋</span><span><b>Chapter Summary</b><small>Section ' + code + ' summary</small></span></button>' +
        '<button type="button" class="lsect-opt visual" data-act="diagram" data-code="' + code + '">' +
          '<span aria-hidden="true">📊</span><span><b>' + esc(visual) + '</b><small>Interactive visual</small></span></button>' +
        docHtml +
      '</div></div>' +
      '<div class="lsect-keyhead"><span class="kicker">Key topics under section ' + code + ':</span>' +
      '<span class="lsect-hint">Click a topic to practise questions</span></div>' +
      '<div class="lsect-topics">' + topics + '</div></section>';
  }
  function draw(root, body, toggleLabel) {
    if (toggleLabel) toggleLabel.textContent = st.mode === 'focused' ? 'View All Sections (1–6)' : 'Focus Mode';
    root.querySelectorAll('[data-act="select"]').forEach(function (btn) {
      var on = btn.getAttribute('data-code') === st.active;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!model || !model.sections.length) {
      body.className = 'lsect-cards';
      body.innerHTML = '<div class="panel lsect-empty"><p class="def-wait">Loading the six syllabus sections…</p></div>';
      return;
    }
    body.className = 'lsect-cards';
    body.innerHTML = st.mode === 'all'
      ? model.sections.map(sectionCard).join('')
      : sectionCard(model.byCode[st.active] || model.sections[0]);
  }
  function shellHtml() {
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>Sections and chapters</span></nav>' +
      '<header class="page-head"><p class="kicker">Cambridge 0264 syllabus directory</p>' +
      '<h1>Sections &amp; Chapters Breakdown</h1>' +
      '<p>Access the six syllabus sections, chapter concepts and targeted practice questions.</p>' +
      '<div class="lsect-bar">' +
        '<button type="button" class="chip" data-act="sheets">📋 Chapter summaries</button>' +
        '<button type="button" class="chip" data-act="toggle"><span data-toggle-label>View All Sections (1–6)</span></button>' +
        '<a class="btn small" href="#practice">Practice Studio →</a>' +
      '</div></header>' +
      '<div class="lsect-pills" role="group" aria-label="Syllabus sections">' + pillHtml() + '</div>' +
      '<div data-body></div>';
  }

  /* ---------- events ---------- */
  function wire(root, body, toggleLabel) {
    function redraw() { draw(root, body, toggleLabel); }
    root.addEventListener('click', function (event) {
      var btn = actionNode(root, event);
      if (!btn || btn.disabled) return;
      var act = btn.getAttribute('data-act'), code = btn.getAttribute('data-code');
      if (act === 'select') {
        st.active = code || st.active;
        syncSectionHash(st.active);
        redraw();
        var card = document.getElementById('lsect-sec-' + st.active);
        if (card && st.mode === 'all' && card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (act === 'toggle') {
        st.mode = st.mode === 'focused' ? 'all' : 'focused';
        redraw();
      } else if (act === 'sheets') {
        openTool('chapter-sheets', { section: st.active });
      } else if (act === 'sheet') {
        openTool('chapter-sheets', { section: code || st.active });
      } else if (act === 'compare') {
        openTool('compare', { section: code || st.active });
      } else if (act === 'diagram') {
        openDiagram(code || st.active);
      } else if (act === 'revise') {
        if (event.stopPropagation) event.stopPropagation();
        if (!code) return;
        var next = st.revised.slice(), at = next.indexOf(code);
        if (at >= 0) next.splice(at, 1); else next.push(code);
        st.revised = next;
        saveRevised(next);
        redraw();
      } else if (act === 'practice') {
        var node = (event.target && event.target.closest)
          ? event.target.closest('[data-act="practice"]') : btn;
        if (!node) node = btn;
        goPractice(node.getAttribute('data-section') || st.active, node.getAttribute('data-code'));
      }
    });
    root.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.keyCode !== 13) return;
      var t = event.target;
      if (t && t.getAttribute && t.getAttribute('data-act') === 'practice') {
        event.preventDefault();
        goPractice(t.getAttribute('data-section') || st.active, t.getAttribute('data-code'));
      }
    });
  }

  /* ---------- public module ---------- */
  window.LearnTools['sections'] = {
    title: 'Sections and chapters',
    render: function (host, params) {
      if (!host) return;
      LD = window.LearnData; /* resolve at render time, whatever the script order */
      lastHost = host;
      injectStyle();
      st.active = sectionParam(params) || '1';
      st.mode = 'focused';
      st.revised = loadRevised();
      model = null;

      host.innerHTML = '<div class="page lsect">' + shellHtml() + '</div>';
      var root = host.querySelector('.lsect');
      var body = root.querySelector('[data-body]');
      var toggleLabel = root.querySelector('[data-toggle-label]');
      wire(root, body, toggleLabel);
      draw(root, body, toggleLabel);

      return loadAll().then(function (built) {
        if (lastHost !== host) return;
        if (!built) {
          body.innerHTML = '<div class="panel lsect-empty"><h2>Section data is not available</h2>' +
            '<p>The syllabus files could not be read in this site.</p></div>';
          return;
        }
        model = built;
        draw(root, body, toggleLabel);
      }, function (err) {
        if (lastHost !== host) return;
        body.innerHTML = '<div class="panel lsect-empty"><h2>The sections could not load</h2>' +
          '<p>' + esc((err && err.message) || 'Try again in a moment.') + '</p>' +
          '<button type="button" class="btn small" data-act="retry">Try again</button></div>';
        var retry = body.querySelector('[data-act="retry"]');
        if (retry) retry.addEventListener('click', function () { ready = null; window.LearnTools['sections'].render(host, params); });
      });
    }
  };
})();
