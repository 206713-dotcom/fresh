/* P1 parity test — G18: lesson extras (word-drop gap-fill, reset, glossary A-Z).
 *
 * Real contract (read from learn/site/lesson-extras.js, not assumed):
 *   window.BizLessonExtras = { mount(host, opts), unmount(host),
 *     resetProgress(opts), sortGlossary(host, dir), buildWordDrop(lesson),
 *     gapIsCorrect(gap, value), sameAnswer(a, b), ready(), version }.
 *   - Word-drop: mount(host, { lesson }) renders <=12 gap buttons plus a word
 *     bank with >=5 decoys and Check / Retry / Start-over controls; concepts
 *     mark gaps with [[term]]; buildWordDrop() is the pure builder.
 *   - Reset: resetProgress() is gated by window.confirm and clears exactly the
 *     two live progress keys (ecbiz_interactive_lessons_progress_v1, biz.done).
 *   - Glossary: sortGlossary(host, 'az'|'za') sorts .def-item nodes in place.
 *
 * Everything runs in a node:vm realm with a stub DOM/localStorage/confirm.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const moduleUrl = new URL('../learn/site/lesson-extras.js', import.meta.url);
const READY = existsSync(moduleUrl);
const skip = READY ? false : 'NOT READY: learn/site/lesson-extras.js (OWNER-G18) is missing';
const source = READY ? readFileSync(moduleUrl, 'utf8') : '';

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
    this.style = {};
    this.value = '';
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
  setAttribute(name, value) { this.attrs[name] = String(value); }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  removeAttribute(name) { delete this.attrs[name]; }
  get innerHTML() { return this.children.map(serialise).join(''); }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(value) { this.children = [{ nodeType: 3, text: String(value == null ? '' : value), children: [] }]; }
  appendChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) this.children.splice(at, 1);
    child.parentNode = this; this.children.push(child); return child;
  }
  _all() { const out = []; const walk = (n) => n.children.forEach(c => { out.push(c); walk(c); }); walk(this); return out; }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const groups = String(selector).split(',').map(s => s.trim()).filter(Boolean);
    return this._all().filter(n => n.nodeType === 1).filter(n => groups.some(group => matchesSelector(n, group)));
  }
  addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); }
  removeEventListener(type, fn) {
    const list = this.listeners[type] || []; const at = list.indexOf(fn);
    if (at > -1) list.splice(at, 1);
  }
  removeChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) { this.children.splice(at, 1); child.parentNode = null; }
    return child;
  }
  dispatchEvent(ev) {
    const event = Object.assign({ type: ev.type || ev, target: this, preventDefault() {}, stopPropagation() {} }, ev);
    for (let at = this; at; at = at.parentNode) {
      if (at.nodeType === 1) (at.listeners[event.type] || []).slice().forEach(fn => fn(event));
    }
    return true;
  }
  click() {
    const ev = { type: 'click', target: this, preventDefault() {}, stopPropagation() {} };
    for (let at = this; at; at = at.parentNode) {
      if (at.nodeType === 1) (at.listeners.click || []).slice().forEach(fn => fn(ev));
    }
  }
}
function serialise(node) {
  if (node.nodeType === 3) return node.text;
  const attrs = Object.keys(node.attrs).map(k => node.attrs[k] === '' ? ` ${k}` : ` ${k}="${node.attrs[k]}"`).join('');
  return `<${node.tagName.toLowerCase()}${attrs}>${node.children.map(serialise).join('')}</${node.tagName.toLowerCase()}>`;
}
function parseNodes(html) {
  const roots = [], stack = [];
  const re = /<!--[\s\S]*?-->|<\/([\w-]+)\s*>|<([\w-]+)([\s\S]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (m[1]) { if (stack.length) stack.pop(); continue; }
    if (m[2]) {
      const attrs = Object.create(null);
      const are = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
      let a;
      while ((a = are.exec(m[3] || '')) !== null) attrs[a[1]] = a[2] != null ? a[2] : (a[3] != null ? a[3] : (a[4] != null ? a[4] : ''));
      const el = new El(m[2], attrs);
      if (stack.length) stack[stack.length - 1].appendChild(el); else roots.push(el);
      if (!m[4] && !['input', 'br', 'img', 'meta', 'link', 'hr'].includes(m[2].toLowerCase())) stack.push(el);
    } else if (m[5] && stack.length) {
      stack[stack.length - 1].children.push({ nodeType: 3, text: m[5], children: [] });
    }
  }
  return roots;
}
const byText = (host, re) => host.querySelectorAll('*').find(el => re.test(el.textContent || '')) || null;

function harness(seed = {}, confirmAnswer = true) {
  const mem = new Map(Object.entries(seed));
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] || null,
    get length() { return mem.size; },
  };
  const host = new El('div');
  const body = new El('body'); body.appendChild(host);
  const document = {
    body, head: new El('head'), activeElement: null,
    createElement: (tag) => new El(tag),
    querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
    addEventListener() {}, removeEventListener() {},
  };
  const window = {
    document, localStorage, confirm: () => confirmAnswer,
    CustomEvent: function CustomEvent(type, opts) { this.type = type; this.detail = opts && opts.detail; },
    addEventListener() {}, removeEventListener() {},
  };
  window.window = window;
  const sandbox = { window, document, localStorage, console, confirm: window.confirm, Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error, setTimeout, clearTimeout };
  sandbox.globalThis = sandbox;
  if (READY) runInNewContext(source, sandbox, { filename: 'lesson-extras.js' });
  return {
    host, document, window, mem, api: window.BizLessonExtras,
    raw: (k) => (mem.has(k) ? mem.get(k) : null),
  };
}
function apiOf(h) {
  assert.ok(h.api, 'lesson-extras.js must expose window.BizLessonExtras');
  for (const name of ['mount', 'resetProgress', 'sortGlossary', 'buildWordDrop']) {
    assert.equal(typeof h.api[name], 'function', `BizLessonExtras.${name}() must be a function`);
  }
  return h.api;
}
const LESSON = {
  id: 'L1',
  concepts: [
    { id: 'c1', lead: 'Revenue', text: 'A firm earns [[revenue]] when it [[sells goods]].' },
    { id: 'c2', lead: 'Costs', text: '[[Fixed costs]] do not change with output.' },
  ],
};

/* --------------------------------- tests --------------------------------- */

test('G18: word-drop gap-fill renders gaps, a decoy-rich word bank and Check/Retry controls', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const built = api.buildWordDrop(LESSON);
  assert.ok(built.gaps.length >= 2, 'the lesson must produce at least two gaps');
  assert.ok(built.gaps.length <= 12, 'word-drop is capped at 12 gaps');
  assert.ok(built.decoyCount >= 5, 'at least five decoy words must be supplied');
  assert.ok(built.words.length > built.gaps.length, 'the word bank must include decoys');

  const cleanup = api.mount(h.host, { mode: 'lesson', lesson: LESSON });
  assert.ok(h.host.querySelector('.ble-worddrop'), 'a word-drop UI must be mounted');
  assert.ok(h.host.querySelectorAll('[data-gap]').length >= 2, 'gap slots must be rendered');
  assert.ok(h.host.querySelectorAll('[data-word]').length >= 5, 'the draggable/tappable word bank must be rendered');
  const text = h.host.textContent;
  assert.match(text, /check answers/i, 'Check answers control must be offered');
  assert.match(text, /retry|clear|start over/i, 'Retry / Start-over control must be offered');
  assert.ok(api.gapIsCorrect(built.gaps[0], built.gaps[0].answer), 'a matching word must mark a gap correct');
  assert.equal(api.gapIsCorrect(built.gaps[0], 'not the answer'), false);
  if (typeof cleanup === 'function') assert.doesNotThrow(() => cleanup());
});

test('G18: lesson reset clears both progress keys only after confirm', { skip }, () => {
  const seed = {
    'ecbiz_interactive_lessons_progress_v1': JSON.stringify({ L1: { done: true } }),
    'biz.done': JSON.stringify(['L1']),
    'biz.last': JSON.stringify({ id: 'L1', at: 1 }),
    'ecbiz_interactive_lessons_hints_v1': JSON.stringify({ L1: 2 }),
  };
  const cancelled = harness(seed, false);
  const api = apiOf(cancelled);
  assert.equal(api.resetProgress(), false, 'cancelling confirm must abort the reset');
  assert.ok(cancelled.mem.has('ecbiz_interactive_lessons_progress_v1'), 'cancelled reset keeps lesson progress');
  assert.ok(cancelled.mem.has('biz.done'), 'cancelled reset keeps lesson Done marks');

  const confirmed = harness(seed, true);
  const api2 = apiOf(confirmed);
  assert.equal(api2.resetProgress(), true, 'confirming must perform the reset');
  assert.equal(confirmed.raw('ecbiz_interactive_lessons_progress_v1'), null, 'lesson progress key must be cleared');
  assert.equal(confirmed.raw('biz.done'), null, 'lesson Done key must be cleared');
  assert.ok(confirmed.mem.has('biz.last'), 'unrelated progress keys are not part of this reset');
  assert.ok(confirmed.mem.has('ecbiz_interactive_lessons_hints_v1'), 'hints must not be cleared unless requested');
});

test('G18: glossary A-Z sort reorders .def-item nodes case-insensitively', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  h.host.innerHTML = '<div class="def-list">' +
    '<div class="def-item"><b>zebra</b><p>last</p></div>' +
    '<div class="def-item"><b>Apple</b><p>first</p></div>' +
    '<div class="def-item"><b>mango</b><p>third</p></div>' +
    '<div class="def-item"><b>banana</b><p>second</p></div>' +
    '</div>';
  const list = h.host.querySelector('.def-list');
  const terms = () => list.querySelectorAll('.def-item').map(el => el.querySelector('b').textContent);
  assert.deepEqual(terms(), ['zebra', 'Apple', 'mango', 'banana']);
  api.mount(h.host, { mode: 'glossary', sort: true });
  assert.ok(byText(h.host, /A–Z|A-Z/), 'a sort control must be mounted on the glossary');
  assert.equal(api.sortGlossary(h.host, 'az'), 4, 'sortGlossary must process all four terms');
  assert.deepEqual(terms(), ['Apple', 'banana', 'mango', 'zebra'], 'A–Z must ignore case');
  api.sortGlossary(h.host, 'za');
  assert.deepEqual(terms(), ['zebra', 'mango', 'banana', 'Apple'], 'Z–A must reverse the order');
});
