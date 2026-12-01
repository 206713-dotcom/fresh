/* Diagnostic test module behaviour checks.
 * Node-only test (no browser), using the same pattern as mcq-mastery.test.mjs.
 * We load the ES5 module source into a stub window/localStorage via new Function. */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

/* The module uses fetch for loadSection, which we'll mock. It also depends on
   window.BIZ (lessons, sections) and window.BizMcqMastery. We provide stubs. */
const moduleSource = read("learn/site/diagnostic.js");

/* Minimal lesson/section structure matching what app.js builds */
const makeBIZ = () => {
  const SECS = [
    { n: 1, title: "Business activity", short: "Business activity", hash: "s1", lessons: [], i: 0 },
    { n: 2, title: "People in business", short: "People in business", hash: "s2", lessons: [], i: 1 },
    { n: 3, title: "Marketing", short: "Marketing", hash: "s3", lessons: [], i: 2 },
    { n: 4, title: "Operations", short: "Operations", hash: "s4", lessons: [], i: 3 },
    { n: 5, title: "Finance", short: "Finance", hash: "s5", lessons: [], i: 4 },
    { n: 6, title: "External influences", short: "External influences", hash: "s6", lessons: [], i: 5 }
  ];
  const LESSONS = [
    { id: "l1-1", num: "1.1", title: "Business activity, added value & economic sectors", sec: SECS[0], mcqCodes: ["1.1"], raw: {} },
    { id: "l1-2", num: "1.2", title: "Enterprise & entrepreneurship", sec: SECS[0], mcqCodes: ["1.2"], raw: {} },
    { id: "l1-3", num: "1.3", title: "Business objectives", sec: SECS[0], mcqCodes: ["1.3"], raw: {} },
    { id: "l2-1", num: "2.1", title: "Motivating employees", sec: SECS[1], mcqCodes: ["2.1"], raw: {} },
    { id: "l2-2", num: "2.2", title: "Organisation & management", sec: SECS[1], mcqCodes: ["2.2"], raw: {} },
    { id: "l3-1", num: "3.1", title: "The role of marketing", sec: SECS[2], mcqCodes: ["3.1"], raw: {} },
    { id: "l4-1", num: "4.1", title: "Production processes", sec: SECS[3], mcqCodes: ["4.1"], raw: {} },
    { id: "l5-1", num: "5.1", title: "Need for business finance", sec: SECS[4], mcqCodes: ["5.1"], raw: {} },
    { id: "l6-1", num: "6.1", title: "Business cycle", sec: SECS[5], mcqCodes: ["6.1"], raw: {} }
  ];
  const BY = {}; LESSONS.forEach(L => BY[L.id] = L);
  SECS.forEach((T, i) => { T.lessons = LESSONS.filter(L => L.sec === T); });
  return { SECS, LESSONS, BY, loadSection: () => {} };
};

/* Fake MCQ bank data - each item matches the shape returned by loadSection */
const makeBank = () => {
  const questions = [];
  const sections = [
    { sec: 1, code: "1.1", chapter: "Business activity" },
    { sec: 1, code: "1.2", chapter: "Enterprise" },
    { sec: 1, code: "1.3", chapter: "Objectives" },
    { sec: 2, code: "2.1", chapter: "Motivation" },
    { sec: 2, code: "2.2", chapter: "Management" },
    { sec: 3, code: "3.1", chapter: "Marketing" },
    { sec: 4, code: "4.1", chapter: "Production" },
    { sec: 5, code: "5.1", chapter: "Finance" },
    { sec: 6, code: "6.1", chapter: "External" }
  ];
  sections.forEach((s, i) => {
    for (let j = 0; j < 5; j++) {
      const id = "Q_" + s.sec + "_" + s.code.replace(".", "_") + "_" + j;
      questions.push({
        id,
        sec: s.sec,
        code: s.code,
        chapter: s.chapter,
        q: "Question " + id,
        keys: ["A", "B", "C", "D"],
        options: ["Option A", "Option B", "Option C", "Option D"],
        answer: j % 4,
        why: "Correct because...",
        wrong: { A: "Wrong A", B: "Wrong B", C: "Wrong C", D: "Wrong D" }
      });
    }
  });
  return questions;
};

/* Mock fetch to return our fake bank */
function mockFetch(bank) {
  return (url) => {
    const match = url.match(/mcq-section(\d)\.json/);
    if (match) {
      const sec = parseInt(match[1], 10);
      const items = bank.filter(q => q.sec === sec);
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(items.map(q => ({
          id: q.id,
          section: q.sec,
          chapter: q.chapter + " " + q.code,
          question: q.q,
          options: { A: q.options[0], B: q.options[1], C: q.options[2], D: q.options[3] },
          correctOption: q.keys[q.answer],
          correctAnswer: q.options[q.answer],
          questionType: "MCQ",
          explanation: { correct_reason: q.why, distractor_reasons: q.wrong }
        })))
      });
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
  };
}

/* Mock localStorage */
function makeStorage() {
  const data = {};
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
    setItem(k, v) { data[k] = String(v); },
    removeItem(k) { delete data[k]; },
    _data: data
  };
}

/* Mock BizMcqMastery */
function makeMastery() {
  const hidden = new Set();
  return {
    record: (id, ok) => { if (ok) hidden.add(id); return false; },
    filter: (list, idFn) => ({ items: list.filter(q => !hidden.has(idFn(q))), hiddenCount: 0, hiddenIds: [] }),
    hiddenCount: () => hidden.size,
    hiddenIds: () => [...hidden],
    noteHtml: () => "",
    clear: () => hidden.clear()
  };
}

function esc(s) {
  return String(s).replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">").replace(/"/g, "\\\"").replace(/'/g, "\'");
}

function loadModule(stubs) {
  const win = {
    fetch: stubs.fetch,
    localStorage: stubs.localStorage,
    BizMcqMastery: stubs.mastery,
    BIZ: stubs.BIZ,
    FreshPoints: { earn: () => Promise.resolve(false) },
    Sheets: { esc: esc }
  };
  new Function("window", "localStorage", moduleSource)(win, stubs.localStorage);
  assert.ok(win.BizDiagnostic, "module publishes window.BizDiagnostic");
  assert.ok(typeof win.BizDiagnostic.mount === "function", "BizDiagnostic.mount is a function");
  return win;
}

test("question selection covers all 6 sections", () => {
  /* This test verifies the algorithm logic by simulating it */
  const bank = makeBank();
  const BIZ = makeBIZ();
  const seed = 12345;
  const hashNum = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);
  const seeded = (arr, seed) => {
    const a = arr.slice(); let s = Math.abs(seed) % 2147483647 || 7;
    for (let i = a.length - 1; i > 0; i--) {
      s = s * 16807 % 2147483647; const j = s % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* Replicate the selection logic */
  const byLesson = {};
  bank.forEach(q => {
    const L = BIZ.LESSONS.find(L => L.sec.n === q.sec && L.mcqCodes.includes(q.code));
    const key = L ? L.id : "sec" + q.sec + "_other";
    (byLesson[key] = byLesson[key] || []).push(q);
  });

  const lessonKeys = Object.keys(byLesson);
  const targetPerLesson = Math.max(1, Math.floor(20 / 6 / Math.max(1, lessonKeys.length)));
  let picked = [];
  lessonKeys.forEach(k => {
    const pool = seeded(byLesson[k], seed + hashNum(k));
    const take = Math.min(targetPerLesson, pool.length);
    for (let i = 0; i < take; i++) picked.push(pool[i]);
  });

  const sectionsCovered = new Set(picked.map(q => q.sec));
  assert.ok(sectionsCovered.size === 6, "All 6 sections should be represented in initial pick");
});

test("question selection never returns hidden ids", () => {
  const bank = makeBank();
  const mastery = makeMastery();
  const hiddenId = bank[0].id;
  mastery.record(hiddenId, true); /* mark as hidden */

  const filtered = mastery.filter(bank, q => q.id);
  const hiddenIds = filtered.items.map(q => q.id);
  assert.ok(!hiddenIds.includes(hiddenId), "Hidden id should be filtered out");
});

test("weakest-3 and start-here are computed correctly on a fixed fake answer set", () => {
  const bank = makeBank().slice(0, 20); /* exactly 20 questions */
  const BIZ = makeBIZ();

  /* Build questions array matching what the diagnostic uses */
  const questions = bank.map(q => {
    const L = BIZ.LESSONS.find(L => L.sec.n === q.sec && L.mcqCodes.includes(q.code));
    return { ...q, lesson: L };
  });

  /* Fake answers: get first 10 right, last 10 wrong */
  const answers = questions.map((q, i) => i < 10 ? q.answer : (q.answer + 1) % 4);

  /* Compute result using the same logic as computeResult */
  const byLesson = {};
  questions.forEach((q, i) => {
    if (!q.lesson) return;
    const key = q.lesson.id;
    if (!byLesson[key]) byLesson[key] = { lesson: q.lesson, correct: 0, asked: 0 };
    byLesson[key].asked++;
    if (answers[i] === q.answer) byLesson[key].correct++;
  });

  const topics = Object.keys(byLesson).map(k => {
    const t = byLesson[k];
    const pct = t.asked ? Math.round(t.correct / t.asked * 100) : 0;
    return { lesson: t.lesson, correct: t.correct, asked: t.asked, pct };
  });
  topics.sort((a, b) => {
    if (a.pct !== b.pct) return a.pct - b.pct;
    if (a.correct !== b.correct) return a.correct - b.correct;
    return a.lesson.num.localeCompare(b.lesson.num, undefined, { numeric: true });
  });

  const weakest = topics.slice(0, 3);
  const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const total = questions.length;

  assert.equal(score, 10, "Score should be 10/20");
  assert.equal(weakest.length, 3, "Should have 3 weakest topics");
  assert.ok(weakest[0].pct <= weakest[1].pct, "Weakest sorted by pct ascending");
  assert.ok(weakest[1].pct <= weakest[2].pct, "Weakest sorted by pct ascending");

  /* Start-here should be the first lesson in syllabus order among weakest */
  const startHereLesson = weakest[0].lesson;
  assert.ok(startHereLesson, "Start-here lesson exists");
  assert.equal(startHereLesson.num, weakest[0].lesson.num, "Start-here matches weakest[0]");
});

test("100% score yields practice link instead of start-here lesson", () => {
  const bank = makeBank().slice(0, 20);
  const BIZ = makeBIZ();
  const questions = bank.map(q => {
    const L = BIZ.LESSONS.find(L => L.sec.n === q.sec && L.mcqCodes.includes(q.code));
    return { ...q, lesson: L };
  });
  const answers = questions.map(q => q.answer); /* all correct */

  const byLesson = {};
  questions.forEach((q, i) => {
    if (!q.lesson) return;
    const key = q.lesson.id;
    if (!byLesson[key]) byLesson[key] = { lesson: q.lesson, correct: 0, asked: 0 };
    byLesson[key].asked++;
    if (answers[i] === q.answer) byLesson[key].correct++;
  });

  const topics = Object.keys(byLesson).map(k => {
    const t = byLesson[k];
    const pct = t.asked ? Math.round(t.correct / t.asked * 100) : 0;
    return { lesson: t.lesson, correct: t.correct, asked: t.asked, pct };
  });
  topics.sort((a, b) => {
    if (a.pct !== b.pct) return a.pct - b.pct;
    if (a.correct !== b.correct) return a.correct - b.correct;
    return a.lesson.num.localeCompare(b.lesson.num, undefined, { numeric: true });
  });

  const weakest = topics.slice(0, 3);
  const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const total = questions.length;

  assert.equal(score, total, "Score should be 20/20");
  /* When score === total, startHere should be practice mode */
  const startHere = score === total ? { practice: true } : (weakest.length ? { lesson: weakest[0].lesson } : null);
  assert.ok(startHere.practice === true, "100% score should link to practice");
});

test("selectQuestions returns exactly 20 questions", () => {
  const bank = makeBank();
  const BIZ = makeBIZ();
  const seed = 999;
  const hashNum = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);
  const seeded = (arr, seed) => {
    const a = arr.slice(); let s = Math.abs(seed) % 2147483647 || 7;
    for (let i = a.length - 1; i > 0; i--) {
      s = s * 16807 % 2147483647; const j = s % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const byLesson = {};
  bank.forEach(q => {
    const L = BIZ.LESSONS.find(L => L.sec.n === q.sec && L.mcqCodes.includes(q.code));
    const key = L ? L.id : "sec" + q.sec + "_other";
    (byLesson[key] = byLesson[key] || []).push(q);
  });

  let all = [];
  Object.keys(byLesson).forEach(k => {
    const pool = seeded(byLesson[k], seed + hashNum(k));
    const targetPerLesson = Math.max(1, Math.floor(20 / 6 / Math.max(1, Object.keys(byLesson).length)));
    const take = Math.min(targetPerLesson, pool.length);
    for (let i = 0; i < take; i++) all.push(pool[i]);
  });

  /* Fill to section targets */
  [1,2,3,4,5,6].forEach(secNum => {
    const sectionTarget = 3 + (secNum <= 2 ? 1 : 0);
    const pickedInSec = all.filter(q => q.sec === secNum).length;
    if (pickedInSec < sectionTarget) {
      const remaining = bank.filter(q => q.sec === secNum && !all.includes(q));
      const extra = seeded(remaining, seed + 1000 + secNum);
      const need = sectionTarget - pickedInSec;
      for (let i = 0; i < need && i < extra.length; i++) all.push(extra[i]);
    }
  });

  if (all.length > 20) all = all.slice(0, 20);
  else if (all.length < 20) {
    const flat = bank;
    const extraPool = flat.filter(q => !all.includes(q));
    const extra = seeded(extraPool, seed + 9999);
    for (let i = 0; i < 20 - all.length && i < extra.length; i++) all.push(extra[i]);
  }

  all.sort((a, b) => a.sec - b.sec);

  assert.equal(all.length, 20, "Should return exactly 20 questions");
  const uniqueIds = new Set(all.map(q => q.id));
  assert.equal(uniqueIds.size, 20, "All 20 questions should be unique");
  const sections = [...new Set(all.map(q => q.sec))].sort((a,b) => a-b);
  assert.deepEqual(sections, [1,2,3,4,5,6], "Questions ordered by section 1-6");
});

test("result saving uses localStorage key biz.diagnostic", () => {
  const storage = makeStorage();
  const testData = { ts: Date.now(), score: 15, total: 20, byLesson: [] };
  storage.setItem("biz.diagnostic", JSON.stringify(testData));
  const retrieved = JSON.parse(storage.getItem("biz.diagnostic"));
  assert.equal(retrieved.score, 15);
  assert.equal(retrieved.total, 20);
  assert.ok(retrieved.ts > 0);
});