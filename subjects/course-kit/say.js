/* Fresh course kit: reading aloud with the device's own voices (no audio files).
   CKSay.set('fr-FR') chooses the language. say(text, {rate, voice: 0|1|…, on, end}) reads one piece; play(lines, {gap, on(i), end}) reads
   [{t, v}] in turn, a sentence at a time (some browsers go silent on long ones); stop() ends it. state(): 'ok', 'near' (a sister language's voice,
   such as Indonesian for Malay) or 'none'. Phones only allow speech inside a tap, so the first line is always spoken in the tap itself. */
(function (root) {
  'use strict';
  const S = root.speechSynthesis, NEAR = { ms: ['id'], fr: [], es: [], en: [] }; let lang = 'en-GB', list = [], near = false, run = 0;
  const JOKE = /bad news|good news|bells|boing|bubbles|cellos|trinoids|whisper|zarvox|albert|jester|organ|superstar|wobble|bahh|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
  const GOOD = /natural|neural|premium|enhanced|siri|google|online|amélie|thomas|audrey|aurélie|mónica|monica|marisol|jorge|daniel|kate|serena|sonia|ryan|amira|osman|yasmin/i;
  function pick() {
    if (!S) return; const vs = S.getVoices(), base = lang.slice(0, 2), is = b => v => v.lang.toLowerCase().replace('_', '-').startsWith(b);
    let c = vs.filter(is(base)).filter(v => !JOKE.test(v.name)); near = false; if (!c.length) { for (const n of NEAR[base] || []) { c = vs.filter(is(n)).filter(v => !JOKE.test(v.name)); if (c.length) { near = true; break; } } }
    const score = v => (v.lang.replace('_', '-') === lang ? 4 : 0) + (GOOD.test(v.name) ? 3 : 0) + (v.localService ? 1 : 0); list = c.sort((a, b) => score(b) - score(a));
  }
  const state = () => { if (!list.length) pick(); return list.length ? (near ? 'near' : 'ok') : 'none'; };
  const clean = t => String(t).replace(/\*|_{2,}/g, ' ').replace(/\s*\/\s*/g, ', ').replace(/\s+/g, ' ').trim();
  function one(text, o, end) {
    if (!S || state() === 'none') { end(false); return; }
    const u = new SpeechSynthesisUtterance(clean(text)), v = list[(o.voice || 0) % Math.min(list.length, 4)]; u.voice = v; u.lang = v.lang; u.rate = o.rate || .92; u.pitch = list.length < 2 && o.voice ? 1.18 : 1;
    let fin = false; const done = () => { if (!fin) { fin = true; clearTimeout(w); end(true); } }; const w = setTimeout(done, 2500 + u.text.length * 130 / u.rate); u.onend = u.onerror = done; S.speak(u); one.keep = u;   // kept, or Chrome drops it before it ends
  }
  function stop() { run++; if (S) S.cancel(); }
  function say(text, o) { o = o || {}; stop(); const me = run; one(text, o, ok => { if (me === run && o.end) o.end(ok); }); return state() !== 'none'; }
  const split = t => clean(t).match(/[^.!?…]+[.!?…]*["»”]?\s*/g) || [clean(t)];
  function play(lines, o) {
    o = o || {}; stop(); const me = run, Q = lines.flatMap((l, i) => split(l.t).map((t, k) => ({ t, v: l.v, i, first: !k }))); let n = 0, was = null;
    const next = () => { if (me !== run) return; const x = Q[n++]; if (!x) { if (o.end) o.end(); return; } const go = () => { if (me !== run) return; if (x.first && o.on) o.on(x.i); one(x.t, { voice: x.v, rate: o.rate }, next); };
      const wait = n > 1 ? (x.first ? (x.v !== was ? 480 : (o.gap || 380)) : 160) : 0; was = x.v; if (wait) setTimeout(go, wait); else go(); };
    next(); return state() !== 'none';
  }
  if (S) { pick(); if (S.addEventListener) S.addEventListener('voiceschanged', pick); addEventListener('pagehide', stop); }
  root.CKSay = { set(l) { lang = l; list = []; pick(); }, say, play, stop, state, get lang() { return lang; } };
})(window);
