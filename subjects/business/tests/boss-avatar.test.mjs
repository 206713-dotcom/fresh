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
    /* A laid-out element by default: fresh-avatar.css applied, host measures 143x143.
       brokenAvatar mode overrides this with a 0x0 box. */
    getBoundingClientRect() { return { width: 143, height: 143, top: 0, left: 0, right: 143, bottom: 143 }; },
    ...extra,
  };
  return el;
}

/* An element that never got styled: fresh-avatar.css failed to load, so it has no box. */
function zeroRect() {
  return { width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 };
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
    moveTo() { }, lineTo() { }, quadraticCurveTo() { }, bezierCurveTo() { },
    closePath() { }, clip() { },
    strokeRect() { }, roundRect() { }, setLineDash() { },
    strokeStyle: '', lineWidth: 0,
    shadowColor: '', shadowBlur: 0,
    measureText() { return { width: 0 }; },
    fillText() { }, textAlign: '', textBaseline: '',
    createLinearGradient() { return { addColorStop() { } }; },
    createRadialGradient() { return { addColorStop() { } }; },
    createPattern() { return null; },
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
    /* real DOM: appending a child gives it a parent, so the avatar host is reused, not
       rebuilt every frame (avatarHost caches on parentNode) */
    appendChild(c) { c.parentNode = arena; this._children.push(c); return c; },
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

function runModule({ withItems = false, nowFn, brokenAvatar = false } = {}) {
  const doc = {
    title: '', documentElement: makeEl(), body: makeEl(),
    querySelector: () => null, getElementById: () => null,
    /* brokenAvatar reproduces "fresh-avatar.css never applied": every element the module
       creates reports a 0x0 box, so the host cannot be measured. */
    createElement: () => (brokenAvatar
      ? makeEl({ getBoundingClientRect: zeroRect })
      : makeEl()),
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

/* ---------- broken styles: the DOM avatar has no box, the scholar must stand in ---------- */

test('boss avatar: styles missing — falls back to the scholar, never leaves the player invisible', (t) => {
  const { API, win } = runModule({ brokenAvatar: true });
  const { drawPlayer, placeAvatar } = API._test;
  const { st, g } = makeState();
  const setNow = (v) => { win._setNow(v); };
  const t0 = 10000;

  setNow(t0);
  placeAvatar(st, g.player, 0, true, false);

  for (let i = 0; i < 8; i++) {
    const ts = i * 16;
    setNow(t0 + ts);
    drawPlayer(st, st.ctx, g, ts, t0 + ts, false, false);
    const d = st.playerLastDraw;
    assert.strictEqual(d.drawn, false, `frame ${i}: DOM avatar must not count as drawn with a 0x0 host`);
    assert.strictEqual(d.scholar, true, `frame ${i}: scholar fallback must be drawn`);
    assert.strictEqual(d.halo, true, `frame ${i}: halo + rim must be drawn for the fallback`);
    assert.strictEqual(d.body, true, `frame ${i}: something must be on screen as the player`);
    assert.strictEqual(d.avatarPx, 0, `frame ${i}: no CSS size when the host is not drawn`);
  }

  assert.strictEqual(st.avatarHost.hidden, true, 'unmeasurable host must stay hidden');
  assert.strictEqual(st.avatarPainted, false, 'failed paint must not be recorded as painted');
});

test('boss avatar: fallback retries the paint at most once every 5 seconds', (t) => {
  const { API, win } = runModule({ brokenAvatar: true });
  const { drawPlayer } = API._test;
  const { st, g } = makeState();
  const setNow = (v) => { win._setNow(v); };

  let paints = 0;
  const realAvatar = win.FreshShop.avatar;
  win.FreshShop.avatar = function (host, look, opts) { paints++; return realAvatar(host, look, opts); };

  const t0 = 10000;
  /* ~4s of frames at 30fps — well inside the 5s retry window */
  for (let i = 1; i <= 120; i++) {
    const ts = i * 33;
    setNow(t0 + ts);
    drawPlayer(st, st.ctx, g, ts, t0 + ts, false, false);
  }
  assert.ok(paints <= 3, `avatar painted ${paints} times over ~4s; must not repaint once per frame`);

  /* past the 5s window: the paint is retried */
  const before = paints;
  setNow(t0 + 6000);
  drawPlayer(st, st.ctx, g, 6000, t0 + 6000, false, false);
  assert.ok(paints > before, 'paint must be retried once the 5s window has passed');
});

test('boss avatar: avatar is at least 25% of the arena height at 390px and 1024px', (t) => {
  for (const width of [390, 1024]) {
    const { API, win } = runModule();
    const { drawPlayer, placeAvatar } = API._test;
    const { st, g } = makeState();
    st.canvas.clientWidth = width;
    st.canvas.clientHeight = Math.round(270 * width / 760);
    const t0 = 10000;

    win._setNow(t0);
    placeAvatar(st, g.player, 0, true, false);
    st.avatarBorn = 0; /* no entrance run-in */
    drawPlayer(st, st.ctx, g, 0, t0, false, false);

    const d = st.playerLastDraw;
    assert.strictEqual(d.drawn, true, `${width}px: DOM avatar drawn`);
    assert.ok(d.arenaH > 0, `${width}px: arena height recorded`);
    assert.ok(d.avatarPx / d.arenaH >= 0.25,
      `${width}px: avatar ${d.avatarPx}px must be >= 25% of arena ${d.arenaH}px`);
    assert.ok(d.avatarPx >= 84, `${width}px: avatar ${d.avatarPx}px must not shrink below 84px`);
  }
});

test('boss avatar: hitbox unchanged — drawing never moves or resizes the player box', (t) => {
  const { API, win } = runModule();
  const { drawPlayer, placeAvatar } = API._test;
  const { st, g } = makeState();
  const t0 = 10000;

  win._setNow(t0);
  placeAvatar(st, g.player, 0, true, false);
  st.avatarBorn = 0;

  const frames = [
    { y: 190, jumping: false },
    { y: 190, jumping: true },
    { y: 110, jumping: true },
    { y: 190, jumping: false },
  ];
  frames.forEach((f, i) => {
    g.player.x = 80;
    g.player.y = f.y;
    g.player.isJumping = f.jumping;
    const ts = i * 16;
    win._setNow(t0 + ts);
    drawPlayer(st, st.ctx, g, ts, t0 + ts, false, false);

    assert.strictEqual(g.player.width, 38, `frame ${i}: hitbox width`);
    assert.strictEqual(g.player.height, 48, `frame ${i}: hitbox height`);
    assert.strictEqual(g.player.x, 80, `frame ${i}: drawing must not move the hitbox in x`);
    assert.strictEqual(g.player.y, f.y, `frame ${i}: drawing must not move the hitbox in y`);
    assert.strictEqual(st.playerLastDraw.w, 38, `frame ${i}: reported width`);
    assert.strictEqual(st.playerLastDraw.h, 48, `frame ${i}: reported height`);
  });
});

test('boss avatar: dark shop colours brighten inside the arena (luma helper)', (t) => {
  const { API } = runModule();
  const { avatarLuma } = API._test;

  for (const colour of ['#24345e', '#1a1530', '#2a2633', '#3d4a46']) {
    const l = avatarLuma(colour);
    assert.strictEqual(typeof l, 'number', `${colour} must parse to a number`);
    assert.ok(l < 0.35, `${colour} luma ${l} must be below 0.35 (too dark to read on the arena)`);
  }
  assert.ok(avatarLuma('#ffffff') > 0.9, '#ffffff must be near-white');
  assert.strictEqual(avatarLuma(''), null, 'empty string is unparseable');
  assert.strictEqual(avatarLuma('nonsense'), null, 'garbage is unparseable');
});
