(function () {
  'use strict';

  const ocrReader = new URL('ocr/browser-reader.mjs?v=1', document.currentScript.src);
  const maxPages = 4;
  const maxLength = 8000;
  let active;
  var readPagesStub = null;
  var pages = [];

  function markup() {
    return '<div class="photo-answer-action"><button type="button" class="chip" data-photo-answer>Use handwritten photo</button></div>';
  }

  function open(answer, { save, replace } = {}) {
    if (active || !answer?.isConnected || answer.matches(':disabled, [readonly]')) return;
    pages.length = 0;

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
          <div data-ai-result hidden>
            <ul data-ai-safe-list></ul>
            <ul data-ai-numeric-list></ul>
            <button type="button" class="btn small" data-ai-undo>Undo AI changes</button>
          </div>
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
    const aiResult = get('[data-ai-result]');
    const aiSafeList = get('[data-ai-safe-list]');
    const aiNumericList = get('[data-ai-numeric-list]');
    const aiUndo = get('[data-ai-undo]');
    aiUndo.onclick = undoAiChanges;
    transcript.addEventListener('input', refreshNumericDisabled);
    const list = get('.photo-answer-pages');
    let controller;
    let busy = false;
    let lines;
    var aiChecked = false;
    var aiFixes = [];
    var rawTranscript = '';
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
      aiChecked = false;
      aiFixes = [];
      rawTranscript = '';
      status.textContent = message;
      review.hidden = confirm.hidden = true;
      transcript.value = '';
      flags.replaceChildren();
      flags.hidden = true;
      aiResult.hidden = true;
      aiSafeList.hidden = true;
      aiNumericList.hidden = true;
      aiUndo.hidden = true;
      aiSafeList.replaceChildren();
      aiNumericList.replaceChildren();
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

    /* Map a global line index (across all pages) to {page, line} (1-based). */
    function lineToPageLine(globalLine) {
      var remaining = globalLine;
      for (var p = 0; p < lines.length; p++) {
        if (remaining < lines[p].length) return { page: p + 1, line: remaining + 1 };
        remaining -= lines[p].length;
      }
      return { page: '?', line: '?' };
    }

    /* Apply the first occurrence of a numeric fix to the transcript. */
    function applyNumericFix(fx) {
      var idx = transcript.value.indexOf(fx.from);
      if (idx === -1) return;
      transcript.value = transcript.value.slice(0, idx) + fx.to + transcript.value.slice(idx + fx.from.length);
      transcript.focus();
      dismissNumericFix(fx);
    }

    /* Remove one fix and re-render. */
    function dismissNumericFix(fx) {
      for (var d = 0; d < aiFixes.length; d++) {
        if (aiFixes[d] === fx) { aiFixes.splice(d, 1); break; }
      }
      renderAiChanges();
    }

    /* Revert all AI changes (including accepted numeric fixes). */
    function undoAiChanges() {
      transcript.value = rawTranscript;
      aiFixes = [];
      aiChecked = false;
      renderAiChanges();
      transcript.focus();
    }

    /* Re-render the AI changes list below the flags. Hidden unless aiChecked. */
    function renderAiChanges() {
      aiResult.hidden = !aiChecked;
      aiSafeList.replaceChildren();
      aiNumericList.replaceChildren();
      if (!aiChecked) {
        aiUndo.hidden = true;
        return;
      }
      var safe = [], numeric = [];
      for (var f = 0; f < aiFixes.length; f++) {
        var fx = aiFixes[f];
        if (!fx || typeof fx.from !== 'string') continue;
        var pos = lineToPageLine(fx.line);
        var label = 'Page ' + pos.page + ', line ' + pos.line + ' · "' + fx.from + '" → "' + fx.to + '"';
        if (fx.kind === 'numeric') numeric.push({ fx: fx, label: label });
        else safe.push({ fx: fx, label: label });
      }
      if (safe.length === 0 && numeric.length === 0) {
        aiUndo.hidden = true;
        var empty = document.createElement('li');
        empty.textContent = 'No fixes needed.';
        aiSafeList.append(empty);
        return;
      }
      aiUndo.hidden = false;
      if (safe.length) {
        var title = document.createElement('div');
        title.className = 'ai-result-title';
        title.textContent = 'Checked by local AI';
        aiSafeList.append(title);
        var ul = document.createElement('ul');
        for (var s = 0; s < safe.length; s++) {
          var li = document.createElement('li');
          li.textContent = safe[s].label;
          ul.append(li);
        }
        aiSafeList.append(ul);
      }
      if (numeric.length) {
        var ntitle = document.createElement('div');
        ntitle.className = 'ai-numeric-title';
        ntitle.textContent = 'Suggested number fixes, check against your photo';
        aiNumericList.append(ntitle);
        var nul = document.createElement('ul');
        for (var m = 0; m < numeric.length; m++) {
          var item = numeric[m];
          var li = document.createElement('li');
          var span = document.createElement('span');
          span.textContent = item.label;
          var accept = document.createElement('button');
          accept.type = 'button';
          accept.className = 'chip';
          accept.textContent = 'Accept';
          accept.setAttribute('data-from', item.fx.from);
          accept.disabled = transcript.value.indexOf(item.fx.from) === -1;
          accept.onclick = (function (fx) { return function () { applyNumericFix(fx); }; })(item.fx);
          var dismiss = document.createElement('button');
          dismiss.type = 'button';
          dismiss.className = 'chip';
          dismiss.textContent = 'Dismiss';
          dismiss.onclick = (function (fx) { return function () { dismissNumericFix(fx); }; })(item.fx);
          li.append(span, accept, dismiss);
          nul.append(li);
        }
        aiNumericList.append(nul);
      }
    }

    /* Re-evaluate the disabled state of every Accept chip based on the current
       transcript content (from no longer present → disabled). */
    function refreshNumericDisabled() {
      var buttons = aiNumericList.getElementsByTagName ? aiNumericList.getElementsByTagName('button') : [];
      for (var b = 0; b < buttons.length; b++) {
        var btn = buttons[b];
        if (btn.textContent === 'Accept') {
          var from = btn.getAttribute('data-from');
          btn.disabled = transcript.value.indexOf(from) === -1;
        }
      }
    }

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
          rawTranscript = transcript.value;
          review.hidden = false;
          transcript.readOnly = true;
        }
        if (signal.aborted) return;
        if (transcript.value.length > maxLength) {
          resetScan('This scan is too long. Photograph just this answer and try again.');
          return;
        }
        /* Local AI scan-check: only when the local AI is already usable.
           Never starts a download and never nags. Falls back to today's raw
           transcript when the AI is not downloaded or not ready. */
        var aiRan = false;
        var aiWants = window.EC && EC.ai && typeof EC.ai.checkPhotoTranscript === 'function' && !EC.ai.isBusy();
        if (aiWants && !signal.aborted) {
          var run = false;
          if (EC.ai.isReady()) {
            run = true;
          } else if (((EC.store && EC.store.get('qwen3_gguf_cached_v1') === true) ||
                      (EC.ai.state() && EC.ai.state().cachedBytes >= 639e6)) &&
                     localStorage.getItem('biz.ai_consent') === 'granted') {
            /* model saved on device + consent: load it from disk, no download */
            EC.ai.load();
            var waited = 0;
            while (!EC.ai.isReady() && waited < 300000 && !signal.aborted) {
              await new Promise(function (resolve) { setTimeout(resolve, 300); });
              waited += 300;
            }
            run = EC.ai.isReady();
          }
          if (run && !signal.aborted) {
            aiChecked = true;
            try {
              aiRan = true;
              var checked = await EC.ai.checkPhotoTranscript(lines, report);
              var fixedLines = checked && checked.lines ? checked.lines : lines;
              transcript.value = fixedLines.map(function (page) {
                return page.map(function (line) { return String(line && line.text != null ? line.text : ''); }).join('\n');
              }).join('\n\n');
              aiFixes = checked && checked.fixes ? checked.fixes : [];
              renderAiChanges();
              report('Scan checked by local AI. Review the fixes and the highlighted lines before confirming.');
            } catch {
              /* keep the raw OCR transcript on any AI error */
              transcript.value = rawTranscript;
              aiChecked = false;
              renderAiChanges();
            }
          }
        }
        if (signal.aborted) return;
        if (!aiRan) {
          var extra = '';
          if (window.EC && EC.ai && !EC.ai.isReady()) extra = ' Local AI not downloaded, so this is the raw scan.';
          report('Scan complete. Review the highlighted lines before confirming.' + extra);
        }
        showFlags(flags, lines, []);
        renderAiChanges();
        confirm.hidden = false;
        if (!aiRan) {
          report(flags.hidden ? 'Scan checked. Compare the transcript with the photos before confirming.' :
            'Scan checked. Low-confidence lines are highlighted — review them before confirming.');
        }
      } catch (error) {
        if (signal.aborted) return;
        if (lines) {
          showFlags(flags, lines, []);
          confirm.hidden = false;
          report('Compare the transcript with your photos. Low-confidence lines are highlighted.');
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
      answer.dispatchEvent(new Event('input', { bubbles: true }));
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
    if (readPagesStub) return readPagesStub(pages, report, signal);
    report('Loading the on-device photo reader…');
    const { createPhotoReader } = await import(ocrReader);
    const ocr = await createPhotoReader(signal);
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
          result = await ocr.read(canvas);
        } catch {
          throw new Error('Page ' + (index + 1) + ' could not be opened or scanned. Try a clear JPEG or PNG.');
        }
        const lines = result.filter(item => item.text?.trim())
          .map(item => ({ text: item.text.trim(), score: item.confidence }));
        if (!lines.length) throw new Error('No handwriting was found on page ' + (index + 1) + '. Try a closer, sharper photo.');
        output.push(lines);
      }
      return output;
    } finally {
      await ocr.close();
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
    const card = button.closest('[data-wq], [data-ec-answer], [data-bt-part], [data-bt-answer]');
    if (!card) return;
    const answer = card.querySelector('textarea');
    if (!answer) return;
    open(answer, { replace: () => {
      const result = card.querySelector('.wq-result');
      if (result) result.replaceChildren();
      const status = card.querySelector('.wq-status');
      if (status) status.textContent = 'Transcript confirmed. Ready for local marking.';
      const wc = card.querySelector('[data-ec-words], [data-bt-wc]');
      if (wc) wc.textContent = answer.value.trim().split(/\s+/).filter(Boolean).length + ' words';
      answer.dispatchEvent(new Event('input', { bubbles: true }));
    } });
  });

  window.addEventListener('hashchange', () => active?.close());

  window.BizPhotoAnswer = {
    markup, open,
    activeIn: form => Boolean(active && form.contains(active.answer) && !active.answer.matches(':disabled')),
    closeIn: form => { if (active && form.contains(active.answer)) active.close(); },
    __stubReadPages: function (fn) { readPagesStub = fn; },
    /* Test seam: populate the scanned pages so scan.onclick can run without real photos. */
    __setPages: function (newPages) { pages.length = 0; pages.push(...newPages); }
  };
})();

