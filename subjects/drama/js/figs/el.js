/* Fresh Drama figures: elements of practical drama (format in js/fig.js). */
(function (F) {
  'use strict';
  F.def('el-curve', { t: 'Shape the tension of The Last Ferry', k: 'sim', h: 330,
    c: 'Drag the five points up and down to decide how tense each stage should feel. A model to think with, not a rule: many great plays break this shape.',
    draw(f) {
      const C = f.C, N = ['Exposition', 'Rising\naction', 'Climax', 'Falling\naction', 'Resolution'], L = ['Nell waits', 'Idris arrives', 'The truth', 'The ticket', 'The clock'], v = [2, 5, 9.5, 6, 3], X = i => 80 + i * 122, Y = t => 236 - t * 19;
      f.rect(0, 0, 640, 330, { fill: C.paper, stroke: 'none' });
      [0, 5, 10].forEach(t => f.line(44, Y(t), 612, Y(t), { stroke: C.faint }));
      f.text(44, 30, 'Tension', { cls: 'sm mute' });
      const area = f.path('', { fill: 'rgba(240,166,58,.22)', stroke: 'none' }), line = f.path('', { stroke: C.plum, 'stroke-width': 3.5 });
      N.forEach((n, i) => { f.text(X(i), 262, n, { al: 'middle', cls: 'sm b' }); f.text(X(i), 312, L[i], { al: 'middle', cls: 'sm mute' }); });
      const say = () => {
        const top = v.indexOf(Math.max(...v)), flat = Math.max(...v) - Math.min(...v) < 2.5;
        f.out(flat ? '<b>Flat.</b> With so little change, the audience has nothing to wait for. Add contrast.' : v[0] > 7 ? '<b>A very tense opening.</b> Exciting, but there is little room left to build. You would need a release early on.' : top === 2 ? '<b>A classic shape.</b> It climbs to the climax and then lets the audience breathe.' : top === 4 ? '<b>It ends at its highest point.</b> That is a cliffhanger: the audience leaves with the question.' : top === 0 ? '<b>The best is over first.</b> Interest will fall unless something new is discovered.' : top === 1 ? '<b>An early peak.</b> The climax will feel smaller than what came before it.' : '<b>A late peak.</b> The surprise comes after the argument, when the clock’s secret is told. That can work well here.');
      };
      const upd = () => { const P = v.map((t, i) => [X(i), Y(t)]), d = f.smooth(P); f.set(line, { d }); f.set(area, { d: d + `L${X(4)} ${Y(0)}L${X(0)} ${Y(0)}Z` }); dots.forEach((e, i) => f.set(e, { cx: X(i), cy: Y(v[i]) })); say(); };
      const dots = v.map((t, i) => { const e = f.circle(0, 0, 13, { fill: C.amber, stroke: '#fff', 'stroke-width': 3 }); f.drag(e, { label: 'Tension at the ' + N[i].replace('\n', ' '), on: (x, y) => { v[i] = f.clamp((236 - y) / 19, 0, 10); upd(); }, key: (dx, dy) => { v[i] = f.clamp(v[i] - dy * .5, 0, 10); upd(); } }); return e; });
      upd();
    } });

  F.def('el-status', { t: 'Status: change the body, change the power', k: 'sim', h: 330,
    c: 'Set each person’s status from 1 (lowest) to 10 (highest). Watch the spine, the head, the feet and the space they take.',
    draw(f) {
      const C = f.C, st = [8, 3]; f.rect(0, 0, 640, 330, { fill: C.wall, stroke: 'none' }); f.rect(0, 268, 640, 62, { fill: C.floor, stroke: 'none' });
      const g = f.g(), tag = [f.text(190, 318, '', { al: 'middle', cls: 'b' }), f.text(450, 318, '', { al: 'middle', cls: 'b' })];
      const body = (x, dir, s, col) => {   // s: 0 low … 1 high; dir: which way they face
        const lean = (1 - s) * 34 * dir, hip = [x, 194 + (1 - s) * 10], neck = [x + lean, 116 + (1 - s) * 32], head = [neck[0] + (1 - s) * 13 * dir, neck[1] - 24 + (1 - s) * 13], w = 9 + s * 22;
        const line = (P, sw, c) => f.polyline(P, { stroke: c || col, 'stroke-width': sw || 17 }, g);
        line([[x - w, 268], [x - w * .6, 230], hip]); line([[x + w, 268], [x + w * .6, 230], hip]); line([hip, [(hip[0] + neck[0]) / 2 - (1 - s) * 5 * dir, (hip[1] + neck[1]) / 2], neck], 30);
        if (s > .62) { line([[neck[0] - 13, neck[1] + 10], [neck[0] - 40, neck[1] + 38], [hip[0] - 14, hip[1] - 4]], 11); line([[neck[0] + 13, neck[1] + 10], [neck[0] + 40, neck[1] + 38], [hip[0] + 14, hip[1] - 4]], 11); }
        else if (s < .38) { line([[neck[0] - 8, neck[1] + 12], [x + lean * .7 - 16, neck[1] + 46], [x + lean + 16 * dir, neck[1] + 54]], 11); line([[neck[0] + 8, neck[1] + 12], [x + lean * .7 + 16, neck[1] + 46], [x + lean + 12 * dir, neck[1] + 60]], 11); }
        else { line([[neck[0] - 13, neck[1] + 10], [neck[0] - 21, neck[1] + 44], [neck[0] - 18, neck[1] + 78]], 11); line([[neck[0] + 13, neck[1] + 10], [neck[0] + 21, neck[1] + 44], [neck[0] + 18, neck[1] + 78]], 11); }
        f.circle(head[0], head[1], 21, { fill: C.skin, stroke: 'none' }, g);
        const gy = (1 - s) * 11 - s * 1; f.circle(head[0] + 11 * dir, head[1] + gy, 2.6, { fill: C.ink, stroke: 'none' }, g);
      };
      const upd = () => {
        f.clear(g); body(190, 1, (st[0] - 1) / 9, C.plum); body(450, -1, (st[1] - 1) / 9, C.teal); f.say(tag[0], 'A · ' + st[0]); f.say(tag[1], 'B · ' + st[1]);
        const d = st[0] - st[1], hi = d > 0 ? 'A' : 'B', lo = d > 0 ? 'B' : 'A';
        f.out(Math.abs(d) <= 1 ? (st[0] > 6 ? '<b>Equals, both high.</b> Nobody will give way. This is the start of a fight, or a deal.' : st[0] < 4 ? '<b>Equals, both low.</b> Each waits for the other. This can be tender, or very funny.' : '<b>Equals.</b> They can be honest with each other.') : Math.abs(d) >= 6 ? `<b>${hi} dominates.</b> ${hi} takes up space with a lifted chest; ${lo} folds in and looks down. If ${lo} suddenly straightens up, the whole audience will notice.` : `<b>${hi} has the edge.</b> ${lo} has given away a little height and a little space, and could win it back with one good line.`);
      };
      ['A', 'B'].forEach((n, i) => f.slider({ l: 'Status of ' + n, min: 1, max: 10, v: st[i], on: v => { st[i] = v; upd(); } })); upd();
    } });

  F.def('el-prox', { t: 'Proxemics: move them apart, bring them close', k: 'sim', h: 270,
    c: 'Drag the figure in teal. The distances are Edward T. Hall’s four zones, as approximate averages; comfortable distance varies between cultures.',
    draw(f) {
      const C = f.C, x0 = 110, K = 108; let d = 2.4, face = 0;   // K px a metre
      f.rect(0, 0, 640, 270, { fill: C.wall, stroke: 'none' });
      [[3.6, 5, '#e6d9ea', 'Public'], [1.2, 3.6, '#dcc7e3', 'Social'], [.45, 1.2, '#cfa9d6', 'Personal'], [0, .45, '#c98aa6', 'Intimate']].forEach(z => { f.rect(x0 + z[0] * K, 205, (z[1] - z[0]) * K, 26, { fill: z[2], stroke: '#fff' }); });
      [['Intimate', .22, 256], ['Personal', .95, 256], ['Social', 2.4, 256], ['Public', 4.2, 256]].forEach(z => f.text(x0 + z[1] * K, z[2], z[0], { al: 'middle', cls: 'sm b' }));
      const man = (col, p) => { const g = f.g({}, p); f.circle(0, 84, 17, { fill: C.skin, stroke: 'none' }, g); f.path('M-19 205V128Q-19 104 0 104Q19 104 19 128V205Z', { fill: col, stroke: 'none' }, g); const eye = f.circle(8, 82, 2.6, { fill: C.ink, stroke: 'none' }, g); return { g, eye }; };
      man(C.plum).g.setAttribute('transform', `translate(${x0 - 19} 0)`); const B = man(C.teal), ln = f.line(0, 48, 0, 48, { stroke: C.ink2, 'stroke-dasharray': '4 4' }), tx = f.text(0, 38, '', { al: 'middle', cls: 'b' });
      const S = [['Intimate zone', 'They love each other, or one of them is threatening the other. The face and the hands decide which.', 'So close, and one has turned away. The audience will want to know why.'], ['Personal zone', 'Friends, or people who trust each other. Easy conversation.', 'Near enough to touch, but one of them will not look. Something is being kept back.'], ['Social zone', 'Colleagues or strangers. For a brother and sister this distance already says that something is wrong.', 'Polite distance, turned away: one of them has decided the conversation is over.'], ['Public zone', 'One of them is making a speech, or they can hardly bear to share the room.', 'As far apart as the stage allows. The empty floor between them becomes the subject of the scene.']];
      const upd = () => { const x = x0 + d * K + 19; f.set(B.g, { transform: `translate(${x} 0)` }); f.set(B.eye, { cx: face ? 8 : -8 }); f.set(ln, { x1: x0, x2: x - 19 }); f.set(tx, { x: f.clamp((x0 + x - 19) / 2, 60, 560) }); f.say(tx, f.fx(d, 1) + ' m'); const z = S[d <= .45 ? 0 : d <= 1.2 ? 1 : d <= 3.6 ? 2 : 3]; f.out(`<b>${z[0]}.</b> ${z[1 + face]}`); };
      f.drag(B.g, { label: 'Distance between them', on: x => { d = f.clamp((x - 19 - x0) / K, 0, 4.6); upd(); }, key: dx => { d = f.clamp(d + dx * .1, 0, 4.6); upd(); } });
      f.choice({ l: 'The figure in teal', o: ['faces them', 'faces away'], on: i => { face = i; upd(); } }); upd();
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);
