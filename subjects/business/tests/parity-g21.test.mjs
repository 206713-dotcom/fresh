/* P2 parity test — G21: the old workspace Videos library must list the same
 * 86 films as the live #films page (25 manifest originals + 61 syllabus point
 * videos), with originals first and a per-unit "Syllabus point videos" kicker.
 *
 * The real ES5 IIFE is executed in a node:vm realm. EC.load is faked from the
 * three JSON files on disk (manifest, syllabus points, audio index) so the
 * test exercises the module's own merge/render/open paths rather than a copy
 * of the view-model logic in this file. Written against the intended API:
 * the source may still be in flight, in which case the library assertions
 * fail and the test reports NOT READY (no source is edited here).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const json = (p) => JSON.parse(read(p));

const player = process.env.ECBIZ_VIDEOS_SOURCE
  ? readFileSync(process.env.ECBIZ_VIDEOS_SOURCE, 'utf8')
  : read('js/views/videos.js');

const manifest = json('data/videos_manifest.json');
const syllabus = json('data/syllabus_videos.json');
const audioIndex = json('data/video_audio_index.json');
const originals = manifest.videos || [];
const points = syllabus.videos || [];
const POINT_ID = 'VID_U1_0101';
const pointVideo = (id) => {
  const v = points.find((x) => x.video_id === id);
  assert.ok(v, `${id} is not a syllabus point video`);
  return v;
};
const codeParts = (code) => String(code).split('.').map(Number);
const codeCmp = (a, b) => {
  const A = codeParts(a), B = codeParts(b);
  for (let i = 0; i < Math.max(A.length, B.length); i += 1) {
    if ((A[i] || 0) !== (B[i] || 0)) return (A[i] || 0) - (B[i] || 0);
  }
  return 0;
};
const byUnit = (list, unit) => list.filter((v) => v.unit_number === unit)
  .slice().sort((a, b) => codeCmp(a.chapter_code, b.chapter_code));

/* Expected DOM order: units 1..6, originals (file/code order) then points. */
const expected = [];
for (let u = 1; u <= 6; u += 1) {
  byUnit(originals, u).forEach((v) => expected.push(v));
  byUnit(points, u).forEach((v) => expected.push(v));
}

/* ------------------------------------------------------------------ harness */
function harness() {
  const mem = new Map();
  const storageWrites = [];
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); storageWrites.push({ key: k, value: String(v) }); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] ?? null,
    get length() { return mem.size; }
  };
  const writes = [];
  /* Mirrors js/core.js store: public keys get the ecbiz_ prefix and are
     JSON-parsed on read. This is the key asserted unchanged by (e). */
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
      tagName: String(tag).toUpperCase(), id: '', className: '', innerHTML: '', textContent: '', hidden: false,
      value: '0', width: tag === 'canvas' ? 1280 : 300, height: tag === 'canvas' ? 720 : 150,
      style: {}, attrs: {}, listeners: {}, children: [], parentNode: null,
      _q: {}, _qa: {},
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
      insertBefore(c) { this.children.unshift(c); c.parentNode = this; return c; },
      removeChild(c) {
        const i = this.children.indexOf(c);
        if (i >= 0) this.children.splice(i, 1);
        c.parentNode = null;
        return c;
      },
      /* Lazily mint any element the player asks for; the assertions look at
         innerHTML strings, not at a hand-built DOM tree. */
      querySelector(sel) {
        if (!Object.prototype.hasOwnProperty.call(this._q, sel)) this._q[sel] = el('div');
        return this._q[sel];
      },
      querySelectorAll(sel) { return this._qa[sel] || []; },
      getContext() { return this._ctx || (this._ctx = ctxFor(this)); },
      pause() {},
      play() { return Promise.resolve(); }
    };
  }

  const main = el('main');
  const body = el('body');
  const document = {
    readyState: 'complete',
    head: el('head'),
    body,
    createElement: (tag) => el(tag),
    getElementById: (id) => (id === 'main' ? main : null),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    removeEventListener() {}
  };

  /* EC.load serves the on-disk catalogues. Aliases are accepted so the test
     keeps working if the owner chooses a slightly different cache key. */
  const data = {
    videos_manifest: manifest,
    syllabus_videos: syllabus,
    video_audio_index: audioIndex,
    lessons: json('data/lessons.json')
  };
  const loads = [];
  const load = (key) => {
    loads.push(key);
    const norm = String(key).replace(/^.*\//, '').replace(/\.json$/, '').toLowerCase();
    const alias = { video_manifest: 'videos_manifest', videomanifest: 'videos_manifest',
      syllabus: 'syllabus_videos', syllabusvideo: 'syllabus_videos',
      audioindex: 'video_audio_index' }[norm] || norm;
    if (Object.prototype.hasOwnProperty.call(data, alias)) return Promise.resolve(data[alias]);
    return Promise.reject(new Error('EC.load: unknown key ' + key));
  };

  const views = {};
  const EC = {
    store,
    esc: (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    )),
    load,
    register: (name, view) => { views[name] = view; },
    views,
    current: () => ({ name: 'videos' }),
    render() {}
  };
  const win = { EC, matchMedia: () => ({ matches: true }), scrollTo() {} };
  const sandbox = {
    window: win, document, localStorage, console,
    setTimeout: () => 0, clearTimeout() {},
    setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    performance: { now: () => 0 },
    /* A never-settling fetch keeps narration blob fetches pending; the audio
       index itself comes from EC.load above. */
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
  assert.ok(win.ECBizVideo && typeof win.ECBizVideo.open === 'function', 'ECBizVideo.open API missing');
  assert.ok(win.ECBizVideo && typeof win.ECBizVideo.openObject === 'function', 'ECBizVideo.openObject API missing');
  assert.ok(views.videos && typeof views.videos.render === 'function', 'videos view not registered');
  return {
    window: win, views, main, body, loads, writes, storageWrites, mem,
    render: () => views.videos.render(main, { get: () => null }),
    html: () => main.innerHTML,
    readProgress: () => JSON.parse(localStorage.getItem('ecbiz_video_progress') || '{}'),
    lastOverlayHtml: () => {
      const overlays = body.children.filter((n) => n.className === 'ecv-overlay');
      return overlays.length ? overlays[overlays.length - 1].innerHTML : '';
    }
  };
}

/* Cards are identified once per tag: data-video is the card attribute; the
   fallback covers a card that only carries data-watch plus the ecv-card class.
   The nested watch button is not counted separately. */
function cardsOf(html) {
  const out = [];
  const tags = /<[a-z][^>]*>/gi;
  let m;
  while ((m = tags.exec(html))) {
    const tag = m[0];
    const match = /\bdata-video="([^"]+)"/.exec(tag)
      || (/\becv-card\b/.test(tag) ? /\bdata-watch="([^"]+)"/.exec(tag) : null);
    if (match && /^VID_U\d/.test(match[1])) out.push({ id: match[1], at: m.index });
  }
  return out;
}

/* ------------------------------------------------------------------- tests */

test('G21: C1 hydrateProgress() is still called at both the entry and write point', () => {
  assert.match(player, /function saveProgress\([^)]*\)\s*\{[^}]*\bhydrateProgress\(\);/,
    'saveProgress must re-hydrate before writing');
  assert.match(player, /function openPlayer\([^)]*\)\s*\{[^}]*\bhydrateProgress\(\);/,
    'openPlayer must hydrate on cold entry paths');
});

test('G21: libraryHTML lists 86 cards — 25 originals plus 61 syllabus points', async () => {
  assert.equal(originals.length, 25, 'manifest fixture must have 25 originals');
  assert.equal(points.length, 61, 'syllabus fixture must have 61 point videos');
  assert.equal(expected.length, 86, 'merged catalogue must have 86 videos');

  const h = harness();
  await h.render();
  const html = h.html();
  const cards = cardsOf(html);
  assert.equal(cards.length, 86,
    `library must render 86 cards, found ${cards.length}; html: ${html.slice(0, 400)}`);
  assert.deepEqual(cards.map((c) => c.id), expected.map((v) => v.video_id),
    'library must list every original and every point video exactly once, in order');
  assert.ok(h.loads.some((k) => /videos_manifest/i.test(String(k))), 'manifest must be loaded');
  assert.ok(h.loads.some((k) => /syllabus_videos/i.test(String(k))), 'syllabus points must be loaded');
});

test('G21: each unit shows ordered originals before the "Syllabus point videos" kicker', async () => {
  const h = harness();
  await h.render();
  const html = h.html();
  const cards = cardsOf(html);
  /* The real renderer emits one <div class="ecv-subhead"><h3> per unit; match
     the element, not just the words (the hero also mentions "syllabus point
     videos" in its stats). */
  const markers = Array.from(
    html.matchAll(/<div class="ecv-subhead"><h3>Syllabus point videos<\/h3>/g),
    (m) => m.index
  );

  assert.equal(markers.length, 6,
    `expected one "Syllabus point videos" subheading per unit, found ${markers.length}`);

  for (let u = 1; u <= 6; u += 1) {
    const orig = byUnit(originals, u);
    const syl = byUnit(points, u);
    assert.ok(orig.length && syl.length, `unit ${u} must have both kinds of video`);
    const ids = [...orig, ...syl].map((v) => v.video_id);
    const group = cards.filter((c) => ids.includes(c.id));

    assert.deepEqual(group.map((c) => c.id), ids,
      `unit ${u}: originals must precede points and codes must be ordered`);
    assert.deepEqual(group.slice(0, orig.length).map((c) => c.id),
      orig.map((v) => v.video_id), `unit ${u}: original codes out of order`);
    assert.deepEqual(group.slice(orig.length).map((c) => c.id),
      syl.map((v) => v.video_id), `unit ${u}: point codes out of order`);

    const firstAt = group[0].at;
    const lastOrigAt = group[orig.length - 1].at;
    const firstPointAt = group[orig.length].at;
    assert.ok(markers.some((at) => at > lastOrigAt && at < firstPointAt),
      `unit ${u}: "Syllabus point videos" must follow the originals and precede the point cards`);
    assert.ok(!markers.some((at) => at > firstAt && at < lastOrigAt),
      `unit ${u}: the subheading must not split the original cards`);
  }
});

test('G21: ECBizVideo.open resolves a point video and openObject still works', async () => {
  const h = harness();
  await h.render();
  const point = pointVideo(POINT_ID);
  assert.ok(byIdHas(point.video_id), 'fixture sanity');

  h.window.ECBizVideo.open(POINT_ID);
  let overlay = h.lastOverlayHtml();
  assert.match(overlay, new RegExp(point.video_id), 'open(id) must open the point video');
  assert.match(overlay, new RegExp(point.chapter_code.replace(/\./g, '\\.')),
    'the player must show the point chapter code');
  assert.match(overlay, new RegExp(String(point.target_duration_sec)),
    'the player must show the point video duration');
  assert.match(overlay, new RegExp(String(point.scenes.length)),
    'the player must show the point video scene count');
  assert.match(overlay, new RegExp(point.video_title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    'the player must show the point video title');

  const other = pointVideo('VID_U1_0201');
  h.window.ECBizVideo.openObject(other);
  overlay = h.lastOverlayHtml();
  assert.match(overlay, new RegExp(other.video_id),
    'openObject(video) must keep working for point videos supplied by the checklist');
  assert.doesNotMatch(overlay, new RegExp(POINT_ID), 'openObject must open the supplied video');
});

test('G21: progress still ticks under the ecbiz_video_progress key', async () => {
  const h = harness();
  await h.render();
  h.window.ECBizVideo.open(POINT_ID);

  assert.ok(h.storageWrites.length > 0, 'opening a video must tick progress');
  assert.ok(h.storageWrites.every((w) => w.key === 'ecbiz_video_progress'),
    `progress must still be written only to ecbiz_video_progress, got: ${h.storageWrites.map((w) => w.key).join(', ')}`);
  assert.ok(h.writes.length > 0 && h.writes.every((w) => w.key === 'video_progress'),
    'store.set must still be called with the unchanged PROGRESS_KEY');
  assert.ok(byIdHas(POINT_ID) && h.readProgress()[POINT_ID],
    'the point video must have a progress tick in ecbiz_video_progress');
  assert.ok(h.mem.has('ecbiz_video_progress'), 'the public localStorage key must be unchanged');
});

function byIdHas(id) {
  return originals.some((v) => v.video_id === id) || points.some((v) => v.video_id === id);
}
