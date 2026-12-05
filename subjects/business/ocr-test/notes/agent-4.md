# Agent 4 - TrOCR wrapper (`js/trocr.js`)
One ES module, no build step, ASCII only. Reads ONE cropped text line -> text.
Model: local `microsoft/trocr-small-handwritten` (VisionEncoderDecoder), q8 pair.
Verified end-to-end in Chrome 158 against the real weights: "Hello 123" -> "Hello123."
## Exports
- `loadTransformers({ wasmPaths, ort, onStatus }) -> transformers namespace`. Idempotent.
  Probes `transformers.min.js`, `.js`, `.web.js` in that order, takes `mod.default ?? mod`,
  configures `env` once. The `.web.js` builds need a bare `onnxruntime-web/webgpu` import.
- `createTrOcrReader({ onStatus, modelId = 'trocr', maxNewTokens = 64, ort })` ->
  `{ read(crop, { maxNewTokens }), dispose(), modelId }`. `read` -> `{ text, score }`.
  `score` is always `null`: image-to-text returns only `generated_text`.
- `warmup() -> boolean`: calls `createTrOcrReader()`; never throws. `TROCR_MODEL_ID = 'trocr'`.
`crop`: HTMLCanvasElement, ImageBitmap or ImageData (all tested). A zero/absent
width crop returns `{ text: '', score: null }`; no pre-resize (processor does 384x384).
## env set (once, lazily; nothing at import time)
    env.allowRemoteModels = false
    env.allowLocalModels = true
    env.localModelPath   = 'assets/models/'   // document-relative, see below
    env.useBrowserCache  = true    // Cache API: no 64 MB re-download
    env.backends.onnx.wasm.numThreads = 1   // no COOP/COEP -> no SharedArrayBuffer
    env.backends.onnx.wasm.proxy      = false
    env.backends.onnx.wasm.wasmPaths  = { mjs: <ort>/...jsep.mjs, wasm: <ort>/...jsep.wasm }
`modelId='trocr'` => `assets/models/trocr/config.json`,
`trocr/onnx/encoder_model_quantized.onnx`, `.../decoder_model_merged_quantized.onnx`.
## dtype fallback order (first success wins)
1. `{ dtype: { encoder_model: 'quantized', decoder_model_merged: 'quantized' }, device: 'wasm' }`
2. `{ dtype: 'quantized', device: 'wasm' }`
3. `{ quantized: true, device: 'wasm' }`
4. `{ quantized: true }`
In 4.3.2 attempt 1 succeeds: `quantized` is not a real dtype, unknown values fall
back to the wasm default `q8` whose suffix is `_quantized`, so names line up.
## ORT injection (`ort`) and wasmPaths
Pass `ort` = the vendored `assets/vendor/ort/ort.min.mjs` namespace. `applyOrt()`
copies numThreads/proxy/wasmPaths onto `ort.env.wasm` and sets
`env.backends.onnx = ort.env` (the env object, not the namespace) before any
pipeline exists; a throw is swallowed and the bundled runtime stays. Verified both
ways: TrOCR reads "Hello123." identically.
Measured caveat: 4.3.2 captures its own ORT env at import, so injection does not
swap the executing runtime, only which env is authoritative for config. What runs
is the vendored 1.31.1 (mjs, wasm) pair chosen via wasmPaths; the bundle's 1.30.0
copy is the fallback. wasmPaths MUST be that object pair, not a string: a string
forces the `asyncify` build, absent from `vendor/ort/` -> "no available backend".
Probe order jsep -> plain -> asyncify (present build first: no 404s), `vendor/ort/` only.
## Gotcha: localModelPath must be page-relative
4.3.2's file-existence probe treats any `http(s)` localModelPath as REMOTE, so
with `allowRemoteModels=false` it reports tokenizer/preprocessor files missing and
`pipeline()` builds with no processor -> "this.processor is not a function". So
`modelsPath()` returns the path relative to `document.baseURI` when same origin,
absolute otherwise, and `ensureComponents()` re-attaches AutoProcessor/AutoTokenizer
if still missing. Serve over http(s) from the same folder as `assets/`; no file://.
## What the lead must do
- Call `await loadTransformers({ ort })` (or `warmup()`) before the first `read`, and
  show a "downloading models" state. First build ~1-3 s locally, ~64 MB; a short line
  infers in ~1.5 s single-threaded. Repeat visits hit the Cache API.
- `createTrOcrReader` may be called concurrently - the pipeline is cached.
