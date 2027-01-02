/* Fresh Beyond: video lessons, the shared core. Turns a lesson script (beyond/vl/<lecture>.js, format in FORMAT.md §7)
   into the list of scenes the player draws and the narrator reads, one sentence at a time. Used by the page
   (js/video-lessons.js) and by the recording script (.beyond-narration/vl-cues.mjs), so the recording always matches
   the script: an edited script changes the signature and the page falls back to the device voice until it is re-recorded. */
(function (root) {
  'use strict';
  const LETTER = 'abcdefgh';
  const words = s => String(s || '').split(/\s+/).filter(Boolean).length;
  // sentences end at . ! or ? followed by a space (so 2.5 and 0.01 stay whole)
  const sentences = n => String(n || '').replace(/\s+/g, ' ').trim().split(/(?<=[.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/).map(x => x.trim()).filter(Boolean);
  // How the recorded voice should read what is left of symbols (scripts are written in words; this is a safety net)
  const SAY = [[/\bε0|ε₀/g, 'epsilon nought'], [/\bμ0|μ₀/g, 'mu nought'], [/Ω/g, ' ohms'], [/μ/g, 'micro'], [/ε/g, 'epsilon'], [/ρ/g, 'rho'], [/σ/g, 'sigma'], [/λ/g, 'lambda'], [/θ/g, 'theta'], [/φ|ϕ/g, 'phi'], [/Φ/g, 'phi'], [/ω/g, 'omega'], [/π/g, 'pi'], [/τ/g, 'tau'], [/Δ/g, 'delta '], [/°/g, ' degrees'],
    [/×/g, ' times '], [/÷/g, ' divided by '], [/±/g, ' plus or minus '], [/−/g, ' minus '], [/≈/g, ' is about '], [/→/g, ' to '], [/²/g, ' squared'], [/³/g, ' cubed'], [/√/g, 'root '], [/=/g, ' equals '], [/%/g, ' percent'], [/[*_$\\{}^]/g, ' '], [/\s+([.,;:!?])/g, '$1'], [/\s{2,}/g, ' ']];
  const speak = t => SAY.reduce((s, r) => s.replace(r[0], r[1]), String(t || '')).trim();

  // a script → scenes. Questions, worked examples and exam-style questions open into several scenes.
  function prepare(v) {
    const scenes = [], chapters = []; let qn = 0, xn = 0, en = 0;
    (v.chapters || []).forEach((c, ci) => {
      chapters.push({ t: c.t, at: scenes.length });
      if (v.ink) {   // written by the pen (vl-ink.js): short scenes on one board; a scene with `ask` waits for the student, and the scenes after it answer it
        let q = null; (c.s || []).forEach((x, i) => { const s = Object.assign({ k: 'ink', ch: ci }, x); if (!i) s.clear = 1; if (s.ask) { q = ++qn; Object.assign(s, { clear: 1, phase: 0, qi: q, pause: 1, min: x.min || 5 }); } else if (s.clear) q = null; else if (q) Object.assign(s, { phase: 1, qi: q }); scenes.push(s); }); return;
      }
      if (!v.bare) scenes.push({ k: 'title', ch: ci, t: c.t, sub: c.sub || '', n: c.n || `Chapter ${ci + 1}. ${c.t}.` });
      (c.s || []).forEach(x => {
        if (x.k === 'q') {   // your turn: the question and a pause, then the answer with every reason
          qn++;
          scenes.push(Object.assign({}, x, { ch: ci, phase: 0, qi: qn, pause: 1, min: x.min || 7, n: `${v.bare ? 'Your turn.' : `Question ${qn}.`} ${x.qn || x.q} ${x.o ? 'Pause the video and choose your answer.' : 'Pause the video and work it out.'}` }));
          scenes.push(Object.assign({}, x, { ch: ci, phase: 1, qi: qn, n: x.an || x.a }));
        } else if (x.k === 'calc') {   // a worked example: try it first, then one step at a time on the board
          en++;
          scenes.push(Object.assign({}, x, { ch: ci, ei: en, tryit: 1, pause: 1, min: x.min || 8, n: `Worked example ${en}. ${x.qn || x.q} Pause the video and try it yourself first. Then we will solve it together.` }));
          (x.steps || []).forEach((p, i) => scenes.push(Object.assign({}, x, { ch: ci, ei: en, si: i, n: p.n || p.why || '' })));
        } else if (x.k === 'xq') {   // an exam-style structured question: all of it, a long pause, then the mark scheme part by part
          xn++; const tot = x.parts.reduce((a, p) => a + (p.m || 1), 0);
          scenes.push(Object.assign({}, x, { ch: ci, xi: xn, tot, phase: 0, pause: 1, min: x.min || 14, n: `${v.challenge ? 'Challenge' : 'Exam-style question'}${xn > 1 ? ' ' + xn : ''}, ${tot} marks. ${x.ctxn || x.ctx} ${x.parts.map((p, i) => `Part ${LETTER[i]}, ${p.m || 1} mark${(p.m || 1) > 1 ? 's' : ''}. ${p.qn || p.q}`).join(' ')} Pause the video and write full answers${v.challenge ? '' : ', as you would in the exam'}.` }));
          x.parts.forEach((p, i) => scenes.push(Object.assign({}, x, { ch: ci, xi: xn, tot, phase: 1, pi: i, n: `Part ${LETTER[i]}. ${p.an || ''}` })));
        } else scenes.push(Object.assign({ ch: ci }, x));
      });
    });
    let at = 0;
    scenes.forEach(s => { s.n = String(s.n || '').replace(/\s+/g, ' ').trim(); s.sen = sentences(s.n); s.m0 = s.min || 0; estimate(s, v.wps); s.t0 = at; at += s.d; });
    chapters.forEach(c => { c.t0 = scenes[c.at].t0; });
    return Object.assign({}, v, { scenes, chapters, dur: at });
  }
  // timing before (or without) a recording: about 2.6 words a second, sentences back to back
  // (the 3D films say how fast they are told: wps, with shorter breaths)
  function estimate(s, wps) {
    let a = wps ? 0.2 : 0.35; s.ss = s.sen.map(x => { const d = words(x) / (wps || 2.6) + 0.25, r = [a, a + d]; a += d + (wps ? 0.1 : 0.2); return r; });
    s.say = a; s.d = Math.max(a + (wps ? 0.25 : 0.5), s.m0 ? a + s.m0 : 0, 2.5);
  }
  // with a recording: each scene's length and each sentence's start and end come from the audio
  function timeWith(v, rec) {
    let at = 0;
    v.scenes.forEach((s, i) => { s.d = rec.d[i]; s.ss = rec.s[i]; s.say = s.ss.length ? s.ss[s.ss.length - 1][1] : 0.3; s.t0 = at; at += s.d; });
    v.chapters.forEach(c => { c.t0 = v.scenes[c.at].t0; }); v.dur = at; return v;
  }
  // what the voice reads, scene by scene and sentence by sentence, and the pause each scene must keep
  const cues = v => v.scenes.map(s => ({ say: s.sen.map(speak), min: s.m0 }));
  const fnv = t => { let h = 0x811c9dc5; for (const ch of String(t)) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
  const sig = v => fnv(JSON.stringify(cues(v)));
  // u (0..1 through a scene) at which something marked "at: k" appears: the start of sentence k (k may be fractional)
  function uAt(s, k) {
    k = +k; if (!isFinite(k) || k < 0) k = 0; const L = s.ss || [], n = L.length; if (!n) return Math.min(0.9, k * 0.2);
    const i = Math.max(0, Math.min(n - 1, Math.floor(k))), f = k - Math.floor(k), r = L[i], t = k >= n ? r[1] : r[0] + (r[1] - r[0]) * f;
    return Math.max(0, Math.min(0.98, t / s.d));
  }
  root.BVLCore = { prepare, timeWith, cues, sig, fnv, uAt, sentences, speak, words, LETTER };
})(typeof window !== 'undefined' ? window : globalThis);
