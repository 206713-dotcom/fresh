// Fluids and Flight, topic 4. At the surface. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: water blue, the skin's pull gold, pressure violet, weight rose, waves lime.
(function () {
  const PI = Math.PI, f3 = v => String(+v.toFixed(3)), sg = v => (v < 0 ? '-' : '+') + f3(Math.abs(v));
  const loop = (P, ph) => `(t${ph ? sg(ph) : ''}-${P}*floor((t${ph ? sg(ph) : ''})/${P}))`, pos = e => `((${e})+abs(${e}))/2`;
  // straight pieces through the points (ts, ys), written with abs so that it is one expression in u
  const pl = (ts, ys, u) => {
    const n = ts.length, m = Array.from({ length: n - 1 }, (_, i) => (ys[i + 1] - ys[i]) / (ts[i + 1] - ts[i])); let a = (m[0] + m[n - 2]) / 2, s = '', c0 = 0;
    for (let i = 1; i < n - 1; i++) { const c = (m[i] - m[i - 1]) / 2; s += `${c < 0 ? '-' : '+'}${Math.abs(c).toFixed(4)}*abs(${u}-${f3(ts[i])})`; c0 += c * Math.abs(ts[0] - ts[i]); }
    return `${f3(ys[0] - a * ts[0] - c0)}${a < 0 ? '-' : '+'}${Math.abs(a).toFixed(4)}*${u}${s}`;
  };
  // a moving curve: short lines whose ends are expressions in t
  const curve = (x0, x1, n, y, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: a, x2: b, y1: y(a), y2: y(b), dur: 0.5 }, o); });
  const arc = (cx, cy, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + rx * Math.cos(a), cy - ry * Math.sin(a)]; });
  const WATER = 'rgba(140,200,255,.2)', DEEP = 'rgba(140,200,255,.45)', PALE = 'rgba(228,238,178,.6)';

  // ---- two soap bubbles: the small one's radius follows R^4 falling steadily (thin tube, pressure 4 gamma / R) ----

  const U = '((t+6-abs(t-6))/12)', r1 = `70*(1.00001-${U})^0.25`, r2 = `(1331000+343000*(1-(1.00001-${U})^0.75))^(1/3)`;

  // ---- molecules ----
  const MX = i => 120 + 80 * i, MY = j => 205 + 80 * j;
  const mols = [0, 1, 2, 3].flatMap(j => Array.from({ length: 10 }, (_, i) => ({ t: 'circle', x: `${MX(i)}+3*sin(${f3(2.1 + (i * 7 + j * 3) % 5 * 0.3)}*t+${i + 2 * j})`, y: `${MY(j)}+3*cos(${f3(1.9 + (i * 3 + j * 5) % 4 * 0.3)}*t+${i})`, r: 17, col: i === 2 && j === 2 ? 'gold' : i === 7 && j === 0 ? 'rose' : 'blue', fill: i === 2 && j === 2 ? 'rgba(232,189,98,.5)' : i === 7 && j === 0 ? 'rgba(246,165,138,.5)' : WATER, w: 2, at: 0 })));
  const pulls = (i, j, dirs, col, at) => dirs.map(([a, b]) => { const d = Math.hypot(a, b), k0 = 22 / d, k1 = (d > 1.2 ? 76 : 55) / d; return { t: 'arrow', x1: MX(i) + a * k0, y1: MY(j) + b * k0, x2: MX(i) + a * k1, y2: MY(j) + b * k1, col, w: 3, hs: 9, at }; });

  // ---- the leg of a pond skater, pressing a dent ----
  const DENT = '78*(1-exp(-0.9*t))', skinY = x => `318+${DENT}*${f3(Math.exp(-Math.max(0, Math.abs(x - 560) - 16) / 88))}`;

  const SKATER = { paths: [{ d: 'M-62 0 C-30 -16 30 -16 66 -2 C30 12 -30 12 -62 0 Z', fill: '#5a4a34', col: 'ink', w: 2 }, { d: 'M66 -2 A10 10 0 1 1 65.9 -1.9 M-20 4 L-62 -18 L-108 46 M6 4 L-12 52 M24 4 L70 -24 L112 46', col: 'ink', w: 2.6 }] };

  // ---- tubes ----
  const column = (x, r, h, base, sag, col, at) => { const n = Math.max(2, Math.round(2 * r / 4)); return Array.from({ length: n }, (_, i) => { const d = -r + 2 + (2 * r - 4) * i / (n - 1), y = -h - sag * (d * d / r / r - 0.5); return { t: 'line', x1: x + d, y1: base, x2: x + d, y2: `${base}${sg(y)}*(1-exp(-0.8*t))`, col, w: 4.4, dur: 0.3, at }; }); };
  const tube = (x, r, top, bot, at) => [-1, 1].map(s => ({ t: 'line', x1: x + s * (r + 1.5), y1: top, x2: x + s * (r + 1.5), y2: bot, col: 'ink', w: 3, at }));

  // ---- pepper in a bowl ----
  const grains = Array.from({ length: 64 }, (_, i) => { const a = i * 2.39996, r = 20 + 155 * Math.sqrt((i + 0.5) / 64); return [a, r, 168 + (i * 7 % 5) * 3]; });

  // ---- rings on a stream: c = 45 px/s stands for 1.98 m/s ----
  const stream = (v, o) => [0, 1, 2].map(i => ({ t: 'circle', x: `330+${v}*${loop(4.2, i * 1.4)}`, y: 315, r: `45*${loop(4.2, i * 1.4)}`, col: 'lime', w: 2.4, ...o })).concat([[130, 0], [180, 3], [240, 6], [400, 1.5], [450, 4.5], [500, 7.5]].map(([y, p]) => ({ t: 'mover', x: `40+${v}*${loop(+(880 / v).toFixed(2), p * 2)}`, y, r: 3.4, col: 'dim', ...o })));

  // ---- specific energy, in units of the critical depth ----
  const GX = E => 110 + E / 3.4 * 380, GY = h => 460 - h / 3.1 * 320, EH = Array.from({ length: 81 }, (_, i) => { const h = 0.415 * Math.pow(3.0 / 0.415, i / 80); return [GX(h + 0.5 / h / h), GY(h)]; });
  const HT = '(exp(0.1+0.82*sin(0.6*t)))';
  const channel = (x0, x1, bed, d, v, ys, o) => ys.flatMap((y, j) => [0, 1, 2, 3].map(i => ({ t: 'mover', x: `${x0 + 6}+${v}*${loop(+((x1 - x0 - 12) / v).toFixed(3), ((x1 - x0 - 12) / v) * (i / 4 + j * 0.13))}`, y: bed - y * d, r: 4, col: 'gold2', ...o })));

  // ---- the ring in the sink, seen from the side; water spreads from x = 480 ----
  const PLATE = 440, thick = r => r < 190 ? 11 : r < 232 ? 11 + 49 * (1 - Math.cos((r - 190) / 42 * PI)) / 2 : 60, sinkTop = s => Array.from({ length: 60 }, (_, i) => { const r = 16 + i / 59 * 374; return [480 + s * r, PLATE - thick(r)]; });
  const sinkRun = (() => { const ts = [0], rs = [18]; let t = 0, r = 18; while (r < 385) { const v = r < 190 ? 210 - 40 * (r / 190) : 34; t += 0.02; r += v * 0.02; ts.push(t); rs.push(r); } const n = ts.length - 1, pick = [0, 20, 40, 51]; for (let k = 1; k <= 14; k++) pick.push(51 + Math.round((n - 51) * k / 14)); const P = [...new Set(pick.filter(i => i <= n))]; return { T: ts[n], ts: P.map(i => ts[i]), rs: P.map(i => rs[i]) }; })();
  const sinkP = +sinkRun.T.toFixed(2), sinkDots = [1, -1].flatMap(s => Array.from({ length: 12 }, (_, i) => { const u = loop(sinkP, i * sinkP / 12), f = 0.3 + (i * 5 % 7) / 7 * 0.5; return { t: 'mover', x: pl(sinkRun.ts, sinkRun.rs.map(r => 480 + s * r), u), y: pl(sinkRun.ts, sinkRun.rs.map(r => PLATE - thick(r) * f), u), r: 4, col: 'gold2', at: 1 }; }));

  // ---- a ship in its own wave: front at x = 690, length 320 px; the wave grows from 80 px to the ship's length ----
  const LAM = '(80+(t*13+240-abs(t*13-240))/2)', AMP = `(6+20*(${LAM}-80)/240)`, shipY = x => x <= 690 ? `335-${AMP}*cos(6.2832*${f3(690 - x)}/${LAM})` : `335-${AMP}*${f3(Math.exp(-(x - 690) / 26))}`;

  // ---- the V behind a ship: 95 px/s, circles of half the speed ----
  const KV = 95, KP = 8.7, ku = loop(KP), kelvin = Array.from({ length: 10 }, (_, i) => { const a = i * 0.8, s = pos(`${KV}*(${ku}-${f3(a)})`); return { t: 'circle', x: `${f3(80 + KV * a)}+(${s})/4`, y: 315, r: `(${s})/4`, col: PALE, w: 2, at: 0 }; });

  BVL.add('fl-t4', {
    title: 'At the surface',
    intro: 'The skin of water holds up insects, pulls sap up trees and lets a small bubble blow up a big one. Then the big world: why water piles up in a ring in your sink, and why a ship cannot outrun its own wave.',
    chapters: [
      { t: 'The small one blows up the big one', sub: 'Two bubbles and a guess', s: [
        { k: 'draw', h: 'Two soap bubbles, one tube',
          n: "Two soap bubbles sit at the ends of a tube, with a tap between them. Open the tap, and air can flow. What happens? Most people say they'll even out. Watch. The small one shrinks. The big one grows. The small bubble blows up the big one, and vanishes.",
          items: [
            { t: 'circle', x: 250, y: 300, r: 70, col: 'blue', fill: WATER, at: 0, until: 4 }, { t: 'circle', x: 650, y: 300, r: 110, col: 'blue', fill: WATER, at: 0, until: 4 },
            { t: 'circle', x: `320-${r1}`, y: 300, r: r1, col: 'blue', fill: WATER, dur: 0.3, at: 4 }, { t: 'circle', x: `540+${r2}`, y: 300, r: r2, col: 'blue', fill: WATER, dur: 0.3, at: 4 },
            { t: 'line', x1: 320, y1: 292, x2: 540, y2: 292, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 320, y1: 308, x2: 540, y2: 308, col: 'ink', w: 3, at: 0 },
            { t: 'line', x1: 430, y1: 278, x2: 430, y2: 322, col: 'rose', w: 7, at: 0, until: 1 }, { t: 'line', x1: 408, y1: 266, x2: 452, y2: 266, col: 'green', w: 7, at: 1 },
            { t: 'flow', pts: [[325, 300], [535, 300]], speed: 90, n: 6, col: 'gold', at: 4 },
            { t: 'text', x: 430, y: 465, s: 'do they even out?', col: 'dim', al: 'c', px: 24, at: 2, until: 5 }, { t: 'text', x: 430, y: 465, s: 'the small one empties into the big one', col: 'gold', al: 'c', px: 24, at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why a surface pulls, and how hard', 'Find the pressure in a drop, and how high water climbs', 'Tell calm water from shooting water with one number', 'Explain the ring in your sink and the top speed of a boat'],
          n: "To see why, we need to know what a surface does. First in small things, like insects and sap. Then in rivers, where the surface makes waves, and waves make the rules." },
      ] },

      { t: 'A skin that pulls', sub: 'Surface tension', s: [
        { k: 'draw', h: 'Half the neighbours are missing',
          n: "In water, every molecule pulls on its neighbours. Deep inside, the pulls come from every side, and cancel. At the surface, there is nobody above. Half the partners are missing, and that costs energy. So water keeps its surface as small as it can. That's why small drops are round: a ball has the least skin.",
          items: [ ...mols,
            ...pulls(2, 2, [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], 'gold', 2), ...pulls(7, 0, [[1, 0], [-1, 0], [0, 1], [1, 1], [-1, 1]], 'rose', 3),
            { t: 'text', x: 680, y: 140, s: 'nobody up here', col: 'rose', al: 'c', px: 21, at: 3 },
            { t: 'text', x: 280, y: 508, s: 'inside: pulls cancel', col: 'gold', al: 'c', px: 21, at: 2 }, { t: 'text', x: 680, y: 508, s: 'at the surface: costs energy', col: 'rose', al: 'c', px: 21, at: 4 } ] },
        { k: 'def', term: 'Surface tension $\\gamma$',
          text: 'The energy for each square metre of surface, in $\\text{J m}^{-2}$. It is also the pull along each metre of edge, in $\\text{N m}^{-1}$: widen a strip of width $l$ by $dx$, and $F\\,dx = \\gamma\\,l\\,dx$, so $F = \\gamma l$. Water at $20^\\circ$C: $0.073$. Soapy water: $0.025$. Mercury: $0.49$.',
          n: "We call that cost gamma, the surface tension: energy per square metre. Stretch a strip of surface, and your work pays that energy. So gamma is also a force per metre of edge." },
        { k: 'draw', h: 'Standing on water',
          n: "So how does a pond skater stand on a pond? Here's one of its legs, seen end on. It presses a dent, but the skin doesn't break. Now the skin slopes, and it pulls along its own slope, up and outwards, on both sides. The sideways parts cancel. The upward parts carry the insect. That isn't floating. The leg isn't even wet.",
          items: [
            { t: 'art', x: 185, y: 205, s: 1, ...SKATER, at: 0 },
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const x = 50 + 4.5 * i; return [x, 245 + [77, 173, 297].reduce((a, c) => a + 10 * Math.exp(-Math.abs(x - c) / 9), 0)]; }), col: 'blue', w: 3, at: 0 },
            ...curve(350, 544, 20, skinY, { col: 'blue', w: 3.4, at: 1 }), ...curve(576, 920, 30, skinY, { col: 'blue', w: 3.4, at: 1 }), ...curve(544, 576, 2, x => `318+${DENT}+${x === 560 ? 12 : 0}`, { col: 'blue', w: 3.4, at: 1 }),
            { t: 'circle', x: 560, y: `300+${DENT}`, r: 25, col: 'ink', fill: '#5a4a34', at: 1 }, { t: 'text', x: 640, y: 255, s: 'leg, end on', col: 'dim', px: 19, at: 1 },
            { t: 'arrow', x1: 538, y1: 388, x2: 448, y2: 290, col: 'gold', w: 5, at: 3 }, { t: 'arrow', x1: 582, y1: 388, x2: 672, y2: 290, col: 'gold', w: 5, at: 3 }, { t: 'text', x: 440, y: 275, s: '$\\gamma l$', col: 'gold', al: 'r', px: 25, at: 3 }, { t: 'text', x: 686, y: 290, s: '$\\gamma l$', col: 'gold', px: 25, at: 3 },
            { t: 'arrow', x1: 560, y1: 378, x2: 560, y2: 480, col: 'rose', w: 5, at: 5 }, { t: 'text', x: 578, y: 470, s: 'its weight', col: 'rose', px: 21, at: 5 },
            { t: 'text', x: 180, y: 430, s: 'at most $2\\gamma l$', col: 'gold', al: 'c', px: 24, at: 5 } ] },
        { k: 'q', q: 'A pond skater of $10\\,\\text{mg}$ touches the water along $5\\,\\text{cm}$ of leg in all. How many times its weight can the skin carry?',
          qn: 'A ten milligram pond skater touches the water along five centimetres of leg in all. How many times its weight can the skin carry?',
          o: ['about 1.5', 'about 37', 'about 74', 'about 740'], c: 2, a: '$\\dfrac{2\\gamma l}{mg} = \\dfrac{7.3\\,\\text{mN}}{0.098\\,\\text{mN}} = 74$',
          fig: [
            { t: 'art', x: 745, y: 250, s: 1.5, ...SKATER }, { t: 'path', pts: Array.from({ length: 73 }, (_, i) => { const x = 565 + 5 * i; return [x, 311 + [583, 727, 913].reduce((a, c) => a + 14 * Math.exp(-Math.abs(x - c) / 14), 0)]; }), col: 'blue', w: 3.4 },
            { t: 'text', x: 745, y: 375, s: '$10$ mg', col: 'rose', al: 'c', px: 22 }, { t: 'text', x: 745, y: 408, s: '$5$ cm of leg on the water', col: 'gold', al: 'c', px: 20 } ],
          w: ['The skin pulls on both sides of each leg: $2\\gamma l = 2(0.073)(0.05) = 7.3\\,\\text{mN}$', '$37$ counts one side only. $740$ slips a power of ten in $10\\,\\text{mg} = 10^{-5}\\,\\text{kg}$', 'A $60$ kg person needs $4.0$ km of leg: weight grows like size cubed, an edge only like size'],
          an: "Seventy four. The skin pulls on both sides of every leg, so two gamma l: seven point three millinewtons, against a tenth. Thirty seven forgets one side. And you? You'd need four kilometres of leg. Weight grows with the cube of size, an edge only with size. So past about three millimetres, gravity wins." },
      ] },

      { t: 'Pressure inside a curve', sub: 'Drops, bubbles and your lungs', s: [
        { k: 'draw', h: 'Cut a drop in half',
          n: "Back to the bubbles. Start with a drop of water, and cut it in half in your mind. Look at the left half. The water on the right pushes on it, with the extra pressure, over the whole flat face. What stops it flying off? The skin, holding on all round the rim. One is an area, pi R squared. The other is an edge, two pi R.",
          items: [
            { t: 'path', pts: arc(470, 315, 165, 165, PI / 2, 3 * PI / 2, 40), col: 'blue', w: 4, at: 0 }, { t: 'path', pts: arc(470, 315, 165, 165, -PI / 2, PI / 2, 40), col: 'blue', w: 4, at: 0, until: 2 },
            { t: 'path', pts: arc(470, 315, 165, 165, PI / 2, 3 * PI / 2, 40).concat(arc(470, 315, 42, 165, -PI / 2, PI / 2, 30)), close: true, fill: WATER, col: 'blue', w: 3, at: 2 },
            { t: 'path', pts: arc(470, 315, 42, 165, 0, 2 * PI, 60), close: true, col: 'blue', w: 2, dash: [6, 6], at: 2 },
            ...[215, 265, 315, 365, 415].map(y => ({ t: 'arrow', x1: 680, y1: y, x2: 530, y2: y, col: 'violet', w: 4, at: 3 })), { t: 'text', x: 700, y: 315, s: '$\\Delta p\\cdot\\pi R^2$', col: 'violet', px: 28, at: 5.5 },
            { t: 'arrow', x1: 470, y1: 150, x2: 640, y2: 150, col: 'gold', w: 5, at: 5 }, { t: 'arrow', x1: 470, y1: 480, x2: 640, y2: 480, col: 'gold', w: 5, at: 5 }, { t: 'text', x: 660, y: 480, s: '$\\gamma\\cdot2\\pi R$', col: 'gold', px: 28, at: 6.5 },
            { t: 'line', x1: 470, y1: 315, x2: 353, y2: 198, col: 'dim', w: 2, dash: [5, 5], at: 5.5 }, { t: 'text', x: 395, y: 275, s: '$R$', col: 'dim', al: 'r', px: 22, at: 5.5 } ] },
        { k: 'eq', h: 'Small means high pressure',
          lines: ['\\Delta p\\cdot\\pi R^2 = \\gamma\\cdot2\\pi R', '\\Delta p = \\frac{2\\gamma}{R} \\quad\\text{(a drop: one skin)}', '\\Delta p = \\frac{4\\gamma}{R} \\quad\\text{(a soap bubble: two skins)}'], box: 1, at: [0, 1, 2],
          note: 'The radius is underneath: the smaller the ball, the harder it is squeezed.',
          n: "Set them equal. One R cancels, and the extra pressure is two gamma over R. A soap bubble has an inside skin and an outside skin, so it gets four gamma over R. And R is underneath! The smaller the bubble, the higher the pressure." },
        { k: 'q', q: 'Two soap bubbles, of radius $1.0\\,\\text{cm}$ and $3.0\\,\\text{cm}$, are joined by a tube. $\\gamma = 0.025\\,\\text{N m}^{-1}$. What pressure difference drives the air?',
          qn: 'Two soap bubbles, of radius one and three centimetres, are joined by a tube. What pressure difference drives the air?',
          o: ['$3.3\\,\\text{Pa}$', '$5.0\\,\\text{Pa}$', '$6.7\\,\\text{Pa}$', '$13\\,\\text{Pa}$'], c: 2, a: '$10 - 3.3 = 6.7\\,\\text{Pa}$, from small to large',
          fig: [
            { t: 'circle', x: 650, y: 290, r: 42, col: 'blue', fill: WATER }, { t: 'circle', x: 845, y: 290, r: 95, col: 'blue', fill: WATER }, { t: 'line', x1: 692, y1: 290, x2: 750, y2: 290, col: 'ink', w: 7 },
            { t: 'text', x: 650, y: 360, s: '$1$ cm', al: 'c', px: 20 }, { t: 'text', x: 845, y: 415, s: '$3$ cm', al: 'c', px: 20 } ],
          w: ['Small: $\\dfrac{4(0.025)}{0.010} = 10\\,\\text{Pa}$. Large: $\\dfrac{4(0.025)}{0.030} = 3.3\\,\\text{Pa}$', '$3.3$ uses the drop formula for both. $5.0$ uses the difference of the radii. $13$ adds', 'As the small one shrinks its pressure rises: it cannot stop halfway'],
          an: "Six point seven pascals. Ten in the small one, three point three in the large, so air leaves the small one. As that shrinks, its pressure climbs, and it runs away. Your lungs are three hundred million little bubbles, all joined. What saves you is a natural soap, which weakens the skin most in the smallest ones." },
        { k: 'q', q: 'An air bubble of radius $1.0\\,\\text{mm}$ rises in clean water, $\\gamma = 0.073\\,\\text{N m}^{-1}$. Its extra pressure over the water round it is',
          qn: 'An air bubble, one millimetre in radius, rises in clean water. How much higher is its pressure than the water round it?',
          o: ['$73\\,\\text{Pa}$', '$146\\,\\text{Pa}$', '$292\\,\\text{Pa}$', '$0$'], c: 1, a: '$\\dfrac{2\\gamma}{R} = 146\\,\\text{Pa}$',
          w: ['Air inside, water outside: only one surface', '$292$ uses $4\\gamma/R$, as if it were a soap bubble in air', '$73$ puts the diameter where the radius belongs'],
          an: "A hundred and forty six. Air inside, water outside: only one surface, so two gamma over R. Four gamma is for a soap bubble in air. Seventy three uses the diameter. So before you choose a formula, count the skins." },
      ] },

      { t: 'Water that climbs', sub: 'Tubes, trees and pepper', s: [
        { k: 'draw', h: 'The narrower, the higher',
          n: "Stand some glass tubes in water. Clean glass likes water, so the skin grips the wall and pulls the water up after it. In a wide tube, just a little. In a narrower one, more. In a very fine one, a lot. Mercury doesn't like glass. Its edge curves over, and the tube pushes it down.",
          items: [
            { t: 'rect', x: 70, y: 430, w: 520, h: 85, fill: WATER, col: 'blue', at: 0 },
            ...tube(160, 34, 140, 490, 0), ...tube(330, 13, 140, 490, 0), ...tube(480, 5, 140, 490, 0),
            ...column(160, 34, 38, 430, 14, DEEP, 2), ...column(330, 13, 98, 430, 8, DEEP, 3), ...column(480, 5, 252, 430, 4, DEEP, 4),
            { t: 'text', x: 215, y: 395, s: 'wide', col: 'dim', px: 20, at: 2 }, { t: 'text', x: 360, y: 332, s: 'narrow', col: 'dim', px: 20, at: 3 }, { t: 'text', x: 480, y: 122, s: 'finest', col: 'dim', al: 'c', px: 20, at: 4 },
            { t: 'brace', x1: 535, y1: 430, x2: 535, y2: 180, at: 4.5 }, { t: 'text', x: 548, y: 305, s: '$h$', col: 'gold', px: 24, at: 4.5 },
            { t: 'path', pts: [[660, 300], [747, 300], [747, 300]].concat([[747, 300]], arc(780, 400, 31, 24, PI, 0, 16), [[813, 300], [900, 300], [900, 515], [660, 515]]), close: true, fill: 'rgba(200,205,210,.45)', col: 'dim', w: 2, at: 5 }, ...tube(780, 32, 180, 490, 5),
            { t: 'text', x: 780, y: 150, s: 'mercury: pushed down', col: 'rose', al: 'c', px: 20, at: 6 } ] },
        { k: 'eq', h: 'How high?',
          lines: ['\\gamma\\cos\\theta\\cdot2\\pi r = \\rho g\\cdot\\pi r^2h', 'h = \\frac{2\\gamma\\cos\\theta}{\\rho gr}'], box: 1, at: [0, 2],
          note: '$\\theta$: the angle in the water where it meets the wall. Clean glass $0^\\circ$, wax $110^\\circ$: a negative $\\cos\\theta$ pushes down.',
          n: "Same trick as before: an edge against a volume. The pull all round the rim carries the weight of the column. So h is two gamma cos theta over rho g r. Half the radius, twice the height." },
        { k: 'calc', h: 'How does a tree drink?', q: 'The finest pipes in wood have a radius of $10\\,\\mu\\text{m}$. How high does water climb in them by itself? What radius would it take to hold water $100\\,\\text{m}$ up?',
          qn: 'The finest pipes in wood have a radius of ten micrometres. How high does water climb in them by itself? And what radius would hold it a hundred metres up?',
          fig: [
            { t: 'path', pts: [[725, 470], [733, 190], [757, 190], [765, 470]], close: true, fill: '#5a4430', col: 'ink', w: 2 }, { t: 'art', x: 745, y: 175, s: 1, paths: [{ d: 'M-110 40 C-150 -10 -95 -60 -50 -50 C-30 -90 40 -90 58 -52 C110 -62 145 -8 108 40 C70 62 -70 62 -110 40 Z', fill: '#35684a', col: 'green', w: 2.4 }] },
            { t: 'line', x1: 590, y1: 470, x2: 920, y2: 470, col: 'dim' }, { t: 'line', x1: 745, y1: 468, x2: 745, y2: 462, col: 'blue', w: 7, step: 0 }, { t: 'text', x: 785, y: 445, s: '$1.5$ m', col: 'blue', px: 20, step: 0 },
            { t: 'line', x1: 745, y1: 468, x2: 745, y2: 150, col: 'blue', w: 5, step: 2 }, { t: 'text', x: 785, y: 330, s: '$100$ m', col: 'blue', px: 20, step: 2 } ],
          steps: [
            { s: '$h = \\dfrac{2(0.073)}{(1000)(9.81)(10^{-5})} = 1.5\\,\\text{m}$', why: 'wet walls, $\\cos\\theta = 1$', n: 'With wet walls, cos theta is one. That gives one and a half metres. Fine for a rose bush. Hopeless for a tall tree.' },
            { s: '$r = \\dfrac{2(0.073)}{(1000)(9.81)(100)} = 1.5\\times10^{-7}\\,\\text{m}$', why: 'the same equation, turned round', n: 'Turn it round for a hundred metres. The radius has to be nought point one five micrometres.' },
            { s: 'Pores in the leaf walls: about $5\\,\\text{nm}$. Enough', why: 'only the top has to be fine', n: "The pores in the walls of a leaf are thirty times finer still. So the leaf grips the top, and the whole column hangs from it, like a rope. Water can be pulled! As it dries off the leaf, more is drawn up. But let one air bubble in, and that rope snaps." } ] },
        { k: 'draw', h: 'Pepper on the run',
          n: "One more trick of the skin, for your kitchen. Sprinkle pepper on a bowl of water. Now touch the middle with a soapy finger. The pepper flees! Soap isn't pushing it. Soap weakens the skin in the middle, so the strong skin outside wins the tug of war. Weak skin is also why soapy water gets into cloth, and lifts the fat out.",
          items: [
            { t: 'circle', x: 480, y: 315, r: 198, col: 'ink', w: 5, fill: WATER, at: 0 },
            ...grains.map(([a, r]) => ({ t: 'circle', x: 480 + r * Math.cos(a), y: 315 + r * Math.sin(a), r: 3.4, col: 'ink', fill: 'ink', w: 1, at: 1, until: 3 })),
            ...grains.map(([a, r, e]) => ({ t: 'mover', x: `480+${f3(Math.cos(a))}*(${f3(e)}-${f3(e - r)}*exp(-1.6*t))`, y: `315+${f3(Math.sin(a))}*(${f3(e)}-${f3(e - r)}*exp(-1.6*t))`, r: 4, col: 'ink', at: 3 })),
            { t: 'circle', x: 480, y: 315, r: '12+70*(1-exp(-0.7*t))', col: 'rose', fill: 'rgba(246,165,138,.2)', at: 2 }, { t: 'text', x: 480, y: 315, s: 'soap', col: 'rose', al: 'c', px: 22, at: 2.5 },
            ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * PI / 3 + 0.3; return { t: 'arrow', x1: 480 + 92 * Math.cos(a), y1: 315 + 92 * Math.sin(a), x2: 480 + 148 * Math.cos(a), y2: 315 + 148 * Math.sin(a), col: 'gold', w: 4, at: 5 }; }),
            { t: 'text', x: 145, y: 240, s: 'strong skin', col: 'gold', al: 'c', px: 22, at: 5 }, { t: 'text', x: 145, y: 270, s: 'pulls outwards', col: 'gold', al: 'c', px: 22, at: 5 }, { t: 'text', x: 815, y: 240, s: 'weak skin', col: 'rose', al: 'c', px: 22, at: 5 }, { t: 'text', x: 815, y: 270, s: 'in the middle', col: 'rose', al: 'c', px: 22, at: 5 } ] },
      ] },

      { t: 'Water with a speed limit', sub: 'Froude\'s number', s: [
        { k: 'draw', h: 'Can the rings go upstream?',
          n: "Now think big. In a river, the skin hardly matters, but waves do. Long waves on water of depth h run at root g h. This stream is forty centimetres deep, so its waves do two metres a second. The water flows slower. Throw in a stone, and the rings creep upstream. Now speed up the flow, to two and a half. Every ring is swept away. Upstream, nobody ever hears about your stone.",
          items: [
            { t: 'line', x1: 30, y1: 106, x2: 930, y2: 106, col: 'dim', w: 3, at: 0 }, { t: 'line', x1: 30, y1: 524, x2: 930, y2: 524, col: 'dim', w: 3, at: 0 },
            ...stream(34, { at: 2, until: 5 }), ...stream(57, { at: 5 }),
            { t: 'circle', x: 330, y: 315, r: 8, col: 'rose', fill: 'rose', at: 2 },
            { t: 'text', x: 50, y: 150, s: 'waves: $c = \\sqrt{gh} = 2.0$ m/s', col: 'lime', px: 21, at: 1.5 },
            { t: 'text', x: 50, y: 480, s: 'flow: $1.5$ m/s', col: 'gold', px: 21, at: 3, until: 5 }, { t: 'text', x: 50, y: 480, s: 'flow: $2.5$ m/s', col: 'gold', px: 21, at: 5 },
            { t: 'arrow', x1: 760, y1: 480, x2: 890, y2: 480, col: 'gold', w: 4, at: 3 }, { t: 'text', x: 900, y: 150, s: 'calm', col: 'green', al: 'r', px: 26, at: 4, until: 5 }, { t: 'text', x: 900, y: 150, s: 'shooting', col: 'rose', al: 'r', px: 26, at: 6 } ] },
        { k: 'def', term: 'Froude\'s number',
          text: '$Fr = \\dfrac{v}{\\sqrt{gh}}$: the speed of the flow over the speed of long waves on it. $Fr < 1$: calm, news travels both ways. $Fr > 1$: shooting, no news gets upstream. It does for rivers what Mach\'s number does for planes.',
          n: "The ratio of the two is Froude's number. Below one, calm: waves can run upstream. Above one, shooting: no news gets back. It's the Mach number of rivers, and it brings its own kind of shock." },
        { k: 'draw', h: 'Same water, same energy, two depths',
          n: "Here's the odd part. Each metre of width carries a fixed flow, q. Measure its energy as a height: the depth, plus v squared over two g. Plot depth against energy, and the curve doubles back. So one energy allows two depths. Deep and slow, or thin and fast. The nose is the least energy that can carry this flow, and there, Froude's number is exactly one.",
          items: [
            { t: 'graph', x: 110, y: 140, w: 380, h: 320, xr: [0, 3.4], yr: [0, 3.1], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[1, '1'], [2, '2'], [3, '3']], grid: true, fns: [], at: 2.5 }, { t: 'text', x: 122, y: 122, s: 'depth', col: 'dim', px: 18, at: 2.5 }, { t: 'text', x: 500, y: 500, s: 'energy (in critical depths)', col: 'dim', al: 'r', px: 18, at: 2.5 },
            { t: 'path', pts: EH, col: 'blue', w: 4, at: 3, dur: 2 }, { t: 'mover', x: `110+(${HT}+0.5/${HT}^2)*111.765`, y: `460-${HT}*103.226`, r: 8, col: 'gold', at: 3.8 },
            { t: 'line', x1: GX(2.2), y1: 460, x2: GX(2.2), y2: GY(2.086), col: 'dim', dash: [5, 5], w: 2, at: 4 },
            { t: 'rect', x: 580, y: 170.7, w: 330, h: 2.086 * 50, fill: WATER, col: 'blue', at: 5 }, ...channel(580, 910, 275, 104.3, 26, [0.25, 0.75], { at: 5 }), { t: 'text', x: 745, y: 142, s: 'deep and slow', col: 'green', al: 'c', px: 21, at: 5 },
            { t: 'rect', x: 580, y: 400, w: 330, h: 27.5, fill: WATER, col: 'blue', at: 5.5 }, ...channel(580, 910, 427.5, 27.5, 98.6, [0.5], { at: 5.5 }), { t: 'text', x: 745, y: 370, s: 'thin and fast', col: 'rose', al: 'c', px: 21, at: 5.5 },
            { t: 'circle', x: GX(1.5), y: GY(1), r: 8, col: 'violet', fill: 'violet', at: 6 }, { t: 'text', x: GX(1.5) - 16, y: GY(1), s: '$Fr = 1$', col: 'violet', al: 'r', px: 21, at: 6.5 } ] },
        { k: 'calc', h: 'A hump in the bed', q: 'Water $1.0\\,\\text{m}$ deep flows at $1.0\\,\\text{m s}^{-1}$ over a smooth hump $0.10\\,\\text{m}$ high. Does the surface rise or sink above the hump, and by how much?',
          qn: 'Water one metre deep flows at one metre per second over a smooth hump, ten centimetres high. Above the hump, does the surface rise or sink? Decide before you calculate.',
          fig: [
            { t: 'path', pts: [[575, 440]].concat(Array.from({ length: 41 }, (_, i) => [575 + 9 * i, 440 - 42 * Math.exp(-Math.pow((i - 20) / 7, 2))]), [[935, 480], [575, 480]]), close: true, fill: 'rgba(200,170,120,.35)', col: 'gold2', w: 2.4 },
            { t: 'line', x1: 575, y1: 230, x2: 935, y2: 230, col: 'dim', dash: [6, 6], w: 2 }, { t: 'arrow', x1: 590, y1: 330, x2: 660, y2: 330, col: 'gold', w: 4 }, { t: 'text', x: 590, y: 302, s: '$1.0$ m/s', col: 'gold', px: 19 },
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [575 + 9 * i, 230 + 24 * Math.exp(-Math.pow((i - 20) / 7, 2))]), col: 'blue', w: 4, step: 2 }, { t: 'text', x: 755, y: 190, s: 'a dip of $1.4$ cm', col: 'blue', al: 'c', px: 20, step: 2 }, { t: 'text', x: 755, y: 500, s: 'dip and hump drawn larger', col: 'dim', al: 'c', px: 17, step: 2 } ],
          steps: [
            { s: '$E = h + \\dfrac{v^2}{2g} = 1 + 0.051 = 1.051\\,\\text{m}$', why: '$Fr = 0.32$: the calm branch', n: 'Energy first: one point nought five one metres. Froude is well below one, so we are on the calm branch.' },
            { s: 'Over the hump: $h + \\dfrac{0.051}{h^2} = 0.951$', why: 'the hump takes 0.10 m; $v = 1/h$', n: 'Climbing the hump uses up ten centimetres of it. The flow is the same, so v is one over h.' },
            { s: '$h = 0.886$: surface at $0.986\\,\\text{m}$, a dip of $1.4\\,\\text{cm}$', why: 'try values near 0.9', n: 'Try depths near nought point nine, and nought point eight eight six fits. Add the hump, and the surface is at nought point nine eight six. It sinks! So a dimple in a calm river marks a stone below. In shooting water, it would be a bump.' } ] },
      ] },

      { t: 'The jump', sub: 'A wall of water in your sink', s: [
        { k: 'draw', h: 'The ring in the sink',
          n: "Now turn on a tap. Where the water lands, it runs out in a thin, fast sheet. That's shooting water. Further out, it has spread and rubbed along the plate, and it's too slow to keep shooting. But the slow water outside can't send word inwards. So the change comes all at once: a step, standing still, with water rushing through it. That's a hydraulic jump.",
          items: [
            { t: 'line', x1: 70, y1: PLATE + 4, x2: 890, y2: PLATE + 4, col: 'ink', w: 6, at: 0 },
            { t: 'path', pts: [[470, 105], [490, 105]].concat(sinkTop(1), [[870, PLATE], [90, PLATE]], sinkTop(-1).reverse()), close: true, fill: 'rgba(140,200,255,.28)', col: 'blue', w: 2.6, at: 0.3 },
            ...[0, 1, 2, 3].map(i => ({ t: 'mover', x: 480, y: `110+310*${loop(1.4, i * 0.35)}/1.4`, r: 4, col: 'gold2', at: 0.8 })), ...sinkDots,
            { t: 'text', x: 585, y: 395, s: 'thin, fast', col: 'rose', al: 'c', px: 21, at: 2 }, { t: 'text', x: 585, y: 365, s: '$Fr > 1$', col: 'rose', al: 'c', px: 22, at: 2 }, { t: 'text', x: 805, y: 355, s: 'deep, slow', col: 'green', al: 'c', px: 21, at: 3 }, { t: 'text', x: 805, y: 325, s: '$Fr < 1$', col: 'green', al: 'c', px: 22, at: 3 },
            ...[-1, 1].map(s => ({ t: 'mover', x: `${480 + s * 222}+13*cos(4*t)*${s}`, y: `400-9*sin(4*t)`, r: 4, col: 'ink', trail: 1.1, at: 5 })),
            { t: 'arrow', x1: 260, y1: 300, x2: 260, y2: 368, col: 'gold', w: 4, at: 6 }, { t: 'text', x: 260, y: 275, s: 'the jump', col: 'gold', al: 'c', px: 24, at: 6 } ] },
        { k: 'eq', h: 'How high is the step?',
          lines: ['\\tfrac12gh_1^2 + v_1^2h_1 = \\tfrac12gh_2^2 + v_2^2h_2, \\qquad v_1h_1 = v_2h_2', '\\frac{h_2}{h_1}\\left(\\frac{h_2}{h_1} + 1\\right) = 2Fr_1^2', '\\frac{h_2}{h_1} = \\tfrac12\\left(\\sqrt{1 + 8Fr_1^2} - 1\\right)', '\\Delta E = \\frac{(h_2 - h_1)^3}{4h_1h_2}'], box: 2, at: [0, 2, 3, 4],
          note: 'Momentum is kept through the jump. Energy is not: it goes into foam and warmth.',
          n: "What goes in must come out: the push of the water, plus the momentum it carries. The flow is the same too. Divide out h one minus h two, and a quadratic is left. So the step depends on nothing but Froude's number. The lost energy goes as a cube, so big jumps are brutal." },
        { k: 'tip', warn: true, h: 'The tempting shortcut', wrong: 'Energy is conserved, so use Bernoulli from one side of the jump to the other.', strikeAt: 1,
          p: 'Across a jump use momentum. Use the energy equation only on smooth flow, before it or after it.',
          n: "The common mistake is to use Bernoulli right through the jump. Look at the foam: energy is being lost there. Momentum is what survives." },
        { k: 'calc', h: 'At the foot of a dam', q: 'Water leaves the foot of a dam at $14\\,\\text{m s}^{-1}$, in a sheet $0.50\\,\\text{m}$ deep, and then jumps. How deep is it afterwards, and what fraction of its energy is lost?',
          qn: 'Water leaves the foot of a dam at fourteen metres per second, in a sheet half a metre deep, and then jumps. How deep is it afterwards, and what fraction of its energy is lost?',
          fig: [
            { t: 'path', pts: [[570, 130], [610, 130], [680, 420], [570, 420]], close: true, fill: 'rgba(200,205,210,.3)', col: 'ink', w: 2.6 }, { t: 'line', x1: 570, y1: 422, x2: 940, y2: 422, col: 'ink', w: 4 },
            { t: 'path', pts: [[610, 145], [684, 400], [770, 404], [790, 385], [806, 330], [826, 290], [850, 284], [940, 284], [940, 420], [680, 420]], close: true, fill: 'rgba(140,200,255,.3)', col: 'blue', w: 2.4 },
            ...[0, 1, 2].map(i => ({ t: 'mover', x: `690+95*${loop(0.9, i * 0.3)}`, y: 412, r: 4, col: 'gold2' })), ...[0, 1, 2].map(i => ({ t: 'mover', x: `${840 + i * 22}+11*${loop(2, i * 0.6)}`, y: 330 + i * 30, r: 4, col: 'gold2' })), { t: 'mover', x: '812+13*cos(4*t)', y: '322+15*sin(4*t)', r: 4, col: 'ink', trail: 1.1 },
            { t: 'text', x: 725, y: 372, s: '$h_1$', al: 'c', px: 20 }, { t: 'text', x: 880, y: 262, s: '$h_2$', al: 'c', px: 20 }, { t: 'text', x: 755, y: 470, s: 'not to scale', col: 'dim', al: 'c', px: 17 } ],
          steps: [
            { s: '$Fr_1 = \\dfrac{14}{\\sqrt{(9.81)(0.50)}} = 6.3$', why: 'above 1: a jump is possible', n: 'Froude first, always. Fourteen over root g h is six point three. Shooting, hard.' },
            { s: '$h_2 = \\dfrac{0.50}{2}\\left(\\sqrt{1 + 8(6.32)^2} - 1\\right) = 4.2\\,\\text{m}$', why: 'the jump formula', n: 'Put it in the jump formula: four point two metres deep.' },
            { s: '$\\Delta E = \\dfrac{(3.73)^3}{4(0.50)(4.23)} = 6.1\\,\\text{m}$', why: 'as a height of water', n: 'The energy lost, as a height of water, is six point one metres.' },
            { s: 'Before: $0.50 + \\dfrac{14^2}{2g} = 10.5\\,\\text{m}$. Lost: $58\\%$', why: 'depth plus $v^2/2g$', n: 'It came in with ten and a half. So fifty eight percent is gone, into noise and warmth. The engineer wants that: otherwise the river eats its bed, and then the dam. But never swim there. At the surface, the water runs back towards the dam.' } ] },
        { k: 'q', q: 'A sheet of water $0.20\\,\\text{m}$ deep has $Fr_1 = 3$. After the jump its depth is',
          qn: 'A sheet of water, nought point two metres deep, has a Froude number of three. How deep is it after the jump?',
          o: ['$0.60\\,\\text{m}$', '$0.75\\,\\text{m}$', '$0.85\\,\\text{m}$', '$1.7\\,\\text{m}$'], c: 1, a: '$0.10(\\sqrt{73} - 1) = 0.75\\,\\text{m}$',
          w: ['$\\sqrt{1 + 8\\times9} = \\sqrt{73} = 8.54$', '$0.60$ just multiplies by 3', '$0.85$ leaves out the $-1$; $1.7$ leaves out the $\\tfrac12$ as well'],
          an: 'Nought point seven five metres. The root of seventy three, minus one, times half of nought point two. Nought point six just multiplies by three. Nought point eight five forgets the minus one.' },
      ] },

      { t: 'The wave a ship cannot leave', sub: 'Hull speed, and every duck\'s V', s: [
        { k: 'draw', h: 'Caught between two crests',
          n: "Last, out to sea. A ship makes a wave that travels with it, at the ship's own speed. In deep water, faster waves are longer. So as the ship speeds up, its wave stretches out behind the front. At some point, the wave is as long as the ship. Now it sits in a hollow, with one crest at each end. To go faster, it would have to climb its own wave.",
          items: [
            { t: 'art', x: 530, y: 335, s: 1, paths: [{ d: 'M-160 -42 L160 -42 C158 -10 140 22 118 30 L-138 30 C-150 16 -158 -10 -160 -42 Z', fill: '#7a4a3c', col: 'ink', w: 2.6 }, { d: 'M-120 -42 L-120 -84 L-40 -84 L-40 -42 M-104 -84 L-104 -112 L-58 -112 L-58 -84 M20 -42 L20 -62 L110 -62 L110 -42', fill: 'rgba(240,244,232,.25)', col: 'ink', w: 2.4 }], at: 0 },
            ...curve(70, 690, 62, shipY, { col: 'blue', w: 4, at: 1 }), ...curve(690, 890, 14, shipY, { col: 'blue', w: 4, at: 1 }),
            { t: 'arrow', x1: 760, y1: 220, x2: 880, y2: 220, col: 'gold', w: 5, at: 1 }, { t: 'text', x: 820, y: 190, s: '$v$', col: 'gold', al: 'c', px: 26, at: 1 },
            { t: 'text', x: 60, y: 140, s: 'deep water: $c = \\sqrt{\\dfrac{g\\lambda}{2\\pi}}$', col: 'lime', px: 22, at: 2 },
            { t: 'brace', x1: 370, y1: 425, x2: 690, y2: 425, at: 4.5 }, { t: 'text', x: 530, y: 452, s: '$\\lambda = L$', col: 'lime', al: 'c', px: 24, at: 4.5 },
            { t: 'text', x: 590, y: 140, s: '$v = \\sqrt{\\dfrac{gL}{2\\pi}} = 1.25\\sqrt L$', col: 'gold', al: 'c', px: 26, at: 6 } ] },
        { k: 'tbl', h: 'Hull speed: $v = 1.25\\sqrt L$',
          rows: [['', 'length', 'hull speed', 'so…'], ['a duck', '$0.3$ m', '$0.68$ m/s', 'you can outwalk it'], ['a yacht', '$12$ m', '$4.3$ m/s', 'about 8 knots'], ['a container ship', '$400$ m', '$25$ m/s', 'sails well below it']],
          n: "So length sets the speed. You can outwalk any duck. A twelve metre yacht gets stuck at about eight knots. A container ship never meets its limit, so it only fights friction. And a speedboat cheats: it climbs on top of the water." },
        { k: 'q', q: 'Racing boats for eight rowers are about $18\\,\\text{m}$ long and only $60\\,\\text{cm}$ wide. What is the length for?',
          qn: 'Racing boats for eight rowers are about eighteen metres long, and only sixty centimetres wide. What is the length for?',
          o: ['A longer boat rubs less against the water', 'Its own wave only catches it at a higher speed', 'It floats higher', 'Only to fit eight people in'], c: 1, a: '$1.25\\sqrt{18} = 5.3\\,\\text{m s}^{-1}$: about racing speed',
          w: ['Longer boat, longer wave, faster wave: the limit moves up with $\\sqrt L$', 'More length means more wet side, so a little more rubbing, not less', 'Narrow is the other half: it pushes little water aside, so the wave stays small'],
          an: "To raise the speed at which its own wave catches it. Five point three metres per second, which is about racing speed. Length doesn't cut the rubbing: there's more wet side. Being narrow keeps the wave small." },
        { k: 'draw', h: 'Why every V is the same',
          n: "And the V behind it? Every spot the ship passes sends out waves. But on deep water, their energy runs at only half the speed of the crests. So it fills a circle, whose radius is a quarter of the way the ship has gone since. Small circles near, large ones far. Their common edge is the V. The sine of its half angle is one third, at any speed. Nineteen and a half degrees, for ducks and for tankers.",
          items: [ ...kelvin,
            { t: 'art', x: `80+${KV}*${ku}`, y: 315, s: 1, paths: [{ d: 'M24 0 C12 -11 -14 -12 -22 -9 L-22 9 C-14 12 12 11 24 0 Z', fill: 'gold', col: 'ink', w: 2 }], at: 0 },
            ...[-1, 1].map(s => ({ t: 'line', x1: `80+${KV}*${ku}`, y1: 315, x2: `80+${f3(KV / 3)}*${ku}`, y2: `315${s < 0 ? '-' : '+'}${f3(KV * 0.2357)}*${ku}`, col: 'gold', w: 4, at: 0 })),
            { t: 'text', x: 900, y: 466, al: 'r', s: 'radius $\\tfrac s4$, centre $\\tfrac{3s}4$ behind the ship', col: 'lime', px: 21, at: 2.5 },
            { t: 'text', x: 900, y: 130, s: '$\\sin\\alpha = \\dfrac{1/4}{3/4} = \\dfrac13$', col: 'gold', al: 'r', px: 24, at: 5 }, { t: 'text', x: 900, y: 508, s: '$\\alpha = 19.5^\\circ$, always', col: 'gold', al: 'r', px: 26, at: 6 } ] },
        { k: 'tip', more: true, h: 'The wave that would not die',
          p: 'In 1834 John Scott Russell followed a single smooth hump of water along a canal, on horseback, for a mile or more. Theory then said it must spread out or break. In shallow water the two faults can cancel exactly: today we call it a soliton, and such pulses can carry data through glass fibres.',
          n: "Going further. In eighteen thirty four, John Scott Russell saw a canal boat stop, while its heap of water carried on. He chased it on horseback for a mile or more. The experts said it couldn't exist. Sixty years later, an equation agreed with the horse." },
        { k: 'xq', ctx: 'A rainy day on a river. The water is $2.0\\,\\text{m}$ deep and flows at $3.0\\,\\text{m s}^{-1}$. A $12\\,\\text{m}$ yacht is moored on a deep lake nearby. Rain falls in drops of radius $0.50\\,\\text{mm}$. ($\\gamma = 0.073\\,\\text{N m}^{-1}$)',
          ctxn: 'A rainy day on a river, two metres deep, flowing at three metres per second. A twelve metre yacht waits on a deep lake nearby. The rain falls in drops of half a millimetre radius.',
          parts: [
            { q: 'Find Froude\'s number for the river. Can a wave from a dropped stone travel upstream?', m: 3, a: ['M1 $\\sqrt{gh} = \\sqrt{(9.81)(2.0)} = 4.4\\,\\text{m s}^{-1}$', 'A1 $Fr = 3.0/4.4 = 0.68$', 'B1 Yes: $Fr < 1$, so the waves are faster than the flow'],
              an: 'Root g h is four point four, so Froude is nought point six eight. Below one, so yes, the waves win.' },
            { q: 'Find the yacht\'s hull speed on the lake, and explain why a bigger engine hardly helps.', m: 3, a: ['A1 $v = \\sqrt{\\dfrac{(9.81)(12)}{2\\pi}} = 4.3\\,\\text{m s}^{-1}$', 'B1 At that speed its own wave is as long as the boat', 'B1 To go faster it must climb that wave, so the power needed shoots up'],
              an: 'Four point three metres per second. Then one mark for a wave as long as the boat, and one for having to climb it.' },
            { q: 'Find the extra pressure in a raindrop. A soap bubble of the same size and the same $\\gamma$ would have twice as much. Why?', qn: 'Find the extra pressure in a raindrop. A soap bubble of the same size and tension would have twice as much. Why?', m: 3, a: ['M1 $\\Delta p = \\dfrac{2\\gamma}{R} = \\dfrac{2(0.073)}{5.0\\times10^{-4}}$', 'A1 $= 290\\,\\text{Pa}$', 'B1 The bubble has two surfaces, the drop only one'],
              w: 'Using the diameter gives $146\\,\\text{Pa}$: M1 is lost too.', an: 'Two gamma over R is two hundred and ninety pascals. And the bubble has two skins, where the drop has one.' } ] },
        { k: 'sum', p: ['A surface costs energy, so it pulls: $F = \\gamma l$', '$\\Delta p = \\dfrac{2\\gamma}{R}$ for each ball with one skin: small means high', 'Climbing: $h = \\dfrac{2\\gamma\\cos\\theta}{\\rho gr}$', '$Fr = \\dfrac{v}{\\sqrt{gh}}$: below 1 calm, above 1 shooting; a jump keeps momentum, not energy', 'Hull speed $1.25\\sqrt L$; every V has $19.5^\\circ$ on each side'],
          n: "So. A surface costs energy, and that makes it pull. Small balls are squeezed hardest, and narrow tubes pull highest. In big water, ask one question first: is it faster than its own waves? If so, expect a jump. The lectures add sandcastles, lotus leaves, and how one stick measures a river." },
      ] },
    ],
  });
})();
