import { ort, PaddleOcrService, parseRecognitionDictionary } from './runtime/paddleocr-csp.mjs';

const asset = path => new URL(path, import.meta.url);
ort.env.wasm.wasmPaths = asset('runtime/').href;
ort.env.wasm.numThreads = 1;
ort.env.wasm.proxy = false;

async function loadModelFile(path, signal) {
  const response = await fetch(asset('models/' + path), { signal });
  if (!response.ok) throw new Error('The photo reader could not load its model. Try scanning again.');
  return response;
}

export async function createPhotoReader(signal) {
  const [detector, recognizer, dictionary] = await Promise.all([
    loadModelFile('PP-OCRv5_mobile_det.onnx', signal).then(response => response.arrayBuffer()),
    loadModelFile('en_PP-OCRv5_mobile_rec.onnx', signal).then(response => response.arrayBuffer()),
    loadModelFile('en_PP-OCRv5_mobile_rec.txt', signal).then(response => response.text())
  ]);
  signal.throwIfAborted();
  const engine = await PaddleOcrService.createInstance({
    ort,
    modelPreset: 'PP-OCRv5_mobile',
    detection: {modelBuffer: detector},
    recognition: {modelBuffer: recognizer, charactersDictionary: parseRecognitionDictionary(dictionary)}
  });
  return {
    read(canvas) {
      const { width, height, data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
      return engine.recognize({ width, height, data: new Uint8Array(data.buffer, data.byteOffset, data.byteLength) }, {
        detection: { limitType: 'max', limitSideLen: 1536, maxSideLimit: 2400 },
        ordering: { sortByReadingOrder: true }
      });
    },
    close() { return engine.destroy(); }
  };
}
