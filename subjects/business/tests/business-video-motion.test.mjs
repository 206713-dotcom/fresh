/* Every scene of every Business video keeps moving, but only for a reason.
 *
 * Checks over all 86 videos in data/videos_manifest.json and data/syllabus_videos.json:
 *   1. the camera is tweened across the full scene and stays subtle (amount <= 0.1);
 *   2. no decorative motion is left in the player (scan band, orbit, pulse, perimeter,
 *      extra glows), and the motion element draws nothing;
 *   3. a value counts up only while its own reveal is running (countText reaches the
 *      final text exactly at the end of the reveal and is monotone on the way);
 *   4. every object in a video's visual file has a label and arrives inside its scene.
 * The functions are read out of vplayer.js itself (BizVideo._diagram), so this checks
 * the code that ships, not a copy of its numbers.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const player = read('learn/site/vplayer.js');
const manifest = JSON.parse(read('data/videos_manifest.json'));
const syllabus = JSON.parse(read('data/syllabus_videos.json'));
const videos = [...manifest.videos, ...syllabus.videos];
const visualIds = readdirSync(path.join(root, 'subjects/business/data/video-visuals')).filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, ''));

const easeSrc = player.match(/function ease\(x\) \{[^\n]*\}/)[0];
const hashSrc = player.match(/function hashStr\(s\) \{[\s\S]*?\n  \}/)[0];
const camBlock = player.match(/var CAMERA_MOVES = \[[\s\S]*?function cameraAt\(cam, p, W_, H_\) \{[\s\S]*?\n  \}/)[0];
const countBlock = player.match(/function countText\(s, k\) \{[\s\S]*?\n  \}/)[0];
const parallaxSrc = player.match(/var PARALLAX = \.[0-9]+;/)[0];
const api = new Function(`function hexA(h, a) { return a; }\n${easeSrc}\n${hashSrc}\n${parallaxSrc}\n${camBlock}\n${countBlock}\nreturn { cameraFor, cameraAt, countText, PARALLAX, CAMERA_MOVES };`)();

function entry(video, i) {
  const vis = JSON.parse(read(`data/video-visuals/${video.video_id}.json`));
  return (vis.scenes && vis.scenes[String(i)]) || {};
}
const key = c => `${c.z.toFixed(5)}|${c.dx.toFixed(2)}|${c.dy.toFixed(2)}`;

test('the camera is subtle and tweened across every scene', () => {
  const failures = [];
  for (const v of videos) {
    v.scenes.forEach((scene, i) => {
      const cam = api.cameraFor(entry(v, i), i, v.video_id);
      if (cam.amount > 0.1) { failures.push(`${v.video_id} s${i + 1}: amount ${cam.amount} is not subtle`); return; }
      const a = api.cameraAt(cam, 0, 1280, 720), m = api.cameraAt(cam, .5, 1280, 720), b = api.cameraAt(cam, 1, 1280, 720);
      if (key(a) === key(b) || key(m) === key(a) || key(m) === key(b)) failures.push(`${v.video_id} s${i + 1}: camera not tweened`);
    });
  }
  assert.deepEqual(failures, [], failures.slice(0, 20).join('\n'));
});

test('the decorative motion is gone from the renderer', () => {
  for (const gone of ['drawMotion', 'markerAt', 'MOTION_KINDS', 'autoMotion', 'motionItems', 'gx2', 'gx3', 'travelling perimeter', 'orbiting marker'])
    assert.ok(!player.includes(gone), `${gone} is removed`);
  assert.doesNotMatch(player, /\/\/ motion|"motion"/, 'no per-scene motion kind is read');
});

test('a value counts up only while its own reveal runs', () => {
  const samples = ['£300', '£2,400', '85%', '1,000 loaves', '£3.20', '12'];
  for (const s of samples) {
    assert.equal(api.countText(s, 1), s, `${s} ends on itself`);
    let prev = -1;
    for (let k = 0; k <= 1; k += .05) {
      const v = parseFloat(api.countText(s, k).replace(/[^0-9.]/g, ''));
      assert.ok(v >= prev - 1e-9, `${s} never counts backwards (k=${k.toFixed(2)})`);
      prev = v;
    }
    assert.match(api.countText(s, 0), /^[^0-9]*0/, `${s} starts from zero`);
  }
  for (const s of ['Low', 'Strong brand']) assert.equal(api.countText(s, .5), s, `${s} is never rewritten`);
});

test('every object has a label and arrives inside its scene', () => {
  const failures = [];
  for (const id of visualIds) {
    const vis = JSON.parse(read(`data/video-visuals/${id}.json`));
    for (const [k, sc] of Object.entries(vis.scenes || {})) {
      const objs = sc.objects || [];
      objs.forEach((o, j) => {
        if (!o.label) failures.push(`${id} s${+k + 1} object ${j}: no label (a label must sit with its object)`);
        if (typeof o.icon !== 'string') failures.push(`${id} s${+k + 1} object ${j}: no icon`);
        if (o.at != null && !(o.at >= 0 && o.at <= 0.95)) failures.push(`${id} s${+k + 1} object ${j}: at ${o.at} is outside the scene`);
      });
      /* the same object twice in one scene is a mistake, not a design */
      const names = objs.map(o => o.icon + ':' + o.label);
      const dup = names.filter((n, j) => names.indexOf(n) !== j);
      if (dup.length) failures.push(`${id} s${+k + 1}: repeated object ${dup[0]}`);
      /* a concrete object replaces the abstract spec: both would point at the same space */
      if (objs.length && sc.spec && !sc.hideSpec) failures.push(`${id} s${+k + 1}: objects and a visible spec together`);
    }
  }
  assert.deepEqual(failures, [], failures.slice(0, 20).join('\n'));
});

test('parallax separates the backdrop from the foreground', () => {
  assert.ok(api.PARALLAX > 0 && api.PARALLAX < 1, `PARALLAX is ${api.PARALLAX}`);
  assert.match(player, /camDepth\(ctx, W \/ 2, H \/ 2, camAt, PARALLAX\)/, 'the backdrop is drawn at the parallax depth');
  assert.match(player, /camDepth\(ctx, W \/ 2, H \* \.5, at, 1\)/, 'the foreground takes the full camera');
});

test('no two scenes of a video share a camera move', () => {
  const bad = [];
  for (const v of videos) {
    const ms = v.scenes.map((_, i) => api.cameraFor(entry(v, i), i, v.video_id).move);
    if (new Set(ms).size !== ms.length) bad.push(`${v.video_id}: ${ms.join(' ')}`);
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});
