// Sequential line runner for the handwriting OCR test.
// Detection runs once; this module crops each line once, then feeds that crop
// to every reader one line at a time, top to bottom. No parallelism: a phone
// tab cannot afford two recognizers alive at once.
//
// Plain ES module. ASCII only. No imports, no build step, no top-level effects.

const MIN_CROP_HEIGHT = 8;
const THUMB_QUALITY = 0.72;

function isFiniteNumber(n) {
  return typeof n === 'number' && isFinite(n);
}

function clamp(n, lo, hi) {
  return n < lo ? lo : (n > hi ? hi : n);
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

// Crop one padded box out of the working image.
// padding is a fraction of the box height, applied on every side.
function cropBox(canvas, box, padding, cropMaxWidth) {
  const imgW = canvas.width;
  const imgH = canvas.height;

  const pad = Math.max(0, padding) * Math.max(0, box.h);

  let sx = Math.round(box.x - pad);
  let sy = Math.round(box.y - pad);
  let ex = Math.round(box.x + box.w + pad);
  let ey = Math.round(box.y + box.h + pad);

  sx = clamp(sx, 0, Math.max(0, imgW - 1));
  sy = clamp(sy, 0, Math.max(0, imgH - 1));
  ex = clamp(ex, sx + 1, imgW);
  ey = clamp(ey, sy + 1, imgH);

  let sw = Math.max(1, ex - sx);
  let sh = Math.max(1, ey - sy);

  // Minimum crop height: grow downward first, then upward, never past the edge.
  if (sh < MIN_CROP_HEIGHT) {
    const want = Math.min(MIN_CROP_HEIGHT, imgH);
    let ny = sy;
    if (ny + want > imgH) ny = imgH - want;
    ny = Math.max(0, ny);
    sy = ny;
    sh = want;
  }

  // Enforce a maximum crop width, preserving aspect ratio.
  const scale = cropMaxWidth > 0 ? Math.min(1, cropMaxWidth / sw) : 1;
  const dw = Math.max(1, Math.round(sw * scale));
  const dh = Math.max(1, Math.round(sh * scale));

  const crop = makeCanvas(dw, dh);
  const ctx = crop.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
  // White underlay: keeps transparent photo pixels from reading as black.
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, dw, dh);
  ctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, dw, dh);

  return { canvas: crop, rect: { x: sx, y: sy, w: sw, h: sh } };
}

function makeThumbnail(cropCanvas, thumbnailWidth) {
  const srcW = cropCanvas.width;
  const srcH = cropCanvas.height;
  const scale = thumbnailWidth > 0 ? Math.min(1, thumbnailWidth / srcW) : 1;
  const tw = Math.max(1, Math.round(srcW * scale));
  const th = Math.max(1, Math.round(srcH * scale));

  const thumb = makeCanvas(tw, th);
  const ctx = thumb.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, tw, th);
  ctx.drawImage(cropCanvas, 0, 0, srcW, srcH, 0, 0, tw, th);

  try {
    return thumb.toDataURL('image/jpeg', THUMB_QUALITY);
  } catch (err) {
    return '';
  }
}

function yieldToBrowser(ms) {
  const delay = isFiniteNumber(ms) && ms > 0 ? ms : 0;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

// Read every line with every reader, strictly sequentially.
export async function runSequential(opts) {
  const options = opts || {};
  const canvas = options.canvas;
  const boxes = Array.isArray(options.boxes) ? options.boxes : [];
  const readers = Array.isArray(options.readers) ? options.readers : [];
  const onProgress = typeof options.onProgress === 'function' ? options.onProgress : null;
  const signal = options.signal || null;
  const padding = isFiniteNumber(options.padding) ? options.padding : 0.06;
  const cropMaxWidth = isFiniteNumber(options.cropMaxWidth) ? options.cropMaxWidth : 1600;
  const thumbnailWidth = isFiniteNumber(options.thumbnailWidth) ? options.thumbnailWidth : 320;
  const interLineDelay = isFiniteNumber(options.interLineDelay) ? options.interLineDelay : 0;

  const wallStart = performance.now();
  const lineCount = boxes.length;
  const readerCount = readers.length;
  const total = lineCount * readerCount;

  const lines = [];
  const totals = {};
  for (let r = 0; r < readerCount; r++) {
    totals[String(readers[r].id)] = 0;
  }

  const abortedNow = () => !!(signal && signal.aborted);

  const finish = (aborted) => ({
    lines,
    totals,
    wallMs: performance.now() - wallStart,
    lineCount,
    aborted: !!aborted
  });

  if (!canvas || lineCount === 0 || readerCount === 0) {
    return finish(abortedNow());
  }

  let done = 0;

  for (let i = 0; i < lineCount; i++) {
    if (abortedNow()) return finish(true);

    const box = boxes[i];
    if (!box || !isFiniteNumber(box.x) || !isFiniteNumber(box.y) ||
        !isFiniteNumber(box.w) || !isFiniteNumber(box.h)) {
      // Malformed box: keep the run alive, record an empty line.
      lines.push({
        index: i,
        box: box || { x: 0, y: 0, w: 0, h: 0, score: null },
        thumbnailDataUrl: '',
        results: {}
      });
      await yieldToBrowser(0);
      continue;
    }

    const crop = cropBox(canvas, box, padding, cropMaxWidth);
    const thumbnailDataUrl = makeThumbnail(crop.canvas, thumbnailWidth);

    const line = {
      index: i,
      box: {
        x: box.x, y: box.y, w: box.w, h: box.h,
        score: isFiniteNumber(box.score) ? box.score : null
      },
      thumbnailDataUrl,
      results: {}
    };

    for (let r = 0; r < readerCount; r++) {
      if (abortedNow()) {
        // Half-read line: drop it, only complete lines are returned.
        return finish(true);
      }

      const reader = readers[r];
      const readerId = String(reader.id);
      const t0 = performance.now();
      let text = '';
      let score = null;
      let error = null;

      try {
        const out = await reader.read(crop.canvas);
        if (out && typeof out === 'object') {
          text = typeof out.text === 'string' ? out.text : '';
          score = isFiniteNumber(out.score) ? out.score : null;
        } else if (typeof out === 'string') {
          text = out;
        }
      } catch (err) {
        error = String((err && err.message) || err);
        text = '';
        score = null;
      }

      const ms = performance.now() - t0;
      line.results[readerId] = { text, score, ms, error };
      totals[readerId] = (totals[readerId] || 0) + ms;
      done += 1;

      if (onProgress) {
        try {
          onProgress({
            phase: 'reading',
            lineIndex: i,
            lineCount,
            readerId,
            readerIndex: r,
            readerCount,
            done,
            total,
            elapsedMs: performance.now() - wallStart
          });
        } catch (err) {
          // A broken UI callback must not kill the run.
        }
      }
    }

    lines.push(line);

    if (abortedNow()) return finish(true);
    await yieldToBrowser(interLineDelay);
  }

  return finish(false);
}

// Tiny helper: line count plus the median box height (0 when empty).
export function estimateBoxes(boxes) {
  const list = Array.isArray(boxes) ? boxes : [];
  const heights = [];
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (b && isFiniteNumber(b.h) && b.h > 0) heights.push(b.h);
  }
  heights.sort((a, b) => a - b);
  let medianHeight = 0;
  if (heights.length) {
    const mid = heights.length >> 1;
    medianHeight = heights.length % 2
      ? heights[mid]
      : (heights[mid - 1] + heights[mid]) / 2;
  }
  return { count: list.length, medianHeight };
}

// Defensive reading-order sort: rows top-to-bottom, boxes left-to-right.
// Boxes whose vertical centres fall within 0.6 * median height share a row.
export function sortReadingOrder(boxes) {
  const list = (Array.isArray(boxes) ? boxes : []).filter((b) =>
    b && isFiniteNumber(b.x) && isFiniteNumber(b.y) && isFiniteNumber(b.w) && isFiniteNumber(b.h)
  );
  if (list.length < 2) return list.slice();

  const { medianHeight } = estimateBoxes(list);
  const tolerance = 0.6 * medianHeight;

  const withCentre = list.map((b) => ({ box: b, cy: b.y + b.h / 2 }));
  withCentre.sort((a, b) => (a.cy - b.cy) || (a.box.x - b.box.x));

  if (!(tolerance > 0)) {
    return withCentre.map((e) => e.box);
  }

  const out = [];
  let row = [];
  let anchorCy = null;

  const flush = () => {
    if (!row.length) return;
    row.sort((a, b) => a.box.x - b.box.x);
    for (let i = 0; i < row.length; i++) out.push(row[i].box);
    row = [];
    anchorCy = null;
  };

  for (let i = 0; i < withCentre.length; i++) {
    const entry = withCentre[i];
    if (anchorCy === null) {
      anchorCy = entry.cy;
      row.push(entry);
      continue;
    }
    if (Math.abs(entry.cy - anchorCy) <= tolerance) {
      row.push(entry);
    } else {
      flush();
      anchorCy = entry.cy;
      row.push(entry);
    }
  }
  flush();

  return out;
}
