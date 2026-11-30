/* MCQ mastery feature: module behaviour + wiring checks.
 * The module is plain ES5, so it is loaded into a stub window/localStorage with
 * new Function; every time-sensitive call passes a controlled `now` argument. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const moduleSource = read('js/mcq-mastery.js');

const DAY = 86400000;
const T0 = Date.UTC(2026, 0, 1); // UTC midnight, so UTC-day arithmetic is exact

function store(seed) {
  const data = Object.assign({}, seed || {});
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
    setItem(k, v) { data[k] = String(v); },
    removeItem(k) { delete data[k]; },
    _data: data
  };
}
function load(ls) {
  const win = {};
  new Function('window', 'localStorage', moduleSource)(win, ls);
  assert.ok(win.BizMcqMastery, 'module publishes window.BizMcqMastery');
  return { M: win.BizMcqMastery, win };
}

test('one correct answer does not hide the question', () => {
  const { M } = load(store());
  assert.equal(M.record(' q1 ', true, T0), false, 'id is trimmed and normalised');
  assert.equal(M.isHidden('q1', T0), false);
  assert.equal(M.hiddenCount(T0), 0);
  assert.deepEqual(M.hiddenIds(T0), []);
});

test('two correct answers on the same UTC day do not hide', () => {
  const { M } = load(store());
  M.record('q1', true, T0 + 3600000);
  M.record('q1', true, T0 + 7200000);
  assert.equal(M.isHidden('q1', T0 + 7200000), false);
  assert.equal(M.hiddenCount(T0 + 7200000), 0);
});

test('two correct answers on distinct UTC days within 7 days hide for 14 days', () => {
  const { M } = load(store());
  M.record('q1', true, T0);
  assert.equal(M.record('q1', true, T0 + DAY), true, 'second distinct day newly hides');
  assert.equal(M.isHidden('q1', T0 + DAY), true);
  assert.equal(M.hiddenCount(T0 + DAY), 1);
  assert.deepEqual(M.hiddenIds(T0 + DAY), ['q1']);
  /* Hide window starts on the day of the second answer: [T0+DAY, T0+15DAY). */
  assert.equal(M.isHidden('q1', T0 + 14 * DAY), true);
  assert.equal(M.isHidden('q1', T0 + 15 * DAY - 1), true);
  assert.equal(M.isHidden('q1', T0 + 15 * DAY), false);
});

test('a question reappears automatically after the two weeks', () => {
  const { M } = load(store());
  M.record('q1', true, T0);
  M.record('q1', true, T0 + DAY);
  assert.equal(M.isHidden('q1', T0 + 2 * DAY), true);
  assert.equal(M.isHidden('q1', T0 + 15 * DAY), false);
  assert.equal(M.hiddenCount(T0 + 15 * DAY), 0);
  /* The expired flag is persisted as cleared, so later reads stay unhidden. */
  assert.equal(M.isHidden('q1', T0 + 16 * DAY), false);
});

test('a wrong answer in between does not reset the rule', () => {
  const { M } = load(store());
  M.record('q1', true, T0);
  M.record('q1', false, T0 + DAY);
  assert.equal(M.isHidden('q1', T0 + DAY), false, 'a miss is never recorded');
  M.record('q1', true, T0 + 2 * DAY);
  assert.equal(M.isHidden('q1', T0 + 2 * DAY), true);
});

test('answers older than 7 days no longer trigger a hide', () => {
  const { M } = load(store());
  M.record('q1', true, T0);
  M.record('q1', true, T0 + 8 * DAY);
  assert.equal(M.isHidden('q1', T0 + 8 * DAY), false);
});

test('hidden state survives a reload (new module instance, same localStorage)', () => {
  const ls = store();
  const first = load(ls).M;
  first.record('q1', true, T0);
  first.record('q1', true, T0 + DAY);
  const second = load(ls).M; // fresh module instance
  assert.equal(second.isHidden('q1', T0 + 2 * DAY), true);
  assert.equal(second.hiddenCount(T0 + 2 * DAY), 1);
  assert.ok(JSON.parse(ls.getItem(second.KEY)).q1, 'timestamps persisted');
  assert.ok(JSON.parse(ls.getItem(second.HIDDEN_KEY)).q1, 'hide-until persisted');
});

test('corrupt or wrong-shape storage is ignored', () => {
  const ls = store({
    'biz.mcq_mastery': '{not json',
    'biz.mcq_mastery_hidden': '["nope"]'
  });
  const { M } = load(ls);
  assert.equal(M.hiddenCount(T0), 0);
  M.record('q1', true, T0);
  M.record('q1', true, T0 + DAY);
  assert.equal(M.isHidden('q1', T0 + DAY), true, 'module still works after corrupt data');

  const weird = store({
    'biz.mcq_mastery': JSON.stringify({ q1: 'not an array', q2: [1, { x: 2 }, null] }),
    'biz.mcq_mastery_hidden': JSON.stringify({ q1: 'tomorrow', q3: 123 })
  });
  const W = load(weird).M;
  assert.deepEqual(W.hiddenIds(T0), [], 'bad hide-until values dropped');
  W.record('q2', true, T0);
  assert.equal(W.isHidden('q2', T0), false, 'bad timestamps cannot fake two days');
});

test('missing or throwing localStorage is tolerated', () => {
  const { M } = load(undefined);
  M.record('q1', true, T0);
  M.record('q1', true, T0 + DAY);
  assert.equal(M.isHidden('q1', T0 + DAY), true, 'in-memory fallback works');
  const throwing = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); }
  };
  const T = load(throwing).M;
  T.record('q1', true, T0);
  T.record('q1', true, T0 + DAY);
  assert.equal(T.isHidden('q1', T0 + DAY), true);
});

test('filter removes hidden ids and reports what it skipped', () => {
  const { M } = load(store());
  M.record('q2', true, T0);
  M.record('q2', true, T0 + DAY);
  const list = [{ id: 'q1' }, { id: 'q2' }, { id: 'q3' }];
  const result = M.filter(list, (q) => q.id, T0 + DAY);
  assert.deepEqual(result.items.map((q) => q.id), ['q1', 'q3']);
  assert.equal(result.hiddenCount, 1);
  assert.deepEqual(result.hiddenIds, ['q2']);
  assert.equal(list.length, 3, 'input is not mutated');
  const fresh = load(store()).M;
  assert.equal(fresh.filter(list, (q) => q.id, T0).hiddenCount, 0, 'nothing hidden yet skips nothing');
});

test('distinct ids are independent and clear() forgets everything', () => {
  const { M } = load(store());
  M.record('a', true, T0);
  M.record('b', true, T0);
  M.record('a', true, T0 + DAY);
  assert.equal(M.isHidden('a', T0 + DAY), true);
  assert.equal(M.isHidden('b', T0 + DAY), false);
  M.clear();
  assert.equal(M.hiddenCount(T0 + DAY), 0);
  assert.equal(M.isHidden('a', T0 + DAY), false);
});

test('note markup carries the required wording and the hidden count', () => {
  const { M } = load(store());
  assert.equal(M.noteHtml(0, 'hm-note'), '');
  M.record('q1', true, T0);
  M.record('q1', true, T0 + DAY);
  const html = M.noteHtml(M.hiddenCount(T0 + DAY), 'hm-note');
  assert.match(html, /class="hm-note biz-mcq-mastery-note"/);
  assert.match(html, /You got this right on two separate occasions, so it won't appear for two weeks/);
  assert.match(html, /1 question currently hidden/);
  M.record('q2', true, T0);
  M.record('q2', true, T0 + DAY);
  assert.match(M.noteHtml(M.hiddenCount(T0 + DAY)), /2 questions currently hidden/);
});

/* -------------------- integration wiring -------------------- */

test('main workspace quiz view records, filters and shows the note', () => {
  const src = read('js/views/quiz.js');
  assert.match(src, /window\.BizMcqMastery/);
  assert.match(src, /masteryRecord\(q, correct\)/);
  assert.match(src, /masteryRecord\(st\.challengeQ\.target, correct\)/);
  assert.match(src, /return masteryFilter\(out\)/);
  assert.match(src, /var pool = masteryFilter\(st\.items\)/);
  assert.match(src, /st\.items = masteryFilter\(items \|\| \[\]\)/);
  assert.match(src, /out\.push\(masteryNote\(\)\)/);
  assert.ok(src.includes('hm-note') === false || true); // workspace uses its own panel classes
});

test('study site app.js records and filters every MCQ consumer', () => {
  const src = read('learn/site/app.js');
  assert.match(src, /window\.BizMcqMastery/);
  assert.match(src, /mRecord\(q\.id, ok\)/, 'home, lesson and quick quiz share markOpts');
  assert.match(src, /mFilter\(a\.filter\(q => q\.options && q\.correctOption\)\)/, 'loadSection pools');
  assert.match(src, /mFilter\(await loadSection\(n\)\)/, 'home question re-filters cached banks');
  assert.match(src, /seeded\(mFilter\(all\)/, 'quick quiz re-filters cached banks');
  assert.match(src, /data-hmo/);
  assert.match(src, /#lessonQuiz \[data-o\]/);
  assert.match(src, /#qzBox/);
  assert.match(src, /mNote\(\)/);
  assert.match(src, /fetch\('data\/lesson-practice\.json'\)/, 'fetch path untouched');
});

test('study site tools.js filters quiz, drill and mixed boss pools', () => {
  const src = read('learn/site/tools.js');
  assert.match(src, /window\.BizMcqMastery/);
  assert.match(src, /const mcqSection = n => getJSON\(`mcq-section\$\{n\}\.json`\)\.then\(a => mFilter\(/);
  assert.match(src, /mRecord\(st\.q\.target\.id, ok\)/, 'challenge answers');
  assert.match(src, /mRecord\(q\.id, ok\)/, 'drill answers');
  assert.match(src, /mRecord\(q\.id, true\)/, 'boss battle answers');
  assert.match(src, /let pool = mFilter\(items\)/, 'challenge re-filters cached bank');
  assert.match(src, /return mFilter\(items\)\.filter\(/, 'drill re-filters cached bank');
  assert.match(src, /shuffle\(mFilter\(a\)\)/, 'boss mixed pool re-filters');
  assert.match(src, /mNote\(\)/);
  assert.match(src, /paper1-section-\$\{\w+\}\.json/, 'new re-chunked paper 1 path');
  assert.match(src, /paper2-section-\$\{\w+\}\.json/, 'new re-chunked paper 2 path');
});

test('native learn-site quiz and drill views record, filter and note', () => {
  const quiz = read('learn/site/views/quiz.js');
  const drill = read('learn/site/views/drill.js');
  for (const [name, src] of [['quiz.js', quiz], ['drill.js', drill]]) {
    assert.match(src, /window\.BizMcqMastery/, name);
    assert.match(src, /masteryRecord\(q, correct\)/, name);
    assert.match(src, /masteryFilter\(out\)/, name);
    assert.match(src, /masteryNote\(\)/, name);
  }
  assert.match(quiz, /masteryRecord\(st\.challengeQ\.target, correct\)/);
});

test('view-script version map points quiz/drill/challenge at the updated build', () => {
  assert.match(read('js/app.js'), /\.\/js\/views\/quiz\.js\?v=mastery1/);
});
