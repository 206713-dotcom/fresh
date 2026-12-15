/* Rebuild the tiny per-lesson video slices used by learn/site/app.js.
 *
 * Run from subjects/business/:  node tools/build-video-slices.mjs
 *
 * The learn site no longer downloads videos_manifest.json (605 KB) and
 * syllabus_videos.json (1.75 MB) just to draw a lesson's video strip. These
 * slices hold exactly the same view-model records that app.js's lessonVideos()
 * filter would produce, keyed by the lesson id the router uses (l1-1, ...).
 * Selection is keyed off each video's 0264 chapter_code and the lesson's
 * syllabusCodes. Keep toVideo() in step with learn/site/app.js; the file is
 * committed so the static site needs no build step.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const dataDir = path.join(root, 'data');
const sliceDir = path.join(dataDir, 'video-slices');
const readJSON = f => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'));

/* Which lesson owns a 0264 chapter code: an exact syllabus code wins, otherwise
   the longest matching parent code does. Same rule as app.js. */
function codeOwner(code, allLessons) {
  const s = String(code || '');
  const list = allLessons.flatMap(sec => sec.lessons);
  const exact = list.find(l => (l.syllabusCodes || []).includes(s));
  if (exact) return exact.id;
  let best = null;
  for (const l of list) for (const c of (l.syllabusCodes || [])) {
    if (s.startsWith(c + '.') && (!best || c.length > best.c.length)) best = { id: l.id, c };
  }
  return best && best.id;
}

/* Same projection as app.js toVideo(); videoCard() only reads these fields. */
const toVideo = (v, syl) => ({
  id: v.video_id,
  code: v.chapter_code,
  unit: v.unit_number || +String(v.video_id).replace(/^VID_U(\d).*/, '$1'),
  title: v.video_title,
  chapter: v.chapter_title,
  secs: v.target_duration_sec,
  scenes: (v.scenes || []).map(s => s.on_screen_title).filter(Boolean),
  goals: v.learning_objectives || [],
  syl: !!syl
});

const manifest = readJSON('videos_manifest.json');
const syllabus = readJSON('syllabus_videos.json');
const lessons = readJSON('lessons.json');
const V = [
  ...(manifest.videos || []).map(v => toVideo(v, false)),
  ...(syllabus.videos || []).map(v => toVideo(v, true))
];

fs.mkdirSync(sliceDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, 'video-counts.json'), JSON.stringify({
  version: 1,
  total: V.length,
  topic: (manifest.videos || []).length,
  syllabus: (syllabus.videos || []).length
}) + '\n');

let written = 0, entries = 0;
for (const sec of Object.values(lessons)) {
  for (const l of sec.lessons) {
    const id = 'l' + l.id.replace('.', '-');
    const videos = V.filter(v => codeOwner(v.code, Object.values(lessons)) === l.id);
    fs.writeFileSync(path.join(sliceDir, id + '.json'), JSON.stringify({ lesson: l.id, count: videos.length, videos }) + '\n');
    written++; entries += videos.length;
  }
}
console.log(`Wrote ${written} lesson slices (${entries} video references) and video-counts.json (${V.length} videos).`);
