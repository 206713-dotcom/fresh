// Builds the narration of the Elements videos (Vertex Maths player): each video's sentences are recorded once
// (render.mjs) and its MP3 is cut from that recording with the pauses the player needs.
//   node .elements-narration/vx.mjs <recordings dir> <out dir> [--stats | --cues]
// --cues writes vcues.json: every sentence each video says, once, to record as <id>.v.flac (EL_EXTRA=v node render.mjs).
// Each video's MP3 is cut from its own recording (voice am_fenrir since December 2026).
// A lesson in parts (its own video script) is cut as one short video per part, <id>.<n>, as a playlist.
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
const VOICE = 'am_fenrir', RATE = 24000;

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
/* a lecture file that does not load (one being written) is left out, and said so, rather than stopping every video */
for (const f of readdirSync(ROOT + 'js/lectures').sort()) try { vm.runInContext(readFileSync(ROOT + 'js/lectures/' + f, 'utf8'), ctx, { filename: f }); } catch (e) { console.error(`${f} left out: ${e.message}`); }
vm.runInContext(readFileSync(ROOT + 'js/el-deep.js', 'utf8'), ctx, { filename: 'el-deep.js' });
for (const f of readdirSync(ROOT + 'js/deep').sort()) vm.runInContext(readFileSync(ROOT + 'js/deep/' + f, 'utf8'), ctx, { filename: f });
const EL = ctx.EL, LEC = EL.lec;

const { buildVideo } = await import(pathToFileURL(ROOT + 'js/vx/build.js'));
const { compileVideo, narrationHash, minBeatDuration, trySeconds, pauseAfter, GAP } = await import(pathToFileURL(ROOT + 'js/vx/video/engine.js'));

mkdirSync(outDir, { recursive: true }); mkdirSync(ROOT + 'audio/vx', { recursive: true });
let made = 0, skipped = 0; const SRC = {};
const rows = [];
const cuesOf = (f) => { try { return JSON.parse(readFileSync(fileURLToPath(new URL(f, import.meta.url)), 'utf8')); } catch (e) { return {}; } };
const VC = CUES ? {} : cuesOf('vcues.json'), vcues = {};
/* the voice as English Literature's films have it (.lit-narration/render.mjs): low rumble off, evened to -18 LUFS,
   24 kHz at 64 kbps, and at their pace (1.05: the recording is sped up without changing its pitch) */
const VOICE_FX = 'highpass=f=70,loudnorm=I=-18:TP=-2:LRA=7', TEMPO = 1.05, EDGE = 0.06;
const AUDIO_V = 4;   // the timings and MP3 format: a video made before is made again
/* VX_SHARD=k/n cuts every n-th lesson from the k-th, so n can run at once */
const [SK, SN] = (process.env.VX_SHARD || '0/1').split('/').map(Number);
for (const [ix, id] of Object.keys(LEC.all).sort().entries()) {
  if (ix % SN !== SK) continue;
  const r = buildVideo(EL, id); if (!r) { rows.push([id, 'not composed']); continue; }
  const beats = r.video.scenes.flatMap((s) => s.beats), estT = compileVideo(r.video, null).total;
  /* every sentence the video says, once: recorded together as <id>.v.flac (EL_EXTRA=v node render.mjs) */
  const want = [...new Set(beats.map((b) => b.say).filter((w) => typeof w === 'string' && w.trim()))];
  vcues[id] = { sig: fnv(want.join('\n')), beats: want };
  if (CUES) continue;
  /* the extra recordings, each usable only when it holds exactly the sentences its cues list */
  const extra = (k, C) => { const J = `${recDir}/${id}.${k}.json`, M = `${recDir}/${id}.${k}.flac`; if (!C[id] || !existsSync(J) || !existsSync(M)) return null; const j = JSON.parse(readFileSync(J, 'utf8')); return j.sig === C[id].sig ? { M, at: new Map(C[id].beats.map((w, n) => [w, j.b[n]])) } : null; };
  const Y = extra('v', VC), ready = Y && want.every((w) => Y.at.has(w));
  if (!ready) { rows.push([id, Math.round(estT), 'no recording']); skipped++; continue; }
  /* a lesson in parts is cut as its short videos (<id>.<n>), all from the lesson's one recording */
  const lid = id;
  for (const [vid, video] of r.parts ? r.parts.map((p) => [`${id}.${p.n}`, p.video]) : [[id, r.video]]) {
  const beats = video.scenes.flatMap((s) => s.beats), estT = compileVideo(video, null).total, id = vid;
  const hash = await narrationHash(video, VOICE);
  /* timings as Vertex's narrate.py makes them: speech = audio + GAP, d = max(speech, min) + try */
  let s = 0; const tb = [], parts = [];
  beats.forEach((b, i) => {
    const c = Y.at.get(b.say), len = c ? c[1] / TEMPO : 0;
    const speech = +(len + GAP).toFixed(3), d = +(Math.max(speech, minBeatDuration(b)) + trySeconds(b) + pauseAfter(b)).toFixed(3);
    tb.push({ s: +s.toFixed(3), d, speech }); parts.push({ at: c ? c[0] / TEMPO : 0, len, d }); s += d;
  });
  const total = +s.toFixed(3);
  rows.push([id, Math.round(estT), Math.round(total)]);
  if (STATS) continue;
  const json = ROOT + `audio/vx/${id}.json`;
  if (existsSync(json) && existsSync(`${outDir}/${id}.mp3`) && (() => { const j = JSON.parse(readFileSync(json, 'utf8')); return j.hash === hash && j.a === AUDIO_V; })()) continue;
  /* the MP3: each beat's stretch of the lecture recording, then silence to the end of the beat */
  const decode = (f) => { const pcm = execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-i', f, '-af', `atempo=${TEMPO}`, '-f', 'f32le', '-ac', '1', '-ar', String(RATE), 'pipe:1'], { maxBuffer: 1 << 30 }); return new Float32Array(pcm.buffer, pcm.byteOffset, pcm.byteLength / 4); };
  const src32 = SRC.f === Y.M ? SRC.pcm : Object.assign(SRC, { f: Y.M, pcm: decode(Y.M) }).pcm;
  const out = new Float32Array(Math.ceil(total * RATE) + RATE);
  let o = 0;
  for (const p of parts) {
    /* a little of the silence either side too, as the speeding up moves each sentence's edges by a few milliseconds */
    const a = Math.round(p.at * RATE), n = Math.round(p.len * RATE), lead = Math.min(a, Math.round(o), Math.round(EDGE * RATE)), o0 = Math.round(o) - lead;
    if (n) out.set(src32.subarray(a - lead, Math.min(src32.length, a + n + Math.round(EDGE * RATE), a - lead + out.length - o0)), o0);
    o += p.d * RATE;
  }
  const track = out.subarray(0, Math.round(total * RATE));
  execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', 'pipe:0', '-map_metadata', '-1',
    '-af', VOICE_FX, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '64k', `${outDir}/${id}.tmp.mp3`], { input: Buffer.from(track.buffer, track.byteOffset, track.byteLength), maxBuffer: 1 << 30 });
  renameSync(`${outDir}/${id}.tmp.mp3`, `${outDir}/${id}.mp3`);
  writeFileSync(json, JSON.stringify({ v: 1, a: AUDIO_V, voice: VOICE, speed: +(JSON.parse(readFileSync(`${recDir}/${lid}.v.json`, 'utf8')).speed * TEMPO).toFixed(3), hash, total, beats: tb }) + '\n');
  made++;
  }
}
if (CUES) { writeFileSync(fileURLToPath(new URL('vcues.json', import.meta.url)), JSON.stringify(vcues)); const w = Object.values(vcues).reduce((a, c) => a + c.beats.join(' ').split(/\s+/).length, 0); console.log(`${Object.keys(vcues).length} videos, ${w} words to record`); }
else if (STATS) { const n = rows.filter((r) => typeof r[2] === 'number'); console.log(rows.map((r) => r.join(' ')).join('\n')); console.log('recorded videos:', n.length, 'mean real s', Math.round(n.reduce((a, r) => a + r[2], 0) / (n.length || 1)), 'mean est s', Math.round(n.reduce((a, r) => a + r[1], 0) / (n.length || 1))); }
else console.log(`${made} videos narrated, ${skipped} waiting for their lecture recording`);
