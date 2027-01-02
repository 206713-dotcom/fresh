// BPhO Round 0, 2.2 — Ratios and scaling. Video lesson script (format: beyond/FORMAT.md §7).
// Colours: length blue, area gold, volume and weight rose, the answer lime.
(function () {
  const R = String.raw, PI = Math.PI, NONE = 'rgba(0,0,0,0)';
  const range = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  // a flea, side on, about 110 wide and 90 tall at s = 1, feet at y = 0
  const flea = [{ d: 'M-44 -34C-46 -66 -8 -84 26 -66C42 -60 52 -50 50 -38C46 -24 20 -20 -6 -20C-26 -20 -42 -22 -44 -34Z', col: 'gold', fill: 'rgba(230,200,110,.25)', w: 3 },
    { d: 'M-22 -22L-50 -40L-36 -4L-58 0M4 -20L-8 -6L-20 0M24 -22L34 -8L26 0M-26 -66C-20 -50 -20 -36 -26 -22M-6 -74C0 -56 0 -40 -6 -21M14 -71C20 -56 20 -38 14 -21M50 -42L62 -50', col: 'gold', w: 2.6 }, { d: 'M38 -48v.5', col: 'ink', w: 6 }];
  // one small cube drawn in perspective: front face with its lower left corner at (x, y)
  const cube = (x, y, a, c, at, dur) => { const k = a * .42, h = a * .3; return [
    { t: 'path', pts: [[x, y], [x + a, y], [x + a, y - a], [x, y - a]], close: true, col: c, fill: '#21505f', w: 2, at, dur },
    { t: 'path', pts: [[x, y - a], [x + k, y - a - h], [x + a + k, y - a - h], [x + a, y - a]], close: true, col: c, fill: '#2f6a7c', w: 2, at, dur },
    { t: 'path', pts: [[x + a, y], [x + a + k, y - h], [x + a + k, y - a - h], [x + a, y - a]], close: true, col: c, fill: '#183d49', w: 2, at, dur }]; };
  const eight = (x, y, a, c, at0, step) => [[1, 0, 0], [1, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [0, 0, 1], [0, 1, 1]].flatMap(([d, i, j], n) => cube(x + i * a + d * a * .42, y - j * a - d * a * .3, a, c, at0 == null ? undefined : at0 + n * step, .5));
  const U = '(t-7*floor(t/7))', stop = T => `((${U}+${T}-abs(${U}-${T}))/2)`;
  const car = (x, y, c) => ({ t: 'art', x, y, s: .8, paths: [{ d: 'M-44 0V-16L-26 -20L-14 -34H16L30 -20L44 -16V0Z', col: c, fill: 'rgba(230,200,110,.16)', w: 3 }, { d: 'M-24 -6a8 8 0 1 0 .1 0M24 -6a8 8 0 1 0 .1 0', col: 'ink', w: 3 }] });
  const S = '(1.5-0.5*cos(0.8*t))';   // how far the wire is stretched, 1 to 2
  const F = '(1.5-0.5*cos(0.7*t))';   // the scale factor, 1 to 2

  BVL.add('b0-2-2', {
    title: 'Ratios and scaling',
    intro: 'Follow the factors and the numbers look after themselves. Why giant insects cannot exist, what stretching a wire really does, which resistor gets hotter, and how to read a power from a graph, with no calculator.',
    chapters: [
      { t: 'The giant flea', sub: 'A famous claim that is wrong', s: [
        { k: 'draw', h: 'How high would it jump?',
          n: "This is a flea. It's two millimetres long, and it jumps about twenty centimetres. That's a hundred times its own length. Now grow it a thousand times, until it's as long as a person is tall. Surely it clears a two hundred metre tower. Does it? Decide now, before I go on.",
          items: [
            { t: 'line', x1: 60, y1: 470, x2: 900, y2: 470, col: 'dim', w: 3, at: 0 },
            { t: 'art', x: 200, y: '470-180*abs(sin(1.5*t))', s: .42, paths: flea, at: 0 },
            { t: 'line', x1: 110, y1: 470, x2: 110, y2: 290, col: 'blue', at: 1 }, { t: 'line', x1: 102, y1: 290, x2: 118, y2: 290, col: 'blue', at: 1 }, { t: 'text', x: 98, y: 380, s: '20 cm', al: 'r', col: 'blue', at: 1 },
            { t: 'text', x: 200, y: 500, s: '2 mm long', al: 'c', px: 19, at: 1 },
            { t: 'art', x: 480, y: 468, s: 1.5, paths: flea, at: 3 }, { t: 'text', x: 480, y: 500, s: '2 m long', al: 'c', px: 19, at: 3 },
            { t: 'rect', x: 740, y: 130, w: 90, h: 340, col: 'dim', at: 4 }, ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 'line', x1: 758, y1: 165 + 42 * i, x2: 812, y2: 165 + 42 * i, col: 'dim', w: 4, dash: [9, 13], at: 4 })),
            { t: 'text', x: 785, y: 500, s: '200 m', al: 'c', px: 19, at: 4 },
            { t: 'path', pts: range(0, 1, 30, u => [560 + 340 * u, 400 - 1160 * u * (1 - u)]), col: 'rose', w: 2.4, dash: [7, 7], at: 4 }, { t: 'text', x: 640, y: 130, s: '?', col: 'rose', px: 34, al: 'c', at: 5 } ] },
        { k: 'draw', h: 'Follow the factors',
          n: "Here's the thing. The height of a jump is the energy divided by the weight. The energy is stored in muscle and springy tissue, so it goes as the volume. A thousand times longer is a thousand million times the volume, and so a thousand million times the energy. Lovely. But the weight goes as the volume too. Cancel them, and the giant flea jumps twenty centimetres. It's two metres long, and it can barely hop over a shoe box.",
          items: [
            { t: 'tex', x: 230, y: 190, s: R`h = \frac{E}{mg}`, px: 34, at: 1 },
            { t: 'text', x: 370, y: 160, s: R`energy $\times\,1000^3$`, col: 'gold', px: 22, at: 3 }, { t: 'text', x: 625, y: 160, s: '$10^9$', al: 'c', col: 'gold', px: 22, at: 3.5 }, { t: 'text', x: 370, y: 222, s: R`weight $\times\,1000^3$`, col: 'rose', px: 22, at: 5 }, { t: 'text', x: 625, y: 222, s: '$10^9$', al: 'c', col: 'rose', px: 22, at: 5.5 },
            { t: 'strike', x1: 596, y1: 174, x2: 654, y2: 146, at: 7 }, { t: 'strike', x1: 596, y1: 236, x2: 654, y2: 208, at: 7 },
            { t: 'text', x: 740, y: 192, s: R`$h \times 1$`, col: 'lime', px: 26, at: 7 },
            { t: 'line', x1: 60, y1: 480, x2: 900, y2: 480, col: 'dim', w: 3, at: 7 },
            { t: 'art', x: 480, y: '480-20*abs(sin(1.5*t))', s: 2, paths: flea, at: 7 },
            { t: 'line', x1: 290, y1: 480, x2: 290, y2: 460, col: 'blue', w: 4, at: 7 }, { t: 'text', x: 276, y: 452, s: '20 cm', col: 'blue', al: 'r', at: 7 },
            { t: 'rect', x: 720, y: 465, w: 36, h: 14, col: 'dim', fill: 'rgba(160,180,165,.3)', at: 7.5 }, { t: 'text', x: 738, y: 444, s: 'shoe box', col: 'dim', al: 'c', px: 18, at: 7.5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn any formula into a set of factors', 'Use squares and cubes for areas, volumes and strength', 'Handle a stretched wire', 'Say what is held fixed before you write a proportion', 'Chain percentages and read a power from a graph'],
          n: "We never found the energy, or the mass, or anything else. We followed the factors. With no calculator, that is often the fastest way through." },
      ] },

      { t: 'Factors, not numbers', sub: 'One formula, cross out, put in', s: [
        { k: 'draw', h: 'Three ways to respond',
          n: "Say one quantity grows, and another depends on it. How does it respond? If it's directly proportional, double gives double. If it goes as the square, double gives four, and triple gives nine. And if it's inverse, double gives a half. All three curves pass through the point one, one, because if nothing changes, nothing changes. After that, the power decides everything.",
          items: [
            { t: 'graph', x: 120, y: 125, w: 520, h: 345, xr: [0, 3.1], yr: [0, 9.5], xt: [[1, '×1'], [2, '×2'], [3, '×3']], yt: [[1, '×1'], [2, ''], [4, '×4'], [9, '×9']], fns: [{ f: 'x', col: 'blue', b: 3 }], at: 2 },
            { t: 'graph', x: 120, y: 125, w: 520, h: 345, xr: [0, 3.1], yr: [0, 9.5], acol: NONE, fns: [{ f: 'x^2', col: 'gold', b: 3 }], at: 3 },
            { t: 'graph', x: 120, y: 125, w: 520, h: 345, xr: [0, 3.1], yr: [0, 9.5], acol: NONE, fns: [{ f: '1/x', col: 'rose', a: 0.11, b: 3 }], at: 4 },
            { t: 'mover', x: '120+167.74*(2-cos(0.8*t))', y: '470-36.316*(2-cos(0.8*t))', r: 7, trail: 0, col: 'blue', at: 5 },
            { t: 'mover', x: '120+167.74*(2-cos(0.8*t))', y: '470-36.316*(2-cos(0.8*t))^2', r: 7, trail: 0, col: 'gold', at: 5 },
            { t: 'mover', x: '120+167.74*(2-cos(0.8*t))', y: '470-36.316/(2-cos(0.8*t))', r: 7, trail: 0, col: 'rose', at: 5 },
            { t: 'text', x: 140, y: 112, s: 'what happens to $y$', px: 18, at: 0 }, { t: 'text', x: 640, y: 505, s: 'what you do to $x$', px: 18, al: 'r', at: 0 },
            { t: 'text', x: 690, y: 190, s: '$y \\propto x^2$', col: 'gold', px: 24, at: 3 }, { t: 'text', x: 690, y: 226, s: 'kinetic energy, speed', col: 'dim', px: 18, at: 3 },
            { t: 'text', x: 690, y: 290, s: '$y \\propto x$', col: 'blue', px: 24, at: 2 }, { t: 'text', x: 690, y: 326, s: 'extension, load', col: 'dim', px: 18, at: 2 },
            { t: 'text', x: 690, y: 390, s: R`$y \propto \dfrac1x$`, col: 'rose', px: 24, at: 4 }, { t: 'text', x: 690, y: 444, s: 'photon energy', col: 'dim', px: 18, at: 4 } ] },
        { k: 'pts', h: 'The method',
          p: ['Write the one formula that links the two quantities', R`Cross out everything that stays the same, with $\tfrac12$ and $\pi$`, 'Put the factors into what is left', 'Before all that: should the answer go up, or down?'],
          n: "So the method is always the same. Write one formula. Cross out whatever stays the same, including the halves and the pis. Put the factors into what's left. And before any of it, ask whether the answer should go up or down. With four options on the page, that usually kills two." },
        { k: 'calc', h: 'Braking', q: R`A car with its wheels locked slides $8\,\text{m}$ from a speed of $20\,\text{km h}^{-1}$. How far does it slide from $50\,\text{km h}^{-1}$ on the same road?`,
          qn: 'A car with its wheels locked slides eight metres from twenty kilometres per hour. How far does it slide from fifty, on the same road?',
          fig: [
            { t: 'line', x1: 575, y1: 231, x2: 935, y2: 231, col: 'dim', w: 3 }, { t: 'line', x1: 575, y1: 371, x2: 935, y2: 371, col: 'dim', w: 3 },
            car(`612+48*${stop(2)}-12*${stop(2)}^2`, 222, 'blue'), car(`612+120*${stop(5)}-12*${stop(5)}^2`, 362, 'gold'),
            { t: 'text', x: 590, y: 165, s: R`from $20\,\text{km h}^{-1}$`, col: 'blue', px: 19 }, { t: 'text', x: 590, y: 305, s: R`from $50\,\text{km h}^{-1}$`, col: 'gold', px: 19 },
            { t: 'brace', x1: 612, y1: 254, x2: 660, y2: 254 }, { t: 'text', x: 672, y: 256, s: '8 m', px: 18 }, { t: 'brace', x1: 612, y1: 396, x2: 912, y2: 396, step: 2 }, { t: 'text', x: 762, y: 420, s: '50 m', al: 'c', col: 'lime', step: 2 } ],
          steps: [
            { s: R`$Fd = \tfrac12mv^2$`, why: 'friction takes away all the kinetic energy', n: 'Friction takes away all the kinetic energy. So force times distance is a half m v squared.' },
            { s: R`$d \propto v^2$`, why: R`$F$, $m$ and $\tfrac12$ are the same both times`, n: 'The force, the mass and the half are the same both times. Cross them out. Distance goes as speed squared.' },
            { s: R`$\left(\tfrac{50}{20}\right)^2 = 2.5^2 = 6.25$, so $d = 50\,\text{m}$`, why: 'no need to change the units of speed', n: "The speed factor is two and a half. Squared, that's six and a quarter, and eight of those make fifty metres. We never changed the kilometres per hour, because a ratio doesn't care." } ] },
        { k: 'q', q: R`A pendulum clock is taken to a world where $g$ is a quarter of its value on Earth. The time for each swing is multiplied by`, qn: 'A pendulum clock is taken to a world where gravity is a quarter as strong. Each swing now takes how long, compared with before?',
          o: [R`$\tfrac14$`, R`$\tfrac12$`, '$4$', '$2$'], c: 3, a: R`$\times\,2$`,
          fig: [[670, 2.6, 'blue', 'Earth'], [830, 1.3, 'gold', R`$g/4$`]].flatMap(([x, w, c, s]) => [
            { t: 'line', x1: x - 45, y1: 140, x2: x + 45, y2: 140, col: 'ink', w: 4 }, { t: 'line', x1: x, y1: 141, x2: `${x}+200*sin(0.3*cos(${w}*t))`, y2: `141+200*cos(0.3*cos(${w}*t))`, col: 'dim' },
            { t: 'mover', x: `${x}+200*sin(0.3*cos(${w}*t))`, y: `141+200*cos(0.3*cos(${w}*t))`, r: 15, trail: 0, col: c }, { t: 'text', x, y: 400, s, al: 'c', col: c }]),
          w: [R`$T = 2\pi\sqrt{L/g}$, so $T \propto \dfrac{1}{\sqrt g}$`, R`$g \times \tfrac14$ gives $T \times \sqrt4 = 2$`, 'Weaker gravity pulls the bob back more slowly: A and B die at once', 'C forgets the square root'],
          an: "Twice as long. The period goes as one over the root of g. A quarter, under a root, upside down, is two. Weaker gravity means a lazier swing, so A and B were never in the running. C forgets the root." },
      ] },

      { t: 'Squares and cubes', sub: 'Area cannot keep up with volume', s: [
        { k: 'draw', h: 'Double the size, eight times the stuff',
          n: "Take a cube. Now make it twice as long, twice as wide and twice as tall. Count the little cubes you need: eight. So the volume, and the weight, have gone up by two cubed. But look at one face. Only four squares. Area has gone up by two squared. Any shape does the same, even a potato.",
          items: [
            ...cube(130, 400, 90, 'blue', 0),
            { t: 'text', x: 195, y: 440, s: 'length 1', al: 'c', at: 0 },
            ...eight(400, 400, 90, 'blue', 1, .11), { t: 'text', x: 490, y: 440, s: 'length 2', al: 'c', at: 1 },
            { t: 'hl', x: 396, y: 216, w: 188, h: 188, at: 4 },
            { t: 'text', x: 720, y: 190, s: R`length $\times\,f$`, col: 'blue', px: 24, at: 1 },
            { t: 'text', x: 720, y: 330, s: R`volume $\times\,f^3$`, col: 'rose', px: 24, at: 3 },
            { t: 'text', x: 720, y: 260, s: R`area $\times\,f^2$`, col: 'gold', px: 24, at: 6 } ] },
        { k: 'draw', h: 'Strength against weight',
          n: "Now watch them race. I'm growing an animal smoothly from one times its size to two times, and back. Blue is its length. Gold is the area of its bones, and that sets how strong they are. Pink is its weight. Weight always wins. So the stress in the bones, weight over area, grows in step with the length. Small things are strong for their weight, and big things are always in danger from their own.",
          items: [
            { t: 'line', x1: 110, y1: 470, x2: 640, y2: 470, col: 'dim', w: 3, at: 1 },
            ...[[190, 1, 'blue'], [370, 2, 'gold'], [550, 3, 'rose']].flatMap(([x, n, col]) => range(-32, 32, 16, d => ({ t: 'line', x1: x + d, y1: 466, x2: x + d, y2: `466-41*${F}^${n}`, col, w: 6, at: 2, dur: .2 }))),
            { t: 'text', x: 190, y: 502, s: 'length $f$', al: 'c', col: 'blue', at: 2 }, { t: 'text', x: 370, y: 502, s: 'strength $f^2$', al: 'c', col: 'gold', at: 3 }, { t: 'text', x: 550, y: 502, s: 'weight $f^3$', al: 'c', col: 'rose', at: 4 },
            { t: 'tex', x: 800, y: 230, s: R`\frac{\text{weight}}{\text{area}} \propto \frac{f^3}{f^2}`, px: 26, at: 6 }, { t: 'tex', x: 800, y: 330, s: R`\text{stress} \propto f`, px: 28, col: 'lime', at: 6 } ] },
        { k: 'calc', h: 'The ant at the door', q: R`An ant can lift $20$ times its own weight. In a film it is made $100$ times longer, with the same shape and the same kind of muscle. How many times its own weight can it lift now?`,
          qn: 'An ant can lift twenty times its own weight. In a film it is made a hundred times longer, the same shape, with the same kind of muscle. How many times its own weight can it lift now?',
          fig: [
            { t: 'line', x1: 590, y1: 430, x2: 920, y2: 430, col: 'dim', w: 3 },
            { t: 'art', x: 750, y: 430, s: 1.3, paths: [{ d: 'M-76 -42a28 19 0 1 0 .1 0M-16 -40a17 12 0 1 0 .1 0M26 -46a15 14 0 1 0 .1 0', col: 'gold', fill: 'rgba(230,200,110,.22)', w: 3 }, { d: 'M-28 -22L-46 -34L-62 0M-16 -17L-20 0M-6 -20L12 -30L22 0M30 -46L44 -66M22 -46L22 -70M34 -42v.5', col: 'gold', w: 3 }] },
            { t: 'rect', x: 690, y: 240, w: 170, h: 85, col: 'rose', fill: 'rgba(230,130,140,.18)' }, { t: 'text', x: 775, y: 284, s: '20 ants', al: 'c', col: 'rose' } ],
          steps: [
            { s: R`Strength $\propto$ area: $\times\,100^2 = 10^4$`, why: 'force depends on the cross-section of muscle', n: 'The force a muscle can give depends on its cross-section. So strength goes up by a hundred squared, ten thousand.' },
            { s: R`Weight $\propto$ volume: $\times\,100^3 = 10^6$`, why: 'same stuff, more of it', n: 'Weight goes as volume: a hundred cubed, a million.' },
            { s: R`Load per weight: $20\times\dfrac{10^4}{10^6} = 0.2$`, why: 'it needs at least 1 just to stand', n: "Divide. Twenty, times ten to the four, over ten to the six, is nought point two. It can lift a fifth of its own weight. So the monster in the film is lying down, looking embarrassed." } ] },
        { k: 'q', q: 'A sugar cube is cut into eight equal small cubes. The total surface area of the sugar is multiplied by', qn: 'A sugar cube is cut into eight equal small cubes. By what factor does the total surface area of the sugar change?',
          o: ['$2$', '$4$', '$8$', '$1$'], c: 0, a: R`$\times\,2$`, fig: eight(650, 390, 90, 'ink'),
          w: [R`Each small cube has half the side, so $\tfrac14$ of the area`, R`There are eight of them: $8\times\tfrac14 = 2$`, 'D is the volume, which does not change. C counts cubes and forgets they are smaller', 'That is why crushed sugar dissolves faster'],
          an: "Two. Each little cube has half the side, so a quarter of the area. Eight quarters make two. One is the answer for the volume, which doesn't change. And twice the surface is why crushed sugar dissolves faster." },
      ] },

      { t: 'The stretched wire', sub: 'Longer also means thinner', s: [
        { k: 'draw', h: 'Where does the metal come from?',
          n: "Here's a favourite trap. You pull a wire until it's twice as long. What happens to its resistance? The quick answer is that it doubles. But watch the wire. The metal has to come from somewhere, so as it gets longer it gets thinner. The volume stays the same. Twice the length means half the area. Both of those push the resistance up, so it's two times two. Four.",
          items: [
            { t: 'path', pts: [[130, 180], [370, 180], [370, 240], [130, 240]], close: true, col: 'dim', fill: 'rgba(230,200,110,.1)', w: 2, at: 1 }, { t: 'text', x: 388, y: 210, s: 'before: $L$, $A$', col: 'dim', at: 1 },
            { t: 'line', x1: 130, y1: 350, x2: `130+240*${S}`, y2: 350, col: 'gold', w: 1, at: 1, until: 4 },
            { t: 'line', x1: 130, y1: `350-30/${S}`, x2: `130+240*${S}`, y2: `350-30/${S}`, col: 'gold', w: 3, at: 1, dur: .3 }, { t: 'line', x1: 130, y1: `350+30/${S}`, x2: `130+240*${S}`, y2: `350+30/${S}`, col: 'gold', w: 3, at: 1, dur: .3 },
            { t: 'line', x1: 130, y1: `350-30/${S}`, x2: 130, y2: `350+30/${S}`, col: 'gold', w: 3, at: 1, dur: .3 }, { t: 'line', x1: `130+240*${S}`, y1: `350-30/${S}`, x2: `130+240*${S}`, y2: `350+30/${S}`, col: 'gold', w: 3, at: 1, dur: .3 },
            { t: 'arrow', x1: `140+240*${S}`, y1: 350, x2: `200+240*${S}`, y2: 350, col: 'rose', at: 1 },
            { t: 'text', x: 720, y: 300, s: R`$L \times 2$`, col: 'blue', px: 24, at: 7 }, { t: 'text', x: 720, y: 350, s: R`$A \times \tfrac12$`, col: 'gold', px: 24, at: 7 }, { t: 'text', x: 720, y: 405, s: R`$R \times 4$`, col: 'lime', px: 26, at: 8 },
            { t: 'text', x: 130, y: 455, s: 'the same volume of metal all the time', col: 'dim', at: 6 } ] },
        { k: 'eq', h: 'In one line',
          lines: [R`R = \frac{\rho L}{A},\qquad A = \frac{V}{L}`, R`R = \frac{\rho L^2}{V}`, R`R \propto L^2`], box: 2,
          note: R`Stretch by $1\%$ and the resistance rises by about $2\%$. A strain gauge works like this.`,
          n: "Here it is in symbols. The area is the volume over the length. Put that in, and the length appears twice: R equals rho L squared over V. So at fixed volume, resistance goes as length squared. Stretch a wire by one percent, and its resistance goes up by two. Engineers glue thin wires to bridges and measure exactly that." },
        { k: 'q', q: 'A wire is drawn out, with no metal lost, until its diameter is half what it was. Its resistance is multiplied by', qn: 'A wire is drawn out, with no metal lost, until its diameter is half what it was. By what factor does its resistance grow?',
          o: ['$4$', '$8$', '$16$', '$2$'], c: 2, a: R`$\times\,16$`,
          fig: [{ t: 'rect', x: 590, y: 190, w: 80, h: 60, col: 'gold', fill: 'rgba(230,200,110,.16)' }, { t: 'text', x: 690, y: 220, s: '$d$', col: 'dim' }, { t: 'rect', x: 590, y: 330, w: 320, h: 30, col: 'gold', fill: 'rgba(230,200,110,.16)' }, { t: 'text', x: 750, y: 390, s: R`$\tfrac12d$`, col: 'dim', al: 'c' }],
          w: [R`Diameter $\times\tfrac12$: area $\times\tfrac14$`, R`Same volume, so length $\times\,4$`, R`$R = \rho L/A$: $4 \div \tfrac14 = 16$`, 'A forgets that the wire got longer; B halves the area instead of quartering it'],
          an: "Sixteen. Half the diameter is a quarter of the area. The volume is fixed, so the length must be four times as big. Four on top, a quarter underneath: sixteen. If you said four, you remembered the thinning and forgot the stretching." },
      ] },

      { t: 'What is held fixed?', sub: 'The question that saves you', s: [
        { k: 'draw', h: 'Which one gets hotter?',
          n: "Is the power in a resistor proportional to R, or to one over R? You know both formulas. So which? Put R and three R side by side, across the same cell. They share the voltage. Power is V squared over R, so the small one gets three times as hot. Now put them in a line. They share the current. Power is I squared R, and the big one gets three times as hot. Opposite answers. So say what's fixed first.",
          items: [
            { t: 'circuit', parts: [{ t: 'battery', a: [110, 400], b: [410, 400] }, { t: 'wire', a: [110, 400], b: [110, 180] }, { t: 'wire', a: [410, 400], b: [410, 180] }, { t: 'res', a: [110, 180], b: [410, 180] }, { t: 'res', a: [110, 290], b: [410, 290] }, { t: 'node', a: [110, 290] }, { t: 'node', a: [410, 290] }], at: 3 },
            { t: 'text', x: 260, y: 150, s: '$R$', al: 'c', col: 'gold', px: 22, at: 3 }, { t: 'text', x: 260, y: 260, s: '$3R$', al: 'c', col: 'blue', px: 22, at: 3 },
            { t: 'flow', pts: [[110, 400], [110, 180], [410, 180], [410, 400]], speed: 90, n: 15, col: 'gold', at: 4 }, { t: 'flow', pts: [[110, 290], [410, 290]], speed: 30, n: 6, col: 'blue', at: 4 },
            { t: 'text', x: 260, y: 455, s: R`same $V$: $P = \dfrac{V^2}{R}$`, al: 'c', at: 5 }, { t: 'text', x: 260, y: 505, s: '$R$ is hotter', al: 'c', col: 'gold', at: 5 },
            { t: 'circuit', parts: [{ t: 'battery', a: [550, 400], b: [870, 400] }, { t: 'wire', a: [550, 400], b: [550, 230] }, { t: 'wire', a: [870, 400], b: [870, 230] }, { t: 'res', a: [550, 230], b: [710, 230] }, { t: 'res', a: [710, 230], b: [870, 230] }], at: 6 },
            { t: 'text', x: 630, y: 200, s: '$R$', al: 'c', col: 'gold', px: 22, at: 6 }, { t: 'text', x: 790, y: 200, s: '$3R$', al: 'c', col: 'blue', px: 22, at: 6 },
            { t: 'flow', pts: [[550, 400], [550, 230], [870, 230], [870, 400]], speed: 45, n: 13, col: 'lime', at: 7 },
            { t: 'text', x: 710, y: 455, s: 'same $I$: $P = I^2R$', al: 'c', at: 8 }, { t: 'text', x: 710, y: 505, s: '$3R$ is hotter', al: 'c', col: 'blue', at: 8 } ] },
        { k: 'tip', warn: true, h: 'Something added on? No proportion', wrong: 'Double the frequency of the light, and the electrons have double the energy.', strikeAt: 1,
          p: R`$E_k = hf - \phi$. With $\phi = 2.5\,\text{eV}$: photons of $3\,\text{eV}$ give $0.5\,\text{eV}$, and photons of $6\,\text{eV}$ give $3.5\,\text{eV}$. Seven times as much.`,
          n: "One trap to avoid. Double the frequency of the light, and the photoelectrons have double the energy? No. There's a work function being taken away. Say it's two and a half electronvolts. Three electronvolt photons leave a half. Six electronvolt photons leave three and a half. That's seven times as much. Proportion only works when nothing is added on or taken off." },
        { k: 'q', q: 'A capacitor is charged and then disconnected. Its plates are pulled apart until its capacitance has halved. The energy stored in it', qn: 'A capacitor is charged, then disconnected. Its plates are pulled apart until its capacitance has halved. What happens to the energy stored in it?',
          o: ['halves', 'doubles', 'stays the same', 'falls to a quarter'], c: 1, a: 'It doubles',
          fig: [
            { t: 'line', x1: '735-35+20*cos(0.8*t)', y1: 180, x2: '735-35+20*cos(0.8*t)', y2: 400, col: 'rose', w: 6 }, { t: 'line', x1: '765+35-20*cos(0.8*t)', y1: 180, x2: '765+35-20*cos(0.8*t)', y2: 400, col: 'blue', w: 6 },
            { t: 'line', x1: 590, y1: 290, x2: '735-35+20*cos(0.8*t)', y2: 290, col: 'dim' }, { t: 'line', x1: '765+35-20*cos(0.8*t)', y1: 290, x2: 910, y2: 290, col: 'dim' },
            { t: 'text', x: 620, y: 210, s: '$+Q$', col: 'rose' }, { t: 'text', x: 850, y: 210, s: '$-Q$', col: 'blue' }, { t: 'text', x: 750, y: 440, s: '$Q$ cannot leave', al: 'c', col: 'dim' } ],
          w: ['Disconnected: the charge $Q$ is fixed', R`So use $E = \dfrac{Q^2}{2C}$: half of $C$ gives twice $E$`, R`A uses $\tfrac12CV^2$ as if $V$ were fixed`, 'The extra energy is the work you did pulling the plates apart'],
          an: "It doubles. Nothing is connected, so the charge is stuck there, and charge is what's fixed. Energy is Q squared over two C. Halve C, and it doubles. A would be right if a battery were holding the voltage. And the extra energy? That's you, pulling two attracting plates apart." },
      ] },

      { t: 'Percentages and powers', sub: 'Chains and logarithmic graphs', s: [
        { k: 'draw', h: 'Up by half, down by half',
          n: "Start with a hundred. Up fifty percent. Now down fifty percent. Back where we began? No. Seventy five. Percentages don't add, because the second one is taken from a bigger number. Turn each change into a factor, and multiply. One and a half, times a half, is three quarters. For small changes you may add them up in your head, and a square counts twice. Up one percent in speed is up two percent in kinetic energy.",
          items: [
            { t: 'line', x1: 110, y1: 420, x2: 620, y2: 420, col: 'dim', w: 3, at: 0 },
            { t: 'rect', x: 150, y: 260, w: 90, h: 160, col: 'blue', fill: 'rgba(110,170,230,.25)', at: 0 }, { t: 'text', x: 195, y: 236, s: '100', al: 'c', px: 22, at: 0 },
            { t: 'rect', x: 320, y: 180, w: 90, h: 240, col: 'gold', fill: 'rgba(230,200,110,.25)', at: 1 }, { t: 'text', x: 365, y: 156, s: '150', al: 'c', px: 22, at: 1 },
            { t: 'rect', x: 490, y: 300, w: 90, h: 120, col: 'rose', fill: 'rgba(230,130,140,.25)', at: 4 }, { t: 'text', x: 535, y: 276, s: '75', al: 'c', px: 22, at: 4 },
            { t: 'text', x: 280, y: 450, s: R`$\times\,1.5$`, al: 'c', col: 'gold', at: 6 }, { t: 'text', x: 450, y: 450, s: R`$\times\,0.5$`, al: 'c', col: 'rose', at: 6 },
            { t: 'tex', x: 790, y: 220, s: R`1.5\times0.5 = 0.75`, px: 24, col: 'lime', at: 7 },
            { t: 'text', x: 790, y: 320, s: 'small changes:', al: 'c', col: 'dim', at: 8 }, { t: 'tex', x: 790, y: 365, s: R`1.01^2 \approx 1.02`, px: 24, at: 9 } ] },
        { k: 'draw', h: 'A graph that shows the power',
          n: "How do you find a power from data? Plot it on axes where equal steps mean equal factors. Each step is times ten. Here's the period of a pendulum against its length. A straight line. Follow the dot. Two steps along is a hundred times the length. And it climbs one step, ten times the period. One up for two along: the gradient is a half. So the period goes as length to the power a half, the square root. The gradient of a log log graph is the power.",
          items: [
            { t: 'graph', x: 140, y: 125, w: 480, h: 340, xr: [0, 3.15], yr: [0, 2.15], grid: true, xt: [[0, '1 cm'], [1, '10 cm'], [2, '1 m'], [3, '10 m']], yt: [[0, '0.1 s'], [1, '1 s'], [2, '10 s']], fns: [{ f: '0.3+0.5*x', col: 'gold', b: 3 }], trace: { f: 0, x: '1.5-cos(0.6*t)' }, at: 1 },
            { t: 'text', x: 158, y: 112, s: 'period', px: 18, at: 1 }, { t: 'text', x: 620, y: 506, s: 'length', px: 18, al: 'r', at: 1 },
            { t: 'line', x1: 292, y1: 338, x2: 597, y2: 338, col: 'blue', dash: [7, 6], at: 6 }, { t: 'text', x: 445, y: 360, s: '2 along', col: 'blue', al: 'c', at: 6 },
            { t: 'line', x1: 597, y1: 338, x2: 597, y2: 180, col: 'rose', dash: [7, 6], at: 7 }, { t: 'text', x: 610, y: 270, s: '1 up', col: 'rose', at: 7 },
            { t: 'tex', x: 790, y: 210, s: R`\log T = \log k + n\log L`, px: 19, at: 8 }, { t: 'tex', x: 790, y: 285, s: R`n = \tfrac12`, px: 28, col: 'lime', at: 8 }, { t: 'tex', x: 790, y: 360, s: R`T \propto \sqrt{L}`, px: 28, col: 'lime', at: 9 } ] },
        { k: 'calc', h: 'A drooping ruler', q: R`A ruler is clamped at one end with a small load on the other. With $10\,\text{cm}$ sticking out it droops $2\,\text{mm}$. With $30\,\text{cm}$ it droops $54\,\text{mm}$. How far does it droop with $20\,\text{cm}$?`,
          qn: 'A ruler is clamped at one end, with a small load on the other. Ten centimetres sticking out droops two millimetres. Thirty centimetres droops fifty four. How far does twenty centimetres droop?',
          fig: [
            { t: 'rect', x: 580, y: 180, w: 50, h: 130, col: 'dim', fill: 'rgba(160,180,165,.25)' },
            ...[[100, 4, 'blue'], [200, 32, 'lime'], [290, 97, 'gold']].map(([L, d, c], i) => ({ t: 'path', pts: range(0, 1, 24, u => [630 + L * u, 245 + d * (3 * u * u - u * u * u) / 2]), col: c, w: 5, ...(i === 1 ? { step: 2 } : {}) })),
            { t: 'text', x: 715, y: 222, s: '10 cm', col: 'blue', al: 'c', px: 18 }, { t: 'text', x: 862, y: 372, s: '30 cm', col: 'gold', al: 'c', px: 18 }, { t: 'text', x: 842, y: 262, s: '20 cm', col: 'lime', al: 'l', px: 18, step: 2 }, { t: 'text', x: 750, y: 430, s: 'droop drawn larger than life', col: 'dim', al: 'c', px: 17 } ],
          steps: [
            { s: R`$\dfrac{54}{2} = 27$ when $L \times 3$`, why: R`assume $y = kL^n$; a ratio removes $k$`, n: 'Take ratios, so the unknown constant goes. Three times the length gave twenty seven times the droop.' },
            { s: R`$3^n = 27$, so $n = 3$`, why: 'the droop goes as the cube', n: 'Three to what power is twenty seven? Three. So the droop goes as the cube of the length.' },
            { s: R`$L \times 2$: droop $\times\,8 = 16\,\text{mm}$`, why: R`from the $10\,\text{cm}$ reading`, n: 'From ten centimetres to twenty is a factor of two. Two cubed is eight, and eight times two millimetres is sixteen. A straight line between the readings says twenty eight. Badly wrong.' } ] },
        { k: 'q', q: R`A cyclist slows down by $10\%$. Her kinetic energy falls by`, qn: 'A cyclist slows down by ten percent. By how much does her kinetic energy fall?',
          o: [R`$10\%$`, R`$19\%$`, R`$21\%$`, R`$81\%$`], c: 1, a: R`$19\%$`,
          w: [R`$0.9^2 = 0.81$, so $81\%$ is left and $19\%$ has gone`, R`The shortcut says about $20\%$: near enough to choose`, 'C is for a rise of 10%; D is what is left'],
          an: "Nineteen percent. Nought point nine squared is nought point eight one, so that's what's left, and nineteen has gone. The quick rule says about twenty, which is a good check. Twenty one is for speeding up." },
      ] },

      { t: 'In the exam, and past it', sub: 'Astronauts, model ships and a plan', s: [
        { k: 'tip', h: 'Round 0: up or down first',
          p: R`1. Up or down? Two options usually die. 2. What is fixed? Pick the formula that contains it. 3. Put in the factors. Options that are formulas in $f$? Try $f = 1$: changing nothing must give exactly $1$.`,
          n: "Your plan for round zero. First, up or down? That usually kills two options. Second, what's fixed? Choose the formula with that in it. Third, put in the factors. And if the options are formulas in f, try f equals one. Change nothing, and nothing should change. Any option that says otherwise is dead." },
        { k: 'draw', h: 'Why do we run?',
          n: "Here's one for later rounds. When you walk, your hips swing over your foot, along an arc of a circle. The leg is the radius. Moving in a circle needs a force towards the centre, m v squared over L, and only your weight can give it. Walk too fast, and your weight isn't enough. You leave the ground. That's running. So the fastest walk is the square root of g L: about three metres per second for you.",
          items: [
            { t: 'line', x1: 100, y1: 480, x2: 620, y2: 480, col: 'ink', w: 3, at: 1 },
            { t: 'path', pts: range(-.5, .5, 30, a => [360 + 290 * Math.sin(a), 480 - 290 * Math.cos(a)]), col: 'gold', dash: [7, 7], w: 2.4, at: 1 },
            ...[{ at: 1, until: 3 }, { at: 3 }].flatMap(w => [{ t: 'line', x1: 360, y1: 480, x2: '360+290*sin(0.42*sin(1.2*t))', y2: '480-290*cos(0.42*sin(1.2*t))', col: 'blue', w: 6, dur: .1, ...w }, { t: 'mover', x: '360+290*sin(0.42*sin(1.2*t))', y: '480-290*cos(0.42*sin(1.2*t))', r: 24, trail: 0, col: 'rose', ...w }]),
            { t: 'text', x: 360, y: 508, s: 'foot', al: 'c', col: 'dim', at: 1 }, { t: 'text', x: 430, y: 410, s: 'leg, $L$', col: 'blue', at: 2 },
            { t: 'arrow', x1: '360+290*sin(0.42*sin(1.2*t))', y1: '508-290*cos(0.42*sin(1.2*t))', x2: '360+290*sin(0.42*sin(1.2*t))', y2: '590-290*cos(0.42*sin(1.2*t))', col: 'lime', at: 3 }, { t: 'text', x: 540, y: 300, s: 'weight $mg$', al: 'c', col: 'lime', at: 3 },
            { t: 'tex', x: 780, y: 210, s: R`\frac{mv^2}{L} \le mg`, px: 28, at: 4 }, { t: 'tex', x: 780, y: 310, s: R`v_{\max} = \sqrt{gL}`, px: 28, col: 'lime', at: 7 }, { t: 'tex', x: 780, y: 385, s: R`\sqrt{10\times0.9} = 3\ \text{m s}^{-1}`, px: 22, at: 7 } ] },
        { k: 'tip', oly: true, h: 'One number for every walker',
          p: R`$\dfrac{v^2}{gL}$ has no units. At the limit it is $1$ for a child, a giraffe or an astronaut. On the Moon $g$ is about $\tfrac16$ of ours, so the fastest walk is $3\times\dfrac{1}{\sqrt6} \approx 1.2\,\text{m s}^{-1}$. In a hurry there, you hop.`,
          n: "Look at v squared over g L. It has no units, and at the limit it's one, for a child, a giraffe or an astronaut. So a child with quarter length legs has half your top walking speed. On the moon gravity is a sixth as strong, and the limit drops to about one point two metres per second. That's a dawdle. So the astronauts hopped." },
        { k: 'xq', ctx: R`In the style of Round 0, one mark each. A model ship is $\tfrac1{16}$ of full size, with the same shape and the same overall density. Its mass is $2\,\text{kg}$. The waves it makes look right when $\dfrac{v^2}{gL}$ is the same for both.`,
          ctxn: 'Four quick ones in the style of round zero. A model ship is one sixteenth of full size, with the same shape and the same overall density. Its mass is two kilograms. Its waves look right when v squared over g L is the same for both.',
          fig: [
            { t: 'art', x: 838, y: '408+4*sin(1.5*t)', rot: '2*sin(1.1*t)', s: .8, paths: [{ d: 'M-110 -20H120L92 34H-88Z', col: 'gold', fill: 'rgba(230,200,110,.2)', w: 3 }, { d: 'M-50 -20V-56H30V-20M-20 -56V-92H4V-56M58 -20V-76', col: 'gold', w: 3 }] },
            { t: 'rect', x: 730, y: 424, w: 215, h: 60, col: NONE, fill: 'rgba(110,170,230,.3)' }, { t: 'line', x1: 730, y1: 424, x2: 945, y2: 424, col: 'blue', w: 3 } ],
          parts: [
            { q: 'Find the mass of the real ship.', m: 1, a: [R`B1 $2\times16^3 = 2\times4096 \approx 8000\,\text{kg}$`], an: 'Mass goes as the cube. Sixteen cubed is about four thousand, so the ship is about eight thousand kilograms.' },
            { q: R`The model needs $10\,\text{g}$ of paint. And the ship?`, qn: 'The model needs ten grams of paint. How much does the ship need, with a coat of the same thickness?', m: 1, a: [R`B1 $10\times16^2 = 2560\,\text{g} \approx 2.6\,\text{kg}$`], w: 'Same thickness of coat, so this is an area.', an: 'Paint covers an area, so square it. Two hundred and fifty six times ten grams is about two point six kilograms.' },
            { q: R`Model: $v = 1.5\,\text{m s}^{-1}$. And the ship?`, qn: 'The model moves at one point five metres per second. What speed of the ship does that stand for?', m: 1, a: [R`B1 $v \propto \sqrt L$: $1.5\times\sqrt{16} = 6\,\text{m s}^{-1}$`], an: 'For the same v squared over L, the speed goes as the root of the length. Root sixteen is four, so six metres per second.' },
            { q: 'How much slower should the film be shown?', qn: 'By what factor should a film of the model be slowed down to look like the real ship?', m: 1, a: [R`B1 time $= \dfrac{\text{length}}{\text{speed}}$: $\dfrac{16}{4} = 4$ times`], an: 'Time is length over speed: sixteen over four. Play it four times slower, and the toy looks like a ship.' } ] },
        { k: 'sum', p: [R`Write one formula, cross out what is fixed, put in the factors`, R`Length $f$, area $f^2$, volume and weight $f^3$: big things are weak for their weight`, R`A stretched wire is thinner too: $R \propto L^2$`, 'Say what is fixed before you write a proportion', R`Percentages: multiply factors. Log-log gradient: the power`],
          n: "Let's gather it up. One formula, cross out what's fixed, put in the factors. Area goes as the square, and weight as the cube, so big things are weak for their size. A stretched wire gets thinner too, so its resistance goes as length squared. Say what's fixed before you write a proportion. Multiply percentages as factors. And if someone tells you about fleas and skyscrapers, you know what to say." },
      ] },
    ],
  });
})();
