/* Merge the six parallel render indexes into the site's audio index.
   Only take video ids owned by each shell's run group: a partial index also
   carries stale inherited entries for every other group, which would
   otherwise overwrite fresh af_heart durations with old bf_isabella ones. */
const fs = require('fs'), path = require('path');
const ROOT = 'C:/Users/jayde/Documents/GitHub/fresh/';
const MAIN = path.join(ROOT, 'subjects/business/data/video_audio_index.json');
const index = JSON.parse(fs.readFileSync(MAIN, 'utf8'));
if (!index.videos) index.videos = {};
let added = 0, clips = 0, missing = [];
for (let g = 1; g <= 6; g++) {
  const part = 'v' + g;
  const f = path.join(ROOT, 'subjects/business/dev', 'audio_index_' + part + '.json');
  const run = JSON.parse(fs.readFileSync(path.join(ROOT, 'subjects/business/dev', 'voice_run' + g + '.json'), 'utf8'));
  const ids = run.videos.map(v => v.video_id);
  if (!fs.existsSync(f)) { missing.push(part); continue; }
  const p = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const id of ids) {
    if (!p.videos || !p.videos[id]) { missing.push(part + ':' + id); continue; }
    index.videos[id] = p.videos[id];
    added++;
    clips += Object.keys(p.videos[id].clips || {}).length;
  }
}
index.engine = 'Kokoro-82M (q8, CPU)';
index.voice = 'af_heart';
index.sample_rate = 24000;
index.format = 'wav';
fs.writeFileSync(MAIN, JSON.stringify(index, null, 2) + '\n');
console.log('merged videos=' + added + ' clips=' + clips + ' total indexed videos=' + Object.keys(index.videos).length);
if (missing.length) console.log('MISSING: ' + missing.join(', '));
