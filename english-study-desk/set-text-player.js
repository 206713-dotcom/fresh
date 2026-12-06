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
      <label class="set-text-option">Narration
        <select data-voice>
          <option value="device">Device voice (quick start)</option>
          <option value="economics">Economics voice (buffer first)</option>
        </select>
      </label>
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

  const voice = find("[data-voice]");
  const drama = guide.unit === "Scene";
  const speech = window.speechSynthesis;
  const cached = new Map();
  const queued = new Map();
  const chapters = guide.entries.map((entry) => setTextStoryboards[id][entry[0]].map((art, i) => {
    const text = art[3].split(/(?<=[.!?])\s+/);
    let duration = 0;
    const starts = text.map((sentence) => {
      const start = duration;
      duration += sentence.split(/\s+/).length / 2.45 + .35;
      return start;
    });
    return { key: entry[0] + "/" + i, art, text, starts, duration };
  }));

  function timeline(shots, tracks = shots, buffer) {
    const cues = [];
    const starts = [];
    let duration = 0;
    tracks.forEach((track, i) => {
      starts.push(duration);
      track.starts.forEach((start, j) => cues.push({
        start: duration + start,
        end: duration + (track.starts[j + 1] ?? track.duration),
        text: shots[i].text[j],
      }));
      duration += track.duration;
    });
    return { cues, starts, tracks, duration, buffer };
  }

  const estimated = chapters.map((shots) => timeline(shots));
  let worker, context, source, preparation, frameId, deviceTimer;
  let chapter = 0, position = 0, anchor = 0, ticket = 0, activeShot = -1, activeCue = -1;
  let playing = false, pending = false, closed = false, finished = false, resumeSeek = false;
  let track = estimated[chapter], lastPaint = -Infinity;
  let utterances = [], currentUtterance = -1, deviceAnchor = 0;

  const mode = () => mute.checked ? "silent" : voice.value;
  const now = () => performance.now() / 1000;
  const clock = () => track.buffer ? context.currentTime : now();
  const latestIndex = (items, value, start) => {
    const next = items.findIndex((item) => start(item) > value);
    return next < 0 ? items.length - 1 : Math.max(0, next - 1);
  };

  function elapsed() {
    if (!playing) return position;
    if (utterances.length) {
      if (currentUtterance < 0) return position;
      const cue = track.cues[currentUtterance];
      return Math.min(cue.end - .001, cue.start + Math.max(0, now() - deviceAnchor));
    }
    return Math.min(track.duration, clock() - anchor);
  }

  function stop() {
    position = elapsed();
    ticket++;
    playing = pending = false;
    cancelAnimationFrame(frameId);
    clearTimeout(deviceTimer);
    if (source) {
      source.onended = null;
      source.stop();
      source.disconnect();
      source = null;
    }
    if (utterances.length) {
      utterances = [];
      currentUtterance = -1;
      speech.cancel();
    }
  }

  function timestamp(seconds) {
    const value = Math.floor(seconds);
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
  }

  function updateButton() {
    playButton.textContent = playing ? "Pause" : pending ? "Cancel loading" : finished ? "Play again" : position ? "Resume" : "Play video";
  }

  function draw(value) {
    const art = chapters[chapter][activeShot].art;
    const current = track.tracks[activeShot];
    const offset = Math.max(0, value - track.starts[activeShot]);
    const cue = art[4];
    const pivot = cue === undefined ? current.duration / 2 :
      (current.starts[cue] + (current.starts[cue + 1] ?? current.duration)) / 2;
    const progress = offset <= pivot ? .5 * offset / pivot :
      .5 + .5 * (offset - pivot) / (current.duration - pivot);
    setTextArt.paint(canvas, art, drama, reducedMotion.matches ? 0 : offset,
      reducedMotion.matches ? .55 : Math.min(1, progress));
  }

  function renderPosition(value, repaint = false) {
    const shot = latestIndex(track.starts, value, (start) => start);
    const cue = latestIndex(track.cues, value, (item) => item.start);
    if (shot !== activeShot) {
      activeShot = shot;
      focus.textContent = chapters[chapter][shot].art[2];
      [...shotList.children].forEach((button, i) => {
        if (i === shot) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      repaint = true;
    }
    if (cue !== activeCue) {
      activeCue = cue;
      captions.textContent = track.cues[cue].text;
    }
    range.value = Math.round(value / track.duration * 1000);
    const display = timestamp(value) + " / " + timestamp(track.duration);
    if (time.textContent !== display) {
      range.setAttribute("aria-valuetext", timestamp(value));
      time.textContent = display;
    }
    if (repaint || (!reducedMotion.matches && now() - lastPaint >= .032)) {
      draw(value);
      lastPaint = now();
    }
  }

  function renderChapter() {
    const entry = guide.entries[chapter];
    number.textContent = setTextLabel(guide, entry);
    title.textContent = entry[1];
    jump.value = String(chapter);
    back.disabled = chapter === 0;
    next.disabled = chapter === chapters.length - 1;
    shotList.replaceChildren(...chapters[chapter].map(({ art }, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = art[2];
      button.onclick = () => seek(track.starts[i], playing || pending);
      return button;
    }));
    activeShot = activeCue = -1;
    renderPosition(position, true);
  }

  function advance() {
    if (chapter + 1 < chapters.length) select(chapter + 1, true);
    else {
      stop();
      position = track.duration;
      finished = true;
      renderPosition(position, true);
      updateButton();
    }
  }

  function animate() {
    if (!playing) return;
    const value = elapsed();
    renderPosition(value);
    if (!utterances.length && value >= track.duration) advance();
    else frameId = requestAnimationFrame(animate);
  }

  function resetWorker(message) {
    worker?.terminate();
    worker = null;
    for (const request of queued.values()) request.reject(new Error(message));
    queued.clear();
  }

  function prepareChapter(index) {
    if (cached.has(index)) return Promise.resolve(cached.get(index));
    if (preparation?.index === index) return preparation.promise;
    if (preparation) resetWorker("Changed chapter.");
    if (!worker) {
      worker = new Worker(setTextWorkerURL, { type: "module" });
      worker.onerror = () => resetWorker("Narration worker could not start.");
      worker.onmessage = ({ data }) => {
        const request = queued.get(data.index);
        if (!request) return;
        if (data.progress) {
          if (chapter === request.chapter && mode() === "economics" && pending) status.textContent = data.progress;
          return;
        }
        queued.delete(data.index);
        if (data.error) request.reject(new Error(data.error));
        else request.resolve(data);
      };
    }

    let completed = 0;
    const jobs = chapters[index].map((shot) => new Promise((resolve, reject) => {
      queued.set(shot.key, { chapter: index, resolve, reject });
      worker.postMessage({ index: shot.key, text: shot.text });
    }).then((part) => {
      completed++;
      if (pending && chapter === index && mode() === "economics") {
        status.textContent = `Buffering Economics voice (${completed}/${chapters[index].length})…`;
      }
      return part;
    }));

    const deadline = setTimeout(() => resetWorker("Narration timed out."), 120000);
    const promise = Promise.all(jobs).then((parts) => {
      const rate = parts[0].sampleRate;
      const frames = parts.reduce((sum, part) => sum + part.audio.length, 0);
      const buffer = context.createBuffer(1, frames, rate);
      let offset = 0;
      const tracks = parts.map((part) => {
        buffer.copyToChannel(part.audio, 0, offset);
        offset += part.audio.length;
        return { starts: part.starts, duration: part.audio.length / rate };
      });
      const ready = timeline(chapters[index], tracks, buffer);
      cached.set(index, ready);
      if (cached.size > 4) cached.delete(cached.keys().next().value);
      return ready;
    }).finally(() => {
      clearTimeout(deadline);
      if (preparation?.promise === promise) preparation = null;
    });
    preparation = { index, promise };
    return promise;
  }

  function speechError(id) {
    if (id !== ticket) return;
    stop();
    status.textContent = "Device narration is unavailable. Choose Economics voice or play without audio.";
    updateButton();
  }

  function playDevice(id) {
    if (!speech || !window.SpeechSynthesisUtterance) {
      speechError(id);
      return;
    }
    const voices = speech.getVoices();
    const preferred = voices.find((item) => item.localService && item.lang === "en-US") ||
      voices.find((item) => item.localService && /^en\b/i.test(item.lang));
    const first = latestIndex(track.cues, position, (item) => item.start);
    position = track.cues[first].start;
    status.textContent = "Starting device narration…";
    pending = true;
    updateButton();
    utterances = track.cues.slice(first).map((cue, i) => {
      const utterance = new window.SpeechSynthesisUtterance(cue.text);
      utterance.lang = preferred?.lang || "en-US";
      if (preferred) utterance.voice = preferred;
      utterance.onstart = () => {
        if (id !== ticket) return;
        clearTimeout(deviceTimer);
        deviceAnchor = now();
        currentUtterance = first + i;
        if (!playing) {
          status.textContent = "";
          pending = false;
          playing = true;
          updateButton();
          animate();
        }
      };
      utterance.onerror = () => speechError(id);
      utterance.onend = () => {
        if (id !== ticket || !playing) return;
        if (first + i === track.cues.length - 1) advance();
        else if (currentUtterance === first + i) deviceTimer = setTimeout(() => speechError(id), 8000);
      };
      return utterance;
    });
    deviceTimer = setTimeout(() => speechError(id), 8000);
    utterances.forEach((utterance) => speech.speak(utterance));
  }

  async function play() {
    if (playing || pending) {
      stop();
      status.textContent = "";
      updateButton();
      return;
    }
    if (finished) select(0, false);
    if (position >= track.duration) position = 0;
    const id = ++ticket;
    if (mode() === "device") {
      playDevice(id);
      return;
    }
    try {
      if (mode() === "economics") {
        const Audio = window.AudioContext || window.webkitAudioContext;
        context ||= new Audio();
        const fraction = position / track.duration;
        pending = true;
        status.textContent = "Buffering Economics voice…";
        updateButton();
        await context.resume();
        if (closed || id !== ticket) return;
        track = await prepareChapter(chapter);
        if (closed || id !== ticket) return;
        position = fraction * track.duration;
        source = context.createBufferSource();
        source.buffer = track.buffer;
        renderPosition(position, true);
        source.connect(context.destination);
        source.onended = () => { if (id === ticket && playing) advance(); };
        source.start(0, position);
        if (chapter + 1 < chapters.length) void prepareChapter(chapter + 1).catch(() => {});
      }
      anchor = clock() - position;
      pending = false;
      playing = true;
      status.textContent = "";
      updateButton();
      animate();
    } catch {
      if (closed || id !== ticket) return;
      stop();
      status.textContent = "Economics narration is unavailable. Select Device voice for quick playback.";
      updateButton();
    }
  }

  function select(index, playAfter = false) {
    stop();
    if (preparation && preparation.index !== index) {
      preparation = null;
      resetWorker("Changed chapter.");
    }
    chapter = index;
    track = mode() === "economics" && cached.has(index) ? cached.get(index) : estimated[index];
    position = 0;
    finished = false;
    status.textContent = "";
    renderChapter();
    updateButton();
    if (playAfter) void play();
  }

  function seek(value, playAfter) {
    stop();
    position = value;
    finished = false;
    status.textContent = "";
    renderPosition(value, true);
    updateButton();
    if (playAfter) void play();
  }

  function changeVoice() {
    const restart = playing || pending;
    stop();
    const fraction = position / track.duration;
    track = mode() === "economics" && cached.has(chapter) ? cached.get(chapter) : estimated[chapter];
    if (mode() !== "economics" && preparation) {
      preparation = null;
      resetWorker("Changed narration mode.");
    }
    seek(fraction * track.duration, restart);
  }

  playButton.onclick = play;
  back.onclick = () => select(chapter - 1, playing || pending);
  next.onclick = () => select(chapter + 1, playing || pending);
  find("[data-replay]").onclick = () => seek(0, true);
  jump.onchange = () => select(Number(jump.value), playing || pending);
  showCaptions.onchange = () => { captions.hidden = !showCaptions.checked; };
  voice.onchange = mute.onchange = changeVoice;
  range.oninput = () => {
    resumeSeek ||= playing || pending;
    seek(Number(range.value) / 1000 * track.duration, false);
  };
  range.onchange = () => {
    if (resumeSeek) void play();
    resumeSeek = false;
  };
  view.onclick = play;
  document.querySelectorAll("[data-watch]").forEach((button) => {
    button.onclick = () => {
      root.scrollIntoView({ block: "start" });
      playButton.focus({ preventScroll: true });
      select(Number(button.dataset.watch), true);
    };
  });

  if (!speech || !window.SpeechSynthesisUtterance) voice.value = "economics";
  renderChapter();
  stopSetTextPlayer = () => {
    closed = true;
    stop();
    resetWorker("Video closed.");
    if (context) void context.close();
    stopSetTextPlayer = () => {};
  };
}
