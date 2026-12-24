// Records Elements narration with Kokoro, voice am_fenrir at speed 1 (the voice the owner chose in December 2026, closest to
// the narrator of the video they sent; af_heart before).
// Each lecture becomes one MP3 of its spoken sentences only, one after another with a short gap (the pauses are made
// by the player, so the file holds no long silences), and a JSON beside it:
//   { v: 1, voice, speed, sig, b: [[start, length] for each spoken beat, 0 for a silent one] } (seconds in the MP3).
// The MP3 goes to the fresh-media repo, the JSON to subjects/elements/audio/lec/ in Fresh.
// Usage: node render.mjs <out dir> <worker k> <workers n>   (needs ./setup.sh first; skips lectures already done)
// With EL_EXTRA=x (or 1) it records instead the video sentences listed in xcues.json as <id>.x.mp3 and <id>.x.json;
// with EL_EXTRA=y, those in ycues.json (from `node vx.mjs --cues`) as <id>.y.mp3 and <id>.y.json.
// With EL_EXTRA=v, every sentence of each video, from vcues.json (`node vx.mjs --cues`), as <id>.v.flac and <id>.v.json:
// lossless, so the video's MP3 is encoded only once. This is how the videos are recorded now.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HERE = new URL('.', import.meta.url), WORK = process.env.EL_NARR || '/home/user/elnarr';
const { KokoroTTS } = await import(`${WORK}/deps/node_modules/kokoro-js/dist/kokoro.js`);
const { AutoTokenizer, env, StyleTextToSpeech2Model } = await import(`${WORK}/deps/node_modules/@huggingface/transformers/dist/transformers.node.mjs`);

const VOICE = process.env.EL_VOICE || 'am_fenrir', SPEED = +(process.env.EL_SPEED || 1), GAP = 0.3, BREATH = 0.12, RATE = 24000;
const [out, k = 0, n = 1] = [process.argv[2] || 'out', +process.argv[3] || 0, +process.argv[4] || 1];
env.allowRemoteModels = false;
env.localModelPath = `${WORK}/models/`;
const id = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const [model, tokenizer] = await Promise.all([
  StyleTextToSpeech2Model.from_pretrained(id, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 1, interOpNumThreads: 1 } }),
  AutoTokenizer.from_pretrained(id)
]);
const tts = new KokoroTTS(model, tokenizer);
const E = ['y', 'v'].includes(process.env.EL_EXTRA) ? process.env.EL_EXTRA : process.env.EL_EXTRA ? 'x' : '', X = E ? '.' + E : '', EXT = E === 'v' ? 'flac' : 'mp3';
const cues = JSON.parse(readFileSync(fileURLToPath(new URL(E ? E + 'cues.json' : 'cues.json', HERE)), 'utf8'));
mkdirSync(out, { recursive: true });

/* what the voice reads: the caption, with stray spaces before hyphens closed ("x -coordinate") */
const speakable = (t) => t.replace(/ -(?=[A-Za-z])/g, '-').replace(/\s+/g, ' ').trim();
/* sentences packed into pieces short enough for the model */
function chunks(text) {
  const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text], res = [];
  let cur = '';
  for (let p of parts) {
    while (p.length > 260) { const c = p.lastIndexOf(' ', 240) > 60 ? p.lastIndexOf(' ', 240) : 240; if (cur.trim()) { res.push(cur.trim()); cur = ''; } res.push(p.slice(0, c).trim()); p = p.slice(c); }
    if ((cur + p).length > 260 && cur.trim()) { res.push(cur.trim()); cur = ''; }
    cur += p;
  }
  if (cur.trim()) res.push(cur.trim());
  return res.filter((c) => /[A-Za-z0-9]/.test(c));
}

/* EL_ONLY=id,prefix-,...: just those lessons (an entry ending in - is a prefix), shared out between the workers */
const only = (x) => !process.env.EL_ONLY || process.env.EL_ONLY.split(',').some((e) => x === e || (e.endsWith('-') && x.startsWith(e)));
const ids = Object.keys(cues).sort().filter(only).filter((x, i) => i % n === k);
for (const lid of ids) {
  if (existsSync(`${out}/${lid}${X}.json`) && JSON.parse(readFileSync(`${out}/${lid}${X}.json`, 'utf8')).sig === cues[lid].sig) continue;
  const t0 = Date.now(), { sig, beats } = cues[lid], clips = [], b = [];
  let at = GAP;
  for (const text of beats) {
    if (!text) { b.push(0); continue; }
    const parts = [];
    for (const c of chunks(speakable(text))) {
      const { audio } = await tts.generate(c, { voice: VOICE, speed: SPEED });
      if (!audio?.length || audio.some((x) => !Number.isFinite(x))) throw Error(`Bad audio in ${lid}: ${c}`);
      parts.push(audio);
    }
    const gap = Math.round(BREATH * RATE), len = parts.reduce((a, p) => a + p.length, 0) + gap * Math.max(0, parts.length - 1);
    const clip = new Float32Array(len); let o = 0; for (const p of parts) { clip.set(p, o); o += p.length + gap; }
    clips.push(clip); b.push([+at.toFixed(3), +(len / RATE).toFixed(3)]);
    at += len / RATE + GAP;
  }
  /* one track: a gap, then each spoken beat followed by a gap */
  const g = new Float32Array(Math.round(GAP * RATE)), total = g.length + clips.reduce((a, c) => a + c.length + g.length, 0);
  const track = new Float32Array(total); let o = g.length;
  for (const c of clips) { track.set(c, o); o += c.length + g.length; }
  const pcm = Buffer.from(track.buffer, track.byteOffset, track.byteLength);
  execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', 'pipe:0',
    '-map_metadata', '-1', ...(EXT === 'flac' ? ['-ac', '1', '-c:a', 'flac', '-f', 'flac'] : ['-af', 'loudnorm=I=-18:TP=-2:LRA=7', '-ac', '1', '-ar', '16000', '-c:a', 'libmp3lame', '-b:a', '24k']), `${out}/${lid}${X}.tmp.${EXT}`], { input: pcm, maxBuffer: 1 << 30 });
  renameSync(`${out}/${lid}${X}.tmp.${EXT}`, `${out}/${lid}${X}.${EXT}`);
  writeFileSync(`${out}/${lid}${X}.json`, JSON.stringify({ v: 1, voice: VOICE, speed: SPEED, sig, b }) + '\n');
  console.log(`${lid}: ${(at / 60).toFixed(1)} min of speech in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
}
console.log(`worker ${k} done`);
