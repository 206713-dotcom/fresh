const modelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const voice = 'bm_george';
const modelUrl = 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
let model;
let queue = Promise.resolve();

function loadModel() {
  model ??= import(modelUrl).then(({ KokoroTTS }) => KokoroTTS.from_pretrained(modelId, {
    dtype: 'q8',
    device: 'wasm',
    progress_callback(event) {
      if (event.status === 'progress' && event.file?.endsWith('.onnx') && Number.isFinite(event.progress)) {
        self.postMessage({ type: 'progress', percentage: Math.floor(event.progress) });
      }
    }
  })).catch(error => {
    model = undefined;
    throw error;
  });
  return model;
}

self.onmessage = ({ data: { id, text } }) => {
  queue = queue.then(async () => {
    try {
      const engine = await loadModel();
      const words = text.replace(/\b(?:GDP|CPI|PED|PES|PPC|HDI|MNCs?|NMW|MCQs?)\b/g,
        abbreviation => abbreviation.replace(/[A-Z]/g, (letter, index) => index ? ' ' + letter : letter));
      const { audio, sampling_rate: sampleRate } = await engine.generate(words, { voice, speed: 0.94 });
      if (!audio.length || !sampleRate) throw new Error('The narration model produced empty audio.');
      const samples = audio.slice();
      self.postMessage({ type: 'clip', id, samples, sampleRate }, [samples.buffer]);
    } catch (error) {
      self.postMessage({ type: 'error', id, message: String(error) });
    }
  });
};
