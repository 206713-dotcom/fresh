const fs = require('fs'), path = require('path');
const dir = 'C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/videos/fragments/';
const man = JSON.parse(fs.readFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/videos_manifest.json', 'utf8'));
const syllabus = JSON.parse(fs.readFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/syllabus_videos.json', 'utf8'));
const byId = {};
man.videos.concat(syllabus.videos).forEach(v => { byId[v.video_id] = v; });
let diff = [];
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.json'))) {
  const id = f.replace('.json', '');
  let v;
  try { v = JSON.parse(fs.readFileSync(dir + f, 'utf8')); } catch (e) { diff.push(id + ' INVALID JSON'); continue; }
  const m = byId[id];
  if (!m) { diff.push(id + ' NOT IN DATA'); continue; }
  if (JSON.stringify(v) !== JSON.stringify(m)) diff.push(id + ' DIFFERS FROM SOURCE');
}
console.log('manifest videos=' + man.videos.length + ' syllabus videos=' + syllabus.videos.length + ' fragments=' + fs.readdirSync(dir).length + ' differences=' + diff.length);
diff.forEach(d => console.log(d));
