// What makes the two Riemann films look and sound like cinema, shared by both (rh-intro.js, rh-film.js):
// film grain and a vignette drawn over each frame, and an original score made live in the browser (Web Audio; no music
// file): for each scene its own chords, spread evenly over the scene, as a soft string pad, a low bass and a few piano
// notes on its beat. The score follows the film's clock, so seeking, pausing and the narration's timing stay in step.
// It starts only when the student presses play, and has its own on/off button, remembered in the browser.
(function () {
  'use strict';
  const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- the look ----------
  let GRAIN = null;
  const VIG = {};
  function grain() {
    if (GRAIN) return GRAIN;
    GRAIN = [];
    for (let k = 0; k < 4; k++) {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d'), im = x.createImageData(128, 128);
      for (let i = 0; i < 128 * 128; i++) { const v = Math.random() * 255 | 0; im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = v; im.data[4 * i + 3] = 255; }
      x.putImageData(im, 0, 0); GRAIN.push(c);
    }
    return GRAIN;
  }
  // a vignette of a given strength (edge darkness), made once
  function vignette(edge) {
    if (VIG[edge]) return VIG[edge];
    const c = document.createElement('canvas'); c.width = 320; c.height = 180;
    const v = c.getContext('2d'), gr = v.createRadialGradient(160, 90, 40, 160, 90, 190);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.6, `rgba(0,0,0,${edge * 0.26})`); gr.addColorStop(1, `rgba(0,0,0,${edge})`);
    v.fillStyle = gr; v.fillRect(0, 0, 320, 180);
    return (VIG[edge] = c);
  }
  // one per film: draws the vignette and the grain (new grain twelve times a second while playing)
  function look(o) {
    o = Object.assign({ edge: 0.7, grain: 0.045 }, o);
    let gi = 0, gf = 0;
    return {
      draw(g, W, H, playing) {
        const G = grain();
        g.drawImage(vignette(o.edge), 0, 0, W, H);
        if (playing && !REDUCED && (gf += 1) % 5 === 0) gi = (gi + 1) % G.length;
        g.save(); g.translate((gi * 37) % 128, (gi * 71) % 128); g.globalAlpha = o.grain;
        g.fillStyle = g.createPattern(G[gi], 'repeat'); g.fillRect(-128, -128, W + 256, H + 256); g.restore();
      },
      vignette: () => vignette(o.edge)
    };
  }

  // ---------- the score ----------
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const IV = { '': [0, 4, 7], m: [0, 3, 7], m9: [0, 3, 7, 14], M7: [0, 4, 7, 11], sus: [0, 2, 7], add9: [0, 4, 7, 14] };
  function chordOf(name) {
    const m = /^([A-G])(b|#)?(.*)$/.exec(name), pc = (PC[m[1]] + (m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0) + 12) % 12, iv = IV[m[3]] || IV[''];
    const base = 53 + ((pc - 5 + 12) % 12);   // pad notes from F3 up
    return { bass: 36 + pc, pad: iv.map((i) => base + i), top: iv.map((i) => base + 12 + i) };
  }
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const hash = (a, b) => { const x = Math.sin(a * 91.37 + b * 12.9898) * 43758.5453; return x - Math.floor(x); };
  function makeScore() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC(), out = ctx.createGain(), comp = ctx.createDynamicsCompressor(), rev = ctx.createConvolver(), wet = ctx.createGain();
    out.gain.value = 0; wet.gain.value = 0;
    // a hall: three seconds of fading noise
    const n = Math.round(ctx.sampleRate * 3.2), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    rev.buffer = ir;
    out.connect(comp); rev.connect(wet); wet.connect(comp); comp.connect(ctx.destination);
    const live = new Set();
    function voice(when, len, rel, build) {
      const g = ctx.createGain(), nodes = build(g);
      const v = { g, nodes };
      live.add(v);
      nodes.forEach((o) => { o.start(when); o.stop(when + len + rel + 0.1); });
      nodes[0].onended = () => live.delete(v);
      return v;
    }
    // a chord: string pad (three slightly detuned saws per note, softened) and a bass
    function chord(when, len, name, last) {
      const c = chordOf(name), rel = last ? 6 : 2.6, att = Math.min(2.4, len * 0.4);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 0.4;
      f.connect(out); f.connect(rev);
      voice(when, len, rel, (g) => {
        g.connect(f);
        g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.045, when + att);
        g.gain.setValueAtTime(0.045, when + len); g.gain.linearRampToValueAtTime(0, when + len + rel);
        const os = [];
        for (const m of c.pad) for (const dt of [-7, 0, 6]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = dt; o.connect(g); os.push(o); }
        return os;
      });
      voice(when, len, rel, (g) => {
        g.connect(out);
        g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.11, when + att);
        g.gain.setValueAtTime(0.11, when + len); g.gain.linearRampToValueAtTime(0, when + len + rel);
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(c.bass); o.connect(g); return [o];
      });
    }
    // a piano-like note: a quick strike that rings away into the hall
    function note(when, m, vel) {
      const g2 = ctx.createGain(); g2.gain.value = 0.35;
      voice(when, 0, 3.2, (g) => {
        g.connect(out); g.connect(rev);
        g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.085 * vel, when + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, when + 3.2);
        const a = ctx.createOscillator(), b = ctx.createOscillator(), c = ctx.createOscillator();
        a.type = 'triangle'; a.frequency.value = mtof(m);
        b.type = 'sine'; b.frequency.value = mtof(m) * 2; b.connect(g2); g2.connect(g);
        c.type = 'sine'; c.frequency.value = mtof(m) * 1.002; a.connect(g); c.connect(g);
        return [a, b, c];
      });
    }
    function hush(fade) {
      const now = ctx.currentTime;
      for (const v of live) { try { v.g.gain.cancelScheduledValues(now); v.g.gain.setValueAtTime(v.g.gain.value, now); v.g.gain.linearRampToValueAtTime(0, now + fade); v.nodes.forEach((o) => o.stop(now + fade + 0.05)); } catch (e) { /* already ended */ } }
      live.clear();
    }
    function ramp(p, v, fade) { const now = ctx.currentTime; p.cancelScheduledValues(now); p.setValueAtTime(p.value, now); p.linearRampToValueAtTime(v, now + fade); }
    function level(v, fade) { ramp(out.gain, v, fade || 0.6); ramp(wet.gain, v * 0.92, fade || 0.6); }
    return { ctx, chord, note, hush, level };
  }

  // the score of one film: o = { scenes, table (one { ch, beat, p } per scene), button, key, level() }
  function music(o) {
    const S = o.scenes, M = o.table, btn = o.button;
    let sc = null, mT = -1, on = true, playing = false;
    try { on = localStorage.getItem(o.key) !== 'off'; } catch (e) { /* private mode */ }
    function ui() { if (!btn) return; btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', on ? 'Music on' : 'Music off'); btn.classList.toggle('off', !on); }
    ui();
    const lv = () => (on ? o.level() : 0);
    const sceneAt = (t) => { for (let i = S.length - 1; i >= 0; i--) if (t >= S[i].start) return i; return 0; };
    const isLast = (i, k) => i === S.length - 1 && k === M[i].ch.length - 1;
    function start() {
      playing = true;
      if (!on) return;
      if (!sc) { try { sc = makeScore(); } catch (e) { sc = null; } if (!sc) { if (btn) btn.hidden = true; return; } }
      if (sc.ctx.state !== 'running') sc.ctx.resume().catch(() => {});
      mT = -1; sc.level(lv(), 1.2);
    }
    function stop(fade) { playing = false; if (!sc) return; sc.level(0, fade || 0.5); sc.hush((fade || 0.5) + 0.2); mT = -1; }
    // schedule what falls in the next third of a second of film time
    function tick(T) {
      if (!sc || !on || !playing) return;
      const now = sc.ctx.currentTime, at = (ft) => now + Math.max(0, ft - T);
      if (mT < 0 || T < mT - 0.8 || T > mT + 1.2) {       // a jump: start the chord under the new moment
        sc.hush(0.4);
        const i = sceneAt(T), L = S[i].dur / M[i].ch.length, k = Math.min(M[i].ch.length - 1, Math.floor((T - S[i].start) / L));
        sc.chord(now + 0.05, Math.max(0.5, S[i].start + (k + 1) * L - T), M[i].ch[k], isLast(i, k));
        mT = T;
      }
      const a = mT, b = T + 0.3;
      if (b <= a) return;
      for (let i = 0; i < S.length; i++) {
        const s = S[i], m = M[i], e = s.start + s.dur;
        if (e <= a || s.start >= b) continue;
        const L = s.dur / m.ch.length;
        for (let k = 0; k < m.ch.length; k++) { const tk = s.start + k * L; if (tk >= a && tk < b) sc.chord(at(tk), L, m.ch[k], isLast(i, k)); }
        for (let j = 1; s.start + j * m.beat < e - 1.2; j++) {
          const tb = s.start + j * m.beat;
          if (tb < a || tb >= b || hash(i + 1, j) > m.p) continue;
          const c = chordOf(m.ch[Math.min(m.ch.length - 1, Math.floor((tb - s.start) / L))]), r = hash(j, i + 7);
          sc.note(at(tb), c.top[Math.floor(r * c.top.length)] + (r > 0.8 ? 12 : 0), 0.6 + 0.4 * hash(j * 3, i));
        }
      }
      mT = b;
    }
    function relevel() { if (sc && playing && on) sc.level(lv(), 0.8); }
    if (btn) btn.addEventListener('click', () => {
      on = !on; ui();
      try { localStorage.setItem(o.key, on ? 'on' : 'off'); } catch (e) { /* private mode */ }
      if (on && playing) { const p = playing; start(); playing = p; } else if (sc) { sc.level(0, 0.6); sc.hush(0.8); mT = -1; }
    });
    return { start, stop, tick, relevel };
  }

  window.RHCinema = { look, music, makeScore, chordOf, hash };
})();
