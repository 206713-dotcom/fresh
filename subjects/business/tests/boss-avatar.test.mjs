/* Boss battle: the player avatar must always be visible on the left side of the
   arena, from start until the end card. Runs the real boss-canvas.js IIFE in a VM
   with a fake canvas context and a mocked FreshShop, then steps drawPlayer through:
   start, shoot, take a hit (-18), deflect, several seconds of frames.
   Asserts the player draw is called every frame with alpha 1 and a position
   inside the canvas, and that every pose returns to idle.

   Runs twice: default avatar, and avatar with crown + suit + pet + backdrop.
   No camera or images involved; tests the draw loop only. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const source = read('learn/site/boss-canvas.js');

/* ---------- fake DOM ---------- */
function makeEl(extra) {
  const el = {
    innerHTML: '',
    isConnected: true,
    listeners: Object.create(null),
    style: { setProperty() {}, removeProperty() {}, opacity: '' },
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    _children: [],
    appendChild(c) { this._children.push(c); c.parentNode = this; return c; },
    removeChild(c) { const i = this._children.indexOf(c); if (i >= 0) this._children.splice(i, 1); c.parentNode = null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    getAttribute() { return null; },
    setAttribute() {},
    removeAttribute() {},
    addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); },
    removeEventListener() {},
    ...extra,
  };
  return el;
}

/* ---------- fake canvas context ---------- */
function makeCtx() {
  const state = { alpha: 1 };
  return {
    save() { },
    restore() { },
    translate() { }, rotate() { }, scale() { },
    set globalAlpha(v) { state.alpha = Number(v); },
    get globalAlpha() { return state.alpha; },
    set filter(v) { },
    fillStyle: '',
    fillRect() { },
    beginPath() { }, arc() { }, fill() { }, stroke() { },
    strokeStyle: '', lineWidth: 0,
    shadowColor: '', shadowBlur: 0,
    measureText() { return { width: 0 }; },
    fillText() { }, textAlign: '', textBaseline: '',
    createLinearGradient() { return { addColorStop() { } }; },
    drawImage() { },
    ellipse() { },
    reset() { state.alpha = 1; },
  };
}

/* ---------- mocked FreshShop ---------- */
function makeFreshShop({ withItems = false } = {}) {
  const avatar = (host, look, options = {}) => {
    if (withItems) {
      host.dataset.colour = 'colour-gold';
      host.dataset.face = 'face-starry';
      host.dataset.outfit = 'outfit-suit';
      host.dataset.hat = 'hat-crown';
      host.dataset.extra = 'extra-medal';
      host.dataset.pet = 'pet-dragon';
      host.dataset.frame = 'frame-none';
    } else {
      host.dataset.colour = 'colour-mint';
      host.dataset.face = 'face-smile';
      host.dataset.outfit = 'outfit-none';
      host.dataset.hat = 'hat-none';
      host.dataset.extra = 'extra-none';
      host.dataset.pet = 'pet-none';
      host.dataset.frame = 'frame-none';
    }
    host.classList.add('fa');
    host.style.opacity = '1';
    return host;
  };
  return { key: 'fresh:shop:v1', changeEvent: 'fresh:shop-change', avatar, read: () => ({ owned: [], equipped: {} }) };
}

/* ---------- build minimal st + g ---------- */
function makeState() {
  const canvasEl = makeEl({ width: 760, height: 270, clientWidth: 760, clientHeight: 270 });
  const ctx = makeCtx();
  canvasEl.getContext = () => ctx;

  const arena = makeEl({
    querySelector(sel) { return sel === '#eb-canvas' ? canvasEl : null; },
    appendChild(c) { },
  });
  const content = makeEl({
    querySelector(sel) { return sel === '#eb-arena' ? arena : (sel === '#eb-canvas' ? canvasEl : null); },
    querySelectorAll() { return []; },
    innerHTML: '',
    appendChild(c) { },
  });

  const st = {
    game: null,
    reduce: false,
    avatarPainted: false,
    avatarHost: null,
    avatarT: '', avatarS: '', avatarO: '', avatarAnim: '',
    avatarBorn: null,
    playerLastDraw: null,
    content,
    canvas: canvasEl,
    ctx,
  };

  const g = {
    stage: 1, diff: 'foundation',
    boss: { maxHp: 220, name: 'Test Boss', icon: '\uD83D\uDC19', color: '#0284c7', projectileIcon: '\uD83D\uDCB8' },
    bossHp: 220, ghostHp: 220,
    playerHp: 100, maxPlayerHp: 100,
    ammo: 20, maxAmmo: 20,
    lives: 1, tokens: 0, score: 0,
    streak: 0, bestStreak: 0, rage: 0,
    reviveUsed: false, reviveCorrect: 0,
    shots: [], attacks: [], floats: [],
    player: { x: 80, y: 190, vy: 0, isJumping: false, width: 38, height: 48, rotation: 0 },
    lastQuestion: 0, lastBossAttack: 0,
    invincibleUntil: 0, shake: 0, flash: 0,
    startedAt: 0, hitUntil: 0, lungeUntil: 0, endedAt: 0,
    jetpackActive: false, jetpackEnd: 0, jetpackCooldownEnd: 0,
    holdStart: 0, holdTriggered: false, holdSource: '', pendingSalvo: 0,
    question: null, selected: -1, qTimer: 0, feedback: null, pendingAction: null,
    state: 'playing', pausedAt: 0, lastHud: 0,
    attackInterval: () => 12000,
    cadence: () => 12000,
    projectileSpeed: () => 5.5,
  };
  st.game = g;
  return { st, g };
}

function runModule({ withItems = false, nowFn } = {}) {
  const doc = {
    title: '', documentElement: makeEl(), body: makeEl(),
    querySelector: () => null, getElementById: () => null, createElement: () => makeEl(),
    addEventListener() { }, removeEventListener() { },
  };
  let simulatedNow = 10000;
  const now = nowFn || (() => simulatedNow);
  const win = {
    document: doc,
    localStorage: { getItem() { return null; }, setItem() { }, removeItem() { } },
    fetch: () => Promise.reject(new Error('no fetch')),
    console, Promise, Object, Array, JSON, Math,
    String, Number, RegExp, Error, Set, Map, Boolean,
    Date: { now },
    isFinite, parseInt, parseFloat,
    setTimeout(fn) { Promise.resolve().then(fn); return 1; },
    clearTimeout() { }, setInterval() { return 1; }, clearInterval() { },
    requestAnimationFrame(fn) { Promise.resolve().then(() => fn(now())); return 1; },
    cancelAnimationFrame() { }, addEventListener() { }, removeEventListener() { },
    matchMedia: () => ({ matches: false, addEventListener() { }, removeEventListener() { }, addListener() { } }),
    FreshShop: makeFreshShop({ withItems }),
    location: { hash: '' },
    _setNow: (v) => { simulatedNow = v; },
  };
  const context = { window: win, document: doc, console, Promise, Object, Array, JSON, Math,
    String, Number, RegExp, Error, Set, Map, Boolean,
    Date: { now },
    isFinite, parseInt, parseFloat,
    setTimeout(fn) { Promise.resolve().then(fn); return 1; },
    clearTimeout() { }, setInterval() { return 1; }, clearInterval() { },
    requestAnimationFrame(fn) { Promise.resolve().then(() => fn(now())); return 1; },
    cancelAnimationFrame() { }, fetch: () => Promise.reject(new Error('no fetch')),
    localStorage: { getItem() { return null; }, setItem() { }, removeItem() { } },
  };

  runInNewContext(source, context);
  return { API: win.BizBossCanvas, win };
}

test('boss avatar: default — player drawn every frame, alpha 1, inside canvas, poses return to idle', (t) => {
  const { API, win } = runModule({ withItems: false });
  const { drawPlayer, placeAvatar, avatarPose } = API._test;
  const { st, g } = makeState();

  /* Paint the avatar once (as mount() does via withShop) */
  placeAvatar(st, g.player, 0, true, false);

  const draws = [];
  const t0 = 10000; /* simulated start time */
  const setNow = (v) => { win._setNow(v); };

  /* Frame 1: start (idle pose, t=10000) */
  setNow(t0);
  drawPlayer(st, st.ctx, g, 0, t0, false, false);
  draws.push(st.playerLastDraw);

  /* Frame 2: shoot (shoot pose, t=10016) */
  st.shootUntil = t0 + 300;
  setNow(t0 + 16);
  drawPlayer(st, st.ctx, g, 16, t0 + 16, false, false);
  draws.push(st.playerLastDraw);

  /* Frame 3: still shooting (t=10032) */
  setNow(t0 + 32);
  drawPlayer(st, st.ctx, g, 32, t0 + 32, false, false);
  draws.push(st.playerLastDraw);

  /* Frame 4: take a hit (-18 HP). Boss projectile hits player. (t=10100) */
  st.shootUntil = 0;
  g.invincibleUntil = t0 + 850;
  st.hitUntil = t0 + 520;
  g.playerHp -= 18;
  setNow(t0 + 100);
  drawPlayer(st, st.ctx, g, 100, t0 + 100, false, false);
  draws.push(st.playerLastDraw);

  /* Frame 5: still invincible (hit pose over, alpha dimmed) (t=10600) */
  setNow(t0 + 600);
  drawPlayer(st, st.ctx, g, 600, t0 + 600, false, false);
  draws.push(st.playerLastDraw);

  /* Frame 6: invincibility ended — alpha back to 1, pose idle (t=11000) */
  setNow(t0 + 1000);
  drawPlayer(st, st.ctx, g, 1000, t0 + 1000, false, false);
  draws.push(st.playerLastDraw);

  /* Frames 7-12: several seconds of idle frames */
  for (let i = 1; i <= 6; i++) {
    setNow(t0 + 1000 + i * 1000);
    drawPlayer(st, st.ctx, g, 1000 + i * 1000, t0 + 1000 + i * 1000, false, false);
    draws.push(st.playerLastDraw);
  }

  /* Assertions: every draw is drawn and inside canvas */
  for (const d of draws) {
    assert.ok(d.drawn, 'player draw must return true every frame');
    assert.ok(d.inside, `position must be inside canvas (x=${d.x}, y=${d.y}, w=${d.w}, h=${d.h})`);
  }

  /* Alpha: 1 before hit, 0.45 during invincibility (draws 4-5), 1 after (draws 6+) */
  assert.strictEqual(draws[0].alpha, 1, 'alpha 1 before hit');
  assert.strictEqual(draws[1].alpha, 1, 'alpha 1 during shoot');
  assert.strictEqual(draws[2].alpha, 1, 'alpha 1 during shoot');
  assert.strictEqual(draws[3].alpha, 0.45, 'alpha 0.45 during invincibility after hit');
  assert.strictEqual(draws[4].alpha, 0.45, 'alpha 0.45 during invincibility');
  assert.strictEqual(draws[5].alpha, 1, 'alpha restored to 1 after invincibility ends');
  for (let i = 6; i < draws.length; i++) {
    assert.strictEqual(draws[i].alpha, 1, `alpha 1 at frame ${i}`);
  }

  /* Poses must return to idle after hit.
     Draw 3 is during hit (hitUntil active). From draw 4 onwards, every pose
     must be idle (not stuck on hit or shoot). 'run' can still appear briefly
     if the entrance run-in overlaps, but 'hit' and 'shoot' must not persist. */
  assert.strictEqual(draws[3].pose, 'hit', 'hit pose after taking damage');
  const postHitPoses = draws.slice(4).map(d => d.pose);
  for (const p of postHitPoses) {
    assert.ok(p === 'idle' || p === 'run', `pose must be idle or run after hit, got ${p}`);
    assert.notStrictEqual(p, 'hit', 'hit pose must not persist after hitUntil');
    assert.notStrictEqual(p, 'shoot', 'shoot pose must not persist after shootUntil');
  }

  /* Final draw: alpha 1, inside canvas, idle */
  const last = draws[draws.length - 1];
  assert.strictEqual(last.alpha, 1);
  assert.ok(last.inside);
  assert.strictEqual(last.pose, 'idle');
});

test('boss avatar: crown + suit + pet + backdrop — player drawn every frame, alpha 1, inside canvas', (t) => {
  const { API, win } = runModule({ withItems: true });
  const { drawPlayer, placeAvatar } = API._test;
  const { st, g } = makeState();
  const setNow = (v) => { win._setNow(v); };
  const t0 = 10000;

  /* Paint the avatar once (as mount() does via withShop) */
  setNow(t0);
  placeAvatar(st, g.player, 0, true, false);
  st.avatarBorn = 0; /* disable entrance run-in for the test */

  /* Start: idle */
  setNow(t0);
  drawPlayer(st, st.ctx, g, 0, t0, false, false);
  assert.ok(st.playerLastDraw.drawn, 'drawn at start');
  assert.strictEqual(st.playerLastDraw.alpha, 1, 'alpha 1 at start');
  assert.ok(st.playerLastDraw.inside, 'inside canvas at start');

  /* Take a hit */
  g.invincibleUntil = t0 + 850;
  st.hitUntil = t0 + 520;
  g.playerHp -= 18;
  setNow(t0 + 100);
  drawPlayer(st, st.ctx, g, 100, t0 + 100, false, false);
  assert.ok(st.playerLastDraw.drawn, 'drawn during hit');
  assert.strictEqual(st.playerLastDraw.alpha, 0.45, 'alpha 0.45 during invincibility after hit');
  assert.ok(st.playerLastDraw.inside, 'inside canvas during hit');

  /* Invincibility ends — alpha restored */
  setNow(t0 + 1000);
  drawPlayer(st, st.ctx, g, 1000, t0 + 1000, false, false);
  assert.strictEqual(st.playerLastDraw.alpha, 1, 'alpha 1 after invincibility');
  assert.strictEqual(st.playerLastDraw.pose, 'idle', 'pose idle after hit');
  assert.ok(st.playerLastDraw.inside, 'inside canvas after hit');

  /* Several more frames */
  for (let i = 1; i <= 5; i++) {
    setNow(t0 + 1000 + i * 1000);
    drawPlayer(st, st.ctx, g, 1000 + i * 1000, t0 + 1000 + i * 1000, false, false);
    assert.ok(st.playerLastDraw.drawn, `drawn at frame ${i}`);
    assert.strictEqual(st.playerLastDraw.alpha, 1, `alpha 1 at frame ${i}`);
    assert.ok(st.playerLastDraw.inside, `inside canvas at frame ${i}`);
    assert.strictEqual(st.playerLastDraw.pose, 'idle', `pose idle at frame ${i}`);
  }
});

test('boss avatar: hit flash always ends at full alpha', (t) => {
  const { API, win } = runModule({ withItems: false });
  const { drawPlayer, placeAvatar } = API._test;
  const { st, g } = makeState();
  const setNow = (v) => { win._setNow(v); };
  const t0 = 10000;

  setNow(t0);
  placeAvatar(st, g.player, 0, true, false);

  /* Normal play: alpha 1 */
  setNow(t0);
  drawPlayer(st, st.ctx, g, 0, t0, false, false);
  assert.strictEqual(st.playerLastDraw.alpha, 1);

  /* Hit: invincibility starts */
  g.invincibleUntil = t0 + 850;
  st.hitUntil = t0 + 520;
  g.playerHp -= 18;
  setNow(t0 + 100);
  drawPlayer(st, st.ctx, g, 100, t0 + 100, false, false);

  /* During invincibility: draw still returns true */
  assert.ok(st.playerLastDraw.drawn, 'drawn during invincibility');

  /* Invincibility ends: alpha back to 1 */
  setNow(t0 + 900);
  drawPlayer(st, st.ctx, g, 900, t0 + 900, false, false);
  assert.strictEqual(st.playerLastDraw.alpha, 1, 'alpha restored to 1 after invincibility ends');
  assert.strictEqual(st.playerLastDraw.pose, 'idle', 'pose back to idle');
});
