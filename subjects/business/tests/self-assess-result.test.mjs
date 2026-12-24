import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

/* The self-assessment entry point must sit on the marking result itself, not
 * only inside the collapsed "Past attempts" panel. These checks run the real
 * practice.js + history.js IIFEs in one VM with a small fake DOM, mark an
 * answer through the real wire() path, then self-assess it from the result
 * card. The override stays a separate history entry beside the original mark. */

const base = new URL('../learn/site/', import.meta.url);
const read = (name) => readFileSync(new URL(name, base), 'utf8');
const practiceSource = read('practice.js');
const historySource = read('history.js');

/* ----------------------------- tiny fake DOM ----------------------------- */
function serialise(node) {
  if (node.nodeType === 3) return node.text;
  const tag = node.tagName.toLowerCase();
  const attrs = Object.keys(node.attrs).map(key => node.attrs[key] === ''
    ? ` ${key}` : ` ${key}="${node.attrs[key]}"`).join('');
  return `<${tag}${attrs}>${node.children.map(serialise).join('')}</${tag}>`;
}
function matchesSelector(node, selector) {
  if (node.nodeType !== 1) return false;
  return String(selector).split(/(?=[.#[])/).every(part => {
    if (!part) return true;
    if (part.startsWith('[') && part.endsWith(']')) return node.hasAttribute(part.slice(1, -1));
    if (part.startsWith('.')) return node.classList.contains(part.slice(1));
    if (part.startsWith('#')) return node.getAttribute('id') === part.slice(1);
    return node.tagName === part.toUpperCase();
  });
}
class FakeElement {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = tag.toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.parentNode = null;
    this.attrs = Object.assign(Object.create(null), attrs);
    this.dataset = Object.create(null);
    this.classList = {
      toggle: (name, force) => {
        const set = new Set(String(this.attrs.class || '').split(/\s+/).filter(Boolean));
        const on = force === undefined ? !set.has(name) : !!force;
        if (on) set.add(name); else set.delete(name);
        this.attrs.class = Array.from(set).join(' ');
        return on;
      },
      contains: (name) => String(this.attrs.class || '').split(/\s+/).includes(name),
      add: (name) => this.classList.toggle(name, true),
      remove: (name) => this.classList.toggle(name, false),
    };
    this.listeners = Object.create(null);
    Object.keys(attrs).forEach((key) => {
      if (key.startsWith('data-')) {
        const camel = key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        this.dataset[camel] = attrs[key];
      }
    });
    this._html = '';
  }
  getAttribute(name) {
    return Object.prototype.hasOwnProperty.call(this.attrs, name) ? String(this.attrs[name]) : null;
  }
  setAttribute(name, value) {
    this.attrs[name] = String(value);
    if (name.startsWith('data-')) {
      const camel = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      this.dataset[camel] = String(value);
    }
  }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  removeAttribute(name) {
    delete this.attrs[name];
    if (name.startsWith('data-')) {
      const camel = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      delete this.dataset[camel];
    }
  }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(value) { if (value) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get innerHTML() { return this.children.length ? this.children.map(serialise).join('') : this._html; }
  set innerHTML(html) {
    this._html = String(html == null ? '' : html);
    this.children = parseNodes(this._html);
    this.children.forEach((child) => { child.parentNode = this; });
  }
  get firstElementChild() { return this.children[0] || null; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  append(...nodes) { nodes.forEach(node => {
    if (typeof node === 'string') { const text = { nodeType: 3, text: node, children: [] }; this.children.push(text); }
    else this.appendChild(node);
  }); }
  insertBefore(node, ref) {
    const at = ref ? this.children.indexOf(ref) : -1;
    if (at < 0) return this.appendChild(node);
    node.parentNode = this; this.children.splice(at, 0, node); return node;
  }
  removeChild(child) {
    const at = this.children.indexOf(child);
    if (at >= 0) { this.children.splice(at, 1); child.parentNode = null; }
    return child;
  }
  replaceChild(next, old) {
    const at = this.children.indexOf(old);
    if (at < 0) return null;
    next.parentNode = this; this.children.splice(at, 1, next); old.parentNode = null; return old;
  }
  addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); }
  removeEventListener(type, fn) {
    const list = this.listeners[type] || [];
    const at = list.indexOf(fn);
    if (at >= 0) list.splice(at, 1);
  }
  dispatch(type, target = this) {
    const event = { type, target, preventDefault() {}, stopPropagation() {} };
    (this.listeners[type] || []).slice().forEach((fn) => fn(event));
  }
  click() {
    const event = { type: 'click', target: this, preventDefault() {}, stopPropagation() {} };
    for (let at = this; at; at = at.parentNode) {
      if (at.nodeType === 1) (at.listeners.click || []).slice().forEach(fn => fn(event));
    }
  }
  contains(node) {
    for (let at = node; at; at = at.parentNode) if (at === this) return true;
    return false;
  }
  closest(selector) {
    for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, selector)) return at;
    return null;
  }
  _all() {
    const out = [];
    const walk = (node) => node.children.forEach((child) => { out.push(child); walk(child); });
    walk(this);
    return out;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const parts = selector.trim().split(/\s+/);
    const matches = (node, part) => matchesSelector(node, part);
    return this._all().filter(node => node.nodeType === 1).filter(node => parts.every((part, i) => {
      if (i === parts.length - 1) return matches(node, part);
      for (let at = node.parentNode; at; at = at.parentNode) if (matches(at, part)) return true;
      return false;
    }));
  }
  get text() { return this.children.map(c => c.text).join(''); }
  get textContent() { return this.text; }
  set textContent(value) {
    const node = { nodeType: 3, text: String(value == null ? '' : value), children: [] };
    node.parentNode = this;
    this.children = [node];
  }
}
/* Only the markup the two modules emit needs parsing: tags, data-* attributes,
 * class, hidden and text. Scripts/styles are inert and skipped. */
function parseNodes(html) {
  const roots = [];
  const stack = [];
  const re = /<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<\/([\w-]+)\s*>|<([\w-]+)([\s\S]*?)(\/?)>|([^<]+)/g;
  let match;
  while ((match = re.exec(html)) !== null) {
    if (match[1]) { if (stack.length) stack.pop(); continue; }
    if (match[2]) {
      const tag = match[2].toLowerCase();
      if (tag === '!doctype' || tag === 'br' || tag === 'input' || tag === 'img' || tag === 'meta' || tag === 'link') continue;
      const attrs = Object.create(null);
      const are = /([\w:-]+)(?:\s*=\s*"([^"]*)")?/g;
      let am;
      while ((am = are.exec(match[3] || '')) !== null) attrs[am[1]] = am[2] === undefined ? '' : am[2];
      const el = new FakeElement(tag, attrs);
      if (stack.length) stack[stack.length - 1].appendChild(el); else roots.push(el);
      if (!match[4]) stack.push(el);
    } else if (match[5] && stack.length) {
      const node = { nodeType: 3, text: match[5], children: [] };
      stack[stack.length - 1].children.push(node);
    }
  }
  return roots;
}

function makeHarness() {
  const store = new Map();
  const localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    key: (i) => Array.from(store.keys())[i] || null,
    get length() { return store.size; },
  };
  const head = new FakeElement('head');
  /* practice.js loads the marker by injecting a script: resolve it at once. */
  head.appendChild = (el) => {
    const out = FakeElement.prototype.appendChild.call(head, el);
    if (el && typeof el.onload === 'function') el.onload();
    return out;
  };
  const root = new FakeElement('div');
  const body = new FakeElement('body');
  body.appendChild(root);
  const document = {
    body, head,
    createElement: (tag) => new FakeElement(tag),
    querySelector: (selector) => head.querySelector(selector),
    querySelectorAll: (selector) => head.querySelectorAll(selector),
    getElementById: () => null,
    addEventListener: () => {},
    dispatchEvent: () => {},
  };
  const result = {
    totalScore: 4, maxMarks: 8, level: 'Level 2',
    examinerNotes: 'Two developed points.', aoBreakdown: {},
    strengths: ['Used case figures'], improvements: ['Develop the second point'],
  };
  const window = {
    document, localStorage,
    setInterval: () => 1, clearInterval: () => {},
    setTimeout, clearTimeout,
    fetch: () => Promise.reject(new Error('offline')),
    addEventListener: () => {},
  };
  window.window = window;
  const EC = { autoMark: () => Promise.resolve(result) };
  window.EC = EC;
  const sandbox = {
    window, EC, document, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error, isFinite,
    setTimeout, clearTimeout, setInterval, clearInterval, WeakMap, Map, Set,
    CustomEvent: function CustomEvent() {},
    MutationObserver: class { observe() {} disconnect() {} },
    Event: function Event() {},
  };
  sandbox.globalThis = sandbox;
  /* practice.js is loaded before history.js in index.html; both share the fake
   * window, so the lazy BizHistory lookups resolve at use time. */
  runInNewContext(practiceSource, sandbox, { filename: 'practice.js' });
  runInNewContext(historySource, sandbox, { filename: 'history.js' });
  return { window, root, store, result };
}

const scenario = {
  scenario_id: 'P1_H2_SET_01', unit: '1.1',
  scenario_stem: 'A firm makes and sells widgets.',
  case_study_insert: { main_stem: 'A firm makes widgets.' },
  questions: [{
    part: 'a', number: '1', mark_value: 8,
    question_text: 'Explain two ways the firm could improve motivation.',
    mark_scheme: { knowledge_max_2: ['Job rotation', 'Praise board'] },
    model_answer: 'Job rotation and praise boards.',
    qwen_marking_keys: { valid_app_words: ['job rotation'] },
  }],
};
const question = scenario.questions[0];
const qid = `${scenario.scenario_id}:${question.part}`;
const find = (id) => (id === qid ? [scenario, question, 1] : null);
const plain = (v) => JSON.parse(JSON.stringify(v));
const flush = async () => { for (let i = 0; i < 8; i += 1) await new Promise(r => setImmediate(r)); };

async function markedCard() {
  const harness = makeHarness();
  harness.root.innerHTML = harness.window.BizPractice.questionHtml(scenario, question, 1);
  const card = harness.root.querySelector('[data-wq]');
  harness.window.BizPractice.wire(harness.root, find);
  const ta = card.querySelector('textarea');
  ta.value = 'Job rotation varies tasks. A praise board raises motivation.';
  card.querySelector('[data-wq-mark]').click();
  await flush();
  return { ...harness, card };
}

test('the result card carries a "Self-assess / change mark" control beside both marks', async () => {
  const { card } = await markedCard();
  const result = card.querySelector('.wq-result');
  const button = result.querySelector('[data-bp-result-self]');
  assert.ok(button, 'the marking result must carry the self-assess control');
  assert.equal(button.textContent, 'Self-assess / change mark', 'the control label must be exact');
  assert.equal(button.tagName, 'BUTTON', 'the control must be a real button');
  assert.equal(button.getAttribute('type'), 'button');

  assert.match(result.innerHTML, /Examiner mark/, 'the examiner mark must be labelled');
  assert.match(result.innerHTML, /Your mark \(self-assessed\)/, 'the self-assessed mark must be labelled');
  assert.equal(result.querySelector('[data-bp-yours]').hidden, true, 'no self-assessed mark before saving');
});

test('saving from the result card keeps the examiner mark and records the new one', async () => {
  const { card, window } = await markedCard();
  const H = window.BizHistory;
  assert.equal(H.forQuestion(qid).length, 1, 'one examiner attempt recorded');

  card.querySelector('[data-bp-result-self]').click();
  const host = card.querySelector('[data-bp-result-ov]');
  const ov = host.querySelector('[data-bh-ov]');
  assert.ok(ov, 'the existing renderOverride panel must mount in the result card');
  assert.match(ov.innerHTML, /Examiner mark/, 'the panel names the examiner mark');
  assert.match(ov.innerHTML, /Your mark \(self-assessed\)/, 'the panel names the self-assessed mark');
  assert.match(ov.innerHTML, /Benefit of Doubt/, 'the existing preset reasons are reused');

  const reason = ov.querySelectorAll('[data-bh-reason]')
    .find(b => b.getAttribute('data-bh-reason') === 'Benefit of Doubt');
  assert.ok(reason, 'a reason must be selectable');
  reason.click();
  ov.querySelectorAll('[data-bh-mark]').find(b => b.getAttribute('data-bh-mark') === '7').click();
  ov.querySelector('[data-bh-save]').click();

  const attempts = plain(H.forQuestion(qid));
  assert.equal(attempts.length, 2, 'the override is a separate history entry');
  const [first, saved] = attempts;
  assert.equal(first.total, 4, 'the original examiner mark is unchanged');
  assert.equal(saved.total, 4, 'the override entry keeps the examiner mark too');
  assert.equal(saved.override.total, 7, 'the self-assessed mark is recorded');
  assert.equal(saved.override.reason, 'Benefit of Doubt', 'the reason is recorded');

  const yours = card.querySelector('[data-bp-yours]');
  assert.equal(yours.hidden, false, 'the self-assessed mark stays visible after saving');
  assert.equal(card.querySelector('[data-bp-examiner]').textContent, '4/8', 'the examiner mark stays visible');
  assert.match(yours.textContent, /7\/8/, 'the result card shows the new mark');
  assert.equal(card.querySelector('[data-bp-hist-count]').textContent, '2 attempts',
    'the history count follows the recorded override');
});

test('the same render path gives Paper 2 results the control', () => {
  const { window } = makeHarness();
  const html = window.BizPractice.resultHtml(
    { totalScore: 6, maxMarks: 12, aoBreakdown: {}, strengths: [], improvements: [] },
    { mark_value: 12, number: '1' });
  assert.match(html, /data-bp-result-self/, 'Paper 2 uses the same resultHtml');
  assert.match(html, /Examiner mark/);
  assert.match(html, /Your mark \(self-assessed\)/);
});
