/* True progress = scenes with a saved hash AND an existing target WAV. */
const fs = require('fs');
const path = require('path');
const root = 'C:/Users/jayde/Documents/GitHub/fresh/';
const audio = path.join(root, 'subjects/business/assets/videos/audio');
let done = 0, total = 0;
for (let g = 1; g <= 6; g++) {
  const src = JSON.parse(fs.readFileSync(root + 'subjects/business/dev/voice_run' + g + '.json', 'utf8'));
  const mf = path.join(audio, '_hashes_v' + g + '.json');
  const meta = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf, 'utf8')) : {};
  let d = 0, t = 0;
  for (const v of src.videos) for (const s of v.scenes) {
    t++;
    const key = v.video_id + '/' + s.scene_number;
    if (meta[key] && fs.existsSync(path.join(audio, v.video_id, s.scene_number + '.wav'))) d++;
  }
  done += d; total += t;
  console.log('shell' + g + ': ' + d + '/' + t + ' (' + Math.round(d / t * 100) + '%)');
}
console.log('TOTAL ' + done + '/' + total + ' = ' + Math.round(done / total * 100) + '% | remaining ' + (total - done));
