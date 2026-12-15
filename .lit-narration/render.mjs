// Renders one Literature video's narration: one MP3 whose scenes last exactly as long as the player expects,
// with each sentence's start time so the captions and the illustrations follow the voice.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { KokoroTTS } from './deps/node_modules/kokoro-js/dist/kokoro.js';
import { AutoTokenizer, env, RawAudio, StyleTextToSpeech2Model } from './deps/node_modules/@huggingface/transformers/dist/transformers.node.mjs';
import { voiceFor, DTYPE } from './voice.mjs';

const LEAD = 0.12, BREATH = 0.28, TAIL = 0.6;
env.allowRemoteModels = false;
env.localModelPath = fileURLToPath(new URL('./models/', import.meta.url));
const modelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const [model, tokenizer] = await Promise.all([
  StyleTextToSpeech2Model.from_pretrained(modelId, { dtype: DTYPE, device: 'cpu', session_options: { intraOpNumThreads: 4, interOpNumThreads: 1 } }),
  AutoTokenizer.from_pretrained(modelId)
]);
const tts = new KokoroTTS(model, tokenizer);
const all = JSON.parse(readFileSync(new URL('./cues.json', import.meta.url), 'utf8'));
mkdirSync('out', { recursive: true });

const SAY = [[/\bEgeus\b/g, 'Ee-jee-us'], [/\bTheseus\b/g, 'Thee-see-us'], [/\bThisbe\b/g, 'Thizbee'], [/\bShahkot\b/g, 'Shah-kot'], [/\bKulfi\b/g, 'Koolfee'],
  [/\bCMO\b/g, 'C M O'], [/\bAmmaji\b/g, 'Ahm-maji'], [/\bDesai\b/g, 'Day-sigh'], [/\bBehn\b/g, 'Bain'], [/\bSzirtes\b/g, 'Seer-tesh'], [/\bMungoshi\b/g, 'Moon-go-shee'], [/\bChingono\b/g, 'Ching-go-no'], [/\bZimunya\b/g, 'Zee-moon-ya'], [/\bKolatkar\b/g, 'Ko-lat-kar'], [/\bChattarji\b/g, 'Chat-ar-jee'], [/\bAmadiume\b/g, 'Ah-mah-dee-oo-meh'], [/\bgisfresh\.me\b/g, 'G I S fresh dot me'], [/\bGIS\b/g, 'G I S'], [/[‘’“”]/g, ''], [/·/g, ','], [/\s*[—–]\s*/g, ', '], [/\s*\/\s*/g, ', '], [/\bvs\.?\s/g, 'versus ']];
const say = s => SAY.reduce((t, [a, b]) => t.replace(a, b), s).replace(/\s+/g, ' ').trim();
// the same sentence split as the player's captions
const sentences = s => String(s).trim().split(/(?<=[.!?])\s+/).filter(Boolean);
function chunks(text) {   // a long sentence is read in pieces short enough for the model
  if (text.length <= 260) return [text];
  const out = []; let cur = '';
  for (const w of text.split(' ')) { if ((cur + ' ' + w).length > 240 && cur) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) out.push(cur);
  return out;
}

for (const id of process.argv.slice(2)) {
  const { sig, cues } = all[id], { voice: VOICE, speed: SPEED } = voiceFor(id);
  let rate = 24000;
  const pieces = [], d = [], st = [], sp = [];
  const t0 = Date.now();
  for (const [text, minS, extra = 0] of cues) {
    const lead = Math.round(LEAD * rate), gap = Math.round(BREATH * rate);
    const clips = [], starts = [];
    let at = lead;
    for (const sentence of sentences(text)) {
      starts.push(Math.round(at / rate * 1000) / 1000);
      for (const c of chunks(say(sentence))) {
        if (!/[A-Za-z0-9]/.test(c)) continue;
        const { audio, sampling_rate } = await tts.generate(c, { voice: VOICE, speed: SPEED });
        if (!audio?.length || audio.some(x => !Number.isFinite(x))) throw Error(`Bad audio in ${id}: ${c}`);
        rate = sampling_rate; clips.push([at, audio]); at += audio.length;
      }
      at += gap;
    }
    const spoke = at - gap;
    // questions keep their thinking time; everything else ends shortly after the voice
    const total = Math.max(spoke + Math.round((TAIL + extra) * rate), Math.round((minS || 0) * rate));
    const scene = new Float32Array(total);
    for (const [o, c] of clips) scene.set(c, o);
    pieces.push(scene); d.push(Math.round(total / rate * 1000) / 1000); st.push(starts); sp.push(Math.round(spoke / rate * 1000) / 1000);
  }
  const frames = pieces.reduce((a, p) => a + p.length, 0), track = new Float32Array(frames);
  let o = 0; for (const p of pieces) { track.set(p, o); o += p.length; }
  const wav = `out/${id}.wav`;
  writeFileSync(wav, Buffer.from(new RawAudio(track, rate).toWav()));
  execFileSync('./ffmpeg/ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', wav, '-map_metadata', '-1', '-af', 'highpass=f=70,loudnorm=I=-18:TP=-2:LRA=7', '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '64k', `out/${id}.mp3`]);
  rmSync(wav, { force: true });
  writeFileSync(`out/${id}.json`, JSON.stringify({ sig, voice: VOICE, speed: SPEED, d, st, sp }) + '\n');
  console.log(`Rendered ${id}: ${cues.length} scenes, ${Math.round(frames / rate)} s of track in ${Math.round((Date.now() - t0) / 1000)} s`);
}
