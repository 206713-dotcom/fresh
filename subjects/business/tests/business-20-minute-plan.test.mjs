import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { newSandbox } from './fixtures/tools-dom.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const read = rel => readFileSync(path.join(ROOT, rel), 'utf8');

/* Build the same BIZ lesson/topic model app.js exposes on window.BIZ. */
function makeBIZ() {
  const lessonsData = JSON.parse(read('data/lessons.json'));
  const syl = JSON.parse(read('data/syllabus-static.json'));
  const glossary = JSON.parse(read('data/glossary.json'));
  const LESSONS = [], BY = {}, SECS = [];
  Object.values(lessonsData).forEach((s, i) => {
    const T = { i, n: s.code, title: s.title, lessons: [] };
    SECS.push(T);
    s.lessons.forEach(l => {
      const codes2 = l.syllabusCodes.filter(c => c.split('.').length === 2);
      const sub3 = l.syllabusCodes.filter(c => c.split('.').length === 3);
      const L = {
        id: 'l' + l.id.replace('.', '-'), num: l.id, raw: l, sec: T, title: l.title,
        codes: l.syllabusCodes,
        syl: syl.filter(p => codes2.includes(p.topicCode) || sub3.includes(p.subtopicCode)),
      };
      L.cards = glossary.filter(g => codes2.includes(String(g.syllabusRef || '').slice(0, 3)));
      T.lessons.push(L); LESSONS.push(L); BY[L.id] = L;
    });
  });
  return { LESSONS, BY, SECS };
}

function loadPlan(seed = {}, deps = {}) {
  const sb = newSandbox(seed);
  let fetches = 0, writes = 0;
  const rawSet = sb.localStorage.setItem.bind(sb.localStorage);
  const rawRemove = sb.localStorage.removeItem.bind(sb.localStorage);
  sb.localStorage.setItem = () => { writes++; throw new Error('plan must not write localStorage'); };
  sb.localStorage.removeItem = () => { writes++; throw new Error('plan must not remove localStorage'); };
  sb.window.fetch = () => { fetches++; return Promise.reject(new Error('plan must not fetch')); };
  sb.sandbox.fetch = sb.window.fetch;
  sb.window.BIZ = deps.BIZ || makeBIZ();
  sb.run(path.join(ROOT, 'learn/site/plan.js'));
  assert.ok(sb.window.BizPlan, 'BizPlan registers on window');
  return {
    sb, api: sb.window.BizPlan, BIZ: sb.window.BIZ,
    stats: () => ({ fetches, writes }),
    setItemRaw: (k, v) => rawSet(k, typeof v === 'string' ? v : JSON.stringify(v)),
  };
}

function assertValidLinks(plan, BIZ) {
  assert.equal(plan.actions.length, 3, 'always three actions');
  plan.actions.forEach(a => {
    assert.ok(Number.isFinite(a.mins) && a.mins > 0, 'action has a positive minute estimate');
    assert.ok(typeof a.reason === 'string' && a.reason.length > 20, 'action has a reason');
    assert.ok(typeof a.title === 'string' && a.title.length > 0, 'action has a title');
    if (a.type === 'lesson') {
      assert.ok(BIZ.BY[a.href.slice(1)], `lesson deep link ${a.href} points at a real lesson`);
    } else if (a.type === 'mcq') {
      assert.match(a.href, /^#tool\/drill\/[1-6]$/);
    } else if (a.type === 'practice') {
      assert.equal(a.href, '#practice');
    } else if (a.type === 'flashcards') {
      assert.equal(a.href, '#flashcards');
    } else {
      assert.fail(`unexpected action type ${a.type}`);
    }
  });
  const total = plan.actions.reduce((s, a) => s + a.mins, 0);
  assert.equal(plan.totalMins, total, 'totalMins matches sum of action times');
}

test('fresh profile with nothing stored gets a 20-minute starter plan and reads/writes nothing extra', () => {
  const { api, BIZ, sb, stats } = loadPlan();
  const before = JSON.stringify([...sb.mem.entries()]);
  const plan = api.buildPlan({ localStorage: sb.localStorage, BIZ, now: 1700000000000 });
  assert.equal(plan.starter, true);
  assert.equal(plan.totalMins, 20);
  assert.deepEqual(Array.from(plan.actions, a => a.type), ['lesson', 'mcq', 'flashcards']);
  assertValidLinks(plan, BIZ);

  /* Rendering #plan also performs zero network calls and zero storage writes. */
  const view = sb.document.createElement('div');
  sb.document.body.appendChild(view);
  const stop = api.mount(view);
  assert.equal(typeof stop, 'function');
  assert.ok(view.querySelector('[data-plan-starter]'), 'starter banner rendered');
  assert.ok(view.querySelector('[data-plan-primary]'), 'one primary button rendered');
  assert.equal(view.querySelectorAll('.plan-card').length, 3);
  assert.ok(view.querySelector('[data-plan-card="0"] a.plan-link'));
  assert.equal(stats().fetches, 0, 'no network fetches');
  assert.equal(stats().writes, 0, 'no localStorage writes');
  assert.equal(JSON.stringify([...sb.mem.entries()]), before, 'stored entries unchanged');
  stop();
});

test('low hit rate outranks never touched, which outranks strong, and known wrong topic comes first', () => {
  const wrongReviews = {};
  for (let i = 1; i <= 5; i++) wrongReviews['QW' + i] = { id: 'QW' + i, chapter: '3.3 Marketing mix', unit: 3, missCount: 1 };
  const answersHistory = [];
  for (let i = 0; i < 10; i++) answersHistory.push({ item: { id: 'QC' + i, chapter: '1.1 Business activity' }, isCorrect: true });
  const seed = {
    ecbiz_mcq_review: wrongReviews,
    ecbiz_mcq_completed: 20, ecbiz_mcq_correct: 10,
    ecbiz_quickquiz_state: { answersHistory },
  };
  const { api, BIZ, sb } = loadPlan(seed);
  const sc = api.scoreTopics({ localStorage: sb.localStorage, BIZ });
  assert.equal(sc.hasProgress, true);
  assert.equal(sc.topics[0].code, '3.3', 'known wrong-answer topic is ranked first');
  assert.equal(sc.topics[0].stats.band, 3);
  assert.equal(sc.topics[0].stats.attempts, 5);
  assert.equal(sc.topics[0].stats.right, 0);

  const lastBand3 = sc.topics.reduce((m, t, i) => t.stats.band === 3 ? i : m, -1);
  const firstBand2 = sc.topics.findIndex(t => t.stats.band === 2);
  const lastBand2 = sc.topics.reduce((m, t, i) => t.stats.band === 2 ? i : m, -1);
  const firstBand1 = sc.topics.findIndex(t => t.stats.band === 1);
  assert.ok(lastBand3 > -1 && firstBand2 > lastBand3, 'every attempted low-hit-rate topic beats every never-touched topic');
  assert.ok(firstBand2 > -1 && lastBand2 > -1 && firstBand1 > lastBand2, 'every never-touched topic beats every strong/opened topic');

  const strong = sc.allTopics.find(t => t.code === '1.1');
  assert.equal(strong.stats.band, 1, 'high hit rate with attempts counts as already strong/touched');

  const plan = api.buildPlan({ localStorage: sb.localStorage, BIZ });
  assert.equal(plan.starter, false);
  assert.equal(plan.actions[0].type, 'mcq');
  assert.ok(plan.actions[0].reason.includes("you're 0 of 5, do"), 'MCQ reason uses the stored right-of-attempts phrasing');
  assert.ok(plan.totalMins >= 18 && plan.totalMins <= 22, `plan total ${plan.totalMins} is roughly 20 minutes`);
  assertValidLinks(plan, BIZ);
  assert.ok(plan.notStored.length >= 4, 'lists what is not stored instead of inventing tracking');
});

test('lessons only appear for never-opened topics, action types mix, and Boss/review misses are not double counted', () => {
  const bossWrong = { B1: { id: 'B1', chapter: '4.2 Production', unit: 4, missCount: 3 } };
  const review = { B1: { id: 'B1', chapter: '4.2 Production', unit: 4, missCount: 3 } };
  const clean = loadPlan({
    ecbiz_boss_wrong_questions: bossWrong,
    ecbiz_mcq_review: review,
    'biz.last': 'l3-3',
  });
  const sc = clean.api.scoreTopics({ localStorage: clean.sb.localStorage, BIZ: clean.BIZ });
  const t42 = sc.allTopics.find(t => t.code === '4.2');
  assert.equal(t42.stats.attempts, 3, 'same qid in boss_wrong_questions and mcq_review counted once, not twice');
  assert.equal(t42.stats.misses, 3);

  /* Touch every topic that could appear in top three except never-opened ones:
     verify no lesson action is ever generated for an already opened topic. */
  const plan = clean.api.buildPlan({ localStorage: clean.sb.localStorage, BIZ: clean.BIZ });
  assertValidLinks(plan, clean.BIZ);
  plan.actions.forEach(a => {
    if (a.type !== 'lesson') return;
    const t = plan.topics.find(x => x.code === a.topicCode);
    assert.ok(t && !t.stats.opened, 'lesson action only targets a topic never opened');
  });
  const types = new Set(plan.actions.map(a => a.type));
  assert.ok(types.size >= 2, 'action types are mixed across the three steps');

  /* Never-opened low-priority topics do not generate lessons once opened. */
  const openedPlan = clean.api.buildPlan({ localStorage: clean.sb.localStorage, BIZ: clean.BIZ });
  assert.ok(openedPlan.actions.every(a => a.href && a.href[0] === '#'));
});

test('diagnostic per-lesson attempts and Wrong Only section-only entries stay honest', () => {
  const clean = loadPlan({
    'biz.diagnostic': { byLesson: [{ lessonId: 'l3-3', asked: 8, correct: 1, pct: 12 }] },
    ecbiz_mcq_wrong: { P1_U3_MCQ_042: { missedAt: 1 }, P1_U5_MCQ_010: { missedAt: 2 } },
  });
  const sc = clean.api.scoreTopics({ localStorage: clean.sb.localStorage, BIZ: clean.BIZ });
  const first = sc.topics[0];
  assert.equal(first.stats.band, 3);
  assert.equal(first.stats.attempts, 8, 'diagnostic attempts attributed to its primary topic');
  assert.equal(first.stats.right, 1);
  /* Wrong Only ids carry only _U3_ (section), so they never fabricate per-topic attempts. */
  assert.equal(sc.totals.wrongOnly, 2);
  assert.equal(sc.sec['3'].wrongOnly, 1);
  assert.equal(sc.sec['5'].wrongOnly, 1);
  assert.equal(sc.totals.attempts, 8, 'section-only Wrong Only entries not added to topic attempt totals');
});

test('due flashcards produce a due-deck pass rather than a generic deck when cards are due', () => {
  const BIZ = makeBIZ();
  const card = BIZ.LESSONS[0].cards[0];
  assert.ok(card && card.id != null, 'glossary card available in fixture');
  const seed = {
    'biz.cards': { ['g' + card.id]: { due: Date.now() - 60000, days: 1, rating: 'Hard', repetitions: 2 } },
    'biz.syl': (BIZ.LESSONS[0].syl || []).slice(0, 1).map(p => p.id),
  };
  const { api, sb } = loadPlan(seed, { BIZ });
  const plan = api.buildPlan({ localStorage: sb.localStorage, BIZ, now: Date.now() });
  const fc = plan.actions.find(a => a.type === 'flashcards');
  assert.ok(fc, 'flashcard pass included');
  assert.equal(fc.deck, 'due');
  assert.match(fc.reason, /due right now/);
  assert.equal(plan.totalMins >= 18 && plan.totalMins <= 22, true);
});

test('primary button starts a session in page memory, steps through actions, and leaves storage untouched', () => {
  const { api, sb, stats } = loadPlan();
  const view = sb.document.createElement('div');
  sb.document.body.appendChild(view);
  api.mount(view);
  const links = view.querySelectorAll('a.plan-link');
  assert.equal(links.length, 3);
  const firstHref = links[0].getAttribute('href');
  assert.equal(sb.window.location.hash, '');
  view.querySelector('[data-plan-primary]').click();
  assert.equal(sb.window.location.hash, firstHref, 'primary button opens the first action deep link');
  assert.equal(api._state().session.started, true, 'session started in memory');
  assert.ok(sb.document.body.querySelector('.plan-bar'), 'session bar shown once off the plan page');
  assert.equal(stats().writes, 0);
  assert.equal(stats().fetches, 0);
  api._resetSession();
});

test('plan is lazy-loaded behind #plan with cards on start and record, and SW pins are bumped', () => {
  const appJs = read('learn/site/app.js');
  const html = read('learn/index.html');
  const reg = read('learn/site/sw-register.js');
  const sw = read('sw.js');
  const planSrc = read('learn/site/plan.js');

  assert.match(appJs, /loadScript\('site\/plan\.js\?v=biz-1'\)/);
  assert.match(appJs, /h === 'plan'\) jobs\.push\(loadPlan\(\)/);
  assert.match(appJs, /h === 'plan'\) \{ document\.title = 'Your next 20 minutes · EcBiz Business'; const stopPlan = window\.BizPlan && window\.BizPlan\.mount\(view\)/);
  assert.match(appJs, /href="#plan" data-plan-card="start"/);
  assert.match(appJs, /href="#plan" data-plan-card="record"/);
  assert.doesNotMatch(html, /plan\.js/, 'plan.js is not eagerly loaded in index.html');
  assert.doesNotMatch(planSrc, /\bfetch\s*\(/, 'plan.js contains no fetch calls');
  assert.doesNotMatch(planSrc, /\.(?:setItem|removeItem)\s*\(/, 'plan.js never writes or deletes stored keys');
  assert.match(planSrc, /NOT_STORED/);

  const cacheVersion = /const CACHE_VERSION = '([^']+)';/.exec(sw)?.[1];
  assert.ok(cacheVersion, 'sw.js declares CACHE_VERSION');
  assert.match(sw, /const ASSETS_CACHE = PREFIX \+ CACHE_VERSION \+ '-assets';/);
  assert.match(sw, /const DATA_CACHE = PREFIX \+ CACHE_VERSION \+ '-data';/);
  assert.match(html, /site\/app\.js\?v=inside-11/);
  const htmlSwTag = /site\/sw-register\.js\?v=([\w-]+)/.exec(html)?.[1];
  const regSwTag = /sw\.js\?v=([\w-]+)/.exec(reg)?.[1];
  assert.ok(htmlSwTag && regSwTag, 'sw-register version tags exist');
  assert.equal(htmlSwTag, regSwTag);
  assert.equal(apiVersion(), 'biz-1');
});

function apiVersion() {
  const m = /var VERSION = '([^']+)'/.exec(read('learn/site/plan.js'));
  return m && m[1];
}
