/* EcBiz Business — native learn-site "Mock exams" tool module.
 * Ported from subjects/business/js/views/mocks.js. Plain ES5, no build step, no
 * embedded frames and no reference to the old workspace page. Exam logic, ids,
 * mark schemes, drafts and result keys are preserved; data comes from
 * window.LearnData.load('paper1'/'paper2') and all persistence goes through
 * window.LearnData.store/raw with the same ecbiz_ keys and formats as before.
 * While a clock is running this module owns the whole viewport: it toggles a
 * class on <html>/<body> and injects its own style, then restores the site on
 * exit, submit or timer expiry. Navigation uses location.hash. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  /* ---------- tiny helpers replacing the old EC.* calls ---------- */

  function e(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function storeGet(key, fallback) {
    return window.LearnData && window.LearnData.store
      ? window.LearnData.store.get(key, fallback) : fallback;
  }
  function storeSet(key, value) {
    if (window.LearnData && window.LearnData.store) window.LearnData.store.set(key, value);
  }
  function storeDel(key) {
    if (window.LearnData && window.LearnData.store) window.LearnData.store.remove(key);
  }
  function rawGet(key, fallback) {
    return window.LearnData && window.LearnData.raw
      ? window.LearnData.raw.get(key, fallback) : fallback;
  }
  function loadData(name) {
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      return Promise.reject(new Error('LearnData is not available'));
    }
    try { return window.LearnData.load(name); } catch (err) { return Promise.reject(err); }
  }

  var EXAM_CLASS = 'ecbiz-mocks-exam';
  var STYLE_ID = 'mk-native-mocks-style';
  var DRAFT_KEY = 'finance_exam_draft';                 // ecbiz_finance_exam_draft
  var LEGACY_DRAFT_KEY = 'ecbiz_finance_exam_draft';    // raw key written by the old app
  var DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
  var DEFAULT_HOME_HASH = '#business';

  // ------------------------------------------------------------------
  // Configuration — mirrors EXAM_CONFIGS in MockExamMode.tsx. Alongside the
  // three shorter formats, the two full 80-mark / 90-minute papers are offered
  // in the order they appear in the Cambridge IGCSE Business 0264 syllabus.
  // ------------------------------------------------------------------
  var EXAM_CONFIGS = [
    {
      id: 'paper1_full_exam',
      paperLabel: 'Paper 1 · Full exam',
      title: 'Full Paper 1 exam',
      durationSeconds: 90 * 60,
      durationLabel: '1 hour 30 minutes',
      totalMarks: 80,
      questionMix: '4 × (2 + 4 + 6 + 8 marks) = 80 marks · 4 compulsory questions',
      description: 'Four compulsory questions in the real Paper 1 format — short answers and structured data responses, each with stimulus material. 80 marks in 1 hour 30 minutes.',
      accent: 'var(--ch3)'
    },
    {
      id: 'paper2_full_exam',
      paperLabel: 'Paper 2 · Full exam',
      title: 'Full Paper 2 exam',
      durationSeconds: 90 * 60,
      durationLabel: '1 hour 30 minutes',
      totalMarks: 80,
      questionMix: '4 × (8 + 12 marks) = 80 marks · 4 compulsory questions',
      description: 'Four compulsory questions from the case study insert with Appendices 1–3, exactly as in the real 80-mark Paper 2. 1 hour 30 minutes.',
      accent: 'var(--ch0)'
    },
    {
      id: 'paper1',
      paperLabel: 'Paper 1',
      title: 'Paper 1 Mock',
      durationSeconds: 30 * 60,
      durationLabel: '30 minutes',
      totalMarks: 20,
      questionMix: '1 × 2-mark · 1 × 4-mark · 1 × 6-mark · 1 × 8-mark',
      description: 'One full Paper 1 case study, followed by all four structured questions in the same order as the real exam.',
      accent: 'var(--ch3)'
    },
    {
      id: 'paper2_full',
      paperLabel: 'Paper 2 · Full',
      title: 'Paper 2 Full Mock',
      durationSeconds: 60 * 60,
      durationLabel: '1 hour',
      totalMarks: 40,
      questionMix: '2 × 8-mark · 2 × 12-mark',
      description: 'Full Paper 2 case study insert with Appendices 1–3, two 8-mark questions and two 12-mark questions.',
      accent: 'var(--ch0)'
    },
    {
      id: 'paper2_short',
      paperLabel: 'Paper 2 · Short',
      title: 'Paper 2 Short Mock',
      durationSeconds: 30 * 60,
      durationLabel: '30 minutes',
      totalMarks: 20,
      questionMix: '1 × 8-mark · 1 × 12-mark',
      description: 'Short Paper 2 case study insert with Appendices 1–3, one 8-mark question and one 12-mark question.',
      accent: 'var(--ch4)'
    }
  ];

  var MARK_SCHEME_LABELS = {
    knowledge_max_1: 'Knowledge (AO1)',
    knowledge_max_2: 'Knowledge (AO1)',
    application_max_1: 'Application (AO2)',
    application_max_2: 'Application (AO2)',
    analysis_max_2: 'Analysis (AO3)',
    evaluation_max_2: 'Evaluation (AO4)',
    application_analysis_max_6: 'Application & Analysis (AO2/AO3)',
    points_max_2: 'Points Identified (AO1)',
    identification_max_2: 'Identification (AO1)',
    identification_max_4: 'Identification (AO1)',
    explanation_max_4: 'Explanation (AO2/AO3)',
    explanation_max_6: 'Explanation (AO2/AO3)',
    working_max_2: 'Method & Working',
    working_max_4: 'Method & Working',
    answer_max_2: 'Result / Answer',
    level_1_1_to_4: 'Level 1 (1–4 marks)',
    level_2_5_to_8: 'Level 2 (5–8 marks)',
    level_3_9_to_12: 'Level 3 (9–12 marks)',
    working_marks: 'Working & Method'
  };

  // ------------------------------------------------------------------
  // Module state — persists across re-renders (e.g. a router re-render)
  // ------------------------------------------------------------------
  var stage = 'select'; // select | active | finished
  var exam = null;
  var answers = {};
  var selfMarks = {};
  var currentIndex = 0;
  var deadline = 0;
  var timeLeft = 0;
  var timerId = null;
  var ranOutOfTime = false;
  var showCaseStudy = true;
  var mainEl = null;
  var p1Data = null;
  var p2Data = null;
  var lastRecordId = null;
  var layout = 'stacked'; // 'stacked' | 'columns'
  var caseTab = 'narrative';
  var draftNotice = null;
  var migratedLegacy = false;
  var renderSeq = 0;
  var homeHash = DEFAULT_HOME_HASH;

  // ------------------------------------------------------------------
  // Small ES5 helpers
  // ------------------------------------------------------------------
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function formatTime(seconds) {
    seconds = Math.max(0, seconds || 0);
    return Math.floor(seconds / 60) + ':' + pad2(seconds % 60);
  }
  function countWords(text) {
    var t = String(text == null ? '' : text).replace(/^\s+|\s+$/g, '');
    return t ? t.split(/\s+/).length : 0;
  }
  function forEachNode(list, fn) { Array.prototype.forEach.call(list, fn); }
  function humaniseKey(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }
  function canonicalId(id) {
    var i = id.lastIndexOf('-');
    return i >= 0 ? id.slice(0, i) + '_' + id.slice(i + 1) : id;
  }
  function pickRandom(items, count) {
    var arr = items.slice(), i, j, tmp;
    for (i = arr.length - 1; i > 0; i -= 1) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr.slice(0, Math.min(count, arr.length));
  }
  function flattenMarkScheme(scheme) {
    if (!scheme) return [];
    var out = [];
    Object.keys(scheme).forEach(function (key) {
      var value = scheme[key], points = [];
      if (Object.prototype.toString.call(value) === '[object Array]') {
        value.forEach(function (entry) { if (entry != null && String(entry)) points.push(String(entry)); });
      } else if (typeof value === 'string' && value.replace(/^\s+|\s+$/g, '')) {
        points.push(value);
      }
      if (points.length) {
        out.push({ key: key, label: MARK_SCHEME_LABELS[key] || humaniseKey(key), points: points });
      }
    });
    return out;
  }
  function getGrade(percentage) {
    if (percentage >= 80) return { grade: 'A*', label: 'Outstanding (A*)' };
    if (percentage >= 70) return { grade: 'A', label: 'Excellent (A)' };
    if (percentage >= 60) return { grade: 'B', label: 'Good (B)' };
    if (percentage >= 50) return { grade: 'C', label: 'Competent (C)' };
    if (percentage >= 40) return { grade: 'D', label: 'Developing (D)' };
    return { grade: 'U', label: 'Ungraded (U)' };
  }
  function clockTone() {
    if (timeLeft <= 60) return 'is-danger';
    if (timeLeft <= 300) return 'is-warn';
    return 'is-normal';
  }

  // On-screen layout preference. The old raw keys are ecbiz_exam_layout and
  // ecbiz_mock_layout; LearnData.store adds the same ecbiz_ prefix.
  function isLayout(value) { return value === 'stacked' || value === 'columns'; }
  function loadExamLayout() {
    var current = storeGet('exam_layout');
    if (isLayout(current)) return current;
    var legacy = storeGet('mock_layout');
    if (isLayout(legacy)) {
      storeSet('exam_layout', legacy);
      storeDel('mock_layout');
      return legacy;
    }
    return 'stacked';
  }
  function saveExamLayout(next) { storeSet('exam_layout', next); }
  function changeLayout(next) {
    if (!isLayout(next) || next === layout) return;
    layout = next;
    saveExamLayout(next);
    if (stage === 'active') renderActive(mainEl);
    else if (stage === 'finished') renderFinished(mainEl);
    else renderSelect(mainEl);
  }

  // Unseen-question filtering: completed ids are kept in ecbiz_completed_questions.
  function getDoneIds() {
    var done = storeGet('completed_questions', []);
    return Object.prototype.toString.call(done) === '[object Array]' ? done : [];
  }

  // ------------------------------------------------------------------
  // In-progress exam autosave. LearnData.store writes ecbiz_finance_exam_draft;
  // the raw key is also read so a legacy draft can be migrated in place.
  // ------------------------------------------------------------------
  function parseDraft(raw) {
    if (raw == null) return null;
    if (typeof raw === 'object') return raw;
    try { return JSON.parse(raw); } catch (err) { return null; }
  }
  function normaliseAnswers(value) {
    var out = {};
    if (!value || typeof value !== 'object') return out;
    Object.keys(value).forEach(function (k) {
      var v = value[k];
      out[k] = v == null ? '' : String(v);
    });
    return out;
  }
  function finiteOr(value, fallback) {
    if (value === null || value === undefined || value === '') return fallback;
    var n = Number(value);
    return isFinite(n) ? n : fallback;
  }
  function firstFinite(values, fallback) {
    for (var i = 0; i < values.length; i += 1) {
      var n = finiteOr(values[i], null);
      if (n !== null) return n;
    }
    return fallback;
  }
  function isExamId(id) {
    var ok = false;
    EXAM_CONFIGS.forEach(function (c) { if (c.id === id) ok = true; });
    return ok;
  }
  function clampIndex(index, length) {
    var n = parseInt(index, 10);
    if (isNaN(n) || n < 0) n = 0;
    if (length > 0 && n >= length) n = length - 1;
    return n;
  }
  function draftSecondsLeft(d) {
    if (!d) return 0;
    var end = finiteOr(d.deadline, 0);
    if (end) return Math.max(0, Math.ceil((end - Date.now()) / 1000));
    var left = finiteOr(d.timeLeft != null ? d.timeLeft : d.timeLeftSeconds, 0);
    return left > 0 ? Math.floor(left) : 0;
  }

  // Convert a legacy React draft into the snapshot shape in place. A snapshot
  // we already wrote has savedAt and is left alone, so newer answers survive.
  function migrateLegacyDraft() {
    var legacy = parseDraft(rawGet(LEGACY_DRAFT_KEY));
    if (!legacy || typeof legacy !== 'object') return;
    if (finiteOr(legacy.savedAt, 0)) return;
    var id = legacy.examId || legacy.exam_id || legacy.mockId || 'paper1_full_exam';
    if (!isExamId(id)) id = 'paper1_full_exam';
    var remaining = firstFinite([legacy.remaining, legacy.timeLeftSeconds, legacy.timeLeft, legacy.time_left], 0);
    var tab = legacy.caseTab || legacy.case_tab || 'narrative';
    var idx = firstFinite([legacy.questionIndex, legacy.currentIdx, legacy.currentIndex, legacy.index], 0);
    storeSet(DRAFT_KEY, {
      answers: normaliseAnswers(legacy.answers || legacy.responses),
      timeLeft: remaining > 0 ? Math.floor(remaining) : 0,
      deadline: Date.now() + (remaining > 0 ? Math.floor(remaining) : 0) * 1000,
      currentIndex: idx > 0 ? Math.floor(idx) : 0,
      caseTab: tab,
      examId: id,
      showCaseStudy: legacy.showCaseStudy !== false && tab !== 'hidden',
      savedAt: firstFinite([legacy.lastSavedAt, legacy.savedAt], Date.now())
    });
  }

  // A draft is only offered for its own exam, within seven days, while time
  // is still remaining on the clock.
  function readDraft() {
    var d = storeGet(DRAFT_KEY, null);
    if (!d || typeof d !== 'object' || !isExamId(d.examId)) return null;
    var savedAt = finiteOr(d.savedAt, 0);
    var age = Date.now() - savedAt;
    if (!savedAt || age > DRAFT_MAX_AGE_MS || age < -DRAFT_MAX_AGE_MS) return null;
    if (draftSecondsLeft(d) <= 0) return null;
    return d;
  }
  function saveDraft() {
    if (!exam || stage !== 'active') return;
    storeSet(DRAFT_KEY, {
      answers: answers,
      deadline: deadline,
      timeLeft: timeLeft,
      currentIndex: currentIndex,
      caseTab: caseTab,
      examId: exam.id,
      showCaseStudy: showCaseStudy,
      savedAt: Date.now()
    });
  }
  function clearDraft() {
    storeDel(DRAFT_KEY);
    draftNotice = null;
  }

  // ------------------------------------------------------------------
  // Inline lucide-style icons: static SVG markup, no runtime dependency.
  // ------------------------------------------------------------------
  function ico(path, cls) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' + cls + '" aria-hidden="true">' + path + '</svg>';
  }
  var ICON = {
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronUp: '<path d="m18 15-6-6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    columns2: '<rect width="6" height="18" x="3" y="3" rx="1"/><rect width="6" height="18" x="15" y="3" rx="1"/>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    listChecks: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    rows2: '<rect width="18" height="6" x="3" y="3" rx="1"/><rect width="18" height="6" x="3" y="15" rx="1"/>',
    shieldAlert: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>'
  };

  // ------------------------------------------------------------------
  // Distraction-free mode. While the clock is running this module's own style
  // hides all site chrome and lets the exam root own the viewport. The class is
  // toggled here only — no messages to a host are needed once native.
  // ------------------------------------------------------------------
  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      /* module styles, scoped to this tool */
      '.mk-root{color:var(--ink);font-family:var(--display);background:var(--paper,#fffefa);}',
      '.mk-root.page{max-width:none;margin:0;padding:0}',
      '.mk-root *,.mk-root *::before,.mk-root *::after{box-sizing:border-box}',
      '.mk-root .hidden-mock-lg{display:inline-flex}',
      '.mk-root .mk-head{position:sticky;top:0;z-index:30;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:11px clamp(12px,2.4vw,26px);background:rgba(255,255,255,.95);border-bottom:1px solid var(--line);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
      '.mk-root .mk-head-l,.mk-root .mk-head-r{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-width:0}',
      '.mk-root .mk-badge{display:inline-block;padding:5px 11px;border-radius:8px;background:#8b1e1e;color:#fff;font:500 11px/1.2 var(--mono);letter-spacing:.1em;text-transform:uppercase;white-space:nowrap}',
      '.mk-root .mk-badge.done{background:var(--good)}',
      '.mk-root .mk-head-sub{font:400 12.5px var(--mono);color:var(--ink-3);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.mk-root .mk-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink);font:500 13.5px var(--display);cursor:pointer}',
      '.mk-root .mk-btn:hover{border-color:var(--accent);color:var(--accent)}',
      '.mk-root .mk-btn.solid{background:var(--fresh,#203e32);border-color:var(--fresh,#203e32);color:var(--lime,#e4eeb2)}',
      '.mk-root .mk-btn.solid:hover{background:var(--fresh-deep,#132c27);color:var(--lime,#e4eeb2)}',
      '.mk-root .mk-btn.finish{background:var(--good);border-color:var(--good);color:#fff}',
      '.mk-root .mk-btn.finish:hover{background:#25653f;color:#fff}',
      '.mk-root .mk-btn:disabled{opacity:.4;cursor:default}',
      '.mk-root .mk-ico{width:15px;height:15px;flex:none}',
      '.mk-root .mk-ico-sm{width:13px;height:13px;flex:none}',
      '.mk-root .mk-icon-btn{width:32px;height:32px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink-2);display:inline-grid;place-items:center;cursor:pointer}',
      '.mk-root .mk-icon-btn.is-on{background:var(--fresh,#203e32);border-color:var(--fresh,#203e32);color:var(--lime,#e4eeb2)}',
      '.mk-root .mk-layout{display:inline-flex;gap:3px;padding:3px;border-radius:999px;background:rgba(19,44,39,.06)}',
      '.mk-root .mk-status .mk-layout{display:none}',
      '.mk-root .mk-page{flex:1;min-height:0;overflow-y:auto;max-width:1240px;width:100%;margin:0 auto;padding:26px clamp(14px,3vw,30px) 70px}',
      '.mk-root .mk-hero{display:grid;gap:9px;margin-bottom:22px}',
      '.mk-root .mk-hero h1{font-weight:300;font-size:clamp(32px,4.4vw,52px);line-height:1.06}',
      '.mk-root .mk-hero h1 span{color:var(--hue,var(--accent))}',
      '.mk-root .mk-lede,.mk-root .mk-note{font:400 15px/1.55 var(--body);color:var(--ink-2)}',
      '.mk-root .mk-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}',
      '.mk-root .mk-card{display:block;width:100%;text-align:left;padding:18px 20px;border-top:4px solid var(--mk,var(--accent));cursor:pointer;background:#fff;box-shadow:var(--shadow)}',
      '.mk-root .mk-card:hover{transform:translateY(-2px);box-shadow:0 16px 32px -18px rgba(19,44,39,.5)}',
      '.mk-root .mk-card-top{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:12px}',
      '.mk-root .mk-card-tag{font:500 11px var(--mono);letter-spacing:.08em;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--mk,var(--accent)) 14%,#fff);color:var(--mk,var(--accent))}',
      '.mk-root .mk-card-time{font:400 12px var(--mono);color:var(--ink-3)}',
      '.mk-root .mk-card h2{font-size:23px;line-height:1.15}',
      '.mk-root .mk-card-marks{font:500 13px var(--mono);color:var(--ink-2);margin-top:4px}',
      '.mk-root .mk-card-mix{font:500 11.5px/1.4 var(--display);color:var(--ink);margin-top:12px}',
      '.mk-root .mk-card-copy{font:400 13.5px/1.5 var(--body);color:var(--ink-2);margin-top:6px}',
      '.mk-root .mk-card-go{display:inline-flex;align-items:center;gap:6px;font:500 13px var(--display);color:var(--mk,var(--accent));margin-top:14px;padding-top:10px;border-top:1px solid var(--line);width:100%}',
      '.mk-root .mk-resume,.mk-root .mk-picker,.mk-root .mk-strict{padding:16px 18px;margin-bottom:18px}',
      '.mk-root .mk-resume{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;border:1px solid color-mix(in srgb,var(--accent) 35%,#fff);background:var(--tint)}',
      '.mk-root .mk-resume p{font:400 13.5px/1.45 var(--body);color:var(--ink-2)}',
      '.mk-root .mk-resume b{font-weight:500;color:var(--ink)}',
      '.mk-root .mk-resume-actions{display:flex;gap:8px;flex-wrap:wrap}',
      '.mk-root .mk-picker h2,.mk-root .mk-strict strong{font:500 14px var(--display);letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}',
      '.mk-root .mk-picker p,.mk-root .mk-strict p{font:400 13.5px/1.5 var(--body);color:var(--ink-2);margin-top:5px}',
      '.mk-root .mk-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}',
      '.mk-root .mk-choice{display:block;text-align:left;padding:14px;border-radius:12px;border:1px solid var(--line);background:#fff;cursor:pointer}',
      '.mk-root .mk-choice:hover{border-color:var(--accent)}',
      '.mk-root .mk-choice.is-on{border-color:var(--fresh,#203e32);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--accent) 22%,transparent);background:var(--tint)}',
      '.mk-root .mk-choice-head{display:flex;gap:10px;align-items:flex-start}',
      '.mk-root .mk-choice-head b{font:500 14px/1.3 var(--display);color:var(--ink);display:block}',
      '.mk-root .mk-choice-head span{font:400 12.5px/1.4 var(--body);color:var(--ink-2);display:block;margin-top:2px}',
      '.mk-root .mk-preview{display:grid;gap:4px;margin-top:12px}',
      '.mk-root .mk-preview i{display:block;height:11px;border-radius:5px;background:color-mix(in srgb,var(--accent) 30%,#fff)}',
      '.mk-root .mk-preview i.alt{height:22px;background:var(--tint)}',
      '.mk-root .mk-preview.two{grid-template-columns:1fr 1fr}',
      '.mk-root .mk-strict{border:1px solid color-mix(in srgb,var(--sun) 45%,#fff);background:var(--sun-tint);display:flex;gap:12px;align-items:flex-start}',
      '.mk-root .mk-strict .mk-ico{color:#a5561d;margin-top:2px}',
      /* active exam */
      '.mk-root .mk-work{flex:1;min-height:0;overflow-y:auto;width:100%;max-width:1500px;margin:0 auto;padding:18px clamp(12px,2.6vw,28px) 60px}',
      '.mk-root .mk-work.is-columns{max-width:1800px}',
      '.mk-root .mk-layout-stacked{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}',
      '.mk-root .mk-main{min-width:0}',
      '.mk-root .mk-aside{display:grid;gap:12px;position:sticky;top:8px}',
      '.mk-root .mk-grid-columns{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);gap:18px;align-items:start}',
      '.mk-root .mk-col-left{min-width:0;position:sticky;top:8px;max-height:calc(100vh - 110px);overflow-y:auto}',
      '.mk-root .mk-col-right{min-width:0}',
      '.mk-root .mk-toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 12px;margin-bottom:16px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.95);position:sticky;top:8px;z-index:20}',
      '.mk-root .mk-toolbar details{position:relative;margin-left:auto}',
      '.mk-root .mk-toolbar summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border:1px solid var(--line);border-radius:999px;font:500 13.5px var(--display);color:var(--ink-2)}',
      '.mk-root .mk-toolbar summary::-webkit-details-marker{display:none}',
      '.mk-root .mk-dropdown{position:absolute;right:0;top:40px;z-index:40;width:min(340px,86vw);max-height:70vh;overflow:auto;padding:12px;border:1px solid var(--line);border-radius:14px;background:#fff;box-shadow:var(--shadow)}',
      '.mk-root .mk-status{margin-bottom:16px}',
      '.mk-root .mk-status-row{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:7px}',
      '.mk-root .mk-status-row>span{font:500 12.5px var(--mono);color:var(--ink-2)}',
      '.mk-root .mk-track{height:6px;border-radius:99px;background:rgba(19,44,39,.11);overflow:hidden}',
      '.mk-root .mk-track i{display:block;height:100%;width:var(--v,0%);border-radius:99px;background:linear-gradient(90deg,var(--accent),var(--hue,var(--accent)));transition:width .35s}',
      '.mk-root .mk-track.green i{background:var(--good)}',
      '.mk-root .mk-case{padding:0;overflow:hidden;margin-bottom:16px}',
      '.mk-root .mk-case-toggle{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;padding:12px 16px;text-align:left;border:0;background:#f6f9e8;cursor:pointer}',
      '.mk-root .mk-case-toggle b{font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink);display:block}',
      '.mk-root .mk-case-toggle small{font:400 11.5px var(--mono);color:var(--ink-3);display:block;margin-top:2px}',
      '.mk-root .mk-case-more{display:inline-flex;align-items:center;gap:5px;font:500 11px var(--mono);color:var(--ink-2);white-space:nowrap}',
      '.mk-root .mk-case-body{display:grid;gap:14px;padding:16px 18px}',
      '.mk-root .mk-case-sec h5{font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);margin:0 0 6px}',
      '.mk-root .mk-case-sec p{white-space:pre-line;font:400 14px/1.55 var(--body);color:var(--ink)}',
      '.mk-root .mk-app{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#fffdf3}',
      '.mk-root .mk-app h6{margin:0;padding:8px 12px;border-bottom:1px solid var(--line);background:#f6f9e8;font:500 11px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink)}',
      '.mk-root .mk-app>div{padding:12px}',
      '.mk-root .mk-table{width:100%;border-collapse:collapse;font:400 12.5px/1.4 var(--body);color:var(--ink)}',
      '.mk-root .mk-table th,.mk-root .mk-table td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}',
      '.mk-root .mk-table thead th{background:var(--fresh,#203e32);color:#fff;font-family:var(--mono);font-weight:500}',
      '.mk-root .mk-table-title{font:500 11.5px var(--display);color:var(--ink);margin-bottom:6px}',
      '.mk-root .mk-stim,.mk-root .mk-stim-review{padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:#fff;margin-bottom:16px}',
      '.mk-root .mk-stim h5,.mk-root .mk-stim-review h5{font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);margin:0 0 8px}',
      '.mk-root .mk-stim-review{background:#f6f9e8}',
      '.mk-root .mk-q{padding:18px 20px;margin-bottom:16px;border:2px solid var(--line);border-radius:16px;background:#fff}',
      '.mk-root .mk-q-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px}',
      '.mk-root .mk-q-badge{padding:3px 9px;border-radius:6px;background:var(--fresh,#203e32);color:#fff;font:500 11px var(--mono);text-transform:uppercase}',
      '.mk-root .mk-q-marks{padding:3px 9px;border-radius:6px;background:var(--good-tint);color:var(--good);font:500 11px var(--mono)}',
      '.mk-root .mk-q-head small{font:400 11.5px var(--mono);color:var(--ink-3)}',
      '.mk-root .mk-part{display:grid;gap:6px;margin-bottom:20px}',
      '.mk-root .mk-part:last-child{margin-bottom:0}',
      '.mk-root .mk-part-head{display:flex;gap:10px;align-items:baseline}',
      '.mk-root .mk-part-head b{font:500 13px var(--mono);color:var(--ink)}',
      '.mk-root .mk-part-head span{font:400 11.5px var(--mono);color:var(--ink-3)}',
      '.mk-root .mk-qtext{font:500 clamp(16px,1.5vw,19px)/1.45 var(--display);color:var(--ink);margin:0}',
      '.mk-root .mk-label{font:500 10.5px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}',
      '.mk-root .mk-textarea{width:100%;min-height:120px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:#fffdf3;font:400 15.5px/1.6 var(--body);color:var(--ink);resize:vertical}',
      '.mk-root .mk-textarea:focus{outline:2px solid color-mix(in srgb,var(--accent) 50%,transparent);border-color:transparent}',
      '.mk-root .mk-wc{display:flex;justify-content:space-between;gap:10px;font:400 11px var(--mono);color:var(--ink-3)}',
      '.mk-root .mk-qnav{display:flex;justify-content:space-between;gap:10px;margin-top:6px}',
      '.mk-root .mk-clock{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;border:1px solid var(--line);font:500 13px var(--mono);font-variant-numeric:tabular-nums;background:var(--fresh,#203e32);color:#fff;border-color:var(--fresh,#203e32)}',
      '.mk-root .mk-clock.is-warn{background:var(--sun);color:#1c1508;border-color:var(--sun)}',
      '.mk-root .mk-clock.is-danger{background:var(--bad);color:#fff;border-color:var(--bad);animation:mkPulse 1.1s ease-in-out infinite}',
      '@keyframes mkPulse{50%{opacity:.65}}',
      '.mk-root .mk-clock-big{display:block;padding:12px;border-radius:12px;border:1px solid var(--line);text-align:center;font:500 30px/1 var(--mono);font-variant-numeric:tabular-nums;background:var(--fresh,#203e32);color:#fff;border-color:var(--fresh,#203e32)}',
      '.mk-root .mk-clock-big.is-warn{background:var(--sun);color:#1c1508;border-color:var(--sun)}',
      '.mk-root .mk-clock-big.is-danger{background:var(--bad);color:#fff;border-color:var(--bad);animation:mkPulse 1.1s ease-in-out infinite}',
      '.mk-root .mk-cardbox{padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:#fff}',
      '.mk-root .mk-cardbox h3{display:flex;gap:8px;align-items:center;font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);margin:0 0 10px}',
      '.mk-root .mk-cardbox>p{font:400 11.5px/1.45 var(--body);color:var(--ink-3);margin-top:8px}',
      '.mk-root .mk-nav-list{display:grid;gap:6px}',
      '.mk-root .mk-nav-btn{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:#fff;color:var(--ink-2);font:500 12px var(--display);cursor:pointer}',
      '.mk-root .mk-nav-btn>span{display:flex;align-items:center;gap:8px;min-width:0}',
      '.mk-root .mk-nav-btn i{font-style:normal;flex:none;width:20px;height:20px;border-radius:50%;background:rgba(19,44,39,.08);display:grid;place-items:center;font:500 10px var(--mono)}',
      '.mk-root .mk-nav-btn.is-answered{background:#ecf6ee;border-color:#b6dcc2;color:var(--good)}',
      '.mk-root .mk-nav-btn.is-current{background:var(--fresh,#203e32);border-color:var(--fresh,#203e32);color:var(--lime,#e4eeb2)}',
      '.mk-root .mk-nav-btn.is-current i{background:rgba(255,255,255,.16)}',
      '.mk-root .mk-nav-foot{padding-top:10px;margin-top:10px;border-top:1px solid var(--line)}',
      '.mk-root .mk-nav-foot div:first-child{display:flex;justify-content:space-between;gap:8px;font:400 10.5px var(--mono);color:var(--ink-3);margin-bottom:6px}',
      '.mk-root .mk-nav-foot .mk-btn{margin-top:12px;width:100%}',
      /* review / results */
      '.mk-root .mk-sum{padding:18px 20px;margin-bottom:18px;display:flex;flex-wrap:wrap;gap:18px;justify-content:space-between;align-items:center;border:1px solid var(--line);border-radius:16px;background:#fff}',
      '.mk-root .mk-sum-label{font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3)}',
      '.mk-root .mk-sum-number{font:500 34px/1 var(--mono);color:var(--ink);font-variant-numeric:tabular-nums}',
      '.mk-root .mk-sum-number small{font-size:16px;color:var(--ink-3)}',
      '.mk-root .mk-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}',
      '.mk-root .mk-stat{padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:#fff}',
      '.mk-root .mk-stat b{font:500 22px/1.1 var(--mono);color:var(--ink);display:block;margin-top:5px;font-variant-numeric:tabular-nums}',
      '.mk-root .mk-reviews{display:grid;gap:16px}',
      '.mk-root .mk-review{overflow:hidden;margin-bottom:16px}',
      '.mk-root .mk-review-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 16px;background:#f6f9e8;border-bottom:1px solid var(--line)}',
      '.mk-root .mk-review-no{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--fresh,#203e32);color:#fff;font:500 11px var(--mono)}',
      '.mk-root .mk-review-head span{font:500 10.5px var(--mono);letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:6px;background:var(--tint);color:var(--ink)}',
      '.mk-root .mk-review-head .mk-chip-green{background:var(--good-tint);color:var(--good)}',
      '.mk-root .mk-review-head em{font:400 11px var(--mono);font-style:normal;color:var(--ink-3)}',
      '.mk-root .mk-review-body{display:grid;gap:14px;padding:16px 18px}',
      '.mk-root .mk-review-body>h3{font:500 17px/1.4 var(--display);color:var(--ink);margin:0}',
      '.mk-root .mk-reveal{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}',
      '.mk-root .mk-reveal>div>span{font:500 10.5px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);display:block;margin-bottom:6px}',
      '.mk-root .mk-ans,.mk-root .mk-model{min-height:84px;padding:12px;border-radius:11px;border:1px solid var(--line);white-space:pre-wrap;font:400 13.5px/1.55 var(--body);color:var(--ink);background:#fffdf3}',
      '.mk-root .mk-ans.empty{border-style:dashed;border-color:var(--bad);background:var(--bad-tint);color:var(--bad);font-style:italic}',
      '.mk-root .mk-model{background:var(--good-tint);border-color:color-mix(in srgb,var(--good) 40%,#fff)}',
      '.mk-root .mk-scheme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
      '.mk-root .mk-scheme-group{padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:#fffdf3}',
      '.mk-root .mk-scheme-group b{font:500 10.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink);display:block;margin-bottom:6px}',
      '.mk-root .mk-scheme-group ul{margin:0;padding-left:16px;display:grid;gap:4px;font:400 12.5px/1.45 var(--body);color:var(--ink-2)}',
      '.mk-root .mk-selfmark{display:grid;gap:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:#f6f9e8}',
      '.mk-root .mk-selfmark-top{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center}',
      '.mk-root .mk-selfmark-top>span{font:500 10.5px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink)}',
      '.mk-root .mk-selfmark-top label{font:400 12px var(--mono);color:var(--ink-2)}',
      '.mk-root .mk-selfmark input{width:64px;padding:4px 8px;border:1px solid var(--line);border-radius:8px;font:500 13px var(--mono);color:var(--ink);background:#fff}',
      '.mk-root .mk-bands{display:flex;flex-wrap:wrap;gap:6px}',
      '.mk-root .band-btn{padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink-2);font:500 10.5px var(--mono);cursor:pointer}',
      '.mk-root .band-btn.is-on{background:var(--fresh,#203e32);border-color:var(--fresh,#203e32);color:var(--lime,#e4eeb2)}',
      '.mk-root .mk-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:26px}',
      '.mk-root .mk-error{margin-top:16px;padding:14px 16px;border:1px solid var(--bad);border-radius:12px;background:var(--bad-tint);color:var(--bad);font:400 14px/1.5 var(--body)}',
      /* full screen: only while a clock is running */
      'html.' + EXAM_CLASS + ',html.' + EXAM_CLASS + ' body{width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important}',
      'html.' + EXAM_CLASS + ' body>*:not(#view){display:none!important}',
      'html.' + EXAM_CLASS + ' .fresh-subject-bar,html.' + EXAM_CLASS + ' .fresh-subject-course,' +
        'html.' + EXAM_CLASS + ' .bar,html.' + EXAM_CLASS + ' #bar,' +
        'html.' + EXAM_CLASS + ' .start,html.' + EXAM_CLASS + ' #science-loading,' +
        'html.' + EXAM_CLASS + ' #air,html.' + EXAM_CLASS + ' footer,' +
        'html.' + EXAM_CLASS + ' .hm-foot,html.' + EXAM_CLASS + ' .skip,' +
        'html.' + EXAM_CLASS + ' #ecbiz-global-overlay-host,html.' + EXAM_CLASS + ' .ecv-overlay,' +
        'html.' + EXAM_CLASS + ' .gisp-floating,html.' + EXAM_CLASS + ' .sticker-badge,' +
        'html.' + EXAM_CLASS + ' [class*="floating"],html.' + EXAM_CLASS + ' [class*="chat"],' +
        'html.' + EXAM_CLASS + ' [class*="feedback"],html.' + EXAM_CLASS + ' [class*="help-widget"],' +
        'html.' + EXAM_CLASS + ' [id*="chat"],html.' + EXAM_CLASS + ' [id*="feedback"]{display:none!important}',
      'html.' + EXAM_CLASS + ' #view{position:static!important;display:block!important;width:auto!important;height:auto!important;max-width:none!important;margin:0!important;padding:0!important;overflow:visible!important}',
      'html.' + EXAM_CLASS + ' .mk-root{position:fixed!important;inset:0!important;z-index:2147483000!important;width:100vw!important;height:100vh!important;min-height:0!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important;display:flex!important;flex-direction:column!important;background:var(--paper,#fffefa)!important}',
      'html.' + EXAM_CLASS + ' .mk-head .mk-layout{display:none}',
      'html.' + EXAM_CLASS + ' .mk-status .mk-layout{display:inline-flex}',
      'html.' + EXAM_CLASS + ' [data-ec-action="exit"]{opacity:.5}',
      'html.' + EXAM_CLASS + ' [data-ec-action="exit"]:hover,html.' + EXAM_CLASS + ' [data-ec-action="exit"]:focus-visible{opacity:1}',
      '@media(max-width:900px){.mk-root .mk-layout-stacked,.mk-root .mk-grid-columns{grid-template-columns:minmax(0,1fr)}.mk-root .mk-aside,.mk-root .mk-col-left{position:static;max-height:none}.mk-root .mk-stats,.mk-root .mk-reveal,.mk-root .mk-scheme-grid,.mk-root .mk-choices{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media(max-width:600px){.mk-root .mk-stats,.mk-root .mk-reveal,.mk-root .mk-scheme-grid,.mk-root .mk-choices{grid-template-columns:minmax(0,1fr)}.mk-root .mk-head-sub{display:none}.mk-root .mk-toolbar details{margin-left:0}.mk-root .hidden-mock-lg{display:none}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function setExamMode(on) {
    on = !!on;
    if (on) ensureStyle();
    var html = document.documentElement, body = document.body;
    if (!html || !body) return;
    html.classList.toggle(EXAM_CLASS, on);
    body.classList.toggle(EXAM_CLASS, on);
  }
  // Re-assert the class from the authoritative module stage if the host adds
  // or removes body classes while an exam is running.
  function syncExamClass() {
    var want = stage === 'active' && !!mainEl && !!mainEl.querySelector('[data-ec-mocks-root]');
    setExamMode(want);
  }
  if (typeof window.MutationObserver === 'function') {
    try {
      new window.MutationObserver(syncExamClass).observe(document.body, {
        attributes: true, attributeFilter: ['class']
      });
    } catch (err) { /* not critical */ }
  }
  window.addEventListener('pagehide', function () { setExamMode(false); });
  window.addEventListener('beforeunload', function () { setExamMode(false); });

  // Navigate inside the learn-site router. Exam chrome is restored first.
  function navigateHome(clearState) {
    stopTimer();
    setExamMode(false);
    if (clearState) {
      exam = null; answers = {}; selfMarks = {}; currentIndex = 0;
      lastRecordId = null; stage = 'select';
    }
    if (location.hash !== homeHash) location.hash = homeHash;
  }

  // ------------------------------------------------------------------
  // Paper construction — one real case/set chosen at random from the bank.
  // Questions already practised are excluded, with a fallback so a full paper
  // can always be generated. Ids and mark schemes are unchanged.
  // ------------------------------------------------------------------
  function buildAppendices(insert) {
    var list = [];
    var marketing = insert.appendix_1_marketing_ops;
    if (typeof marketing === 'string' && marketing.replace(/^\s+|\s+$/g, '')) {
      list.push({ id: 'appendix-1', title: 'Appendix 1 — Marketing & Operations', body: marketing });
    }
    var financial = insert.appendix_2_financial_data;
    if (typeof financial === 'string' && financial.replace(/^\s+|\s+$/g, '')) {
      list.push({ id: 'appendix-2', title: 'Appendix 2 — Financial Data', body: financial });
    } else if (financial && typeof financial === 'object') {
      list.push({ id: 'appendix-2', title: 'Appendix 2 — Financial Data', table: financial });
    }
    var external = insert.appendix_3_external_environment;
    if (typeof external === 'string' && external.replace(/^\s+|\s+$/g, '')) {
      list.push({ id: 'appendix-3', title: 'Appendix 3 — External Environment', body: external });
    }
    return list;
  }

  function makeQuestion(id, number, marks, parts, scheme, extra) {
    var q = {
      id: id, canonical: canonicalId(id), number: number, marks: marks,
      parts: parts, markScheme: scheme
    };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }

  function createPaper1Exam(data, mode, doneIds) {
    var full = mode === 'full_exam';
    var isDone = function (scenarioId, question) {
      return doneIds.indexOf(scenarioId + '_' + question.part) >= 0;
    };

    if (full) {
      // Full Paper 1: four unseen cases, each with parts (a)–(d) worth
      // 2/4/6/8 marks. Relax the filter when fewer than four are left.
      var parts = ['a', 'b', 'c', 'd'];
      var marksForPart = { a: 2, b: 4, c: 6, d: 8 };
      function hasAllParts(scenario) {
        return parts.every(function (part) {
          return scenario.questions.some(function (q) {
            return q.part === part && q.mark_value === marksForPart[part];
          });
        });
      }
      var pool = data.filter(function (scenario) {
        return hasAllParts(scenario) &&
          scenario.questions.every(function (q) { return !isDone(scenario.scenario_id, q); });
      });
      if (pool.length < 4) {
        pool = data.filter(function (scenario) {
          return scenario.questions.some(function (q) { return !isDone(scenario.scenario_id, q); });
        });
      }
      if (pool.length < 4) pool = data;

      var scenarios = pickRandom(pool, 4);
      var questions = [];
      scenarios.forEach(function (scenario, scenarioIndex) {
        parts.forEach(function (part) {
          var found = null;
          scenario.questions.forEach(function (q) {
            if (!found && q.part === part && q.mark_value === marksForPart[part] &&
                !isDone(scenario.scenario_id, q)) found = q;
          });
          if (!found) {
            scenario.questions.forEach(function (q) {
              if (!found && q.part === part && q.mark_value === marksForPart[part]) found = q;
            });
          }
          if (!found) return;
          var id = scenario.scenario_id + '-' + found.part;
          questions.push(makeQuestion(
            id,
            'Question ' + (scenarioIndex + 1) + '(' + part + ')',
            found.mark_value,
            [{ id: id, label: '(' + part + ')', marks: found.mark_value,
               questionText: found.question_text || '', modelAnswer: found.model_answer || '' }],
            flattenMarkScheme(found.mark_scheme),
            {
              caseStem: scenario.scenario_stem,
              caseLabel: 'Case ' + (scenarioIndex + 1) + ' · ' + scenario.scenario_id,
              scenarioId: scenario.scenario_id,
              unit: scenario.unit,
              appendices: [],
              doneId: scenario.scenario_id + '_' + found.part
            }
          ));
        });
      });
      return {
        id: 'paper1_full_exam', paper: 1, title: 'Full Paper 1 exam',
        durationSeconds: 90 * 60,
        totalMarks: questions.reduce(function (s, q) { return s + q.marks; }, 0),
        scenarioId: '4 cases · Full Paper 1', unit: 'Cambridge IGCSE Business 0264',
        caseStem: 'Four compulsory data-response questions. Each question shows the stimulus material for its own case above the question.',
        appendices: [], questions: questions
      };
    }

    // Short Paper 1: one case study with one question of each mark value.
    var eligible = data.filter(function (scenario) {
      return scenario.questions.some(function (q) { return !isDone(scenario.scenario_id, q); });
    });
    var shortPool = eligible.length ? eligible : data;
    var scenario = shortPool[Math.floor(Math.random() * shortPool.length)];
    var picked = [];
    [2, 4, 6, 8].forEach(function (mark) {
      var found = null;
      scenario.questions.forEach(function (q) {
        if (!found && q.mark_value === mark && !isDone(scenario.scenario_id, q)) found = q;
      });
      if (found) picked.push(found);
    });
    var undone = scenario.questions.filter(function (q) { return !isDone(scenario.scenario_id, q); });
    var source = picked.length === 4 ? picked : (undone.length ? undone : scenario.questions);
    var shortQuestions = source.map(function (q, index) {
      var id = scenario.scenario_id + '-' + q.part;
      return makeQuestion(
        id,
        'Question ' + (index + 1) + ' (' + q.part + ')',
        q.mark_value,
        [{ id: id, label: '', marks: q.mark_value,
           questionText: q.question_text || '', modelAnswer: q.model_answer || '' }],
        flattenMarkScheme(q.mark_scheme),
        { scenarioId: scenario.scenario_id, unit: scenario.unit, appendices: [],
          doneId: scenario.scenario_id + '_' + q.part }
      );
    });
    return {
      id: 'paper1', paper: 1, title: 'Paper 1 Mock Exam',
      durationSeconds: 30 * 60,
      totalMarks: shortQuestions.reduce(function (s, q) { return s + q.marks; }, 0),
      scenarioId: scenario.scenario_id, unit: scenario.unit,
      caseStem: scenario.scenario_stem, appendices: [], questions: shortQuestions
    };
  }

  function normaliseP2Question(scenario, q) {
    var scenarioId = scenario.scenario_id;
    var parts = [];
    if (Object.prototype.toString.call(q.sub_parts) === '[object Array]' && q.sub_parts.length) {
      q.sub_parts.forEach(function (sp, index) {
        parts.push({
          id: scenarioId + '-' + q.number + '-' + index,
          label: sp.part || '', marks: sp.marks,
          questionText: sp.question_text || '', modelAnswer: sp.model_answer || ''
        });
      });
    } else {
      parts.push({
        id: scenarioId + '-' + q.number, label: '', marks: q.mark_value,
        questionText: q.question_text || '', modelAnswer: q.model_answer || ''
      });
    }
    var question = makeQuestion(
      scenarioId + '-' + q.number, q.number, q.mark_value, parts,
      flattenMarkScheme(q.mark_scheme), null
    );
    question.scenarioId = scenarioId;
    question.unit = scenario.unit;
    question.appendices = buildAppendices(scenario.case_study_insert);
    question.doneId = scenarioId + '-' + q.number;
    return question;
  }

  function buildP2CompletePairs(scenario, excludeDone, doneIds) {
    var pairMap = {};
    scenario.questions.forEach(function (q) {
      var key = q.number.split('(')[0] || q.number;
      if (!pairMap[key]) pairMap[key] = [];
      pairMap[key].push(q);
    });
    var out = [];
    Object.keys(pairMap).forEach(function (key) {
      var pair = pairMap[key];
      var has8 = false, has12 = false, allUndone = true;
      pair.forEach(function (q) {
        if (q.mark_value === 8) has8 = true;
        if (q.mark_value === 12) has12 = true;
        if (doneIds.indexOf(scenario.scenario_id + '-' + q.number) >= 0) allUndone = false;
      });
      if (has8 && has12 && (!excludeDone || allUndone)) out.push(pair);
    });
    return out;
  }

  function createPaper2Exam(data, mode, doneIds) {
    var isFullExam = mode === 'full_exam';
    var requiredPairs = mode === 'full' ? 2 : (isFullExam ? 4 : 1);

    var eligible = data.filter(function (scenario) {
      return buildP2CompletePairs(scenario, true, doneIds).length >= requiredPairs;
    });
    var usingUndone = eligible.length > 0;
    var pool = usingUndone ? eligible : data;
    var scenario = pool[Math.floor(Math.random() * pool.length)];
    var completePairs = buildP2CompletePairs(scenario, usingUndone, doneIds);
    if (completePairs.length < requiredPairs) {
      completePairs = buildP2CompletePairs(scenario, false, doneIds);
    }
    var chosen = pickRandom(completePairs, requiredPairs);
    var chosenNumbers = {};
    chosen.forEach(function (pair) { pair.forEach(function (q) { chosenNumbers[q.number] = true; }); });

    var questions = [];
    scenario.questions.forEach(function (q) {
      if (chosenNumbers[q.number]) questions.push(normaliseP2Question(scenario, q));
    });

    return {
      id: isFullExam ? 'paper2_full_exam' : (mode === 'full' ? 'paper2_full' : 'paper2_short'),
      paper: 2,
      title: isFullExam ? 'Full Paper 2 exam' : (mode === 'full' ? 'Paper 2 Full Mock Exam' : 'Paper 2 Short Mock Exam'),
      durationSeconds: isFullExam ? 90 * 60 : (mode === 'full' ? 60 * 60 : 30 * 60),
      totalMarks: questions.reduce(function (s, q) { return s + q.marks; }, 0),
      scenarioId: scenario.scenario_id, unit: scenario.unit,
      caseStem: scenario.case_study_insert.main_stem,
      appendices: buildAppendices(scenario.case_study_insert),
      questions: questions
    };
  }

  function createExam(id) {
    var doneIds = getDoneIds();
    if (id === 'paper1') return createPaper1Exam(p1Data, 'short', doneIds);
    if (id === 'paper1_full_exam') return createPaper1Exam(p1Data, 'full_exam', doneIds);
    if (id === 'paper2_full') return createPaper2Exam(p2Data, 'full', doneIds);
    if (id === 'paper2_full_exam') return createPaper2Exam(p2Data, 'full_exam', doneIds);
    return createPaper2Exam(p2Data, 'short', doneIds);
  }

  function isAnswered(q) {
    return q.parts.every(function (p) { return String(answers[p.id] || '').replace(/^\s+|\s+$/g, '').length > 0; });
  }
  function answeredQuestions() {
    return exam ? exam.questions.filter(isAnswered).length : 0;
  }
  function partsStats() {
    var answered = 0, total = 0;
    if (exam) exam.questions.forEach(function (q) {
      q.parts.forEach(function (p) {
        total += 1;
        if (String(answers[p.id] || '').replace(/^\s+|\s+$/g, '').length > 0) answered += 1;
      });
    });
    return { answered: answered, total: total };
  }
  function wordTotal() {
    var n = 0;
    Object.keys(answers).forEach(function (k) { n += countWords(answers[k]); });
    return n;
  }
  function selfScore() {
    var n = 0;
    if (!exam) return 0;
    exam.questions.forEach(function (q) {
      var v = parseInt(selfMarks[q.id], 10);
      if (!isNaN(v) && v > 0) n += Math.min(v, q.marks);
    });
    return n;
  }

  // ------------------------------------------------------------------
  // HTML fragments, styled with learn-site classes plus this module's styles.
  // ------------------------------------------------------------------
  function tableHtml(table) {
    if (!table || Object.prototype.toString.call(table.headers) !== '[object Array]' || !table.rows) return '';
    var html = '<div class="mk-table-wrap">';
    if (table.title) html += '<p class="mk-table-title">' + e(table.title) + '</p>';
    html += '<table class="mk-table"><thead><tr>';
    (table.headers || []).forEach(function (h) {
      html += '<th>' + e(h) + '</th>';
    });
    html += '</tr></thead><tbody>';
    table.rows.forEach(function (row) {
      html += '<tr>';
      row.forEach(function (cell) { html += '<td>' + e(cell) + '</td>'; });
      html += '</tr>';
    });
    return html + '</tbody></table></div>';
  }

  function casePanelHtml(question) {
    var q = question || null;
    var scenarioId = q && q.scenarioId != null ? q.scenarioId : exam.scenarioId;
    var unit = q && q.unit != null ? q.unit : exam.unit;
    var caseStem = q && q.caseStem != null ? q.caseStem : exam.caseStem;
    var appendices = q && q.appendices != null ? q.appendices : exam.appendices;
    var label = exam.paper === 1 ? 'Case Study' : 'Case Study Insert';
    var html = '<section class="mk-case panel">' +
      '<button type="button" data-ec-action="toggle-case" class="mk-case-toggle">' +
        '<span>' + ico(ICON.book, 'mk-ico') + '<b>' + label + '</b>' +
          '<small>' + e(scenarioId) + ' · ' + e(unit) + '</small></span>' +
        '<span class="mk-case-more">' + (showCaseStudy ? 'Hide' : 'Show') +
          ico(showCaseStudy ? ICON.chevronUp : ICON.chevronDown, 'mk-ico-sm') + '</span>' +
      '</button>';
    if (showCaseStudy) {
      html += '<div class="mk-case-body">' +
        '<div class="mk-case-sec"><h5>Business background</h5><p>' + e(caseStem) + '</p></div>';
      appendices.forEach(function (app) {
        html += '<div class="mk-app"><h6>' + e(app.title) + '</h6><div>' +
          (app.body ? '<p>' + e(app.body) + '</p>' : '') +
          (app.table ? tableHtml(app.table) : '') + '</div></div>';
      });
      html += '<p class="mk-note">Use specific facts, figures, business names and appendix data from this insert in every answer to earn application marks.</p>' +
        '</div>';
    }
    return html + '</section>';
  }

  function clockHtml(baseClass) {
    return '<div data-ec-clock-tone="' + e(baseClass) + '" class="' + baseClass + ' ' + clockTone() + '" title="Time remaining">' +
      ico(ICON.timer, 'mk-ico-sm') + '<span data-ec-clock-text>' + formatTime(timeLeft) + '</span></div>';
  }

  function layoutToggleHtml() {
    function btn(next, title, iconPath) {
      var active = layout === next;
      return '<button type="button" data-ec-action="layout" data-layout="' + next + '" aria-pressed="' +
        (active ? 'true' : 'false') + '" title="' + e(title) + '" aria-label="' + e(title) +
        '" class="mk-icon-btn' + (active ? ' is-on' : '') + '">' +
        ico(iconPath, 'mk-ico-sm') + '</button>';
    }
    return '<div role="group" aria-label="Exam layout" class="mk-layout">' +
      btn('stacked', 'Text at top, question below', ICON.rows2) +
      btn('columns', 'Text left, question right', ICON.columns2) + '</div>';
  }

  function statusStripHtml() {
    var pct = exam.questions.length ? ((currentIndex + 1) / exam.questions.length) * 100 : 0;
    return '<div class="mk-status">' +
      '<div class="mk-status-row"><span>Question ' + (currentIndex + 1) + ' of ' + exam.questions.length + '</span>' +
        '<span class="mk-head-r">' +
          '<span data-ec-answered-q>' + answeredQuestions() + ' / ' + exam.questions.length + ' questions answered</span>' +
          layoutToggleHtml() +
        '</span></div>' +
      '<div class="mk-track"><i style="--v:' + pct + '%"></i></div></div>';
  }

  function navigatorHtml() {
    var html = '<div class="mk-nav-list">';
    exam.questions.forEach(function (q, index) {
      var answered = isAnswered(q);
      var isCurrent = index === currentIndex;
      var cls = isCurrent ? ' is-current' : (answered ? ' is-answered' : '');
      html += '<button type="button" data-ec-action="goto" data-index="' + index +
        '" class="mk-nav-btn' + cls + '">' +
        '<span><i>' + (index + 1) + '</i><span>' + e(q.number) + ' · ' + q.marks + 'm</span></span>' +
        (answered ? ico(ICON.checkCircle, 'mk-ico-sm') : '') + '</button>';
    });
    var st = partsStats();
    var ppct = st.total ? (st.answered / st.total) * 100 : 0;
    html += '</div><div class="mk-nav-foot">' +
      '<div><span>Parts answered</span><span>' + st.answered + ' / ' + st.total + '</span></div>' +
      '<div class="mk-track green"><i style="--v:' + ppct + '%"></i></div>' +
      '<button type="button" data-ec-action="submit" class="mk-btn finish">' +
        ico(ICON.flag, 'mk-ico-sm') + 'Finish Early</button></div>';
    return html;
  }

  // Full Paper 1 questions each carry their own case stimulus (the shortened
  // formats never set q.caseStem, so their presentation is unchanged).
  function questionStimulusHtml(q) {
    if (!q.caseStem) return '';
    return '<section class="mk-stim"><h5>Stimulus material · ' + e(q.caseLabel || q.canonical) +
      '</h5><p>' + e(q.caseStem) + '</p></section>';
  }
  function questionReviewStimulusHtml(q) {
    if (!q.caseStem) return '';
    return '<section class="mk-stim-review"><h5>Stimulus material · ' + e(q.caseLabel || q.canonical) +
      '</h5><p>' + e(q.caseStem) + '</p></section>';
  }

  function questionCardHtml(q) {
    var html = questionStimulusHtml(q) + '<section class="mk-q">' +
      '<div class="mk-q-head"><span class="mk-q-badge">' + e(q.number) + '</span>' +
        '<span class="mk-q-marks">' + q.marks + ' marks</span>' +
        (q.parts.length > 1 ? '<small>' + q.parts.length + ' sub-parts</small>' : '') + '</div>';
    q.parts.forEach(function (part) {
      var answer = answers[part.id] || '';
      var rows = part.label ? 4 : 9;
      html += '<div class="mk-part">';
      if (part.label) {
        html += '<div class="mk-part-head"><b>' + e(part.label) + '</b><span>' + part.marks + ' marks</span></div>';
      }
      html += '<h2 class="mk-qtext">' + e(part.questionText) + '</h2>' +
        '<label class="mk-label" for="mock-answer-' + e(part.id) + '">Your answer</label>' +
        '<textarea id="mock-answer-' + e(part.id) + '" data-ec-answer="' + e(part.id) + '" rows="' + rows +
          '" placeholder="Type your full answer here under exam conditions..." class="mk-textarea">' + e(answer) + '</textarea>' +
        (window.BizPhotoAnswer ? window.BizPhotoAnswer.markup() : '') +
        '<div class="mk-wc"><span data-ec-words="' + e(part.id) + '">' + countWords(answer) + ' words</span>' +
          '<span>Aim for about ' + (part.marks * 10) + '–' + (part.marks * 18) + ' words</span></div></div>';
    });
    return html + '</section>';
  }

  function questionNavHtml() {
    var html = '<div class="mk-qnav">' +
      '<button type="button" data-ec-action="prev" ' + (currentIndex === 0 ? 'disabled ' : '') +
        'class="mk-btn">' + ico(ICON.chevronLeft, 'mk-ico-sm') + 'Previous</button>';
    if (currentIndex < exam.questions.length - 1) {
      html += '<button type="button" data-ec-action="next" class="mk-btn solid">Next Question' +
        ico(ICON.chevronRight, 'mk-ico-sm') + '</button>';
    } else {
      html += '<button type="button" data-ec-action="submit" class="mk-btn finish">' +
        ico(ICON.flag, 'mk-ico-sm') + 'Finish Exam</button>';
    }
    return html + '</div>';
  }

  function mockHeader(badge, badgeTone, subtitle, kicker) {
    var tone = badgeTone === 'done' ? ' done' : '';
    return '<header class="mk-head"><div class="mk-head-l">' +
      '<span class="mk-badge' + tone + '">' + e(badge) + '</span>' +
      '<span class="mk-head-sub">' + e(subtitle) + '</span></div>' +
      '<div class="mk-head-r">' + kicker + '</div></header>';
  }

  // ------------------------------------------------------------------
  // Stage renderers
  // ------------------------------------------------------------------
  function renderSelect(main) {
    stage = 'select';
    setExamMode(false);
    var cards = EXAM_CONFIGS.map(function (c) {
      return '<button type="button" data-ec-action="start" data-id="' + c.id +
        '" class="mk-card panel" style="--mk:' + c.accent + '">' +
        '<div class="mk-card-top"><span class="mk-card-tag">' + e(c.paperLabel) + '</span>' +
          '<span class="mk-card-time">' + e(c.durationLabel) + '</span></div>' +
        ico(ICON.fileText, 'mk-ico') +
        '<h2>' + e(c.title) + '</h2>' +
        '<div class="mk-card-marks">' + c.totalMarks + ' marks</div>' +
        '<p class="mk-card-mix">' + e(c.questionMix) + '</p>' +
        '<p class="mk-card-copy">' + e(c.description) + '</p>' +
        '<div class="mk-card-go">Start this mock' + ico(ICON.arrowRight, 'mk-ico-sm') + '</div>' +
        '</button>';
    }).join('');

    // A recent in-progress draft is offered on the picker. Restoring is one
    // click (or choosing the same paper again); "Start fresh" discards it.
    draftNotice = readDraft();
    var resumeBanner = '';
    if (draftNotice) {
      var draftConfig = null;
      EXAM_CONFIGS.forEach(function (c) { if (c.id === draftNotice.examId) draftConfig = c; });
      resumeBanner = '<section data-ec-resume-banner class="mk-resume panel" role="status">' +
        '<div><b>Resume your saved mock exam</b>' +
          '<p>' + e(draftConfig ? draftConfig.title : 'Saved mock exam') + ' · ' +
            formatTime(draftSecondsLeft(draftNotice)) + ' remaining</p></div>' +
        '<div class="mk-resume-actions">' +
          '<button type="button" data-ec-action="resume" class="mk-btn solid">Resume exam</button>' +
          '<button type="button" data-ec-action="fresh" class="mk-btn">Start fresh</button>' +
        '</div></section>';
    }

    var exitBtn = '<button type="button" data-ec-action="exit" class="mk-btn">' +
      ico(ICON.logOut, 'mk-ico-sm') + 'Exit</button>';

    function chooserButton(next, title, copy, iconPath, preview) {
      var active = layout === next;
      return '<button type="button" data-ec-action="layout" data-layout="' + next + '" aria-pressed="' +
        (active ? 'true' : 'false') + '" title="' + e(title) + '" aria-label="' + e(title) +
        '" class="mk-choice' + (active ? ' is-on' : '') + '">' +
        '<span class="mk-choice-head">' + ico(iconPath, 'mk-ico') +
          '<span><b>' + e(title) + '</b><span>' + e(copy) + '</span></span></span>' + preview + '</button>';
    }
    var stackedPreview = '<span class="mk-preview" aria-hidden="true"><i></i><i class="alt"></i></span>';
    var columnsPreview = '<span class="mk-preview two" aria-hidden="true"><i class="alt"></i><i class="alt"></i></span>';
    var layoutPicker = '<section class="mk-picker panel">' +
      '<h2>On-screen layout</h2>' +
      '<p>Choose how the case study and question appear. You can switch at any point during the exam.</p>' +
      '<div class="mk-choices">' +
        chooserButton('stacked', 'Text at top, question below',
          'Case study spans the page above the question. Timer and navigator stay in the right-hand panel.',
          ICON.rows2, stackedPreview) +
        chooserButton('columns', 'Text left, question right',
          'Case study and question sit side by side. Timer and navigator move into a toolbar above them.',
          ICON.columns2, columnsPreview) +
      '</div></section>';

    main.innerHTML = '<div data-ec-mocks-root class="mk-root page">' +
      mockHeader('Mock Exam', '', 'Distraction-free timed practice · Test Builder', exitBtn) +
      '<div class="mk-page">' +
        '<header class="mk-hero"><p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
          '<h1>Choose your <span>mock exam</span></h1>' +
          '<p class="mk-lede">The countdown starts when you choose a paper. Each mock includes its case study and relevant appendices.</p>' +
        '</header>' +
        resumeBanner + layoutPicker +
        '<div class="mk-cards">' + cards + '</div>' +
        '<section class="mk-strict panel">' + ico(ICON.shieldAlert, 'mk-ico') +
          '<div><strong>Strict exam conditions</strong>' +
          '<p>Navigation, Study Space and all other distractions are hidden while the timer runs. The paper submits automatically when the countdown reaches zero, or sooner if you choose Finish Early.</p>' +
          '</div></section>' +
      '</div></div>';
    bindEvents(main);
  }

  function renderActive(main) {
    var q = exam.questions[currentIndex];
    if (!q) return renderSelect(main);
    var st = partsStats();
    var header = mockHeader(
      exam.paper === 1 ? 'Paper 1' : 'Paper 2', '',
      exam.title + ' · ' + exam.totalMarks + ' marks · ' + Math.round(exam.durationSeconds / 60) + ' minutes',
      '<div class="hidden-mock-lg">' + layoutToggleHtml() + '</div>' +
      '<button type="button" data-ec-action="submit" title="Submit your answers before the timer runs out" class="mk-btn finish">' +
        ico(ICON.flag, 'mk-ico-sm') + '<span>Finish Early</span></button>' +
      clockHtml('mk-clock') +
      '<button type="button" data-ec-action="exit" title="Exit mock exam" class="mk-btn">' +
        ico(ICON.logOut, 'mk-ico-sm') + '<span>Exit</span></button>'
    );

    var body, workspaceClass;
    if (layout === 'columns') {
      workspaceClass = 'mk-work is-columns';
      var strictNote = '<section class="mk-strict panel">' + ico(ICON.shieldAlert, 'mk-ico') +
        '<p>Strict conditions: work independently, no notes. Use the case study facts, figures and appendices in your answers.</p></section>';
      body =
        '<div class="mk-toolbar">' +
          clockHtml('mk-clock') +
          '<button type="button" data-ec-action="submit" title="Submit your answers before the timer runs out" class="mk-btn finish">' +
            ico(ICON.flag, 'mk-ico-sm') + 'Finish Early</button>' +
          '<span class="mk-head-sub">' + st.answered + ' / ' + st.total + ' parts answered</span>' +
          '<details><summary>' + ico(ICON.listChecks, 'mk-ico-sm') + 'Questions' +
            ico(ICON.chevronDown, 'mk-ico-sm') + '</summary>' +
            '<div class="mk-dropdown"><div class="mk-cardbox"><h3>Question Navigator</h3>' +
              '<div data-ec-navigator>' + navigatorHtml() + '</div></div></div>' +
          '</details>' +
        '</div>' +
        '<div class="mk-grid-columns">' +
          '<div class="mk-col-left">' + casePanelHtml(q) + strictNote + '</div>' +
          '<section class="mk-col-right">' + statusStripHtml() + questionCardHtml(q) + questionNavHtml() + '</section>' +
        '</div>';
    } else {
      workspaceClass = 'mk-work';
      body =
        '<div class="mk-layout-stacked">' +
          '<section class="mk-main">' + statusStripHtml() + casePanelHtml(q) + questionCardHtml(q) + questionNavHtml() + '</section>' +
          '<aside class="mk-aside">' +
            '<div class="mk-cardbox"><h3>' + ico(ICON.clock, 'mk-ico-sm') + 'Countdown</h3>' +
              '<div class="mk-clock-big ' + clockTone() + '" data-ec-clock data-ec-clock-base="mk-clock-big">' +
                formatTime(timeLeft) + '</div>' +
              '<p>The exam auto-submits when the timer reaches zero, or you can use Finish Early at any time. The case study stays available throughout.</p>' +
            '</div>' +
            '<div class="mk-cardbox"><h3>' + ico(ICON.listChecks, 'mk-ico-sm') + 'Question Navigator</h3>' +
              '<div data-ec-navigator>' + navigatorHtml() + '</div></div>' +
            '<section class="mk-strict panel">' + ico(ICON.shieldAlert, 'mk-ico') +
              '<p>Strict conditions: work independently, no notes. Use the case study facts, figures and appendices in your answers.</p></section>' +
          '</aside>' +
        '</div>';
    }

    main.innerHTML = '<div data-ec-mocks-root class="mk-root">' + header +
      '<main class="' + workspaceClass + '">' + body + '</main></div>';
    bindEvents(main);
  }

  function questionReviewHtml(q, index) {
    var html = '<article class="mk-review panel">' +
      '<header class="mk-review-head">' +
        '<span class="mk-review-no">' + (index + 1) + '</span>' +
        '<span>' + e(q.number) + '</span>' +
        '<span class="mk-chip-green">' + q.marks + ' marks</span>' +
        '<em>' + e(q.scenarioId != null ? q.scenarioId : exam.scenarioId) + '</em>' +
      '</header><div class="mk-review-body">' + questionReviewStimulusHtml(q);

    q.parts.forEach(function (part) {
      var answer = String(answers[part.id] || '').replace(/^\s+|\s+$/g, '');
      html += '<div>';
      if (part.label) {
        html += '<div class="mk-part-head"><b>' + e(part.label) + '</b><span>' + part.marks + ' marks</span></div>';
      }
      html += '<h3>' + e(part.questionText) + '</h3>' +
        '<div class="mk-reveal"><div><span>Your answer</span>' +
          '<div class="mk-ans' + (answer ? '' : ' empty') + '">' +
            (answer ? e(answer) : 'No answer submitted.') + '</div></div>' +
          '<div><span>Cambridge model answer</span>' +
            '<div class="mk-model">' + e(part.modelAnswer || 'No model answer available.') + '</div></div>' +
        '</div></div>';
    });

    if (q.markScheme.length) {
      html += '<div><div class="mk-label">Mark scheme points</div><div class="mk-scheme-grid">';
      q.markScheme.forEach(function (group) {
        html += '<div class="mk-scheme-group"><b>' + e(group.label) + '</b><ul>';
        group.points.forEach(function (p) { html += '<li>' + e(p) + '</li>'; });
        html += '</ul></div>';
      });
      html += '</div></div>';
    }

    // Self-marking with band / Level labels derived from the mark scheme keys.
    var mine = parseInt(selfMarks[q.id], 10);
    if (isNaN(mine)) mine = 0;
    html += '<div class="mk-selfmark" data-ec-selfmark="' + e(q.id) + '">' +
      '<div class="mk-selfmark-top"><span>Self-mark this question</span>' +
        '<label>Awarded <input type="number" min="0" max="' + q.marks + '" value="' + mine +
          '" data-ec-mark="' + e(q.id) + '" /> / ' + q.marks + '</label></div>' +
      '<div class="mk-bands">';
    q.markScheme.forEach(function (group) {
      var bandMark = q.marks;
      var m;
      if ((m = /^level_(\d+)_(\d+)_to_(\d+)$/.exec(group.key))) bandMark = parseInt(m[3], 10);
      else if ((m = /_max_(\d+)$/.exec(group.key))) bandMark = parseInt(m[1], 10);
      bandMark = Math.min(bandMark, q.marks);
      html += '<button type="button" data-ec-action="band" data-part="' + e(q.id) + '" data-mark="' +
        bandMark + '" class="band-btn">' + e(group.label) + '</button>';
    });
    html += '<button type="button" data-ec-action="clear-mark" data-part="' + e(q.id) +
      '" class="band-btn">Clear</button></div></div>';
    return html + '</div></article>';
  }

  function renderFinished(main) {
    setExamMode(false); // review stage always restores normal site chrome
    var total = selfScore();
    var pct = exam.totalMarks ? Math.round((total / exam.totalMarks) * 100) : 0;
    var grade = getGrade(pct);
    var timeUsed = exam.durationSeconds - timeLeft;
    var questions = exam.questions.map(questionReviewHtml).join('');
    var anyQuestionCase = false;
    exam.questions.forEach(function (q) { if (q.caseStem) anyQuestionCase = true; });

    var header = mockHeader('Mock Exam Complete', 'done', exam.title + ' · ' + exam.totalMarks + ' marks',
      '<button type="button" data-ec-action="exit" class="mk-btn">' +
        ico(ICON.logOut, 'mk-ico-sm') + 'Exit Exam</button>');

    var stats = [
      ['Time used', formatTime(timeUsed)],
      ['Questions answered', answeredQuestions() + ' / ' + exam.questions.length],
      ['Marks available', String(exam.totalMarks)],
      ['Words written', String(wordTotal())]
    ].map(function (s) {
      return '<div class="mk-stat"><span class="mk-sum-label">' + e(s[0]) + '</span><b>' + e(s[1]) + '</b></div>';
    }).join('');

    main.innerHTML = '<div data-ec-mocks-root class="mk-root page">' + header +
      '<main class="mk-page">' +
        '<header class="mk-hero"><p class="kicker">Exam review · ' + e(exam.title) + '</p>' +
          '<h1>' + (ranOutOfTime ? "Time's up!" : 'Exam submitted') + '</h1>' +
          '<p class="mk-lede">' +
            (ranOutOfTime ? 'The countdown reached zero and your paper was submitted automatically. ' : 'Your answers are below next to the Cambridge model answers. ') +
            'Compare each response against the mark scheme to see where you earned knowledge, application, analysis, and evaluation credit.' +
          '</p></header>' +
        '<section class="mk-sum panel"><div><div class="mk-sum-label">Self-marked total</div>' +
          '<div class="mk-sum-number"><span data-ec-total>' + total + '</span> / ' + exam.totalMarks +
            ' <small>(<span data-ec-pct>' + pct + '%</span>)</small></div></div>' +
          '<div><div class="mk-sum-label">Indicative grade</div>' +
            '<div class="mk-sum-number"><span data-ec-grade>' + e(grade.grade) + '</span></div>' +
            '<div class="mk-note"><span data-ec-grade-label>' + e(grade.label) + '</span></div></div></section>' +
        '<div class="mk-stats">' + stats + '</div>' +
        (anyQuestionCase ? '' : casePanelHtml(null)) +
        '<div class="mk-reviews">' + questions + '</div>' +
        '<div class="mk-actions">' +
          '<button type="button" data-ec-action="retake" class="mk-btn solid">' +
            ico(ICON.rotateCcw, 'mk-ico-sm') + 'Retake with new questions</button>' +
          '<button type="button" data-ec-action="choose" class="mk-btn">' +
            ico(ICON.fileText, 'mk-ico-sm') + 'Choose another paper</button>' +
          '<button type="button" data-ec-action="home" class="mk-btn">' +
            ico(ICON.logOut, 'mk-ico-sm') + 'Return to Study Studio</button>' +
        '</div>' +
      '</main></div>';
    bindEvents(main);
    paintBands(main);
  }

  // ------------------------------------------------------------------
  // Timer
  // ------------------------------------------------------------------
  function paintClocks() {
    if (!mainEl) return;
    forEachNode(mainEl.querySelectorAll('[data-ec-clock]'), function (node) {
      node.textContent = formatTime(timeLeft);
      node.className = (node.getAttribute('data-ec-clock-base') || '') + ' ' + clockTone();
    });
    forEachNode(mainEl.querySelectorAll('[data-ec-clock-text]'), function (node) {
      node.textContent = formatTime(timeLeft);
      var pill = node.parentNode;
      if (pill && pill.getAttribute('data-ec-clock-tone')) {
        pill.className = pill.getAttribute('data-ec-clock-tone') + ' ' + clockTone();
      }
    });
  }
  function tick() {
    // If this view was replaced while the exam was running, stop the clock and
    // restore the site instead of submitting over the top of another view.
    if (!mainEl || stage !== 'active' || !mainEl.querySelector('[data-ec-mocks-root]')) {
      stopTimer();
      setExamMode(false);
      return;
    }
    timeLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    paintClocks();
    if (timeLeft <= 0) finishExam(true);
  }
  function startTimer() {
    stopTimer();
    timerId = window.setInterval(tick, 500);
    tick();
  }
  function stopTimer() {
    if (timerId !== null) { window.clearInterval(timerId); timerId = null; }
  }

  // ------------------------------------------------------------------
  // Result persistence — same ecbiz_ keys and record shapes as the old view.
  // ------------------------------------------------------------------
  function saveResults() {
    var total = selfScore();
    var pct = exam.totalMarks ? Math.round((total / exam.totalMarks) * 100) : 0;
    var now = Date.now();
    lastRecordId = 'mock-' + exam.id + '-' + now;
    var record = {
      id: lastRecordId,
      examId: exam.id, title: exam.title, paper: exam.paper,
      scenarioId: exam.scenarioId, unit: exam.unit,
      date: new Date(now).toISOString(),
      selfScore: total, totalMarks: exam.totalMarks, percentage: pct,
      timeUsedSeconds: exam.durationSeconds - timeLeft,
      totalWords: wordTotal(), questionsAnswered: answeredQuestions(),
      questionCount: exam.questions.length, ranOutOfTime: ranOutOfTime,
      answers: answers, selfMarks: selfMarks
    };
    var results = storeGet('mocks_results', []);
    if (Object.prototype.toString.call(results) !== '[object Array]') results = [];
    results.unshift(record);
    storeSet('mocks_results', results.slice(0, 30));

    var submission = {
      id: record.id,
      questionId: record.id,
      questionTitle: exam.title + ' (mock)',
      marks: total,
      paper: exam.paper,
      syllabus: '0264',
      unit: exam.unit,
      studentAnswer: '',
      wordCount: record.totalWords,
      timeSpentSeconds: record.timeUsedSeconds,
      result: {
        totalScore: total, maxMarks: exam.totalMarks, percentage: pct,
        aoBreakdown: {}, strengths: [], improvements: [],
        examinerNotes: 'Timed mock exam · self-marked',
        modelAnswerSnippet: '', isAiEvaluated: false,
        evaluatedAt: record.date
      },
      timestamp: record.date
    };
    var subs = storeGet('submissions', []);
    if (Object.prototype.toString.call(subs) !== '[object Array]') subs = [];
    subs.unshift(submission);
    storeSet('submissions', subs.slice(0, 100));

    // Mark these questions complete so unseen-question filters treat them as
    // practised, matching MockExamMode's onMarkDone calls.
    var done = storeGet('completed_questions', []);
    if (Object.prototype.toString.call(done) !== '[object Array]') done = [];
    exam.questions.forEach(function (q) {
      if (q.doneId && done.indexOf(q.doneId) < 0) done.push(q.doneId);
      if (done.indexOf(q.canonical) < 0) done.push(q.canonical);
    });
    storeSet('completed_questions', done);
  }

  // Keep the stored result in sync when the student self-marks in review.
  function refreshStoredResult() {
    if (!lastRecordId || !exam) return;
    var total = selfScore();
    var pct = exam.totalMarks ? Math.round((total / exam.totalMarks) * 100) : 0;
    var results = storeGet('mocks_results', []);
    if (Object.prototype.toString.call(results) === '[object Array]') {
      results.forEach(function (r) {
        if (r && r.id === lastRecordId) {
          r.selfScore = total; r.percentage = pct; r.selfMarks = selfMarks;
        }
      });
      storeSet('mocks_results', results);
    }
    var subs = storeGet('submissions', []);
    if (Object.prototype.toString.call(subs) === '[object Array]') {
      subs.forEach(function (s) {
        if (s && s.id === lastRecordId) {
          s.marks = total;
          if (s.result) { s.result.totalScore = total; s.result.percentage = pct; }
        }
      });
      storeSet('submissions', subs);
    }
  }

  // ------------------------------------------------------------------
  // Actions
  // ------------------------------------------------------------------
  function loadingScreen(title, copy) {
    if (!mainEl) return;
    mainEl.innerHTML = '<div data-ec-mocks-root class="mk-root"><main class="mk-page">' +
      '<p class="kicker">Mock Exam</p><h1>' + e(title) + '</h1>' +
      '<p class="mk-lede">' + e(copy) + '</p></main></div>';
  }
  function errorScreen(err) {
    if (!mainEl) return;
    loadingScreen('Could not load the mock exam', '');
    var msg = e(err && err.message ? err.message : err);
    mainEl.querySelector('.mk-page').insertAdjacentHTML('beforeend',
      '<div class="mk-error">' + msg + '</div>');
  }

  function startExam(id) {
    var config = null;
    EXAM_CONFIGS.forEach(function (c) { if (c.id === id) config = c; });
    if (!config) return;
    // Choosing the paper a saved draft belongs to resumes it automatically;
    // any other choice starts a new paper and discards the old draft.
    if (draftNotice && draftNotice.examId === id && draftSecondsLeft(draftNotice) > 0) {
      restoreExam();
      return;
    }
    clearDraft();
    loadingScreen('Preparing your paper…', 'Loading the case study and questions.');
    var seq = renderSeq;
    var isPaper1 = id === 'paper1' || id === 'paper1_full_exam';
    loadData(isPaper1 ? 'paper1' : 'paper2').then(function (data) {
      if (seq !== renderSeq || !mainEl || !document.body.contains(mainEl)) return;
      if (isPaper1) p1Data = data; else p2Data = data;
      exam = createExam(id);
      answers = {};
      selfMarks = {};
      currentIndex = 0;
      lastRecordId = null;
      ranOutOfTime = false;
      showCaseStudy = true;
      caseTab = 'narrative';
      timeLeft = exam.durationSeconds;
      deadline = Date.now() + exam.durationSeconds * 1000;
      stage = 'active';
      setExamMode(true);
      saveDraft();
      renderActive(mainEl);
      startTimer();
      window.scrollTo(0, 0);
    }).catch(function (err) {
      if (seq !== renderSeq || !mainEl || !document.body.contains(mainEl)) return;
      errorScreen(err);
    });
  }

  function restoreExam() {
    var d = draftNotice || readDraft();
    if (!d) return renderSelect(mainEl);
    var id = d.examId;
    if (!isExamId(id)) { clearDraft(); return renderSelect(mainEl); }
    loadingScreen('Restoring your saved paper…', 'Putting your answers and timer back where you left them.');
    var seq = renderSeq;
    var isPaper1 = id === 'paper1' || id === 'paper1_full_exam';
    loadData(isPaper1 ? 'paper1' : 'paper2').then(function (data) {
      if (seq !== renderSeq || !mainEl || !document.body.contains(mainEl)) return;
      if (isPaper1) p1Data = data; else p2Data = data;
      exam = createExam(id);
      answers = normaliseAnswers(d.answers);
      selfMarks = {};
      currentIndex = clampIndex(d.currentIndex, exam.questions.length);
      caseTab = d.caseTab || 'narrative';
      showCaseStudy = d.showCaseStudy !== false && caseTab !== 'hidden';
      timeLeft = Math.min(draftSecondsLeft(d), exam.durationSeconds);
      deadline = Date.now() + timeLeft * 1000;
      ranOutOfTime = false;
      lastRecordId = null;
      stage = 'active';
      draftNotice = null;
      setExamMode(true);
      saveDraft();
      renderActive(mainEl);
      startTimer();
      window.scrollTo(0, 0);
    }).catch(function () {
      // Keep the draft so the student can retry from the picker.
      if (seq === renderSeq && mainEl && document.body.contains(mainEl)) renderSelect(mainEl);
    });
  }

  function finishExam(auto) {
    if (stage !== 'active') return;
    stopTimer();
    clearDraft();
    ranOutOfTime = !!auto;
    showCaseStudy = false;
    stage = 'finished';
    setExamMode(false);
    saveResults();
    renderFinished(mainEl);
    window.scrollTo(0, 0);
  }

  function handleSubmit() {
    if (stage !== 'active') return;
    var unanswered = exam.questions.length - answeredQuestions();
    if (unanswered > 0 && !window.confirm('You still have ' + unanswered + ' unanswered question' +
        (unanswered === 1 ? '' : 's') + '. Submit the exam anyway?')) return;
    finishExam(false);
  }

  function handleExit() {
    if (stage === 'active' && !window.confirm('Exit Mock Exam Mode? Your current answers will be discarded.')) return;
    navigateHome(true);
  }

  function paintBands(main) {
    forEachNode(main.querySelectorAll('[data-ec-selfmark]'), function (box) {
      var id = box.getAttribute('data-ec-selfmark');
      var val = parseInt(selfMarks[id], 10);
      if (isNaN(val)) val = 0;
      forEachNode(box.querySelectorAll('.band-btn'), function (btn) {
        var mark = parseInt(btn.getAttribute('data-mark'), 10);
        btn.classList.toggle('is-on', !isNaN(mark) && mark === val);
      });
    });
  }

  function updateSelfSummary(main) {
    var total = selfScore();
    var pct = exam.totalMarks ? Math.round((total / exam.totalMarks) * 100) : 0;
    var grade = getGrade(pct);
    forEachNode(main.querySelectorAll('[data-ec-total]'), function (n) { n.textContent = total; });
    forEachNode(main.querySelectorAll('[data-ec-pct]'), function (n) { n.textContent = pct + '%'; });
    forEachNode(main.querySelectorAll('[data-ec-grade]'), function (n) { n.textContent = grade.grade; });
    forEachNode(main.querySelectorAll('[data-ec-grade-label]'), function (n) { n.textContent = grade.label; });
    paintBands(main);
    refreshStoredResult();
  }

  // ------------------------------------------------------------------
  // Event delegation (one handler per stage, re-bound safely)
  // ------------------------------------------------------------------
  function bindEvents(main) {
    if (!main) return;
    if (main._mockClick) main.removeEventListener('click', main._mockClick);
    if (main._mockInput) main.removeEventListener('input', main._mockInput);

    main._mockClick = function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var photoBtn = target.closest('[data-photo-answer]');
      if (photoBtn && main.contains(photoBtn)) {
        var card = photoBtn.closest('.mk-part');
        var ta = card ? card.querySelector('textarea[data-ec-answer]') : null;
        if (ta) {
          var partId = ta.getAttribute('data-ec-answer');
          var openPhoto = function () {
            window.BizPhotoAnswer.open(ta, { replace: () => {
              answers[partId] = ta.value;
              saveDraft();
              var word = main.querySelector('[data-ec-words="' + partId + '"]');
              if (word) word.textContent = countWords(ta.value) + ' words';
            } });
          };
          if (window.BizPhotoAnswer) openPhoto();
          else {
            var s = document.createElement('script');
            s.src = 'site/biz-photo-answer.js?v=biz-2';
            s.onload = openPhoto;
            document.head.appendChild(s);
          }
        }
        return;
      }
      var node = target.closest('[data-ec-action]');
      if (!node || !main.contains(node)) return;
      var action = node.getAttribute('data-ec-action');

      if (action === 'start') { startExam(node.getAttribute('data-id')); return; }
      if (action === 'resume') { restoreExam(); return; }
      if (action === 'fresh') { clearDraft(); renderSelect(main); window.scrollTo(0, 0); return; }
      if (action === 'layout') { changeLayout(node.getAttribute('data-layout')); return; }
      if (action === 'toggle-case') {
        showCaseStudy = !showCaseStudy;
        caseTab = showCaseStudy ? 'narrative' : 'hidden';
        if (stage === 'active') { saveDraft(); renderActive(main); } else renderFinished(main);
        return;
      }
      if (action === 'goto') {
        currentIndex = parseInt(node.getAttribute('data-index'), 10) || 0;
        saveDraft(); renderActive(main); window.scrollTo(0, 0); return;
      }
      if (action === 'prev') { currentIndex = Math.max(0, currentIndex - 1); saveDraft(); renderActive(main); return; }
      if (action === 'next') {
        currentIndex = Math.min(exam.questions.length - 1, currentIndex + 1);
        saveDraft(); renderActive(main); window.scrollTo(0, 0); return;
      }
      if (action === 'submit') { handleSubmit(); return; }
      if (action === 'exit') { handleExit(); return; }
      if (action === 'choose') {
        stopTimer(); clearDraft(); exam = null; answers = {}; selfMarks = {};
        currentIndex = 0; setExamMode(false); renderSelect(main); window.scrollTo(0, 0); return;
      }
      if (action === 'retake') { startExam(exam.id); return; }
      if (action === 'home') { navigateHome(false); return; }
      if (action === 'band') {
        var part = node.getAttribute('data-part');
        selfMarks[part] = parseInt(node.getAttribute('data-mark'), 10) || 0;
        var input = main.querySelector('[data-ec-mark="' + part + '"]');
        if (input) input.value = selfMarks[part];
        updateSelfSummary(main);
        return;
      }
      if (action === 'clear-mark') {
        var p = node.getAttribute('data-part');
        delete selfMarks[p];
        var inp = main.querySelector('[data-ec-mark="' + p + '"]');
        if (inp) inp.value = 0;
        updateSelfSummary(main);
        return;
      }
    };
    main.addEventListener('click', main._mockClick);

    main._mockInput = function (event) {
      var target = event.target;
      if (!target || !target.getAttribute) return;
      var partId = target.getAttribute('data-ec-answer');
      if (partId !== null) {
        answers[partId] = target.value;
        saveDraft();
        var word = main.querySelector('[data-ec-words="' + partId + '"]');
        if (word) word.textContent = countWords(target.value) + ' words';
        // Refresh progress indicators without rebuilding the active DOM
        // (keeps the textarea focused while the student is typing).
        var answeredLbl = main.querySelector('[data-ec-answered-q]');
        if (answeredLbl) answeredLbl.textContent = answeredQuestions() + ' / ' + exam.questions.length + ' questions answered';
        var nav = main.querySelector('[data-ec-navigator]');
        if (nav) nav.innerHTML = navigatorHtml();
        return;
      }
      var markId = target.getAttribute('data-ec-mark');
      if (markId !== null) {
        var v = parseInt(target.value, 10);
        if (isNaN(v) || v < 0) v = 0;
        var qq = null;
        exam.questions.forEach(function (q) { if (q.id === markId) qq = q; });
        if (qq) v = Math.min(v, qq.marks);
        selfMarks[markId] = v;
        updateSelfSummary(main);
      }
    };
    main.addEventListener('input', main._mockInput);
  }

  // ------------------------------------------------------------------
  // Public module
  // ------------------------------------------------------------------
  window.LearnTools['mocks'] = {
    title: 'Mock exams',
    render: function (host, params) {
      if (!host) return;
      renderSeq += 1;
      mainEl = host;
      ensureStyle();
      if (!migratedLegacy) { migratedLegacy = true; migrateLegacyDraft(); }
      layout = loadExamLayout();
      homeHash = DEFAULT_HOME_HASH;
      if (params && typeof params === 'object') {
        if (typeof params.homeHash === 'string' && params.homeHash.charAt(0) === '#') homeHash = params.homeHash;
      }
      // Never leave a timer running on a non-exam render.
      if (stage !== 'active') stopTimer();
      if (stage === 'active' && exam) {
        setExamMode(true);
        // A re-render must not reuse the original absolute deadline.
        deadline = Date.now() + Math.max(0, timeLeft) * 1000;
        renderActive(mainEl);
        startTimer();
      } else if (stage === 'finished' && exam) {
        setExamMode(false);
        renderFinished(mainEl);
      } else {
        var startId = null;
        if (typeof params === 'string') startId = params;
        else if (params && typeof params === 'object') startId = params.exam || params.id || params.mock;
        if (isExamId(startId)) startExam(startId);
        else renderSelect(mainEl);
      }
    }
  };
})();
