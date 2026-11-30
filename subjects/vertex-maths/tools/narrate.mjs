// Render narration for topic videos with Kokoro-82M (voice af_heart, the same as MathQuest v2):
//   node tools/narrate.mjs [--force] [id ...]
// Writes media/narration/<id>.mp3, .vtt and .json (beat timings + the video's narration hash). A topic is
// skipped when its JSON hash already matches the video. Needs python3 with kokoro-onnx and soundfile, ffmpeg,
// and the model files (KOKORO_DIR, default ./.kokoro: kokoro-v1.0.onnx and voices-v1.0.bin from
// https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0).
import {readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {tmpdir} from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VOICE = 'af_heart';
const {narrationHash, minBeatDuration, trySeconds, GAP} = await import(pathToFileURL(join(ROOT, 'js/video/engine.js')));
const args = process.argv.slice(2);
const force = args.includes('--force');
let ids = args.filter(a => !a.startsWith('--'));
if (!ids.length) ids = readdirSync(join(ROOT, 'content/topics')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
const outDir = join(ROOT, 'media/narration');
mkdirSync(outDir, {recursive: true});

const jobs = [];
for (const id of ids) {
  const t = (await import(pathToFileURL(join(ROOT, 'content/topics', id + '.js')))).default;
  if (!t.video?.scenes?.length) continue;
  const hash = await narrationHash(t.video, VOICE);
  const jf = join(outDir, id + '.json');
  if (!force && existsSync(jf) && JSON.parse(readFileSync(jf, 'utf8')).hash === hash && existsSync(join(outDir, id + '.mp3'))) { console.log(`${id}: up to date`); continue; }
  const beats = t.video.scenes.flatMap(s => s.beats || []).map(b => ({say: String(b.say ?? ''), min: minBeatDuration(b), try: trySeconds(b)}));
  jobs.push({id, hash, beats});
}
if (!jobs.length) process.exit(0);
const jobFile = join(tmpdir(), `vx-narrate-${process.pid}.json`);
writeFileSync(jobFile, JSON.stringify({voice: VOICE, gap: GAP, out: outDir, jobs}));
const r = spawnSync('python3', [join(ROOT, 'tools/narrate.py'), jobFile], {stdio: 'inherit', env: {...process.env, KOKORO_DIR: process.env.KOKORO_DIR || join(ROOT, '.kokoro')}});
process.exit(r.status ?? 1);
