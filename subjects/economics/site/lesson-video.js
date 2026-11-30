/* EcBiz Economics lesson films. Each scene pairs a narrated explanation with a diagram. */
const EconLessonVideo = (() => {
  'use strict';

  const speech = window.speechSynthesis;
  const themes = ['155 69% 70%', '194 86% 70%', '34 95% 70%', '248 90% 82%', '167 72% 64%', '341 85% 79%', '47 96% 68%'];
  const maleVoiceNames = /\b(?:guy|ryan|george|david|mark|alex|daniel|arthur|eddy|reed|rishi|oliver|james|thomas|aaron|tom|evan|male)\b/i;
  const naturalVoiceNames = /natural|neural|premium|enhanced|online/i;
  const captionKey = 'econ.video.captions';
  const voiceKey = 'econ.video.voice';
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

  function flow(labels, variant = 'chain') {
    return '<ol class="ev-flow" data-variant="' + variant + '">' +
      labels.map(label => '<li><span>' + escapeHtml(label) + '</span></li>').join('') + '</ol>';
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
      svg.querySelectorAll('path[stroke-width="3"]:not([stroke-dasharray])').forEach(path => {
        path.setAttribute('pathLength', '1');
        path.classList.add('ev-curve');
      });
      return [{ title: title.length < 72 ? title : 'Reading the diagram', text: [text],
        visual: '<div class="ev-graph">' + svg.outerHTML + '</div>' }];
    });
  }

  function buildScenes(lesson) {
    const id = lesson.num;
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

  function englishVoices() {
    return (speech?.getVoices() || []).filter(voice =>
      /^en(?:[-_]|$)/i.test(voice.lang) || /\bEnglish\b/i.test(voice.name));
  }

  function voiceScore(voice) {
    const identity = voice.name + ' ' + voice.voiceURI;
    if (!maleVoiceNames.test(identity) || /female/i.test(identity)) return 0;
    return 10 + (naturalVoiceNames.test(identity) ? 5 : 0) + (/en[-_]GB/i.test(voice.lang) ? 2 : 0);
  }

  function mount(host, lesson) {
    const scenes = buildScenes(lesson);
    if (!scenes.length) { host.hidden = true; return () => {}; }
    const accent = themes[lesson.topic.i];
    const timeline = scenes.flatMap((scene, index) => scene.cues.map(text => ({
      scene: index, text, ms: Math.max(1900, text.split(/\s+/).length * 400 + 450)
    })));
    const positions = [0];
    for (const cue of timeline) positions.push(positions.at(-1) + cue.ms);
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
        <details class="ev-settings"><summary>Narration</summary>
          <label>English voice <select class="ev-voice"></select></label>
        </details>
        <p class="ev-status" role="status" hidden></p>
      </div>`;
    const frame = $('.ev-frame'), playButton = $('.ev-play'), captionsButton = $('[data-ev="captions"]');
    const caption = $('.ev-caption'), progress = $('.ev-progress'), time = $('.ev-time'), status = $('.ev-status'), voiceSelect = $('.ev-voice');
    drawBackdrop($('.ev-art'), lesson.topic.i, accent);
    let active = false, playing = false, ended = false, captions = saved(captionKey) !== 'off';
    let at = 0, renderedScene = -1, generation = 0, timer = null, utterance = null, voices = [];
    let narrationFailed = false;

    function refreshVoices() {
      const selected = saved(voiceKey);
      voices = englishVoices().sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name));
      voiceSelect.replaceChildren(new Option(voices.some(voiceScore) ? 'Automatic (male voice)' : 'Automatic (device voice)', ''));
      for (const voice of voices) voiceSelect.add(new Option(voice.name + ' · ' + voice.lang, voice.voiceURI));
      if (voices.some(voice => voice.voiceURI === selected)) voiceSelect.value = selected;
    }

    function sayStatus(message) {
      status.textContent = message;
      status.hidden = !message;
    }

    function updateCaptions() {
      captionsButton.setAttribute('aria-pressed', String(captions));
      caption.hidden = !active || ended || (!captions && !narrationFailed);
      caption.textContent = active && !ended ? timeline[at].text : '';
    }

    function render() {
      const index = active ? timeline[at].scene : -1;
      if (index !== renderedScene || !frame.firstElementChild) {
        renderedScene = index;
        if (index === -1) {
          frame.innerHTML = `<div class="ev-poster"><span>EcBiz Economics</span><h3>${escapeHtml(lesson.title)}</h3>${scenes[0].visual}</div>`;
        } else {
          const scene = scenes[index];
          frame.innerHTML = `<div class="ev-scene"><span>${index + 1} / ${scenes.length}</span><h3>${escapeHtml(scene.title)}</h3>${scene.visual}</div>`;
        }
      }
      frame.classList.toggle('ev-running', playing);
      host.classList.toggle('ev-started', active);
      playButton.textContent = playing ? 'Pause' : ended ? 'Play again' : active ? 'Resume' : 'Play video';
      progress.value = at;
      progress.setAttribute('aria-valuetext', ended ? 'End' : scenes[timeline[at].scene].title + ', about ' + clock(positions[at]));
      time.textContent = clock(positions[ended ? timeline.length : at]) + ' / ~' + clock(positions.at(-1));
      updateCaptions();
    }

    function stopCue() {
      generation++;
      clearTimeout(timer);
      if (utterance) {
        utterance.onend = utterance.onerror = null;
        utterance = null;
        speech.cancel();
      }
    }

    function deliver() {
      const cue = timeline[at], token = generation;
      const next = () => {
        if (token !== generation || !playing) return;
        stopCue();
        if (at === timeline.length - 1) { playing = false; ended = true; render(); return; }
        at++;
        render();
        deliver();
      };
      const fallback = () => {
        if (token !== generation || !playing) return;
        clearTimeout(timer);
        if (utterance) {
          utterance.onend = utterance.onerror = null;
          utterance = null;
          speech.cancel();
        }
        narrationFailed = true;
        sayStatus('Narration is unavailable. The video will continue with subtitles.');
        updateCaptions();
        timer = setTimeout(next, cue.ms);
      };
      if (!speech || !window.SpeechSynthesisUtterance || narrationFailed) {
        fallback();
        return;
      }
      const selected = voices.find(v => v.voiceURI === voiceSelect.value) || voices.find(voiceScore);
      const line = new SpeechSynthesisUtterance(cue.text);
      if (selected) line.voice = selected;
      line.lang = selected?.lang || 'en-GB';
      line.rate = .94;
      line.onstart = () => {
        if (token !== generation) return;
        clearTimeout(timer);
        timer = setTimeout(fallback, Math.max(12000, cue.ms * 2.5));
      };
      line.onend = () => {
        // Leave a moment to read the diagram if a voice skips a symbol or short label.
        if (token !== generation) return;
        clearTimeout(timer);
        utterance = null;
        timer = setTimeout(next, cue.ms < 3000 ? 400 : 200);
      };
      line.onerror = fallback;
      utterance = line;
      timer = setTimeout(fallback, 6500);
      try { speech.speak(line); } catch { fallback(); }
    }

    function play(fromStart = false) {
      stopCue();
      if (fromStart || ended) at = 0;
      active = playing = true;
      ended = narrationFailed = false;
      refreshVoices();
      if (speech && !voiceSelect.value && !voices.some(voiceScore)) {
        sayStatus('Using your device’s English voice. To choose another, open Narration.');
      } else sayStatus('');
      render();
      deliver();
    }

    playButton.onclick = () => {
      if (!playing) { play(); return; }
      playing = false;
      stopCue();
      render();
    };
    $('[data-ev="restart"]').onclick = () => play(true);
    captionsButton.onclick = () => {
      captions = !captions;
      saved(captionKey, captions ? 'on' : 'off');
      updateCaptions();
    };
    progress.oninput = () => {
      at = Number(progress.value);
      active = true;
      ended = false;
      if (playing) play();
      else render();
    };
    voiceSelect.onchange = () => {
      saved(voiceKey, voiceSelect.value);
      if (playing) play();
      else sayStatus('');
    };
    speech?.addEventListener('voiceschanged', refreshVoices);
    refreshVoices();
    render();
    return () => {
      playing = false;
      stopCue();
      speech?.removeEventListener('voiceschanged', refreshVoices);
    };
  }

  return { mount, buildScenes };
})();
