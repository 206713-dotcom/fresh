// The Fresh Shop (shop.html, fresh-shop.js, fresh-avatar.css, fresh-themes.css and the hooks in gis-points.js):
// buying spends the shared GIS Points balance, what a student owns and wears is saved in this browser, the 3D avatar
// stays light, and themes are opt-in only (the default colours and the Fresh logo never change).
// Run: node --test tests/fresh-shop.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = f => readFileSync(path.join(root, f), 'utf8');
const SHOP_KEY = 'fresh:shop:v1';
const WALLET_KEY = 'fresh:gis-points:v1';

/* ---------- a small browser: just enough page for gis-points.js and fresh-shop.js ---------- */
function element(tag = 'div') {
  const el = {
    tagName: tag.toUpperCase(), dataset: {}, children: [], attributes: {}, innerHTML: '', style: { props: {}, setProperty(k, v) { this.props[k] = v; }, getPropertyValue(k) { return this.props[k] || ''; } },
    classList: { set: new Set(), add(...c) { c.forEach(x => this.set.add(x)); }, remove(...c) { c.forEach(x => this.set.delete(x)); }, toggle(c, on) { on ? this.set.add(c) : this.set.delete(c); }, contains(c) { return this.set.has(c); } },
    setAttribute(k, v) { this.attributes[k] = String(v); }, getAttribute(k) { return this.attributes[k] ?? null; },
    append(...kids) { this.children.push(...kids); }, addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; },
  };
  return el;
}
function page({ pathname = '/index.html', storage = {} } = {}) {
  const store = new Map(Object.entries(storage));
  const head = element('head');
  const listeners = {};
  const doc = {
    readyState: 'loading', currentScript: { src: 'https://gisfresh.me/gis-points.js?v=11' },
    documentElement: element('html'), head, body: element('body'),
    createElement: element, getElementById: () => null,
    querySelector: sel => {
      if (sel === 'link[data-fresh-themes]') return head.children.find(c => 'freshThemes' in c.dataset) || null;
      if (sel === 'link[data-fresh-avatar-css]') return head.children.find(c => 'freshAvatarCss' in c.dataset) || null;
      return null;
    },
    querySelectorAll: () => [], addEventListener() {},
  };
  const ctx = {
    document: doc, location: { hostname: 'localhost', pathname, href: 'https://gisfresh.me' + pathname },
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    navigator: {}, queueMicrotask, Intl, URL, console, setTimeout, clearTimeout,
    Event: class { constructor(type) { this.type = type; } },
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    dispatchEvent(event) { for (const fn of listeners[event.type] || []) fn(event); return true; },
  };
  ctx.window = ctx; ctx.top = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('gis-points.js'), ctx);
  doc.currentScript = { src: 'https://gisfresh.me/fresh-shop.js?v=1' };
  vm.runInContext(read('fresh-shop.js'), ctx);
  return { ctx, store, doc, shop: ctx.FreshShop, points: ctx.FreshPoints };
}
const wallet = balance => JSON.stringify({ balance, earned: balance, claims: [], recent: [], subjectTotals: {} });
const saved = (store, key) => JSON.parse(store.get(key));

/* ---------- the catalogue ---------- */
test('the catalogue: unique items, whole-number prices, a free default of every kind, Christmas ready', () => {
  const { shop } = page();
  const ids = shop.items.map(i => i.id);
  assert.equal(new Set(ids).size, ids.length, 'item ids are unique');
  for (const item of shop.items) {
    assert.ok(shop.kinds.includes(item.kind), item.id + ' has a known kind');
    assert.ok(Number.isSafeInteger(item.cost) && item.cost >= 0, item.id + ' has a whole-number price');
    assert.ok(item.id.startsWith(item.kind + '-'), item.id + ' is named after its kind');
  }
  assert.deepEqual([...shop.kinds], ['colour', 'face', 'outfit', 'hat', 'extra', 'pet', 'frame', 'theme']);
  for (const kind of shop.kinds) {
    assert.equal(shop.items.filter(i => i.kind === kind && i.cost === 0 && !i.unlock && !i.summon).length, 1, 'one free ' + kind);
    assert.ok(shop.items.filter(i => i.kind === kind && i.cost > 0).length >= 5, 'plenty of ' + kind + ' to buy');
  }
  for (const item of shop.items) assert.ok(item.r in shop.rarities, item.id + ' has a rarity');
  for (const r of ['common', 'rare', 'epic', 'legendary']) assert.ok(shop.items.some(i => i.r === r && i.cost > 0), 'some ' + r + ' items for sale');
  for (const kind of shop.kinds) if (kind !== 'theme') assert.ok(shop.items.some(i => i.kind === kind && i.xmas), 'Christmas ' + kind);
  assert.ok(shop.items.filter(i => i.kind === 'theme' && i.xmas).length >= 2, 'Christmas themes');
  assert.ok(shop.items.length >= 70, 'a big shop');
  // Summon-box items are never sold or given free; a colour has its colour, a variant hat or pet points at a real shape
  for (const item of shop.items.filter(i => i.summon)) {
    assert.ok(item.cost === 0 && !item.unlock, item.id + ' is box-only');
    if (item.kind === 'colour') assert.ok(item.c, item.id + ' has a colour');
    if (item.base) assert.ok(shop.item(item.base) && shop.item(item.base).kind === item.kind, item.id + ' is based on a real ' + item.kind);
  }
});

test('a new student owns and wears only the free defaults', () => {
  const { shop } = page();
  const state = shop.read();
  assert.deepEqual([...state.owned].sort(), ['colour-mint', 'extra-none', 'face-smile', 'frame-none', 'hat-none', 'outfit-none', 'pet-none', 'theme-fresh']);
  assert.deepEqual({ ...state.equipped }, { colour: 'colour-mint', face: 'face-smile', outfit: 'outfit-none', hat: 'hat-none', extra: 'extra-none', pet: 'pet-none', frame: 'frame-none', theme: 'theme-fresh' });
});

/* ---------- buying and wearing ---------- */
test('buying takes the price from the shared GIS Points balance and saves the item as owned and worn', async () => {
  const { shop, points, store } = page({ storage: { [WALLET_KEY]: wallet(300) } });
  const result = await shop.buy('hat-santa');
  assert.equal(result.ok, true);
  assert.equal(points.balance(), 180, '300 - 120');
  const w = saved(store, WALLET_KEY);
  assert.equal(w.recent[0].amount, -120);
  assert.match(w.recent[0].label, /Santa hat/);
  const s = saved(store, SHOP_KEY);
  assert.ok(s.owned.includes('hat-santa'));
  assert.equal(s.equipped.hat, 'hat-santa', 'a new item is worn straight away');
  assert.ok(!s.owned.includes('hat-none'), 'free items are not stored');
});

test('buying fails without enough points, and never twice', async () => {
  const { shop, points, store } = page({ storage: { [WALLET_KEY]: wallet(100) } });
  assert.deepEqual({ ...(await shop.buy('theme-xmas')) }, { ok: false, reason: 'points' });
  assert.equal(points.balance(), 100, 'nothing taken');
  assert.equal(store.get(SHOP_KEY), undefined, 'nothing saved');
  assert.equal((await shop.buy('extra-scarf')).ok, true);
  assert.deepEqual({ ...(await shop.buy('extra-scarf')) }, { ok: false, reason: 'owned' });
  assert.equal(points.balance(), 20, 'paid once');
  assert.deepEqual({ ...(await shop.buy('hat-jetpack')) }, { ok: false, reason: 'unknown' });
  assert.deepEqual({ ...(await shop.buy('colour-prism')) }, { ok: false, reason: 'locked' });   // box-only: never sold
});

test('only owned items can be worn, and the free one takes an item off', async () => {
  const { shop, store } = page({ storage: { [WALLET_KEY]: wallet(500) } });
  assert.equal(shop.equip('hat-crown'), false, 'not bought yet');
  await shop.buy('hat-crown');
  await shop.buy('hat-cap');
  assert.equal(shop.read().equipped.hat, 'hat-cap');
  assert.equal(shop.equip('hat-crown'), true);
  assert.equal(saved(store, SHOP_KEY).equipped.hat, 'hat-crown');
  assert.equal(shop.equip('hat-none'), true);
  assert.equal(shop.read().equipped.hat, 'hat-none');
  assert.equal(shop.equip('theme-ocean'), false);
});

test('saved shop data that is broken or edited by hand is cleaned up when read', () => {
  const { shop } = page({ storage: { [SHOP_KEY]: JSON.stringify({ owned: ['hat-crown', 'hat-made-up', 42], equipped: { hat: 'hat-santa', extra: 'hat-crown', theme: 'theme-xmas' } }) } });
  const state = shop.read();
  assert.ok(state.owned.includes('hat-crown') && !state.owned.includes('hat-made-up'));
  assert.equal(state.equipped.hat, 'hat-none', 'a hat that was never bought is not worn');
  assert.equal(state.equipped.extra, 'extra-none', 'a hat is not an extra');
  assert.equal(state.equipped.theme, 'theme-fresh');
  assert.doesNotThrow(() => page({ storage: { [SHOP_KEY]: '{not json' } }).shop.read());
});

/* ---------- themes: opt-in only ---------- */
const themeLinks = doc => doc.head.children.filter(c => 'freshThemes' in c.dataset);
test('a theme recolours the page only when it is bought and worn; the default adds nothing', () => {
  const plain = page();
  assert.equal(plain.doc.documentElement.dataset.freshTheme, undefined);
  assert.equal(themeLinks(plain.doc).length, 0, 'no theme stylesheet for the default look');

  const notOwned = page({ storage: { [SHOP_KEY]: JSON.stringify({ owned: [], equipped: { theme: 'theme-xmas' } }) } });
  assert.equal(notOwned.doc.documentElement.dataset.freshTheme, undefined, 'a theme that was not bought is ignored');

  const worn = page({ storage: { [SHOP_KEY]: JSON.stringify({ owned: ['theme-xmas'], equipped: { theme: 'theme-xmas' } }) } });
  assert.equal(worn.doc.documentElement.dataset.freshTheme, 'xmas');
  assert.equal(themeLinks(worn.doc).length, 1);
  assert.match(themeLinks(worn.doc)[0].href, /^https:\/\/gisfresh\.me\/fresh-themes\.css\?v=\d+$/, 'loaded beside gis-points.js');
  worn.ctx.FreshTheme.apply();
  assert.equal(themeLinks(worn.doc).length, 1, 'the stylesheet is added once');
  worn.ctx.FreshTheme.apply('frost');
  assert.equal(worn.doc.documentElement.dataset.freshTheme, 'frost', 'trying a theme on in the Shop');
  worn.shop.equip('theme-fresh');
  assert.equal(worn.doc.documentElement.dataset.freshTheme, undefined, 'back to the default colours');
});

test('Quilio and Blueprint keep their own look under any theme', () => {
  const storage = { [SHOP_KEY]: JSON.stringify({ owned: ['theme-xmas'], equipped: { theme: 'theme-xmas' } }) };
  for (const pathname of ['/subjects/chemistry/index.html', '/subjects/design-and-technology/index.html']) {
    assert.equal(page({ pathname, storage }).doc.documentElement.dataset.freshTheme, undefined, pathname);
  }
  assert.equal(page({ pathname: '/subjects/biology/index.html', storage }).doc.documentElement.dataset.freshTheme, 'xmas');
});

test('fresh-themes.css: every rule waits for a worn theme, every theme is complete, and the logo is never touched', () => {
  const css = read('fresh-themes.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const { shop } = page();
  const listed = JSON.parse(/const themes = (\[[^\]]+\])/.exec(read('gis-points.js'))[1]);
  const sold = shop.items.filter(i => i.kind === 'theme' && (i.cost || i.unlock || i.summon)).map(i => i.id.replace('theme-', ''));
  assert.deepEqual([...sold].sort(), [...listed].sort(), 'gis-points.js knows every theme the Shop sells, a badge gives or a box holds');
  const vars = [...new Set(css.match(/--ft-[a-z0-9-]+(?=:)/g))];
  for (const t of listed) {
    const block = new RegExp(`html\\[data-fresh-theme="${t}"\\] \\{([^}]+)\\}`).exec(css);
    assert.ok(block, t + ' has a palette');
    for (const v of vars) assert.ok(block[1].includes(v + ':'), `${t} sets ${v}`);
  }
  // selectors only: every rule outside @media/@keyframes begins with the theme attribute
  const selectors = css.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}/g, '').replace(/@media[^{]+\{/g, '').match(/[^{}]+(?=\{)/g).map(s => s.trim()).filter(Boolean);
  for (const sel of selectors) for (const part of sel.split(/,(?![^(]*\))/)) assert.match(part.trim(), /^html(\[data-fresh-theme|:is\(\[data-fresh-theme)/, 'scoped: ' + part.trim());
  assert.doesNotMatch(css, /fresh\.svg|fresh-bright\.svg|\.brand\b|fresh-subject-logo|art-tile|bp-mark|img\b/, 'no rule reaches the logo');
  // the whole homepage follows the theme: the opening, the cube's faces and every panel below
  for (const part of ['.opening', '.roll-face-front', '.directory', '.beyond-card', '.xc-home-card', '.s58', '.site-footer']) assert.ok(css.includes('.fresh-home ' + part + ' {'), part + ' is themed');
  assert.doesNotMatch(css, /roll-logo|\.roll-face svg/, 'the logo drawn on the cube keeps its colours');
});

/* ---------- the avatar ---------- */
test('the avatar is light CSS 3D: no libraries, and even the busiest look stays small', () => {
  const src = read('fresh-shop.js');
  assert.doesNotMatch(src, /three|webgl|getContext|import\s|https?:\/\//i, 'no library, canvas or network');
  const { shop } = page();
  const of = kind => shop.items.filter(i => i.kind === kind);
  let most = 0;
  for (const hat of of('hat')) for (const extra of of('extra')) for (const pet of of('pet')) {
    const host = element();
    shop.avatar(host, { hat: hat.id, extra: extra.id, pet: pet.id, outfit: 'outfit-elf', face: 'face-cool', frame: 'frame-snow' });
    const faces = (host.innerHTML.match(/<i /g) || []).length;
    most = Math.max(most, faces);
    assert.ok(faces >= 36, 'the body is drawn');
    assert.equal(host.dataset.hat, hat.id);
    assert.equal(host.dataset.pet, pet.id);
    assert.equal(host.getAttribute('role'), 'img');
    assert.match(host.getAttribute('aria-label'), /avatar/);
  }
  assert.ok(most <= 220, 'at most 220 faces, found ' + most);
  const css = read('fresh-avatar.css');
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*animation: none/, 'still when motion is reduced');
  assert.match(css, /\.fa\.fa-off \* \{ animation-play-state: paused !important; \}/, 'paused off screen');
  for (const item of shop.items.filter(i => i.kind === 'colour')) assert.match(item.c, /^#[0-9a-f]{6}$/, item.id);
});

/* ---------- where it shows ---------- */
test('the Shop button is in the GIS Points panel on every page, and on the homepage with the avatar', () => {
  const gp = read('gis-points.js');
  assert.match(gp, /<a class="gisp-shop" data-gisp-shop>[\s\S]*data-gisp-avatar[\s\S]*<b>Shop<\/b>/);
  assert.match(gp, /\[data-gisp-shop\]"\)\.href = new URL\("shop\.html", home\)/);
  assert.match(gp, /new URL\("fresh-shop\.js\?v=\d+", home\)/, 'the avatar code loads only when the panel opens');
  assert.match(read('gis-points.css'), /\.gisp-shop \{/);
  const home = read('index.html');
  assert.match(home, /<a class="home-shop" href="shop\.html">[\s\S]*data-fresh-avatar="sway"[\s\S]*<span>Shop<\/span>/);
  assert.match(home, /<script defer src="fresh-shop\.js\?v=\d+"><\/script>/);
  assert.match(home, /<a class="brand" href="index\.html"><img src="fresh\.svg"/, 'the header logo is unchanged');
  // The opening's rolling cube wears the Fresh logo, drawn with the same paths as fresh.svg
  const face = home.match(/<span class="roll-face roll-face-front">([\s\S]*?)<\/span>/);
  assert.ok(face, 'the rolling cube has a front face');
  for (const d of read('fresh.svg').match(/ d="[^"]+"/g)) assert.ok(face[1].includes(d), `the cube's logo has the path${d}`);
});

test('shop.html: a back-to-Fresh button, the shared points script and only local files', () => {
  const html = read('shop.html');
  assert.match(html, /<a class="shop-back" href="\.\/">/, 'back to the Fresh homepage');
  assert.match(html, /<a class="brand" href="\.\/" aria-label="Fresh homepage">/);
  for (const need of ['gis-points.js', 'fresh-shop.js', 'fresh-badges.js', 'shop.js', 'gis-points.css', 'points.css', 'fresh-avatar.css', 'shop.css']) assert.match(html, new RegExp(`(src|href)="${need.replace('.', '\\.')}\\?v=\\d+"`), need);
  const local = [...html.matchAll(/(?:src|href)="([^"#?]+)/g)].map(m => m[1]).filter(u => !/^(https?:|mailto:|\.\/$)/.test(u));
  for (const u of local) assert.ok(existsSync(path.join(root, u.replace(/\/$/, '/index.html'))), 'exists: ' + u);
  assert.doesNotMatch(html + read('shop.js') + read('shop.css') + read('fresh-avatar.css') + read('fresh-themes.css'), /https?:\/\/(?!www\.w3\.org)/, 'no external requests');
  assert.match(read('shop.js'), /Tap again to buy/, 'buying asks for a second tap');
});
