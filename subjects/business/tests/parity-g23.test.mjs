/* P1 parity test — G23: Escape closes overlays + command-word coach reuse.
 *
 * Real contracts (read from learn/site/dialog-keys.js and command-coach.js):
 *   window.BizDialogKeys = { mount(target, opts), unmount(), closeTop(),
 *     sweep(), ready(), version } — Escape-only keydown, closes via the overlay's
 *     own close control and restores the focus recorded outside the dialog.
 *   window.BizCommandCoach = { mount(host, opts), unmount(host), refresh(),
 *     helpFor(text), helpChip(text), htmlFor(text), commandWords(), ready() } —
 *     every lookup delegates to window.BizMarkingView.commandWordHelp /
 *     commandWords; it never keeps a second command-word table.
 *
 * All three real sources (marking-view.js, command-coach.js, dialog-keys.js)
 * run in one node:vm realm with a stub DOM; no browser or marker engine.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const files = ['marking-view.js', 'command-coach.js', 'dialog-keys.js'];
const absent = files.filter(name => !existsSync(new URL(name, site)));
const READY = absent.length === 0;
const skip = READY ? false : `NOT READY: learn/site/${absent[0]} (OWNER-G23) is missing`;
const read = (name) => readFileSync(new URL(name, site), 'utf8');
const coachSource = READY ? read('command-coach.js') : '';
const markingSource = READY ? read('marking-view.js') : '';
const keysSource = READY ? read('dialog-keys.js') : '';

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
    const list = () => String(this.attrs.class || '').split(/\s+/).filter(Boolean);
    this.classList = {
      contains: (name) => list().includes(name),
      add: (name) => { const names = list(); if (!names.includes(name)) names.push(name); this.attrs.class = names.join(' '); },
      remove: (name) => { const names = list(); const i = names.indexOf(name); if (i > -1) names.splice(i, 1); this.attrs.class = names.join(' '); },
    };
  }
  get className() { return this.attrs.class || ''; }
  set className(value) { this.attrs.class = String(value); }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  get nextSibling() {
    if (!this.parentNode) return null;
    const at = this.parentNode.children.indexOf(this);
    return at > -1 ? this.parentNode.children[at + 1] || null : null;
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
  appendChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) this.children.splice(at, 1);
    child.parentNode = this; this.children.push(child); return child;
  }
  insertBefore(node, ref) {
    const at = ref ? this.children.indexOf(ref) : -1;
    if (at < 0) return this.appendChild(node);
    node.parentNode = this; this.children.splice(at, 0, node); return node;
  }
  removeChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) { this.children.splice(at, 1); child.parentNode = null; }
    return child;
  }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  insertAdjacentHTML(position, html) {
    const nodes = parseNodes(String(html == null ? '' : html));
    if (position === 'afterbegin') nodes.reverse().forEach(n => this.insertBefore(n, this.children[0]));
    else nodes.forEach(n => this.appendChild(n));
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
  focus() {
    if (this.ownerDocument) {
      this.ownerDocument.activeElement = this;
      this.ownerDocument.dispatchEvent({ type: 'focusin', target: this });
    }
  }
  blur() { if (this.ownerDocument && this.ownerDocument.activeElement === this) this.ownerDocument.activeElement = null; }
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
  const docListeners = Object.create(null);
  const document = {
    body: new El('body'), head: new El('head'), activeElement: null,
    createElement: (tag) => new El(tag),
    getElementById: () => null,
    querySelector: (sel) => document.body.querySelectorAll(sel)[0] || null,
    querySelectorAll: (sel) => document.body.querySelectorAll(sel),
    addEventListener: (t, fn) => { (docListeners[t] || (docListeners[t] = [])).push(fn); },
    removeEventListener: (t, fn) => {
      const list = docListeners[t] || []; const at = list.indexOf(fn);
      if (at > -1) list.splice(at, 1);
    },
    dispatchEvent: (ev) => { (docListeners[ev.type] || []).slice().forEach(fn => fn(ev)); return true; },
  };
  El.prototype.ownerDocument = document;
  const window = {
    document, location: { hash: '' }, EC: { esc: String },
    addEventListener() {}, removeEventListener() {},
    CustomEvent: function CustomEvent(type, opts) { this.type = type; this.detail = opts && opts.detail; },
    Event: function Event(type) { this.type = type; },
  };
  window.window = window;
  const mem = new Map();
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
  };
  const sandbox = {
    window, document, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error,
    setTimeout, clearTimeout,
    CustomEvent: window.CustomEvent, Event: window.Event,
  };
  sandbox.globalThis = sandbox;
  if (READY) {
    runInNewContext(markingSource, sandbox, { filename: 'marking-view.js' });
    runInNewContext(coachSource, sandbox, { filename: 'command-coach.js' });
    runInNewContext(keysSource, sandbox, { filename: 'dialog-keys.js' });
  }
  return {
    window, document, body: document.body, mem,
    dispatchKey(key, target) {
      const ev = { type: 'keydown', key, code: key, target: target || document.activeElement || document.body,
        preventDefault() {}, stopPropagation() {} };
      document.dispatchEvent(ev);
      return ev;
    },
  };
}
function makeOverlay(h) {
  const trigger = h.document.createElement('button');
  trigger.textContent = 'Recall';
  h.body.appendChild(trigger);
  trigger.focus(); // recorded as the last focus OUTSIDE a dialog
  const overlay = h.document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = '<button type="button" data-close aria-label="Close">Close</button>';
  const close = overlay.querySelector('[data-close]');
  close.addEventListener('click', () => { overlay.hidden = true; });
  h.body.appendChild(overlay);
  const inner = overlay.querySelector('button');
  inner.focus();
  return { trigger, overlay, inner };
}
const isOpen = (overlay) => !overlay.hidden && overlay.style.display !== 'none';
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* --------------------------------- tests --------------------------------- */

test('G23: Escape closes the overlay and restores focus to the opener', { skip }, () => {
  const h = harness();
  const api = h.window.BizDialogKeys;
  assert.ok(api, 'dialog-keys.js must expose window.BizDialogKeys');
  assert.equal(typeof api.mount, 'function', 'BizDialogKeys.mount() must be a function');
  const unmount = api.mount();
  const { trigger, overlay, inner } = makeOverlay(h);
  assert.equal(isOpen(overlay), true, 'the overlay starts open');
  assert.equal(h.document.activeElement, inner, 'focus is inside the overlay before Escape');
  h.dispatchKey('Escape', inner);
  assert.equal(isOpen(overlay), false, 'Escape must close the overlay via its own close control');
  assert.equal(h.document.activeElement, trigger, 'focus must return to the element that opened the overlay');
  if (typeof unmount === 'function') assert.doesNotThrow(() => unmount());
});

test('G23: non-Escape keys leave the overlay open and keep focus inside', { skip }, () => {
  const h = harness();
  const api = h.window.BizDialogKeys;
  api.mount();
  const { overlay, inner } = makeOverlay(h);
  h.dispatchKey('ArrowRight', inner);
  assert.equal(isOpen(overlay), true, 'a non-Escape key must not close the overlay');
  assert.equal(h.document.activeElement, inner, 'a non-Escape key must not move focus');
  h.dispatchKey('Enter', inner);
  assert.equal(isOpen(overlay), true, 'Enter must not close the overlay either');
});

test('G23: command coach reuses the marking-view word list and guidance', { skip }, () => {
  const h = harness();
  const view = h.window.BizMarkingView;
  assert.ok(view && typeof view.commandWordHelp === 'function', 'the real marking-view module must be loaded');
  const question = 'Justify your decision. [6 marks]';
  const expected = view.commandWordHelp(question);
  assert.ok(expected && expected.guidance, 'marking-view must recognise "Justify"');

  const coach = h.window.BizCommandCoach;
  assert.ok(coach, 'command-coach.js must expose window.BizCommandCoach');
  assert.deepEqual(coach.commandWords(), Array.from(view.commandWords),
    'the coach must reuse the marking-view command-word list');
  assert.deepEqual(coach.helpFor(question), expected, 'helpFor() must delegate to marking-view');
  assert.match(coach.helpChip(question), new RegExp(escapeRegExp(expected.guidance.slice(0, 24))),
    'the coach chip must show the SAME guidance text as marking-view');

  const host = h.document.createElement('div');
  h.body.appendChild(host);
  host.innerHTML = '<div class="practice"><p class="pr-q">Justify your decision. [6 marks]</p><div class="pr-cmd"></div></div>';
  coach.mount(host, {});
  assert.match(host.textContent, new RegExp(escapeRegExp(expected.guidance.slice(0, 24))),
    'mounting the coach into a practice block must show the shared guidance');
  assert.match(coachSource, /BizMarkingView/, 'the coach must call the shared marking-view helper');
  assert.doesNotMatch(coachSource, /GUIDANCE\s*=\s*\{/, 'the coach must not duplicate a second command-word table');
});
