/* Behaviour tests for subjects/business/explore/explore-menu.js.
 *
 * The real source is loaded into a node:vm realm with a deliberately small fake
 * DOM (no jsdom dependency). This exercises the shipped module, not a copy of
 * it: rendering, pointer/keyboard behaviour, ARIA state and idempotent init.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../explore/explore-menu.js', import.meta.url), 'utf8');

/* ----------------------------- tiny fake DOM ------------------------------ */

function matchesOne(node, token) {
  if (!node || node.nodeType !== 1) return false;
  if (/^[.#]?[\w-]+$/.test(token)) {
    if (token[0] === '.') return node.classList.contains(token.slice(1));
    if (token[0] === '#') return node.getAttribute('id') === token.slice(1);
    return node.tagName === token.toUpperCase();
  }
  if (token[0] === '[') {
    const m = /^\[([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\]]+)))?\]$/.exec(token);
    if (!m || !node.hasAttribute(m[1])) return false;
    if (m[2] == null && m[3] == null && m[4] == null) return true;
    const want = m[2] != null ? m[2] : (m[3] != null ? m[3] : m[4]);
    return node.getAttribute(m[1]) === want;
  }
  return false;
}
function matchesTokens(node, simple) {
  const tokens = simple.match(/[.#]?[\w-]+|\[[^\]]+\]/g) || [];
  return tokens.length > 0 && tokens.every(t => matchesOne(node, t));
}
function matchesSelector(node, selector) {
  return String(selector).split(',').some(group => {
    const parts = group.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return false;
    let at = node;
    for (let i = parts.length - 1; i >= 0; i--) {
      if (!at || !matchesTokens(at, parts[i])) return false;
      if (i > 0) at = at.parentNode;
    }
    return true;
  });
}

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' ',
};
function decodeEntities(text) {
  return String(text).replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp);/g, m => ENTITIES[m]);
}
function encodeText(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function encodeAttr(value) { return encodeText(value).replace(/"/g, '&quot;'); }

function parseNodes(html) {
  const roots = [];
  const stack = [];
  const voidTags = ['input', 'br', 'img', 'meta', 'link', 'hr'];
  const re = /<!--[\s\S]*?-->|<\/([\w-]+)\s*>|<([\w-]+)([\s\S]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(String(html == null ? '' : html))) !== null) {
    if (m[1]) { if (stack.length) stack.pop(); continue; }
    if (m[2]) {
      const attrs = Object.create(null);
      const are = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
      let a;
      while ((a = are.exec(m[3] || '')) !== null) {
        const value = a[2] != null ? a[2] : (a[3] != null ? a[3] : (a[4] != null ? a[4] : ''));
        attrs[a[1]] = decodeEntities(value);
      }
      const el = new El(m[2], attrs);
      if (stack.length) stack[stack.length - 1].appendChild(el); else roots.push(el);
      if (!m[4] && !voidTags.includes(m[2].toLowerCase())) stack.push(el);
    } else if (m[5] && stack.length) {
      stack[stack.length - 1].children.push({ nodeType: 3, text: decodeEntities(m[5]), children: [] });
    }
  }
  return roots;
}
function serialise(node) {
  if (node.nodeType === 3) return encodeText(node.text);
  const attrs = Object.keys(node.attrs).map(k =>
    node.attrs[k] === '' ? ` ${k}` : ` ${k}="${encodeAttr(node.attrs[k])}"`).join('');
  return `<${node.tagName.toLowerCase()}${attrs}>${node.children.map(serialise).join('')}</${node.tagName.toLowerCase()}>`;
}

class El {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.parentNode = null;
    this.attrs = Object.assign(Object.create(null), attrs);
    this.style = {};
    this.listeners = Object.create(null);
    const names = () => String(this.attrs.class || '').split(/\s+/).filter(Boolean);
    this.classList = {
      contains: (n) => names().includes(n),
      add: (n) => { const a = names(); if (!a.includes(n)) { a.push(n); this.attrs.class = a.join(' '); } },
      remove: (n) => { const a = names().filter(x => x !== n); this.attrs.class = a.join(' '); },
      toggle: (n, on) => { const want = on === undefined ? !names().includes(n) : !!on; if (want) this.classList.add(n); else this.classList.remove(n); return want; },
    };
    const self = this;
    this.dataset = new Proxy({}, {
      get(_, prop) { return self.getAttribute('data-' + String(prop).replace(/[A-Z]/g, c => '-' + c.toLowerCase())); },
      set(_, prop, value) { self.setAttribute('data-' + String(prop).replace(/[A-Z]/g, c => '-' + c.toLowerCase()), value); return true; },
      has(_, prop) { return self.hasAttribute('data-' + String(prop).replace(/[A-Z]/g, c => '-' + c.toLowerCase())); },
    });
  }
  get id() { return this.getAttribute('id') || ''; }
  set id(value) { this.setAttribute('id', value); }
  get className() { return this.attrs.class || ''; }
  set className(value) { this.attrs.class = String(value); }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(value) { if (value) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get innerHTML() { return this.children.map(serialise).join(''); }
  set innerHTML(html) {
    this.children = parseNodes(html);
    this.children.forEach(c => { c.parentNode = this; });
  }
  get textContent() {
    return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join('');
  }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  getAttribute(name) {
    return Object.prototype.hasOwnProperty.call(this.attrs, name) ? String(this.attrs[name]) : null;
  }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  removeAttribute(name) { delete this.attrs[name]; }
  appendChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) this.children.splice(at, 1);
    child.parentNode = this;
    this.children.push(child);
    return child;
  }
  insertBefore(node, ref) {
    const at = ref ? this.children.indexOf(ref) : -1;
    if (at < 0) return this.appendChild(node);
    node.parentNode = this;
    this.children.splice(at, 0, node);
    return node;
  }
  removeChild(child) {
    const at = this.children.indexOf(child);
    if (at > -1) { this.children.splice(at, 1); child.parentNode = null; }
    return child;
  }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  insertAdjacentHTML(position, html) {
    const nodes = parseNodes(html);
    if (position === 'afterbegin') nodes.reverse().forEach(n => this.insertBefore(n, this.children[0]));
    else nodes.forEach(n => this.appendChild(n));
  }
  matches(selector) { return matchesSelector(this, selector); }
  closest(selector) {
    for (let at = this; at && at.nodeType === 1; at = at.parentNode) {
      if (matchesSelector(at, selector)) return at;
    }
    return null;
  }
  contains(node) { for (let at = node; at; at = at.parentNode) if (at === this) return true; return false; }
  _all() {
    const out = [];
    const walk = (n) => n.children.forEach(c => { out.push(c); walk(c); });
    walk(this);
    return out;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const groups = String(selector).split(',').map(s => s.trim()).filter(Boolean);
    return this._all().filter(n => n.nodeType === 1 && groups.some(g => matchesSelector(n, g)));
  }
  addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); }
  removeEventListener(type, fn) {
    const list = this.listeners[type] || [];
    const at = list.indexOf(fn);
    if (at > -1) list.splice(at, 1);
  }
  dispatchEvent(init) {
    const ev = (init && typeof init === 'object') ? init : { type: init };
    if (ev.target == null) ev.target = this;
    if (typeof ev.preventDefault !== 'function') {
      ev.preventDefault = function () { this.defaultPrevented = true; };
    }
    if (typeof ev.stopPropagation !== 'function') ev.stopPropagation = function () {};
    for (let at = this; at; at = at.parentNode) {
      if (at.nodeType === 1) (at.listeners[ev.type] || []).slice().forEach(fn => fn(ev));
    }
    if (this.ownerDocument) this.ownerDocument._dispatch(ev);
    return !ev.defaultPrevented;
  }
  click() { return this.dispatchEvent({ type: 'click' }); }
  focus() {
    if (this.ownerDocument) this.ownerDocument.activeElement = this;
  }
  blur() {
    if (this.ownerDocument && this.ownerDocument.activeElement === this) this.ownerDocument.activeElement = null;
  }
}

const WRAPPER = `<nav class="site-nav"><a href="Business.html" class="nav-link">Study desk</a></nav>
<div data-explore class="biz-explore">
  <button class="biz-explore-btn" aria-expanded="false" aria-controls="biz-explore-panel" type="button">Explore</button>
  <div class="biz-explore-panel" id="biz-explore-panel" hidden>
    <div class="biz-explore-grid" data-explore-grid></div>
  </div>
</div>`;

const FEATURES = {
  groups: [
    {
      title: 'Plan & Study',
      items: [
        { name: 'Syllabus', desc: 'Every topic at a glance', icon: '📘',
          hrefs: { workspace: 'Business.html#syllabus', learn: 'index.html#view=syllabus' }, sites: ['workspace', 'learn'] },
        { name: 'Practice', desc: 'Drill the essentials', icon: '✏️',
          hrefs: { workspace: 'Business.html#practice', learn: 'index.html#view=practice' }, sites: ['workspace', 'learn'] },
        { name: 'Desk tools', desc: 'Workspace only', icon: '🧰',
          hrefs: { workspace: 'Business.html#tools', learn: 'index.html#view=tools' }, sites: ['workspace'] },
      ],
    },
    {
      title: 'Learn',
      items: [
        { name: 'Lessons', desc: 'Guided lessons', icon: '🎓',
          hrefs: { workspace: 'Business.html#lessons', learn: 'index.html#view=lessons' }, sites: ['learn'] },
        { name: 'Shared notes', desc: 'Works on both sites', icon: '📝',
          hrefs: { workspace: 'Business.html#notes', learn: 'index.html#view=notes' }, sites: ['workspace', 'learn'] },
        { name: 'Feedback', desc: 'Tell us what broke', icon: '💬',
          hrefs: { workspace: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform',
            learn: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform' },
          sites: ['workspace', 'learn'], external: true },
      ],
    },
  ],
};

function harness({ features = FEATURES, pathname = '/subjects/business/Business.html', hash = '',
  search = '', hover = true, markup = WRAPPER } = {}) {
  const docListeners = Object.create(null);
  const body = new El('body');
  body.innerHTML = markup;
  const document = {
    body, head: new El('head'), activeElement: null,
    createElement: (tag) => new El(tag),
    querySelector: (sel) => body.querySelector(sel),
    querySelectorAll: (sel) => body.querySelectorAll(sel),
    getElementById: (id) => body.querySelector('#' + id),
    addEventListener: (t, fn) => { (docListeners[t] || (docListeners[t] = [])).push(fn); },
    removeEventListener: (t, fn) => {
      const list = docListeners[t] || [];
      const at = list.indexOf(fn);
      if (at > -1) list.splice(at, 1);
    },
    _dispatch: (ev) => { (docListeners[ev.type] || []).slice().forEach(fn => fn(ev)); },
    dispatchEvent(init) {
      const ev = Object.assign({ type: init.type || init, target: this,
        preventDefault() {}, stopPropagation() {} }, init);
      this._dispatch(ev);
      return true;
    },
  };
  El.prototype.ownerDocument = document;
  body.children.forEach(c => { c.ownerDocument = document; });

  const location = {
    pathname, hash, search,
    href: 'https://example.test' + pathname + search + hash,
  };
  let hoverMatches = hover;
  const winListeners = Object.create(null);
  const window = {
    document, location,
    matchMedia: (query) => ({
      media: query, matches: /hover: hover/.test(query) ? hoverMatches : false,
      addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {},
    }),
    setTimeout, clearTimeout,
    addEventListener: (t, fn) => { (winListeners[t] || (winListeners[t] = [])).push(fn); },
    removeEventListener: (t, fn) => {
      const list = winListeners[t] || [];
      const at = list.indexOf(fn);
      if (at > -1) list.splice(at, 1);
    },
  };
  if (features) window.BizExploreFeatures = features;
  window.window = window;

  const sandbox = {
    window, document, console,
    Object, Array, String, Number, Boolean, RegExp, Math, JSON, Date, Error,
    Map, Set, WeakMap, setTimeout, clearTimeout,
  };
  sandbox.globalThis = sandbox;
  runInNewContext(source, sandbox, { filename: 'explore-menu.js' });

  return {
    window, document, body, location, api: window.BizExploreMenu,
    setHover(value) { hoverMatches = value; },
    fireWindow(type, extra = {}) {
      const ev = Object.assign({ type, preventDefault() {}, stopPropagation() {} }, extra);
      (winListeners[type] || []).slice().forEach(fn => fn(ev));
      return ev;
    },
    fireKey(key, target) {
      const t = target || document.activeElement || body;
      const ev = { type: 'keydown', key, target: t, defaultPrevented: false };
      t.dispatchEvent(ev);
      return ev;
    },
    evalAgain() {
      runInNewContext(source, sandbox, { filename: 'explore-menu.js' });
      return window.BizExploreMenu;
    },
    wrapper: () => document.querySelector('[data-explore]'),
    button: () => document.querySelector('.biz-explore-btn'),
    panel: () => document.querySelector('.biz-explore-panel'),
    grid: () => document.querySelector('[data-explore-grid]'),
    items: (root = document) => root.querySelectorAll('.biz-explore-item'),
  };
}
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/* --------------------------------- tests ---------------------------------- */

test('renders real grouped links from the inventory into every grid', () => {
  const h = harness();
  h.api.init();
  const grid = h.grid();
  assert.equal(grid.querySelectorAll('section.biz-explore-col.biz-explore-group').length, 2);
  assert.equal(h.items(grid).length, 5);
  assert.equal(grid.getAttribute('role'), 'menu');
  assert.equal(h.items(grid)[0].getAttribute('role'), 'menuitem');
  assert.equal(h.items(grid)[0].getAttribute('class'), 'biz-explore-item');
  assert.equal(h.items(grid)[0].getAttribute('href'), 'Business.html#syllabus');
  assert.match(grid.textContent, /Plan & Study/);
  assert.match(grid.textContent, /Every topic at a glance/);
  assert.match(grid.querySelector('.biz-explore-ic').textContent, /📘/);
  assert.ok(grid.querySelector('.biz-explore-tx b'));
  assert.ok(grid.querySelector('.biz-explore-tx small'));
  assert.ok(grid.querySelector('.biz-explore-arrow'), 'an arrow svg is appended to each item');
  assert.ok(grid.querySelector('.biz-explore-text .biz-explore-name'), 'CSS name class is present');
  assert.ok(grid.querySelector('.biz-explore-text .biz-explore-desc'), 'CSS desc class is present');
  const external = h.items(grid).find(n => n.textContent.includes('Feedback'));
  assert.equal(external.getAttribute('href'), 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform');
  assert.equal(external.getAttribute('target'), '_blank');
  assert.equal(external.getAttribute('rel'), 'noopener noreferrer');
  assert.equal(h.panel().hidden, true);
  assert.equal(h.panel().getAttribute('aria-hidden'), 'true');
  assert.equal(h.button().getAttribute('aria-expanded'), 'false');
  assert.equal(h.button().getAttribute('aria-controls'), 'biz-explore-panel');
  assert.equal(h.wrapper().dataset.exploreReady, '', 'init marks wrappers as ready');

  const keys = h.items(grid).map(n => n.getAttribute('data-explore-item'));
  assert.equal(new Set(keys).size, keys.length, 'data-explore-item values are unique');
  h.api.render();
  assert.deepEqual(h.items(grid).map(n => n.getAttribute('data-explore-item')), keys,
    'stable keys survive a re-render');
  assert.equal(h.items(grid).length, 5, 're-render does not duplicate items');

  /* API drives the same state without a click event. */
  assert.equal(h.api.open(), true);
  assert.equal(h.api.isOpen(), true);
  assert.equal(h.api.close(), true);
  assert.equal(h.api.isOpen(), false);
});

test('workspace vs learn href selection, including #view and .bar detection', () => {
  const ws = harness();
  ws.api.init();
  assert.equal(ws.items(ws.grid())[0].getAttribute('href'), 'Business.html#syllabus');

  const learn = harness({ pathname: '/subjects/business/learn/index.html' });
  learn.api.init();
  assert.equal(learn.api.pageKind(), 'learn');
  assert.equal(learn.items(learn.grid())[0].getAttribute('href'), 'index.html#view=syllabus');
  assert.equal(learn.items(learn.grid())[0].getAttribute('data-explore-item'),
    ws.items(ws.grid())[0].getAttribute('data-explore-item'), 'keys stay stable across sites');

  const hashRoute = harness({ pathname: '/index.html', hash: '#view=home' });
  assert.equal(hashRoute.api.pageKind(), 'learn');

  const header = harness({ pathname: '/index.html',
    markup: '<header class="bar">learn header</header>' + WRAPPER });
  assert.equal(header.api.pageKind(), 'learn');
  assert.equal(harness({ pathname: '/index.html' }).api.pageKind(), 'workspace');
  assert.equal(ws.api.pickHref(FEATURES.groups[0].items[0], 'workspace'), 'Business.html#syllabus');
  assert.equal(learn.api.pickHref(FEATURES.groups[0].items[0], 'learn'), 'index.html#view=syllabus');
});

test('sites restricts items to the current page', () => {
  const ws = harness();
  ws.api.init();
  const learn = harness({ pathname: '/learn/index.html' });
  learn.api.init();
  assert.equal(ws.items(ws.grid()).length, 5);
  assert.equal(learn.items(learn.grid()).length, 5);
  assert.doesNotMatch(ws.grid().textContent, /Lessons/, 'learn-only items are skipped on workspace');
  assert.doesNotMatch(learn.grid().textContent, /Desk tools/, 'workspace-only items are skipped on learn');
  assert.ok(learn.items(learn.grid()).some(n => n.textContent.includes('Lessons')));
  assert.deepEqual(ws.api.visibleItems(FEATURES.groups[0], 'workspace').map(i => i.name),
    ['Syllabus', 'Practice', 'Desk tools']);
  assert.deepEqual(ws.api.visibleItems(FEATURES.groups[0], 'learn').map(i => i.name),
    ['Syllabus', 'Practice']);
});

test('external Feedback links open in a new tab safely on both sites', () => {
  for (const opts of [{}, { pathname: '/learn/index.html' }]) {
    const h = harness(opts);
    h.api.init();
    h.button().click();
    const link = h.items(h.grid()).find(n => n.textContent.includes('Feedback'));
    assert.equal(link.getAttribute('href'), 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform');
    assert.equal(link.getAttribute('target'), '_blank');
    assert.equal(link.getAttribute('rel'), 'noopener noreferrer');
    assert.equal(link.click(), true, 'the menu does not cancel the external navigation');
    assert.equal(h.api.isOpen(), false, 'clicking any item still closes the menu');
  }
});

test('all data text is escaped; safe inline svg icons are allowed', () => {
  const evil = {
    groups: [{
      title: '<img src=x onerror=alert(1)>',
      items: [{
        name: '<script>steal()</script>',
        desc: '"quoted" & <b>bold</b>',
        icon: '<img src=x onerror=boom()>',
        hrefs: { workspace: 'x" onclick="alert(1)', learn: 'y' },
        sites: ['workspace'],
      }],
    }],
  };
  const h = harness({ features: evil });
  h.api.init();
  const grid = h.grid();
  const html = grid.innerHTML;
  assert.doesNotMatch(html, /<img\b/);
  assert.doesNotMatch(html, /<script\b/);
  assert.equal(grid.querySelectorAll('[onerror]').length, 0);
  assert.equal(grid.querySelectorAll('[onclick]').length, 0);
  assert.match(grid.textContent, /<script>steal\(\)<\/script>/);
  assert.equal(h.items(grid)[0].getAttribute('href'), 'x" onclick="alert(1)');
  assert.equal(h.api.escapeHtml(`<a href="x">&'</a>`), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');

  const svg = harness({ features: { groups: [{
    title: 'Icons',
    items: [{ name: 'Chart', desc: '', icon: '<svg viewBox="0 0 16 16"><path d="M0 0"/></svg>',
      hrefs: { workspace: 'x' }, sites: ['workspace'] }],
  }] } });
  svg.api.init();
  assert.ok(svg.grid().querySelector('.biz-explore-ic svg'), 'a clean svg icon renders as markup');
  assert.equal(h.api.iconHtml('<svg onload="bad()"><path/></svg>'),
    '&lt;svg onload=&quot;bad()&quot;&gt;&lt;path/&gt;&lt;/svg&gt;');
});

test('hover opens only on fine pointers, with a grace period before closing', async () => {
  const h = harness({ hover: true });
  h.api.init();
  h.api.configure({ closeDelay: 10 });
  const wrapper = h.wrapper();

  wrapper.dispatchEvent({ type: 'mouseenter' });
  assert.equal(h.api.isOpen(), true);
  assert.equal(h.panel().hidden, false);
  assert.equal(h.panel().getAttribute('aria-hidden'), 'false');
  assert.equal(h.button().getAttribute('aria-expanded'), 'true');
  assert.match(wrapper.className, /is-open/);

  wrapper.dispatchEvent({ type: 'mouseleave' });
  await sleep(35);
  assert.equal(h.api.isOpen(), false, 'mouseleave closes after the grace timer');

  wrapper.dispatchEvent({ type: 'mouseenter' });
  wrapper.dispatchEvent({ type: 'mouseleave' });
  wrapper.dispatchEvent({ type: 'mouseenter' });
  await sleep(35);
  assert.equal(h.api.isOpen(), true, 're-entering cancels the pending close');

  h.api.close();
  h.setHover(false);
  wrapper.dispatchEvent({ type: 'mouseenter' });
  assert.equal(h.api.isOpen(), false, 'coarse pointers must not open on hover');
});

test('button tap toggles, item click closes, outside click and Escape close', () => {
  const h = harness({ hover: false });
  h.api.init();
  const button = h.button();
  const item = h.items(h.grid())[0];

  button.click();
  assert.equal(h.api.isOpen(), true);
  button.click();
  assert.equal(h.api.isOpen(), false, 'a second tap closes');
  button.click();
  assert.equal(h.api.isOpen(), true);

  const notPrevented = item.click();
  assert.equal(notPrevented, true, 'item clicks must not be preventDefault-ed');
  assert.equal(h.api.isOpen(), false, 'clicking an item closes the menu');

  button.click();
  h.body.dispatchEvent({ type: 'click' });
  assert.equal(h.api.isOpen(), false, 'an outside click closes');

  button.click();
  item.focus();
  const ev = h.fireKey('Escape', item);
  assert.equal(h.api.isOpen(), false);
  assert.equal(h.document.activeElement, button, 'Escape returns focus to the button');
  assert.equal(ev.__bizExploreHandled, true, 'Escape on a menu item is handled once');
});

test('arrow keys rove focus through visible items; Home/End and button open work', () => {
  const h = harness();
  h.api.init();
  const button = h.button();
  button.click();
  const items = h.items(h.grid());
  const tabindexes = () => items.map(n => n.getAttribute('tabindex'));
  assert.deepEqual(tabindexes(), ['0', '-1', '-1', '-1', '-1']);

  items[0].focus();
  h.fireKey('ArrowDown', items[0]);
  assert.equal(h.document.activeElement, items[1]);
  assert.deepEqual(tabindexes(), ['-1', '0', '-1', '-1', '-1']);

  h.fireKey('ArrowUp', items[1]);
  assert.equal(h.document.activeElement, items[0]);
  h.fireKey('End', items[0]);
  assert.equal(h.document.activeElement, items[items.length - 1]);
  h.fireKey('Home', items[items.length - 1]);
  assert.equal(h.document.activeElement, items[0]);
  h.fireKey('ArrowUp', items[0]);
  assert.equal(h.document.activeElement, items[items.length - 1], 'ArrowUp wraps');

  assert.equal(h.api.close(), true);
  assert.deepEqual(tabindexes(), ['-1', '-1', '-1', '-1', '-1']);
  button.focus();
  h.fireKey('ArrowDown', button);
  assert.equal(h.api.isOpen(), true);
  assert.equal(h.document.activeElement, items[0], 'ArrowDown on the button opens and focuses the first item');

  h.api.close();
  button.focus();
  h.fireKey('ArrowUp', button);
  assert.equal(h.document.activeElement, items[items.length - 1], 'ArrowUp on the button focuses the last item');
  assert.equal(button.getAttribute('tabindex'), null, 'the button stays in the natural tab order');
});

test('script bootstraps itself; init is idempotent and picks up late wrappers', () => {
  const h = harness();
  assert.equal(h.items(h.grid()).length, 5, 'the deferred script renders without another call');
  h.api.init();
  const wrapper = h.wrapper();
  const grid = h.grid();
  const firstHtml = grid.innerHTML;
  const enterCount = () => (wrapper.listeners.mouseenter || []).length;
  assert.equal(enterCount(), 1);

  h.api.init();
  h.api.init();
  assert.equal(enterCount(), 1, 'listeners are not rebound');
  assert.equal(grid.innerHTML, firstHtml, 'content is not duplicated');
  assert.equal(h.items(grid).length, 5);
  assert.equal(h.evalAgain(), h.api, 'a second evaluation reuses the first instance');
  assert.equal(enterCount(), 1, 'evaluating twice does not duplicate listeners');

  h.body.insertAdjacentHTML('beforeend', WRAPPER);
  h.api.init();
  const wrappers = h.document.querySelectorAll('[data-explore]');
  assert.equal(wrappers.length, 2);
  assert.equal(enterCount(), 1, 'the original wrapper is untouched');
  const newGrid = wrappers[1].querySelector('[data-explore-grid]');
  assert.equal(h.items(newGrid).length, 5, 'a late wrapper is rendered too');
  assert.ok(wrappers[1].querySelector('.biz-explore-panel').hidden, 'late wrapper starts closed');
});

test('hashchange, popstate and ?open= navigation close the menu', () => {
  const h = harness();
  h.api.init();
  h.button().click();
  h.location.hash = '#view=practice';
  h.fireWindow('hashchange');
  assert.equal(h.api.isOpen(), false);

  h.button().click();
  h.location.search = '?open=1';
  h.api.syncLocation();
  assert.equal(h.api.isOpen(), false, 'a changed query string closes');

  h.button().click();
  h.location.search = '?open=2';
  h.fireWindow('popstate');
  assert.equal(h.api.isOpen(), false);
});

test('missing or malformed features are graceful and show nothing', () => {
  const none = harness({ features: null });
  assert.doesNotThrow(() => none.api.init());
  assert.equal(none.items(none.grid()).length, 0);
  assert.doesNotThrow(() => none.button().click());
  assert.equal(none.api.isOpen(), false, 'an empty menu never opens');
  assert.equal(none.api.renderHtml(null, 'workspace'), '');
  assert.equal(none.api.pickHref({}, 'workspace'), '#');
  assert.equal(none.api.pickHref(null, 'learn'), '#');

  const broken = harness({ features: { groups: [null, { title: 'No items' }, 'nope'] } });
  assert.doesNotThrow(() => broken.api.init());
  assert.equal(broken.items(broken.grid()).length, 0);
  assert.equal(broken.api.groupsForPage({ groups: 'bad' }, 'workspace').length, 0);
});
