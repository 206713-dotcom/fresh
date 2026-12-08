const setTextMedia = "https://raw.githubusercontent.com/206713-dotcom/fresh/d8d79bc9588c54f1891b5a0a9d5d456733b3550b/.literature-narration/clear-voice/";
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
      </div>
      <div class="set-text-shot-label">
        <span data-frame-number></span>
        <span data-frame-focus></span>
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
      <label>Playback speed <select data-playback-rate><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>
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
        <details class="set-text-transcript"><summary>Study-guide narration transcript</summary>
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
  const speed = find("[data-playback-rate]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const drama = guide.unit === "Scene";
  const audio = new Audio();
  audio.preload = "auto";
  const warmed = new Map();
  const chapters = guide.entries.map((entry) => {
    const shots = setTextStoryboards[id][entry[0]];
    const recording = setTextRecordings[id][entry[0]];
    const starts = [];
    const cues = [];
    let duration = 0;
    recording.points.forEach((part, i) => {
      starts.push(duration);
      const sentences = shots[i][3].split(/(?<=[.!?])\s+/);
      part.starts.forEach((offset, j) => cues.push({ start: duration + offset, text: sentences[j] }));
      duration += part.duration;
    });
    return { shots, parts: recording.points, cues, starts, duration, url: setTextMedia + recording.key + ".mp3" };
  });

  let chapter = 0, position = 0, anchor = 0, ticket = 0, frameId, prefetch;
  let narrated = false, playing = false, starting = false, closed = false, finished = false, resumeSeek = false, failed = false;
  const studyKey = "fresh-workspace:literature:narration:" + id;
  let restored;
  try { restored = JSON.parse(localStorage.getItem(studyKey)); } catch {}
  const speeds = [.75, 1, 1.25, 1.5];
  let rate = speeds.includes(restored?.rate) ? restored.rate : 1;
  speed.value = String(rate);
  audio.playbackRate = rate;
  let lastSavedSecond = -1;
  function savePosition(value = elapsed()) {
    try { localStorage.setItem(studyKey, JSON.stringify({ chapter, position:value, rate })); } catch {}
  }
  let activeShot = -1, activeCue = -1, lastPaint = -Infinity;
  const lesson = () => chapters[chapter];
  const now = () => performance.now() / 1000;
  const latestIndex = (items, value, start) => {
    const next = items.findIndex((item) => start(item) > value);
    return next < 0 ? items.length - 1 : Math.max(0, next - 1);
  };

  function elapsed() {
    if (!playing) return position;
    const value = narrated ? audio.currentTime : (now() - anchor) * rate;
    return Math.min(lesson().duration, value);
  }

  function stop() {
    position = elapsed();
    ticket++;
    playing = starting = false;
    cancelAnimationFrame(frameId);
    audio.pause();
  }

  function timestamp(seconds) {
    const value = Math.floor(seconds);
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
  }

  function updateButton() {
    playButton.textContent = playing ? "Pause" : starting ? "Cancel loading" : finished ? "Play again" : position ? "Resume" : "Play video";
  }

  function draw(value) {
    const { shots, parts, starts } = lesson();
    const art = shots[activeShot];
    const current = parts[activeShot];
    const offset = Math.max(0, value - starts[activeShot]);
    const cue = art[4];
    const pivot = cue === undefined ? current.duration / 2 :
      (current.starts[cue] + (current.starts[cue + 1] ?? current.duration)) / 2;
    const progress = offset <= pivot ? .5 * offset / pivot :
      .5 + .5 * (offset - pivot) / (current.duration - pivot);
    const cueStart = current.starts[cue] ?? 0;
    const cueEnd = current.starts[cue + 1] ?? current.duration;
    const effectProgress = cue === undefined ? progress : (offset - cueStart) / (cueEnd - cueStart);
    const unit = guide.entries[chapter][0];
    const nextBeat = current.starts[1];
    const secondBeat = nextBeat === undefined ? 0 :
      Math.min(1, Math.max(0, (offset - nextBeat) / ((current.starts[2] ?? current.duration) - nextBeat)));
    setTextArt.paint(canvas, drama, reducedMotion.matches ? 0 : offset,
      reducedMotion.matches ? .58 : progress, unit, activeShot,
      reducedMotion.matches ? .67 : Math.min(1, Math.max(0, effectProgress)),
      reducedMotion.matches ? 0 : secondBeat);
  }

  function renderPosition(value, repaint = false) {
    const { starts, cues, duration, shots } = lesson();
    const shot = latestIndex(starts, value, (start) => start);
    const cue = latestIndex(cues, value, (item) => item.start);
    if (shot !== activeShot) {
      activeShot = shot;
      focus.textContent = shots[shot][2];
      [...shotList.children].forEach((button, i) => {
        if (i === shot) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      repaint = true;
    }
    if (cue !== activeCue) {
      activeCue = cue;
      captions.textContent = cues[cue].text;
    }
    range.value = Math.round(value / duration * 1000);
    const display = timestamp(value) + " / " + timestamp(duration);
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
    jump.value = String(chapter);
    back.disabled = chapter === 0;
    next.disabled = chapter === chapters.length - 1;
    shotList.replaceChildren(...lesson().shots.map((shot, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = shot[2];
      button.onclick = () => seek(lesson().starts[i], playing || starting);
      return button;
    }));
    activeShot = activeCue = -1;
    renderPosition(position, true);
  }

  function loadChapter() {
    if (prefetch?.chapter !== chapter + 1) {
      prefetch?.controller.abort();
      prefetch = null;
    }
    failed = false;
    audio.src = warmed.get(chapter) || lesson().url;
    audio.playbackRate = rate;
    audio.load();
    // A loaded blob remains valid for the selected audio element until it is replaced.
    for (const [index, url] of warmed) {
      if (index >= chapter && index <= chapter + 1) continue;
      URL.revokeObjectURL(url);
      warmed.delete(index);
    }
  }

  function warmNext() {
    const index = chapter + 1;
    if (!chapters[index] || warmed.has(index) || prefetch?.chapter === index) return;
    const controller = new AbortController();
    prefetch = { chapter: index, controller };
    fetch(chapters[index].url, { signal: controller.signal }).then((response) => {
      if (!response.ok) throw new Error("Narration prefetch failed");
      return response.blob();
    }).then((blob) => {
      if (!closed && !controller.signal.aborted) warmed.set(index, URL.createObjectURL(blob));
    }).catch(() => {}).finally(() => {
      if (prefetch?.controller === controller) prefetch = null;
    });
  }

  function advance() {
    if (chapter + 1 < chapters.length) select(chapter + 1, true);
    else {
      stop();
      position = lesson().duration;
      finished = true;
      renderPosition(position, true);
      updateButton();
    }
  }

  function animate() {
    if (!playing) return;
    const value = elapsed();
    renderPosition(value);
    const seconds = Math.floor(value);
    if (seconds !== lastSavedSecond && seconds % 5 === 0) {
      lastSavedSecond = seconds;
      savePosition(value);
    }
    if (mute.checked && value >= lesson().duration) advance();
    else frameId = requestAnimationFrame(animate);
  }

  function startClock(withNarration) {
    narrated = withNarration;
    starting = false;
    playing = true;
    anchor = now() - position / rate;
    status.textContent = "";
    updateButton();
    animate();
  }

  function failPlayback() {
    stop();
    failed = true;
    status.textContent = "Couldn’t load the narration. Try Play again.";
    updateButton();
  }

  async function play() {
    if (playing || starting) {
      stop();
      savePosition(position);
      status.textContent = "";
      updateButton();
      return;
    }
    if (finished) select(0);
    if (position >= lesson().duration) position = 0;
    if (mute.checked) {
      startClock(false);
      return;
    }
    const id = ++ticket;
    if (failed) loadChapter();
    starting = true;
    updateButton();
    try {
      if (Math.abs(audio.currentTime - position) > .01) audio.currentTime = position;
      await audio.play();
      if (closed || id !== ticket) return;
      startClock(true);
      warmNext();
    } catch {
      if (!closed && id === ticket) failPlayback();
    }
  }

  audio.onwaiting = () => {
    if (starting || (playing && !mute.checked)) status.textContent = "Loading narration…";
  };
  audio.onplaying = () => {
    if (!mute.checked) status.textContent = "";
  };
  audio.onended = () => { if (playing && !mute.checked) advance(); };
  audio.onerror = () => { if (!mute.checked && (starting || playing)) failPlayback(); };

  function select(index, playAfter = false) {
    stop();
    chapter = index;
    position = 0;
    finished = false;
    status.textContent = "";
    loadChapter();
    renderChapter();
    updateButton();
    savePosition(0);
    if (playAfter) void play();
  }

  function seek(value, playAfter) {
    stop();
    position = value;
    finished = false;
    status.textContent = "";
    renderPosition(value, true);
    savePosition(value);
    updateButton();
    if (playAfter) void play();
  }

  speed.onchange = () => {
    const value = elapsed();
    rate = Number(speed.value);
    audio.playbackRate = rate;
    anchor = now() - value / rate;
    savePosition(value);
  };
  playButton.onclick = play;
  back.onclick = () => select(chapter - 1, playing || starting);
  next.onclick = () => select(chapter + 1, playing || starting);
  find("[data-replay]").onclick = () => seek(0, true);
  jump.onchange = () => select(Number(jump.value), playing || starting);
  showCaptions.onchange = () => { captions.hidden = !showCaptions.checked; };
  mute.onchange = () => {
    const restart = playing || starting;
    stop();
    if (restart) void play();
  };
  range.oninput = () => {
    resumeSeek ||= playing || starting;
    seek(Number(range.value) / 1000 * lesson().duration, false);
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

  const chapterToRestore = Number.isInteger(restored?.chapter) && chapters[restored.chapter] ? restored.chapter : 0;
  select(chapterToRestore);
  if (Number.isFinite(restored?.position) && restored.position > 0 && restored.position < lesson().duration) seek(restored.position, false);
  const rememberOnLeave = () => savePosition();
  window.addEventListener("pagehide", rememberOnLeave);
  setTextArt.preload(drama, () => {
    if (!closed) renderPosition(elapsed(), true);
  });
  stopSetTextPlayer = () => {
    closed = true;
    stop();
    savePosition(position);
    window.removeEventListener("pagehide", rememberOnLeave);
    prefetch?.controller.abort();
    audio.removeAttribute("src");
    audio.load();
    for (const url of warmed.values()) URL.revokeObjectURL(url);
    warmed.clear();
    stopSetTextPlayer = () => {};
  };
}
