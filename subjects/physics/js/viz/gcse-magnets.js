/* Twistor visual lecture — Cambridge IGCSE 0625 4.1 Simple magnetism. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* a bar magnet from (x1, y) to (x2, y): N half red, S half blue; flip puts N on the right */
  const magnet = (r, x1, x2, y, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, h = o.h || 34, m = (x1 + x2) / 2, nL = !o.flip; if (a <= 0) return;
    r.rect(x1, y - h / 2, m - x1, h, { fill: nL ? c.red : c.blue, fa: 0.75, c: c.ink, w: 1.5, a }); r.rect(m, y - h / 2, x2 - m, h, { fill: nL ? c.blue : c.red, fa: 0.75, c: c.ink, w: 1.5, a });
    r.txt(nL ? 'N' : 'S', (x1 + m) / 2, y + 1, { size: 18, align: 'center', c: '#ffffff', a }); r.txt(nL ? 'S' : 'N', (m + x2) / 2, y + 1, { size: 18, align: 'center', c: '#ffffff', a });
  };
  /* field lines of a bar magnet, traced from two poles: N at nP, S at sP */
  const lines = (nP, sP, box) => {
    const B = (x, y) => { const dx1 = x - nP[0], dy1 = y - nP[1], dx2 = x - sP[0], dy2 = y - sP[1], r1 = Math.pow(dx1 * dx1 + dy1 * dy1, 1.5) + 1e-9, r2 = Math.pow(dx2 * dx2 + dy2 * dy2, 1.5) + 1e-9; return [dx1 / r1 - dx2 / r2, dy1 / r1 - dy2 / r2]; };
    const out = [];
    for (let k = 0; k < 18; k++) {
      const th = ((40 + (280 * k) / 17) * Math.PI) / 180; let x = nP[0] + 10 * Math.cos(th), y = nP[1] - 10 * Math.sin(th); const pts = [[x, y]];
      for (let i = 0; i < 1400; i++) { const [bx, by] = B(x, y), L = Math.hypot(bx, by) || 1, [bx2, by2] = B(x + (1.5 * bx) / L, y + (1.5 * by) / L), L2 = Math.hypot(bx2, by2) || 1; x += (3 * bx2) / L2; y += (3 * by2) / L2; pts.push([x, y]); if (Math.hypot(x - sP[0], y - sP[1]) < 9 || x < box[0] || x > box[2] || y < box[1] || y > box[3]) break; }
      out.push(pts);
      const [ex, ey] = pts[pts.length - 1]; if (Math.hypot(ex - sP[0], ey - sP[1]) > 12) { const cx = (nP[0] + sP[0]) / 2; out.push(pts.map(([x, y]) => [2 * cx - x, y]).reverse()); }
    }
    return { out, B };
  };
  const FL = lines([340, 300], [620, 300], [40, 112, 920, 470]);
  const compass = (r, x, y, ang, a = 1) => { const c = C(); r.circle(x, y, 15, { c: c.greyB, w: 1.5, fill: '#0f141c', fa: 1, a }); r.poly([[x + 12 * Math.cos(ang), y + 12 * Math.sin(ang)], [x + 3 * Math.cos(ang + 1.6), y + 3 * Math.sin(ang + 1.6)], [x + 3 * Math.cos(ang - 1.6), y + 3 * Math.sin(ang - 1.6)]], { fill: c.red, fa: 1, close: true, stroke: false, a }); r.poly([[x - 12 * Math.cos(ang), y - 12 * Math.sin(ang)], [x + 3 * Math.cos(ang + 1.6), y + 3 * Math.sin(ang + 1.6)], [x + 3 * Math.cos(ang - 1.6), y + 3 * Math.sin(ang - 1.6)]], { fill: c.greyB, fa: 1, close: true, stroke: false, a }); };

  const hook = {
    say: ['Hold a magnet over a pile of paper clips and lift. A whole chain of clips comes up, each one hanging from the clip above it.', 'Only the top clip touches the magnet. The magnet has turned each clip into a magnet itself, which attracts the next.', ['Take the top clip away from the magnet and the chain falls apart. This lecture is about how magnets behave, and why.', 1]],
    draw(r, S) {
      const c = C(), mx = 360, fall = S.at(2, 0.4, 1.5), lift = S.at(0, 1.5);
      V.head(r, S, 'Magnetism · 0625 4.1', 'A chain of paper clips');
      r.rect(mx - 22, 120, 44, 70, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.rect(mx - 22, 190, 44, 70, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('S', mx, 155, { size: 18, align: 'center', c: '#fff' }); r.txt('N', mx, 225, { size: 18, align: 'center', c: '#fff' });
      for (let i = 0; i < 5; i++) { const y0 = 262 + i * 34, drop = fall * (i + 1) * 30 * ease(clamp(S.since(2) / 1.5)), y = lerp(430, y0, lift) + drop; r.rr(mx - 8, y, 16, 30, 7, { c: c.greyB, w: 2.2, a: 1 - 0.5 * fall }); if (S.at(1, 0.6) > 0 && !fall) { r.txt('S', mx + 20, y + 6, { size: 11, sans: true, c: c.blue, a: S.at(1, 0.6) }); r.txt('N', mx + 20, y + 26, { size: 11, sans: true, c: c.red, a: S.at(1, 0.6) }); } }
    }
  };

  const poles = {
    say: ['Every magnet has two poles: a north-seeking pole and a south-seeking pole, N and S.', 'Bring two north poles together and they push apart. Two south poles also repel.', 'A north pole and a south pole pull together.', ['Like poles repel, unlike poles attract. Repulsion is the true test for a magnet: a magnet attracts any piece of iron, but only another magnet can repel it.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Magnetic poles', 'Like poles repel, unlike poles attract');
      const a1 = S.at(1, 0.6), g1 = 30 + 40 * ease(clamp(S.since(1) / 1.5)); magnet(r, 120, 320, 200, { a: S.at(0, 0.6), flip: true }); if (a1 > 0) { magnet(r, 320 + g1, 520 + g1, 200, { a: a1 }); r.arrow(300, 250, 250, 250, { c: c.yellow, w: 2.5, head: 10, a: a1 }); r.arrow(340 + g1, 250, 390 + g1, 250, { c: c.yellow, w: 2.5, head: 10, a: a1 }); r.txt('repel', 320 + g1 / 2, 280, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      const a2 = S.at(2, 0.6), g2 = 80 - 74 * ease(clamp(S.since(2) / 1.5)); if (a2 > 0) { magnet(r, 120, 320, 380, { a: a2, flip: true }); magnet(r, 320 + g2, 520 + g2, 380, { a: a2, flip: true }); r.arrow(250, 430, 300, 430, { c: c.green, w: 2.5, head: 10, a: a2 }); r.arrow(390 + g2, 430, 340 + g2, 430, { c: c.green, w: 2.5, head: 10, a: a2 }); r.txt('attract', 320 + g2 / 2, 456, { size: 15, sans: true, align: 'center', c: c.green, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('like poles repel', 760, 220, { size: 18, sans: true, align: 'center', c: c.yellow, a: a3 }); r.txt('unlike poles attract', 760, 260, { size: 18, sans: true, align: 'center', c: c.green, a: a3 }); }
    }
  };

  const field = {
    say: ['A magnetic field is the region around a magnet where a magnetic pole feels a force.', ['We draw it with field lines. Scatter iron filings round a magnet, or move a small plotting compass from point to point, marking the way its needle points.', 3], 'The direction of a field line is the direction of the force on a north pole, so the lines leave the north pole of the magnet and curve round into the south pole.', ['Where the lines crowd together, near the poles, the field is strongest. Where they spread out, it is weaker.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'The magnetic field', 'Field lines run from N to S');
      const a1 = S.at(1, 0.8);
      FL.out.forEach((pts, i) => { r.poly(pts, { c: c.blueA, w: 1.6, a: a1 * 0.85, p: S.at(1, 2.4, i * 0.08) }); if (S.b >= 2) { const m = pts[Math.floor(pts.length * 0.5)], m2 = pts[Math.floor(pts.length * 0.5) + 2]; if (m2) r.arrow(m[0], m[1], m2[0], m2[1], { c: c.blueA, w: 2, head: 9, a: S.at(2, 0.6) }); } });
      magnet(r, 320, 640, 300);
      if (S.b >= 1) { const L = FL.out[4], u = (t * 0.06) % 1, k = Math.floor(u * (L.length - 3)), [x, y] = L[k], [bx, by] = FL.B(x, y); compass(r, x, y, Math.atan2(by, bx)); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.rr(700, 410, 240, 50, 8, { c: c.dim, w: 1, fill: '#0c0e12', fa: 0.9, a: a3 }); r.txt('near the poles: lines close, strong', 820, 426, { size: 13, sans: true, align: 'center', c: c.yellow, a: a3 }); r.txt('far away: lines spread, weak', 820, 446, { size: 13, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  const materials = {
    say: ['Only a few materials are magnetic: iron, steel, nickel and cobalt. Copper, aluminium, plastic and wood are non-magnetic.', 'Place an iron bar near a magnet and it becomes a magnet itself, with the opposite pole facing the magnet. This is induced magnetism, and it is why a magnet attracts unmagnetised iron.', ['Soft iron is magnetised easily, but loses its magnetism as soon as the magnet is removed: it makes a temporary magnet. Steel is harder to magnetise, but keeps its magnetism: it makes a permanent magnet.', 3], ['So electromagnets, which must switch off, have soft iron cores, while compasses, fridge magnets and loudspeaker magnets are made of steel or special alloys.', 1]],
    draw(r, S) {
      const c = C(), away = S.at(2, 1, 2.5), mx = lerp(300, 120, away);
      V.head(r, S, 'Magnetic materials', 'Induced, temporary and permanent');
      const a0 = S.at(0, 0.6); if (a0 > 0) { [['iron', 1], ['steel', 1], ['nickel', 1], ['cobalt', 1], ['copper', 0], ['aluminium', 0], ['plastic', 0], ['wood', 0]].forEach(([n, m], i) => r.txt(n, 640 + (i % 2) * 140, 140 + Math.floor(i / 2) * 26, { size: 15, sans: true, c: m ? c.red : c.greyB, a: a0 })); r.txt('magnetic / non-magnetic', 710, 250, { size: 13, sans: true, align: 'center', c: c.dim, a: a0 }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) {
        r.rect(mx - 80, 268, 80, 34, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5, a: a1 }); r.txt('N', mx - 40, 286, { size: 16, align: 'center', c: '#fff', a: a1 });
        [['soft iron', 320, false], ['steel', 420, true]].forEach(([n, y, keep]) => { const ind = keep ? 1 : 1 - away; r.rect(330, y - 14, 140, 28, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a1 }); r.txt(n, 400, y + 1, { size: 13, sans: true, align: 'center', c: c.ink, a: a1 }); if (S.b >= 2) { r.txt('S', 342, y - 22, { size: 12, sans: true, c: c.blue, a: a1 * ind }); r.txt('N', 458, y - 22, { size: 12, sans: true, c: c.red, a: a1 * ind }); for (let k = 0; k < 3; k++) { const yy = y + 18 + k * 12 + (1 - ind) * 60 * k * 0.4; r.rr(476 + k * 10, yy - 2 + (1 - ind) * 30, 10, 16, 4, { c: c.greyB, w: 1.6, a: a1 * (ind > 0.05 ? 1 : 0.3) }); } } });
        r.line(mx, 285, 330, 320, { c: c.blueA, w: 1, dash: [3, 4], a: a1 * (1 - away) });
      }
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('soft iron → electromagnet cores', 680, 360, { size: 15, sans: true, align: 'center', c: c.yellow, a: a3 }); r.txt('steel → permanent magnets', 680, 390, { size: 15, sans: true, align: 'center', c: c.yellow, a: a3 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A plotting compass is placed at different points around a bar magnet whose poles are not labelled.', ['At the left end, the north pole of the compass needle points away from the magnet. Which end is the magnet’s north pole? And how could you test whether a steel bar is a magnet? Pause and try.', 6], 'The compass needle’s north pole points along the field, away from a north pole. So the left end of the magnet is its north pole.', ['To test the steel bar, bring each of its ends up to each pole of a known magnet. Attraction proves nothing, because a magnet attracts unmagnetised steel too. Only repulsion proves that the bar is a magnet.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Which pole is which?');
      r.rect(320, 283, 320, 34, { fill: c.greyB, fa: 0.5, c: c.ink, w: 1.5 }); { const q = 1 - S.at(2, 0.6); r.txt('?', 400, 300, { size: 18, align: 'center', c: c.ink, a: q }); r.txt('?', 560, 300, { size: 18, align: 'center', c: c.ink, a: q }); }
      compass(r, 270, 300, Math.PI); compass(r, 690, 300, Math.PI);
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('N', 400, 300, { size: 18, align: 'center', c: c.red, a: a2 }); r.txt('S', 560, 300, { size: 18, align: 'center', c: c.blue, a: a2 }); }
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('only repulsion proves it is a magnet', 480, 420, { size: 17, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Magnets have north and south poles: like poles repel, unlike poles attract.', 'Field lines show the direction of the force on a north pole, from N to S, and are closest where the field is strongest.', ['Iron, steel, nickel and cobalt are magnetic. Soft iron makes temporary magnets, steel permanent ones; magnetism can be induced in them by a nearby magnet.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Magnetism');
      const a2 = S.at(2, 0.8); FL.out.forEach((pts) => r.poly(pts, { c: c.blueA, w: 1.4, a: a2 * 0.7 })); magnet(r, 320, 640, 300, { a: S.at(1, 0.6) });
    }
  };

  WL.vizDef('gcse-magnets', {
    hook: [hook], demo: false,
    plan: ['Magnetic poles and forces', 'Magnetic fields and field lines', 'Magnetic materials and induced magnetism', 'Temporary and permanent magnets'],
    chapters: [['Poles', [poles]], ['Magnetic fields', [field]], ['Magnetic materials', [materials]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
