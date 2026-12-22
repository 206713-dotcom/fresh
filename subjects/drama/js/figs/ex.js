/* Fresh Drama figures: the exam (format in js/fig.js). */
(function (F) {
  'use strict';
  F.def('ex-time', { t: 'Two and a half hours, eighty marks', k: 'dia', h: 250, c: 'The marks are Cambridge’s. The minutes are Fresh’s suggestion.',
    draw(f) {
      const C = f.C, x0 = 30, K = 580 / 150; f.rect(0, 0, 640, 250, { fill: C.paper, stroke: 'none' });
      let x = x0; [['Read', 10, C.grey, 'Read both extracts and every question. Choose your 15-mark question in Section B.'], ['Section A\n30 marks', 50, C.plum, 'Extract 1. Up to eight questions, 2 to 10 marks each. Answer them all.'], ['Section B\n25 marks', 42, C.teal, 'Extract 2. The 10-mark question, then one 15-mark question from a choice of two.'], ['Section C\n25 marks', 42, C.clay, 'Your own devised piece: a 10-mark and a 15-mark question.'], ['Check', 6, C.grey, 'Have you answered every part? Does every point have a reason?']].forEach((s, i) => {
        const w = s[1] * K; f.rect(x, 82, w, 78, { fill: s[2], stroke: '#fff', 'stroke-width': 2 }); f.text(x + w / 2, i === 4 ? 180 : 180, s[1] + (i === 0 || i === 4 ? '' : ' min'), { al: 'middle', cls: 'sm b' });
        f.label(x + w / 2, 82, s[0], { at: [f.clamp(x + w / 2, 46, 606), i % 4 ? 46 : 60], al: 'middle', d: s[3], col: s[2] }); x += w; });
      f.line(x0, 204, 610, 204, { stroke: C.ink2 }); [0, 30, 60, 90, 120, 150].forEach(m => { f.line(x0 + m * K, 200, x0 + m * K, 208, { stroke: C.ink2 }); f.text(x0 + m * K, 228, m === 150 ? '2 h 30' : m === 0 ? '0' : m === 60 ? '1 h' : m === 120 ? '2 h' : m + '', { al: 'middle', cls: 'sm mute' }); });
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);
