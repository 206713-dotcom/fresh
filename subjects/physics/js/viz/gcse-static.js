/* Twistor visual lecture — Cambridge IGCSE 0625 4.2.1 Electric charge. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const sign = (r, x, y, s, a = 1, sz = 9) => { const c = C(), col = s > 0 ? c.red : c.blue; r.circle(x, y, sz, { c: col, w: 1.5, fill: col, fa: 0.25, a }); r.line(x - sz * 0.55, y, x + sz * 0.55, y, { c: col, w: 2, a }); if (s > 0) r.line(x, y - sz * 0.55, x, y + sz * 0.55, { c: col, w: 2, a }); };

  const hook = {
    say: ['Rub a balloon on your hair and lift it slowly away. Your hair rises to follow it.', 'Hold the balloon against a wall and it sticks there.', ['Rubbing has given the balloon and your hair electric charges. This lecture is about electric charge: what it is, how it moves, and the forces it produces.', 1]],
    draw(r, S) {
      const c = C(), bx = 520, by = lerp(240, 160, ease(S.at(0, 2)));
      V.head(r, S, 'Electric charge · 0625 4.2.1', 'Why does hair follow a balloon?');
      r.circle(280, 380, 60, { c: c.goldE, w: 2, fill: '#5a4630', fa: 1 });
      for (let i = 0; i < 15; i++) { const x0 = 228 + i * 7.5, y0 = 330 + Math.abs(i - 7) * 2.5, pull = S.at(0, 1.5), ang = Math.atan2(by - y0, bx - x0), L = 40 + 30 * pull; r.line(x0, y0, x0 + L * Math.cos(lerp(-Math.PI / 2 - (i - 7) * 0.12, ang, pull * 0.7)), y0 + L * Math.sin(lerp(-Math.PI / 2 - (i - 7) * 0.12, ang, pull * 0.7)), { c: c.gold, w: 1.6 }); }
      r.circle(bx, by, 55, { c: c.red, w: 2, fill: c.red, fa: 0.45 }); r.line(bx, by + 55, bx + 6, by + 120, { c: c.greyB, w: 1.2 });
      const a1 = S.at(0, 0.6, 1.5); if (a1 > 0) { [[-25, -15], [5, -30], [20, 5], [-10, 20], [-30, 10]].forEach(([dx, dy]) => sign(r, bx + dx, by + dy, -1, a1, 7)); [[240, 330], [270, 322], [300, 324], [325, 333]].forEach(([x, y]) => sign(r, x, y, 1, a1, 7)); }
      const a2 = S.at(1, 0.6); if (a2 > 0) { r.rect(760, 120, 20, 320, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a2 }); r.circle(718, 280, 40, { c: c.red, w: 2, fill: c.red, fa: 0.45, a: a2 }); r.txt('wall', 770, 460, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  const friction = {
    say: ['Everything contains charges: positive protons in the nuclei of atoms, and negative electrons around them. Normally there are equal numbers, so objects are neutral.', ['Rub a polythene rod with a woollen cloth. Friction moves electrons from the cloth onto the rod.', 3], 'The rod now has extra electrons: it is negatively charged. The cloth has lost electrons, so it is positively charged by exactly the same amount.', ['Only electrons move. The positive charges are in the nuclei and stay where they are. Rub an acetate rod instead, and electrons move the other way: the rod becomes positive.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, moved = clamp(S.since(1) / 4), rub = S.b === 1 ? 12 * Math.sin(t * 10) : 0;
      V.head(r, S, 'Charging by friction', 'Only electrons move');
      r.rr(150, 200, 360, 40, 20, { c: c.greyB, w: 2, fill: '#2a2f38', fa: 1 }); r.txt('polythene rod', 330, 265, { size: 14, sans: true, align: 'center', c: c.greyB });
      r.rr(250 + rub, 160, 120, 34, 10, { c: c.gold, w: 2, fill: c.goldE, fa: 0.6 }); r.txt('wool', 310 + rub, 150, { size: 13, sans: true, align: 'center', c: c.gold });
      const n = S.b >= 1 ? Math.round(6 * moved) : 0;
      for (let i = 0; i < 6; i++) { const onRod = i < n; sign(r, onRod ? 180 + i * 55 : 265 + i * 18 + rub, onRod ? 220 : 177, -1, 1, 7); }
      for (let i = 0; i < 6; i++) sign(r, 265 + i * 18 + rub, 177, 1, n > i ? 1 : 0, 7);
      V.readout(r, 620, 160, [['rod', n ? `−${n} units` : 'neutral', '', n ? c.blue : c.ink], ['cloth', n ? `+${n} units` : 'neutral', '', n ? c.red : c.ink]], { w: 260, a: S.at(2, 0.6) });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('acetate rod: electrons move from rod to cloth', 330, 330, { size: 15, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('→ rod positive', 330, 356, { size: 15, sans: true, align: 'center', c: c.red, a: a3 }); }
      V.eq(r, S, 3, '\\text{charge is measured in coulombs (C)}', 760, 300, { size: 18 });
    }
  };

  const forces = {
    say: ['Hang a charged polythene rod from a thread, so it can turn freely.', 'Bring another charged polythene rod near one end. The hanging rod swings away: like charges repel.', 'Now bring a charged acetate rod near it instead. The hanging rod swings towards it: unlike charges attract.', ['Like charges repel, unlike charges attract, and the closer the charges, the stronger the force.', 1]],
    draw(r, S) {
      const c = C(), piv = [300, 130], k = S.b >= 2 ? 1 : S.b >= 1 ? -1 : 0, ang = k * 0.5 * ease(clamp((S.b >= 2 ? S.since(2) : S.since(1)) / 1.5));
      V.head(r, S, 'Forces between charges', 'Like repel, unlike attract');
      r.line(piv[0], piv[1], piv[0], 240, { c: c.greyB, w: 1.2 }); r.line(200, piv[1], 400, piv[1], { c: c.greyB, w: 4 });
      const L = 150, ex = piv[0] + L * Math.cos(ang), ey = 250 - L * Math.sin(ang) * 0.35, sx = piv[0] - L * Math.cos(ang), sy = 250 + L * Math.sin(ang) * 0.35;
      r.line(sx, sy, ex, ey, { c: c.greyB, w: 10 }); r.dot(piv[0], 250, { r: 4, c: c.ink });
      for (let i = 1; i <= 3; i++) sign(r, lerp(piv[0], ex, 0.3 * i), lerp(250, ey, 0.3 * i), -1, 1, 7);
      if (S.b >= 1) { const pos = S.b >= 2, rx = 620; r.rr(rx, 300, 220, 30, 15, { c: pos ? c.red : c.greyB, w: 2, fill: pos ? c.redE : '#2a2f38', fa: 0.8 }); r.txt(pos ? 'acetate (+)' : 'polythene (−)', rx + 110, 350, { size: 13, sans: true, align: 'center', c: pos ? c.red : c.greyB }); for (let i = 0; i < 3; i++) sign(r, rx + 30 + i * 30, 315, pos ? 1 : -1, 1, 7); r.txt(pos ? 'attract' : 'repel', 540, 220, { size: 18, sans: true, align: 'center', c: pos ? c.green : c.yellow }); }
    }
  };

  const conductors = {
    say: ['In a metal, some electrons are free to move through the whole material. Metals are electrical conductors.', 'In an insulator, such as plastic, glass, rubber or dry wood, every electron is held to its own atom. Charge stays wherever it is put.', ['That is why a plastic rod can be charged by rubbing it in your hand, but a metal rod cannot: any charge on the metal flows away through your body to the Earth.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Conductors and insulators', 'Free electrons, or none');
      [[150, 'metal: conductor', true, 0], [510, 'plastic: insulator', false, 1]].forEach(([x0, n, free, k]) => {
        const a = S.at(k, 0.6); if (a <= 0) return;
        r.rect(x0, 170, 300, 160, { c: c.greyB, w: 2, fill: free ? '#2a2f38' : '#1b2a24', fa: 1, a }); r.txt(n, x0 + 150, 355, { size: 16, sans: true, align: 'center', c: free ? c.blue : c.green, a });
        for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const px = x0 + 30 + i * 48, py = 195 + j * 38; r.circle(px, py, 9, { c: c.red, w: 1.4, fill: c.red, fa: 0.25, a }); }
        for (let q = 0; q < 16; q++) { let ex, ey; if (free) { ex = x0 + 10 + ((q * 61 + t * (40 + (q % 5) * 12)) % 280); ey = 182 + ((q * 37) % 136) + 6 * Math.sin(t * 3 + q); } else { const i = q % 6, j = Math.floor(q / 6) % 4; ex = x0 + 30 + i * 48 + 13 * Math.cos(t * 4 + q); ey = 195 + j * 38 + 13 * Math.sin(t * 4 + q); } r.dot(ex, ey, { r: 3, c: c.blueA, a }); }
      });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('charge on metal held in the hand flows away to Earth', 480, 420, { size: 16, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* electric field lines: point charge, charged sphere, parallel plates */
  const field = {
    say: ['An electric field is the region around a charge where another charge feels a force.', 'Its direction at any point is the direction of the force on a small positive charge. Around a positive point charge the field lines point straight outwards; around a negative charge, straight inwards.', 'Around a charged conducting sphere the pattern is the same as for a point charge at its centre.', ['Between two parallel plates with opposite charges, the field lines are straight, parallel and evenly spaced, from the positive plate to the negative: a uniform field.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Electric fields', 'The force on a positive charge');
      const a1 = S.at(1, 0.6); if (a1 > 0) { const [x, y] = [170, 290]; for (let k = 0; k < 12; k++) { const th = (k / 12) * 2 * Math.PI; r.arrow(x + 22 * Math.cos(th), y + 22 * Math.sin(th), x + 110 * Math.cos(th), y + 110 * Math.sin(th), { c: c.yellow, w: 1.6, head: 8, a: a1 }); } sign(r, x, y, 1, a1, 16); r.txt('point charge', x, y + 150, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { const [x, y] = [470, 290]; r.circle(x, y, 45, { c: c.red, w: 2, fill: c.red, fa: 0.2, a: a2 }); for (let k = 0; k < 6; k++) { const th = (k / 6) * 2 * Math.PI + 0.3; sign(r, x + 36 * Math.cos(th), y + 36 * Math.sin(th), 1, a2, 6); } for (let k = 0; k < 12; k++) { const th = (k / 12) * 2 * Math.PI; r.arrow(x + 48 * Math.cos(th), y + 48 * Math.sin(th), x + 115 * Math.cos(th), y + 115 * Math.sin(th), { c: c.yellow, w: 1.6, head: 8, a: a2 }); } r.txt('charged sphere', x, y + 150, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { const x1 = 700, x2 = 880, y1 = 190, y2 = 390; r.rect(x1 - 10, y1, 10, y2 - y1, { fill: c.red, fa: 0.6, stroke: false, a: a3 }); r.rect(x2, y1, 10, y2 - y1, { fill: c.blue, fa: 0.6, stroke: false, a: a3 }); for (let k = 0; k < 6; k++) { const y = y1 + 20 + k * 32; r.arrow(x1 + 6, y, x2 - 6, y, { c: c.yellow, w: 1.6, head: 8, a: a3 }); } r.txt('+', x1 - 22, y1 + 100, { size: 20, align: 'center', c: c.red, a: a3 }); r.txt('−', x2 + 24, y1 + 100, { size: 20, align: 'center', c: c.blue, a: a3 }); r.txt('parallel plates: uniform', 790, 440, { size: 14, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A student rubs a polythene rod with a dry cloth, and the rod becomes negatively charged.', ['Explain how the rod became charged, and state the charge on the cloth. Then explain why a metal rod held in the hand does not become charged. Pause and try.', 6], 'Friction transferred electrons from the cloth to the rod. The rod gained electrons, so it is negative; the cloth lost the same number, so it has an equal positive charge.', ['A metal is a conductor. Any electrons transferred to it flow through the metal, and through the student’s body, to the Earth, so no charge builds up. Positive charges never move: only electrons do.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Charging a rod');
      r.rr(120, 220, 320, 36, 18, { c: c.greyB, w: 2, fill: '#2a2f38', fa: 1 }); r.rr(190, 182, 110, 30, 10, { c: c.gold, w: 2, fill: c.goldE, fa: 0.6 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { for (let i = 0; i < 5; i++) sign(r, 150 + i * 60, 238, -1, a2, 7); for (let i = 0; i < 4; i++) sign(r, 205 + i * 25, 197, 1, a2, 6); }
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      if (a2 > 0) { r.txt('electrons: cloth → rod', 720, 190, { size: 17, sans: true, align: 'center', c: c.blue, a: a2 }); r.txt('rod −, cloth + (equal amounts)', 720, 220, { size: 17, sans: true, align: 'center', c: c.ink, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('metal: electrons flow away to Earth', 720, 300, { size: 17, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'There are positive and negative charges. Like charges repel; unlike charges attract.', 'Rubbing transfers electrons, never positive charges, from one insulator to another. Conductors have free electrons; insulators do not.', ['An electric field is a region where a charge feels a force, in the direction of the force on a positive charge: radial around a point charge, uniform between parallel plates.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Electric charge');
      const a1 = S.at(1, 0.6); if (a1 > 0) { sign(r, 180, 200, 1, a1, 16); sign(r, 260, 200, 1, a1, 16); r.txt('repel', 220, 240, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 }); sign(r, 380, 200, 1, a1, 16); sign(r, 440, 200, -1, a1, 16); r.txt('attract', 410, 240, { size: 14, sans: true, align: 'center', c: c.green, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('friction moves electrons only', 310, 320, { size: 17, sans: true, align: 'center', c: c.blue, a: a2 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const x1 = 640, x2 = 820; r.rect(x1 - 8, 170, 8, 160, { fill: c.red, fa: 0.6, stroke: false, a: a3 }); r.rect(x2, 170, 8, 160, { fill: c.blue, fa: 0.6, stroke: false, a: a3 }); for (let k = 0; k < 5; k++) r.arrow(x1 + 4, 190 + k * 30, x2 - 4, 190 + k * 30, { c: c.yellow, w: 1.6, head: 8, a: a3 }); }
    }
  };

  WL.vizDef('gcse-static', {
    hook: [hook], demo: false,
    plan: ['Charging by friction: only electrons move', 'Forces between charges', 'Conductors and insulators', 'Electric fields'],
    chapters: [['Charging by friction', [friction]], ['Forces between charges', [forces]], ['Conductors and insulators', [conductors]], ['Electric fields', [field]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
