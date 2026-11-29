/* P1 parity test — G17: lightweight per-question examiner panel.
 *
 * Real contract (read from learn/site/examiner-panel.js, not assumed):
 *   window.BizExaminerPanel = { mount(host, opts) -> unmount, update(result),
 *     unmount(), unmountAll(), setQuestion(q), examinerFor(result),
 *     examinerText(result), wordTarget(marks), wordTierHint(marks),
 *     guidanceHtml(q, marks), mode() }.
 *   The card is DISPLAY ONLY: "who marked" is derived from result.isAiEvaluated
 *   / result.localAiNote; the Local/Instant selector calls guarded EC.ai.setMode
 *   when EC.ai exists; no autoMark / mark / draft logic is touched.
 *
 * The real module runs in a node:vm realm with a stub DOM and EC shim.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const moduleUrl = new URL('../learn/site/examiner-panel.js', import.meta.url);
const READY = existsSync(moduleUrl);
const skip = READY ? false : 'NOT READY: learn/site/examiner-panel.js (OWNER-G17) is missing';
const source = READY ? readFileSync(moduleUrl, 'utf8') : '';
const code = source.replace(/\/\*[\s\S]*?\*\//g, '');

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
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  getAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name) ? String(this.attrs[name]) : null; }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  removeAttribute(name) { delete this.attrs[name]; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(value) { if (value) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get innerHTML() { return this.children.map(serialise).join(''); }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(value) { this.children = [{ nodeType: 3, text: String(value == null ? '' : value), children: [] }]; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  removeChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) { this.children.splice(at, 1); child.parentNode = null; }
    return child;
  }
  matches(sel) { return matchesSelector(this, sel); }
  closest(sel) { for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, sel)) return at; return null; }
  contains(node) { for (let at = node; at; at = at.parentNode) if (at === this) return true; return false; }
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

function harness({ ai = null } = {}) {
  const host = new El('div');
  const body = new El('body'); body.appendChild(host);
  const document = {
    body, head: new El('head'),
    createElement: (tag) => new El(tag),
    querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
    addEventListener() {}, removeEventListener() {},
  };
  const mem = new Map();
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
  };
  const setModes = [];
  const EC = { store: { get: () => null, set() {} } };
  if (ai) {
    EC.ai = {
      getMode: () => 'instant',
      setMode: (mode) => { setModes.push(mode); },
    };
  }
  const window = { document, localStorage, EC, addEventListener() {}, removeEventListener() {} };
  window.window = window;
  const sandbox = { window, document, localStorage, console, Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error, isFinite, setTimeout, clearTimeout };
  sandbox.globalThis = sandbox;
  if (READY) runInNewContext(source, sandbox, { filename: 'examiner-panel.js' });
  return { host, document, window, mem, api: window.BizExaminerPanel, setModes };
}
function apiOf(h) {
  assert.ok(h.api, 'examiner-panel.js must expose window.BizExaminerPanel');
  for (const name of ['mount', 'update', 'examinerFor', 'examinerText', 'mode']) {
    assert.equal(typeof h.api[name], 'function', `BizExaminerPanel.${name}() must be a function`);
  }
  return h.api;
}

/* --------------------------------- tests --------------------------------- */

test('G17: the panel shows who marked from the result, not invented text', { skip }, () => {
  const h = harness({ ai: {} });
  const api = apiOf(h);
  assert.equal(api.examinerFor({ isAiEvaluated: true }), 'local');
  assert.equal(api.examinerFor({ isAiEvaluated: false }), 'instant');
  assert.match(api.examinerText({ isAiEvaluated: true }), /Local AI/i);
  assert.match(api.examinerText({ isAiEvaluated: false, localAiNote: 'note' }), /Instant Examiner/i);

  const cleanup = api.mount(h.host, { questionId: 'Q1', questionText: 'Justify it. [6 marks]', marks: 6 });
  api.update({ questionId: 'Q1', isAiEvaluated: true, totalScore: 4, maxMarks: 6 });
  assert.match(h.host.textContent, /Local AI/, 'the mounted card must show the Local AI examiner');
  assert.match(h.host.textContent, /4\s*\/\s*6/, 'the result score must be shown');
  if (typeof cleanup === 'function') assert.doesNotThrow(() => cleanup());
});

test('G17: the mode selector is guarded by EC.ai', { skip }, () => {
  const withAi = harness({ ai: {} });
  const api = apiOf(withAi);
  api.mount(withAi.host, { questionId: 'Q2' });
  const local = withAi.host.querySelector('[data-ep-v="local"]');
  assert.ok(local, 'a Local/Instant mode selector must be rendered');
  local.click();
  assert.deepEqual(withAi.setModes, ['local'], 'choosing a mode must go through guarded EC.ai.setMode');
  assert.equal(api.mode(), 'local');

  const withoutAi = harness({ ai: null });
  const api2 = apiOf(withoutAi);
  assert.doesNotThrow(() => {
    api2.mount(withoutAi.host, { questionId: 'Q3' });
    const btn = withoutAi.host.querySelector('[data-ep-v="local"]');
    if (btn) btn.click();
  }, 'the selector must not throw when EC.ai is unavailable');
  assert.equal(typeof api2.mode(), 'string');
  assert.match(code, /aiApi\(\)/, 'mode changes must be routed via the guarded aiApi() helper');
  assert.doesNotMatch(code, /(?<!A\s*&&\s*)EC\.ai\.setMode\s*\(/,
    'EC.ai.setMode must never be called without the aiApi() guard');
});

test('G17: the panel touches no marking logic (no autoMark call)', { skip }, () => {
  assert.doesNotMatch(code, /autoMark\s*\(/, 'the examiner panel must never call autoMark');
  assert.doesNotMatch(code, /\b(?:score|marks?)\s*\+=/, 'the panel must not change scores');
  assert.match(code, /data-ep-line/, 'the display-only result line must be rendered');
  assert.match(code, /Guidance only/, 'the card must declare that marks are unchanged');
});
