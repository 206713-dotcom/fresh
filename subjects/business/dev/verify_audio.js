/* Verify every clip in the merged audio index is a real 24kHz mono 16-bit WAV. */
const fs = require('fs'), path = require('path');
const root = 'C:/Users/jayde/Documents/GitHub/fresh/subjects/business/';
const idx = JSON.parse(fs.readFileSync(root + 'data/video_audio_index.json', 'utf8'));
const base = path.join(root, 'assets/videos/audio');
let videos = 0, clips = 0, bad = [];
for (const id of Object.keys(idx.videos || {})) {
  videos++;
  for (const num of Object.keys(idx.videos[id].clips || {})) {
    clips++;
    const rel = idx.videos[id].clips[num].file;
    const f = path.join(root, rel.replace(/^\.\//, ''));
    if (!fs.existsSync(f)) { bad.push(id + '/' + num + ' missing'); continue; }
    const b = fs.readFileSync(f);
    if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') { bad.push(id + '/' + num + ' bad header'); continue; }
    const rate = b.readUInt32LE(24), ch = b.readUInt16LE(22), bits = b.readUInt16LE(34);
    if (rate !== 24000 || ch !== 1 || bits !== 16) bad.push(id + '/' + num + ' fmt ' + rate + '/' + ch + '/' + bits);
  }
}
console.log('voice=' + idx.voice + ' engine=' + idx.engine + ' videos=' + videos + ' clips=' + clips + ' bad=' + bad.length);
if (bad.length) console.log(bad.slice(0, 20).join('\n'));
