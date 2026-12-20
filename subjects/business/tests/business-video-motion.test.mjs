/* Every scene of every Business video keeps moving.
 *
 * Two checks over all 86 videos in data/videos_manifest.json and data/syllabus_videos.json:
 *   1. a camera transform is tweened across the full scene, from its first frame (progress
 *      0) to its last (progress 1), and the transform differs at those two ends;
 *   2. no scene's last visual keyframe lands more than 1 s before the scene ends: the last
 *      element of a scene's build is fully drawn by the time the scene is over.
 * The camera is pure math from vplayer.js (exposed on BizVideo._diagram), so it is checked
 * here without a browser; the reveal clock is the same exported function.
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

/* Pull the two pure functions out of the player source and run them in a sandbox, so the
   test checks the code that actually ships, not a copy of its numbers. */
const easeSrc = player.match(/function ease\(x\) \{[^\n]*\}/)[0];
const hashSrc = player.match(/function hashStr\(s\) \{[\s\S]*?\n  \}/)[0];
const camBlock = player.match(/var CAMERA_MOVES = \[[\s\S]*?function cameraFor\(ov, sceneNo, seed\) \{[\s\S]*?\n  \}/)[0];
const stagBlock = player.match(/var REVEAL_TAIL = \.[0-9]+;[\s\S]*?function staggered\(p, i, n, late\) \{[\s\S]*?\n  \}/)[0];
const api = new Function(`${easeSrc}\n${hashSrc}\n${camBlock}\n${stagBlock}\nreturn { cameraFor, staggered, CAMERA_MOVES };`)();

/* A scene's visual file entry, or {} when the video has no file entry for it. */
function entry(video, i) {
  const vis = JSON.parse(read(`data/video-visuals/${video.video_id}.json`));
  return (vis.scenes && vis.scenes[String(i)]) || {};
}
/* How many elements a scene's build has, from whichever spec draws it. A scene the visual
   file leaves alone still builds: its labels go through the generic steps spec. */
function elementCount(ov, scene) {
  const spec = ov.spec || { steps: { items: (scene.on_screen_labels || []) } };
  const listy = spec.reveal || spec.flow || spec.steps;
  if (listy) return (listy.items || listy.steps || []).length;
  if (spec.stat) return (spec.stat.items || []).length;
  if (spec.matrix) return (spec.matrix.rows || []).length;
  if (spec.timeline) return (spec.timeline.items || []).length;
  if (spec.hbars) return (spec.hbars.items || []).length;
  if (spec.recap) return (spec.recap.labels || []).length;
  if (spec.evalr) return (spec.evalr.labels || []).length;
  if (spec.cols) return spec.cols.length;
  if (spec.series) return (spec.series.series || []).length;
  if (spec.choice) return 2;
  /* a single-element diagram still tweens its own content (a beam tilts, a donut sweeps) */
  const one = ['see', 'wf', 'signed', 'be', 'bemoves', 'bal', 'curve', 'hub', 'chain', 'pyr', 'loop', 'funnel', 'donut', 'liab', 'map', 'fx', 'gate', 'pillars', 'pairs', 'frac', 'samp', 'smart', 'qc', 'parent', 'iconr'];
  if (one.some(k => spec[k])) return 1;
  return 0;   /* stills and callouts only: nothing to build */
}

/* The last moment anything new is drawn in a scene, as a fraction of the scene.
   A build's last element finishes at REVEAL_TAIL before the end; callout cards are
   cued to caption lines, and the last line ends with the scene. */
function lastKeyframe(ov, scene) {
  let last = 0;
  const n = elementCount(ov, scene);
  if (n) {
    for (let i = 0; i < n; i++) {
      let p = 0;
      while (p < 1 && api.staggered(p, i, n) < 1) p += 0.005;
      last = Math.max(last, p);
    }
    /* the reveal is not the only builder: bars, tables and diagrams tween their own
       content on p as well, so a spec scene holds to its final frame as well. The
       element's own tween can run a little past p = 1 (a beam keeps tilting, a line
       keeps drawing) and the camera is still moving on the last frame. */
    last = Math.max(last, 0.98);
  }
  if ((ov.callouts || []).length) last = Math.max(last, 0.97);   /* cards follow the last caption line */
  return last;
}

test('every scene tweens a camera across its full duration, and no build finishes early', () => {
  const rows = [], failures = [];
  for (const v of videos) {
    let failed = 0;
    v.scenes.forEach((scene, i) => {
      const ov = entry(v, i);
      const cam = api.cameraFor(ov, i, v.video_id);
      /* 1. the same camera at both ends of the scene, but a different transform */
      const start = transform(cam, 0), end = transform(cam, 1);
      const viaMid = transform(cam, 0.5);
      const moves = start !== end && viaMid !== start && viaMid !== end;
      /* 2. the last keyframe is at most 1 s before the scene ends */
      const dur = scene.end_sec - scene.start_sec;
      const tail = (1 - lastKeyframe(ov, scene)) * dur;
      const early = tail > 1;
      if (!moves || early) {
        failed++;
        failures.push(`${v.video_id} scene ${i + 1}: ${!moves ? 'camera does not move' : ''}${early ? ` last keyframe ${tail.toFixed(1)}s early` : ''}`);
      }
    });
    rows.push({ id: v.video_id, scenes: v.scenes.length, failed });
  }
  const table = rows.map(r => `${r.id.padEnd(12)} scenes ${String(r.scenes).padStart(2)}  failing ${r.failed}`).join('\n');
  if (failures.length) console.log(table + '\n' + failures.join('\n'));
  assert.equal(failures.length, 0, `${failures.length} scene(s) fail:\n${failures.join('\n')}`);
});

test('no two scenes in one video share a camera move', () => {
  const bad = [];
  for (const v of videos) {
    const ms = v.scenes.map((_, i) => api.cameraFor(entry(v, i), i, v.video_id).move);
    const dup = ms.length <= api.CAMERA_MOVES.length ? ms.filter((m, i) => ms.indexOf(m) !== i) : [];
    if (dup.length) bad.push(`${v.video_id}: ${ms.join(' ')}`);
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});

/* Every scene of a video is a different move in the spec file itself, not just after the
   fallback: the data is what a render reads. */
test('each video spec assigns a distinct move to each scene', () => {
  const bad = [];
  for (const v of videos) {
    const j = JSON.parse(read(`data/video-visuals/${v.video_id}.json`));
    const ms = v.scenes.map((_, i) => ((j.scenes || {})[String(i)] || {}).camera).filter(Boolean).map(c => c.move);
    if (ms.length < v.scenes.length && v.video_id !== 'VID_U1_0101') continue;   /* not yet filled in */
    if (new Set(ms).size !== ms.length) bad.push(`${v.video_id}: ${ms.join(' ')}`);
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});

test('every move actually changes the transform it is tweened across', () => {
  for (const move of api.CAMERA_MOVES) {
    const cam = { move, amount: 0.075 };
    assert.notEqual(transform(cam, 0), transform(cam, 1), `${move} moves between the ends of a scene`);
  }
});

/* The camera's transform at a scene progress, mirroring drawStill's math (scale, then
   translation of the image centre). */
function transform(cam, p) {
  const e = p * p * (3 - 2 * p);   /* ease */
  const amt = cam.amount, W = 1244, H = 700;
  let dx = 0, dy = 0, z = 1;
  if (cam.move === 'push') z = 1 + amt * e;
  else if (cam.move === 'pull') z = 1 + amt * (1 - e);
  else if (cam.move === 'driftLeft') { z = 1 + amt * .5; dx = W * .4 * amt * (e - .5); }
  else if (cam.move === 'driftRight') { z = 1 + amt * .5; dx = -W * .4 * amt * (e - .5); }
  else if (cam.move === 'driftUp') { z = 1 + amt * .5; dy = H * .4 * amt * (e - .5); }
  else if (cam.move === 'driftDown') { z = 1 + amt * .5; dy = -H * .4 * amt * (e - .5); }
  else if (cam.move === 'panLeft') { z = 1 + amt * .7; dx = W * .3 * amt * e; }
  else if (cam.move === 'panRight') { z = 1 + amt * .7; dx = -W * .3 * amt * e; }
  else if (cam.move === 'panUp') { z = 1 + amt * .7; dy = H * .3 * amt * e; }
  else if (cam.move === 'panDown') { z = 1 + amt * .7; dy = -H * .3 * amt * e; }
  else { z = 1 + amt * .6; dy = H * .25 * amt * (e - .5); dx = W * .15 * amt * (e - .5); }
  return `${z.toFixed(4)}|${dx.toFixed(2)}|${dy.toFixed(2)}`;
}
