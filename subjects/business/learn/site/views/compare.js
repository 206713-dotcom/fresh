/* EcBiz Business — native learn-site "Advantages and disadvantages" tool module.
 * Ported from subjects/business/js/views/compare.js. Plain ES5, no build step,
 * no embedded frames and no reference to the old workspace page. Notes and syllabuses
 * are read through window.LearnData; recall ratings use the same ecbiz_ key
 * and JSON object format as the old view. Navigation stays in this site's
 * hash router (#tool/open=compare&section=N). */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  /* ---------- tiny helpers replacing the old view's global calls ---------- */

  function e(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function load(name) {
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      return Promise.resolve(null);
    }
    try { return window.LearnData.load(name); } catch (err) { return Promise.resolve(null); }
  }
  function loadSafe(name, fallback) {
    return load(name).then(function (value) {
      return value == null ? fallback : value;
    }, function () { return fallback; });
  }
  function storeGet(key, fallback) {
    if (!window.LearnData || !window.LearnData.store) return fallback;
    try { return window.LearnData.store.get(key, fallback); } catch (err) { return fallback; }
  }
  function storeSet(key, value) {
    if (!window.LearnData || !window.LearnData.store) return;
    try { window.LearnData.store.set(key, value); } catch (err) { /* storage blocked */ }
  }

  /* ---------- static copy / lookup tables ---------- */

  var SECTIONS = ['1', '2', '3', '4', '5', '6'];
  var LABELS = {
    '1': 'Understanding business activity',
    '2': 'People in business',
    '3': 'Marketing',
    '4': 'Operations management',
    '5': 'Financial information and decisions',
    '6': 'External influences on business activity'
  };
  var RECALL_KEY = 'recall_ratings'; /* LearnData.store prefixes with ecbiz_ */
  var RECALL_COLUMNS = [
    { id: 'easy', label: 'Easy', hint: 'I can recall this', head: 'cmp-th--easy', cell: 'cmp-td--easy', btn: 'cmp-rate--easy' },
    { id: 'medium', label: 'Medium', hint: 'I remember some of it', head: 'cmp-th--medium', cell: 'cmp-td--medium', btn: 'cmp-rate--medium' },
    { id: 'hard', label: 'Hard', hint: 'I need to revise this', head: 'cmp-th--hard', cell: 'cmp-td--hard', btn: 'cmp-rate--hard' }
  ];
  var THEMES = {
    purpose: { badge: 'cmp-badge--purpose', shell: 'cmp-shell--purpose', box: 'cmp-answer--purpose', dot: 'cmp-dot--purpose' },
    advantages: { badge: 'cmp-badge--advantages', shell: 'cmp-shell--advantages', box: 'cmp-answer--advantages', dot: 'cmp-dot--advantages' },
    disadvantages: { badge: 'cmp-badge--disadvantages', shell: 'cmp-shell--disadvantages', box: 'cmp-answer--disadvantages', dot: 'cmp-dot--disadvantages' }
  };
  var PROMPTS = {
    purpose: 'What is the core role, definition, or primary objective of this term in business?',
    advantages: 'What are the key benefits, strategic upsides, or cost advantages?',
    disadvantages: 'What are the main drawbacks, operational limitations, or financial risks?'
  };
  var BLOCKS = [
    { key: 'purpose', label: 'Purpose of', icon: '🎯', title: 'cmp-block--purpose', dot: 'cmp-dot--purpose' },
    { key: 'advantages', label: 'Advantages of', icon: '✅', title: 'cmp-block--advantages', dot: 'cmp-dot--advantages' },
    { key: 'disadvantages', label: 'Disadvantages of', icon: '⚠️', title: 'cmp-block--disadvantages', dot: 'cmp-dot--disadvantages' }
  ];

  /* One document listener serves whichever render is currently on screen. */
  var flipOnEnter = null;
  var enterBound = false;

  function isSection(value) {
    return value === '1' || value === '2' || value === '3' ||
      value === '4' || value === '5' || value === '6';
  }
  function sectionFromParams(params) {
    var value = null;
    if (params && typeof params.get === 'function') {
      try { value = params.get('section'); } catch (err) { value = null; }
    }
    if (value == null && params && typeof params === 'object') value = params.section;
    if (value == null) {
      var hash = String(location.hash || '');
      var match = /[?&]section=([^&]+)/.exec(hash);
      if (match) {
        try { value = decodeURIComponent(match[1]); } catch (err) { value = match[1]; }
      }
    }
    return isSection(value) ? String(value) : '1';
  }
  function displayName(name) {
    var text = String(name == null ? '' : name);
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  /* Render **bold** markers as <strong>, escaping every text fragment. */
  function rich(text) {
    var parts = String(text == null ? '' : text).split(/(\*\*[^*]+\*\*)/g);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (part.length > 4 && part.slice(0, 2) === '**' && part.slice(-2) === '**') {
        out += '<strong class="cmp-strong">' + e(part.slice(2, -2)) + '</strong>';
      } else {
        out += e(part);
      }
    }
    return out;
  }
  /* Roughly the first quarter of the words in an answer point. */
  function firstQuarterHint(text) {
    var plain = String(text == null ? '' : text).replace(/\*\*/g, '').trim();
    if (!plain) return '';
    var words = plain.split(/\s+/);
    var count = Math.max(1, Math.ceil(words.length * 0.25));
    return words.slice(0, count).join(' ');
  }
  function loadRatings() {
    var parsed = storeGet(RECALL_KEY, {});
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  }
  /* Three focused flashcards per note: Purpose, Advantages and Disadvantages. */
  function buildSplitFlashcards(notes) {
    var cards = [];
    for (var i = 0; i < notes.length; i++) {
      var note = notes[i];
      var title = displayName(note.name);
      var defs = [
        { kind: 'purpose', suffix: 'purpose', label: 'Purpose', prefix: 'Purpose of', items: note.purpose },
        { kind: 'advantages', suffix: 'advantages', label: 'Advantages', prefix: 'Advantages of', items: note.advantages },
        { kind: 'disadvantages', suffix: 'disadvantages', label: 'Disadvantages', prefix: 'Disadvantages of', items: note.disadvantages }
      ];
      for (var d = 0; d < defs.length; d++) {
        var def = defs[d];
        cards.push({
          id: note.id + '-' + def.suffix,
          noteId: note.id,
          section: note.section,
          topic: note.topic,
          name: note.name,
          kind: def.kind,
          questionTitle: def.prefix + ' ' + title,
          kindLabel: def.label,
          theme: THEMES[def.kind],
          items: def.items || []
        });
      }
    }
    return cards;
  }
  function sectionHash(code) {
    return '#tool/open=compare&section=' + code;
  }

  /* ---------- module-specific styles (shared CSS is not touched) ---------- */

  function injectStyle() {
    if (document.getElementById('cmp-compare-style')) return;
    var style = document.createElement('style');
    style.id = 'cmp-compare-style';
    style.textContent = [
      '.cmp-compare .cmp-modes,.cmp-compare .cmp-sections{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}',
      '.cmp-compare .cmp-section-label{font:500 14px/1.4 var(--display);color:var(--ink-2);margin:0 0 20px}',
      '.cmp-compare .cmp-filters{display:grid;gap:10px;margin-bottom:18px}',
      '@media(min-width:640px){.cmp-compare .cmp-filters{grid-template-columns:minmax(0,1fr) 220px}}',
      '.cmp-compare .cmp-input{min-width:0;width:100%;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:var(--paper);color:var(--ink);font:400 14px/1.4 var(--body)}',
      '.cmp-compare .cmp-count{font:500 12px/1.4 var(--mono);color:var(--ink-3);margin:0 0 16px}',
      '.cmp-compare .cmp-groups{display:grid;gap:32px}',
      '.cmp-compare .cmp-group{display:grid;gap:16px}',
      '.cmp-compare .cmp-group-head{border-bottom:1px solid var(--line);padding-bottom:8px}',
      '.cmp-compare .cmp-group-head h2{margin:0;font:500 22px/1.3 var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-summary{border:1px solid var(--line);border-radius:12px;background:var(--paper)}',
      '.cmp-compare .cmp-summary summary{cursor:pointer;padding:10px 14px;font:500 13px var(--display);color:var(--accent)}',
      '.cmp-compare .cmp-summary ul{display:grid;gap:6px;margin:0;padding:0 14px 14px 30px}',
      '.cmp-compare .cmp-summary li{font:400 13px/1.5 var(--body);color:var(--ink-2)}',
      '.cmp-compare .cmp-notes{display:grid;gap:20px}',
      '.cmp-compare .cmp-note{overflow:hidden;display:grid}',
      '.cmp-compare .cmp-note-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 18px;border-bottom:1px solid var(--line);background:var(--tint)}',
      '.cmp-compare .cmp-topic{display:inline-block;padding:3px 9px;border-radius:8px;background:var(--fresh);color:#fbfde9;font:600 11px/1.3 var(--mono);text-transform:uppercase;letter-spacing:.06em}',
      '.cmp-compare .cmp-note-title{margin:0;font:500 20px/1.3 var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-note-body{display:grid;gap:16px;padding:18px}',
      '.cmp-compare .cmp-blocks{display:grid;gap:16px}',
      '.cmp-compare .cmp-block{padding:16px 18px;border:1px solid var(--line);border-radius:14px}',
      '.cmp-compare .cmp-block--purpose{background:#f1f9fd;border-color:#bfe2f3}',
      '.cmp-compare .cmp-block--advantages{background:#f1faf4;border-color:#bfe3cc}',
      '.cmp-compare .cmp-block--disadvantages{background:#fff4f6;border-color:#f2c9d0}',
      '.cmp-compare .cmp-block-head{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:12px}',
      '.cmp-compare .cmp-block-head h4{margin:0;font:600 14px/1.4 var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-block-count{font:600 11px var(--mono);color:var(--ink-3)}',
      '.cmp-compare .cmp-point-list,.cmp-compare .cmp-answer-list,.cmp-compare .cmp-card-links{list-style:none;margin:0;padding:0;display:grid;gap:9px}',
      '.cmp-compare .cmp-point{display:flex;gap:10px;align-items:flex-start;font:400 14px/1.55 var(--body);color:var(--ink)}',
      '.cmp-compare .cmp-dot{width:7px;height:7px;margin-top:8px;flex:0 0 7px;border-radius:50%;background:var(--accent)}',
      '.cmp-compare .cmp-dot--purpose{background:#0284c7}',
      '.cmp-compare .cmp-dot--advantages{background:#16a34a}',
      '.cmp-compare .cmp-dot--disadvantages{background:#e11d48}',
      '.cmp-compare .cmp-strong{font-weight:600;color:var(--ink);background-color:rgba(214,228,140,.75);padding:0 .12em;border-radius:.2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}',
      '.cmp-compare .cmp-uses{border-top:1px solid var(--line);background:#faf9f4}',
      '.cmp-compare .cmp-uses summary{cursor:pointer;padding:12px 18px;font:500 14px var(--display);color:var(--accent)}',
      '.cmp-compare .cmp-uses ul{display:grid;gap:8px;margin:0;padding:0 18px 16px}',
      '.cmp-compare .cmp-empty{padding:36px 16px;text-align:center;display:grid;gap:12px;justify-items:center}',
      '.cmp-compare .cmp-empty p{margin:0;font:400 14px/1.5 var(--body);color:var(--ink-2)}',
      '.cmp-compare .cmp-clear{background:none;border:0;padding:0;color:var(--accent);font:500 13px var(--display);cursor:pointer;text-decoration:underline}',
      '.cmp-compare .cmp-deck{max-width:760px;margin:0 auto}',
      '.cmp-compare .cmp-deck-top{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-bottom:14px}',
      '.cmp-compare .cmp-deck-group{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.cmp-compare .cmp-nav{height:30px;padding:0 11px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink-2);font:500 12px var(--display);cursor:pointer}',
      '.cmp-compare .cmp-counter{font:600 12px var(--mono);color:var(--ink);padding:0 2px}',
      '.cmp-compare .cmp-topic-pill{padding:3px 8px;border-radius:6px;background:var(--tint);color:var(--ink);font:600 11px var(--mono)}',
      '.cmp-compare .cmp-badge{display:inline-block;padding:2px 9px;border-radius:999px;font:600 10px/1.4 var(--mono);text-transform:uppercase;letter-spacing:.06em}',
      '.cmp-compare .cmp-badge--purpose{background:#dff2fc;color:#075985;border:1px solid #bae6fd}',
      '.cmp-compare .cmp-badge--advantages{background:#dcf5e5;color:#166534;border:1px solid #bbf7d0}',
      '.cmp-compare .cmp-badge--disadvantages{background:#fde4e9;color:#9f1239;border:1px solid #fecdd3}',
      '.cmp-compare .cmp-shell{width:100%;min-height:320px;padding:26px;border:1px solid var(--line);border-radius:20px;background:var(--paper);text-align:left;display:flex;flex-direction:column;justify-content:space-between}',
      '.cmp-compare .cmp-shell.is-front{cursor:pointer}',
      '.cmp-compare .cmp-shell--purpose.is-back{border-color:#7dd3fc}',
      '.cmp-compare .cmp-shell--advantages.is-back{border-color:#86efac}',
      '.cmp-compare .cmp-shell--disadvantages.is-back{border-color:#fda4af}',
      '.cmp-compare .cmp-front-top{display:flex;justify-content:space-between;gap:10px;margin-bottom:8px}',
      '.cmp-compare .cmp-recall-badge{padding:2px 9px;border-radius:999px;background:#8b1e1e;color:#fff;font:600 10px/1.4 var(--mono);text-transform:uppercase;letter-spacing:.06em}',
      '.cmp-compare .cmp-front-minor{font:600 10px var(--mono);color:var(--ink-3)}',
      '.cmp-compare .cmp-front-centre{flex:1;display:grid;align-content:center;justify-items:center;text-align:center;gap:8px;padding:28px 0}',
      '.cmp-compare .cmp-front-name{font:600 12px var(--mono);color:var(--ink-3);text-transform:uppercase;letter-spacing:.06em}',
      '.cmp-compare .cmp-front-title{margin:0;font:500 clamp(24px,3vw,36px)/1.2 var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-front-prompt{margin:0;max-width:34em;font:400 13px/1.5 var(--body);color:var(--ink-2)}',
      '.cmp-compare .cmp-clue{max-width:34em;width:100%;padding:12px 14px;border:1px solid #f3d08a;border-radius:12px;background:#fff8e8;text-align:left}',
      '.cmp-compare .cmp-clue b{display:block;font:600 12px var(--display);color:#92400e;margin-bottom:4px}',
      '.cmp-compare .cmp-clue p{margin:0;font:400 12px/1.5 var(--body);color:#6b4310}',
      '.cmp-compare .cmp-front-bottom{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:12px}',
      '.cmp-compare .cmp-hint{padding:7px 12px;border:1px solid #e6c27a;border-radius:8px;background:#fff8e8;color:#92400e;font:600 12px var(--mono);cursor:pointer}',
      '.cmp-compare .cmp-flip-hint{font:400 11px var(--mono);color:var(--ink-3)}',
      '.cmp-compare .cmp-back{display:grid;gap:16px}',
      '.cmp-compare .cmp-back-head{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:12px}',
      '.cmp-compare .cmp-back-title{margin:4px 0 0;font:500 22px/1.3 var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-flip-back{height:32px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink-2);font:500 12px var(--display);cursor:pointer}',
      '.cmp-compare .cmp-answer{padding:16px;border-radius:14px;border:1px solid var(--line)}',
      '.cmp-compare .cmp-answer--purpose{background:#f1f9fd;border-color:#bfe2f3}',
      '.cmp-compare .cmp-answer--advantages{background:#f1faf4;border-color:#bfe3cc}',
      '.cmp-compare .cmp-answer--disadvantages{background:#fff4f6;border-color:#f2c9d0}',
      '.cmp-compare .cmp-answer-head{display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:12px}',
      '.cmp-compare .cmp-answer-head h3{margin:0;font:600 14px var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-rate-wrap{margin-top:18px}',
      '.cmp-compare .cmp-rate-prompt{font:500 14px/1.4 var(--body);color:var(--ink);margin:0 0 10px}',
      '.cmp-compare .cmp-rate-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
      '.cmp-compare .cmp-rate{padding:12px 8px;border:1px solid var(--line);border-radius:12px;font:600 14px var(--display);cursor:pointer}',
      '.cmp-compare .cmp-rate small{display:block;font:400 10px/1.4 var(--body);opacity:.9;margin-top:3px}',
      '.cmp-compare .cmp-rate--easy{background:var(--good-tint);color:var(--good)}',
      '.cmp-compare .cmp-rate--medium{background:var(--sun-tint);color:#a5561d}',
      '.cmp-compare .cmp-rate--hard{background:#fde4e9;color:#9f1239}',
      '.cmp-compare .cmp-rate:disabled{opacity:.45;cursor:not-allowed}',
      '.cmp-compare .cmp-progress{margin-top:32px;overflow-x:auto}',
      '.cmp-compare .cmp-progress-head{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:baseline;margin-bottom:8px}',
      '.cmp-compare .cmp-progress-head h3{margin:0;font:500 16px/1.3 var(--display);color:var(--ink)}',
      '.cmp-compare .cmp-progress table{width:100%;border-collapse:collapse;font:400 13px/1.5 var(--body)}',
      '.cmp-compare .cmp-progress th,.cmp-compare .cmp-progress td{border:1px solid var(--line);padding:10px 12px;vertical-align:top}',
      '.cmp-compare .cmp-progress th{font:600 13px var(--display);text-align:left}',
      '.cmp-compare .cmp-th--easy{background:var(--good-tint);color:var(--good)}',
      '.cmp-compare .cmp-th--medium{background:var(--sun-tint);color:#a5561d}',
      '.cmp-compare .cmp-th--hard{background:#fde4e9;color:#9f1239}',
      '.cmp-compare .cmp-td--easy{background:rgba(230,242,220,.35)}',
      '.cmp-compare .cmp-td--medium{background:rgba(253,240,227,.35)}',
      '.cmp-compare .cmp-td--hard{background:rgba(253,228,233,.35)}',
      '.cmp-compare .cmp-th-count{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:6px;background:rgba(0,0,0,.12);font:600 11px var(--mono)}',
      '.cmp-compare .cmp-card-link{display:block;width:100%;padding:0;border:0;background:none;text-align:left;font:500 12px/1.45 var(--body);color:var(--ink);cursor:pointer;text-decoration:underline}',
      '.cmp-compare .cmp-none{font:400 12px var(--body);color:var(--ink-3);font-style:italic;margin:0}',
      '.cmp-compare .cmp-error{font:400 14px/1.5 var(--body);color:var(--ink-2)}',
      '@media(max-width:620px){.cmp-compare .cmp-rate-grid{gap:6px}.cmp-compare .cmp-shell{padding:18px}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* ---------- one render instance ---------- */

  function build(host, state, notes, summaries) {
    var ratings = loadRatings();
    var sectionNotes = [];
    var i, j;

    for (i = 0; i < notes.length; i++) {
      if (notes[i].section === state.section) sectionNotes.push(notes[i]);
    }
    var summaryMap = {};
    for (i = 0; i < summaries.length; i++) {
      summaryMap[summaries[i].section + '|' + summaries[i].topic] = summaries[i];
    }
    var cards = buildSplitFlashcards(sectionNotes);

    var sectionButtons = '';
    for (i = 0; i < SECTIONS.length; i++) {
      sectionButtons += '<button type="button" class="chip' +
        (SECTIONS[i] === state.section ? ' is-on' : '') +
        '" data-section="' + SECTIONS[i] + '">Section ' + SECTIONS[i] + '</button>';
    }

    host.innerHTML = '<div class="page cmp-compare">' +
      '<header class="page-head">' +
        '<p class="kicker">Cambridge 0264 Revision</p>' +
        '<h1>Advantages, Disadvantages, and Purpose</h1>' +
        '<p>Follow the Cambridge 0264 syllabus specification. In Full notes mode, review the full ' +
          'untruncated purpose, advantages and disadvantages for each syllabus topic. In Flashcard ' +
          'deck mode, practise single-concept recall (Purpose, Advantages and Disadvantages split ' +
          'individually) with prompt clues and self-assessment tracking.</p>' +
        '<div class="cmp-modes hm-row">' +
          '<button type="button" class="chip" data-cmp="fullnotes">📖 Full notes</button>' +
          '<button type="button" class="chip" data-cmp="flashcards">🎴 Flashcard deck</button>' +
        '</div>' +
      '</header>' +
      '<div class="cmp-sections hm-row" data-cmp="sections">' + sectionButtons + '</div>' +
      '<p class="cmp-section-label" data-cmp="label">Section ' + state.section + ': ' +
        e(LABELS[state.section] || '') + '</p>' +
      '<div data-cmp="body"></div>' +
    '</div>';

    var root = host.querySelector('.cmp-compare');
    var fullNotesBtn = root.querySelector('[data-cmp="fullnotes"]');
    var flashcardsBtn = root.querySelector('[data-cmp="flashcards"]');
    var sectionBar = root.querySelector('[data-cmp="sections"]');
    var label = root.querySelector('[data-cmp="label"]');
    var body = root.querySelector('[data-cmp="body"]');
    var secBtns = sectionBar.querySelectorAll('button[data-section]');

    /* ---------------------------- Notes mode --------------------------- */

    function blockHtml(cfg, title, items) {
      var list = items || [];
      var html = '<section class="cmp-block ' + cfg.title + '">' +
        '<div class="cmp-block-head">' +
          '<h4><span>' + e(cfg.icon) + '</span> <span>' + e(cfg.label) + ' ' + e(title) + '</span></h4>' +
          '<span class="cmp-block-count">' + list.length + ' ' +
            (list.length === 1 ? 'point' : 'points') + '</span>' +
        '</div><ul class="cmp-point-list">';
      for (var k = 0; k < list.length; k++) {
        html += '<li class="cmp-point">' +
          '<span class="cmp-dot ' + cfg.dot + '"></span>' +
          '<span>' + rich(list[k]) + '</span></li>';
      }
      return html + '</ul></section>';
    }

    function cardHtml(note) {
      var title = displayName(note.name);
      var html = '<article class="cmp-note panel">' +
        '<header class="cmp-note-head">' +
          '<span class="cmp-topic">Topic ' + e(note.topic) + '</span>' +
          '<h3 class="cmp-note-title">' + e(title) + '</h3>' +
        '</header>' +
        '<div class="cmp-note-body"><div class="cmp-blocks">' +
          blockHtml(BLOCKS[0], title, note.purpose) +
          blockHtml(BLOCKS[1], title, note.advantages) +
          blockHtml(BLOCKS[2], title, note.disadvantages) +
        '</div></div>';
      if (note.uses && note.uses.length) {
        html += '<details class="cmp-uses">' +
          '<summary>How to recommend and justify ' + e(title) + ' (Exam Technique)</summary>' +
          '<ul class="cmp-point-list">';
        for (var k = 0; k < note.uses.length; k++) {
          html += '<li class="cmp-point">' +
            '<span class="cmp-dot"></span><span>' + rich(note.uses[k]) + '</span></li>';
        }
        html += '</ul></details>';
      }
      return html + '</article>';
    }

    function groupHtml(topicCode, list, summary) {
      var heading = 'Topic ' + e(topicCode) +
        (summary && summary.title ? ': ' + e(summary.title) : '');
      var html = '<section class="cmp-group">' +
        '<div class="cmp-group-head"><h2>' + heading + '</h2></div>';
      if (summary && summary.points && summary.points.length) {
        html += '<details class="cmp-summary">' +
          '<summary>Topic ' + e(topicCode) + ' Syllabus Summary Overview</summary><ul>';
        for (var p = 0; p < summary.points.length; p++) {
          html += '<li>' + e(summary.points[p]) + '</li>';
        }
        html += '</ul></details>';
      }
      html += '<div class="cmp-notes">';
      for (var k = 0; k < list.length; k++) html += cardHtml(list[k]);
      return html + '</div></section>';
    }

    function haystack(note) {
      var parts = [note.name, note.topic];
      var keys = ['purpose', 'advantages', 'disadvantages', 'uses'];
      for (var k = 0; k < keys.length; k++) {
        var arr = note[keys[k]] || [];
        for (var n = 0; n < arr.length; n++) parts.push(arr[n]);
      }
      return parts.join(' ').toLowerCase();
    }

    function paint() {
      var results = body.querySelector('[data-cmp="results"]');
      if (!results) return;
      var query = state.query.trim().toLowerCase();
      var visible = [];
      for (var k = 0; k < sectionNotes.length; k++) {
        var note = sectionNotes[k];
        if (state.topic !== 'all' && note.topic !== state.topic) continue;
        if (query && haystack(note).indexOf(query) === -1) continue;
        visible.push(note);
      }

      var html = '<p class="cmp-count">' + visible.length + ' ' +
        (visible.length === 1 ? 'entry' : 'entries') + ' in Section ' + state.section + '</p>';
      if (visible.length === 0) {
        var what = state.query ? '“' + e(state.query) + '”' : 'these filters';
        html += '<div class="cmp-empty panel"><p>No notes match ' + what +
          ' in Section ' + state.section + '.</p>' +
          '<button type="button" class="cmp-clear" data-cmp="clear">Clear search filters</button></div>';
      } else {
        var map = {}, order = [];
        for (var v = 0; v < visible.length; v++) {
          var item = visible[v];
          if (!map[item.topic]) { map[item.topic] = []; order.push(item.topic); }
          map[item.topic].push(item);
        }
        html += '<div class="cmp-groups">';
        for (var g = 0; g < order.length; g++) {
          html += groupHtml(order[g], map[order[g]],
            summaryMap[state.section + '|' + order[g]]);
        }
        html += '</div>';
      }
      results.innerHTML = html;

      var clear = results.querySelector('[data-cmp="clear"]');
      if (clear) {
        clear.addEventListener('click', function () {
          state.query = ''; state.topic = 'all';
          var search = body.querySelector('[data-cmp="search"]');
          var topic = body.querySelector('[data-cmp="topic"]');
          if (search) search.value = '';
          if (topic) topic.value = 'all';
          paint();
        });
      }
    }

    function renderNotes() {
      var seen = {}, topics = [];
      for (var k = 0; k < sectionNotes.length; k++) {
        var topic = sectionNotes[k].topic;
        if (!seen[topic]) { seen[topic] = true; topics.push(topic); }
      }
      var options = '<option value="all">All topics in Section ' + state.section + '</option>';
      for (var t = 0; t < topics.length; t++) {
        options += '<option value="' + e(topics[t]) + '">Topic ' + e(topics[t]) + '</option>';
      }
      body.innerHTML = '<div class="cmp-filters">' +
        '<input class="cmp-input" type="search" data-cmp="search" aria-label="Search notes" ' +
          'placeholder="Search a concept, method, or key term..." value="' + e(state.query) + '">' +
        '<select class="cmp-input" data-cmp="topic" aria-label="Filter by topic">' + options + '</select>' +
      '</div><div data-cmp="results"></div>';

      var search = body.querySelector('[data-cmp="search"]');
      var topicSel = body.querySelector('[data-cmp="topic"]');
      var valid = state.topic === 'all' || topics.indexOf(state.topic) !== -1;
      topicSel.value = valid ? state.topic : 'all';
      state.topic = topicSel.value;

      search.addEventListener('input', function () { state.query = this.value; paint(); });
      topicSel.addEventListener('change', function () { state.topic = this.value; paint(); });
      paint();
    }

    /* -------------------------- Flashcard mode ------------------------- */

    function cardTopHtml(card) {
      return '<div class="cmp-deck-top">' +
        '<div class="cmp-deck-group">' +
          '<button type="button" data-cmp="prev" class="cmp-nav">← Prev</button>' +
          '<span class="cmp-counter">Card ' + (state.cardIndex + 1) + ' of ' + cards.length + '</span>' +
          '<button type="button" data-cmp="next" class="cmp-nav">Next →</button>' +
        '</div>' +
        '<div class="cmp-deck-group">' +
          '<span class="cmp-topic-pill">Topic ' + e(card.topic) + '</span>' +
          '<span class="cmp-badge ' + card.theme.badge + '">' + e(card.kindLabel) + '</span>' +
        '</div>' +
      '</div>';
    }

    function cardShellHtml(card) {
      var theme = card.theme;
      var html = '<div data-cmp="shell" class="cmp-shell ' + theme.shell +
        (state.flipped ? ' is-back' : ' is-front') + '">';
      if (!state.flipped) {
        var clue = '';
        if (state.hint) {
          var first = card.items.length ? firstQuarterHint(card.items[0]) : '';
          clue = '<div class="cmp-clue">' +
            '<b>💡 First Point Clue</b>' +
            '<p>Starts with: “' + e(first) + '…”</p>' +
            '<p>(' + card.items.length + ' total points on back of card)</p>' +
          '</div>';
        }
        html += '<div class="cmp-front-top">' +
            '<span class="cmp-recall-badge">Recall This Term</span>' +
            '<span class="cmp-front-minor">Topic ' + e(card.topic) + '</span>' +
          '</div>' +
          '<div class="cmp-front-centre">' +
            '<span class="cmp-front-name">' + e(card.name) + '</span>' +
            '<h2 class="cmp-front-title">' + e(card.questionTitle) + '</h2>' +
            '<p class="cmp-front-prompt">' + e(PROMPTS[card.kind]) + '</p>' +
            clue +
          '</div>' +
          '<div class="cmp-front-bottom">' +
            '<button type="button" data-cmp="hint" class="cmp-hint" ' +
              'title="Reveal a clue before flipping">💡 ' +
              (state.hint ? 'Hide hint' : 'Hint') + '</button>' +
            '<span class="cmp-flip-hint">Tap anywhere on card to flip ↵</span>' +
          '</div>';
      } else {
        html += '<div class="cmp-back">' +
          '<div class="cmp-back-head"><div>' +
              '<div class="cmp-deck-group">' +
                '<span class="cmp-badge ' + theme.badge + '">' + e(card.kindLabel) + '</span>' +
                '<span class="cmp-front-minor">Topic ' + e(card.topic) + '</span>' +
              '</div>' +
              '<h2 class="cmp-back-title">' + e(card.questionTitle) + '</h2>' +
            '</div>' +
            '<button type="button" data-cmp="flipback" class="cmp-flip-back">Flip back</button>' +
          '</div>' +
          '<div class="cmp-answer ' + theme.box + '">' +
            '<div class="cmp-answer-head">' +
              '<h3>Key ' + e(card.kindLabel) + ' Points</h3>' +
              '<span class="cmp-block-count">' + card.items.length + ' ' +
                (card.items.length === 1 ? 'point' : 'points') + '</span>' +
            '</div>' +
            '<ul class="cmp-answer-list">';
        for (var k = 0; k < card.items.length; k++) {
          html += '<li class="cmp-point">' +
            '<span class="cmp-dot ' + theme.dot + '"></span>' +
            '<span>' + rich(card.items[k]) + '</span></li>';
        }
        html += '</ul></div></div>';
      }
      return html + '</div>';
    }

    function rateHtml(card) {
      var prompt = state.flipped
        ? 'How well did you remember ' + card.questionTitle + '?'
        : 'Turn the card over, then rate how well you remembered it:';
      var html = '<div class="cmp-rate-wrap">' +
        '<p class="cmp-rate-prompt">' + e(prompt) + '</p><div class="cmp-rate-grid">';
      for (var c = 0; c < RECALL_COLUMNS.length; c++) {
        var col = RECALL_COLUMNS[c];
        html += '<button type="button" data-cmp="rate" data-rating="' + col.id + '"' +
          (state.flipped ? '' : ' disabled') +
          ' class="cmp-rate ' + col.btn + '">' + e(col.label) +
          '<small>' + e(col.hint) + '</small></button>';
      }
      return html + '</div></div>';
    }

    /* Rating-dependent links: cards filed under Easy / Medium / Hard. */
    function progressHtml() {
      var html = '<div class="cmp-progress">' +
        '<div class="cmp-progress-head">' +
          '<h3>Your Revision Progress</h3>' +
          '<span class="cmp-block-count">Section ' + state.section + ' · ' + cards.length +
            ' total flashcards</span>' +
        '</div><table><thead><tr>';
      for (var c = 0; c < RECALL_COLUMNS.length; c++) {
        var col = RECALL_COLUMNS[c];
        var count = 0;
        for (var k = 0; k < cards.length; k++) {
          if (ratings[cards[k].id] === col.id) count++;
        }
        html += '<th class="' + col.head + '">' + e(col.label) +
          '<span class="cmp-th-count">' + count + '</span></th>';
      }
      html += '</tr></thead><tbody><tr>';
      for (var c2 = 0; c2 < RECALL_COLUMNS.length; c2++) {
        var col2 = RECALL_COLUMNS[c2];
        html += '<td class="' + col2.cell + '">';
        var matching = [];
        for (var n = 0; n < cards.length; n++) {
          if (ratings[cards[n].id] === col2.id) matching.push(cards[n]);
        }
        if (matching.length === 0) {
          html += '<p class="cmp-none">None yet</p>';
        } else {
          html += '<ul class="cmp-card-links">';
          for (var m = 0; m < matching.length; m++) {
            html += '<li><button type="button" data-cmp="opencard" data-card="' +
              e(matching[m].id) + '" class="cmp-card-link">' +
              e(matching[m].questionTitle) + '</button></li>';
          }
          html += '</ul>';
        }
        html += '</td>';
      }
      return html + '</tr></tbody></table></div>';
    }

    function renderCards() {
      if (!cards.length) {
        body.innerHTML = '<div class="cmp-empty panel"><p>No flashcards available in Section ' +
          state.section + '.</p></div>';
        return;
      }
      if (state.cardIndex < 0 || state.cardIndex >= cards.length) state.cardIndex = 0;
      var card = cards[state.cardIndex];
      body.innerHTML = '<div><div class="cmp-deck">' +
        cardTopHtml(card) + cardShellHtml(card) + rateHtml(card) +
        '</div>' + progressHtml() + '</div>';

      var shell = body.querySelector('[data-cmp="shell"]');
      if (shell) {
        shell.addEventListener('click', function () {
          if (!state.flipped) { state.flipped = true; renderCards(); }
        });
      }
      var hint = body.querySelector('[data-cmp="hint"]');
      if (hint) {
        hint.addEventListener('click', function (ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          state.hint = !state.hint;
          renderCards();
        });
      }
      var back = body.querySelector('[data-cmp="flipback"]');
      if (back) {
        back.addEventListener('click', function () {
          state.flipped = false; state.hint = false; renderCards();
        });
      }
      var prev = body.querySelector('[data-cmp="prev"]');
      if (prev) {
        prev.addEventListener('click', function () {
          state.cardIndex = state.cardIndex > 0 ? state.cardIndex - 1 : cards.length - 1;
          state.flipped = false; state.hint = false; renderCards();
        });
      }
      var next = body.querySelector('[data-cmp="next"]');
      if (next) {
        next.addEventListener('click', function () {
          state.cardIndex = (state.cardIndex + 1) % cards.length;
          state.flipped = false; state.hint = false; renderCards();
        });
      }
      var rateBtns = body.querySelectorAll('[data-cmp="rate"]');
      for (var r = 0; r < rateBtns.length; r++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            if (!state.flipped) return;
            var level = btn.getAttribute('data-rating');
            ratings[card.id] = level;
            storeSet(RECALL_KEY, ratings);
            state.flipped = false; state.hint = false;
            state.cardIndex = (state.cardIndex + 1) % Math.max(cards.length, 1);
            renderCards();
          });
        })(rateBtns[r]);
      }
      var links = body.querySelectorAll('[data-cmp="opencard"]');
      for (var o = 0; o < links.length; o++) {
        (function (link) {
          link.addEventListener('click', function () {
            var id = link.getAttribute('data-card');
            for (var p = 0; p < cards.length; p++) {
              if (cards[p].id === id) {
                state.cardIndex = p;
                state.flipped = true; state.hint = false;
                renderCards();
                return;
              }
            }
          });
        })(links[o]);
      }
    }

    flipOnEnter = function (ev) {
      if (host.isConnected === false || state.mode !== 'cards' || state.flipped) return;
      if (!ev || ev.key !== 'Enter') return;
      var target = ev.target;
      if (target && target.tagName &&
          /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(String(target.tagName).toUpperCase())) return;
      state.flipped = true;
      renderCards();
    };

    function renderBody() {
      if (state.mode === 'cards') renderCards();
      else renderNotes();
    }
    function paintModeButtons() {
      fullNotesBtn.className = 'chip' + (state.mode === 'notes' ? ' is-on' : '');
      flashcardsBtn.className = 'chip' + (state.mode === 'cards' ? ' is-on' : '');
    }

    /* -------------------------- Static controls ------------------------ */
    for (var s = 0; s < secBtns.length; s++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var code = btn.getAttribute('data-section');
          if (!isSection(code) || code === state.section) return;
          state.section = code;
          state.topic = 'all';
          state.cardIndex = 0;
          state.flipped = false;
          state.hint = false;
          sectionNotes = [];
          for (var k = 0; k < notes.length; k++) {
            if (notes[k].section === code) sectionNotes.push(notes[k]);
          }
          cards = buildSplitFlashcards(sectionNotes);
          for (var b = 0; b < secBtns.length; b++) {
            secBtns[b].className = 'chip' + (SECTIONS[b] === code ? ' is-on' : '');
          }
          label.textContent = 'Section ' + code + ': ' + (LABELS[code] || '');
          renderBody();
          /* The learn-site router owns the hash; keep the deep link current. */
          var hash = sectionHash(code);
          if (location.hash !== hash) {
            try { location.hash = hash; } catch (err) { /* navigation blocked */ }
          }
        });
      })(secBtns[s]);
    }

    fullNotesBtn.addEventListener('click', function () {
      state.mode = 'notes';
      paintModeButtons();
      renderBody();
    });
    flashcardsBtn.addEventListener('click', function () {
      state.mode = 'cards';
      paintModeButtons();
      renderBody();
    });

    paintModeButtons();
    renderBody();
  }

  if (typeof document !== 'undefined' && !enterBound) {
    enterBound = true;
    document.addEventListener('keydown', function (ev) {
      if (flipOnEnter) flipOnEnter(ev);
    });
  }

  /* ---------- public module ---------- */

  window.LearnTools['compare'] = {
    title: 'Advantages and disadvantages',
    render: function (host, params) {
      if (!host) return;
      injectStyle();

      var state = {
        section: sectionFromParams(params),
        query: '', topic: 'all', mode: 'notes',
        cardIndex: 0, flipped: false, hint: false
      };
      host.innerHTML = '<div class="page cmp-compare">' +
        '<header class="page-head"><p class="kicker">Cambridge 0264 Revision</p>' +
        '<h1>Advantages, Disadvantages, and Purpose</h1>' +
        '<p class="def-wait">Loading the comparison notes…</p></header></div>';

      Promise.all([
        loadSafe('compare-notes-static', []),
        loadSafe('revision-summaries', [])
      ]).then(function (data) {
        var notes = Array.isArray(data[0]) ? data[0] : [];
        var summaries = Array.isArray(data[1]) ? data[1] : [];
        build(host, state, notes, summaries);
      }, function () {
        host.innerHTML = '<div class="page cmp-compare">' +
          '<header class="page-head"><p class="kicker">Cambridge 0264 Revision</p>' +
          '<h1>Advantages, Disadvantages, and Purpose</h1></header>' +
          '<p class="cmp-error">The comparison notes could not be loaded. Check that the site ' +
          'data files are available, then reload this page.</p></div>';
      });
    }
  };
})();
