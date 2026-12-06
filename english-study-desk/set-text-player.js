const setTextWorkerURL = new URL("set-text-narration.js?v=shots-1", document.currentScript.src);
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
      <div class="set-text-shots" data-shots role="group" aria-label="Video sections"></div>
      <label class="set-text-progress">
        <span>Playback position</span>
        <input type="range" data-position min="0" max="1000" value="0">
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
        <details class="set-text-transcript"><summary>Video transcript</summary>
          ${setTextStoryboards[id][entry[0]].map(([, , heading, text]) =>
            `<p><strong>${heading}</strong>${text}</p>`).join("")}
        </details>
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
  const shotList = find("[data-shots]");
  const time = find("[data-time]");
  const status = find("[data-film-status]");
  const showCaptions = find("[data-show-captions]");
  const mute = find("[data-mute]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const drama = guide.unit === "Scene";
  const cached = new Map();
  const queued = new Map();
  const timings = new Map();
  const chapters = guide.entries.map((entry) =>
    setTextStoryboards[id][entry[0]].map((art, shotIndex) => {
      const text = art[3].split(/(?<=[.!?])\s+/);
      const key = entry[0] + "/" + shotIndex;
      let duration = 0;
      const starts = text.map((sentence) => {
        const start = duration;
        duration += sentence.split(/\s+/).length / 2.45 + .35;
        return start;
      });
      return { key, art, silent: { text, starts, duration } };
    }));
  const shotsByKey = new Map(chapters.flat().map((shot) => [shot.key, shot]));
  let worker, context, node, currentTrack, captionIndex, frameId;
  let chapter = 0, shotIndex = 0, offset = 0, started = 0, attempt = 0;
  let playing = false, waiting = false, finished = false, closed = false, resumeAfterSeek = false;
  let lastPaint = -Infinity;

  const shots = () => chapters[chapter];
  const shot = () => shots()[shotIndex];
  const clock = () => currentTrack?.buffer ? context.currentTime : performance.now() / 1000;
  const elapsed = () => Math.min(currentTrack.duration, offset + Math.max(0, clock() - started));
  const durationOf = (item) => mute.checked ? item.silent.duration : timings.get(item.key) ?? item.silent.duration;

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

  function timestamp(seconds) {
    const value = Math.floor(seconds);
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
  }

  function paint(value) {
    if (reducedMotion.matches) {
      setTextArt.paint(canvas, shot().art, drama, 0, .55);
      return;
    }
    const { art, silent } = shot();
    const track = currentTrack || silent;
    const duration = track.duration;
    const cue = art[4];
    // Anchor important gestures to the sentence that describes them.
    const pivot = cue === undefined ? duration / 2 :
      (track.starts[cue] + (track.starts[cue + 1] ?? duration)) / 2;
    const progress = value <= pivot ? .5 * value / pivot :
      .5 + .5 * (value - pivot) / (duration - pivot);
    setTextArt.paint(canvas, art, drama, value, Math.min(1, progress));
  }

  function renderPosition(value) {
    const durations = shots().map(durationOf);
    const total = durations.reduce((sum, length) => sum + length, 0);
    const position = Math.min(value, durations[shotIndex]) +
      durations.slice(0, shotIndex).reduce((sum, length) => sum + length, 0);
    const display = timestamp(position) + " / " + timestamp(total);
    range.value = Math.round(position / total * 1000);
    if (time.textContent !== display) {
      range.setAttribute("aria-valuetext", timestamp(position));
      time.textContent = display;
    }
    const track = currentTrack || shot().silent;
    const nextCaption = track.starts.findIndex((start) => start > value);
    const currentCaption = nextCaption < 0 ? track.starts.length - 1 : Math.max(0, nextCaption - 1);
    if (captionIndex !== currentCaption) {
      captionIndex = currentCaption;
      captions.textContent = track.text[currentCaption];
    }
  }

  function renderScene(chapterChanged) {
    const entry = guide.entries[chapter];
    number.textContent = setTextLabel(guide, entry);
    title.textContent = entry[1];
    focus.textContent = shot().art[2];
    if (chapterChanged) {
      jump.value = String(chapter);
      back.disabled = chapter === 0;
      next.disabled = chapter === chapters.length - 1;
      shotList.replaceChildren(...shots().map(({ art }, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = art[2];
        button.onclick = () => select(chapter, i, playing || waiting);
        return button;
      }));
    }
    [...shotList.children].forEach((button, i) => {
      if (shotIndex === i) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    captionIndex = undefined;
    paint(offset);
    renderPosition(offset);
  }

  function updateButton() {
    playButton.textContent = playing ? "Pause" : waiting ? "Cancel loading" : finished ? "Play again" : offset ? "Resume" : "Play video";
  }

  function resetWorker(message) {
    worker?.terminate();
    worker = null;
    for (const request of queued.values()) {
      clearTimeout(request.timeout);
      request.reject(new Error(message));
    }
    queued.clear();
  }

  function getAudioWorker() {
    if (worker) return worker;
    worker = new Worker(setTextWorkerURL, { type: "module" });
    worker.onmessage = ({ data }) => {
      const request = queued.get(data.index);
      if (!request) return;
      if (data.progress) {
        if (waiting && shot().key === data.index) status.textContent = data.progress;
        return;
      }
      queued.delete(data.index);
      clearTimeout(request.timeout);
      try {
        if (data.error) throw new Error(data.error);
        const buffer = context.createBuffer(1, data.audio.length, data.sampleRate);
        buffer.copyToChannel(data.audio, 0);
        const track = { buffer, text: shotsByKey.get(data.index).silent.text, starts: data.starts, duration: buffer.duration };
        timings.set(data.index, track.duration);
        cached.set(data.index, track);
        if (cached.size > 8) cached.delete(cached.keys().next().value);
        request.resolve(track);
      } catch (error) {
        request.reject(error);
      }
    };
    worker.onerror = () => resetWorker("Narration worker could not start.");
    return worker;
  }

  function prepare(item) {
    if (cached.has(item.key)) return Promise.resolve(cached.get(item.key));
    if (queued.has(item.key)) return queued.get(item.key).promise;
    const reader = getAudioWorker();
    const request = {};
    request.promise = new Promise((resolve, reject) => Object.assign(request, { resolve, reject }));
    request.timeout = setTimeout(() => resetWorker("Narration timed out."), 90000);
    queued.set(item.key, request);
    reader.postMessage({ index: item.key, text: item.silent.text });
    return request.promise;
  }

  function advance() {
    if (shotIndex + 1 < shots().length) select(chapter, shotIndex + 1, true);
    else if (chapter + 1 < chapters.length) select(chapter + 1, 0, true);
    else {
      stop();
      finished = true;
      updateButton();
      renderPosition(currentTrack.duration);
    }
  }

  function animate(now = performance.now()) {
    if (!playing) return;
    const value = elapsed();
    renderPosition(value);
    if (!reducedMotion.matches && now - lastPaint >= 32) {
      paint(value);
      lastPaint = now;
    }
    if (value >= currentTrack.duration) advance();
    else frameId = requestAnimationFrame(animate);
  }

  async function play() {
    if (waiting || playing) {
      stop();
      status.textContent = "";
      updateButton();
      return;
    }
    if (finished) select(0, 0, false);
    const ticket = ++attempt;
    try {
      if (!mute.checked) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        context ||= new Audio();
        await context.resume();
      }
      if (closed || ticket !== attempt) return;
      waiting = true;
      status.textContent = mute.checked ? "" : "Preparing narration for this shot…";
      updateButton();
      const track = mute.checked ? shot().silent : await prepare(shot());
      if (closed || ticket !== attempt) return;

      waiting = false;
      currentTrack = track;
      if (offset >= track.duration) offset = 0;
      status.textContent = "";
      captionIndex = undefined;
      started = clock();
      if (track.buffer) {
        node = context.createBufferSource();
        node.buffer = track.buffer;
        node.connect(context.destination);
        node.onended = () => { if (ticket === attempt && playing) advance(); };
        node.start(started, offset);
        const upcoming = shots()[shotIndex + 1] || chapters[chapter + 1]?.[0];
        if (upcoming) void prepare(upcoming).catch(() => {});
      }
      playing = true;
      lastPaint = -Infinity;
      updateButton();
      animate();
    } catch {
      if (closed || ticket !== attempt) return;
      stop();
      status.textContent = "Narration is unavailable. Retry Play video or select Play without audio.";
      updateButton();
    }
  }

  function select(nextChapter, nextShot, continuePlaying, position = 0) {
    stop();
    const chapterChanged = chapter !== nextChapter;
    chapter = nextChapter;
    shotIndex = nextShot;
    offset = position;
    finished = false;
    currentTrack = mute.checked ? shot().silent : cached.get(shot().key);
    status.textContent = "";
    renderScene(chapterChanged);
    updateButton();
    if (continuePlaying) void play();
  }

  playButton.onclick = play;
  back.onclick = () => select(chapter - 1, 0, playing || waiting);
  next.onclick = () => select(chapter + 1, 0, playing || waiting);
  find("[data-replay]").onclick = () => select(chapter, 0, true);
  jump.onchange = () => select(Number(jump.value), 0, playing || waiting);
  showCaptions.onchange = () => { captions.hidden = !showCaptions.checked; };
  mute.onchange = () => {
    const oldTrack = currentTrack || shot().silent;
    const fraction = (playing ? elapsed() : offset) / oldTrack.duration;
    select(chapter, shotIndex, playing || waiting, fraction * durationOf(shot()));
  };
  range.oninput = () => {
    const lengths = shots().map(durationOf);
    let position = Number(range.value) / 1000 * lengths.reduce((a,b) => a + b, 0);
    let slot = 0;
    while (slot + 1 < lengths.length && position >= lengths[slot]) position -= lengths[slot++];
    resumeAfterSeek ||= playing || waiting;
    select(chapter, slot, false, position);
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
      select(Number(button.dataset.watch), 0, true);
    };
  });

  renderScene(true);
  stopSetTextPlayer = () => {
    closed = true;
    stop();
    resetWorker("Video closed.");
    if (context) void context.close();
    stopSetTextPlayer = () => {};
  };
}
