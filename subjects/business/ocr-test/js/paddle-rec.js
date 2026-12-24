// PaddleOCR PP-OCRv5 English text-line recognizer (CTC) on onnxruntime-web.
// One cropped line image -> { text, score }. Plain ES module, no build step.

const MODEL_REL = '../assets/models/en_PP-OCRv5_rec_mobile_infer.onnx';
const DICT_REL = '../assets/models/ppocrv5_en_dict.txt';
const ORT_DIR_REL = '../assets/vendor/ort/';

export const REC_MODEL_URL = new URL(MODEL_REL, import.meta.url).href;
export const REC_DICT_URL = new URL(DICT_REL, import.meta.url).href;

const ORT_WASM_PATHS = new URL(ORT_DIR_REL, import.meta.url).href;
const REC_HEIGHT = 48;
const DEFAULT_MAX_WIDTH = 1600;
const BLANK_TOKEN = '<blank>';

// Module-scope cache so several recognizers share one ORT namespace.
let cachedOrt = null;
let ortLoadPromise = null;

async function loadOrt() {
  if (cachedOrt) return cachedOrt;
  if (ortLoadPromise) return ortLoadPromise;

  ortLoadPromise = (async () => {
    const names = ['ort.min.js', 'ort.webgpu.min.js'];
    let lastErr = null;
    for (const name of names) {
      try {
        const url = new URL(ORT_DIR_REL + name, import.meta.url).href;
        const mod = await import(url);
        const ns = (mod && (mod.default || mod.ort)) || (typeof globalThis !== 'undefined' ? globalThis.ort : null);
        if (ns && ns.InferenceSession) return ns;
      } catch (err) {
        lastErr = err;
      }
    }
    const fallback = typeof globalThis !== 'undefined' ? globalThis.ort : null;
    if (fallback && fallback.InferenceSession) return fallback;
    const detail = lastErr ? ': ' + (lastErr.message || String(lastErr)) : '';
    throw new Error('onnxruntime-web not loadable from ' + ORT_WASM_PATHS + detail);
  })();

  try {
    cachedOrt = await ortLoadPromise;
    return cachedOrt;
  } catch (err) {
    ortLoadPromise = null;
    throw err;
  }
}

function configureOrt(ns, wasmPaths) {
  try {
    const env = ns && ns.env;
    if (!env) return;
    if (!env.wasm) env.wasm = {};
    // No COOP/COEP on this host -> no SharedArrayBuffer -> single thread.
    env.wasm.numThreads = 1;
    env.wasm.simd = true;
    env.wasm.wasmPaths = wasmPaths;
    env.logLevel = 'error';
  } catch (err) {
    // Non-fatal: env may be read-only in exotic builds.
  }
}

async function defaultFetchBytes(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch ' + url + ' (' + res.status + ' ' + res.statusText + ')');
  }
  return new Uint8Array(await res.arrayBuffer());
}

async function loadChars(dictUrl, fetchBytes) {
  const bytes = await fetchBytes(dictUrl);
  let text = new TextDecoder('utf-8').decode(bytes);
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const lines = text.split(/\r?\n/);
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  // Blank class is index 0, so chars[i] === dict line (i - 1).
  return [BLANK_TOKEN, ...lines];
}

function makeCanvas(width, height) {
  if (typeof OffscreenCanvas !== 'undefined') {
    try {
      return new OffscreenCanvas(width, height);
    } catch (err) {
      // fall through to DOM canvas
    }
  }
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }
  throw new Error('No 2D canvas implementation available');
}

function get2d(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2D canvas context unavailable');
  return ctx;
}

function cropSize(crop) {
  if (!crop) return null;
  const w = crop.width;
  const h = crop.height;
  if (!w || !h || w <= 0 || h <= 0) return null;
  return { w, h };
}

export async function createPaddleRecognizer(options = {}) {
  const opts = options || {};
  const injectedOrt = opts.ort || null;
  const modelUrl = opts.modelUrl || REC_MODEL_URL;
  const dictUrl = opts.dictUrl || REC_DICT_URL;
  const fetchBytes = typeof opts.fetchBytes === 'function' ? opts.fetchBytes : defaultFetchBytes;
  const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : null;

  const status = (message) => {
    if (!onStatus) return;
    try {
      onStatus(message);
    } catch (err) {
      // listener errors must not break loading
    }
  };

  status('Loading onnxruntime-web');
  const ns = injectedOrt || (await loadOrt());
  configureOrt(ns, ORT_WASM_PATHS);

  status('Loading dictionary');
  const chars = await loadChars(dictUrl, fetchBytes);

  status('Loading recognition model');
  const modelBytes = await fetchBytes(modelUrl);
  const session = await ns.InferenceSession.create(modelBytes, {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
  });

  if (!session || !session.inputNames || session.inputNames.length === 0) {
    throw new Error('Recognition model exposes no inputs');
  }
  const inputName = session.inputNames[0];
  const outputName = (session.outputNames && session.outputNames[0]) || 'output';

  let disposed = false;

  function adaptChars(classCount) {
    if (!Number.isFinite(classCount) || classCount <= 0) return;
    if (classCount > chars.length) {
      while (chars.length < classCount) chars.push(' ');
    } else if (classCount < chars.length) {
      chars.length = classCount;
    }
  }

  // Decide whether the output is (1, T, C) or (1, C, T).
  function detectLayout(dims) {
    if (!dims || dims.length < 2) return null;
    if (dims.length >= 3) {
      const a = dims[dims.length - 2];
      const b = dims[dims.length - 1];
      const n = chars.length;
      if (b === n && a !== n) return { T: a, C: b, timeMajor: true };
      if (a === n && b !== n) return { T: b, C: a, timeMajor: false };
      // PP-OCR exports (1, T, C); default to that when the dictionary cannot decide.
      return { T: a, C: b, timeMajor: true };
    }
    return { T: dims[0], C: dims[1], timeMajor: true };
  }

  // One tiny pass tells us the true class count without hardcoding it.
  async function probeClassCount() {
    const width = 32;
    const data = new Float32Array(3 * REC_HEIGHT * width);
    const input = new ns.Tensor('float32', data, [1, 3, REC_HEIGHT, width]);
    let outputs = null;
    try {
      outputs = await session.run({ [inputName]: input });
      const tensor = outputs[outputName] || outputs[Object.keys(outputs)[0]];
      if (!tensor || !tensor.dims) return 0;
      const layout = detectLayout(tensor.dims);
      return layout ? layout.C : 0;
    } finally {
      try {
        input.dispose?.();
      } catch (err) {
        // ignore
      }
      if (outputs) {
        for (const key of Object.keys(outputs)) {
          try {
            outputs[key]?.dispose?.();
          } catch (err) {
            // ignore
          }
        }
      }
    }
  }

  let classCount = 0;
  try {
    classCount = await probeClassCount();
  } catch (err) {
    classCount = 0; // fall back to lazy detection on first read()
  }
  if (classCount > 0) adaptChars(classCount);

  function buildInput(crop, maxWidth) {
    const size = cropSize(crop);
    if (!size) return null;

    const limit = Math.max(32, Math.floor(maxWidth || DEFAULT_MAX_WIDTH));
    let width = Math.round((size.w * REC_HEIGHT) / size.h);
    width = Math.ceil(width / 8) * 8;
    width = Math.max(32, Math.min(width, limit));

    const canvas = makeCanvas(width, REC_HEIGHT);
    const ctx = get2d(canvas);
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';

    let source = crop;
    if (typeof ImageData !== 'undefined' && crop instanceof ImageData) {
      const staging = makeCanvas(size.w, size.h);
      get2d(staging).putImageData(crop, 0, 0);
      source = staging;
    }
    ctx.drawImage(source, 0, 0, width, REC_HEIGHT);

    const rgba = ctx.getImageData(0, 0, width, REC_HEIGHT).data;
    const plane = width * REC_HEIGHT;
    const out = new Float32Array(3 * plane);
    for (let p = 0; p < plane; p++) {
      const i = p * 4;
      out[p] = (rgba[i] / 255 - 0.5) / 0.5;
      out[plane + p] = (rgba[i + 1] / 255 - 0.5) / 0.5;
      out[2 * plane + p] = (rgba[i + 2] / 255 - 0.5) / 0.5;
    }
    return { data: out, width };
  }

  function decode(data, layout) {
    const T = layout.T;
    const C = layout.C;
    const timeMajor = layout.timeMajor;
    if (T <= 0 || C <= 0) return { text: '', score: 0 };

    const at = timeMajor
      ? (t, c) => t * C + c
      : (t, c) => c * T + t;

    // The exported head already applies softmax; detect it and only re-softmax raw logits.
    let isProbability = true;
    let sum = 0;
    for (let c = 0; c < C; c++) {
      const v = data[at(0, c)];
      if (!(v >= -1e-4 && v <= 1 + 1e-4)) {
        isProbability = false;
        break;
      }
      sum += v;
    }
    if (isProbability && Math.abs(sum - 1) > 0.05) isProbability = false;

    let text = '';
    let scoreSum = 0;
    let kept = 0;
    let previous = -1;

    for (let t = 0; t < T; t++) {
      let best = 0;
      let bestValue = -Infinity;

      if (isProbability) {
        for (let c = 0; c < C; c++) {
          const v = data[at(t, c)];
          if (v > bestValue) {
            bestValue = v;
            best = c;
          }
        }
      } else {
        let max = -Infinity;
        for (let c = 0; c < C; c++) {
          const v = data[at(t, c)];
          if (v > max) max = v;
        }
        let denom = 0;
        for (let c = 0; c < C; c++) denom += Math.exp(data[at(t, c)] - max);
        if (!(denom > 0)) denom = 1;
        for (let c = 0; c < C; c++) {
          const v = data[at(t, c)];
          if (v > bestValue) {
            bestValue = v;
            best = c;
          }
        }
        bestValue = Math.exp(bestValue - max) / denom;
      }

      if (best !== 0 && best !== previous) {
        const ch = chars[best];
        if (ch !== undefined && ch !== null) text += ch;
        scoreSum += bestValue;
        kept += 1;
      }
      previous = best;
    }

    return { text: text.trim(), score: kept > 0 ? scoreSum / kept : 0 };
  }

  async function read(crop, readOptions = {}) {
    if (disposed || !crop) return { text: '', score: 0 };
    if (!cropSize(crop)) return { text: '', score: 0 };

    const maxWidth = (readOptions && readOptions.maxWidth) || DEFAULT_MAX_WIDTH;
    const prepared = buildInput(crop, maxWidth);
    if (!prepared) return { text: '', score: 0 };

    const input = new ns.Tensor('float32', prepared.data, [1, 3, REC_HEIGHT, prepared.width]);
    let outputs = null;
    try {
      outputs = await session.run({ [inputName]: input });
      const tensor = outputs[outputName] || outputs[Object.keys(outputs)[0]];
      if (!tensor || !tensor.dims) return { text: '', score: 0 };

      const layout = detectLayout(tensor.dims);
      if (!layout) return { text: '', score: 0 };
      adaptChars(layout.C);
      return decode(tensor.data, layout);
    } finally {
      try {
        input.dispose?.();
      } catch (err) {
        // ignore
      }
      if (outputs) {
        for (const key of Object.keys(outputs)) {
          try {
            outputs[key]?.dispose?.();
          } catch (err) {
            // ignore
          }
        }
      }
    }
  }

  async function dispose() {
    if (disposed) return;
    disposed = true;
    try {
      if (typeof session.release === 'function') {
        await session.release();
      } else if (typeof session.dispose === 'function') {
        await session.dispose();
      }
    } catch (err) {
      // ignore teardown errors
    }
  }

  return {
    read,
    dispose,
    get dictSize() {
      return chars.length;
    },
  };
}
