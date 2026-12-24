// Fresh badges and certificates (fresh-badges.js) and the Trophies page (me.html, me.js, me.css):
// badges come only from what this browser already saved, each tier pays its bonus once, badge rewards are never sold,
// and the name typed for certificates stays in localStorage.
// Run: node --test tests/fresh-badges.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = f => readFileSync(path.join(root, f), 'utf8');
const WALLET_KEY = 'fresh:gis-points:v1';
const SHOP_KEY = 'fresh:shop:v1';
const BADGE_KEY = 'fresh:badges:v1';

/* ---------- a small browser: gis-points.js, fresh-shop.js and fresh-badges.js ---------- */
function element(tag = 'div') {
  return {
    tagName: tag.toUpperCase(), dataset: {}, children: [], attributes: {}, innerHTML: '', style: { setProperty() {} },
    classList: { set: new Set(), add(...c) { c.forEach(x => this.set.add(x)); }, remove(...c) { c.forEach(x => this.set.delete(x)); }, toggle() {}, contains(c) { return this.set.has(c); } },
    setAttribute(k, v) { this.attributes[k] = String(v); }, getAttribute(k) { return this.attributes[k] ?? null; },
    append(...kids) { this.children.push(...kids); }, remove() {}, addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; },
  };
}
function page(storage = {}) {
  const store = new Map(Object.entries(storage));
  const head = element('head'), body = element('body');
  const listeners = {};
  const events = [];
  const quiet = (fn, ms) => { const t = setTimeout(fn, ms); t.unref?.(); return t; };
  const doc = {
    readyState: 'loading', currentScript: { src: 'https://gisfresh.me/gis-points.js?v=12' },
    documentElement: element('html'), head, body, createElement: element, getElementById: () => null,
    querySelector: sel => sel === '.fb-toast' ? body.children.find(c => c.className === 'fb-toast') || null : null,
    querySelectorAll: () => [], addEventListener() {},
  };
  const ctx = {
    document: doc, location: { hostname: 'localhost', pathname: '/me.html', href: 'https://gisfresh.me/me.html' },
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    navigator: {}, queueMicrotask, Intl, URL, console, setTimeout: quiet, clearTimeout, requestAnimationFrame: fn => fn(),
    Event: class { constructor(type) { this.type = type; } },
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    dispatchEvent(event) { events.push(event.type); for (const fn of listeners[event.type] || []) fn(event); return true; },
  };
  ctx.window = ctx; ctx.top = ctx;
  vm.createContext(ctx);
  for (const file of ['gis-points.js', 'fresh-shop.js', 'fresh-badges.js']) {
    doc.currentScript = { src: 'https://gisfresh.me/' + file };
    vm.runInContext(read(file), ctx);
  }
  return { ctx, store, body, events, badges: ctx.FreshBadges, points: ctx.FreshPoints, shop: ctx.FreshShop };
}
const wallet = (claims, more = {}) => JSON.stringify({ balance: 0, earned: 0, claims, recent: [], subjectTotals: {}, ...more });
const many = (n, make) => Array.from({ length: n }, (_, i) => make(i));
const day = offset => { const d = new Date(Date.now() - offset * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------- reading real activity ---------- */
test('claims are sorted into lessons, questions, cards, exams, Olympiad and games; Shop and badge claims are not study', () => {
  const { badges } = page();
  const cases = {
    'Biology/lesson:cells': 'lessons', 'Chemistry/lecture:moles': 'lessons', 'Business/biz-lesson:1.2': 'lessons', 'Economics/econ-lesson:3': 'lessons',
    'Biology/question:q12': 'questions', 'Geography//subjects/geography.html#t1': 'questions', 'Business/biz-q:9': 'questions', 'Physics/mcq:4': 'questions',
    'Biology/flashcard:atp': 'cards', 'Economics/econ-card:7': 'cards',
    'Chemistry/mock:2024-s': 'exams', 'History/essay:wwi': 'exams', 'Business/biz-written:3': 'exams',
    'Mathematics/oly:smc-2019-4': 'olympiad', 'Fresh/game:quiz-1': null, 'Biology/game:cells-race': 'games', 'Physics/raid-week2': 'games',
    'Fresh/badge:points:1': null, 'Fresh/shop': null, 'nonsense': null, 'Biology/unknown:1': null,
  };
  for (const [claim, kind] of Object.entries(cases)) assert.equal(badges.kindOfClaim(claim), kind, claim);
  assert.equal(badges.kindOfClaim(42), null);
});

test('stats come from the wallet, the Shop and the study days Biology and Beyond keep', () => {
  const { badges } = page({
    [WALLET_KEY]: wallet([...many(4, i => `Biology/lesson:${i}`), ...many(25, i => `Chemistry/question:${i}`), 'Mathematics/oly:a', 'Fresh/badge:points:1'],
      { earned: 1300, balance: 400, subjectTotals: { biology: { earned: 900 }, chemistry: { earned: 400 }, physics: { earned: 0 } } }),
    [SHOP_KEY]: JSON.stringify({ owned: ['hat-santa', 'pet-cat', 'hat-laurel'], equipped: {} }),
    'bx.rec': JSON.stringify({ days: [day(0), day(1), '2020-01-01', 'not a day'] }),
    'bio.practice': JSON.stringify({ a: { at: Date.now() - 2 * 864e5 }, b: { at: 'x' } }),
  });
  const s = badges.stats();
  assert.equal(s.earned, 1300);
  assert.equal(s.lessons, 4);
  assert.equal(s.questions, 25);
  assert.equal(s.olympiad, 1);
  assert.equal(s.subjects, 2, 'only subjects with points earned');
  assert.equal(s.bought, 2, 'badge rewards are not purchases');
  assert.equal(s.streak, 3, 'today, yesterday and the day before');
  assert.equal(s.streakNow, 3);
  assert.equal(s.studyDays, 4);
  assert.ok(s.level >= 1 && s.levelFrom <= s.earned && s.earned < s.levelTo, 'the level fits the points');
  const { badges: list } = badges.progress(s);
  const tier = id => list.find(b => b.id === id).tier;
  assert.equal(tier('points'), 2, '1,300 points: silver');
  assert.equal(tier('lessons'), 1);
  assert.equal(tier('questions'), 1);
  assert.equal(tier('explorer'), 1);
  assert.equal(tier('streak'), 1);
  assert.equal(tier('cards'), 0);
});

test('every badge has three rising tiers, and every badge reward is a real Shop item nobody can buy', async () => {
  const { badges, shop, points, store } = page({ [WALLET_KEY]: wallet([], { balance: 5000, earned: 5000 }) });
  for (const b of badges.list) {
    assert.equal(b.tiers.length, 3, b.id);
    assert.ok(b.tiers[0] < b.tiers[1] && b.tiers[1] < b.tiers[2], b.id + ' tiers rise');
    assert.match(b.hue, /^#[0-9a-f]{6}$/);
    assert.ok(typeof b.what(b.tiers[0]) === 'string');
  }
  assert.ok(badges.exclusive.size >= 5, 'several badge rewards');
  for (const id of badges.exclusive) {
    const item = shop.item(id);
    assert.ok(item, id + ' is in the Shop');
    assert.equal(item.cost, 0);
    const [badge, t] = item.unlock.split(':');
    assert.equal(badges.list.find(b => b.id === badge).unlock[t], id, id + ' names the badge that gives it');
    assert.deepEqual({ ...(await shop.buy(id)) }, { ok: false, reason: 'locked' });
  }
  for (const item of shop.items.filter(i => i.unlock)) assert.ok(badges.exclusive.has(item.id), item.id + ' is given by a badge');
  assert.equal(points.balance(), 5000, 'nothing taken');
  assert.equal(store.get(SHOP_KEY), undefined);
});

/* ---------- reaching badges ---------- */
test('check() saves new tiers, pays each bonus once, gives the reward item and says so', async () => {
  const lessons = many(3, i => `Biology/lesson:${i}`);
  const { badges, points, shop, store, body, events } = page({ [WALLET_KEY]: wallet(lessons, { earned: 120, subjectTotals: { biology: { earned: 120 } } }) });
  // lessons bronze (3) and points bronze (100): +10 each. Lessons gold gives the robe, so no item yet.
  const found = await badges.check();
  assert.deepEqual([...found.filter(f => f.type === 'badge').map(f => f.badge.id + ':' + f.tier)].sort(), ['lessons:1', 'points:1']);
  assert.ok(found.some(f => f.type === 'cert' && f.cert.id === 'starter'), 'the Fresh Starter certificate');
  assert.equal(points.balance(), 20, 'two bonuses');
  assert.ok(points.hasClaim('Fresh', 'badge:lessons:1') && points.hasClaim('Fresh', 'badge:points:1'));
  const toast = body.children.find(c => c.className === 'fb-toast');
  assert.ok(toast, 'a toast');
  assert.match(toast.innerHTML, /2 badges unlocked/);
  assert.match(toast.href, /me\.html#badges$/);
  assert.ok(events.includes('fresh:badges-change'));
  const saved = JSON.parse(store.get(BADGE_KEY));
  assert.ok(saved.seen['lessons:1'] && saved.certs.starter);

  assert.deepEqual([...(await badges.check())], [], 'nothing new the second time');
  assert.equal(points.balance(), 20, 'no bonus twice');

  // a badge with a reward item: Question Crusher silver gives the owl
  const w = JSON.parse(store.get(WALLET_KEY));
  w.claims.push(...many(200, i => `Chemistry/question:${i}`));
  store.set(WALLET_KEY, JSON.stringify(w));
  await badges.check({ quiet: true });
  assert.ok(shop.read().owned.includes('pet-owl'), 'the owl is now owned');
  assert.equal(shop.equip('pet-owl'), true, 'and can be worn');
  assert.equal(points.balance(), 20 + 10 + 25, 'questions bronze and silver (badge bonuses never count as a subject)');
  assert.equal(badges.stats().subjects, 1);
});

test('a reward already paid (in another tab) is not paid again, and nothing is stored for a student with no activity', async () => {
  const claims = [...many(3, i => `Biology/lesson:${i}`), 'Fresh/badge:lessons:1'];
  const { badges, points, store } = page({ [WALLET_KEY]: wallet(claims, { balance: 10, earned: 10 }) });
  await badges.check({ quiet: true });
  assert.equal(points.balance(), 10, 'already paid');
  const empty = page();
  assert.deepEqual([...(await empty.badges.check())], []);
  assert.equal(empty.store.get(BADGE_KEY), undefined);
  assert.equal(empty.store.get(WALLET_KEY), undefined);
});

/* ---------- certificates ---------- */
test('certificates: milestones and one per subject, reached on real numbers only', () => {
  const { badges } = page({ [WALLET_KEY]: wallet([], { earned: 420, subjectTotals: { biology: { earned: 320 }, chemistry: { earned: 100 } } }) });
  const { certs } = badges.progress();
  const ids = certs.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ['starter', 'learner', 'practice', 'allrounder', 'dedication', 'gold']) assert.ok(ids.includes(id), id);
  assert.ok(ids.includes('subject:biology') && ids.includes('subject:chemistry'));
  const done = [...certs.filter(c => c.done).map(c => c.id)].sort();
  assert.deepEqual(done, ['starter', 'subject:biology']);
  for (const c of certs) assert.ok(c.title && c.line && c.need > 0, c.id);
});

test('the name for certificates is trimmed, kept to 40 characters and saved only in localStorage', () => {
  const { badges, store } = page();
  assert.equal(badges.name(), '');
  assert.equal(badges.setName('  Semin   Cheon  '), true);
  assert.equal(badges.name(), 'Semin Cheon');
  badges.setName('x'.repeat(80));
  assert.equal(badges.name().length, 40);
  assert.equal(JSON.parse(store.get(BADGE_KEY)).name.length, 40);
  for (const f of ['fresh-badges.js', 'me.js']) assert.doesNotMatch(read(f), /fetch\(|XMLHttpRequest|sendBeacon|navigator\.send|https?:\/\/(?!www\.w3\.org)/, f + ' sends nothing');
});

test('the medal picture: locked is grey with a lock, tiers get their metal', () => {
  const { badges } = page();
  const b = badges.list[0];
  assert.match(badges.badgeSVG(b, 0), /#b9c2be/);
  assert.match(badges.badgeSVG(b, 0), /M-3\.6-\.5v-2/, 'a lock');
  assert.match(badges.badgeSVG(b, 3), /#ffe596/, 'gold');
  assert.match(badges.badgeSVG(b, 1, 40), /width="40"/);
});

/* ---------- where it shows ---------- */
test('me.html: back to Fresh, local files only, linked from the GIS Points panel and the Shop', () => {
  const html = read('me.html');
  assert.match(html, /<a class="me-back" href="\.\/">/, 'back to the Fresh homepage');
  assert.match(html, /<a class="brand" href="\.\/" aria-label="Fresh homepage">/);
  assert.match(html, /<body class="me-page">/);
  for (const need of ['gis-points.js', 'fresh-shop.js', 'fresh-badges.js', 'me.js', 'gis-points.css', 'points.css', 'fresh-avatar.css', 'fresh-badges.css', 'me.css'])
    assert.match(html, new RegExp(`(src|href)="${need.replace('.', '\\.')}\\?v=\\d+"`), need);
  const local = [...html.matchAll(/(?:src|href)="([^"#?]+)/g)].map(m => m[1]).filter(u => !/^(https?:|mailto:|\.\/$)/.test(u));
  for (const u of local) assert.ok(existsSync(path.join(root, u.replace(/\/$/, '/index.html'))), 'exists: ' + u);
  assert.doesNotMatch(html + read('me.css') + read('fresh-badges.css'), /https?:\/\//, 'no external requests');
  assert.match(html, /never sent anywhere/i, 'says the name stays in the browser');
  assert.match(read('me.js'), /window\.print\(\)/, 'certificates print');
  assert.match(read('me.js'), /toBlob\([\s\S]*image\/png/, 'and save as a PNG');
  assert.match(read('me.css'), /@page \{ size: A4 landscape/);
  assert.match(read('gis-points.js'), /\[data-gisp-trophies\]"\)\.href = new URL\("me\.html", home\)/, 'the GIS Points panel links to Trophies');
  assert.match(read('shop.html'), /href="me\.html"/, 'the Shop links to Trophies');
  assert.match(read('fresh-themes.css'), /body\.me-page/, 'themes reach the Trophies page');
});
