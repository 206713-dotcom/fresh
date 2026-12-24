/* Minimal DOM + vm fixture for the Business learn-site tools.
 * Enough of the DOM for the real tools.js / boss-canvas.js / theme-shop.js /
 * avatar-studio.js modules to boot, mount, re-render and handle clicks in
 * node:test. No jsdom dependency. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

/* Split a compound selector without breaking on '.'/'#'/'[' inside a quoted
   attribute value (e.g. a[href="#business"]). */
function splitSelector(sel) {
  const parts = [];
  let cur = '', depth = 0, quote = null;
  for (const ch of String(sel)) {
    if (quote) { cur += ch; if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '[') { depth++; cur += ch; continue; }
    if (ch === ']') { depth--; cur += ch; continue; }
    if (depth === 0 && (ch === '.' || ch === '#' || ch === '[')) { if (cur) parts.push(cur); cur = ch; continue; }
    cur += ch;
  }
  if (cur) parts.push(cur);
  return parts;
}
function matchesSelector(node, selector) {
  if (!node || node.nodeType !== 1) return false;
  return splitSelector(selector).filter(Boolean).every(part => {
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

const VOID = new Set(['input', 'br', 'img', 'meta', 'link', 'hr', 'source', 'area']);

export class El {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.parentNode = null;
    this.attrs = Object.assign(Object.create(null), attrs);
    this.style = { setProperty() {}, removeProperty() {} };
    this.listeners = Object.create(null);
    this.value = '';
    this.href = '';
    this.download = '';
    this.checked = false;
    const names = () => String(this.attrs.class || '').split(/\s+/).filter(Boolean);
    this.classList = {
      contains: n => names().includes(n),
      add: n => { const list = names(); if (!list.includes(n)) { list.push(n); this.attrs.class = list.join(' '); } },
      remove: n => { const list = names(); const i = list.indexOf(n); if (i > -1) { list.splice(i, 1); this.attrs.class = list.join(' '); } },
      toggle: (n, force) => {
        const on = force === undefined ? !names().includes(n) : !!force;
        if (on) this.classList.add(n); else this.classList.remove(n);
        return on;
      },
    };
  }
  get className() { return this.getAttribute('class') || ''; }
  set className(v) { this.setAttribute('class', String(v)); }
  get dataset() {
    const out = {};
    for (const k of Object.keys(this.attrs)) {
      if (k.indexOf('data-') === 0) out[k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = this.attrs[k];
    }
    return out;
  }
  get innerHTML() { return this.children.map(serialise).join(''); }
  set innerHTML(html) {
    this.children = parseNodes(String(html == null ? '' : html));
    this.children.forEach(c => { c.parentNode = this; });
  }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(v) {
    this.children = [{ nodeType: 3, text: String(v == null ? '' : v), children: [] }];
    this.children[0].parentNode = this;
  }
  get isConnected() {
    for (let at = this; at; at = at.parentNode) if (at.isRoot) return true;
    return false;
  }
  get childNodes() { return this.children; }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  get id() { return this.getAttribute('id') || ''; }
  set id(v) { this.setAttribute('id', v); }
  getAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n) ? String(this.attrs[n]) : null; }
  setAttribute(n, v) { this.attrs[n] = String(v); }
  hasAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n); }
  removeAttribute(n) { delete this.attrs[n]; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(v) { if (v) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) {
    const i = ref ? this.children.indexOf(ref) : -1;
    if (i < 0) return this.appendChild(c);
    c.parentNode = this; this.children.splice(i, 0, c); return c;
  }
  insertAdjacentHTML(pos, html) {
    const nodes = parseNodes(String(html == null ? '' : html));
    if (pos === 'afterbegin') nodes.reverse().forEach(n => this.insertBefore(n, this.children[0]));
    else nodes.forEach(n => this.appendChild(n));
  }
  removeChild(c) {
    const i = this.children.indexOf(c);
    if (i > -1) this.children.splice(i, 1);
    c.parentNode = null;
    return c;
  }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  _all() {
    const out = [];
    const walk = n => n.children.forEach(c => { out.push(c); walk(c); });
    walk(this);
    return out;
  }
  querySelector(s) { return this.querySelectorAll(s)[0] || null; }
  querySelectorAll(s) {
    const groups = String(s).split(',').map(x => x.trim()).filter(Boolean);
    return this._all().filter(n => n.nodeType === 1).filter(n => groups.some(group => {
      const parts = group.split(/\s+/);
      if (!matchesSelector(n, parts[parts.length - 1])) return false;
      for (let i = parts.length - 2; i >= 0; i -= 1) {
        let found = false;
        for (let at = n.parentNode; at; at = at.parentNode) if (matchesSelector(at, parts[i])) { found = true; break; }
        if (!found) return false;
      }
      return true;
    }));
  }
  addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); }
  removeEventListener(t, fn) {
    const l = this.listeners[t] || [];
    const i = l.indexOf(fn);
    if (i > -1) l.splice(i, 1);
  }
  click() {
    const e = { type: 'click', target: this, preventDefault() {}, stopPropagation() {} };
    for (let at = this; at; at = at.parentNode) if (at.nodeType === 1) (at.listeners.click || []).slice().forEach(fn => fn(e));
  }
  closest(s) {
    for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, s)) return at;
    return null;
  }
  matches(s) { return matchesSelector(this, s); }
  contains(n) { for (let at = n; at; at = at.parentNode) if (at === this) return true; return false; }
  focus() {}
  scrollIntoView() {}
  getBoundingClientRect() { return { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }; }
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
      if (!m[4] && !VOID.has(tag)) stack.push(el);
    } else if (m[5] && stack.length) {
      stack[stack.length - 1].children.push({ nodeType: 3, text: m[5], children: [] });
    }
  }
  return roots;
}

function serialise(node) {
  if (node.nodeType === 3) return node.text;
  const tag = node.tagName.toLowerCase();
  const attrs = Object.keys(node.attrs).map(k => node.attrs[k] === '' ? ` ${k}` : ` ${k}="${node.attrs[k]}"`).join('');
  return `<${tag}${attrs}>${node.children.map(serialise).join('')}</${tag}>`;
}

export function newSandbox(seed = {}) {
  const mem = new Map();
  for (const [k, v] of Object.entries(seed)) mem.set(k, typeof v === 'string' ? v : JSON.stringify(v));
  const localStorage = {
    getItem: k => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: k => { mem.delete(k); },
    key: i => Array.from(mem.keys())[i] ?? null,
    get length() { return mem.size; },
  };
  const timers = [];
  class Blob {
    constructor(parts, opts) { this.parts = parts; this.text = parts.join(''); this.type = (opts && opts.type) || ''; }
  }
  const blobs = [];
  const urlApi = {
    createObjectURL: blob => { blobs.push(blob); return 'blob:test/' + blobs.length; },
    revokeObjectURL() {},
  };
  const body = new El('body');
  const head = new El('head');
  const documentElement = new El('html');
  documentElement.isRoot = true;
  body.parentNode = documentElement;
  const document = {
    body, head, documentElement,
    createElement: tag => new El(tag),
    getElementById: () => null,
    querySelector: s => body.querySelector(s),
    querySelectorAll: s => body.querySelectorAll(s),
    addEventListener() {}, removeEventListener() {},
  };
  const window = {
    document, localStorage, console,
    URL: urlApi, webkitURL: urlApi, Blob,
    location: { hash: '', href: '', search: '', pathname: '/', replace() {}, assign() {} },
    history: { replaceState() {}, pushState() {} },
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve([]), text: () => Promise.resolve('') }),
    CustomEvent: function () {}, Event: function () {},
    setTimeout: fn => { timers.push(fn); return timers.length; },
    clearTimeout() {}, setInterval: () => timers.length + 1, clearInterval() {},
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    addEventListener() {}, removeEventListener() {},
    navigator: { userAgent: 'test' },
    innerWidth: 1200, innerHeight: 900,
    devicePixelRatio: 1,
    AudioContext: null, webkitAudioContext: null,
    URLSearchParams,
    Math, JSON, Date, Array, Object, String, Number, Boolean,
    parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
  };
  window.window = window;
  window.self = window;
  const sandbox = {
    window, document, localStorage, console,
    URL: urlApi, Blob, location: window.location, history: window.history,
    setTimeout: window.setTimeout, clearTimeout: window.clearTimeout,
    setInterval: window.setInterval, clearInterval: window.clearInterval,
    fetch: (...args) => window.fetch(...args),
    CustomEvent: window.CustomEvent, Event: window.Event,
    URLSearchParams, Math, JSON, Date, Array, Object, String, Number, Boolean,
    parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
  };
  vm.createContext(sandbox);
  const run = file => {
    const path = typeof file === 'string' ? file : fileURLToPath(file);
    const src = readFileSync(path, 'utf8');
    vm.runInContext(src, sandbox, { filename: path });
  };
  return { window, document, localStorage, sandbox, run, blobs, mem };
}
