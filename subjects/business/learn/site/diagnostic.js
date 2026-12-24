/* EcBiz Business — Diagnostic placement test.
 * 20-question MCQ spread across all 6 syllabus sections, drawn from the real question bank.
 * No invented content: questions come from window.BIZ.loadSection(n), lessons from window.BIZ.LESSONS.
 * Follows the quick-quiz UX: shows explanation after each answer, records to mastery, saves result.
 * Plain ES5/ES2017 IIFE, no build step, no new dependencies. */
(function () {
  'use strict';
  if (window.BizDiagnostic) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? '' : v)
      .replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">")
      .replace(/"/g, "\\\"").replace(/'/g, "\'");
  };
  var plural = function (n, w) { return n.toLocaleString('en-GB') + ' ' + w + (n === 1 ? '' : 's'); };
  var TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var SECTION_NAMES = { 1: 'Business activity', 2: 'People in business', 3: 'Marketing', 4: 'Operations', 5: 'Finance', 6: 'External influences' };
  var STORAGE_KEY = 'biz.diagnostic';

  /* Load MCQ sections via app.js's loadSection (which applies mFilter). We call the same
     fetch path directly here to avoid depending on app.js load order; the cache key is shared. */
  var QB = {};
  function loadSection(n) {
    return QB[n] || (QB[n] = fetch('../data/mcq-section' + n + '.json?v=biz-T6')
      .then(function (r) { if (!r.ok) throw new Error('section' + n + ' ' + r.status); return r.json(); })
      .then(function (a) {
        var MASTERY = window.BizMcqMastery;
        var mFilter = function (list) {
          if (!MASTERY || typeof MASTERY.filter !== 'function') return list;
          try { return MASTERY.filter(list, function (q) { return q && (q.id != null ? q.id : q); }).items; }
          catch (e) { return list; }
        };
        return mFilter((a || []).filter(function (q) { return q.options && q.correctOption; })
          .map(function (q) {
            return {
              id: q.id,
              sec: n,
              code: String(q.chapter || '').split(' ')[0],
              chapter: String(q.chapter || '').replace(/^[\d.]+\s*/, ''),
              q: q.question,
              keys: Object.keys(q.options),
              options: Object.values(q.options),
              answer: Object.keys(q.options).indexOf(q.correctOption),
              why: (q.explanation && q.explanation.correct_reason) || '',
              wrong: (q.explanation && q.explanation.distractor_reasons) || {}
            };
          }));
      })
      .catch(function (e) { delete QB[n]; throw e; }));
  }

  var seeded = function (arr, seed) {
    var a = arr.slice();
    var s = Math.abs(seed) % 2147483647 || 7;
    for (var i = a.length - 1; i > 0; i--) {
      s = s * 16807 % 2147483647;
      var j = s % (i + 1);
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  };
  var hashNum = function (s) {
    return [].reduce.call(String(s), function (a, c) { return (a * 31 + c.charCodeAt(0)) % 2147483647; }, 7);
  };

  /* Mastery helpers (same as app.js) */
  var MASTERY = window.BizMcqMastery;
  var mRecord = function (id, ok) {
    if (!MASTERY || typeof MASTERY.record !== 'function') return;
    try { MASTERY.record(id, !!ok); } catch (e) {}
  };
  var N = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var stats = N.get('biz.stats', { c: 0, cr: 0 });
  var earnPoints = function (n, label, claim) {
    try { if (window.FreshPoints) return window.FreshPoints.earn('Business', n, label, claim); } catch (e) {}
  };

  /* Lesson lookup: question.code matches lesson.mcqCodes and lesson.sec.n matches question.sec */
  function findLessonForQuestion(q) {
    var BIZ = window.BIZ;
    if (!BIZ || !BIZ.LESSONS) return null;
    for (var i = 0; i < BIZ.LESSONS.length; i++) {
      var L = BIZ.LESSONS[i];
      if (L.sec && +L.sec.n === q.sec && L.mcqCodes && L.mcqCodes.indexOf(q.code) >= 0) return L;
    }
    return null;
  }

  /* Select 20 questions: ~3-4 per section, at least 1 per lesson topic where possible,
     random seed per attempt, skip hidden ids (mFilter already applied in loadSection),
     ordered by section 1-6. */
  function selectQuestions(seed) {
    return Promise.all([1, 2, 3, 4, 5, 6].map(loadSection))
      .then(function (sections) {
        var all = [];
        sections.forEach(function (arr, si) {
          var secNum = si + 1;
          var BIZ = window.BIZ;
          var lessonsInSec = (BIZ && BIZ.SECS && BIZ.SECS[si] && BIZ.SECS[si].lessons) || [];
          var byLesson = {};
          arr.forEach(function (q) {
            var L = findLessonForQuestion(q);
            var key = L ? L.id : 'sec' + secNum + '_other';
            (byLesson[key] = byLesson[key] || []).push(q);
          });
          var lessonKeys = Object.keys(byLesson);
          var targetPerLesson = Math.max(1, Math.floor(20 / 6 / Math.max(1, lessonKeys.length)));
          var picked = [];
          lessonKeys.forEach(function (k) {
            var pool = seeded(byLesson[k], seed + hashNum(k));
            var take = Math.min(targetPerLesson, pool.length);
            for (var i = 0; i < take; i++) picked.push(pool[i]);
          });
          /* If we still need more to reach ~3-4 per section, fill from remaining pool */
          var sectionTarget = 3 + (secNum <= 2 ? 1 : 0); // sections 1-2 get 4, others 3
          var remaining = arr.filter(function (q) { return picked.indexOf(q) < 0; });
          var extra = seeded(remaining, seed + 1000 + secNum);
          var need = Math.max(0, sectionTarget - picked.length);
          for (var i = 0; i < need && i < extra.length; i++) picked.push(extra[i]);
          all.push.apply(all, picked);
        });
        /* Trim or pad to exactly 20 */
        if (all.length > 20) all = all.slice(0, 20);
        else if (all.length < 20) {
          var flat = [].concat.apply([], sections);
          var extraPool = flat.filter(function (q) { return all.indexOf(q) < 0; });
          var extra = seeded(extraPool, seed + 9999);
          for (var i = 0; i < 20 - all.length && i < extra.length; i++) all.push(extra[i]);
        }
        /* Sort by section 1-6, stable within section */
        all.sort(function (a, b) { return a.sec - b.sec; });
        return all;
      });
  }

  /* Compute weakest 3 topics (by lesson) and start-here lesson */
  function computeResult(questions, answers) {
    var byLesson = {};
    questions.forEach(function (q, i) {
      var L = findLessonForQuestion(q);
      if (!L) return;
      var key = L.id;
      if (!byLesson[key]) byLesson[key] = { lesson: L, correct: 0, asked: 0 };
      byLesson[key].asked++;
      if (answers[i] === q.answer) byLesson[key].correct++;
    });
    var topics = Object.keys(byLesson).map(function (k) {
      var t = byLesson[k];
      var pct = t.asked ? Math.round(t.correct / t.asked * 100) : 0;
      return { lesson: t.lesson, correct: t.correct, asked: t.asked, pct: pct };
    });
    topics.sort(function (a, b) {
      if (a.pct !== b.pct) return a.pct - b.pct;
      if (a.correct !== b.correct) return a.correct - b.correct;
      return a.lesson.num.localeCompare(b.lesson.num, undefined, { numeric: true });
    });
    var weakest = topics.slice(0, 3);
    var score = questions.reduce(function (s, q, i) { return s + (answers[i] === q.answer ? 1 : 0); }, 0);
    var total = questions.length;
    var startHere = null;
    if (score === total) startHere = { practice: true };
    else if (weakest.length) startHere = { lesson: weakest[0].lesson };
    return { score: score, total: total, byLesson: topics, weakest: weakest, startHere: startHere };
  }

  function saveResult(result) {
    var data = {
      ts: Date.now(),
      score: result.score,
      total: result.total,
      byLesson: result.byLesson.map(function (t) {
        return { lessonId: t.lesson.id, correct: t.correct, asked: t.asked, pct: t.pct };
      })
    };
    N.set(STORAGE_KEY, data);
  }

  function loadResult() {
    return N.get(STORAGE_KEY, null);
  }

  function clearResult() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  function dateLabel(ts) {
    var d = new Date(ts);
    return isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function renderIntro(host) {
    var prev = loadResult();
    host.innerHTML = '<div class="page dx-page">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>Diagnostic test</span></nav>' +
      '<header class="page-head"><p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
      '<h1>Diagnostic test</h1>' +
      '<p>A 20-question placement test covering all six syllabus sections. Questions are drawn from the verified Business question bank. At the end you will see your score, the lesson to start with, and your three weakest topics — each linking to its lesson and practice questions.</p>' +
      (prev ? '<p class="hm-note">Last attempt: <b>' + esc(dateLabel(prev.ts)) + '</b> — ' + prev.score + ' / ' + prev.total + ' <button type="button" class="chip" data-dx="retake">' + ARROW + ' Retake</button></p>' : '') +
      '</header>' +
      '<div class="panel"><button type="button" class="btn" data-dx="start" style="width:100%"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg> Start diagnostic test</button></div>' +
      '<p class="call key"><span class="lbl">How it works</span>20 questions, about 3–4 from each syllabus section. After each answer you see the textbook explanation. Results are saved on this device and feed your progress and Wrong Only bank.</p>' +
      '</div>';
  }

  function renderQuestion(host, st, q, idx) {
    var pct = Math.round((idx + 1) / st.questions.length * 100);
    var L = findLessonForQuestion(q);
    host.innerHTML = '<div class="page dx-page">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>Diagnostic test</span><span>Question ' + (idx + 1) + ' of ' + st.questions.length + '</span></nav>' +
      '<header class="page-head"><div class="meter" style="--v:' + pct + '%"><i></i></div>' +
      '<p class="kicker">Section ' + q.sec + ' · ' + esc(q.chapter) + (L ? ' · Lesson ' + esc(L.num) : '') + '</p>' +
      '<h1>Question ' + (idx + 1) + ' of ' + st.questions.length + '</h1></header>' +
      '<div class="panel dx-q"><div class="dx-q-text">' + esc(q.q) + '</div>' +
      '<div class="opts dx-opts">' + q.options.map(function (o, k) {
        var isAnswered = st.answered;
        var isCorrect = k === q.answer;
        var isPicked = st.picked === k;
        var cls = 'dx-opt';
        if (isAnswered) {
          if (isCorrect) cls += ' is-right';
          else if (isPicked) cls += ' is-wrong';
          else cls += ' is-muted';
        }
        return '<button type="button" class="' + cls + '" data-dx-opt="' + k + '"' + (isAnswered ? ' disabled' : '') + '>' +
          '<i class="optk dx-key">' + (isAnswered && isCorrect ? '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>' :
            isAnswered && isPicked ? '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l6 6M9 3l-6 6"/></svg>' :
            q.keys[k]) + '</i>' +
          '<span>' + esc(o) + '</span>' +
          (isAnswered && (isCorrect ? q.why : (q.wrong[q.keys[k]] || '')) ? '<span class="dx-why ' + (isCorrect ? 'is-right' : 'is-wrong') + '"><b>' + (isCorrect ? '✓ Why correct: ' : '✕ Why wrong: ') + '</b>' + esc(isCorrect ? q.why : q.wrong[q.keys[k]]) + '</span>' : '') +
          '</button>';
      }).join('') + '</div>' +
      (st.answered ? '<div class="fb ' + (st.picked === q.answer ? 'ok' : 'no') + '"><b>' + (st.picked === q.answer ? 'Correct.' : 'Not quite.') + '</b> ' + esc(st.picked === q.answer ? q.why : (q.wrong[q.keys[st.picked]] || '') + ' ' + q.why) + '</div>' : '') +
      '<div class="dx-actions"><span class="hm-note">' + (st.answered ? 'Review the explanation above, then continue.' : 'Choose one of the four options.') + '</span>' +
      (st.answered ? '<button type="button" class="btn small" data-dx="next"><span>' + (idx < st.questions.length - 1 ? 'Next question' : 'View results') + '</span>' + ARROW + '</button>' : '') +
      '</div></div></div>';
  }

  function renderResults(host, st) {
    var r = st.result;
    var total = r.total, score = r.score, pct = Math.round(score / total * 100);
    var startHtml = '';
    if (r.startHere && r.startHere.practice) {
      startHtml = '<div class="dx-start panel"><p class="kicker">Perfect score</p><h2>100% — you know the whole syllabus</h2><p class="hm-note">No weak topics to review. Keep the momentum going with exam practice.</p><a class="btn" href="#practice">Open Practice ' + ARROW + '</a></div>';
    } else if (r.startHere && r.startHere.lesson) {
      var L = r.startHere.lesson;
      startHtml = '<div class="dx-start panel"><p class="kicker">Start here</p><h2><a href="#' + L.id + '">Lesson ' + esc(L.num) + ' · ' + esc(L.title) + '</a></h2><p class="hm-note">This is the first lesson, in syllabus order, among your weakest topics.</p><a class="btn small" href="#' + L.id + '">Open lesson ' + ARROW + '</a>' + (L.raw && L.raw.practice ? ' <a class="chip" href="#practice" data-bt-unit="' + L.sec.n + '">Practice questions ' + ARROW + '</a>' : '') + '</div>';
    }
    var weakHtml = r.weakest.map(function (w) {
      var L = w.lesson;
      return '<div class="dx-weak panel"><h3><a href="#' + L.id + '">Lesson ' + esc(L.num) + ' · ' + esc(L.title) + '</a></h3>' +
        '<p class="hm-note">' + w.correct + ' of ' + w.asked + ' right (' + w.pct + '%)</p>' +
        '<div class="hm-row"><a class="chip" href="#' + L.id + '">Open lesson ' + ARROW + '</a>' +
        (L.raw && L.raw.practice ? '<a class="chip" href="#practice" data-bt-unit="' + L.sec.n + '">Practice questions ' + ARROW + '</a>' : '') +
        '</div></div>';
    }).join('');
    host.innerHTML = '<div class="page dx-page">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>Diagnostic test</span><span>Results</span></nav>' +
      '<header class="page-head"><p class="kicker">Diagnostic complete</p>' +
      '<h1>' + score + ' / ' + total + ' (' + pct + '%)</h1>' +
      '<p class="hm-note">' + (pct === 100 ? 'Full marks. The entire syllabus is secure.' :
        pct >= 70 ? 'Strong foundation. Target the weak topics below to close the gaps.' :
        'Gaps across multiple sections. Work through the weak topics in order.') + '</p></header>' +
      startHtml +
      (r.weakest.length ? '<section><h2>Weakest topics</h2><div class="dx-weak-list">' + weakHtml + '</div></section>' : '') +
      '<div class="hm-row"><button type="button" class="btn" data-dx="retake">' + ARROW + ' Retake diagnostic</button>' +
      '<a class="btn ghost" href="#business">All lessons</a><a class="btn ghost" href="#practice">Exam practice</a></div>' +
      '</div>';
  }

  function mount(host) {
    var cleanupFns = [];
    var st = { questions: [], answers: [], index: 0, answered: false, picked: null, result: null, seed: Date.now() };

    function cleanup() {
      cleanupFns.forEach(function (f) { try { f(); } catch (e) {} });
      cleanupFns = [];
    }

    function showIntro() {
      renderIntro(host);
      wireIntro();
    }

    function wireIntro() {
      var start = $('[data-dx="start"]', host);
      var retake = $('[data-dx="retake"]', host);
      if (start) start.addEventListener('click', beginTest);
      if (retake) retake.addEventListener('click', beginTest);
    }

    function beginTest() {
      st.seed = Date.now();
      selectQuestions(st.seed).then(function (qs) {
        st.questions = qs;
        st.answers = new Array(qs.length);
        st.index = 0;
        st.answered = false;
        st.picked = null;
        st.result = null;
        showQuestion(0);
      }).catch(function (err) {
        host.innerHTML = '<div class="page dx-page"><div class="fb no">Could not load questions: ' + esc(err && err.message ? err.message : err) + '</div></div>';
      });
    }

    function showQuestion(idx) {
      st.index = idx;
      st.answered = false;
      st.picked = null;
      var q = st.questions[idx];
      renderQuestion(host, st, q, idx);
      wireQuestion(q, idx);
      /* Keyboard: A-D to pick, Enter/Space to confirm/next */
      function keyHandler(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        var key = e.key.toUpperCase();
        if (!st.answered && key >= 'A' && key <= 'D') {
          var optIdx = key.charCodeAt(0) - 65;
          if (optIdx < q.options.length) pickOption(optIdx);
        } else if (st.answered && (key === 'ENTER' || key === ' ' || key === 'ARROWRIGHT')) {
          e.preventDefault();
          nextQuestion();
        }
      }
      document.addEventListener('keydown', keyHandler);
      cleanupFns.push(function () { document.removeEventListener('keydown', keyHandler); });
    }

    function wireQuestion(q, idx) {
      $$('[data-dx-opt]', host).forEach(function (btn) {
        btn.addEventListener('click', function () { pickOption(+btn.dataset.dxOpt); });
      });
      var nextBtn = $('[data-dx="next"]', host);
      if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    }

    function pickOption(optIdx) {
      if (st.answered) return;
      var q = st.questions[st.index];
      st.answered = true;
      st.picked = optIdx;
      var ok = optIdx === q.answer;
      st.answers[st.index] = optIdx;
      mRecord(q.id, ok);
      if (window.BizMcq) window.BizMcq.record({ correct: ok, source: 'diagnostic', qid: q.id });
      N.get('biz.stats', { c: 0, cr: 0 }); // refresh
      var stats = N.get('biz.stats', { c: 0, cr: 0 });
      stats.c++; if (ok) stats.cr++; N.set('biz.stats', stats);
      if (ok) earnPoints(3, 'Correct diagnostic answer', 'dx:' + q.id);
      /* Re-render to show feedback */
      renderQuestion(host, st, q, st.index);
      wireQuestion(q, st.index);
    }

    function nextQuestion() {
      if (st.index < st.questions.length - 1) {
        showQuestion(st.index + 1);
      } else {
        finishTest();
      }
    }

    function finishTest() {
      st.result = computeResult(st.questions, st.answers);
      saveResult(st.result);
      renderResults(host, st);
      wireResults();
    }

    function wireResults() {
      var retake = $('[data-dx="retake"]', host);
      if (retake) retake.addEventListener('click', beginTest);
    }

    showIntro();
    return cleanup;
  }

  window.BizDiagnostic = { mount: mount };
})();