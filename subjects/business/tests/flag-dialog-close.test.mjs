/* Regression test for the Flag issue dialog close routes.
 *
 * The dialog overlay is appended to document.body, outside the mounted question
 * host (e.g. #prCase). These tests mount on a child host, just like app.js, and
 * verify Cancel, the X, the scrim, Escape, Save and a route change all remove
 * the overlay and restore scrolling, and that a mount cleanup also closes it.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../learn/site/flag-bookmark.js', import.meta.url), 'utf8');

function matchesSelector(node, selector) {
  if (!node || node.nodeType !== 1) return false;
  return String(selector).split(',').map(s => s.trim()).filter(Boolean)
    .some(group => group.split(/(?=[.#[])/).filter(Boolean).every((part) => {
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
    }));
}
const VOID = new Set(['input', 'br', 'img', 'meta', 'link', 'hr']);
function parseNodes(html) {
  const roots = [], stack = [];
  const re = /<\/([\w-]+)\s*>|<([\w-]+)([\s\S]*?)(\/?)>|([^<]+)/g;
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
class El {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.parentElement = null;
    this.children = [];
    this.parentNode = null;
    this.attrs = Object.assign(Object.create(null), attrs);
    this.style = { overflow: '' };
    this.value = '';
    this.listeners = Object.create(null);
    this.classList = {
      contains: (n) => String(this.attrs.class || '').split(/\s+/).includes(n),
      add: (n) => { const a = String(this.attrs.class || '').split(/\s+/).filter(Boolean); if (!a.includes(n)) a.push(n); this.attrs.class = a.join(' '); },
      remove: (n) => { this.attrs.class = String(this.attrs.class || '').split(/\s+/).filter(x => x !== n).join(' '); },
      toggle: (n, f) => { const on = f === undefined ? !this.classList.contains(n) : !!f; if (on) this.classList.add(n); else this.classList.remove(n); return on; },
    };
  }
  set innerHTML(html) {
    this.children = parseNodes(String(html == null ? '' : html));
    this.children.forEach(c => { c.parentNode = this; c.parentElement = this; });
  }
  get className() { return this.attrs.class || ''; }
  set className(v) { this.attrs.class = String(v); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(v) { this.children = [{ nodeType: 3, text: String(v == null ? '' : v), children: [] }]; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(v) { if (v) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get firstChild() { return this.children[0] || null; }
  getAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n) ? String(this.attrs[n]) : null; }
  setAttribute(n, v) { this.attrs[n] = String(v); }
  hasAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n); }
  removeAttribute(n) { delete this.attrs[n]; }
  appendChild(c) { c.parentNode = this; c.parentElement = this; this.children.push(c); return c; }
  insertBefore(c, ref) {
    const i = ref ? this.children.indexOf(ref) : -1;
    if (i < 0) return this.appendChild(c);
    c.parentNode = this; c.parentElement = this;
    this.children.splice(i, 0, c);
    return c;
  }
  removeChild(c) { const i = this.children.indexOf(c); if (i > -1) { this.children.splice(i, 1); c.parentNode = null; c.parentElement = null; } return c; }
  _all() { const out = []; const walk = (n) => n.children.forEach(c => { if (c.nodeType === 1) { out.push(c); walk(c); } }); walk(this); return out; }
  querySelector(s) { return this.querySelectorAll(s)[0] || null; }
  querySelectorAll(s) {
    return this._all().filter(n => String(s).split(',').some(g => {
      const parts = g.trim().split(/\s+/);
      if (!matchesSelector(n, parts[parts.length - 1])) return false;
      for (let i = parts.length - 2; i >= 0; i -= 1) {
        let found = false;
        for (let at = n.parentNode; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, parts[i])) { found = true; break; }
        if (!found) return false;
      }
      return true;
    }));
  }
  addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); }
  removeEventListener(t, fn) { const l = this.listeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); }
  _emit(e) { (this.listeners[e.type] || []).slice().forEach(fn => fn(e)); }
  dispatch(type, extra = {}) {
    const e = Object.assign({ type, target: this, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {} }, extra);
    for (let at = this; at; at = at.parentNode) if (at.nodeType === 1) at._emit(e);
    return e;
  }
  click() { return this.dispatch('click'); }
  closest(s) { for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, s)) return at; return null; }
  contains(n) { for (let at = n; at; at = at.parentNode) if (at === this) return true; return false; }
  focus() {}
}

function harness() {
  const mem = new Map();
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
  };
  const body = new El('body');
  const head = new El('head');
  const docListeners = Object.create(null);
  const document = {
    body, head, activeElement: null,
    createElement: (tag) => new El(tag),
    getElementById: (id) => head.querySelector('#' + id) || body.querySelector('#' + id),
    querySelector: (s) => body.querySelector(s),
    querySelectorAll: (s) => body.querySelectorAll(s),
    addEventListener(t, fn) { (docListeners[t] || (docListeners[t] = [])).push(fn); },
    removeEventListener(t, fn) { const l = docListeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); },
  };
  const winListeners = Object.create(null);
  const window = {
    document, localStorage, console, Date, Math, JSON, String, Number, Boolean, Array, Object,
    setTimeout, clearTimeout,
    addEventListener(t, fn) { (winListeners[t] || (winListeners[t] = [])).push(fn); },
    removeEventListener(t, fn) { const l = winListeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); },
    dispatchEvent(e) { (winListeners[e.type] || []).slice().forEach(fn => fn(e)); return true; },
  };
  window.window = window;
  const sandbox = { window, document, localStorage, CustomEvent: function (type, opts) { return { type, detail: opts && opts.detail }; }, Date, Math, JSON, String, Number, Boolean, Array, Object, setTimeout, clearTimeout };
  sandbox.CustomEvent && (document.dispatchEvent = (ev) => { (docListeners[ev.type] || []).forEach(fn => fn(ev)); });
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: 'flag-bookmark.js' });

  const main = body.appendChild(new El('main'));
  const host = main.appendChild(new El('div'));
  host.setAttribute('id', 'prCase');
  host.innerHTML = '<div class="question" data-wq="Q42">Question 42</div>';
  return {
    api: window.BizFlagBookmark, body, host, document, window, mem,
    keydown(key) {
      const ev = { type: 'keydown', key, target: body, preventDefault() { this.defaultPrevented = true; } };
      (docListeners.keydown || []).slice().forEach(fn => fn(ev));
      return ev;
    },
    hashchange() { window.dispatchEvent({ type: 'hashchange' }); },
    dialog() { return body.querySelector('.bfb-dialog'); },
    open() {
      const btn = host.querySelector('[data-bfb-flag]');
      assert.ok(btn, 'Flag issue button is rendered on the card');
      btn.click();
      const layer = body.querySelector('.bfb-dialog');
      assert.ok(layer, 'dialog + scrim opens');
      assert.equal(body.style.overflow, 'hidden', 'scroll is locked while open');
      return layer;
    },
    assertClosed(label) {
      assert.equal(body.querySelector('.bfb-dialog'), null, label + ': overlay and scrim are removed');
      assert.equal(body.style.overflow, '', label + ': body scrolling is restored');
    },
  };
}

test('Flag dialog closes via Cancel, X and scrim when mounted on a child host', () => {
  const h = harness();
  h.api.mount(h.host, {});
  for (const sel of ['.panel [data-bfb-close][data-bfb-close]:last-of-type', '.panel .chip[data-bfb-close]']) {
    h.open();
    const panelBtns = h.body.querySelectorAll('.panel button[data-bfb-close]');
    const target = sel.startsWith('.panel .chip') ? panelBtns[0] : panelBtns[panelBtns.length - 1];
    assert.ok(target, 'close control exists');
    target.click();
    h.assertClosed('Cancel/X');
  }
  h.open();
  const scrim = h.body.querySelector('.bfb-scrim[data-bfb-close]');
  assert.ok(scrim, 'scrim button exists');
  scrim.click();
  h.assertClosed('Scrim');
  h.api.unmount();
});

test('Flag dialog closes via Escape, and Escape keeps working across mounts', () => {
  const h = harness();
  const stopA = h.api.mount(h.host, {});
  stopA(); // an unmounted view must not remove the global key handler for later views
  const stopB = h.api.mount(h.host, {});
  h.open();
  const ev = h.keydown('Escape');
  assert.equal(ev.defaultPrevented, true, 'Escape is handled');
  h.assertClosed('Escape');
  stopB();
});

test('Flag dialog Save writes the flag, closes, restores scrolling and calls onFlag with the saved id', () => {
  const h = harness();
  const seen = [];
  h.api.mount(h.host, { onFlag: (id) => seen.push(id) });
  h.open();
  h.body.querySelector('[data-bfb-note]').value = 'option C is wrong';
  h.body.querySelector('[data-bfb-note]').dispatch('input');
  h.body.querySelectorAll('[data-bfb-reason]').find(b => b.getAttribute('data-bfb-reason') === 'Mark scheme issue').click();
  h.body.querySelector('[data-bfb-save]').click();
  h.assertClosed('Save');
  const saved = JSON.parse(h.mem.get('ecbiz_question_flags') || '[]');
  assert.equal(saved.length, 1);
  assert.equal(saved[0].questionId, 'Q42');
  assert.equal(saved[0].note, 'option C is wrong');
  assert.equal(saved[0].reason, 'Mark scheme issue');
  assert.deepEqual(seen, ['Q42']);
  h.api.unmount();
});

test('Flag dialog closes on hashchange, popstate, view unmount and copy points to the feedback link', () => {
  const h = harness();
  const stop = h.api.mount(h.host, {});
  const layer = h.open();
  assert.doesNotMatch(layer.textContent, /It is not sent anywhere\./);
  assert.match(layer.textContent, /Report bug \/ suggestion/);
  assert.match(layer.textContent, /team/i);
  h.hashchange();
  h.assertClosed('hashchange');

  h.open();
  h.window.dispatchEvent({ type: 'popstate' });
  h.assertClosed('popstate');

  h.open();
  stop();
  h.assertClosed('view unmount');
  h.api.unmount();
});
