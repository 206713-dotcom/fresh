/* Fresh Beyond: the narrator. Quilio's narration.js held recorded audio; Beyond speaks the film scripts with the browser's
   own speech (speechSynthesis), choosing the best English voice the device has. Nothing is downloaded or sent anywhere. */
(function () {
  'use strict';
  const S = window.speechSynthesis, U = window.SpeechSynthesisUtterance;
  // higher is better: natural / neural / premium voices first, then British English, then any English
  function score(v) {
    const n = v.name.toLowerCase(), l = (v.lang || '').toLowerCase(); if (!l.startsWith('en')) return -1;
    let s = 0;
    if (/natural|neural|premium|enhanced|wavenet|studio/.test(n)) s += 40;
    if (/google uk english|daniel|serena|kate|oliver|arthur|martha|libby|sonia|ryan|thomas/.test(n)) s += 18;
    if (/google us english|samantha|ava|allison|aria|jenny|guy|zoe|evan/.test(n)) s += 14;
    if (l === 'en-gb') s += 10; else if (l === 'en-us') s += 7; else if (l === 'en-au' || l === 'en-ie' || l === 'en-ca') s += 5;
    if (v.localService) s += 3;
    if (/compact|espeak|whisper|bad news|bells|boing|bubbles|cellos|zarvox|trinoids|albert|jester|organ|superstar|wobble|fred|junior|ralph|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/.test(n)) s -= 50;
    return s;
  }
  let best = null, ready = null;
  function pick() { const vs = S ? S.getVoices() : []; best = vs.filter(v => score(v) >= 0).sort((a, b) => score(b) - score(a))[0] || null; return best; }
  function get() {
    if (!S || !U) return Promise.resolve(null);
    if (best || pick()) return Promise.resolve(best);
    if (ready) return ready;
    // iPad and iPhone can take a while to list their voices: never remember "no voice", try again next time
    return (ready = new Promise(ok => {
      const done = () => { S.removeEventListener && S.removeEventListener('voiceschanged', done); ready = null; ok(pick()); };
      if (S.addEventListener) S.addEventListener('voiceschanged', done); else S.onvoiceschanged = done;
      setTimeout(done, 1500);
    }));
  }
  // what the narrator says for the symbols a script may contain
  const SAY = [[/\b([fgyhu])(′′|'')/g, '$1 double prime'], [/′/g, ' prime'], [/\b([fgyhu])'(?=\(|\s|,|\.|$)/g, '$1 prime'], [/²/g, ' squared'], [/³/g, ' cubed'], [/ⁿ/g, ' to the n'], [/π/g, 'pi'], [/θ/g, 'theta'], [/∞/g, 'infinity'], [/→/g, ' tends to '], [/≈/g, ' is approximately '], [/≠/g, ' is not equal to '], [/≤/g, ' is at most '], [/≥/g, ' is at least '], [/√/g, 'root '], [/∫/g, 'the integral of '], [/Σ/g, 'the sum of '], [/Δ/g, 'delta '], [/ε/g, 'epsilon'], [/δ/g, 'delta'], [/×/g, ' times '], [/÷/g, ' divided by '], [/±/g, ' plus or minus '], [/−/g, ' minus '], [/\be\^x\b/g, 'e to the x'], [/\bdy\/dx\b/g, 'd y by d x'], [/\bdx\b/g, 'd x'], [/\bln\b/g, 'log'], [/\bsin\b/g, 'sine'], [/\bcos\b/g, 'cos'], [/\btan\b/g, 'tan'], [/\s+/g, ' ']];
  const say = t => SAY.reduce((s, r) => s.replace(r[0], r[1]), String(t)).trim();
  // iPhone and iPad: Safari only lets a page speak after speech has started inside a tap, and the films speak later,
  // from the animation loop. So on the first tap, click or key press, say something silent straight away; that
  // unlocks the voice for the rest of the visit. Asking for the "playback" audio session (Safari 16.4+) stops the
  // ring/silent switch from muting it.
  let unlocked = false;
  function unlock() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    if (unlocked || !S || !U) return;
    unlocked = true;
    try { const u = new U('Fresh'); u.volume = 0; u.rate = 2; S.speak(u); } catch (e) { }   // a real word: iOS ignores blank text
  }
  ['touchend', 'click', 'keydown'].forEach(t => window.addEventListener(t, unlock, true));
  get();   // start listing voices now, so a tap on Play can speak straight away

  let alive = null;
  // When the voice is already known this runs synchronously, so a call made inside a tap speaks inside that tap (iOS needs that).
  function speak(text, rate) {
    const run = v => new Promise((ok, no) => {
      if (!v) return ok();
      const go = () => {
        try {
          const u = new U(say(text)); u.voice = v; u.lang = v.lang; u.rate = rate || 1; u.pitch = 1;
          alive = u; u.onend = () => { if (alive === u) alive = null; ok(); }; u.onerror = e => { if (alive === u) alive = null; (e && e.error === 'interrupted' || e && e.error === 'canceled') ? ok() : no(e); };
          if (S.paused) S.resume();   // iOS can leave the queue paused after a lock screen or app switch
          S.speak(u);
        } catch (e) { no(e); }
      };
      // Safari often drops an utterance spoken right after cancel(), so only cancel our own earlier line, then wait a beat.
      // (The silent unlock word is left to finish: cancelling it would push this line outside the tap.)
      if (alive) { alive = null; S.cancel(); setTimeout(go, 80); } else go();
    });
    return (best || pick()) ? run(best) : get().then(run);
  }
  function stop() { alive = null; try { if (S) S.cancel(); } catch (e) { } }
  window.BeyondVoice = { get, speak, stop, say, supported: !!(S && U), name: () => best ? best.name : '' };
})();
