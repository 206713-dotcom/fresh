function screenshotReaderView() {
  if (location.origin !== "http://127.0.0.1:8765") return "";
  return `<details class="marking-panel" id="screenshot-reader">
    <summary>Read a screenshot with Ollama</summary>
    <p>Choose a PNG, JPEG or WebP up to 8 MB. Ollama processes it on this computer. Review the transcription before adding it to your response.</p>
    <label for="screenshot-file">Screenshot</label>
    <input id="screenshot-file" type="file" accept="image/png,image/jpeg,image/webp">
    <div class="actions"><button id="read-screenshot" class="secondary" type="button" disabled>Transcribe screenshot</button></div>
    <p id="screenshot-status" role="status"></p>
    <div id="transcription-review" hidden>
      <label for="screenshot-transcript">Edit the transcription</label>
      <textarea id="screenshot-transcript" rows="6"></textarea>
      <div class="actions"><button id="append-transcript" class="primary" type="button">Add to response</button></div>
    </div>
  </details>`;
}

function wireScreenshotReader(editor, saveDraft) {
  const reader = $("#screenshot-reader");
  if (!reader) return () => {};
  const input = $("#screenshot-file");
  const read = $("#read-screenshot");
  const status = $("#screenshot-status");
  const review = $("#transcription-review");
  const transcript = $("#screenshot-transcript");
  const append = $("#append-transcript");
  let request;

  function clearReview() {
    request?.abort();
    request = null;
    review.hidden = true;
    transcript.value = "";
    status.textContent = "";
    read.disabled = !input.files.length;
  }

  input.onchange = clearReview;
  transcript.oninput = () => { append.disabled = !transcript.value.trim(); };
  read.onclick = async () => {
    const file = input.files[0];
    if (!file) return;
    clearReview();
    if (file.size > 8 * 1024 * 1024 || !file.size) {
      status.textContent = "Choose a screenshot between 1 byte and 8 MB.";
      return;
    }
    const controller = new AbortController();
    request = controller;
    read.disabled = true;
    status.textContent = "Ollama is reading the screenshot…";
    try {
      const response = await fetch("/api/screenshot-transcription", {
        method: "POST", body: file, signal: controller.signal,
        headers: {"Content-Type": file.type}
      });
      const result = await response.json();
      if (request !== controller || !reader.isConnected) return;
      if (!response.ok) {
        status.textContent = result.error;
        return;
      }
      transcript.value = result.text;
      append.disabled = !transcript.value.trim();
      review.hidden = false;
      status.textContent = "Transcription ready to review.";
    } catch {
      if (request === controller && reader.isConnected) {
        status.textContent = "Fresh could not reach the local screenshot reader. Check the local server and try again.";
      }
    } finally {
      if (request === controller) {
        request = null;
        read.disabled = false;
      }
    }
  };

  append.onclick = () => {
    const text = transcript.value.trim();
    if (!text) return;
    editor.value = editor.value.trim() ? editor.value.trimEnd() + "\n\n" + text : text;
    saveDraft();
    input.value = "";
    clearReview();
    status.textContent = "Transcription added to your response.";
    editor.focus();
  };

  return () => {
    input.value = "";
    clearReview();
    reader.open = false;
  };
}
