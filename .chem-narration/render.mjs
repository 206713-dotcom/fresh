// Renders one Chemistry video lesson's narration: one mp3 whose scenes last exactly as long as the player expects.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { KokoroTTS } from './deps/node_modules/kokoro-js/dist/kokoro.js';
import { AutoTokenizer, env, RawAudio, StyleTextToSpeech2Model } from './deps/node_modules/@huggingface/transformers/dist/transformers.node.mjs';

const VOICE = 'bm_george', SPEED = 1.3, TAIL = 0.22, LEAD = 0.08, BREATH = 0.1;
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

for (const id of process.argv.slice(2)) {
  const { sig, cues } = all[id];
  let rate = 24000;
  const pieces = [], d = [];
  const t0 = Date.now();
  for (const [text, minS] of cues) {
    const clips = [];
    for (const c of chunks(text)) {
      const { audio, sampling_rate } = await tts.generate(c, { voice: VOICE, speed: SPEED });
      if (!audio?.length || audio.some(x => !Number.isFinite(x))) throw Error(`Bad audio in ${id}: ${c}`);
      rate = sampling_rate; clips.push(audio);
    }
    const lead = Math.round(LEAD * rate), gap = Math.round(BREATH * rate);
    const speech = clips.reduce((a, c) => a + c.length, 0) + gap * Math.max(0, clips.length - 1);
    // no dead air: a scene ends 0.45 s after the voice (at least 1.5 s), except questions, which keep their thinking time
    const think = /\?\s*$/.test(text), spoke = lead + speech;
    const total = think ? Math.max(Math.round(minS * rate), spoke + Math.round(TAIL * rate)) : Math.max(spoke + Math.round(TAIL * rate), Math.min(Math.round(minS * rate), Math.max(spoke + Math.round(0.45 * rate), Math.round(1.5 * rate))));
    const scene = new Float32Array(total);
    let at = lead; for (const c of clips) { scene.set(c, at); at += c.length + gap; }
    pieces.push(scene); d.push(Math.round(total / rate * 10000) / 10);
  }
  const frames = pieces.reduce((a, p) => a + p.length, 0), track = new Float32Array(frames);
  let o = 0; for (const p of pieces) { track.set(p, o); o += p.length; }
  const wav = `out/${id}.wav`;
  writeFileSync(wav, Buffer.from(new RawAudio(track, rate).toWav()));
  execFileSync('./ffmpeg/ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', wav, '-map_metadata', '-1', '-ac', '1', '-ar', '16000', '-c:a', 'libmp3lame', '-b:a', '24k', `out/${id}.mp3`]);
  rmSync(wav, { force: true });
  writeFileSync(`out/${id}.json`, JSON.stringify({ sig, voice: VOICE, speed: SPEED, d }) + '\n');
  console.log(`Rendered ${id}: ${cues.length} scenes, ${Math.round(frames / rate / 60)} min of track in ${Math.round((Date.now() - t0) / 60000)} min`);
}
