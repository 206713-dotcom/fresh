// Records the Physics Bites video narration with Kokoro, voice af_heart (the voice of Vertex Maths and Elements).
// For each topic in cues.json: one MP3 of its sentences, one after another with a short gap (the player makes the
// pauses), and audio/<id>.js giving each sentence's [start, length] in seconds, keyed by PB.video.sayKey.
// The MP3 goes to the fresh-media repo at subjects/physics-bites/audio/<id>.mp3, the .js to subjects/physics-bites/audio/.
// Usage: node render.mjs <out dir> <worker k> <workers n>   (needs .elements-narration/setup.sh first; skips topics done;
// recorded pieces are kept in <out dir>/clips, or PB_CLIPS, and reused, so only new sentences are recorded again)
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HERE = new URL('.', import.meta.url), WORK = process.env.EL_NARR || '/home/user/elnarr';
const { KokoroTTS } = await import(`${WORK}/deps/node_modules/kokoro-js/dist/kokoro.js`);
const { AutoTokenizer, env, StyleTextToSpeech2Model } = await import(`${WORK}/deps/node_modules/@huggingface/transformers/dist/transformers.node.mjs`);

// SPEED 1.0 (not faster) and a loud, full-band file (24 kHz, 32 kbps, about −14 LUFS) so it is clear on phone speakers
const VOICE = 'af_heart', SPEED = 1.0, GAP = 0.3, BREATH = 0.16, RATE = 24000;
const FILTER = 'highpass=f=70,equalizer=f=3200:t=q:w=1.2:g=3,acompressor=threshold=-22dB:ratio=3:attack=5:release=90:makeup=2,loudnorm=I=-14:TP=-1:LRA=7';
const [out, k = 0, n = 1] = [process.argv[2] || 'out', +process.argv[3] || 0, +process.argv[4] || 1];
env.allowRemoteModels = false;
env.localModelPath = `${WORK}/models/`;
const id = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const [model, tokenizer] = await Promise.all([
  StyleTextToSpeech2Model.from_pretrained(id, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 1, interOpNumThreads: 1 } }),
  AutoTokenizer.from_pretrained(id)
]);
const tts = new KokoroTTS(model, tokenizer);
const cues = JSON.parse(readFileSync(process.env.PB_CUES || fileURLToPath(new URL('cues.json', HERE)), 'utf8'));
mkdirSync(out, { recursive: true });
const CLIPS = process.env.PB_CLIPS || `${out}/clips`; mkdirSync(CLIPS, { recursive: true });

const speakable = (t) => t.replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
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

const ids = Object.keys(cues).sort().filter((_, i) => i % n === k);
for (const tid of ids) {
  if (existsSync(`${out}/${tid}.js`)) continue;
  const t0 = Date.now(), clips = [], m = {};
  let at = GAP;
  for (const [key, text] of cues[tid]) {
    const parts = [];
    for (const c of chunks(speakable(text))) {
      // each piece is kept (16-bit, before the filter) so a changed lesson only records its new sentences
      const ck = `${CLIPS}/${createHash('sha1').update(`${VOICE}|${SPEED}|${c}`).digest('hex')}.pcm`;
      if (existsSync(ck)) { const i16 = new Int16Array(new Uint8Array(readFileSync(ck)).buffer); parts.push(Float32Array.from(i16, (x) => x / 32767)); continue; }
      const { audio } = await tts.generate(c, { voice: VOICE, speed: SPEED });
      if (!audio?.length || audio.some((x) => !Number.isFinite(x))) throw Error(`Bad audio in ${tid}: ${c}`);
      writeFileSync(ck + '.tmp' + k, Buffer.from(Int16Array.from(audio, (x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767)).buffer)); renameSync(ck + '.tmp' + k, ck);
      parts.push(audio);
    }
    if (!parts.length) continue;
    const gap = Math.round(BREATH * RATE), len = parts.reduce((a, p) => a + p.length, 0) + gap * Math.max(0, parts.length - 1);
    const clip = new Float32Array(len); let o = 0; for (const p of parts) { clip.set(p, o); o += p.length + gap; }
    clips.push(clip); m[key] = [+at.toFixed(3), +(len / RATE).toFixed(3)];
    at += len / RATE + GAP;
  }
  const g = new Float32Array(Math.round(GAP * RATE)), total = g.length + clips.reduce((a, c) => a + c.length + g.length, 0);
  const track = new Float32Array(total); let o = g.length;
  for (const c of clips) { track.set(c, o); o += c.length + g.length; }
  const pcm = Buffer.from(track.buffer, track.byteOffset, track.byteLength);
  execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', 'pipe:0',
    '-map_metadata', '-1', '-af', FILTER, '-ac', '1', '-ar', String(RATE), '-c:a', 'libmp3lame', '-b:a', '32k', `${out}/${tid}.tmp.mp3`], { input: pcm, maxBuffer: 1 << 30 });
  renameSync(`${out}/${tid}.tmp.mp3`, `${out}/${tid}.mp3`);
  const h = createHash('sha1').update(readFileSync(`${out}/${tid}.mp3`)).digest('hex').slice(0, 10);
  writeFileSync(`${out}/${tid}.js`, `/* Physics Bites narration for ${tid}: Kokoro ${VOICE}. Made by tools/narration/render.mjs. */\n(window.PB_AUD = window.PB_AUD || {})[${JSON.stringify(tid)}] = ${JSON.stringify({ v: 2, voice: VOICE, h, m })};\n`);
  console.log(`${tid}: ${(at / 60).toFixed(1)} min of speech in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
}
console.log(`worker ${k} done`);
