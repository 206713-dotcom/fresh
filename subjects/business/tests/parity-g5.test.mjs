import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const has = (p) => existsSync(new URL(p, root));
const plain = (value) => JSON.parse(JSON.stringify(value));

const RESUME_SRC = 'learn/site/video-resume.js';
const PLAYER_SRC = 'learn/site/vplayer.js';
const OLD_PLAYER = 'js/views/videos.js';
const resumeReady = () => has(RESUME_SRC) && has(PLAYER_SRC);
const resumeSkip = { skip: resumeReady() ? false : `NOT READY: ${RESUME_SRC} / ${PLAYER_SRC} not written yet` };

/* video-resume.js is a pure helper module: localStorage + a tiny DOM for the
 * inline chooser. Running the real source in a vm keeps the assertions honest
 * about the exact store shape and merge semantics. */
function harness(seed) {
  const mem = new Map();
  if (seed !== undefined) mem.set('ecbiz_video_progress', JSON.stringify(seed));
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
      style: { display: '' }, attrs, listeners: {}, children: [], parentNode: null, q: {},
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
      removeAttribute(k) { delete attrs[k]; },
      addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); },
      removeEventListener(type, fn) {
        const list = this.listeners[type] || [];
        const at = list.indexOf(fn);
        if (at >= 0) list.splice(at, 1);
      },
      appendChild(c) { this.children.push(c); c.parentNode = this; return c; },
      insertBefore(c, ref) {
        const at = ref ? this.children.indexOf(ref) : -1;
        if (at < 0) this.children.push(c); else this.children.splice(at, 0, c);
        c.parentNode = this;
        return c;
      },
      removeChild(c) {
        const at = this.children.indexOf(c);
        if (at >= 0) this.children.splice(at, 1);
        c.parentNode = null;
        return c;
      },
      querySelector(sel) { return this.q[sel] || (this.q[sel] = el('button')); }
    };
    return node;
  }
  const document = {
    head: el('head'), body: el('body'),
    createElement: (tag) => el(tag),
    getElementById: () => null,
    querySelector: () => null,
    addEventListener() {}, removeEventListener() {}
  };
  const window = {
    document, localStorage,
    matchMedia: () => ({ matches: false }),
    addEventListener() {}, removeEventListener() {}
  };
  window.window = window;
  const sandbox = { window, document, localStorage, console, setTimeout, clearTimeout };
  vm.createContext(sandbox);
  vm.runInContext(read(RESUME_SRC), sandbox, { filename: RESUME_SRC });
  return {
    mem, localStorage, document, window,
    api: window.BizVideoResume,
    stored: () => (mem.has('ecbiz_video_progress') ? JSON.parse(mem.get('ecbiz_video_progress')) : null)
  };
}

/* -------------------------------------------------------- resume gating */

test('resume is offered only for an unfinished watch over 5 seconds', resumeSkip, () => {
  const { api } = harness();
  assert.equal(typeof api.shouldOffer, 'function');
  assert.equal(api.shouldOffer(null), false, 'no record');
  assert.equal(api.shouldOffer({ completed: false, watched_sec: 0 }), false, 'fresh video');
  assert.equal(api.shouldOffer({ completed: false, watched_sec: 4 }), false, '4s is below the threshold');
  assert.equal(api.shouldOffer({ completed: false, watched_sec: 5 }), false, 'exactly 5s is not >5');
  assert.equal(api.shouldOffer({ completed: false, watched_sec: 42 }), true, '42s is worth resuming');
  assert.equal(api.shouldOffer({ completed: true, watched_sec: 300 }), false, 'completed videos never prompt');
});

test('read() normalises a stored record and ignores corrupt/missing values', resumeSkip, () => {
  const id = 'VID_U1_0101';
  const h = harness({
    [id]: { watched_sec: 137, last_scene: 6, completed: false },
    'VID_U1_0102': 'not-an-object'
  });
  assert.deepEqual(plain(h.api.read(id)), { watched_sec: 137, last_scene: 6, completed: false });
  assert.equal(h.api.read('VID_U1_0102'), null);
  assert.equal(h.api.read('NO_SUCH_ID'), null);

  for (const bad of ['"just-a-string"', '[1,2,3]', 'null']) {
    const broken = harness(bad);
    assert.equal(broken.api.read(id), null, `${bad} must not produce a resumable record`);
  }
});

/* ----------------------------------------------- resume seeks to saved time */

test('the inline chooser hands the saved position (and 0 for start over) to the player', resumeSkip, () => {
  const h = harness();
  const host = h.document.createElement('div');
  const picked = [];
  const rec = { watched_sec: 137, last_scene: 6, completed: false };
  const ctl = h.api.choice(host, rec, { onPick: (seconds) => picked.push(seconds) });
  assert.ok(ctl && ctl.el, 'choice() must return a controller');
  assert.equal(ctl.el.style.display, 'none', 'chooser starts hidden');
  assert.match(ctl.el.innerHTML, /Resume from 2:17/, 'label shows the saved position');
  assert.match(ctl.el.innerHTML, /Start over/);

  ctl.show();
  assert.equal(ctl.el.style.display, '', 'show() reveals the chooser');
  ctl.el.q['.bv-resume-go'].listeners.click[0]();
  assert.deepEqual(picked, [137], 'Resume must seek to the saved watched_sec');
  assert.equal(ctl.el.style.display, 'none', 'picking hides the chooser');

  ctl.show();
  ctl.el.q['.bv-resume-start'].listeners.click[0]();
  assert.deepEqual(picked, [137, 0], 'Start over seeks to 0');
});

test('vplayer wires the chooser to seekTo() and gates autoplay on the choice', resumeSkip, () => {
  const player = read(PLAYER_SRC);
  assert.match(player, /R\.shouldOffer\(rec\)/, 'player must gate the chooser on shouldOffer');
  assert.match(player, /R\.choice\(el, rec, \{/, 'player must build the inline chooser');
  assert.match(player, /seekTo\(seconds\)/, 'choosing Resume must seek to the saved time');
  assert.match(player, /if \(!offerResume\(\) && opts\.autoplay !== false\) play\(\);/,
    'autoplay waits until the resume choice is made');
});

/* -------------------------------------------------------- save + merge */

test('write() merges into the existing store without wiping other ids or clobbering flags', resumeSkip, () => {
  const other = { watched_sec: 900, last_scene: 12, completed: true };
  const h = harness({
    'VID_U1_0101': { watched_sec: 10, last_scene: 2, completed: true },
    'VID_U3_0101': other
  });
  h.api.write('VID_U1_0101', { seconds: 42, scene: 5 });
  const all = h.stored();
  assert.deepEqual(plain(all['VID_U3_0101']), other, 'other video ids survive untouched');
  assert.equal(all['VID_U1_0101'].watched_sec, 42);
  assert.equal(all['VID_U1_0101'].last_scene, 5);
  assert.equal(all['VID_U1_0101'].completed, true, 'completed stays sticky');

  /* watched_sec is a high-water mark: a later rewind must not rewrite it. */
  h.api.write('VID_U1_0101', { seconds: 9, scene: 2 });
  assert.equal(h.stored()['VID_U1_0101'].watched_sec, 42);
  assert.equal(h.stored()['VID_U1_0101'].last_scene, 2);

  /* A brand new id is added, not a replacement of the whole map. */
  h.api.write('VID_U6_0101', { seconds: 75, scene: 3, completed: true });
  const final = h.stored();
  assert.deepEqual(plain(final['VID_U3_0101']), other);
  assert.deepEqual(plain(final['VID_U1_0101']), { watched_sec: 42, last_scene: 2, completed: true });
  assert.equal(final['VID_U6_0101'].watched_sec, 75);
});

test('vplayer saves periodically and on close, and its fallback keeps the re-read/merge path', resumeSkip, () => {
  const player = read(PLAYER_SRC);
  assert.match(player, /BizVideoResume\.write\(currentId, payload\)/, 'periodic save uses the merging writer');
  assert.match(player, /setInterval\(saveNow, 10000\)/, 'position is saved periodically');
  assert.match(player, /return function cleanup\(\) \{[\s\S]{0,200}?saveNow\(\)/, 'closing saves the final position');
  assert.match(player, /clearInterval\(saveTimer\)/, 'the periodic timer is cleared on close');
  assert.match(player, /localStorage\.getItem\("ecbiz_video_progress"\) \|\| "\{\}"\)/,
    'the fallback saveProgress must re-read and merge, never replace');
});

/* ------------------------------------------------------ next / previous */

test('neighbours stay inside the same unit/group', resumeSkip, () => {
  const { api } = harness();
  const list = [
    { video_id: 'VID_U1_01', unit_number: 1 },
    { video_id: 'VID_U1_02', unit_number: 1 },
    { video_id: 'VID_U2_01', unit_number: 2 },
    { video_id: 'VID_U2_02', unit_number: 2 }
  ];
  assert.deepEqual(plain(api.neighbours('VID_U1_01', list)), {
    prev: null, next: { video_id: 'VID_U1_02', unit_number: 1 }
  }, 'first unit-1 video has no cross-unit previous');
  assert.deepEqual(plain(api.neighbours('VID_U1_02', list)), {
    prev: { video_id: 'VID_U1_01', unit_number: 1 }, next: null
  }, 'next must not jump into unit 2');
  assert.deepEqual(plain(api.neighbours('VID_U2_01', list)), {
    prev: null, next: { video_id: 'VID_U2_02', unit_number: 2 }
  });
  assert.deepEqual(plain(api.neighbours('NO_SUCH', list)), { prev: null, next: null });

  /* The explicit group override scopes navigation to a caller-defined playlist. */
  const scoped = api.neighbours('VID_U2_01', list, 1);
  assert.equal(scoped.prev, null);
  assert.equal(scoped.next, null, 'a unit-1 group excludes unit-2 videos');
});

test('vplayer exposes and wires next/previous video controls', resumeSkip, () => {
  const player = read(PLAYER_SRC);
  assert.match(player, /class="bv-btn bv-icon bv-prev"/, 'Previous video button exists');
  assert.match(player, /class="bv-btn bv-icon bv-next"/, 'Next video button exists');
  assert.match(player, /prevBtn\.addEventListener\("click", function \(\) \{ goAdjacent\(-1\); \}\)/);
  assert.match(player, /nextBtn\.addEventListener\("click", function \(\) \{ goAdjacent\(1\); \}\)/);
  assert.match(player, /var group = opts\.group != null \? opts\.group : video\.unit_number/,
    'navigation defaults to the current unit group');
  assert.match(player, /R\.neighbours\(currentId, list, group\)/,
    'navigation is scoped to that group');
  assert.match(player, /k === "\[" \|\| k === "ArrowUp"[\s\S]{0,80}?goAdjacent\(-1\)/, 'keyboard previous');
  assert.match(player, /k === "\]" \|\| k === "ArrowDown"[\s\S]{0,80}?goAdjacent\(1\)/, 'keyboard next');
});

/* --------------------------------------------------------- C1 regression */

/* This is the cold-open wipe guard from video-progress.test.mjs. It is kept
 * here verbatim so G5 cannot land by removing the C1 hydration calls. */
test('C1: js/views/videos.js still hydrates progress at the write and entry points', () => {
  const player = read(OLD_PLAYER);
  assert.match(player, /function saveProgress\([^)]*\)\s*\{[^}]*\bhydrateProgress\(\);/,
    'saveProgress must re-hydrate before writing');
  assert.match(player, /function openPlayer\([^)]*\)\s*\{[^}]*\bhydrateProgress\(\);/,
    'openPlayer must hydrate on cold entry paths');
});
