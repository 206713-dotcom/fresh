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
    tilings: {title: 'Tiling a strip: Fibonacci', tone: 'peach', symbol: '▭'},
    parabola: {title: 'Completing the square', tone: 'mint', symbol: '∪'},
    unitcircle: {title: 'Sine and cosine on the unit circle', tone: 'sky', symbol: 'θ'},
    takeaway: {title: 'Winning and losing positions', tone: 'pink', symbol: '♟'},
    lattice: {title: 'Whole-number solutions of ax + by = c', tone: 'lilac', symbol: '⌗'},
    venn: {title: 'Inclusion–exclusion with two sets', tone: 'peach', symbol: '∪'},
    polygon: {title: 'Angles of a regular polygon', tone: 'mint', symbol: '⬠'},
    absval: {title: 'Sums of distances |x − a|', tone: 'sky', symbol: '|x|'},
    paintedcube: {title: 'The painted cube', tone: 'pink', symbol: '▣'},
    handshakes: {title: 'Handshakes and degrees', tone: 'lilac', symbol: '⋈'},
    pigeons: {title: 'The pigeonhole principle', tone: 'peach', symbol: '▤'}
  });
  const MORE = [
    {name: 'More number theory', topics: ['timescircle', 'lastdigit', 'bases', 'lattice']},
    {name: 'More algebra', topics: ['complexpow', 'parabola', 'absval']},
    {name: 'More counting and probability', topics: ['pascalmod', 'dicesum', 'tilings', 'venn', 'takeaway', 'handshakes', 'pigeons']},
    {name: 'More geometry', topics: ['pick', 'inscribed', 'unitcircle', 'polygon', 'paintedcube']}
  ];
  LEARNING_STAGES.push(...MORE);
  lessonSequence.push(...MORE.flatMap(st => st.topics));
  Object.assign(LAB_TOPIC, {timescircle: 'nt-modular', pascalmod: 'co-combinations', pick: 'ge-areas', lastdigit: 'nt-digits', inscribed: 'ge-circles', dicesum: 'co-probability', bases: 'nt-bases', complexpow: 'al-complex', tilings: 'co-recursion', parabola: 'al-quadratics', unitcircle: 'ge-trig', takeaway: 'co-games', lattice: 'nt-diophantine', venn: 'co-pie', polygon: 'ge-angles', absval: 'al-absolute', paintedcube: 'ge-3d', handshakes: 'co-graphs', pigeons: 'co-pigeonhole'});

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
        stats: [['∠AOB at the centre', `${arc}°`], ['∠APB', `${displayNumber(angle)}°`], ['P is on the', arc === 180 ? 'a semicircle' : (inside === (arc < 180)) ? 'minor arc' : 'major arc']],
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

  const signed = v => (v < 0 ? `− ${-v}` : `+ ${v}`);
  VISUALS.parabola = {
    title: 'Completing the square',
    instruction: 'y = a(x − p)² + q has its vertex at (p, q). Move a, p and q: the sign of a decides the shape, and q against the shape decides how many times it crosses the x-axis.',
    controls: [slider('a', 'a', -3, 3, 1, 0.5), slider('p', 'p', -5, 5, 1), slider('q', 'q', -8, 8, -4)],
    read({a, p, q}) {
      a = Number(a);
      if (!a) return {a: 0, roots: q === 0 ? [] : [], stats: [['Expanded', `${q}`], ['Vertex', 'none'], ['Discriminant', 'none']],
        note: `With a = 0 there is no x² term: y = ${q} is a horizontal line, not a parabola. Move a away from 0.`};
      const b = -2 * a * p, c = a * p * p + q, disc = b * b - 4 * a * c;
      const roots = disc < 0 ? [] : disc === 0 ? [p] : [p - Math.sqrt(-q / a), p + Math.sqrt(-q / a)];
      const fmt = v => (Number.isInteger(v) ? String(v) : String(+v.toFixed(2)));
      const expanded = (a, b, c) => {
        const lead = a === 1 ? 'x²' : a === -1 ? '−x²' : `${fmt(a).replace('-', '−')}x²`;
        const term = (v, x) => (v === 0 ? '' : ` ${v < 0 ? '−' : '+'} ${Math.abs(v) === 1 && x ? '' : fmt(Math.abs(v))}${x}`);
        return lead + term(b, 'x') + term(c, '');
      };
      return {
        a, roots,
        stats: [['Expanded', expanded(a, b, c)], ['Vertex', `(${p}, ${q})`], ['Discriminant', fmt(disc)]],
        note: `Expanding gives b² − 4ac = −4aq = ${fmt(disc)}. ${disc > 0 ? `Positive: two roots, x = ${roots.map(fmt).join(' and ')}, symmetric about x = ${p}.` : disc === 0 ? `Zero: the vertex sits on the axis, one repeated root x = ${p}.` : `Negative: the parabola never reaches the axis, so there are no real roots.`} ${a > 0 ? `a > 0, so the least value of y is ${q}.` : `a < 0, so the greatest value of y is ${q}.`}`
      };
    },
    paint({ctx, width, height}, {p, q}, {a, roots}) {
      const sx = width / 22, sy = height / 22, X = x => width / 2 + x * sx, Y = y => height / 2 - y * sy;
      ctx.strokeStyle = grid; ctx.lineWidth = 1;
      for (let k = -10; k <= 10; k++) { ctx.beginPath(); ctx.moveTo(X(k), 0); ctx.lineTo(X(k), height); ctx.moveTo(0, Y(k)); ctx.lineTo(width, Y(k)); ctx.stroke(); }
      ctx.strokeStyle = mutedInk; ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(width, Y(0)); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), height); ctx.stroke();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = blue; ctx.beginPath(); ctx.moveTo(X(p), 0); ctx.lineTo(X(p), height); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = darkBlue; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 220; i++) { const x = -11 + i * 0.1, y = a * (x - p) ** 2 + q; i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); }
      ctx.stroke();
      if (a) { ctx.fillStyle = red; ctx.beginPath(); ctx.arc(X(p), Y(q), 5, 0, 2 * Math.PI); ctx.fill(); }
      ctx.fillStyle = green; for (const r of roots) { ctx.beginPath(); ctx.arc(X(r), Y(0), 5, 0, 2 * Math.PI); ctx.fill(); }
    }
  };

  VISUALS.unitcircle = {
    title: 'Sine and cosine on the unit circle',
    instruction: 'Turn a radius of length 1 through θ. Its end point is (cos θ, sin θ), so cos² θ + sin² θ = 1 for every angle.',
    controls: [slider('deg', 'Angle θ (degrees)', 0, 360, 30, 5)],
    read({deg}) {
      const t = deg * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);
      const EXACT = {0: ['1', '0'], 30: ['√3/2', '1/2'], 45: ['√2/2', '√2/2'], 60: ['1/2', '√3/2'], 90: ['0', '1']};
      const ref = deg % 180 === 0 ? 0 : deg % 90 === 0 ? 90 : [deg % 180, 180 - (deg % 180)].find(r => r <= 90);
      const ex = EXACT[ref];
      const sign = v => (v < -1e-9 ? '−' : '');
      return {
        c, sn,
        stats: [['cos θ', ex ? `${sign(c)}${ex[0]}` : c.toFixed(3)], ['sin θ', ex ? `${sign(sn)}${ex[1]}` : sn.toFixed(3)], ['tan θ', Math.abs(c) < 1e-9 ? 'undefined' : Math.abs(sn / c) < 5e-4 ? '0' : (sn / c).toFixed(3)]],
        note: `θ = ${deg}° ${deg % 90 === 0 ? 'lies on an axis' : `is in quadrant ${Math.floor(deg / 90) + 1}`}: cos θ is ${c > 1e-9 ? 'positive' : c < -1e-9 ? 'negative' : 'zero'} and sin θ is ${sn > 1e-9 ? 'positive' : sn < -1e-9 ? 'negative' : 'zero'}. The reference angle is ${ref}°: the same sizes, with signs from the quadrant.`
      };
    },
    paint({ctx, width, height}, {deg}, {c, sn}) {
      const r = Math.min(width, height) / 2 - 24, cx = width / 2, cy = height / 2, px = cx + r * c, py = cy - r * sn;
      ctx.strokeStyle = grid; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - r - 14, cy); ctx.lineTo(cx + r + 14, cy); ctx.moveTo(cx, cy - r - 14); ctx.lineTo(cx, cy + r + 14); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = peach; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, -deg * Math.PI / 180, true); ctx.stroke();
      ctx.strokeStyle = darkBlue; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, cy); ctx.stroke();
      ctx.strokeStyle = red; ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(px, py, 5, 0, 2 * Math.PI); ctx.fill();
      ctx.font = '700 12px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = darkBlue; ctx.fillText('cos θ', (cx + px) / 2, cy + (sn >= 0 ? 16 : -8));
      ctx.fillStyle = red; ctx.fillText('sin θ', px + (c >= 0 ? 24 : -24), (cy + py) / 2);
      ctx.textAlign = 'start';
    }
  };

  VISUALS.takeaway = {
    title: 'Winning and losing positions',
    instruction: 'A pile of counters; players take turns to remove between 1 and k. Whoever takes the last counter wins. Red piles are losing for the player to move: every move from them reaches a green pile, and from every green pile some move reaches red.',
    controls: [slider('k', 'Most you may take (k)', 1, 6, 3), slider('pile', 'Starting pile', 1, 40, 20)],
    read({k, pile}) {
      const lose = n => n % (k + 1) === 0;
      const move = pile % (k + 1);
      return {
        lose,
        stats: [['Losing piles', `multiples of ${k + 1}`], [`Pile of ${pile}`, lose(pile) ? 'losing' : 'winning'], ['Winning move', move ? `take ${move}` : 'none']],
        note: lose(pile) ? `${pile} is a multiple of ${k + 1}, so whatever you take (1 to ${k}), your opponent takes the rest of ${k + 1} and keeps you on multiples of ${k + 1}.` : `Take ${move} to leave ${pile - move}, a multiple of ${k + 1}. Then answer each move of x with ${k + 1} − x, and you take the last counter.`
      };
    },
    paint({ctx, width, height}, {pile}, {lose}) {
      const cols = width < 480 ? 9 : 14, rows = Math.ceil(41 / cols), w = Math.min(40, (width - 24) / cols, (height - 16) / rows - 6), x0 = (width - cols * w) / 2, y0 = (height - rows * (w + 6)) / 2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${w < 30 ? 11 : 13}px system-ui, sans-serif`;
      for (let n = 0; n <= 40; n++) {
        const x = x0 + (n % cols) * w, y = y0 + Math.floor(n / cols) * (w + 6);
        ctx.fillStyle = lose(n) ? red : lime; ctx.globalAlpha = n === pile ? 1 : 0.55;
        ctx.fillRect(x + 2, y, w - 4, w); ctx.globalAlpha = 1;
        if (n === pile) { ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.strokeRect(x + 2, y, w - 4, w); }
        ctx.fillStyle = lose(n) ? '#fff' : ink; ctx.fillText(String(n), x + w / 2, y + w / 2);
      }
      ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.lattice = {
    title: 'Whole-number solutions of ax + by = c',
    instruction: 'Draw the line ax + by = c and mark the points on it with whole-number coordinates. They exist exactly when gcd(a, b) divides c, and then they are evenly spaced along the line.',
    controls: [slider('a', 'a', 1, 12, 3), slider('b', 'b', 1, 12, 5), slider('c', 'c', 0, 60, 37)],
    read({a, b, c}) {
      const g = gcd(a, b), pts = [];
      for (let x = 0; x * a <= c; x++) if ((c - a * x) % b === 0) pts.push([x, (c - a * x) / b]);
      return {
        pts,
        stats: [['gcd(a, b)', g], [`Does ${g} divide ${c}?`, c % g === 0 ? 'yes' : 'no'], ['Solutions with x, y ≥ 0', pts.length]],
        note: c % g ? `${g} divides ${a}x + ${b}y for all whole x and y, but not ${c}, so there are no whole-number solutions at all.` : pts.length ? `Non-negative solutions: ${pts.slice(0, 8).map(([x, y]) => `(${x}, ${y})`).join(', ')}${pts.length > 8 ? `, … (${pts.length} in all)` : ''}. From one solution the next is (x + ${b / g}, y − ${a / g}): x steps by b/gcd and y by a/gcd.` : `gcd(a, b) divides c, so whole-number solutions exist, but here every one has x or y negative.`
      };
    },
    paint({ctx, width, height}, {a, b, c}, {pts}) {
      const xMax = Math.max(4, c / a), yMax = Math.max(4, c / b), pad = 26;
      const s = Math.min((width - 2 * pad) / xMax, (height - 2 * pad) / yMax);
      const X = x => pad + x * s, Y = y => height - pad - y * s;
      ctx.fillStyle = grid;
      for (let x = 0; x <= xMax; x++) for (let y = 0; y <= yMax; y++) if (s > 6) { ctx.beginPath(); ctx.arc(X(x), Y(y), 1.6, 0, 2 * Math.PI); ctx.fill(); }
      ctx.strokeStyle = mutedInk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(xMax), Y(0)); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0), Y(yMax)); ctx.stroke();
      ctx.strokeStyle = darkBlue; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(0), Y(c / b)); ctx.lineTo(X(c / a), Y(0)); ctx.stroke();
      ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = 'center';
      for (const [x, y] of pts) { ctx.fillStyle = red; ctx.beginPath(); ctx.arc(X(x), Y(y), pts.length > 12 ? 3 : 5, 0, 2 * Math.PI); ctx.fill(); if (pts.length <= 8) { ctx.fillStyle = ink; ctx.fillText(`(${x}, ${y})`, X(x) + 4, Y(y) - 10); } }
      ctx.textAlign = 'start';
    }
  };

  VISUALS.venn = {
    title: 'Inclusion–exclusion with two sets',
    instruction: 'Count the numbers from 1 to N divisible by p or by q. Adding both counts counts the overlap twice, so subtract it once: |A ∪ B| = |A| + |B| − |A ∩ B|.',
    controls: [slider('N', 'Numbers 1 to N', 10, 200, 100, 5), slider('p', 'Divisible by p', 2, 9, 2), slider('q', 'Divisible by q', 2, 9, 3)],
    read({N, p, q}) {
      const l = p * q / gcd(p, q), A = Math.floor(N / p), B = Math.floor(N / q), AB = Math.floor(N / l);
      return {
        A, B, AB, N,
        stats: [[`Divisible by ${p}`, A], [`by ${q}`, B], [`by both (lcm ${l})`, AB]],
        note: p === q ? `p and q are equal, so the two sets are the same set: ${A} numbers.` : `${A} + ${B} − ${AB} = ${A + B - AB} numbers are divisible by ${p} or ${q}, so ${N - (A + B - AB)} are divisible by neither. Divisible by both means divisible by lcm(${p}, ${q}) = ${l}${l < p * q ? `, not ${p * q}` : ''}.`
      };
    },
    paint({ctx, width, height}, s, {A, B, AB, N}) {
      const r = Math.min(height / 2 - 36, width / 4.4), cy = height / 2 + 8, cx1 = width / 2 - r * 0.55, cx2 = width / 2 + r * 0.55;
      ctx.strokeStyle = mutedInk; ctx.lineWidth = 1.5; ctx.strokeRect(12, 12, width - 24, height - 24);
      ctx.globalAlpha = 0.45; ctx.fillStyle = blue; ctx.beginPath(); ctx.arc(cx1, cy, r, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = peach; ctx.beginPath(); ctx.arc(cx2, cy, r, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx1, cy, r, 0, 2 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(cx2, cy, r, 0, 2 * Math.PI); ctx.stroke();
      ctx.fillStyle = ink; ctx.font = '700 20px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(A - AB), cx1 - r * 0.5, cy); ctx.fillText(String(AB), width / 2, cy); ctx.fillText(String(B - AB), cx2 + r * 0.5, cy);
      ctx.font = '600 13px system-ui, sans-serif'; ctx.fillStyle = mutedInk;
      ctx.fillText(`${s.p} only`, cx1 - r * 0.5, cy + 24); ctx.fillText('both', width / 2, cy + 24); ctx.fillText(`${s.q} only`, cx2 + r * 0.5, cy + 24);
      ctx.textAlign = 'start'; ctx.fillText(`neither: ${N - (A + B - AB)}`, 22, 30);
      ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.polygon = {
    title: 'Angles of a regular polygon',
    instruction: 'Walk round a polygon: at each corner you turn through the exterior angle, and one full lap turns 360°. So each exterior angle of a regular n-gon is 360° ÷ n, and each interior angle is 180° minus that.',
    controls: [slider('n', 'Number of sides (n)', 3, 24, 6)],
    read({n}) {
      const ext = 360 / n, int = 180 - ext, f = v => (Number.isInteger(v) ? `${v}` : v.toFixed(2));
      return {
        ext,
        stats: [['Exterior angle', `${f(ext)}°`], ['Interior angle', `${f(int)}°`], ['Interior angle sum', `${180 * (n - 2)}°`]],
        note: `${n} exterior angles of ${f(ext)}° make one full turn of 360°. The interior angles add up to (n − 2) × 180° = ${180 * (n - 2)}°: split the polygon into ${n - 2} triangles from one corner.${Number.isInteger(ext) ? '' : ' Here the angles are not whole numbers, because 360 is not a multiple of ' + n + '.'}`
      };
    },
    paint({ctx, width, height}, {n}) {
      const R = Math.min(width, height) / 2 - 30, cx = width / 2, cy = height / 2 + 6;
      const P = k => [cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * k / n), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * k / n)];
      ctx.fillStyle = pale; ctx.strokeStyle = green; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let k = 0; k < n; k++) { const [x, y] = P(k); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = grid; ctx.lineWidth = 1; ctx.beginPath();
      for (let k = 2; k < n - 1; k++) { ctx.moveTo(...P(0)); ctx.lineTo(...P(k)); }
      ctx.stroke();
      const [x0, y0] = P(0), [x1, y1] = P(1), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
      ctx.strokeStyle = red; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + dx / L * 44, y1 + dy / L * 44); ctx.stroke(); ctx.setLineDash([]);
      const a1 = Math.atan2(dy, dx), [x2, y2] = P(2 % n), a2 = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.arc(x1, y1, 22, a1, a2); ctx.stroke();
    }
  };

  VISUALS.absval = {
    title: 'Sums of distances |x − a|',
    instruction: 'y = |x − a| + |x − b| + |x − c| adds the distances from x to three points. The graph is made of straight pieces, and the least value is at the middle point, the median.',
    controls: [slider('a', 'a', -8, 8, -5), slider('b', 'b', -8, 8, 1), slider('c', 'c', -8, 8, 4)],
    read({a, b, c}) {
      const pts = [a, b, c].sort((u, v) => u - v), m = pts[1], f = x => Math.abs(x - a) + Math.abs(x - b) + Math.abs(x - c);
      return {
        pts, f, m,
        stats: [['Points', pts.join(', ')], ['Least value at x =', m], ['Least value', f(m)]],
        note: `The minimum is at the median x = ${m}, where y = ${f(m)} = ${pts[2]} − (${pts[0]}) as the distance between the outer points. Moving away from the median brings you nearer to one point but further from two, so y goes up. The gradient changes by 2 at each of ${pts.join(', ')}.`
      };
    },
    paint({ctx, width, height}, s, {pts, f, m}) {
      const sx = width / 26, X = x => width / 2 + x * sx, top = f(-13) > f(13) ? f(-13) : f(13), sy = (height - 40) / top, Y = y => height - 20 - y * sy;
      ctx.strokeStyle = grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(width, Y(0)); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), height); ctx.stroke();
      ctx.strokeStyle = darkBlue; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 260; i++) { const x = -13 + i * 0.1; i ? ctx.lineTo(X(x), Y(f(x))) : ctx.moveTo(X(x), Y(f(x))); }
      ctx.stroke();
      ctx.fillStyle = green; for (const p of pts) { ctx.beginPath(); ctx.arc(X(p), Y(0), 4.5, 0, 2 * Math.PI); ctx.fill(); }
      ctx.fillStyle = red; ctx.beginPath(); ctx.arc(X(m), Y(f(m)), 6, 0, 2 * Math.PI); ctx.fill();
    }
  };

  VISUALS.paintedcube = {
    title: 'The painted cube',
    instruction: 'An n × n × n cube is painted on the outside, then cut into n³ small cubes. Count the small cubes with 3, 2, 1 and 0 painted faces: corners, edges, faces and the hidden inside.',
    controls: [slider('n', 'Cube size (n)', 2, 10, 4)],
    read({n}) {
      const c3 = 8, c2 = 12 * (n - 2), c1 = 6 * (n - 2) ** 2, c0 = (n - 2) ** 3;
      return {
        counts: [c3, c2, c1, c0],
        stats: [['3 faces (corners)', c3], ['2 faces (edges)', c2], ['1 face / 0 faces', `${c1} / ${c0}`]],
        note: `8 + 12(n − 2) + 6(n − 2)² + (n − 2)³ = ${c3} + ${c2} + ${c1} + ${c0} = ${n ** 3} = ${n}³. The unpainted cubes form an inner (n − 2)-cube${n === 2 ? ', which is empty when n = 2' : ''}.`
      };
    },
    paint({ctx, width, height}, {n}, {counts}) {
      const s = Math.min(26, (Math.min(width * 0.55, height) - 30) / (n * 1.5)), ox = width < 480 ? 12 : 30, oy = height / 2 + n * s * 0.75;
      const iso = (x, y, z) => [ox + (x + y * 0.5) * s, oy - (z + y * 0.5) * s];
      const kind = (i, j) => (i === 0 || i === n - 1) + (j === 0 || j === n - 1);
      const COL = [lime, blue, red];
      const quad = (pts, fill) => { ctx.fillStyle = fill; ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      ctx.strokeStyle = ink; ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        quad([iso(i, 0, j), iso(i + 1, 0, j), iso(i + 1, 0, j + 1), iso(i, 0, j + 1)], COL[kind(i, j)]);
        quad([iso(i, j, n), iso(i + 1, j, n), iso(i + 1, j + 1, n), iso(i, j + 1, n)], COL[kind(i, j)]);
        quad([iso(n, i, j), iso(n, i + 1, j), iso(n, i + 1, j + 1), iso(n, i, j + 1)], COL[kind(i, j)]);
      }
      const compact = width < 480;
      const labels = compact ? [['3 faces', red], ['2 faces', blue], ['1 face', lime], ['0 faces', pale]] : [['3 painted faces', red], ['2 painted faces', blue], ['1 painted face', lime], ['0 (hidden inside)', pale]];
      const lx = width * (compact ? 0.64 : 0.62);
      ctx.font = `600 ${compact ? 12 : 14}px system-ui, sans-serif`; ctx.textBaseline = 'middle';
      labels.forEach(([t, c], k) => { const y = height / 2 - 54 + k * 36; ctx.fillStyle = c; ctx.fillRect(lx, y - 10, 20, 20); ctx.strokeRect(lx, y - 10, 20, 20); ctx.fillStyle = ink; ctx.fillText(`${t}: ${counts[k]}`, lx + 30, y); });
      ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.handshakes = {
    title: 'Handshakes and degrees',
    instruction: 'n people shake hands at random (change the seed for a new pattern). A person’s degree is how many hands they shook. Every handshake adds 1 to two degrees, so the degrees add up to twice the number of handshakes.',
    controls: [slider('n', 'People (n)', 3, 12, 7), slider('pct', 'Chance of each handshake (%)', 0, 100, 50, 10), slider('seed', 'Seed', 1, 20, 1)],
    read({n, pct, seed}) {
      let x = seed * 9301 + 49297;
      const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
      const edges = [];
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() * 100 < pct) edges.push([i, j]);
      const deg = Array(n).fill(0); for (const [i, j] of edges) { deg[i]++; deg[j]++; }
      const odd = deg.filter(d => d % 2).length;
      return {
        edges, deg,
        stats: [['Handshakes', `${edges.length} of ${n * (n - 1) / 2}`], ['Sum of degrees', deg.reduce((a, d) => a + d, 0)], ['Odd-degree people', odd]],
        note: `Degrees ${deg.join(', ')} add up to ${2 * edges.length} = 2 × ${edges.length}. So the number of people with an odd degree is always even (here ${odd}). With every pair shaking hands there are C(${n}, 2) = ${n * (n - 1) / 2}.`
      };
    },
    paint({ctx, width, height}, {n}, {edges, deg}) {
      const R = Math.min(width, height) / 2 - 30, cx = width / 2, cy = height / 2;
      const P = k => [cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * k / n), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * k / n)];
      ctx.strokeStyle = darkBlue; ctx.lineWidth = 1.8;
      for (const [i, j] of edges) { ctx.beginPath(); ctx.moveTo(...P(i)); ctx.lineTo(...P(j)); ctx.stroke(); }
      ctx.font = '700 13px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let k = 0; k < n; k++) {
        const [x, y] = P(k);
        ctx.fillStyle = deg[k] % 2 ? peach : lime; ctx.strokeStyle = green; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, 15, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ink; ctx.fillText(String(deg[k]), x, y);
      }
      ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
  };

  VISUALS.pigeons = {
    title: 'The pigeonhole principle',
    instruction: 'Put n pigeons into k holes, spreading them as evenly as you can. Even the most even spread leaves some hole with at least ⌈n ÷ k⌉ pigeons, so every spread does.',
    controls: [slider('n', 'Pigeons (n)', 1, 40, 13), slider('k', 'Holes (k)', 1, 12, 4)],
    read({n, k}) {
      const most = Math.ceil(n / k), counts = Array.from({length: k}, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0));
      return {
        counts,
        stats: [['⌈n ÷ k⌉', most], ['Most even spread', counts.join(' + ')], ['Pigeons to force 2 in a hole', k + 1]],
        note: `If every hole had at most ${most - 1}, there would be at most ${k} × ${most - 1} = ${k * (most - 1)} pigeons, fewer than ${n}. So some hole holds at least ${most}.${n <= k ? ` With ${n} ≤ ${k} pigeons every hole can hold at most one: you need ${k + 1} to force a pair.` : ''}`
      };
    },
    paint({ctx, width, height}, {k}, {counts}) {
      const max = Math.max(...counts, 1), pad = 18, w = (width - 2 * pad) / k, dot = Math.min(16, w * 0.5, (height - 50) / max - 3);
      counts.forEach((c, i) => {
        const x = pad + i * w;
        ctx.strokeStyle = green; ctx.lineWidth = 2; ctx.strokeRect(x + 4, 14, w - 8, height - 28);
        for (let j = 0; j < c; j++) { ctx.fillStyle = c === max ? red : darkBlue; ctx.beginPath(); ctx.arc(x + w / 2, height - 24 - dot / 2 - j * (dot + 3), dot / 2, 0, 2 * Math.PI); ctx.fill(); }
      });
    }
  };
})();
