/* Formulas page "Test yourself" exercise.
 *
 * Guards the exercise contract:
 * 1. One complete statement stored as leaf figures; every total, balancing
 *    equity figure, ratio answer and worked line is computed from it, and each
 *    year balances on its own.
 * 2. The gaps are chosen from that complete data; changing a figure changes the
 *    answers and the workings.
 * 3. Ratio gaps reference formula cards 12–17 by number and take their formula
 *    text and units from the 17 cards, never retyping them.
 * 4. The page mounts the exercise directly below card 17, inside the page flow.
 * 5. Check marks every gap at once (tick / cross + correct value); Show working
 *    reveals the yellow panel, which starts hidden.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const site = new URL('../learn/site/', import.meta.url);
const FORMULAS = new URL('formulas.js', site);
const EXERCISE = new URL('formula-exercise.js', site);
const skip = !existsSync(EXERCISE) ? 'formula-exercise.js missing' : false;

function sandboxWithExercise() {
  const h = newSandbox();
  h.run(FORMULAS);
  h.run(EXERCISE);
  return h;
}

function mountExercise(def) {
  const h = sandboxWithExercise();
  const host = h.document.body.appendChild(h.document.createElement('div'));
  const stop = h.window.BizFormulaExercise.mount(host, def || h.window.BizFormulas.EXERCISE);
  return { h, host, stop };
}

function typeInto(host, letter, value) {
  const input = host.querySelector(`[data-fx-gap="${letter}"]`);
  assert.ok(input, `gap ${letter} has an input`);
  input.value = value;
  const ev = { type: 'input', target: input };
  const root = host.querySelector('[data-fx]');
  const fns = (root.listeners && root.listeners.input) || [];
  assert.ok(fns.length > 0, 'the exercise wires an input listener');
  fns.slice().forEach(fn => fn(ev));
  return input;
}

function click(el) {
  assert.ok(el, 'element to click exists');
  el.click();
}

/* ---------- 1. Complete statement, computed and balanced ---------- */
test('computes the complete statement and both years balance', { skip }, () => {
  const h = sandboxWithExercise();
  const api = h.window.BizFormulaExercise;
  const def = h.window.BizFormulas.EXERCISE;
  const m = api.compute(def, h.window.BizFormulas.FORMULAS);

  assert.deepEqual(Array.from(m.years), ['2024', '2025']);
  assert.deepEqual(Array.from(m.totals.totalNonCurrentAssets), [63, 71]);
  assert.deepEqual(Array.from(m.totals.totalCurrentAssets), [25, 29]);
  assert.deepEqual(Array.from(m.totals.totalAssets), [88, 100]);
  assert.deepEqual(Array.from(m.totals.totalCurrentLiabilities), [14, 17]);
  assert.deepEqual(Array.from(m.totals.totalNonCurrentLiabilities), [26, 30]);
  assert.deepEqual(Array.from(m.totals.totalLiabilities), [40, 47]);
  assert.deepEqual(Array.from(m.totals.netAssets), [48, 53]);
  assert.deepEqual(Array.from(m.totals.shareholdersEquity), [48, 53]);
  assert.deepEqual(Array.from(m.totals.capitalEmployed), [74, 83]);

  for (let i = 0; i < m.years.length; i++) {
    assert.equal(
      m.totals.totalAssets[i] - m.totals.totalLiabilities[i],
      m.totals.shareholdersEquity[i],
      `${m.years[i]} balances`,
    );
  }
});

/* ---------- 2. Answers and workings follow the figures ---------- */
test('answers and workings are computed from the data, not typed in', { skip }, () => {
  const h = sandboxWithExercise();
  const api = h.window.BizFormulaExercise;
  const def = JSON.parse(JSON.stringify(h.window.BizFormulas.EXERCISE));

  const before = api.compute(def, h.window.BizFormulas.FORMULAS);
  const gap = letter => Array.from(before.gaps).find(g => g.letter === letter);
  assert.equal(gap('C').expected, 100);
  assert.equal(gap('C').answerDisplay, '100');
  assert.match(gap('C').workingLines.join(' '), /71 \+ 29 = 100/);
  assert.equal(gap('K').answerDisplay, '32.5%');
  assert.match(gap('K').workingLines.join(' '), /53 \+ 30 = 83/);

  /* Change one stored figure: Buildings 2025 rises by 8. */
  def.data.nonCurrentAssets[0].values[1] += 8;
  const after = api.compute(def, h.window.BizFormulas.FORMULAS);
  const gapAfter = letter => Array.from(after.gaps).find(g => g.letter === letter);
  assert.equal(gapAfter('C').expected, 108, 'total assets follows the changed figure');
  assert.equal(gapAfter('C').answerDisplay, '108');
  assert.match(gapAfter('C').workingLines.join(' '), /79 \+ 29 = 108/);
  assert.equal(gapAfter('G').expected, 61, 'equity still balances');
  assert.equal(gapAfter('K').answerDisplay, '29.7%', 'ROCE follows the changed capital employed (27 / 91)');
  assert.equal(
    after.totals.totalAssets[1] - after.totals.totalLiabilities[1],
    after.totals.shareholdersEquity[1],
    'the statement still balances after the change',
  );
});

/* ---------- 3. Formula cards, units and source labels ---------- */
test('ratio gaps use cards 12–17 by number, with their own formula text and units', { skip }, () => {
  const h = sandboxWithExercise();
  const api = h.window.BizFormulaExercise;
  const F = h.window.BizFormulas.FORMULAS;
  const m = api.compute(h.window.BizFormulas.EXERCISE, F);
  const gaps = Array.from(m.gaps);

  assert.deepEqual(gaps.map(g => g.letter), ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']);

  const ratioGaps = gaps.filter(g => g.sourceType === 'card');
  assert.deepEqual(Array.from(new Set(ratioGaps.map(g => g.card.n))), [12, 13, 14, 15, 16, 17]);

  for (const gap of ratioGaps) {
    const card = F.find(f => f.n === gap.card.n);
    assert.ok(card, `card ${gap.card.n} exists among the 17`);
    assert.equal(gap.formula, card.expr, 'formula text is the card’s own expr, not retyped');
    assert.equal(gap.sourceLabel, `${card.n} ${card.name}`, 'gap names the card it came from');
    if (card.unit === '£') {
      assert.equal(gap.unitLabel, '£000', 'money cards use the statement’s £000 unit');
      assert.equal(gap.kind, 'money');
    } else if (card.unit === '%') {
      assert.equal(gap.unitLabel, '%');
      assert.equal(gap.kind, 'percent');
    } else if (card.unit === 'ratio') {
      assert.equal(gap.unitLabel, 'ratio');
      assert.equal(gap.kind, 'ratio');
    }
  }

  /* The statement subtotals are not among the 17 cards; they are labelled as
     statement totals rather than pretending to be a card. */
  const stmtGaps = gaps.filter(g => g.sourceType === 'statement');
  assert.ok(stmtGaps.length > 0, 'statement totals are lettered gaps');
  stmtGaps.forEach(g => {
    assert.equal(g.sourceLabel, 'Statement total');
    assert.equal(g.card, null);
  });

  /* Spot-check the computed ratio answers. */
  const byCard = n => gaps.find(g => g.card && g.card.n === n);
  assert.equal(byCard(12).expected, 12);
  assert.equal(byCard(12).answerDisplay, '12');
  assert.equal(byCard(13).answerDisplay, '16.4%');
  assert.equal(byCard(14).answerDisplay, '41.8%');
  assert.equal(byCard(15).answerDisplay, '32.5%');
  assert.equal(byCard(16).answerDisplay, '1.71 : 1');
  assert.equal(byCard(17).answerDisplay, '1.12 : 1');
});

test('checking accepts the card’s ratio forms and rejects wrong values', { skip }, () => {
  const h = sandboxWithExercise();
  const api = h.window.BizFormulaExercise;
  const m = api.compute(h.window.BizFormulas.EXERCISE, h.window.BizFormulas.FORMULAS);
  const gap = letter => Array.from(m.gaps).find(g => g.letter === letter);
  const L = gap('L'); // current ratio 1.71 : 1
  assert.equal(api.checkValue(L, '1.71'), true);
  assert.equal(api.checkValue(L, '1.71 : 1'), true);
  assert.equal(api.checkValue(L, '29 : 17'), true, 'an equivalent ratio is accepted');
  assert.equal(api.checkValue(L, '1.70'), false);
  const I = gap('I'); // profit margin 16.4%
  assert.equal(api.checkValue(I, '16.4'), true);
  assert.equal(api.checkValue(I, '16.4%'), true);
  assert.equal(api.checkValue(I, '16.3'), false);
  const C = gap('C'); // total assets 100 (£000)
  assert.equal(api.checkValue(C, '100'), true);
  assert.equal(api.checkValue(C, '100,000'), false, 'table answers are in £000');
});

test('rounding tolerance follows the precision the student typed (d decimal places → ±0.5 × 10^-d)', { skip }, () => {
  const h = sandboxWithExercise();
  const api = h.window.BizFormulaExercise;
  const m = api.compute(h.window.BizFormulas.EXERCISE, h.window.BizFormulas.FORMULAS);
  const gap = letter => Array.from(m.gaps).find(g => g.letter === letter);
  const I = gap('I'); // profit margin 16.4%
  const J = gap('J'); // gross profit margin 41.8%
  const K = gap('K'); // ROCE 32.5%
  const L = gap('L'); // current ratio 1.71 : 1
  const M = gap('M'); // acid test ratio 1.12 : 1
  const C = gap('C'); // total assets 100 (£000)

  /* A whole number (d = 0) may be off by up to 0.5: 42 passes against 41.8 and
     16 passes against 16.4. */
  assert.equal(api.checkValue(J, '42'), true, '42 passes against 41.8');
  assert.equal(api.checkValue(I, '16'), true, '16 passes against 16.4');
  assert.equal(api.checkValue(J, '41'), false, '41 is 0.8 from 41.8');
  assert.equal(api.checkValue(J, '43'), false, '43 is a full unit out from 41.8');
  assert.equal(api.checkValue(I, '17'), false, '17 is a full unit out from 16.4');

  /* One decimal place (d = 1) tightens the tolerance to 0.05. */
  assert.equal(api.checkValue(L, '1.7'), true, '1.7 passes against 1.71');
  assert.equal(api.checkValue(M, '1.1'), true, '1.1 passes against 1.12');
  assert.equal(api.checkValue(L, '1.8'), false, '1.8 is 0.1 from 1.71');
  assert.equal(api.checkValue(M, '1.2'), false, '1.2 is 0.1 from 1.12');

  /* ROCE: 51 is nowhere near 32.5 and is still rejected. */
  assert.equal(api.checkValue(K, '51'), false, '51 fails against 32.5');
  assert.equal(api.checkValue(K, '32.5'), true);

  /* The same rule holds for money gaps: within half a unit at d = 0, but not a
     full unit out, and more decimals are judged at their own precision. */
  assert.equal(api.checkValue(C, '100'), true);
  assert.equal(api.checkValue(C, '99'), false, '99 is a full unit out from 100');
  assert.equal(api.checkValue(C, '100.4'), false, '100.4 typed to 1 dp is 0.4 from 100, tolerance 0.05');
  assert.equal(api.checkValue(C, '100.0'), true);

  /* The tolerance does not swallow a wrong value typed to more decimals. */
  assert.equal(api.checkValue(I, '16.30'), false, '16.30 is 0.06 from 16.36');
  assert.equal(api.checkValue(I, '16.36'), true, '16.36 is within 0.005 of the true 16.3636…');
});

/* ---------- 4. Mounted on the Formulas page, below card 17 ---------- */
test('the Formulas page mounts the exercise after the 17th card, inside the page flow', { skip }, () => {
  const h = sandboxWithExercise();
  const host = h.document.body.appendChild(h.document.createElement('div'));
  const stop = h.window.BizFormulas.mount(host);

  const cards = host.querySelectorAll('[data-bf-card]');
  assert.equal(cards.length, 17, 'still exactly 17 formula cards');
  assert.equal(cards[16].getAttribute('data-n'), '17', 'the last card is card 17');

  const bf = host.querySelector('[data-bf]');
  const exercise = host.querySelector('[data-fx]');
  assert.ok(exercise, 'the exercise is rendered');
  assert.ok(exercise.classList.contains('panel'), 'the exercise uses the card panel style');
  assert.equal(exercise.querySelector('h2').textContent, 'Test yourself', 'heading reads Test yourself');
  assert.ok(bf.contains(exercise), 'it sits inside the existing Formulas page flow');

  /* It follows the groups (and therefore card 17) and is the last content in
     the Formulas block, above whatever footer the page has below it. */
  const kids = bf.children.map(n => n.getAttribute('data-bf-exercise') != null ? 'exercise' : n.className);
  assert.equal(kids[kids.length - 1], 'exercise', 'the exercise is the last block in .bf');
  assert.ok(bf.innerHTML.indexOf('data-bf-exercise') > bf.innerHTML.indexOf('data-bf-card'), 'it comes after the cards');

  const inputs = exercise.querySelectorAll('[data-fx-gap]');
  assert.equal(inputs.length, 13, 'every lettered cell is an input');
  assert.equal(exercise.querySelectorAll('[data-fx-cell]').length, 13);

  /* The computed statement lines carry their labels, and every gap row says
     where its answer comes from. */
  const rowText = id => exercise.querySelector(`[data-fx-row="${id}"]`).textContent;
  assert.match(rowText('totalNonCurrentAssets'), /Total non-current assets/);
  assert.match(rowText('totalCurrentAssets'), /Total current assets.*Statement total/);
  assert.match(rowText('totalAssets'), /Total assets.*Statement total/);
  assert.match(rowText('totalLiabilities'), /Total liabilities.*Statement total/);
  assert.match(rowText('netAssets'), /Total assets less total liabilities.*Statement total/);
  assert.doesNotMatch(rowText('netAssets'), /Capital employed/, 'the net-assets row is not renamed Capital employed');
  assert.match(rowText('shareholdersEquity'), /Shareholders equity.*Statement total/);
  assert.match(exercise.querySelector('[data-fx-ratio="profit-margin"]').textContent, /13\s*Profit margin/);
  assert.match(exercise.querySelector('[data-fx-ratio="roce"]').textContent, /15\s*ROCE/);

  if (typeof stop === 'function') stop();
});

/* ---------- 5. Check and Show working ---------- */
test('Check marks every gap at once; Show working reveals the hidden yellow panel', { skip }, () => {
  const { host } = mountExercise();
  const root = host.querySelector('[data-fx]');
  const work = host.querySelector('[data-fx-work]');
  const showBtn = host.querySelector('[data-fx-show]');

  assert.equal(work.hidden, true, 'the working panel starts hidden');
  assert.equal(showBtn.textContent, 'Show working');

  /* One right (C: total assets 100) and one wrong (H: working capital 12). */
  typeInto(host, 'C', '100');
  typeInto(host, 'H', '99');
  click(host.querySelector('[data-fx-check]'));

  const cellC = host.querySelector('[data-fx-cell="C"]');
  const cellH = host.querySelector('[data-fx-cell="H"]');
  assert.equal(cellC.querySelector('.fx-field').classList.contains('is-right'), true, 'right gap gets a tick');
  assert.equal(cellC.querySelector('[data-fx-fb="C"]').textContent, '✓');
  assert.equal(cellH.querySelector('.fx-field').classList.contains('is-wrong'), true, 'wrong gap gets a cross');
  assert.equal(cellH.querySelector('[data-fx-fb="H"]').textContent, '✗ 12', 'wrong gap shows the correct value');
  assert.equal(host.querySelector('[data-fx-status]').textContent, '1 of 13 correct');
  assert.equal(work.hidden, true, 'Check alone does not open the working panel');

  /* Editing clears that cell’s mark. */
  typeInto(host, 'H', '12');
  assert.equal(cellH.querySelector('[data-fx-fb="H"]').textContent, '');
  click(host.querySelector('[data-fx-check]'));
  assert.equal(cellH.querySelector('[data-fx-fb="H"]').textContent, '✓');

  /* Show working opens the panel with formula, substitution and answer. */
  click(showBtn);
  assert.equal(work.hidden, false, 'Show working reveals the panel');
  assert.equal(showBtn.textContent, 'Hide working');
  assert.equal(showBtn.getAttribute('aria-expanded'), 'true');
  assert.equal(root.classList.contains('is-working'), true);

  const itemC = host.querySelector('[data-fx-work-item="C"]');
  assert.ok(itemC, 'letter C has a working line');
  assert.match(itemC.querySelector('.fx-formula').textContent, /Total assets =/);
  assert.match(itemC.querySelector('.fx-subst').textContent, /71 \+ 29 = 100/);
  assert.match(itemC.querySelector('.fx-answer').textContent, /100/);
  assert.match(itemC.querySelector('.fx-src').textContent, /Statement total/);

  const itemI = host.querySelector('[data-fx-work-item="I"]');
  assert.match(itemI.querySelector('.fx-formula').textContent, /Profit margin = profit \/ revenue × 100/);
  assert.match(itemI.querySelector('.fx-src').textContent, /13 Profit margin/);
  assert.match(itemI.querySelector('.fx-subst').textContent, /27 ÷ 165 × 100 = 16\.4%/);
  assert.match(itemI.querySelector('.fx-answer').textContent, /16\.4%/);

  click(showBtn);
  assert.equal(work.hidden, true, 'the button toggles the panel back off');
  assert.equal(showBtn.textContent, 'Show working');
});

test('the whole exercise is in £000 with no dollar signs and no currency-mix note', { skip }, () => {
  const { host } = mountExercise();
  const root = host.querySelector('[data-fx]');
  assert.equal(root.querySelector('.fx-head-unit').textContent, '£000', 'exercise header reads £000');
  assert.equal(root.querySelector('.fx-lede').textContent.includes('£000'), true);
  assert.equal(root.querySelector('.fx-work-note'), null, 'the currency-mix note is gone');
  assert.equal(root.innerHTML.includes('$'), false, 'no dollar sign in the exercise markup');
  assert.equal(root.textContent.includes('$'), false, 'no dollar sign in the visible text');
  root.querySelectorAll('[data-fx-gap]').forEach(input => {
    const aria = input.getAttribute('aria-label');
    assert.equal(aria.includes('$'), false, 'aria label has no dollar sign');
    if (aria.endsWith('in £000')) assert.equal(aria.includes('£000'), true, 'money aria labels say £000');
    assert.equal(input.getAttribute('placeholder'), '?', 'placeholder has no currency');
  });
  assert.deepEqual(Array.from(root.querySelectorAll('.fx-suffix')).map(s => s.textContent),
    ['£000', '£000', '£000', '£000', '£000', '£000', '£000', '£000', '%', '%', '%', 'ratio', 'ratio']);

  /* Open the working panel: its header reads £000 and money lines are in £000 too. */
  click(root.querySelector('[data-fx-show]'));
  const work = root.querySelector('[data-fx-work]');
  assert.equal(work.hidden, false);
  assert.equal(work.querySelector('.fx-work-unit').textContent, '£000');
  assert.equal(work.textContent.includes('$'), false, 'no dollar sign in the reveal text');
  const itemC = root.querySelector('[data-fx-work-item="C"]');
  assert.match(itemC.querySelector('.fx-subst').textContent, /71 \+ 29 = 100/);
  assert.match(itemC.querySelector('.fx-answer').textContent, /Answer: 100/);
  assert.equal(work.querySelectorAll('.fx-subst').length > 0, true);
  work.querySelectorAll('.fx-subst, .fx-answer').forEach(el => {
    assert.equal(/\d{1,3},\d{3}/.test(el.textContent), false, 'workings are not in units of £');
  });
});

test('table headers, figures, ratio answers and both balances stay as they were', { skip }, () => {
  const { host } = mountExercise();
  const root = host.querySelector('[data-fx]');
  assert.equal(root.querySelector('thead').textContent.includes('2024 (£000)'), true);
  assert.equal(root.querySelector('thead').textContent.includes('2025 (£000)'), true);
  assert.equal(root.querySelector('thead').textContent.includes('$'), false);

  const m = sandboxWithExercise().window.BizFormulaExercise.compute(
    sandboxWithExercise().window.BizFormulas.EXERCISE,
    sandboxWithExercise().window.BizFormulas.FORMULAS);
  assert.deepEqual(Array.from(m.totals.totalAssets), [88, 100]);
  assert.deepEqual(Array.from(m.totals.totalLiabilities), [40, 47]);
  assert.deepEqual(Array.from(m.totals.shareholdersEquity), [48, 53]);
  assert.deepEqual(Array.from(m.ratioRows[0].cells).map(c => c.display), ['11', '12']);
  assert.equal(m.ratioRows[0].cells[1].gap.letter, 'H');
  assert.deepEqual(Array.from(m.ratioRows.slice(0, 6)).map(r => r.cells[0].display),
    ['11', '15.0%', '40.0%', '28.4%', '1.79 : 1', '1.21 : 1']);
  const gap = letter => Array.from(m.gaps).find(g => g.letter === letter);
  assert.equal(gap('C').expected, 100);
  assert.equal(gap('G').expected, 53);
});

test('the page stylesheet ships the exercise classes and the yellow panel', { skip }, () => {
  const css = readFileSync(new URL('formula-exercise.css', site), 'utf8');
  assert.match(css, /\.fx\b/);
  assert.match(css, /\.fx-work\[hidden\]\s*\{\s*display:\s*none\s*!important/);
  assert.match(css, /--gold/);
  assert.match(css, /@media \(max-width: 560px\)/);
});
