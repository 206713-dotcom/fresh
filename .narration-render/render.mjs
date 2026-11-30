import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { KokoroTTS } from './deps/node_modules/kokoro-js/dist/kokoro.js';
import { AutoTokenizer, env, RawAudio, StyleTextToSpeech2Model } from './deps/node_modules/@huggingface/transformers/dist/transformers.node.mjs';

env.allowRemoteModels = false;
env.localModelPath = fileURLToPath(new URL('./models/', import.meta.url));
const modelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const [model, tokenizer] = await Promise.all([
  StyleTextToSpeech2Model.from_pretrained(modelId, { dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 2, interOpNumThreads: 1 } }),
  AutoTokenizer.from_pretrained(modelId)
]);
const tts = new KokoroTTS(model, tokenizer);

const [shard = '0', shards = '1', sample] = process.argv.slice(2);
const lessons = Object.entries(JSON.parse(readFileSync('scripts.json', 'utf8')));
const picked = lessons.filter(([id], i) => sample ? id === sample : i % Number(shards) === Number(shard));
mkdirSync('audio', { recursive: true });

for (const [id, cues] of picked) {
  const signature = createHash('sha256').update(JSON.stringify(cues)).digest('hex');
  const destination = 'audio/' + id;
  if (existsSync(destination + '.json') && existsSync(destination + '.mp3') &&
    JSON.parse(readFileSync(destination + '.json', 'utf8')).signature === signature) continue;

  let sampleRate = 0, frames = 0;
  const clips = [], times = [0];
  for (const cue of cues) {
    const words = cue.replace(/\b(?:GDP|CPI|PED|PES|PPC|HDI|MNCs?|NMW|MCQs?)\b/g,
      abbreviation => abbreviation.replace(/[A-Z]/g, (letter, index) => index ? ' ' + letter : letter));
    const { audio, sampling_rate: rate } = await tts.generate(words, { voice: 'af_heart', speed: 0.94 });
    if (!audio?.length || !rate || (sampleRate && rate !== sampleRate)) throw Error('Bad narration format for ' + id);
    if (!audio.some(value => Math.abs(value) > .001) || audio.some(value => !Number.isFinite(value))) {
      throw Error('Invalid or silent audio for ' + id + ': ' + words);
    }
    sampleRate = rate;
    frames += audio.length;
    clips.push(audio);
    times.push(Math.round(frames / rate * 1000));
  }

  const track = new Float32Array(frames);
  let offset = 0;
  for (const clip of clips) {
    track.set(clip, offset);
    offset += clip.length;
  }
  try {
    writeFileSync(destination + '.wav', Buffer.from(new RawAudio(track, sampleRate).toWav()));
    execFileSync('./ffmpeg/ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', destination + '.wav',
      '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '48k', destination + '.tmp.mp3']);
    renameSync(destination + '.tmp.mp3', destination + '.mp3');
    writeFileSync(destination + '.json', JSON.stringify({ signature, times }) + '\n');
    console.log('Rendered', id, cues.length, 'cues', Math.round(times.at(-1) / 1000), 'seconds');
  } finally {
    rmSync(destination + '.wav', { force: true });
  }
}
