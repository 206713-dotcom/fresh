/* Fresh Drama figures: performance skills (format in js/fig.js). The voice is the device's own (speechSynthesis), and speaks only when Say it is pressed. */
(function (F) {
  'use strict';
  F.def('pf-voice', { t: 'One line, many meanings', k: 'sim', h: 250,
    c: 'Change the controls, then press Say it to hear a rough version in your device’s voice. A machine cannot act: listen for the pace, pitch and pause, then say it better yourself.',
    draw(f) {
      const C = f.C, words = ['You', 'let', 'her', 'miss', 'it']; let pitch = 5, pace = 5, vol = 7, pause = 0, em = 3;
      f.rect(0, 0, 640, 250, { fill: C.paper, stroke: 'none' }); const g = f.g();
      const upd = () => {
        f.clear(g); const step = 66 + (10 - pace) * 5.5, gap = pause * 26, tot = step * 4 + gap, x0 = 320 - tot / 2;
        words.forEach((w, i) => { const x = x0 + i * step + (i >= 3 ? gap : 0), big = i === em, h = (12 + vol * 7) * (big ? 1.35 : 1), y = 158 - pitch * 9 - (big ? 10 : 0);
          f.rect(x - 24, y - h / 2, 48, h, { fill: big ? C.amber : '#d9c3e2', stroke: 'none', rx: 14 }, g); f.text(x, 222, w, { al: 'middle', cls: big ? 'lg b' : 'lg' }, g);
          if (i === 3 && pause) f.text(x - step / 2 - gap / 2, 222, pause > 2 ? '//' : '/', { al: 'middle', cls: 'lg', fill: C.rose }, g); });
        f.text(20, 26, 'High', { cls: 'sm mute' }, g); f.text(20, 196, 'Low', { cls: 'sm mute' }, g);
        const who = ['“You” points the finger: not the weather, not bad luck.', '“Let” is the accusation. You could have stopped it.', '“Her” thinks of the mother first.', '“Miss” is the loss itself.', '“It” is flat and cold, as if naming the boat were too much.'][em];
        const how = pace < 4 && vol < 5 ? 'Slow and quiet: shock, or anger held tightly in.' : pace > 7 && vol > 6 ? 'Fast and loud: it bursts out before she can think.' : pitch > 7 ? 'High: close to tears.' : pitch < 3 ? 'Low: controlled, and more dangerous.' : 'Even: she is still taking it in.';
        f.out(`<b>Stress on “${words[em]}”.</b> ${who} ${how}${pause ? ' The pause makes the audience wait for the word.' : ''}`);
      };
      f.slider({ l: 'Pitch', min: 1, max: 10, v: pitch, on: v => { pitch = v; upd(); } }); f.slider({ l: 'Pace', min: 1, max: 10, v: pace, on: v => { pace = v; upd(); } });
      f.slider({ l: 'Volume', min: 1, max: 10, v: vol, on: v => { vol = v; upd(); } }); f.slider({ l: 'Pause before “miss”', min: 0, max: 4, v: pause, on: v => { pause = v; upd(); }, fmt: v => v ? v * .5 + ' s' : 'none' });
      f.choice({ l: 'Stress', o: words, v: em, on: i => { em = i; upd(); } });
      const sp = window.speechSynthesis; let t = 0;
      if (sp && window.SpeechSynthesisUtterance) {
        f.btn('Say it', () => { sp.cancel(); clearTimeout(t); const say = s => { const u = new SpeechSynthesisUtterance(s); u.lang = 'en-GB'; u.rate = .5 + pace * .11; u.pitch = .35 + pitch * .14; u.volume = .25 + vol * .075; sp.speak(u); };
          say(words.slice(0, 3).join(' ')); if (pause) t = setTimeout(() => say('miss it'), 900 + (10 - pace) * 60 + pause * 500); else { sp.cancel(); say(words.join(' ')); } });
        f.done(() => { clearTimeout(t); sp.cancel(); });
      }
      upd();
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);
