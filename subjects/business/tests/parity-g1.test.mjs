/* P0 parity test — G1: "Official past papers" mode inside main Paper 1 practice.
 *
 * Contract for OWNER-G1 (learn/site/pastpapers-mode.js):
 *   window.BizPastPapersMode = { mount(host, opts) -> cleanup, ... };
 *   mount renders a switch offering "Practice bank" and "Official past papers".
 *   Choosing the latter must delegate to window.BizPastPapers.render() so the
 *   real 189 verified questions, their official PDF links (question paper +
 *   mark scheme, and case insert only when non-empty) and the shared answer
 *   card are used. No module / no data -> a friendly message, never a throw.
 *
 * The real pastpapers.js IIFE and the real data files run in the VM; only the
 * DOM and data loader are stubbed.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const dataDir = new URL('../data/', import.meta.url);
const modeUrl = new URL('pastpapers-mode.js', site);
const READY = existsSync(modeUrl);
const skip = READY ? false : 'NOT READY: learn/site/pastpapers-mode.js (OWNER-G1) is missing';
const read = (url) => readFileSync(url, 'utf8');
const modeSource = READY ? read(modeUrl) : '';
const pastPapersSource = read(new URL('pastpapers.js', site));
const questions = JSON.parse(read(new URL('verified-questions.json', dataDir)));
const p1Cases = JSON.parse(read(new URL('verified-p1-cases.json', dataDir)));
const p2Cases = JSON.parse(read(new URL('verified-p2-cases.json', dataDir)));

const flush = async () => { for (let i = 0; i < 8; i += 1) await new Promise(r => setImmediate(r)); };
const plain = (value) => JSON.parse(JSON.stringify(value));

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
    this.disabled = this.hasAttribute('disabled');
    this.listeners = Object.create(null);
    const names = String(this.attrs.class || '').split(/\s+/).filter(Boolean);
    const element = this;
    Object.defineProperty(this, 'className', {
      configurable: true,
      get() { return element.getAttribute('class') || ''; },
      set(value) {
        element.setAttribute('class', String(value));
        names.length = 0;
        String(value).split(/\s+/).filter(Boolean).forEach(name => names.push(name));
      },
    });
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
  get childNodes() { return this.children; }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  insertBefore(node, ref) {
    const at = ref ? this.children.indexOf(ref) : -1;
    if (at < 0) return this.appendChild(node);
    node.parentNode = this; this.children.splice(at, 0, node); return node;
  }
  insertAdjacentHTML(position, html) {
    const nodes = parseNodes(String(html == null ? '' : html));
    if (position === 'afterbegin') nodes.reverse().forEach(node => this.insertBefore(node, this.children[0]));
    else nodes.forEach(node => this.appendChild(node));
  }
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
  const tag = node.tagName.toLowerCase();
  const attrs = Object.keys(node.attrs).map(k => node.attrs[k] === '' ? ` ${k}` : ` ${k}="${node.attrs[k]}"`).join('');
  return `<${tag}${attrs}>${node.children.map(serialise).join('')}</${tag}>`;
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
function makeHarness({ withPastPapers = true, withData = true } = {}) {
  const store = new Map();
  const localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    key: (i) => Array.from(store.keys())[i] || null,
    get length() { return store.size; },
  };
  const host = new El('div');
  const body = new El('body');
  body.appendChild(host);
  const document = {
    body, head: new El('head'),
    createElement: (tag) => new El(tag),
    querySelector: (s) => host.querySelector(s),
    querySelectorAll: (s) => host.querySelectorAll(s),
    getElementById: () => null,
    addEventListener() {}, removeEventListener() {},
  };
  const LearnData = {
    load: (name) => {
      if (!withData) return Promise.reject(new Error('data unavailable'));
      if (name === 'verified-questions') return Promise.resolve(plain(questions));
      if (name === 'verified-p1-cases') return Promise.resolve(plain(p1Cases));
      if (name === 'verified-p2-cases') return Promise.resolve(plain(p2Cases));
      return Promise.reject(new Error('unknown data file ' + name));
    },
  };
  const window = {
    document, localStorage, LearnData,
    EC: { esc: String, store: { get: () => null, set() {} } },
    setTimeout, clearTimeout, setInterval, clearInterval,
    fetch: () => Promise.reject(new Error('offline')),
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
    addEventListener() {}, removeEventListener() {}, scrollTo() {},
    location: { origin: 'https://example.test' },
  };
  window.window = window;
  const sandbox = {
    window, document, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean,
    RegExp, Error, isFinite, parseInt, parseFloat, URL,
    setTimeout, clearTimeout, setInterval, clearInterval, setImmediate,
    fetch: window.fetch,
    CustomEvent: function CustomEvent(type, opts) { this.type = type; this.detail = opts && opts.detail; },
    Event: function Event(type) { this.type = type; },
  };
  sandbox.globalThis = sandbox;
  if (withPastPapers) runInNewContext(pastPapersSource, sandbox, { filename: 'pastpapers.js' });
  if (READY) runInNewContext(modeSource, sandbox, { filename: 'pastpapers-mode.js' });
  return { window, host, store };
}

function modeApi(window) {
  const api = window.BizPastPapersMode;
  assert.ok(api, 'pastpapers-mode.js must expose window.BizPastPapersMode');
  const mount = api.mount || api.render;
  assert.equal(typeof mount, 'function', 'BizPastPapersMode.mount(host) must be a function');
  return { api, mount: (host, opts = {}) => mount.call(api, host, opts) };
}
function findByText(host, re) {
  return host.querySelectorAll('*').find(el => re.test(el.textContent || '')) || null;
}
function modeButton(host, mode) {
  const el = host.querySelectorAll(`[data-ppm="${mode}"]`)[0] || findByText(host, new RegExp(mode === 'pastpapers' ? 'official past papers' : 'practice bank', 'i'));
  assert.ok(el, `the switch must offer the "${mode}" mode`);
  return el;
}
function officialButton(host) { return modeButton(host, 'pastpapers'); }
function offeredCount(host) {
  const allButton = host.querySelectorAll('[data-pp="paper"]').find(b => b.getAttribute('data-v') === 'all');
  if (allButton) {
    const m = /\((\d+)\)/.exec(allButton.textContent);
    if (m) return Number(m[1]);
  }
  return host.querySelectorAll('[data-pp="question"]').length;
}
function pdfLinks(host) {
  return host.querySelectorAll('a').map(a => ({
    href: a.getAttribute('href') || '',
    text: a.textContent || '',
  })).filter(a => /\.pdf$/i.test(a.href));
}

/* --------------------------------- tests -------------------------------- */
test('G1: BizPastPapersMode exists and mount renders the Practice bank / Official past papers switch', { skip }, async () => {
  const { window, host } = makeHarness();
  const { mount } = modeApi(window);
  const cleanup = mount(host);
  assert.ok(/practice bank/i.test(host.textContent), 'the switch must offer "Practice bank"');
  assert.ok(/official past papers/i.test(host.textContent), 'the switch must offer "Official past papers"');

  officialButton(host).click();
  await flush();
  assert.ok(window.BizPastPapers, 'the past-papers module must be used');
  const selected = window.BizPastPapers.getSelected();
  assert.ok(selected && selected.source === 'verified', 'a verified question must be selected');
  assert.ok(host.querySelectorAll('[data-pp="question"]').length > 0, 'the verified question list must render');
  if (typeof cleanup === 'function') assert.doesNotThrow(() => cleanup());
});

test('G1: selecting past papers uses all 189 verified questions and their official PDF links', { skip }, async () => {
  const { window, host } = makeHarness();
  const { mount } = modeApi(window);
  mount(host);
  officialButton(host).click();
  await flush();

  assert.equal(questions.length, 189, 'the local data bank must contain 189 verified questions');
  assert.equal(offeredCount(host), 189, 'the past-paper mode must expose the whole 189-question bank');

  const first = questions[0];
  const links = pdfLinks(host);
  assert.ok(links.some(l => l.href === first.question_pdf), 'the official question paper PDF must be linked');
  assert.ok(links.some(l => l.href === first.mark_scheme_pdf), 'the official mark scheme PDF must be linked');
  assert.ok(!links.some(l => l.href === first.insert_pdf), 'an empty insert_pdf must not create a link');
  assert.ok(!/case insert pdf/i.test(host.textContent), 'an empty insert must omit the insert link entirely');
});

test('G1: a non-empty case insert is linked, and switching back restores the practice bank', { skip }, async () => {
  const { window, host } = makeHarness();
  const { mount } = modeApi(window);
  mount(host);
  officialButton(host).click();
  await flush();

  const withInsert = questions.find(q => q.paper === 2 && /^https:/.test(q.insert_pdf));
  assert.ok(withInsert, 'the data must contain a paper-2 question with an insert PDF');
  const paper2 = host.querySelectorAll('[data-pp="paper"]').find(b => b.getAttribute('data-v') === '2');
  assert.ok(paper2, 'the paper switch must offer Paper 2');
  paper2.click();
  const questionButton = host.querySelectorAll('[data-pp="question"]')
    .find(b => b.getAttribute('data-v') === withInsert.id);
  assert.ok(questionButton, `question ${withInsert.id} must be browsable`);
  questionButton.click();

  const links = pdfLinks(host);
  assert.ok(links.some(l => l.href === withInsert.insert_pdf), 'a non-empty insert_pdf must be linked');
  assert.ok(/case insert pdf/i.test(host.textContent));

  modeButton(host, 'practice').click();
  await flush();
  assert.ok(/practice bank/i.test(host.textContent));
});

test('G1: missing past-paper module or data falls back gracefully without throwing', { skip }, async () => {
  const { window, host } = makeHarness({ withPastPapers: false, withData: false });
  const { mount } = modeApi(window);
  assert.doesNotThrow(() => mount(host), 'mount must not throw when BizPastPapers is absent');
  const button = host.querySelectorAll('[data-ppm="pastpapers"]')[0] || findByText(host, /official past papers/i);
  if (button) assert.doesNotThrow(() => button.click(), 'clicking the switch must not throw');
  await flush();
  assert.ok(host.innerHTML.length > 0, 'the host must still show something useful');
  assert.ok(/not available|could not|couldn't|unavailable|try again|missing|no verified/i.test(host.textContent),
    'the fallback must explain the missing data in friendly language');
  assert.ok(!/TypeError|Cannot read|undefined/i.test(host.textContent), 'no raw error text may leak into the UI');
});
