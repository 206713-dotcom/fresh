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

test('shipped config loads only the official 0450 June 2026 proxy numbers and labels them as a proxy', () => {
  const w = loadGradeMod(), cfg = w.BizGradeBoundaries, est = w.BizMockGrade.estimate;
  assert.equal(cfg.loaded, true);
  assert.equal(cfg.syllabus, '0264');
  assert.equal(cfg.thresholdSyllabus, '0450');
  assert.equal(cfg.proxy, true);
  assert.equal(cfg.session, 'June 2026');
  assert.equal(cfg.source, 'https://www.cambridgeinternational.org/Images/762814-business-studies-0450-june-2026-grade-threshold-table.pdf');

  const p1 = { A: 47, B: 39, C: 30, D: 25, E: 20, F: 14, G: 8 };
  const p2 = { A: 42, B: 34, C: 27, D: 23, E: 19, F: 15, G: 11 };
  const full = { 'A*': 105, A: 89, B: 73, C: 57, D: 48, E: 39, F: 29, G: 19 };
  assert.equal(cfg.tables.paper1.maxMark, 80);
  assert.deepEqual({ ...cfg.tables.paper1.grades }, p1);
  assert.equal(cfg.tables.paper2.maxMark, 80);
  assert.deepEqual({ ...cfg.tables.paper2.grades }, p2);
  assert.equal(cfg.tables.syllabus.maxMark, 160);
  assert.deepEqual({ ...cfg.tables.syllabus.grades }, full);
  assert.equal('A*' in cfg.tables.paper1.grades, false, 'no component A* in Paper 1 table');
  assert.equal('A*' in cfg.tables.paper2.grades, false, 'no component A* in Paper 2 table');

  const order = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  for (const [paper, grades] of [[1, p1], [2, p2]]) {
    order.forEach((g, i) => {
      assert.equal(est(grades[g], 80, paper).grade, g, `paper ${paper} min for ${g}`);
      if (i < order.length - 1) assert.equal(est(grades[g] - 1, 80, paper).grade, order[i + 1], `paper ${paper} just below ${g}`);
    });
    assert.equal(est(80, 80, paper).grade, 'A', 'top mark on one paper is A, never A*');
    const belowG = est(grades.G - 1, 80, paper);
    assert.equal(belowG.grade, 'U', `paper ${paper} just below G is U`);
    assert.equal(belowG.minMark, null, 'U has no invented threshold number');
    assert.equal(belowG.proxy, true, 'U keeps the proxy label');
    assert.equal(belowG.session, 'June 2026');
    assert.equal(belowG.source, cfg.source);
    assert.equal(est(0, 80, paper).grade, 'U', `paper ${paper} at zero marks is U`);
    assert.equal(est(grades.A, 40, paper), null, 'half-length mock is never pro-rated');
    assert.equal(est(20, 20, paper), null, '20-mark mock never gets a grade');
    assert.equal(est(grades.A, 80, paper).proxy, true);
  }
  assert.equal(est(7, 80, 1).grade, 'U', 'Paper 1 at 7/80 is U');
  assert.equal(est(10, 80, 2).grade, 'U', 'Paper 2 at 10/80 is U');
  assert.equal(est(7, 20, 1), null, 'a short 20-mark mock still shows no grade');
  assert.equal(w.BizMockGrade.estimateSyllabus(105).grade, 'A*', 'A* only for a two-paper total out of 160');
  assert.equal(w.BizMockGrade.estimateSyllabus(104).grade, 'A');
  assert.equal(w.BizMockGrade.estimateSyllabus(18).grade, 'U', 'two-paper total below G is U');
  assert.equal(est(105, 160, 'syllabus').grade, 'A*');
  assert.equal(est(105, 160, 1), null, 'a 160-mark total is not graded from a single-paper table');
  assert.match(w.BizMockGrade.PROXY_TEXT, /0450 June 2026 proxy\. 0264 grade thresholds do not exist yet, the first 0264 exams are in 2027\./);
});

test('custom boundary configs still map only matching marks and never award single-paper A*', () => {
  const w = loadGradeMod();
  assert.equal(w.BizMockGrade.estimate(64, 80, 1, { loaded: false, tables: { paper1: { maxMark: 80, grades: { A: 50 } } } }), null);
  const cfg = {
    loaded: true, session: 'Test session', source: 'Official table',
    tables: {
      paper1: { maxMark: 80, grades: { 'A*': 70, A: 60, B: 50, U: 0 } },
      paper2: { maxMark: 80, grades: { A: 65, U: 0 } },
    },
  };
  const est = (m, max, p) => w.BizMockGrade.estimate(m, max, p, cfg);
  assert.equal(est(72, 80, 1).grade, 'A', 'A* is stripped from a single-paper lookup even if a custom config has it');
  assert.equal(est(60, 80, 1).grade, 'A');
  assert.equal(est(64, 80, 2).grade, 'U', 'paper 2 uses its own boundary table (below its A threshold)');
  assert.equal(est(66, 80, 2).grade, 'A');
  assert.equal(est(35, 40, 1), null, 'short 40-mark mock never uses an 80-mark table');
  assert.equal(est(10, 20, 1), null, '20-mark mock never uses an 80-mark table');
  assert.equal(est(NaN, 80, 1), null);

  // malformed or partial threshold tables are rejected, never half-used
  assert.equal(w.BizMockGrade.estimate(70, 80, 1, { loaded: true, tables: { paper1: { maxMark: 80, grades: {} } } }), null);
  assert.equal(w.BizMockGrade.estimate(70, 80, 1, { loaded: true, tables: { paper1: { maxMark: 80, grades: { A: 'abc' } } } }), null);

  const noZeroRow = { loaded: true, session: 'Test', source: 'Table', tables: { paper1: { maxMark: 80, grades: { A: 50, G: 10 } } } };
  const u = w.BizMockGrade.estimate(7, 80, 1, noZeroRow);
  assert.equal(u.grade, 'U', 'below the lowest threshold of any loaded table is U');
  assert.equal(u.minMark, null, 'U does not invent a threshold number');
  assert.equal(u.session, 'Test');
  assert.equal(u.source, 'Table');
  assert.equal(w.BizMockGrade.estimate(7, 20, 1, noZeroRow), null, 'short mocks still have no grade');
});

test('mock result markup renders boundary grade or the no-grade notice with proxy label and source link, never gradeFor', () => {
  const src = read('learn/site/tools.js');
  const start = src.indexOf('function drawFinished()');
  const end = src.indexOf('function countdownHtml()', start);
  assert.ok(start > -1 && end > start);
  const slice = src.slice(start, end);
  assert.match(slice, /mockEst\(tot, exam\.totalMarks, exam\.paper\)/);
  assert.match(slice, /data-mock-no-boundaries/);
  assert.match(slice, /mockProxyNoteHtml\(eg\)/, 'a proxy grade renders the proxy note and source link');
  assert.match(slice, /data-mock-grade="\$\{esc\(eg\.grade\)\}"[^>]*>\$\{esc\(eg\.grade\)\}/, 'U is shown in place of the letters');
  assert.doesNotMatch(slice, /BELOW_G_TEXT|Below grade G/, 'the old below-G note is gone');
  assert.doesNotMatch(slice, />Official boundaries</, 'proxy is never labelled Official boundaries');
  assert.match(src, /href="\$\{esc\(eg\.source\)\}" target="_blank" rel="noopener noreferrer"/, 'source link points at the table URL');
  assert.doesNotMatch(slice, /gradeFor\(/, 'invented percentage bands are gone from mock result');

  const html = read('learn/index.html');
  assert.ok(html.includes('site/grade-boundaries.js?v='));
  assert.ok(html.includes('site/case-of-day.js?v='));
  assert.match(html, /site\/app\.js\?v=inside-11/);
  const sw = read('sw.js');
  const cacheVersion = /const CACHE_VERSION = '([^']+)';/.exec(sw)?.[1];
  assert.ok(cacheVersion, 'sw.js declares CACHE_VERSION');
  assert.match(sw, /const ASSETS_CACHE = PREFIX \+ CACHE_VERSION \+ '-assets';/);
  assert.match(sw, /const DATA_CACHE = PREFIX \+ CACHE_VERSION \+ '-data';/);
});
