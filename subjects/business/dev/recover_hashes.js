/* Reconstruct per-shell skip hashes from WAV files produced by the af_heart run.
   Only clips written after the run start are trusted; older files belonged to
   the previous bf_isabella attempt and must be re-rendered. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = 'C:/Users/jayde/Documents/GitHub/fresh/';
const audio = path.join(root, 'subjects/business/assets/videos/audio');
const CUTOFF = new Date('2026-11-28T20:00:00').getTime();
const hash = t => crypto.createHash('sha256').update(t).digest('hex');
for (let g = 1; g <= 6; g++) {
  const src = JSON.parse(fs.readFileSync(root + 'subjects/business/dev/voice_run' + g + '.json', 'utf8'));
  const metaFile = path.join(audio, '_hashes_v' + g + '.json');
  const meta = {};
  let recovered = 0;
  for (const v of src.videos) {
    for (const s of v.scenes) {
      const f = path.join(audio, v.video_id, s.scene_number + '.wav');
      if (!fs.existsSync(f)) continue;
      if (fs.statSync(f).mtime.getTime() < CUTOFF) continue;
      meta[v.video_id + '/' + s.scene_number] = hash(String(s.voiceover_script || '') + '|af_heart|1');
      recovered++;
    }
  }
  fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2));
  console.log('v' + g + ': recovered ' + recovered + '/' + src.videos.reduce((n, v) => n + v.scenes.length, 0));
}
