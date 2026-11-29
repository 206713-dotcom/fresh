import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
/* Point this at a scratch copy of the player to replay the regression with the
   two hydrateProgress() calls stripped (the repo file is never modified). */
const player = process.env.ECBIZ_VIDEOS_SOURCE
  ? readFileSync(process.env.ECBIZ_VIDEOS_SOURCE, 'utf8')
  : read('js/views/videos.js');
const syllabus = JSON.parse(read('data/syllabus_videos.json'));
const pointVideo = (id) => {
  const v = syllabus.videos.find((x) => x.video_id === id);
  assert.ok(v, `${id} is not a syllabus point video`);
  return v;
};

/* Old behaviour this guards against: progress was hydrated ONLY by the Videos
   view render(). A cold checklist click goes straight through
   ECBizVideo.openObject() -> openPlayer(), whose first paint calls saveProgress
   with the still-empty in-memory {} — so the first save wrote that {} back to
   ecbiz_video_progress and wiped every stored watch record (and reset the saved
   watched_sec to 0). Hydration now also happens at the entry point and at the
   write point, so a cold open keeps saved progress and resumes from it. */

function harness({ video, seed }) {
  const mem = new Map();
  if (seed !== undefined) mem.set('ecbiz_video_progress', seed);
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] ?? null,
    get length() { return mem.size; }
  };
  const writes = [];
  /* Mirrors js/core.js store: the public key is prefixed with ecbiz_ and
     JSON-parsed on read. */
  const store = {
    get(key, fallback) {
      const raw = localStorage.getItem('ecbiz_' + key);
      if (raw === null) return fallback;
      try { return JSON.parse(raw); } catch (e) { return raw; }
    },
    set(key, value) {
      localStorage.setItem('ecbiz_' + key, JSON.stringify(value));
      writes.push({ key, value: JSON.parse(JSON.stringify(value)) });
    }
  };
  const gradient = { addColorStop() {} };
  function ctxFor(canvas) {
    const target = {
      canvas,
      measureText: () => ({ width: 10 }),
      createLinearGradient: () => gradient,
      createRadialGradient: () => gradient,
      createPattern: () => ({})
    };
    return new Proxy(target, {
      get(t, prop) { return prop in t ? t[prop] : () => {}; },
      set(t, prop, value) { t[prop] = value; return true; }
    });
  }
  function el(tag) {
    return {
      tagName: tag, className: '', innerHTML: '', textContent: '', hidden: false,
      value: '0', width: tag === 'canvas' ? 1280 : 300, height: tag === 'canvas' ? 720 : 150,
      style: {}, attrs: {}, listeners: {}, children: [], parentNode: null, q: {}, qa: {},
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
      removeAttribute(k) { delete this.attrs[k]; },
      addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); },
      removeEventListener(type, fn) {
        const list = this.listeners[type] || [];
        const i = list.indexOf(fn);
        if (i >= 0) list.splice(i, 1);
      },
      appendChild(c) { this.children.push(c); c.parentNode = this; return c; },
      removeChild(c) {
        const i = this.children.indexOf(c);
        if (i >= 0) this.children.splice(i, 1);
        c.parentNode = null;
        return c;
      },
      querySelector(sel) { return this.q[sel] || null; },
      querySelectorAll(sel) { return this.qa[sel] || []; },
      getContext() { return this._ctx || (this._ctx = ctxFor(this)); },
      pause() {},
      play() { return Promise.resolve(); }
    };
  }

  const parts = {};
  function overlay() {
    const o = el('div');
    const canvas = el('canvas');
    parts.canvas = canvas;
    parts.caption = el('div');
    parts.seek = el('input');
    parts.time = el('span');
    parts.quiz = el('div');
    parts.audio = el('audio');
    parts.playBtn = el('button');
    parts.restartBtn = el('button');
    parts.voiceBtn = el('button');
    parts.captionsBtn = el('button');
    parts.closeBtn = el('button');
    parts.voiceTag = el('span');
    parts.finishBtn = el('button');
    parts.sceneBars = video.scenes.map((s, i) => {
      const bar = el('i');
      bar.setAttribute('data-scene', String(s.scene_number || i + 1));
      return bar;
    });
    o.q = {
      '.ecv-canvas': canvas, '.ecv-caption': parts.caption, '.ecv-seek': parts.seek,
      '.ecv-time': parts.time, '.ecv-quiz': parts.quiz, '.ecv-audio': parts.audio,
      '[data-action="play"]': parts.playBtn, '[data-action="restart"]': parts.restartBtn,
      '[data-action="voice"]': parts.voiceBtn, '[data-action="captions"]': parts.captionsBtn,
      '.ecv-close': parts.closeBtn, '[data-voice-tag]': parts.voiceTag,
      '[data-action="finish"]': parts.finishBtn
    };
    o.qa = { '[data-scene]': parts.sceneBars, '[data-opt]': [] };
    parts.quiz.q = { '[data-opt]': [], '.ecv-explain': el('div'), '[data-action="finish"]': parts.finishBtn };
    parts.quiz.qa = { '[data-opt]': [] };
    return o;
  }

  const body = el('body');
  const document = {
    readyState: 'complete',
    head: el('head'),
    body,
    createElement: (tag) => (tag === 'div' ? overlay() : el(tag)),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    removeEventListener() {}
  };
  const views = {};
  const EC = {
    store,
    esc: (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    )),
    load: () => new Promise(() => {}),
    register: (name, view) => { views[name] = view; },
    views,
    current: () => ({ name: 'checklist' }),
    render() {}
  };
  const win = { EC, matchMedia: () => ({ matches: true }), scrollTo() {} };
  const sandbox = {
    window: win, document, localStorage, console,
    setTimeout: () => 0, clearTimeout() {},
    setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    performance: { now: () => 0 },
    /* A never-settling fetch keeps the audio index null (no narration path). */
    fetch: () => new Promise(() => {}),
    URL: { createObjectURL: () => 'blob:fake', revokeObjectURL() {} },
    Path2D: class { constructor(d) { this.d = d; } },
    Audio: class {
      constructor() { this.attrs = {}; }
      setAttribute(k, v) { this.attrs[k] = String(v); }
      getAttribute(k) { return this.attrs[k] ?? null; }
      pause() {}
      play() { return Promise.resolve(); }
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(player, sandbox, { filename: 'js/views/videos.js' });
  assert.ok(win.ECBizVideo && typeof win.ECBizVideo.openObject === 'function', 'ECBizVideo API missing');
  assert.ok(views.videos && typeof views.videos.render === 'function', 'videos view not registered');
  return {
    window: win, views, writes, parts, localStorage,
    /* The videos view render() is deliberately not called: progress can only
       come from the cold-path hydration under test. */
    readProgress: () => JSON.parse(localStorage.getItem('ecbiz_video_progress') || '{}')
  };
}

test('progress is hydrated at the entry point and at the write point', () => {
  assert.match(player, /function saveProgress\([^)]*\)\s*\{[^}]*\bhydrateProgress\(\);/,
    'saveProgress must re-hydrate before writing');
  assert.match(player, /function openPlayer\([^)]*\)\s*\{[^}]*\bhydrateProgress\(\);/,
    'openPlayer must hydrate on cold entry paths');
});

test('cold checklist open keeps saved progress for a syllabus point video', () => {
  const video = pointVideo('VID_U1_0101');
  const saved = { completed: true, watched_sec: 250, last_scene: 5 };
  const h = harness({ video, seed: JSON.stringify({ [video.video_id]: saved }) });

  /* The checklist calls openObject directly; the Videos view never renders. */
  h.window.ECBizVideo.openObject(pointVideo('VID_U1_0201'));

  assert.deepStrictEqual(h.readProgress()[video.video_id], saved,
    'the seeded entry must survive the open player first save');
  assert.ok(h.writes.length >= 1, 'opening the player must record progress');
  assert.deepStrictEqual(h.writes[0].value[video.video_id], saved,
    'even the first save must be made against the hydrated store');
});

test('cold open resumes the point video from its saved watched_sec/last_scene', () => {
  const video = pointVideo('VID_U1_0101');
  const saved = { completed: true, watched_sec: 137, last_scene: 6 };
  const h = harness({ video, seed: JSON.stringify({ [video.video_id]: saved }) });

  h.window.ECBizVideo.openObject(video);

  /* watched_sec is a high-water mark: resuming can never rewind it to 0. */
  assert.equal(h.readProgress()[video.video_id].watched_sec, 137);
  assert.equal(h.readProgress()[video.video_id].completed, true);
  assert.equal(h.writes[0].value[video.video_id].watched_sec, 137,
    'the first cold-open save must start from the saved watch position');
  /* Drive the playhead to the saved watch point: the player then records the
     saved scene, proving the stored position is the resume point. */
  h.parts.seek.value = '137';
  h.parts.seek.listeners.input[0]();
  assert.equal(h.readProgress()[video.video_id].last_scene, 6);
  assert.equal(h.readProgress()[video.video_id].watched_sec, 137);
});

test('a corrupt or non-object stored progress value is normalised safely', () => {
  for (const corrupt of ['"just-a-string"', '[1,2,3]', 'null']) {
    const video = pointVideo('VID_U1_0101');
    const h = harness({ video, seed: corrupt });
    h.window.ECBizVideo.openObject(video);
    const stored = h.readProgress();
    assert.ok(stored && typeof stored === 'object' && !Array.isArray(stored),
      `${corrupt} must be normalised to a plain object`);
    assert.deepStrictEqual(stored[video.video_id], { watched_sec: 0, last_scene: 1 },
      `${corrupt} must not break the first save`);
  }
});
