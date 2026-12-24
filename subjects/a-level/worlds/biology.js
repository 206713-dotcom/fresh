/* A Level Biology: inside the nucleus. A long double helix slides through the enzyme that reads it, and the copy comes out. */
(() => {
  'use strict';
  const { p, c, e, l, g, many, rnd, n, lin, rad } = AL_KIT;
  // a double helix along the x axis: strands and rungs cut into short pieces, painted from the back to the front
  function helix(x0, x1, A, T, w, col) {
    const bits = [], k = 2 * Math.PI / T, st = T / 28;
    for (let s = 0; s < 2; s++) for (let x = x0; x < x1; x += st) {
      const f = v => [n(v), n(A * Math.sin(k * v + s * 2.5))], z = Math.cos(k * (x + st / 2) + s * 2.5), a = f(x - .6), b = f(x + st + .6), [hi, lo] = col[s];
      bits.push([z, l(`M${a}L${b}`, z > .45 ? hi : z > -.35 ? col[s][2] : lo, n(w * (1 + z * .22)))]);
      if (z > .3) bits.push([z + .3, l(`M${a[0]} ${n(a[1] - w * .26)}L${b[0]} ${n(b[1] - w * .26)}`, col[s][3] || hi, n(w * .2 * Math.min(1, (z - .3) * 3)))]);
    }
    const P = [['#ffd36b', '#e2574c'], ['#6fc3f2', '#9be27a'], ['#e2574c', '#ffd36b'], ['#9be27a', '#6fc3f2']];
    for (let i = 0, x = x0; x < x1; x += T / 11, i++) {
      const y1 = A * Math.sin(k * x), y2 = A * Math.sin(k * x + 2.5), z = (Math.cos(k * x) + Math.cos(k * x + 2.5)) / 2, m = (y1 + y2) / 2, q = P[(i * 7) % 4], dim = z < -.05 ? .55 : 1;
      if (Math.abs(y1 - y2) < 14) continue;
      bits.push([z - .3, l(`M${n(x)} ${n(y1)}V${n(m)}`, q[0], n(w * .5), `opacity="${dim}"`) + l(`M${n(x)} ${n(m)}V${n(y2)}`, q[1], n(w * .5), `opacity="${dim}"`)]);
    }
    return bits.sort((a, b) => a[0] - b[0]).map(b => b[1]).join('');
  }
  const A = [['#7ff0cf', '#0f6a5c', '#2fc3a0', '#c9ffee'], ['#c9a6ff', '#4a2f8a', '#9169e0', '#eadcff']];
  const R = rnd(11);
  const dots = (N, x, y, w, h, f) => many(N, () => { const q = 3 + R() * 9, X = n(x + R() * w), Y = n(y + R() * h); return `<g class="float" style="animation-delay:${n(-R() * 12)}s">${c(X, Y, n(q), f)}${c(n(X - q * .3), n(Y - q * .35), n(q * .3), '#fff', 'opacity=".5"')}</g>`; });
  window.AL_WORLD = {
    banner: () => {
      const defs = `<defs>${lin('bg', [[0, '#06231f'], [.55, '#0a3f3a'], [1, '#17635a']], '0 0 1 0')}${rad('gl', [[0, '#57d9b0', .55], [1, '#57d9b0', 0]])}${rad('gv', [[0, '#8d5fe8', .5], [1, '#8d5fe8', 0]])}</defs>`;
      const sky = defs + p('M0 0H1600V420H0Z', 'url(#bg)') + e(1330, 190, 520, 330, 'url(#gl)') + e(960, 420, 420, 260, 'url(#gv)')
        // the wall of the nucleus: two rows of heads, with pores
        + g(0, 0, 1, many(118, i => { const a = -1.02 + i * .0177, X = 1240 + Math.sin(a) * 1500, Y = 1436 - Math.cos(a) * 1420; return X < 760 || (i % 23) < 3 ? '' : c(n(X), n(Y), 9, i % 2 ? '#1f8a78' : '#27a08b') + c(n(X * .985 + 14), n(Y + 34), 8, '#18705f') + l(`M${n(X)} ${n(Y + 8)}L${n(X * .985 + 14)} ${n(Y + 26)}`, '#d9b45a', 2.5, 'opacity=".55"'); }))
        // far strands
        + g(0, 0, 1, `<g opacity=".3" transform="translate(620 90) rotate(14) scale(.42)">${helix(0, 2300, 84, 420, 20, [['#5fd8bb', '#1f7a6c', '#38a893'], ['#a58be0', '#4a3b80', '#7a62c0']])}</g><g opacity=".22" transform="translate(700 380) rotate(-7) scale(.3)">${helix(0, 3000, 84, 420, 20, [['#5fd8bb', '#1f7a6c', '#38a893'], ['#a58be0', '#4a3b80', '#7a62c0']])}</g>`)
        + dots(16, 780, 40, 780, 340, '#49c39f');
      const long = `<g transform="translate(780 396) rotate(-19)">${helix(-420, 1360, 92, 420, 23, A)}</g>`;
      // the enzyme, two lobes round the strand, and the copy it is making
      // the enzyme: a cloud of round parts, half behind the strand and half in front of it
      const blob = (seed, N, front) => { const Q = rnd(seed); return many(N, i => { const t = i / N, an = i * 2.4, d = Math.sqrt(1 - t) , X = 1240 + Math.cos(an) * 118 * d, Y = 238 + Math.sin(an) * 84 * d, q = 30 + 20 * t + Q() * 8; return c(n(X), n(Y), n(q), `url(#en${i % 3})`, front ? 'opacity=".96"' : ''); }); };
      const ends = `<defs>${rad('en0', [[0, '#b9e0ff'], [.55, '#4f9be6'], [1, '#173f86']], '.34 .28 .85')}${rad('en1', [[0, '#c8f0ff'], [.55, '#4fb4dc'], [1, '#17597f']], '.34 .28 .85')}${rad('en2', [[0, '#cfcaff'], [.55, '#6f78dd'], [1, '#2c2f7e']], '.34 .28 .85')}</defs>`;
      const behind = `<g class="breathe" style="transform-origin:1240px 236px">${ends}${e(1240, 236, 118, 84, '#123a72')}${blob(5, 20)}</g>`;
      const enz = `<defs>${rad('rb', [[0, '#ffe39a'], [.7, '#e3a02c'], [1, '#a86c12']], '.36 .3 .8')}</defs>`
        + `<g class="breathe" style="transform-origin:1240px 236px">${ends}<g transform="translate(372 96) scale(.7)">${blob(9, 22, 1)}</g></g>`
        + l('M1258 330C1262 372 1330 350 1352 376S1440 410 1480 380S1560 372 1620 396', '#c5791c', 13) + l('M1258 328C1262 370 1330 347 1352 373S1440 407 1480 377S1560 369 1620 393', '#ffd15c', 8)
        + many(13, i => { const t = i / 12, X = 1290 + t * 300, Y = [352, 354, 358, 372, 384, 392, 394, 389, 380, 376, 376, 380, 387][i]; return l(`M${n(X)} ${Y}v-15`, ['#6fc3f2', '#e2574c', '#9be27a'][i % 3], 6); })
        + g(1484, 352, 1, `${e(0, 14, 44, 30, 'url(#rb)')}${e(0, -18, 30, 19, 'url(#rb)')}${l('M-24 2C-10 -8 12 -8 26 2', '#fff1c4', 5, 'opacity=".7"')}`);
      return [sky + behind, { move: 'slide', svg: long }, enz];
    },
    back: () => p('M0 0H1200V300H0Z', 'var(--b2)') + e(960, 160, 420, 260, 'var(--b3)') + e(960, 170, 260, 180, 'var(--b4)', 'opacity=".55"')
      + many(66, i => { const a = -.62 + i * .019, X = 760 + Math.sin(a) * 1150, Y = 1130 - Math.cos(a) * 1112; return c(n(X), n(Y), 7, 'var(--b5)') + c(n(X), n(Y + 28), 6, 'var(--b4)') + l(`M${n(X)} ${n(Y + 7)}v15`, 'var(--b6)', 2, 'opacity=".5"'); })
      + `<g opacity=".5" transform="translate(560 330) rotate(-14) scale(.4)">${helix(0, 1900, 84, 420, 20, [['var(--b6)', 'var(--b4)', 'var(--b5)'], ['var(--b5)', 'var(--b3)', 'var(--b4)']])}</g>`
      + many(9, i => c([700, 760, 1140, 1100, 1168, 640, 820, 1060, 1120][i], [120, 238, 90, 250, 190, 200, 70, 60, 140][i], [9, 14, 12, 18, 7, 6, 8, 6, 5][i], i % 2 ? 'var(--b5)' : 'var(--b6)', 'opacity=".55"')),
  };
})();
