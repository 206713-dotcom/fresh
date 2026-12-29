/* Permanent calibration table for the Business instant marker (rules only).
 *
 * 26 answers across one real 8-mark and one real 12-mark question: full model
 * answer, three-quarter, half, one point, two thin points, keyword soup,
 * keyword soup with connectives, case copy, case copy plus one sentence,
 * blank, and three genuine prose answers written without the case's exact
 * words. Expected scores are fixed in tests/fixtures/marker-calibration-table.mjs
 * before the run; every answer must land within one mark. This is the guard
 * against over-crediting thin/keyword answers and under-crediting prose. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { TABLE, loadMarkerRulesOnly, scoreTable } from './fixtures/marker-calibration-table.mjs';

test('calibration table: all 26 answers score within one mark of expected (rules only)', () => {
  const rows = scoreTable(loadMarkerRulesOnly());
  assert.equal(rows.length, 26);
  const off = [];
  for (const r of rows) {
    const diff = r.actual - r.expected;
    if (Math.abs(diff) > 1) off.push(`${r.id}: expected ${r.expected}, got ${r.actual}`);
  }
  assert.deepEqual(off, [], 'answers more than one mark from expected: ' + off.join('; '));
});

test('calibration table: model answers score near full and thin answers stay low', () => {
  const rows = scoreTable(loadMarkerRulesOnly());
  const byId = Object.fromEntries(rows.map(r => [r.id, r]));
  assert.ok(byId['P2_SET_3001:1(a)/model'].actual >= 7, '8-mark model answer is near full');
  assert.ok(byId['P2_SET_3001:1(b)/model'].actual >= 11, '12-mark model answer is near full');
  assert.ok(byId['P2_SET_3001:1(a)/keywordSoup'].actual <= 2, 'keyword soup earns at most 2/8');
  assert.ok(byId['P2_SET_3001:1(a)/soupConnectives'].actual <= 2, 'keyword soup with connectives earns at most 2/8');
  assert.equal(byId['P2_SET_3001:1(a)/caseCopy'].actual, 0, 'case copy earns 0');
  assert.equal(byId['P2_SET_3001:1(a)/blank'].actual, 0, 'blank earns 0');
  assert.equal(byId['P2_SET_3001:1(b)/caseCopy'].actual, 0, '12-mark case copy earns 0');
  assert.equal(byId['P2_SET_3001:1(b)/blank'].actual, 0, '12-mark blank earns 0');
  /* Prose written without the case's exact words must still be recognised. */
  assert.ok(byId['P2_SET_3001:1(a)/proseFull'].actual >= 6, '8-mark prose answer is recognised');
  assert.ok(byId['P2_SET_3001:1(b)/proseFull'].actual >= 9, '12-mark prose answer is recognised');
});
