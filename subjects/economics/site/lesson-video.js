/* EcBiz Economics lesson films. Each scene pairs a narrated explanation with a diagram. */
const EconLessonVideo = (() => {
  'use strict';

  const themes = ['155 69% 70%', '194 86% 70%', '34 95% 70%', '248 90% 82%', '167 72% 64%', '341 85% 79%', '47 96% 68%'];
  const captionKey = 'econ.video.captions';
  const featureDiagramIds = new Set([2871, 2872, 2905]);
  const chunk = (text, size) => {
    const words = text.trim().split(/\s+/);
    const lines = [];
    for (let i = 0; i < words.length; i += size) lines.push(words.slice(i, i + size).join(' '));
    return lines;
  };

  // Keep each caption short enough to read on a narrow screen.
  function cues(text) {
    return text.flatMap(p => p.split(/(?<=[.!?])\s+(?=[A-Z“‘\d])/))
      .filter(p => p.trim()).flatMap(p => chunk(p, 28));
  }

  function graphScenes(id) {
    let figures = '';
    if (featureDiagramIds.has(id)) figures += lessonVisual(id);
    if (marketFigures[id]) figures += drawMarket(id, true);
    figures += syllabusVisuals(id);
    const template = document.createElement('template');
    template.innerHTML = figures;
    return Array.from(template.content.querySelectorAll('figure')).flatMap(figure => {
      const caption = figure.querySelector('figcaption');
      const text = (caption?.querySelector('p') || caption)?.textContent.trim();
      const svg = figure.querySelector('svg');
      if (!svg || !text) return [];
      const title = caption.querySelector('strong')?.textContent || 'Reading the diagram';
      svg.querySelectorAll('path[stroke-width="3"]').forEach(path => {
        if (path.hasAttribute('stroke-dasharray')) path.classList.add('ev-shift');
        else {
          path.setAttribute('pathLength', '1');
          path.classList.add('ev-curve');
        }
      });
      return [{ title: title.length < 72 ? title : 'Reading the diagram', text: [text],
        visual: '<div class="ev-graph">' + svg.outerHTML + '</div>' }];
    });
  }

  function buildScenes(lesson) {
    const id = lesson.num;
    const flow = (labels, variant = 'chain') => EconVideoMotion.flow(labels, variant, lesson);
    const [introTitle, ...intro] = explanations[id] || [lesson.title];
    const note = syllabusNotes[id];
    const terms = lessonPoints[id] || foundationPoints[id] || [];
    const lead = flowFigures[id]?.[0] || terms.slice(0, 3).map(([term]) => term);
    const scenes = [{
      title: introTitle, text: intro, visual: flow(lead.length ? lead : [lesson.title], 'overview')
    }];
    if (note?.paragraphs.length) {
      const labels = terms.slice(0, 4).map(([term]) => term);
      scenes.push({ title: note.title, text: note.paragraphs, visual: flow(labels.length ? labels : [note.title], 'concept') });
    }
    scenes.push(...graphScenes(id));
    if (econVideoCases[id]) {
      const [exampleTitle, steps, example] = econVideoCases[id];
      scenes.push({ title: exampleTitle, text: [example], visual: flow(steps) });
    }
    // Many definitions introduce distinctions that the explanatory notes assume.
    for (let i = 0; i < terms.length; i += 4) {
      const group = terms.slice(i, i + 4);
      scenes.push({
        title: group.length === 1 ? group[0][0] : 'Key terms',
        text: group.map(([term, definition]) => term + '. ' + definition),
        visual: flow(group.map(([term]) => term), 'concept')
      });
    }
    return scenes.map(scene => ({ ...scene, cues: cues(scene.text) })).filter(scene => scene.cues.length);
  }

  function drawBackdrop(canvas, chapter, accent) {
    const g = canvas.getContext('2d');
    if (!g) return;
    const W = canvas.width, H = canvas.height;
    g.strokeStyle = 'hsla(' + accent + ' / .62)';
    g.fillStyle = 'hsla(' + accent + ' / .17)';
    g.lineWidth = 3;
    const line = (points, close = false) => {
      g.beginPath();
      points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
      if (close) { g.closePath(); g.fill(); }
      g.stroke();
    };
    const circle = (x, y, radius) => { g.beginPath(); g.arc(x, y, radius, 0, Math.PI * 2); g.fill(); g.stroke(); };
    g.save();
    g.translate(W * .63, H * .13);
    const illustrations = [
      () => {
        line([[0, 90], [260, 90]]);
        line([[40, 90], [40, 35], [92, 35], [92, 90]], true);
        line([[105, 90], [105, 10], [157, 10], [157, 90]], true);
        line([[170, 90], [170, 55], [222, 55], [222, 90]], true);
      },
      () => {
        line([[5, 0], [5, 110], [240, 110]]);
        line([[30, 16], [215, 97]]);
        line([[30, 97], [215, 16]]);
        circle(122, 56, 7);
      },
      () => {
        line([[20, 95], [20, 42], [75, 18], [75, 46], [130, 18], [130, 46], [185, 18], [185, 95]], true);
        for (const x of [49, 101, 153]) line([[x, 64], [x + 16, 64], [x + 16, 78], [x, 78]], true);
      },
      () => {
        line([[20, 42], [115, 2], [210, 42]], true);
        line([[10, 98], [225, 98]]);
        for (const x of [48, 96, 144, 192]) line([[x, 50], [x, 91]]);
      },
      () => {
        line([[20, 103], [20, 18], [220, 18]]);
        line([[35, 98], [80, 75], [119, 84], [171, 63], [215, 35]]);
        for (const [x, y] of [[80, 75], [119, 84], [171, 63], [215, 35]]) circle(x, y, 5);
      },
      () => {
        circle(115, 52, 51);
        g.beginPath(); g.ellipse(115, 52, 22, 51, 0, 0, Math.PI * 2); g.stroke();
        line([[68, 36], [162, 36]]); line([[68, 68], [162, 68]]);
        line([[5, 31], [56, 31], [46, 20]]); line([[225, 77], [174, 77], [184, 88]]);
      },
      () => {
        line([[66, 8], [178, 8], [178, 109], [66, 109]], true);
        for (const y of [32, 55, 78]) {
          line([[79, y], [85, y + 6], [95, y - 5]]);
          line([[103, y], [161, y]]);
        }
      }
    ];
    illustrations[chapter]();
    g.restore();
  }

  function saved(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch {}
  }

  const workerUrl = new URL('lesson-narration-worker.js?v=af-heart-1', document.currentScript.src);
  const pending = new Map();
  const progressListeners = new Set();
  let worker, requestId = 0, downloadProgress = null;
  const preparedLessons = new Map();

  function resetWorker(error) {
    worker?.terminate();
    worker = undefined;
    downloadProgress = null;
    for (const request of pending.values()) {
      clearTimeout(request.timeout);
      request.reject(error);
    }
    pending.clear();
  }

  function requestClip(text) {
    if (!worker) {
      worker = new Worker(workerUrl, { type: 'module' });
      worker.onerror = () => resetWorker(new Error('Could not start the Kokoro narration model.'));
      worker.onmessageerror = () => resetWorker(new Error('Could not read the narration audio.'));
      worker.onmessage = ({ data }) => {
        if (data.type === 'progress') {
          downloadProgress = data.percentage;
          progressListeners.forEach(update => update(downloadProgress));
          return;
        }
        const request = pending.get(data.id);
        if (!request) return;
        if (data.type === 'error') {
          resetWorker(new Error(data.message));
          return;
        }
        clearTimeout(request.timeout);
        pending.delete(data.id);
        request.resolve(data);
      };
    }
    return new Promise((resolve, reject) => {
      const id = ++requestId;
      const timeout = setTimeout(() => resetWorker(new Error('Narration took too long to load.')), 180_000);
      pending.set(id, { resolve, reject, timeout });
      try { worker.postMessage({ id, text }); }
      catch (error) { resetWorker(error); }
    });
  }

  function mount(host, lesson) {
    const scenes = buildScenes(lesson);
    if (!scenes.length) { host.hidden = true; return () => {}; }
    const accent = themes[lesson.topic.i];
    const timeline = scenes.flatMap((scene, index) => scene.cues.map(text => ({
      scene: index, text, ms: Math.max(1900, text.split(/\s+/).length * 400 + 450)
    })));
    const visuals = timeline.map((cue, i) => EconVideoMotion.forCue(
      lesson, scenes[cue.scene], cue.text, timeline[i - 1]?.scene === cue.scene ? timeline[i - 1].text : ''
    ));
    const positions = [0], sceneStarts = [], sceneDurations = [];
    for (const cue of timeline) {
      sceneStarts[cue.scene] ??= positions.at(-1);
      sceneDurations[cue.scene] = (sceneDurations[cue.scene] || 0) + cue.ms;
      positions.push(positions.at(-1) + cue.ms);
    }
    const clock = ms => {
      const sec = Math.floor(ms / 1000);
      return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    };
    const $ = sel => host.querySelector(sel);
    host.innerHTML = `
      <div class="ev-screen" style="--ev-accent:${accent}">
        <canvas width="640" height="200" class="ev-art" aria-hidden="true"></canvas>
        <div class="ev-frame"></div>
        <div class="ev-caption" hidden></div>
      </div>
      <div class="ev-controls" role="group" aria-label="Lesson video playback">
        <button class="ev-play" type="button">Play video</button>
        <button data-ev="restart" type="button">Replay</button>
        <button data-ev="captions" type="button" aria-pressed="false">Subtitles</button>
        <label class="ev-track"><span class="ev-sr">Video position</span>
          <input class="ev-progress" type="range" min="0" max="${timeline.length - 1}" value="0">
          <span class="ev-time" aria-hidden="true"></span>
        </label>
        <p class="ev-status" role="status" hidden></p>
        <button data-ev="silent" type="button" hidden>Continue with subtitles</button>
      </div>`;
    const frame = $('.ev-frame'), playButton = $('.ev-play'), captionsButton = $('[data-ev="captions"]');
    const caption = $('.ev-caption'), progress = $('.ev-progress'), time = $('.ev-time'), status = $('.ev-status');
    const silentButton = $('[data-ev="silent"]');
    drawBackdrop($('.ev-art'), lesson.topic.i, accent);

    let active = false, playing = false, ended = false, captions = saved(captionKey) !== 'off';
    let at = 0, renderedCue = -1, generation = 0, timer = null, motionFrame = 0;
    let cueProgress = 0, readPlaybackTime = null, playbackPositions = positions;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let context, audioReady, source, silent = false, disposed = false;
    let preparation, readyAudio = preparedLessons.get(lesson.num);
    const clips = [];
    if (readyAudio) {
      preparedLessons.delete(lesson.num);
      preparedLessons.set(lesson.num, readyAudio);
    }

    function sayStatus(message) {
      status.textContent = message;
      status.hidden = !message;
    }

    function updateCaptions() {
      captionsButton.setAttribute('aria-pressed', String(captions));
      caption.hidden = !active || ended || (!captions && !silent);
      caption.textContent = active && !ended ? timeline[at].text : '';
    }

    function updateMotion() {
      if (!active) return;
      const cue = timeline[at];
      const withinScene = positions[at] - sceneStarts[cue.scene] + cue.ms * cueProgress;
      const progressInScene = ended ? 1 : withinScene / sceneDurations[cue.scene];
      EconVideoMotion.update(frame, progressInScene, reduceMotion?.matches, ended ? 1 : cueProgress);
    }

    function render() {
      const index = active ? at : -1;
      if (index !== renderedCue || !frame.firstElementChild) {
        renderedCue = index;
        if (index === -1) {
          frame.innerHTML = `<div class="ev-poster"><span>EcBiz Economics</span><h3>${escapeHtml(lesson.title)}</h3>${scenes[0].visual}</div>`;
        } else {
          const section = timeline[index].scene;
          const scene = scenes[section];
          frame.innerHTML = `<div class="ev-scene"><span>${section + 1} / ${scenes.length}</span><h3>${escapeHtml(scene.title)}</h3>${visuals[index].html}</div>`;
        }
        EconVideoMotion.mount(frame, visuals[index]);
      }
      host.classList.toggle('ev-started', active);
      updateMotion();
      playButton.textContent = playing ? 'Pause' : ended ? 'Play again' : active ? 'Resume' : 'Play video';
      captionsButton.disabled = silent;
      progress.value = at;
      const times = silent || !readyAudio ? positions : readyAudio.times;
      progress.setAttribute('aria-valuetext', ended ? 'End' : scenes[timeline[at].scene].title + ', ' + clock(times[at]));
      time.textContent = clock(ended ? times.at(-1) : times[at] + cueProgress * (times[at + 1] - times[at])) +
        ' / ' + (times === positions ? '~' : '') + clock(times.at(-1));
      updateCaptions();
    }

    function syncPlayback(timeInMs) {
      const previous = at;
      while (at < timeline.length - 1 && timeInMs >= playbackPositions[at + 1]) at++;
      while (at > 0 && timeInMs < playbackPositions[at]) at--;
      const length = playbackPositions[at + 1] - playbackPositions[at];
      cueProgress = Math.max(0, Math.min(1, (timeInMs - playbackPositions[at]) / length));
      if (at !== previous) render();
      else if (!reduceMotion?.matches) updateMotion();
    }

    function stopPlayback() {
      generation++;
      clearTimeout(timer);
      if (motionFrame) cancelAnimationFrame(motionFrame);
      motionFrame = 0;
      if (readPlaybackTime) syncPlayback(readPlaybackTime());
      readPlaybackTime = null;
      if (source) {
        source.onended = null;
        source.stop();
        source.disconnect();
        source = null;
      }
    }

    function startPlayback(times, readTime) {
      playbackPositions = times;
      readPlaybackTime = readTime;
      const tick = () => {
        syncPlayback(readTime());
        motionFrame = requestAnimationFrame(tick);
      };
      tick();
    }

    function showPreparation() {
      const label = clips.length
        ? `Preparing narration · ${clips.length} of ${timeline.length} clips ready`
        : downloadProgress === null || downloadProgress === 100
          ? 'Preparing narration…' : `Downloading the voice model · ${downloadProgress}%`;
      sayStatus(label);
      silentButton.hidden = false;
    }

    function prepareNarration() {
      if (readyAudio) return Promise.resolve(readyAudio);
      if (preparation) return preparation;

      preparation = (async () => {
        while (clips.length < timeline.length) {
          if (disposed || !playing || silent) return null;
          const { samples, sampleRate } = await requestClip(timeline[clips.length].text);
          if (disposed) return null;
          if (!samples?.length || !sampleRate || (clips.length && clips[0].sampleRate !== sampleRate)) {
            throw new Error('Unexpected narration audio format.');
          }
          clips.push({ samples, sampleRate });
          if (playing && !silent) showPreparation();
        }

        const rate = clips[0].sampleRate;
        const sampleCount = clips.reduce((total, clip) => total + clip.samples.length, 0);
        const buffer = context.createBuffer(1, sampleCount, rate);
        const times = [0];
        let cursor = 0;
        for (const { samples } of clips) {
          buffer.copyToChannel(samples, 0, cursor);
          cursor += samples.length;
          times.push(cursor / rate * 1000);
        }
        clips.length = 0;
        readyAudio = { buffer, times };
        preparedLessons.set(lesson.num, readyAudio);
        if (preparedLessons.size > 2) preparedLessons.delete(preparedLessons.keys().next().value);
        return readyAudio;
      })().finally(() => { preparation = null; });

      return preparation;
    }

    async function deliver() {
      const token = generation;
      const current = () => token === generation && playing;
      const complete = () => {
        if (!current()) return;
        stopPlayback();
        playing = false;
        ended = true;
        at = timeline.length - 1;
        cueProgress = 1;
        render();
      };
      const startAt = times => times[at] + cueProgress * (times[at + 1] - times[at]);
      if (silent) {
        const offset = startAt(positions);
        const start = performance.now() - offset;
        timer = setTimeout(complete, positions.at(-1) - offset);
        startPlayback(positions, () => performance.now() - start);
        return;
      }

      const reportDownload = () => { if (current()) showPreparation(); };
      if (!readyAudio) {
        showPreparation();
        progressListeners.add(reportDownload);
      }

      try {
        await audioReady;
        if (!current()) return;
        const audio = await prepareNarration();
        if (!current() || !audio) return;

        sayStatus('');
        silentButton.hidden = true;
        const offset = Math.min(startAt(audio.times), audio.times.at(-1) - 1);
        source = context.createBufferSource();
        source.buffer = audio.buffer;
        source.connect(context.destination);
        source.onended = complete;
        const start = context.currentTime - offset / 1000;
        source.start(0, offset / 1000);
        render();
        startPlayback(audio.times, () => (context.currentTime - start) * 1000);
      } catch (error) {
        if (!current()) return;
        stopPlayback();
        playing = false;
        sayStatus('Narration could not load. Press Resume to try again, or continue with subtitles.');
        silentButton.hidden = false;
        render();
        console.warn('EcBiz lesson narration', error);
      } finally {
        progressListeners.delete(reportDownload);
      }
    }

    function play(fromStart = false) {
      stopPlayback();
      if (fromStart || ended) {
        at = cueProgress = 0;
        silent = false;
      }
      active = playing = true;
      ended = false;
      sayStatus('');
      silentButton.hidden = true;
      render();
      if (silent) {
        deliver();
        return;
      }

      // Unlock Web Audio directly from the play button before waiting on the model.
      try {
        context ??= new (window.AudioContext || window.webkitAudioContext)();
        audioReady = context.resume();
      } catch (error) {
        audioReady = Promise.reject(error);
      }
      deliver();
    }

    playButton.onclick = () => {
      if (!playing) { play(); return; }
      playing = false;
      stopPlayback();
      sayStatus('');
      silentButton.hidden = true;
      render();
    };
    $('[data-ev="restart"]').onclick = () => play(true);
    silentButton.onclick = () => {
      silent = true;
      play();
    };
    captionsButton.onclick = () => {
      captions = !captions;
      saved(captionKey, captions ? 'on' : 'off');
      updateCaptions();
    };
    progress.oninput = () => {
      stopPlayback();
      at = Number(progress.value);
      cueProgress = 0;
      active = true;
      ended = false;
      render();
      if (playing) timer = setTimeout(deliver, 180);
    };
    render();
    return () => {
      disposed = true;
      playing = false;
      stopPlayback();
      clips.length = 0;
      context?.close().catch(() => {});
    };
  }

  return { mount, buildScenes };
})();
