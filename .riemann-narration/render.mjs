// Records the Riemann film's narration (riemann/js/rh-film.js) with Kokoro, voice af_heart (as the other Fresh films):
// one MP3 for the whole film, each caption spoken as one line, and riemann/audio/film.json with each chapter's length
// and each caption's start, so the captions and the drawings follow the voice. The spoken words are in say.js.
// Setup once: bash .riemann-narration/setup.sh (KOKORO=<folder>, default /home/user/rhnarr).
// Run from the repo root: node .riemann-narration/render.mjs   → riemann/audio/film.json here, film.mp3 in $KOKORO/out/
// The MP3 goes to the media repo (Junyi-chai/fresh-media) at riemann/audio/film.mp3, never into Fresh.
// With --intro it records the story film (riemann/js/rh-intro.js, say-intro.js) instead: intro.json here, intro.mp3 there.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ROOT = fileURLToPath(new URL('../', import.meta.url));
const KOK = (process.env.KOKORO || '/home/user/rhnarr').replace(/\/?$/, '/'), CACHE = KOK + 'cache/', OUT = KOK + 'out/';
const INTRO = process.argv.includes('--intro');
const F = INTRO ? { js: 'rh-intro.js', api: 'RHIntro', say: './say-intro.js', name: 'intro' } : { js: 'rh-film.js', api: 'RHFilm', say: './say.js', name: 'film' };
const VOICE = 'af_heart', SPEED = INTRO ? 0.94 : 1.0, RATE = 24000;   // the story is told a little slower, with longer pauses
const LEAD = 0.6, GAP = INTRO ? 0.85 : 0.55, MIN = 2.6, TAIL = INTRO ? 1.4 : 0.9;   // first line at 0.6 s, as without sound; each caption at least 2.6 s

// the film's captions, read as the page reads them
globalThis.window = globalThis; globalThis.self = globalThis; globalThis.document = { currentScript: { src: 'x' } };
require(ROOT + 'riemann/js/rh-math.js'); require(ROOT + 'riemann/js/' + F.js);
const SCENES = window[F.api].scenes, SAY = require(F.say), sig = window[F.api].sig();
if (SAY.length !== SCENES.length) throw Error(F.say + ' has ' + SAY.length + ' chapters, the film ' + SCENES.length);
// names the voice would get wrong
const STORY = INTRO ? [[/Göttingen/g, 'Gurtingen'], [/Breselenz/g, 'Brayzelents'], [/Lüneburg/g, 'Lewneburg'], [/Schmalfuss/g, 'Shmahlfoos'],
  [/Legendre/g, 'Luhzhondruh'], [/Jacobi/g, 'Yakobee'], [/Dirichlet/g, 'Deereeklay'], [/Steiner/g, 'Shtyner'], [/Eisenstein/g, 'Eyezenshtine'],
  [/Selasca/g, 'Selaska'], [/Maggiore/g, 'Majoray'], [/Biganzolo/g, 'Beegantsolo'], [/Siegel/g, 'Zeegel'], [/Elise Koch/g, 'Eleeza Kokh'],
  [/Johanneum/g, 'Yohannayum'], [/\bGeorg\b/g, 'Gay org'], [/Friedrich/g, 'Freedrikh'], [/Bernhard/g, 'Bairnhart'], [/Ludwig/g, 'Loodvig']] : [];
const NAMES = [...STORY, [/\bEuler/g, 'Oiler'], [/\bRiemann/g, 'Reeman'], [/\bGauss/g, 'Gowss'], [/…/g, ','], [/[“”]/g, ''], [/’/g, "'"], [/\s+/g, ' ']];
const lines = SCENES.map((sc, i) => {
  if (SAY[i].length !== sc.caps.length) throw Error(`chapter ${i + 1}: ${sc.caps.length} captions, ${SAY[i].length} spoken lines`);
  return sc.caps.map((c, j) => {
    const s = SAY[i][j] ?? c;
    if (/[ζσπ½⅓¼⅑ˢᵏ⁻√ψγβξ≈−|^²]/.test(s)) throw Error(`chapter ${i + 1}, caption ${j + 1} needs a spoken line: ${c}`);
    return NAMES.reduce((a, r) => a.replace(r[0], r[1]), s).replace(/^[,\s]+|[,\s]+$/g, '').trim();
  });
});
delete globalThis.window; delete globalThis.self; delete globalThis.document;   // so the voice's modules know they are in Node
if (process.argv.includes('--check')) { lines.forEach((l, i) => l.forEach(s => console.log(i + 1, s))); process.exit(0); }

const dep = p => pathToFileURL(KOK + 'deps/node_modules/' + p).href;
const { KokoroTTS } = await import(dep('kokoro-js/dist/kokoro.js'));
const { AutoTokenizer, env, RawAudio, StyleTextToSpeech2Model } = await import(dep('@huggingface/transformers/dist/transformers.node.mjs'));
env.allowRemoteModels = false; env.localModelPath = KOK + 'models/';
const MID = 'onnx-community/Kokoro-82M-v1.0-ONNX', TH = +(process.env.THREADS || 4);
const [model, tok] = await Promise.all([StyleTextToSpeech2Model.from_pretrained(MID, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: TH, interOpNumThreads: 1 } }), AutoTokenizer.from_pretrained(MID)]);
const tts = new KokoroTTS(model, tok);
mkdirSync(CACHE, { recursive: true }); mkdirSync(OUT, { recursive: true });
const FFMPEG = [KOK + 'ffmpeg/ffmpeg'].find(existsSync) || 'ffmpeg';

// one line → samples (cached, so changing one caption re-records only that line)
async function speak(text) {
  const f = CACHE + createHash('sha1').update(`${VOICE}|${SPEED}|${text}`).digest('hex').slice(0, 20) + '.f32';
  if (existsSync(f)) { const b = readFileSync(f); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); }
  const { audio } = await tts.generate(text, { voice: VOICE, speed: SPEED });
  if (!audio?.length || audio.some(x => !Number.isFinite(x))) throw Error('bad audio: ' + text);
  const a = trim(audio); writeFileSync(f, Buffer.from(a.buffer, a.byteOffset, a.byteLength)); return a;
}
// cut the model's silence at each end, keeping 40 ms so no consonant is clipped
function trim(a) { const th = 0.006, pad = Math.round(0.04 * RATE); let i = 0, j = a.length - 1; while (i < j && Math.abs(a[i]) < th) i++; while (j > i && Math.abs(a[j]) < th) j--; return a.slice(Math.max(0, i - pad), Math.min(a.length, j + pad)); }

const t0 = Date.now(), pieces = [], d = [], c = []; let words = 0;
for (const [i, ls] of lines.entries()) {
  const starts = [], clips = []; let at = LEAD;
  for (const text of ls) {
    const a = await speak(text); clips.push(a); starts.push(+at.toFixed(3));
    at += Math.max(MIN, a.length / RATE + GAP); words += text.split(/\s+/).length;
  }
  const len = at - GAP + TAIL + (SCENES[i].hold || 0), buf = new Float32Array(Math.round(len * RATE));
  clips.forEach((a, j) => buf.set(a, Math.round(starts[j] * RATE)));
  pieces.push(buf); d.push(+(buf.length / RATE).toFixed(3)); c.push(starts);
  process.stdout.write(`\rchapter ${i + 1}/${lines.length}   `);
}
const N = pieces.reduce((a, p) => a + p.length, 0), track = new Float32Array(N); let o = 0; for (const p of pieces) { track.set(p, o); o += p.length; }
const wav = OUT + F.name + '.tmp.wav', mp3 = OUT + F.name + '.mp3';
writeFileSync(wav, Buffer.from(new RawAudio(track, RATE).toWav()));
// two-pass loudness normalisation (−16 LUFS, limited so it never clips), then 24 kHz mono 48 kb/s MP3
const pre = 'highpass=f=70,lowpass=f=11000';
const r = spawnSync(FFMPEG, ['-nostdin', '-hide_banner', '-i', wav, '-af', `${pre},loudnorm=I=-16:TP=-2.5:LRA=11:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' });
const m = JSON.parse(/\{[^{}]*"input_i"[^{}]*\}/.exec(String(r.stderr) + String(r.stdout))[0]);
const af = `${pre},loudnorm=I=-16:TP=-2.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,alimiter=limit=0.7:attack=5:release=60:level=0`;
execFileSync(FFMPEG, ['-nostdin', '-loglevel', 'error', '-y', '-i', wav, '-af', af, '-map_metadata', '-1', '-ac', '1', '-ar', String(RATE), '-c:a', 'libmp3lame', '-b:a', '48k', mp3]);
rmSync(wav, { force: true });
mkdirSync(ROOT + 'riemann/audio', { recursive: true });
writeFileSync(ROOT + 'riemann/audio/' + F.name + '.json', JSON.stringify({ v: 1, voice: VOICE, speed: SPEED, sig, d, c }) + '\n');
console.log(`\r${lines.length} chapters, ${(N / RATE / 60).toFixed(2)} min, ${words} words, in ${Math.round((Date.now() - t0) / 1000)} s → ${mp3}`);
