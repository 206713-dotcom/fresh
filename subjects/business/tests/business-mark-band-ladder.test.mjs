import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

/* Mark band ladder: pre-answer rungs built strictly from the question's own
 * mark_scheme, and post-marking reached-band highlight + next-band line read
 * from the AO rows the marker already produces. Display only — scoring is
 * never called or changed by the ladder helpers. */

const rootUrl = new URL('../', import.meta.url);
const readRel = (rel) => readFileSync(new URL(rel, rootUrl), 'utf8');

function loadModules(extra) {
  const store = new Map();
  const listeners = {};
  const windowObj = {
    location: { protocol: 'https:', hash: '' },
    addEventListener() {}, removeEventListener() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    scrollY: 0, scrollTo() {}
  };
  const noopEl = () => ({ style: {}, setAttribute() {}, appendChild() {} });
  const documentObj = {
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: noopEl,
    addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    removeEventListener() {},
    head: { appendChild() {} },
    documentElement: { classList: { contains: () => false, add() {} } }
  };
  const localStorageObj = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  };
  const sandbox = Object.assign({
    window: windowObj, document: documentObj, navigator: { userAgent: 'test' },
    localStorage: localStorageObj, caches: undefined,
    setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {},
    console, Date, JSON, Math, Promise, Object, Array, String, Number, RegExp, Map, Set, WeakMap,
    CustomEvent: function (type, init) { return { type, detail: init && init.detail }; },
    Event: function (type) { return { type }; }
  }, extra || {});
  windowObj.window = windowObj;
  runInNewContext(readRel('learn/site/marking-view.js'), sandbox, { filename: 'marking-view.js' });
  runInNewContext(readRel('learn/site/practice.js'), sandbox, { filename: 'practice.js' });
  sandbox.EC = windowObj.EC;
  return { MV: windowObj.BizMarkingView, P: windowObj.BizPractice, windowObj, sandbox, listeners };
}

function loadMarker() {
  const EC = {
    esc: (s) => String(s == null ? '' : s), register() {},
    store: { get: () => null, set() {}, del() {} }, aiCacheKey: () => 'test'
  };
  const windowObj = { location: { protocol: 'https:' }, EC };
  const sandbox = {
    window: windowObj,
    document: {
      getElementById: () => null,
      createElement: () => ({ style: {}, setAttribute() {} }),
      head: { appendChild() {} }, body: { appendChild() {}, removeChild() {} }
    },
    navigator: { userAgent: 'test' },
    localStorage: { setItem() {}, getItem: () => null },
    console, setTimeout, clearTimeout, setInterval, clearInterval, Date, Promise, JSON, Object
  };
  runInNewContext(readRel('js/views/ai-marker.js'), sandbox, { filename: 'ai-marker.js' });
  EC.ai.setMode('instant');
  return EC;
}

const { MV, P } = loadModules();
const p1Bank = JSON.parse(readRel('data/paper1.sections/paper1-section-1.json'));
const p2Bank = JSON.parse(readRel('data/paper2.sections/paper2-section-1.json'));

function findP1(marks, pred) {
  for (const sc of p1Bank) {
    for (const q of sc.questions) {
      if (Number(q.mark_value) === marks && (!pred || pred(q))) return { sc, q };
    }
  }
  throw new Error('No P1 question found for ' + marks);
}
function findP2(pred) {
  for (const sc of p2Bank) {
    for (const q of sc.questions) {
      if (pred(q)) return { sc, q };
    }
  }
  throw new Error('No P2 question matched');
}
const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

test('2, 4, 6 and 8-mark ladders come from each question own mark_scheme tiers', () => {
  for (const m of [2, 4, 6, 8]) {
    const { q } = findP1(m);
    const ladder = MV.buildBandLadder(q);
    assert.ok(ladder, m + '-mark question builds a ladder');
    assert.equal(ladder.source, 'scheme');
    assert.equal(ladder.kind, 'ao');
    assert.deepEqual(Array.from(ladder.rungs, (r) => r.bandMark), Array.from({ length: m / 2 }, (_, i) => (i + 1) * 2));

    const html = MV.bandLadderHtml(q, null);
    assert.ok(html.includes('data-bm-band-ladder'));
    const cardHtml = P.questionHtml({ scenario_id: 'T', questions: [q] }, q, 1);
    assert.ok(cardHtml.includes('data-bm-band-slot'), 'question card mounts the pre-answer ladder slot');
    assert.ok(cardHtml.indexOf('data-bm-band-ladder') < cardHtml.indexOf('<textarea'), 'ladder sits before the answer box');
    assert.ok(html.includes('from this question'));
    assert.ok(!html.includes('data-reached="true"'), 'nothing highlighted before marking');

    // every rung quotes only strings stored under its own scheme key, and leans on its AO
    const expectedAos = ['ao1', 'ao2', 'ao3', 'ao4'];
    ladder.rungs.forEach((r, idx) => {
      const stored = [].concat(q.mark_scheme[r.key]);
      assert.equal(JSON.stringify(Array.from(r.texts)), JSON.stringify(stored));
      for (const t of r.texts) assert.ok(html.includes(escapeHtml(t)), 'verbatim scheme string appears: ' + t);
      assert.deepEqual(Array.from(r.aoKeys), [expectedAos[idx]]);
      assert.ok(html.includes('data-band-ao="' + expectedAos[idx] + '"'));
    });
  }
});

test('P2 8-mark application_analysis tiers only show rungs the scheme states, verbatim', () => {
  /* The rebuilt Paper 2 schemes use points/identification/working + explanation
     keys, so build a scheme with the application_analysis tier key on a real
     P2 question to keep the ladder's tier handling covered. */
  const { q: base } = findP2((x) => Number(x.mark_value) === 8 && x.mark_scheme);
  const tierTexts = ['Band 1: application and analysis of the case facts in context.', 'Band 2: developed causal analysis applied to the case facts.'];
  const q = Object.assign({}, base, { mark_scheme: { points_max_2: ['Award 1 mark for each valid point.'], application_analysis_max_6: tierTexts } });
  const ladder = MV.buildBandLadder(q);
  assert.ok(ladder);
  assert.deepEqual(Array.from(ladder.rungs, (r) => r.bandMark), [2, 8]);
  assert.deepEqual(Array.from(ladder.rungs[0].aoKeys), ['ao1']);
  assert.deepEqual(Array.from(ladder.rungs[1].aoKeys), ['ao2', 'ao3']);
  const html = MV.bandLadderHtml(q, null);
  for (const t of q.mark_scheme.application_analysis_max_6) assert.ok(html.includes(escapeHtml(t)));
});

test('explicit level band schemes use their own level wording and highlight by level range', () => {
  const featured = JSON.parse(readRel('data/featured-p2.json'));
  const q = featured.cases[0].questions.find((x) => Number(x.mark_value || x.marks) === 12) || featured.cases[0].questions[1];
  const ladder = MV.buildBandLadder(q);
  assert.ok(ladder && ladder.kind === 'level');
  assert.equal(ladder.rungs.length, 3);
  const html = MV.bandLadderHtml(q, { totalScore: 6 });
  const level2 = [].concat(q.mark_scheme.level_2_5_to_8);
  assert.equal(level2.length, 3, 'level 2 carries its three Cambridge parts');
  for (const t of level2) assert.ok(html.includes(escapeHtml(t)), 'level 2 wording appears: ' + t);
  // score 6 is inside level_2_5_to_8 (index 1)
  const highlighted = MV.bandLadderHtml(q, { totalScore: 6 });
  assert.match(highlighted, /data-bm-band-rung data-band-mark="Level 2[^>]*data-reached="true"/);
  assert.equal(MV.bandVerdict(q, { totalScore: 6, aoBreakdown: {} }).reachedIndex, 1);
});

test('questions with no band wording show no ladder and no fallback general band', () => {
  const { q: workingQ } = findP2((x) => Number(x.mark_value) === 8 && x.mark_scheme && (x.mark_scheme.working_max_4 || x.mark_scheme.working_max_2));
  assert.equal(MV.buildBandLadder(workingQ), null);
  assert.equal(MV.bandLadderHtml(workingQ, null), '');
  assert.equal(MV.bandLadderHtml(workingQ, { totalScore: 5 }), '');

  for (const ms of [undefined, null, {}, { points: ['one', 'two'] }]) {
    const q = { mark_value: 6, mark_scheme: ms };
    assert.equal(MV.bandLadderHtml(q, null), '');
    assert.equal(P.questionHtml({ scenario_id: 'X' }, q, 1).includes('data-bm-band-ladder'), false);
  }
});

test('after marking, reached band is highlighted and next-band line uses marker AO rows only', () => {
  const { q } = findP1(6);
  // Classic 4-band answer on a 6-mark question: knowledge and application full, analysis 0/2
  const r = {
    totalScore: 4, maxMarks: 6,
    aoBreakdown: {
      ao1: { score: 2, max: 2, feedback: 'Full 0264 mark scheme knowledge demonstrated.' },
      ao2: { score: 2, max: 2, feedback: 'Explicitly applied to case study facts (mill).' },
      ao3: { score: 0, max: 2, feedback: '0/2: lacks explanatory connectives with a business mechanism.' },
      ao4: { score: 0, max: 0, feedback: 'Not assessed for this mark tier.' }
    },
    strengths: [], improvements: []
  };
  const before = JSON.stringify(r);
  const frozen = JSON.parse(before);
  Object.keys(frozen.aoBreakdown).forEach((k) => Object.freeze(frozen.aoBreakdown[k]));
  Object.freeze(frozen.aoBreakdown);
  Object.freeze(frozen.strengths); Object.freeze(frozen.improvements); Object.freeze(frozen);

  const v = MV.bandVerdict(q, frozen);
  assert.equal(v.reachedIndex, 1);
  assert.equal(v.missingAo, 'ao3');
  assert.ok(v.line.includes("You're in the 4 band"));
  assert.ok(v.line.includes('knowledge and application are there'));
  assert.ok(v.line.includes('For the 6 band'));
  assert.ok(v.line.includes('lacks explanatory connectives with a business mechanism'));
  assert.ok(!v.line.includes('0/0'));

  const ladderHtml = MV.bandLadderHtml(q, frozen);
  assert.match(ladderHtml, /data-bm-band-rung data-band-mark="4" data-reached="true"/);
  assert.match(ladderHtml, /data-bm-band-rung data-band-mark="2"(?! data-reached)/);

  const resultHtml = P.resultHtml(frozen, q);
  assert.ok(resultHtml.includes('data-bm-band-result'));
  assert.ok(resultHtml.includes('data-bm-band-pill data-band-mark="4" data-reached="true"'));
  assert.ok(resultHtml.includes('data-bm-band-next'));
  assert.ok(resultHtml.includes('lacks explanatory connectives with a business mechanism'));
  assert.equal(JSON.stringify(r), before, 'input result object untouched');
});

test('real marker output drives reached band and next-band line across 2, 4, 6, 8-mark questions', () => {
  const EC = loadMarker();
  for (const m of [2, 4, 6, 8]) {
    const { sc, q } = findP1(m);
    const keys = q.qwen_marking_keys || {};
    // use only knowledge points + partial case application to get a partial score
    const ans = [].concat(q.mark_scheme.knowledge_max_2 || []).slice(0, 1).join('. ');
    const pl = {
      questionId: sc.scenario_id + ':' + q.part, paper: 1, markValue: q.mark_value, mark_value: q.mark_value,
      questionText: q.question_text, question_text: q.question_text, caseStem: sc.scenario_stem,
      answer: ans, markScheme: q.mark_scheme, mark_scheme: q.mark_scheme,
      validAppWords: keys.valid_app_words || [], modelAnswer: q.model_answer, model_answer: q.model_answer
    };
    const r = EC.autoMark(pl);
    const scoreBefore = r.totalScore;
    const v = MV.bandVerdict(q, r);
    assert.ok(v, m + ' mark verdict exists');
    assert.equal(r.totalScore, scoreBefore, 'mark unchanged after building verdict');
    assert.equal(MV.reachedIndexInLadder(v.ladder, r), v.reachedIndex);
    if (v.reachedIndex >= 0 && v.reachedIndex < v.rungs.length - 1) {
      // whatever AO row is named as missing must genuinely have score < max in the marker's AO rows
      const assessedShort = Object.entries(r.aoBreakdown).filter(([, a]) => a.max > 0 && a.score < a.max);
      if (v.missingAo) {
        assert.ok(assessedShort.some(([k]) => k === v.missingAo), 'named missing AO is genuinely short in marker output');
        assert.ok(v.line.includes('(' + r.aoBreakdown[v.missingAo].score + '/' + r.aoBreakdown[v.missingAo].max + ')'));
      }
    }
  }
});

test('wording rule between rungs, on a rung, and below the first rung (highlighting unchanged)', () => {
  const q6 = findP1(6).q;
  const aoRows = (k1, k2, k3) => ({
    ao1: { score: k1, max: 2, feedback: k1 === 2 ? 'Full 0264 mark scheme knowledge demonstrated.' : '0/2: insufficient syllabus knowledge matching the mark scheme.' },
    ao2: { score: k2, max: 2, feedback: '0/2: no concrete case study context applied.' },
    ao3: { score: k3, max: 2, feedback: 'Partial analysis (1/2): deepen causal chains inside each body paragraph.' },
    ao4: { score: 0, max: 0, feedback: 'Not assessed for this mark tier.' }
  });
  const mk = (total, max, ao) => ({ totalScore: total, maxMarks: max, aoBreakdown: ao, improvements: [] });

  // 5/6: above 4, below next rung 6 -> "between", 4 rung still highlighted
  const v56 = MV.bandVerdict(q6, mk(5, 6, aoRows(2, 2, 1)));
  assert.equal(v56.reachedIndex, 1);
  assert.ok(v56.line.startsWith("You're between the 4 and 6 bands"));
  assert.ok(v56.line.includes('For the 6 band'));
  assert.ok(MV.bandLadderHtml(q6, mk(5, 6, aoRows(2, 2, 1))).includes('data-band-mark="4" data-reached="true"'));

  // 6/6: equal to reached rung's maximum -> "in the 6 band", 6 rung highlighted
  const v66 = MV.bandVerdict(q6, mk(6, 6, aoRows(2, 2, 2)));
  assert.equal(v66.reachedIndex, 2);
  assert.ok(v66.line.startsWith("You're in the 6 band"));
  assert.ok(MV.bandLadderHtml(q6, mk(6, 6, aoRows(2, 2, 2))).includes('data-band-mark="6" data-reached="true"'));

  // 3/4 on a 4-mark question: above 2, below next rung 4 -> "between the 2 and 4 bands", 2 rung highlighted
  const q4 = findP1(4).q;
  const r34 = { totalScore: 3, maxMarks: 4, aoBreakdown: { ao1: { score: 2, max: 2, feedback: 'Full knowledge.' }, ao2: { score: 1, max: 2, feedback: 'Partial application (1/2): applied context in only some paragraphs.' }, ao3: { score: 0, max: 0, feedback: '' }, ao4: { score: 0, max: 0, feedback: '' } }, improvements: [] };
  const v34 = MV.bandVerdict(q4, r34);
  assert.equal(v34.reachedIndex, 0);
  assert.ok(v34.line.startsWith("You're between the 2 and 4 bands"));
  assert.ok(v34.line.includes('For the 4 band'));
  assert.ok(MV.bandLadderHtml(q4, r34).includes('data-band-mark="2" data-reached="true"'));

  // 0/6: below first rung -> "Not at the 2 band yet", next step given, no rung newly highlighted
  const v06 = MV.bandVerdict(q6, mk(0, 6, aoRows(0, 0, 0)));
  assert.equal(v06.reachedIndex, -1);
  assert.ok(v06.line.startsWith('Not at the 2 band yet'));
  assert.ok(v06.line.includes('For the 2 band'));
  assert.ok(!MV.bandLadderHtml(q6, mk(0, 6, aoRows(0, 0, 0))).includes('data-reached="true"'));
});

test('mark band panel is a one-line dropdown, collapsed by default and remembered for the session', () => {
  const session = new Map();
  const sessionStorage = {
    getItem: (k) => (session.has(k) ? session.get(k) : null),
    setItem: (k, v) => session.set(k, String(v)),
    removeItem: (k) => session.delete(k)
  };
  const { MV, listeners } = loadModules({ sessionStorage });
  const { q } = findP1(4);

  const closed = MV.bandLadderHtml(q, null);
  assert.match(closed, /<button type="button" class="bm-ladder-toggle" data-bm-band-toggle aria-expanded="false" aria-controls="bm-bands-\d+">/);
  assert.ok(closed.includes('<span>What each band needs</span><span class="bm-band-chev" aria-hidden="true"></span></button>'), 'one-line label and chevron only');
  assert.match(closed, /data-bm-band-body hidden/);
  assert.ok(closed.includes('data-bm-band-rung'), 'band content is still in the DOM for when it opens');

  /* Fake just enough DOM for the delegated click handler */
  const body = { hidden: true };
  const section = { querySelector: (sel) => (sel === '[data-bm-band-body]' ? body : null), closest: () => section };
  const toggle = { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, closest: () => section, scrollIntoView() {} };
  const click = () => listeners.click.forEach((fn) => fn({ target: { closest: (sel) => (sel === '[data-bm-band-toggle]' ? toggle : null) } }));

  click(); /* open */
  assert.equal(body.hidden, false);
  assert.equal(toggle.attrs['aria-expanded'], 'true');
  assert.equal(sessionStorage.getItem('biz.band_ladder_open'), '1');
  const nextQuestionOpen = MV.bandLadderHtml(q, null);
  assert.match(nextQuestionOpen, /aria-expanded="true" aria-controls="bm-bands-\d+"/);
  assert.doesNotMatch(nextQuestionOpen, /data-bm-band-body hidden/);

  click(); /* close */
  assert.equal(body.hidden, true);
  assert.equal(toggle.attrs['aria-expanded'], 'false');
  assert.equal(sessionStorage.getItem('biz.band_ladder_open'), '0');
  const nextQuestionClosed = MV.bandLadderHtml(q, null);
  assert.match(nextQuestionClosed, /aria-expanded="false" aria-controls="bm-bands-\d+"/);
  assert.match(nextQuestionClosed, /data-bm-band-body hidden/);

  const indexHtml = readRel('learn/index.html');
  assert.match(indexHtml, /site\/marking-view\.js\?v=biz-7/);
  assert.match(indexHtml, /site\/practice\.css\?v=biz-14/);
});
