const wireLiteraturePhotoImport = (() => {
  const sdkUrl = "https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/+esm";
  let reader;

  async function readPhoto(file, onReading) {
    reader ??= import(sdkUrl).then(({ PaddleOCR }) => PaddleOCR.create({
      lang: "en",
      ocrVersion: "PP-OCRv6",
      ortOptions: {
        backend: "wasm",
        numThreads: 1,
        wasmPaths: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.26.0/dist/"
      }
    })).catch((error) => {
      reader = undefined;
      throw error;
    });
    const ocr = await reader;
    onReading();
    const [result] = await ocr.predict(file);
    return result.items.map(({ text }) => text.trim()).filter(Boolean).join("\n");
  }

  function wirePhotoImport(panel, editor, getDraftId) {
    const fileInput = panel.querySelector("input[type=file]");
    const read = panel.querySelector("[data-read-photo]");
    const preview = panel.querySelector("[data-ocr-preview]");
    const transcript = preview.querySelector("textarea");
    const insert = preview.querySelector("[data-insert-photo]");
    const correct = preview.querySelector("[data-correct-photo]");
    const suggestion = preview.querySelector("[data-ocr-suggestion]");
    const proposed = suggestion.querySelector("textarea");
    const useSuggestion = suggestion.querySelector("[data-use-suggestion]");
    const status = panel.querySelector("[role=status]");
    let request = 0;
    let busy = false;
    let draftId;
    let correcting = false;

    function clearSuggestion() {
      suggestion.hidden = true;
      proposed.value = "";
      correct.disabled = correcting || !transcript.value.trim();
    }

    function reset() {
      request++;
      fileInput.value = "";
      transcript.value = "";
      clearSuggestion();
      preview.hidden = true;
      insert.disabled = true;
      read.disabled = busy;
      status.textContent = "";
    }

    fileInput.addEventListener("change", () => {
      request++;
      preview.hidden = true;
      transcript.value = "";
      clearSuggestion();
      status.textContent = "";
    });

    read.addEventListener("click", async () => {
      if (busy) return;
      const file = fileInput.files[0];
      if (!file) {
        status.textContent = "Choose a photo first.";
        return;
      }
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 12 * 1024 * 1024) {
        status.textContent = "Choose a JPG, PNG or WebP photo under 12 MB.";
        return;
      }
      const activeRequest = ++request;
      draftId = getDraftId();
      const current = () => panel.isConnected && request === activeRequest && getDraftId() === draftId;
      busy = true;
      read.disabled = true;
      preview.hidden = true;
      transcript.value = "";
      clearSuggestion();
      status.textContent = "Preparing PaddleOCR. The first download may take a moment.";

      try {
        const text = await readPhoto(file, () => {
          if (current()) status.textContent = "Reading your photo on this device…";
        });
        if (!current()) return;
        if (!text.trim()) {
          status.textContent = "No text found. Try a brighter, sharper photo of one page.";
          return;
        }
        transcript.value = text;
        clearSuggestion();
        insert.disabled = false;
        preview.hidden = false;
        status.textContent = "Check the transcription before adding it to your response.";
      } catch {
        if (current()) status.textContent = "Could not read this photo. Check your connection for the model download or try a different image.";
      } finally {
        busy = false;
        read.disabled = false;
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
      if (correcting || preview.hidden || !source.trim()) return;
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
        correct.disabled = !transcript.value.trim();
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
