/* Render one ~1 minute sample with every Kokoro voice.
   Chunks are synthesised separately (Kokoro phoneme limit) and joined into a
   single WAV per voice. Output: audio/_voice_samples/<voice>.wav */
const fs = require('fs'), path = require('path');
const { KokoroTTS } = require('kokoro-js');
const ROOT = path.resolve(__dirname, '../../..');
const DIR = path.join(ROOT, 'subjects/business/assets/videos/audio/_voice_samples');
const SAMPLE = [
  'Business activity combines land, labour, capital and enterprise to produce goods and services.',
  'Adding value is the selling price minus the cost of bought-in materials. You can raise it with better quality or lower costs.',
  'Opportunity cost is the next best alternative given up when a business makes a choice.'
];
const ALL_VOICES = ['af_heart','af_alloy','af_aoede','af_bella','af_jessica','af_kore','af_nicole','af_nova','af_river','af_sarah','af_sky','am_adam','am_echo','am_eric','am_fenrir','am_liam','am_michael','am_onyx','am_puck','am_santa','bf_emma','bf_isabella','bf_alice','bf_lily','bm_george','bm_lewis','bm_daniel','bm_fable'];
const VOICES = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : ALL_VOICES;

function joinWavs(buffers) {
  const datas = []; let rate = 24000, ch = 1, bits = 16;
  buffers.forEach(function (b) {
    rate = b.readUInt32LE(24); ch = b.readUInt16LE(22); bits = b.readUInt16LE(34);
    let p = 12;
    while (p + 8 <= b.length) {
      const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
      if (id === 'data') datas.push(b.slice(p + 8, p + 8 + size));
      p += 8 + size + (size % 2);
    }
  });
  const data = Buffer.concat(datas);
  const out = Buffer.alloc(44 + data.length);
  out.write('RIFF', 0); out.writeUInt32LE(36 + data.length, 4); out.write('WAVE', 8);
  out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20);
  out.writeUInt16LE(ch, 22); out.writeUInt32LE(rate, 24);
  out.writeUInt32LE(rate * ch * (bits / 8), 28); out.writeUInt16LE(ch * (bits / 8), 32);
  out.writeUInt16LE(bits, 34); out.write('data', 36); out.writeUInt32LE(data.length, 40);
  data.copy(out, 44);
  return out;
}
function toBuffer(out) {
  let b = null;
  if (out && typeof out.toWav === 'function') b = Buffer.from(out.toWav());
  else if (out && out.audio && typeof out.audio.toWav === 'function') b = Buffer.from(out.audio.toWav());
  if (!b) return null;
  /* Kokoro emits float32 samples with a 16-bit PCM header; browsers reject
     that. Convert to standard 16-bit PCM so clips play in any browser. */
  if (b.readUInt16LE(34) === 32) {
    const data = b.slice(44), pcm = Buffer.alloc(data.length / 2);
    for (let i = 0, j = 0; i < data.length; i += 4, j += 2) {
      let v = data.readFloatLE(i); v = Math.max(-1, Math.min(1, v));
      pcm.writeInt16LE(Math.round(v * 32767), j);
    }
    const h = Buffer.alloc(44);
    h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
    h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20);
    h.writeUInt16LE(1, 22); h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28);
    h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
    b = Buffer.concat([h, pcm]);
  }
  return b;
}
(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  console.log('loading model...');
  const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-ONNX', { dtype: 'q8', device: 'cpu' });
  console.log('rendering ' + VOICES.length + ' one-minute samples...');
  for (let i = 0; i < VOICES.length; i++) {
    const v = VOICES[i], parts = [];
    for (let j = 0; j < SAMPLE.length; j++) {
      const out = await tts.generate(SAMPLE[j], { voice: v, speed: 1.0 });
      const b = toBuffer(out); if (!b) throw new Error('no wav for ' + v + ' chunk ' + j);
      parts.push(b);
    }
    const wav = joinWavs(parts);
    fs.writeFileSync(path.join(DIR, v + '.wav'), wav);
    console.log('[' + (i+1) + '/' + VOICES.length + '] ' + v + ' ' + (wav.length / (24000*2)).toFixed(1) + 's');
  }
  console.log('DONE samples');
})().catch(e => { console.error('SAMPLE FAIL', e.stack); process.exit(1); });
