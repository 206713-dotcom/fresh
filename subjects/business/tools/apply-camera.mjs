/* Gives every scene in every data/video-visuals/<ID>.json a camera move.
 *
 * Each scene gets an explicit "camera": { move, amount } drawn from the moves in
 * vplayer.js. Within one video no two scenes share a move (every video has at most 11
 * scenes and there are 11 moves). A scene the file does not describe yet gets an entry
 * that carries only the camera: the player draws such a scene exactly as it drew a scene
 * with no entry at all, plus the camera. A scene that already names a unique camera keeps
 * it; a legacy "pushIn" is read as a push.
 *
 * Idempotent: run it again and nothing changes.
 *   node tools/apply-camera.mjs
 * from subjects/business/. */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dir = path.join(root, 'data/video-visuals');
/* same order as CAMERA_MOVES in vplayer.js */
const ORDER = ['push', 'driftUp', 'pull', 'panLeft', 'driftDown', 'panRight', 'driftRight', 'driftLeft', 'panUp', 'tilt', 'panDown'];
const AMOUNT = 0.075;

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h >>> 0;
}
function readJSON(f) { return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null; }

/* scene counts, from the manifest and the syllabus list the player loads */
const counts = {};
for (const f of ['data/videos_manifest.json', 'data/syllabus_videos.json']) {
  const d = readJSON(path.join(root, f));
  for (const v of (d && d.videos) || []) if (v && v.video_id && Array.isArray(v.scenes)) counts[v.video_id] = v.scenes.length;
}

let changed = 0, scenes = 0;
for (const f of readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
  const file = path.join(dir, f);
  const j = JSON.parse(readFileSync(file, 'utf8'));
  const id = j.video_id || f.replace(/\.json$/, '');
  j.scenes = j.scenes || {};
  const n = counts[id] || Math.max(0, ...Object.keys(j.scenes).map(k => (+k) + 1));
  const seen = new Set();
  const off = hashStr(id) % ORDER.length;
  let dirty = false;
  for (let i = 0; i < n; i++) {
    const sc = j.scenes[String(i)] = j.scenes[String(i)] || {};
    const legacy = sc.pushIn != null && !(sc.camera && typeof sc.camera === 'object');
    const cur = sc.camera && typeof sc.camera === 'object' ? sc.camera.move : legacy ? 'push' : '';
    if (cur && !seen.has(cur) && +((sc.camera || {}).amount) === AMOUNT) { seen.add(cur); continue; }
    let move = '';
    for (let t = 0; t < ORDER.length; t++) {
      const cand = ORDER[(i + off + t) % ORDER.length];
      if (!seen.has(cand)) { move = cand; break; }
    }
    if (!move) move = ORDER[(i + off) % ORDER.length];
    seen.add(move);
    sc.camera = { move: move, amount: AMOUNT };
    dirty = true; scenes++;
  }
  if (dirty) { writeFileSync(file, JSON.stringify(j, null, 2) + '\n'); changed++; }
}
console.log('camera set on ' + scenes + ' scenes in ' + changed + ' files');
