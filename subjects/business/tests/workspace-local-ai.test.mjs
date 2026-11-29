import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const appSource = read('js/app.js');
const paper1Source = read('js/views/paper1.js');
const markerSource = read('js/views/ai-marker.js');
const indexJson = JSON.parse(read('data/paper1-index.json'));

/* ------------------------------------------------------------------ */
/* Minimal DOM: enough of the browser surface for app.js/paper1.js and   */
/* the (unchanged) engine. genuineness comes from executing the real     */
/* IIFEs, not from string-matching them.                                */
/* ------------------------------------------------------------------ */
function makeEl(tag = 'div') {
  const el = {
    tagName: tag.toUpperCase(), _html: '', textContent: '', disabled: false, hidden: false,
    style: { setProperty() {} }, attrs: {}, listeners: {}, children: [], parentNode: null,
    id: '', className: '', value: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'id') this.id = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    addEventListener(t, fn) { (this.listeners[t] ||= []).push(fn); },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    insertBefore(c) { c.parentNode = this; this.children.unshift(c); return c; },
    removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; },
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
const VOID = new Set(['input','br','img','hr','line','circle','path','polyline','polygon','rect','use','meta','link','source']);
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

/* Loads the real IIFEs in load order: app.js (lazy loader), paper1.js
 * (practice view mount), then — via the loader's injected script — the
 * unchanged ai-marker.js. No network: the engine's load() is replaced by a
 * spy AFTER mount so the test observes the click wiring, not a 650 MB model. */
function makeWorkspace({ deferEngine = false } = {}) {
  const document = {
    head: makeEl('head'), body: makeEl('body'), documentElement: makeEl('html'),
    addEventListener() {},
    getElementById(id) {
      const found = allElements(this.body).find(e => e.id === id) || allElements(this.head).find(e => e.id === id);
      if (found) return found;
      const stub = makeEl('div'); stub.id = id; return stub;
    },
    get querySelector() { return sel => query(this.documentElement, sel); },
    createElement(tag) {
      const el = makeEl(tag);
      if (tag === 'script') {
        const load = function (src) {
          this._src = String(src);
          queueMicrotask(() => {
            if (String(src).includes('ai-marker.js') && !deferEngine) {
              runInNewContext(markerSource, sandbox, { filename: 'ai-marker.js' });
            }
            if (this.onload) this.onload();
          });
        };
        el.setAttribute = function (k, v) { if (k === 'src') load.call(this, v); else makeEl.prototype.setAttribute.call(this, k, v); };
        Object.defineProperty(el, 'src', { get() { return this._src || ''; }, set(v) { load.call(this, v); } });
      }
      return el;
    },
  };
  document.documentElement.appendChild(document.head);
  document.documentElement.appendChild(document.body);

  const store = new Map();
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k),
  };
  const EC = {
    esc: v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
    views: {},
    register(name, def) { this.views[name] = def; },
    store: {
      get(k, d) { const raw = localStorage.getItem('ecbiz_' + k); if (raw === null) return d; try { return JSON.parse(raw); } catch { return raw; } },
      set(k, v) { localStorage.setItem('ecbiz_' + k, JSON.stringify(v)); },
      del(k) { localStorage.removeItem('ecbiz_' + k); },
    },
    load(name) {
      if (name === 'paper1-index') return Promise.resolve(indexJson);
      if (name.startsWith('paper1.sections/')) return Promise.resolve([]);
      if (name === 'paper1') return Promise.resolve([]);
      return Promise.resolve(null);
    },
    navigate() {}, render() {},
    points: () => 0, earnPoints() {}, spendPoints() {}, aiCacheKey: () => 'test-cache',
    onRender: null,
    current: () => ({ name: 'overview', params: new URLSearchParams('') }),
    async ensureView() {},
    el(tag, attrs) {
      const e = makeEl(tag);
      if (attrs && attrs.html) { const h = makeEl('div'); h.innerHTML = attrs.html; if (h.children[0]) e.appendChild(h.children[0]); }
      return e;
    },
  };

  const sandbox = {
    window: { EC, document, location: { protocol: 'https:', search: '?open=practice' }, localStorage, addEventListener() {}, setTimeout, clearTimeout, setInterval: () => 1, clearInterval() {} },
    document, EC, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, RegExp, Error, isFinite, parseInt, parseFloat,
    setTimeout, clearTimeout, setImmediate, queueMicrotask, URLSearchParams,
    navigator: { gpu: { requestAdapter: () => Promise.resolve({}) }, userAgent: 'test' },
    localStorage, Blob: class {}, Uint8Array,
    crypto: { subtle: { digest: () => Promise.resolve(new Uint8Array(32)) } },
    caches: undefined, AbortSignal: { timeout() {} },
    fetch: () => Promise.reject(new Error('no network in test')),
    Function: function () { return () => Promise.resolve({}); },
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.EC = EC;

  runInNewContext(appSource, sandbox, { filename: 'app.js' });
  const lazyLoader = EC.loadViewScript;
  runInNewContext(paper1Source, sandbox, { filename: 'paper1.js' });

  const main = makeEl('main');
  document.body.appendChild(main);
  return { EC, sandbox, main, lazyLoader, loadEngine: () => runInNewContext(markerSource, sandbox, { filename: 'ai-marker.js' }) };
}

const flush = async () => { for (let i = 0; i < 12; i += 1) await new Promise(r => setImmediate(r)); };

test('engine script is not loaded just by app.js + paper1.js evaluation', () => {
  const { EC } = makeWorkspace();
  assert.equal(typeof EC.loadViewScript, 'function', 'app.js must install the lazy loader');
  assert.equal(typeof EC.views.practice.render, 'function', 'paper1.js must register the practice view');
  assert.equal(typeof EC.ai, 'undefined', 'EC.ai comes from ai-marker.js, not paper1.js');
});

test('?open=practice mount loads the engine and makes EC.ai exist', async () => {
  const { EC, main } = makeWorkspace();
  assert.equal(typeof EC.ai, 'undefined');
  EC.views.practice.render(main, new URLSearchParams(''));
  await flush();
  assert.equal(typeof EC.ai, 'object', 'EC.ai must exist after the workspace practice view mounts');
  assert.equal(typeof EC.autoMark, 'function', 'the deterministic marker must be installed too');
  assert.equal(typeof EC.ai.load, 'function');
  assert.equal(typeof EC.ai.onChange, 'function');
});

test('clicking enable-local-ai calls the loader (no silent no-op)', async () => {
  const { EC, main } = makeWorkspace();
  EC.views.practice.render(main, new URLSearchParams(''));
  await flush();
  const btn = query(main, '[data-action="enable-local-ai"]');
  assert.ok(btn, 'the enable button must be rendered');

  let loadCalls = 0, localMode = null;
  EC.ai.load = () => { loadCalls += 1; };
  EC.ai.setMode = (mode) => { localMode = mode; return mode; };
  for (const fn of main.listeners.click || []) fn({ target: btn, preventDefault() {} });
  await flush();

  assert.equal(loadCalls, 1, 'click must call EC.ai.load()');
  assert.equal(localMode, 'local', 'click must select the local engine first');
});

test('instant-examiner also switches mode now that the engine is present', async () => {
  const { EC, main } = makeWorkspace();
  EC.views.practice.render(main, new URLSearchParams(''));
  await flush();
  const btn = query(main, '[data-action="instant-examiner"]');
  assert.ok(btn);
  let mode = null;
  EC.ai.setMode = (m) => { mode = m; return m; };
  for (const fn of main.listeners.click || []) fn({ target: btn, preventDefault() {} });
  await flush();
  assert.equal(mode, 'instant');
});

test('enable button surfaces a visible error when the engine cannot load', async () => {
  const { EC, main } = makeWorkspace({ deferEngine: true });
  /* The mount-time preload resolves on script onload, but we defer running the
     engine so EC.ai stays absent — this is the window where the old code was
     a silent no-op. The failure path must render a visible error. */
  EC.loadViewScript = (name) => {
    if (name === 'ai-marker') return Promise.reject(new Error('engine script failed'));
    return Promise.resolve();
  };
  EC.views.practice.render(main, new URLSearchParams(''));
  await flush();
  const btn = query(main, '[data-action="enable-local-ai"]');
  assert.ok(btn);
  for (const fn of main.listeners.click || []) fn({ target: btn, preventDefault() {} });
  await flush();
  const host = query(main, '[data-ai-engine-host]');

  const err = host && host.querySelector('[data-ai-engine-error]');
  assert.ok(err, 'a visible error node must be rendered');
  assert.match(err.textContent, /engine script failed/);
  assert.equal(err.getAttribute('role'), 'alert');
});
