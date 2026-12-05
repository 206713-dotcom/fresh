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
    dicesum: {title: 'Sums of dice', tone: 'pink', symbol: '⚄'},
    bases: {title: 'Place value in any base', tone: 'sky', symbol: '₂'},
    complexpow: {title: 'Powers of a complex number', tone: 'lilac', symbol: 'zⁿ'},
    tilings: {title: 'Tiling a strip: Fibonacci', tone: 'peach', symbol: '▭'}
  });
  LEARNING_STAGES.push({name: 'More to explore', topics: ['timescircle', 'pascalmod', 'pick', 'lastdigit', 'inscribed', 'dicesum', 'bases', 'complexpow', 'tilings']});
  lessonSequence.push('timescircle', 'pascalmod', 'pick', 'lastdigit', 'inscribed', 'dicesum', 'bases', 'complexpow', 'tilings');
  Object.assign(LAB_TOPIC, {timescircle: 'nt-modular', pascalmod: 'co-combinations', pick: 'ge-areas', lastdigit: 'nt-digits', inscribed: 'ge-circles', dicesum: 'co-probability', bases: 'nt-bases', complexpow: 'al-complex', tilings: 'co-recursion'});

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

  const DIGITS = '0123456789ABCDEF';
  const sup = k => String(k).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''), sub = k => String(k).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
  VISUALS.bases = {
    title: 'Place value in any base',
    instruction: 'Write a number in base b: each column is worth b times the one to its right, and every digit is less than b.',
    controls: [slider('num', 'The number (in base ten)', 0, 2000, 100), slider('base', 'Base (b)', 2, 16, 2)],
    read({num, base}) {
      const digits = [];
      let n = num;
      do { digits.unshift(n % base); n = Math.floor(n / base); } while (n > 0);
      const text = digits.map(d => DIGITS[d]).join('');
      const sum = digits.reduce((a, d) => a + d, 0);
      return {
        digits,
        stats: [[`In base ${base}`, `${text}${sub(base)}`], ['Digits', digits.length], ['Digit sum', sum]],
        note: `${num} = ${digits.map((d, i) => { const e = digits.length - 1 - i; return `${d}×${base}${e === 1 ? '' : sup(e)}`; }).join(' + ')}.${base > 2 ? ` In base ${base}, a number leaves the same remainder on dividing by ${base - 1} as its digit sum: ${sum} and ${num} both leave ${num % (base - 1)}.` : ' In base 2 every digit is 0 or 1, so the number is a sum of distinct powers of 2.'}`
      };
    },
    paint({ctx, width, height}, {base}, {digits}) {
      const n = digits.length, gap = 8, w = Math.min(84, (width - 32 - gap * (n - 1)) / n), x0 = (width - (n * w + (n - 1) * gap)) / 2, y = height / 2 - w / 2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      digits.forEach((d, i) => {
        const x = x0 + i * (w + gap), e = n - 1 - i;
        ctx.fillStyle = d ? lime : pale; ctx.fillRect(x, y, w, w);
        ctx.strokeStyle = green; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, w);
        ctx.fillStyle = ink; ctx.font = `700 ${Math.round(w * 0.5)}px system-ui, sans-serif`; ctx.fillText(DIGITS[d], x + w / 2, y + w / 2);
        ctx.fillStyle = mutedInk; ctx.font = `600 ${w < 40 ? 10 : 12}px system-ui, sans-serif`;
        ctx.fillText(`${base}${sup(e)}`, x + w / 2, y - 14);
        ctx.fillText(String(base ** e), x + w / 2, y + w + 14);
      });
      ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.complexpow = {
    title: 'Powers of a complex number',
    instruction: 'z has length r and angle θ. Multiplying by z multiplies lengths by r and adds θ to the angle, so the powers z, z², z³, … turn and spiral.',
    controls: [slider('angle', 'Angle θ (degrees)', 0, 180, 40, 5), slider('len', 'Length r', 0.8, 1.2, 1, 0.02), slider('count', 'Powers to draw', 1, 24, 9)],
    read({angle, len, count}) {
      const r = Number(len), rn = r ** count, an = (angle * count) % 360;
      const turns = (angle * count) / 360;
      return {
        stats: [['|z|', r.toFixed(2)], [`|z${sup(count)}|`, rn.toFixed(3)], [`arg z${sup(count)}`, `${an}°`]],
        note: Math.abs(r - 1) < 1e-9 && an === 0 && angle > 0 ? `z${sup(count)} = 1: the powers have come full circle (${turns} turn${turns === 1 ? '' : 's'}). With r = 1 every power stays on the unit circle; it returns to 1 exactly when ${count} × ${angle}° is a multiple of 360°.` : Math.abs(r - 1) < 1e-9 ? `With r = 1 every power stays on the unit circle and just turns by ${angle}° each time.` : `With r ${r > 1 ? '>' : '<'} 1 the powers spiral ${r > 1 ? 'outwards' : 'inwards'}: |zⁿ| = rⁿ.`
      };
    },
    paint({ctx, width, height}, {angle, len, count}) {
      const r = Number(len), cx = width / 2, cy = height / 2, maxR = Math.max(1, ...Array.from({length: count + 1}, (_, k) => r ** k));
      const u = (Math.min(width, height) / 2 - 18) / maxR;
      ctx.strokeStyle = grid; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(16, cy); ctx.lineTo(width - 16, cy); ctx.moveTo(cx, 8); ctx.lineTo(cx, height - 8); ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(cx, cy, u, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
      const pt = k => { const m = r ** k, a = angle * k * Math.PI / 180; return [cx + u * m * Math.cos(a), cy - u * m * Math.sin(a)]; };
      ctx.strokeStyle = darkBlue; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...pt(0));
      for (let k = 1; k <= count; k++) ctx.lineTo(...pt(k));
      ctx.stroke();
      ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = 'center';
      for (let k = 0; k <= count; k++) {
        const [x, y] = pt(k);
        ctx.fillStyle = k === count ? red : k === 0 ? ink : green; ctx.beginPath(); ctx.arc(x, y, k === count ? 5 : 3.5, 0, 2 * Math.PI); ctx.fill();
        if (count <= 12 || k === count) { ctx.fillStyle = mutedInk; ctx.fillText(k === 0 ? '1' : k === 1 ? 'z' : `z${sup(k)}`, x + (x >= cx ? 12 : -12), y - 8); }
      }
      ctx.textAlign = 'start';
    }
  };

  VISUALS.tilings = {
    title: 'Tiling a strip: Fibonacci',
    instruction: 'Tile a 1 × n strip with squares (1 × 1) and dominoes (1 × 2). The last tile is a square or a domino, so the count for n is the count for n − 1 plus the count for n − 2.',
    controls: [slider('n', 'Strip length (n)', 1, 12, 5)],
    read({n}) {
      const f = [1, 1];
      for (let k = 2; k <= n; k++) f[k] = f[k - 1] + f[k - 2];
      const all = [];
      const go = (left, acc) => { if (all.length >= 21) return; if (left === 0) { all.push(acc); return; } go(left - 1, [...acc, 1]); if (left >= 2) go(left - 2, [...acc, 2]); };
      go(n, []);
      return {
        all, total: f[n],
        stats: [['Tilings', f[n]], ['Ending in a square', f[n - 1]], ['Ending in a domino', n >= 2 ? f[n - 2] : 0]],
        note: n >= 2 ? `${f[n]} = ${f[n - 1]} + ${f[n - 2]}: remove the last tile and what is left is a tiling of length ${n - 1} or ${n - 2}. These counts are the Fibonacci numbers 1, 1, 2, 3, 5, 8, 13, …${f[n] > 21 ? ` The picture shows the first 21 of the ${f[n]}.` : ''}` : 'A strip of length 1 has just one tiling: a single square.'
      };
    },
    paint({ctx, width, height}, {n}, {all}) {
      const cols = all.length > 11 ? 2 : 1, rows = Math.ceil(all.length / cols), pad = 12;
      const cw = (width - pad * (cols + 1)) / cols, cell = Math.min(28, cw / n, (height - pad * 2) / rows - 4);
      all.forEach((t, i) => {
        const c = Math.floor(i / rows), rIdx = i % rows;
        let x = pad + c * (cw + pad) + (cw - cell * n) / 2; const y = pad + rIdx * (cell + 4);
        for (const len of t) {
          ctx.fillStyle = len === 1 ? lime : peach; ctx.fillRect(x + 1, y, len * cell - 2, cell);
          ctx.strokeStyle = green; ctx.lineWidth = 1.5; ctx.strokeRect(x + 1, y, len * cell - 2, cell);
          x += len * cell;
        }
      });
    }
  };
})();
