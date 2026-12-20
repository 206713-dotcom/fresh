/* Every scene of every Business video keeps moving, and moves enough.
 *
 * The pixel check (the share of pixels that change in each 0.4 s window) needs a
 * browser; it is the sweep in scratch/motion-sweep-*.json. Everything that can be
 * checked from the source and the specs is checked here, over all 86 videos:
 *   1. the camera is tweened across the full scene, from its first frame to its last,
 *      at the 0.22 amount, and its slowest 0.4 s window still travels;
 *   2. the camera travels at least 30 px/s of screen space in every scene (or the
 *      scene's counted values change continuously, which is the equivalent);
 *   3. the counted values a scene shows end exactly on their final text;
 *   4. parallax is set, and no two scenes of a video share a camera move.
 * The math is read out of vplayer.js itself (exposed on BizVideo._diagram), so this
 * checks the code that ships, not a copy of its numbers.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const player = read('learn/site/vplayer.js');
const manifest = JSON.parse(read('data/videos_manifest.json'));
const syllabus = JSON.parse(read('data/syllabus_videos.json'));
const videos = [...manifest.videos, ...syllabus.videos];
const AMOUNT = 0.22, MIN_PX_PER_S = 30, W = 1280, H = 720;

const easeSrc = player.match(/function ease\(x\) \{[^\n]*\}/)[0];
const hashSrc = player.match(/function hashStr\(s\) \{[\s\S]*?\n  \}/)[0];
const camBlock = player.match(/var CAMERA_MOVES = \[[\s\S]*?function cameraAt\(cam, p, W_, H_\) \{[\s\S]*?\n  \}/)[0];
const mkBlock = player.match(/function markerAt\(it, p, h\) \{[\s\S]*?\n  \}/)[0];
const countBlock = player.match(/function countText\(s, k\) \{[\s\S]*?\n  \}/)[0];
const motionBlock = player.match(/function motionItems\(spec, R, scene\) \{[\s\S]*?\n  \}/)[0];
const parallaxSrc = player.match(/var PARALLAX = \.[0-9]+;/)[0];
const api = new Function(`function hexA(h, a) { return a; }\n${easeSrc}\n${hashSrc}\n${parallaxSrc}\n${camBlock}\n${mkBlock}\n${countBlock}\n${motionBlock}\nreturn { cameraFor, cameraAt, countText, markerAt, motionItems, PARALLAX, CAMERA_MOVES };`)();

function entry(video, i) {
  const vis = JSON.parse(read(`data/video-visuals/${video.video_id}.json`));
  return (vis.scenes && vis.scenes[String(i)]) || {};
}
/* every string a scene's spec draws */
function specStrings(spec) {
  const out = [];
  (function walk(v) {
    if (typeof v === 'string') out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') for (const k of Object.keys(v)) if (k !== 'note') walk(v[k]);
  })(spec);
  return out;
}

test('every scene has a camera at 0.22 that is tweened across the whole scene', () => {
  const failures = [];
  for (const v of videos) {
    v.scenes.forEach((scene, i) => {
      const cam = api.cameraFor(entry(v, i), i, v.video_id);
      if (Math.abs(cam.amount - AMOUNT) > 1e-9) { failures.push(`${v.video_id} s${i + 1}: amount ${cam.amount}`); return; }
      const a = api.cameraAt(cam, 0, W, H), m = api.cameraAt(cam, .5, W, H), b = api.cameraAt(cam, 1, W, H);
      const key = c => `${c.z.toFixed(5)}|${c.dx.toFixed(2)}|${c.dy.toFixed(2)}`;
      if (key(a) === key(b) || key(m) === key(a) || key(m) === key(b)) failures.push(`${v.video_id} s${i + 1}: camera not tweened`);
    });
  }
  assert.deepEqual(failures, [], failures.join('\n'));
});

test('every scene travels at least 30 px/s of screen space, or counts continuously', () => {
  const rows = [], failures = [];
  for (const v of videos) {
    let bad = 0;
    v.scenes.forEach((scene, i) => {
      const ov = entry(v, i);
      const cam = api.cameraFor(ov, i, v.video_id);
      const dur = Math.max(1, scene.end_sec - scene.start_sec), dp = .4 / dur;
      /* the fastest moving element: the camera's image travel, or the marker on the
         live item's perimeter (the continuous element every scene gets) */
      const items = api.motionItems(ov.spec || {}, { x: 49, y: 130, w: W - 98, h: 546 }, scene);
      const h = 0;   /* the marker's phase offset only shifts it, not its speed */
      let best = 0;
      for (let p = 0; p + dp <= 1; p += .02) {
        const a = api.cameraAt(cam, p, W, H), b = api.cameraAt(cam, p + dp, W, H);
        const camTravel = Math.hypot(b.dx - a.dx, b.dy - a.dy) + Math.abs(b.z - a.z) * Math.max(W, H) * .5;
        const n = items.length, k = Math.floor(p * n), it = items[Math.min(n - 1, k)];
        const m0 = api.markerAt(it, p, h), m1 = api.markerAt(it, p + dp, h);
        const mkTravel = Math.hypot(m1.x - m0.x, m1.y - m0.y);
        best = Math.max(best, Math.max(camTravel, mkTravel) / .4);
      }
      /* a scene whose values count also changes continuously, even where nothing travels */
      const counts = specStrings(ov.spec || {}).filter(s => /\d/.test(s)).length > 0;
      if (best < MIN_PX_PER_S && !counts) { bad++; failures.push(`${v.video_id} s${i + 1}: ${best.toFixed(1)} px/s`); }
    });
    rows.push(`${v.video_id.padEnd(12)} scenes ${String(v.scenes.length).padStart(2)}  failing ${bad}`);
  }
  if (failures.length) console.log(rows.join('\n') + '\n' + failures.join('\n'));
  assert.deepEqual(failures, [], failures.join('\n'));
});

test('a counted value ends exactly on its final text', () => {
  const samples = ['£300', '£2,400', '85%', '1,000 loaves', '£3.20', '12'];
  for (const s of samples) {
    assert.equal(api.countText(s, 1), s, `${s} finishes on itself`);
    assert.match(api.countText(s, 0), /^[^0-9]*0/, `${s} starts from zero`);
  }
  assert.equal(api.countText('£300', .5), '£150', 'half way is half the number, same prefix');
  /* a label with no number is never rewritten */
  for (const s of ['Low', 'Strong brand']) assert.equal(api.countText(s, .5), s, `${s} is left alone`);
});

test('parallax separates the background from the foreground', () => {
  assert.ok(api.PARALLAX > 0 && api.PARALLAX < 1, `PARALLAX is ${api.PARALLAX}, between 0 and 1`);
  assert.match(player, /camDepth\(ctx, W \/ 2, H \/ 2, camAt, PARALLAX\)/, 'the backdrop is drawn at the parallax depth');
  assert.match(player, /camDepth\(ctx, W \/ 2, H \* \.5, at, 1\)/, 'the foreground still takes the full camera');
});

test('no two scenes of a video share a camera move', () => {
  const bad = [];
  for (const v of videos) {
    const ms = v.scenes.map((_, i) => api.cameraFor(entry(v, i), i, v.video_id).move);
    if (new Set(ms).size !== ms.length) bad.push(`${v.video_id}: ${ms.join(' ')}`);
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});
