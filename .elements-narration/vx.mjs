// Builds the narration of the Elements videos (Vertex Maths player) from the lecture recordings: a video beat is a
// sentence of its lecture or a new one about another question (recorded by `EL_EXTRA=1 node render.mjs`), so its MP3
// is cut from the lecture's MP3 and the extra one (render.mjs) with the pauses the player needs.
//   node .elements-narration/vx.mjs <lecture recordings dir> <out dir> [--stats | --cues]
// --cues writes xcues.json: for each lecture, the video sentences its lecture does not have, to be recorded.
// Writes <out>/<id>.mp3 (to the media repo, subjects/elements/audio/vx/) and subjects/elements/audio/vx/<id>.json
// ({v, voice, speed, hash, total, beats: [{s, d, speech}]}, the Vertex narration format) for every lecture whose
// recording is complete and current. Without recordings, --stats prints each video's estimated length.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, renameSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('../subjects/elements/', import.meta.url));
const [recDir = '/home/user/elnarr/out', outDir = '/home/user/elnarr/vx'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const STATS = process.argv.includes('--stats'), CUES = process.argv.includes('--cues');
const fnv = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16) + '-' + s.length; };
const VOICE = 'af_heart', RATE = 24000;

/* the lectures, built as the browser builds them */
const noop = () => {};
const el = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop }, setAttribute: noop, appendChild: noop, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [] });
const ctx = { console, Math, JSON, Date, setTimeout, clearTimeout, setInterval: noop, clearInterval: noop, performance: { now: () => 0 },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop }, sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  document: { createElement: el, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} }, head: { appendChild: noop }, body: el() },
  matchMedia: () => ({ matches: false, addEventListener: noop }), addEventListener: noop, requestAnimationFrame: noop, location: { hash: '' }, navigator: {} };
ctx.window = ctx; ctx.katex = { renderToString: (s) => s };
vm.createContext(ctx);
for (const f of ['el-core.js', 'el-store.js', 'el-curriculum.js', 'el-practice.js', 'el-q.js', 'el-lecture.js', 'el-lectkit.js']) vm.runInContext(readFileSync(ROOT + 'js/' + f, 'utf8'), ctx, { filename: f });
for (const f of readdirSync(ROOT + 'js/lectures').sort()) vm.runInContext(readFileSync(ROOT + 'js/lectures/' + f, 'utf8'), ctx, { filename: f });
const EL = ctx.EL, LEC = EL.lec;

const { buildVideo } = await import(pathToFileURL(ROOT + 'js/vx/build.js'));
const { compileVideo, narrationHash, minBeatDuration, trySeconds, GAP } = await import(pathToFileURL(ROOT + 'js/vx/video/engine.js'));

mkdirSync(outDir, { recursive: true }); mkdirSync(ROOT + 'audio/vx', { recursive: true });
let made = 0, skipped = 0;
const rows = [], xcues = {};
for (const id of Object.keys(LEC.all).sort()) {
  const r = buildVideo(EL, id); if (!r) { rows.push([id, 'not composed']); continue; }
  const { video, src } = r, beats = video.scenes.flatMap((s) => s.beats);
  const estT = compileVideo(video, null).total;
  const recJ = `${recDir}/${id}.json`, recM = `${recDir}/${id}.mp3`;
  const rec = existsSync(recJ) && existsSync(recM) ? JSON.parse(readFileSync(recJ, 'utf8')) : null;
  /* each sentence's clip: the lecture beat it comes from, the same words elsewhere in the lecture, or the extra recording */
  const lecText = new Map();
  LEC.beats(LEC.all[id]).forEach((b, g) => { const s = typeof b === 'string' ? b : b && typeof b.say === 'string' ? b.say : Array.isArray(b) ? b[0] : null; if (s && !lecText.has(s)) lecText.set(s, g); });
  const want = [...new Set(beats.map((b, i) => (src[i] == null && !lecText.has(b.say) ? b.say : null)).filter(Boolean))];
  const xsig = fnv(want.join('\n'));
  if (want.length) xcues[id] = { sig: xsig, beats: want };
  if (CUES) continue;
  const sig = LEC.sig(LEC.beats(LEC.all[id]));
  const xJ = `${recDir}/${id}.x.json`, xM = `${recDir}/${id}.x.mp3`;
  const xrec = want.length && existsSync(xJ) && existsSync(xM) ? JSON.parse(readFileSync(xJ, 'utf8')) : null;
  if (!rec || rec.sig !== sig || (want.length && (!xrec || xrec.sig !== xsig))) { rows.push([id, Math.round(estT), 'no recording']); skipped++; continue; }
  const xAt = new Map(want.map((w, k) => [w, xrec.b[k]]));
  const hash = await narrationHash(video, VOICE);
  /* timings as Vertex's narrate.py makes them: speech = audio + GAP, d = max(speech, min) + try */
  let s = 0; const tb = [], parts = [];
  beats.forEach((b, i) => {
    const g = src[i] != null ? src[i] : lecText.get(b.say), x = g == null ? 1 : 0;
    const c = x ? xAt.get(b.say) : rec.b[g]; const len = c ? c[1] : 0;
    const speech = +(len + GAP).toFixed(3), d = +(Math.max(speech, minBeatDuration(b)) + trySeconds(b)).toFixed(3);
    tb.push({ s: +s.toFixed(3), d, speech }); parts.push({ x, at: c ? c[0] : 0, len, d }); s += d;
  });
  const total = +s.toFixed(3);
  rows.push([id, Math.round(estT), Math.round(total)]);
  if (STATS) continue;
  const json = ROOT + `audio/vx/${id}.json`;
  if (existsSync(json) && existsSync(`${outDir}/${id}.mp3`) && JSON.parse(readFileSync(json, 'utf8')).hash === hash) continue;
  /* the MP3: each beat's stretch of the lecture recording, then silence to the end of the beat */
  const decode = (f) => { const pcm = execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(RATE), 'pipe:1'], { maxBuffer: 1 << 30 }); return new Float32Array(pcm.buffer, pcm.byteOffset, pcm.byteLength / 4); };
  const pcms = [decode(recM), want.length ? decode(xM) : null];
  const out = new Float32Array(Math.ceil(total * RATE) + RATE);
  let o = 0;
  for (const p of parts) {
    const a = Math.round(p.at * RATE), n = Math.round(p.len * RATE);
    const src32 = pcms[p.x];
    if (n) out.set(src32.subarray(a, Math.min(src32.length, a + n)), Math.round(o));
    o += p.d * RATE;
  }
  const track = out.subarray(0, Math.round(total * RATE));
  execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', 'pipe:0', '-map_metadata', '-1',
    '-ac', '1', '-ar', '16000', '-c:a', 'libmp3lame', '-abr', '1', '-b:a', '24k', `${outDir}/${id}.tmp.mp3`], { input: Buffer.from(track.buffer, track.byteOffset, track.byteLength), maxBuffer: 1 << 30 });
  renameSync(`${outDir}/${id}.tmp.mp3`, `${outDir}/${id}.mp3`);
  writeFileSync(json, JSON.stringify({ v: 1, voice: VOICE, speed: rec.speed, hash, total, beats: tb }) + '\n');
  made++;
}
if (CUES) { writeFileSync(fileURLToPath(new URL('xcues.json', import.meta.url)), JSON.stringify(xcues)); const w = Object.values(xcues).reduce((a, c) => a + c.beats.join(' ').split(/\s+/).length, 0); console.log(`${Object.keys(xcues).length} lectures, ${w} words to record`); }
else if (STATS) { const n = rows.filter((r) => typeof r[2] === 'number'); console.log(rows.map((r) => r.join(' ')).join('\n')); console.log('recorded videos:', n.length, 'mean real s', Math.round(n.reduce((a, r) => a + r[2], 0) / (n.length || 1)), 'mean est s', Math.round(n.reduce((a, r) => a + r[1], 0) / (n.length || 1))); }
else console.log(`${made} videos narrated, ${skipped} waiting for their lecture recording`);
