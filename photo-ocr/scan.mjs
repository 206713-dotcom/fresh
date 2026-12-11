import { createPhotoReader } from '../subjects/economics/site/ocr/browser-reader.mjs';

const confidenceThreshold = .84;
const verifyPattern = /[\d%$€£¥±−=×÷+*/<>≤≥^²³]|\b(?:RM|kg|cm|mm|km|ml|mg)\b/i;

function canvasOf(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

export function transformImage(image, turns = 0, margins = [0, 0, 0, 0], maxSide = 2400) {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  const [top, right, bottom, left] = margins.map(value => value / 100);
  const sourceWidth = width * (1 - left - right);
  const sourceHeight = height * (1 - top - bottom);
  const scale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));
  const scaledWidth = sourceWidth * scale;
  const scaledHeight = sourceHeight * scale;
  const sideways = turns % 2;
  const canvas = canvasOf(sideways ? scaledHeight : scaledWidth, sideways ? scaledWidth : scaledHeight);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate(turns * Math.PI / 2);
  context.drawImage(image, width * left, height * top, sourceWidth, sourceHeight,
    -scaledWidth / 2, -scaledHeight / 2, scaledWidth, scaledHeight);
  return canvas;
}

function cropLine(canvas, { x, y, width, height }) {
  const padding = height * .05;
  const left = Math.max(0, x - padding);
  const top = Math.max(0, y - padding);
  const right = Math.min(canvas.width, x + width + padding);
  const bottom = Math.min(canvas.height, y + height + padding);
  const cropWidth = right - left;
  const cropHeight = bottom - top;
  const scale = Math.min(1, 1280 / cropWidth);
  const crop = canvasOf(cropWidth * scale, cropHeight * scale);
  crop.getContext('2d').drawImage(canvas, left, top, cropWidth, cropHeight, 0, 0, crop.width, crop.height);
  return crop;
}

function quality(items) {
  if (!items.length) return 0;
  return items.reduce((sum, item) => sum + (item.text.trim() ? item.confidence : 0), 0) / items.length;
}

async function readPage(reader, canvas, signal) {
  const read = image => {
    signal.throwIfAborted();
    return reader.read(image);
  };
  let items = await read(canvas);
  const vertical = items.filter(({ box }) => box.height > box.width * 2).length;
  let rotated = false;
  let selected = canvas;
  if (items.length && (vertical > items.length / 2 || quality(items) < .55)) {
    for (const turns of [1, 3, 2]) {
      const candidate = transformImage(canvas, turns);
      const result = await read(candidate);
      if (quality(result) > quality(items) + .12) {
        items = result;
        selected = candidate;
        rotated = true;
        if (quality(result) >= .9) break;
      }
    }
  }
  return { items, canvas: selected, rotated };
}

export async function scanPhotos(canvases, { signal, report, retryHandwriting = false }) {
  report('Loading the on-device photo reader…');
  const reader = await createPhotoReader(signal);
  const pages = [];
  try {
    for (const [index, source] of canvases.entries()) {
      report('Reading page ' + (index + 1) + ' of ' + canvases.length + '…');
      const { items, canvas, rotated } = await readPage(reader, source, signal);
      const lines = items.map(({ text, box, confidence }) => ({
        text: text.trim(), box, score: confidence, alternative: ''
      }));
      pages.push({ canvas, rotated, lines });
    }
  } finally {
    await reader.close();
  }

  const retryFailed = retryHandwriting
    ? await scheduleHandwritingRetry(pages, { signal, report })
    : false;
  signal.throwIfAborted();
  return { pages, retryFailed };
}

// A cancelled scan can still be finishing inference. Let it release the
// shared TrOCR pipeline before another scan opens it.
let handwritingQueue = Promise.resolve();

function scheduleHandwritingRetry(pages, options) {
  const task = handwritingQueue.then(() => retryLines(pages, options));
  handwritingQueue = task.catch(() => {});
  return task;
}

async function retryLines(pages, { signal, report }) {
  signal.throwIfAborted();
  const candidates = pages.flatMap(page => page.lines
    .filter(line => line.box && (!line.text || line.score < confidenceThreshold))
    .map(line => ({ line, canvas: page.canvas })))
    .sort((a, b) => Number(Boolean(a.line.text)) - Number(Boolean(b.line.text)));
  if (!candidates.length) return false;
  let reader;
  try {
    const { createTrOcrReader } = await import('../subjects/business/ocr-test/js/trocr.js');
    signal.throwIfAborted();
    reader = await createTrOcrReader({ onStatus: report });
    for (const { line, canvas } of candidates.slice(0, 12)) {
      signal.throwIfAborted();
      report('Retrying difficult handwriting lines…');
      const { text } = await reader.read(cropLine(canvas, line.box));
      const alternative = text.trim();
      if (alternative && alternative !== line.text) line.alternative = alternative;
    }
    return false;
  } catch {
    signal.throwIfAborted();
    return true;
  } finally {
    await reader?.dispose();
  }
}

export function transcriptOf(pages) {
  return pages.map(({ lines }) => lines.map(({ text, alternative }) => text || alternative).join('\n')).join('\n\n').trim();
}

export function renderScanReview(container, pages, issues = []) {
  let lineIndex = 0;
  container.replaceChildren(...pages.map(({ canvas, lines, rotated }, pageIndex) => {
    const page = document.createElement('section');
    const title = document.createElement('strong');
    title.textContent = 'Page ' + (pageIndex + 1) + (rotated ? ' · Automatically rotated' : '');
    page.append(title);
    const list = document.createElement('ul');
    list.className = 'photo-ocr-flags';
    if (!lines.length) {
      const warning = document.createElement('li');
      warning.textContent = 'No text detected. Try cropping or retaking this page.';
      list.append(warning);
    }
    for (const [index, line] of lines.entries()) {
      const quotes = issues.filter(issue => issue.line === lineIndex).map(issue => issue.quote);
      lineIndex++;
      const notes = [];
      if (!line.text) notes.push('Detected line with no text');
      else if (line.score < confidenceThreshold) notes.push('Low OCR confidence');
      if (verifyPattern.test(line.text) || verifyPattern.test(line.alternative)) notes.push('Check numbers and symbols');
      if (quotes.length) notes.push('Check ' + quotes.map(quote => '“' + quote + '”').join(', '));
      if (!notes.length && !line.alternative) continue;
      const item = document.createElement('li');
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      if (!notes.length) notes.push('Compare readings');
      summary.textContent = 'Line ' + (index + 1) + ' · ' + notes.join(' · ');
      details.append(summary);
      if (line.box) {
        const image = document.createElement('img');
        image.alt = 'Photo crop of line ' + (index + 1);
        details.append(image);
        details.addEventListener('toggle', () => {
          if (details.open && !image.hasAttribute('src')) {
            image.src = cropLine(canvas, line.box).toDataURL('image/jpeg', .85);
          }
        });
      }
      const readings = document.createElement('p');
      readings.textContent = 'First reading: ' + (line.text || '(blank)');
      details.append(readings);
      if (line.alternative) {
        const suggestion = document.createElement('p');
        suggestion.textContent = (line.text ? 'Handwriting reader: ' : 'Handwriting retry, added for review: ') + line.alternative;
        details.append(suggestion);
      }
      item.append(details);
      list.append(item);
    }
    if (list.childElementCount) page.append(list);
    return page;
  }));
}
