// TrOCR line reader for the browser.
//
// Reads ONE cropped text-line image and returns its transcription, using the
// vendored @huggingface/transformers build and a local quantized TrOCR model.
// Everything is client-side: no CDN, no build step, no bare specifiers.
//
// Public API:
//   loadTransformers({ wasmPaths, ort, onStatus })  -> transformers namespace
//   createTrOcrReader({ onStatus, modelId, maxNewTokens, ort })
//       -> { read(crop, { maxNewTokens }) -> { text, score }, dispose(), modelId }
//   warmup() -> boolean
//   TROCR_MODEL_ID -> 'trocr'
//
// `ort` is optional: pass the vendored onnxruntime-web namespace to pin the
// whole page to one ORT version. Without it transformers.js uses its own copy.
// All asset paths are resolved relative to this module via import.meta.url.

const MODELS_URL = new URL('../assets/models/', import.meta.url);

const VENDOR_TRANSFORMERS = '../assets/vendor/transformers/';
const VENDOR_ORT = '../assets/vendor/ort/';

// Dist entry points, in probe order (minified build first).
const TRANSFORMER_ENTRIES = [
  'transformers.min.js',
  'transformers.js',
  'transformers.web.js',
];

// assets/vendor/ort/ is the only directory that ships the .wasm binaries.
const WASM_DIRS = [VENDOR_ORT];

// onnxruntime-web ships several builds of the same runtime. Each needs its
// factory (.mjs) and binary (.wasm) to be a matching pair, so we probe pairs
// and hand transformers.js an explicit { mjs, wasm } mapping. A plain string
// wasmPaths would force the asyncify build, which is not always shipped.
// Most-likely-present build first so a normal page load issues no 404s.
const WASM_VARIANTS = [
  { mjs: 'ort-wasm-simd-threaded.jsep.mjs', wasm: 'ort-wasm-simd-threaded.jsep.wasm' },
  { mjs: 'ort-wasm-simd-threaded.mjs', wasm: 'ort-wasm-simd-threaded.wasm' },
  {
    mjs: 'ort-wasm-simd-threaded.asyncify.mjs',
    wasm: 'ort-wasm-simd-threaded.asyncify.wasm',
  },
];

export const TROCR_MODEL_ID = 'trocr';
const DEFAULT_MODEL_ID = TROCR_MODEL_ID;
const DEFAULT_MAX_NEW_TOKENS = 64;

// Module-level state. No work happens at import time.
let transformersPromise = null;
let envConfigured = false;
let wasmProbeResult = null; // { dir: object | null } once probed
let resolvedWasmPaths = null; // what was actually handed to onnxruntime-web
let ortInjected = false; // true once an external ort namespace was installed
let pipelineCache = null; // { modelId, promise }

function errText(err) {
  if (!err) return 'unknown error';
  if (typeof err === 'string') return err;
  return err.message ? String(err.message) : String(err);
}

// ---------------------------------------------------------------------------
// Environment / runtime configuration
// ---------------------------------------------------------------------------

// transformers.js 4.3.2 probes for tokenizer/processor files with a helper
// that only accepts NON-http paths as "local". With an absolute http
// localModelPath and allowRemoteModels=false it concludes the files are
// missing, so pipeline() silently builds without a processor or tokenizer and
// image-to-text then dies on "this.processor is not a function".
// Handing it a path relative to the page (same directory tree) takes the
// local branch and loads everything correctly.
function modelsPath() {
  const absolute = MODELS_URL.href;
  try {
    const pageBase = new URL('./', document.baseURI);
    if (MODELS_URL.origin === pageBase.origin && MODELS_URL.pathname.startsWith(pageBase.pathname)) {
      const rel = MODELS_URL.pathname.slice(pageBase.pathname.length);
      if (rel) return rel;
    }
  } catch (e) {
    /* no document (worker/node) - fall back to the absolute URL */
  }
  return absolute;
}

function configureEnv(api, wasmPaths) {
  if (envConfigured) return;
  const env = api && api.env;
  if (!env) return;

  env.allowRemoteModels = false;
  env.allowLocalModels = true;
  env.localModelPath = modelsPath(); // document-relative when possible
  env.useBrowserCache = true; // Cache API: repeat visits reuse the 64 MB

  const onnx = env.backends && env.backends.onnx;
  const wasm = onnx && onnx.wasm;
  if (wasm) {
    // No COOP/COEP on this host, so SharedArrayBuffer is unavailable.
    wasm.numThreads = 1;
    wasm.proxy = false;
    if (wasmPaths) wasm.wasmPaths = wasmPaths;
  }

  envConfigured = true;
}

// Try a HEAD (then a cheap GET) to see whether a file really exists.
async function urlExists(url) {
  try {
    const head = await fetch(url, { method: 'HEAD' });
    if (head && head.ok) return true;
  } catch (e) {
    /* HEAD unsupported or blocked; fall through to GET */
  }
  try {
    const controller = new AbortController();
    const res = await fetch(url, { signal: controller.signal, cache: 'force-cache' });
    const ok = !!(res && res.ok);
    controller.abort(); // we only needed the status line
    return ok;
  } catch (e) {
    return false;
  }
}

// Pick the first runtime variant that actually serves both its factory and
// binary. A plain string wasmPaths would force the asyncify build, so we hand
// transformers.js an explicit { mjs, wasm } pair instead.
async function resolveWasmPaths(explicit) {
  if (explicit) {
    resolvedWasmPaths = explicit;
    return explicit;
  }
  if (wasmProbeResult) return wasmProbeResult.dir;

  let found = null;
  search: for (const dir of WASM_DIRS) {
    for (const variant of WASM_VARIANTS) {
      const mjsUrl = new URL(dir + variant.mjs, import.meta.url).href;
      const wasmUrl = new URL(dir + variant.wasm, import.meta.url).href;
      if ((await urlExists(mjsUrl)) && (await urlExists(wasmUrl))) {
        found = { mjs: mjsUrl, wasm: wasmUrl };
        break search;
      }
    }
  }
  wasmProbeResult = { dir: found };
  resolvedWasmPaths = found;
  return found;
}

// Point an externally supplied onnxruntime-web at the vendored runtime files.
function applyOrt(api, ort) {
  if (!ort || !api || !api.env) return;
  const runtime = ort.env ? ort : ort.default && ort.default.env ? ort.default : ort;
  // env.backends.onnx mirrors ORT's env object, not the module namespace.
  const ortEnv = runtime.env && runtime.env.wasm ? runtime.env : runtime;
  if (ortInjected && api.env.backends.onnx === ortEnv) return;
  try {
    const wasm = ortEnv.wasm;
    if (wasm) {
      wasm.numThreads = 1; // no COOP/COEP -> no SharedArrayBuffer
      wasm.proxy = false;
      if (resolvedWasmPaths) wasm.wasmPaths = resolvedWasmPaths;
    }
    api.env.backends.onnx = ortEnv;
    ortInjected = true;
  } catch (e) {
    /* keep the runtime bundled with transformers */
  }
}

async function importTransformers(onStatus) {
  const tried = [];
  for (const entry of TRANSFORMER_ENTRIES) {
    const url = new URL(VENDOR_TRANSFORMERS + entry, import.meta.url).href;
    try {
      if (onStatus) onStatus('loading ' + entry);
      const mod = await import(/* no bundler in play */ url);
      const api = mod && mod.default ? mod.default : mod;
      if (api && typeof api.pipeline === 'function') return api;
      tried.push(entry + ': loaded but exposes no pipeline()');
    } catch (err) {
      tried.push(entry + ': ' + errText(err));
    }
  }
  throw new Error(
    'No usable transformers.js build found in ' +
      new URL(VENDOR_TRANSFORMERS, import.meta.url).href +
      '. Tried ' +
      TRANSFORMER_ENTRIES.join(', ') +
      '. Details: ' +
      tried.join(' | ')
  );
}

export async function loadTransformers({ wasmPaths, ort, onStatus } = {}) {
  if (transformersPromise) {
    const cached = await transformersPromise;
    applyOrt(cached, ort); // allow a late injection on the cached instance
    return cached;
  }

  transformersPromise = (async () => {
    const api = await importTransformers(onStatus);
    const dir = await resolveWasmPaths(wasmPaths);
    if (onStatus) onStatus('wasm runtime: ' + (dir && dir.wasm ? dir.wasm : 'default'));
    configureEnv(api, dir || undefined);
    applyOrt(api, ort); // before any pipeline is constructed
    return api;
  })();

  try {
    return await transformersPromise;
  } catch (err) {
    transformersPromise = null; // allow a retry after a transient failure
    throw err;
  }
}

// ---------------------------------------------------------------------------
// Pipeline construction (dtype option name has changed across versions)
// ---------------------------------------------------------------------------

const PIPELINE_ATTEMPTS = [
  {
    label: 'dtype {encoder_model,decoder_model_merged}=quantized',
    options: {
      dtype: { encoder_model: 'quantized', decoder_model_merged: 'quantized' },
      device: 'wasm',
    },
  },
  { label: "dtype='quantized'", options: { dtype: 'quantized', device: 'wasm' } },
  { label: 'quantized=true', options: { quantized: true, device: 'wasm' } },
  // Last resort: some builds reject the device name, not the dtype.
  { label: 'quantized=true (default device)', options: { quantized: true } },
];

// The file-list heuristic in 4.3.2 can still skip the processor/tokenizer in
// unusual hosting setups. Attach them by hand so the reader never dies with
// "this.processor is not a function".
async function ensureComponents(api, pipe, modelId) {
  if (pipe.processor && pipe.tokenizer) return pipe;
  try {
    if (!pipe.processor && api.AutoProcessor) {
      pipe.processor = await api.AutoProcessor.from_pretrained(modelId, {});
    }
  } catch (e) {
    /* leave it; read() will surface the real problem */
  }
  try {
    if (!pipe.tokenizer && api.AutoTokenizer) {
      pipe.tokenizer = await api.AutoTokenizer.from_pretrained(modelId, {});
    }
  } catch (e) {
    /* leave it */
  }
  return pipe;
}

async function buildPipeline(api, modelId, onStatus) {
  const failures = [];

  for (const attempt of PIPELINE_ATTEMPTS) {
    try {
      if (onStatus) onStatus('creating pipeline (' + attempt.label + ')');
      const pipe = await api.pipeline('image-to-text', modelId, attempt.options);
      if (typeof pipe !== 'function') throw new Error('pipeline() did not return a callable');
      await ensureComponents(api, pipe, modelId);
      if (onStatus) onStatus('TrOCR pipeline ready');
      return pipe;
    } catch (err) {
      failures.push(attempt.label + ' -> ' + errText(err));
    }
  }

  throw new Error(
    'Could not create the TrOCR image-to-text pipeline for model "' +
      modelId +
      '". Model directory: ' +
      new URL('../assets/models/' + modelId + '/', import.meta.url).href +
      ' - it must contain onnx/encoder_model_quantized.onnx and ' +
      'onnx/decoder_model_merged_quantized.onnx plus the tokenizer/config json files. ' +
      'Attempts: ' +
      failures.join(' | ')
  );
}

async function getPipeline(api, modelId, onStatus) {
  if (pipelineCache && pipelineCache.modelId === modelId) return pipelineCache.promise;

  const promise = buildPipeline(api, modelId, onStatus);
  pipelineCache = { modelId, promise };

  try {
    return await promise;
  } catch (err) {
    if (pipelineCache && pipelineCache.promise === promise) pipelineCache = null;
    throw err;
  }
}

// ---------------------------------------------------------------------------
// Crop -> RawImage
// ---------------------------------------------------------------------------

function cropSize(crop) {
  if (!crop) return null;
  const w = crop.width;
  const h = crop.height;
  if (typeof w !== 'number' || typeof h !== 'number') return null;
  return { width: Math.round(w), height: Math.round(h) };
}

function isImageDataLike(v) {
  return (
    !!v &&
    typeof v.width === 'number' &&
    typeof v.height === 'number' &&
    !!v.data &&
    typeof v.data.length === 'number'
  );
}

function makeCanvas(width, height) {
  if (typeof OffscreenCanvas === 'function') return new OffscreenCanvas(width, height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function drawToCanvas(source, width, height) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2d canvas context unavailable');
  ctx.drawImage(source, 0, 0, width, height);
  return canvas;
}

function pixelsFrom(crop, width, height) {
  if (isImageDataLike(crop)) {
    const data =
      crop.data instanceof Uint8ClampedArray ? crop.data : new Uint8ClampedArray(crop.data);
    return { data, width, height };
  }
  const canvas = drawToCanvas(crop, width, height);
  const ctx = canvas.getContext('2d');
  const image = ctx.getImageData(0, 0, width, height);
  return { data: image.data, width: image.width, height: image.height };
}

async function toRawImage(api, crop, width, height) {
  const RawImage = api && api.RawImage;
  const { data } = pixelsFrom(crop, width, height);

  if (RawImage) {
    try {
      return new RawImage(
        data instanceof Uint8ClampedArray ? data : new Uint8ClampedArray(data),
        width,
        height,
        4
      );
    } catch (e) {
      /* try the static helpers below */
    }
  }

  if (RawImage && typeof RawImage.fromCanvas === 'function' && typeof crop.getContext === 'function') {
    try {
      return await RawImage.fromCanvas(crop);
    } catch (e) {
      /* fall through */
    }
  }

  if (RawImage && typeof RawImage.fromURL === 'function' && !isImageDataLike(crop)) {
    const canvas = drawToCanvas(crop, width, height);
    return await RawImage.fromURL(canvas.toDataURL('image/png'));
  }

  throw new Error('this transformers.js build exposes no usable RawImage constructor');
}

// ---------------------------------------------------------------------------
// Result normalisation
// ---------------------------------------------------------------------------

function normaliseResult(out) {
  let text = '';
  let score = null;

  const take = (item) => {
    if (item == null) return;
    if (typeof item === 'string') {
      if (!text) text = item;
      return;
    }
    if (typeof item.generated_text === 'string') text = item.generated_text;
    else if (typeof item.text === 'string') text = item.text;
    if (typeof item.score === 'number' && Number.isFinite(item.score)) score = item.score;
  };

  if (Array.isArray(out)) {
    if (out.length && Array.isArray(out[0])) take(out[0][0]);
    else take(out[0]);
  } else {
    take(out);
  }

  return { text: String(text).trim(), score };
}

// ---------------------------------------------------------------------------
// Public reader factory
// ---------------------------------------------------------------------------

export async function createTrOcrReader(options = {}) {
  const onStatus = typeof options.onStatus === 'function' ? options.onStatus : null;
  const modelId = options.modelId || DEFAULT_MODEL_ID;
  const ort = options.ort || null;
  const defaultMaxTokens =
    typeof options.maxNewTokens === 'number' && Number.isFinite(options.maxNewTokens)
      ? options.maxNewTokens
      : DEFAULT_MAX_NEW_TOKENS;

  const api = await loadTransformers({ onStatus, ort });
  const pipe = await getPipeline(api, modelId, onStatus);

  return {
    modelId,

    async read(crop, opts = {}) {
      const limit =
        typeof opts.maxNewTokens === 'number' && Number.isFinite(opts.maxNewTokens)
          ? opts.maxNewTokens
          : defaultMaxTokens;

      const size = cropSize(crop);
      if (!size || size.width < 1 || size.height < 1) return { text: '', score: null };

      let raw;
      try {
        raw = await toRawImage(api, crop, size.width, size.height);
      } catch (err) {
        throw new Error('TrOCR: could not convert the line crop to a RawImage: ' + errText(err));
      }

      let out;
      try {
        out = await pipe(raw, { max_new_tokens: limit, num_beams: 1, do_sample: false });
      } catch (err) {
        try {
          out = await pipe(raw, { max_new_tokens: limit });
        } catch (err2) {
          throw new Error('TrOCR inference failed: ' + errText(err2));
        }
      }

      return normaliseResult(out);
    },

    async dispose() {
      const cached = pipelineCache;
      pipelineCache = null;
      if (!cached) return;
      try {
        const p = await cached.promise;
        if (p && typeof p.dispose === 'function') await p.dispose();
      } catch (e) {
        /* nothing to release */
      }
    },
  };
}

// Loads the models and builds the pipeline so the UI can show progress before
// the first real line. Never throws: returns false when the model is missing.
export async function warmup() {
  try {
    await createTrOcrReader();
    return true;
  } catch (e) {
    return false;
  }
}
