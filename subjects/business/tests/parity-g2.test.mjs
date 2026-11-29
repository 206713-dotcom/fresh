/* P0 parity test — G2: dispatch "biz:history-change" after a mark.
 *
 * Contract under test:
 *   window.BizEvents.historyChanged() dispatches a CustomEvent named
 *   "biz:history-change" on `document`, with detail.at (a timestamp).
 *   BizHistory.add() and wireOverride({ onSaved }) both notify through that
 *   helper. Both real IIFEs run in one VM realm with a stubbed
 *   document.dispatchEvent / CustomEvent; no browser is needed.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const base = new URL('../learn/site/', import.meta.url);
const eventsUrl = new URL('events.js', base);
const historyUrl = new URL('history.js', base);
const READY = existsSync(eventsUrl) && existsSync(historyUrl);
const skip = READY ? false : 'NOT READY: learn/site/events.js or history.js is missing';
const read = (url) => readFileSync(url, 'utf8');
const eventsSource = READY ? read(eventsUrl) : '';
const historySource = READY ? read(historyUrl) : '';

/* ----------------------------- tiny fake DOM ----------------------------- */
function matchesSelector(node, selector) {
  if (!node || node.nodeType !== 1) return false;
  return String(selector).split(/(?=[.#[])/).filter(Boolean).every((part) => {
    if (part === '*') return true;
    if (part[0] === '[') {
      const m = /^\[([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\]]+)))?\]$/.exec(part);
      if (!m || !node.hasAttribute(m[1])) return false;
      if (m[2] == null && m[3] == null && m[4] == null) return true;
      const want = m[2] != null ? m[2] : (m[3] != null ? m[3] : m[4]);
      return node.getAttribute(m[1]) === want;
    }
    if (part[0] === '.') return node.classList.contains(part.slice(1));
    if (part[0] === '#') return node.getAttribute('id') === part.slice(1);
    return node.tagName === part.toUpperCase();
  });
}
class El {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.parentNode = null;
    this.attrs = Object.assign(Object.create(null), attrs);
    this.value = '';
    this.disabled = this.hasAttribute('disabled');
    this.listeners = Object.create(null);
    const names = String(this.attrs.class || '').split(/\s+/).filter(Boolean);
    this.classList = {
      contains: (name) => names.includes(name),
      add: (name) => { if (!names.includes(name)) names.push(name); this.attrs.class = names.join(' '); },
      remove: (name) => { const i = names.indexOf(name); if (i > -1) names.splice(i, 1); this.attrs.class = names.join(' '); },
      toggle: (name, force) => {
        const on = force === undefined ? !names.includes(name) : !!force;
        if (on) this.classList.add(name); else this.classList.remove(name);
        return on;
      },
    };
  }
  getAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name) ? String(this.attrs[name]) : null; }
  setAttribute(name, value) { this.attrs[name] = String(value); if (name === 'disabled') this.disabled = true; }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  removeAttribute(name) { delete this.attrs[name]; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(value) { if (value) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get innerHTML() { return this.children.length ? this.children.map(serialise).join('') : ''; }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(value) { this.children = [{ nodeType: 3, text: String(value == null ? '' : value), children: [] }]; this.children[0].parentNode = this; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  _all() { const out = []; const walk = (n) => n.children.forEach(c => { out.push(c); walk(c); }); walk(this); return out; }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const groups = String(selector).split(',').map(s => s.trim()).filter(Boolean);
    return this._all().filter(n => n.nodeType === 1).filter(n => groups.some((group) => {
      const parts = group.split(/\s+/);
      if (!matchesSelector(n, parts[parts.length - 1])) return false;
      for (let i = parts.length - 2; i >= 0; i -= 1) {
        let found = false;
        for (let at = n.parentNode; at; at = at.parentNode) {
          if (matchesSelector(at, parts[i])) { found = true; break; }
        }
        if (!found) return false;
      }
      return true;
    }));
  }
  addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); }
  removeEventListener(type, fn) {
    const list = this.listeners[type] || [];
    const at = list.indexOf(fn);
    if (at > -1) list.splice(at, 1);
  }
  click() {
    const event = { type: 'click', target: this, preventDefault() {}, stopPropagation() {} };
    for (let at = this; at; at = at.parentNode) {
      if (at.nodeType === 1) (at.listeners.click || []).slice().forEach(fn => fn(event));
    }
  }
  contains(node) { for (let at = node; at; at = at.parentNode) if (at === this) return true; return false; }
  closest(selector) {
    for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, selector)) return at;
    return null;
  }
}
function serialise(node) {
  if (node.nodeType === 3) return node.text;
  const attrs = Object.keys(node.attrs).map(k => node.attrs[k] === '' ? ` ${k}` : ` ${k}="${node.attrs[k]}"`).join('');
  return `<${node.tagName.toLowerCase()}${attrs}>${node.children.map(serialise).join('')}</${node.tagName.toLowerCase()}>`;
}
function parseNodes(html) {
  const roots = [], stack = [];
  const re = /<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<\/([\w-]+)\s*>|<([\w-]+)([\s\S]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (m[1]) { if (stack.length) stack.pop(); continue; }
    if (m[2]) {
      const tag = m[2].toLowerCase();
      if (tag === '!doctype') continue;
      const attrs = Object.create(null);
      const are = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
      let a;
      while ((a = are.exec(m[3] || '')) !== null) attrs[a[1]] = a[2] != null ? a[2] : (a[3] != null ? a[3] : (a[4] != null ? a[4] : ''));
      const el = new El(tag, attrs);
      if (stack.length) stack[stack.length - 1].appendChild(el); else roots.push(el);
      const voidTag = ['input', 'br', 'img', 'meta', 'link', 'hr'].includes(tag);
      if (!m[4] && !voidTag) stack.push(el);
    } else if (m[5] && stack.length) {
      stack[stack.length - 1].children.push({ nodeType: 3, text: m[5], children: [] });
    }
  }
  return roots;
}

/* ------------------------------- harness -------------------------------- */
function makeMemoryStorage() {
  const store = new Map();
  return {
    store,
    localStorage: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: (key) => store.delete(key),
      key: (i) => Array.from(store.keys())[i] || null,
      get length() { return store.size; },
    },
  };
}
class FakeCustomEvent {
  constructor(type, opts) {
    this.type = type;
    this.detail = opts && opts.detail;
    this.bubbles = !!(opts && opts.bubbles);
  }
}
function makeHarness({ withEvents = true, withCustomEvent = true } = {}) {
  const memory = makeMemoryStorage();
  const dispatched = [];
  const root = new El('div');
  const document = {
    body: new El('body'),
    head: new El('head'),
    dispatchEvent(event) { dispatched.push(event); return true; },
    createElement: (tag) => new El(tag),
    querySelector: (selector) => root.querySelector(selector),
    querySelectorAll: (selector) => root.querySelectorAll(selector),
    getElementById: () => null,
    addEventListener() {},
    removeEventListener() {},
  };
  const window = {
    document,
    localStorage: memory.localStorage,
    setTimeout,
    clearTimeout,
    addEventListener() {},
    removeEventListener() {},
  };
  window.window = window;
  const sandbox = {
    window, document, console,
    localStorage: memory.localStorage,
    CustomEvent: withCustomEvent ? FakeCustomEvent : undefined,
    Event: FakeCustomEvent,
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean,
    RegExp, Error, isFinite, parseInt, parseFloat,
    setTimeout, clearTimeout,
  };
  sandbox.globalThis = sandbox;
  if (withEvents) runInNewContext(eventsSource, sandbox, { filename: 'events.js' });
  runInNewContext(historySource, sandbox, { filename: 'history.js' });
  return { window, document, root, dispatched, ...memory };
}

/* --------------------------------- tests -------------------------------- */
test('G2: window.BizEvents.historyChanged dispatches biz:history-change with detail.at', { skip }, () => {
  const h = makeHarness();
  assert.ok(h.window.BizEvents, 'events.js must expose window.BizEvents');
  assert.equal(typeof h.window.BizEvents.historyChanged, 'function');

  const before = Date.now();
  h.window.BizEvents.historyChanged();
  const after = Date.now();

  assert.equal(h.dispatched.length, 1, 'one call must dispatch one event');
  const event = h.dispatched[0];
  assert.ok(event instanceof FakeCustomEvent, 'the event must be a CustomEvent');
  assert.equal(event.type, 'biz:history-change');
  assert.ok(event.detail && typeof event.detail.at === 'number', 'detail.at must be a timestamp');
  assert.ok(event.detail.at >= before - 1000 && event.detail.at <= after + 1000,
    'detail.at must be the current time');
});

test('G2: BizHistory.add() notifies the document after recording the attempt', { skip }, () => {
  const h = makeHarness();
  const H = h.window.BizHistory;
  assert.ok(H && typeof H.add === 'function', 'history.js must expose add()');

  const entry = H.add({ id: 'q1', paper: 1, marks: 8, answer: 'An answer', total: 3 });
  assert.ok(entry, 'add() must return the normalised entry');
  assert.equal(H.history().length, 1, 'the attempt must be stored');

  const events = h.dispatched.filter(e => e.type === 'biz:history-change');
  assert.ok(events.length >= 1, 'add() must dispatch biz:history-change');
  assert.ok(events[0].detail && Number.isFinite(events[0].detail.at), 'event detail must carry at');
});

test('G2: wireOverride onSaved notifies the document with detail.at', { skip }, () => {
  const h = makeHarness();
  const H = h.window.BizHistory;
  h.root.innerHTML = H.renderOverride(
    { id: 'q2', paper: 1, mark_value: 8 },
    { totalScore: 3, maxMarks: 8 }, 12);

  const card = h.root.querySelector('[data-bh-ov]');
  assert.ok(card, 'the real override markup must render and parse');
  let saved = null;
  H.wireOverride(card, { onSaved: (entry, mark) => { saved = { entry, mark }; } });

  const reason = card.querySelectorAll('[data-bh-reason]')
    .find(b => b.getAttribute('data-bh-reason') === 'Benefit of Doubt');
  assert.ok(reason, 'Benefit of Doubt must be selectable');
  reason.click();
  const markButton = card.querySelectorAll('[data-bh-mark]')
    .find(b => b.getAttribute('data-bh-mark') === '7');
  assert.ok(markButton, 'a self-assessed mark must be selectable');
  markButton.click();
  card.querySelector('[data-bh-save]').click();

  assert.ok(saved, 'onSaved must run');
  assert.equal(saved.mark, 7);
  const attempts = H.forQuestion('q2');
  assert.equal(attempts.length, 1);
  assert.equal(attempts[0].override.reason, 'Benefit of Doubt');

  const events = h.dispatched.filter(e => e.type === 'biz:history-change');
  assert.ok(events.length >= 1, 'saving an override must dispatch biz:history-change');
  assert.ok(events[events.length - 1].detail && Number.isFinite(events[events.length - 1].detail.at),
    'event detail must carry at');
});

test('G2: helper is a safe no-op without CustomEvent/document, and history works without BizEvents', { skip }, () => {
  const noDom = makeMemoryStorage();
  const bareWindow = { };
  bareWindow.window = bareWindow;
  const sandbox = {
    window: bareWindow,
    localStorage: noDom.localStorage,
    document: undefined,
    CustomEvent: undefined,
    Date, JSON, Object, Array, Number, String, RegExp, Error, isFinite, console,
  };
  sandbox.globalThis = sandbox;
  runInNewContext(eventsSource, sandbox, { filename: 'events.js (no DOM)' });
  assert.equal(typeof bareWindow.BizEvents.historyChanged, 'function');
  assert.doesNotThrow(() => bareWindow.BizEvents.historyChanged());

  const noEvents = makeMemoryStorage();
  const dispatch = [];
  const otherWindow = { };
  otherWindow.window = otherWindow;
  const otherDocument = { dispatchEvent: (e) => dispatch.push(e), createElement: () => new El('div') };
  const sandbox2 = {
    window: otherWindow,
    document: otherDocument,
    localStorage: noEvents.localStorage,
    CustomEvent: FakeCustomEvent,
    Date, JSON, Object, Array, Number, String, RegExp, Error, isFinite, console,
  };
  sandbox2.globalThis = sandbox2;
  runInNewContext(historySource, sandbox2, { filename: 'history.js (no events.js)' });
  assert.doesNotThrow(() => otherWindow.BizHistory.add({ id: 'offline', marks: 4, total: 2 }));
  assert.equal(dispatch.length, 0, 'no dispatcher is installed without events.js');
  assert.equal(otherWindow.BizHistory.history().length, 1, 'history still records offline');
});
