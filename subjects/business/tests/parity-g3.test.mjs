/* P0 parity test — G3: Canvas boss battle.
 *
 * Real contract of learn/site/boss-canvas.js (read from disk, not assumed):
 *   window.BizBossCanvas = { title, mount(host, opts) -> cleanup, render = mount };
 *   mount() renders the lobby (no canvas yet). Starting a battle via the
 *   [data-act="start"] control renders <canvas id="eb-canvas"> and registers
 *   keyboard listeners on window, visibilitychange on document and pointer
 *   listeners on the canvas. Shop purchases go through FreshPoints.transaction
 *   and persist under the legacy ecbiz_* localStorage keys.
 *
 * Everything runs in a node:vm realm with a canvas-capable fake DOM, real MCQ
 * data for the question bank, and a FreshPoints wallet stub; no browser needed.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const dataDir = new URL('../data/', import.meta.url);
const canvasUrl = new URL('boss-canvas.js', site);
const READY = existsSync(canvasUrl);
const skip = READY ? false : 'NOT READY: learn/site/boss-canvas.js (OWNER-G3) is missing';
const source = READY ? readFileSync(canvasUrl, 'utf8') : '';

/* The module loads mcq-section1..6 through LearnData.load when present. Seed
 * the harness with real question records so startBattle() has a real bank. */
const bankNames = ['mcq-section1', 'mcq-section2', 'mcq-section3',
  'mcq-section4', 'mcq-section5', 'mcq-section6'];
const bankParts = bankNames.map((name) => {
  const url = new URL(name + '.json', dataDir);
  if (!existsSync(url)) return [];
  const all = JSON.parse(readFileSync(url, 'utf8'));
  return Array.isArray(all) ? all.slice(0, 40) : [];
});

const flush = async () => { for (let i = 0; i < 6; i += 1) await new Promise(r => setImmediate(r)); };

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
function makeContext() {
  const gradient = { addColorStop() {} };
  const base = {
    canvas: null,
    measureText: (text) => ({ width: String(text == null ? '' : text).length * 8 }),
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    createPattern: () => null,
    getImageData: () => ({ data: [] }),
  };
  return new Proxy(base, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (typeof prop === 'symbol') return undefined;
      return () => {};
    },
    set(target, prop, value) { target[prop] = value; return true; },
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
    if (this.tagName === 'CANVAS') {
      this.width = Number(attrs.width || 760);
      this.height = Number(attrs.height || 270);
      this._ctx = makeContext();
    }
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
    /* boss-canvas assigns root.className = 'bb-root' before toggling classes. */
    Object.defineProperty(this, 'className', {
      configurable: true,
      get() { return names.join(' '); },
      set(value) {
        names.length = 0;
        String(value == null ? '' : value).split(/\s+/).filter(Boolean).forEach(n => names.push(n));
        this.attrs.class = names.join(' ');
      },
    });
  }
  getContext() { if (!this._ctx) this._ctx = makeContext(); return this._ctx; }
  toDataURL() { return 'data:,'; }
  getAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name) ? String(this.attrs[name]) : null; }
  setAttribute(name, value) { this.attrs[name] = String(value); if (name === 'disabled') this.disabled = true; }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  removeAttribute(name) { delete this.attrs[name]; if (name === 'disabled') this.disabled = false; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(value) { if (value) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get innerHTML() { return this.children.length ? this.children.map(serialise).join('') : ''; }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(value) { this.children = [{ nodeType: 3, text: String(value == null ? '' : value), children: [] }]; this.children[0].parentNode = this; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  removeChild(child) {
    const i = this.children.indexOf(child);
    if (i > -1) { this.children.splice(i, 1); child.parentNode = null; }
    return child;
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
function makeHarness({ reducedMotion = false, jetpackUnlocked = false, clock = null } = {}) {
  const store = new Map([
    ['ecbiz_coins', '10000'],
    ['ecbiz_study_coins', '10000'],
    ['ecbiz_jetpack_unlocked', jetpackUnlocked ? 'true' : 'false'],
    ['ecbiz_unlocked_armour', '[]'],
    ['ecbiz_armour_id', 'starter'],
    ['ecbiz_unlocked_chars', '[]'],
    ['ecbiz_char_id', 'custom'],
    ['ecbiz_boss_ammo', '60'],
    ['ecbiz_boss_max_ammo', '100'],
  ]);
  const getCalls = [], setCalls = [], queries = [], rafQueue = [];
  const localStorage = {
    getItem(key) { getCalls.push(key); return store.has(key) ? store.get(key) : null; },
    setItem(key, value) { setCalls.push(key); store.set(key, String(value)); },
    removeItem(key) { setCalls.push(key); store.delete(key); },
    key: (i) => Array.from(store.keys())[i] || null,
    get length() { return store.size; },
  };
  const host = new El('div');
  const body = new El('body');
  body.appendChild(host);
  const document = {
    body,
    head: new El('head'),
    createElement: (tag) => new El(tag),
    createTextNode: (text) => ({ nodeType: 3, text: String(text == null ? '' : text), children: [], parentNode: null }),
    querySelector: (s) => host.querySelector(s),
    querySelectorAll: (s) => host.querySelectorAll(s),
    getElementById: () => null,
    listeners: Object.create(null),
    addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); },
    removeEventListener(type, fn) {
      const list = this.listeners[type] || [];
      const i = list.indexOf(fn);
      if (i > -1) list.splice(i, 1);
    },
  };
  /* Shared GIS Points wallet: mirrors gis-points.js transaction() so shop
   * debits and ecbiz_* writes commit together. */
  let balance = 100000;
  const FreshPoints = {
    changeEvent: 'fresh:gis-points-change',
    balance: () => balance,
    hasClaim: () => false,
    earn: (_subject, amount) => { balance += Number(amount) || 0; return Promise.resolve(true); },
    transaction: (_subject, action) => {
      const writes = new Map();
      let ok = true;
      const wallet = {
        balance: () => balance,
        adjust(amount) {
          const n = Number(amount);
          if (!Number.isSafeInteger(n) || !n || balance + n < 0) return false;
          balance += n;
          return true;
        },
        write(key, value) { writes.set(key, JSON.stringify(value)); },
      };
      try { if (action(wallet) === false) ok = false; } catch (e) { ok = false; }
      if (ok) for (const [key, value] of writes) localStorage.setItem(key, value);
      return Promise.resolve(ok);
    },
  };
  const LearnData = {
    load: (name) => {
      const i = bankNames.indexOf(name);
      return Promise.resolve(i > -1 ? bankParts[i] : []);
    },
  };
  let now = clock;
  const ClockDate = clock == null ? Date : class extends Date {
    static now() { return now; }
  };
  const window = {
    document, localStorage, FreshPoints, LearnData,
    devicePixelRatio: 1,
    listeners: Object.create(null),
    addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); },
    removeEventListener(type, fn) {
      const list = this.listeners[type] || [];
      const i = list.indexOf(fn);
      if (i > -1) list.splice(i, 1);
    },
    matchMedia(query) {
      queries.push(String(query));
      return {
        media: String(query),
        matches: reducedMotion && /prefers-reduced-motion/.test(String(query)),
        addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
      };
    },
    requestAnimationFrame(fn) { rafQueue.push(fn); return rafQueue.length; },
    cancelAnimationFrame() {},
    setTimeout, clearTimeout, setInterval, clearInterval,
    scrollTo() {}, alert() {}, confirm: () => true,
    location: { origin: 'https://example.test' },
  };
  window.window = window;
  const sandbox = {
    window, document, localStorage, console, FreshPoints, LearnData,
    Object, Array, Promise, JSON, Date: ClockDate, Math, String, Number, Boolean,
    RegExp, Error, isFinite, parseInt, parseFloat,
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: window.requestAnimationFrame,
    cancelAnimationFrame: window.cancelAnimationFrame,
    CustomEvent: function CustomEvent(type, opts) { this.type = type; this.detail = opts && opts.detail; },
    Event: function Event(type) { this.type = type; },
  };
  sandbox.globalThis = sandbox;
  runInNewContext(source, sandbox, { filename: 'boss-canvas.js' });
  return {
    window, document, host, store, getCalls, setCalls, queries, rafQueue,
    setClock: (value) => { now = value; },
  };
}
function bossApi(window) {
  const api = window.BizBossCanvas;
  assert.ok(api, 'boss-canvas.js must expose window.BizBossCanvas');
  const mount = api.mount || api.render;
  assert.equal(typeof mount, 'function', 'BizBossCanvas.mount(host) must be a function');
  return { api, mount: (host, opts = {}) => mount.call(api, host, opts) };
}
function clickAct(h, act, id) {
  const selector = `[data-act="${act}"]` + (id ? `[data-id="${id}"]` : '');
  const el = h.host.querySelector(selector);
  assert.ok(el, `expected a control matching ${selector}`);
  el.click();
  return el;
}
async function startBattle(h) {
  clickAct(h, 'start');
  await flush();
  const canvas = h.host.querySelector('#eb-canvas');
  assert.ok(canvas, 'starting a battle must render <canvas id="eb-canvas">');
  return canvas;
}
function hasListener(harness, type, target) {
  return !!target && !!target.listeners && (target.listeners[type] || []).length > 0;
}
function fire(target, type, props = {}) {
  const event = Object.assign({
    type, target, key: ' ', code: 'Space',
    preventDefault() {}, stopPropagation() {},
  }, props);
  assert.doesNotThrow(() => (target.listeners[type] || []).slice().forEach(fn => fn(event)));
}
function runFrame(h, ts = 16) {
  const fn = h.rafQueue.shift();
  assert.ok(typeof fn === 'function', 'expected a queued animation frame');
  fn(ts);
}
function jetActive(h) {
  const stat = h.host.querySelector('#eb-jetstat');
  return /JETPACK ACTIVE/.test((stat && stat.textContent) || '');
}
function jetReady(h) {
  const stat = h.host.querySelector('#eb-jetstat');
  return /Jetpack ready/.test((stat && stat.textContent) || '');
}
function jetCooling(h) {
  const stat = h.host.querySelector('#eb-jetstat');
  return /Thruster cool/.test((stat && stat.textContent) || '');
}

/* --------------------------------- tests -------------------------------- */
test('G3: mount lobby then start battle creates a drawable canvas and battle controls', { skip }, async () => {
  const h = makeHarness();
  const { mount } = bossApi(h.window);
  const cleanup = mount(h.host);
  await flush();

  assert.ok(h.host.querySelector('.bb-hero'), 'mount must render the boss-battle lobby');
  assert.ok(h.host.querySelector('[data-act="start"]'), 'the lobby must offer a Start battle control');

  const canvas = await startBattle(h);
  assert.equal(canvas.tagName, 'CANVAS', 'the arena must be a real <canvas>');
  assert.equal(typeof canvas.getContext, 'function', 'the canvas must be drawable');
  assert.ok(canvas.getContext('2d'), 'a 2d drawing context must be available');
  assert.equal(canvas.width, 760, 'the arena needs its real width');
  assert.equal(canvas.height, 270, 'the arena needs its real height');

  const controls = h.host.querySelectorAll('#eb-controls-host button');
  assert.ok(controls.length >= 3, 'the battle must create jump / shoot / refill controls');
  assert.ok(/jump|shoot|jetpack|refill/i.test(h.host.textContent),
    'controls must include the action-game controls');
  if (typeof cleanup === 'function') assert.doesNotThrow(() => cleanup());
});

test('G3: battle registers keyboard and canvas pointer handlers and consumes real input', { skip }, async () => {
  const h = makeHarness();
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();
  const canvas = await startBattle(h);

  assert.ok(hasListener(h, 'keydown', h.window), 'a keydown handler must be registered on window');
  assert.ok(hasListener(h, 'keyup', h.window), 'a keyup handler must be registered on window');
  assert.ok(hasListener(h, 'visibilitychange', h.document), 'visibilitychange must be observed');
  assert.ok(hasListener(h, 'pointerdown', canvas) && hasListener(h, 'pointerup', canvas),
    'pointer handlers must be registered on the canvas');

  const ammo = () => h.host.querySelector('#eb-ammo').textContent;
  const before = ammo();
  fire(h.window, 'keydown', { key: 'f', code: 'KeyF', target: canvas });
  assert.notEqual(ammo(), before, 'the F key must fire a shot and consume ammo');
  fire(h.window, 'keyup', { key: 'f', code: 'KeyF', target: canvas });

  fire(h.window, 'keydown', { key: ' ', code: 'Space', target: canvas });
  fire(h.window, 'keyup', { key: ' ', code: 'Space', target: canvas });
  fire(canvas, 'pointerdown', { pointerId: 1, currentTarget: canvas });
  fire(canvas, 'pointerup', { pointerId: 1, currentTarget: canvas });
});

test('G3: a 200 ms Space press never starts the jetpack, even after the hold window passes', { skip }, async () => {
  const T0 = 1_700_000_000_000;
  const h = makeHarness({ clock: T0, jetpackUnlocked: true });
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();
  const canvas = await startBattle(h);

  fire(h.window, 'keydown', { key: ' ', code: 'Space', target: canvas });
  h.setClock(T0 + 200);
  runFrame(h);
  assert.equal(jetActive(h), false, 'a 200 ms tap must not engage the jetpack');

  fire(h.window, 'keyup', { key: ' ', code: 'Space', target: canvas });
  h.setClock(T0 + 1300);
  runFrame(h);
  assert.equal(jetActive(h), false, 'releasing early must cancel the pending hold');
  assert.equal(jetReady(h), true, 'a short press must leave the jetpack ready');
});

test('G3: holding Space past 1000 ms starts the jetpack and release stops it', { skip }, async () => {
  const T0 = 1_700_000_000_000;
  const h = makeHarness({ clock: T0, jetpackUnlocked: true });
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();
  const canvas = await startBattle(h);

  fire(h.window, 'keydown', { key: ' ', code: 'Space', target: canvas });
  h.setClock(T0 + 1000);
  runFrame(h);
  assert.equal(jetActive(h), false, 'exactly 1000 ms is not more than one second');

  h.setClock(T0 + 1250);
  runFrame(h);
  assert.equal(jetActive(h), true, 'holding beyond 1000 ms must engage the jetpack');

  fire(h.window, 'keyup', { key: ' ', code: 'Space', target: canvas });
  h.setClock(T0 + 1500);
  runFrame(h);
  assert.equal(jetActive(h), true, 'release must not stop the jetpack mid-flight');
  h.setClock(T0 + 4300);
  runFrame(h);
  assert.equal(jetActive(h), false, 'past jetpackEnd the jetpack lands');
  assert.equal(jetCooling(h), true, 'landing starts the 7 s cooldown');
});

test('G3: repeated Space keydowns never restart the hold timer', { skip }, async () => {
  const T0 = 1_700_000_000_000;
  const h = makeHarness({ clock: T0, jetpackUnlocked: true });
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();
  const canvas = await startBattle(h);

  fire(h.window, 'keydown', { key: ' ', code: 'Space', target: canvas });
  h.setClock(T0 + 200);
  fire(h.window, 'keydown', { key: ' ', code: 'Space', target: canvas, repeat: true });
  h.setClock(T0 + 400);
  fire(h.window, 'keydown', { key: ' ', code: 'Space', target: canvas, repeat: true });

  h.setClock(T0 + 900);
  runFrame(h);
  assert.equal(jetActive(h), false, 'auto-repeat must not start a new 1 s hold');

  h.setClock(T0 + 1250);
  runFrame(h);
  assert.equal(jetActive(h), true, 'the timer must still run from the first keydown');
});

test('G3: Shift fires the jetpack immediately and release starts cooldown', { skip }, async () => {
  const T0 = 1_700_000_000_000;
  const h = makeHarness({ clock: T0, jetpackUnlocked: true });
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();
  const canvas = await startBattle(h);

  fire(h.window, 'keydown', { key: 'Shift', code: 'ShiftLeft', target: canvas });
  runFrame(h);
  assert.equal(jetActive(h), true, 'Shift must engage the jetpack at 0 ms with no hold');

  fire(h.window, 'keydown', { key: 'Shift', code: 'ShiftRight', target: canvas, repeat: true });
  assert.equal(jetActive(h), true, 'Shift key repeat must not stack or restart the jetpack');

  fire(h.window, 'keyup', { key: 'Shift', code: 'ShiftLeft', target: canvas });
  h.setClock(T0 + 300);
  runFrame(h);
  assert.equal(jetActive(h), true, 'release must not stop the jetpack mid-flight');
  h.setClock(T0 + 3100);
  runFrame(h);
  assert.equal(jetActive(h), false, 'past jetpackEnd the jetpack lands');
  assert.equal(jetCooling(h), true, 'landing starts the 7 s cooldown');
});

test('G3: W and J still require a 1 s hold', { skip }, async () => {
  for (const [code, key] of [['KeyW', 'w'], ['KeyJ', 'j']]) {
    const T0 = 1_700_000_000_000;
    const h = makeHarness({ clock: T0, jetpackUnlocked: true });
    const { mount } = bossApi(h.window);
    mount(h.host);
    await flush();
    const canvas = await startBattle(h);

    fire(h.window, 'keydown', { key, code, target: canvas });
    h.setClock(T0 + 900);
    runFrame(h);
    assert.equal(jetActive(h), false, code + ' must still wait for the 1 s hold');

    h.setClock(T0 + 1250);
    runFrame(h);
    assert.equal(jetActive(h), true, code + ' must engage after a 1 s hold');

    fire(h.window, 'keyup', { key, code, target: canvas });
    h.setClock(T0 + 1500);
    runFrame(h);
    assert.equal(jetActive(h), true, code + ' release must not stop the jetpack mid-flight');
    h.setClock(T0 + 4300);
    runFrame(h);
    assert.equal(jetActive(h), false, code + ' must land past jetpackEnd');
    assert.equal(jetCooling(h), true, code + ' landing starts the cooldown');
  }
});

test('G3: canvas pointer hold uses the same 1 s jetpack rule as Space', { skip }, async () => {
  const T0 = 1_700_000_000_000;
  const h = makeHarness({ clock: T0, jetpackUnlocked: true });
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();
  const canvas = await startBattle(h);

  fire(canvas, 'pointerdown', { pointerId: 1, currentTarget: canvas });
  h.setClock(T0 + 200);
  runFrame(h);
  assert.equal(jetActive(h), false, 'a quick canvas tap must not engage the jetpack');
  fire(canvas, 'pointerup', { pointerId: 1, currentTarget: canvas });

  h.setClock(T0 + 1300);
  runFrame(h);
  fire(canvas, 'pointerdown', { pointerId: 2, currentTarget: canvas });
  h.setClock(T0 + 2500);
  runFrame(h);
  assert.equal(jetActive(h), true, 'holding the canvas past 1 s must engage the jetpack');

  fire(canvas, 'pointerup', { pointerId: 2, currentTarget: canvas });
  h.setClock(T0 + 2750);
  runFrame(h);
  assert.equal(jetActive(h), true, 'release must not stop the jetpack mid-flight');
  h.setClock(T0 + 5600);
  runFrame(h);
  assert.equal(jetActive(h), false, 'past jetpackEnd the jetpack lands');
  assert.equal(jetCooling(h), true, 'landing starts the 7 s cooldown');
});

test('G3: shop purchase debits FreshPoints and persists legacy ecbiz_* keys', { skip }, async () => {
  const h = makeHarness();
  const { mount } = bossApi(h.window);
  mount(h.host);
  await flush();

  assert.ok(h.getCalls.some(k => /^ecbiz_/.test(k)), 'shop state must be read from ecbiz_* keys');
  clickAct(h, 'shop');
  assert.ok(h.host.querySelector('.bb-shop'), 'the Armour shop screen must open');

  const before = h.window.FreshPoints.balance();
  const buy = h.host.querySelector('[data-act="buyarmour"][data-id="bronze"]');
  assert.ok(buy, 'the shop must offer a buyable armour item');
  assert.ok(!buy.hasAttribute('disabled'), 'the item must be affordable with the stub wallet');

  h.setCalls.length = 0; /* ignore initial reads: prove the purchase writes */
  buy.click();
  await flush();

  assert.equal(h.window.FreshPoints.balance(), before - 40, 'the purchase must debit the shared wallet');
  assert.ok(h.setCalls.some(k => /^ecbiz_/.test(k)),
    'a purchase must persist under an ecbiz_* key');
  assert.ok(h.setCalls.includes('ecbiz_unlocked_armour'), 'unlocked armour must be persisted');
  assert.deepEqual(JSON.parse(h.store.get('ecbiz_unlocked_armour')), ['bronze']);
  assert.equal(JSON.parse(h.store.get('ecbiz_armour_id')), 'bronze');
});

test('G3: prefers-reduced-motion mounts, handles input and tears down without throwing', { skip }, async () => {
  const h = makeHarness({ reducedMotion: true });
  const { mount } = bossApi(h.window);
  let cleanup;
  assert.doesNotThrow(() => { cleanup = mount(h.host); });
  assert.ok(h.queries.some(q => /prefers-reduced-motion/.test(q)),
    'the module must consult prefers-reduced-motion');
  await flush();

  const canvas = await startBattle(h);
  assert.ok(h.host.querySelector('.bb-root').classList.contains('bb-reduce'),
    'the reduced-motion class must be applied to the arena root');
  fire(h.window, 'keydown', { key: 'ArrowUp', code: 'ArrowUp', target: canvas });
  fire(canvas, 'pointerdown', { pointerId: 1, currentTarget: canvas });
  fire(canvas, 'pointerup', { pointerId: 1, currentTarget: canvas });
  await flush();
  /* Run a few frames by hand: no infinite loop, no throwing draw calls. */
  assert.doesNotThrow(() => h.rafQueue.slice(0, 3).forEach(fn => fn(16)));
  assert.doesNotThrow(() => cleanup());
});
