(function () {
  'use strict';

  const sdkUrl = 'https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/dist/index.mjs';
  const wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.3/dist/';
  const modelHost = 'https://paddle-model-ecology.bj.bcebos.com/paddlex/official_inference_model/paddle3.0.0/';
  const modelMirror = 'https://huggingface.co/PaddlePaddle/';
  const detectionModel = 'PP-OCRv5_mobile_det';
  const recognitionModel = 'en_PP-OCRv5_mobile_rec';
  const maxPages = 4;
  const maxLength = 8000;
  let active;

  function markup() {
    return '<div class="photo-answer-action"><button type="button" class="chip" data-photo-answer>Use handwritten photo</button></div>';
  }

  function open(answer, { save, replace } = {}) {
    if (active || !answer?.isConnected || answer.matches(':disabled, [readonly]')) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'photo-answer-dialog';
    dialog.setAttribute('aria-labelledby', 'photo-answer-title');
    dialog.innerHTML = `
      <div class="photo-answer-content">
        <h2 id="photo-answer-title">Scan your handwritten answer</h2>
        <p>Photograph just this answer. Add its pages in reading order. Photos and text stay on this device.</p>
        <div class="photo-answer-actions">
          <button type="button" class="chip" data-camera>Take photo</button>
          <button type="button" class="chip" data-upload>Choose photos</button>
          <input type="file" accept="image/*" capture="environment" data-camera-file hidden>
          <input type="file" accept="image/*" multiple data-upload-files hidden>
        </div>
        <ol class="photo-answer-pages" aria-label="Pages in reading order"></ol>
        <p role="status" data-scan-status aria-live="polite"></p>
        <section data-review hidden>
          <p>Compare the transcript with your photos, including numbers, symbols and any missing lines.</p>
          <ul data-scan-flags hidden></ul>
          <label class="field">Transcript<textarea rows="8" maxlength="${maxLength}" data-transcript></textarea></label>
        </section>
        <p data-existing hidden>Confirming the transcript will replace the text currently in the answer box.</p>
        <div class="photo-answer-actions">
          <button type="button" class="btn small" data-scan hidden>Scan and check</button>
          <button type="button" class="btn small" data-confirm hidden>Confirm transcript</button>
          <button type="button" class="chip" data-close>Cancel</button>
        </div>
      </div>`;
    const get = selector => dialog.querySelector(selector);
    const camera = get('[data-camera]');
    const upload = get('[data-upload]');
    const cameraFile = get('[data-camera-file]');
    const uploadFiles = get('[data-upload-files]');
    const scan = get('[data-scan]');
    const confirm = get('[data-confirm]');
    const status = get('[data-scan-status]');
    const review = get('[data-review]');
    const flags = get('[data-scan-flags]');
    const transcript = get('[data-transcript]');
    const list = get('.photo-answer-pages');
    const pages = [];
    let controller;
    let busy = false;
    let lines;
    const close = () => {
      controller?.abort();
      dialog.close();
    };
    active = { answer, close };
    get('[data-existing]').hidden = !answer.value.trim();

    function renderPages() {
      list.replaceChildren(...pages.map(({ url }, index) => {
        const item = document.createElement('li');
        const image = document.createElement('img');
        image.src = url;
        image.alt = 'Handwritten page ' + (index + 1);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'chip';
        remove.textContent = 'Remove page ' + (index + 1);
        remove.disabled = busy;
        remove.onclick = () => {
          URL.revokeObjectURL(pages.splice(index, 1)[0].url);
          resetScan();
        };
        item.append(image, remove);
        return item;
      }));
      scan.hidden = !pages.length || !confirm.hidden;
      scan.disabled = busy;
      camera.disabled = upload.disabled = busy || pages.length >= maxPages;
    }

    function resetScan(message = '') {
      lines = undefined;
      status.textContent = message;
      review.hidden = confirm.hidden = true;
      transcript.value = '';
      flags.replaceChildren();
      flags.hidden = true;
      scan.textContent = 'Scan and check';
      renderPages();
    }

    for (const [button, input] of [[camera, cameraFile], [upload, uploadFiles]]) {
      button.onclick = () => input.click();
      input.onchange = () => {
        const files = [...input.files];
        input.value = '';
        if (!files.length || busy) return;
        if (pages.length + files.length > maxPages) {
          status.textContent = 'Add up to four photos per answer.';
          return;
        }
        if (files.some(file => !file.type.startsWith('image/') || !file.size || file.size > 20000000)) {
          status.textContent = 'Choose image files under 20 MB each.';
          return;
        }
        pages.push(...files.map(file => ({ file, url: URL.createObjectURL(file) })));
        resetScan('The first scan may download the OCR and the local AI model (about 530 MB for the AI).');
      };
    }

    scan.onclick = async () => {
      if (busy || !pages.length) return;
      busy = true;
      controller = new AbortController();
      const { signal } = controller;
      const report = message => { if (!signal.aborted) status.textContent = message; };
      renderPages();
      try {
        if (!lines) {
          lines = await readPages(pages, report, signal);
          transcript.value = lines.map(page => page.map(line => line.text).join('\n')).join('\n\n');
          review.hidden = false;
          transcript.readOnly = true;
        }
        if (transcript.value.length > maxLength) {
          resetScan('This scan is too long. Photograph just this answer and try again.');
          return;
        }
        report('Checking for likely scan errors with the local AI…');
        const issues = await window.EconPractice.checkPhotoTranscript(lines, report, signal);
        if (signal.aborted) return;
        showFlags(flags, lines, issues);
        confirm.hidden = false;
        report(issues.length || !flags.hidden ? 'Scan checked. Review the highlighted lines before confirming.' :
          'Scan checked. Compare the transcript with the photos before confirming.');
      } catch (error) {
        if (signal.aborted) return;
        report(lines ? 'The local AI check did not finish. ' + (error.message || 'Try again.') :
          (error.message || 'The photos could not be read. Try again.'));
        scan.textContent = lines ? 'Retry AI check' : 'Scan and check';
      } finally {
        if (!signal.aborted) {
          transcript.readOnly = confirm.hidden;
          busy = false;
          renderPages();
        }
      }
    };

    confirm.onclick = () => {
      if (busy || confirm.hidden) return;
      if (!answer.isConnected || answer.matches(':disabled, [readonly]')) { close(); return; }
      const value = transcript.value.trim();
      if (!value || value.length > maxLength) {
        status.textContent = 'Enter the words from your photo before confirming.';
        transcript.focus();
        return;
      }
      if (save && !save(value)) {
        status.textContent = 'The answer could not be saved in this browser. Keep this window open to copy it.';
        return;
      }
      answer.value = value;
      replace?.();
      close();
    };
    get('[data-close]').onclick = close;
    dialog.addEventListener('close', () => {
      controller?.abort();
      pages.forEach(({ url }) => URL.revokeObjectURL(url));
      if (active?.answer === answer) active = undefined;
      dialog.remove();
    }, { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  async function getModelFile(url, signal) {
    const request = new AbortController();
    const cancel = () => request.abort();
    signal.addEventListener('abort', cancel, { once: true });
    const timeout = setTimeout(cancel, 45000);
    try {
      signal.throwIfAborted();
      const response = await fetch(url, { signal: request.signal, credentials: 'omit' });
      if (!response.ok) throw new Error('Model download returned HTTP ' + response.status);
      return await response.blob();
    } finally {
      clearTimeout(timeout);
      signal.removeEventListener('abort', cancel);
    }
  }

  function modelArchive(files) {
    // PaddleOCR.js accepts uncompressed ustar archives containing these two files.
    const encoder = new TextEncoder();
    const block = 512;
    const chunks = [];
    for (const [name, file] of files) {
      const header = new Uint8Array(block);
      const write = (value, offset) => header.set(encoder.encode(value), offset);
      const octal = (value, digits) => value.toString(8).padStart(digits, '0') + '\0';
      write(name, 0);
      write('0000644\0' + '0000000\0' + '0000000\0', 100);
      write(octal(file.size, 11), 124);
      write(octal(0, 11), 136);
      write('        0', 148);
      write('ustar\0' + '00', 257);
      write(octal(header.reduce((sum, byte) => sum + byte, 0), 6) + ' ', 148);
      chunks.push(header, file, new Uint8Array((block - file.size % block) % block));
    }
    return new Blob([...chunks, new Uint8Array(block * 2)]);
  }

  async function getModel(name, signal) {
    try {
      return await getModelFile(modelHost + name + '_onnx_infer.tar', signal);
    } catch {
      signal.throwIfAborted();
      const base = modelMirror + name + '_onnx/resolve/main/';
      const names = ['inference.onnx', 'inference.yml'];
      const files = await Promise.all(names.map(name => getModelFile(base + name, signal)));
      return modelArchive(names.map((name, index) => [name, files[index]]));
    }
  }

  async function startOcr(report, signal) {
    let PaddleOCR;
    try {
      ({ PaddleOCR } = await import(sdkUrl));
    } catch (error) {
      console.warn('Economics OCR engine import failed', error);
      throw new Error('The OCR engine could not load. Reload the page and check your connection.');
    }
    signal.throwIfAborted();
    report('Loading the handwriting recognition models…');
    let assets;
    try {
      assets = await Promise.all([getModel(detectionModel, signal), getModel(recognitionModel, signal)]);
    } catch (error) {
      signal.throwIfAborted();
      console.warn('Economics OCR model download failed', error);
      throw new Error('The handwriting models could not download. Check your connection and retry.');
    }
    signal.throwIfAborted();
    const urls = assets.map(asset => URL.createObjectURL(asset));
    try {
      const ocr = await PaddleOCR.create({
        textDetectionModelName: detectionModel,
        textDetectionModelAsset: { url: urls[0] },
        textRecognitionModelName: recognitionModel,
        textRecognitionModelAsset: { url: urls[1] },
        textRecognitionBatchSize: 2,
        ortOptions: { backend: 'wasm', numThreads: 1, wasmPaths }
      });
      return ocr;
    } catch (error) {
      signal.throwIfAborted();
      console.warn('Economics OCR runtime initialization failed', error);
      throw new Error('The handwriting engine could not start. Reload the page or try another browser.');
    } finally {
      urls.forEach(url => URL.revokeObjectURL(url));
    }
  }

  async function readPages(pages, report, signal) {
    report('Loading PaddleOCR…');
    const ocr = await startOcr(report, signal);
    const output = [];
    try {
      for (const [index, { url }] of pages.entries()) {
        signal.throwIfAborted();
        report('Reading page ' + (index + 1) + ' of ' + pages.length + '…');
        await new Promise(resolve => setTimeout(resolve, 0));
        let result;
        try {
          const img = new Image();
          img.src = url;
          await img.decode();
          const ratio = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.naturalWidth * ratio));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * ratio));
          const context = canvas.getContext('2d');
          context.fillStyle = '#fff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(img, 0, 0, canvas.width, canvas.height);
          signal.throwIfAborted();
          [result] = await ocr.predict(canvas, { textRecScoreThresh: 0, textDetLimitSideLen: 960,
            textDetLimitType: 'min', textDetMaxSideLimit: 2400 });
        } catch {
          throw new Error('Page ' + (index + 1) + ' could not be opened or scanned. Try a clear JPEG or PNG.');
        }
        const lines = (result?.items ?? []).filter(item => item.text?.trim())
          .map(item => ({ text: item.text.trim(), score: item.score }));
        if (!lines.length) throw new Error('No handwriting was found on page ' + (index + 1) + '. Try a closer, sharper photo.');
        output.push(lines);
      }
      return output;
    } finally {
      await ocr.dispose();
    }
  }

  function showFlags(list, pages, issues) {
    list.replaceChildren();
    let number = 0;
    for (const [page, lines] of pages.entries()) {
      for (const [index, line] of lines.entries()) {
        const quotes = issues.filter(issue => issue.line === number).map(issue => '“' + issue.quote + '”');
        number++;
        if (line.score >= 0.84 && !quotes.length) continue;
        const item = document.createElement('li');
        item.textContent = 'Page ' + (page + 1) + ', line ' + (index + 1) + ' · ' +
          (quotes.length ? 'Check ' + quotes.join(', ') : 'Low OCR confidence') + ' · ' + line.text;
        list.append(item);
      }
    }
    list.hidden = !list.childElementCount;
  }

  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-photo-answer]');
    if (!button) return;
    const card = button.closest('[data-wq]');
    if (!card) return;
    const answer = card.querySelector('textarea');
    open(answer, { replace: () => {
      window.EconPractice.saveAttempt(card.dataset.wq, answer.value, undefined, true);
      card.dataset.fromPhoto = '';
      const instant = card.querySelector('[data-wq-instant]');
      if (instant) instant.hidden = true;
      card.querySelector('.wq-result').replaceChildren();
      card.querySelector('.wq-status').textContent = 'Transcript confirmed. Ready for local marking.';
    } });
  });

  window.addEventListener('hashchange', () => active?.close());

  window.EconPhotoAnswer = {
    markup, open,
    activeIn: form => Boolean(active && form.contains(active.answer) && !active.answer.matches(':disabled')),
    closeIn: form => { if (active && form.contains(active.answer)) active.close(); }
  };
})();

