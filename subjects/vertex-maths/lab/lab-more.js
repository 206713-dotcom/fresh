// Vertex Maths v2 additions to the Maths Lab: four more interactive visuals, registered into the v1 Lab's
// VISUALS, LESSONS, LEARNING_STAGES and LAB_TOPIC (globals from lab/globals.js and lab/lab.js).
/* global VISUALS, LESSONS, LEARNING_STAGES, lessonSequence, LAB_TOPIC, slider, picker, commonDivisor, displayNumber,
   ink, grid, mutedInk, green, lime, blue, peach, red, darkBlue, pale */

(function () {
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };

  Object.assign(LESSONS, {
    timescircle: {title: 'Times tables on a circle', tone: 'sky', symbol: '≡'},
    pascalmod: {title: 'Pascal’s triangle, coloured by remainder', tone: 'lilac', symbol: '△'},
    pick: {title: 'Pick’s theorem on a lattice', tone: 'mint', symbol: '⌗'},
    lastdigit: {title: 'Last digits of powers', tone: 'peach', symbol: 'xⁿ'},
    inscribed: {title: 'Angles in the same segment', tone: 'mint', symbol: '∠'},
    dicesum: {title: 'Sums of dice', tone: 'pink', symbol: '⚄'}
  });
  LEARNING_STAGES.push({name: 'More to explore', topics: ['timescircle', 'pascalmod', 'pick', 'lastdigit', 'inscribed', 'dicesum']});
  lessonSequence.push('timescircle', 'pascalmod', 'pick', 'lastdigit', 'inscribed', 'dicesum');
  Object.assign(LAB_TOPIC, {timescircle: 'nt-modular', pascalmod: 'co-combinations', pick: 'ge-areas', lastdigit: 'nt-digits', inscribed: 'ge-circles', dicesum: 'co-probability'});

  VISUALS.timescircle = {
    title: 'Times tables on a circle',
    instruction: 'Put n points round a circle and join each point k to the point m × k (mod n). Change n and m and watch cardioids and stars appear.',
    controls: [slider('points', 'Points round the circle (n)', 6, 240, 100), slider('mult', 'Multiplier (m)', 2, 60, 2)],
    read({points, mult}) {
      const fixed = Array.from({length: points}, (_, k) => k).filter(k => (mult * k) % points === k).length;
      return {
        fixed,
        stats: [['Chords drawn', points], ['Fixed points (m·k ≡ k)', fixed], ['gcd(m − 1, n)', gcd(mult - 1, points)]],
        note: `Point k joins point ${mult}k mod ${points}. A point maps to itself when (m − 1)k ≡ 0 (mod n), which happens for ${fixed} of the ${points} points: exactly gcd(m − 1, n) of them.`
      };
    },
    paint({ctx, width, height}, {points, mult}) {
      const r = Math.min(width, height) / 2 - 16, cx = width / 2, cy = height / 2;
      const at = k => [cx + r * Math.cos(-Math.PI / 2 + 2 * Math.PI * k / points), cy + r * Math.sin(-Math.PI / 2 + 2 * Math.PI * k / points)];
      ctx.strokeStyle = grid; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
      ctx.lineWidth = 1;
      for (let k = 0; k < points; k++) {
        const [x1, y1] = at(k), [x2, y2] = at((mult * k) % points);
        ctx.strokeStyle = `hsla(${150 + 120 * k / points}, 55%, 38%, 0.55)`;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      ctx.fillStyle = ink;
      for (let k = 0; k < points; k++) { const [x, y] = at(k); ctx.beginPath(); ctx.arc(x, y, points > 120 ? 1.2 : 2, 0, 2 * Math.PI); ctx.fill(); }
    }
  };

  VISUALS.pascalmod = {
    title: 'Pascal’s triangle, coloured by remainder',
    instruction: 'Each entry C(n, k) is coloured by its remainder when divided by m. With m = 2, the odd entries form Sierpiński’s triangle.',
    controls: [slider('rows', 'Rows', 4, 64, 32), slider('mod', 'Divide by (m)', 2, 7, 2), slider('row', 'Look at row n', 0, 63, 10)],
    read({rows, mod, row}) {
      const n = Math.min(row, rows - 1);
      let zero = 0;
      const vals = [];
      let c = 1;
      for (let k = 0; k <= n; k++) { const v = Number(binomBig(n, k) % BigInt(mod)); if (v === 0) zero++; vals.push(v); c = c * (n - k) / (k + 1); }
      const ones = n.toString(2).split('').filter(d => d === '1').length;
      return {
        stats: [[`Row ${n}: entries`, n + 1], [`Divisible by ${mod}`, zero], [`Not divisible by ${mod}`, n + 1 - zero]],
        note: mod === 2
          ? `Row ${n} is ${n.toString(2)} in binary, with ${ones} ones, so it has 2^${ones} = ${2 ** ones} odd entries (Lucas’s theorem).`
          : `Coloured cells are not divisible by ${mod}; blank cells are multiples of ${mod}. For a prime m the pattern repeats in blocks of m rows.`
      };
    },
    paint({ctx, width, height}, {rows, mod, row}) {
      const size = Math.min((width - 20) / rows, (height - 12) / rows);
      const top = 6, palette = [null, green, darkBlue, red, '#b07a1a', '#7a3ad1', '#1d8a8a'];
      const highlight = Math.min(row, rows - 1);
      let line = [1n];
      for (let n = 0; n < rows; n++) {
        const y = top + n * size;
        const x0 = width / 2 - (n + 1) * size / 2;
        for (let k = 0; k <= n; k++) {
          const v = Number(line[k] % BigInt(mod));
          if (v) { ctx.fillStyle = palette[v] || green; ctx.globalAlpha = 0.35 + 0.65 * v / (mod - 1); ctx.fillRect(x0 + k * size + 0.5, y + 0.5, Math.max(1, size - 1), Math.max(1, size - 1)); ctx.globalAlpha = 1; }
        }
        if (n === highlight) { ctx.strokeStyle = red; ctx.lineWidth = 2; ctx.strokeRect(x0 - 1, y - 1, (n + 1) * size + 2, size + 2); }
        const next = [1n];
        for (let k = 1; k <= n; k++) next.push(line[k - 1] + line[k]);
        next.push(1n);
        line = next;
      }
    }
  };
  function binomBig(n, k) { let r = 1n; for (let i = 1; i <= k; i++) r = r * BigInt(n - k + i) / BigInt(i); return r; }

  VISUALS.pick = {
    title: 'Pick’s theorem on a lattice',
    instruction: 'A triangle with corners on lattice points: count the points inside (I) and on the boundary (B). Its area is always I + B/2 − 1.',
    controls: [slider('ax', 'Base length', 1, 14, 9), slider('by', 'Apex height', 1, 9, 6), slider('cx', 'Apex across', 0, 14, 4)],
    read({ax, by, cx}) {
      const A = [0, 0], B = [cx, by], C = [ax, 0];
      const area2 = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]));
      const bnd = gcd(B[0] - A[0], B[1] - A[1]) + gcd(C[0] - B[0], C[1] - B[1]) + gcd(A[0] - C[0], A[1] - C[1]);
      const interior = (area2 - bnd + 2) / 2;
      return {
        pts: [A, B, C], interior, bnd,
        stats: [['Inside (I)', interior], ['On the boundary (B)', bnd], ['Area', displayNumber(area2 / 2)]],
        note: `I + B/2 − 1 = ${interior} + ${bnd}/2 − 1 = ${displayNumber(interior + bnd / 2 - 1)}, the same as the area from ½ × base × height = ${displayNumber(area2 / 2)}. The boundary count uses gcd: an edge across a and up b passes through gcd(a, b) − 1 lattice points between its ends.`
      };
    },
    paint({ctx, width, height}, _, {pts}) {
      const W = 15, H = 10, s = Math.min((width - 24) / W, (height - 24) / H), ox = (width - W * s) / 2, oy = height - (height - H * s) / 2;
      const P = ([x, y]) => [ox + x * s, oy - y * s];
      const inside = (x, y) => {
        const [a, b, c] = pts;
        const cross = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
        const d1 = cross(a, b, [x, y]), d2 = cross(b, c, [x, y]), d3 = cross(c, a, [x, y]);
        const neg = d1 < 0 || d2 < 0 || d3 < 0, pos = d1 > 0 || d2 > 0 || d3 > 0;
        if (neg && pos) return 0;
        return d1 === 0 || d2 === 0 || d3 === 0 ? 2 : 1;
      };
      ctx.beginPath(); ctx.moveTo(...P(pts[0])); ctx.lineTo(...P(pts[1])); ctx.lineTo(...P(pts[2])); ctx.closePath();
      ctx.fillStyle = 'rgba(169, 217, 235, 0.45)'; ctx.fill(); ctx.strokeStyle = darkBlue; ctx.lineWidth = 2; ctx.stroke();
      for (let x = 0; x <= W; x++) for (let y = 0; y <= H; y++) {
        const where = inside(x, y);
        const [px, py] = P([x, y]);
        ctx.fillStyle = where === 1 ? red : where === 2 ? green : '#c8d3c3';
        ctx.beginPath(); ctx.arc(px, py, where ? 4 : 2.2, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.fillStyle = mutedInk; ctx.font = '600 12px system-ui, sans-serif';
      ctx.fillText('red: inside', 8, 16); ctx.fillStyle = green; ctx.fillText('green: on the boundary', 8, 32);
    }
  };

  VISUALS.lastdigit = {
    title: 'Last digits of powers',
    instruction: 'Choose a base. Its powers’ last digits fall into a short cycle, so the last digit of a huge power depends only on the exponent’s remainder.',
    controls: [slider('base', 'Base', 2, 19, 7), slider('exp', 'Exponent', 1, 2026, 2026)],
    read({base, exp}) {
      const seen = [], digits = [];
      let d = base % 10;
      while (!seen.includes(d)) { seen.push(d); digits.push(d); d = (d * base) % 10; }
      const start = digits.indexOf(d), cycle = digits.slice(start);
      const idx = exp - 1 < start ? exp - 1 : start + ((exp - 1 - start) % cycle.length);
      return {
        digits, cycle, idx,
        stats: [['Cycle of last digits', cycle.join(', ')], ['Cycle length', cycle.length], [`Last digit of ${base}^${exp}`, digits[idx]]],
        note: `The last digits of ${base}^1, ${base}^2, … go ${digits.join(', ')}, then repeat every ${cycle.length}. ${exp} leaves remainder ${exp % cycle.length} on division by ${cycle.length}, so ${base}^${exp} ends in ${digits[idx]}.`
      };
    },
    paint({ctx, width, height}, _, {digits, cycle, idx}) {
      const n = digits.length, r = Math.min(width, height) / 2 - 34, cx = width / 2, cy = height / 2 + 4;
      const at = k => [cx + r * Math.cos(-Math.PI / 2 + 2 * Math.PI * k / n), cy + r * Math.sin(-Math.PI / 2 + 2 * Math.PI * k / n)];
      ctx.strokeStyle = grid; ctx.lineWidth = 2;
      for (let k = 0; k < n; k++) {
        const [x1, y1] = at(k), [x2, y2] = at((k + 1) % n);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      ctx.font = '700 20px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let k = 0; k < n; k++) {
        const [x, y] = at(k);
        ctx.fillStyle = k === idx ? red : pale; ctx.beginPath(); ctx.arc(x, y, 22, 0, 2 * Math.PI); ctx.fill();
        ctx.strokeStyle = k === idx ? red : green; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = k === idx ? '#fff' : ink; ctx.fillText(String(digits[k]), x, y + 1);
      }
      ctx.font = '600 12px system-ui, sans-serif'; ctx.fillStyle = mutedInk; ctx.fillText(`cycle of ${cycle.length}`, cx, cy);
      ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.inscribed = {
    title: 'Angles in the same segment',
    instruction: 'Chord AB is fixed. Move P round the circle: while P stays on the same arc, angle APB does not change, and it is half the angle AOB at the centre.',
    controls: [slider('arc', 'Chord AB: angle at the centre', 20, 340, 100, 5, '°'), slider('p', 'Where P is (round the circle)', 0, 359, 250, 1, '°')],
    read({arc, p}) {
      const inside = (((p - (180 - arc / 2)) % 360) + 360) % 360 < arc;   // P on the minor arc AB (A and B sit either side of the bottom)
      const angle = inside ? 180 - arc / 2 : arc / 2;
      return {
        inside,
        stats: [['∠AOB at the centre', `${arc}°`], ['∠APB', `${displayNumber(angle)}°`], ['P is on the', inside ? 'minor arc' : 'major arc']],
        note: inside ? `P is on the arc between A and B, so APB is the other angle of a cyclic quadrilateral: 180° − ${arc}°/2 = ${displayNumber(angle)}°.` : `P is on the opposite arc, so ∠APB = ½ × ${arc}° = ${displayNumber(angle)}°, wherever P goes on that arc.`
      };
    },
    paint({ctx, width, height}, {arc, p}) {
      const r = Math.min(width, height) / 2 - 22, cx = width / 2, cy = height / 2;
      const pt = deg => [cx + r * Math.cos((deg - 90) * Math.PI / 180), cy + r * Math.sin((deg - 90) * Math.PI / 180)];
      const A = pt(180 - arc / 2), B = pt(180 + arc / 2), Pp = pt(p);
      ctx.strokeStyle = grid; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = blue; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(cx, cy); ctx.lineTo(...B); ctx.stroke();
      ctx.strokeStyle = red; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...Pp); ctx.lineTo(...B); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke();
      ctx.font = '700 14px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const lab = ([x, y], t, c) => { const dx = x - cx, dy = y - cy, k = 16 / Math.hypot(dx, dy || 1); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * Math.PI); ctx.fill(); ctx.fillText(t, x + dx * k, y + dy * k); };
      lab(A, 'A', ink); lab(B, 'B', ink); lab(Pp, 'P', red);
      ctx.fillStyle = darkBlue; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 2 * Math.PI); ctx.fill(); ctx.fillText('O', cx + 12, cy - 10);
      ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.dicesum = {
    title: 'Sums of dice',
    instruction: 'Roll some dice and add them. The bars show the exact chance of each total: count the outcomes that give it, out of 6ⁿ.',
    controls: [slider('dice', 'Number of dice', 1, 6, 2), slider('target', 'Total to look at', 1, 36, 7)],
    read({dice, target}) {
      let dist = [1];
      for (let k = 0; k < dice; k++) { const next = Array(dist.length + 6).fill(0); dist.forEach((v, s) => { for (let f = 1; f <= 6; f++) next[s + f] += v; }); dist = next; }
      const total = 6 ** dice, t = Math.min(Math.max(target, dice), 6 * dice), ways = dist[t] || 0;
      const g = commonDivisor(ways, total);
      let mode = dice; dist.forEach((v, s) => { if (v > dist[mode]) mode = s; });
      return {
        dist, t,
        stats: [['Outcomes', total], [`Ways to make ${t}`, ways], [`P(total = ${t})`, ways ? `${ways / g}/${total / g}` : '0']],
        note: dice === 1 ? 'With one die every total from 1 to 6 is equally likely, 1/6 each. Add a second die and the middle totals pull ahead.' : `With ${dice} dice the totals run from ${dice} to ${6 * dice}. The most likely total is ${mode}${dice % 2 === 0 ? '' : ` (and ${mode + 1})`}: the middle, where most combinations land. Totals equally far from the middle are equally likely.`
      };
    },
    paint({ctx, width, height}, {dice}, {dist, t}) {
      const lo = dice, hi = 6 * dice, n = hi - lo + 1, pad = 24, w = (width - 2 * pad) / n, max = Math.max(...dist);
      for (let s = lo; s <= hi; s++) {
        const hgt = (height - 2 * pad - 14) * dist[s] / max, x = pad + (s - lo) * w, y = height - pad - hgt;
        ctx.fillStyle = s === t ? red : blue; ctx.fillRect(x + 1, y, Math.max(1, w - 2), hgt);
        if (n <= 26 || s % 2 === 0) { ctx.fillStyle = mutedInk; ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(s), x + w / 2, height - pad + 13); }
      }
      ctx.textAlign = 'start';
    }
  };
})();
