# Handwriting OCR test - manual checklist

Page: `subjects/business/ocr-test/index.html`
Pipelines: Paddle (PP-OCRv5 det + en rec) vs Paddle boxes + TrOCR.

## 1. Purpose and scope

This is a test tool, not a feature. It measures the correction burden of two
handwriting OCR pipelines on the same photo: how many words a human has to fix,
how long each pipeline takes, and which output is easier to use. A run means 5-10
real handwritten Business answers, photographed with a phone. Paste an exact line-by-line reference into the benchmark to score both raw readings. The reference stays in the current page and is not uploaded.

## 2. Before you start

Serve from the repo root, not from inside the folder:

```
cd C:/Users/jayde/Documents/GitHub/fresh
python -m http.server 8000
```

Open `http://localhost:8000/subjects/business/ocr-test/`.

- Cold cache: site data cleared, so all ~85 MB of models download again.
- Warm cache: models already in IndexedDB from an earlier run; a reload should
  transfer almost none of them.

Force a cold start: DevTools > Application > Storage > Clear site data (tick
everything), then reload with the Network panel open and "Disable cache" ticked.
Clearing only the HTTP cache is not enough - models live in IndexedDB.

## 3. Browsers to try

| Browser | Engine | Watch for |
|---|---|---|
| Chrome desktop | Blink + V8 | Reference run. Console errors, exact transfer sizes, memory in Task Manager. |
| Edge desktop | Blink + V8 | Should match Chrome. Check wasm SIMD and IndexedDB quota prompts. |
| Safari iOS (real iPhone) | WebKit + JSC | Strictest memory limit. 64 MB decoder + wasm can kill a low-end phone tab. Check EXIF rotation and camera capture. |
| Chrome Android (real Android) | Blink + V8 | Real mid-range phone timing. Check rear camera, orientation, tab reload under memory pressure. |

## 4. First-load checklist

Do this once per browser, cold.

1. Open the page. Success: layout renders, both columns empty, no red console
   errors and no failed requests other than expected.
2. With DevTools open, clear site data and hard reload.
3. "Downloading models" progress appears. Success: it advances within a few
   seconds and does not sit still for more than ~60 s on wifi.
4. Network tab, filter `models` and `vendor`. Success: all of these return 200.

   | File | Size |
   |---|---|
   | `ch_PP-OCRv5_mobile_det.onnx` | 4.8 MB |
   | `en_PP-OCRv5_rec_mobile_infer.onnx` | 7.9 MB |
   | `ppocrv5_en_dict.txt` | tens of KB |
   | `trocr/onnx/encoder_model_quantized.onnx` | 23.1 MB |
   | `trocr/onnx/decoder_model_merged_quantized.onnx` | 40.5 MB |
   | `trocr/*.json` | small |
   | `vendor/ort/*` | onnxruntime-web 1.31.1 |
   | `vendor/transformers/*` | transformers.js 4.3.2 |

   Total model weight about 85 MB. Anything far off means a wrong or partial file.
5. Pick a photo. Success: preview appears, no sideways image.
6. Detection runs. Success: boxes are drawn over the text lines.
7. Recognition advances one line at a time, e.g. "reading line 3 of 12".
   Success: the counter moves up and both columns gain a row per line.
8. Both columns fill. Success: same number of rows, aligned against the same crops.
9. Total elapsed time appears under each column.
10. End state: no console errors, no unhandled promise rejections, tab responsive.

## 5. Per-run checklist

1. Tap the photo control. Success: rear camera opens on mobile (the control uses
   `capture="environment"`); the gallery is also offered.
2. Take the photo. Success: it is upright, not rotated 90 degrees (EXIF honoured).
3. Check downscale. In the console run
   `document.querySelector('canvas')` and read `width`/`height`, or check the
   preview image `naturalWidth`. Success: long edge is 1280 px or less.
4. Check boxes: drawn over the lines, numbered in reading order, top to bottom,
   no line merged with its neighbour.
5. Check alignment: both columns show the same crop thumbnails in the same order,
   one row per line.
6. Edit the Paddle textarea, then the TrOCR one. Success: the words-fixed counter
   moves for each edit.
7. Tap +/- on the counter. Success: manual mode takes over and stops auto-counting.
8. Start a second run on the same photo. Success: no stale rows from the first run.

## 6. What good output looks like

Handwriting expectations, not a pass/fail:

- Paddle holds straight baselines and print better; it often wins on neat
  handwriting and loses on joined-up writing.
- TrOCR handles cursive and connected letters better, but hallucinates words on
  near-blank or very short crops - watch for invented words and repeated tokens.
- Both should keep line order; a swapped pair means box sorting is wrong.

Record per photo: line count, Paddle fixed count, TrOCR fixed count, total ms for
each, and which output you would rather clean up by hand.

## 7. Timing expectations

- First run includes model load: tens of seconds on 4G, faster when cached.
- Steady state per line: Paddle well under 1 s; TrOCR roughly 0.3-1.5 s on a
  modern phone. Lines are read sequentially, so total is roughly the sum.
- Flag anything about 5x worse than the above, and note the device and network.

## 8. Fallback and error behaviours

1. Block one model: DevTools > Network > right-click the decoder request >
   Block request URL, then reload. Success: a readable error naming the file,
   not a silent failure or a blank column.
2. Disable WebAssembly: `chrome://flags/#enable-webassembly` set to Disabled,
   relaunch, load the page. Success: a clear "wasm not available" style message,
   no hang.
3. Offline after a warm cache: load once fully, set Network to Offline, start a
   run. Success: it works from IndexedDB, or says exactly what is missing. A
   plain browser offline error on reload is acceptable only if no service worker
   is registered - note which happened.
4. Cancel mid-run (if the UI offers Cancel/Stop): press it. Success: the tab stays
   responsive and a new run can start.

## 9. Repeat-visit check

Reload after a full run. Success: Network shows no multi-MB model transfers
(served from IndexedDB or memory cache), and the last result is still shown if the
page persists it. If models re-download, IndexedDB caching is broken.

## 10. Known limits

- Reference lines count as missed or unreadable when no in-order OCR line matches within 40% character edits. Number and symbol matches are exact and in order.
- Single-thread wasm: the host sends no COOP/COEP headers.
- TrOCR reports no confidence score; Paddle scores are not comparable to it.
- Nothing is uploaded anywhere; all inference is local.

## 11. Sign-off

| Date | Device | Browser | Photo | Lines | Paddle fixed | TrOCR fixed | Paddle ms | TrOCR ms | Notes |
|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |
