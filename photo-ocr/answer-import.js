const AnswerPhotoImport = (() => {
  const photoTools = new URL('./', document.currentScript.src);

  function markup(id, corrections = false) {
    return `
      <input type="file" accept="image/jpeg,image/png,image/webp" hidden>
      <p role="status" class="photo-import-status"></p>
      <div data-photo-workspace hidden>
        <div class="photo-ocr-review">
          <div data-photo-editor></div>
          <div data-ocr-preview hidden>
            <label for="${id}-transcript">Check and edit the transcription</label>
            <textarea id="${id}-transcript" rows="6"></textarea>
            <div class="actions">
              ${corrections ? `<button class="secondary" type="button" data-correct-photo>Suggest OCR fixes with local AI</button>` : ""}
              <button class="secondary" type="button" data-insert-photo disabled>Add to response</button>
            </div>
            ${corrections ? `<p class="timed-meta">AI suggestions can be wrong. Compare them with your photo, especially quotations. The first use may download the same model used for marking.</p>
            <div data-ocr-suggestion hidden>
              <label for="${id}-suggestion">Suggested transcription</label>
              <textarea id="${id}-suggestion" rows="6" readonly></textarea>
              <button class="secondary" type="button" data-use-suggestion>Use suggested text</button>
            </div>` : ""}
          </div>
        </div>
        <div class="actions">
          <button class="secondary" type="button" data-scan-photo>Scan photo text</button>
          <button class="secondary" type="button" data-cancel-photo>Close photo</button>
        </div>
        <label><input type="checkbox" data-handwriting-retry>
          Retry difficult handwriting with a second local reader (about 64 MB on first use)
        </label>
        <div data-photo-review></div>
      </div>`;
  }

  function wire(panel, picker, editor, getDraftId, suggestCorrections) {
    const fileInput = panel.querySelector("input[type=file]");
    const workspace = panel.querySelector("[data-photo-workspace]");
    const editorHost = workspace.querySelector("[data-photo-editor]");
    const review = workspace.querySelector("[data-photo-review]");
    const scan = workspace.querySelector("[data-scan-photo]");
    const cancel = workspace.querySelector("[data-cancel-photo]");
    const retry = workspace.querySelector("[data-handwriting-retry]");
    const preview = panel.querySelector("[data-ocr-preview]");
    const transcript = preview.querySelector("textarea");
    const insert = preview.querySelector("[data-insert-photo]");
    const correct = preview.querySelector("[data-correct-photo]");
    const suggestion = preview.querySelector("[data-ocr-suggestion]");
    const proposed = suggestion?.querySelector("textarea");
    const useSuggestion = suggestion?.querySelector("[data-use-suggestion]");
    const status = panel.querySelector("[role=status]");
    let request = 0;
    let loading = false;
    let controller;
    let photo;
    let photoUrl;
    let draftId;
    let correcting = false;

    function clearSuggestion() {
      if (!suggestion) return;
      suggestion.hidden = true;
      proposed.value = "";
      correct.disabled = correcting || !transcript.value.trim();
    }

    function reset() {
      request++;
      controller?.abort();
      controller = undefined;
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = photo = undefined;
      loading = false;
      workspace.hidden = true;
      editorHost.replaceChildren();
      review.replaceChildren();
      scan.textContent = "Scan photo text";
      scan.disabled = retry.disabled = transcript.readOnly = false;
      retry.checked = false;
      fileInput.value = "";
      transcript.value = "";
      clearSuggestion();
      preview.hidden = true;
      insert.disabled = true;
      picker.disabled = editor.readOnly || editor.disabled;
      status.textContent = "";
    }

    picker.addEventListener("click", () => {
      if (!editor.readOnly && !editor.disabled) fileInput.click();
    });
    cancel.addEventListener("click", () => {
      reset();
      picker.focus();
    });
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files[0];
      if (!file || editor.readOnly || editor.disabled) return;
      reset();
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || !file.size || file.size > 12 * 1024 * 1024) {
        status.textContent = "Choose a JPG, PNG or WebP photo under 12 MB.";
        return;
      }
      const activeRequest = ++request;
      draftId = getDraftId();
      const url = URL.createObjectURL(file);
      photoUrl = url;
      loading = picker.disabled = true;

      try {
        const { createPhotoEditor } = await import(new URL("photo-editor.mjs", photoTools));
        const prepared = await createPhotoEditor(url, "Answer photo", () => {
          request++;
          review.replaceChildren();
          preview.hidden = true;
          clearSuggestion();
          status.textContent = "Photo updated. Scan again to read the text.";
        });
        if (request !== activeRequest || !panel.isConnected || getDraftId() !== draftId) return;
        photo = prepared;
        editorHost.replaceChildren(photo.root);
        workspace.hidden = false;
        status.textContent = "Crop or rotate the photo if needed, then scan it.";
        scan.focus();
      } catch {
        if (request === activeRequest) {
          reset();
          status.textContent = "This photo could not be opened. Try a clear JPEG or PNG.";
        }
      } finally {
        if (request === activeRequest) {
          loading = false;
          picker.disabled = editor.readOnly || editor.disabled;
        }
      }
    });

    scan.addEventListener("click", async () => {
      if (!photo || loading || controller || getDraftId() !== draftId) return;
      const activeRequest = ++request;
      controller = new AbortController();
      const { signal } = controller;
      const current = () => !signal.aborted && panel.isConnected && request === activeRequest && getDraftId() === draftId;
      const report = message => { if (current()) status.textContent = message; };
      scan.disabled = retry.disabled = picker.disabled = true;
      transcript.readOnly = insert.disabled = true;
      photo.setDisabled(true);
      clearSuggestion();
      if (correct) correct.disabled = true;

      try {
        const { scanPhotos, transcriptOf, renderScanReview } = await import(new URL("scan.mjs", photoTools));
        const { pages, retryFailed } = await scanPhotos([photo.render()], {
          signal, report, retryHandwriting: retry.checked
        });
        if (!current()) return;
        transcript.value = transcriptOf(pages);
        renderScanReview(review, pages);
        preview.hidden = false;
        scan.textContent = "Rescan photo text";
        const message = transcript.value.trim() ? "Check and edit the transcription before adding it to your response." :
          "No text was read. Try a brighter, sharper photo, or type the text below.";
        report(message + (retryFailed ? " The handwriting reader was unavailable." : ""));
      } catch {
        report("Could not scan this photo. Try again or choose a clearer image.");
      } finally {
        if (!signal.aborted) {
          controller = undefined;
          scan.disabled = retry.disabled = picker.disabled = transcript.readOnly = false;
          photo.setDisabled(false);
          insert.disabled = !transcript.value.trim();
          clearSuggestion();
        }
      }
    });

    transcript.addEventListener("input", () => {
      request++;
      clearSuggestion();
      insert.disabled = !transcript.value.trim();
      status.textContent = "";
    });

    correct?.addEventListener("click", async () => {
      const source = transcript.value;
      if (controller || correcting || preview.hidden || !source.trim()) return;
      const activeRequest = ++request;
      const current = () => panel.isConnected && request === activeRequest && getDraftId() === draftId;
      const report = (message) => { if (current()) status.textContent = message; };
      correcting = true;
      clearSuggestion();
      try {
        const corrected = await suggestCorrections(source, report, current);
        if (!current()) return;
        if (corrected === source) {
          report("The local AI found no clear OCR fixes. You can still edit the transcription.");
          return;
        }
        proposed.value = corrected;
        suggestion.hidden = false;
        report("Compare the suggestion with the current transcription and choose whether to use it.");
      } catch (error) {
        report(error instanceof Error && /already working|3,500/.test(error.message)
          ? error.message : "AI corrections could not be completed. You can still edit the transcription.");
      } finally {
        correcting = false;
        correct.disabled = Boolean(controller) || !transcript.value.trim();
      }
    });

    useSuggestion?.addEventListener("click", () => {
      if (suggestion.hidden || getDraftId() !== draftId) return;
      transcript.value = proposed.value;
      clearSuggestion();
      status.textContent = "Suggested text applied. Check it before adding it to your response.";
      transcript.focus();
    });
    insert.addEventListener("click", () => {
      if (editor.readOnly || editor.disabled || getDraftId() !== draftId || preview.hidden || !transcript.value.trim()) return;
      const existing = editor.value.trimEnd();
      const combined = (existing ? existing + "\n\n" : "") + transcript.value.trim();
      if (editor.maxLength >= 0 && combined.length > editor.maxLength) {
        status.textContent = "The response would exceed " + editor.maxLength.toLocaleString() +
          " characters. Shorten the transcription or your draft, then try again.";
        transcript.focus();
        return;
      }
      editor.value = combined;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      if (getDraftId() !== draftId || editor.readOnly) return;
      reset();
      status.textContent = "Text added to your response.";
      editor.focus();
    });

    return reset;
  }

  return { markup, wire };
})();
