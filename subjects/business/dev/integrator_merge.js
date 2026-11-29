/* integrator_merge.js - run ONCE, by the integrator, after all 61 fragments are clean.
   Appends fragments to videos_manifest.json in syllabus order. Preserves the existing 25 videos.
   Does not touch videos.js or video_audio_index.json (draw specs and voices are separate steps).
*/
const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Users/jayde/Documents/GitHub/fresh/';
const DIR = path.join(ROOT, 'subjects/business/data/videos/fragments/');
const MANIFEST = path.join(ROOT, 'subjects/business/data/videos_manifest.json');
const ORDER = [
 'VID_U1_0101','VID_U1_0201','VID_U1_0301','VID_U1_0302','VID_U1_0303','VID_U1_0304','VID_U1_0401','VID_U1_0501','VID_U1_0502',
 'VID_U2_0101','VID_U2_0102','VID_U2_0103','VID_U2_0201','VID_U2_0202','VID_U2_0203','VID_U2_0204','VID_U2_0205','VID_U2_0301','VID_U2_0302','VID_U2_0401','VID_U2_0402',
 'VID_U3_0101','VID_U3_0102','VID_U3_0103','VID_U3_0104','VID_U3_0201','VID_U3_0301','VID_U3_0302','VID_U3_0303','VID_U3_0304','VID_U3_0305','VID_U3_0306','VID_U3_0307','VID_U3_0401',
 'VID_U4_0101','VID_U4_0102','VID_U4_0201','VID_U4_0301','VID_U4_0401','VID_U4_0402','VID_U4_0403','VID_U4_0501','VID_U4_0601',
 'VID_U5_0101','VID_U5_0102','VID_U5_0201','VID_U5_0301','VID_U5_0302','VID_U5_0401','VID_U5_0501','VID_U5_0502','VID_U5_0503',
 'VID_U6_0101','VID_U6_0102','VID_U6_0201','VID_U6_0202','VID_U6_0203','VID_U6_0204','VID_U6_0301','VID_U6_0401','VID_U6_0501'
];
const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
const existing = new Set(manifest.videos.map(v => v.video_id));
let added = 0, skipped = 0;
for (const id of ORDER) {
  const f = path.join(DIR, id + '.json');
  if (!fs.existsSync(f)) { console.log('MISSING ' + id); continue; }
  let v;
  try { v = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.log('INVALID JSON ' + id); continue; }
  if (v.video_id !== id) { console.log('ID MISMATCH ' + id + ' vs ' + v.video_id); continue; }
  if (existing.has(id)) { skipped++; continue; }
  manifest.videos.push(v); existing.add(id); added++;
}
manifest.video_count = manifest.videos.length;
if (process.argv.includes('--apply')) fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log('merge: added=' + added + ' already-present=' + skipped + ' missing/invalid=' + (ORDER.length - added - skipped) + ' total=' + manifest.videos.length);
