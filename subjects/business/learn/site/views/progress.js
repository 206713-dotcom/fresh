/* EcBiz Business — native learn-site "My progress" tool module.
 * Ported from subjects/business/js/views/progress.js. Plain ES5, no build step,
 * no embedded frame and no reference to the old workspace page. All persistent data is
 * read through window.LearnData (same ecbiz_ keys/formats as the old workspace). */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  /* ---------- tiny helpers (replace the old EC.* calls) ---------- */

  function e(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function storeGet(key, fallback) {
    return window.LearnData && window.LearnData.store
      ? window.LearnData.store.get(key, fallback) : fallback;
  }
  function rawGet(key, fallback) {
    return window.LearnData && window.LearnData.raw
      ? window.LearnData.raw.get(key, fallback) : fallback;
  }
  function load(name) {
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      return Promise.resolve(null);
    }
    try { return window.LearnData.load(name); } catch (err) { return Promise.resolve(null); }
  }

  /* Keys we treat as evidence of submissions, answers or ratings. */
  var SUBMISSION_HINT = /submission|result|response/i;
  var ANSWER_HINT = /answer|draft/i;
  var RATING_HINT = /rating/i;
  var RECORD_FIELDS = [
    'studentAnswer', 'answer', 'questionTitle', 'question', 'prompt',
    'result', 'totalScore', 'aoBreakdown', 'maxMarks', 'marks',
    'wordCount', 'timeSpentSeconds'
  ];
  var AO_META = [
    { key: 'ao1', name: 'Knowledge', desc: 'Vocabulary & Definitions' },
    { key: 'ao2', name: 'Application', desc: 'Case Study Integration' },
    { key: 'ao3', name: 'Analysis', desc: 'Causal Chains of Reasoning' },
    { key: 'ao4', name: 'Evaluation', desc: 'Justified Recommendations' }
  ];

  /* Syllabus unit titles (0264), in syllabus order. */
  var UNIT_TITLES = [
    '',
    'Understanding business activity',
    'People in business',
    'Marketing',
    'Operations management',
    'Financial information and decisions',
    'External influences on business activity'
  ];
  var US_BANKS = [
    'mcq-section1', 'mcq-section2', 'mcq-section3',
    'mcq-section4', 'mcq-section5', 'mcq-section6'
  ];

  /* Learn-site hashes for the views the old progress page linked to.
   * Never use ?open= here — navigation stays inside this site's router. */
  var GO_HASH = {
    checklist: '#tool/open=checklist',
    practice: '#practice',
    glossary: '#tool/open=glossary'
  };

  /* ---------- small helpers ---------- */

  function num(value) {
    var n = (typeof value === 'number') ? value : Number(value);
    return isFinite(n) ? n : 0;
  }
  function has(obj, key) {
    return !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  }
  function looksLikeRecord(value) {
    if (!value || typeof value !== 'object') return false;
    for (var i = 0; i < RECORD_FIELDS.length; i++) {
      if (has(value, RECORD_FIELDS[i])) return true;
    }
    return false;
  }
  function eachEcKey(fn) {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.indexOf('ecbiz_') === 0) fn(key);
      }
    } catch (err) { /* storage blocked */ }
  }
  function readText(key) {
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }
  function parseValue(raw) {
    if (raw && typeof raw === 'string') {
      try { return JSON.parse(raw); } catch (err) { return raw; }
    }
    return raw;
  }
  function formatTime(value) {
    var total = Math.max(0, Math.floor(num(value)));
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
  }
  function formatDate(value) {
    if (!value) return '';
    var d = new Date(value);
    if (isNaN(d.getTime())) return String(value).slice(0, 10);
    var month = String(d.getUTCMonth() + 1);
    var day = String(d.getUTCDate());
    return d.getUTCFullYear() + '-' + (month.length < 2 ? '0' : '') + month +
      '-' + (day.length < 2 ? '0' : '') + day;
  }
  function gradeFor(percentage) {
    if (percentage >= 80) return { grade: 'A*', label: 'Outstanding (A*)', color: 'lp-grade good' };
    if (percentage >= 70) return { grade: 'A', label: 'Excellent (A)', color: 'lp-grade good' };
    if (percentage >= 60) return { grade: 'B', label: 'Good (B)', color: 'lp-grade mid' };
    if (percentage >= 50) return { grade: 'C', label: 'Competent (C)', color: 'lp-grade warn' };
    if (percentage >= 40) return { grade: 'D', label: 'Developing (D)', color: 'lp-grade warn' };
    return { grade: 'U', label: 'Ungraded (U)', color: 'lp-grade bad' };
  }

  /* ---------- reading and normalising local data ---------- */

  function normalise(raw, sourceKey) {
    var r = (raw && typeof raw === 'object') ? raw : {};
    var result = r.result;
    if (typeof result === 'string') result = parseValue(result);
    if (!result || typeof result !== 'object') result = r;
    var ao = result.aoBreakdown || r.aoBreakdown || {};

    var answer = r.studentAnswer;
    if (answer == null) answer = r.answer;
    if (answer == null && typeof raw === 'string') answer = raw;
    answer = (answer == null) ? '' : String(answer);
    if (answer === '[object Object]') answer = '';

    var words = num(r.wordCount);
    if (!words && answer) {
      var trimmed = answer.replace(/^\s+|\s+$/g, '');
      words = trimmed ? trimmed.split(/\s+/).length : 0;
    }

    var maxMarks = result.maxMarks;
    if (maxMarks == null) maxMarks = r.marks;
    if (maxMarks == null) maxMarks = r.maxMarks;

    var notes = result.examinerNotes;
    if (notes == null) notes = r.examinerNotes;

    var breakdown = {};
    for (var i = 0; i < AO_META.length; i++) {
      var part = ao[AO_META[i].key] || {};
      breakdown[AO_META[i].key] = {
        score: num(part.score),
        max: num(part.max)
      };
    }

    return {
      id: String(r.id || ''),
      questionId: String(r.questionId || ''),
      questionTitle: String(r.questionTitle || r.question || r.title || r.prompt ||
        r.questionId || sourceKey),
      questionText: String(r.questionPrompt || r.questionText || r.scenarioContext || ''),
      paper: (r.paper != null) ? r.paper : (r.paperNumber != null ? r.paperNumber : ''),
      unit: String(r.unit || ''),
      wordCount: words,
      timeSpentSeconds: num(r.timeSpentSeconds),
      timestamp: String(r.timestamp || result.evaluatedAt || ''),
      studentAnswer: answer,
      totalScore: num(result.totalScore != null ? result.totalScore : r.totalScore),
      maxMarks: num(maxMarks),
      examinerNotes: (notes == null) ? '' : String(notes),
      ao: breakdown,
      hasAO: !!(ao.ao1 || ao.ao2 || ao.ao3 || ao.ao4),
      /* Keep the complete EvaluationResult for CSV export, as the original did. */
      fullResult: result,
      marks: num(r.marks != null ? r.marks : maxMarks),
      percentage: num(result.percentage != null ? result.percentage :
        (num(maxMarks) > 0 ? Math.round(num(result.totalScore) / num(maxMarks) * 100) : 0))
    };
  }

  function ratingCount(value) {
    if (!value || typeof value !== 'object') return 0;
    var count = 0;
    Object.keys(value).forEach(function (k) {
      var v = value[k];
      if (v && typeof v === 'object') {
        if (v.rating !== undefined || v.score !== undefined) count++;
      } else if (v === true || (v !== '' && v != null && num(v) > 0)) {
        count++;
      }
    });
    return count;
  }

  function addDraft(item, key, drafts) {
    if (drafts.length >= 60) return;
    var text = '';
    var title = key;
    if (item && typeof item === 'object') {
      text = item.answer != null ? item.answer :
        (item.answerText != null ? item.answerText :
          (item.studentAnswer != null ? item.studentAnswer : (item.text != null ? item.text : '')));
      title = item.questionTitle || item.title || item.question || item.questionId || key;
    } else if (item != null) {
      text = item;
    }
    text = (text == null) ? '' : String(text);
    if (!text.replace(/^\s+|\s+$/g, '')) return;
    drafts.push({ key: String(key), title: String(title), text: text });
  }

  function collectDrafts(value, key, drafts) {
    if (Array.isArray(value)) {
      value.forEach(function (item) { addDraft(item, key, drafts); });
    } else if (value && typeof value === 'object') {
      Object.keys(value).forEach(function (subKey) { addDraft(value[subKey], subKey, drafts); });
    } else {
      addDraft(value, key, drafts);
    }
  }

  function collectData() {
    var records = [];
    var drafts = [];
    var ratings = [];
    var submissionKeys = [];
    var seen = {};

    eachEcKey(function (key) {
      var raw = readText(key);
      if (raw === null) return;
      var value = parseValue(raw);
      var added = 0;

      if (RATING_HINT.test(key)) {
        var count = ratingCount(value);
        if (count > 0) ratings.push({ key: key, count: count });
        return;
      }

      function tryRecord(item, sourceKey) {
        if (!looksLikeRecord(item)) return;
        var rec = normalise(item, sourceKey);
        var dedupe = 'r:' + (rec.id || (rec.questionId + '|' + rec.timestamp) || sourceKey);
        if (has(seen, dedupe)) return;
        seen[dedupe] = 1;
        records.push(rec);
        added++;
      }

      if (Array.isArray(value)) {
        value.forEach(function (item) { tryRecord(item, key); });
      } else if (looksLikeRecord(value)) {
        tryRecord(value, key);
      } else if (value && typeof value === 'object') {
        Object.keys(value).forEach(function (subKey) {
          var item = value[subKey];
          if (looksLikeRecord(item)) tryRecord(item, subKey);
        });
      }

      if (added > 0 && SUBMISSION_HINT.test(key) && submissionKeys.indexOf(key) === -1) {
        submissionKeys.push(key);
      }
      if (added === 0 && ANSWER_HINT.test(key)) {
        collectDrafts(value, key, drafts);
      }
    });

    return {
      records: records,
      drafts: drafts,
      ratings: ratings,
      submissionKeys: submissionKeys
    };
  }

  /* ---------- CSV export ---------- */

  function csvCell(value) {
    var text = String(value == null ? '' : value);
    /* Guard against spreadsheet formula injection (mirrors the React exporter). */
    if (/^[\s\u0000-\u001f]*[=+@-]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  /* The exporter walks the whole syllabus (254 points) and every lesson, so it
   * needs both data files. LearnData.load caches each fetch for the page
   * session: start them when the view renders and let Export wait on the
   * shared promise. A failed load degrades to empty lists. */
  var exportPoints = null;
  var exportLessons = null;
  var exportDataPromise = null;

  function safeLoad(name) {
    try {
      return load(name).then(function (value) { return value; }, function () { return null; });
    } catch (err) {
      return Promise.resolve(null);
    }
  }

  function prepareCsvData() {
    if (exportDataPromise) return exportDataPromise;
    exportDataPromise = Promise.all([safeLoad('syllabus-static'), safeLoad('lessons')])
      .then(function (loaded) {
        var points = loaded[0];
        exportPoints = Array.isArray(points) ? points : [];

        var lessons = [];
        var sections = loaded[1];
        (Array.isArray(sections) ? sections : []).forEach(function (section) {
          var list = (section && Array.isArray(section.lessons)) ? section.lessons : [];
          list.forEach(function (lesson) {
            if (lesson && lesson.id != null) {
              lessons.push({
                id: String(lesson.id),
                title: lesson.title == null ? '' : String(lesson.title)
              });
            }
          });
        });
        exportLessons = lessons;
      });
    return exportDataPromise;
  }

  function pointsBalance() {
    try {
      if (window.FreshPoints && typeof window.FreshPoints.balance === 'function') {
        return window.FreshPoints.balance();
      }
    } catch (err) { /* points unavailable */ }
    return '';
  }

  function buildCsv(data) {
    var rows = [
      ['Subject', 'Activity', 'Item', 'Status', 'Answer', 'Details', 'Updated at'],
      ['Fresh', 'GIS Points', 'Balance', String(pointsBalance()), '', '', ''],
      ['Business Studies', 'Quick Quiz', 'MCQs completed', String(rawGet('ecbiz_mcq_completed', '0') || '0'), '', '', '']
    ];

    data.records.forEach(function (rec) {
      rows.push([
        'Business Studies',
        'Exam practice',
        rec.questionId || rec.questionTitle,
        rec.totalScore + '/' + rec.maxMarks,
        rec.studentAnswer,
        rec.questionTitle + '\n' + JSON.stringify(rec.fullResult || {
          totalScore: rec.totalScore,
          maxMarks: rec.maxMarks,
          percentage: rec.maxMarks > 0 ? Math.round(rec.totalScore / rec.maxMarks * 100) : 0,
          examinerNotes: rec.examinerNotes,
          aoBreakdown: rec.ao
        }),
        rec.timestamp
      ]);
    });

    /* Every syllabus point, lessons, boss review and completed-question ids. */
    var ratingValues = rawGet('ecbiz_subpoint_ratings_v2', {}) || {};
    (exportPoints || []).forEach(function (point) {
      var id = (point && point.id != null) ? String(point.id) : '';
      rows.push([
        'Business Studies', 'Syllabus checklist', id,
        ratingValues[id] || 'Unrated', '',
        (point && point.text != null) ? String(point.text) : '',
        ''
      ]);
    });

    var lessonTitleById = {};
    (exportLessons || []).forEach(function (lesson) {
      lessonTitleById[lesson.id] = lesson.title;
    });
    var lessonProgress = rawGet('ecbiz_interactive_lessons_progress_v1', {}) || {};
    (exportLessons || []).forEach(function (lesson) {
      var progress = lessonProgress[lesson.id];
      if (!progress) return;
      rows.push([
        'Business Studies', 'Interactive lesson', lesson.id,
        progress.rating || '', '',
        lessonTitleById[lesson.id] || '',
        progress.completedAt || ''
      ]);
    });
    var bossWrong = rawGet('ecbiz_boss_wrong_questions', {}) || {};
    Object.keys(bossWrong).forEach(function (id) {
      var r = bossWrong[id] || {};
      rows.push(['Business Studies', 'Boss Battle review', id, (r.missCount || 0) + ' misses', '', (r.question || '') + '\nAnswer: ' + (r.correctAnswer || ''), r.lastMissedAt ? new Date(r.lastMissedAt).toISOString() : '']);
    });
    var completed = rawGet('ecbiz_completed_questions', []) || [];
    (Array.isArray(completed) ? completed : []).forEach(function (id) {
      rows.push(['Business Studies', 'Completed question', id, 'Done', '', '', '']);
    });
    data.drafts.forEach(function (draft) {
      rows.push(['Business Studies', 'Answer draft', draft.key, 'In progress', draft.text, '', '']);
    });

    return '\ufeff' + rows.map(function (row) {
      return row.map(csvCell).join(',');
    }).join('\r\n');
  }

  function downloadCsv(filename, text) {
    var URLApi = window.URL || window.webkitURL;
    if (!window.Blob || !URLApi || !URLApi.createObjectURL) {
      throw new Error('Blob downloads are not supported in this browser.');
    }
    var blob = new window.Blob([text], { type: 'text/csv;charset=utf-8' });
    var url = URLApi.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    if (link.remove) link.remove(); else document.body.removeChild(link);
    setTimeout(function () { URLApi.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Unit strength ---------- */

  function usSection(value) {
    var text = String(value == null ? '' : value);
    var match = /(?:unit|section)\s*([1-6])\b/i.exec(text);
    if (!match) match = /^\s*([1-6])(?:[\s.:-]|$)/.exec(text);
    if (!match) return 0;
    var code = Number(match[1]);
    return (code >= 1 && code <= 6) ? code : 0;
  }

  function usSectionFromId(id) {
    var text = String(id == null ? '' : id);
    var match = /^\s*([1-6])(?:\.|\s|$)/.exec(text);
    if (!match) match = /(?:^|_)U([1-6])(?:_|$)/i.exec(text);
    if (!match) match = /(?:^|_)S(?:EC(?:TION)?)?([1-6])(?:_|$)/i.exec(text);
    if (!match) return 0;
    var code = Number(match[1]);
    return (code >= 1 && code <= 6) ? code : 0;
  }

  function usPointMap(points) {
    var map = {};
    (Array.isArray(points) ? points : []).forEach(function (point) {
      if (!point || point.id == null) return;
      var code = usSection(point.sectionCode != null ? point.sectionCode : point.sectionTitle);
      if (!code) code = usSectionFromId(point.id);
      if (code) map[String(point.id)] = code;
    });
    return map;
  }

  function usMcqMap(banks) {
    var map = {};
    (Array.isArray(banks) ? banks : []).forEach(function (bank, bankIndex) {
      (Array.isArray(bank) ? bank : []).forEach(function (question) {
        if (!question || question.id == null) return;
        var code = usSection(question.section != null ? question.section :
          (question.unit != null ? question.unit : question.chapter));
        if (!code) code = usSectionFromId(question.id);
        if (!code && bankIndex >= 0 && bankIndex < 6) code = bankIndex + 1;
        if (code) map[String(question.id)] = code;
      });
    });
    return map;
  }

  function usRecordPercentage(record) {
    if (!record || typeof record !== 'object') return null;
    var result = (record.result && typeof record.result === 'object') ? record.result : record;
    var hasPct = result.percentage != null || record.percentage != null;
    var pct = hasPct ? num(result.percentage != null ? result.percentage : record.percentage) : NaN;
    if (!hasPct) {
      var max = num(result.maxMarks != null ? result.maxMarks :
        (record.maxMarks != null ? record.maxMarks : record.marks));
      var score = num(result.totalScore != null ? result.totalScore : record.totalScore);
      if (max > 0) pct = Math.round(score / max * 100);
    }
    if (!isFinite(pct)) return null;
    return Math.max(0, Math.min(100, Math.round(pct)));
  }

  function usDedupeKey(record) {
    if (record.id != null && String(record.id)) return 'id:' + String(record.id);
    if (record.timestamp != null && String(record.timestamp)) {
      return 'qts:' + String(record.questionId || '') + '|' + String(record.timestamp);
    }
    try { return 'json:' + JSON.stringify(record); } catch (err) { return ''; }
  }

  /* Rating strength (hard=0, moderate=50, easy=100) and marked-answer accuracy
   * are averaged and weighted by evidence counts. MCQ wrong entries add one
   * miss plus one data point per distinct correct day. */
  function usCollect(pointMap, mcqMap) {
    var units = [];
    for (var i = 1; i <= 6; i++) {
      units.push({
        unit: i, title: UNIT_TITLES[i],
        ratingSum: 0, ratingCount: 0,
        resultSum: 0, resultCount: 0,
        attempts: 0, evidence: 0, percentage: null, label: '', hasData: false
      });
    }

    var seen = {};
    function addRecords(list) {
      (Array.isArray(list) ? list : []).forEach(function (record) {
        if (!record || typeof record !== 'object') return;
        var key = usDedupeKey(record);
        if (!key || has(seen, key)) return;
        seen[key] = 1;
        var code = usSection(record.unit != null ? record.unit :
          (record.sectionCode != null ? record.sectionCode : record.section));
        if (!code) return;
        var pct = usRecordPercentage(record);
        if (pct == null) return;
        var bucket = units[code - 1];
        bucket.resultSum += pct;
        bucket.resultCount++;
        bucket.attempts++;
      });
    }
    addRecords(storeGet('submissions', []));
    addRecords(storeGet('mocks_results', []));

    var ratings = storeGet('subpoint_ratings_v2', {});
    if (ratings && typeof ratings === 'object') {
      Object.keys(ratings).forEach(function (id) {
        var raw = ratings[id];
        var value = (raw && typeof raw === 'object') ? raw.rating : raw;
        value = String(value == null ? '' : value).toLowerCase();
        var score = (value === 'easy') ? 100 : (value === 'moderate') ? 50 :
          (value === 'hard') ? 0 : null;
        if (score == null) return;
        var code = pointMap[id] || usSectionFromId(id);
        if (!code) return;
        var bucket = units[code - 1];
        bucket.ratingSum += score;
        bucket.ratingCount++;
        bucket.attempts++;
      });
    }

    var wrong = storeGet('mcq_wrong', {});
    if (wrong && typeof wrong === 'object') {
      Object.keys(wrong).forEach(function (id) {
        var code = mcqMap[id] || usSectionFromId(id);
        if (!code) return;
        var entry = wrong[id] || {};
        var correct = Array.isArray(entry.correctDates) ? entry.correctDates.length : 0;
        var attempted = 1 + correct;
        var bucket = units[code - 1];
        bucket.resultSum += Math.round(100 * correct / attempted);
        bucket.resultCount++;
        bucket.attempts += attempted;
      });
    }

    units.forEach(function (bucket) {
      bucket.evidence = bucket.ratingCount + bucket.resultCount;
      bucket.hasData = bucket.evidence > 0;
      if (bucket.hasData) {
        bucket.percentage = Math.max(0, Math.min(100,
          Math.round((bucket.ratingSum + bucket.resultSum) / bucket.evidence)));
        bucket.label = bucket.percentage >= 80 ? 'Strong' :
          (bucket.percentage >= 50 ? 'Getting there' : 'Needs work');
      }
    });
    return units;
  }

  function usHtml(units) {
    var evidenced = units.filter(function (bucket) { return bucket.hasData; });
    var strongest = null;
    var weakest = null;
    evidenced.forEach(function (bucket) {
      if (!strongest || bucket.percentage > strongest.percentage ||
          (bucket.percentage === strongest.percentage && bucket.attempts > strongest.attempts)) {
        strongest = bucket;
      }
      if (!weakest || bucket.percentage < weakest.percentage ||
          (bucket.percentage === weakest.percentage && bucket.attempts < weakest.attempts)) {
        weakest = bucket;
      }
    });
    var showBadge = evidenced.length >= 2;

    var html = '<h3 class="lp-h3">Unit strength</h3>' +
      '<p class="lp-note">Based on your marked answers, checklist ratings and quiz results. Shown in syllabus order.</p>';

    if (showBadge) {
      html += '<p class="lp-note">Needs work: Unit ' + weakest.unit + ' ' + e(weakest.title) +
        ' / Strongest: Unit ' + strongest.unit + ' ' + e(strongest.title) + '</p>';
    }

    html += '<div class="lp-units">';
    units.forEach(function (bucket) {
      var pct = bucket.hasData ? bucket.percentage : 0;
      html += '<div class="lp-unit">' +
        '<span class="lp-uno">' + bucket.unit + '</span>' +
        '<div class="lp-unit-main">' +
          '<div class="lp-unit-head">' +
            '<span class="lp-utitle">Unit ' + bucket.unit + ': ' + e(bucket.title) + '</span>' +
            (showBadge && bucket === strongest
              ? '<span class="lp-badge">Strongest unit</span>' : '') +
          '</div>' +
          '<div class="lp-track"><i style="--v:' + pct + '%"></i></div>' +
          '<span class="lp-umeta">' +
            (bucket.hasData
              ? e(bucket.attempts) + ' attempts · ' + e(bucket.label)
              : 'No data yet · 0 attempts') +
          '</span>' +
        '</div>' +
        '<span class="lp-upct">' + (bucket.hasData ? pct + '%' : '—') + '</span>' +
      '</div>';
    });
    return html + '</div>';
  }

  /* Render six rows synchronously from store evidence, then refine the
   * point/MCQ joins once the cached data files resolve. */
  function usRefresh(main) {
    var host = main.querySelector('#lp-unit-strength');
    if (!host) return;
    var wrong = storeGet('mcq_wrong', {});
    var needBanks = !!(wrong && typeof wrong === 'object' && Object.keys(wrong).length > 0);
    var loads = [safeLoad('syllabus-static')];
    if (needBanks) US_BANKS.forEach(function (name) { loads.push(safeLoad(name)); });
    Promise.all(loads).then(function (loaded) {
      if (host.isConnected === false) return;
      var pointMap = usPointMap(loaded[0]);
      var mcqMap = needBanks ? usMcqMap(loaded.slice(1)) : {};
      host.innerHTML = usHtml(usCollect(pointMap, mcqMap));
    });
  }

  /* ---------- rendering helpers ---------- */

  function statCard(label, value, sub, action) {
    return '<div class="lp-card panel">' +
      '<span class="lp-label">' + e(label) + '</span>' +
      '<span class="lp-value">' + e(value) + '</span>' +
      '<span class="lp-sub">' + e(sub) + '</span>' +
      (action || '') +
      '</div>';
  }

  function aoCard(meta, earned, max) {
    var pct = max > 0 ? Math.round(earned / max * 100) : 0;
    return '<div class="lp-ao">' +
      '<div class="lp-ao-top">' +
        '<span class="lp-ao-name">AO' + meta.key.slice(2) + ' ' + e(meta.name) + '</span>' +
        '<span class="lp-ao-pct">' + pct + '%</span>' +
      '</div>' +
      '<div class="lp-track"><i style="--v:' + pct + '%"></i></div>' +
      '<span class="lp-ao-foot">' + e(earned) + ' / ' + e(max) + ' marks (' + e(meta.desc) + ')</span>' +
      '</div>';
  }

  function recordHtml(rec, index, expandedId) {
    var isExpanded = expandedId === index;
    var bits = [];
    bits.push(e(rec.timestamp ? formatDate(rec.timestamp) : ''));
    bits.push(e(rec.wordCount) + ' words');
    bits.push('Time: ' + e(formatTime(rec.timeSpentSeconds)));

    var pct = num(rec.percentage);
    var grade = gradeFor(pct);

    var html = '<div class="lp-record">' +
      '<div class="lp-record-top">' +
        '<div class="lp-record-title">' +
          '<b>' + e(rec.questionTitle) + '</b>' +
          '<span class="lp-umeta">' + bits.join(' · ') + '</span>' +
        '</div>' +
        '<div class="lp-record-actions">' +
          '<span class="lp-marks">' + e(rec.totalScore) + ' / ' + e(rec.marks != null ? rec.marks : rec.maxMarks) + ' marks</span>' +
          (grade ? '<span class="' + grade.color + '">' + e(grade.grade) + '</span>' : '') +
          '<button type="button" class="lp-toggle" data-lp-record data-record-index="' + index + '">' +
            (isExpanded ? 'Collapse ▲' : 'Review Answer ▼') +
          '</button>' +
        '</div>' +
      '</div>';

    if (isExpanded) {
      var context = [];
      if (rec.paper !== '' && rec.paper != null) context.push('Paper ' + e(rec.paper));
      if (rec.unit) context.push(e(rec.unit));
      html += '<div class="lp-record-body">';
      if (rec.questionText || context.length) {
        html += '<div class="lp-box">' +
          '<b class="lp-box-title">Question:</b>' +
          (context.length ? '<p class="lp-note">' + context.join(' · ') + '</p>' : '') +
          (rec.questionText ? '<p class="lp-pre">' + e(rec.questionText) + '</p>' : '') +
          '</div>';
      }
      html += '<div class="lp-box">' +
        '<b class="lp-box-title lp-box-alt">Candidate Submission:</b>' +
        '<p class="lp-pre">' +
          (rec.studentAnswer ? e(rec.studentAnswer) : 'No answer text saved.') +
        '</p>' +
        '</div>';
      html += '<div class="lp-box">' +
        '<b class="lp-box-title">Examiner Assessment:</b>' +
        '<p class="lp-note">' + e(rec.examinerNotes) + '</p>' +
        '<div class="lp-ao-split">' +
          AO_META.map(function (meta) {
            var part = rec.ao[meta.key];
            return '<div>' +
              '<span class="lp-umeta">AO' + meta.key.slice(2) + ':</span> ' +
              '<span class="lp-pct">' + e(part.score) + ' / ' + e(part.max) + '</span>' +
              '</div>';
          }).join('') +
        '</div>' +
        '</div>';
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  function draftHtml(draft) {
    return '<details class="lp-draft panel">' +
      '<summary>' + e(draft.title) + ' — in progress</summary>' +
      '<div class="lp-draft-body">' +
        '<p class="lp-pre">' + e(draft.text) + '</p>' +
        '<p class="lp-umeta">Stored under ' + e(draft.key) + '</p>' +
      '</div>' +
      '</details>';
  }

  /* ---------- module-specific styles (shared CSS is not touched) ---------- */

  function injectStyle() {
    if (document.getElementById('lp-progress-style')) return;
    var style = document.createElement('style');
    style.id = 'lp-progress-style';
    style.textContent = [
      '.lp-progress .lp-statgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:26px}',
      '.lp-progress .lp-card{padding:18px 20px;display:grid;gap:8px;align-content:start;border-top:4px solid var(--hue,var(--accent))}',
      '.lp-progress .lp-label{font:500 12px/1.3 var(--display);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}',
      '.lp-progress .lp-value{font:300 38px/1 var(--display);color:var(--ink);font-variant-numeric:tabular-nums}',
      '.lp-progress .lp-sub{font:400 13.5px/1.45 var(--body);color:var(--ink-2)}',
      '.lp-progress .lp-action{font:500 13px/1.3 var(--display);color:var(--accent);background:none;border:0;padding:0;text-align:left;cursor:pointer}',
      '.lp-progress .lp-action:hover{color:var(--accent-2);text-decoration:underline}',
      '.lp-progress .lp-error{font:400 14px/1.5 var(--body);color:var(--bad);margin-bottom:16px}',
      '.lp-progress .lp-shortcuts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:22px}',
      '.lp-progress .lp-section{padding:22px 24px;margin-bottom:20px;display:grid;gap:16px}',
      '.lp-progress .lp-section>h2{font-size:26px}',
      '.lp-progress .lp-ao-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}',
      '.lp-progress .lp-ao{padding:14px 16px;border-radius:var(--r-s);background:var(--tint);border:1px solid var(--line);display:grid;gap:8px}',
      '.lp-progress .lp-ao-top{display:flex;justify-content:space-between;gap:8px;align-items:baseline}',
      '.lp-progress .lp-ao-name{font-weight:500;font-size:14px;color:var(--ink)}',
      '.lp-progress .lp-ao-pct,.lp-progress .lp-pct{font-family:var(--mono);font-weight:500;color:var(--ink);font-variant-numeric:tabular-nums}',
      '.lp-progress .lp-ao-foot,.lp-progress .lp-note,.lp-progress .lp-umeta{font:400 13px/1.45 var(--body);color:var(--ink-2)}',
      '.lp-progress .lp-track{height:8px;border-radius:99px;background:rgba(19,44,39,.1);overflow:hidden}',
      '.lp-progress .lp-track i{display:block;height:100%;width:var(--v,0%);background:var(--hue,var(--accent));border-radius:99px;transition:width .4s}',
      '.lp-progress .lp-h3{font-size:20px}',
      '.lp-progress .lp-unit-wrap{padding-top:18px;border-top:1px solid var(--line)}',
      '.lp-progress .lp-units{display:grid}',
      '.lp-progress .lp-unit{display:grid;grid-template-columns:34px minmax(0,1fr) 48px;gap:12px;align-items:center;padding:10px 2px;border-top:1px solid var(--line-2)}',
      '.lp-progress .lp-unit:first-child{border-top:0}',
      '.lp-progress .lp-uno{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;background:var(--tint);border:1px solid var(--line);font-family:var(--mono);font-weight:500;color:var(--ink)}',
      '.lp-progress .lp-unit-main{min-width:0}',
      '.lp-progress .lp-unit-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.lp-progress .lp-utitle{font:500 14px/1.3 var(--display);color:var(--ink)}',
      '.lp-progress .lp-badge{display:inline-block;padding:2px 8px;border-radius:999px;font:500 11px var(--display);background:var(--good-tint);color:var(--good);border:1px solid var(--line)}',
      '.lp-progress .lp-unit-main .lp-track{margin:6px 0 4px}',
      '.lp-progress .lp-upct{font-family:var(--mono);font-weight:500;color:var(--ink);text-align:right;font-variant-numeric:tabular-nums}',
      '.lp-progress .lp-strip{display:flex;flex-wrap:wrap;gap:8px;padding-top:16px;border-top:1px solid var(--line)}',
      '.lp-progress .lp-records{display:grid;gap:12px}',
      '.lp-progress .lp-record{padding:16px 18px;border:1px solid var(--line);border-radius:var(--r-s);background:var(--paper);display:grid;gap:12px}',
      '.lp-progress .lp-record-top{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--line-2);padding-bottom:10px}',
      '.lp-progress .lp-record-title{display:grid;gap:3px;min-width:0}',
      '.lp-progress .lp-record-title b{font:500 16px/1.3 var(--display);color:var(--ink)}',
      '.lp-progress .lp-record-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}',
      '.lp-progress .lp-marks{font-family:var(--mono);font-weight:500;color:var(--ink);font-variant-numeric:tabular-nums}',
      '.lp-progress .lp-grade{display:inline-block;padding:2px 9px;border-radius:999px;font:500 12px var(--mono);border:1px solid var(--line)}',
      '.lp-progress .lp-grade.good{background:var(--good-tint);color:var(--grade-good,#1f5c3a)}',
      '.lp-progress .lp-grade.mid{background:var(--tint);color:var(--grade-mid,#2f6b4f)}',
      '.lp-progress .lp-grade.warn{background:var(--sun-tint);color:var(--grade-warn,#8f4a18)}',
      '.lp-progress .lp-grade.bad{background:var(--bad-tint);color:var(--grade-bad,#a63a30)}',
      '.lp-progress .lp-toggle{background:none;border:0;padding:0;font:500 13px var(--display);color:var(--accent);cursor:pointer}',
      '.lp-progress .lp-toggle:hover{text-decoration:underline}',
      '.lp-progress .lp-record-body{display:grid;gap:12px}',
      '.lp-progress .lp-box{padding:12px 14px;border-radius:var(--r-s);background:#fff;border:1px solid var(--line-2)}',
      '.lp-progress .lp-box-title{font:500 14px var(--display);color:var(--accent);display:block;margin-bottom:6px}',
      '.lp-progress .lp-box-title.lp-box-alt{color:var(--ink-2)}',
      '.lp-progress .lp-pre{white-space:pre-wrap;font:400 14.5px/1.55 var(--body);color:var(--ink)}',
      '.lp-progress .lp-ao-split{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--line-2);margin-top:8px}',
      '.lp-progress .lp-draft{padding:14px 16px}',
      '.lp-progress .lp-draft summary{cursor:pointer;font:500 15px var(--display);color:var(--ink)}',
      '.lp-progress .lp-draft-body{display:grid;gap:8px;margin-top:12px}',
      '.lp-progress .lp-empty{text-align:center;padding:40px 12px;display:grid;gap:14px;justify-items:center}',
      '@media(max-width:980px){.lp-progress .lp-statgrid,.lp-progress .lp-ao-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media(max-width:620px){.lp-progress .lp-statgrid,.lp-progress .lp-ao-grid{grid-template-columns:minmax(0,1fr)}.lp-progress .lp-ao-split{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* ---------- public module ---------- */

  window.LearnTools['progress'] = {
    title: 'My progress',
    render: function (host, params) {
      if (!host) return;
      injectStyle();
      /* Kick off the cached syllabus/lesson fetches for CSV export now. */
      prepareCsvData();

      var data = collectData();
      var records = data.records;
      var graded = records.filter(function (rec) { return rec.maxMarks > 0; });

      var totalEarned = 0;
      var totalMax = 0;
      graded.forEach(function (rec) {
        totalEarned += rec.totalScore;
        totalMax += rec.maxMarks;
      });
      var average = totalMax > 0 ? Math.round(totalEarned / totalMax * 100) : 0;
      var grade = records.length > 0 ? gradeFor(average) : null;

      var aoTotals = {};
      AO_META.forEach(function (meta) { aoTotals[meta.key] = { score: 0, max: 0 }; });
      records.forEach(function (rec) {
        if (!rec.hasAO) return;
        AO_META.forEach(function (meta) {
          aoTotals[meta.key].score += rec.ao[meta.key].score;
          aoTotals[meta.key].max += rec.ao[meta.key].max;
        });
      });

      /* master count: the TSX took these as props; the static equivalent is
       * the locally stored glossary mastery list (with the legacy alias). */
      var masteredList = storeGet('glossaryMastered', null);
      if (masteredList == null) masteredList = storeGet('mastered_terms', []);
      var masteredCount = Array.isArray(masteredList) ? masteredList.length : 0;
      var totalTerms = 275; /* terms in data/glossary.json */
      var glossaryPct = Math.round(masteredCount / (totalTerms || 1) * 100);

      /* Boss / mock / checklist figures come from the same keys the old view
       * exported and used for unit strength. */
      var mockResults = storeGet('mocks_results', []);
      var mockCount = Array.isArray(mockResults) ? mockResults.length : 0;
      var bossWrong = rawGet('ecbiz_boss_wrong_questions', {}) || {};
      var bossCount = (bossWrong && typeof bossWrong === 'object') ? Object.keys(bossWrong).length : 0;
      var checkRatings = storeGet('subpoint_ratings_v2', {}) || {};
      var checkCount = (checkRatings && typeof checkRatings === 'object') ? Object.keys(checkRatings).length : 0;

      var html = '<div class="page lp-progress">' +
        '<header class="page-head">' +
          '<p class="kicker">Cambridge IGCSE Business Studies · saved in this browser</p>' +
          '<h1>My progress</h1>' +
          '<p>Progress is saved in this browser. Clearing site data removes it. Use the same browser and device to continue.</p>' +
          '<div class="hm-row">' +
            '<button type="button" class="btn small" id="lp-export">Export progress CSV</button>' +
            (records.length > 0
              ? '<button type="button" class="lp-action" id="lp-clear">Clear History</button>'
              : '') +
          '</div>' +
        '</header>' +
        '<p role="alert" class="lp-error" id="lp-export-error" hidden></p>' +

        '<nav class="lp-shortcuts" aria-label="Progress sections">' +
          '<button type="button" class="chip" data-lp-jump="lp-summary">Summary</button>' +
          '<button type="button" class="chip" data-lp-jump="lp-skills">Skills breakdown</button>' +
          '<button type="button" class="chip" data-lp-jump="lp-history">Saved answers</button>' +
          '<button type="button" class="chip" data-lp-go="checklist">Syllabus checklist →</button>' +
        '</nav>' +

        '<section id="lp-summary" class="lp-statgrid" aria-label="Progress summary">' +
          statCard('Questions Practiced', records.length,
            'Across 2, 4, 6, 8, and 12-mark tiers',
            '<button type="button" class="lp-action" data-lp-jump="lp-history">Review saved answers →</button>') +
          statCard('Average Mark Score', average + '%',
            totalEarned + ' / ' + totalMax + ' total marks earned',
            '<button type="button" class="lp-action" data-lp-jump="lp-skills">See marks by skill →</button>') +
          statCard('Projected Grade', grade ? grade.grade : '—',
            grade ? grade.label : 'Complete 1 practice',
            '<button type="button" class="lp-action" data-lp-go="practice">Continue exam practice →</button>') +
          statCard('0264 Glossary Mastery', masteredCount + ' / ' + totalTerms,
            glossaryPct + '% syllabus vocabulary mastered',
            '<button type="button" class="lp-action" data-lp-go="glossary">Open glossary →</button>') +
        '</section>' +

        '<section id="lp-skills" class="panel lp-section" aria-labelledby="lp-skills-title">' +
          '<h2 id="lp-skills-title">Skills breakdown</h2>' +
          '<div class="lp-ao-grid">' +
            AO_META.map(function (meta) {
              return aoCard(meta, aoTotals[meta.key].score, aoTotals[meta.key].max);
            }).join('') +
          '</div>' +
          '<div class="lp-unit-wrap" id="lp-unit-strength">' +
            usHtml(usCollect({}, {})) +
          '</div>' +
          '<div class="lp-strip">' +
            '<button type="button" class="chip" data-lp-go="checklist">Checklist ratings: ' + e(checkCount) + '</button>' +
            '<a class="chip" href="#tool/open=mocks">Mock papers recorded: ' + e(mockCount) + '</a>' +
            '<a class="chip" href="#tool/open=boss-battle">Boss Battle reviews: ' + e(bossCount) + '</a>' +
          '</div>' +
        '</section>' +

        '<section id="lp-history" class="panel lp-section" aria-labelledby="lp-history-title">' +
          '<h2 id="lp-history-title">Saved answers and feedback</h2>';

      if (records.length === 0 && data.drafts.length === 0) {
        html += '<div class="lp-empty">' +
          '<p class="lp-note">No essays or questions completed yet.</p>' +
          '<button type="button" class="btn small" data-lp-go="practice">Start Your First Question</button>' +
          '</div>';
      } else {
        html += '<div class="lp-records" id="lp-records">' +
          records.map(function (rec, i) { return recordHtml(rec, i, null); }).join('') +
          '</div>';
        if (data.drafts.length > 0) {
          html += '<h3 class="lp-h3">Unmarked answer drafts</h3>' +
            data.drafts.map(draftHtml).join('');
        }
      }

      html += '</section></div>';
      host.innerHTML = html;

      /* Only the unit-strength host is refreshed (async data joins). */
      usRefresh(host);

      /* In-page jumps use scrollIntoView, not location.hash: the learn-site
       * router owns the hash, so an anchor here would leave the tool view. */
      host.querySelectorAll('[data-lp-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = document.getElementById(btn.getAttribute('data-lp-jump'));
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      /* Navigation to other learn-site views stays inside this site. */
      host.querySelectorAll('[data-lp-go]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var hash = GO_HASH[btn.getAttribute('data-lp-go')];
          if (hash && location.hash !== hash) location.hash = hash;
        });
      });

      var errorNode = host.querySelector('#lp-export-error');
      var exportButton = host.querySelector('#lp-export');
      if (exportButton) {
        exportButton.addEventListener('click', function () {
          function finish() {
            try {
              downloadCsv(
                'fresh-business-studies-progress-' + new Date().toISOString().slice(0, 10) + '.csv',
                buildCsv(data)
              );
              if (errorNode) errorNode.hidden = true;
            } catch (err) {
              if (errorNode) {
                errorNode.textContent = 'This browser could not export your progress. ' +
                  'Check whether site storage and downloads are available.';
                errorNode.hidden = false;
              }
            }
          }
          /* Data may still be in flight if the user clicks immediately. */
          prepareCsvData().then(finish, finish);
        });
      }

      var clearButton = host.querySelector('#lp-clear');
      if (clearButton) {
        clearButton.addEventListener('click', function () {
          if (!window.confirm('Are you sure you want to clear your local submission history?')) return;
          /* The original cleared only ecbiz_submissions (by writing "[]");
           * do not delete unrelated ...result.../...response... keys. */
          data.submissionKeys.forEach(function (key) {
            try {
              if (key === 'ecbiz_submissions') localStorage.setItem(key, '[]');
              else localStorage.removeItem(key);
            } catch (err) { /* ignore */ }
          });
          render(host, params);
        });
      }

      var expandedId = null;
      function wireRecordToggles() {
        host.querySelectorAll('[data-lp-record]').forEach(function (button) {
          button.addEventListener('click', function () {
            var index = parseInt(button.getAttribute('data-record-index'), 10);
            expandedId = (expandedId === index) ? null : index;
            var list = host.querySelector('#lp-records');
            if (list) {
              list.innerHTML = records.map(function (rec, i) {
                return recordHtml(rec, i, expandedId);
              }).join('');
            }
            wireRecordToggles();
          });
        });
      }
      wireRecordToggles();
    }
  };
})();
