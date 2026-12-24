/* The machine toggle in Cash-flow forecast (model 4), and the one-cash-flow-entry rule.
 *
 * The toggle used to read inverted: the option the model was actually using (the machine) was drawn as plain text
 * while the option it was not using ("No machine") wore the selected pill. The cause was that the pill was decided
 * by the markup — a literal written next to the buttons — rather than by the state the model runs on. These tests
 * pin the two things that stop it happening again:
 *
 * 1. The active class is decided by comparing a button's value with the model's state, in both directions, so no
 *    amount of reordering can invert it; the kit group is built from S.kit, and ui() re-derives every group.
 * 2. Only one cash-flow model is offered: one chip, one entry in lesson 5.2, one in the live count.
 * 3. The figures agree with whichever state the control is in — machine on and machine off — and the controls
 *    folded in from the retired six-month forecast (collection period, supplier period, machine price and month)
 *    still move them.
 *
 * models.js is loaded in a bare vm context: the rows helper is pure, so the numbers can be checked without a
 * browser, and the class rule is exported for the same reason.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const SRC = new URL('../learn/site/models.js', import.meta.url);
const src = readFileSync(SRC, 'utf8');

function load() {
  const ctx = {
    window: {},
    document: { documentElement: { classList: { contains: () => false } } },
    matchMedia: () => ({ matches: false }),
    performance: { now: () => 0 },
    console,
  };
  vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: 'models.js' });
  return ctx.window.Models;
}

const Models = load();
/* The model runs in its own vm realm, so copy its arrays out before comparing. */
const rows = s => Array.from(Models.cashFlowRows(s));
const closes = s => rows(s).map(r => r.close);

/* The model's own defaults, kept here so a change to them is caught. */
const BASE = { open: 2000, sales: 6000, credit: 50, coll: 1, mat: 3000, supp: 0, run: 2200, kit: 1, eq: 4000, eqM: 2 };
const with_ = patch => Object.assign({}, BASE, patch);

/* ------------------------------------------------------------ the class */
test('the toggle takes its active class from the state, not from its place in the markup', () => {
  /* The rule itself, in both directions: the value the state holds wins, wherever it sits in the group. */
  assert.equal(Models.segOn(1, 1), true, 'machine, machine on: selected');
  assert.equal(Models.segOn(0, 1), false, 'no machine, machine on: not selected');
  assert.equal(Models.segOn(0, 0), true, 'no machine, machine off: selected');
  assert.equal(Models.segOn(1, 0), false, 'machine, machine off: not selected');
  /* Strings and numbers are the same option: a data-v attribute is always a string. */
  assert.equal(Models.segOn('1', 1), true, 'the button value is read as text, the state as a number');
  assert.equal(Models.segOn('0', 1), false);

  /* The kit group is built from S.kit — never from a literal — and ui() re-derives every group on each render. */
  assert.match(src, /seg\(\[\[1, machine\(\)\], \[0, 'No machine'\]\], S\.kit, 'kit'\)/, 'the pill is built from S.kit');
  assert.doesNotMatch(src, /\], 1, 'kit'\)/, 'no hard-coded default left in the markup');
  assert.match(src, /querySelectorAll\('\[data-seg\]'\)\.forEach/, 'every group is re-synced');
  assert.match(src, /classList\.toggle\('is-on', segOn\(b\.dataset\.v, val\)\)/, 'from the state, not the markup');
});

/* ------------------------------------------------------------ one entry */
test('only one cash-flow model is listed', () => {
  const cash = Models.all().filter(m => /cash.?flow/i.test(m.title));
  assert.equal(cash.length, 1, 'one cash-flow chip');
  assert.equal(cash[0].name, 'cashFlow', 'and it is the one with the machine toggle');
  assert.deepEqual(Array.from(Models.list('l5-2')), ['cashFlow'], 'lesson 5.2 mounts one cash-flow model');
  assert.equal(Models.count, 9, 'the live total counts it once');
  /* The older model is retired, not deleted: its block and its helper stay for a revival. */
  assert.match(src, /M\.cashForecast = function/, 'the retired model is still in the file');
  assert.equal(typeof Models.cashForecastRows, 'function', 'with its rows helper');
  assert.equal(Models._map['l5-2'].includes('cashForecast'), false, 'but nothing registers it');
});

/* ------------------------------------------------------------ both states */
test('machine on and machine off both agree with what the control says', () => {
  const on = rows(BASE), off = rows(with_({ kit: 0 }));

  assert.deepEqual(on.map(r => r.equipment), [0, 4000, 0, 0, 0, 0], 'the machine is paid for in month 2 only');
  assert.ok(off.every(r => r.equipment === 0), 'and costs nothing when it is switched off');

  assert.deepEqual(closes(BASE), [-200, -3400, -2600, -1800, -1000, -200], 'with the machine the account is overdrawn from February');
  assert.deepEqual(closes(with_({ kit: 0 })), [-200, 600, 1400, 2200, 3000, 3800], 'without it February comes back up');
  assert.equal(on[1].close - off[1].close, -4000, 'the February gap is exactly the machine');

  /* The bars are drawn from close, so these are the bars. Every row still adds up, in both states. */
  for (const r of on.concat(off)) {
    assert.equal(r.net, r.inflow - r.outflow, `net cash flow, ${r.m}`);
    assert.equal(r.close, r.open + r.net, `closing balance, ${r.m}`);
  }
});

/* ------------------------------------------------------------ the fold */
test('the controls folded in from the retired model still move the forecast', () => {
  assert.deepEqual(rows(with_({ coll: 3 })).map(r => r.inflow), [3000, 3000, 3000, 6000, 6000, 6000], 'credit cash waits the collection period');
  assert.deepEqual(rows(with_({ supp: 1 })).map(r => r.materials), [0, 3000, 3000, 3000, 3000, 3000], 'materials are paid after the supplier period');
  assert.deepEqual(rows(with_({ eqM: 4 })).map(r => r.equipment), [0, 0, 0, 4000, 0, 0], 'the machine can be paid for in another month');
  assert.ok(rows(with_({ eq: 9000 }))[1].close < rows(BASE)[1].close, 'a dearer machine digs a deeper hole');
  assert.deepEqual(rows(with_({ eq: 0 })).map(r => r.equipment), [0, 0, 0, 0, 0, 0], 'a free machine costs nothing');
});
