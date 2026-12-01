/* P1 parity test — G9: feedback / bug-report Google Form link.
 *
 * Contract for OWNER-G9 (learn/site/feedback-link.js, new):
 *   window.BizFeedbackLink = {
 *     URL: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform',
 *     inject(host?, opts?) -> element|boolean,  // idempotent
 *     html() -> string                          // the anchor markup
 *   };
 * inject() adds an <a href=URL target="_blank" rel="noopener"> to the Resources
 * menu / mobile drawer (or the given host), labelled with feedback wording.
 * Running the real source in a VM; only the DOM is stubbed.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const MODULE = new URL('feedback-link.js', site);
const READY = existsSync(MODULE);
const skip = READY ? false : 'NOT READY: learn/site/feedback-link.js (OWNER-G9) is missing';
const source = READY ? readFileSync(MODULE, 'utf8') : '';
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform';
const pick = (api, names) => names.map(n => api[n]).find(f => typeof f === 'function') || null;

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
const VOID = new Set(['input', 'br', 'img', 'meta', 'link', 'hr']);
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
    Object.defineProperty(this, 'className', {
      configurable: true,
      get: () => this.getAttribute('class') || '',
      set: (v) => this.setAttribute('class', String(v)),
    });
    /* Real DOM elements reflect these common IDL attributes onto their
       attributes; the module assigns a.href / a.target / a.rel / node.id. */
    for (const prop of ['id', 'href', 'target', 'rel', 'title', 'type']) {
      Object.defineProperty(this, prop, {
        configurable: true,
        get() { const v = this.getAttribute(prop); return v === null ? '' : v; },
        set(v) { this.setAttribute(prop, v == null ? '' : String(v)); },
      });
    }
    this.classList = {
      contains: (n) => names.includes(n),
      add: (n) => { if (!names.includes(n)) { names.push(n); this.attrs.class = names.join(' '); } },
      remove: (n) => { const i = names.indexOf(n); if (i > -1) { names.splice(i, 1); this.attrs.class = names.join(' '); } },
      toggle: (n, f) => { const on = f === undefined ? !names.includes(n) : !!f; if (on) this.classList.add(n); else this.classList.remove(n); return on; },
    };
  }
  get id() { return this.getAttribute('id') || ''; }
  set id(v) { this.setAttribute('id', String(v)); }
  get href() { return this.getAttribute('href') || ''; }
  set href(v) { this.setAttribute('href', String(v)); }
  get target() { return this.getAttribute('target') || ''; }
  set target(v) { this.setAttribute('target', String(v)); }
  get rel() { return this.getAttribute('rel') || ''; }
  set rel(v) { this.setAttribute('rel', String(v)); }
  get title() { return this.getAttribute('title') || ''; }
  set title(v) { this.setAttribute('title', String(v)); }
  get innerHTML() { return this.children.length ? this.children.map(serialise).join('') : ''; }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(v) { this.children = [{ nodeType: 3, text: String(v == null ? '' : v), children: [] }]; this.children[0].parentNode = this; }
  get childNodes() { return this.children; }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  getAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n) ? String(this.attrs[n]) : null; }
  setAttribute(n, v) { this.attrs[n] = String(v); }
  hasAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n); }
  removeAttribute(n) { delete this.attrs[n]; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(v) { if (v) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { const i = ref ? this.children.indexOf(ref) : -1; if (i < 0) return this.appendChild(c); c.parentNode = this; this.children.splice(i, 0, c); return c; }
  insertAdjacentHTML(pos, html) { const nodes = parseNodes(String(html == null ? '' : html)); if (pos === 'afterbegin') nodes.reverse().forEach(n => this.insertBefore(n, this.children[0])); else nodes.forEach(n => this.appendChild(n)); }
  removeChild(c) { const i = this.children.indexOf(c); if (i > -1) this.children.splice(i, 1); c.parentNode = null; return c; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  _all() { const out = []; const walk = (n) => n.children.forEach(c => { out.push(c); walk(c); }); walk(this); return out; }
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
  removeEventListener(t, fn) { const l = this.listeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); }
  click() { const e = { type: 'click', target: this, preventDefault() {}, stopPropagation() {} }; for (let at = this; at; at = at.parentNode) if (at.nodeType === 1) (at.listeners.click || []).slice().forEach(fn => fn(e)); }
  closest(s) { for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, s)) return at; return null; }
  contains(n) { for (let at = n; at; at = at.parentNode) if (at === this) return true; return false; }
  focus() {}
}

/* ------------------------------- harness -------------------------------- */
function harness() {
  const body = new El('body');
  const document = {
    body, head: new El('head'),
    createElement: (tag) => new El(tag),
    getElementById: (id) => body.querySelectorAll('*').find(el => el.getAttribute('id') === id) || null,
    querySelector: (s) => body.querySelector(s),
    querySelectorAll: (s) => body.querySelectorAll(s),
    addEventListener() {}, removeEventListener() {},
    readyState: 'loading',
  };
  const window = {
    document, console,
    setTimeout, clearTimeout,
    addEventListener() {}, removeEventListener() {},
    location: { origin: 'https://example.test' },
    String, Object, Array,
  };
  window.window = window;
  const sandbox = { window, document, console, String, Object, Array, setTimeout, clearTimeout };
  vm.createContext(sandbox);
  if (READY) vm.runInContext(source, sandbox, { filename: 'feedback-link.js' });
  return { window, document, body, api: window.BizFeedbackLink || null };
}
const apiOf = (h) => {
  assert.ok(h.api, 'feedback-link.js must expose window.BizFeedbackLink');
  return h.api;
};
const anchors = (h) => h.body.querySelectorAll('a').filter(a => (a.getAttribute('href') || '') === FORM_URL);

/* --------------------------------- tests -------------------------------- */
test('G9: BizFeedbackLink exposes the exact Google Form URL', { skip }, () => {
  const api = apiOf(harness());
  const url = api.URL || api.url || (typeof api.url === 'function' ? api.url() : null);
  assert.equal(url, FORM_URL, 'the module must carry the exact feedback form URL');
  assert.ok(typeof api.inject === 'function' || typeof api.render === 'function' || typeof api.mount === 'function',
    'the module must provide an inject/render/mount function');
});

test('G9: the generated anchor carries the exact URL with target=_blank and rel=noopener', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const htmlFn = pick(api, ['html', 'renderHtml', 'linkHtml', 'toHtml']);
  if (htmlFn) {
    const html = htmlFn.call(api);
    assert.match(html, /https:\/\/docs\.google\.com\/forms\/d\/e\/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw\/viewform/, 'exact URL in the anchor');
    assert.match(html, /target=["']_blank["']/, 'the form opens in a new tab');
    assert.match(html, /rel=["'][^"']*noopener[^"']*["']/, 'rel must include noopener');
    assert.match(html, /feedback|bug|suggestion/i, 'the link is labelled as feedback/bug/suggestion');
  } else {
    /* This module builds anchors through DOM APIs instead of exposing html(). */
    const host = h.body.appendChild(new El('div', { id: 'resourcesMenu' }));
    const a = pick(api, ['inject', 'render', 'mount']).call(api, host);
    assert.ok(a, 'inject() returns the generated anchor');
    assert.equal(a.getAttribute('href'), FORM_URL, 'exact URL in the anchor');
    assert.equal(a.getAttribute('target'), '_blank', 'the form opens in a new tab');
    assert.match(a.getAttribute('rel') || '', /\bnoopener\b/, 'rel must include noopener');
    assert.match(a.textContent, /feedback|bug|suggestion/i, 'the link is labelled as feedback/bug/suggestion');
  }
});

test('G9: inject(host) adds the feedback anchor with safe attributes', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const inject = pick(api, ['inject', 'mount', 'render', 'add']);
  assert.ok(inject, 'needs an inject()/mount() function');
  const host = h.body.appendChild(new El('div', { id: 'resourcesMenu' }));
  host.innerHTML = '<button>Glossary</button>';
  inject.call(api, host);
  assert.equal(anchors(h).length, 1, 'exactly one feedback anchor is added to the host');
  const a = anchors(h)[0];
  assert.equal(a.getAttribute('href'), FORM_URL);
  assert.equal(a.getAttribute('target'), '_blank');
  assert.match(a.getAttribute('rel') || '', /\bnoopener\b/);
  assert.match(a.textContent, /feedback|bug|suggestion/i, 'the label explains the link');
});

test('G9: inject is idempotent and never duplicates the form link', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const inject = pick(api, ['inject', 'mount', 'render', 'add']);
  const host = h.body.appendChild(new El('div', { id: 'resourcesMenu' }));
  inject.call(api, host);
  inject.call(api, host);
  assert.equal(anchors(h).length, 1, 'injecting twice must not create a second link');
});

test('G9: inject() with no host finds the resources menu / drawer', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const inject = pick(api, ['inject', 'mount', 'render', 'add']);
  const menu = h.body.appendChild(new El('div', { id: 'resourcesMenu' }));
  /* The live drawer id is #bizMobileNav (see site/chrome.js). */
  const drawer = h.body.appendChild(new El('nav', { id: 'bizMobileNav' }));
  inject.call(api);
  assert.ok(menu.querySelectorAll('a').length > 0 && drawer.querySelectorAll('a').length > 0,
    'with no host argument, inject() fills both the Resources menu and mobile drawer');
  assert.equal(anchors(h).length, 2, 'both discovered hosts receive the exact form URL');
  assert.equal(api.links().length, 2, 'links() reports the injected anchors');
  api.remove();
  assert.equal(anchors(h).length, 0, 'remove() takes the injected links back out');
});

test('G9: the injected link is an external anchor, not an in-app route', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const inject = pick(api, ['inject', 'mount', 'render', 'add']);
  const host = h.body.appendChild(new El('div'));
  inject.call(api, host);
  const a = anchors(h)[0];
  assert.ok(a, 'a feedback anchor exists');
  assert.equal(a.tagName, 'A', 'the control must be an <a href>, not a button');
  assert.ok(!/^#/.test(a.getAttribute('href') || ''), 'the href is the external form, not a hash route');
});
