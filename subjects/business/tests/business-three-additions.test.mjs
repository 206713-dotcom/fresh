/* Business three additions: video-to-questions, Case of the day, mock grade estimate. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const json = p => JSON.parse(read(p));

/* ---------- 1. Video to questions ---------- */
function loadVideoTopicQs() {
  const sandbox = {
    window: { addEventListener() {}, removeEventListener() {} },
    document: { currentScript: { src: 'https://example.test/subjects/business/learn/site/vplayer.js' }, addEventListener() {}, removeEventListener() {}, documentElement: { classList: { add() {}, remove() {}, toggle() {} } } },
    location: { href: 'https://example.test/subjects/business/learn/index.html', hash: '' },
    matchMedia: () => ({ matches: false }),
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    console, fetch: () => Promise.reject(new Error('no fetch in unit test')), Audio: function () {},
    setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    URL, performance: { now: () => 0 }, navigator: {}, CustomEvent: function () {}, history: { replaceState() {} },
  };
  runInNewContext(read('learn/site/vplayer.js'), sandbox, { filename: 'vplayer.js' });
  return sandbox.window.BizVideoTopicQs;
}

const bankCode = q => String(q.chapter || '').split(/\s+/)[0];

test('video topic filter picks three questions on the video’s own topic from the real bank', () => {
  const VQ = loadVideoTopicQs();
  assert.ok(VQ, 'vplayer exposes BizVideoTopicQs');
  const banks = {};
  for (let i = 1; i <= 6; i++) banks[String(i)] = json(`data/mcq-section${i}.json`);
  const videos = [
    ...json('data/videos_manifest.json').videos,
    ...json('data/syllabus_videos.json').videos,
  ];
  assert.equal(videos.length, 86);

  for (const v of videos) {
    const bank = banks[VQ.section(v)];
    const picked = VQ.pick(v, bank, 3);
    assert.equal(picked.length, 3, `${v.video_id} gets 3 questions`);
    const poolIds = new Set(VQ.pool(v, bank).map(q => q.id));
    for (const q of picked) {
      assert.ok(poolIds.has(q.id), `${v.video_id} question ${q.id} is from the video's topic pool`);
      assert.equal(q.options.length, 4);
      assert.ok(q.answer >= 0 && q.answer < 4);
      assert.ok(q.keys[q.answer] && q.options[q.answer], 'answer index matches a real option');
    }
    assert.deepEqual(VQ.pick(v, bank, 3).map(q => q.id), picked.map(q => q.id), `${v.video_id} selection is stable, never random off-topic`);
  }

  const sub = VQ.pick({ video_id: 'VID_U2_0101', chapter_code: '2.1.1', unit_number: 2 }, banks['2'], 3);
  assert.ok(sub.every(q => q.code === '2.1.1'), 'a 2.1.1 video picks exact 2.1.1 questions');
  const chap = VQ.pick({ video_id: 'VID_U2_03', chapter_code: '2.1', unit_number: 2 }, banks['2'], 3);
  assert.ok(chap.every(q => q.code === '2.1' || q.code.startsWith('2.1.')), 'a 2.1 video picks only 2.1 chapter questions');
});

test('video without matching questions yields no pick (button stays hidden, no random fallback)', () => {
  const VQ = loadVideoTopicQs();
  const bank1 = json('data/mcq-section1.json');
  const only12 = bank1.filter(q => bankCode(q) === '1.2');
  const v11 = { video_id: 'TEST_1_1', chapter_code: '1.1', unit_number: 1 };
  assert.equal(VQ.pick(v11, only12, 3).length, 0, 'no 1.1 questions in bank -> empty pick');
  assert.equal(VQ.pick({ video_id: 'X', chapter_code: '9.9', unit_number: 9 }, bank1, 3).length, 0, 'unknown topic -> empty pick');
  assert.equal(VQ.section({ chapter_code: '9.9', unit_number: 9 }), '', 'unknown section never fetches a bank');

  const src = read('learn/site/vplayer.js');
  const prep = src.slice(src.indexOf('function prepareVideoQ()'), src.indexOf('function openVideoQ('));
  assert.match(prep, /if \(items\.length !== 3 \|\| /, 'button only added when exactly 3 matching questions exist');
  assert.match(src, /function showQuiz\(\) \{[\s\S]*prepareVideoQ\(\);/, 'button prepared after the recap renders');
});

/* ---------- 2. Case of the day ---------- */
function loadCaseOfDay() {
  const sandbox = { window: {} };
  runInNewContext(read('learn/site/case-of-day.js'), sandbox, { filename: 'case-of-day.js' });
  return sandbox.window.BizCaseOfDay;
}

test('Case of the day is deterministic per UTC date, order-independent, and one question', () => {
  const COD = loadCaseOfDay();
  const cases = json('data/featured-p1.json').cases;
  const key = COD.dateKey(new Date('2026-12-26T23:59:00Z'));
  assert.equal(key, '2026-12-26');
  assert.equal(COD.dateKey(new Date('2026-12-26T00:01:00Z')), key, 'all UTC times in the day share a key');

  const a = COD.pick(cases, key), b = COD.pick(cases.slice().reverse(), key);
  assert.ok(a && b);
  assert.equal(a.sc.scenario_id, b.sc.scenario_id, 'same case all day regardless of input order');
  assert.equal(a.q.part, b.q.part);
  assert.equal(a.set.questions.length, 1, 'set holds exactly one question');
  assert.equal(a.q.mark_value, 4, 'a 4-mark part is about three minutes');
  const srcQ = a.sc.questions.find(q => q.part === a.q.part);
  assert.equal(JSON.stringify(a.set.questions[0]), JSON.stringify(srcQ), 'question is the untouched bank question');

  const ids = new Set();
  for (let d = 1; d <= 31; d++) ids.add(COD.pick(cases, `2026-03-${String(d).padStart(2, '0')}`).sc.scenario_id);
  assert.ok(ids.size >= 10, 'different dates pick a varied set of cases');
  assert.equal(COD.pick(cases, ''), null);
});

test('Case of the day mount renders one practice card and wires mark-and-reveal lookup', async () => {
  const COD = loadCaseOfDay();
  const cases = json('data/featured-p1.json').cases;
  const calls = { html: 0, wire: 0, cleaned: 0, findResult: null };
  const body = { innerHTML: '' }, meta = { textContent: '' };
  const attrs = {};
  const rootEl = {
    isConnected: true,
    querySelector: s => s === '[data-cod-body]' ? body : (s === '[data-cod-meta]' ? meta : null),
    setAttribute(k, v) { attrs[k] = String(v); },
  };
  const sandbox = {
    window: {
      BizPractice: {
        qid: (sc, q) => sc.scenario_id + ':' + q.part,
        caseHtml: sc => '<div class="wq-case">' + sc.scenario_stem.slice(0, 20) + '</div>',
        questionHtml: (sc, q) => { calls.html++; return '<div class="wq" data-wq="' + sc.scenario_id + ':' + q.part + '"></div>'; },
        wire: (host, find) => { calls.wire++; calls.findResult = find; return () => { calls.cleaned++; }; },
      },
    },
  };
  runInNewContext(read('learn/site/case-of-day.js'), sandbox, { filename: 'case-of-day.js' });
  const stop = sandbox.window.BizCaseOfDay.mount(rootEl, { loadCases: () => Promise.resolve(cases), dateKey: '2026-12-26' });
  await new Promise(r => setTimeout(r, 0));
  assert.equal(calls.html, 1, 'exactly one question card rendered');
  assert.equal(calls.wire, 1);
  assert.ok(attrs['data-cod-case']);
  const found = calls.findResult(attrs['data-cod-case'] + ':' + attrs['data-cod-part']);
  assert.ok(found && found[1] && found[2] === 1, 'wire lookup finds the one question');
  assert.equal(calls.findResult('other-id'), null, 'lookup refuses unrelated questions');
  assert.ok(body.innerHTML.includes('data-wq='), 'question markup inserted');
  stop();
  assert.equal(calls.cleaned, 1, 'cleanup unhooks BizPractice listeners');
});

/* ---------- 3. Mock grade estimate from real boundaries only ---------- */
function loadGradeMod() {
  const sandbox = { window: {} };
  runInNewContext(read('learn/site/grade-boundaries.js'), sandbox, { filename: 'grade-boundaries.js' });
  return sandbox.window;
}

test('shipped grade boundaries config has no invented numbers and yields no grade', () => {
  const w = loadGradeMod();
  assert.equal(w.BizGradeBoundaries.loaded, false);
  assert.deepEqual(Object.keys(w.BizGradeBoundaries.tables), []);
  assert.match(w.BizMockGrade.NO_BOUNDARIES_TEXT, /boundaries are not loaded yet/i);
  assert.equal(w.BizMockGrade.estimate(64, 80, 1), null, 'no grade when boundaries are not loaded');
  assert.equal(w.BizMockGrade.estimate(64, 80, 1, { loaded: false, tables: { paper1: { maxMark: 80, grades: { A: 50 } } } }), null);
});

test('supplied real boundaries map only matching full marks and never pro-rate or invent', () => {
  const w = loadGradeMod();
  const cfg = {
    loaded: true, session: 'Test session', source: 'Official table',
    tables: {
      paper1: { maxMark: 80, grades: { 'A*': 70, A: 60, B: 50, U: 0 } },
      paper2: { maxMark: 80, grades: { A: 65, U: 0 } },
    },
  };
  const est = (m, max, p) => w.BizMockGrade.estimate(m, max, p, cfg);
  assert.equal(est(72, 80, 1).grade, 'A*');
  assert.equal(est(60, 80, 1).grade, 'A');
  assert.equal(est(64, 80, 2).grade, 'U', 'paper 2 uses its own boundary table (below its A threshold)');
  assert.equal(est(66, 80, 2).grade, 'A');
  assert.equal(est(35, 40, 1), null, 'short 40-mark mock never uses an 80-mark table');
  assert.equal(est(10, 20, 1), null, '20-mark mock never uses an 80-mark table');
  assert.equal(est(NaN, 80, 1), null);

  // malformed or partial threshold tables are rejected, never half-used
  assert.equal(w.BizMockGrade.estimate(70, 80, 1, { loaded: true, tables: { paper1: { maxMark: 80, grades: {} } } }), null);
  assert.equal(w.BizMockGrade.estimate(70, 80, 1, { loaded: true, tables: { paper1: { maxMark: 80, grades: { A: 'abc' } } } }), null);
});

test('mock result markup renders boundary grade or the one-line notice and never gradeFor', () => {
  const src = read('learn/site/tools.js');
  const start = src.indexOf('function drawFinished()');
  const end = src.indexOf('function countdownHtml()', start);
  assert.ok(start > -1 && end > start);
  const slice = src.slice(start, end);
  assert.match(slice, /mockEst\(tot, exam\.totalMarks, exam\.paper\)/);
  assert.match(slice, /data-mock-no-boundaries/);
  assert.doesNotMatch(slice, /gradeFor\(/, 'invented percentage bands are gone from mock result');

  const html = read('learn/index.html');
  assert.ok(html.includes('site/grade-boundaries.js?v='));
  assert.ok(html.includes('site/case-of-day.js?v='));
  assert.match(html, /site\/app\.js\?v=inside-11/);
  assert.match(read('sw.js'), /const CACHE_VERSION = 'v99';/);
});
