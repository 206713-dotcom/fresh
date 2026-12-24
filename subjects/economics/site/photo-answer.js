(function () {
  'use strict';

  const photoTools = new URL('../../../photo-ocr/', document.currentScript.src);
  const maxPages = 4;
  const maxLength = 8000;
  let active;

  function markup() {
    return '<div class="photo-answer-action"><button type="button" class="chip" data-photo-answer>Use handwritten photo</button></div>';
  }

  function open(answer, { save, replace, checkTranscript = false } = {}) {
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
        <p role="status" data-scan-status aria-live="polite"></p>
        <div class="photo-ocr-review">
          <ol class="photo-answer-pages" aria-label="Pages in reading order"></ol>
          <section data-review hidden>
            <label class="field">Check and edit the transcript<textarea rows="10" maxlength="${maxLength}" data-transcript></textarea></label>
            <div data-scan-flags></div>
          </section>
        </div>
        <label data-retry-option hidden><input type="checkbox" data-handwriting-retry>
          Retry difficult handwriting with a second local reader (about 64 MB on first use)
        </label>
        <p data-existing hidden>Confirming the transcript will replace the text currently in the answer box.</p>
        <div class="photo-answer-actions">
          <button type="button" class="btn small" data-scan hidden>Scan photo text</button>
          <button type="button" class="btn small" data-confirm hidden>Use text in answer</button>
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
    const retry = get('[data-handwriting-retry]');
    const retryOption = get('[data-retry-option]');
    const pages = [];
    let controller;
    let busy = false;
    let loading = false;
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
      list.replaceChildren(...pages.map(({ editor, url }, index) => {
        const item = document.createElement('li');
        editor.setDisabled(busy || loading);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'chip';
        remove.textContent = 'Remove page ' + (index + 1);
        remove.disabled = busy || loading;
        remove.onclick = () => {
          pages.splice(index, 1);
          URL.revokeObjectURL(url);
          resetScan();
        };
        item.append(editor.root, remove);
        return item;
      }));
      scan.hidden = retryOption.hidden = !pages.length;
      scan.disabled = retry.disabled = busy || loading || cameraOpen;
      camera.disabled = upload.disabled = busy || loading || cameraOpen || pages.length >= maxPages;
    }

    function resetScan(message = '', pagesChanged = true) {
      status.textContent = message;
      review.hidden = confirm.hidden = true;
      transcript.value = '';
      flags.replaceChildren();
      scan.textContent = 'Scan photo text';
      if (pagesChanged) renderPages();
    }

    async function addPages(files) {
      if (!files.length || busy || loading || !dialog.open) return;
      if (pages.length + files.length > maxPages) {
        status.textContent = 'Add up to four photos per answer.';
        return;
      }
      if (files.some(file => !file.type.startsWith('image/') || !file.size || file.size > 20000000)) {
        status.textContent = 'Choose image files under 20 MB each.';
        return;
      }
      loading = true;
      renderPages();
      const additions = [];
      let message = 'Ready to scan. You can crop or rotate each page first.';
      try {
        const { createPhotoEditor } = await import(new URL('photo-editor.mjs', photoTools));
        for (const file of files) {
          const url = URL.createObjectURL(file);
          try {
            const editor = await createPhotoEditor(url, 'Answer photo', () =>
              resetScan('Photo updated. Scan again to read the text.', false));
            additions.push({ url, editor });
          } catch (error) {
            URL.revokeObjectURL(url);
            throw error;
          }
        }
        if (dialog.open) pages.push(...additions);
      } catch {
        message = 'A photo could not be opened. Try a clear JPEG or PNG.';
      } finally {
        for (const page of additions) {
          if (!pages.includes(page)) URL.revokeObjectURL(page.url);
        }
        loading = false;
        if (dialog.open) {
          if (pages.some(page => additions.includes(page))) resetScan(message);
          else {
            status.textContent = message;
            renderPages();
          }
        }
      }
    }

    upload.onclick = () => uploadFiles.click();
    uploadFiles.onchange = () => {
      const files = [...uploadFiles.files];
      uploadFiles.value = '';
      addPages(files);
    };

    camera.onclick = async () => {
      if (cameraOpen || busy || loading || pages.length >= maxPages) return;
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
      if (busy || loading || cameraOpen || !pages.length) return;
      busy = true;
      confirm.disabled = transcript.readOnly = true;
      controller = new AbortController();
      const { signal } = controller;
      const report = message => { if (!signal.aborted) status.textContent = message; };
      renderPages();
      try {
        const { scanPhotos, transcriptOf, renderScanReview } = await import(new URL('scan.mjs', photoTools));
        const { pages: scanned, retryFailed } = await scanPhotos(pages.map(({ editor }) => editor.render()), {
          signal, report, retryHandwriting: retry.checked
        });
        const text = transcriptOf(scanned);
        if (text.length > maxLength) {
          report('This scan is too long. Crop to just this answer and scan again.');
          return;
        }
        transcript.value = text;
        review.hidden = confirm.hidden = false;
        renderScanReview(flags, scanned);
        scan.textContent = 'Rescan photo text';
        let message = text ? 'Check the text against your photos, then edit or use it in your answer.' :
          'No text was read. Try a closer, sharper photo, or type the text below.';
        if (retryFailed) message += ' The handwriting reader was unavailable.';
        if (text && checkTranscript && window.EconPractice?.state?.() === 'ready') {
          try {
            const checks = scanned.map(page => page.lines);
            const issues = await window.EconPractice.checkPhotoTranscript(checks, report, signal);
            if (signal.aborted) return;
            renderScanReview(flags, scanned, issues);
          } catch {
            message += ' The optional AI scan check was unavailable.';
          }
        }
        report(message);
      } catch {
        report('The photos could not be scanned. Try again, or choose a sharper photo.');
      } finally {
        if (!signal.aborted) {
          transcript.readOnly = confirm.disabled = false;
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
      answer.focus();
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

  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-photo-answer]');
    if (!button) return;
    const card = button.closest('[data-wq]');
    if (!card) return;
    const answer = card.querySelector('textarea');
    open(answer, { checkTranscript: true, replace: () => {
      window.EconPractice.saveAttempt(card.dataset.wq, answer.value, undefined, true);
      card.dataset.fromPhoto = '';
      const instant = card.querySelector('[data-wq-instant]');
      if (instant) instant.hidden = true;
      card.querySelector('.wq-result').replaceChildren();
      card.querySelector('.wq-status').textContent = 'Transcript confirmed. Ready for local marking.';
    } });
  });

  window.HandwrittenAnswerPhoto = { open, closeIn: form => { if (active && form.contains(active.answer)) active.close(); } };

  window.addEventListener('hashchange', () => active?.close());

  window.EconPhotoAnswer = {
    markup, open: (answer, options) => open(answer, { checkTranscript: true, ...options }),
    activeIn: form => Boolean(active && form.contains(active.answer) && !active.answer.matches(':disabled')),
    closeIn: form => { if (active && form.contains(active.answer)) active.close(); }
  };
})();

