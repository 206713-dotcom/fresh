/* Fallback-note visibility regression test (READ-ONLY preparation).
 *
 * Requirement under test
 * ----------------------
 * The "Marked by the Instant Examiner — local AI: ..." / "Local AI not
 * ready/failed:" line is an *exception report*: it must only appear when the
 * user deliberately chose local AI and that machine path actually fell back.
 * It must NOT appear on a fresh/default marker state (nobody chose local AI),
 * nor when the user deliberately picked the Instant Examiner.
 *
 * These tests execute the REAL renderer functions in a node:vm sandbox:
 *   - js/views/ai-marker.js            -> EC.views["ai-marker"].render() -> resultHtml()
 *   - learn/site/practice.js           -> BizPractice.resultHtml()
 *   - learn/site/views/ai-marker.js    -> resultHtml() -> localFailNote()
 *   - learn/site/tools.js              -> resultHtml() -> localFailNote()
 * and the REAL EC.autoMark / EC.ai state machine from js/views/ai-marker.js.
 * No network, no 650 MB model: the local-AI load is simulated with a rejecting
 * fetch, and the fallback request is the engine's own deterministic path.
 *
 * PRE-FIX STATUS (expected): test 1 FAILS — on a fresh default state every
 * renderer already prints the note because engineMode defaults to "local" and
 * the renderers only check getMode() !== "instant". Tests 2-4 pass. After the
 * fix all four must pass.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = (relative) => readFileSync(new URL('../' + relative, import.meta.url), 'utf8');
const markerSource = read('js/views/ai-marker.js');
const practiceSource = read('learn/site/practice.js');
const learnMarkerSource = read('learn/site/views/ai-marker.js');
const toolsSource = read('learn/site/tools.js');

/* Exact user-visible strings (U+2014 em dash in the first one). */
const NOTE_LINE = 'Marked by the Instant Examiner — local AI:';
const NOTE_REASON = 'Local AI not ready/failed:';
const isNote = (html) => String(html).includes(NOTE_LINE) || String(html).includes(NOTE_REASON);

function noteSnippet(html) {
  const i = String(html).indexOf(NOTE_LINE) >= 0 ? String(html).indexOf(NOTE_LINE) : String(html).indexOf(NOTE_REASON);
  return String(html).slice(Math.max(0, i), Math.max(0, i) + 120);
}

/* ------------------------------------------------------------------ */
/* Minimal DOM (same strategy as tests/workspace-local-ai.test.mjs):    */
/* enough of the browser surface for the real IIFEs to build their HTML */
/* and to observe what resultHtml() actually produced.                  */
/* ------------------------------------------------------------------ */
function makeEl(tag = 'div') {
  const el = {
    tagName: tag.toUpperCase(), _html: '', textContent: '', disabled: false, hidden: false,
    style: { setProperty() {} }, attrs: {}, listeners: {}, children: [], parentNode: null,
    id: '', className: '', value: '', title: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'id') this.id = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    addEventListener(t, fn) { (this.listeners[t] ||= []).push(fn); },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    insertBefore(c) { c.parentNode = this; this.children.unshift(c); return c; },
    removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; },
    remove() { if (this.parentNode) this.parentNode.removeChild(this); },
    contains(node) { return node === this || this.children.some(c => c.contains && c.contains(node)); },
    get innerHTML() { return this._html; },
    set innerHTML(html) { this._html = String(html); this.children = []; parseInto(String(html), this); },
    get firstChild() { return this.children[0] || null; },
    querySelector(sel) { return query(this, sel); },
    querySelectorAll(sel) { return queryAll(this, sel); },
    closest(sel) { return closest(this, sel); },
  };
  return el;
}
function parseAttrs(s) {
  const out = {};
  const re = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(s))) {
    const value = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : (m[4] !== undefined ? m[4] : ''));
    out[m[1]] = String(value).replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  }
  return out;
}
const VOID = new Set(['input', 'br', 'img', 'hr', 'line', 'circle', 'path', 'polyline', 'polygon', 'rect', 'use', 'meta', 'link', 'source']);
function parseInto(html, parent) {
  const re = /<\/?([a-zA-Z][\w-]*)([^>]*?)(\/?)>|[^<]+/g;
  const stack = [parent]; let m;
  while ((m = re.exec(html))) {
    if (m[1]) {
      const tag = m[1], closing = m[0].startsWith('</'), selfClose = m[3] === '/';
      if (closing) { if (stack.length > 1) stack.pop(); continue; }
      const el = makeEl(tag), attrs = parseAttrs(m[2] || '');
      Object.assign(el.attrs, attrs);
      if (attrs.id) el.id = attrs.id;
      if (attrs.class) el.className = attrs.class;
      if ('value' in attrs) el.value = attrs.value;
      stack[stack.length - 1].appendChild(el);
      if (!selfClose && !VOID.has(tag.toLowerCase())) stack.push(el);
    } else if (m[0].trim()) {
      stack[stack.length - 1].textContent += m[0].trim();
    }
  }
}
function allElements(node, out = []) { for (const c of node.children || []) { out.push(c); allElements(c, out); } return out; }
function matches(el, sel) {
  if (sel.startsWith('#')) return el.id === sel.slice(1);
  if (sel.startsWith('.')) return (el.className || '').split(/\s+/).includes(sel.slice(1));
  if (sel.startsWith('[')) {
    const m = /^\[([\w-]+)(?:[~^$*]?=["']?([^"'\]]+))?/.exec(sel);
    if (!m) return false;
    const v = el.getAttribute(m[1]);
    if (v === null) return false;
    if (m[2] === undefined) return true;
    if (sel.includes('~=')) return (v || '').split(/\s+/).includes(m[2]);
    return v === m[2];
  }
  return (el.tagName || '') === sel.toUpperCase();
}
function query(node, sel) {
  for (const part of sel.split(',').map(s => s.trim())) {
    const hit = allElements(node).find(e => matches(e, part));
    if (hit) return hit;
  }
  return null;
}
function queryAll(node, sel) {
  return allElements(node).filter(e => sel.split(',').map(s => s.trim()).some(part => matches(e, part)));
}
function closest(node, sel) { let n = node; while (n) { if (matches(n, sel)) return n; n = n.parentNode; } return null; }

/* Runs a real IIFE, but injects a hook INSIDE its scope so the test can call
 * its private renderer functions directly. The function bodies are unchanged. */
function loadWithRenderHooks(source, names, sandbox, filename) {
  const close = source.lastIndexOf('})();');
  assert.ok(close >= 0, filename + ' must be an IIFE');
  const hooked = source.slice(0, close)
    + '\n  window.__renderHooks = {' + names.map(n => n + ': ' + n).join(', ') + '};\n'
    + source.slice(close);
  runInNewContext(hooked, sandbox, { filename });
  return sandbox.window.__renderHooks;
}

function makeWorkspace({ failFetch = false } = {}) {
  const EC = {
    esc: v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
    views: {},
    register(name, def) { this.views[name] = def; },
    store: { get: () => false, set() {}, del() {}, remove() {} },
    aiCacheKey: () => 'test-cache',
  };
  const kv = new Map();
  const localStorage = {
    getItem: k => (kv.has(k) ? kv.get(k) : null),
    setItem: (k, v) => kv.set(k, String(v)),
    removeItem: k => kv.delete(k),
  };
  const document = {
    head: makeEl('head'), body: makeEl('body'), documentElement: makeEl('html'), title: '',
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    getElementById(id) {
      return allElements(this.body).find(e => e.id === id)
        || allElements(this.head).find(e => e.id === id) || null;
    },
    querySelector(sel) { return query(this.documentElement, sel); },
    querySelectorAll(sel) { return queryAll(this.documentElement, sel); },
    getElementsByTagName(tag) { return allElements(this.documentElement).filter(e => e.tagName === String(tag).toUpperCase()); },
    createElement(tag) { return makeEl(tag); },
  };
  document.documentElement.appendChild(document.head);
  document.documentElement.appendChild(document.body);

  const fetchImpl = failFetch
    ? () => Promise.reject(new Error('simulated local AI load failure'))
    : () => Promise.reject(new Error('no network in test'));

  const windowObj = {
    EC, document, localStorage, location: { protocol: 'https:' },
    addEventListener() {}, removeEventListener() {},
    fetch: fetchImpl, setTimeout, clearTimeout, setInterval, clearInterval,
  };
  windowObj.window = windowObj;
  const sandbox = {
    window: windowObj, document, EC, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, RegExp, Error, isFinite, parseInt, parseFloat,
    setTimeout, clearTimeout, setImmediate, queueMicrotask, setInterval, clearInterval, URLSearchParams,
    navigator: { gpu: { requestAdapter: () => Promise.resolve({}) }, userAgent: 'test' },
    Blob: class { constructor(parts) { this.parts = parts; } arrayBuffer() { return Promise.resolve(new Uint8Array(8).buffer); } },
    Uint8Array,
    crypto: { subtle: { digest: () => Promise.resolve(new Uint8Array(32)) } },
    caches: undefined, AbortSignal: { timeout() {} },
    fetch: fetchImpl,
    Function: function () { return () => Promise.resolve({}); },
  };

  const markerHooks = loadWithRenderHooks(markerSource, ['resultHtml'], sandbox, 'js/views/ai-marker.js');
  runInNewContext(practiceSource, sandbox, { filename: 'learn/site/practice.js' });
  const learnHooks = loadWithRenderHooks(learnMarkerSource, ['resultHtml', 'localFailNote'], sandbox, 'learn/site/views/ai-marker.js');
  const toolsHooks = loadWithRenderHooks(toolsSource, ['resultHtml', 'localFailNote'], sandbox, 'learn/site/tools.js');

  return {
    EC, windowObj, document, sandbox,
    BizPractice: windowObj.BizPractice,
    markerHooks, learnHooks, toolsHooks,
  };
}

/* ------------------------------------------------------------------ */
/* Real marking + real renderers                                        */
/* ------------------------------------------------------------------ */
const ANSWER = 'Kestrel introduced job rotation across three stations which raised motivation because the work became more varied. Staff also received a daily praise board so recognition improved and productivity rose. This means absence should fall and output will increase.';
const P2 = {
  markValue: 8, mark_value: 8,
  questionText: 'Explain two ways Kestrel could improve motivation.',
  questionType: 'paper2_8m_a', paper: 2,
  caseMainStem: 'Kestrel makes knitwear. Job rotation changes tasks and a praise board recognises effort.',
  qwen_marking_keys: { valid_app_words: ['job rotation', 'praise board'] },
  validAppWords: ['job rotation', 'praise board'],
};
const Q = { mark_value: 8, questionType: 'paper2_8m_a', mark_scheme: {}, qwen_marking_keys: { valid_app_words: [] } };

async function waitFor(fn, label) {
  for (let i = 0; i < 200; i += 1) {
    if (fn()) return;
    await new Promise(resolve => setTimeout(resolve, 1));
  }
  throw new Error('timed out waiting for ' + label);
}

/* Calls the engine's real resultHtml(r, usedAi) with the result produced by
 * the real EC.autoMark, and opens the real view once to read the status line a
 * freshly opened marker button shows. (The view's own "Mark my answer" button
 * uses the internal raw autoMark, so it is not the note-rendering path.) */
function engineResult(w, result) {
  const html = w.markerHooks.resultHtml(result, false);
  const main = makeEl('main');
  w.document.body.appendChild(main);
  w.EC.views['ai-marker'].render(main);
  const statusEl = w.document.getElementById('ec-ai-status');
  return { html, status: statusEl ? statusEl.textContent : '' };
}

function assertionsForResult(w, result, expectNote) {
  const eng = engineResult(w, result);
  const practice = w.BizPractice.resultHtml(result, Q);
  const learn = w.learnHooks.resultHtml(result);
  const learnHelper = w.learnHooks.localFailNote(result);
  const tools = w.toolsHooks.resultHtml(result, 8);
  const toolsHelper = w.toolsHooks.localFailNote(result);
  const outputs = {
    'engine resultHtml (#ec-ai-result)': eng.html,
    'engine status (#ec-ai-status)': eng.status,
    'study-site practice.js resultHtml': practice,
    'learn/site/views/ai-marker.js resultHtml': learn,
    'learn/site/views/ai-marker.js localFailNote': learnHelper,
    'learn/site/tools.js resultHtml': tools,
    'learn/site/tools.js localFailNote': toolsHelper,
  };
  const failures = [];
  for (const [label, html] of Object.entries(outputs)) {
    assert.equal(typeof html, 'string', label + ' must produce rendered HTML');
    if (expectNote && label.includes('status')) continue; // status text is not the note surface
    if (expectNote && !isNote(html)) failures.push(label + ': MISSING note (' + NOTE_LINE + ' / ' + NOTE_REASON + ')');
    if (!expectNote && isNote(html)) failures.push(label + ': UNEXPECTED note -> ' + noteSnippet(html));
    if (!expectNote && /fallback/i.test(html)) failures.push(label + ': UNEXPECTED "fallback" banner text');
  }
  assert.deepEqual(failures, [], 'fallback-note visibility failures:\n  ' + failures.join('\n  '));
}

test('fresh default marker (button just opened, no local AI chosen): no fallback note', async () => {
  const w = makeWorkspace();
  /* Deliberately do NOT call EC.ai.setMode() and do NOT call EC.ai.load(). */
  const result = w.EC.autoMark(ANSWER, P2);
  assert.equal(result.isAiEvaluated, false, 'deterministic examiner should mark this');
  assertionsForResult(w, result, false);
});

test('Instant Examiner chosen deliberately: still no fallback note', async () => {
  const w = makeWorkspace();
  assert.equal(w.EC.ai.setMode('instant'), 'instant');
  const result = w.EC.autoMark(ANSWER, P2);
  assert.equal(result.isAiEvaluated, false);
  assertionsForResult(w, result, false);
});

test('local-AI mode that falls back to deterministic marking: note IS shown', async () => {
  const w = makeWorkspace();
  assert.equal(w.EC.ai.setMode('local'), 'local'); // user deliberately chose local AI
  /* Local AI was never loaded, so the real EC.autoMark falls back. */
  const result = w.EC.autoMark(ANSWER, P2);
  assert.equal(result.isAiEvaluated, false);
  assertionsForResult(w, result, true);
});

test('simulated local-AI load failure: note IS shown', async () => {
  const w = makeWorkspace({ failFetch: true });
  assert.equal(w.EC.ai.setMode('local'), 'local');
  w.EC.ai.load();
  await waitFor(() => /unavailable/i.test(w.EC.ai.state().status || ''), 'local-AI failure status');
  assert.match(w.EC.ai.state().status, /simulated local AI load failure/);
  const result = w.EC.autoMark(ANSWER, P2);
  assert.equal(result.isAiEvaluated, false);
  assertionsForResult(w, result, true);
});
