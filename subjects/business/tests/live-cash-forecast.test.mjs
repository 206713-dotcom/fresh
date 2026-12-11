/* The retired six-month cash-flow forecast (model 10).
 *
 * The model was retired when Cash-flow forecast (model 4) became the single cash-flow entry: its controls now live
 * there, so this file keeps testing the maths it still ships through Models.cashForecastRows. These tests pin:
 *
 * 1. The model is no longer offered — not in the chip row, not in lesson 5.2, not in the live count — but its code
 *    and its rows helper stay in the file, marked retired.
 * 2. The default settings dip below zero in month 2 or 3 and recover later, which is the whole point of the
 *    model, and the equipment purchase is what causes it: without it the balance never goes negative.
 * 3. Every row adds up in every month, against the spec's formulas re-implemented here, for three settings.
 * 4. The lag is honest: a credit sale is received in the month it lands, a receipt that falls after month 6 is
 *    still counted as outstanding, and lengthening the collection period can only make the shortfall deeper and
 *    last longer — never earlier, because no credit cash lands in months 1 or 2 either way.
 *
 * models.js is loaded in a bare vm context: the model functions only build DOM when mounted, so the forecast
 * helper can be checked without a browser.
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
/* The model runs in its own vm realm, so its arrays are not this realm's arrays: copy them out before comparing. */
const rows = s => Array.from(Models.cashForecastRows(s));
const closes = s => rows(s).map(r => r.close);

/* The spec's defaults. Kept here so a change to the model's own defaults is caught. */
const BASE = { cash: 8000, credit: 12000, coll: 2, supp: 1, mat: 9000, run: 6000, eq: 15000, eqM: 2, open: 10000 };
const with_ = patch => Object.assign({}, BASE, patch);

const firstNegative = list => list.findIndex(v => v < 0);

/* ------------------------------------------------------------ registration */
test('the six-month forecast is retired: still in the file, no longer offered', () => {
  assert.equal(Models.count, 9, 'nine live models');
  assert.deepEqual(Array.from(Models.list('l5-2')), ['cashFlow'], 'lesson 5.2 offers one cash-flow model');
  assert.equal(Models.all().find(m => m.name === 'cashForecast'), undefined, 'not in the chip row');
  assert.equal(Models.all()[3].name, 'cashFlow', 'the live cash-flow model is still listed, in the same place');
  /* The code stays, and stays working, so reviving it does not mean rewriting the maths. */
  assert.equal(typeof Models.cashForecastRows, 'function', 'its rows helper is still exported');
  assert.match(src, /six-month cash-flow forecast — RETIRED/, 'the block says it is retired');
  assert.match(src, /M\.cashForecast = function/, 'and the model itself is still defined');
});

/* ------------------------------------------------------------ the dip */
test('with the defaults the balance dips in month 2 or 3 and recovers later', () => {
  const r = rows(BASE);
  assert.equal(r.length, 6);
  const at = firstNegative(closes(BASE));
  assert.ok(at === 1 || at === 2, `first negative month is ${at + 1}, expected month 2 or 3`);
  assert.ok(r.slice(at + 1).some(x => x.close >= 0), 'the balance recovers before the forecast ends');
  assert.deepEqual(closes(BASE), [12000, -10000, -5000, 0, 5000, 10000]);
});

test('the equipment purchase is what empties the account', () => {
  const clean = closes(with_({ eq: 0 }));
  assert.ok(clean.every(v => v >= 0), 'without the equipment purchase the balance never goes negative');
});

/* ------------------------------------------------------------ the rows */
test('every row adds up in every month, for three settings', () => {
  const settings = [
    BASE,
    with_({ coll: 3, cash: 5500, mat: 12000, run: 7250 }),
    with_({ coll: 1, supp: 0, eq: 30000, eqM: 4, credit: 4000, open: 25000 }),
  ];
  for (const s of settings) {
    const r = rows(s);
    assert.equal(r.length, 6);
    for (const [i, row] of r.entries()) {
      const m = i + 1;
      /* The spec, written out again: the receipts and payments land when the lag says they do. */
      const receipts = m - s.coll >= 1 ? s.credit : 0;
      const supplier = m - s.supp >= 1 ? s.mat : 0;
      const equipment = s.eqM === m ? s.eq : 0;
      assert.equal(row.inflow, s.cash + receipts, `inflows, month ${m}`);
      assert.equal(row.outflow, supplier + s.run + equipment, `outflows, month ${m}`);
      assert.equal(row.net, row.inflow - row.outflow, `net cash flow, month ${m}`);
      assert.equal(row.open, i === 0 ? s.open : r[i - 1].close, `opening balance, month ${m}`);
      assert.equal(row.close, row.open + row.net, `closing balance, month ${m}`);
    }
  }
});

test('no credit cash and no supplier payment lands before its period is up', () => {
  for (const coll of [1, 2, 3]) {
    const r = rows(with_({ coll }));
    for (const row of r) {
      if (row.m <= coll) assert.equal(row.inflow, BASE.cash, `no credit receipts by month ${row.m} at ${coll}`);
      else assert.equal(row.inflow, BASE.cash + BASE.credit);
    }
  }
  for (const supp of [0, 1, 2]) {
    const r = rows(with_({ supp }));
    for (const row of r) {
      const paid = supp === 0 || row.m > supp;
      assert.equal(row.outflow, (paid ? BASE.mat : 0) + BASE.run + (row.m === BASE.eqM ? BASE.eq : 0), `supplier payment, month ${row.m}`);
    }
  }
});

/* ------------------------------------------------------------ the lag */
test('a receipt that lands after month 6 is still counted, and said out loud', () => {
  /* Six credit sales of £12,000: with a 2-month period the last two land in months 7 and 8. */
  const r = rows(BASE);
  const received = r.reduce((a, row) => a + (row.inflow - BASE.cash), 0);
  assert.equal(received, 4 * BASE.credit, 'four of the six credit sales are collected inside the window');
  const outstanding = BASE.credit * 6 - received;
  assert.equal(outstanding, 2 * BASE.credit, 'the other two are still owed when the forecast ends');
  assert.match(src, /after this forecast ends/, 'the caption says when they land');
  assert.match(src, /data-cf-late/, 'the caption is filled from the numbers');
});

test('a longer collection period deepens the shortfall and delays the recovery', () => {
  const two = closes(with_({ coll: 2 }));
  const three = closes(with_({ coll: 3 }));
  assert.deepEqual(two.slice(0, 2), three.slice(0, 2), 'months 1 and 2 are the same: no credit cash lands by then either way');
  for (let i = 2; i < 6; i += 1) assert.ok(three[i] <= two[i], `month ${i + 1} is no better with a 3-month period`);
  assert.ok(Math.min(...three) < Math.min(...two), 'the dip is deeper');
  assert.ok(three[5] < 0 && two[5] >= 0, 'and the balance has still not recovered in month 6');
});

/* ------------------------------------------------------------ the sentence */
test('the sentence names a cause taken from the numbers', () => {
  /* The verdict lives inside the model (it needs the DOM), so check the branches it can reach are all
     reachable from real settings: never negative, equipment, slow payers, and costs alone. */
  const never = rows(with_({ eq: 0 }));
  assert.ok(never.every(r => r.close >= 0));
  const slowOnly = rows(with_({ eq: 0, coll: 3, open: 0 }));
  assert.ok(slowOnly.some(r => r.close < 0), 'slow payers alone can empty the account');
  const costsOnly = rows(with_({ eq: 0, credit: 0, coll: 1, mat: 20000, run: 9000 }));
  assert.ok(costsOnly.some(r => r.close < 0), 'costs alone can empty the account');
  assert.match(src, /Cash stays positive all six months/);
  assert.match(src, /Cash runs out in month/);
  assert.match(src, /before your credit customers had paid you/);
  assert.match(src, /came to more than the cash that came in/);
});
