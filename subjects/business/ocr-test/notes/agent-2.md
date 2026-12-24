# agent-2: js/paddle-det.js

PaddleOCR PP-OCRv5 mobile DB text detector on onnxruntime-web. One ES module, no build
step, every URL resolved relative to the module.

## Exports

- `DET_MODEL_URL` - absolute URL of `assets/models/ch_PP-OCRv5_mobile_det.onnx`.
- `loadOrt({ wasmPaths })` -> ort namespace. Probes `ort.min.js` then `ort.min.mjs`
  under `../assets/vendor/ort/` (the vendored dist was trimmed to these two); caches the
  namespace. Sets logLevel `error`, wasm.numThreads `1`, simd `true`, proxy `false`.
  Default wasmPaths is `../assets/vendor/ort/`; a trailing slash is added.
- `createPaddleDetector({ ort, modelUrl, wasmPaths, fetchBytes, threads, maxSide, onStatus })`
  -> `{ detect(source, opts), dispose() }`.

## createPaddleDetector options

- `ort` - already-loaded namespace; skips loadOrt.
- `modelUrl` - default DET_MODEL_URL.
- `wasmPaths` - string (or ort's wasmPaths object) override.
- `fetchBytes(url)` -> ArrayBuffer|Uint8Array. Default: fetch + HTTP status check.
  Inject the IndexedDB-cache reader here.
- `threads` - default 1; values >1 are capped at 4 and only work with COOP/COEP.
- `maxSide` - default 960, snapped to a multiple of 32 (min 64).
- `onStatus(msg)` - receives `'loading det model'`, `'det model ready'`.

## detect(source, { scoreThreshold, boxThreshold, unclipRatio })

`source`: HTMLCanvasElement | ImageBitmap | ImageData (img elements also work).
Returns `[{ x, y, w, h, score }]` in PIXELS OF `source`, axis-aligned, reading order
(top-to-bottom, left-to-right within a row). Empty array when no text; never throws
just because nothing was found.

## Defaults / algorithm

- Resize long side to maxSide (never upscales), W/H ceil to a multiple of 32.
- BGR planes, `(v/255 - mean)/std`, mean .485/.456/.406 and std .229/.224/.225
  applied per channel in that BGR order (PaddleOCR quirk: blue gets .485).
- Prob map threshold `scoreThreshold` 0.3; 8-connected components; keep area >= 4 px
  and mean prob >= `boxThreshold` 0.6; unclip each side by `area * unclipRatio /
  perimeter` (`unclipRatio` 1.5); clip to map bounds; drop w < 4 or h < 6 after
  scaling back.
- Input/output tensors disposed on every call; `dispose()` releases the session.

## Assumptions the lead must honour

- The ONNX takes dynamic HxW (standard PP-OCRv5 det export) and its output is the
  probability map. Output is chosen by largest last-two dims, exact input HxW preferred.
- Single-thread wasm; do not raise `threads` without COOP/COEP. One detector instance
  per page is enough; overlapping `detect()` calls serialise inside ort.
