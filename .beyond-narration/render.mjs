// Renders Beyond film narration: one mp3 per film, and the length of each scene's speech, so the player can seek to a scene.
// Same voice as the Chemistry video lessons. Run: node render.mjs <film> [<film> ...] (names from cues.json).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { KokoroTTS } from './deps/node_modules/kokoro-js/dist/kokoro.js';
import { AutoTokenizer, env, RawAudio, StyleTextToSpeech2Model } from './deps/node_modules/@huggingface/transformers/dist/transformers.node.mjs';

const VOICE = 'bm_george', SPEED = 1.15, LEAD = 0.08, TAIL = 0.3, BREATH = 0.12;
env.allowRemoteModels = false;
env.localModelPath = fileURLToPath(new URL('./models/', import.meta.url));
const modelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const [model, tokenizer] = await Promise.all([
  StyleTextToSpeech2Model.from_pretrained(modelId, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 4, interOpNumThreads: 1 } }),
  AutoTokenizer.from_pretrained(modelId)
]);
const tts = new KokoroTTS(model, tokenizer);
const all = JSON.parse(readFileSync(new URL('./cues.json', import.meta.url), 'utf8'));
mkdirSync('out', { recursive: true });

// How the scripts' maths should be read aloud (the same list beyond/js/narration.js uses for the browser voice).
const SAY = [[/\b([fgyhu])(′′|'')/g, '$1 double prime'], [/′/g, ' prime'], [/\b([fgyhu])'(?=\(|\s|,|\.|$)/g, '$1 prime'], [/²/g, ' squared'], [/³/g, ' cubed'], [/ⁿ/g, ' to the n'], [/π/g, 'pi'], [/θ/g, 'theta'], [/∞/g, 'infinity'], [/→/g, ' tends to '], [/≈/g, ' is approximately '], [/≠/g, ' is not equal to '], [/≤/g, ' is at most '], [/≥/g, ' is at least '], [/√/g, 'root '], [/∫/g, 'the integral of '], [/Σ/g, 'the sum of '], [/Δ/g, 'delta '], [/ε/g, 'epsilon'], [/δ/g, 'delta'], [/×/g, ' times '], [/÷/g, ' divided by '], [/±/g, ' plus or minus '], [/−/g, ' minus '], [/\be\^x\b/g, 'e to the x'], [/\bdy\/dx\b/g, 'd y by d x'], [/\bdx\b/g, 'd x'], [/\bln\b/g, 'log'], [/\bsin\b/g, 'sine'], [/\bcos\b/g, 'cos'], [/\btan\b/g, 'tan'], [/\s+/g, ' ']];
const say = t => SAY.reduce((s, r) => s.replace(r[0], r[1]), String(t)).trim();

// sentences, packed into chunks short enough for the model
function chunks(text) {
  const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text], out = [];
  let cur = '';
  for (let p of parts) {
    while (p.length > 260) { const k = p.lastIndexOf(' ', 240) > 60 ? p.lastIndexOf(' ', 240) : 240; if (cur.trim()) { out.push(cur.trim()); cur = ''; } out.push(p.slice(0, k).trim()); p = p.slice(k); }
    if ((cur + p).length > 260 && cur.trim()) { out.push(cur.trim()); cur = ''; }
    cur += p;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.filter(c => /[A-Za-z0-9]/.test(c));
}

for (const name of process.argv.slice(2).flatMap(a => a.split(/\s+/)).filter(Boolean)) {
  const { sig, cues } = all[name];
  let rate = 24000;
  const pieces = [], d = [];
  const t0 = Date.now();
  for (const text of cues) {
    const clips = [];
    for (const c of chunks(say(text))) {
      const { audio, sampling_rate } = await tts.generate(c, { voice: VOICE, speed: SPEED });
      if (!audio?.length || audio.some(x => !Number.isFinite(x))) throw Error(`Bad audio in ${name}: ${c}`);
      rate = sampling_rate; clips.push(audio);
    }
    const lead = Math.round(LEAD * rate), gap = Math.round(BREATH * rate), tail = Math.round(TAIL * rate);
    const speech = clips.reduce((a, c) => a + c.length, 0) + gap * Math.max(0, clips.length - 1);
    const scene = new Float32Array(Math.max(lead + speech + tail, Math.round(0.6 * rate)));   // a scene with no words keeps a short pause
    let at = lead; for (const c of clips) { scene.set(c, at); at += c.length + gap; }
    pieces.push(scene); d.push(Math.round(scene.length / rate * 1000) / 1000);
  }
  const frames = pieces.reduce((a, p) => a + p.length, 0), track = new Float32Array(frames);
  let o = 0; for (const p of pieces) { track.set(p, o); o += p.length; }
  const wav = `out/${name}.wav`;
  writeFileSync(wav, Buffer.from(new RawAudio(track, rate).toWav()));
  execFileSync('./ffmpeg/ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', wav, '-map_metadata', '-1', '-ac', '1', '-ar', '16000', '-c:a', 'libmp3lame', '-b:a', '24k', `out/${name}.mp3`]);
  rmSync(wav, { force: true });
  writeFileSync(`out/${name}.json`, JSON.stringify({ sig, voice: VOICE, speed: SPEED, d }) + '\n');
  console.log(`Rendered ${name}: ${cues.length} scenes, ${Math.round(frames / rate)} s of audio in ${Math.round((Date.now() - t0) / 1000)} s`);
}
