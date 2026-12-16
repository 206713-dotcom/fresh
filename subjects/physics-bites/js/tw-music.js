/* Physics Bites: a copy of Twistor's entrance music (subjects/physics/js/v6.js), played when the student presses Enter on
   the start screen (js/gate.js). Remembered as pb-music. Twistor — entrance music. A short orchestral swell, synthesised live with the Web Audio API (no audio files and no
   AI audio). It plays when the visitor enters from the black hole screen: a low drone, strings in D minor, heartbeat
   thumps and a rising whoosh build while the camera falls towards the hole; as the site appears, a deep impact and a
   low brass hit open into a bright D-major chord with choir and shimmer, and a long reverberant tail (about 12 s).
   Browsers allow sound only after a click or key press, which is exactly when it starts. The speaker button on the
   black hole screen turns it off, remembered in this browser. WL.music.compose also renders offline, for previews. */
(function () {
  const WL = (window.WL = window.WL || {});
  const KEY = 'pb-music', AC = window.AudioContext || window.webkitAudioContext;
  const isOn = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } };
  let ctx = null;
  function unlock() {
    if (!AC || !isOn()) return null;
    if (!ctx) { try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { return null; } }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function noiseBuf(c, secs) { const n = Math.max(1, Math.round(c.sampleRate * secs)), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; }
  function hall(c, secs, decay) {
    const n = Math.round(c.sampleRate * secs), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay) * (i < c.sampleRate * 0.012 ? i / (c.sampleRate * 0.012) : 1); }
    return b;
  }
  function softClip(k) { const n = 2048, cv = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; cv[i] = Math.tanh(k * x) / Math.tanh(k); } return cv; }

  /* the score: c is an AudioContext or OfflineAudioContext, T0 the start time, hit the seconds until the site appears */
  function compose(c, T0, hit, out, vol = 0.8) {
    const H = T0 + hit, END = H + 9.2, ramp = (p, pts) => { p.setValueAtTime(pts[0][1], pts[0][0]); pts.slice(1).forEach(([t, v, lin]) => (lin ? p.linearRampToValueAtTime(v, t) : p.exponentialRampToValueAtTime(Math.max(v, 1e-4), t))); };
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.35;
    const master = c.createGain(); ramp(master.gain, [[T0, vol], [END - 1.5, vol, 1], [END, 1e-4]]); comp.connect(master); master.connect(out);
    const verb = c.createConvolver(); verb.buffer = hall(c, 4.2, 2.4); const wet = c.createGain(); wet.gain.value = 0.5; verb.connect(wet); wet.connect(comp);
    const lane = (send = 0.5, pan = 0) => { const g = c.createGain(), dry = c.createGain(), s = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : null; dry.gain.value = 1; s.gain.value = send; if (p) { p.pan.value = pan; g.connect(p); p.connect(dry); p.connect(s); } else { g.connect(dry); g.connect(s); } dry.connect(comp); s.connect(verb); return g; };
    const osc = (type, f, t0, t1, dest, det = 0) => { const o = c.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(dest); o.start(t0); o.stop(t1); return o; };
    const noise = (t0, t1, dest) => { const s = c.createBufferSource(); s.buffer = noiseBuf(c, t1 - t0 + 0.1); s.connect(dest); s.start(t0); s.stop(t1); return s; };
    const vib = c.createOscillator(); vib.frequency.value = 4.6; const vibG = c.createGain(); vibG.gain.value = 5; vib.connect(vibG); vib.start(T0); vib.stop(END);
    const long = hit >= 2;

    /* 1. sub drone on D, from the click to the end */
    const sub = lane(0.15); ramp(sub.gain, [[T0, 1e-4], [T0 + Math.min(2, hit), 0.26, 1], [H + 4, 0.2, 1], [END - 0.5, 1e-4]]);
    osc('sine', hz(26), T0, END, sub); osc('sine', hz(38), T0, END, sub);
    /* 2. strings in D minor, the filter opening as the camera falls */
    const sf = c.createBiquadFilter(); sf.type = 'lowpass'; sf.Q.value = 0.7; ramp(sf.frequency, [[T0, 320], [H, long ? 2800 : 1400]]);
    const sg = lane(0.55); sf.connect(sg); ramp(sg.gain, [[T0, 1e-4], [T0 + 0.15, 0.012, 1], [H - 0.05, long ? 0.15 : 0.08], [H + 0.35, 1e-4]]);
    [50, 53, 57, 62].forEach((m, i) => { [-9, 9].forEach((d, j) => { const pn = c.createStereoPanner ? c.createStereoPanner() : null; const o = osc('sawtooth', hz(m), T0, H + 0.4, pn || sf, d + (i - 1.5) * 2); vibG.connect(o.detune); if (pn) { pn.pan.value = j ? 0.45 : -0.45; pn.connect(sf); } }); });
    /* 3. heartbeat thumps and 4. a rising whoosh, only when there is time to build */
    if (long) {
      [0.28, 0.55, 0.8].forEach((f, i) => { const t = T0 + hit * f; const g = lane(0.25); ramp(g.gain, [[t, 1e-4], [t + 0.012, 0.42 + 0.14 * i, 1], [t + 0.5, 1e-4]]); const o = osc('sine', 62, t, t + 0.6, g); ramp(o.frequency, [[t, 64], [t + 0.3, 36]]); });
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.5; ramp(bp.frequency, [[T0 + 0.3, 260], [H - 0.02, 5200]]);
      const rg = lane(0.6); bp.connect(rg); ramp(rg.gain, [[T0 + 0.3, 1e-4], [H - 0.06, 0.16], [H + 0.04, 1e-4]]); noise(T0 + 0.3, H + 0.1, bp);
      const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 5200; const cg = lane(0.5); hp.connect(cg); ramp(cg.gain, [[H - 1.4, 1e-4], [H - 0.02, 0.07], [H + 0.03, 1e-4]]); noise(H - 1.4, H + 0.05, hp);
    }
    /* 5. the impact as the site appears: a falling boom and a burst of low noise */
    const bg = lane(0.35); ramp(bg.gain, [[H, 1e-4], [H + 0.008, 0.95, 1], [H + 2.4, 1e-4]]); const bo = osc('sine', 120, H, H + 2.5, bg); ramp(bo.frequency, [[H, 125], [H + 0.75, 41]]);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 650; const ng = lane(0.4); lp.connect(ng); ramp(ng.gain, [[H, 1e-4], [H + 0.005, 0.45, 1], [H + 0.45, 1e-4]]); noise(H, H + 0.5, lp);
    /* 6. low brass hit, gently distorted */
    const ws = c.createWaveShaper(); ws.curve = softClip(2.6); ws.oversample = '2x';
    const bf = c.createBiquadFilter(); bf.type = 'lowpass'; bf.Q.value = 1.1; ramp(bf.frequency, [[H, 380], [H + 0.16, 1500], [H + 3.2, 620]]);
    const brg = lane(0.5); ws.connect(bf); bf.connect(brg); ramp(brg.gain, [[H, 1e-4], [H + 0.04, 0.2, 1], [H + 2.6, 0.09], [H + 6.5, 1e-4]]);
    [[38, -6], [38, 6], [45, 0], [50, -4], [50, 4]].forEach(([m, d]) => osc('sawtooth', hz(m), H, H + 6.6, ws, d));
    /* 7. the bright D-major chord: brass and strings, with a slow vibrato */
    const cf = c.createBiquadFilter(); cf.type = 'lowpass'; cf.Q.value = 0.5; ramp(cf.frequency, [[H, 900], [H + 1.2, 2600], [END, 1500]]);
    const cg2 = lane(0.6); cf.connect(cg2); ramp(cg2.gain, [[H, 1e-4], [H + 0.7, 0.13, 1], [H + 4.6, 0.11, 1], [END - 0.3, 1e-4]]);
    [50, 57, 62, 66, 69, 74].forEach((m, i) => { [-7, 7].forEach((d, j) => { const pn = c.createStereoPanner ? c.createStereoPanner() : null; const o = osc('sawtooth', hz(m), H, END, pn || cf, d); vibG.connect(o.detune); if (pn) { pn.pan.value = (j ? 1 : -1) * (0.2 + 0.08 * i); pn.connect(cf); } }); });
    /* 8. choir-like air and 9. a high shimmer, mostly in the reverb */
    const ch = lane(0.9, 0); ramp(ch.gain, [[H + 0.2, 1e-4], [H + 1.8, 0.05, 1], [H + 5.5, 0.04, 1], [END - 0.2, 1e-4]]);
    [74, 78, 81].forEach((m, i) => { const o = osc('triangle', hz(m), H + 0.2, END, ch, (i - 1) * 5); vibG.connect(o.detune); });
    const sh = lane(1, 0); ramp(sh.gain, [[H + 0.8, 1e-4], [H + 2.2, 0.016, 1], [END - 1, 1e-4]]);
    const trem = c.createOscillator(); trem.frequency.value = 6.2; const tg = c.createGain(); tg.gain.value = 0.006; trem.connect(tg); tg.connect(sh.gain); trem.start(H + 0.8); trem.stop(END);
    [86, 93].forEach((m) => osc('sine', hz(m), H + 0.8, END, sh));
    return END;
  }
  let playing = null;
  function entrance(hit) {
    const c = unlock(); if (!c) return;
    if (playing) { try { playing.gain.setTargetAtTime(0, c.currentTime, 0.1); } catch (e) {} }
    const out = c.createGain(); out.connect(c.destination); playing = out;
    try { compose(c, c.currentTime + 0.05, Math.max(0.4, hit || 3.6), out); } catch (e) {}
    setTimeout(() => { try { out.disconnect(); } catch (e) {} if (playing === out) playing = null; }, (hit + 11) * 1000);
  }
  /* the speaker button on the black hole screen */
  function wire() {
    const b = document.getElementById('gate-sound'); if (!b || b.dataset.w) return; b.dataset.w = '1';
    const show = () => { const on = isOn(); b.setAttribute('aria-pressed', on); b.title = on ? 'Music when you enter: on' : 'Music when you enter: off'; b.classList.toggle('off', !on); };
    b.addEventListener('click', () => { try { localStorage.setItem(KEY, isOn() ? 'off' : 'on'); } catch (e) {} if (!isOn() && playing && ctx) { try { playing.gain.setTargetAtTime(0, ctx.currentTime, 0.08); } catch (e) {} } show(); });
    show();
  }
  /* create the audio context inside the visitor's own click or key press, so that it is allowed to play */
  document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#gate') && !e.target.closest('#gate-sound')) unlock(); }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
  WL.music = { entrance, compose, isOn, unlock };
})();
