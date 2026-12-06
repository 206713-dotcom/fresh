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

  const narrationDirectory = new URL('../audio/lesson-narration/', document.currentScript.src);
  const preparedLessons = new Map();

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
        <button class="ev-surface" type="button" aria-label="Play video"></button>
      </div>
      <div class="ev-controls" role="group" aria-label="Lesson video playback">
        <button class="ev-play" type="button">Play video</button>
        <button data-ev="back" type="button" aria-label="Back 10 seconds">−10s</button>
        <button data-ev="forward" type="button" aria-label="Forward 10 seconds">+10s</button>
        <button data-ev="restart" type="button">Replay</button>
        <button data-ev="captions" type="button" aria-pressed="false">Subtitles</button>
        <label class="ev-track"><span class="ev-sr">Video position</span>
          <input class="ev-progress" type="range" min="0" max="${Math.round(positions.at(-1))}" value="0">
          <span class="ev-time" aria-hidden="true"></span>
        </label>
        <p class="ev-status" role="status" hidden></p>
        <button data-ev="silent" type="button" hidden>Continue with subtitles</button>
      </div>`;
    const frame = $('.ev-frame'), playButton = $('.ev-play'), captionsButton = $('[data-ev="captions"]');
    const surface = $('.ev-surface');
    const caption = $('.ev-caption'), progress = $('.ev-progress'), time = $('.ev-time'), status = $('.ev-status');
    const silentButton = $('[data-ev="silent"]');
    drawBackdrop($('.ev-art'), lesson.topic.i, accent);

    let active = false, playing = false, ended = false, captions = saved(captionKey) !== 'off';
    let at = 0, renderedCue = -1, generation = 0, motionFrame = 0;
    let position = 0, cueProgress = 0, readPlaybackTime = null;
    let seekTimer, endTimer, tapTimer, tapSide;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let context, audioReady, source, silent = false;
    let preparation, timingRequest, readyAudio = preparedLessons.get(lesson.num);
    let narrationTimes = readyAudio?.times, times = narrationTimes || positions;
    const narrationRequest = new AbortController();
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

    function updateTimeline() {
      const value = Math.round(position);
      if (progress.valueAsNumber !== value) progress.valueAsNumber = value;
      const total = clock(times.at(-1));
      const elapsed = clock(position);
      const label = elapsed + ' / ' + (times === positions ? '~' : '') + total;
      if (time.textContent !== label) {
        time.textContent = label;
        progress.setAttribute('aria-valuetext', elapsed + ' of ' + total);
      }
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
      surface.setAttribute('aria-label', playButton.textContent);
      captionsButton.disabled = silent;
      updateTimeline();
      updateCaptions();
    }

    function syncPlayback(timeInMs) {
      position = Math.max(0, Math.min(timeInMs, times.at(-1)));
      const previous = at;
      while (at < timeline.length - 1 && position >= times[at + 1]) at++;
      while (at > 0 && position < times[at]) at--;
      cueProgress = (position - times[at]) / (times[at + 1] - times[at]);
      if (at !== previous) render();
      else {
        updateTimeline();
        if (!reduceMotion?.matches) updateMotion();
      }
    }

    function useTiming(nextTimes) {
      times = nextTimes;
      progress.max = Math.round(times.at(-1));
      if (!playing && active && position >= times.at(-1)) ended = true;
      syncPlayback(ended ? times.at(-1) : position);
      render();
    }

    function stopPlayback(capture = true) {
      generation++;
      clearTimeout(seekTimer);
      clearTimeout(endTimer);
      seekTimer = undefined;
      if (motionFrame) cancelAnimationFrame(motionFrame);
      motionFrame = 0;
      if (capture && readPlaybackTime) syncPlayback(readPlaybackTime());
      readPlaybackTime = null;
      if (source) {
        source.onended = null;
        source.stop();
        source.disconnect();
        source = null;
      }
    }

    function startPlayback(readTime) {
      readPlaybackTime = readTime;
      const tick = () => {
        syncPlayback(readTime());
        motionFrame = requestAnimationFrame(tick);
      };
      tick();
    }

    async function load(extension, format) {
      /* MP3 narration lives in the fresh-media repo (keeps Fresh under the GitHub Pages 1 GB limit) */
      const url = extension === '.mp3' ? 'https://junyi-chai.github.io/fresh-media/subjects/economics/audio/lesson-narration/' + lesson.num + '.mp3'
        : new URL(lesson.num + extension, narrationDirectory);
      const response = await fetch(url, { signal: narrationRequest.signal });
      if (!response.ok) throw new Error('Narration download failed: ' + response.status);
      return response[format]();
    }

    function prepareTiming() {
      if (narrationTimes) return Promise.resolve(narrationTimes);
      if (timingRequest) return timingRequest;
      timingRequest = load('.json', 'json').then(async manifest => {
        const { times, signature } = manifest;
        if (!Array.isArray(times) || times.length !== timeline.length + 1 || times[0] !== 0 ||
            !times.every((time, i) => Number.isFinite(time) && (!i || time > times[i - 1]))) {
          throw new Error('The narration timing does not match this lesson.');
        }
        if (window.crypto?.subtle) {
          const cueBytes = new TextEncoder().encode(JSON.stringify(timeline.map(cue => cue.text)));
          const digest = await window.crypto.subtle.digest('SHA-256', cueBytes);
          const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
          if (actual !== signature) throw new Error('The narration script does not match this lesson.');
        }

        narrationTimes = times;
        if (!narrationRequest.signal.aborted && !readPlaybackTime) useTiming(times);
        return times;
      }).finally(() => { timingRequest = null; });
      return timingRequest;
    }

    function prepareNarration() {
      if (readyAudio) return Promise.resolve(readyAudio);
      if (preparation) return preparation;
      preparation = Promise.all([prepareTiming(), load('.mp3', 'arrayBuffer')])
        .then(async ([times, audio]) => {
          const buffer = await context.decodeAudioData(audio);
          if (Math.abs(buffer.duration * 1000 - times.at(-1)) > 120) {
            throw new Error('The narration length does not match its timing.');
          }
          readyAudio = { buffer, times };
          preparedLessons.set(lesson.num, readyAudio);
          if (preparedLessons.size > 2) preparedLessons.delete(preparedLessons.keys().next().value);
          return readyAudio;
        }).finally(() => { preparation = null; });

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
        syncPlayback(times.at(-1));
        render();
      };
      if (silent) {
        if (narrationTimes) useTiming(narrationTimes);
        const start = performance.now() - position;
        endTimer = setTimeout(complete, times.at(-1) - position);
        startPlayback(() => performance.now() - start);
        return;
      }

      if (!readyAudio) {
        sayStatus('Loading narration…');
        silentButton.hidden = false;
      }

      try {
        await audioReady;
        if (!current()) return;
        const audio = await prepareNarration();
        if (!current()) return;

        sayStatus('');
        silentButton.hidden = true;
        useTiming(audio.times);
        if (position >= times.at(-1)) { complete(); return; }
        const offset = Math.min(position, audio.buffer.duration * 1000 - 1);
        source = context.createBufferSource();
        source.buffer = audio.buffer;
        source.connect(context.destination);
        source.onended = complete;
        const start = context.currentTime - offset / 1000;
        source.start(0, offset / 1000);
        render();
        startPlayback(() => (context.currentTime - start) * 1000);
      } catch (error) {
        if (!current()) return;
        stopPlayback();
        playing = false;
        sayStatus('Narration could not load. Press Resume to try again, or continue with subtitles.');
        silentButton.hidden = false;
        render();
        console.warn('EcBiz lesson narration', error);
      }
    }

    function play(fromStart = false) {
      stopPlayback();
      if (fromStart || ended) {
        syncPlayback(0);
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

    function togglePlayback() {
      clearTimeout(tapTimer);
      tapTimer = undefined;
      if (!playing) { play(); return; }
      playing = false;
      stopPlayback();
      sayStatus('');
      silentButton.hidden = true;
      render();
    }
    function seek(target) {
      const end = times.at(-1);
      stopPlayback(false);
      active = true;
      ended = Math.round(target) >= Math.round(end);
      if (ended) playing = false;
      syncPlayback(ended ? end : target);
      render();
      if (playing) seekTimer = setTimeout(() => { seekTimer = undefined; deliver(); }, 120);
      else {
        sayStatus('');
        silentButton.hidden = true;
      }
    }
    const skip = seconds => seek((readPlaybackTime?.() ?? position) + seconds * 1000);

    playButton.onclick = togglePlayback;
    surface.onclick = event => {
      if (event.detail === 0) { togglePlayback(); return; }
      const bounds = surface.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const side = x < .4 ? -1 : x > .6 ? 1 : 0;
      if (tapTimer) {
        clearTimeout(tapTimer);
        tapTimer = undefined;
        if (side && side === tapSide) skip(side * 10);
        else togglePlayback();
        return;
      }
      tapSide = side;
      tapTimer = setTimeout(() => { tapTimer = undefined; togglePlayback(); }, 260);
    };
    function seekWithArrows(event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      skip(event.key === 'ArrowLeft' ? -10 : 10);
    }
    surface.onkeydown = progress.onkeydown = seekWithArrows;
    $('[data-ev="back"]').onclick = () => skip(-10);
    $('[data-ev="forward"]').onclick = () => skip(10);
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
    progress.oninput = () => seek(progress.valueAsNumber);
    progress.onchange = () => {
      if (!seekTimer) return;
      clearTimeout(seekTimer);
      seekTimer = undefined;
      deliver();
    };
    progress.max = Math.round(times.at(-1));
    render();
    void prepareTiming().catch(() => {});
    return () => {
      clearTimeout(tapTimer);
      playing = false;
      stopPlayback();
      narrationRequest.abort();
      context?.close().catch(() => {});
    };
  }

  return { mount, buildScenes };
})();
