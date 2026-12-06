const setTextWorkerURL = new URL("set-text-narration.js?v=1", document.currentScript.src);
let stopSetTextPlayer = () => {};

function setTextLabel(guide, entry) {
  if (guide.unit === "Chapter") return `Chapter ${entry[0]}`;
  const [act, scene] = entry[0].split(".");
  return `Act ${act}, Scene ${scene}`;
}

function setTextGuideView(id) {
  const guide = setTextGuides[id];
  const drama = guide.unit === "Scene";
  const entries = guide.entries;
  const listTitle = drama ? "Scene-by-scene summaries" : "Chapter-by-chapter summaries";
  const cards = (rows) => `<dl class="set-text-cards">${rows.map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
  return `<section class="panel set-text-film ${drama ? "set-text-drama" : ""}" data-set-text-player>
    <h2>Illustrated video guide</h2>
    <div class="set-text-screen">
      <div class="set-text-frame">
        <canvas width="960" height="480" aria-hidden="true"></canvas>
        <div class="set-text-overlay">
          <span data-frame-number></span>
          <h3 data-frame-title></h3>
          <p data-frame-focus></p>
        </div>
      </div>
      <p class="set-text-captions" data-captions></p>
    </div>
    <div class="set-text-controls" role="group" aria-label="Video controls">
      <button type="button" class="primary" data-play>Play video</button>
      <button type="button" class="secondary" data-back aria-label="Previous ${guide.unit.toLowerCase()}">←</button>
      <button type="button" class="secondary" data-next aria-label="Next ${guide.unit.toLowerCase()}">→</button>
      <button type="button" class="secondary" data-replay>Replay</button>
      <label class="set-text-jump">Jump to ${guide.unit.toLowerCase()}
        <select data-jump>${entries.map((entry, i) =>
          `<option value="${i}">${setTextLabel(guide, entry)} · ${entry[1]}</option>`).join("")}
        </select>
      </label>
      <label class="set-text-progress">
        <span>Playback position</span>
        <input type="range" data-position min="0" max="1000" value="0" disabled>
        <span data-time>0:00</span>
      </label>
      <label class="set-text-option"><input type="checkbox" data-show-captions checked> Captions</label>
      <label class="set-text-option"><input type="checkbox" data-mute> Play without audio</label>
    </div>
    <p data-film-status role="status" class="set-text-status"></p>
  </section>
  ${panel("Main plot", `<p>${guide.plot}</p>`)}
  ${panel(listTitle, `<div class="set-text-reading">${entries.map((entry, i) => {
    const [, title, , , summary, phrase, analysis, speaker] = entry;
    return `<details>
      <summary><span>${setTextLabel(guide, entry)}</span> ${title}</summary>
      <div class="set-text-notes"><p>${summary}</p>
        <p><strong>${phrase ? "Phrase to analyse" : "Find a phrase to analyse"}</strong>
          ${phrase ? `<q>${phrase}</q>${speaker ? ` <span>(${speaker})</span>` : ""}. ` : ""}
          ${analysis}</p>
        <button type="button" class="secondary" data-watch="${i}">Watch this ${guide.unit.toLowerCase()}</button>
      </div>
    </details>`;
  }).join("")}</div>`)}
  ${panel("Character overview", cards(guide.characters))}
  ${panel("Themes", cards(guide.themes))}
  ${panel("Text references", list(guide.sources.map(([label, url]) => link(url, label))))}`;
}

function wireSetTextPlayer(id) {
  const guide = setTextGuides[id];
  const root = document.querySelector("[data-set-text-player]");
  if (!root) return;
  const find = (selector) => root.querySelector(selector);
  const canvas = find("canvas");
  const view = find(".set-text-frame");
  const number = find("[data-frame-number]");
  const title = find("[data-frame-title]");
  const focus = find("[data-frame-focus]");
  const captions = find("[data-captions]");
  const playButton = find("[data-play]");
  const back = find("[data-back]");
  const next = find("[data-next]");
  const jump = find("[data-jump]");
  const range = find("[data-position]");
  const time = find("[data-time]");
  const status = find("[data-film-status]");
  const showCaptions = find("[data-show-captions]");
  const mute = find("[data-mute]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const cached = new Map();
  const queued = new Map();
  let worker, context, node, currentTrack, captionIndex, frameId;
  let index = 0, offset = 0, started = 0, attempt = 0, playing = false, waiting = false;
  let finished = false, closed = false;

  function sentences(scene) {
    return guide.entries[scene][4].match(/[^.!?]+[.!?]*/g).map((text) => text.trim()).filter(Boolean);
  }

  function stop() {
    attempt += 1;
    if (playing) offset = elapsed();
    playing = false;
    waiting = false;
    cancelAnimationFrame(frameId);
    if (node) {
      node.onended = null;
      node.stop();
      node.disconnect();
      node = null;
    }
  }

  function elapsed() {
    return Math.min(currentTrack.duration, offset + (currentTrack.buffer ? context.currentTime : performance.now() / 1000) - started);
  }

  function timestamp(seconds) {
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  }

  function renderPosition(value) {
    if (!currentTrack) return;
    range.value = Math.round(value / currentTrack.duration * 1000);
    range.setAttribute("aria-valuetext", timestamp(value));
    time.textContent = `${timestamp(value)} / ${timestamp(currentTrack.duration)}`;
    const nextCaption = currentTrack.starts.findIndex((start) => start > value);
    const currentCaption = nextCaption > 0 ? nextCaption - 1 : currentTrack.starts.length - 1;
    if (captionIndex !== currentCaption) {
      captionIndex = currentCaption;
      captions.textContent = currentTrack.text[currentCaption];
    }
  }

  function renderScene() {
    const entry = guide.entries[index];
    number.textContent = setTextLabel(guide, entry);
    title.textContent = entry[1];
    focus.textContent = entry[3];
    setTextArt.paint(canvas, entry[2], guide.unit === "Scene");
    captions.textContent = sentences(index)[0];
    captionIndex = undefined;
    jump.value = String(index);
    back.disabled = index === 0;
    next.disabled = index === guide.entries.length - 1;
    range.disabled = !currentTrack;
    range.value = "0";
    time.textContent = "0:00";
    renderPosition(offset);
  }

  function updateButton() {
    playButton.textContent = playing ? "Pause" : waiting ? "Cancel loading" : finished ? "Play again" : offset ? "Resume" : "Play video";
  }

  function resetWorker(message) {
    worker?.terminate();
    worker = null;
    for (const request of queued.values()) request.reject(new Error(message));
    queued.clear();
  }

  function getAudioWorker() {
    if (worker) return worker;
    worker = new Worker(setTextWorkerURL, { type: "module" });
    worker.onmessage = ({ data }) => {
      const request = queued.get(data.index);
      if (!request) return;
      if (data.progress) {
        if (waiting && index === data.index) status.textContent = data.progress;
        return;
      }
      queued.delete(data.index);
      if (data.error) {
        request.reject(new Error(data.error));
        return;
      }
      const text = sentences(data.index);
      const buffer = context.createBuffer(1, data.audio.length, data.sampleRate);
      buffer.copyToChannel(data.audio, 0);
      const track = { buffer, text, starts: data.starts, duration: buffer.duration };
      cached.set(data.index, track);
      if (cached.size > 5) cached.delete(cached.keys().next().value);
      request.resolve(track);
    };
    worker.onerror = () => resetWorker("Narration worker could not start.");
    return worker;
  }

  function prepare(scene) {
    if (cached.has(scene)) return Promise.resolve(cached.get(scene));
    if (queued.has(scene)) return queued.get(scene).promise;
    const reader = getAudioWorker();
    const request = {};
    request.promise = new Promise((resolve, reject) => Object.assign(request, { resolve, reject }));
    queued.set(scene, request);
    reader.postMessage({ index: scene, text: sentences(scene) });
    return request.promise;
  }

  function silentTrack() {
    const text = sentences(index);
    let duration = 0;
    const starts = text.map((sentence) => {
      const start = duration;
      duration += Math.max(2.5, sentence.split(/\s+/).length / 2.8);
      return start;
    });
    return { text, starts, duration };
  }

  function endScene() {
    stop();
    if (closed) return;
    if (index < guide.entries.length - 1) {
      select(index + 1, true);
    } else {
      finished = true;
      updateButton();
      renderPosition(currentTrack.duration);
    }
  }

  function animate() {
    if (!playing) return;
    const value = elapsed();
    renderPosition(value);
    if (!reducedMotion.matches) setTextArt.paint(canvas, guide.entries[index][2], guide.unit === "Scene", value);
    if (value >= currentTrack.duration) endScene();
    else frameId = requestAnimationFrame(animate);
  }

  async function play() {
    if (waiting || playing) {
      stop();
      status.textContent = "";
      updateButton();
      return;
    }
    if (finished) select(0, false);
    const ticket = ++attempt;
    try {
      if (!mute.checked) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        context ||= new Audio();
        await context.resume();
      }
      if (closed || ticket !== attempt) return;
      waiting = true;
      status.textContent = mute.checked ? "" : "Preparing narration…";
      updateButton();
      const track = mute.checked ? silentTrack() : await prepare(index);
      if (closed || ticket !== attempt) return;
      waiting = false;
      currentTrack = track;
      if (offset >= track.duration) offset = 0;
      range.disabled = false;
      status.textContent = "";
      if (!mute.checked) {
        node = context.createBufferSource();
        node.buffer = track.buffer;
        node.connect(context.destination);
        node.onended = endScene;
        started = context.currentTime;
        node.start(0, offset);
        if (index < guide.entries.length - 1) void prepare(index + 1).catch(() => {});
      } else {
        started = performance.now() / 1000;
      }
      playing = true;
      updateButton();
      animate();
    } catch {
      if (closed || ticket !== attempt) return;
      stop();
      status.textContent = "Narration is unavailable. Retry Play video or select Play without audio.";
      updateButton();
    }
  }

  function select(scene, continuePlaying) {
    stop();
    index = scene;
    offset = 0;
    finished = false;
    currentTrack = mute.checked ? silentTrack() : cached.get(scene);
    status.textContent = "";
    renderScene();
    updateButton();
    if (continuePlaying) void play();
  }

  playButton.onclick = play;
  back.onclick = () => select(index - 1, playing || waiting);
  next.onclick = () => select(index + 1, playing || waiting);
  find("[data-replay]").onclick = () => select(index, true);
  jump.onchange = () => select(Number(jump.value), playing || waiting);
  showCaptions.onchange = () => { captions.hidden = !showCaptions.checked; };
  mute.onchange = () => {
    const resume = playing || waiting;
    select(index, resume);
  };
  let resumeAfterSeek = false;
  range.oninput = () => {
    const requested = Number(range.value) / 1000 * currentTrack.duration;
    resumeAfterSeek ||= playing;
    stop();
    offset = requested;
    finished = false;
    renderPosition(offset);
    updateButton();
  };
  range.onchange = () => {
    if (resumeAfterSeek) void play();
    resumeAfterSeek = false;
  };
  view.onclick = play;
  document.querySelectorAll("[data-watch]").forEach((button) => {
    button.onclick = () => {
      root.scrollIntoView({ block: "start" });
      playButton.focus({ preventScroll: true });
      select(Number(button.dataset.watch), true);
    };
  });

  renderScene();
  stopSetTextPlayer = () => {
    closed = true;
    stop();
    resetWorker("Video closed.");
    if (context) void context.close();
    stopSetTextPlayer = () => {};
  };
}
