/* Fresh Drama: Rehearse a part (#rehearse[/<extract>[/<character number>]]).
   The student picks a character. The device's own voice reads everybody else (speechSynthesis, no audio files) and stops at the student's lines.
   Phones allow speech only from a tap, so the first line is said inside the Start tap; a voice that stays silent for 3 s is given up for the next one,
   and with no English voice the lines are shown for as long as it takes to read them. Saved: dr.reh { "<extract>/<n>": [times finished, lines peeked at last time] }. */
(function (root) {
  'use strict';
  const speech = root.speechSynthesis || null, WPM = 165;
  const BAD = /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eloquence|espeak|fred|junior|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
  // how each character sounds when the device has only a voice or two: [pitch, rate]
  const TONE = { NELL: [1.15, 1.02], IDRIS: [.85, .98], MARA: [.95, .88], PILOT: [.7, 1.12], 'MRS PEMBERTON-SMYTHE': [1.3, 1.05], DUDLEY: [1.05, 1.12], 'MISS OKAFOR': [1, .92], 'MR FINCH': [.7, .88], BEATRIX: [1.2, .84] };
  const clean = s => s.replace(/\[[^\]]*\]/g, ' ').replace(/\.\.\./g, ', ').replace(/["“”]/g, '').replace(/\s+/g, ' ').trim();
  const secs = s => Math.max(1.1, s.split(' ').length / WPM * 60 + .5);
  const nice = n => n.toLowerCase().replace(/(^|[ -])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  function voices() { const v = speech ? speech.getVoices().filter(x => /^en/i.test(x.lang) && !BAD.test(x.name)) : []; return v.sort((a, b) => (b.localService - a.localService) || (/GB|AU|IE/i.test(b.lang) - /GB|AU|IE/i.test(a.lang))); }

  function choose(h) {
    const S = root.DramaScene, saved = h.store.get('dr.reh', {});
    h.view.innerHTML = `${h.setHead('p3-2', { hue: '--hue:var(--pf)', crumbs: [['#drama', 'Drama'], ['', 'Rehearse a part']], kicker: 'Practise alone', h1: 'Rehearse a part.', lead: '<p>Choose a character. Everybody else is read aloud by your device, and the scene waits when it is your line. Speak it out loud, on your feet.</p>' })}<div class="page">
      ${[1, 2].map(n => { const X = h.X[n], who = parts(X); return `<section class="tp" style="--hue:var(--${n === 1 ? 'de' : 'el'})"><header><b>${n}</b><h2>${h.esc(X.title)}</h2><small>${h.esc(X.kind)}</small></header><div class="rh-cast">${who.map((w, i) => { const k = saved[`${n}/${i}`], c = X.who.find(x => x[0] === w.n); return `<a class="lcard panel" href="#rehearse/${n}/${i}"><span class="pic">${S.cast([w.n], { h: 210, w: 200, top: 62, hue: n === 1 ? 'd' : 'e' })}</span><div class="lcard-in"><h3>${h.esc(nice(w.n))}</h3><p>${h.esc(c ? c[1] : '')}</p><div class="lcard-foot"><span>${h.plural(w.c, 'line')} to say</span>${k ? `<span>played ${k[0] === 1 ? 'once' : k[0] + ' times'}</span>` : ''}</div></div></a>`; }).join('')}</div></section>`; }).join('')}
      <p class="report-row">${h.reportBtn('Rehearse a part')}</p></div>`;
  }
  // the speaking parts of an extract, in the order of its cast list
  function parts(X) { const c = {}; X.blocks.forEach(b => { if (b.who) c[b.who] = (c[b.who] || 0) + 1; }); return X.who.map(w => w[0]).filter(n => c[n]).map(n => ({ n, c: c[n] })); }

  function play(h, n, me) {
    const X = h.X[n], P = parts(X), ME = P[me].n, key = `${n}/${me}`, names = P.map(p => p.n), $ = h.$, set = Object.assign({ show: 'full', dirs: false, rate: 1 }, h.store.get('dr.rehset', {}));
    const B = X.blocks.map(b => ({ who: b.who, dir: b.dir, a: b.lines[0][0], t: b.lines.map(l => l[1]).join(' ') })), peeked = new Set(); let at = 0, on = false, run = 0, timer = 0, dead = false, silent = !speech, VO = null;
    h.view.innerHTML = `${h.setHead(n === 1 ? 'x1-2' : 'x1-3', { cls: 'is-slim', crumbs: [['#drama', 'Drama'], ['#rehearse', 'Rehearse a part'], ['', X.title]], h1: `You are ${h.esc(nice(ME))}.` })}<div class="page rh">
      <section class="rh-stage"><div class="rh-people">${root.DramaScene.cast(names, { hue: n === 1 ? 'd' : 'e', h: 230, top: 56 })}</div>
        <div class="rh-lines" id="rhLines" aria-live="polite"></div>
        <div class="rh-ctl"><button type="button" class="chip" data-rh="back">Back</button><button type="button" class="btn" data-rh="go">Start</button><button type="button" class="chip" data-rh="peek" hidden>Show my line</button></div>
        <div class="rh-bar" role="slider" tabindex="0" aria-label="Place in the scene" aria-valuemin="1" aria-valuemax="${X.n}"><i></i></div></section>
      <div class="rh-set panel"><div><span>My lines</span>${[['full', 'Shown'], ['first', 'First letters'], ['none', 'Hidden']].map(x => `<button type="button" class="chip" data-show="${x[0]}">${x[1]}</button>`).join('')}</div><div><span>Stage directions</span><button type="button" class="chip" data-dirs="0">Show only</button><button type="button" class="chip" data-dirs="1">Read aloud</button></div><div><span>Speed</span>${[[.85, 'Slow'], [1, 'Normal'], [1.2, 'Fast']].map(x => `<button type="button" class="chip" data-rate="${x[0]}">${x[1]}</button>`).join('')}</div><p id="rhNote"></p></div>
      <section class="rh-tips sheet"><h2>Three runs</h2><ol><li><strong>Shown.</strong> Read your lines aloud and find where you breathe.</li><li><strong>First letters.</strong> Stand up. Decide what you want from the other person before each line.</li><li><strong>Hidden.</strong> Walk, sit, use a real bag or coat. Listen to the last word before yours: that is your cue.</li></ol><p>Tap the bar to jump to any place. On a keyboard, the space bar moves on.</p><p><a href="#extract/${n}">Read the whole extract, with notes</a></p></section></div>`;
    const E = { lines: $('#rhLines'), go: $('[data-rh="go"]'), peek: $('[data-rh="peek"]'), bar: $('.rh-bar'), fill: $('.rh-bar i'), note: $('#rhNote') };
    const speechHtml = t => h.esc(t).replace(/\[([^\]]*)\]/g, '<i>[$1]</i>'), first = t => h.esc(clean(t).replace(/[A-Za-z’']+/g, w => w[0] + '_'.repeat(Math.min(w.length - 1, 5))));
    const mine = b => b.who === ME, stop = () => { run++; clearTimeout(timer); if (speech) { try { speech.cancel(); } catch (e) { } } };
    function draw(done) {
      const b = B[at], pv = B[at - 1], nx = B[at + 1], my = b && mine(b), line = (x, cls) => (x ? `<p class="${cls}${x.dir ? ' is-dir' : ''}${mine(x) ? ' is-me' : ''}">${x.who ? `<b>${h.esc(nice(x.who))}</b>` : ''}<span>${cls === 'now' && mine(x) && set.show !== 'full' && !peeked.has(at) ? (set.show === 'first' ? first(x.t) : 'Your line. What is your cue?') : cls === 'next' && mine(x) && set.show !== 'full' ? '…' : speechHtml(x.t)}</span></p>` : '');
      if (done) { const k = [...peeked].sort((p, q) => p - q); E.lines.innerHTML = `<p class="now"><span>Scene over. ${set.show === 'full' ? 'Now try it with first letters only.' : k.length ? `You looked at ${h.plural(k.length, 'line')}.` : 'You did not look once.'}</span></p>${k.length ? `<div class="rh-again">${k.map(i => `<button type="button" class="chip" data-at="${Math.max(0, i - 1)}">line ${B[i].a}</button>`).join('')}</div>` : ''}`; E.go.textContent = 'Play it again'; E.peek.hidden = true; people(''); return; }
      E.lines.innerHTML = line(pv, 'prev') + line(b, 'now') + line(nx, 'next'); E.go.textContent = !on ? (at ? 'Carry on' : 'Start') : my ? 'Said it' : 'Pause'; E.peek.hidden = !(my && set.show !== 'full' && !peeked.has(at));
      E.fill.style.width = `${(b.a - 1) / (X.n - 1) * 100}%`; E.bar.setAttribute('aria-valuenow', b.a); people(b.who);
    }
    const people = who => { h.$('.rh-people').classList.toggle('is-on', on); h.$$('.rh-people .cast', h.view).forEach(g => { g.classList.toggle('is-on', g.dataset.who === who); g.classList.toggle('is-me', g.dataset.who === ME); }); };
    const note = () => { E.note.textContent = silent ? 'This device has no English voice that works here, so the other lines are shown for long enough to read.' : ''; };
    function say(text, who, then) {
      const id = ++run, T = TONE[who] || [1, .95], words = clean(text); if (!words) { timer = setTimeout(() => id === run && then(), 700); return; }
      const wait = () => { timer = setTimeout(() => { if (id === run) then(); }, secs(words) * 1000 / set.rate); }; if (silent) return wait();
      if (!VO || !VO.length) VO = voices(); const u = new SpeechSynthesisUtterance(words), v = VO.length ? VO[Math.max(0, names.indexOf(who)) % Math.min(VO.length, 5)] : null; if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
      u.pitch = T[0]; u.rate = T[1] * set.rate; let begun = false, ended = false; const end = () => { if (ended || id !== run) return; ended = true; clearTimeout(timer); timer = setTimeout(() => id === run && then(), 220); };
      u.onstart = () => { begun = true; }; u.onend = end; u.onerror = e => { if (id !== run || e.error === 'interrupted' || e.error === 'canceled') return; if (!begun) lost(); else end(); };
      const lost = () => { if (id !== run || ended) return; ended = true; try { speech.cancel(); } catch (e) { } if (v && VO.length > 1) VO = VO.filter(x => x !== v); else { silent = true; note(); } say(text, who, then); };
      try { speech.resume(); speech.speak(u); } catch (e) { return lost(); }
      clearTimeout(timer); timer = setTimeout(() => { if (id !== run) return; if (!begun && !speech.speaking) lost(); else if (!begun) lost(); else timer = setTimeout(end, secs(words) * 2000 / u.rate + 2500); }, 3000);
    }
    function step() {   // play the line at `at`
      if (dead) return; if (at >= B.length) { finish(); return; }
      const b = B[at]; draw(); if (mine(b)) return;   // wait for the student
      const on1 = () => { at++; step(); }; if (b.dir && !set.dirs) { const id = ++run; timer = setTimeout(() => id === run && on1(), Math.min(12000, 900 + b.t.length * 45)); return; }
      say(b.dir ? b.t.replace(/[[\]]/g, '') : b.t, b.who, on1);
    }
    function finish() { stop(); on = false; at = B.length; E.fill.style.width = '100%'; const A = h.store.get('dr.reh', {}), o = A[key] || [0, 0]; A[key] = [o[0] + 1, peeked.size]; h.store.set('dr.reh', A); h.earn(10, 'Rehearsed a scene', 'reh:' + key); draw(true); }
    function go() {
      if (at >= B.length) { at = 0; peeked.clear(); on = true; step(); return; }
      if (!on) { on = true; step(); const s = h.$('.rh-stage'), r = s.getBoundingClientRect(), bar = h.$('.bar'), up = bar && getComputedStyle(bar).position === 'sticky' ? bar.offsetHeight : 0; if (r.bottom > innerHeight - 60) scrollBy({ top: r.top - up - 16, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
      if (mine(B[at])) { at++; step(); return; }
      on = false; stop(); draw();
    }
    const jump = i => { stop(); at = Math.max(0, Math.min(B.length - 1, i)); if (on) step(); else draw(); };
    const click = e => {
      const c = e.target.closest('[data-rh]'); if (c) { const k = c.dataset.rh; if (k === 'go') go(); else if (k === 'back') jump(at >= B.length ? B.length - 1 : at - 1); else { peeked.add(at); draw(); } return; }
      const a = e.target.closest('[data-at]'); if (a) { on = true; jump(+a.dataset.at); return; }
      const s = e.target.closest('[data-show],[data-dirs],[data-rate]'); if (s) { if (s.dataset.show) set.show = s.dataset.show; if (s.dataset.dirs) set.dirs = s.dataset.dirs === '1'; if (s.dataset.rate) set.rate = +s.dataset.rate; h.store.set('dr.rehset', set); chips(); if (at < B.length) draw(); return; }
      const bar = e.target.closest('.rh-bar'); if (bar) { const r = bar.getBoundingClientRect(), n1 = 1 + (e.clientX - r.left) / r.width * (X.n - 1); let i = 0; B.forEach((b, k) => { if (b.a <= n1) i = k; }); jump(i); }
    };
    const keys = e => { if (/input|textarea|select/i.test(e.target.tagName)) return; if (e.target === E.bar && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); jump(at + (e.key === 'ArrowLeft' ? -1 : 1)); return; } if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); go(); } };
    const chips = () => { h.$$('[data-show]', h.view).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.show === set.show))); h.$$('[data-dirs]', h.view).forEach(b => b.setAttribute('aria-pressed', String((b.dataset.dirs === '1') === !!set.dirs))); h.$$('[data-rate]', h.view).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.rate === set.rate))); };
    const load = () => { VO = voices(); }; if (speech) { load(); speech.addEventListener && speech.addEventListener('voiceschanged', load); } const hide = () => { if (document.hidden && on && at < B.length && !mine(B[at])) { on = false; stop(); draw(); } };
    h.view.addEventListener('click', click); document.addEventListener('keydown', keys); document.addEventListener('visibilitychange', hide); chips(); note(); draw();
    return () => { dead = true; stop(); h.view.removeEventListener('click', click); document.removeEventListener('keydown', keys); document.removeEventListener('visibilitychange', hide); if (speech && speech.removeEventListener) speech.removeEventListener('voiceschanged', load); };
  }

  root.DramaRehearse = { show(h, hash) { const [, n, me] = hash.split('/'); if ((n === '1' || n === '2') && me != null && parts(h.X[n])[+me]) return play(h, +n, +me); choose(h); if (n === '2') { const s = h.$$('.tp', h.view)[1]; if (s) setTimeout(() => s.scrollIntoView({ block: 'start' }), 60); } } };
})(typeof window !== 'undefined' ? window : globalThis);
