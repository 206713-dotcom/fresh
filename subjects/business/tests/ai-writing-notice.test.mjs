/* "Looks pasted / written by an AI tool" notice on the Business practice page.
 *
 * The trigger is HOW the answer arrived in the textarea during this visit
 * (pasted characters vs typed, typing speed). Writing style may only strengthen
 * a borderline paste signal and never shows the note on its own. The note never
 * changes the mark, and text already in the box (a saved draft or an answer
 * re-opened from history) does not count as pasted.
 *
 * Runs the REAL learn/site/practice.js in a VM with a permissive fake DOM and
 * uses the functions it exports on window.BizPractice. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../learn/site/practice.js', import.meta.url), 'utf8');

/* Anything the script touches at load time (document, head, matchMedia...) is a no-op. */
function permissive() {
  const fn = function () { return proxy; };
  const proxy = new Proxy(fn, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return () => '';
      if (k === 'length') return 0;
      if (k === 'then') return undefined;
      return proxy;
    },
    apply() { return proxy; }, construct() { return proxy; }, set() { return true; }
  });
  return proxy;
}
const store = new Map();
const windowObj = { addEventListener() {}, removeEventListener() {}, location: { protocol: 'https:', hash: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
const sandbox = {
  window: windowObj, document: permissive(), navigator: { userAgent: 'test' },
  localStorage: { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
  setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {}, console, Date, JSON, Math, Promise, Object, Array, String, Number, RegExp, Map, Set, WeakMap,
  MutationObserver: function () { return { observe() {}, disconnect() {} }; }, requestAnimationFrame: () => 0
};
windowObj.window = windowObj;
runInNewContext(source, sandbox, { filename: 'practice.js' });
sandbox.EC = windowObj.EC; /* the script reads EC as a global as well as window.EC */
const P = windowObj.BizPractice;

/* An answer that "looks like AI" by style: Additionally/Furthermore/Moreover/In
 * conclusion, em dashes, three even paragraphs, no slips. */
const AI_STYLE = [
  'Issuing ordinary shares provides permanent capital that never has to be repaid — a significant advantage for a bakery with only $70,000 in cash. Additionally, dividends are discretionary, which preserves liquidity when trading conditions weaken and protects the business from compulsory cash outflows.',
  'Furthermore, a 10-year bank loan would avoid diluting ownership and spread the cost of the ovens over time. Moreover, at 6% the annual interest expense of $36,000 would reduce profit and raise gearing — increasing the risk of insolvency if the ovens underperform.',
  'In conclusion, equity finance is the more suitable option for Harrowfield Bakery. Ultimately, the flexibility of withholding dividends outweighs the dilution of control, provided that existing shareholders are able to raise the required $600,000 in full.'
].join('\n\n');

/* Feed text as events: typed one character at a time at `cps`, or one paste. */
function typeInto(rec, text, cps, start = 1000) {
  let t = start;
  for (let i = 1; i <= text.length; i++) { t += 1000 / cps; P.recordInput(rec, { inputType: 'insertText', len: i, t }); }
  return rec;
}
function pasteInto(rec, text, before = 0, t = 5000) {
  return P.recordInput(rec, { inputType: 'insertFromPaste', len: before + text.length, t });
}

test('a long answer that was mostly pasted shows the friendly note', () => {
  const rec = pasteInto(P.newProvenance(0), AI_STYLE);
  const check = P.writingCheck(rec, AI_STYLE);
  assert.equal(check.show, true);
  assert.equal(check.reason, 'pasted');
  const html = P.resultHtml({ totalScore: 6, maxMarks: 8, level: 'Level 2 (4–6 marks)', aoBreakdown: {}, strengths: [], improvements: [] }, { mark_value: 8, model_answer: '' }, check);
  assert.match(html, /looks like it was pasted in or written by an AI tool/);
  assert.match(html, /try the next one yourself/);
  assert.doesNotMatch(html, /cheat|dishonest|caught/i, 'non-accusing wording');
});

test('a paste is also caught by the browser paste event when inputType is missing', () => {
  const rec = P.newProvenance(0);
  rec.pendingPaste = true; /* set by the textarea paste listener */
  P.recordInput(rec, { inputType: undefined, len: AI_STYLE.length, t: 2000 });
  assert.equal(P.writingCheck(rec, AI_STYLE).show, true);
});

test('text that appeared far faster than anyone types (sustained) shows the note', () => {
  const rec = typeInto(P.newProvenance(0), AI_STYLE, 40);
  const check = P.writingCheck(rec, AI_STYLE);
  assert.equal(check.show, true);
  assert.equal(check.reason, 'fast');
  assert.ok(check.cps > 15);
});

test('a typed answer with "AI-ish" style never shows the note (style alone is not evidence)', () => {
  const rec = typeInto(P.newProvenance(0), AI_STYLE, 5);
  const check = P.writingCheck(rec, AI_STYLE);
  assert.ok(check.style >= 2, 'the sample really is AI-ish by style');
  assert.equal(check.show, false);
  assert.equal(P.resultHtml({ totalScore: 6, maxMarks: 8, aoBreakdown: {}, strengths: [], improvements: [] }, { mark_value: 8 }, check).includes('AI tool'), false);
});

test('a fast typist (about 10 characters a second) is not flagged', () => {
  assert.equal(P.writingCheck(typeInto(P.newProvenance(0), AI_STYLE, 10), AI_STYLE).show, false);
});

test('a short paste (a quoted figure or one sentence) shows no note', () => {
  const quote = 'Harrowfield has $70,000 in cash and $300,000 of current liabilities.';
  let rec = pasteInto(P.newProvenance(0), quote);
  assert.equal(P.writingCheck(rec, quote).show, false, 'short answer, all pasted');
  /* a long typed answer with one short pasted quote */
  rec = typeInto(P.newProvenance(0), AI_STYLE, 5);
  P.recordInput(rec, { inputType: 'insertFromPaste', len: AI_STYLE.length + quote.length, t: 9e6 });
  assert.equal(P.writingCheck(rec, AI_STYLE + quote).show, false, 'mostly typed');
});

test('a saved answer re-opened from history (already in the box) does not trigger it', () => {
  /* the box opens with the saved text: no input events, so nothing is pasted or typed now */
  const rec = P.newProvenance(AI_STYLE.length);
  assert.equal(P.writingCheck(rec, AI_STYLE).show, false);
  /* the student adds one typed sentence and marks again */
  const extra = ' I would also check the bakery cash flow forecast.';
  typeInto(rec, extra, 5);
  rec.prevLen = AI_STYLE.length; /* events continue from the saved length */
  assert.equal(P.writingCheck(rec, AI_STYLE + extra).show, false);
});

test('style can only strengthen a borderline paste signal', () => {
  /* about half pasted: shown only because the style also points the same way */
  const half = AI_STYLE.slice(0, Math.floor(AI_STYLE.length / 2));
  const rec = typeInto(P.newProvenance(0), AI_STYLE.slice(half.length), 5);
  P.recordInput(rec, { inputType: 'insertFromPaste', len: AI_STYLE.length, t: 9e6 });
  assert.equal(P.writingCheck(rec, AI_STYLE).reason, 'pasted+style');
  const plain = AI_STYLE.replace(/Additionally, |Furthermore, |Moreover, |In conclusion, |Ultimately, /g, '').replace(/ — /g, ', ').replace(/\n\n/g, ' ');
  const rec2 = typeInto(P.newProvenance(0), plain.slice(Math.floor(plain.length / 2)), 5);
  P.recordInput(rec2, { inputType: 'insertFromPaste', len: plain.length, t: 9e6 });
  assert.equal(P.writingCheck(rec2, plain + ' i think').show, false, 'same paste share, ordinary style: no note');
});

test('the note never changes the mark', () => {
  const r = { totalScore: 5, maxMarks: 8, level: 'Level 2 (4–6 marks)', aoBreakdown: { ao1: { score: 2, max: 2 } }, strengths: [], improvements: [] };
  const withNote = P.resultHtml(r, { mark_value: 8 }, P.writingCheck(pasteInto(P.newProvenance(0), AI_STYLE), AI_STYLE));
  const without = P.resultHtml(r, { mark_value: 8 });
  assert.equal(r.totalScore, 5);
  assert.match(withNote, /<b>5<\/b><span>\/ 8<\/span>/);
  assert.equal(withNote.replace(/<p class="hm-note wr-ai-note"[\s\S]*?<\/p>/, ''), without);
});

test('select-all + paste over a saved answer counts the whole clipboard as pasted', () => {
  const saved = 'My own earlier answer about bank loans and shares, written by me last week.'.repeat(4);
  const rec = P.newProvenance(saved.length); /* the saved answer is in the box when it opens */
  rec.pendingPaste = true; rec.pendingPasteLen = AI_STYLE.length; /* paste event: clipboard length */
  P.recordInput(rec, { inputType: 'insertFromPaste', len: AI_STYLE.length, t: 3000 });
  assert.equal(P.writingCheck(rec, AI_STYLE, AI_STYLE).show, true);
});

test('pasted, then deleted and rewritten by hand, shows no note', () => {
  const rec = pasteInto(P.newProvenance(0), AI_STYLE);
  P.recordInput(rec, { inputType: 'deleteContentBackward', len: 0, t: 6000 });
  typeInto(rec, AI_STYLE, 5, 7000);
  assert.equal(P.writingCheck(rec, AI_STYLE, AI_STYLE).show, false);
});

test('text put in the box by the page (history restore) after a paste is not judged as pasted', () => {
  const rec = pasteInto(P.newProvenance(0), AI_STYLE);
  const restored = 'A different saved answer restored from history by the page. '.repeat(8);
  /* the page set the value without input events: the record no longer matches the box */
  assert.equal(P.writingCheck(rec, restored, restored).show, false);
});
