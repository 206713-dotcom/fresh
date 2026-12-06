const wireLiteraturePhotoImport = (() => {
  const photoTools = new URL('../photo-ocr/', document.currentScript.src);

  function wirePhotoImport(panel, picker, editor, getDraftId) {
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
    const proposed = suggestion.querySelector("textarea");
    const useSuggestion = suggestion.querySelector("[data-use-suggestion]");
    const status = panel.querySelector("[role=status]");
    let request = 0;
    let loading = false;
    let controller;
    let photo;
    let photoUrl;
    let draftId;
    let correcting = false;

    function clearSuggestion() {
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
      picker.disabled = false;
      status.textContent = "";
    }

    picker.addEventListener("click", () => fileInput.click());
    cancel.addEventListener("click", () => {
      reset();
      picker.focus();
    });
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files[0];
      if (!file) return;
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
        if (request === activeRequest) loading = picker.disabled = false;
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
      correct.disabled = true;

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

    correct.addEventListener("click", async () => {
      const source = transcript.value;
      if (controller || correcting || preview.hidden || !source.trim()) return;
      const activeRequest = ++request;
      const current = () => panel.isConnected && request === activeRequest && getDraftId() === draftId;
      const report = (message) => { if (current()) status.textContent = message; };
      correcting = true;
      clearSuggestion();
      try {
        const corrected = await suggestOcrCorrections(source,report,current);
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

    useSuggestion.addEventListener("click", () => {
      if (suggestion.hidden || getDraftId() !== draftId) return;
      transcript.value = proposed.value;
      clearSuggestion();
      status.textContent = "Suggested text applied. Check it before adding it to your response.";
      transcript.focus();
    });
    insert.addEventListener("click", () => {
      if (getDraftId() !== draftId || preview.hidden || !transcript.value.trim()) return;
      const existing = editor.value.trimEnd();
      editor.value = (existing ? existing + "\n\n" : "") + transcript.value.trim();
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      reset();
      status.textContent = "Text added to your response.";
      editor.focus();
    });

    return reset;
  }

  return wirePhotoImport;
})();
