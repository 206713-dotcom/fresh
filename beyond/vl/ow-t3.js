// Waves and Optics, topic 3: Light as a wave (one lesson for the topic).
// Colours: light and its arrows gold, the second wave blue, the sum lime, filters violet, dark places and flips rose.
(function () {
  const PI = Math.PI, r2 = v => +v.toFixed(2), rad = d => d * PI / 180;
  // a curve that moves: n short lines whose ends are expressions in t
  const wave = (x0, x1, n, f, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: r2(a), y1: f(r2(a)), x2: r2(b), y2: f(r2(b)), w: 3, dur: .3 }, o); });
  const curve = (x0, x1, n, f) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, f(x)]; });
  const ramp = T => `((t-abs(t-${T})+${T})/${2 * T})`;              // 0 to 1 in the first T seconds, then 1
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 18, al: 'c' }, o);

  // a filter in perspective: a disc on its stand with slats along its axis (degrees from the vertical)
  const slats = (deg, rx, ry) => [-.6, -.3, 0, .3, .6].map(o => { const a = rad(deg), c = Math.sqrt(1 - o * o), ux = Math.sin(a), uy = -Math.cos(a), p = s => [(o * uy + s * c * ux) * -rx * (deg === 45 ? -1 : 1), (o * ux * -1 + s * c * uy) * ry]; const A = p(-1), B = p(1); return `M${r2(A[0])} ${r2(A[1])} L${r2(B[0])} ${r2(B[1])}`; }).join(' ');
  const disc = (rx, ry) => `M${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0 Z`;
  const filter = (x, y, deg, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: disc(46, 105), fill: 'rgba(40,34,72,.92)', col: 'violet', w: 3 }, { d: slats(deg, 46, 105), col: 'violet', w: 2 }] }, o);
  const beam = (x1, x2, w, a, at, o) => Object.assign({ t: 'line', x1, y1: 300, x2, y2: 300, col: `rgba(245,206,120,${a})`, w, at, dur: .7 }, o);

  // Young: two slits 160 px apart, wavelength 40 px, screen 480 px away
  const S1 = 235, S2 = 395, XS = 190, XR = 670, LAM = 40, diff = y => Math.hypot(480, y - S1) - Math.hypot(480, y - S2), Iy = y => Math.cos(PI * diff(y) / LAM) ** 2;
  const where = d => { let a = 315, b = 530; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; diff(m) < d ? a = m : b = m; } return r2(a); };
  const D1 = where(LAM / 2), B1 = where(LAM);
  const arcs = (y, col, at) => Array.from({ length: 12 }, (_, i) => { const a = Math.min(rad(80), Math.asin(Math.min(1, (y === S1 ? 130 : 130) / (LAM * (i + 1))))), c = r2(Math.cos(a) * 1000) / 1000, s = r2(Math.sin(a) * 1000) / 1000; return { t: 'art', x: XS, y, s: `40*(${i}.02+0.5*t-floor(0.5*t))`, at, dur: .4, paths: [{ d: `M${c} ${-s} A1 1 0 0 1 ${c} ${s}`, col, w: 2, len: 9 }] }; });

  // the draining film: 2nd/lambda falls from 2 to 0 (532 nm in soap, n = 1.33: thickness 400 nm to 0)
  const P = `(2-2*${ramp(10)})`, K = 2 * PI / 105;
  // twelve arrows that curl up; the half angle between neighbours goes from 0 to pi/12
  const Q = `(0.0002+${r2(PI / 12 * 10000) / 10000}*${ramp(9)})`, LA = 34, cx = j => j ? `(440+${LA}*sin(${j}*${Q})/sin(${Q})*cos(${j - 1}*${Q}))` : '440', cy = j => j ? `(470-${LA}*sin(${j}*${Q})/sin(${Q})*sin(${j - 1}*${Q}))` : '470';
  // lamp and laser: sixteen arrows, at random (drifting) and in step
  const A0 = [0.4, 2.9, 5.1, 1.2, 3.8, 0.1, 4.6, 2.2, 5.9, 3.1, 1.7, 4.2, 0.9, 2.5, 5.5, 3.5], W0 = [.5, -.7, .9, -.4, .6, -.8, .7, .3, -.6, .8, -.5, .4, -.9, .6, -.3, .7];
  const walk = (j, f) => '(0' + A0.slice(0, j).map((a, i) => `+24*${f}(${a}+(${W0[i]})*t)`).join('') + ')';

  // the picture of a star through a round opening (Airy), exactly
  const J1x = x => { let s = 0, q = .5; for (let k = 0; k < 40; k++) { s += q; q *= -(x * x / 4) / ((k + 1) * (k + 2)); } return 2 * s; }, airy = px => J1x(Math.abs(px) * 3.8317 / 44) ** 2;
  const star = (x, y, at) => [[40, .1], [30, .16], [21, .26], [12, .5]].map(([r, a]) => ({ t: 'circle', x, y, r, col: 'rgba(0,0,0,0)', fill: `rgba(255,226,160,${a})`, at, dur: .5 }));
  const pair = (x, s, at) => [...star(x - s / 2, 185, at), ...star(x + s / 2, 185, at),
    { t: 'path', pts: curve(x - 128, x + 128, 90, u => 440 - 125 * airy(u - x + s / 2)), col: 'dim', w: 1.8, dash: [5, 5], at }, { t: 'path', pts: curve(x - 128, x + 128, 90, u => 440 - 125 * airy(u - x - s / 2)), col: 'dim', w: 1.8, dash: [5, 5], at },
    { t: 'path', pts: curve(x - 128, x + 128, 90, u => 440 - 125 * (airy(u - x + s / 2) + airy(u - x - s / 2))), col: 'gold', w: 3.2, at: at + .3 }, { t: 'line', x1: x - 132, y1: 440, x2: x + 132, y2: 440, col: 'axis', w: 1.6, at }];

  // the turning filter of Malus: degrees from the vertical, 0 to 90 and back
  const TH = '(45-45*cos(0.55*t))', TR = `(${TH}*0.0174533)`;
  const ray = (x, y, deg, L) => [r2(x + L * Math.sin(rad(deg))), r2(y - L * Math.cos(rad(deg)))];   // deg from straight up, clockwise

  BVL.add('ow-t3', {
    title: 'Light as a wave',
    intro: 'Light plus light can make darkness, and one more filter in the way can let more light through. Both follow from one rule: add the arrows first, then square. It gives Young\'s stripes, soap colours, the limit of every telescope, and the laser.',
    chapters: [
      { t: 'One more obstacle, more light', sub: 'A puzzle with three filters', s: [
        { k: 'draw', h: 'Two filters stop everything. Three do not.',
          n: 'Here is a polarising filter, the stuff in good sunglasses. Light goes through it. Put a second one behind, turned by ninety degrees, and nothing gets out. Now slide a third filter in between the two, tilted at forty five degrees. Light comes out again. You added an obstacle, and it got brighter. How?',
          items: [
            { t: 'circle', x: 90, y: 300, r: 26, col: 'gold2', fill: 'gold2', at: 0 },
            beam(118, 250, 16, .85, 0), filter(270, 300, 0, 0), T(270, 436, 'filter 1', 'violet', 0),
            beam(292, 830, 11, .7, 1, { until: 2 }),
            beam(292, 656, 11, .7, 2, { until: 3.5 }), filter(680, 300, 90, 2), T(680, 436, 'filter 2', 'violet', 2),
            { t: 'rect', x: 850, y: 195, w: 14, h: 210, col: 'dim', fill: 'rgba(200,210,200,.15)', at: 1 }, T(857, 436, 'wall', 'dim', 1),
            T(805, 470, 'dark', 'rose', 2.5, { px: 24, until: 4 }),
            filter(475, '300-420*exp(-1.8*t)', 45, 3), T(475, 436, 'filter 3, at 45°', 'violet', 3.4),
            beam(292, 452, 11, .7, 3.5), beam(497, 656, 8, .6, 3.8), beam(702, 850, 5, .6, 4),
            { t: 'circle', x: 850, y: 300, r: 17, col: 'gold', fill: 'gold2', at: 4.2 },
            T(805, 470, 'light!', 'gold2', 4.3, { px: 24 }),
            T(480, 505, 'one more obstacle, and it is brighter', 'ink', 5, { px: 22 }) ] },
        { k: 'pts', h: 'One rule does it all: add the arrows, then square',
          p: ['Stripes, soap films and lenses that do not glare', 'Why no telescope is ever perfectly sharp', 'Filters, glare on water, and the puzzle', 'What a laser has that a lamp has not'], at: [1, 1.4, 2, 2.4],
          n: 'One rule answers it. It also explains soap bubbles, the limit of every telescope, glare on a lake, and the laser.' } ] },

      { t: 'Light plus light', sub: 'Add first, square afterwards', s: [
        { k: 'draw', h: 'Two waves from one lamp',
          n: 'Two waves start in the same lamp. Here they are in step, crest on crest. Add them, and the sum is twice as high. Now let the second one travel half a wavelength further. Every crest meets a trough, and the sum is flat. Light plus light is dark. Another half wavelength, and it\'s all back.',
          items: (() => {
            const w1 = x => 185 - 34 * Math.sin((x - 190) * 2 * PI / 140), k = r2(2 * PI / 140 * 1e5) / 1e5, f2 = d => x => `290-34*sin(${r2((x - 190) * k)}-${d})`, fs = d => x => `430-34*(sin(${r2((x - 190) * k)})+sin(${r2((x - 190) * k)}-${d}))`, d1 = `3.14159*${ramp(3.2)}`, d2 = `3.14159*(1+${ramp(3)})`, dot = y => ({ t: 'line', x1: 190, y1: y, x2: 890, y2: y, col: 'rgba(220,230,215,.28)', w: 1.2, dash: [4, 6], at: 0 });
            return [dot(185), dot(290), dot(430), T(170, 185, 'wave 1', 'gold', 0, { al: 'r' }), T(170, 290, 'wave 2', 'blue', 0, { al: 'r' }),
              { t: 'path', pts: curve(190, 890, 200, w1), col: 'gold', w: 3.2, at: 0 },
              { t: 'path', pts: curve(190, 890, 200, x => w1(x) + 105), col: 'blue', w: 3.2, at: 0.3, until: 3 },
              { t: 'line', x1: 225, y1: 145, x2: 225, y2: 495, col: 'dim', w: 1.5, dash: [4, 5], at: 1, until: 3 },
              T(170, 430, 'the sum', 'lime', 2, { al: 'r' }),
              { t: 'path', pts: curve(190, 890, 200, x => 430 + 2 * (w1(x) - 185)), col: 'lime', w: 4, at: 2, until: 3 },
              ...wave(190, 890, 110, f2(d1), { col: 'blue', at: 3, until: 6 }), ...wave(190, 890, 110, fs(d1), { col: 'lime', w: 4, at: 3, until: 6 }),
              ...wave(190, 890, 110, f2(d2), { col: 'blue', at: 6 }), ...wave(190, 890, 110, fs(d2), { col: 'lime', w: 4, at: 6 }),
              T(540, 512, 'twice as high', 'lime', 2, { until: 3 }), T(540, 512, 'half a wavelength late: dark', 'rose', 4, { until: 6, px: 20 }), T(540, 512, 'a whole wavelength late: bright again', 'lime', 6.5, { px: 20 })];
          })() },
        { k: 'eq', h: 'Brightness is the square of the sum',
          lines: ['E = E_1 + E_2, \\qquad I \\propto E^2', 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,\\cos\\delta', 'I = 4I_0\\cos^2\\tfrac{\\delta}{2} \\quad (I_1 = I_2 = I_0)', '\\delta = \\frac{2\\pi}{\\lambda}\\times(\\text{difference in }nL)'], box: 1, at: [0, 2, 3, 5],
          note: 'Bright $4I_0$, dark $0$, on average $2I_0$: no energy is lost, it only moves.',
          n: 'Each wave is an arrow with a size and a phase, delta. Add the arrows, and only then square for the brightness. Squaring leaves a cross term with cosine delta. With two equal waves you get four times one wave in the bright places, and zero in the dark. Four and nothing average two, so the energy only moved house. Delta is the path difference, counted in wavelengths.' },
        { k: 'draw', h: 'Young, 1801: stripes',
          n: 'Thomas Young gave light two openings. Each sends out its own ripples. Straight ahead, the two paths are equal, so it\'s bright. Lower down, one path is half a wavelength longer: dark. A whole wavelength longer: bright again. So there are stripes, and they sit lambda D over a apart, with a between the slits and D to the wall.',
          items: [
            { t: 'line', x1: XS, y1: 115, x2: XS, y2: S1 - 9, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: XS, y1: S1 + 9, x2: XS, y2: S2 - 9, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: XS, y1: S2 + 9, x2: XS, y2: 515, col: 'ink', w: 6, at: 0 },
            ...[0, 1, 2].map(i => ({ t: 'line', x1: `${70 + 40 * i}+20*t-40*floor(0.5*t)`, y1: 150, x2: `${70 + 40 * i}+20*t-40*floor(0.5*t)`, y2: 480, col: 'rgba(232,189,98,.6)', w: 2, at: 0, dur: .5 })),
            ...arcs(S1, 'rgba(232,189,98,.62)', 1), ...arcs(S2, 'rgba(140,200,255,.62)', 1),
            { t: 'line', x1: XR, y1: 115, x2: XR, y2: 515, col: 'dim', w: 4, at: 1 },
            { t: 'line', x1: XS, y1: S1, x2: XR, y2: 315, col: 'gold2', w: 2.4, at: 2, until: 3, dim: true }, { t: 'line', x1: XS, y1: S2, x2: XR, y2: 315, col: 'gold2', w: 2.4, at: 2, until: 3, dim: true },
            T(790, 315, 'bright', 'gold2', 2, { al: 'l' }),
            { t: 'line', x1: XS, y1: S1, x2: XR, y2: D1, col: 'rose', w: 2.4, at: 3, until: 4, dim: true }, { t: 'line', x1: XS, y1: S2, x2: XR, y2: D1, col: 'rose', w: 2.4, at: 3, until: 4, dim: true },
            T(790, D1, 'dark: $\\lambda/2$', 'rose', 3, { al: 'l', px: 17 }), T(790, B1, 'bright: $\\lambda$', 'gold2', 4, { al: 'l', px: 17 }),
            { t: 'path', pts: Array.from({ length: 161 }, (_, i) => { const y = 118 + 394 * i / 160; return [XR + 6 + 84 * Iy(y), y]; }), col: 'gold', w: 3.4, at: 2, dur: 3 },
            { t: 'brace', x1: 778, y1: r2(630 - B1), x2: 778, y2: 315, at: 5 }, T(790, 250, '$\\dfrac{\\lambda D}{a}$', 'lime', 5, { al: 'l', px: 21 }),
            { t: 'brace', x1: 168, y1: S1, x2: 168, y2: S2, at: 5.4 }, T(154, 315, '$a$', 'lime', 5.4, { al: 'r', px: 21 }), { t: 'brace', x1: XS + 4, y1: 528, x2: XR, y2: 528, at: 5.7 }, T(694, 512, '$D$', 'lime', 5.7, { px: 21 }) ] },
        { k: 'calc', h: 'Measure light with a ruler', q: 'Two slits are $0.30\\,\\text{mm}$ apart, the wall is $1.8\\,\\text{m}$ away. Ten stripes take up $39\\,\\text{mm}$. Find the wavelength. Then a glass sheet $10\\,\\mu\\text{m}$ thick, $n = 1.5$, covers one slit. By how many stripes does the pattern move?',
          qn: 'Two slits are zero point three millimetres apart, and the wall is one point eight metres away. Ten stripes take up thirty nine millimetres. Find the wavelength. Then a glass sheet ten micrometres thick, of index one point five, covers one slit. How many stripes does the pattern move?',
          fig: [...Array.from({ length: 11 }, (_, i) => ({ t: 'rect', x: 590 + 31 * i, y: 170, w: 15, h: 150, col: 'rgba(0,0,0,0)', fill: 'rgba(246,120,96,.8)' })), { t: 'brace', x1: 597, y1: 350, x2: 907, y2: 350 }, T(752, 376, '$39\\,\\text{mm}$ for ten gaps', 'ink', 0, { px: 19 }),
            T(752, 430, 'one gap $= \\dfrac{\\lambda D}{a}$', 'lime', 0, { px: 21, step: 0 })],
          steps: [
            { s: '$\\dfrac{\\lambda D}{a} = \\dfrac{39}{10} = 3.9\\,\\text{mm}$', why: 'ten gaps, so divide by ten', n: 'One gap is thirty nine over ten, three point nine millimetres.' },
            { s: '$\\lambda = \\dfrac{(3.9\\times10^{-3})(0.30\\times10^{-3})}{1.8} = 650\\,\\text{nm}$', why: 'everything in metres', n: 'Multiply by a, divide by D. Six hundred and fifty nanometres, red. You measured it with a ruler.' },
            { s: 'Glass: $\\dfrac{(n-1)d}{\\lambda} = \\dfrac{0.5\\times10}{0.650} = 7.7$ stripes', why: 'the glass replaces air, so $n - 1$, not $n$; one $\\lambda$ moves it one stripe', n: 'The glass takes the place of air, so the extra path is n minus one times the thickness: five micrometres. That is seven point seven wavelengths, so seven point seven stripes.' } ] },
        { k: 'q', q: 'Two beams from one laser meet. Alone, their intensities are $9$ and $1$. How many times as bright is the brightest place as the darkest?',
          qn: 'Two beams from one laser meet. Alone, their intensities are nine and one. How many times as bright is the brightest place as the darkest?',
          o: ['$1.25$ times', '$4$ times', '$9$ times', 'infinitely many: the darkest is black'], c: 1, a: '$\\dfrac{(3+1)^2}{(3-1)^2} = \\dfrac{16}{4} = 4$',
          w: ['The arrows are the roots: $3$ and $1$', 'Together $4$, against each other $2$; squared: $16$ and $4$', '$1.25$ adds and subtracts the intensities themselves, $10/8$', '$9$ is just one beam over the other; black needs equal arrows'],
          an: 'Four. The arrows are the square roots, three and one. In step they make four, against each other two. Square those: sixteen to four. One point two five comes from adding intensities instead. And it\'s only black when the arrows are equal.' } ] },

      { t: 'Soap, oil and camera lenses', sub: 'Two surfaces, and a flip', s: [
        { k: 'draw', h: 'Every film makes two waves',
          n: 'A soap film has two surfaces, so you see two reflections. The second one has crossed the film twice: an extra path of two n d. And there is a catch. Going into a larger index, the reflection is turned upside down. At the back, going out into air, it isn\'t. That one flip counts as half a wavelength.',
          items: [
            { t: 'rect', x: 90, y: 255, w: 540, h: 135, col: 'blue', fill: 'rgba(140,200,255,.13)', at: 0 },
            T(108, 225, 'air', 'dim', 0, { al: 'l' }), T(108, 322, 'soap, $n$', 'blue', 0, { al: 'l' }), T(108, 420, 'air', 'dim', 0, { al: 'l' }),
            { t: 'line', x1: 200, y1: 115, x2: 300, y2: 255, col: 'ink', w: 3, at: 0.3 },
            { t: 'line', x1: 300, y1: 255, x2: 400, y2: 115, col: 'gold', w: 3.4, at: 0.5 }, T(412, 130, '1', 'gold', 0.6, { px: 22, al: 'l' }),
            { t: 'line', x1: 300, y1: 255, x2: 365, y2: 390, col: 'blue', w: 3, at: 0.6 }, { t: 'line', x1: 365, y1: 390, x2: 430, y2: 255, col: 'blue', w: 3, at: 0.8 }, { t: 'line', x1: 430, y1: 255, x2: 530, y2: 115, col: 'blue', w: 3.4, at: 1 }, T(542, 130, '2', 'blue', 1, { px: 22, al: 'l' }),
            { t: 'flow', pts: [[200, 115], [300, 255], [400, 115]], speed: 70, n: 4, col: 'gold2', at: 1 }, { t: 'flow', pts: [[300, 255], [365, 390], [430, 255], [530, 115]], speed: 70, n: 5, col: 'blue', at: 1 },
            { t: 'brace', x1: 585, y1: 257, x2: 585, y2: 388, at: 1 }, T(572, 322, '$d$', 'ink', 1, { al: 'r', px: 21 }),
            T(790, 170, 'extra path $2nd$', 'blue', 1, { px: 22 }),
            { t: 'circle', x: 300, y: 255, r: 13, col: 'rose', w: 3, at: 3 }, T(790, 250, 'front: into larger $n$', 'dim', 3), T(790, 280, 'flipped, like $\\lambda/2$', 'rose', 3, { px: 22 }),
            { t: 'circle', x: 365, y: 390, r: 13, col: 'lime', w: 3, at: 4 }, T(790, 350, 'back: into smaller $n$', 'dim', 4), T(790, 380, 'not flipped', 'lime', 4, { px: 22 }),
            T(480, 470, 'one flip:  bright $2nd = (m+\\frac12)\\lambda$,  dark $2nd = m\\lambda$', 'gold2', 5, { px: 24 }),
            T(480, 512, 'two flips, or none: the other way round', 'dim', 5.4, { px: 19 }) ] },
        { k: 'draw', h: 'A soap film draining, in green light',
          n: 'Watch one in green light as it drains. Four hundred nanometres: dark. At three hundred the two reflections agree, and it shines. Two hundred, dark. One hundred, bright. Then it\'s so thin that there\'s no extra path left. But the flip is still there, so every colour cancels. The film goes black, and a moment later it bursts.',
          items: [
            { t: 'line', x1: 100, y1: 125, x2: 100, y2: 440, col: 'blue', w: 4, at: 0 },
            { t: 'line', x1: `101+152*${P}`, y1: 125, x2: `101+152*${P}`, y2: 440, col: 'blue', w: 4, at: 1, dur: .3 },
            ...Array.from({ length: 9 }, (_, i) => ({ t: 'line', x1: 101, y1: 145 + 34 * i, x2: `101+152*${P}`, y2: 145 + 34 * i, col: 'rgba(140,200,255,.25)', w: 8, at: 1, dur: .3 })),
            ...[['0', 'dark'], ['100', 'bright'], ['200', 'dark'], ['300', 'bright'], ['400 nm', 'dark']].flatMap(([s, b], i) => [{ t: 'line', x1: 100 + 76 * i, y1: 448, x2: 100 + 76 * i, y2: 458, col: 'dim', w: 2, at: 0 }, T(100 + 76 * i, 474, s, 'dim', 0, { px: 17 }), T(100 + 76 * i, 498, b, b === 'dark' ? 'rose' : 'lime', [5, 4, 3, 2, 1][i], { px: 17 })]),
            
            T(512, 170, 'front', 'gold', 1, { al: 'r' }), T(512, 265, 'back', 'blue', 1, { al: 'r' }), T(512, 400, 'you see', 'lime', 1, { al: 'r' }),
            { t: 'path', pts: curve(530, 900, 160, x => 170 + 26 * Math.sin((x - 530) * K)), col: 'gold', w: 3, at: 1 },
            ...wave(530, 900, 84, x => `265-26*sin(${r2((x - 530) * K)}-6.2832*${P})`, { col: 'blue', at: 1 }),
            ...wave(530, 900, 84, x => `400-36*(sin(${r2((x - 530) * K)}-6.2832*${P})-sin(${r2((x - 530) * K)}))`, { col: 'lime', w: 4, at: 1 }),
            T(715, 505, 'black: only the flip is left', 'rose', 6, { px: 21 }) ] },
        { k: 'calc', h: 'A lens that does not glare', q: 'Glass ($n = 1.50$) reflects $4.0\\%$ of light. You may coat it with magnesium fluoride, $n = 1.38$. How thick should the coat be for $550\\,\\text{nm}$, and how much is still reflected?',
          qn: 'Glass of index one point five reflects four percent. You coat it, with index one point three eight. How thick should the coat be for five hundred and fifty nanometres, and how much is still reflected?',
          fig: [
            { t: 'rect', x: 600, y: 270, w: 320, h: 60, col: 'violet', fill: 'rgba(190,160,255,.16)' }, { t: 'rect', x: 600, y: 330, w: 320, h: 130, col: 'blue', fill: 'rgba(140,200,255,.13)' },
            T(905, 250, 'air', 'dim', 0, { al: 'r' }), T(905, 300, '$1.38$', 'violet', 0, { al: 'r' }), T(905, 430, 'glass $1.50$', 'blue', 0, { al: 'r' }),
            { t: 'line', x1: 625, y1: 130, x2: 690, y2: 270, col: 'ink', w: 3 }, { t: 'arrow', x1: 690, y1: 270, x2: 752, y2: 136, col: 'gold' }, { t: 'line', x1: 690, y1: 270, x2: 714, y2: 330, col: 'ink', w: 2.4 }, { t: 'line', x1: 714, y1: 330, x2: 738, y2: 270, col: 'blue', w: 2.4 }, { t: 'arrow', x1: 738, y1: 270, x2: 800, y2: 136, col: 'blue' },
            { t: 'circle', x: 690, y: 270, r: 11, col: 'rose', step: 0 }, { t: 'circle', x: 714, y: 330, r: 11, col: 'rose', step: 0 },
            T(740, 117, '$0.160$', 'gold', 0, { step: 2, al: 'r' }), T(790, 117, '$0.042$', 'blue', 0, { step: 2, al: 'l' }) ],
          steps: [
            { s: 'Both reflections flip: dark for $2nd = \\tfrac12\\lambda$', why: 'air to $1.38$, then $1.38$ to $1.50$: each time $n$ goes up', n: 'Count the flips first. The index goes up both times, so both flip, and that cancels. Dark needs half a wavelength of path.' },
            { s: '$d = \\dfrac{\\lambda}{4n} = \\dfrac{550}{4\\times1.38} = 99.6\\,\\text{nm}$', why: 'the thinnest coat that works', n: 'So d is lambda over four n: just under a hundred nanometres.' },
            { s: 'Arrows: $\\dfrac{0.38}{2.38} = 0.160$ and $\\dfrac{0.12}{2.88} = 0.042$', why: 'amplitude reflected: difference of $n$ over sum of $n$', n: 'Do they cancel completely? Each arrow is the difference of the two indices over their sum: zero point one six, and zero point zero four two. Not equal.' },
            { s: 'Left: $(0.160 - 0.042)^2 = 1.4\\%$', why: 'subtract the arrows, then square', n: 'Subtract, then square. One point four percent is left, down from four. Red and blue cancel less well, which is why camera lenses shine purple.' } ] },
        { k: 'q', q: 'An oil film ($n = 1.45$), $300\\,\\text{nm}$ thick, floats on water ($n = 1.33$). Which visible colour does it reflect best, seen from above?',
          qn: 'An oil film of index one point four five, three hundred nanometres thick, floats on water, index one point three three. Which visible wavelength does it reflect best?',
          o: ['$435\\,\\text{nm}$', '$580\\,\\text{nm}$', '$600\\,\\text{nm}$', '$870\\,\\text{nm}$'], c: 1, a: '$\\lambda = \\dfrac{2nd}{3/2} = \\dfrac{870}{1.5} = 580\\,\\text{nm}$',
          w: ['Air to oil flips, oil to water does not: one flip', 'Bright: $2nd = 870\\,\\text{nm} = (m+\\tfrac12)\\lambda$, so $1740$, $580$, $348\\,\\text{nm}$', '$435$ forgets the flip, and is exactly the colour that is missing', '$600$ forgets $n$; $870$ is infrared'],
          an: 'Five hundred and eighty, yellow. Water has the smaller index, so only the top surface flips. Then eight hundred and seventy must be one and a half wavelengths. Four hundred and thirty five forgets the flip, and that\'s the colour that is missing.' },
        { k: 'draw', h: 'Michelson: a ruler made of light',
          n: 'Split one beam in two, send both halves out and back, and join them. Move one mirror by half a wavelength: the path changes by a whole one, and one stripe goes by. So you count stripes, and measure. In 2015 two of these, with arms four kilometres long, felt space itself tremble, by less than a hundredth of a proton. It needs a laser: white light loses its rhythm after about a micrometre.',
          items: [
            { t: 'rect', x: 50, y: 285, w: 110, h: 44, col: 'rose', fill: 'rgba(246,165,138,.18)', at: 0 }, T(105, 307, 'laser', 'rose', 0),
            { t: 'line', x1: 160, y1: 307, x2: 380, y2: 307, col: 'gold', w: 4, at: 0 }, { t: 'line', x1: 345, y1: 342, x2: 415, y2: 272, col: 'ink', w: 4, at: 0 }, T(330, 352, 'half mirror', 'dim', 0, { al: 'r', px: 17 }),
            { t: 'line', x1: 376, y1: 307, x2: 376, y2: 130, col: 'gold', w: 3, at: 0.4 }, { t: 'line', x1: 335, y1: 126, x2: 425, y2: 126, col: 'ink', w: 7, at: 0.4 }, T(438, 126, 'mirror 1', 'dim', 0.4, { al: 'l' }),
            { t: 'line', x1: 380, y1: 307, x2: 640, y2: 307, col: 'blue', w: 3, at: 0.6, until: 1, dur: .8 }, { t: 'line', x1: 644, y1: 262, x2: 644, y2: 352, col: 'ink', w: 7, at: 0.6, until: 1 },
            { t: 'line', x1: 380, y1: 307, x2: '640+14*t/2.4', y2: 307, col: 'blue', w: 3, at: 1, dur: .2 }, { t: 'line', x1: '644+14*t/2.4', y1: 262, x2: '644+14*t/2.4', y2: 352, col: 'ink', w: 7, at: 1, dur: .2 }, T(700, 380, 'mirror 2, moving', 'dim', 1),
            { t: 'line', x1: 376, y1: 311, x2: 376, y2: 440, col: 'lime', w: 4, at: 0.8 },
            { t: 'circle', x: 376, y: 478, r: 36, col: 'dim', w: 2, at: 0.8 }, { t: 'circle', x: 376, y: 478, r: '2+31*cos(3.14159*t/2.4)^2', col: 'gold2', fill: 'gold2', at: 1, dur: .2 },
            T(425, 478, 'count the flashes', 'gold2', 1.4, { al: 'l', px: 19 }),
            T(770, 130, '$\\lambda/2$ of mirror $=$ 1 stripe', 'lime', 1.5, { px: 21 }),
            T(770, 185, '2015: arms of $4\\,\\text{km}$', 'ink', 3, { px: 20 }), T(770, 217, 'change $4\\times10^{-18}\\,\\text{m}$', 'gold', 3.5, { px: 20 }),
            T(770, 455, 'rhythm kept for', 'dim', 4), T(770, 483, 'white light: $1\\,\\mu\\text{m}$', 'rose', 4.4), T(770, 511, 'good laser: $300\\,\\text{m}$', 'lime', 4) ] } ] },

      { t: 'Why nothing is ever quite sharp', sub: 'Many arrows, and the curl', s: [
        { k: 'draw', h: 'One slit is a row of little sources',
          n: 'Now a single slit. Think of the opening as a row of little sources, each sending out one small arrow. Straight ahead all the paths are equal, and the arrows lie in a line: bright. Look a little to the side. Each path is slightly longer than the last, so each arrow is turned a bit more, and the chain curls up. When the two edges differ by one whole wavelength, it closes. The sum is nothing. Dark.',
          items: [
            { t: 'line', x1: 130, y1: 115, x2: 130, y2: 225, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: 130, y1: 395, x2: 130, y2: 515, col: 'ink', w: 6, at: 0 },
            { t: 'brace', x1: 105, y1: 227, x2: 105, y2: 393, at: 0.4 }, T(90, 310, '$b$', 'ink', 0.4, { al: 'r', px: 21 }),
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'circle', x: 130, y: 233 + 14 * i, r: 4, col: 'gold2', fill: 'gold2', at: 1 })),
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'line', x1: 136, y1: 233 + 14 * i, x2: 330, y2: 233 + 14 * i, col: 'rgba(232,189,98,.55)', w: 2, at: 2, until: 4 })),
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'line', x1: 136, y1: 233 + 14 * i, x2: 330, y2: `${233 + 14 * i}-75*${ramp(9)}`, col: 'rgba(232,189,98,.55)', w: 2, at: 4, dur: .2 })),
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'arrow', x1: 440 + 34 * i, y1: 470, x2: 440 + 34 * (i + 1), y2: 470, col: i % 2 ? 'gold2' : 'gold', w: 3.4, hs: 9, at: 2, until: 4 })),
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'arrow', x1: cx(i), y1: cy(i), x2: cx(i + 1), y2: cy(i + 1), col: i % 2 ? 'gold2' : 'gold', w: 3.4, hs: 9, at: 4, dur: .2 })),
            { t: 'arrow', x1: 440, y1: 492, x2: 848, y2: 492, col: 'lime', w: 5, at: 2.5, until: 4 }, T(645, 516, 'the sum', 'lime', 2.5, { until: 4 }),
            { t: 'line', x1: 440, y1: 470, x2: cx(12), y2: cy(12), col: 'lime', w: 5, at: 4, dur: .2 },
            T(640, 130, 'straight ahead: all in a line', 'gold2', 3, { px: 21, until: 4 }), T(640, 130, 'to the side: each one turned a little more', 'gold2', 4, { px: 21 }),
            T(740, 350, 'closed: the sum is $0$', 'rose', 6, { px: 23 }), T(740, 395, 'dark at $b\\sin\\theta = \\lambda$', 'rose', 6.4, { px: 24 }) ] },
        { k: 'draw', h: 'Many slits: same places, sharper lines',
          n: 'Now many narrow slits, a distance a apart. They all agree when neighbours differ by a whole wavelength. Two slits give soft stripes. Eight give thin lines at exactly the same places, because a tiny step to the side is enough to curl eight arrows up. With thousands you can split the two yellows of a sodium lamp.',
          items: [
            { t: 'graph', x: 90, y: 150, w: 780, h: 300, xr: [-1.45, 1.45], yr: [0, 1.1], fns: [{ f: 'cos(3.14159265*x)^2', col: 'blue', w: 2.6, dash: [7, 6] }], xt: [[-1, '−1'], [0, '0'], [1, '1']], at: 1, dur: 2 },
            { t: 'graph', x: 90, y: 150, w: 780, h: 300, xr: [-1.45, 1.45], yr: [0, 1.1], fns: [{ f: '(sin(8*3.14159265*(x+0.00001))/(8*sin(3.14159265*(x+0.00001))))^2', col: 'gold', w: 3.4, fill: 'rgba(232,189,98,.14)' }], at: 3, dur: 2.4 },
            T(440, 492, 'path difference between neighbours, $a\\sin\\theta/\\lambda$', 'dim', 1), T(496, 132, 'brightness', 'dim', 1, { al: 'l' }),
            T(325, 235, '2 slits', 'blue', 2, { px: 21 }), T(614, 235, '8 slits', 'gold', 3, { px: 21 }),
            { t: 'hl', x: 715, y: 455, w: 68, h: 24, at: 1.3 }, T(560, 523, 'bright at $a\\sin\\theta = m\\lambda$', 'lime', 1.3, { px: 21 }) ] },
        { k: 'tip', warn: true, h: 'The same formula, the opposite meaning', wrong: '$b\\sin\\theta = \\lambda$ gives a bright place, like a grating.',
          p: 'Between slits, $a\\sin\\theta = m\\lambda$: neighbours agree, **bright**. Across one slit, $b\\sin\\theta = k\\lambda$: the chain closes, **dark**. Ask first which length you have.', strikeAt: 2, pAt: 2,
          n: 'People slip here. They think one whole wavelength always means bright. Not across a single slit: there the chain closes, and it\'s dark. So ask which length you have.' },
        { k: 'q', q: 'You replace a grating by one with the same spacing but ten times as many slits. The bright lines',
          qn: 'You replace a grating by one with the same spacing, but ten times as many slits. What happens to the bright lines?',
          o: ['move further apart', 'move closer together', 'stay where they are and get thinner', 'stay where they are and get wider'], c: 2, a: 'They stay, and get ten times thinner',
          w: ['$a\\sin\\theta = m\\lambda$ has no $N$ in it: same places', 'More arrows curl up sooner: width $\\propto 1/N$', 'Lines move only if $a$ or $\\lambda$ changes'],
          an: 'They stay, and get thinner. The places depend only on the spacing and the wavelength. More arrows curl up sooner, so the lines are sharper.' },
        { k: 'draw', h: 'Two stars through one telescope',
          n: 'A telescope is an opening too, a round one. So a star never makes a point, always a small disc. The first dark ring sits at one point two two lambda over D. Two stars well apart: fine. At exactly that angle, you can just tell there are two. Closer, and they melt into one. Magnify all you like, you\'ll get a bigger blur.',
          items: [...pair(170, 100, 3), ...pair(480, 44, 4), ...pair(790, 24, 5),
            T(170, 480, 'two stars', 'lime', 3, { px: 21 }), T(480, 480, 'just two', 'gold2', 4, { px: 21 }), T(790, 480, 'two or one?', 'rose', 5, { px: 21 }),
            T(480, 514, '$\\theta = 1.22\\,\\lambda/D$', 'gold2', 4.3, { px: 21 }), T(480, 118, 'the sky as you see it, and its brightness below', 'dim', 3),
            { t: 'circle', x: 480, y: 290, r: 95, col: 'dim', w: 2, at: 0, until: 3 }, ...[[90, .05], [66, .12], [48, .22], [30, .5]].map(([r, a]) => ({ t: 'circle', x: 480, y: 290, r, col: 'rgba(0,0,0,0)', fill: `rgba(255,226,160,${a})`, at: 1, until: 3 })),
            { t: 'circle', x: 480, y: 290, r: 128, col: 'rgba(255,226,160,.3)', w: 9, at: 1.3, until: 3 }, T(640, 260, 'first dark ring', 'rose', 2, { al: 'l', until: 3, px: 20 }), { t: 'arrow', x1: 634, y1: 262, x2: 582, y2: 284, col: 'rose', w: 2.4, at: 2, until: 3 }, T(640, 320, 'at $\\theta = 1.22\\,\\lambda/D$', 'gold2', 2.3, { al: 'l', until: 3, px: 22 }) ] },
        { k: 'calc', h: 'Can a spy satellite read your newspaper?', q: 'A satellite $250\\,\\text{km}$ up has a mirror of $2.4\\,\\text{m}$, like Hubble. Take $550\\,\\text{nm}$. What is the smallest detail it can see? How large would the mirror have to be to make out letters, details of $2.0\\,\\text{mm}$?',
          qn: 'A satellite two hundred and fifty kilometres up has a mirror of two point four metres. What is the smallest detail it can see? And how large must the mirror be for letters, details of two millimetres?',
          fig: [
            { t: 'art', x: 745, y: 150, paths: [{ d: 'M-22 -16 H22 V16 H-22 Z', fill: 'rgba(232,189,98,.35)', col: 'gold' }, { d: 'M-90 -11 H-26 V11 H-90 Z M26 -11 H90 V11 H26 Z', fill: 'rgba(140,200,255,.3)', col: 'blue' }] },
            { t: 'line', x1: 745, y1: 168, x2: 712, y2: 440, col: 'gold2', w: 2, dash: [6, 6] }, { t: 'line', x1: 745, y1: 168, x2: 778, y2: 440, col: 'gold2', w: 2, dash: [6, 6] },
            { t: 'line', x1: 590, y1: 442, x2: 910, y2: 442, col: 'lime', w: 4 }, { t: 'brace', x1: 850, y1: 168, x2: 850, y2: 440 }, T(862, 304, '$250\\,\\text{km}$', 'ink', 0, { al: 'l' }),
            T(777, 235, '$\\theta$', 'gold2', 0, { px: 20, step: 0 }), T(745, 466, '$7\\,\\text{cm}$', 'rose', 0, { px: 21, step: 1 }) ],
          steps: [
            { s: '$\\theta = 1.22\\dfrac{550\\times10^{-9}}{2.4} = 2.8\\times10^{-7}\\,\\text{rad}$', why: 'the limit for a round opening', n: 'The limit is one point two two lambda over D: two point eight times ten to the minus seven radians.' },
            { s: '$2.8\\times10^{-7}\\times250\\,\\text{km} = 7.0\\,\\text{cm}$', why: 'angle in radians times distance', n: 'Times the height: seven centimetres. It sees that you hold a newspaper. It can\'t read it.' },
            { s: '$D = \\dfrac{1.22\\,\\lambda h}{2.0\\,\\text{mm}} = 84\\,\\text{m}$', why: 'same law, solved for $D$', n: 'For two millimetres turn the law round. The mirror must be eighty four metres wide. That one doesn\'t fit in a rocket.' } ] },
        { k: 'tip', more: true, h: 'How to cheat, beautifully', p: 'You cannot make the spot of light smaller than about $200\\,\\text{nm}$. Stefan Hell switched off its edge: a second, ring-shaped laser forces the dye there dark, and only the centre, $30\\,\\text{nm}$ wide, still glows. Nobel Prize 2014.',
          n: 'A light microscope stops at about two hundred nanometres. Stefan Hell found a way round. He didn\'t shrink the spot of light. He used a second laser, shaped like a ring, to switch off the glow at its edge. What still shines is thirty nanometres wide. The law still holds.' } ] },

      { t: 'The arrow points sideways', sub: 'Polarisation, and the puzzle solved', s: [
        { k: 'draw', h: 'A filter keeps the part along its axis',
          n: 'So far our arrows had a phase. They also have a direction. In light the electric field swings sideways, across the way it travels. A filter keeps only the part along its own axis, so the arrow is shortened by cosine theta. The brightness is the square. That\'s Malus. At ninety degrees nothing is left. But notice: what comes out points along the filter.',
          items: [
            { t: 'circle', x: 250, y: 315, r: 170, col: 'rgba(220,230,215,.28)', w: 2, at: 1 }, { t: 'arrow', x1: 250, y1: 315, x2: 250, y2: 150, col: 'gold', w: 5, at: 2 }, T(232, 165, '$E$', 'gold', 2, { al: 'r', px: 24 }),
            { t: 'line', x1: `250-185*sin(${TR})`, y1: `315+185*cos(${TR})`, x2: `250+185*sin(${TR})`, y2: `315-185*cos(${TR})`, col: 'violet', w: 2.6, dash: [9, 7], at: 3, dur: .4 },
            { t: 'line', x1: 250, y1: 150, x2: `250+165*cos(${TR})*sin(${TR})`, y2: `315-165*cos(${TR})^2`, col: 'dim', w: 2, dash: [4, 5], at: 3, dur: .4 },
            { t: 'arrow', x1: 250, y1: 315, x2: `250+165*cos(${TR})*sin(${TR})`, y2: `315-165*cos(${TR})^2`, col: 'lime', w: 6, at: 3, dur: .4 },
            T(315, 508, 'green: the part that gets through', 'lime', 3.3),
            { t: 'graph', x: 560, y: 180, w: 320, h: 240, xr: [0, 92], yr: [0, 1.05], fns: [{ f: 'cos(x*0.01745329)^2', col: 'lime' }], xt: [[45, '45°'], [90, '90°']], yt: [[0.5, '½'], [1, '1']], trace: { x: TH }, at: 3, dur: .4 },
            T(560, 145, 'share that passes', 'dim', 4), T(720, 470, 'angle $\\theta$ between $E$ and the axis', 'dim', 4), T(745, 205, '$I = I_0\\cos^2\\theta$', 'lime', 4, { px: 24, al: 'l' }) ] },
        { k: 'calc', h: 'The three filters', q: 'Ordinary light of intensity $I_0$ meets three filters: upright, at $45^\\circ$, and flat. How much gets out? And which angle $\\alpha$ of the middle filter lets the most through?',
          qn: 'Ordinary light meets three filters: upright, at forty five degrees, and flat. How much gets out? And which angle alpha of the middle one lets the most through?',
          fig: [
            ...[0, 45, 90].map((d, i) => filter(660 + 110 * i, 120, d, 0, { s: .55 })), { t: 'line', x1: 590, y1: 120, x2: 634, y2: 120, col: 'gold2', w: 6 }, { t: 'arrow', x1: 906, y1: 120, x2: 940, y2: 120, col: 'gold2', w: 2 },
            { t: 'arrow', x1: 640, y1: 480, x2: 640, y2: 220, col: 'gold', w: 5, step: 0 }, T(654, 212, 'after the first', 'gold', 0, { al: 'l', step: 0 }),
            { t: 'line', x1: 640, y1: 480, x2: 880, y2: 240, col: 'violet', w: 2, dash: [8, 7], step: 1 }, { t: 'line', x1: 640, y1: 220, x2: 770, y2: 350, col: 'dim', w: 2, dash: [4, 5], step: 1 }, { t: 'arrow', x1: 640, y1: 480, x2: 770, y2: 350, col: 'lime', w: 5, step: 1 }, T(788, 358, 'after the middle', 'lime', 0, { al: 'l', step: 1 }),
            { t: 'line', x1: 770, y1: 350, x2: 770, y2: 480, col: 'dim', w: 2, dash: [4, 5], step: 2 }, { t: 'arrow', x1: 640, y1: 480, x2: 770, y2: 480, col: 'rose', w: 5, step: 2 }, T(788, 480, 'out', 'rose', 0, { al: 'l', step: 2 }) ],
          steps: [
            { s: 'After the first: $\\tfrac12 I_0$', why: 'ordinary light points all ways; on average $\\cos^2$ is $\\tfrac12$', n: 'Ordinary light points in every direction, and the average of cosine squared is a half. So the first filter passes half. The arrow is now upright.' },
            { s: 'After the middle: $\\tfrac12\\cos^2 45^\\circ = \\tfrac14$', why: 'and the arrow now lies at $45^\\circ$', n: 'The middle one halves it again. And it turns the arrow to forty five degrees. That\'s the trick.' },
            { s: 'After the last: $\\tfrac14\\cos^2 45^\\circ = \\tfrac18$', why: 'flat is $45^\\circ$ away, not $90^\\circ$', n: 'So the last filter sees an arrow forty five degrees away, not ninety. Half of a quarter: one eighth gets out. Puzzle solved.' },
            { s: '$\\tfrac12\\cos^2\\alpha\\,\\sin^2\\alpha = \\tfrac18\\sin^2 2\\alpha$, most at $\\alpha = 45^\\circ$', why: '$2\\sin\\alpha\\cos\\alpha = \\sin2\\alpha$', n: 'For any angle alpha you get one eighth of sine squared two alpha. That peaks at forty five.' } ] },
        { k: 'q', q: 'After an upright filter you put nine more, each turned $10^\\circ$ further than the one before, so the last one lies flat. How much of the light from the first filter comes out at the end?',
          qn: 'After an upright filter you put nine more, each turned ten degrees further than the last, so the final one lies flat. How much of the light leaving the first filter comes out?',
          o: ['none: first and last are crossed', 'about $0.2\\%$', 'about $12\\%$', 'about $76\\%$'], c: 3, a: '$(\\cos^2 10^\\circ)^9 = 0.970^9 = 0.76$',
          w: ['Each step is only $10^\\circ$ and costs $3\\%$', 'Nine steps: $0.970^9 = 0.76$, and the light is turned by $90^\\circ$', '$0.2\\%$ halves it nine times, but the half is only for ordinary light', 'Crossed matters only for neighbours'],
          an: 'Seventy six percent. Each filter is only ten degrees from the arrow it meets, which costs three percent. Nine times, and three quarters are left. The half is only for ordinary light, at the first filter.' },
        { k: 'draw', h: 'Why sunglasses kill the glare',
          n: 'Water does some filtering by itself. Light goes in, and shakes the electrons across its path. Those electrons send out the reflection. But a swinging charge sends nothing along its own line. At one angle, the reflected ray would need exactly that line, so this part is missing. What\'s left swings flat. For water it\'s fifty three degrees, and sunglasses with an upright axis block it. Tilt your head, and the glare is back.',
          items: (() => {
            const b = 53.06, O = [430, 320], I = ray(...O, -b, 230), R = ray(...O, b, 230), Rf = ray(...O, 180 - 36.94, 205), m = ray(...O, 180 - 36.94, 105), u = ray(0, 0, b, 1);
            return [{ t: 'rect', x: 70, y: 320, w: 830, h: 195, col: 'rgba(0,0,0,0)', fill: 'rgba(140,200,255,.13)', at: 0 }, { t: 'line', x1: 70, y1: 320, x2: 900, y2: 320, col: 'blue', w: 3, at: 0 }, T(90, 495, 'water, $n = 1.33$', 'blue', 0, { al: 'l' }),
              { t: 'circle', x: I[0], y: I[1], r: 18, col: 'gold2', fill: 'gold2', at: 1 }, { t: 'arrow', x1: I[0], y1: I[1], x2: O[0], y2: O[1], col: 'gold', w: 4, at: 1 }, { t: 'arrow', x1: O[0], y1: O[1], x2: Rf[0], y2: Rf[1], col: 'gold', w: 4, at: 1.2 },
              { t: 'line', x1: r2(m[0] - 48 * u[0]), y1: r2(m[1] - 48 * u[1]), x2: r2(m[0] + 48 * u[0]), y2: r2(m[1] + 48 * u[1]), col: 'rose', w: 2, dash: [4, 4], at: 1.5 },
              { t: 'mover', x: `${m[0]}+${r2(44 * u[0])}*sin(4*t)`, y: `${m[1]}+${r2(44 * u[1])}*sin(4*t)`, r: 9, col: 'rose', at: 1.5 }, T(400, 425, 'electron, swinging', 'rose', 1.5, { al: 'r' }),
              { t: 'line', x1: O[0], y1: O[1], x2: R[0], y2: R[1], col: 'gold', w: 3, dash: [9, 8], at: 2 }, T(R[0] + 12, R[1] - 2, 'nothing along its own line', 'rose', 3, { al: 'l' }),
              { t: 'line', x1: O[0], y1: 120, x2: O[0], y2: 510, col: 'dim', w: 1.6, dash: [5, 6], at: 4 }, { t: 'angle', x: O[0], y: O[1], r: 62, a0: PI / 2, a1: PI / 2 + rad(b), col: 'violet', at: 4 }, T(385, 235, '$53^\\circ$', 'violet', 6, { px: 21 }),
              ...[0, 1, 2].map(i => { const p = ray(...O, b, 70 + 50 * i); return { t: 'circle', x: p[0], y: p[1], r: 6, col: 'lime', fill: 'lime', at: 5 }; }), T(648, 268, 'left: swings flat', 'lime', 5, { al: 'l' }), T(648, 292, '(in and out of the board)', 'dim', 5, { al: 'l', px: 17 }),
              T(735, 430, '$\\tan\\theta_B = n_2/n_1$', 'violet', 6, { px: 23 }), T(735, 472, '$\\theta_B = 53^\\circ$ from the upright', 'violet', 6.3)];
          })() } ] },

      { t: 'A lamp and a laser', sub: 'Arrows that agree', s: [
        { k: 'draw', h: 'Sixteen atoms, sixteen arrows',
          n: 'Last, a lamp. Each atom shines when it likes, so the arrows point anywhere, and keep changing. Sixteen of them make a tangle, and its brightness is about sixteen on average. Now make them agree. Sixteen arrows in a line, squared: two hundred and fifty six. That is a laser. The same arrows, in step, all in one narrow beam.',
          items: [
            T(230, 125, 'lamp', 'rose', 0, { px: 25 }), { t: 'circle', x: 230, y: 315, r: 4, fill: 'ink', col: 'ink', at: 1 }, { t: 'circle', x: 230, y: 315, r: 96, col: 'dim', w: 1.8, dash: [5, 6], at: 2 },
            ...A0.map((_, i) => ({ t: 'arrow', x1: i ? `230+${walk(i, 'cos')}` : 230, y1: i ? `315-${walk(i, 'sin')}` : 315, x2: `230+${walk(i + 1, 'cos')}`, y2: `315-${walk(i + 1, 'sin')}`, col: i % 2 ? 'rgba(246,165,138,.9)' : 'rgba(246,165,138,.6)', w: 2.8, hs: 8, at: 1, dur: .3 })),
            { t: 'arrow', x1: 230, y1: 315, x2: `230+${walk(16, 'cos')}`, y2: `315-${walk(16, 'sin')}`, col: 'lime', w: 4.5, at: 1, dur: .3 }, T(230, 485, 'on average $N = 16$', 'rose', 2, { px: 22 }),
            T(700, 125, 'laser', 'gold', 3, { px: 25 }), ...A0.map((_, i) => ({ t: 'arrow', x1: 508 + 24 * i, y1: 315, x2: 508 + 24 * (i + 1), y2: 315, col: i % 2 ? 'gold2' : 'gold', w: 3.4, hs: 9, at: 3.2 + i * .03, dur: .4 })),
            { t: 'arrow', x1: 508, y1: 345, x2: 892, y2: 345, col: 'lime', w: 5, at: 4 }, T(700, 375, '16 arrows long', 'lime', 4), T(700, 485, '$N^2 = 256$', 'gold', 4, { px: 25 }) ] },
        { k: 'draw', h: 'How atoms are made to agree',
          n: 'How do you get atoms to agree? A light wave passes an atom that is full of energy, and the atom adds its own, exactly in step. So the wave grows. You need a pump to fill more atoms than are empty, and two mirrors, so the wave keeps coming back. One of them leaks one percent: your beam.',
          items: [
            { t: 'rect', x: 180, y: 235, w: 520, h: 150, col: 'dim', fill: 'rgba(246,165,138,.07)', at: 0 },
            ...Array.from({ length: 24 }, (_, i) => ({ t: 'circle', x: 205 + (i % 12) * 43, y: i < 12 ? 255 : 365, r: 7, col: 'rose', fill: i % 5 === 3 ? 'rgba(0,0,0,0)' : 'rose', at: .3 })), T(440, 415, 'atoms: full of energy, or empty', 'rose', .5),
            ...wave(150, 730, 130, x => `310-(7+${r2(30 * ((x - 150) / 580) ** 1.5)})*(1-exp(-0.7*t))*sin(${r2((x - 150) * .11)}-5*t)`, { col: 'gold', w: 3.6, at: 1 }),
            { t: 'line', x1: 140, y1: 215, x2: 140, y2: 405, col: 'ink', w: 10, at: 3.4 }, { t: 'line', x1: 740, y1: 215, x2: 740, y2: 405, col: 'ink', w: 6, at: 3.4 }, T(140, 432, 'mirror', 'ink', 3.4), T(740, 432, 'mirror, $99\\%$', 'ink', 3.4),
            ...[250, 360, 470, 580].map(x => ({ t: 'arrow', x1: x, y1: 150, x2: x, y2: 225, col: 'violet', w: 4, at: 3 })), T(415, 130, 'pump', 'violet', 3, { px: 22 }),
            ...wave(752, 900, 34, x => `310-9*sin(${r2((x - 150) * .11)}-5*t)`, { col: 'gold2', w: 4, at: 4 }), T(830, 355, 'the beam', 'gold2', 4, { px: 21 }),
            T(440, 480, 'gain on a round trip $>$ loss', 'lime', 4, { px: 23 }) ] },
        { k: 'q', q: 'Two identical lamps light a wall. You never see stripes, because',
          qn: 'Two identical lamps light a wall. Why do you never see stripes?',
          o: ['lamps are too bright for stripes', 'their phases jump about at random, billions of times a second', 'light from a lamp is not a wave', 'the two arrows always cancel'], c: 1, a: 'The stripes are there for an instant, then somewhere else',
          w: ['Each jump moves the stripes; your eye sees the average', 'The average of $\\cos\\delta$ is $0$, so $I = I_1 + I_2$: brightnesses simply add', 'Young used one source split in two, so both halves jump together'],
          an: 'Their phases jump at random. There are stripes at every instant, but a billionth of a second later they\'re somewhere else, and you see the average. Young\'s trick was one source, split in two.' } ] },

      { t: 'Put it to work', sub: 'A grating and a yellow lamp', s: [
        { k: 'xq', ctx: 'Yellow light from a sodium lamp, $\\lambda = 589\\,\\text{nm}$, falls straight on a grating with $500$ lines per millimetre.',
          ctxn: 'Yellow sodium light, five hundred and eighty nine nanometres, falls straight on a grating with five hundred lines per millimetre.',
          parts: [
            { q: 'Find the angle of the first bright line.', qn: 'Find the angle of the first bright line.', m: 2,
              a: ['M1 $a = \\dfrac{1\\,\\text{mm}}{500} = 2.00\\,\\mu\\text{m}$, and $a\\sin\\theta = \\lambda$', 'A1 $\\sin\\theta = \\dfrac{0.589}{2.00} = 0.2945$, so $\\theta = 17.1^\\circ$'],
              an: 'The spacing is two micrometres. Sine theta is zero point five eight nine over two, so the angle is seventeen point one degrees.' },
            { q: 'How many bright lines can this spacing give in all?', qn: 'How many bright lines can this spacing give in all?', m: 2,
              a: ['M1 $\\sin\\theta \\le 1$, so $m \\le \\dfrac{a}{\\lambda} = 3.4$', 'A1 $m = 0, \\pm1, \\pm2, \\pm3$: seven lines'],
              w: 'Three is the usual wrong answer: it forgets the other side and the middle.',
              an: 'Sine can\'t pass one, so m is at most three point four. Three on each side and one in the middle: seven. Don\'t stop at three.' },
            { q: 'The light is really two colours, $589.0$ and $589.6\\,\\text{nm}$. How many slits must be lit to separate them in the first order?', qn: 'The light is really two colours, zero point six nanometres apart. How many slits must be lit to separate them in the first order?', m: 2,
              a: ['M1 $\\dfrac{\\lambda}{\\Delta\\lambda} = mN$', 'A1 $N = \\dfrac{589}{0.6} \\approx 980$ slits, about $2\\,\\text{mm}$ of the grating'],
              an: 'Lambda over delta lambda equals m times N. That gives about nine hundred and eighty slits, only two millimetres of grating.' },
            { q: 'Each slit is $1.00\\,\\mu\\text{m}$ wide. Explain why the second order is missing.', qn: 'Each slit is one micrometre wide. Explain why the second order is missing.', m: 2,
              a: ['M1 Second order: $a\\sin\\theta = 2\\lambda$ with $a = 2b$, so $b\\sin\\theta = \\lambda$', 'A1 There each single slit is dark, so there is nothing to add up'],
              an: 'There, a sine theta is two lambda. The slit is half of a, so b sine theta is exactly lambda, and every slit by itself is dark. The slits agree, on nothing.' } ] },
        { k: 'sum', p: ['Add the arrows, then square: $I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\delta$', 'Films: count the flips, then compare $2nd$ with $\\lambda$', 'Between slits $a\\sin\\theta = m\\lambda$ is bright; across one slit $b\\sin\\theta = \\lambda$ is dark', 'Sharpest angle $1.22\\,\\lambda/D$', 'A filter keeps $\\cos^2\\theta$, and turns the light', 'A laser is $N$ arrows in step: $N^2$'], at: [0, 1, 2, 3, 4, 5],
          n: 'Add the arrows first, then square. For films, count the flips. Between slits a whole wavelength is bright, across one slit it\'s dark. Every opening blurs, by one point two two lambda over D. A filter keeps the part along its axis, and turns the light, so a third one can let more through. And when all the arrows agree, you have a laser.' } ] },
    ],
  });
})();
