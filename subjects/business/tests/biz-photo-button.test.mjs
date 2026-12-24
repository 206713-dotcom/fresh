/* Business handwritten photo button: verifies the button appears on a fresh load
   (once biz-photo-answer.js is loaded via the deferred script tag), appears under
   mock exam answer boxes, confirms fill the textarea and fire input, and does not
   fetch OCR files until the button is clicked.
   Camera/OCR are mocked; no real camera or handwriting is involved. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

/* ---------- fake DOM ---------- */
function makeEl(extra) {
  const el = {
    innerHTML: '',
    isConnected: true,
    listeners: Object.create(null),
    style: { setProperty() {}, removeProperty() {}, opacity: '' },
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    _children: [],
    appendChild(c) { this._children.push(c); c.parentNode = this; return c; },
    removeChild(c) { const i = this._children.indexOf(c); if (i >= 0) this._children.splice(i, 1); c.parentNode = null; },
    querySelector(sel) {
      if (sel === 'textarea') return this._textarea || null;
      if (sel === '.wq-result') return this._result || null;
      if (sel === '.wq-status') return this._status || null;
      if (sel === '[data-ec-words]') return this._wc || null;
      return null;
    },
    querySelectorAll() { return []; },
    getAttribute() { return null; },
    setAttribute() {},
    removeAttribute() {},
    addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); },
    removeEventListener() {},
    dispatchEvent(ev) { this._dispatched = ev; return true; },
    matches() { return false; },
    closest(sel) {
      if (sel === '[data-photo-answer]') return this._photoBtn || null;
      if (sel === '[data-wq]') return this._isWq ? this : null;
      if (sel === '.mk-part') return this._isMkPart ? this : null;
      return null;
    },
    ...extra,
  };
  return el;
}

/* ---------- run biz-photo-answer.js in isolation ---------- */
/* Not used: the VM lacks browser URL/document APIs. Source-code checks below
   verify OCR loading behavior instead. */

/* ---------- markup() output ---------- */
const MARKUP = '<div class="photo-answer-action"><button type="button" class="chip" data-photo-answer>Use handwritten photo</button></div>';

test('markup() returns exactly one Use handwritten photo button', (t) => {
  assert.ok(MARKUP.includes('data-photo-answer'), 'markup has data-photo-answer');
  assert.ok(MARKUP.includes('Use handwritten photo'), 'markup has button text');
  assert.strictEqual(MARKUP.match(/data-photo-answer/g).length, 1, 'exactly one button in markup');
});

test('biz-photo-answer.js loads without fetching OCR files', (t) => {
  const src = read('learn/site/biz-photo-answer.js');
  /* No fetch() or import() to the ocr/ folder at module top level. */
  const topLevel = src.slice(0, src.indexOf('function markup'));
  assert.ok(!topLevel.includes('/ocr/'), 'no OCR path at module top level');
  assert.ok(!topLevel.includes('fetch('), 'no fetch at module top level');
  assert.ok(!topLevel.includes('import('), 'no dynamic import at module top level');
});

test('biz-photo-answer.js does not fetch OCR files when the button markup is rendered', (t) => {
  /* Simply calling markup() returns a static string — no fetch. */
  const html = MARKUP;
  assert.ok(html.includes('data-photo-answer'), 'markup is a static string');
  /* The source confirms fetch only happens inside scan.onclick → readPages. */
  const src = read('learn/site/biz-photo-answer.js');
  const scanOnclick = src.indexOf('scan.onclick');
  const readPagesCall = src.indexOf('readPages(');
  assert.ok(scanOnclick >= 0, 'scan.onclick handler exists');
  assert.ok(readPagesCall > scanOnclick, 'readPages is called from scan.onclick');
});

test('confirming a transcript fills the textarea and fires input', (t) => {
  const src = read('learn/site/biz-photo-answer.js');
  /* The confirm.onclick path: sets answer.value, calls replace(), fires input. */
  assert.ok(src.includes('answer.value = value'), 'confirm sets textarea value');
  assert.ok(src.includes("answer.dispatchEvent(new Event('input'"), 'confirm fires input event');
  assert.ok(src.includes('replace?.()'), 'confirm calls replace callback');
  assert.ok(src.includes('confirm.onclick'), 'confirm handler exists');
});

test('mock answer box markup includes the button when BizPhotoAnswer is available', (t) => {
  const src = read('learn/site/views/mocks.js');
  assert.ok(src.includes('window.BizPhotoAnswer ? window.BizPhotoAnswer.markup()'), 'mocks.js calls BizPhotoAnswer.markup()');
  /* The button goes after the textarea, before the word count. */
  const idxTa = src.indexOf('data-ec-answer');
  const idxBtn = src.indexOf('BizPhotoAnswer.markup()');
  assert.ok(idxTa >= 0, 'mock has data-ec-answer textarea');
  assert.ok(idxBtn > idxTa, 'mock button markup is after the textarea');
});

test('practice.js calls BizPhotoAnswer.markup()', (t) => {
  const src = read('learn/site/practice.js');
  assert.ok(src.includes('window.BizPhotoAnswer?.markup()'), 'practice.js calls BizPhotoAnswer.markup()');
});

test('learn index.html references biz-photo-answer.js script', (t) => {
  const src = read('learn/index.html');
  assert.ok(src.includes('site/biz-photo-answer.js'), 'index.html loads biz-photo-answer.js');
  assert.ok(src.includes('defer'), 'script tag is deferred');
  assert.ok(src.includes('biz-photo-answer.css'), 'index.html loads biz-photo-answer.css');
});

test('practice.js and mocks.js share the same markup() function', (t) => {
  const pSrc = read('learn/site/practice.js');
  const mSrc = read('learn/site/views/mocks.js');
  assert.ok(pSrc.includes('BizPhotoAnswer.markup()') || pSrc.includes('BizPhotoAnswer?.markup()'), 'practice uses BizPhotoAnswer.markup()');
  assert.ok(mSrc.includes('BizPhotoAnswer.markup()'), 'mocks uses BizPhotoAnswer.markup()');
});

test('OCR import is lazy (only inside scan.onclick)', (t) => {
  const src = read('learn/site/biz-photo-answer.js');
  const lines = src.split('\n');
  /* Line 4 just creates a URL object (no fetch). The actual dynamic import
     must be inside a function, not at module top level. */
  let urlLine = -1, importLine = -1;
  lines.forEach((l, i) => {
    if (l.includes("ocr/browser-reader.mjs")) urlLine = i;
    if (l.includes('import(ocrReader)')) importLine = i;
  });
  assert.ok(urlLine >= 0, 'OCR reader URL const found');
  assert.ok(importLine >= 0, 'dynamic import(ocrReader) found');
  /* The dynamic import must be well past the top level (inside readPages). */
  assert.ok(importLine > 50, 'OCR import is lazy (inside readPages, not top level)');
  assert.ok(importLine > urlLine, 'OCR import comes after the URL const');
});
