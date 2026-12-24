// Records the Beyond video lessons' narration: one MP3 per lesson (beyond/audio/vl/<id>.mp3) and its timing
// (<id>.json: the script's signature, each scene's length and each sentence's start and end, so captions and drawings
// follow the voice exactly). The voice is the one in Quilio's short films: Kokoro af_heart at speed 1.0.
// Each sentence is spoken on its own, trimmed of the model's edge silence, and laid out with even pauses; the whole track
// is filtered (rumble removed), loudness-normalised in two passes (−16 LUFS, then limited to −3 dB so the MP3 never clips; phone and laptop
// speakers carry it) and encoded as 24 kHz mono 48 kb/s MP3, like the short films.
// Setup once: bash .beyond-narration/setup.sh (or point KOKORO at a folder with deps/ and models/ from it).
// Run: node .beyond-narration/vl-render.mjs <id> [<id> ...]      (THREADS=4 by default)
// The short films (beyond/films/<part>.json) are recorded the same way: film:<lecture> for one, film:all for every film
// whose recording is missing or no longer matches its script. Timing goes to beyond/audio/films/<lecture>.json, the MP3 to
// beyond/audio/films2/<lecture>.mp3 (upload it to fresh-media at that path; never commit it here).
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';
const require = createRequire(import.meta.url);
const HERE = fileURLToPath(new URL('./', import.meta.url)), ROOT = fileURLToPath(new URL('../', import.meta.url));
const KOK = process.env.KOKORO || HERE, CACHE = process.env.VL_CACHE || KOK + 'vl-cache/';
export const VOICE = 'af_heart', SPEED = 1.0, RATE = 24000;
const LEAD = 0.30, GAP = 0.34, TAIL = 0.55, TITLE_TAIL = 0.85;
const FFMPEG = [KOK + 'ffmpeg/ffmpeg', KOK + 'deps/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe', KOK + 'deps/node_modules/@ffmpeg-installer/linux-x64/ffmpeg'].find(existsSync) || 'ffmpeg';

// the scripts, read exactly as the page reads them
const BMath = require(ROOT + 'beyond/js/mathexpr.js');
const win = { BMath }; const ctx = vm.createContext(Object.assign(win, { window: win, location: { hostname: 'localhost' }, console, Math, JSON, Object, Array, String, Number, Map, Set, isFinite, Infinity, NaN, Promise }));
for (const f of ['beyond/js/vl-core.js', 'beyond/js/video-lessons.js', 'beyond/js/films.js']) vm.runInContext(readFileSync(ROOT + f, 'utf8'), ctx);
const LIB = {}; win.BVL.add = (id, v) => { LIB[id] = v; };
export function script(id) { vm.runInContext(readFileSync(ROOT + `beyond/vl/${id}.js`, 'utf8'), ctx); const v = win.BVLCore.prepare(LIB[id]); return { v, cues: win.BVLCore.cues(v), sig: win.BVLCore.sig(v) }; }
const FILMS = {}; for (const f of readdirSync(ROOT + 'beyond/films').filter(f => f.endsWith('.json'))) for (const x of JSON.parse(readFileSync(ROOT + 'beyond/films/' + f, 'utf8')).films) if (!win.BVL.has(x.lecture)) FILMS[x.lecture] = x;
export function film(id) { if (!FILMS[id]) throw Error('no film for ' + id); const v = win.Films.lesson(FILMS[id]); return { v, cues: win.BVLCore.cues(v), sig: win.BVLCore.sig(v) }; }
const stale = id => { const f = ROOT + `beyond/audio/films/${id}.json`; if (!existsSync(f)) return true; const r = JSON.parse(readFileSync(f, 'utf8')); return r.sig !== film(id).sig || r.voice !== VOICE; };
// where a recording goes: [timing JSON, MP3]
const where = (id, isFilm) => isFilm ? [ROOT + `beyond/audio/films/${id}.json`, ROOT + `beyond/audio/films2/${id}.mp3`] : [ROOT + `beyond/audio/vl/${id}.json`, ROOT + `beyond/audio/vl/${id}.mp3`];

const ids = process.argv.slice(2).flatMap(a => a === 'film:all' ? Object.keys(FILMS).filter(stale).map(x => 'film:' + x) : [a]);
if (ids.length) {
  const dep = p => pathToFileURL(KOK + 'deps/node_modules/' + p).href;
  const { KokoroTTS } = await import(dep('kokoro-js/dist/kokoro.js'));
  const { AutoTokenizer, env, RawAudio, StyleTextToSpeech2Model } = await import(dep('@huggingface/transformers/dist/transformers.node.mjs'));
  env.allowRemoteModels = false; env.localModelPath = KOK + 'models/';
  const MID = 'onnx-community/Kokoro-82M-v1.0-ONNX', TH = +(process.env.THREADS || 4);
  const [model, tok] = await Promise.all([StyleTextToSpeech2Model.from_pretrained(MID, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: TH, interOpNumThreads: 1 } }), AutoTokenizer.from_pretrained(MID)]);
  const tts = new KokoroTTS(model, tok);
  for (const d of ['vl', 'films', 'films2']) mkdirSync(ROOT + 'beyond/audio/' + d, { recursive: true }); mkdirSync(CACHE, { recursive: true });
  // one sentence → samples, kept in a cache so a small script edit re-records only what changed
  async function speak(text) {
    const key = createHash('sha1').update(`${VOICE}|${SPEED}|${text}`).digest('hex').slice(0, 20), f = CACHE + key + '.f32';
    if (existsSync(f)) { const b = readFileSync(f); return new Float32Array(b.buffer, b.byteOffset, b.length / 4); }
    const parts = text.length > 300 ? text.match(/[^,;:]+[,;:]?\s*/g).reduce((a, p) => { if (a.length && (a[a.length - 1] + p).length < 260) a[a.length - 1] += p; else a.push(p); return a; }, []) : [text];
    const clips = [];
    for (const p of parts) { const { audio } = await tts.generate(p.trim(), { voice: VOICE, speed: SPEED }); if (!audio?.length || audio.some(x => !Number.isFinite(x))) throw Error('bad audio: ' + p); clips.push(trim(audio)); }
    const n = clips.reduce((a, c) => a + c.length, 0) + Math.round(0.12 * RATE) * (clips.length - 1), out = new Float32Array(n); let o = 0;
    clips.forEach((c, i) => { out.set(c, o); o += c.length + (i < clips.length - 1 ? Math.round(0.12 * RATE) : 0); });
    writeFileSync(f, Buffer.from(out.buffer)); return out;
  }
  // cut the model's silence at each end (keep 40 ms, so no consonant is clipped)
  function trim(a) { const th = 0.006, pad = Math.round(0.04 * RATE); let i = 0, j = a.length - 1; while (i < j && Math.abs(a[i]) < th) i++; while (j > i && Math.abs(a[j]) < th) j--; return a.slice(Math.max(0, i - pad), Math.min(a.length, j + pad)); }
  for (const arg of ids) {
    const isFilm = arg.startsWith('film:'), id = arg.replace(/^film:/, ''), [json, mp3] = where(id, isFilm);
    const t0 = Date.now(), { v, cues, sig } = isFilm ? film(id) : script(id), pieces = [], d = [], s = []; let words = 0;
    for (const [k, cue] of cues.entries()) {
      const sec = [LEAD], ss = []; let at = LEAD; const clips = [];
      for (const text of cue.say) { const c = await speak(text); clips.push(c); ss.push([+at.toFixed(3), +(at + c.length / RATE).toFixed(3)]); at += c.length / RATE + GAP; words += text.split(/\s+/).length; }
      // a chapter card keeps a longer breath; a pause scene keeps its thinking time after the words
      const sayEnd = ss.length ? ss[ss.length - 1][1] : 0.3, len = Math.max(1.2, sayEnd + (cue.min ? Math.max(TAIL, cue.min) : v.scenes[k].k === 'title' ? TITLE_TAIL : TAIL));
      const buf = new Float32Array(Math.round(len * RATE)); clips.forEach((c, i) => buf.set(c, Math.round(ss[i][0] * RATE)));
      pieces.push(buf); d.push(+(buf.length / RATE).toFixed(3)); s.push(ss);
      process.stdout.write(`\r${id}: scene ${k + 1}/${cues.length}   `);
    }
    const N = pieces.reduce((a, p) => a + p.length, 0), track = new Float32Array(N); let o = 0; for (const p of pieces) { track.set(p, o); o += p.length; }
    const wav = mp3.replace(/mp3$/, 'tmp.wav');
    writeFileSync(wav, Buffer.from(new RawAudio(track, RATE).toWav()));
    // two-pass loudness normalisation: measure, then apply linearly (no pumping), then encode
    const pre = 'highpass=f=70,lowpass=f=11000';
    const meas = measure(wav, pre);
    const af = `${pre},loudnorm=I=-16:TP=-2.5:LRA=11:measured_I=${meas.input_i}:measured_TP=${meas.input_tp}:measured_LRA=${meas.input_lra}:measured_thresh=${meas.input_thresh}:offset=${meas.target_offset}:linear=true,alimiter=limit=0.7:attack=5:release=60:level=0`;
    execFileSync(FFMPEG, ['-nostdin', '-loglevel', 'error', '-y', '-i', wav, '-af', af, '-map_metadata', '-1', '-ac', '1', '-ar', String(RATE), '-c:a', 'libmp3lame', '-b:a', '48k', mp3]);
    rmSync(wav, { force: true });
    writeFileSync(json, JSON.stringify({ sig, voice: VOICE, speed: SPEED, d, s }) + '\n');
    console.log(`\r${id}: ${cues.length} scenes, ${(N / RATE / 60).toFixed(2)} min, ${words} words (${Math.round(words / (N / RATE / 60))} wpm overall), in ${Math.round((Date.now() - t0) / 1000)} s`);
  }
}
// ffmpeg's loudnorm measurement (first pass), read from its report on stderr
function measure(wav, pre) {
  const r = spawnSync(FFMPEG, ['-nostdin', '-hide_banner', '-i', wav, '-af', `${pre},loudnorm=I=-16:TP=-2.5:LRA=11:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' }), txt = String(r.stderr || '') + String(r.stdout || '');
  return JSON.parse(/\{[^{}]*"input_i"[^{}]*\}/.exec(txt)[0]);
}
