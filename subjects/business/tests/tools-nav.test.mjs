/* Nav test — Tools breadcrumb + tab row for themes, avatar, boss.
 *
 * Verifies that:
 * 1. BizTools.nav exposes crumbs, jump, navHtml helpers
 * 2. navHtml(name) generates correct breadcrumb + tab row HTML for themes, avatar, boss
 * 3. The tab row lists all tools and marks the current page with is-on + aria-current="page"
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { newSandbox } from './fixtures/tools-dom.mjs';

const site = new URL('../learn/site/', import.meta.url);
const TOOLS = new URL('tools.js', site);
const APP = new URL('app.js', site);
const THEME = new URL('theme-shop.js', site);
const AVATAR = new URL('avatar-studio.js', site);
const BOSS = new URL('boss-canvas.js', site);
const appSrc = existsSync(APP) ? readFileSync(APP, 'utf8') : '';

const skip = !existsSync(TOOLS) ? 'tools.js missing' : false;
const toolsSrc = skip ? '' : readFileSync(TOOLS, 'utf8');

/* ---------- Test: BizTools.nav helpers exposed ---------- */
test('BizTools.nav exposes crumbs, jump, navHtml helpers', { skip }, () => {
  const ctx = {
    window: {},
    document: {},
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
    fetch: async () => ({ ok: true, json: async () => [] }),
    CustomEvent: function() {},
    Event: function() {},
    location: { hash: '', href: '', replace: () => {}, assign: () => {} },
    history: { replaceState: () => {}, pushState: () => {} },
    setTimeout: (fn) => { fn(); return 1; },
    clearTimeout: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    navigator: { userAgent: 'test' },
    console: { log: () => {}, error: () => {}, warn: () => {} },
    URL: class { constructor(u) { this.href = u; } },
    Crypto: {},
    Math, JSON, Date, Array, Object, String, Number,
    parseInt, parseFloat, isNaN, isFinite,
    encodeURIComponent, decodeURIComponent,
  };
  ctx.window.window = ctx.window;
  ctx.window.self = ctx.window;
  ctx.window.globalThis = ctx.window;
  ctx.window.document = ctx.document;

  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;
  assert.ok(BT, 'BizTools exists');
  assert.ok(BT.nav, 'BizTools.nav exists');
  assert.equal(typeof BT.nav.crumbs, 'function', 'crumbs is a function');
  assert.equal(typeof BT.nav.jump, 'function', 'jump is a function');
  assert.equal(typeof BT.nav.navHtml, 'function', 'navHtml is a function');
});

/* ---------- Test: navHtml generates correct breadcrumb structure ---------- */
test('navHtml("themes") generates correct breadcrumb with "Business > Tools > Theme shop"', { skip }, () => {
  const ctx = makeTestContext();
  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;
  const html = BT.nav.navHtml('themes');

  // Check breadcrumb
  assert.match(html, /<nav class="crumbs" aria-label="Breadcrumb">/, 'has crumbs nav');
  assert.match(html, /<a href="#business">Business<\/a>/, 'breadcrumb links to Business');
  assert.match(html, /<span><a href="#tools">Tools<\/a><\/span>/, 'breadcrumb has Tools in span');
  assert.match(html, /<span>Theme shop<\/span>/, 'breadcrumb ends with Theme shop in span');

  // Check tab row
  assert.match(html, /<nav class="bt-jump" aria-label="Tools">/, 'has bt-jump nav');
  // All 17 tools should be present as chips
  const toolNames = ['Progress', 'Checklist', 'Review', 'Achievements', 'Mock exams', 'Local AI', 'Past papers', 'Challenge', 'Drill', 'Compare', 'Sheets', 'Formulas', 'Boss battle', 'Study space', 'Themes', 'Avatar', 'All tools'];
  for (const name of toolNames) {
    assert.match(html, new RegExp(`>${name}</a>`), `tab row includes ${name}`);
  }
  // Themes chip should be marked current
  assert.match(html, /<a class="chip is-on" href="#tool\/themes" aria-current="page">Themes<\/a>/, 'Themes chip is marked is-on with aria-current');
  // All tools link
  assert.match(html, /<a class="chip bt-jump-all" href="#tools">All tools<\/a>/, 'All tools link exists');
});

/* ---------- Test: navHtml for avatar ---------- */
test('navHtml("avatar") generates correct breadcrumb with "Business > Tools > Avatar studio"', { skip }, () => {
  const ctx = makeTestContext();
  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;
  const html = BT.nav.navHtml('avatar');

  assert.match(html, /<span>Avatar studio<\/span>/, 'breadcrumb ends with Avatar studio in span');
  assert.match(html, /<a class="chip is-on" href="#tool\/avatar" aria-current="page">Avatar<\/a>/, 'Avatar chip is marked is-on with aria-current');
});

/* ---------- Test: navHtml for boss ---------- */
test('navHtml("boss") generates correct breadcrumb with "Business > Tools > Boss battle"', { skip }, () => {
  const ctx = makeTestContext();
  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;
  const html = BT.nav.navHtml('boss');

  assert.match(html, /<span>Boss battle<\/span>/, 'breadcrumb ends with Boss battle in span');
  assert.match(html, /<a class="chip is-on" href="#tool\/boss" aria-current="page">Boss battle<\/a>/, 'Boss battle chip is marked is-on with aria-current');
});

/* ---------- Test: navHtml for sheets (reference) ---------- */
test('navHtml("sheets") generates correct breadcrumb for Chapter sheets', { skip }, () => {
  const ctx = makeTestContext();
  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;
  const html = BT.nav.navHtml('sheets');

  assert.match(html, /<span>Chapter sheets<\/span>/, 'breadcrumb ends with Chapter sheets in span');
  assert.match(html, /<a class="chip is-on" href="#tool\/sheets" aria-current="page">Sheets<\/a>/, 'Sheets chip is marked is-on with aria-current');
});

/* ---------- Test: Tab row order matches list ---------- */
test('Tab row lists tools in the same order as BizTools.list', { skip }, () => {
  const ctx = makeTestContext();
  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;

  const html = BT.nav.navHtml('progress');
  // Extract chip hrefs in order
  const chipMatches = [...html.matchAll(/href="#tool\/([^"]+)"/g)].map(m => m[1]);
  const expectedOrder = BT.list.map(t => t[0]);
  // Compare arrays element by element
  assert.equal(chipMatches.length, expectedOrder.length, 'Same number of chips');
  for (let i = 0; i < expectedOrder.length; i++) {
    assert.equal(chipMatches[i], expectedOrder[i], `Chip ${i} matches`);
  }
});

/* ---------- Test: All tools link is last ---------- */
test('All tools link appears after all tool chips', { skip }, () => {
  const ctx = makeTestContext();
  vm.runInNewContext(toolsSrc, ctx);
  const BT = ctx.window.BizTools;

  const html = BT.nav.navHtml('progress');
  const allToolsPos = html.indexOf('bt-jump-all');
  const lastChipPos = html.lastIndexOf('href="#tool/');
  assert.ok(allToolsPos > lastChipPos, 'All tools link appears after all tool chips');
});

/* ---------- DOM-level tests: the nav must actually survive the mounts ----------
 * The earlier string-only tests all passed while themes and avatar showed no
 * breadcrumb at all: app.js inserted the nav BEFORE mount, and both mounts do
 * host.innerHTML = ''. These tests read the real app.js ordering and mount the
 * real modules, so they fail if the order is ever reversed again. */
function navAfterMount(pageName) {
  if (pageName === 'boss') {
    return appSrc.indexOf("addToolsNav('boss')") > appSrc.indexOf('BizBossCanvas.mount');
  }
  const start = appSrc.indexOf(`name === '${pageName}'`);
  assert.ok(start > -1, `app.js handles ${pageName}`);
  const end = appSrc.indexOf('return;', start);
  const block = appSrc.slice(start, end);
  const nav = block.indexOf(`addToolsNav('${pageName}')`);
  const mount = block.indexOf('.mount(view)');
  assert.ok(nav > -1 && mount > -1, `app.js wires both nav and mount for ${pageName}`);
  return nav > mount;
}

function mountTool(pageName) {
  const h = newSandbox();
  for (const f of [TOOLS, THEME, AVATAR, BOSS]) h.run(f);
  const view = h.document.body.appendChild(h.document.createElement('div'));
  const cleanups = [];
  const addNav = () => {
    const nav = h.document.createElement('div');
    nav.className = 'bt-page-nav bt-noprint';
    nav.innerHTML = h.window.BizTools.nav.navHtml(pageName);
    view.insertBefore(nav, view.firstChild);
    return nav;
  };
  /* Mirror the ordering found in the real app.js vTool(). */
  const after = navAfterMount(pageName);
  if (!after) addNav();
  const stop = pageName === 'themes' ? h.window.BizThemeShop.mount(view)
    : pageName === 'avatar' ? h.window.BizAvatarStudio.mount(view)
      : h.window.BizBossCanvas.mount(view, { section: '' });
  if (typeof stop === 'function') cleanups.push(stop);
  if (after) addNav();
  return { h, view, pageRoot: view.querySelector('.page, .bb-root') };
}

for (const pageName of ['themes', 'avatar', 'boss']) {
  test(`app.js mounts ${pageName} before inserting the shared nav`, () => {
    assert.equal(navAfterMount(pageName), true,
      `${pageName} mounts clear host.innerHTML; the nav must be added after mount`);
  });

  test(`${pageName}: exactly one breadcrumb and one tab row after mount`, () => {
    const { view } = mountTool(pageName);
    assert.equal(view.querySelectorAll('.bt-page-nav').length, 1, 'one shared nav wrapper');
    assert.equal(view.querySelectorAll('.crumbs').length, 1, 'exactly one breadcrumb');
    assert.equal(view.querySelectorAll('.bt-jump').length, 1, 'exactly one tab row');
    const crumb = view.querySelector('.crumbs');
    assert.equal(crumb.querySelector('[href="#business"]') !== null, true, 'breadcrumb starts at Business');
    assert.equal(crumb.querySelector('[href="#tools"]') !== null, true, 'breadcrumb links to Tools');
    const chips = view.querySelectorAll('.bt-jump .chip');
    assert.equal(chips.length, 17, 'all 16 tools plus All tools');
    assert.equal(chips[chips.length - 1].getAttribute('href'), '#tools', 'All tools is last');
    assert.equal(chips.filter(c => c.classList.contains('is-on')).length, 1, 'exactly one current tab');
    assert.equal(view.querySelector('.bt-jump [aria-current="page"]') !== null, true, 'current tab marked for a11y');
  });

  test(`${pageName}: nav survives an in-page re-render`, () => {
    const { view, pageRoot } = mountTool(pageName);
    assert.ok(pageRoot, 'page root mounted');
    const nav = view.querySelector('.bt-page-nav');
    pageRoot.innerHTML = '<div class="re-rendered">fresh page content</div>';
    assert.equal(nav.parentNode, view, 'nav is still attached to view');
    assert.equal(view.querySelectorAll('.bt-page-nav').length, 1, 'one nav after re-render');
    assert.equal(view.querySelectorAll('.crumbs').length, 1, 'one breadcrumb after re-render');
  });
}

test('boss lobby back button changes the hash to #business', () => {
  const { h, view } = mountTool('boss');
  const back = view.querySelector('[data-act="exit"]');
  assert.ok(back, 'lobby has an exit button');
  assert.match(back.textContent, /Business overview/, 'labelled Business overview');
  back.click();
  assert.equal(h.window.location.hash, '#business', 'exit navigates to the Business overview');
});

function makeTestContext() {
  return {
    window: {},
    document: {},
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
    fetch: async () => ({ ok: true, json: async () => [] }),
    CustomEvent: function() {},
    Event: function() {},
    location: { hash: '', href: '', replace: () => {}, assign: () => {} },
    history: { replaceState: () => {}, pushState: () => {} },
    setTimeout: (fn) => { fn(); return 1; },
    clearTimeout: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    navigator: { userAgent: 'test' },
    console: { log: () => {}, error: () => {}, warn: () => {} },
    URL: class { constructor(u) { this.href = u; } },
    Crypto: {},
    Math, JSON, Date, Array, Object, String, Number,
    parseInt, parseFloat, isNaN, isFinite,
    encodeURIComponent, decodeURIComponent,
  };
}