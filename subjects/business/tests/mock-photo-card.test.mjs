/* The handwritten-photo button inside a mock exam.
 *
 * learn/site/biz-photo-answer.js is shared: one delegated document click
 * handler finds the answer card with
 *   button.closest('[data-wq], [data-ec-answer], [data-bt-part], [data-bt-answer]')
 * and then takes that card's textarea. On the practice page the card is the
 * [data-wq] question box, so it works. The mock exam answer card is a bare
 * <div class="bt-part"> whose textarea carried data-bt-part, so the attribute
 * was on a sibling of the button, not on an ancestor: closest() found nothing
 * and the shared script could not locate the answer box. It only worked because
 * tools.js has its own copy of the handler, which is exactly the kind of
 * duplication that silently rots.
 *
 * The card now carries the part id too, so the shared script finds it. These
 * checks pin that contract; the browser run that accompanies the commit proved
 * it end to end (card found, textarea found, transcript confirmed into the box).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const tools = read('learn/site/tools.js');
const photo = read('learn/site/biz-photo-answer.js');
const practice = read('learn/site/practice.js');

test('the shared photo script locates an answer card by data-bt-part', () => {
  const selector = /button\.closest\('([^']+)'\)/.exec(photo);
  assert.ok(selector, 'the delegated handler still uses closest()');
  assert.match(selector[1], /\[data-bt-part\]/, 'the mock card attribute is part of the selector');
  assert.match(selector[1], /\[data-wq\]/, 'the practice card is still covered');
  assert.match(photo, /const answer = card\.querySelector\('textarea'\)/, 'it reads the card textarea');
});

test('the mock answer card carries the part id on the card, not only the textarea', () => {
  /* The wrapper opening tag and the textarea inside it must use the same id, so
   * closest() resolves to the wrapper and querySelector('textarea') resolves to
   * that part's box. */
  const card = /<div class="bt-part" data-bt-part="\$\{esc\(p\.id\)\}">/.exec(tools);
  assert.ok(card, 'the mock exam answer card renders <div class="bt-part" data-bt-part="${esc(p.id)}">');
  assert.match(tools, /<textarea class="bt-ta" data-bt-part="\$\{esc\(p\.id\)\}"/, 'the textarea keeps the same id');
  /* One card per part: the map is over q.parts, so a multi-part question gets
   * one wrapper (and one button) per part. */
  const mapStart = tools.indexOf('${q.parts.map(p => `<div class="bt-part" data-bt-part=');
  assert.ok(mapStart > -1, 'the card is rendered per part');
  const seg = tools.slice(mapStart, mapStart + 1600);
  assert.match(seg, /BizPhotoAnswer\.markup\(\)/, 'the photo button is inside that per-part card');
});

test('the practice page card is unchanged', () => {
  assert.match(practice, /BizPhotoAnswer\?\.markup\(\)/, 'practice still renders the button');
  assert.match(practice, /data-photo-answer/, 'practice still handles the button');
  /* practice cards are [data-wq] wrappers, which the shared selector matches */
  assert.match(practice, /class="wq-card"|data-wq=/, 'practice question cards are data-wq');
});

test('a read-only review card never offers the photo button', () => {
  /* The finished-exam review reuses .bt-part for layout but renders a static
     answer box; it must not gain a button or the data-bt-part id. */
  const review = tools.slice(tools.indexOf('function drawFinished'), tools.indexOf('function drawSelect'));
  assert.ok(review.length > 500, 'the review renderer was found');
  assert.doesNotMatch(review, /BizPhotoAnswer/, 'the review shows no photo button');
  assert.doesNotMatch(review, /data-bt-part=/, 'the review card carries no editable part id');
});
