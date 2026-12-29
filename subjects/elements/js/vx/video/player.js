// Video player: stage + caption bar + controls + transcript, driven by a master clock.
//
// Clock: when narration audio exists and its hash matches the video spec, the <audio> element is the
// master clock (time = audio.currentTime, playbackRate = speed, pitch preserved). Otherwise — or when
// the audio errors — a virtual clock (performance.now deltas × speed) runs with captions on, optionally
// reading each beat aloud with the device voice (speechSynthesis).
//
// mountPlayer(host, {topicId, title, video, narrationBase, initialT, settings, onProgress, onComplete, onSettings, onAsk, onAskEnd})
//   → {play(), pause(), seek(t), destroy(), el, state(), settled(), timeline, stage}
// Elements: a beat with an `{ask}` action (or a `prove` field: a formula's simulation, as {prove}; or an `mc` field: a quick check to tap, as {mc}) stops the video at the end of its sentence (always, whatever pauseAtTry says)
// and calls onAsk(ask); the next play, or a seek, calls onAskEnd(ask).
import {compileVideo, createStage, narrationHash} from './engine.js';
import {escapeHtml} from '../tex.js';

export const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
const DEFAULT_SETTINGS = {captions: true, captionSize: 'm', speed: 1, pauseAtTry: false, reduceMotion: false, readAloud: false};
const NOTICE_MISSING = "Narration audio isn't available yet — captions are on.";
const NOTICE_ERROR = "Narration audio isn't available right now — captions are on.";

/** m:ss (or h:mm:ss) for a time in seconds. */
export function fmtTime(t) {
  const s = Math.max(0, Math.floor(Number(t) || 0));
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

/**
 * Decide the timeline: narration JSON whose hash matches → its timing + the mp3; else the estimate.
 * `narration`: 'auto' (fetch <base><id>.json), false (skip, e.g. when the catalogue says none exists),
 * or an already-loaded narration object. → {timeline, audioSrc|null, json|null, reason}
 */
export async function loadNarration(topicId, video, {base = 'media/narration/', audio = '', narration = 'auto', timeoutMs = 6000} = {}) {
  const estimate = () => compileVideo(video, null);
  if (narration === false || !topicId) return {timeline: estimate(), audioSrc: null, json: null, reason: 'disabled'};
  let json = narration && typeof narration === 'object' ? narration : null;
  if (!json) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(`${base}${topicId}.json`, {cache: 'no-cache', signal: ctrl?.signal});
      if (!res.ok) return {timeline: estimate(), audioSrc: null, json: null, reason: 'missing'};
      json = await res.json();
    } catch {
      return {timeline: estimate(), audioSrc: null, json: null, reason: 'missing'};
    } finally { if (timer) clearTimeout(timer); }
  }
  try {
    const beats = (video?.scenes || []).reduce((n, s) => n + (s.beats || []).length, 0);
    const hash = await narrationHash(video, json.voice);
    if (!json || json.hash !== hash || !Array.isArray(json.beats) || json.beats.length !== beats) {
      return {timeline: estimate(), audioSrc: null, json, reason: 'stale'};
    }
    // The narration hash (and the cut's version, a) in the URL: regenerated narration is a new URL, so no cache can pair it with an old mp3.
    return {timeline: compileVideo(video, json), audioSrc: `${audio || base}${topicId}.mp3?h=${encodeURIComponent(String(json.hash).slice(0, 16))}${json.a ? '&a=' + json.a : ''}`, json, reason: 'ok'};
  } catch {
    return {timeline: estimate(), audioSrc: null, json: null, reason: 'error'};
  }
}

// ---------------------------------------------------------------------------------------------------
// Icons (24×24, stroke = currentColor)
// ---------------------------------------------------------------------------------------------------
const I = {
  play: '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6.5" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  prev: '<path d="M6 5v14"/><path d="M18 6.5v11a.8.8 0 0 1-1.25.66L9.5 12.66a.8.8 0 0 1 0-1.32l7.25-5.5A.8.8 0 0 1 18 6.5z" fill="currentColor" stroke="none"/>',
  next: '<path d="M18 5v14"/><path d="M6 6.5v11a.8.8 0 0 0 1.25.66l7.25-5.5a.8.8 0 0 0 0-1.32L7.25 5.84A.8.8 0 0 0 6 6.5z" fill="currentColor" stroke="none"/>',
  cc: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M10.5 10.2a2.3 2.3 0 1 0 0 3.6M17 10.2a2.3 2.3 0 1 0 0 3.6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.54V21a2 2 0 0 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.54 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.54-1H3a2 2 0 0 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.54V3a2 2 0 0 1 4 0v.09a1.7 1.7 0 0 0 1 1.54 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.54 1H21a2 2 0 0 1 0 4h-.09a1.7 1.7 0 0 0-1.54 1z"/>',
  chapters: '<path d="M4 6h16M4 12h10M4 18h13"/>',
  transcript: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8h5M9 12h7M9 15.5h7M9 9h3"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  unfull: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5V9h4.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[name]}</svg>`;

function el(tag, attrs = {}, html) {
  const e = document.createElement(tag);
  for (const k of Object.keys(attrs)) {
    if (k === 'class') e.className = attrs[k];
    else if (attrs[k] === true) e.setAttribute(k, '');
    else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
  }
  if (html != null) e.innerHTML = html;
  return e;
}
const btn = (cls, label, iconName, extra = {}) => el('button', {type: 'button', class: `mqv-btn ${cls}`, 'aria-label': label, title: label, ...extra}, iconName ? icon(iconName) : '');

/**
 * Mount the full player into `host`. Settings are read once; changes are reported via onSettings.
 */
export function mountPlayer(host, opts = {}) {
  const {topicId, title = 'Video', video, narrationBase = 'media/narration/', initialT = 0,
    onProgress = () => {}, onComplete = () => {}, onSettings = () => {}, narration = 'auto'} = opts;
  const prefersReduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const settings = {...DEFAULT_SETTINGS, ...(opts.settings || {})};
  if (!SPEEDS.includes(Number(settings.speed))) settings.speed = 1;
  if (!['s', 'm', 'l'].includes(settings.captionSize)) settings.captionSize = 'm';
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';

  // ---- state ----
  const st = {
    ready: false, t: Math.max(0, Number(initialT) || 0), playing: false, wantPlay: false, started: false, ended: false,
    mode: 'virtual', captions: settings.captions !== false, tryStop: false, asking: null, destroyed: false
  };
  let timeline = null, stage = null, audio = null, audioSrc = null, raf = 0;
  let vt0 = st.t, wall0 = 0;                    // virtual clock anchor
  let anchor = {a: -1, w: 0};                    // audio clock smoothing anchor
  let prevT = st.t, lastProgress = 0, lastBeat = -2, lastChapter = -2, lastSecond = -1;
  const watched = new Set();
  let completed = false;
  let utter = null, spokenBeat = -1;           // device voice

  // ---- DOM ----
  const root = el('div', {class: 'mqv-player', tabindex: '0', role: 'region', 'aria-label': `Video: ${title}`});
  const screen = el('div', {class: 'mqv-screen'});
  const frame = el('div', {class: 'mqv-frame'});
  const loading = el('div', {class: 'mqv-loading', 'aria-hidden': 'true'}, '<span></span>');
  const bigPlay = el('button', {type: 'button', class: 'mqv-bigplay', 'aria-label': 'Play video'}, `<span class="mqv-bigplay-disc">${icon('play')}</span><span class="mqv-bigplay-text">Play</span>`);
  const replay = el('button', {type: 'button', class: 'mqv-replay', 'aria-label': 'Replay video', hidden: true}, `${icon('replay')}<span>Replay</span>`);
  const tryChip = el('div', {class: 'mqv-trychip', role: 'status', hidden: true}, 'Your turn — try it, then press play');
  screen.append(frame, loading, bigPlay, replay, tryChip);
  const notice = el('div', {class: 'mqv-notice', role: 'status', hidden: true});
  const captions = el('div', {class: `mqv-captions mqv-cap-${settings.captionSize}`, 'aria-hidden': 'true'}, '<span class="mqv-cap-text"></span>');
  const capText = captions.firstChild;

  const scrub = el('div', {class: 'mqv-scrub', role: 'slider', tabindex: '0', 'aria-label': 'Seek', 'aria-valuemin': '0', 'aria-valuemax': '0', 'aria-valuenow': '0', 'aria-valuetext': '0:00'});
  const track = el('div', {class: 'mqv-scrub-track'});
  const fill = el('div', {class: 'mqv-scrub-fill'});
  const ticks = el('div', {class: 'mqv-scrub-ticks'});
  const thumb = el('div', {class: 'mqv-scrub-thumb'});
  const tip = el('div', {class: 'mqv-scrub-tip', hidden: true});
  track.append(fill, ticks);
  scrub.append(track, thumb, tip);

  const bPlay = btn('mqv-b-play', 'Play (k)', 'play');
  const bPrev = btn('mqv-b-prev', 'Previous chapter ([)', 'prev');
  const bNext = btn('mqv-b-next', 'Next chapter (])', 'next');
  const time = el('span', {class: 'mqv-time', 'aria-hidden': 'true'}, '0:00 / 0:00');
  const chapName = el('span', {class: 'mqv-chapname', 'aria-hidden': 'true'});
  const bSpeed = el('button', {type: 'button', class: 'mqv-btn mqv-b-speed', 'aria-label': 'Playback speed', title: 'Playback speed', 'aria-haspopup': 'menu', 'aria-expanded': 'false'}, '1×');
  const bCC = btn('mqv-b-cc', 'Captions (c)', 'cc', {'aria-pressed': 'true'});
  const bSet = btn('mqv-b-settings', 'Settings', 'gear', {'aria-haspopup': 'menu', 'aria-expanded': 'false'});
  const bChap = btn('mqv-b-chapters', 'Chapters', 'chapters', {'aria-haspopup': 'menu', 'aria-expanded': 'false'});
  const bTr = btn('mqv-b-transcript', 'Transcript', 'transcript', {'aria-expanded': 'false'});
  const bFull = btn('mqv-b-full', 'Full screen (f)', 'full');
  const left = el('div', {class: 'mqv-bar-left'});
  left.append(bPlay, bPrev, bNext, time, chapName);
  const right = el('div', {class: 'mqv-bar-right'});
  right.append(bSpeed, bCC, bSet, bChap, bTr, bFull);
  const bar = el('div', {class: 'mqv-bar'});
  bar.append(left, right);
  const controls = el('div', {class: 'mqv-controls'});
  const menu = el('div', {class: 'mqv-menu', role: 'menu', hidden: true});
  controls.append(scrub, bar, menu);
  const transcript = el('div', {class: 'mqv-transcript', role: 'region', hidden: true, 'aria-label': 'Transcript'});
  root.append(screen, notice, captions, controls, transcript);
  host.append(root);

  // ---- helpers ----
  const total = () => timeline ? timeline.total : 0;
  const beats = () => timeline ? timeline.beats : [];
  /* the questions for the student: where each one stops the video */
  let askList = null;
  const asks = () => askList || (askList = !timeline ? [] : timeline.beats.map(b => {
    const a = ((video.scenes[b.scene] || {}).beats || [])[b.idx], q = a && (a.do || []).find(x => x && x.ask);
    const ask = q ? q.ask : a && a.prove ? {prove: a.prove} : a && a.mc ? {mc: a.mc} : null;   // a question, a formula's simulation, or a quick check
    /* a quick check on a quick-fire question replaces its countdown: going on skips to the answer */
    return ask ? {at: Math.max(b.s, Math.min(b.s + b.speech, b.s + b.d) - 0.08), ask, ...(ask.mc && b.tryAt != null ? {skip: b.s + b.d} : {})} : null;   // still inside the asking beat
  }).filter(Boolean));
  function endAsk() {
    const a = st.asking; if (!a) return;
    st.asking = null;
    try { (opts.onAskEnd || (() => {}))(a.ask); } catch (e) { console.warn(e); }
  }
  const chapters = () => timeline ? timeline.chapters : [];
  const beatIndexAt = t => { const b = beats(); let i = 0; for (let k = 0; k < b.length; k++) if (b[k].s <= t + 1e-6) i = k; return i; };
  const chapterIndexAt = t => { const c = chapters(); let i = 0; for (let k = 0; k < c.length; k++) if (c[k].t <= t + 1e-6) i = k; return i; };
  const setLabel = (b, label) => { b.setAttribute('aria-label', label); b.title = label; };
  const changeSettings = patch => { Object.assign(settings, patch); try { onSettings({...settings}); } catch (e) { console.warn(e); } };

  function showNotice(text) {
    notice.innerHTML = `${icon('info')}<span>${escapeHtml(text)}</span>`;
    notice.hidden = false;
  }

  // ---- clock ----
  function clockTime() {
    if (st.mode === 'audio' && audio) {
      const a = audio.currentTime;
      if (!st.playing || audio.paused || audio.readyState < 3) return a;
      const now = performance.now();
      if (a !== anchor.a) anchor = {a, w: now};
      return Math.max(prevT > a && prevT - a < 0.2 ? prevT : a, Math.min(a + 0.3, a + (now - anchor.w) / 1000 * audio.playbackRate));
    }
    if (!st.playing) return st.t;
    return vt0 + (performance.now() - wall0) / 1000 * settings.speed;
  }
  function anchorVirtual(t) { vt0 = t; wall0 = performance.now(); }

  // ---- rendering ----
  function paint(t) {
    if (!stage) return;
    if (!st.started && !st.wantPlay) {
      // Poster: the first scene at its end (or the resume point when there is one).
      const poster = st.t > 0.5 ? st.t : Math.max(0, (timeline.scenes[0]?.e ?? 0) - 1e-3);
      stage.render(poster);
    } else stage.render(t);
    updateChrome(t);
  }

  function updateChrome(t) {
    const T = total() || 1;
    const pct = Math.min(100, Math.max(0, t / T * 100));
    fill.style.width = `${pct}%`;
    thumb.style.left = `${pct}%`;
    const sec = Math.floor(t);
    const ci = chapterIndexAt(t);
    if (sec !== lastSecond || ci !== lastChapter) {
      lastSecond = sec;
      time.textContent = `${fmtTime(t)} / ${fmtTime(total())}`;
      scrub.setAttribute('aria-valuenow', String(Math.round(t)));
      const ch = chapters()[ci];
      scrub.setAttribute('aria-valuetext', `${fmtTime(t)} of ${fmtTime(total())}${ch && ch.title ? `, chapter: ${ch.title}` : ''}`);
    }
    if (ci !== lastChapter) {
      lastChapter = ci;
      chapName.textContent = chapters()[ci]?.title || '';
      [...menu.querySelectorAll('[data-ch]')].forEach(b => b.setAttribute('aria-current', String(Number(b.dataset.ch) === ci)));
    }
    const bi = beatIndexAt(t);
    if (bi !== lastBeat) {
      lastBeat = bi;
      capText.textContent = beats()[bi]?.say || '';
      const items = transcript.querySelectorAll('.mqv-tr-beat');
      items.forEach(b => b.classList.toggle('is-current', Number(b.dataset.i) === bi));
      if (!transcript.hidden) scrollTranscript(bi);
    }
  }

  function scrollTranscript(bi) {
    const item = transcript.querySelector(`.mqv-tr-beat[data-i="${bi}"]`);
    if (!item) return;
    const top = item.offsetTop;   // the panel is the items' offsetParent
    const want = top - transcript.clientHeight * 0.3;
    if (top < transcript.scrollTop + 8 || top + item.offsetHeight > transcript.scrollTop + transcript.clientHeight - 8) {
      transcript.scrollTo({top: Math.max(0, want), behavior: settings.reduceMotion || prefersReduce ? 'auto' : 'smooth'});
    }
  }

  function setPlayingUI() {
    bPlay.innerHTML = icon(st.playing ? 'pause' : 'play');
    setLabel(bPlay, st.playing ? 'Pause (k)' : 'Play (k)');
    root.classList.toggle('is-playing', st.playing);
    bigPlay.hidden = st.started || st.playing || !st.ready;
    replay.hidden = !st.ended || st.playing;
    tryChip.hidden = !(st.tryStop || st.asking) || st.playing;
    tryChip.textContent = st.asking ? (st.asking.ask.prove ? 'Prove it: try the simulation under the video, then press continue' : st.asking.ask.mc ? 'Quick check: tap an answer under the video, then press continue' : 'Your turn: answer under the video, then press continue') : 'Your turn — try it, then press play';
  }

  // ---- progress ----
  function emitProgress(t) {
    const pct = total() ? Math.min(100, Math.round(watched.size / Math.max(1, Math.ceil(total())) * 100)) : 0;
    try { onProgress(t, pct); } catch (e) { console.warn(e); }
  }
  function trackWatched(a, b) {
    if (b < a || b - a > 1.5) return;   // seeks don't count
    for (let s = Math.floor(a); s <= Math.floor(b); s++) watched.add(s);
    if (!completed && total() && watched.size >= 0.9 * Math.ceil(total())) {
      completed = true;
      try { onComplete(); } catch (e) { console.warn(e); }
    }
  }

  // ---- device voice (virtual clock only) ----
  const voiceOn = () => st.mode === 'virtual' && settings.readAloud && canSpeak;
  function stopSpeech() {
    utter = null;
    spokenBeat = -1;
    if (canSpeak) { try { window.speechSynthesis.cancel(); } catch { /* ignore */ } }
  }
  function speakBeat(i) {
    stopSpeech();
    const b = beats()[i];
    if (!b || !b.say) return;
    const u = new SpeechSynthesisUtterance(b.say);
    u.rate = Math.min(2, Math.max(0.5, settings.speed));
    u.lang = 'en-GB';
    u.onend = u.onerror = () => { if (utter === u) utter = null; };
    utter = u;
    spokenBeat = i;
    window.speechSynthesis.speak(u);
  }

  // ---- main loop ----
  function loop() {
    raf = 0;
    if (!st.playing || st.destroyed) return;
    let t = clockTime();
    // a question for the student: stop where its sentence ends
    const ah = asks().find(x => prevT < x.at - 1e-6 && t >= x.at - 1e-6);
    if (ah) {
      t = ah.at;
      st.asking = ah;
      pauseInternal(t);
      trackWatched(prevT, t);
      prevT = t;
      paint(t);
      emitProgress(t);
      if (isFs()) toggleFullscreen();   // the answer card is under the video
      try { (opts.onAsk || (() => {}))(ah.ask); } catch (e) { console.warn(e); }
      return;
    }
    // pause-and-try: stop exactly where the countdown starts
    if (settings.pauseAtTry) {
      const hit = beats().find(b => b.tryAt != null && prevT < b.tryAt - 1e-6 && t >= b.tryAt - 1e-6);
      if (hit) {
        t = hit.tryAt;
        st.tryStop = true;
        pauseInternal(t);
        trackWatched(prevT, t);
        prevT = t;
        paint(t);
        emitProgress(t);
        return;
      }
    }
    if (voiceOn()) {
      const i = beatIndexAt(t), b = beats()[i];
      if (i !== spokenBeat && b && t - b.s < b.speech) speakBeat(i);
      if (utter && spokenBeat >= 0) {
        const sb = beats()[spokenBeat], hold = sb.s + sb.d - 0.05;
        if (t > hold) { t = hold; anchorVirtual(t); }
      }
    }
    if (t >= total()) {
      t = total();
      trackWatched(prevT, t);
      prevT = t;
      st.t = t;
      st.ended = true;
      pauseInternal(t);
      paint(t);
      emitProgress(t);
      return;
    }
    trackWatched(prevT, t);
    prevT = t;
    st.t = t;
    paint(t);
    const now = performance.now();
    if (now - lastProgress >= 1000) { lastProgress = now; emitProgress(t); }
    raf = requestAnimationFrame(loop);
  }

  // ---- transport ----
  function play() {
    if (st.destroyed) return;
    if (!st.ready) { st.wantPlay = true; return; }
    if (st.playing) return;
    if (st.ended || st.t >= total() - 0.05) { st.t = 0; prevT = 0; st.ended = false; }
    st.started = true;
    st.tryStop = false;
    const sk = st.asking && st.asking.skip;
    if (sk != null && st.t < sk) st.t = sk;
    endAsk();
    st.playing = true;
    if (st.mode === 'audio' && audio) {
      if (!audio.getAttribute('src')) audio.src = audioSrc;      // first play: only now is the mp3 downloaded
      if (Math.abs(audio.currentTime - st.t) > 0.05) audio.currentTime = st.t;
      audio.playbackRate = settings.speed;
      const p = audio.play();
      if (p && p.catch) p.catch(err => {
        if (err && err.name === 'NotAllowedError') { st.playing = false; setPlayingUI(); }
        else switchToVirtual(NOTICE_ERROR);
      });
    } else anchorVirtual(st.t);
    prevT = st.t;
    lastProgress = performance.now();
    setPlayingUI();
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function pauseInternal(t) {
    st.playing = false;
    st.t = t;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (audio && !audio.paused) audio.pause();
    if (audio && st.mode === 'audio' && Math.abs(audio.currentTime - t) > 0.02) audio.currentTime = t;
    stopSpeech();
    setPlayingUI();
  }
  function pause() {
    st.wantPlay = false;
    if (!st.ready || !st.playing) return;
    const t = Math.min(total(), clockTime());
    trackWatched(prevT, t);
    prevT = t;
    pauseInternal(t);
    paint(t);
    emitProgress(t);
  }
  function seek(t) {
    t = Math.min(total() || Infinity, Math.max(0, Number(t) || 0));
    if (!st.ready) { st.t = t; return; }
    st.t = t;
    prevT = t;
    st.tryStop = false;
    endAsk();
    st.ended = st.ended && t >= total() - 0.05;
    stopSpeech();
    if (st.mode === 'audio' && audio) { audio.currentTime = t; anchor = {a: -1, w: 0}; }
    if (st.playing) anchorVirtual(t);
    if (!st.started) st.started = true;
    setPlayingUI();
    paint(t);
    emitProgress(t);
  }
  const toggle = () => (st.playing ? pause() : play());
  function chapterJump(dir) {
    const c = chapters();
    if (!c.length) return;
    const t = st.t;
    if (dir > 0) { const n = c.find(ch => ch.t > t + 0.01); if (n) seek(n.t); }
    else { const p = [...c].reverse().find(ch => ch.t < t - 1); seek(p ? p.t : 0); }
  }

  function switchToVirtual(msg) {
    const t = st.mode === 'audio' && audio ? audio.currentTime : st.t;
    if (audio) { try { audio.pause(); } catch { /* ignore */ } }
    st.mode = 'virtual';
    st.t = t;
    prevT = t;
    anchorVirtual(t);
    if (!st.captions) { st.captions = true; applyCaptions(); }
    showNotice(msg);
    buildSettingsMenuState();
    if (st.playing && !raf) raf = requestAnimationFrame(loop);
  }

  // ---- captions / settings ----
  function applyCaptions() {
    captions.hidden = !st.captions;
    bCC.setAttribute('aria-pressed', String(st.captions));
    root.classList.toggle('cc-off', !st.captions);
  }
  function setCaptionSize(sz) {
    captions.className = `mqv-captions mqv-cap-${sz}`;
    changeSettings({captionSize: sz});
  }
  function setSpeed(v) {
    changeSettings({speed: v});
    bSpeed.textContent = `${v}×`;
    if (audio) audio.playbackRate = v;
    if (st.playing && st.mode === 'virtual') anchorVirtual(clockTime());
  }

  // ---- menus ----
  let openMenu = null;
  function closeMenu() {
    if (!openMenu) return;
    menu.hidden = true;
    openMenu.setAttribute('aria-expanded', 'false');
    const was = openMenu;
    openMenu = null;
    return was;
  }
  function toggleMenu(button, build) {
    if (openMenu === button) { closeMenu(); button.focus(); return; }
    closeMenu();
    menu.innerHTML = '';
    build(menu);
    menu.hidden = false;
    openMenu = button;
    button.setAttribute('aria-expanded', 'true');
    const first = menu.querySelector('[aria-checked="true"], [aria-current="true"], button');
    if (first) first.focus();
  }
  function menuItem(label, {checked, current, role = 'menuitemradio', onClick, extra = ''} = {}) {
    const b = el('button', {type: 'button', class: 'mqv-menu-item', role}, `${extra}<span>${escapeHtml(label)}</span>`);
    if (checked != null) b.setAttribute('aria-checked', String(!!checked));
    if (current != null) b.setAttribute('aria-current', String(!!current));
    b.addEventListener('click', onClick);
    return b;
  }
  function buildSpeedMenu(m) {
    m.append(el('div', {class: 'mqv-menu-title'}, 'Speed'));
    for (const v of SPEEDS) m.append(menuItem(v === 1 ? 'Normal' : `${v}×`, {checked: settings.speed === v, onClick: () => { setSpeed(v); closeMenu(); bSpeed.focus(); }}));
  }
  function buildChapterMenu(m) {
    m.append(el('div', {class: 'mqv-menu-title'}, 'Chapters'));
    const ci = chapterIndexAt(st.t);
    chapters().forEach((ch, i) => {
      const b = menuItem(ch.title || `Chapter ${i + 1}`, {current: i === ci, role: 'menuitem', extra: `<span class="mqv-menu-time">${fmtTime(ch.t)}</span>`,
        onClick: () => { seek(ch.t); closeMenu(); bChap.focus(); }});
      b.dataset.ch = String(i);
      m.append(b);
    });
  }
  function toggleRow(label, on, onClick) {
    const b = el('button', {type: 'button', class: 'mqv-menu-item mqv-toggle', role: 'menuitemcheckbox', 'aria-checked': String(!!on)},
      `<span>${escapeHtml(label)}</span><span class="mqv-switch" aria-hidden="true"></span>`);
    b.addEventListener('click', () => { onClick(); b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true')); });
    return b;
  }
  function buildSettingsMenu(m) {
    m.append(el('div', {class: 'mqv-menu-title'}, 'Caption size'));
    const seg = el('div', {class: 'mqv-seg', role: 'group', 'aria-label': 'Caption size'});
    for (const [v, label] of [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']]) {
      const b = el('button', {type: 'button', class: 'mqv-seg-btn', role: 'menuitemradio', 'aria-checked': String(settings.captionSize === v)}, label);
      b.addEventListener('click', () => { setCaptionSize(v); seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b))); });
      seg.append(b);
    }
    m.append(seg);
    m.append(el('div', {class: 'mqv-menu-sep'}));
    m.append(toggleRow('Pause at try-it moments', settings.pauseAtTry, () => changeSettings({pauseAtTry: !settings.pauseAtTry})));
    if (st.mode === 'virtual' && canSpeak) {
      m.append(toggleRow('Read aloud (device voice)', settings.readAloud, () => { changeSettings({readAloud: !settings.readAloud}); if (!settings.readAloud) stopSpeech(); }));
    }
  }
  function buildSettingsMenuState() { if (openMenu === bSet) { menu.innerHTML = ''; buildSettingsMenu(menu); } }

  // ---- transcript ----
  function buildTranscript() {
    transcript.innerHTML = '';
    transcript.append(el('h3', {class: 'mqv-tr-title'}, 'Transcript'));
    const tl = timeline;
    tl.chapters.forEach((ch, ci) => {
      const next = tl.chapters[ci + 1];
      const group = el('section', {class: 'mqv-tr-group'});
      group.append(el('h4', {class: 'mqv-tr-chapter'}, `<span>${escapeHtml(ch.title || `Chapter ${ci + 1}`)}</span><span class="mqv-tr-time">${fmtTime(ch.t)}</span>`));
      tl.beats.forEach((b, i) => {
        if (b.s < ch.t - 1e-6 || (next && b.s >= next.t - 1e-6)) return;
        const item = el('button', {type: 'button', class: 'mqv-tr-beat', 'data-i': String(i), 'aria-label': `${fmtTime(b.s)}: ${b.say}`},
          `<span class="mqv-tr-time">${fmtTime(b.s)}</span><span class="mqv-tr-say">${escapeHtml(b.say)}</span>`);
        item.addEventListener('click', () => seek(b.s));
        group.append(item);
      });
      transcript.append(group);
    });
    lastBeat = -2;
  }

  // ---- scrubber ----
  function timeAtX(clientX) {
    const r = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / (r.width || 1))) * total();
  }
  let dragging = false, dragWasPlaying = false;
  scrub.addEventListener('pointerdown', e => {
    if (!st.ready || e.button > 0) return;
    dragging = true;
    dragWasPlaying = st.playing;
    if (st.playing) pause();
    scrub.setPointerCapture?.(e.pointerId);
    scrub.focus();
    seek(timeAtX(e.clientX));
    e.preventDefault();
  });
  scrub.addEventListener('pointermove', e => {
    if (!st.ready) return;
    const t = timeAtX(e.clientX);
    const ch = chapters()[chapterIndexAt(t)];
    tip.hidden = false;
    tip.innerHTML = `<strong>${fmtTime(t)}</strong>${ch && ch.title ? `<span>${escapeHtml(ch.title)}</span>` : ''}`;
    const r = track.getBoundingClientRect();
    tip.style.left = `${Math.min(r.width - 60, Math.max(60, e.clientX - r.left))}px`;
    if (dragging) seek(t);
  });
  const endDrag = () => { if (!dragging) return; dragging = false; if (dragWasPlaying) play(); };
  scrub.addEventListener('pointerup', endDrag);
  scrub.addEventListener('pointercancel', endDrag);
  scrub.addEventListener('pointerleave', () => { if (!dragging) tip.hidden = true; });

  // ---- buttons ----
  bigPlay.addEventListener('click', () => { play(); root.focus({preventScroll: true}); });
  replay.addEventListener('click', () => { seek(0); play(); });
  bPlay.addEventListener('click', toggle);
  bPrev.addEventListener('click', () => chapterJump(-1));
  bNext.addEventListener('click', () => chapterJump(1));
  bCC.addEventListener('click', () => { st.captions = !st.captions; applyCaptions(); changeSettings({captions: st.captions}); });
  bSpeed.addEventListener('click', () => toggleMenu(bSpeed, buildSpeedMenu));
  bSet.addEventListener('click', () => toggleMenu(bSet, buildSettingsMenu));
  bChap.addEventListener('click', () => toggleMenu(bChap, buildChapterMenu));
  bTr.addEventListener('click', () => {
    transcript.hidden = !transcript.hidden;
    bTr.setAttribute('aria-expanded', String(!transcript.hidden));
    root.classList.toggle('tr-open', !transcript.hidden);
    if (!transcript.hidden) scrollTranscript(beatIndexAt(st.t));
  });
  bFull.addEventListener('click', toggleFullscreen);
  screen.addEventListener('click', e => {
    if (e.target.closest('button') || !st.ready || !st.started) return;
    toggle();
  });

  // ---- fullscreen ----
  const isFs = () => document.fullscreenElement === root || document.webkitFullscreenElement === root || root.classList.contains('mqv-fill');
  function toggleFullscreen() {
    if (document.fullscreenElement === root) { document.exitFullscreen?.(); return; }
    if (document.webkitFullscreenElement === root) { document.webkitExitFullscreen?.(); return; }
    if (root.classList.contains('mqv-fill')) { setFill(false); return; }
    if (document.fullscreenEnabled && root.requestFullscreen) root.requestFullscreen().catch(() => setFill(true));
    else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    else setFill(true);
  }
  // Fill mode (no Fullscreen API, e.g. iPhone): the player covers the viewport like a modal. Everything else
  // is made inert (so Tab stays in the player) and Esc exits wherever focus is.
  let inerted = [], untabbed = [];
  const onFillKey = e => {
    if (e.key !== 'Escape' || root.contains(e.target)) return;   // inside, the player's own handler runs
    e.preventDefault();
    setFill(false);
  };
  function setFill(on) {
    root.classList.toggle('mqv-fill', on);
    document.documentElement.classList.toggle('mqv-noscroll', on);
    if (on && !inerted.length) {
      for (let n = root; n.parentElement && n !== document.body; n = n.parentElement) {
        for (const sib of n.parentElement.children) if (sib !== n && !sib.inert && !/^(SCRIPT|STYLE|LINK)$/.test(sib.tagName)) { sib.inert = true; inerted.push(sib); }
        // A focusable ancestor (the tab panel) would still be a tab stop behind the player.
        const up = n.parentElement;
        if (up !== document.body && up.hasAttribute('tabindex') && up.tabIndex >= 0) { untabbed.push([up, up.getAttribute('tabindex')]); up.setAttribute('tabindex', '-1'); }
      }
      document.addEventListener('keydown', onFillKey);
    } else if (!on) {
      for (const x of inerted) x.inert = false;
      for (const [x, v] of untabbed) x.setAttribute('tabindex', v);
      inerted = [];
      untabbed = [];
      document.removeEventListener('keydown', onFillKey);
      if (!root.contains(document.activeElement)) root.focus({preventScroll: true});
    }
    onFsChange();
  }
  function fitFrame() {
    if (!isFs()) { frame.style.width = ''; return; }
    const sr = screen.getBoundingClientRect();
    frame.style.width = `${Math.floor(Math.min(sr.width, sr.height * 16 / 9))}px`;
  }
  function onFsChange() {
    const fs = isFs();
    root.classList.toggle('is-fs', fs);
    bFull.innerHTML = icon(fs ? 'unfull' : 'full');
    setLabel(bFull, fs ? 'Exit full screen (f)' : 'Full screen (f)');
    requestAnimationFrame(fitFrame);
  }
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  const onResize = () => { if (isFs()) fitFrame(); };
  window.addEventListener('resize', onResize);

  // ---- keyboard (only while focus is inside the player) ----
  root.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !st.ready) return;
    const target = e.target;
    if (target.closest('input, textarea, select')) return;
    const inMenu = !!target.closest('.mqv-menu');
    const onButton = !!target.closest('button');
    const k = e.key;
    if (k === 'Escape') {
      const was = closeMenu();
      if (was) { was.focus(); e.preventDefault(); return; }
      if (root.classList.contains('mqv-fill')) { setFill(false); e.preventDefault(); }
      return;
    }
    if (inMenu) {
      // Inside an open menu only menu keys apply: the player's seek / play shortcuts would act behind it.
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        const items = [...menu.querySelectorAll('button')];
        const i = items.indexOf(document.activeElement);
        items[(i + (k === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
        e.preventDefault();
      } else if (k === 'Home' || k === 'End') {
        const items = [...menu.querySelectorAll('button')];
        items[k === 'Home' ? 0 : items.length - 1]?.focus();
        e.preventDefault();
      }
      return;
    }
    let handled = true;
    switch (k) {
      case ' ': case 'Spacebar': if (onButton) return; toggle(); break;
      case 'k': case 'K': toggle(); break;
      case 'ArrowLeft': seek(st.t - 5); break;
      case 'ArrowRight': seek(st.t + 5); break;
      case 'j': case 'J': seek(st.t - 10); break;
      case 'l': case 'L': seek(st.t + 10); break;
      case '[': chapterJump(-1); break;
      case ']': chapterJump(1); break;
      case 'c': case 'C': bCC.click(); break;
      case 'f': case 'F': toggleFullscreen(); break;
      case 'Home': seek(0); break;
      case 'End': seek(total()); break;
      default: handled = false;
    }
    if (handled) e.preventDefault();
  });
  const onDocDown = e => { if (openMenu && !menu.contains(e.target) && !openMenu.contains(e.target)) closeMenu(); };
  document.addEventListener('pointerdown', onDocDown);
  // Tabbing out of an open menu closes it (focus moving to its own toggle button is left to that button).
  menu.addEventListener('focusout', e => {
    const to = e.relatedTarget;
    if (!openMenu || (to && (menu.contains(to) || openMenu.contains(to)))) return;
    closeMenu();
  });

  // ---- pause when hidden or scrolled away ----
  const onVis = () => { if (document.hidden && st.playing) pause(); };
  document.addEventListener('visibilitychange', onVis);
  const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const en of entries) if (en.intersectionRatio < 0.2 && st.playing && !isFs()) pause();
  }, {threshold: [0, 0.2]}) : null;
  if (io) io.observe(root);

  // ---- load narration, then build the stage ----
  bSpeed.textContent = `${settings.speed}×`;
  applyCaptions();
  setPlayingUI();
  const readyPromise = loadNarration(topicId, video, {base: narrationBase, audio: opts.audioBase, narration}).then(res => {
    if (st.destroyed) return;
    timeline = res.timeline;
    askList = null;
    if (res.audioSrc) {
      st.mode = 'audio';
      // The mp3 src is set on the first play, not now: opening a topic (Watch is the default tab) should not
      // download a megabyte of audio for a student who goes straight to Learn or Practise.
      audio = new Audio();
      audio.preload = 'none';
      audioSrc = res.audioSrc;
      audio.preservesPitch = true;
      audio.mozPreservesPitch = true;
      audio.webkitPreservesPitch = true;
      audio.addEventListener('error', () => { if (st.mode === 'audio' && !st.destroyed) switchToVirtual(st.started ? NOTICE_ERROR : NOTICE_MISSING); });
      audio.addEventListener('ended', () => {
        if (st.mode !== 'audio' || !st.playing) return;
        const t = total();
        trackWatched(prevT, t);
        prevT = t;
        st.ended = true;
        pauseInternal(t);
        paint(t);
        emitProgress(t);
      });
    } else {
      st.mode = 'virtual';
      st.captions = true;
      applyCaptions();
      showNotice(NOTICE_MISSING);
    }
    const reduce = !!(settings.reduceMotion || prefersReduce);
    stage = createStage(frame, video, timeline, {reduceMotion: reduce, picture: opts.picture || null});
    scrub.setAttribute('aria-valuemax', String(Math.round(total())));
    ticks.innerHTML = timeline.chapters.slice(1).map(ch => `<span style="left:${(ch.t / (total() || 1) * 100).toFixed(3)}%"></span>`).join('');
    buildTranscript();
    st.t = Math.min(st.t, total());
    prevT = st.t;
    st.ready = true;
    loading.hidden = true;
    root.classList.add('is-ready');
    if (st.t > 0.5) bigPlay.querySelector('.mqv-bigplay-text').textContent = `Resume from ${fmtTime(st.t)}`;
    if (audio && st.t) audio.currentTime = st.t;
    paint(st.t);
    setPlayingUI();
    if (st.wantPlay) { st.wantPlay = false; play(); }
  });

  return {
    el: root,
    play, pause, seek,
    get timeline() { return timeline; },
    get stage() { return stage; },
    /** Snapshot for tests and the host page. */
    state() {
      return {ready: st.ready, t: st.playing ? clockTime() : st.t, playing: st.playing, mode: st.mode, total: total(),
        captions: st.captions, ended: st.ended, speed: settings.speed};
    },
    /** Resolves once narration is resolved, the stage exists and its layout has settled. */
    async settled() { await readyPromise; if (stage) await stage.settled(); },
    destroy() {
      st.destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      stopSpeech();
      if (audio) { audio.pause(); audio.removeAttribute('src'); try { audio.load(); } catch { /* ignore */ } }
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      document.removeEventListener('pointerdown', onDocDown);
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      window.removeEventListener('resize', onResize);
      if (document.fullscreenElement === root) document.exitFullscreen?.();
      for (const x of inerted) x.inert = false;
      for (const [x, v] of untabbed) x.setAttribute('tabindex', v);
      inerted = [];
      untabbed = [];
      document.removeEventListener('keydown', onFillKey);
      document.documentElement.classList.remove('mqv-noscroll');
      if (stage) stage.destroy();
      root.remove();
    }
  };
}
