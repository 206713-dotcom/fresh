/* render-narration.js - Kokoro-82M (q8) CPU narration for EcBiz concept videos.
   Install once: npm.cmd i kokoro-js
   Usage: node render-narration.js [--dry-run] [path/to/one-fragment.json]

   Deterministic: a scene is re-rendered only when its voiceover_script hash changes.
   Clips:  subjects/business/assets/videos/audio/<VIDEO_ID>/<scene_number>.wav
   Index:  subjects/business/data/video_audio_index.json (existing entries preserved).
*/
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VOICE = 'af_heart';
const MODEL_ID = 'onnx-community/Kokoro-82M-ONNX';
const DTYPE = 'q8';
const SPEED = 1.0;
const SAMPLE_RATE = 24000;
const BITS = 16;
const CHANNELS = 1;
const ROOT = path.resolve(__dirname, '../../..');
const MANIFEST = path.join(ROOT, 'subjects/business/data/videos_manifest.json');
const INDEX = path.join(ROOT, 'subjects/business/data/video_audio_index.json');
const AUDIO = path.join(ROOT, 'subjects/business/assets/videos/audio');
const DRY = process.argv.includes('--dry-run');
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const arg = args[0];
const PART = args[1] || '';
const metaFile = path.join(AUDIO, '_hashes' + (PART ? '_' + PART : '') + '.json');
const INDEX_OUT = PART ? path.join(ROOT, 'subjects/business/dev', 'audio_index_' + PART + '.json') : INDEX;

/* Kokoro emits 32-bit float samples with a PCM header; browsers reject that.
   Convert to standard 16-bit PCM before writing any clip. */
function toPcm16(buf) {
  if (!buf || buf.readUInt16LE(34) !== 32) return buf || Buffer.alloc(0);
  const data = buf.slice(44), pcm = Buffer.alloc(data.length / 2);
  for (let i = 0, j = 0; i < data.length; i += 4, j += 2) {
    let v = data.readFloatLE(i); v = Math.max(-1, Math.min(1, v));
    pcm.writeInt16LE(Math.round(v * 32767), j);
  }
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22); h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28);
  h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}
function hash(text) { return crypto.createHash('sha256').update(text).digest('hex'); }
function chunks(text, maxChars) {
  const s = String(text || '').trim();
  if (!s) return [];
  /* 70 words is far below the 510-phonone Kokoro cap, so one call per scene
     is safe and roughly 3x faster than the old 190-character chunking. */
  if (s.length <= 520) return [s];
  const sentences = s.match(/[^.!?]+[.!?]*/g) || [s];
  const out = []; let buf = '';
  for (const raw of sentences) {
    const part = raw.trim(); if (!part) continue;
    if ((buf + ' ' + part).trim().length > (maxChars || 480) && buf) { out.push(buf.trim()); buf = part; }
    else buf = buf ? buf + ' ' + part : part;
  }
  if (buf) out.push(buf.trim());
  return out;
}
function measureWav(file) {
  const b = fs.readFileSync(file);
  const rate = b.readUInt32LE(24), ch = b.readUInt16LE(22), bits = b.readUInt16LE(34);
  const dataChunks = []; let p = 12;
  while (p + 8 <= b.length) {
    const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === 'data') dataChunks.push(b.slice(p + 8, p + 8 + size));
    p += 8 + size + (size % 2);
  }
  const bytes = dataChunks.reduce((n, d) => n + d.length, 0);
  return { rate, ch, bits, seconds: bytes / (rate * ch * (bits / 8)) };
}
function joinWavs(files, outFile) {
  const datas = []; let rate = SAMPLE_RATE, ch = CHANNELS, bits = BITS;
  for (const f of files) {
    const b = fs.readFileSync(f);
    rate = b.readUInt32LE(24); ch = b.readUInt16LE(22); bits = b.readUInt16LE(34);
    let p = 12;
    while (p + 8 <= b.length) {
      const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
      if (id === 'data') datas.push(b.slice(p + 8, p + 8 + size));
      p += 8 + size + (size % 2);
    }
  }
  const data = Buffer.concat(datas);
  const out = Buffer.alloc(44 + data.length);
  out.write('RIFF', 0); out.writeUInt32LE(36 + data.length, 4); out.write('WAVE', 8);
  out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20);
  out.writeUInt16LE(ch, 22); out.writeUInt32LE(rate, 24);
  out.writeUInt32LE(rate * ch * (bits / 8), 28); out.writeUInt16LE(ch * (bits / 8), 32);
  out.writeUInt16LE(bits, 34); out.write('data', 36); out.writeUInt32LE(data.length, 40);
  data.copy(out, 44);
  fs.writeFileSync(outFile, out);
}
function manifestVideos() {
  if (arg) {
    const v = JSON.parse(fs.readFileSync(arg, 'utf8'));
    if (Array.isArray(v)) return v;
    if (Array.isArray(v.videos)) return v.videos;
    return [v];
  }
  const m = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  return m.videos;
}

(async function main() {
  process.env.OMP_NUM_THREADS = '4';
  process.env.ORT_NUM_THREADS = '4';
  const videos = manifestVideos();
  let meta = {};
  if (fs.existsSync(metaFile)) { try { meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')); } catch (e) { meta = {}; } }
  let rendered = 0, skipped = 0, secondsTotal = 0;

  let tts = null;
  if (!DRY) {
    let KokoroTTS;
    try { ({ KokoroTTS } = require('kokoro-js')); }
    catch (e) { console.error('kokoro-js missing. Run: npm.cmd i kokoro-js'); process.exit(1); }
    console.log('Loading ' + MODEL_ID + ' dtype=' + DTYPE + ' voice=' + VOICE + ' on CPU...');
    tts = await KokoroTTS.from_pretrained(MODEL_ID, { dtype: DTYPE, device: 'cpu' });
    try { console.log('Available voices: af_heart, af_bella, bf_emma, bm_lewis and 24 more in kokoro-js.'); } catch (e) {}
  }

  for (const v of videos) {
    const id = v.video_id;
    if (!id || !Array.isArray(v.scenes)) continue;
    const dir = path.join(AUDIO, id);
    if (!DRY) fs.mkdirSync(dir, { recursive: true });
    for (const s of v.scenes) {
      const text = String(s.voiceover_script || '');
      if (!text.trim()) continue;
      const h = hash(text + '|' + VOICE + '|' + SPEED);
      const target = path.join(dir, s.scene_number + '.wav');
      if (meta[id + '/' + s.scene_number] === h && fs.existsSync(target)) { skipped++; continue; }
      if (DRY) {
        console.log((rendered + skipped + 1) + '. ' + id + ' scene ' + s.scene_number + ' -> ' + chunks(text).length + ' chunk(s), ' + text.trim().split(/\s+/).length + ' words');
        skipped++; continue;
      }
      const parts = chunks(text);
      const temp = [];
      for (let i = 0; i < parts.length; i++) {
        const out = await tts.generate(parts[i], { voice: VOICE, speed: SPEED });
        const wavFile = path.join(dir, s.scene_number + '_' + (i + 1) + '.wav');
        let wav = null;
        if (out && typeof out.toWav === 'function') wav = Buffer.from(out.toWav());
        else if (out && out.audio && typeof out.audio.toWav === 'function') wav = Buffer.from(out.audio.toWav());
        if (!wav) throw new Error('kokoro-js returned no WAV for ' + id + '/' + s.scene_number);
        fs.writeFileSync(wavFile, toPcm16(wav));
        temp.push(wavFile);
      }
      if (temp.length === 1) fs.copyFileSync(temp[0], target);
      else joinWavs(temp, target);
      meta[id + '/' + s.scene_number] = h;
      /* Persist after every scene so a timeout or crash never loses progress. */
      fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2));
      rendered++;
      const m = measureWav(target); secondsTotal += m.seconds;
      console.log('[' + (rendered) + '/' + (videos.reduce((n, x) => n + (x.scenes ? x.scenes.length : 0), 0)) + '] ' + id + ' scene ' + s.scene_number + ': ' + m.seconds.toFixed(1) + 's');
    }
  }
  if (DRY) {
    console.log('DRY RUN: ' + videos.length + ' video(s), ' + (rendered + skipped) + ' scene(s), no audio written.');
    return;
  }
  fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2));
  let index = {};
  if (fs.existsSync(INDEX)) { try { index = JSON.parse(fs.readFileSync(INDEX, 'utf8')); } catch (e) { index = {}; } }
  if (!index.videos) index.videos = {};
  if (!index.engine) index.engine = 'Kokoro-82M (q8, CPU)';
  if (!index.voice) index.voice = VOICE;
  if (!index.sample_rate) index.sample_rate = SAMPLE_RATE;
  if (!index.format) index.format = 'wav';
  for (const v of videos) {
    const id = v.video_id; if (!id || !Array.isArray(v.scenes)) continue;
    const clips = {};
    for (const s of v.scenes) {
      const f = path.join(AUDIO, id, s.scene_number + '.wav');
      if (!fs.existsSync(f)) continue;
      clips[String(s.scene_number)] = { file: './assets/videos/audio/' + id + '/' + s.scene_number + '.wav',
        scene_start: s.start_sec, scene_end: s.end_sec,
        words: s.word_count || String(s.voiceover_script || '').trim().split(/\s+/).length,
        duration: Number(measureWav(f).seconds.toFixed(2)) };
    }
    index.videos[id] = { title: v.video_title || v.chapter_title || id, unit: v.unit_number, clips: clips };
  }
  fs.writeFileSync(INDEX_OUT, JSON.stringify(index, null, 2));
  console.log('DONE: scenes rendered=' + rendered + ', skipped=' + skipped + ', total audio=' + secondsTotal.toFixed(1) + 's');
})().catch(e => { console.error('RENDER FAILED: ' + e.stack); process.exit(1); });
