/* EcBiz Business — standalone information pages (P1 parity G10).
 *
 * Port of the `sources`, `help` and `export` views in js/views/extras.js into
 * the hash-routed learn site, plus an `about` page for this site. This file
 * is dependency-free: no fetch, no EC API, no CSS/font/icon dependency.
 * Everything is read from localStorage and
 * from the already-loaded window.BizMarkingView command-word list; no data
 * file is read or changed.
 *
 * The CSV keeps the old extras.js contract exactly:
 *   filename  ecbiz-progress-YYYY-MM-DD.csv
 *   body      UTF-8 BOM + CRLF rows, RFC-style quoting of " , CR and LF
 *   header    Category,Item,Status,Question / title,Detail / value,Exported at
 *   sources   every `ecbiz_*` key exposed by EC.store (the old workspace) AND
 *             every `biz.*` key written by this study site, de-duplicated.
 *
 * Public API (window.BizInfoPages):
 *   mount(host, name) – render one page into host (element or selector).
 *                       Idempotent; returns a cleanup/unwire function.
 *   render            – alias of mount.
 *   pages             – frozen ['about','export','sources','help'] for app.js routes.
 *   list() / meta(n)  – titles, hints and canonical route for the Resources menu.
 *   route(n) / isPage(n) / title(n)
 *   buildRows() / buildCsv() / filename() – the export contract, also exposed
 *                       so a caller can download without mounting the page.
 */
(function () {
  'use strict';

  function $(selector, root) { return (root || document).querySelector(selector); }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ------------------------------------------------------------------ *
   * Page registry — used by app.js routes and the chrome Resources menu.
   * ------------------------------------------------------------------ */
  var PAGES = Object.freeze([
    Object.freeze({ name: 'about', title: 'About', hint: 'What Fresh Business is, who made it, and how marking works', route: '#info/about' }),
    Object.freeze({ name: 'export', title: 'Export progress', hint: 'Download your local records as a CSV file', route: '#info/export' }),
    Object.freeze({ name: 'sources', title: 'Sources & coverage', hint: 'What is official, what is practice', route: '#info/sources' }),
    Object.freeze({ name: 'help', title: 'Help', hint: 'A short guide to using EcBiz', route: '#info/help' })
  ]);
  var NAMES = Object.freeze(PAGES.map(function (p) { return p.name; }));
  function meta(name) {
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i].name === name) return PAGES[i];
    return null;
  }
  function isPage(name) { return !!meta(name); }
  function routeFor(name) { var m = meta(name); return m ? m.route : '#info/' + name; }
  function titleFor(name) { var m = meta(name); return m ? m.title : 'Information'; }
  function list() { return PAGES.slice(); }

  /* Small markup helpers built from the learn-site classes in app.css. */
  function crumbs(title, root) {
    // Skip breadcrumb if mounted inside BizTools shell (which provides its own)
    if (root && root.closest && root.closest('.bt-page')) return '';
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
      '<span><a href="#tools">Tools</a></span><span>' + esc(title) + '</span></nav>';
  }
  function ext(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a>';
  }
  function internal(name, label) { return '<a href="' + esc(routeFor(name)) + '">' + esc(label) + '</a>'; }
  function block(title, body) {
    return '<section class="block"><h2>' + esc(title) + '</h2><div class="notes">' + body + '</div></section>';
  }
  function para(text) { return '<p>' + esc(text) + '</p>'; }
  function bullets(items, ordered) {
    var out = ['<' + (ordered ? 'ol' : 'ul') + '>'];
    for (var i = 0; i < items.length; i++) out.push('<li>' + items[i] + '</li>');
    out.push(ordered ? '</ol>' : '</ul>');
    return out.join('');
  }
  function pageHead(kicker, title, lede) {
    return '<header class="page-head"><p class="kicker">' + esc(kicker) + '</p><h1>' + esc(title) + '</h1><p>' + esc(lede) + '</p></header>';
  }
  function related() {
    return block('Related pages', '<p>' + internal('about', 'About') + ' · ' +
      internal('sources', 'Sources & coverage') + ' · ' +
      internal('help', 'Help') + ' · ' + internal('export', 'Export progress') + ' · ' +
      ext('../../../privacy.html', 'Privacy notice') + '</p>');
  }
  function footerNav() {
    return '<div class="hm-row" style="margin-top:18px">' +
      '<a class="chip" href="#business">All lessons</a>' +
      '<a class="chip" href="#tools">Tools</a>' +
      '<a class="chip" href="#tool/progress">My progress</a></div>';
  }

  /* ------------------------------------------------------------------ *
   * export — the exact old extras.js CSV contract, now including biz.*
   * ------------------------------------------------------------------ */
  var EXPORT_HEADER = ['Category', 'Item', 'Status', 'Question / title', 'Detail / value', 'Exported at'];

  function csvCell(value) {
    var text = String(value == null ? '' : value);
    if (/[",\r\n]/.test(text)) text = '"' + text.replace(/"/g, '""') + '"';
    return text;
  }
  function csvRow(cells) {
    var parts = [], i;
    for (i = 0; i < cells.length; i++) parts.push(csvCell(cells[i]));
    return parts.join(',');
  }
  function display(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    try { return JSON.stringify(value); } catch (e) { return String(value); }
  }
  function field(obj, names) {
    for (var i = 0; i < names.length; i++) {
      if (obj && obj[names[i]] !== undefined && obj[names[i]] !== null) return obj[names[i]];
    }
    return '';
  }
  function readLocal(key) {
    try {
      var raw = localStorage.getItem(key);
      if (raw === null) return null;
      try { return JSON.parse(raw); } catch (e) { return raw; }
    } catch (e) { return null; }
  }
  function ecKeys() {
    var E = window.EC && window.EC.store, out;
    if (E && typeof E.keys === 'function') {
      try { out = E.keys(); if (Array.isArray(out)) return out; } catch (e) { }
    }
    /* Fallback for pages where the old core.js is not loaded. */
    out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('ecbiz_') === 0) out.push(k.slice(6));
      }
    } catch (e) { }
    return out;
  }
  function ecGet(key) {
    var E = window.EC && window.EC.store;
    if (E && typeof E.get === 'function') {
      try { return E.get(key, null); } catch (e) { }
    }
    return readLocal('ecbiz_' + key);
  }
  function bizKeys() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('biz.') === 0) out.push(k);
      }
    } catch (e) { }
    return out.sort();
  }
  function addValue(rows, item, value, stamp) {
    if (Object.prototype.toString.call(value) === '[object Array]') {
      for (var j = 0; j < value.length; j++) {
        var row = value[j];
        if (row && typeof row === 'object') {
          rows.push(['Saved record', item + ' #' + (j + 1),
            field(row, ['status', 'result', 'isCorrect', 'grade', 'level']),
            field(row, ['question', 'title', 'term', 'text', 'wording', 'id']),
            display(row), stamp]);
        } else {
          rows.push(['Saved record', item + ' #' + (j + 1), 'Saved', '', display(row), stamp]);
        }
      }
    } else {
      rows.push(['Local setting', item, 'Saved', '', display(value), stamp]);
    }
  }
  function buildRows() {
    var rows = [EXPORT_HEADER.slice()], stamp = new Date().toISOString(), seen = {}, entries = [], i;
    var oldKeys = ecKeys().slice().sort();
    for (i = 0; i < oldKeys.length; i++) {
      entries.push([oldKeys[i], ecGet(oldKeys[i])]);
      seen['ecbiz_' + oldKeys[i]] = true;
    }
    var newKeys = bizKeys();
    for (i = 0; i < newKeys.length; i++) {
      if (!seen[newKeys[i]]) entries.push([newKeys[i], readLocal(newKeys[i])]);
    }
    for (i = 0; i < entries.length; i++) addValue(rows, entries[i][0], entries[i][1], stamp);
    if (rows.length === 1) {
      rows.push(['Note', 'No local progress yet', 'Empty', '', 'Nothing has been saved in this browser so far.', stamp]);
    }
    return rows;
  }
  function buildCsv(rows) { return '\ufeff' + (rows || buildRows()).map(csvRow).join('\r\n'); }
  function filename() { return 'ecbiz-progress-' + new Date().toISOString().slice(0, 10) + '.csv'; }
  function recordCount() {
    var seen = {}, n = 0, keys = ecKeys(), i;
    for (i = 0; i < keys.length; i++) seen['ecbiz_' + keys[i]] = true;
    n += keys.length;
    keys = bizKeys();
    for (i = 0; i < keys.length; i++) if (!seen[keys[i]]) n++;
    return n;
  }
  function download(root) {
    var status = root && root.querySelector('[data-bip-status]');
    var rows = buildRows(), csv = buildCsv(rows);
    try {
      var UrlApi = window.URL || window.webkitURL;
      if (!UrlApi || !UrlApi.createObjectURL) throw new Error('Blob URLs are unavailable');
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      var url = UrlApi.createObjectURL(blob);
      var anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename();
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      window.setTimeout(function () { UrlApi.revokeObjectURL(url); }, 1000);
      if (status) status.textContent = 'Progress CSV downloaded to this device (' + (rows.length - 1) + ' rows).';
    } catch (e) {
      if (status) status.textContent = 'This browser could not export your progress. Check that site storage and downloads are available.';
    }
  }

  function renderExport(root) {
    function summary() {
      var node = root.querySelector('[data-bip-summary]');
      if (!node) return;
      var count = recordCount();
      node.innerHTML = count
        ? 'Ready to download <strong>' + count + '</strong> saved local ' + (count === 1 ? 'record' : 'records') + '.'
        : 'No local records yet — your download will contain a short note instead.';
    }
    root.innerHTML = '<div class="page">' +
      crumbs('Export progress', root) +
      pageHead('Your record · on this device', 'Export your progress',
        'Download a CSV of everything saved in this browser: written answers, mock results, lessons, checklist ratings, quiz history, coins, themes and settings. Keep the file if you want a record before clearing site data or switching device.') +
      '<section class="panel" style="padding:18px 20px;display:grid;gap:12px">' +
        '<p class="def-wait" data-bip-summary></p>' +
        '<div class="hm-row"><button type="button" class="btn small" data-bip-action="export">Download progress CSV</button>' +
        '<a class="chip" href="#tool/progress">Back to My progress</a></div>' +
        '<p class="hm-note" data-bip-status role="status" aria-live="polite"></p>' +
      '</section>' +
      '<div class="call warn" style="margin-top:16px"><span class="lbl">Remember</span>' +
        'Clearing site data erases these records on this device. The CSV is the only copy you keep; nothing is uploaded by this page. A separate privacy notice is linked in the footer.</div>' +
      related() + footerNav() + '</div>';
    function onClick(e) {
      var b = e.target && e.target.closest && e.target.closest('[data-bip-action]');
      if (!b || !root.contains(b)) return;
      if (b.getAttribute('data-bip-action') === 'export') { e.preventDefault(); download(root); }
    }
    root.addEventListener('click', onClick);
    summary();
    return function () { root.removeEventListener('click', onClick); };
  }

  /* ------------------------------------------------------------------ *
   * sources — provenance and coverage (js/views/extras.js:123-210).
   * ------------------------------------------------------------------ */
  var DOCUMENTS = [
    ['Official 0264 Specimen Paper 1 (2027) — 80 marks, 1 hour 30 minutes', 'https://www.cambridgeinternational.org/Images/718443-2027-specimen-paper-1.pdf'],
    ['Official 0264 Specimen Paper 1 mark scheme', 'https://www.cambridgeinternational.org/Images/718522-2027-specimen-paper-1-mark-scheme.pdf'],
    ['Official 0264 Specimen Paper 2 (2027) — case study, 80 marks', 'https://www.cambridgeinternational.org/Images/718446-2027-specimen-paper-2.pdf'],
    ['Official 0264 Specimen Paper 2 mark scheme', 'https://www.cambridgeinternational.org/Images/718525-2027-specimen-paper-2-mark-scheme.pdf'],
    ['Official 0264 Specimen Paper 2 case insert', 'https://www.cambridgeinternational.org/Images/718535-2027-specimen-paper-2-insert.pdf'],
    ['Cambridge IGCSE Business Studies 0264 Syllabus (2027–2029)', 'https://www.cambridgeinternational.org/Images/718123-2027-2029-syllabus.pdf']
  ];
  var SECTIONS = [
    'Understanding business activity', 'People in business', 'Marketing',
    'Operations management', 'Financial information and decisions',
    'External influences on business activity'
  ];

  function renderSources(root) {
    var docs = [], i;
    for (i = 0; i < DOCUMENTS.length; i++) docs.push(ext(DOCUMENTS[i][1], DOCUMENTS[i][0]));
    var feedback = window.BizFeedbackLink && window.BizFeedbackLink.URL
      ? ext(window.BizFeedbackLink.URL, 'Feedback / bug report') : 'the Feedback / bug report link in the header';
    root.innerHTML = '<div class="page">' +
      crumbs('Sources & coverage', root) +
      pageHead('Cambridge IGCSE Business · 0264 · Independent student project',
        'Sources, coverage & provenance',
        'What is official, what is practice, and where each document comes from.') +
      '<div class="call warn"><span class="lbl">Not an official resource</span>' +
        'EcBiz is an independent, student-built revision platform. It is not affiliated with, endorsed by, ' +
        'or connected to Cambridge International. It is a revision aid, not an official qualification ' +
        'resource. Always check the official syllabus and mark scheme.</div>' +
      block('What is official and what is practice', bullets([
        'The verified archive links to inspected Cambridge and Cambridge-branded PDFs and records where each item came from. It holds 189 verified questions and 31 verified case studies, each with syllabus, year, series, paper and question number plus source and mark-scheme status fields. This is the closest thing to the real exam in the app.',
        'The large practice banks — 11,965 MCQs, over 4,000 Paper 1 cases and 300 Paper 2 case studies (50 for each syllabus section) — are Cambridge-style questions written for revision. They follow the syllabus, command words and mark-scheme shape, but they are not past papers and should not be quoted as official. Most of this content was generated with Gemini using Cambridge model answers as the basis, then structured, checked and edited.',
        'The AI examiner produces practice feedback, not an official grade. It can be harsh, generous or wrong: use the mark scheme, the model answer and your teacher’s judgement. Marking and the fixed rule scans run on your device.',
        'Lesson, glossary and chapter-summary material is original teaching copy mapped to the 0264 syllabus and the Sixth Edition textbook sequence. It is a study aid, not a replacement for the textbook or your teacher.',
        'Question flags and notes you add are local notes for you on this device.'
      ])) +
      block('The document archive', para('The archive gives zero-cost access to official specimen papers, mark schemes, ' +
        'the case insert, the current syllabus and a revision guide. Specimen papers link to Cambridge; ' +
        'the syllabus and revision guide are served locally.') +
        bullets(docs) +
        '<p>' + ext('https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-business-0264/', 'Cambridge 0264 qualification portal') + '</p>') +
      block('Scope of the six sections',
        para('EcBiz covers the six sections of Cambridge IGCSE Business Studies (0264):') + bullets(SECTIONS, true) +
        para('The 255 syllabus statements are the scaffold. Not every statement has its own simulation or lesson: ' +
          'the platform is a set of selected learning activities, not a claim of complete outcome-level coverage.')) +
      block('Local progress and privacy', bullets([
        'Business Studies saves answer drafts, submissions, checklist ratings, lessons, quiz history, Boss Battle mistakes, coins and themes in this browser’s localStorage.',
        'There is no account and no sync. Clearing site data or using another browser or device starts a separate study record.',
        'The former account screens and Google Sheets connection were removed. Old sign-in, sign-up and dashboard links now open the local progress page.',
        'You can download your own records with the CSV export, and clear submissions from the progress page.',
        'AI marking runs on the device. The first model download needs an internet connection; after that, essay text is not uploaded by the app.',
        'Privacy notice: see the Fresh privacy page linked in the site footer.'
      ]) + '<p>' + ext('../../../privacy.html', 'Read the full privacy notice') + '</p>') +
      block('Copyright and feedback', '<p>' + esc('Original source code, interface text and teaching notes are MIT licensed. ' +
        'Official Cambridge syllabi, specimen papers and mark schemes remain the property of Cambridge ' +
        'International and are used here for reference and revision. If you spot an error or a provenance ' +
        'problem, use ') + feedback + '.</p>' +
        '<div class="call def"><span class="lbl">Next</span>Want the short version of how to use all of this? Open ' +
        internal('help', 'Help') + '.</div>') +
      related() + footerNav() + '</div>';
    return function () { };
  }

  /* ------------------------------------------------------------------ *
   * help — usage guide, marking, command words and verified shortcuts.
   * ------------------------------------------------------------------ */

  /* Read-only access to the list in marking-view.js. Nothing here mutates
     BizMarkingView state (AO chips stay off by default). */
  function commandWordHtml() {
    var M = window.BizMarkingView;
    if (!M || !Array.isArray(M.commandWords) || typeof M.commandWordHelp !== 'function') {
      return '<p class="hm-note">Command-word guidance is not available right now. Reload the page to try again.</p>';
    }
    var counts = M.commandWordCounts || {}, out = ['<ul>'];
    M.commandWords.forEach(function (word) {
      var help = null;
      try { help = M.commandWordHelp(word); } catch (e) { }
      var hint = help && help.guidance ? ' — ' + esc(help.guidance) : '';
      var n = counts[word];
      if (hint && typeof n === 'number') hint += ' <span class="hm-note">(' + n.toLocaleString('en-GB') + ' in the bank)</span>';
      out.push('<li><b>' + esc(word) + '</b>' + hint + '</li>');
    });
    out.push('</ul>');
    out.push('<p class="hm-note">The same guidance appears as a ⓘ chip beside a command word in exam practice.</p>');
    return out.join('');
  }

  /* Every shortcut below was read from a live keydown handler:
     app.js:465,468; chrome.js:394; vplayer.js:1712-1729;
     tools.js:590,966,1081; subjects/fresh-cards.js:90-96.
     Dormant learn/site/views/*.js handlers are deliberately not listed. */
  var SHORTCUTS = Object.freeze([
    Object.freeze({ keys: '/', where: 'Any study page', what: 'Focus the lesson and key-term search box (not while typing).' }),
    Object.freeze({ keys: 'Enter', where: 'Search box', what: 'Open the first highlighted result.' }),
    Object.freeze({ keys: 'Escape', where: 'Search, key-term popup, menu or drawer', what: 'Clear the search, close the popup, or close the open menu and return focus.' }),
    Object.freeze({ keys: 'Space or K', where: 'Video player (focused)', what: 'Play or pause.' }),
    Object.freeze({ keys: '← / →', where: 'Video player', what: 'Seek five seconds back or forward.' }),
    Object.freeze({ keys: 'Shift + ← / →', where: 'Video player', what: 'Jump to the previous or next scene.' }),
    Object.freeze({ keys: '↑ / ↓ or [ / ]', where: 'Video player', what: 'Open the previous or next video in the unit.' }),
    Object.freeze({ keys: 'Page Up / Page Down', where: 'Video player', what: 'Previous or next scene.' }),
    Object.freeze({ keys: 'Home / End', where: 'Video player', what: 'Jump to the start or near the end.' }),
    Object.freeze({ keys: 'F', where: 'Video player', what: 'Toggle full screen; Escape leaves full screen.' }),
    Object.freeze({ keys: '← / →', where: 'Compare flashcard deck', what: 'Move to the previous or next card.' }),
    Object.freeze({ keys: 'A–D or 1–4', where: 'MCQ drill and Boss Battle', what: 'Answer the current question.' }),
    Object.freeze({ keys: 'Enter', where: 'MCQ drill and Boss Battle', what: 'Continue after an answer.' }),
    Object.freeze({ keys: 'Space', where: 'Flashcards study mode', what: 'Reveal or hide the answer.' }),
    Object.freeze({ keys: '1–4', where: 'Flashcards study mode', what: 'Rate the card once the answer is revealed.' }),
    Object.freeze({ keys: 'Enter', where: 'Flashcards card tile', what: 'Flip the focused card.' })
  ]);
  function shortcutsHtml() {
    var out = ['<ul>'];
    SHORTCUTS.forEach(function (s) {
      out.push('<li><span class="chip" style="height:26px;font-size:12px;padding:0 10px">' + esc(s.keys) + '</span> ' +
        '<b>' + esc(s.where) + '</b> — ' + esc(s.what) + '</li>');
    });
    out.push('</ul><p class="hm-note">Keys are ignored while you are typing in a search or answer box, unless the shortcut belongs to that box.</p>');
    return out.join('');
  }

  function renderHelp(root) {
    root.innerHTML = '<div class="page">' +
      crumbs('Help', root) +
      pageHead('A short guide to the revision loop: learn, answer, check, return',
        'How to use EcBiz', 'Everything is saved in this browser. There is no sign-in; refreshing the page restores your work.') +
      block('1. Start here', bullets([
        'Open ' + '<a href="#business">Overview</a> for a map of the app, or jump straight to a tool using the top navigation bar.',
        'Everything is saved in this browser. There is no sign-in; refreshing the page restores your work.',
        'Use the <a href="#tools">Tools</a> page if you cannot find a destination.'
      ])) +
      block('2. Learn the topic', bullets([
        'Lessons: 24 guided reads. Reveal hidden terms gradually with Hint, complete the gap-fill, then rate the question Easy, Moderate or Hard.',
        'Syllabus checklist: triage all 255 syllabus statements, add notes, reveal the mark scheme and launch a practice set from the ones you flagged.',
        'Key terms: look up any of the 275 terms with syllabus reference, example and exam advice; mark terms as mastered to shrink the list.',
        'Flashcards: flip through the glossary terms for quick recall, filter by unit, and mark cards you know.'
      ])) +
      block('3. Practise writing answers', bullets([
        'Paper 1: choose a section and topic, read the case, then answer parts (a)–(d). Check the mark scheme, model answer and AO-highlight viewer, then use Instant marking or the local Qwen 3 0.6B model.',
        'Paper 2: read the unseen case and Appendices 1–3, then answer the 8- and 12-mark pairs. Twelve-mark answers use the official Level bands, not point counting.',
        'Mock exams: sit a timed Paper 1 or Paper 2 paper with no navigation or widgets, then mark yourself against the model answers.',
        'For and against: notes on advantages and disadvantages in the “on the one hand / on the other hand” shape that evaluation questions reward.'
      ])) +
      block('How marking works', bullets([
        'Written answers are marked on this device. The Instant Examiner applies the Cambridge 0264 assessment objectives — AO1 Knowledge, AO2 Application, AO3 Analysis and AO4 Evaluation — and returns a score, feedback and a level where the question uses Level bands.',
        'The optional local AI (Qwen 3 0.6B, about 650 MB, downloaded once) gives deeper feedback. Until it is downloaded, Instant marking works without it. Nothing you write is uploaded by the app.',
        'A command word tells you what to do: “state” needs a point, “explain” needs a reason, “evaluate” needs both sides and a supported judgement. Check the mark scheme as well.',
        'The optional AO chips in practice highlight your own language as knowledge, application, analysis or evaluation. They start off; switch on a chip to see that layer.',
        'The AI examiner is a practice tool, not an official grade. Use the mark scheme, model answer and your teacher’s judgement.'
      ])) +
      block('Command words', commandWordHtml()) +
      block('4. Drill and revisit', bullets([
        'MCQ drill: filter the 11,965 MCQs by section and sub-topic, pick 3/5/10/20 questions, and reshuffle whenever you like. For ten questions on one section, use Quick quiz.',
        'Wrong Only: missed questions go into a review bank. A question leaves it only after a correct answer on two different days.',
        'MCQ challenge: one timed 60-second question, with daily and weekly challenges and unlimited practice rounds.',
        'Mistake review: Boss Battle errors can be reviewed against the mark scheme and pushed into MCQ Wrong Only.',
        'Boss Battle: a game with six bosses, filters, spaced repetition and upgrades.'
      ])) +
      block('5. Check your record', bullets([
        'My progress shows questions attempted, average mark, AO1–AO4 totals, examiner notes and submission history. You can clear submissions there.',
        'Export progress downloads your local records as a CSV from this browser, including written answers, checklist ratings, lessons, quiz history and settings.',
        'GIS Points are earned across quizzes, lessons, challenges and the game; themes are CSS-variable swaps.',
        'The dashboard, sign-in and sign-up links all open the same local progress page — no account is involved.'
      ])) +
      block('6. Keyboard shortcuts', shortcutsHtml()) +
      block('7. Good to know', bullets([
        'Your work never leaves this device. Different browsers and devices have separate records.',
        'If WebGPU is unavailable, the built-in Instant examiner still marks your answer.',
        'The source of every document and question type is explained on the ' + internal('sources', 'Sources & coverage') + ' page.',
        'Found a mistake? Use the Feedback / bug report link in the header; your note goes to the project owner.'
      ])) +
      related() + footerNav() + '</div>';
    return function () { };
  }

  /* ------------------------------------------------------------------ *
   * about — what this site is, who made it, and how marking works.
   * Plain, honest copy; no marketing. The disclaimer is copied verbatim
   * from the sources page so the wording is identical everywhere.
   * ------------------------------------------------------------------ */
  function renderAbout(root) {
    var feedback = window.BizFeedbackLink && window.BizFeedbackLink.URL
      ? '<a href="' + esc(window.BizFeedbackLink.URL) + '" target="_blank" rel="noopener noreferrer" data-biz-report>' +
        esc(window.BizFeedbackLink.label || 'Report a problem') + ' ↗</a>'
      : '<a href="#info/sources">the Feedback / bug report link on Sources &amp; coverage</a>';
    root.innerHTML = '<div class="page">' +
      crumbs('About', root) +
      pageHead('Cambridge IGCSE Business · 0264',
        'About Fresh Business',
        'A free study site for one subject, built to run entirely in your browser.') +
      block('What Fresh is', bullets([
        'Fresh is a free study site for Cambridge IGCSE. It covers one subject per site, and this site is Business.',
        'Everything runs in the browser: lessons, practice, marking and your progress. There is no account, no server of ours and no sync between devices.'
      ])) +
      block('Who made it', '<p><strong>Made by Jayden Tan.</strong></p>' +
        '<p>Fresh is an independent, student-built project. It is not connected to a school, a publisher or Cambridge.</p>') +
      block('What is on the Business section', bullets([
        'Videos: 25 topic videos and 61 syllabus-point videos.',
        'Guided lessons and one-page sheets you can read and rate.',
        'Live models you can change and watch update.',
        'Key terms and flashcards for quick recall.',
        'Paper 1 and Paper 2 practice: over 4,000 Paper 1 cases, 300 Paper 2 case studies and 11,965 multiple-choice questions.',
        'Mock exams, the syllabus checklist and a diagnostic test to find gaps.',
        'Progress saved on this device, and Boss Battle for drilling questions as a game.'
      ])) +
      block('How marking works', bullets([
        'Your written answers are marked against Cambridge-style rules by an engine inside the page. It applies the assessment objectives — knowledge, application, analysis and evaluation — and gives a score, feedback and a level where the question uses Level bands.',
        'An optional local AI adds deeper feedback. It is not required: the rule-based marking works without it.',
        'Nothing you write is uploaded. The marking runs on your device.',
        'Marks are guidance, not official Cambridge marking. Always check the mark scheme and your teacher’s judgement.'
      ])) +
      block('How the local AI works', bullets([
        'The AI is Qwen 3 0.6B, about 650 MB. It downloads once, then runs in the browser.',
        'There is no account and no server. Your writing stays on your device.',
        'Until it is downloaded, the rule-based marking still works.'
      ])) +
      block('A note on what this is',
        '<div class="call warn"><span class="lbl">Not an official resource</span>' +
        'EcBiz is an independent, student-built revision platform. It is not affiliated with, endorsed by, ' +
        'or connected to Cambridge International. It is a revision aid, not an official qualification ' +
        'resource. Always check the official syllabus and mark scheme.</div>') +
      block('Report a problem', '<p>Spotted a mistake, a broken link or a wrong answer? ' + feedback +
        ' and say what you saw. The form opens in a new tab.</p>') +
      related() + footerNav() + '</div>';
    return function () { };
  }

  /* ------------------------------------------------------------------ *
   * Public mount API.
   * ------------------------------------------------------------------ */
  function mount(host, name) {
    var node = null;
    if (typeof host === 'string') {
      try { node = $(host); } catch (e) { node = document.getElementById(host.replace(/^#/, '')); }
    } else if (host && host.nodeType === 1) node = host;
    if (!node) return function () { };

    var root = document.createElement('div');
    root.className = 'bip-root';
    node.innerHTML = '';
    node.appendChild(root);
    document.title = titleFor(name) + ' · EcBiz Business';

    if (name === 'about') return renderAbout(root);
    if (name === 'export') return renderExport(root);
    if (name === 'sources') return renderSources(root);
    if (name === 'help') return renderHelp(root);
    root.innerHTML = '<div class="page">' + crumbs('Information', root) +
      pageHead('Information', 'Page not found', 'That information page does not exist.') +
      '<p><a class="btn small" href="#business">Back to lessons</a></p>' + related() + '</div>';
    return function () { };
  }

  window.BizInfoPages = Object.freeze({
    pages: NAMES,
    list: list,
    meta: meta,
    isPage: isPage,
    route: routeFor,
    title: titleFor,
    mount: mount,
    render: mount,
    buildRows: buildRows,
    buildCsv: buildCsv,
    filename: filename,
    commandWords: function () {
      var M = window.BizMarkingView;
      return M && Array.isArray(M.commandWords) ? M.commandWords.slice() : [];
    },
    shortcuts: SHORTCUTS
  });
}());
