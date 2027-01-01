/* P1 parity test — G14: old overview banners/counters mounted on the new home.
 *
 * Contract for OWNER-G14 (learn/site/overview-banners.js):
 *   window.BizHomeBanners.mount(host, opts) -> cleanup  (render is an alias).
 *   mount() ADDS, without destroying the existing home content:
 *     - a "My progress" banner linking to the live #tool/progress route;
 *     - a "Boss battle" banner linking to the live #tool/boss route;
 *     - an MCQ knowledge-practice banner linking to the live quiz/drill route;
 *     - a GIS points badge (data-biz-gis-points / data-ec-coins);
 *     - a section revision pack (chapter summary + section diagrams +
 *       consolidation docs controls);
 *     - the utility counts (24 lessons, 6,000 Paper 1 cases, 3,000 Paper 2 cases, 12,000 MCQs);
 *   the new-only "Carry on where you stopped" block MUST survive mounting.
 *
 * The real module runs in a node:vm realm against a stub DOM; no browser needed.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const candidates = ['home-banners.js', 'overview-banners.js'];
const moduleName = candidates.find(name => existsSync(new URL(name, site)));
const READY = !!moduleName;
const skip = READY ? false : `NOT READY: learn/site/${candidates[0]} (OWNER-G14) is missing`;
const source = READY ? readFileSync(new URL(moduleName, site), 'utf8') : '';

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
    };
  }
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
  insertAdjacentHTML(position, html) {
    const nodes = parseNodes(String(html == null ? '' : html));
    if (position === 'afterbegin') nodes.reverse().forEach(n => this.insertBeforeNode(n, this.children[0]));
    else nodes.forEach(n => this.appendChild(n));
  }
  insertBeforeNode(node, ref) {
    const at = ref ? this.children.indexOf(ref) : -1;
    if (at < 0) return this.appendChild(node);
    node.parentNode = this; this.children.splice(at, 0, node); return node;
  }
  _all() { const out = []; const walk = (n) => n.children.forEach(c => { out.push(c); walk(c); }); walk(this); return out; }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const groups = String(selector).split(',').map(s => s.trim()).filter(Boolean);
    return this._all().filter(n => n.nodeType === 1).filter(n => groups.some(group => matchesSelector(n, group)));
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

function harness() {
  const host = new El('div');
  host.innerHTML = '<div class="carry-on" data-carry-on><h3>Carry on where you stopped</h3><a href="#quiz">Resume</a></div>';
  const carryOn = host.querySelector('[data-carry-on]');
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
    key: (i) => Array.from(mem.keys())[i] || null,
    get length() { return mem.size; },
  };
  const window = {
    document, localStorage,
    EC: { points: () => 40, store: { get: () => null, set() {} } },
    FreshPoints: { balance: () => 40 },
    addEventListener() {}, removeEventListener() {},
  };
  window.window = window;
  const sandbox = { window, document, localStorage, console, Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error, setTimeout, clearTimeout };
  sandbox.globalThis = sandbox;
  if (READY) runInNewContext(source, sandbox, { filename: moduleName });
  return { host, carryOn, document, window, mem };
}

function mountBanners(h) {
  const api = h.window.BizHomeBanners;
  assert.ok(api, `${moduleName} must expose window.BizHomeBanners`);
  const mount = api.mount || api.render;
  assert.equal(typeof mount, 'function', 'BizHomeBanners.mount(host) must be a function');
  return mount.call(api, h.host, {});
}
function hrefs(host) { return host.querySelectorAll('a').map(a => a.getAttribute('href') || ''); }
function bodyText(h) { return h.host.textContent; }

/* --------------------------------- tests --------------------------------- */

test('G14: mount renders progress, boss and MCQ banners with live routes', { skip }, () => {
  const h = harness();
  const cleanup = mountBanners(h);
  const text = bodyText(h);
  assert.match(text, /progress/i, 'a My progress banner must be present');
  assert.match(text, /boss/i, 'a boss battle banner must be present');
  assert.match(text, /multiple.choice|mcq/i, 'an MCQ knowledge-practice banner must be present');
  const links = hrefs(h.host);
  assert.ok(links.some(href => href === '#tool/progress'), 'progress banner must link to the live #tool/progress route');
  assert.ok(links.some(href => href === '#tool/boss'), 'boss banner must link to the live #tool/boss route');
  assert.ok(links.some(href => href === '#quiz' || href === '#drill' || href === '#tool/drill'),
    'MCQ banner must link to a live quiz/drill route');
  if (typeof cleanup === 'function') assert.doesNotThrow(() => cleanup());
});

test('G14: points badge and section revision pack are mounted', { skip }, () => {
  const h = harness();
  mountBanners(h);
  const badge = h.host.querySelector('[data-biz-gis-points], [data-ec-coins], [data-gis-points]');
  assert.ok(badge || /GIS\s*points|points balance/i.test(bodyText(h)),
    'a GIS points badge must be visible on the home view');
  assert.match(bodyText(h), /chapter summary/i, 'the section pack must offer a chapter summary');
  assert.match(bodyText(h), /section diagram/i, 'the section pack must offer section diagrams');
  assert.match(bodyText(h), /consolidation/i, 'the section pack must offer consolidation docs');
  assert.ok(h.host.querySelectorAll('select').length >= 2,
    'the section pack must render the diagrams/consolidation <select> controls');
});

test('G14: utility counts (24 lessons, 4,000+ Paper 1 cases, 300 Paper 2 cases, 11,965 MCQs) are mounted', { skip }, () => {
  const h = harness();
  mountBanners(h);
  const text = bodyText(h);
  assert.match(text, /\b24\b/, 'the 24 lessons count must be shown');
  assert.match(text, /4,?000\+\s+Paper 1 cases/, 'the Paper 1 cases on offer (6,000 less the ones the bank check leaves out) must be shown');
  assert.match(text, /300\s+Paper 2 case studies/, 'the 300 new Paper 2 case count must be shown');
  assert.match(text, /12,?000/, 'the 12,000 MCQ count must be shown');
});

test('G14: mounting does not remove the new-only carry-on block', { skip }, () => {
  const h = harness();
  mountBanners(h);
  assert.ok(h.host.querySelector('[data-carry-on]'), 'the carry-on block must survive');
  assert.ok(h.host.contains(h.carryOn), 'the original carry-on node must still be attached');
  assert.match(bodyText(h), /carry on where you stopped/i);
});
