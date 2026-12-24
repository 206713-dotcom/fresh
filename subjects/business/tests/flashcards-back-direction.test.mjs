/* Business flashcards: Back button (with grade undo) and the Show direction selector.
 *
 * Guards the contract:
 * 1. Back sits first in the controls row under the study card, left of Again,
 *    and is disabled (not hidden) when there is no previous card.
 * 2. Going back returns to the previous card unflipped, the counter follows, and
 *    the grade written when moving on is undone: a card never ends up with two
 *    reviews from one pass, and due / mastered / progress figures go back to
 *    where they were. Left arrow does the same as Back.
 * 3. Show (Term first / Definition first) sits beside the deck dropdown, defaults
 *    to Term first, is remembered between visits, and only swaps the two sides
 *    of the study card: flip, ANSWER label, ratings, counts, review records and
 *    the All cards grid behave exactly as before.
 * 4. Both are opt-in options passed from Business; other subjects' flashcards
 *    (which do not pass them) render neither control.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const CARDS_JS = new URL('../../fresh-cards.js', import.meta.url);

const CARDS = [
  { id: 'g1', front: 'Break-even', back: 'The output where total revenue equals total cost.', deck: 's1', where: 'Section 1 · 1.1 Business activity', link: '#s1' },
  { id: 'g2', front: 'Cash flow', back: 'The money moving in and out of a business.', deck: 's1', where: 'Section 1 · 1.2 Cash flow', link: '#s1' },
  { id: 'g3', front: 'Margin of safety', back: 'Output above break-even output.', deck: 's2', where: 'Section 2 · 2.1 Costs', link: '#s2' },
];
const DECKS = [
  { key: 's1', label: 'Section 1', short: 'Section 1', hue: 'var(--ch1)' },
  { key: 's2', label: 'Section 2', short: 'Section 2', hue: 'var(--ch2)' },
];

function mountCards(opts = {}, seed = {}) {
  const h = newSandbox(seed);
  const keys = [];
  h.sandbox.addEventListener = (t, fn) => { if (t === 'keydown') keys.push(fn); };
  h.sandbox.removeEventListener = (t, fn) => { const i = keys.indexOf(fn); if (i > -1) keys.splice(i, 1); };
  h.run(CARDS_JS);
  h.document.activeElement = h.document.body;
  const host = h.document.body.appendChild(h.document.createElement('div'));
  const stop = h.window.FreshCards.mount(host, Object.assign({ storeKey: 'biz.cards', cards: CARDS, decks: DECKS, back: true, dirKey: 'biz.cards.dir' }, opts));
  return { h, host, stop, keys };
}

const storeOf = h => JSON.parse(h.localStorage.getItem('biz.cards') || '{}');
const stage = host => host.querySelector('.fcx-stage').textContent;
const face = host => host.querySelector('.fcx-big p').textContent;
const count = host => host.querySelector('.fcx-count').textContent;
const progress = host => host.querySelector('.fcx-progress').textContent;
const click = (host, sel) => { const el = host.querySelector(sel); assert.ok(el, `found ${sel}`); el.click(); return el; };
const change = (host, sel, value) => {
  const el = host.querySelector(sel); assert.ok(el, `found ${sel}`);
  el.value = value;
  (host.listeners.change || []).forEach(fn => fn({ target: el }));
};
const press = (keys, key) => keys.forEach(fn => fn({ key, preventDefault() {} }));

test('Back is first in the controls row, left of Again, and looks disabled when there is no previous card', () => {
  const { host } = mountCards();
  const back = host.querySelector('[data-back]');
  assert.ok(back, 'Back button is rendered');
  assert.equal(back.textContent, 'Back');
  assert.ok(back.classList.contains('fcx-r'), 'same pill class as Again / Hard / Good / Easy');
  assert.ok(back.hasAttribute('disabled'), 'disabled on the first card');
  assert.equal(host.querySelector('.fcx-rate').children[0], back, 'first control in the row');
  click(host, '[data-flip]');
  const labels = host.querySelectorAll('.fcx-rate button').map(b => b.textContent);
  assert.deepEqual(labels, ['Back', 'Again', 'Hard', 'Good', 'Easy', 'Next card'], 'Back sits to the left of Again');
  assert.equal(host.querySelectorAll('.fcx-rate .fcx-r')[0], host.querySelector('[data-back]'), 'Back shares the rating pill shape');
});

test('other subjects (no opt-in) get neither Back nor the Show selector', () => {
  const { host } = mountCards({ back: false, dirKey: '' });
  assert.equal(host.querySelector('[data-back]'), null);
  assert.equal(host.querySelector('[data-dir]'), null);
  assert.equal(host.querySelector('[data-deck]') !== null, true);
});

test('Back undoes the grade written when moving on, so counts return and re-grading replaces it', () => {
  const { h, host } = mountCards();
  const p0 = progress(host), c0 = count(host);
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.match(stage(host), /Break-even/);

  click(host, '[data-flip]');
  assert.match(stage(host), /ANSWER · 1 \/ 3/);
  click(host, '[data-rate="Good"]');
  let R = storeOf(h);
  assert.equal(R.g1.rating, 'Good');
  assert.equal(R.g1.repetitions, 1);
  assert.match(stage(host), /QUESTION · 2 \/ 3/);
  assert.match(stage(host), /Cash flow/);
  assert.notEqual(progress(host), p0, 'grading moved the progress figures');
  assert.equal(host.querySelector('[data-back]').hasAttribute('disabled'), false);

  click(host, '[data-back]');
  assert.match(stage(host), /QUESTION · 1 \/ 3/, 'counter follows back to the first card');
  assert.match(stage(host), /Break-even/);
  assert.equal(host.querySelector('.fcx-big').classList.contains('is-back'), false, 'shown unflipped');
  assert.equal('g1' in storeOf(h), false, 'the new-card grade was removed');
  assert.equal(progress(host), p0, 'mastered / learning / new / due and the bars are back to before');
  assert.equal(count(host), c0);
  assert.ok(host.querySelector('[data-back]').hasAttribute('disabled'), 'disabled again with no previous card');

  click(host, '[data-flip]');
  click(host, '[data-rate="Easy"]');
  R = storeOf(h);
  assert.equal(R.g1.rating, 'Easy', 're-grading replaces the grade');
  assert.equal(R.g1.repetitions, 1, 'one review, not two');
  const expected = h.window.FreshCards.schedule(undefined, 'Easy', R.g1.last);
  assert.equal(R.g1.days, expected.days);
  assert.equal(R.g1.due, expected.due);
  const p1 = progress(host);
  assert.notEqual(p1, p0);
});

test('Back restores an earlier saved record exactly', () => {
  const earlier = { days: 2, due: 9999999999999, rating: 'Good', repetitions: 3, last: 1000 };
  const { h, host } = mountCards({}, { 'biz.cards': { g1: earlier } });
  const p0 = progress(host);
  click(host, '[data-flip]');
  click(host, '[data-rate="Easy"]');
  assert.equal(storeOf(h).g1.repetitions, 4);
  assert.notEqual(progress(host), p0, 'Easy moves the card to mastered');
  click(host, '[data-back]');
  assert.deepEqual(storeOf(h).g1, earlier, 'the saved record is back as it was');
  assert.equal(progress(host), p0);
});

test('Back after Next card returns to the previous card without touching the records', () => {
  const { h, host } = mountCards();
  const p0 = progress(host);
  click(host, '[data-next]');
  assert.match(stage(host), /QUESTION · 2 \/ 3/);
  assert.equal(host.querySelector('[data-back]').hasAttribute('disabled'), false, 'Next card is a previous card too');
  click(host, '[data-back]');
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.match(stage(host), /Break-even/);
  assert.deepEqual(storeOf(h), {});
  assert.equal(progress(host), p0);
  assert.ok(host.querySelector('[data-back]').hasAttribute('disabled'));
});

test('Left arrow does the same as Back', () => {
  const { h, host, keys } = mountCards();
  const p0 = progress(host);
  click(host, '[data-flip]');
  click(host, '[data-rate="Good"]');
  assert.match(stage(host), /QUESTION · 2 \/ 3/);
  press(keys, 'ArrowLeft');
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.match(stage(host), /Break-even/);
  assert.equal('g1' in storeOf(h), false);
  assert.equal(progress(host), p0);
  press(keys, 'ArrowLeft'); // nothing left to undo
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.deepEqual(storeOf(h), {});
});

test('stepping back through several cards undoes each grade once and never double counts', () => {
  const { h, host } = mountCards();
  const p0 = progress(host);
  click(host, '[data-flip]'); click(host, '[data-rate="Good"]');
  click(host, '[data-flip]'); click(host, '[data-rate="Hard"]');
  assert.match(stage(host), /QUESTION · 3 \/ 3/);
  let R = storeOf(h);
  assert.equal(R.g1.rating, 'Good'); assert.equal(R.g2.rating, 'Hard');

  click(host, '[data-back]');
  assert.match(stage(host), /QUESTION · 2 \/ 3/);
  R = storeOf(h);
  assert.equal('g2' in R, false, 'g2 grade undone');
  assert.equal(R.g1.rating, 'Good', 'g1 grade kept');

  click(host, '[data-flip]'); click(host, '[data-rate="Good"]');
  R = storeOf(h);
  assert.equal(R.g2.rating, 'Good');
  assert.equal(R.g2.repetitions, 1, 'one review from one pass');

  click(host, '[data-back]');
  click(host, '[data-back]');
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.deepEqual(storeOf(h), {});
  assert.equal(progress(host), p0);
  assert.ok(host.querySelector('[data-back]').hasAttribute('disabled'));
});

test('changing deck clears the Back history', () => {
  const { h, host } = mountCards();
  click(host, '[data-flip]'); click(host, '[data-rate="Good"]');
  assert.match(stage(host), /QUESTION · 2 \/ 3/);
  change(host, '[data-deck]', 's2');
  assert.match(stage(host), /QUESTION · 1 \/ 1/);
  assert.match(stage(host), /Margin of safety/);
  assert.ok(host.querySelector('[data-back]').hasAttribute('disabled'), 'no previous card in the new deck');
  assert.equal(storeOf(h).g1.rating, 'Good');
});

test('Show selector sits beside the deck dropdown and defaults to Term first', () => {
  const { h, host } = mountCards();
  const row = host.querySelector('.fcx-study .fcx-row');
  const dir = host.querySelector('[data-dir]');
  assert.ok(dir, 'direction selector is rendered');
  assert.ok(row.contains(host.querySelector('[data-deck]')), 'deck dropdown in the same row');
  assert.ok(row.contains(dir), 'selector sits in the same row as the deck dropdown');
  assert.equal(host.querySelector('.fcx-dirlbl span').textContent, 'Show');
  const opts = dir.querySelectorAll('option').map(o => [o.getAttribute('value'), o.textContent]);
  assert.deepEqual(opts, [['term', 'Term first'], ['def', 'Definition first']]);
  assert.equal(dir.value, 'term', 'Term first by default');
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.equal(face(host), 'Break-even');
  click(host, '[data-flip]');
  assert.match(stage(host), /ANSWER · 1 \/ 3/);
  assert.equal(face(host), 'The output where total revenue equals total cost.');
  assert.equal(h.localStorage.getItem('biz.cards.dir'), null, 'nothing saved until the student chooses');
});

test('Definition first swaps the two sides of the study card only and is remembered', () => {
  const { h, host } = mountCards();
  const p0 = progress(host);
  change(host, '[data-dir]', 'def');
  assert.equal(h.localStorage.getItem('biz.cards.dir'), 'def', 'choice is saved');
  assert.match(stage(host), /QUESTION · 1 \/ 3/);
  assert.equal(face(host), 'The output where total revenue equals total cost.', 'front is the definition');
  click(host, '[data-flip]');
  assert.match(stage(host), /ANSWER · 1 \/ 3/);
  assert.equal(face(host), 'Break-even', 'back is the term');
  assert.equal(progress(host), p0, 'counts do not move when the direction changes');

  // flip, ratings and records behave the same, keyed by the same card
  click(host, '[data-rate="Good"]');
  const R = storeOf(h);
  assert.equal(R.g1.rating, 'Good');
  assert.equal(R.g1.repetitions, 1);
  assert.match(stage(host), /QUESTION · 2 \/ 3/);
  assert.match(stage(host), /The money moving in and out of a business\./, 'next card also opens on the definition');

  // the All cards grid still shows term plus section
  const tile = host.querySelector('[data-tile="g1"]');
  assert.equal(tile.querySelector('b').textContent, 'Break-even');
  assert.equal(tile.querySelector('.fcx-back').textContent, 'The output where total revenue equals total cost.');
  assert.match(tile.textContent, /Section 1 · 1\.1 Business activity/);

  // remembered on the next visit
  const again = mountCards({}, { 'biz.cards.dir': 'def', 'biz.cards': R });
  assert.equal(again.host.querySelector('[data-dir]').value, 'def');
  assert.match(stage(again.host), /The output where total revenue equals total cost\./, 'reopens definition first');
  assert.equal(again.host.querySelector('[data-tile="g1"] b').textContent, 'Break-even', 'grid unchanged on the next visit too');

  // switching back restores term first on the card being studied
  change(host, '[data-dir]', 'term');
  assert.equal(h.localStorage.getItem('biz.cards.dir'), 'term');
  assert.equal(face(host), 'Cash flow');
});

test('Business wires both options and ships the new styles', () => {
  const app = read('../learn/site/app.js');
  assert.match(app, /FreshCards\.mount\(view, \{[^}]*back: true[^}]*dirKey: 'biz\.cards\.dir'/);
  const html = read('../learn/index.html');
  assert.match(html, /fresh-cards\.js\?v=5/);
  const css = read('../learn/site/biz.css');
  assert.match(css, /\.fcx-r\.back:disabled/);
  assert.match(css, /\.fcx-dirlbl[^}]*white-space:\s*nowrap/);
});
