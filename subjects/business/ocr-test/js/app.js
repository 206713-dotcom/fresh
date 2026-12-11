/* Handwriting OCR comparison test page - wiring only.
 *
 * Pipeline 1: PaddleOCR det (PP-OCRv5 mobile) -> PaddleOCR rec (PP-OCRv5 en mobile)
 * Pipeline 2: the same det boxes -> TrOCR (Xenova/trocr-small-handwritten, quantized)
 *
 * Everything is client side. Lines are read strictly one at a time: this is
 * meant to survive a phone browser, not a workstation.
 */

import { prepareImage, bindImageInput, MAX_EDGE } from './image-input.js';
import { loadOrt, createPaddleDetector, DET_MODEL_URL } from './paddle-det.js';
import { createPaddleRecognizer, REC_MODEL_URL, REC_DICT_URL } from './paddle-rec.js';
import { loadTransformers, createTrOcrReader } from './trocr.js';
import { runSequential, sortReadingOrder } from './line-runner.js';
import { mountCompare } from './compare.js';
import { mountBenchmark } from './benchmark.js';
import { fetchBytesCached, saveResult, loadResult, cacheStats } from './storage.js';

const VENDOR_ORT = new URL('../assets/vendor/ort/', import.meta.url).href;

const el = {
  file: document.getElementById('ocr-file'),
  fileLabel: document.getElementById('ocr-file-label'),
  run: document.getElementById('ocr-run'),
  clear: document.getElementById('ocr-clear'),
  status: document.getElementById('ocr-status'),
  progress: document.getElementById('ocr-progress'),
  bar: document.querySelector('#ocr-progress > i'),
  photo: document.getElementById('ocr-photo'),
  photoEmpty: document.getElementById('ocr-photo-empty'),
  canvas: document.getElementById('ocr-canvas'),
  badge: document.getElementById('ocr-badge'),
  compareRoot: document.getElementById('ocr-compare'),
  logStatus: document.getElementById('ocr-log-status'),
  logImage: document.getElementById('ocr-log-image'),
  logLines: document.getElementById('ocr-log-lines'),
  logDetect: document.getElementById('ocr-log-detect'),
  logPaddle: document.getElementById('ocr-log-paddle'),
  logTrocr: document.getElementById('ocr-log-trocr'),
  logCache: document.getElementById('ocr-log-cache'),
};

const state = {
  file: null,
  prepared: null,   // { canvas, width, height, sourceWidth, sourceHeight, ... }
  boxes: null,
  result: null,
  running: false,
  detector: null,
  recognizer: null,
  trocr: null,
  ort: null,
  abort: null,
};

const compare = mountCompare(el.compareRoot, {
  onScoreChange(scores) {
    state.scores = scores;
    if (state.result) {
      state.result.scores = scores;
      saveResult(state.result).catch(() => {});
    }
  },
});

const resetBenchmark = mountBenchmark(document.getElementById('ocr-benchmark'), () => state.result);

function resetComparison() {
  state.result = null;
  compare.reset();
  resetBenchmark();
}

/* ---------- status helpers ---------- */

function setStatus(message, kind) {
  el.status.textContent = message;
  el.status.dataset.state = kind || 'idle';
  el.logStatus.textContent = message;
}

function setProgress(fraction) {
  if (fraction == null || Number.isNaN(fraction)) {
    el.progress.hidden = true;
    el.progress.removeAttribute('value');
    if (el.bar) el.bar.style.width = '0%';
    return;
  }
  const clamped = Math.max(0, Math.min(1, fraction));
  el.progress.hidden = false;
  if (el.progress.tagName === 'PROGRESS') el.progress.value = clamped;
  if (el.bar) el.bar.style.width = (clamped * 100).toFixed(1) + '%';
}

function mb(bytes) {
  return (bytes / 1048576).toFixed(1) + ' MB';
}

function ms(value) {
  if (value == null || !Number.isFinite(value)) return '-';
  return value >= 1000 ? (value / 1000).toFixed(2) + ' s' : Math.round(value) + ' ms';
}

/* ---------- capability gate ---------- */

function checkCapabilities() {
  const problems = [];
  if (typeof WebAssembly !== 'object') problems.push('WebAssembly is not available in this browser');
  if (typeof createImageBitmap !== 'function') problems.push('createImageBitmap is not available');
  if (typeof indexedDB === 'undefined') problems.push('IndexedDB is unavailable (private mode?) - models will re-download every visit');
  return problems;
}

/* ---------- photo -> canvas ---------- */

function paintPhoto(prepared) {
  const c = el.canvas;
  c.width = prepared.canvas.width;
  c.height = prepared.canvas.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(prepared.canvas, 0, 0);
  c.hidden = false;
  if (el.photoEmpty) el.photoEmpty.hidden = true;
}

function drawBoxes(boxes) {
  const prepared = state.prepared;
  if (!prepared) return;
  const ctx = el.canvas.getContext('2d');
  ctx.drawImage(prepared.canvas, 0, 0);
  const fontSize = Math.max(12, Math.round(prepared.width / 55));
  const pad = Math.round(fontSize * 0.9);
  ctx.lineWidth = Math.max(2, Math.round(prepared.width / 500));
  ctx.strokeStyle = '#c27c36';
  ctx.font = fontSize + 'px -apple-system, Segoe UI, Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  boxes.forEach((b, i) => {
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    const label = String(i + 1);
    const tw = ctx.measureText(label).width + pad;
    const th = fontSize + 4;
    // Sit the number just above the box; drop it inside when there is no room.
    const above = b.y - th - 2 >= 0;
    const ty = above ? b.y - th - 2 : Math.min(b.y + 2, prepared.height - th);
    const tx = Math.max(0, Math.min(b.x, prepared.width - tw));
    ctx.fillStyle = 'rgba(23,59,46,0.88)';
    ctx.fillRect(tx, ty, tw, th);
    ctx.fillStyle = '#f7f4ec';
    ctx.fillText(label, tx + pad / 2, ty + th / 2 + 0.5);
  });
  el.badge.hidden = false;
  el.badge.textContent = boxes.length + (boxes.length === 1 ? ' line' : ' lines') +
    ' \u00b7 ' + prepared.width + '\u00d7' + prepared.height;
}

/* ---------- model lifecycle ---------- */

async function ensureOrt() {
  if (state.ort) return state.ort;
  setStatus('Starting the ONNX runtime...', 'busy');
  state.ort = await loadOrt({ wasmPaths: VENDOR_ORT });
  return state.ort;
}

async function ensureDetector() {
  if (state.detector) return state.detector;
  const ort = await ensureOrt();
  setStatus('Loading the PaddleOCR detector (' + mb(4.8 * 1048576) + ', first run only)...', 'busy');
  state.detector = await createPaddleDetector({
    ort,
    fetchBytes: (url, opts) => fetchBytesCached(url, opts),
    onStatus: (m) => setStatus(m, 'busy'),
  });
  return state.detector;
}

async function ensureRecognizer() {
  if (state.recognizer) return state.recognizer;
  const ort = await ensureOrt();
  setStatus('Loading the PaddleOCR English recogniser (7.9 MB, first run only)...', 'busy');
  state.recognizer = await createPaddleRecognizer({
    ort,
    fetchBytes: (url, opts) => fetchBytesCached(url, opts),
    onStatus: (m) => setStatus(m, 'busy'),
  });
  return state.recognizer;
}

async function ensureTrocr() {
  if (state.trocr) return state.trocr;
  setStatus('Loading TrOCR (about 64 MB, first run only - this is the slow one)...', 'busy');
  await loadTransformers({ onStatus: (m) => setStatus(m, 'busy') });
  state.trocr = await createTrOcrReader({
    onStatus: (m) => setStatus(m, 'busy'),
  });
  return state.trocr;
}

/* ---------- the run ---------- */

async function detect() {
  const detector = await ensureDetector();
  setStatus('Detecting text lines...', 'busy');
  const started = performance.now();
  const raw = await detector.detect(state.prepared.canvas, {});
  const elapsed = performance.now() - started;
  const boxes = sortReadingOrder(raw || []);
  state.boxes = boxes;
  el.logDetect.textContent = ms(elapsed) + ' \u00b7 ' + boxes.length + ' boxes';
  drawBoxes(boxes);
  return { boxes, elapsed };
}

async function runPipelines() {
  if (!state.prepared) return;
  if (state.running) return;
  state.running = true;
  el.run.disabled = true;
  el.clear.disabled = false;
  const controller = new AbortController();
  state.abort = controller;

  try {
    let boxes = state.boxes;
    if (!boxes || !boxes.length) {
      const det = await detect();
      boxes = det.boxes;
    }
    if (!boxes.length) {
      setStatus('No text lines found. Try a tighter, better lit photo of the page.', 'warn');
      compare.setBusy('No text lines detected.');
      setProgress(null);
      state.running = false;
      el.run.disabled = false;
      return;
    }

    const paddle = await ensureRecognizer();
    setStatus('Loading TrOCR (' + mb(64 * 1048576) + ')...', 'busy');
    const trocr = await ensureTrocr();

    const readers = [
      { id: 'paddle', label: 'Paddle only', read: (crop) => paddle.read(crop) },
      { id: 'trocr', label: 'Paddle + TrOCR', read: (crop) => trocr.read(crop) },
    ];

    setStatus('Reading ' + boxes.length + ' lines, one at a time...', 'busy');
    compare.setBusy('Reading lines...');

    const result = await runSequential({
      canvas: state.prepared.canvas,
      boxes,
      readers,
      signal: controller.signal,
      onProgress(p) {
        const fraction = p.total ? p.done / p.total : 0;
        setProgress(fraction);
        setStatus(
          'Reading line ' + (p.lineIndex + 1) + ' of ' + p.lineCount +
          ' - ' + (p.readerId === 'paddle' ? 'PaddleOCR' : 'TrOCR') +
          ' (' + p.done + '/' + p.total + ', ' + ms(p.elapsedMs) + ')',
          'busy'
        );
      },
    });

    state.result = result;
    compare.setBusy(null);
    compare.render(result);

    el.logLines.textContent = result.lineCount + ' lines';
    el.logPaddle.textContent = ms(result.totals && result.totals.paddle);
    el.logTrocr.textContent = ms(result.totals && result.totals.trocr);

    const errors = (result.lines || []).flatMap((l) =>
      Object.entries(l.results || {})
        .filter(([, r]) => r && r.error)
        .map(([id, r]) => id + ' line ' + (l.index + 1) + ': ' + r.error)
    );
    if (result.aborted) {
      setStatus('Stopped after ' + (result.lines ? result.lines.length : 0) + ' lines.', 'warn');
    } else if (errors.length) {
      setStatus('Finished with ' + errors.length + ' line error(s): ' + errors[0], 'warn');
    } else {
      setStatus('Done - ' + result.lineCount + ' lines in ' + ms(result.wallMs) +
        ' (Paddle ' + ms(result.totals && result.totals.paddle) +
        ', TrOCR ' + ms(result.totals && result.totals.trocr) + ').', 'ok');
    }
    setProgress(null);

    try {
      const stats = await cacheStats();
      el.logCache.textContent = stats && stats.files ? stats.files + ' files, ' + mb(stats.bytes) : 'not cached';
    } catch (_) { /* ignore */ }

    saveResult({
      when: new Date().toISOString(),
      image: { width: state.prepared.width, height: state.prepared.height, source: el.logImage.textContent },
      lineCount: result.lineCount,
      wallMs: result.wallMs,
      totals: result.totals,
      lines: (result.lines || []).map((l) => ({
        index: l.index,
        box: l.box,
        results: l.results,
        thumbnailDataUrl: l.thumbnailDataUrl,
      })),
      scores: compare.getScores(),
    }).catch(() => {});
  } catch (err) {
    reportError(err);
  } finally {
    state.running = false;
    state.abort = null;
    el.run.disabled = !state.prepared;
    setProgress(null);
  }
}

function reportError(err) {
  const message = String((err && err.message) || err || 'unknown error');
  let hint = '';
  if (/HTTP 404|missing/i.test(message)) {
    hint = ' A model file is missing from assets/models/. Check the network tab.';
  } else if (/wasm|WebAssembly|SharedArrayBuffer/i.test(message)) {
    hint = ' This browser could not start WebAssembly. Try Chrome, Edge or Safari 16+.';
  } else if (/quota|storage/i.test(message)) {
    hint = ' Browser storage is full - clear site data and reload.';
  } else if (/memory|allocation/i.test(message)) {
    hint = ' The tab ran out of memory. Close other tabs and retry with a smaller photo.';
  }
  setStatus('Failed: ' + message + hint, 'error');
  compare.setBusy('Stopped: ' + message);
  setProgress(null);
  console.error('[ocr-test]', err);
}

/* ---------- input ---------- */

bindImageInput(el.file, {
  onStatus(m) { setStatus(m, 'busy'); },
  onError(err) { reportError(err); },
  async onImage(prepared, file) {
    state.file = file;
    state.prepared = prepared;
    state.boxes = null;
    resetComparison();
    el.run.disabled = true;
    el.clear.disabled = false;

    paintPhoto(prepared);
    el.badge.hidden = true;
    el.logImage.textContent = prepared.width + '\u00d7' + prepared.height +
      ' (from ' + prepared.sourceWidth + '\u00d7' + prepared.sourceHeight + ')';
    el.logDetect.textContent = '-';
    el.logLines.textContent = '-';
    el.logPaddle.textContent = '-';
    el.logTrocr.textContent = '-';

    try {
      await detect();
      await runPipelines();
    } catch (err) {
      reportError(err);
    }
  },
});

el.run.addEventListener('click', () => {
  if (!state.prepared) return;
  state.boxes = null;
  resetComparison();
  runPipelines();
});

el.clear.addEventListener('click', () => {
  if (state.abort) state.abort.abort();
  state.prepared = null;
  state.boxes = null;
  el.canvas.hidden = true;
  el.badge.hidden = true;
  if (el.photoEmpty) el.photoEmpty.hidden = false;
  el.file.value = '';
  el.run.disabled = true;
  el.clear.disabled = true;
  resetComparison();
  setStatus('Cleared. Take another photo.', 'idle');
  setProgress(null);
  el.logImage.textContent = '-';
  el.logDetect.textContent = '-';
  el.logLines.textContent = '-';
  el.logPaddle.textContent = '-';
  el.logTrocr.textContent = '-';
});

/* ---------- boot ---------- */

(function boot() {
  const problems = checkCapabilities();
  if (problems.length) {
    setStatus(problems.join('. ') + '.', 'warn');
  }
  el.logCache.textContent = 'checking...';
  cacheStats()
    .then((stats) => {
      el.logCache.textContent = stats && stats.files ? stats.files + ' files, ' + mb(stats.bytes) : 'empty';
    })
    .catch(() => { el.logCache.textContent = 'unavailable'; });

  loadResult()
    .then((saved) => {
      if (!saved || !saved.lines || !saved.lines.length) return;
      state.result = saved;
      compare.render(saved);
      el.logImage.textContent = saved.image ? saved.image.width + '\u00d7' + saved.image.height : '-';
      el.logLines.textContent = saved.lineCount + ' lines (restored)';
      el.logPaddle.textContent = ms(saved.totals && saved.totals.paddle);
      el.logTrocr.textContent = ms(saved.totals && saved.totals.trocr);
      setStatus('Showing the last saved run from ' + (saved.when || 'earlier') + '. Take a new photo to compare again.', 'idle');
    })
    .catch(() => {});
})();

// Keep the long-press context menu off the photo on touch devices.
el.photo.addEventListener('contextmenu', (e) => e.preventDefault());

export { state, runPipelines };
