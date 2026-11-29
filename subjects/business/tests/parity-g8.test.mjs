/* P1 parity test — G8: #video/<id> + ?id= SPA bridge to the video player.
 *
 * Contract for OWNER-G8 (learn/site/video-bridge.js, new):
 *   window.BizVideoBridge = {
 *     parseId(source) -> id|null,   // accepts ?id=VID..., #video/<id>, bare id
 *     route(opts?)    -> cleanup|boolean,
 *     mount(host, id, opts) -> cleanup
 *   };
 * route() reads window.location (hash then search), mounts the in-page player
 * via window.BizVideo.mount(host, id, opts), and on close posts
 *   { type: 'fresh-video-closed', id }  to parent with location.origin.
 * A missing/unknown id renders a friendly "not found" message and mounts nothing.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const MODULE = new URL('video-bridge.js', site);
const READY = existsSync(MODULE);
const skip = READY ? false : 'NOT READY: learn/site/video-bridge.js (OWNER-G8) is missing';
const source = READY ? readFileSync(MODULE, 'utf8') : '';
const pick = (api, names) => names.map(n => api[n]).find(f => typeof f === 'function') || null;

/* ----------------------------- tiny fake DOM ----------------------------- */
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
    this.classList = {
      contains: (n) => names.includes(n),
      add: (n) => { if (!names.includes(n)) { names.push(n); this.attrs.class = names.join(' '); } },
      remove: (n) => { const i = names.indexOf(n); if (i > -1) { names.splice(i, 1); this.attrs.class = names.join(' '); } },
      toggle: (n, f) => { const on = f === undefined ? !names.includes(n) : !!f; if (on) this.classList.add(n); else this.classList.remove(n); return on; },
    };
  }
  get innerHTML() { return this.children.length ? this.children.map(serialise).join('') : ''; }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(v) { this.children = [{ nodeType: 3, text: String(v == null ? '' : v), children: [] }]; this.children[0].parentNode = this; }
  get childNodes() { return this.children; }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  get id() { return this.getAttribute('id') || ''; }
  set id(v) { this.setAttribute('id', String(v)); }
  get isConnected() { return !!this.parentNode; }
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
  dispatch(type, extra = {}) {
    const e = Object.assign({ type, target: this, preventDefault() {}, stopPropagation() {} }, extra);
    for (let at = this; at; at = at.parentNode) if (at.nodeType === 1) (at.listeners[type] || []).slice().forEach(fn => fn(e));
    return e;
  }
  click() { return this.dispatch('click'); }
  closest(s) { for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, s)) return at; return null; }
  contains(n) { for (let at = n; at; at = at.parentNode) if (at === this) return true; return false; }
  focus() {}
}
const findByText = (root, re) => root.querySelectorAll('*').find(el => re.test(el.textContent || '')) || null;

/* ------------------------------- harness -------------------------------- */
const KNOWN_IDS = ['VID_U1_0101', 'VID_U2_01', 'VID_U3_0101'];

function harness({ known = KNOWN_IDS } = {}) {
  const mem = new Map();
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] ?? null,
    get length() { return mem.size; },
  };
  const body = new El('body');
  const host = body.appendChild(new El('main'));
  const document = {
    body, head: new El('head'), readyState: 'complete',
    createElement: (tag) => new El(tag),
    getElementById: (id) => body.querySelectorAll('*').find(el => el.getAttribute('id') === id) || null,
    querySelector: (s) => body.querySelector(s),
    querySelectorAll: (s) => body.querySelectorAll(s),
    addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); },
    removeEventListener() {},
    listeners: Object.create(null),
  };
  const location = {
    origin: 'https://example.test',
    href: 'https://example.test/business/learn/index.html',
    hash: '', search: '', pathname: '/business/learn/index.html',
  };
  const posts = [];
  const parent = { postMessage: (...args) => { posts.push(args); } };
  const fetchCalls = [];
  const fetch = (url) => {
    fetchCalls.push(String(url));
    const name = (String(url).match(/([^/]+)\.json$/) || [])[1] || '';
    const videos = /^syllabus_videos(?:\.json)?$/.test(name) ? known.map(id => ({ video_id: id })) : [];
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ videos }) });
  };
  const mounts = [];
  const BizVideo = {
    ids: known.slice(),
    has: (id) => known.includes(id),
    mount: (el, id, opts) => { mounts.push({ el, id, opts }); return () => {}; },
  };
  const LearnData = {
    load: (name) => Promise.resolve({ videos: /^syllabus_videos(?:\.json)?$/.test(String(name))
      ? known.map(id => ({ video_id: id })) : [] }),
  };
  const windowListeners = Object.create(null);
  const window = {
    document, localStorage, console, location, parent, BizVideo, LearnData, fetch,
    setTimeout, clearTimeout, setInterval, clearInterval,
    addEventListener(t, fn) { (windowListeners[t] || (windowListeners[t] = [])).push(fn); },
    removeEventListener() {},
    matchMedia: () => ({ matches: false }),
    scrollTo() {},
    Date, Math, JSON, String, Number, Boolean, Array, Object,
    URL, URLSearchParams, CustomEvent: function (t, o) { this.type = t; this.detail = o && o.detail; },
  };
  window.window = window;
  const sandbox = {
    window, document, localStorage, console, location, parent, fetch,
    URL, URLSearchParams, Date, Math, JSON, String, Number, Boolean, Array, Object,
    setTimeout, clearTimeout, setInterval, clearInterval, Promise,
    CustomEvent: window.CustomEvent,
  };
  vm.createContext(sandbox);
  if (READY) vm.runInContext(source, sandbox, { filename: 'video-bridge.js' });
  const api = window.BizVideoBridge || null;
  const setLocation = ({ hash = '', search = '' }) => {
    location.hash = hash; location.search = search;
    location.href = 'https://example.test/business/learn/index.html' + search + hash;
  };
  /* The real route(host, id, opts) resolves the video catalogue asynchronously,
     so tests await settle() after calling it. */
  const route = (id, opts = {}) => {
    const fn = pick(api, ['route', 'handle', 'open', 'start', 'go']);
    assert.ok(fn, 'BizVideoBridge needs a route/handle function');
    return fn.call(api, host, id, opts);
  };
  const settle = async () => { for (let i = 0; i < 10; i += 1) await new Promise(r => setImmediate(r)); };
  return { window, document, body, host, location, posts, mounts, api, setLocation, route, settle, windowListeners };
}
const apiOf = (h) => {
  assert.ok(h.api, 'video-bridge.js must expose window.BizVideoBridge');
  return h.api;
};
const parseFrom = (parse, h) => {
  for (const arg of [h.location.href, h.location.search, h.location.hash, '']) {
    const got = parse.call(h.api, arg);
    if (got) return got;
  }
  return null;
};

/* --------------------------------- tests -------------------------------- */
test('G8: BizVideoBridge exposes parseId and a router', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  assert.ok(pick(api, ['parseId', 'parse', 'idFrom', 'getId']), 'needs a parseId() helper');
  assert.ok(pick(api, ['route', 'handle', 'open', 'start', 'go']), 'needs a route() entry point');
});

test('G8: parseId reads ?id=VID... from a query string or absolute URL', { skip }, () => {
  const h = harness();
  const parse = pick(apiOf(h), ['parseId', 'parse', 'idFrom', 'getId']);
  assert.equal(parse.call(h.api, '?id=VID_U1_0101'), 'VID_U1_0101');
  assert.equal(parse.call(h.api, 'https://example.test/business/learn/index.html?id=VID_U1_0101'), 'VID_U1_0101');
  h.setLocation({ search: '?id=VID_U3_0101' });
  assert.equal(parseFrom(parse, h), 'VID_U3_0101', 'parse must also work against the current location');
});

test('G8: parseId reads #video/<id> and ignores empty/unrelated inputs', { skip }, () => {
  const h = harness();
  const parse = pick(apiOf(h), ['parseId', 'parse', 'idFrom', 'getId']);
  assert.equal(parse.call(h.api, '#video/VID_U2_01'), 'VID_U2_01');
  h.setLocation({ hash: '#video/VID_U2_01' });
  assert.equal(parseFrom(parse, h), 'VID_U2_01');
  for (const bad of ['', '?id=', '#video/', '#films', '?open=films', '#tool/progress']) {
    assert.ok(!parse.call(h.api, bad), `parseId(${JSON.stringify(bad)}) must not invent an id`);
  }
});

test('G8: #video/<id> route mounts BizVideo with the exact id', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  h.setLocation({ hash: '#video/VID_U1_0101' });
  const id = api.parseId(); // no args -> the current location
  assert.equal(id, 'VID_U1_0101');
  assert.equal(api.canHandle(), true, 'canHandle() recognises the video hash');
  h.route(id);
  await h.settle();
  assert.equal(h.mounts.length, 1, 'route must call BizVideo.mount exactly once');
  assert.equal(h.mounts[0].id, 'VID_U1_0101', 'the id from the hash is passed to BizVideo.mount');
  assert.ok(h.mounts[0].el, 'a host element is supplied');
  assert.equal(typeof h.mounts[0].opts.onClose, 'function', 'an onClose callback is supplied');
});

test('G8: ?id=<id> route also mounts BizVideo with the exact id', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  h.setLocation({ search: '?id=VID_U3_0101' });
  h.route(api.parseId());
  await h.settle();
  assert.equal(h.mounts.length, 1);
  assert.equal(h.mounts[0].id, 'VID_U3_0101');
  assert.equal(api.currentId(), 'VID_U3_0101', 'the resolved id is published by currentId()');
});

test('G8: closing the mounted player posts fresh-video-closed with id and origin', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  h.setLocation({ hash: '#video/VID_U1_0101' });
  h.route(api.parseId());
  await h.settle();
  assert.equal(h.mounts.length, 1);
  h.mounts[0].opts.onClose();
  assert.equal(h.posts.length, 1, 'closing posts one message to the parent frame');
  const [payload, origin] = h.posts[0];
  assert.deepEqual(JSON.parse(JSON.stringify(payload)), { type: api.CLOSE_TYPE, id: 'VID_U1_0101' });
  assert.equal(payload.type, 'fresh-video-closed');
  assert.equal(origin, h.location.origin, 'the target origin must be location.origin, not "*"');
});

test('G8: a non-video hash mounts nothing and an unknown id shows a not-found message', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  h.setLocation({ hash: '#films' });
  assert.equal(api.canHandle(), false, 'unrelated hashes are not video routes');
  h.route(api.parseId());
  await h.settle();
  assert.equal(h.mounts.length, 0, 'unrelated hashes are not video routes');

  h.setLocation({ hash: '#video/VID_NO_SUCH' });
  assert.doesNotThrow(() => h.route('VID_NO_SUCH'), 'an unknown id must not throw');
  await h.settle();
  assert.equal(h.mounts.length, 0, 'an unknown id must not open the player');
  assert.match(h.body.textContent, /not found|couldn.t find|could not find/i,
    'a friendly not-found message is rendered');
  assert.equal(h.posts.length, 0, 'no close message is sent for a failed open');
});

test('G8: auto() opens the deep-linked video found in the URL after load', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  h.setLocation({ hash: '#video/VID_U2_01' });
  /* No hashchange listener is installed by this module: the SPA router calls
     route(), and legacy embeds call auto() to read the URL themselves. */
  api.auto();
  await h.settle();
  assert.ok(h.mounts.some(m => m.id === 'VID_U2_01'), 'auto() navigates to the deep-linked video');
  assert.equal(api.currentId(), 'VID_U2_01');
});
