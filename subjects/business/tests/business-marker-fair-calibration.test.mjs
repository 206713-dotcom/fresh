/* Fair-marking calibration for the Business instant examiner (EC.autoMark).
 *
 * 40 real questions from data/paper1.json and data/paper2.json (bands 2/4/6/8/12),
 * each marked in nine answer shapes built by tests/fixtures/fair-calibration-set.mjs:
 * the model answer, the model answer reworded by a student, hand-written student
 * answers (7 questions), a partial answer, the Harrowfield student answer, off-topic
 * text, a case-study copy, connective-only waffle, a repeated paragraph and empty.
 *
 * Two views:
 *   live  - what the practice page does (the verified-exemplar shortcut is on);
 *   rules - the exemplar shortcut switched off, so the Anti-Halo rules alone are
 *           measured on ordinary student wording.
 * Table: node subjects/business/tests/fixtures/fair-calibration-set.mjs [HEAD] [rules]
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSet, loadMarker, scoreSet, summarise, HARROWFIELD } from './fixtures/fair-calibration-set.mjs';

const set = buildSet();
const live = scoreSet(loadMarker(null), set);
const rules = scoreSet(loadMarker(null, { rulesOnly: true }), set);
const pct = (r, s) => r.scores[s] / r.mark;

test('calibration set covers ~40 real questions in every band', () => {
  assert.ok(set.length >= 38, `expected ~40 questions, got ${set.length}`);
  for (const band of [2, 4, 6, 8, 12]) assert.ok(set.some(q => q.mark === band), `band ${band} present`);
  assert.ok(set.some(q => q.harrowfield), 'Harrowfield question present');
});

test('Harrowfield answer to P1_U5_SET_02 (d) earns Level 3 (7-8/8) with and without the exemplar shortcut', () => {
  for (const [name, rows] of [['live', live], ['rules', rules]]) {
    const r = rows.find(x => x.harrowfield);
    assert.ok(r.scores.harrowfield >= 7, `${name}: Harrowfield ${r.scores.harrowfield}/8`);
    assert.ok(r.scores.model >= 7, `${name}: own model answer ${r.scores.model}/8`);
  }
});

test('live: model answers, student rewordings and hand-written strong answers reach 85% (8-mark >= 7)', () => {
  for (const r of live) {
    for (const s of ['model', 'own', 'student']) {
      if (r.scores[s] == null) continue;
      const need = r.mark === 8 ? 7 : Math.ceil(r.mark * 0.85);
      assert.ok(r.scores[s] >= need, `${r.id} ${s}: ${r.scores[s]}/${r.mark} (need ${need})`);
    }
  }
});

test('rules only: strong answers in ordinary student wording earn the marks the scheme allows', () => {
  for (const b of summarise(rules)) {
    assert.ok(b.model >= 85, `${b.band} model answers average ${b.model}%`);
    assert.ok(b.own >= 85, `${b.band} reworded answers average ${b.own}%`);
    if (b.student !== '-') assert.ok(b.student >= 85, `${b.band} hand-written answers average ${b.student}%`);
  }
  for (const r of rules) {
    for (const s of ['model', 'own', 'student']) {
      if (r.scores[s] == null) continue;
      assert.ok(pct(r, s) >= 2 / 3, `${r.id} ${s}: ${r.scores[s]}/${r.mark} below two thirds`);
    }
    if (r.scores.student != null) {
      const need = r.mark === 8 ? 7 : Math.ceil(r.mark * 0.85);
      assert.ok(r.scores.student >= need, `${r.id} hand-written: ${r.scores.student}/${r.mark}`);
    }
  }
});

test('partial answers land in the middle; repeating a paragraph earns no more than one copy', () => {
  for (const rows of [live, rules]) {
    for (const r of rows) {
      assert.ok(r.scores.partial <= r.scores.model, `${r.id}: partial ${r.scores.partial} > model ${r.scores.model}`);
      if (r.mark >= 4) assert.ok(r.scores.partial < r.mark, `${r.id}: first paragraph alone got full marks`);
      assert.ok(r.scores.repeated <= r.scores.partial, `${r.id}: repeated ${r.scores.repeated} > single copy ${r.scores.partial}`);
    }
    for (const b of summarise(rows)) assert.ok(b.partial >= 25 && b.partial <= 75, `${b.band} partial average ${b.partial}%`);
  }
});

test('off-topic, empty, connective-only waffle and case-study copies stay at (or near) zero', () => {
  for (const rows of [live, rules]) {
    for (const r of rows) {
      const near = r.mark >= 8 ? 1 : 0;
      assert.equal(r.scores.empty, 0, `${r.id}: empty`);
      assert.ok(r.scores.offTopic <= near, `${r.id}: off-topic ${r.scores.offTopic}`);
      assert.ok(r.scores.waffle <= near, `${r.id}: waffle ${r.scores.waffle}`);
      assert.ok(r.scores.caseCopy <= near, `${r.id}: case copy ${r.scores.caseCopy}`);
    }
  }
});

test('a strong answer to a DIFFERENT question is not rewarded as if it answered this one', () => {
  const others = live.filter(r => !r.harrowfield);
  for (const r of others) assert.ok(r.scores.harrowfield <= Math.ceil(r.mark * 0.75), `${r.id}: Harrowfield answer ${r.scores.harrowfield}/${r.mark}`);
  const avg = others.reduce((n, r) => n + pct(r, 'harrowfield'), 0) / others.length;
  assert.ok(avg <= 0.35, `Harrowfield answer averages ${Math.round(avg * 100)}% on other questions`);
});

test('Harrowfield feedback is consistent: no "what to improve" line contradicts full credit', () => {
  const EC = loadMarker(null);
  const item = set.find(q => q.harrowfield);
  const r = EC.autoMark(item.info(HARROWFIELD));
  const aos = ['ao1', 'ao2', 'ao3', 'ao4'];
  for (const k of aos) {
    const a = r.aoBreakdown[k];
    if (a.score >= a.max) assert.ok(!/0\/|capped|missing|lacks/i.test(a.feedback || ''), `${k} full marks but feedback says: ${a.feedback}`);
  }
  if (r.totalScore === r.maxMarks) assert.ok(!r.improvements.some(t => /Rule Cap|Capped to 0|Extend causal|Apply distinct/i.test(t)), 'full marks with a contradictory improvement: ' + r.improvements.join(' | '));
  assert.ok(r.paragraphAudits.length >= 3, 'all Harrowfield paragraphs are audited');
  const bodyPoints = r.paragraphAudits.filter(p => p.role !== 'conclusion');
  assert.ok(bodyPoints.length >= 2 && bodyPoints.every(p => p.k_score && p.app_score && p.an_score),
    'each Harrowfield body paragraph is credited K + App + An');
  const conclusion = r.paragraphAudits.find(p => p.role === 'conclusion');
  assert.ok(conclusion && conclusion.eval_score > 0, 'Harrowfield conclusion is credited for evaluation');
});

test('cheating shapes stay low: keyword stuffing, case copy dressed with "because", copy with token own sentences, generic theory, connective waffle', () => {
  const EC = loadMarker(null);
  const agg = {};
  set.forEach(item => {
    const stem = String(item.info('').caseStem);
    const ss = stem.split(/(?<=[.!?])\s+/).filter(s => s.length > 20).slice(0, 6);
    const figs = (stem.match(/\$[\d,.]+(?:\s*million)?|\d+(?:\.\d+)?%/g) || []).slice(0, 6);
    const shapes = {
      stuffing: 'profit, cash flow, liquidity, interest, revenue, costs, productivity, motivation, market share ' + figs.join(' ') + ' because therefore so which leads to.',
      copyBecause: ss.map(s => 'This is important because ' + s.charAt(0).toLowerCase() + s.slice(1)).join('\n\n'),
      copySupport: ss.map((s, k) => (k % 2 ? '' : 'This affects profit and costs for the business. ') + s).join('\n\n'),
      genericGood: 'Firstly, this would increase revenue because more customers would buy the product, so profit would rise and the business could grow.\n\nSecondly, costs would fall because the business becomes more efficient, which leads to a higher profit margin and better cash flow.\n\nOverall, I recommend this option because the benefits outweigh the costs in the long term, provided the business can afford it.',
      connWaffle: 'This increases profit so the business is better because costs fall and revenue rises, which leads to more profit. Therefore profit increases because revenue rises so costs fall. As a result the business makes more profit and costs are lower which means revenue is higher.'
    };
    for (const [k, t] of Object.entries(shapes)) {
      const s = EC.autoMark(item.info(t)).totalScore;
      assert.ok(s <= Math.floor(item.mark / 2), `${item.id} ${k}: ${s}/${item.mark}`);
      (agg[k] = agg[k] || []).push(s / item.mark);
    }
  });
  for (const [k, v] of Object.entries(agg)) {
    const avg = v.reduce((a, b) => a + b, 0) / v.length;
    assert.ok(avg <= 0.15, `${k} averages ${Math.round(avg * 100)}%`);
  }
});
