(function () {
  'use strict';

  const ocrRuntime = new URL('ocr/runtime/', document.currentScript.src);
  const ocrModels = new URL('ocr/models/', document.currentScript.src);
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
          <input type="file" accept="image/*" multiple data-upload-files hidden>
        </div>
        <section class="photo-answer-camera" aria-label="Camera preview" data-camera-preview hidden>
          <video autoplay muted playsinline aria-label="Live camera"></video>
          <div class="photo-answer-actions">
            <button type="button" class="btn small" data-capture disabled>Capture page</button>
            <button type="button" class="chip" data-camera-close>Close camera</button>
          </div>
        </section>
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
    const preview = get('[data-camera-preview]');
    const video = preview.querySelector('video');
    const capture = get('[data-capture]');
    const cameraClose = get('[data-camera-close]');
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
    let cameraOpen = false;
    let cameraRequest = 0;
    let stream;

    function stopCamera() {
      cameraRequest++;
      cameraOpen = false;
      stream?.getTracks().forEach(track => track.stop());
      stream = undefined;
      video.srcObject = null;
      preview.hidden = true;
      capture.disabled = true;
    }

    video.onloadeddata = () => { if (cameraOpen) capture.disabled = !video.videoWidth; };
    const close = () => {
      controller?.abort();
      stopCamera();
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
      scan.disabled = busy || cameraOpen;
      camera.disabled = upload.disabled = busy || cameraOpen || pages.length >= maxPages;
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

    function addPages(files) {
      if (!files.length || busy || !dialog.open) return;
      if (pages.length + files.length > maxPages) {
        status.textContent = 'Add up to four photos per answer.';
        return;
      }
      if (files.some(file => !file.type.startsWith('image/') || !file.size || file.size > 20000000)) {
        status.textContent = 'Choose image files under 20 MB each.';
        return;
      }
      pages.push(...files.map(file => ({url: URL.createObjectURL(file)})));
      resetScan('Ready to scan. You can add more pages in reading order.');
    }

    upload.onclick = () => uploadFiles.click();
    uploadFiles.onchange = () => {
      const files = [...uploadFiles.files];
      uploadFiles.value = '';
      addPages(files);
    };

    camera.onclick = async () => {
      if (cameraOpen || busy || pages.length >= maxPages) return;
      cameraOpen = true;
      preview.hidden = false;
      const request = ++cameraRequest;
      status.textContent = 'Opening the camera…';
      renderPages();
      try {
        const cameraStream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1440 } }
        });
        if (request !== cameraRequest || !dialog.open) {
          cameraStream.getTracks().forEach(track => track.stop());
          return;
        }
        stream = cameraStream;
        video.srcObject = stream;
        await video.play();
        if (request !== cameraRequest) return;
        capture.disabled = !video.videoWidth;
        status.textContent = 'Fit one full page in the preview, then capture it.';
      } catch {
        if (request !== cameraRequest) return;
        stopCamera();
        renderPages();
        status.textContent = 'Allow camera access in your browser, or choose a photo you already took.';
      }
    };

    cameraClose.onclick = () => {
      stopCamera();
      renderPages();
      status.textContent = '';
      camera.focus();
    };

    capture.onclick = () => {
      if (!stream || !video.videoWidth || capture.disabled) return;
      const request = cameraRequest;
      const frame = imageCanvas(video, video.videoWidth, video.videoHeight);
      capture.disabled = true;
      frame.toBlob(blob => {
        if (request !== cameraRequest || !dialog.open) return;
        stopCamera();
        renderPages();
        if (blob) addPages([blob]);
        else status.textContent = 'The camera frame was unavailable. Open the camera and try again.';
      }, 'image/jpeg', .92);
    };

    scan.onclick = async () => {
      if (busy || cameraOpen || !pages.length) return;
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
        if (signal.aborted) return;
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
        if (lines) {
          showFlags(flags, lines, []);
          confirm.hidden = false;
          report('Compare the transcript with your photos. Low-confidence lines are highlighted. The optional AI scan check was unavailable.');
        } else {
          report(error.message || 'The photos could not be read. Try again.');
        }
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
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    dialog.addEventListener('close', () => {
      stopCamera();
      controller?.abort();
      pages.forEach(({ url }) => URL.revokeObjectURL(url));
      if (active?.answer === answer) active = undefined;
      dialog.remove();
    }, { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  async function startOcr(signal) {
    const { PaddleOCR } = await import(new URL('paddleocr.mjs', ocrRuntime));
    signal.throwIfAborted();
    return PaddleOCR.create({
      textDetectionModelName: detectionModel,
      textDetectionModelAsset: { url: new URL(detectionModel + '.tar', ocrModels).href },
      textRecognitionModelName: recognitionModel,
      textRecognitionModelAsset: { url: new URL(recognitionModel + '.tar', ocrModels).href },
      textRecognitionBatchSize: 2,
      ortOptions: { backend: 'wasm', numThreads: 1, wasmPaths: ocrRuntime.href }
    });
  }

  function imageCanvas(image, width, height) {
    const ratio = Math.min(1, 2400 / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  async function readPages(pages, report, signal) {
    report('Loading the on-device photo reader…');
    const ocr = await startOcr(signal);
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
          const canvas = imageCanvas(img, img.naturalWidth, img.naturalHeight);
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

