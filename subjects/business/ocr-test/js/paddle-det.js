// PaddleOCR PP-OCRv5 mobile text DETECTION (DB) on onnxruntime-web.
// Plain browser ES module: no build step, no bare specifiers, no CDN.
// All asset URLs resolve relative to this file via import.meta.url.

export const DET_MODEL_URL = new URL(
  '../assets/models/ch_PP-OCRv5_mobile_det.onnx',
  import.meta.url
).href;

const ORT_DIR_URL = new URL('../assets/vendor/ort/', import.meta.url).href;

// Vendored dist was trimmed to these two builds only. Try the classic script
// (UMD, lands on globalThis.ort) first, then the ESM twin.
const ORT_BUILDS = [
  '../assets/vendor/ort/ort.min.js',
  '../assets/vendor/ort/ort.min.mjs',
];

const ALIGN = 32;
// PaddleOCR quirk: these ImageNet values are applied per BGR channel
// (channel 0 = blue uses 0.485, channel 2 = red uses 0.406).
const MEAN = [0.485, 0.456, 0.406];
const STD = [0.229, 0.224, 0.225];

const DEFAULTS = {
  maxSide: 960,
  scoreThreshold: 0.3,
  boxThreshold: 0.6,
  unclipRatio: 1.5,
};

let cachedOrt = null;
let cachedOrtPromise = null;

// ---------------------------------------------------------------------------
// onnxruntime-web loading
// ---------------------------------------------------------------------------

function configureOrt(ort, wasmPaths) {
  if (!ort.env) ort.env = {};
  const env = ort.env;
  env.logLevel = 'error';
  if (!env.wasm) env.wasm = {};
  const wasm = env.wasm;
  // This host sends no COOP/COEP headers, so SharedArrayBuffer is missing and
  // multi-threaded wasm dies at init. Single thread only.
  wasm.numThreads = 1;
  wasm.simd = true;
  wasm.proxy = false;
  let paths = wasmPaths || ORT_DIR_URL;
  if (typeof paths === 'string' && paths.charAt(paths.length - 1) !== '/') paths += '/';
  wasm.wasmPaths = paths;
}

export async function loadOrt({ wasmPaths } = {}) {
  if (!cachedOrt) {
    if (!cachedOrtPromise) {
      cachedOrtPromise = (async () => {
        const failures = [];
        for (const spec of ORT_BUILDS) {
          try {
            const mod = await import(spec);
            const ns =
              (mod && mod.default) ||
              (mod && mod.ort) ||
              globalThis.ort ||
              (mod && typeof mod.InferenceSession === 'function' ? mod : null);
            if (ns && typeof ns.InferenceSession === 'function') return ns;
            failures.push(spec + ': loaded but exposes no InferenceSession');
          } catch (err) {
            failures.push(spec + ': ' + errText(err));
          }
        }
        throw new Error(
          'onnxruntime-web could not be loaded from assets/vendor/ort/. Tried: ' +
            failures.join(' | ')
        );
      })();
    }
    try {
      cachedOrt = await cachedOrtPromise;
    } catch (err) {
      cachedOrtPromise = null;
      throw err;
    }
  }
  configureOrt(cachedOrt, wasmPaths);
  return cachedOrt;
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function errText(err) {
  if (!err) return 'unknown error';
  return err.message ? String(err.message) : String(err);
}

function fileNameOf(url) {
  const s = String(url || '');
  const clean = s.split('#')[0].split('?')[0];
  const parts = clean.split('/');
  return parts[parts.length - 1] || clean || 'model.onnx';
}

function defaultFetchBytes(url) {
  return fetch(url).then((r) => {
    if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + url);
    return r.arrayBuffer();
  });
}

function roundUp32(n) {
  return Math.ceil(n / ALIGN) * ALIGN;
}

function clampMaxSide(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return DEFAULTS.maxSide;
  return Math.max(ALIGN * 2, Math.round(n / ALIGN) * ALIGN);
}

function isImageData(src) {
  if (typeof ImageData !== 'undefined' && src instanceof ImageData) return true;
  return !!(src && src.data && ArrayBuffer.isView(src.data) && src.width > 0 && src.height > 0);
}

function sourceSize(src) {
  if (!src) return { width: 0, height: 0 };
  const w = src.naturalWidth || src.width || 0;
  const h = src.naturalHeight || src.height || 0;
  return { width: w, height: h };
}

function makeCanvas(w, h) {
  if (typeof OffscreenCanvas !== 'undefined') {
    try {
      const canvas = new OffscreenCanvas(w, h);
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) return { canvas, ctx };
    } catch (_) {
      /* fall through to a DOM canvas */
    }
  }
  if (typeof document !== 'undefined' && document.createElement) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('2D canvas context unavailable');
    return { canvas, ctx };
  }
  throw new Error('No canvas implementation available in this environment');
}

function drawSource(ctx, source, w, h) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.clearRect(0, 0, w, h);
  if (isImageData(source)) {
    // putImageData ignores scaling, so stage it on a same-size canvas first.
    const tmp = makeCanvas(source.width, source.height);
    tmp.ctx.putImageData(source, 0, 0);
    ctx.drawImage(tmp.canvas, 0, 0, w, h);
  } else {
    ctx.drawImage(source, 0, 0, w, h);
  }
}

// ---------------------------------------------------------------------------
// Detector
// ---------------------------------------------------------------------------

export async function createPaddleDetector(options = {}) {
  const {
    ort: injectedOrt,
    modelUrl = DET_MODEL_URL,
    wasmPaths,
    fetchBytes,
    threads,
    maxSide,
    onStatus,
  } = options || {};

  const status = typeof onStatus === 'function' ? onStatus : function () {};
  const ort = injectedOrt || (await loadOrt({ wasmPaths }));
  configureOrt(ort, wasmPaths);
  const wantThreads = Number(threads);
  if (Number.isFinite(wantThreads) && wantThreads > 0) {
    // Only safe when the page is cross-origin isolated; callers opt in knowingly.
    ort.env.wasm.numThreads = Math.min(4, Math.floor(wantThreads));
  }

  const getBytes = typeof fetchBytes === 'function' ? fetchBytes : defaultFetchBytes;
  const side = clampMaxSide(maxSide);
  const modelName = fileNameOf(modelUrl);

  status('loading det model');
  let bytes;
  try {
    bytes = await getBytes(modelUrl);
  } catch (err) {
    throw new Error('Failed to download det model "' + modelName + '": ' + errText(err));
  }
  if (!bytes || !bytes.byteLength) {
    throw new Error('Det model "' + modelName + '" is empty or missing');
  }

  let session;
  try {
    session = await ort.InferenceSession.create(bytes, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    });
  } catch (err) {
    throw new Error(
      'Failed to create det session for "' +
        modelName +
        '" (wasm, single-thread): ' +
        errText(err)
    );
  }

  const inputName = session.inputNames && session.inputNames[0];
  const outputNames = (session.outputNames || []).slice();
  if (!inputName) {
    try {
      await releaseSession(session);
    } catch (_) {
      /* ignore */
    }
    throw new Error('Det model "' + modelName + '" exposes no input');
  }

  status('det model ready');

  let disposed = false;

  async function detect(source, opts) {
    if (disposed) throw new Error('detector has been disposed');
    if (!source) throw new Error('detect(source) needs a canvas, ImageBitmap or ImageData');
    const o = opts || {};
    const cfg = {
      scoreThreshold: numOr(o.scoreThreshold, DEFAULTS.scoreThreshold),
      boxThreshold: numOr(o.boxThreshold, DEFAULTS.boxThreshold),
      unclipRatio: numOr(o.unclipRatio, DEFAULTS.unclipRatio),
    };

    const size = sourceSize(source);
    const srcW = size.width | 0;
    const srcH = size.height | 0;
    if (!srcW || !srcH) throw new Error('detect(source): source has zero width or height');

    const scale = Math.min(1, side / Math.max(srcW, srcH));
    const targetW = Math.max(ALIGN, roundUp32(Math.round(srcW * scale)));
    const targetH = Math.max(ALIGN, roundUp32(Math.round(srcH * scale)));

    const staged = makeCanvas(targetW, targetH);
    drawSource(staged.ctx, source, targetW, targetH);

    let image;
    try {
      image = staged.ctx.getImageData(0, 0, targetW, targetH);
    } catch (err) {
      throw new Error('detect: cannot read canvas pixels (tainted canvas?): ' + errText(err));
    }

    const tensor = new ort.Tensor('float32', buildInput(image.data, targetW, targetH), [
      1,
      3,
      targetH,
      targetW,
    ]);

    let results;
    try {
      results = await session.run({ [inputName]: tensor });
    } finally {
      if (tensor && typeof tensor.dispose === 'function') tensor.dispose();
    }

    try {
      const picked = pickMap(results, outputNames, targetW, targetH);
      if (!picked) {
        throw new Error('Det model "' + modelName + '" returned no probability map');
      }
      const dims = picked.dims;
      const mapH = dims[dims.length - 2];
      const mapW = dims[dims.length - 1];
      const plane = mapW * mapH;
      const data = picked.data;
      const offset = data.length - plane;
      const prob = offset > 0 ? data.subarray(offset) : data;
      return postProcess(prob, mapW, mapH, cfg, srcW, srcH);
    } finally {
      for (const name of Object.keys(results)) {
        const t = results[name];
        if (t && typeof t.dispose === 'function') {
          try {
            t.dispose();
          } catch (_) {
            /* ignore */
          }
        }
      }
    }
  }

  async function dispose() {
    if (disposed) return;
    disposed = true;
    const s = session;
    session = null;
    if (s) await releaseSession(s);
  }

  return { detect, dispose };
}

function numOr(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

async function releaseSession(session) {
  try {
    if (typeof session.release === 'function') await session.release();
    else if (typeof session.dispose === 'function') await session.dispose();
  } catch (_) {
    /* best effort */
  }
}

// ---------------------------------------------------------------------------
// Preprocessing: resize, BGR, mean/std, NCHW float32
// ---------------------------------------------------------------------------

function buildInput(rgba, w, h) {
  const area = w * h;
  const out = new Float32Array(3 * area);
  const [mb, mg, mr] = [MEAN[0], MEAN[1], MEAN[2]];
  const [sb, sg, sr] = [STD[0], STD[1], STD[2]];
  for (let i = 0, p = 0; i < area; i++, p += 4) {
    const r = rgba[p];
    const g = rgba[p + 1];
    const b = rgba[p + 2];
    out[i] = (b / 255 - mb) / sb; // channel 0: B
    out[i + area] = (g / 255 - mg) / sg; // channel 1: G
    out[i + 2 * area] = (r / 255 - mr) / sr; // channel 2: R
  }
  return out;
}

function pickMap(results, names, targetW, targetH) {
  let fallback = null;
  let fallbackArea = 0;
  const list = names && names.length ? names : Object.keys(results || {});
  for (const name of list) {
    const t = results[name];
    if (!t || !t.dims || !t.data) continue;
    const d = t.dims;
    if (d.length < 2) continue;
    const h = d[d.length - 2];
    const w = d[d.length - 1];
    if (!(w > 8 && h > 8)) continue;
    if (t.data.length < w * h) continue;
    if (w === targetW && h === targetH) return t;
    const area = w * h;
    if (area > fallbackArea) {
      fallback = t;
      fallbackArea = area;
    }
  }
  return fallback;
}

// ---------------------------------------------------------------------------
// Postprocessing: DB threshold, connected components, unclip, sort
// ---------------------------------------------------------------------------

function postProcess(prob, mapW, mapH, cfg, srcW, srcH) {
  const total = mapW * mapH;
  const bin = new Uint8Array(total);
  const thr = cfg.scoreThreshold;
  for (let i = 0; i < total; i++) bin[i] = prob[i] > thr ? 1 : 0;

  const seen = new Uint8Array(total);
  const stack = new Int32Array(total);
  // The map spans the same field of view as the source, so map pixels map to
  // source pixels by ratio (normally mapW/mapH equal the resized input size).
  const sx = srcW / mapW;
  const sy = srcH / mapH;
  const ratio = cfg.unclipRatio;
  const boxes = [];

  for (let start = 0; start < total; start++) {
    if (!bin[start] || seen[start]) continue;

    let top = 0;
    stack[top++] = start;
    seen[start] = 1;

    let area = 0;
    let sum = 0;
    let minX = mapW;
    let maxX = -1;
    let minY = mapH;
    let maxY = -1;
    let perim = 0;

    while (top > 0) {
      const idx = stack[--top];
      const x = idx % mapW;
      const y = (idx - x) / mapW;
      area++;
      sum += prob[idx];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      // Boundary pixel count approximates the component perimeter.
      if (x === 0 || x === mapW - 1 || y === 0 || y === mapH - 1) {
        perim++;
      } else if (!bin[idx - 1] || !bin[idx + 1] || !bin[idx - mapW] || !bin[idx + mapW]) {
        perim++;
      }

      const y0 = y > 0 ? y - 1 : 0;
      const y1 = y < mapH - 1 ? y + 1 : mapH - 1;
      const x0 = x > 0 ? x - 1 : 0;
      const x1 = x < mapW - 1 ? x + 1 : mapW - 1;
      for (let ny = y0; ny <= y1; ny++) {
        const row = ny * mapW;
        for (let nx = x0; nx <= x1; nx++) {
          const ni = row + nx;
          if (bin[ni] && !seen[ni]) {
            seen[ni] = 1;
            stack[top++] = ni;
          }
        }
      }
    }

    if (area < 4) continue;
    const mean = sum / area;
    if (mean < cfg.boxThreshold) continue;

    // DB unclip distance: area * ratio / perimeter, applied on all four sides.
    const d = (area * ratio) / (perim > 0 ? perim : 1);
    const bx0 = Math.max(0, minX - d);
    const by0 = Math.max(0, minY - d);
    const bx1 = Math.min(mapW, maxX + 1 + d);
    const by1 = Math.min(mapH, maxY + 1 + d);

    const fw = (bx1 - bx0) * sx;
    const fh = (by1 - by0) * sy;
    if (fw < 4 || fh < 6) continue;

    boxes.push({
      x: Math.round(bx0 * sx),
      y: Math.round(by0 * sy),
      w: Math.max(1, Math.round(fw)),
      h: Math.max(1, Math.round(fh)),
      score: mean,
    });
  }

  return readingOrder(boxes);
}

// Group boxes into rows by vertical centre (within 0.6 * median height), then
// sort each row left-to-right.
function readingOrder(boxes) {
  if (boxes.length < 2) return boxes;

  const heights = boxes.map((b) => b.h).sort((a, b) => a - b);
  const medH = heights[heights.length >> 1] || 1;
  const tol = medH * 0.6;

  const items = boxes
    .map((b) => ({ b, cx: b.x + b.w / 2, cy: b.y + b.h / 2 }))
    .sort((p, q) => p.cy - q.cy);

  const rows = [];
  for (const it of items) {
    const row = rows[rows.length - 1];
    if (!row || Math.abs(it.cy - row.cy) > tol) {
      rows.push({ cy: it.cy, items: [it] });
    } else {
      row.items.push(it);
      row.cy = (row.cy * (row.items.length - 1) + it.cy) / row.items.length;
    }
  }

  const out = [];
  for (const row of rows) {
    row.items.sort((p, q) => p.cx - q.cx);
    for (const it of row.items) out.push(it.b);
  }
  return out;
}
