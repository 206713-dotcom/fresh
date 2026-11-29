const { KokoroTTS } = require('kokoro-js');
(async () => {
  console.log('loading model q8 on cpu...');
  const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-ONNX', { dtype: 'q8', device: 'cpu' });
  console.log('loaded.');
  if (typeof tts.list_voices === 'function') console.log('voices:', JSON.stringify(tts.list_voices()));
  const out = await tts.generate('Added value is the selling price minus the cost of bought in materials and components.', { voice: 'af_heart', speed: 1.0 });
  console.log('generate keys:', Object.keys(out));
  console.log('has toWav:', typeof out.toWav, 'has audio:', !!out.audio);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
