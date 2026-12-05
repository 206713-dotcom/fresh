# Agent 3 - PaddleOCR PP-OCRv5 EN recognition wrapper

File: `js/paddle-rec.js` (single ES module, ASCII, no build step, no CDN).

## Exports
- `REC_MODEL_URL` -> `assets/models/en_PP-OCRv5_rec_mobile_infer.onnx` (via `import.meta.url`)
- `REC_DICT_URL` -> `assets/models/ppocrv5_en_dict.txt`
- `createPaddleRecognizer(options)` -> `{ read(crop, {maxWidth}) -> {text, score}, dispose(), dictSize }`

## options
`{ ort, modelUrl, dictUrl, fetchBytes, onStatus }`
- `ort` optional. If absent, dynamically imports `assets/vendor/ort/ort.min.js`, then
  `ort.webgpu.min.js`, taking `mod.default ?? mod.ort ?? globalThis.ort`. Namespace cached
  at module scope. Sets `env.wasm.numThreads=1` (no SharedArrayBuffer here), `simd=true`,
  `wasmPaths=<assets/vendor/ort/>`, `logLevel='error'`.
- `fetchBytes(url) -> Promise<Uint8Array|ArrayBuffer>`; default fetch throws with URL+status.
- `onStatus(msg)` optional progress strings.

## Input pipeline
- crop: HTMLCanvasElement | ImageBitmap | ImageData (anything with numeric width/height).
- H = 48. W = round(cropW*48/cropH), ceil to multiple of 8, clamp [32, maxWidth||1600].
- Draw scaled into 48xW offscreen canvas (ImageData is staged first). Upscales small crops.
- Float32 NCHW (1,3,48,W), RGB, `v = (px/255 - 0.5)/0.5`.

## Dictionary / classes
- UTF-8, split `/\r?\n/`, trailing empty line dropped, `chars = ['<blank>', ...lines]`.
- `chars[i]` = dict line `i-1`; index 0 is CTC blank.
- Output dims read from the session: a 48x32 warm-up pass gives the true class count C.
  If C > chars.length pad with `' '`; if C < chars.length truncate. Handles (1,T,C) and
  (1,C,T) by locating C against the dictionary size.

## Decoding
- Per timestep argmax, skip class 0, collapse consecutive duplicates, map via `chars`, trim.
- `score` = mean probability of kept (non-blank, non-duplicate) timesteps, else 0.
- Head output is treated as probabilities; raw logits are softmaxed on the fly.
- Tensors disposed every call; session released in `dispose()`. Empty crop -> `{text:'',score:0}`.

## Assumptions the lead must honour
1. Assets exist at the fixed paths above; ORT dist dir contains `ort.min.js` (or webgpu build).
2. Crop is already the single text line, roughly horizontal and tightly bounded; no rotation,
   no multi-line layout, no binarisation is done here.
3. Same-origin assets (no CORS-tainted canvas) and a DOM/OffscreenCanvas 2D context.
4. `read()` is not re-entrant per instance; one recognizer per concurrent call, or await serially.
5. dictSize may grow after the first inference if the model has more classes than the dict.
