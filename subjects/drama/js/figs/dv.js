/* Fresh Drama figures: devising (format in js/fig.js). */
(function (F) {
  'use strict';
  F.def('dv-path', { t: 'From a stimulus to a performance', k: 'dia', h: 350, c: 'Tap a stage to see what happens in it. Real devising goes back as often as it goes forward: the dashed arrow is normal.',
    draw(f) {
      const C = f.C; f.rect(0, 0, 640, 350, { fill: C.paper, stroke: 'none' });
      const P = [[95, 70], [245, 70], [395, 70], [545, 70], [545, 235], [395, 235], [245, 235], [95, 235]], N = ['Stimulus', 'Explore', 'Decide', 'Outline', 'Improvise', 'Fix', 'Show', 'Perform'],
        D = ['Your teacher gives you a starting point: an image, a poem, an issue, a style.', 'Mind maps, still images, improvisation, research. No plot yet.', 'Agree the dramatic intention in one sentence, and the style that suits it.', 'Write the scenario: what changes in each scene.', 'Play each scene, record it, keep the best and cut the rest.', 'Set the words, the moves, the transitions and the cues.', 'Try it on someone new. Watch their faces. Change things.', 'Live, to an audience. Then write down their reactions the same day.'];
      for (let i = 0; i < 7; i++) { const a = P[i], b = P[i + 1]; if (i === 3) f.arrow(a[0], 138, b[0], 198, { stroke: C.plum, 'stroke-width': 2.4 }); else f.arrow(a[0] + (b[0] > a[0] ? 40 : -40), a[1], b[0] + (b[0] > a[0] ? -42 : 42), b[1], { stroke: C.plum, 'stroke-width': 2.4 }); }
      f.arrowPath('M245 200Q320 130 505 212', { stroke: C.rose, 'stroke-width': 2, 'stroke-dasharray': '6 5' }); f.text(338, 152, 'go back and change it', { al: 'middle', cls: 'sm', fill: C.rose });
      P.forEach((p, i) => { f.circle(p[0], p[1], 34, { fill: i === 0 ? C.amber : i === 7 ? C.plum : '#ecdff1', stroke: C.plum, 'stroke-width': 2 }); f.text(p[0], p[1] + 7, String(i + 1), { al: 'middle', cls: 'lg b', fill: i === 7 ? '#fff' : C.ink }); f.label(p[0], p[1] + 34, N[i], { at: [p[0], p[1] + 48], d: D[i], dot: false }); });
    } });

  F.def('dv-shapes', { t: 'Four structures for one story', k: 'sim', h: 290, c: 'The same five events, told in four orders. The numbers show the order in which things happened; the row shows the order in which the audience sees them.',
    draw(f) {
      const C = f.C, E = ['They were friends', 'A secret is told', 'She leaves', 'He finds the letter', 'They meet again'], col = ['#8bb07a', '#c98aa6', '#6b2f86', '#f0a63a', '#1f6f7a'];
      const S = [['Linear', [0, 1, 2, 3, 4], 'The audience moves forward with the characters and asks: <b>what happens next?</b>'], ['Cyclical', [4, 0, 1, 2, 3, 4], 'We begin and end with the same meeting. The second time we understand it, so the audience asks: <b>what has changed?</b>'], ['Flashback', [3, 0, 1, 3, 2, 4], 'We start with the letter and keep returning to the past. The audience asks: <b>how did it come to this?</b>'], ['Episodic', [2, 0, 4, 1, 3], 'Separate scenes, joined by a theme and not by cause and effect. The audience asks: <b>how do these belong together?</b>']];
      f.rect(0, 0, 640, 290, { fill: C.paper, stroke: 'none' }); const g = f.g();
      const pick = i => { f.clear(g); const [n, o, t] = S[i], w = 566 / o.length; f.text(320, 34, n, { al: 'middle', cls: 'lg b' }, g);
        o.forEach((e, k) => { const x = 40 + k * w + w / 2, y = 84; if (k) { if (i === 3) f.line(x - w / 2, y + 6, x - w / 2, y + 84, { stroke: C.grey, 'stroke-dasharray': '3 6' }, g); else f.arrow(x - w / 2 - 7, y + 45, x - w / 2 + 8, y + 45, { stroke: C.ink2 }, g); }
          f.rect(x - w / 2 + 11, y, w - 22, 90, { fill: col[e], stroke: 'none', rx: 12 }, g); f.text(x, y + 57, String(e + 1), { al: 'middle', cls: 'lg b', fill: '#fff' }, g);
          const L = E[e].split(' '), m = Math.ceil(L.length / 2); f.text(x, y + 118, L.length > 2 ? L.slice(0, m).join(' ') + '\n' + L.slice(m).join(' ') : E[e], { al: 'middle', cls: 'sm' }, g); });
        f.text(320, 272, 'What the audience sees, from left to right', { al: 'middle', cls: 'sm mute' }, g); f.out(t); };
      f.choice({ l: 'Structure', o: S.map(x => x[0]), on: pick }); pick(0);
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);
