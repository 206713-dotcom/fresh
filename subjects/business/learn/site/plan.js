/* EcBiz Business: "Your next 20 minutes" (#plan), lazy-loaded by site/app.js.
   Reads ONLY what is already stored on this device (record, progress, mistakes,
   flashcards, checklist and the MCQ ledger) plus the lesson/syllabus model app.js
   already booted into window.BIZ. No fetch calls, no localStorage writes, no new
   tracking keys. Session position and deep-link setup live in page memory only. */
(function () {
  'use strict';
  if (window.BizPlan) return;

  var VERSION = 'biz-1';
  var LOW_HIT = 0.75;          /* below 75% correct = a low hit rate */
  var TARGET_MINS = 20;
  var SETUP_MS = 15000;
  var esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  var isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  var num = (v, d) => { var n = Number(v); return isFinite(n) ? n : (d == null ? 0 : d); };
  var clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  var uniq = a => Array.from(new Set(a));

  function readRaw(ls, key) { try { return ls.getItem(key); } catch (e) { return null; } }
  function readJSON(ls, key, fallback) {
    var raw = readRaw(ls, key);
    if (raw === null || raw === undefined) return fallback;
    try { var v = JSON.parse(raw); return v === undefined ? fallback : v; } catch (e) { return fallback; }
  }
  function readEC(ls, key, fallback) { return readJSON(ls, 'ecbiz_' + key, fallback); }

  function twoPart(code) {
    var m = /^\s*(\d+)\.(\d+)\b/.exec(String(code == null ? '' : code));
    return m ? m[1] + '.' + m[2] : '';
  }
  function secFromAny(v, unit) {
    var m = /_U(\d)_/i.exec(String(v == null ? '' : v)) || /\b(?:unit|section)\s*([1-6])\b/i.exec(String(unit == null ? '' : unit)) || /^\s*([1-6])(?:\D|$)/.exec(String(unit == null ? '' : unit)) || /_U(\d)_/i.exec(String(unit == null ? '' : unit));
    return m && num(m[1]) >= 1 && num(m[1]) <= 6 ? m[1] : '';
  }
  function writtenMax(id) {
    var s = String(id || ''), sid = s.split(':')[0], part = (s.split(':')[1] || (/^.*-([abcd])$/i.exec(s) || [])[1] || '').toLowerCase();
    if (/^P2/i.test(sid)) return /\(b\)/i.test(s) || part === 'b' ? 12 : 8;
    return { a: 2, b: 4, c: 6, d: 8 }[part] || 0;
  }

  /* Build syllabus topics from the already-loaded lesson data (BIZ.LESSONS).
     Topics are the two-part Cambridge topic codes (e.g. 3.3 Marketing mix),
     taken in canonical syllabus order. */
  function buildTopics(BIZ) {
    var lessons = (BIZ && Array.isArray(BIZ.LESSONS) ? BIZ.LESSONS : []) || [];
    var byId = (BIZ && BIZ.BY) || {};
    var map = Object.create(null), topics = [];
    function ensure(code, title, sec, secTitle) {
      if (!code) return null;
      if (!map[code]) { map[code] = { code: code, title: title || code, sec: String(sec || code[0]), secTitle: secTitle || '', lessons: [], pointIds: [] }; topics.push(map[code]); }
      else if (!map[code].title && title) map[code].title = title;
      return map[code];
    }
    lessons.forEach(L => {
      (L.syl || []).forEach(p => { if (p && p.topicCode) ensure(p.topicCode, p.topicTitle, p.sectionCode || (L.sec && L.sec.n), L.sec && L.sec.title); });
    });
    topics.sort((a, b) => {
      var pa = a.code.split('.').map(Number), pb = b.code.split('.').map(Number);
      return pa[0] - pb[0] || pa[1] - pb[1];
    });
    map = Object.create(null);
    topics.forEach((t, i) => { t.index = i; map[t.code] = t; });

    var pointTopic = Object.create(null), lessonCodes = new Map(), lessonPrimary = new Map();
    lessons.forEach(L => {
      var codes = uniq((L.syl || []).map(p => p.topicCode).filter(c => map[c]).concat((L.codes || []).map(twoPart).filter(c => map[c])));
      lessonCodes.set(L, codes);
      var prim = codes.indexOf(L.num) > -1 ? L.num : (codes[0] || twoPart(L.codes && L.codes[0]) || '');
      lessonPrimary.set(L, prim);
      codes.forEach(c => {
        var t = map[c];
        if (t.lessons.indexOf(L) < 0) t.lessons.push(L);
        (L.syl || []).forEach(p => {
          if (p.topicCode === c) { if (t.pointIds.indexOf(p.id) < 0) t.pointIds.push(p.id); pointTopic[p.id] = c; }
        });
      });
      (L.cards || []).forEach(g => {
        if (!g || g.id == null) return;
        var cid = 'g' + g.id, rc = twoPart(g.syllabusRef || '');
        var tc = (rc && map[rc]) ? rc : prim;
        if (map[tc]) {
          if (!map[tc].cardIds) map[tc].cardIds = [];
          if (map[tc].cardIds.indexOf(cid) < 0) map[tc].cardIds.push(cid);
        }
      });
    });
    topics.forEach(t => {
      t.cardIds = t.cardIds || [];
      t.bestLesson = t.lessons.filter(L => L.num === t.code)[0] || t.lessons[0] || lessons[0] || null;
      t.sylIdSet = new Set(t.pointIds);
    });
    var BY = byId;
    function lessonForRef(ref) {
      if (!ref) return null;
      var s = String(ref);
      if (BY[s]) return BY[s];
      for (var i = 0; i < lessons.length; i++) if (lessons[i].num === s || (lessons[i].raw && String(lessons[i].raw.id) === s)) return lessons[i];
      return null;
    }
    return { list: topics, map: map, pointTopic: pointTopic, lessonForRef: lessonForRef, primaryTopic: L => (L && lessonPrimary.get(L)) || '', lessonCodes: lessonCodes };
  }

  function defaultDeps(over) {
    var o = over || {};
    var ls = o.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
    var BIZ = o.BIZ || (typeof window !== 'undefined' ? window.BIZ : null);
    var now = typeof o.now === 'number' ? o.now : Date.now();
    return { ls: ls, BIZ: BIZ, now: now };
  }

  /* Score every syllabus topic from stored evidence. Returns { topics, totals, hasProgress, ... }. */
  function scoreTopics(over) {
    var d = defaultDeps(over), ls = d.ls, now = d.now;
    var model = buildTopics(d.BIZ || {});
    var topics = model.list;
    var emptyTotals = { attempts: 0, right: 0, dueCards: 0, doneLessons: 0 };

    topics.forEach(t => {
      t.stats = {
        attempts: 0, right: 0, hitRate: null, misses: 0, mistakeQids: 0,
        hardRatings: 0, modRatings: 0, easyRatings: 0, rated: 0, sylTicked: 0,
        doneLessons: 0, totalLessons: t.lessons.length,
        studiedCards: 0, dueCards: 0, learningCards: 0, masteredCards: 0, weakCards: 0,
        intCount: 0, intHard: 0, lastOpened: false, hasInteractive: false,
        opened: false, band: 2, priority: 0, label: t.title, chapterHits: Object.create(null)
      };
    });
    if (!ls || !topics.length) return { model: model, topics: topics, totals: emptyTotals, hasProgress: false, sec: {} };

    var get = (k, fb) => readJSON(ls, k, fb), ec = (k, fb) => readEC(ls, k, fb);
    var doneArr = get('biz.done', []), doneSet = new Set(Array.isArray(doneArr) ? doneArr.map(String) : []);
    var sylArr = get('biz.syl', []), sylSet = new Set(Array.isArray(sylArr) ? sylArr.map(String) : []);
    var stats = get('biz.stats', null) || {}, mcqCompleted = Math.max(0, num(ec('mcq_completed', 0))), mcqCorrect = Math.max(0, num(ec('mcq_correct', 0)));
    var cardsMap = get('biz.cards', {}), writtenMap = get('biz.written', {}), histArr = get('biz.history', []);
    var diag = get('biz.diagnostic', null), mastery = get('biz.mcq_mastery', {});
    var wrongRaw = ec('mcq_wrong', {}), reviewMap = ec('mcq_review', {}), bossWrong = ec('boss_wrong_questions', {});
    var qq = ec('quickquiz_state', null), ratingsMap = ec('subpoint_ratings_v2', {}), intProg = ec('interactive_lessons_progress_v1', {});
    var activeInt = readJSON(ls, 'ecbiz_interactive_lessons_active_v1', readRaw(ls, 'ecbiz_interactive_lessons_active_v1'));
    var lastLesson = String(get('biz.last', '') || ''), videoProg = ec('video_progress', {});

    var secCtx = {};
    ['1', '2', '3', '4', '5', '6'].forEach(s => { secCtx[s] = { wrongOnly: 0, writtenCount: 0, writtenEarned: 0, writtenMax: 0, writtenPct: null, unmappedMistakes: 0, masteryRight: 0 }; });

    var allQqIds = Object.create(null), seenQq = Object.create(null);
    var dueTotal = 0, studiedTotal = 0, masteredTotal = 0;
    /* Count flashcard status from biz.cards for every known card id. */
    (function () {
      var R = isObj(cardsMap) ? cardsMap : {};
      topics.forEach(t => {
        t.cardIds.forEach(cid => {
          var r = R[cid];
          if (!isObj(r)) return;
          var st = t.stats;
          st.studiedCards++;
          var days = num(r.days, 0), rat = String(r.rating || '');
          var mastered = (rat === 'Good' || rat === 'Easy') && days >= 4;
          if (mastered) { st.masteredCards++; masteredTotal++; } else st.learningCards++;
          if (r.due != null && isFinite(Number(r.due)) && Number(r.due) <= now) { st.dueCards++; dueTotal++; }
          if (rat === 'Again' || rat === 'Hard') st.weakCards++;
          studiedTotal++;
        });
      });
    })();

    /* Written marks stay section-level: scenario ids don't carry a topic code. */
    /* 1. Diagnostic result: per-lesson asked/correct already stored. */
    if (diag && Array.isArray(diag.byLesson)) {
      diag.byLesson.forEach(row => {
        if (!isObj(row)) return;
        var L = model.lessonForRef(row.lessonId), asked = Math.max(0, Math.floor(num(row.asked, 0))), right = clamp(Math.floor(num(row.correct, 0)), 0, asked);
        if (!L || !asked) return;
        var t = model.map[model.primaryTopic(L)];
        if (t) { t.stats.attempts += asked; t.stats.right += right; }
      });
    }
    /* 2. In-progress MCQ drill answers: exact per-question right/wrong with chapter. */
    if (qq && Array.isArray(qq.answersHistory)) {
      qq.answersHistory.forEach(h => {
        if (!isObj(h) || typeof h.isCorrect !== 'boolean') return;
        var q = isObj(h.item) ? h.item : {}, qid = q.id != null ? String(q.id) : (h.id != null ? String(h.id) : '');
        if (qid && seenQq[qid]) return;
        if (qid) { seenQq[qid] = 1; allQqIds[qid] = 1; }
        var ch = String(q.chapter || h.chapter || ''), code = twoPart(ch), t = code && model.map[code];
        if (!t) return;
        t.stats.attempts++; if (h.isCorrect) t.stats.right++;
        else if (ch) t.stats.chapterHits[ch] = num(t.stats.chapterHits[ch]) + 1;
      });
    }
    /* 3. Unresolved mistakes: Review list merged with Boss mistakes by question id
          (the same boss miss writes both, so take max missCount, never sum both). */
    var mergedMiss = Object.create(null);
    function mergeMissMap(map) {
      if (!isObj(map)) return;
      Object.keys(map).forEach(k => {
        var e = map[k]; if (!isObj(e)) return;
        var id = String(e.id != null && e.id !== '' ? e.id : k);
        var mc = clamp(Math.floor(num(e.missCount, 1)), 1, 200);
        if (!mergedMiss[id]) mergedMiss[id] = { id: id, missCount: mc, chapter: e.chapter ? String(e.chapter) : '', unit: e.unit };
        else {
          mergedMiss[id].missCount = Math.max(mergedMiss[id].missCount, mc);
          if (!mergedMiss[id].chapter && e.chapter) mergedMiss[id].chapter = String(e.chapter);
          if (mergedMiss[id].unit == null && e.unit != null) mergedMiss[id].unit = e.unit;
        }
      });
    }
    mergeMissMap(reviewMap); mergeMissMap(bossWrong);
    var reviewTotal = isObj(reviewMap) ? Object.keys(reviewMap).length : 0;
    Object.keys(mergedMiss).forEach(id => {
      if (allQqIds[id]) return;
      var e = mergedMiss[id], code = twoPart(e.chapter), t = code && model.map[code];
      if (t) {
        t.stats.attempts += e.missCount; t.stats.misses += e.missCount; t.stats.mistakeQids++;
        if (e.chapter) t.stats.chapterHits[e.chapter] = num(t.stats.chapterHits[e.chapter]) + e.missCount;
      } else {
        var s = secFromAny(e.id, e.unit);
        if (s) secCtx[s].unmappedMistakes += e.missCount;
      }
    });
    /* 4. Wrong Only ledger (mcq_wrong): question ids carry section (_U3_), not topic. */
    var wrongOnlyTotal = 0;
    var wrongMap = {};
    if (Array.isArray(wrongRaw)) wrongRaw.forEach(x => { if (typeof x === 'string') { wrongMap[x] = {}; } });
    else if (isObj(wrongRaw)) wrongMap = wrongRaw;
    Object.keys(wrongMap).forEach(qid => {
      wrongOnlyTotal++;
      var s = secFromAny(qid, wrongMap[qid] && wrongMap[qid].unit);
      if (s) secCtx[s].wrongOnly++;
    });
    /* 5. Written scores by section (from biz.history, or latest biz.written, plus workspace submissions). */
    var wSeen = Object.create(null);
    function addWritten(id, total, max, extraKey) {
      max = max > 0 ? max : writtenMax(id);
      var k = String(id) + '|' + num(total) + '|' + max + '|' + String(extraKey || '');
      if (wSeen[k]) return; wSeen[k] = 1;
      var s = secFromAny(id, '') || secFromAny('', extraKey);
      if (!s || !(max > 0)) return;
      secCtx[s].writtenCount++; secCtx[s].writtenEarned += num(total); secCtx[s].writtenMax += max;
    }
    var wMap = isObj(writtenMap) ? writtenMap : {}, hList = Array.isArray(histArr) ? histArr : [];
    hList.forEach(h => { if (isObj(h)) addWritten(h.id, h.total, num(h.marks), h.at || h.timestamp); });
    Object.keys(wMap).forEach(id => { var v = wMap[id]; if (isObj(v) && v.score != null) addWritten(id, v.score, writtenMax(id), v.at); });
    var subs = ec('submissions', []);
    if (Array.isArray(subs)) subs.forEach(s => {
      if (!isObj(s)) return; var r = isObj(s.result) ? s.result : s;
      addWritten(s.questionId || s.id || '', r.totalScore != null ? r.totalScore : s.totalScore, num(r.maxMarks != null ? r.maxMarks : (s.marks || s.maxMarks)), s.unit || s.timestamp);
    });
    ['1', '2', '3', '4', '5', '6'].forEach(s => {
      var c = secCtx[s];
      c.writtenPct = c.writtenMax > 0 ? Math.round(c.writtenEarned / c.writtenMax * 100) : null;
    });
    /* Section-level correct MCQ mastery timestamps (no chapter stored). */
    if (isObj(mastery)) Object.keys(mastery).forEach(qid => {
      var s = secFromAny(qid, ''), arr = mastery[qid];
      if (s && Array.isArray(arr)) secCtx[s].masteryRight += arr.length;
    });
    /* 6. Checklist ratings (hard / moderate / easy) per syllabus point. */
    var ratedTotal = 0, sylTickedTotal = sylSet.size;
    if (isObj(ratingsMap)) Object.keys(ratingsMap).forEach(pid => {
      var v = ratingsMap[pid], r = String(isObj(v) ? v.rating : v).toLowerCase();
      var code = model.pointTopic[pid] || twoPart(String(pid).split('-pt')[0]), t = code && model.map[code];
      if (!t || ['hard', 'moderate', 'easy'].indexOf(r) < 0) return;
      ratedTotal++; t.stats.rated++;
      if (r === 'hard') t.stats.hardRatings++; else if (r === 'moderate') t.stats.modRatings++; else t.stats.easyRatings++;
    });
    /* 7. Interactive-lesson progress and last-opened lesson -> evidence a topic was opened. */
    var lessonTouched = Object.create(null);
    if (isObj(intProg)) Object.keys(intProg).forEach(k => {
      var L = model.lessonForRef(k), v = intProg[k];
      if (!L || !isObj(v)) return;
      lessonTouched[L.id] = true;
      var t = model.map[model.primaryTopic(L)];
      if (t) { t.stats.intCount++; if (String(v.rating).toLowerCase() === 'hard') t.stats.intHard++; }
    });
    var intTotal = Object.keys(intProg || {}).filter(k => isObj(intProg[k])).length;
    var intActiveL = model.lessonForRef(activeInt);
    topics.forEach(t => {
      var st = t.stats;
      st.doneLessons = t.lessons.filter(L => doneSet.has(L.id)).length;
      st.lastOpened = t.lessons.some(L => L.id === lastLesson || L.num === lastLesson || (activeInt && (L.num === activeInt || L.id === activeInt)));
      st.hasInteractive = t.lessons.some(L => !!lessonTouched[L.id]) || !!(intActiveL && t.lessons.indexOf(intActiveL) > -1);
      st.sylTicked = t.pointIds.filter(id => sylSet.has(id)).length;
      st.opened = st.doneLessons > 0 || st.lastOpened || st.hasInteractive || st.attempts > 0 || st.rated > 0 || st.studiedCards > 0 || st.sylTicked > 0;
      st.hitRate = st.attempts > 0 ? st.right / st.attempts : null;
      st.mistakeChapter = dominantChapter(st.chapterHits);

      var secW = secCtx[t.sec].wrongOnly + secCtx[t.sec].unmappedMistakes * 0.5, secWrittenPct = secCtx[t.sec].writtenPct;
      var secWeak = Math.min(20, secW * 2.5 + (secWrittenPct != null && secWrittenPct < 60 ? (60 - secWrittenPct) * 0.35 : 0));
      if (st.attempts > 0 && st.hitRate < LOW_HIT) {
        st.band = 3;
        st.bandName = 'low-hit-rate';
        st.priority = 300 + (1 - st.hitRate) * 60 + Math.min(st.misses, 20) * 1.5 + Math.min(st.attempts, 30) * 0.2;
      } else if (!st.opened) {
        st.band = 2;
        st.bandName = 'never-touched';
        st.priority = 200 + secWeak;
      } else {
        st.band = 1;
        st.bandName = st.hitRate != null && st.hitRate >= 0.8 && !st.hardRatings && !st.weakCards ? 'strong' : 'touched';
        st.priority = clamp((1 - (st.hitRate == null ? 0.85 : st.hitRate)) * 60 + Math.min(st.dueCards, 15) * 1.5 + st.modRatings * 2 + st.hardRatings * 3 + st.intHard * 2 - Math.min(st.easyRatings, 10) * 1.5, 0, 180);
      }
      if (st.mistakeChapter) st.label = st.mistakeChapter;
    });

    /* Video progress is section-level only: it proves study happened, not a topic. */
    var videoCount = isObj(videoProg) ? Object.keys(videoProg).filter(k => videoProg[k] && num(videoProg[k].watched_sec) > 0).length : 0;
    var doneTotal = doneSet.size;
    var hasProgress = doneTotal > 0 || sylTickedTotal > 0 || mcqCompleted > 0 || num(stats.c) > 0 || wrongOnlyTotal > 0 || reviewTotal > 0 ||
      studiedTotal > 0 || ratedTotal > 0 || hList.length > 0 || Object.keys(wMap).length > 0 || intTotal > 0 || videoCount > 0 ||
      !!(diag && Array.isArray(diag.byLesson) && diag.byLesson.some(r => r && num(r.asked) > 0));

    var ranked = topics.slice().sort((a, b) => {
      if (b.stats.priority !== a.stats.priority) return b.stats.priority - a.stats.priority;
      var wa = a.stats.attempts - a.stats.right, wb = b.stats.attempts - b.stats.right;
      if (wb !== wa) return wb - wa;
      return a.index - b.index;
    });

    return {
      model: model, topics: ranked, allTopics: topics, hasProgress: hasProgress,
      sec: secCtx,
      totals: {
        attempts: topics.reduce((s, t) => s + t.stats.attempts, 0),
        right: topics.reduce((s, t) => s + t.stats.right, 0),
        dueCards: dueTotal, studiedCards: studiedTotal, masteredCards: masteredTotal,
        doneLessons: doneTotal, sylTicked: sylTickedTotal, mcqCompleted: mcqCompleted, mcqCorrect: mcqCorrect,
        wrongOnly: wrongOnlyTotal, review: reviewTotal, rated: ratedTotal
      }
    };
  }

  /* Most frequent specific subtopic chapter name, when mistakes cluster on one. */
  function dominantChapter(hits) {
    var best = '', bestN = 0, total = 0;
    Object.keys(hits || {}).forEach(k => { var n = num(hits[k]); total += n; if (n > bestN) { bestN = n; best = k; } });
    if (!best || bestN / Math.max(1, total) < 0.5) return '';
    var code = twoPart(best);
    if (!code) return '';
    var name = best.replace(/^\s*\d+(?:\.\d+)+\s*/, '').trim();
    if (!name || best.split(' ')[0].split('.').length < 3) return '';
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  var MCQ_OPTS = [{ n: 5, m: 6 }, { n: 3, m: 4 }, { n: 10, m: 11 }];
  var PR_OPTS = [{ n: 1, m: 6 }, { n: 2, m: 10 }];
  var FC_OPTS = [{ n: 15, m: 6 }, { n: 10, m: 4 }, { n: 14, m: 5 }, { n: 18, m: 7 }, { n: 20, m: 8 }];
  var KIND_LABEL = { mcq: 'MCQ set', practice: 'Exam practice', flashcards: 'Flashcards', lesson: 'Lesson' };
  var LINK_LABEL = { mcq: 'Open MCQ set', practice: 'Open Practice', flashcards: 'Open flashcards', lesson: 'Open lesson' };

  var NOT_STORED = [
    'Per-topic MCQ attempt totals: the MCQ ledger (ecbiz_mcq_completed, ecbiz_mcq_correct, ecbiz_mcq_by_source) and biz.stats only keep site-wide or per-surface totals, and biz.mcq_mastery stores only correct-answer timestamps by question id. Past quiz totals are not split by topic.',
    'Topic names on Wrong Only entries: ecbiz_mcq_wrong keys are question ids such as P1_U3_MCQ_042. They give a syllabus section (Section 3) but no chapter, so Wrong Only counts adjust section context only — never an invented per-topic hit rate.',
    'A full list of every lesson ever opened: only completed lessons (biz.done), the single most recent lesson (biz.last), the active interactive lesson and interactive-lesson ratings are saved. A lesson opened and closed without marking done leaves no record.',
    'Which topic a watched video belongs to: ecbiz_video_progress is keyed by video id (e.g. VID_U3_...), which gives a unit, not a topic code, without loading the video catalogue.',
    'Time spent per topic or whether a drill set was finished: no minutes-per-topic counter exists. Your place in this 20-minute session is kept in memory only and is not written to localStorage.'
  ];

  function makeMcq(t, opts) {
    opts = opts || {};
    var n = opts.n || 5, st = t.stats, mins = opts.m || (MCQ_OPTS.find(o => o.n === n) || {}).m || 6;
    var topicBit = 'Section ' + t.sec + ' ' + st.label;
    var summary, title, reason;
    if (st.attempts > 0) {
      title = t.title + ': do ' + n + ' more MCQs';
      summary = topicBit + ": you're " + st.right + ' of ' + st.attempts + ', do ' + n + ' more (' + mins + ' min)';
      var extra = st.mistakeQids ? st.mistakeQids + ' question' + (st.mistakeQids === 1 ? '' : 's') + ' still in your mistakes/review lists. ' : '';
      reason = summary + ' — ' + extra + 'Picked from your stored ' + (st.mistakeQids ? 'mistakes and answers' : 'answers') + ' at ' + Math.round(st.hitRate * 100) + '% right.';
    } else {
      title = n + ' MCQs on ' + t.title;
      summary = topicBit + ': ' + n + ' quick questions (' + mins + ' min)';
      reason = st.rated ? 'You rated ' + st.rated + ' syllabus point' + (st.rated === 1 ? '' : 's') + ' here — check yourself with ' + n + ' questions (' + mins + ' min).' : 'A short MCQ check on Section ' + t.sec + ' to see where this topic stands (' + mins + ' min).';
    }
    return { type: 'mcq', kindLabel: KIND_LABEL.mcq, topicCode: t.code, section: t.sec, title: title, summary: summary, reason: reason, mins: mins, count: n, href: '#tool/drill/' + t.sec, linkLabel: LINK_LABEL.mcq };
  }
  function makePractice(t, n, secCtx) {
    n = n || 1;
    var mins = (PR_OPTS.find(o => o.n === n) || {}).m || 6, c = secCtx[t.sec] || {};
    var written = c.writtenPct != null && c.writtenCount > 0 ? ' Marked answers in Section ' + t.sec + ' average ' + c.writtenPct + '%.' : '';
    return {
      type: 'practice', kindLabel: KIND_LABEL.practice, topicCode: t.code, section: t.sec,
      title: (n === 1 ? 'One Paper 1 question' : 'Two Paper 1 questions') + ' · Section ' + t.sec + ' (' + t.title + ')',
      summary: 'Section ' + t.sec + ' ' + t.title + ': ' + n + ' written question' + (n === 1 ? '' : 's') + ' (' + mins + ' min)',
      reason: (c.writtenCount ? 'Write and mark ' + n + ' more on Section ' + t.sec + '.' : 'Put ' + t.title + ' into exam sentences — write and mark ' + n + ' Paper 1 question' + (n === 1 ? '' : 's') + ' on Section ' + t.sec + '.') + written + ' (' + mins + ' min)',
      mins: mins, count: n, href: '#practice', linkLabel: LINK_LABEL.practice
    };
  }
  function makeFlashcards(t, count, dueTotal) {
    var mins = (FC_OPTS.find(o => o.n === count) || {}).m || 6;
    if (dueTotal > 0) {
      return {
        type: 'flashcards', kindLabel: KIND_LABEL.flashcards, topicCode: t.code, section: t.sec, deck: 'due', deckLabel: 'Due today',
        title: 'Flashcard pass on your due cards',
        summary: dueTotal + ' card' + (dueTotal === 1 ? '' : 's') + ' due across your decks — review about ' + count + ' (' + mins + ' min)',
        reason: 'Spaced review works best on time: ' + dueTotal + ' card' + (dueTotal === 1 ? ' is' : 's are') + ' due right now (' + t.stats.dueCards + ' on ' + t.title + '). Rate what comes up on Due today (' + mins + ' min).',
        mins: mins, count: count, href: '#flashcards', linkLabel: LINK_LABEL.flashcards
      };
    }
    return {
      type: 'flashcards', kindLabel: KIND_LABEL.flashcards, topicCode: t.code, section: t.sec, deck: 's' + t.sec, deckLabel: 'Section ' + t.sec,
      title: 'Key terms pass · Section ' + t.sec,
      summary: t.title + ': ' + count + ' key terms (' + mins + ' min)',
      reason: 'No flashcards are due right now, so run ' + count + ' terms from Section ' + t.sec + (t.stats.studiedCards ? ' (' + t.stats.studiedCards + ' already studied on this topic)' : '') + ' (' + mins + ' min).',
      mins: mins, count: count, href: '#flashcards', linkLabel: LINK_LABEL.flashcards
    };
  }
  function makeLesson(t, mins) {
    mins = mins || 8;
    var L = t.bestLesson;
    if (!L || t.stats.opened) return null;   /* lessons are only for topics never opened */
    return {
      type: 'lesson', kindLabel: KIND_LABEL.lesson, topicCode: t.code, section: t.sec, lessonId: L.id,
      title: L.num === t.code ? 'Read Lesson ' + L.num + ': ' + L.title : 'Read Lesson ' + L.num + ' for ' + t.code + ' ' + t.title,
      summary: 'Section ' + t.sec + ' ' + t.title + ': read lesson ' + L.num + ' (' + mins + ' min)',
      reason: t.code + ' ' + t.title + ' has never been opened — no completed lessons, answers or card ratings recorded. Read it first (' + mins + ' min).',
      mins: mins, count: 1, href: '#' + L.id, linkLabel: LINK_LABEL.lesson
    };
  }

  function buildActions(top3, totals, secCtx) {
    var used = {}, chosen = [];
    top3.forEach((t, i) => {
      var cands;
      if (t.stats.attempts > 0 || t.stats.mistakes) {
        if (i === 0) cands = ['mcq', 'flashcards', 'practice'];
        else if (i === 1) cands = totals.dueCards > 0 ? ['flashcards', 'practice', 'mcq'] : ['practice', 'flashcards', 'mcq'];
        else cands = totals.dueCards > 0 ? ['flashcards', 'practice', 'mcq'] : ['practice', 'mcq', 'flashcards'];
      } else if (!t.stats.opened) {
        cands = i === 0 ? ['lesson', 'mcq', 'flashcards'] : ['mcq', 'lesson', 'flashcards'];
      } else {
        cands = i === 0 ? ['mcq', 'practice', 'flashcards'] : i === 1 ? (totals.dueCards > 0 ? ['flashcards', 'practice', 'mcq'] : ['practice', 'mcq', 'flashcards']) : (totals.dueCards > 0 ? ['flashcards', 'mcq', 'practice'] : ['mcq', 'practice', 'flashcards']);
      }
      if (i === 0 && t.stats.band === 3 && t.stats.attempts > 0) cands = ['mcq', 'flashcards', 'practice'];
      cands = cands.filter(c => c !== 'lesson' || !t.stats.opened);   /* hard rule */
      var type = cands.find(c => !used[c]) || cands[0];
      used[type] = (used[type] || 0) + 1;
      chosen.push({ t: t, type: type });
    });

    function renderWith(optsList) {
      return chosen.map((c, i) => {
        var o = optsList[i];
        if (c.type === 'mcq') return makeMcq(c.t, o);
        if (c.type === 'practice') return makePractice(c.t, o.n, secCtx);
        if (c.type === 'flashcards') return makeFlashcards(c.t, o.n, totals.dueCards);
        return makeLesson(c.t, 8) || makeMcq(c.t, MCQ_OPTS[0]);
      });
    }
    var optionSets = chosen.map(c => {
      if (c.type === 'mcq') return MCQ_OPTS.map(o => ({ n: o.n, m: o.m }));
      if (c.type === 'practice') return PR_OPTS.map(o => ({ n: o.n, m: o.m }));
      if (c.type === 'flashcards') return FC_OPTS.map(o => ({ n: o.n, m: o.m }));
      return [{ n: 1, m: 8 }];
    });
    var best = null, bestCost = Infinity;
    (optionSets[0] || [{}]).forEach(o0 => (optionSets[1] || [{}]).forEach(o1 => (optionSets[2] || [{}]).forEach(o2 => {
      var opts = [o0, o1, o2], acts = renderWith(opts), total = acts.reduce((s, a) => s + a.mins, 0);
      var devBase = (o0.n !== (chosen[0].type === 'mcq' ? 5 : chosen[0].type === 'flashcards' ? 15 : 1) ? 0.15 : 0);
      var cost = Math.abs(total - TARGET_MINS) * 10 + devBase + (total > 22 || total < 18 ? 50 : 0);
      if (cost < bestCost) { bestCost = cost; best = { acts: acts, total: total }; }
    })));
    return { actions: best.acts, totalMins: best.total };
  }

  function buildPlan(over) {
    var sc = scoreTopics(over);
    if (!sc.hasProgress) {
      var t0 = (sc.allTopics && sc.allTopics[0]) || sc.topics[0];
      var L0 = t0 && t0.bestLesson;
      var actions = [
        {
          type: 'lesson', kindLabel: KIND_LABEL.lesson, topicCode: t0 ? t0.code : '1.1', section: t0 ? t0.sec : '1', lessonId: L0 && L0.id,
          title: L0 ? 'Read Lesson ' + L0.num + ': ' + L0.title : 'Read your first Business lesson',
          summary: 'Start with lesson 1.1 and read the core ideas (' + 8 + ' min)',
          reason: 'Nothing is saved on this device yet — reading the first lesson gives your next plan a real starting point (8 min).',
          mins: 8, count: 1, href: L0 ? '#' + L0.id : '#business', linkLabel: LINK_LABEL.lesson
        },
        {
          type: 'mcq', kindLabel: KIND_LABEL.mcq, topicCode: t0 ? t0.code : '1.1', section: t0 ? t0.sec : '1',
          title: 'Try 5 multiple-choice questions on Section ' + (t0 ? t0.sec : '1'),
          summary: 'Section ' + (t0 ? t0.sec : '1') + ': 5 quick questions to check what stuck (' + 6 + ' min)',
          reason: 'Five answers start your MCQ record and show us what you know — misses go straight to review (6 min).',
          mins: 6, count: 5, href: '#tool/drill/' + (t0 ? t0.sec : '1'), linkLabel: LINK_LABEL.mcq
        },
        {
          type: 'flashcards', kindLabel: KIND_LABEL.flashcards, topicCode: t0 ? t0.code : '1.1', section: t0 ? t0.sec : '1', deck: 's' + (t0 ? t0.sec : '1'), deckLabel: 'Section ' + (t0 ? t0.sec : '1'),
          title: 'Flip 15 key terms from Section ' + (t0 ? t0.sec : '1'),
          summary: 'Section ' + (t0 ? t0.sec : '1') + ' key terms: 15 cards to rate (' + 6 + ' min)',
          reason: 'Rate 15 cards honestly and they enter your spaced-review schedule — next time this page can see due cards (6 min).',
          mins: 6, count: 15, href: '#flashcards', linkLabel: LINK_LABEL.flashcards
        }
      ];
      return {
        starter: true, totalMins: 20, actions: actions, topics: sc.topics || [],
        totals: sc.totals, sec: sc.sec || {}, notStored: NOT_STORED, version: VERSION
      };
    }
    var top3 = sc.topics.slice(0, 3);
    var built = buildActions(top3, sc.totals, sc.sec);
    return {
      starter: false, totalMins: built.totalMins, actions: built.actions, topTopics: top3, topics: sc.topics,
      totals: sc.totals, sec: sc.sec, notStored: NOT_STORED, version: VERSION
    };
  }

  /* ================= DOM view & in-memory session ================= */
  var session = { started: false, current: 0, done: [false, false, false], launched: [false, false, false], plan: null };
  var pendingSetup = null, setupTimer = 0, barEl = null, styleInjected = false;

  function ensureStyles(doc) {
    if (styleInjected || !doc || !doc.head || doc.getElementById('biz-plan-css')) return;
    var st = doc.createElement('style');
    st.id = 'biz-plan-css';
    st.textContent = [
      '.plan-page { max-width: 980px; }',
      '.plan-head { padding: 22px 24px; margin-bottom: 14px; }',
      '.plan-head h1 { font: 600 32px/1.15 var(--display, system-ui, sans-serif); margin: 0 0 8px; color: var(--ink); }',
      '.plan-head p { margin: 0; max-width: 62ch; color: var(--ink-2, var(--ink)); line-height: 1.45; }',
      '.plan-head p.kicker { font-size: 12px; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 8px; }',
      '.plan-summary { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; padding: 16px 18px; margin: 0 0 14px; }',
      '.plan-big { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; } .plan-big b { font: 600 28px/1.1 var(--display, system-ui, sans-serif); color: var(--ink); }',
      '.plan-facts { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 13.5px; color: var(--ink-2, var(--ink)); }',
      '.plan-banner { padding: 14px 18px; margin: 0 0 14px; border-left: 4px solid var(--ch0, #2c7049); background: color-mix(in srgb, var(--ch0, #2c7049) 9%, var(--card, #fff)); }',
      '.plan-banner p { color: var(--ink); }',
      '.plan-cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 18px; margin: 0 0 16px; position: sticky; top: calc(var(--bar, 60px) + 8px); z-index: 20; }',
      '.plan-cta-info { display: grid; gap: 3px; min-width: 0; flex: 1 1 220px; } .plan-cta-info b { font-size: 16px; } .plan-cta-info small { color: var(--ink-2, #444); }',
      '.plan-cta-btns { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }',
      '.plan-list { display: grid; gap: 12px; }',
      '.plan-card { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 14px; padding: 18px; border-left: 4px solid var(--hue, var(--ch0, #2c7049)); }',
      '.plan-card.is-done { opacity: .78; }',
      '.plan-num { grid-row: span 2; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; color: #fff; background: var(--hue, var(--ch0, #2c7049)); }',
      '.plan-card.is-done .plan-num { background: #5c7a68; }',
      '.plan-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 12.5px; color: var(--ink-2, #445); margin-bottom: 4px; }',
      '.plan-pill { display: inline-block; padding: 2px 9px; border-radius: 999px; background: color-mix(in srgb, var(--hue, #2c7049) 12%, transparent); font-weight: 600; color: var(--ink); }',
      '.plan-card h2 { font: 600 19px/1.25 var(--display, system-ui, sans-serif); margin: 0 0 6px; color: var(--ink); }',
      '.plan-card .plan-why { color: var(--ink-2, var(--ink)); font-size: 15px; line-height: 1.45; }',
      '.plan-act-row { grid-column: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 6px; }',
      '.plan-link { display: inline-flex; align-items: center; min-height: 40px; text-decoration: none; font-weight: 500; }',
      '.plan-mark { min-height: 36px; font-size: 13px; }',
      '.plan-done-note { padding: 16px 18px; margin-bottom: 14px; }',
      '.plan-notes { margin-top: 22px; padding: 14px 18px; } .plan-notes summary { cursor: pointer; font-weight: 600; }',
      '.plan-notes h3 { margin: 14px 0 6px; font-size: 16px; } .plan-notes p, .plan-notes li { font-size: 14.5px; line-height: 1.5; color: var(--ink-2, var(--ink)); }',
      '.plan-notes ul { margin: 6px 0 0; padding-left: 20px; display: grid; gap: 6px; }',
      '.plan-bar { position: fixed; left: 50%; transform: translateX(-50%); bottom: calc(var(--bnav-h, 0px) + 12px + env(safe-area-inset-bottom, 0px)); z-index: 80; width: max-content; max-width: calc(100vw - 24px); box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 10px 12px; border-radius: 14px; background: var(--card, #fff); color: var(--ink, #10251a); border: 1px solid var(--line, rgba(0,0,0,.14)); box-shadow: 0 8px 28px rgba(10,30,20,.2); font: 500 14px/1.3 var(--display, system-ui, sans-serif); }',
      '.plan-bar button, .plan-bar a { font: 500 14px/1.2 var(--display, system-ui, sans-serif); min-height: 38px; display: inline-flex; align-items: center; padding: 0 12px; border-radius: 999px; text-decoration: none; }',
      '.plan-bar-next { border: 0; background: var(--fresh, #2c7049); color: #fff !important; cursor: pointer; }',
      '.plan-bar-plan { border: 1px solid var(--line, rgba(0,0,0,.15)); color: var(--ink) !important; }',
      '.plan-bar-x { border: 0; background: transparent; padding: 0 8px !important; font-size: 20px !important; color: var(--ink-2, #555) !important; cursor: pointer; }',
      '@media (max-width: 620px) { .plan-head { padding: 18px; } .plan-head h1 { font-size: 26px; } .plan-cta { position: static; } .plan-card { padding: 14px; } .plan-card h2 { font-size: 17.5px; } .plan-cta .btn { width: 100%; } }'
    ].join('\n');
    doc.head.appendChild(st);
    styleInjected = true;
  }

  function nextUndone() { var k = session.done.indexOf(false); return k === -1 ? 3 : k; }
  function primaryLabel(plan) {
    if (!session.started) return 'Start your 20 minutes';
    var k = nextUndone();
    if (k >= 3) return 'Build a fresh 20-minute plan';
    if (session.launched[k]) return 'Continue with step ' + (k + 1);
    return 'Start step ' + (k + 1);
  }

  function renderInto(view) {
    var doc = (typeof document !== 'undefined' ? document : null);
    ensureStyles(doc);
    var plan = (!session.plan || !session.started) ? buildPlan() : session.plan;
    if (!session.plan || !session.started) session.plan = plan;
    var total = session.plan.actions.reduce((s, a) => s + a.mins, 0);
    session.plan.totalMins = total;
    var t = session.plan.totals || {}, kUndone = nextUndone(), allDone = kUndone >= 3;
    var p = [];
    p.push('<div class="page plan-page" style="--hue:var(--ch0)">');
    p.push('<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span><a href="#record">Your record</a></span><span>Your next 20 minutes</span></nav>');
    p.push('<header class="plan-head panel"><p class="kicker">Revision plan · about 20 minutes</p><h1>Your next 20 minutes</h1><p>Three ordered things to do next, built only from the progress already saved on this device. Pick one session, follow the steps in order.</p></header>');
    if (session.plan.starter) {
      p.push('<div class="plan-banner panel" data-plan-starter><p><b>Starter plan — nothing saved on this device yet.</b><br>Do these three first steps and this page will have real results to read next time.</p></div>');
    }
    p.push('<div class="plan-summary panel" aria-label="Plan summary"><div class="plan-big"><b data-plan-total>' + session.plan.totalMins + ' min</b><span>estimated total · about 20 minutes</span></div><div class="plan-facts">');
    if (session.plan.starter) p.push('<span>Fresh profile · starter steps</span>');
    else p.push('<span>From your saved results</span>');
    if (t.mcqCompleted) p.push('<span>' + t.mcqCorrect + ' of ' + t.mcqCompleted + ' MCQs right</span>');
    if (t.dueCards) p.push('<span>' + t.dueCards + ' cards due</span>');
    if (t.doneLessons) p.push('<span>' + t.doneLessons + ' lessons marked done</span>');
    if (t.wrongOnly) p.push('<span>' + t.wrongOnly + ' in Wrong Only</span>');
    p.push('</div></div>');
    p.push('<div class="plan-cta panel"><div class="plan-cta-info"><b>' + (allDone ? 'All three steps marked done — nice work.' : session.plan.actions[kUndone].title) + '</b><small>' + (allDone ? 'Build another plan from what you have saved now.' : 'Step ' + (kUndone + 1) + ' of 3 · ' + session.plan.actions[kUndone].mins + ' min · ' + session.plan.actions[kUndone].kindLabel) + '</small></div><div class="plan-cta-btns">');
    p.push('<button type="button" class="btn plan-primary" data-plan-primary>' + esc(primaryLabel(session.plan)) + '</button>');
    p.push('<button type="button" class="chip" data-plan-rebuild title="Re-read stored results and rebuild these three actions">Refresh results</button>');
    p.push('</div></div>');
    if (allDone && session.started) p.push('<div class="plan-done-note panel" role="status"><b>Session complete.</b> <p>Your new answers are already saved on this device. Refresh results or build a fresh plan to use them.</p></div>');

    p.push('<div class="plan-list" role="list" aria-label="Your three actions">');
    session.plan.actions.forEach((a, i) => {
      var isDone = !!session.done[i], isCur = session.started && !isDone && i === kUndone;
      var state = isDone ? 'Done' : isCur ? 'Up next' : session.launched[i] ? 'Started' : (i === 0 && !session.started ? 'First' : 'Step ' + (i + 1));
      p.push('<article class="plan-card panel' + (isDone ? ' is-done' : '') + '" data-plan-card="' + i + '" style="--hue:var(--ch' + Math.min(5, num(a.section, 1) - 1) + ')" role="listitem">');
      p.push('<span class="plan-num" aria-hidden="true">' + (isDone ? '✓' : (i + 1)) + '</span>');
      p.push('<div><div class="plan-tags"><span class="plan-pill">' + esc(state) + '</span><span>' + esc(a.kindLabel) + '</span><span>·</span><span><b>' + a.mins + ' min</b></span></div>');
      p.push('<h2>' + esc(a.title) + '</h2><p class="plan-why">' + esc(a.reason || a.summary) + '</p></div>');
      p.push('<div class="plan-act-row"><a class="chip plan-link" href="' + esc(a.href) + '" data-plan-act="' + i + '">' + esc(a.linkLabel || 'Open activity') + ' →</a><button type="button" class="chip plan-mark" data-plan-done="' + i + '">' + (isDone ? 'Mark not done' : 'Mark done') + '</button></div>');
      p.push('</article>');
    });
    p.push('</div>');
    p.push('<details class="plan-notes panel"><summary>How this plan is built — and what isn’t stored</summary>');
    p.push('<h3>How topics are scored</h3><p>Every two-part syllabus topic (like 3.3 Marketing mix) is scored only from numbers already saved in this browser: question attempts and right answers you can tie to a topic (diagnostic results, the current drill set’s answers, and missed questions in Review and Boss mistakes). A topic with attempts and a hit rate under 75% outranks a topic never touched, which outranks one already strong. Due flashcards, checklist Hard/Moderate ratings and completed lessons add evidence.</p>');
    p.push('<h3>What is read (nothing is written)</h3><p>Lessons done and last opened (biz.done, biz.last), ticked syllabus points (biz.syl), written answers and history (biz.written, biz.history, ecbiz_submissions), diagnostic results (biz.diagnostic), mistakes and Wrong Only (ecbiz_mcq_review, ecbiz_boss_wrong_questions, ecbiz_mcq_wrong), flashcards (biz.cards), checklist ratings (ecbiz_subpoint_ratings_v2), interactive lesson progress and the MCQ ledger (ecbiz_mcq_completed, ecbiz_mcq_correct, ecbiz_mcq_by_source, biz.mcq_mastery).</p>');
    p.push('<h3>What is not stored on this device (so never invented)</h3><ul>');
    NOT_STORED.forEach(s => p.push('<li>' + esc(s) + '</li>'));
    p.push('</ul></details></div>');
    view.innerHTML = p.join('');
    return session.plan;
  }

  /* Deep-link preparation through the site's own UI controls (never storage writes). */
  function fireChange(el) {
    if (!el) return;
    if (typeof el.dispatchEvent === 'function') {
      try {
        var C = (typeof window !== 'undefined' && window.Event) || (typeof Event === 'function' ? Event : null);
        var ev = typeof C === 'function' ? new C('change', { bubbles: true }) : { type: 'change', bubbles: true };
        if (!ev) ev = { type: 'change', bubbles: true };
        if (!ev.type) ev.type = 'change';
        el.dispatchEvent(ev);
        return;
      } catch (e) { }
    }
    for (var at = el; at; at = at.parentNode) {
      if (at.listeners && Array.isArray(at.listeners.change)) at.listeners.change.slice().forEach(fn => fn({ type: 'change', target: el, bubbles: true }));
    }
  }
  function pickChapterOption(sel, code) {
    var opts = Array.prototype.slice.call(sel.options || sel.querySelectorAll('option') || []);
    var exact = null, sub = null;
    opts.forEach(o => {
      var v = o.value == null ? '' : String(o.value); if (!v || v === 'all') return;
      var tok = v.split(' ')[0];
      if (tok === code && !exact) exact = v;
      else if (tok.indexOf(code + '.') === 0 && !sub) sub = v;
    });
    return exact || sub || null;
  }
  function applySetupOnce(setup, doc) {
    var a = setup.action;
    if (a.type === 'mcq') {
      var sel = doc.querySelector('.bt-dr [data-bt-ch]') || doc.querySelector('[data-bt-ch]');
      var selOpts = sel && (sel.options || sel.querySelectorAll('option'));
      if (!sel || !selOpts || selOpts.length < 2) return false;   /* bank still loading */
      var ch = pickChapterOption(sel, a.topicCode);
      if (ch) { sel.value = ch; fireChange(sel); }
      /* Changing the chapter redraws the drill panel, so find the size button afresh. */
      var sizeBtn = doc.querySelector('.bt-dr [data-bt="size"][data-v="' + (a.count || 5) + '"]') || doc.querySelector('[data-bt="size"][data-v="' + (a.count || 5) + '"]');
      if (sizeBtn && typeof sizeBtn.click === 'function') sizeBtn.click();
      return true;
    }
    if (a.type === 'flashcards') {
      var fs = doc.querySelector('.fcx select[data-deck]') || doc.querySelector('select[data-deck]');
      if (!fs) return false;
      var want = a.deck || 'due';
      var has = Array.prototype.some.call(fs.options || fs.querySelectorAll('option') || [], o => o.value === want);
      if (!has) want = 'all';
      fs.value = want; fireChange(fs);
      return true;
    }
    if (a.type === 'practice') {
      var btn = doc.querySelector('#prUnit button[data-v="' + a.section + '"]');
      if (!btn) return false;
      if (!btn.classList.contains('is-on')) btn.click();
      return true;
    }
    return true;   /* lesson: opening the lesson hash is the whole setup */
  }
  function scheduleSetup(setup) {
    if (setupTimer) { clearInterval(setupTimer); setupTimer = 0; }
    pendingSetup = setup || null;
    if (!pendingSetup) return;
    var doc = document, tries = 0;
    function tick() {
      if (!pendingSetup || Date.now() > pendingSetup.deadline || ++tries > 80) {
        clearInterval(setupTimer); setupTimer = 0; pendingSetup = null; return;
      }
      var a = pendingSetup.action, h = location.hash.slice(1), okHash = false;
      if (a.type === 'mcq') okHash = h === a.href.slice(1) || h.indexOf('tool/drill') === 0;
      else if (a.type === 'practice') okHash = h.indexOf('practice') === 0;
      else if (a.type === 'flashcards') okHash = h.indexOf('flashcards') === 0;
      else okHash = true;
      if (!okHash) return;   /* hash change / route mount may still be in flight */
      try {
        if (applySetupOnce(pendingSetup, doc)) { clearInterval(setupTimer); setupTimer = 0; pendingSetup = null; }
      } catch (e) { }
    }
    tick();
    if (pendingSetup) setupTimer = setInterval(tick, 120);
  }

  function removeBar() { if (barEl && barEl.parentNode) barEl.parentNode.removeChild(barEl); barEl = null; }
  function renderBar(doc) {
    if (!doc || !session.started || session.barHidden || location.hash === '#plan' || nextUndone() >= 3) { removeBar(); return; }
    ensureStyles(doc);
    var i = session.current < 0 || session.current > 2 ? 0 : session.current;
    var a = session.plan.actions[i];
    if (!a) { removeBar(); return; }
    if (!barEl || !barEl.isConnected) {
      barEl = doc.createElement('div');
      (doc.body || doc.documentElement).appendChild(barEl);
    }
    barEl.className = 'plan-bar';
    barEl.setAttribute('role', 'region');
    barEl.setAttribute('aria-label', '20-minute plan session');
    barEl.innerHTML = '<span class="plan-bar-txt">Step ' + (i + 1) + ' of 3 · ' + a.mins + ' min</span><a href="#plan" class="plan-bar-plan">Plan</a><button type="button" class="plan-bar-next" data-plan-bar-next>' + (i < 2 ? 'Done · Next step →' : 'Finish session ✓') + '</button><button type="button" class="plan-bar-x" data-plan-bar-close aria-label="Hide session bar">×</button>';
  }

  function launchAction(i, plan) {
    if (plan) session.plan = plan;
    if (!session.plan || !session.plan.actions[i]) return;
    session.started = true; session.barHidden = false;
    session.current = i; session.launched[i] = true;
    var a = session.plan.actions[i];
    scheduleSetup({ action: a, deadline: Date.now() + SETUP_MS });
    removeBar();
    var target = a.href;
    if (location.hash !== target) location.hash = target;
    renderBar(document);
  }

  function mount(view, opts) {
    if (!view) return null;
    ensureStyles(document);
    var plan = renderInto(view);
    /* A fresh visit to #plan with no running session starts session state clean. */
    if (!session.started) { session.done = [false, false, false]; session.launched = [false, false, false]; session.current = 0; }

    function onClick(e) {
      var prim = e.target.closest('[data-plan-primary]');
      if (prim) {
        e.preventDefault();
        if (!session.started) {
          var fresh = renderInto(view);
          launchAction(0, fresh);
          return;
        }
        var k = nextUndone();
        if (k >= 3) {
          session.plan = buildPlan(); session.started = false; session.done = [false, false, false]; session.launched = [false, false, false]; session.current = 0;
          renderInto(view); removeBar(); return;
        }
        launchAction(k);
        return;
      }
      var reb = e.target.closest('[data-plan-rebuild]');
      if (reb) {
        e.preventDefault();
        session.plan = buildPlan(); session.done = [false, false, false]; session.launched = [false, false, false]; session.current = 0; session.started = false;
        renderInto(view); removeBar(); return;
      }
      var link = e.target.closest('[data-plan-act]');
      if (link) {
        e.preventDefault();
        var idx = num(link.getAttribute('data-plan-act'), 0);
        session.plan = session.plan || plan;
        launchAction(idx);
        return;
      }
      var dm = e.target.closest('[data-plan-done]');
      if (dm) {
        e.preventDefault();
        var di = num(dm.getAttribute('data-plan-done'), 0);
        session.done[di] = !session.done[di];
        renderInto(view);
      }
    }
    view.addEventListener('click', onClick);

    /* Module-level session bar clicks (only wired once globally below). */
    return function cleanup() {
      view.removeEventListener('click', onClick);
      if (location.hash.slice(1) === 'plan') removeBar();
    };
  }

  /* Global listeners live once on window so a running session survives route changes
     without ever being written to storage. */
  if (typeof window.addEventListener === 'function' && !window.__bizPlanListeners) {
    window.__bizPlanListeners = true;
    window.addEventListener('hashchange', function () {
      try {
        if (location.hash === '#plan' || location.hash === '') { if (location.hash === '#plan') { removeBar(); } return; }
        renderBar(document);
      } catch (e) { }
    });
    window.addEventListener('click', function (e) {
      try {
        var t = e.target && e.target.closest && e.target.closest('[data-plan-bar-next],[data-plan-bar-close]');
        if (!t) return;
        if (t.hasAttribute('data-plan-bar-close')) { session.barHidden = true; removeBar(); return; }
        var i = session.current < 0 || session.current > 2 ? 0 : session.current;
        session.done[i] = true;
        if (i < 2) { session.current = i + 1; launchAction(i + 1); }
        else { session.current = 3; removeBar(); location.hash = '#plan'; }
      } catch (e2) { }
    });
  }

  window.BizPlan = {
    VERSION: VERSION,
    LOW_HIT: LOW_HIT,
    mount: mount,
    buildPlan: buildPlan,
    scoreTopics: scoreTopics,
    NOT_STORED: NOT_STORED,
    /* test helpers — read-only or in-memory state, never storage writes */
    _state: function () { return { session: session, hasSetup: !!pendingSetup }; },
    _resetSession: function () { session = { started: false, current: 0, done: [false, false, false], launched: [false, false, false], plan: null }; pendingSetup = null; if (setupTimer) { clearInterval(setupTimer); setupTimer = 0; } removeBar(); }
  };
})();
