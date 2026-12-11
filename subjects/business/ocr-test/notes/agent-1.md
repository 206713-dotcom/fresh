# agent-1 — binary/vendor layer (trimmed)

Manifest (source of truth): `assets/vendor/manifest.json` — machine-validated against disk:
24 size entries, no mismatch, no file on disk missing from the map.

## Models — assets/models/ (82,164,031 bytes, 13 files)

| file | bytes | expected | ok |
|---|---|---|---|
| ch_PP-OCRv5_mobile_det.onnx | 4,819,576 | ~4.8 MB | yes |
| en_PP-OCRv5_rec_mobile_infer.onnx | 7,872,351 | ~7.9 MB | yes |
| ppocrv5_en_dict.txt | 1,416 | 436 tokens | yes |
| trocr/onnx/encoder_model_quantized.onnx | 23,082,942 | ~23.1 MB | yes |
| trocr/onnx/decoder_model_merged_quantized.onnx | 40,527,613 | ~40.5 MB | yes |
| trocr/tokenizer.json | 4,494,727 | — | — |
| trocr/sentencepiece.bpe.model | 1,356,293 | — | — |
| trocr/config.json | 4,515 | — | — |
| trocr/quantize_config.json | 3,198 | — | — |
| trocr/preprocessor_config.json | 465 | — | — |
| trocr/tokenizer_config.json | 471 | — | — |
| trocr/special_tokens_map.json | 279 | — | — |
| trocr/generation_config.json | 185 | — | — |

All four .onnx verified protobuf, not HTML (magic 08 08 / 08 06 / 08 0a, never "<").

## Vendor — assets/vendor/ (48,789,135 bytes, 11 files + manifest.json)

ort/ (45,185,355):
  ort.min.js        371,810   UMD entry, classic <script>, sets window.ort  <- the one we load
  ort.min.mjs       371,734   ES-module twin
  ort-wasm-simd-threaded.wasm 14,848,852 + .mjs 24,738   <- fetched at runtime (numThreads=1, proxy=false)
  ort-wasm-simd-threaded.jsep.wasm 29,520,971 + .mjs 47,250  <- insurance for transformers' own bundle

transformers/ (3,603,780):
  transformers.web.min.js 456,110 (recommended ESM) | transformers.web.js 1,160,080
  transformers.min.js 587,917 | transformers.js 1,352,822 | ort-wasm-simd-threaded.jsep.mjs 46,851
  These are ES modules (`export {...}`) — import only, never a classic script. Package ships no .wasm.

Total added by me: 130,953,166 bytes (models 82,164,031 + vendor 48,789,135), 24 files.
Whole ocr-test folder after every agent's work: 131,105,591 bytes / 46 files
  (models 82,164,031 | vendor 48,793,256 incl. manifest.json | js 101,519 | notes 25,713 | css 11,119 | test 6,771 | index.html 3,182).

## Wiring notes for the lead

- `ort.env.wasm.wasmPaths = "assets/vendor/ort/"` (trailing slash, one flat dir).
- transformers.min.js bundles onnxruntime-web 1.30.0 and defaults wasmPaths to a jsdelivr CDN; the page
  injects the vendored 1.31.1 namespace via `env.backends.onnx` so a single ORT version is used; wasm
  binaries come from assets/vendor/ort/. (Confirmed by grep: the asyncify reference in the bundle belongs to
  that 1.30.0 copy, which injection bypasses entirely — it never resolves, so asyncify is dead weight.)
- TrOCR: `env.localModelPath = "assets/models/"`, `env.allowRemoteModels = false`, modelId "trocr"
  (folder name must stay `trocr`). Tokenizer is XLMRobertaTokenizer, so `tokenizer.json` alone is not
  enough — `sentencepiece.bpe.model` is required.
- Paddle: both .onnx and the dict sit at assets/models/ root (names hardcoded in js/paddle-*.js).
- Verified the paths already hardcoded in js/app.js, js/trocr.js, js/paddle-det.js, js/paddle-rec.js all
  resolve to files that exist here.

## Deviations / history

1. `vocab.json` does not exist in Xenova/trocr-small-handwritten (HF API listing checked) — skipped.
2. Added `sentencepiece.bpe.model` and `quantize_config.json` (not in original spec; SP tokenizer needs the first).
3. No URL fallbacks needed — every file came 200 from the primary URLs.
4. Trim pass (requested by lead): deleted ort-wasm-simd-threaded.asyncify.{wasm,mjs} and .jspi.{wasm,mjs}
   (-46,773,175 bytes) plus ort.all/ort.wasm/ort.webgl/ort.webgpu .min.js/.min.mjs entry builds
   (-2,843,262 bytes). Total removed 49,616,437; only ort.min.js + ort.min.mjs remain as entries.
5. Tarballs were fetched and extracted in /tmp outside the repo, then deleted; no node_modules, tarballs,
   package.json, src/ or types/ in the tree.
