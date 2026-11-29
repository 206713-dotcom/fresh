import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const has = (p) => existsSync(new URL(p, root));

const THEME_SRC = 'learn/site/theme-shop.js';
const AVATAR_SRC = 'learn/site/avatar-studio.js';
const themeReady = () => has(THEME_SRC);
const avatarReady = () => has(AVATAR_SRC);
const themeSkip = { skip: themeReady() ? false : `NOT READY: ${THEME_SRC} not written yet` };
const avatarSkip = { skip: avatarReady() ? false : `NOT READY: ${AVATAR_SRC} not written yet` };

/* Minimal DOM/localStorage/wallet harness. Both live modules are plain ES5
 * IIFEs that read window.* and write localStorage["ecbiz_<key>"], so a vm
 * context with small stubs exercises the real source without a browser. */
function harness() {
  const mem = new Map();                       // already-prefixed ecbiz_* keys
  const wallet = {
    balanceValue: 500,
    calls: { transactions: [], adjusts: [], writes: [] }
  };
  const listeners = { window: {}, document: {} };

  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] ?? null,
    get length() { return mem.size; }
  };

  function el(tag) {
    const attrs = {};
    const node = {
      tagName: String(tag).toUpperCase(), id: '', className: '', innerHTML: '', textContent: '',
      hidden: false, disabled: false, parentNode: null, children: [], q: {}, qa: {},
      listeners: {}, style: {
        colorScheme: '', props: {},
        setProperty(key, value) { this.props[key] = value; },
        getPropertyValue(key) { return this.props[key] || ''; }
      },
      classList: {
        _set: new Set(),
        add(c) { this._set.add(c); },
        remove(c) { this._set.delete(c); },
        contains(c) { return this._set.has(c); },
        toggle(c, on) { if (on) this._set.add(c); else this._set.delete(c); return !!on; }
      },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
      removeAttribute(k) { delete attrs[k]; },
      addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); },
      removeEventListener(type, fn) {
        const list = this.listeners[type] || [];
        const at = list.indexOf(fn);
        if (at >= 0) list.splice(at, 1);
      },
      appendChild(child) { this.children.push(child); child.parentNode = this; return child; },
      insertBefore(child, ref) {
        const at = ref ? this.children.indexOf(ref) : -1;
        if (at < 0) this.children.push(child); else this.children.splice(at, 0, child);
        child.parentNode = this;
        return child;
      },
      removeChild(child) {
        const at = this.children.indexOf(child);
        if (at >= 0) this.children.splice(at, 1);
        child.parentNode = null;
        return child;
      },
      /* Query stubs always hand back an element so render()/draw() can run
         against markup we deliberately do not parse. */
      querySelector(sel) { return this.q[sel] || (this.q[sel] = el('div')); },
      querySelectorAll(sel) { return this.qa[sel] || (this.qa[sel] = [el('span')]); },
      contains() { return true; },
      focus() {},
      getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 20 }; }
    };
    return node;
  }

  const html = el('html');
  const head = el('head');
  const body = el('body');
  const document = {
    documentElement: html, head, body, currentScript: null,
    readyState: 'complete', hidden: false,
    createElement: (tag) => el(tag),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: (type, fn) => { (listeners.document[type] || (listeners.document[type] = [])).push(fn); },
    removeEventListener: (type, fn) => {
      const list = listeners.document[type] || [];
      const at = list.indexOf(fn);
      if (at >= 0) list.splice(at, 1);
    }
  };

  wallet.balance = () => wallet.balanceValue;
  wallet.changeEvent = 'fresh:gis-points-change';
  wallet.transaction = (subject, fn) => {
    wallet.calls.transactions.push({ subject });
    const w = {
      adjust(delta, label) {
        wallet.calls.adjusts.push({ delta, label });
        if (wallet.balanceValue + delta < 0) return false;
        wallet.balanceValue += delta;
        return true;
      },
      write(key, value) {
        wallet.calls.writes.push({ key, value: JSON.parse(JSON.stringify(value)) });
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      }
    };
    try { return Promise.resolve(fn(w)); } catch (e) { return Promise.reject(e); }
  };

  const location = { hash: '' };
  const history = { replaceState(_s, _t, hash) { location.hash = hash; } };
  const window = {
    document, localStorage, location, history,
    BizTools: { PAGES: {} },
    FreshPoints: wallet,
    matchMedia: () => ({ matches: false }),
    scrollTo() {},
    addEventListener: (type, fn) => { (listeners.window[type] || (listeners.window[type] = [])).push(fn); },
    removeEventListener: (type, fn) => {
      const list = listeners.window[type] || [];
      const at = list.indexOf(fn);
      if (at >= 0) list.splice(at, 1);
    }
  };
  window.window = window;

  const sandbox = {
    window, document, localStorage, location, history, console,
    setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {},
    fetch: () => new Promise(() => {}),       // catalogues fall back to built-ins
    URL, Blob: class {}, Response: class {}, DecompressionStream: undefined
  };
  vm.createContext(sandbox);

  return {
    window, document, html, head, body, localStorage, mem, wallet, listeners, sandbox,
    load(file) {
      vm.runInContext(read(file), sandbox, { filename: file });
      return this;
    },
    seed(key, value) { mem.set('ecbiz_' + key, JSON.stringify(value)); return this; },
    stored(key) {
      const raw = mem.get('ecbiz_' + key);
      return raw == null ? null : JSON.parse(raw);
    }
  };
}

const flush = async () => { for (let i = 0; i < 6; i += 1) await new Promise((r) => setImmediate(r)); };
/* Values read out of a vm context have foreign prototypes; normalise before deep compares. */
const plain = (value) => JSON.parse(JSON.stringify(value));

/* ------------------------------------------------------------------ G4 themes */

test('BizThemeShop exposes the five themed catalogue entries and prices', themeSkip, () => {
  const h = harness().load(THEME_SRC);
  const api = h.window.BizThemeShop;
  assert.ok(api, 'window.BizThemeShop missing');
  assert.ok(Array.isArray(api.THEMES) && api.THEMES.length === 5, 'exactly five themes');
  assert.deepEqual(plain(api.THEMES.map((t) => t.id)), ['daylight', 'midnight', 'sepia', 'blueprint', 'sakura']);
  assert.deepEqual(plain(api.THEMES.map((t) => t.price)), [0, 0, 150, 200, 200]);
  assert.equal(api.THEMES.find((t) => t.id === 'sepia').name, 'Vintage Scholar');
});

test('legacy "vintage" id is corrected to the canonical "sepia"', themeSkip, () => {
  const h = harness().load(THEME_SRC);
  const api = h.window.BizThemeShop;
  assert.equal(api.normaliseThemeId('vintage'), 'sepia');
  assert.equal(api.themeById('vintage').id, 'sepia');
  assert.equal(api.normaliseThemeId('dark'), 'midnight');
  assert.equal(api.normaliseThemeId('light'), 'daylight');
  /* Applying through the legacy id must write data-theme="sepia", never "vintage". */
  api.applyTheme('vintage');
  assert.equal(h.html.getAttribute('data-theme'), 'sepia');
  assert.equal(h.stored('theme'), 'sepia');
  assert.notEqual(h.html.getAttribute('data-theme'), 'vintage');
});

test('applying a theme sets html data-theme and persists ecbiz_theme', themeSkip, () => {
  const h = harness()
    .seed('theme', 'sepia')
    .seed('unlocked_themes', ['daylight', 'midnight', 'sepia'])
    .load(THEME_SRC);
  /* boot() applies the saved theme before first paint, without re-persisting. */
  assert.equal(h.html.getAttribute('data-theme'), 'sepia', 'boot applied the saved theme');
  assert.equal(h.html.classList.contains('dark'), false);
  assert.equal(h.html.style.colorScheme, 'light');
  assert.equal(h.stored('theme'), 'sepia');

  h.window.BizThemeShop.applyTheme('midnight');
  assert.equal(h.html.getAttribute('data-theme'), 'midnight');
  assert.equal(h.html.classList.contains('dark'), true, 'midnight toggles .dark');
  assert.equal(h.stored('theme'), 'midnight');

  h.window.BizThemeShop.applyTheme('blueprint', false);
  assert.equal(h.html.getAttribute('data-theme'), 'blueprint');
  assert.equal(h.stored('theme'), 'midnight', 'persist=false must not overwrite the store');
  assert.ok(h.html.style.getPropertyValue('--accent'), 'live base.css tokens are mapped');
});

test('buying a theme calls FreshPoints.spend with Site theme and writes both records', themeSkip, async () => {
  const h = harness().load(THEME_SRC);
  const api = h.window.BizThemeShop;
  const result = await api.themePick('blueprint');
  assert.equal(result.ok, true, result.msg);
  assert.match(result.msg, /Blueprint/);
  assert.deepEqual(h.wallet.calls.transactions.map((c) => c.subject), ['Business']);
  assert.deepEqual(h.wallet.calls.adjusts, [{ delta: -200, label: 'Site theme' }]);
  const keys = h.wallet.calls.writes.map((w) => w.key);
  assert.ok(keys.includes('ecbiz_unlocked_themes'), 'unlock list written in the same transaction');
  assert.ok(keys.includes('ecbiz_theme'), 'chosen theme written in the same transaction');
  assert.ok(h.stored('unlocked_themes').includes('blueprint'));
  assert.equal(h.html.getAttribute('data-theme'), 'blueprint');
});

test('free themes apply without spending, unaffordable themes are refused', themeSkip, async () => {
  const h = harness().load(THEME_SRC);
  const api = h.window.BizThemeShop;
  const free = await api.themePick('midnight');
  assert.equal(free.ok, true);
  assert.equal(h.wallet.calls.transactions.length, 0, 'free themes must not call the wallet');
  assert.equal(h.html.getAttribute('data-theme'), 'midnight');

  h.wallet.balanceValue = 50;
  const poor = await api.themePick('sakura');
  assert.equal(poor.ok, false);
  assert.match(poor.msg, /Need 150 more GIS Points/);
  assert.equal(h.wallet.calls.transactions.length, 0, 'unaffordable theme must not be charged');
  assert.equal(h.html.getAttribute('data-theme'), 'midnight', 'theme is unchanged on failure');
});

/* ---------------------------------------------------------------- G4 avatar */

test('BizAvatarStudio exposes avatarHtml() with a real SVG scholar', avatarSkip, () => {
  const h = harness().load(AVATAR_SRC);
  const api = h.window.BizAvatarStudio;
  assert.ok(api, 'window.BizAvatarStudio missing');
  assert.equal(typeof api.avatarHtml, 'function');
  const markup = api.avatarHtml();
  assert.equal(typeof markup, 'string');
  assert.match(markup, /<svg[\s>]/, 'avatarHtml must return inline SVG markup');
  assert.match(markup, /biz-avatar/, 'avatarHtml wraps the SVG for header/footer use');
  assert.equal(typeof api.getCustomization, 'function');
  assert.equal(typeof api.render, 'function');
});

test('avatar customisation persists to ecbiz_avatar_customization on equip', avatarSkip, () => {
  const h = harness().load(AVATAR_SRC);
  const host = h.document.createElement('div');
  h.window.BizAvatarStudio.render(host);
  const root = host.children[0];
  assert.ok(root, 'studio rendered into the host');

  /* Simulate an "Equip hair-2" click through the real delegated handler. */
  const btn = h.document.createElement('button');
  btn.setAttribute('data-act', 'equip');
  btn.setAttribute('data-cat', 'hair');
  btn.setAttribute('data-id', 'hair-2');
  btn.parentNode = root;
  const click = root.listeners.click && root.listeners.click[0];
  assert.equal(typeof click, 'function', 'studio must delegate clicks from its root');
  click({ target: btn });

  assert.equal(h.stored('avatar_customization').hairId, 'hair-2');
  assert.equal(h.window.BizAvatarStudio.getCustomization().hairId, 'hair-2');
});

test('buying an avatar cosmetic spends FreshPoints and saves the unlock', avatarSkip, async () => {
  const h = harness().load(AVATAR_SRC);
  const api = h.window.BizAvatarStudio;
  const item = api.HAIRS.find((i) => Number(i[3]) > 0);
  assert.ok(item, 'a priced hair item is required for this test');
  const cost = Number(item[3]);

  const host = h.document.createElement('div');
  api.render(host);
  const root = host.children[0];
  const btn = h.document.createElement('button');
  btn.setAttribute('data-act', 'buy');
  btn.setAttribute('data-cat', 'hair');
  btn.setAttribute('data-id', item[0]);
  btn.parentNode = root;
  root.listeners.click[0]({ target: btn });
  await flush();

  assert.deepEqual(h.wallet.calls.transactions.map((c) => c.subject), ['Business']);
  assert.ok(h.wallet.calls.adjusts.some((a) => a.label === 'Avatar cosmetic' && a.delta === -cost),
    'the cosmetic must be charged through the shared wallet');
  assert.ok(h.wallet.calls.writes.some((w) => w.key === 'ecbiz_avatar_customization'),
    'the unlock must be written in the same transaction');
  assert.ok(h.stored('avatar_customization').unlockedItems.includes(item[0]));
  assert.equal(h.stored('avatar_customization').hairId, item[0]);
});

test('avatar module registers a BizTools page for the avatar route', avatarSkip, () => {
  const h = harness().load(AVATAR_SRC);
  assert.equal(typeof h.window.BizTools.PAGES.avatar, 'function');
});
