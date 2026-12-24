// Photo input for the handwriting OCR test page.
// Decodes a picked/captured photo, honours EXIF orientation, and produces a
// downscaled working canvas (long edge <= MAX_EDGE). Plain ES module: no
// imports, no build step, no top-level side effects.

export const MAX_EDGE = 1280;

const EXIF_HEAD_BYTES = 131072; // 128 KB is enough for APP1 + SOF in practice.

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Decode a photo and return a working canvas.
 *
 * @param {File|Blob} file
 * @param {{ maxEdge?: number }} [options]
 * @returns {Promise<{
 *   canvas: HTMLCanvasElement,
 *   width: number,
 *   height: number,
 *   sourceWidth: number,
 *   sourceHeight: number,
 *   orientationApplied: boolean,
 *   scaled: boolean
 * }>}
 */
export async function prepareImage(file, { maxEdge = MAX_EDGE } = {}) {
  if (!file || typeof file !== 'object' || !isImageFile(file)) {
    throw new Error('not an image file');
  }

  const limit = positiveInt(maxEdge) || MAX_EDGE;
  let decoded = null;

  try {
    // Reading the header is cheap; do it alongside the expensive decode.
    const [meta, dec] = await Promise.all([readExifMeta(file), decodeImage(file)]);
    decoded = dec;

    const sw = dec.width;
    const sh = dec.height;
    if (!sw || !sh) throw new Error('could not decode image');

    // Modern engines apply EXIF in createImageBitmap({ imageOrientation:
    // 'from-image' }) and to <img>. If the decoded pixel size still matches the
    // raw JPEG size while EXIF says the image is rotated by 90/270, the engine
    // ignored the tag and we must rotate by hand.
    const manual = needsManualOrientation(meta.orientation, meta.rawWidth, meta.rawHeight, sw, sh);

    const box = fitWithin(sw, sh, limit);
    let canvas = downscaleTo(dec.source, sw, sh, box.width, box.height);
    if (manual) canvas = orientCanvas(canvas, canvas.width, canvas.height, meta.orientation);

    return {
      canvas,
      width: canvas.width,
      height: canvas.height,
      sourceWidth: manual ? sh : sw,
      sourceHeight: manual ? sw : sh,
      orientationApplied: meta.orientation > 1,
      scaled: box.scaled
    };
  } finally {
    if (decoded) {
      if (decoded.bitmap && typeof decoded.bitmap.close === 'function') decoded.bitmap.close();
      if (decoded.objectUrl) URL.revokeObjectURL(decoded.objectUrl);
    }
  }
}

/**
 * Wire a file input (and its label/parent as a drop target) to prepareImage.
 *
 * @param {HTMLInputElement} inputEl
 * @param {{ onImage?: Function, onError?: Function, onStatus?: Function }} [handlers]
 * @returns {{ destroy: () => void }}
 */
export function bindImageInput(inputEl, { onImage, onError, onStatus } = {}) {
  if (!inputEl || typeof inputEl.addEventListener !== 'function') {
    throw new Error('bindImageInput: a file input element is required');
  }

  let busy = false;
  let destroyed = false;

  const say = (msg) => {
    if (typeof onStatus === 'function') onStatus(msg);
  };
  const fail = (err) => {
    if (typeof onError === 'function') onError(err);
  };
  const reset = () => {
    try {
      inputEl.value = '';
    } catch (_) {
      // Some engines refuse value writes on file inputs; nothing to do.
    }
  };

  async function accept(file) {
    if (destroyed) return;
    if (busy || !file) {
      reset();
      return;
    }
    busy = true;
    try {
      say('preparing photo');
      const result = await prepareImage(file);
      if (destroyed) return;
      if (typeof onImage === 'function') onImage(result, file);
    } catch (err) {
      if (!destroyed) fail(err instanceof Error ? err : new Error(String(err)));
    } finally {
      busy = false;
      reset();
    }
  }

  function onChange() {
    const files = inputEl.files;
    accept(files && files[0]);
  }

  function onDragOver(e) {
    e.preventDefault();
  }

  function onDrop(e) {
    e.preventDefault();
    const list = e.dataTransfer && e.dataTransfer.files;
    accept(list && list[0]);
  }

  inputEl.addEventListener('change', onChange);

  let dropZone = null;
  if (typeof inputEl.closest === 'function') dropZone = inputEl.closest('label');
  if (!dropZone) dropZone = inputEl.parentElement || null;
  if (dropZone) {
    dropZone.addEventListener('dragover', onDragOver);
    dropZone.addEventListener('drop', onDrop);
  }

  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      inputEl.removeEventListener('change', onChange);
      if (dropZone) {
        dropZone.removeEventListener('dragover', onDragOver);
        dropZone.removeEventListener('drop', onDrop);
      }
    }
  };
}

/**
 * Paint a prepared image into a visible canvas at its natural pixel size.
 * CSS is expected to scale it down, so lines stay sharp on high-DPI screens.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {HTMLCanvasElement|HTMLImageElement|ImageBitmap} source
 * @param {{ maxEdge?: number }} [options]
 * @returns {{ width: number, height: number } | null}
 */
export function drawToCanvas(canvas, source, { maxEdge } = {}) {
  if (!canvas || !source) return null;

  const sw = source.width || source.naturalWidth || 0;
  const sh = source.height || source.naturalHeight || 0;
  if (!sw || !sh) return null;

  const limit = positiveInt(maxEdge);
  const box = limit ? fitWithin(sw, sh, limit) : { width: sw, height: sh, scaled: false };

  canvas.width = box.width;
  canvas.height = box.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  drawHighQuality(ctx, source, sw, sh, box.width, box.height);

  return { width: box.width, height: box.height };
}

// ---------------------------------------------------------------------------
// Decoding
// ---------------------------------------------------------------------------

function isImageFile(file) {
  const type = typeof file.type === 'string' ? file.type.toLowerCase() : '';
  if (type) return type.indexOf('image/') === 0;
  // Some pickers hand over a Blob with no MIME type; fall back to the name.
  const name = typeof file.name === 'string' ? file.name.toLowerCase() : '';
  return /\.(jpe?g|jpe|png|webp|gif|bmp|avif|heic|heif|tiff?)$/.test(name);
}

async function decodeImage(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      return { source: bitmap, bitmap, width: bitmap.width, height: bitmap.height, objectUrl: null };
    } catch (_) {
      // Older engines, or a format this decoder cannot handle: try <img>.
    }
  }
  return decodeViaImageElement(file);
}

function decodeViaImageElement(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      if (!width || !height) {
        URL.revokeObjectURL(url);
        reject(new Error('could not decode image'));
        return;
      }
      resolve({ source: img, bitmap: null, width, height, objectUrl: url });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('could not decode image'));
    };
    img.src = url;
  });
}

// ---------------------------------------------------------------------------
// EXIF: orientation tag + raw JPEG size, from the first 128 KB only
// ---------------------------------------------------------------------------

async function readExifMeta(file) {
  const empty = { orientation: 0, rawWidth: 0, rawHeight: 0 };
  try {
    const blob = typeof file.slice === 'function' ? file.slice(0, EXIF_HEAD_BYTES) : file;
    const buffer = await blob.arrayBuffer();
    return readJpegMeta(new Uint8Array(buffer));
  } catch (_) {
    return empty;
  }
}

function readJpegMeta(bytes) {
  const out = { orientation: 0, rawWidth: 0, rawHeight: 0 };
  const n = bytes.length;
  if (n < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return out; // not a JPEG

  let i = 2;
  while (i + 4 <= n) {
    if (bytes[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = bytes[i + 1];
    if (marker === 0xff) {
      i += 1;
      continue;
    }
    // Standalone markers carry no length field.
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) break; // end of metadata

    const length = (bytes[i + 2] << 8) | bytes[i + 3];
    if (length < 2) break;

    const start = i + 4;
    const end = Math.min(i + 2 + length, n);

    if (marker === 0xe1 && !out.orientation && end - start >= 6) {
      if (
        bytes[start] === 0x45 && bytes[start + 1] === 0x78 && bytes[start + 2] === 0x69 &&
        bytes[start + 3] === 0x66 && bytes[start + 4] === 0x00 && bytes[start + 5] === 0x00
      ) {
        out.orientation = readTiffOrientation(bytes, start + 6, end);
      }
    } else if (isSofMarker(marker) && !out.rawWidth && end - start >= 5) {
      out.rawHeight = (bytes[start + 1] << 8) | bytes[start + 2];
      out.rawWidth = (bytes[start + 3] << 8) | bytes[start + 4];
    }

    if (out.orientation && out.rawWidth) break;
    i = i + 2 + length;
  }
  return out;
}

function isSofMarker(marker) {
  return marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
}

function readTiffOrientation(b, start, end) {
  if (start + 8 > end) return 0;

  const little = b[start] === 0x49 && b[start + 1] === 0x49;
  const big = b[start] === 0x4d && b[start + 1] === 0x4d;
  if (!little && !big) return 0;

  const u16 = (o) => (little ? b[o] | (b[o + 1] << 8) : (b[o] << 8) | b[o + 1]);
  const u32 = (o) =>
    little
      ? (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0
      : ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;

  if (u16(start + 2) !== 0x002a) return 0;

  const ifd = start + u32(start + 4);
  if (ifd + 2 > end || ifd < start) return 0;

  const count = u16(ifd);
  for (let k = 0; k < count; k += 1) {
    const entry = ifd + 2 + k * 12;
    if (entry + 12 > end) break;
    if (u16(entry) === 0x0112) {
      if (u16(entry + 2) !== 3 || u32(entry + 4) < 1) return 0; // SHORT, count >= 1
      const value = u16(entry + 8);
      return value >= 1 && value <= 8 ? value : 0;
    }
  }
  return 0;
}

function needsManualOrientation(orientation, rawWidth, rawHeight, width, height) {
  // Only 5-8 swap the axes, which is the case we can detect reliably.
  if (orientation < 5 || orientation > 8) return false;
  if (!rawWidth || !rawHeight || rawWidth === rawHeight) return false;
  return width === rawWidth && height === rawHeight;
}

// ---------------------------------------------------------------------------
// Canvas work
// ---------------------------------------------------------------------------

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

function drawHighQuality(ctx, source, sw, sh, dw, dh) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, sw, sh, 0, 0, dw, dh);
}

function fitWithin(width, height, maxEdge) {
  const long = Math.max(width, height);
  if (long <= maxEdge) return { width, height, scaled: false };
  const ratio = maxEdge / long;
  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
    scaled: true
  };
}

// Halve repeatedly, then do one final draw: a single 12 MP -> 1280 step aliases
// badly and that damage survives into the OCR input.
function downscaleTo(source, sw, sh, tw, th) {
  let current = source;
  let cw = sw;
  let ch = sh;
  const target = Math.max(tw, th);

  while (Math.max(cw, ch) > target * 2) {
    const nw = Math.max(1, Math.round(cw / 2));
    const nh = Math.max(1, Math.round(ch / 2));
    const step = makeCanvas(nw, nh);
    const ctx = step.getContext('2d');
    if (!ctx) break;
    drawHighQuality(ctx, current, cw, ch, nw, nh);
    current = step;
    cw = nw;
    ch = nh;
  }

  const out = makeCanvas(tw, th);
  const ctx = out.getContext('2d');
  if (ctx) {
    // Transparent PNG areas would otherwise read as black pixels downstream.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    drawHighQuality(ctx, current, cw, ch, out.width, out.height);
  }
  return out;
}

// Manual EXIF 1-8 transform, used only when the engine ignored the tag.
function orientCanvas(source, sw, sh, orientation) {
  const swap = orientation >= 5 && orientation <= 8;
  const out = makeCanvas(swap ? sh : sw, swap ? sw : sh);
  const ctx = out.getContext('2d');
  if (!ctx) return out;

  switch (orientation) {
    case 2: ctx.transform(-1, 0, 0, 1, sw, 0); break;
    case 3: ctx.transform(-1, 0, 0, -1, sw, sh); break;
    case 4: ctx.transform(1, 0, 0, -1, 0, sh); break;
    case 5: ctx.transform(0, 1, 1, 0, 0, 0); break;
    case 6: ctx.transform(0, 1, -1, 0, sh, 0); break;
    case 7: ctx.transform(0, -1, -1, 0, sh, sw); break;
    case 8: ctx.transform(0, -1, 1, 0, 0, sw); break;
    default: break;
  }
  ctx.drawImage(source, 0, 0);
  return out;
}

function positiveInt(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
}
