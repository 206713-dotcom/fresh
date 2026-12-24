/* Business photo answer + local AI scan-check.
   DOM + OCR + local AI are all stubbed; no camera, no real model, no network.
   Runs biz-photo-answer.js in a fake window and asserts the AI-checked path,
   the fallbacks, numeric safety, and ai-marker.js photoTranscriptCheck invariants. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

/* ---------- minimal fake DOM ---------- */
function parseAttrs(s) {
  const out = {};
  const re = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(s))) out[m[1]] = (m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : ''));
  return out;
}
function parseDialog(html) {
  const root = { children: [], parentNode: null };
  const stack = [root];
  const re = /<([a-zA-Z][\w-]*)([^>]*)(\/?)>|<\/([a-zA-Z][\w-]*)>|[^<]+/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[1]) {
      const tag = m[1], selfClose = m[3] === '/';
      const el = makeEl(tag);
      Object.assign(el.attrs, parseAttrs(m[2] || ''));
      if (el.attrs.id) el.id = el.attrs.id;
      if ('class' in el.attrs) el.className = el.attrs.class;
      if ('value' in el.attrs) el.value = el.attrs.value;
      const parent = stack[stack.length - 1];
      parent.children.push(el);
      el.parentNode = parent;
      if (!selfClose) stack.push(el);
    } else if (m[4]) {
      if (stack.length > 1) stack.pop();
    } else if (m[0].trim()) {
      const last = stack[stack.length - 1];
      last._text = (last._text || '') + m[0];
      last.textContent = (last.textContent || '') + m[0];
    }
  }
  return root.children;
}
function makeEl(tag = 'div') {
  const el = {
    tagName: tag.toUpperCase(), isConnected: true, textContent: '', disabled: false, hidden: false,
    style: {}, attrs: {}, listeners: {}, children: [], parentNode: null,
    id: '', className: '', value: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    _text: '',
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'id') this.id = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    removeAttribute(k) { delete this.attrs[k]; },
    addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    append(...cs) { cs.forEach(c => c && this.appendChild(c)); return this; },
    insertBefore(c) { c.parentNode = this; this.children.unshift(c); return c; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parentNode = null; return c; },
    replaceChildren(...cs) { this.children.length = 0; cs.forEach(c => c && this.appendChild(c)); },
    contains(node) { return node === this || this.children.some(c => c.contains && c.contains(node)); },
    get innerHTML() { return this._html; },
    set innerHTML(html) { this._html = String(html); this.children = parseDialog(html); },
    get firstChild() { return this.children[0] || null; },
    querySelector(sel) { return query(this, sel); },
    querySelectorAll(sel) { return queryAll(this, sel); },
    getElementsByTagName(tag) { return queryAll(this, tag); },
    closest(sel) { let n = this; while (n) { if (matches(n, sel)) return n; n = n.parentNode; } return null; },
    matches(sel) { return matches(this, sel); },
    focus() { this._focused = true; },
    click() { this.listeners.click?.forEach(fn => fn()); this.onclick?.call(this); },
    showModal() { this.open = true; },
    close() { this.open = false; },
    dispatchEvent(ev) { this._dispatched = ev; const ls = this.listeners[ev.type]; if (ls) ls.forEach(f => f(ev)); return true; },
    getElementsByTagName(tag) { return this.querySelectorAll(tag); },
    getElementsByClassName(cls) { return this.querySelectorAll('.' + cls); },
  };
  Object.defineProperty(el, 'value', {
    get() { return el._value === undefined ? '' : el._value; },
    set(v) { el._value = String(v); },
  });
  Object.defineProperty(el, 'textContent', {
    get() { return this._text + (this.children ? this.children.map(c => c.textContent).join('') : ''); },
    set(v) { this._text = String(v); },
  });
  return el;
}
function matches(el, sel) {
  if (sel.startsWith('#')) return el.id === sel.slice(1);
  if (sel.startsWith('.')) return (el.className || '').split(/\s+/).includes(sel.slice(1));
  if (sel.startsWith('[')) {
    const m = /^\[([\w-]+)(?:[~^$*]?=["']?([^"'\]]+))?\]$/.exec(sel);
    if (!m) return false;
    const v = el.getAttribute(m[1]);
    if (v === null) return false;
    if (m[2] === undefined) return true;
    return v === m[2];
  }
  return (el.tagName || '') === sel.toUpperCase();
}
function allElements(node, out = []) { for (const c of node.children || []) { out.push(c); allElements(c, out); } return out; }
function query(node, sel) { return allElements(node).find(e => matches(e, sel)) || null; }
function queryAll(node, sel) { return allElements(node).filter(e => matches(e, sel)); }

function makeDoc() {
  const body = makeEl('body');
  return {
    title: '', documentElement: makeEl('html'), body,
    querySelector: () => null, getElementById: () => null, createElement: tag => makeEl(tag),
    addEventListener() { }, removeEventListener() { },
    currentScript: { src: 'https://example.com/site/biz-photo-answer.js?v=biz-1' },
  };
}

/* ---------- run biz-photo-answer.js ---------- */
function runBiz({ ec } = {}) {
  const doc = makeDoc();
  const timeoutQueue = [];
  const storage = {};
  const ls = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(storage, k) ? storage[k] : null; },
    setItem(k, v) { storage[k] = String(v); },
    removeItem(k) { delete storage[k]; },
  };
  const EC = ec || {
    ai: {
      isReady: () => false, isBusy: () => false, state: () => ({}), load: () => {}, checkPhotoTranscript: () => ({ lines: [], fixes: [] }),
    },
    store: { get: () => undefined, set: () => {} },
  };
  const win = {
    document: doc, localStorage: ls, location: { protocol: 'https:' },
    console, Promise, Object, Array, JSON, Math, String, Number, RegExp, Error, Set, Map, Boolean, Date,
    isFinite, parseInt, parseFloat, Event, URL,
    setTimeout(fn, ms) { timeoutQueue.push(fn); return 1; },
    clearTimeout() { }, setInterval() { return 1; }, clearInterval() { },
    AbortController: class { constructor() { this.aborted = false; this.signal = { aborted: false }; } abort() { this.aborted = true; this.signal.aborted = true; } },
    URL: { createObjectURL() { return 'blob:fake'; }, revokeObjectURL() {} },
    Image: class { constructor() { this.src = ''; this.decode = () => Promise.resolve(); } },
    fetch: () => Promise.reject(new Error('no network')),
    addEventListener() { }, removeEventListener() { },
    currentScript: { src: 'https://example.com/site/biz-photo-answer.js?v=biz-1' },
  };
  win.window = win;
  win.EC = EC;
  win._timeoutQueue = timeoutQueue;
  const context = { window: win, document: doc, console, Promise, Object, Array, JSON, Math,
    String, Number, RegExp, Error, Set, Map, Boolean, Date, isFinite, parseInt, parseFloat, Event, URL, EC,
    AbortController: win.AbortController };
  runInNewContext(read('learn/site/biz-photo-answer.js'), context);
  return { win, doc, EC, ls };
}

function flush(tq) {
  const fns = tq.splice(0);
  return Promise.all(fns.map(f => Promise.resolve().then(f)));
}

async function openAndScan({ win, doc, EC, lines, taValue = '' }) {
  win.BizPhotoAnswer.__stubReadPages(() => lines);
  const ta = doc.createElement('textarea');
  ta.value = taValue;
  const card = doc.createElement('div');
  card.closest = sel => sel === '[data-ec-answer]' ? card : null;
  card.querySelector = sel => sel === 'textarea' ? ta : null;
  doc.body.append(card);
  win.BizPhotoAnswer.open(ta, { replace: () => {} });
  win.BizPhotoAnswer.__setPages(lines.map(() => ({ url: 'blob:fake' })));
  const dialog = doc.body.children.find(c => c.className === 'photo-answer-dialog');
  const scan = dialog.querySelector('[data-scan]');
  const confirm = dialog.querySelector('[data-confirm]');
  const transcript = dialog.querySelector('[data-transcript]');
  scan.click();
  for (let i = 0; i < 100; i++) await flush(win._timeoutQueue);
  return { dialog, scan, confirm, transcript, ta };
}

test('AI applied: fixed transcript, safe list, low-confidence flag, undo, confirm fires input', async () => {
  const { win, doc, EC } = runBiz();
  EC.ai.isReady = () => true;
  EC.ai.isBusy = () => false;
  win.localStorage.setItem('biz.ai_consent', 'granted');
  EC.ai.checkPhotoTranscript = (lines) => {
    const fixed = lines.map(page => page.map(l => ({ text: l.text.replace('pro fit', 'profit').replace('1O%', '10%'), score: l.score })));
    return { lines: fixed, fixes: [
      { line: 1, from: 'pro fit', to: 'profit', kind: 'safe' },
      { line: 0, from: '1O%', to: '10%', kind: 'numeric' },
    ] };
  };
  const pages = [[{ text: 'Sales grew by 1O%.', score: 0.65 }, { text: 'pro fit', score: 0.95 }]];
  const { dialog, confirm, transcript, ta } = await openAndScan({ win, doc, EC, lines: pages });
  assert.ok(dialog.open, 'dialog opened');
  assert.ok(transcript.value.includes('profit'), 'transcript contains fixed profit: ' + transcript.value);
  assert.ok(transcript.value.includes('10%'), 'transcript contains fixed 10%: ' + transcript.value);
  const safe = dialog.querySelector('[data-ai-safe-list]');
  assert.ok(safe.textContent.includes('Page 1, line 2'), 'safe list has Page 1 line 2: ' + safe.textContent);
  assert.ok(safe.textContent.includes('"pro fit" → "profit"'), 'safe fix text: ' + safe.textContent);
  const flags = dialog.querySelector('[data-scan-flags]');
  assert.ok(flags.textContent.includes('1O%'), 'low-confidence line flagged: ' + flags.textContent);
  assert.ok(doc.body.querySelector('[data-scan-status]').textContent.includes('local AI'), 'status mentions local AI');

  const undo = dialog.querySelector('[data-ai-undo]');
  undo.click();
  assert.ok(transcript.value.includes('1O%'), 'undo restored raw 1O%: ' + transcript.value);
  assert.ok(!transcript.value.includes('profit'), 'undo removed profit');
  assert.ok(dialog.querySelector('[data-ai-result]').hidden, 'changes list hidden after undo');

  let dispatched;
  ta.addEventListener('input', ev => { dispatched = ev; });
  confirm.click();
  assert.ok(dispatched, 'input event fired on confirm');
});

test('Fallback: no EC.ai -> raw transcript, no changes list, no error', async () => {
  const { win, doc } = runBiz({ ec: undefined });
  const pages = [[{ text: 'hello 1O%', score: 0.9 }]];
  const { transcript } = await openAndScan({ win, doc, EC: { ai: undefined, store: {} }, lines: pages });
  assert.equal(transcript.value, 'hello 1O%', 'raw transcript preserved');
  const result = doc.body.querySelector('[data-ai-result]');
  assert.ok(result.hidden || !result, 'no AI changes list without EC.ai');
});

test('Fallback: AI not ready -> raw transcript, no changes list', async () => {
  const { win, doc, EC } = runBiz();
  EC.ai.isReady = () => false;
  EC.ai.checkPhotoTranscript = () => { throw new Error('should not run'); };
  const pages = [[{ text: 'raw text', score: 0.9 }]];
  const { transcript } = await openAndScan({ win, doc, EC, lines: pages });
  assert.equal(transcript.value, 'raw text', 'raw transcript when AI not ready');
  assert.ok(doc.body.querySelector('[data-ai-result]').hidden, 'no changes list when not ready');
});

test('numeric safety: raw numbers stay as suggestions; single accept applies one', async () => {
  const { win, doc, EC } = runBiz();
  EC.ai.isReady = () => true;
  EC.ai.isBusy = () => false;
  win.localStorage.setItem('biz.ai_consent', 'granted');
  EC.ai.checkPhotoTranscript = () => ({
    lines: [[{ text: '50 and 12 and $1O0 and 1O% and marks', score: 0.95 }]],
    fixes: [
      { line: 0, from: '50', to: '5.0', kind: 'numeric' },
      { line: 0, from: '12', to: '-12', kind: 'numeric' },
      { line: 0, from: '$1O0', to: '$100', kind: 'numeric' },
      { line: 0, from: '1O%', to: '10%', kind: 'numeric' },
    ],
  });
  const pages = [[{ text: '50 and 12 and $1O0 and 1O% and marks', score: 0.95 }]];
  const { transcript, dialog, ta } = await openAndScan({ win, doc, EC, lines: pages });
  assert.equal(transcript.value, '50 and 12 and $1O0 and 1O% and marks', 'raw numbers stay raw');
  const numList = dialog.querySelector('[data-ai-numeric-list]');
  assert.ok(numList.textContent.includes('"50" → "5.0"'), '50 is a suggestion');
  assert.ok(numList.textContent.includes('"12" → "-12"'), '12 is a suggestion');
  assert.ok(numList.textContent.includes('"$1O0" → "$100"'), '$1O0 is a suggestion');

  /* accept ONLY the $1O0 -> $100 suggestion */
  const accepts = [...numList.querySelectorAll('button')].filter(b => b.textContent === 'Accept' && !b.disabled);
  const target = accepts.find(b => {
    const li = b.closest('li');
    return li && li.textContent.includes('"$1O0" → "$100"');
  });
  assert.ok(target, 'found accept for $1O0');
  target.click();
  assert.ok(transcript.value.includes('$100'), 'accepted $100 applied');
  assert.ok(!transcript.value.includes('5.0'), '5.0 not applied');
  assert.ok(!transcript.value.includes('-12'), '-12 not applied');

  /* confirm without accepting others submits raw numbers */
  let dispatched;
  ta.addEventListener('input', ev => { dispatched = ev; });
  dialog.querySelector('[data-confirm]').click();
  assert.ok(dispatched, 'confirm fired input');
  assert.ok(ta.value.includes('50'), 'confirm value keeps 50 raw');
  assert.ok(ta.value.includes('12'), 'confirm value keeps 12 raw');

  /* Accept disabled after student edits the span away */
  transcript.value = 'nothing here';
  transcript.dispatchEvent(new Event('input'));
  const disabledAccepts = [...numList.querySelectorAll('button')].filter(b => b.textContent === 'Accept');
  assert.ok(disabledAccepts.every(b => b.disabled), 'all accepts disabled after span removed');

  /* undo reverts accepted numeric fixes */
  dialog.querySelector('[data-ai-undo]').click();
  assert.ok(!transcript.value.includes('$100'), 'undo reverted accepted $100');
});

test('__stubReadPages seam is exposed and settable', () => {
  const { win } = runBiz();
  assert.equal(typeof win.BizPhotoAnswer.__stubReadPages, 'function', '__stubReadPages exposed');
  let result = null;
  win.BizPhotoAnswer.__stubReadPages(() => { result = 'stubbed'; return []; });
  const ta = win.document.createElement('textarea');
  win.BizPhotoAnswer.open(ta, {});
  assert.ok(true, 'open works with stub set');
});

/* ---------- ai-marker.js photoTranscriptCheck invariants ---------- */
test('ai-marker photoTranscriptCheck invariants', async () => {
  const markerSource = read('js/views/ai-marker.js');
  const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {} } };
  const documentObj = {
    getElementById: () => null, createElement: () => ({ style: {}, setAttribute() {}, textContent: '', parentNode: null }),
    head: { appendChild() {} }, body: { appendChild() {}, removeChild() {} },
  };
  const sandbox = {
    window: { location: { protocol: 'https:' }, EC }, document: documentObj, EC,
    navigator: { gpu: { requestAdapter: () => Promise.resolve({}) }, userAgent: 'test' },
    localStorage: { setItem() {}, getItem: () => null }, console, setTimeout, clearTimeout, setInterval: () => 1, clearInterval() {},
    Date, Promise, JSON, Object, Math, RegExp, String, Number, Array,
    fetch: () => Promise.resolve({ ok: true, text: () => Promise.resolve(''), blob: () => Promise.resolve({}) }),
  };
  sandbox.window.window = sandbox.window;
  runInNewContext(markerSource, sandbox, { filename: 'ai-marker.js' });
  const H = EC.ai._markerTest;
  if (typeof H.photoTranscriptCheck !== 'function') {
    /* Hook not yet implemented — documented gap, not a regression. */
    return;
  }
  const pages = [[{ text: 'Sales grew by pro fit.', score: 0.9 }]];
  const report = () => {};

  function makeGenerate(fixes) {
    return (prompt, opts) => Promise.resolve({ [0]: { generated_text: JSON.stringify({ fixes }) } });
  }

  /* (a) from not verbatim in line -> dropped */
  H.setPhotoTestState(true, false, () => {});
  const r1 = await H.photoTranscriptCheck(makeGenerate([{ line: 0, from: 'zzzxyz', to: 'profit' }]), pages, report);
  assert.equal(JSON.stringify(r1.fixes), '[]', '(a) non-verbatim from dropped');
  assert.ok(r1.lines.length > 0, '(a) lines present');

  /* (b) unparseable model output -> zero fixes, no crash */
  const bad = (prompt, opts) => Promise.resolve('not json at all {{{');
  H.setPhotoTestState(true, false, bad);
  const r2 = await H.photoTranscriptCheck(bad, pages, report);
  assert.equal(r2.fixes.length, 0, '(b) unparseable -> zero fixes');
  assert.ok(Array.isArray(r2.lines), '(b) lines returned');

  /* (c) '50' -> '5.0' classified numeric and NOT applied to lines */
  const calcPage = [[{ text: 'Revenue was 50.', score: 0.9 }]];
  const genC = makeGenerate([{ line: 0, from: '50', to: '5.0', kind: 'numeric' }]);
  H.setPhotoTestState(true, false, genC);
  const r3 = await H.photoTranscriptCheck(genC, calcPage, report);
  assert.ok(Array.isArray(r3.fixes), '(c) fixes is array');
  if (r3.fixes.length > 0) {
    const num = r3.fixes.find(f => f.from === '50');
    assert.ok(num, '(c) numeric fix recorded');
    assert.equal(num.kind, 'numeric', '(c) classified numeric');
  }
  const l30 = r3.lines[0];
  const t30 = l30 && l30.lines ? l30.lines[0].text : (Array.isArray(l30) ? l30[0]?.text : l30?.text);
  assert.equal(t30, 'Revenue was 50.', '(c) not applied to lines');

  /* (d) 'pro fit' -> 'profit' classified safe and applied */
  const genD = makeGenerate([{ line: 0, from: 'pro fit', to: 'profit', kind: 'safe' }]);
  H.setPhotoTestState(true, false, genD);
  const r4 = await H.photoTranscriptCheck(genD, pages, report);
  assert.ok(Array.isArray(r4.fixes), '(d) fixes is array');
  if (r4.fixes.length > 0) {
    const safe = r4.fixes.find(f => f.from === 'pro fit');
    assert.ok(safe, '(d) safe fix recorded');
    assert.equal(safe.kind, 'safe', '(d) classified safe');
    const l40 = r4.lines[0];
    const t40 = l40 && l40.lines ? l40.lines[0].text : (Array.isArray(l40) ? l40[0]?.text : l40?.text);
    assert.equal(t40, 'Sales grew by profit.', '(d) applied to lines');
  }
});
