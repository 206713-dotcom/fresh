// Nuclear and Particle Physics, topic 2: using it (one long lesson, FORMAT.md section 7).
// Colours: neutrons blue, uranium gold, its halves rose, what swallows or slows neutrons green, the late neutrons violet.
(function () {
  'use strict';
  const PI = Math.PI, U = '#c89b3c', HALF = '#c9765c', STEEL = 'rgba(240,244,232,.16)', WATER = 'rgba(140,200,255,.16)';
  const min = (a, b) => `((${a}+${b}-abs(${a}-(${b})))/2)`;
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const arr = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o || {});
  const ball = (x, y, r, fill, at, o) => Object.assign({ t: 'circle', x, y, r, fill, col: fill, at, dur: .4 }, o || {});
  const rect = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o || {});
  const fly = (x, y, at, o) => Object.assign({ t: 'mover', x, y, r: 8, col: 'blue', at }, o || {});
  // straight pieces joined: the value is v[i] at the moment T[i], and stays at the last
  const PW = (T, v) => '(' + v[0] + T.slice(1).map((b, i) => { const a = T[i], d = b - a, m = (v[i + 1] - v[i]) / d / 2; return m ? `${m < 0 ? '-' : '+'}${Math.abs(m).toFixed(4)}*(abs(t-${a.toFixed(2)})-abs(t-${b.toFixed(2)})+${d.toFixed(2)})` : ''; }).join('') + ')';
  const MOD = (v, T) => `(${v}-${T}*floor((${v})/${T}))`;

  // Chicago: the count after each pull of the rod, over 14 s (levels off three times, then does not)
  const pull = [0, 3.5, 7, 10.5], count = s => { const g = (a, h, r) => s > a ? h * (1 - Math.exp(-r * (s - a))) : 0; return g(0, 26, 2) + g(3.5, 36, 1.5) + g(7, 54, 1.1) + (s > 10.5 ? 22 * (Math.exp(.6 * (s - 10.5)) - 1) : 0); };
  const CT = Array.from({ length: 57 }, (_, i) => i * .25);
  const curve = CT.map((s, i) => ({ t: 'line', x1: 560 + 24 * s, y1: 470 - count(s), x2: 560 + 24 * (CT[i + 1] || 14), y2: 470 - count(CT[i + 1] || 14), col: s >= 10.5 ? 'rose' : 'gold', w: 4, at: 2, dur: .01, from: s })).slice(0, -1);
  // a short piece of a curve that is there only from its own moment on (before that it is off the board)
  const grow = l => Object.assign({}, l, { y1: `${l.y1}+2000*(1-sign(t-${l.from}))`, y2: `${l.y2}+2000*(1-sign(t-${l.from}))` });
  const dots = (pts, r) => pts.map(p => `M${p[0]} ${p[1]}h.01`).join('');
  const lumps = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) if (j !== 3) lumps.push([100 + 42 * i, 197 + 41 * j]);

  // the chain: 1, 2, 4, 8, 16 fissions in columns
  const col5 = n => Array.from({ length: 2 ** n }, (_, i) => [110 + 150 * n, 315 + ((i + .5) / 2 ** n - .5) * 380]);
  const chain = [0, 1, 2, 3, 4].flatMap(n => { const at = n ? 2 + .18 * n : 1, P = col5(n); return [...(n ? [{ t: 'art', x: 0, y: 0, at, dur: .5, paths: [{ d: P.map((p, i) => { const a = col5(n - 1)[i >> 1]; return `M${a[0]} ${a[1]}L${p[0]} ${p[1]}`; }).join(''), col: 'blue', w: 2 }] }] : []), { t: 'art', x: 0, y: 0, at: at + .08, dur: .3, paths: [{ d: dots(P), col: U, w: [34, 30, 26, 22, 17][n] }] }]; });

  // a thousand neutrons, seven of them late
  const LATE = [137, 268, 391, 512, 655, 774, 861], K = Array.from({ length: 1000 }, (_, i) => [88 + 16 * (i % 50), 122 + 16 * Math.floor(i / 50)]);

  // the zigzag of a neutron among carbon atoms, slower after every hit
  const ZZ = [[70, 200], [185, 250], [140, 345], [255, 385], [300, 255], [395, 300], [360, 420], [250, 470]], ZT = [0, .6, 1.35, 2.3, 3.5, 5, 6.9, 9.3];

  const fuel = (x, y, h, n, gap) => Array.from({ length: n }, (_, i) => ({ t: 'line', x1: x + i * gap, y1: y, x2: x + i * gap, y2: y + h, col: U, w: 9 }));

  BVL.add('pn-t2', {
    title: 'Chain reactions and small suns',
    intro: 'How a uranium nucleus tears in two, why slow neutrons hit better, how seven late neutrons in a thousand make a reactor steerable, and what it takes to light a small sun.',
    chapters: [
      { t: 'Half a watt in Chicago', sub: 'The first chain reaction', s: [
        { k: 'draw', h: 'Pulling out the rod',
          n: "Chicago, December nineteen forty two. Under a football stand is a pile of graphite bricks, with lumps of uranium in it. A man pulls out a rod of cadmium, a foot at a time. After every pull the counters climb, and level off. Then comes a pull after which they don't level off. Fermi looks at his slide rule, and smiles. Then he stops it, at half a watt.",
          items: [
            { t: 'art', x: 0, y: 0, at: 1, dur: 1.4, paths: [{ d: 'M78 176H416V464H78Z', fill: 'rgba(159,179,164,.18)', col: 'ink', w: 2.6 }, { d: [217, 258, 299, 340, 381, 422].map(y => `M78 ${y}H416`).join('') + [0, 1, 2, 3, 4, 5, 6].map(j => [0, 1, 2, 3].map(i => `M${121 + 84 * i + (j % 2 ? 42 : 0) - (j % 2 && i === 3 ? 84 : 0)} ${176 + 41 * j}v41`).join('')).join(''), col: 'rgba(240,244,232,.28)', w: 1.4, len: 5000 }] },
            { t: 'art', x: 0, y: 0, at: 1.5, paths: [{ d: dots(lumps), col: U, w: 13 }] },
            text(247, 490, 'graphite, with lumps of uranium', 'gold', 19, 'c', 1.5),
            { t: 'art', x: PW([0, .9, 3.5, 4.4, 7, 7.9, 10.5, 11.4], [0, 28, 28, 56, 56, 84, 84, 112]), y: 0, at: 2, dur: .4, paths: [{ d: 'M90 312H436V328H90Z', fill: '#4e9c6c', col: 'green', w: 2 }] },
            text(430, 290, 'cadmium', 'green', 19, 'l', 2),
            arr(560, 470, 916, 470, 'dim', 2, { w: 2 }), arr(560, 470, 560, 165, 'dim', 2, { w: 2 }), text(740, 492, 'time', 'dim', 18, 'c', 2), text(548, 145, 'clicks per second', 'dim', 18, 'l', 2),
            ...curve.map(grow),
          ] },
        { k: 'pts', h: 'By the end you can', p: ['Say where the energy of a fission comes from, and how much', 'Explain why a reactor slows its neutrons down', 'Work out how fast a chain grows, and why it can be steered', 'Say what fusion needs, and how near we are'],
          n: "Why didn't it run away with him? Because of a detail so small that you could overlook it. Out of a thousand neutrons, six or seven come late." } ] },

      { t: 'A walk in the snow', sub: 'How a nucleus tears', s: [
        { k: 'draw', h: 'A nucleus is a drop',
          n: "Four years earlier, Lise Meitner is walking in the Swedish snow with her nephew. She has a strange letter: shoot neutrons at uranium, and you find barium, about half as heavy. How? A nucleus is a drop, she says. A neutron hits it, and it wobbles. It stretches, and gets a waist. Then it tears. The halves are both full of positive charge, so they throw each other apart. And two or three loose neutrons fly off as well.",
          items: [
            { t: 'person', x: 330, y: 330, s: 1.7, col: 'gold', s1: 'Lise Meitner', hair: '#4a3a30', at: 0, until: 3 }, { t: 'person', x: 620, y: 330, s: 1.7, col: 'blue', s1: 'Otto Frisch', face: 'flat', at: 0, until: 3 }, { t: 'say', x: 320, y: 145, w: 330, s: 'uranium and a neutron give barium?', px: 21, at: 1, until: 3 },
            ball(480, 300, '84+3*sin(3*t)', U, 3, { until: 4 }), text(480, 300, '$^{235}$U', '#0a1914', 26, 'c', 3, { until: 4 }),
            fly(min('110+230*t', '480'), 300, 4, { r: 11, until: 4.6 }), ball('480-14*sin(5*t)', 300, 80, U, 4, { until: 5 }), ball('480+14*sin(5*t)', 300, 80, U, 4, { until: 5 }),
            ball('480-14-42*(1-exp(-1.5*t))', 300, '80-8*(1-exp(-1.5*t))', U, 5, { until: 6 }), ball('480+14+42*(1-exp(-1.5*t))', 300, '80-8*(1-exp(-1.5*t))', U, 5, { until: 6 }), text(480, 425, 'a waist', 'gold', 22, 'c', 5.3, { until: 6 }),
            ball('480-60-210*(1-exp(-1.8*t))', 300, 66, HALF, 6), ball('480+60+190*(1-exp(-1.8*t))', 300, 58, HALF, 6),
            text(210, 395, 'barium, for example', 'rose', 21, 'c', 7), text(730, 395, 'krypton', 'rose', 21, 'c', 7), text(210, 300, '$+56$', '#0a1914', 24, 'c', 7), text(730, 300, '$+36$', '#0a1914', 24, 'c', 7),
            arr(310, 300, 392, 300, 'ink', 7, { w: 4, x1: 380, x2: 300 }), arr(580, 300, 650, 300, 'ink', 7, { w: 4 }),
            fly(min('480+50*t', '590'), min('300-70*t', '300').replace('300-70*t', '300-70*t') , 8, { y: `300-${min('70*t', '150')}` }), fly(`480-${min('40*t', '86')}`, `300-${min('70*t', '150')}`, 8), fly(`480+${min('6*t', '13')}`, `300+${min('75*t', '165')}`, 8), text(610, 148, 'neutrons', 'blue', 21, 'l', 8) ] },
        { k: 'calc', h: "Meitner's sum", q: 'One way to split: $n+{}^{235}\\mathrm U\\to{}^{141}\\mathrm{Ba}+{}^{92}\\mathrm{Kr}+3n$. Masses in u: U $235.0439$, Ba $140.9144$, Kr $91.9262$, $n$ $1.0087$. How much energy is set free? ($1\\,\\mathrm u=931.5\\,\\text{MeV}$)',
          qn: 'A neutron splits uranium two thirty five into barium, krypton and three neutrons. The masses are on the board. How much energy is set free? One atomic mass unit is nine hundred and thirty one point five mega electron volts.',
          fig: [{ t: 'line', x1: 620, y1: 268, x2: 880, y2: 232, col: 'ink', w: 6 }, { t: 'path', pts: [[750, 252], [722, 420], [778, 420]], close: true, col: 'ink', fill: STEEL }, { t: 'line', x1: 620, y1: 268, x2: 620, y2: 330, col: 'dim', w: 2 }, { t: 'line', x1: 880, y1: 232, x2: 880, y2: 294, col: 'dim', w: 2 }, { t: 'line', x1: 575, y1: 330, x2: 665, y2: 330, col: 'ink', w: 5 }, { t: 'line', x1: 830, y1: 294, x2: 930, y2: 294, col: 'ink', w: 5 },
            ball(612, 301, 25, U), ball(650, 317, 9, '#8cc8ff'), ball(852, 272, 19, HALF), ball(888, 277, 15, HALF), ...[908, 918, 928].map((x, i) => ball(x - 2, 288 - (i === 1 ? 14 : 0), 6, '#8cc8ff')),
            text(620, 360, '236.0526', 'gold', 20, 'c', null, { step: 0 }), text(880, 324, '235.8667', 'rose', 20, 'c', null, { step: 1 }), text(750, 450, 'lighter by 0.186 u', 'ink', 21, 'c', null, { step: 2 })],
          steps: [
            { s: 'Before: $235.0439+1.0087=236.0526\\,\\mathrm u$', why: 'the neutron counts too', n: 'Before: uranium and one neutron, two hundred and thirty six point zero five two six.' },
            { s: 'After: $140.9144+91.9262+3(1.0087)=235.8667\\,\\mathrm u$', why: 'three neutrons come out', n: 'After: barium, krypton and three neutrons. Two hundred and thirty five point eight six six seven.' },
            { s: 'Missing: $0.186\\,\\mathrm u\\times931.5=173\\,\\text{MeV}$', why: '$E=mc^2$', n: "So the pieces are lighter, by nearly a fifth of a proton. That is a hundred and seventy three mega electron volts." },
            { s: 'With the decays of the pieces: about $200\\,\\text{MeV}$', why: 'one burning carbon atom gives $4\\,\\text{eV}$', n: "The pieces still decay, and that brings it to about two hundred. A carbon atom in a fire gives four electron volts. Fifty million times less." } ] } ] },

      { t: 'Slow hits better', sub: 'Cross-section and moderator', s: [
        { k: 'draw', h: 'How big is the target?',
          n: "To a neutron, a nucleus is a target. Here is the real size of uranium, seen from the front: one point seven barn. A barn is ten to the minus twenty eight square metres. For splitting by a fast neutron, it's even smaller. For a slow one, it's this. More than three hundred times as large as the nucleus itself. How can that be? A neutron is a wave. A slow one has a wave ten thousand times as wide as the nucleus.",
          items: [
            ball(150, 215, 10.2, U, 1), text(150, 250, 'real size: 1.7 barn', 'gold', 20, 'c', 1), ball(150, 390, 8.6, '#f6a58a', 3), text(150, 425, 'fast: 1.2 barn', 'rose', 20, 'c', 3),
            { t: 'circle', x: 470, y: 312, r: 190, col: 'blue', fill: 'rgba(140,200,255,.14)', w: 3.4, at: 4, dur: 1.6 }, ball(470, 312, 10.2, U, 4), text(470, 415, 'slow: 585 barn', 'blue', 23, 'c', 4),
            text(150, 500, 'areas to scale', 'dim', 18, 'c', 4),
            ...[0, 1, 2, 3].map(i => ({ t: 'line', x1: `925-${MOD(`(26*t+${62 * i})`, 248)}`, x2: `925-${MOD(`(26*t+${62 * i})`, 248)}`, y1: 180, y2: 440, col: 'blue', w: 4, at: 7, dur: .5 })), text(806, 465, 'a slow neutron', 'blue', 19, 'c', 7), text(806, 150, 'wavelength $0.18\\,$nm', 'blue', 20, 'c', 8), text(806, 500, '$12\\,000$ nuclei wide', 'dim', 18, 'c', 8) ] },
        { k: 'def', term: 'Cross-section $\\sigma$', text: 'The area one nucleus offers for one kind of reaction. With $n$ nuclei in each cubic metre, a beam fades as $I=I_0\\,e^{-n\\sigma x}$. The mean free path is $\\dfrac{1}{n\\sigma}$. Unit: $1$ barn $=10^{-28}\\,\\text{m}^2$.',
          n: 'That area, sigma, is the cross-section. It belongs to one nucleus, and one kind of reaction. With n nuclei per cubic metre, a beam fades exponentially, and a neutron gets one over n sigma on average.' },
        { k: 'draw', h: 'A hundred and fifteen hits',
          n: "But fission sends out fast neutrons, at about two mega electron volts. So let them bounce off something light. Each hit on a carbon nucleus takes a fair share of the energy. After a hundred and fifteen hits, the neutron is as slow as the atoms around it. That's what the graphite in Chicago was for. It's called a moderator.",
          items: [
            ...[[185, 276], [115, 352], [262, 412], [318, 236], [421, 296], [352, 446], [70, 440], [430, 430], [195, 160], [90, 250], [400, 180], [170, 470]].map(p => ball(p[0], p[1], 17, '#4e9c6c', 2, { col: 'green' })), text(240, 130, 'carbon', 'green', 21, 'c', 2),
            fly(PW(ZT, ZZ.map(p => p[0])), PW(ZT, ZZ.map(p => p[1])), 2.2, { r: 8, trail: 9 }), text(250, 510, 'slower after every hit', 'blue', 20, 'c', 2.6),
            { t: 'graph', x: 600, y: 140, w: 300, h: 320, xr: [0, 130], yr: [0, 8.8], grid: true, xt: [[50, '50'], [115, '115']], yt: [[8.3, '2 MeV'], [5, '1 keV'], [2, '1 eV'], [.4, '0.025 eV']], fns: [{ f: '8.301-0.06862*x', a: 0, b: 115, col: 'blue', w: 4 }], trace: { f: 0, x: min('9*t', '115') }, at: 3, dur: 1.5 }, text(750, 502, 'hits on carbon', 'dim', 19, 'c', 3), text(620, 112, 'energy', 'dim', 19, 'l', 3) ] },
        { k: 'tip', warn: true, h: 'A moderator is not a brake', wrong: 'The moderator slows the chain reaction down.', strikeAt: 1, p: 'It slows the neutrons, so they hit better, and the chain is helped. The brakes are the control rods: cadmium or boron, which swallow neutrons.',
          n: "Here is the classic mix-up: the moderator slows the reaction down. No. It slows the neutrons, which then hit better. The brake is the control rod, which swallows them." },
        { k: 'q', q: 'Cadmium has $4.6\\times10^{28}$ nuclei per $\\text m^3$, and $\\sigma=2450$ barn for slow neutrons. What thickness lets only $1\\%$ through?', qn: 'Cadmium has four point six times ten to the twenty eight nuclei per cubic metre, and a cross-section of two thousand four hundred and fifty barn. What thickness lets only one percent of slow neutrons through?',
          o: ['$0.089\\,\\text{mm}$', '$0.41\\,\\text{mm}$', '$8.9\\,\\text{mm}$', '$41\\,\\text{mm}$'], c: 1, a: '$x=\\dfrac{\\ln100}{n\\sigma}=0.41\\,\\text{mm}$',
          fig: [rect(735, 170, 34, 290, 'green', 'rgba(78,156,108,.55)'), text(752, 145, 'cadmium', 'green', 20), ...[205, 245, 285, 325, 365, 405, 440].map((y, i) => arr(590, y, [748, 740, 757, 744, 751, 739, 746][i], y, 'blue', null, { w: 3 })), arr(590, 225, 900, 225, 'blue', null, { w: 3 }), text(848, 200, '1 in 100', 'blue', 19)],
          w: ['$\\dfrac1{n\\sigma}=\\dfrac1{(4.6\\times10^{28})(2450\\times10^{-28})}=0.089\\,\\text{mm}$', '$e^{-n\\sigma x}=0.01$, so $x=4.6$ mean free paths', '$0.089\\,\\text{mm}$ is one mean free path: $37\\%$ get through', '$8.9\\,\\text{mm}$ takes $100$ free paths; $41\\,\\text{mm}$ slips in the powers of ten'],
          an: "Zero point four one millimetres. One mean free path is zero point zero eight nine, and you need the log of a hundred of them, four point six. A after only one path lets through thirty seven percent. C takes a hundred paths, as if it faded evenly." } ] },

      { t: 'One in, how many out?', sub: 'The number k', s: [
        { k: 'draw', h: 'Doubling',
          n: 'Each fission lets loose two or three neutrons. Here is one fission. If two of its neutrons each split another nucleus, you get two, then four, then eight, then sixteen. After eighty rounds, about a kilogram of uranium has split. With fast neutrons that takes less than a millionth of a second. That is a bomb. A power station has to be steered.',
          items: [...chain, ...[1, 2, 4, 8, 16].map((n, i) => text(110 + 150 * i, 112, String(n), 'gold', 22, 'c', i ? 2 + .18 * i : 1)), text(855, 250, '80 rounds', 'ink', 23, 'c', 3), text(855, 285, 'about 1 kg', 'gold', 22, 'c', 3), text(855, 380, '$80\\times10^{-8}\\,$s', 'rose', 23, 'c', 4)] },
        { k: 'draw', h: 'Three fates',
          n: "So one number decides everything. Call it k: how many neutrons from each fission go on to make another one. Below one, the chain dies out. Above one, it grows, each round k times the round before. At exactly one, it carries on, steady. That is a reactor.",
          items: [{ t: 'graph', x: 110, y: 130, w: 640, h: 330, xr: [0, 12], yr: [0, 6], xt: [[4, '4'], [8, '8'], [12, '12']], yt: [[1, '1'], [3, '3'], [5, '5']], fns: [], at: 0 }, text(430, 498, 'round', 'dim', 20, 'c', 0), text(125, 106, 'fissions in the round', 'dim', 19, 'l', 0),
            ...[[.75, 'rose', 2], [1.16, 'gold', 3], [1, 'green', 4]].flatMap(([k, c, at]) => [{ t: 'graph', x: 110, y: 130, w: 640, h: 330, xr: [0, 12], yr: [0, 6], acol: 'rgba(0,0,0,0)', fns: [{ f: `${k}^x`, col: c, w: 4 }], at, dur: 1.6 }, { t: 'mover', x: `110+${MOD('(64*t)', 640)}`, y: `460-55*${k}^${MOD('(1.2*t)', 12)}`, r: 8, col: c, at: at + .7 }]),
            text(786, 452, '$k<1$', 'rose', 26, 'l', 2), text(786, 150, '$k>1$', 'gold', 26, 'l', 3), text(786, 402, '$k=1$', 'green', 26, 'l', 4)] },
        { k: 'draw', h: 'Why size matters',
          n: 'Look at the surface. Neutrons are made all through the volume, which grows like R cubed. They escape through the surface, which grows like R squared. So the share you lose goes like one over R. Twice the size, and half the share gets away. So below some size no chain can keep going. That is why the Chicago pile was as big as a small house.',
          items: [{ t: 'circle', x: 210, y: 300, r: 70, col: 'gold', fill: 'rgba(200,155,60,.3)', w: 3, at: 0 }, { t: 'circle', x: 590, y: 300, r: 140, col: 'gold', fill: 'rgba(200,155,60,.3)', w: 3, at: 0 }, text(210, 395, '$R$', 'gold', 25, 'c', 0), text(590, 465, '$2R$', 'gold', 25, 'c', 0),
            ...[[-20, 10, 0], [25, -15, 1.3], [5, 30, 2.4], [-5, -30, 3.5], [30, 20, 4.5], [-32, -12, 5.5]].map(([a, b, h], i) => fly(`${210 + a}+${(110 * Math.cos(h)).toFixed(0)}*${MOD(`(0.5*t+${i * .17})`, 1)}`, `${300 + b}+${(110 * Math.sin(h)).toFixed(0)}*${MOD(`(0.5*t+${i * .17})`, 1)}`, 1, { r: 6 })),
            ...[[-40, 20, 0], [50, -30, 1.3], [10, 30, 2.4], [-30, -50, 3.5], [30, 50, 4.5], [0, 0, 5.5], [-70, 50, .6], [-10, -20, 1.9], [60, 10, 3], [-60, -20, 4.1], [20, -60, 5], [40, 10, 2.8]].map(([a, b, h], i) => fly(`${590 + a}+${(110 * Math.cos(h)).toFixed(0)}*${MOD(`(0.5*t+${i * .11})`, 1)}`, `${300 + b}+${(110 * Math.sin(h)).toFixed(0)}*${MOD(`(0.5*t+${i * .11})`, 1)}`, 1, { r: 6 })),
            text(860, 190, 'made: $R^3$', 'gold', 23, 'c', 1), text(860, 250, 'lost: $R^2$', 'blue', 23, 'c', 2), text(850, 325, 'share: $1/R$', 'ink', 24, 'c', 3)] },
        { k: 'q', q: 'Ordinary water both cools and moderates most reactors. Suppose all of it boils away. What happens first?', qn: 'In most reactors, ordinary water both cools and moderates. Suppose all of it boils away. What does the chain reaction do?',
          o: ['It runs away: nothing slows it', 'It dies, and so does all the heat', 'It dies, but heat keeps coming', 'It goes on as before'], c: 2, a: 'The chain dies, but the decay heat stays', w: ['No water, no slow neutrons: $k$ falls below $1$', 'The split halves are radioactive and go on heating', 'A takes the moderator for a brake', 'In Chernobyl the moderator was graphite, so losing water did not stop the chain'],
          an: "The chain dies, but heat keeps coming. Without water there are no slow neutrons, so k drops below one. But the split halves go on decaying, and no switch turns that off. Answer A takes the moderator for a brake." } ] },

      { t: 'The late ones', sub: 'Why a reactor can be steered', s: [
        { k: 'draw', h: 'A thousand neutrons',
          n: "Now for the detail that saved Chicago. Here are a thousand neutrons from fissions. Nearly all of them come at once, in the split itself. But watch. Six or seven turn up late. They come out of the broken halves, when those decay, about thirteen seconds afterwards on average.",
          items: [{ t: 'art', x: 0, y: 0, at: 2, dur: .6, paths: [{ d: dots(K.filter((_, i) => !LATE.includes(i))), col: 'rgba(140,200,255,.75)', w: 8, len: 9000 }] }, ...LATE.map((i, j) => ball(K[i][0], K[i][1], '8+2*sin(4*t)', '#c9b4ff', 4 + j * .13)),
            text(90, 475, 'at once: 993 or 994', 'blue', 22, 'l', 2), text(880, 475, 'late, by about 13 s: 6 or 7', 'violet', 22, 'r', 5)] },
        { k: 'calc', h: 'A small mistake at the controls', q: 'In a reactor one round takes $\\ell=10^{-4}\\,\\text s$. By mistake $k=1.001$. How fast does the power grow (a) if all neutrons came at once, (b) in truth, with $0.65\\%$ of them about $13\\,\\text s$ late?',
          qn: 'In a reactor one round takes a ten thousandth of a second. By mistake, k is one point zero zero one. How fast does the power grow, if all neutrons came at once? And in truth, with zero point six five percent thirteen seconds late?',
          fig: [{ t: 'graph', x: 640, y: 130, w: 250, h: 130, xr: [0, 1], yr: [0, 23000], xt: [[1, '1 s']], yt: [[22000, '22 000']], fns: [{ f: 'exp(10*x)', col: 'rose', w: 4 }], step: 1 }, text(700, 165, 'all at once', 'rose', 19, 'l', null, { step: 1 }), { t: 'graph', x: 640, y: 330, w: 250, h: 130, xr: [0, 85], yr: [0, 3], xt: [[85, '85 s']], yt: [[1, '1'], [2.72, '2.7']], fns: [{ f: 'exp(x/85)', col: 'violet', w: 4 }], step: 3 }, text(740, 436, 'with the late ones', 'violet', 19, 'l', null, { step: 3 }), { t: 'graph', x: 640, y: 130, w: 250, h: 130, xr: [0, 1], yr: [0, 1], fns: [] }, { t: 'graph', x: 640, y: 330, w: 250, h: 130, xr: [0, 1], yr: [0, 1], fns: [] }, text(655, 112, 'power', 'dim', 18, 'l'), text(655, 312, 'power', 'dim', 18, 'l')],
          steps: [
            { s: 'Rounds in time $t$: $\\dfrac t\\ell$. Growth: $k^{t/\\ell}\\approx e^{(k-1)t/\\ell}$', why: 'for $k$ close to $1$', n: 'In a time t there are t over l rounds, and each multiplies by k. For k near one, that is e to the k minus one, times t over l.' },
            { s: '(a) $e^{0.001\\,t/10^{-4}}=e^{10t}$: after $1\\,\\text s$, $22\\,000$ times', why: 'nobody reacts that fast', n: 'All at once, that is e to the ten t. In one second the power would be twenty two thousand times as large.' },
            { s: '(b) $\\bar\\ell=0.9935\\times10^{-4}+0.0065\\times13=0.085\\,\\text s$', why: 'the mean time of a round', n: "Now the truth. Take the average time of a round. The few late ones are so late that they make up nearly all of it: zero point zero eight five seconds." },
            { s: '$e^{0.001\\,t/0.085}$: a factor $e$ takes $85\\,\\text s$', why: 'a good estimate while $k-1$ is well below $0.0065$', n: 'So a factor of e takes about eighty five seconds. Plenty of time to push a rod back in.' } ] },
        { k: 'draw', h: 'Steering',
          n: "This is how it's driven. Draw the rod out a little: k is a hair above one, and the power climbs, slowly. Push it in: k is a hair below, and the power sinks. Because the late ones set the pace, there is time to look at the dial, and think.",
          items: [rect(100, 200, 250, 270, 'blue', WATER, 0), ...[130, 170, 210, 250, 290, 330].filter(x => x !== 210 && x !== 250).map(x => ({ t: 'line', x1: x - 5, y1: 270, x2: x - 5, y2: 450, col: U, w: 12, at: 0 })), { t: 'art', x: 225, y: '250-50*sin(0.9*t)', at: 0, paths: [{ d: 'M-11 -130H11V90H-11Z', fill: '#4e9c6c', col: 'green', w: 2 }] }, text(225, 492, 'rod green, fuel gold', 'dim', 18, 'c', 0),
            arr(430, 440, 905, 440, 'dim', 1, { w: 2 }), arr(430, 440, 430, 165, 'dim', 1, { w: 2 }), text(445, 145, 'power', 'dim', 20, 'l', 1), text(665, 465, 'time', 'dim', 20, 'c', 1), { t: 'line', x1: 430, y1: 310, x2: 890, y2: 310, col: 'dim', dash: [5, 6], w: 1.6, at: 1 },
            ...Array.from({ length: 112 }, (_, i) => { const a = i / 4, b = a + .25, Y = q => +(310 + 95 * Math.cos(.9 * q)).toFixed(1); return { t: 'line', x1: 430 + 16 * a, y1: Y(a), x2: 430 + 16 * b, y2: Y(b), col: 'gold2', w: 3.4, at: 0, dur: .01, from: a }; }).map(grow), { t: 'mover', x: min('430+16*t', '878'), y: `310+95*cos(0.9*${min('t', '28')})`, r: 8, col: 'gold2', at: 0 },
            text(665, 502, 'steerable: $k<1.0065$', 'violet', 23, 'c', 3)] },
        { k: 'tip', more: true, h: 'The line at 1.0065', p: 'Prompt neutrons alone give $0.9935\\,k$. That reaches $1$ at $k=1.0065$. Below it the chain must wait for the late ones. Above it, it need not wait, and the short round time rules.',
          n: 'But there is a line. At k of one point zero zero six five, the prompt neutrons manage alone, and the chain stops waiting for the late ones. At Chernobyl, in nineteen eighty six, that line was crossed. The power rose about a hundredfold in four seconds.' } ] },

      { t: 'A power station', sub: 'Three kilograms a day', s: [
        { k: 'calc', h: 'A day of fuel', q: 'A power station gives $1.0\\,\\text{GW}$ of electricity at $33\\%$. Each fission gives $200\\,\\text{MeV}$. What mass of uranium-235 splits in a day? How much coal would it take ($29\\,\\text{MJ/kg}$, $40\\%$)?',
          qn: 'A power station gives one gigawatt of electricity, at thirty three percent. How much uranium two thirty five does it split in a day? And how much coal would it take?',
          fig: [{ t: 'art', x: 745, y: 250, paths: [{ d: 'M-150 -60H150L125 20H-125Z', fill: '#33413b', col: 'ink', w: 2.6 }, { d: 'M-150 -60Q-110 -105 -70 -75Q-30 -115 20 -80Q70 -112 105 -74Q140 -88 150 -60Z', fill: '#1b2420', col: 'dim', w: 2 }, { d: 'M-95 36A15 15 0 1 0 -65 36A15 15 0 1 0 -95 36M65 36A15 15 0 1 0 95 36A15 15 0 1 0 65 36', fill: '#0a1914', col: 'ink', w: 3 }] }, text(745, 320, 'coal: over 70 wagons a day', 'ink', 20, 'c', null, { step: 2 }), { t: 'art', x: 745, y: 420, paths: [{ d: 'M-22 -22H22V22H-22Z', fill: U, col: 'gold2', w: 2 }] }, text(745, 468, 'uranium-235: a lump you could carry', 'gold', 19, 'c', null, { step: 1 })],
          steps: [
            { s: 'Heat: $\\dfrac{1.0}{0.33}=3.0\\,\\text{GW}$; $\\dfrac{3.0\\times10^9}{3.2\\times10^{-11}}=9.5\\times10^{19}$ a second', why: '$200\\,\\text{MeV}=3.2\\times10^{-11}\\,\\text J$', n: 'It makes three gigawatts of heat. Over the energy of one fission, that is nine point five times ten to the nineteen fissions a second.' },
            { s: '$9.5\\times10^{19}\\times86\\,400\\times\\dfrac{0.235}{6.02\\times10^{23}}=3.2\\,\\text{kg}$', why: 'fissions a day, moles, kilograms', n: 'Times the seconds in a day, over Avogadro, times the molar mass. Three point two kilograms.' },
            { s: 'Coal: $\\dfrac{10^9\\times86\\,400}{0.40\\times2.9\\times10^7}=7400\\,\\text t$', why: 'two million times as much mass', n: 'For coal: seven thousand four hundred tonnes. Every day.' } ] },
        { k: 'draw', h: 'It will not switch off',
          n: 'Now the price. Push in all the rods, and the chain stops in seconds. The heat does not. The split halves go on decaying. Right after the stop, they still give about six percent of full power. After an hour, one percent. After a day, half a percent. But half a percent of three gigawatts is fifteen megawatts, and somebody has to cool it. At Fukushima the chain had stopped as planned. It was the cooling that failed.',
          items: [{ t: 'graph', x: 120, y: 130, w: 600, h: 330, xr: [0, 24], yr: [0, 6.6], grid: true, xt: [[1, '1'], [6, '6'], [12, '12'], [18, '18'], [24, '24']], yt: [[1, '1%'], [3, '3%'], [6, '6%']], fns: [{ f: '6.6*((3600*x+1)^(-0.2)-(3600*x+31500000)^(-0.2))', col: 'rose', w: 4, fill: 'rgba(246,165,138,.16)' }], trace: { f: 0, x: min('0.05*t^2', '24') }, at: 2, dur: 2 }, text(420, 500, 'hours after the stop', 'dim', 20, 'c', 2), text(140, 108, 'heat, as a share of full power', 'dim', 19, 'l', 2),
            text(780, 180, 'at once: $6\\%$', 'rose', 22, 'l', 4), text(780, 235, '1 hour: $1\\%$', 'rose', 22, 'l', 5), text(780, 290, '1 day: $0.5\\%$', 'rose', 22, 'l', 6), text(765, 375, 'of $3\\,$GW: $0.5\\%$', 'ink', 19, 'l', 7), text(780, 412, '$=15\\,$MW', 'gold', 26, 'l', 7)] },
        { k: 'q', q: 'The decay heat is $15\\,\\text{MW}$ and the pumps have failed. To boil away $1\\,\\text{kg}$ of boiling water takes $2.26\\,\\text{MJ}$. How much water is lost each second?', qn: 'The decay heat is fifteen megawatts, and the pumps have failed. Each kilogram of boiling water takes two point two six megajoules to boil away. How much is lost each second?',
          o: ['$0.15\\,\\text{kg}$', '$6.6\\,\\text{kg}$', '$34\\,\\text{kg}$', '$1300\\,\\text{kg}$'], c: 1, a: '$\\dfrac{15}{2.26}=6.6\\,\\text{kg}$ a second', w: ['Joules a second over joules a kilogram', 'That is over $500$ tonnes a day', '$0.15$ has it upside down; $34$ multiplies', '$1300$ is for full power, $3\\,\\text{GW}$'],
          an: 'Six point six kilograms. Power over energy per kilogram. Over five hundred tonnes a day, just to stand still. A has it upside down, and D is for full power.' } ] },

      { t: 'Small suns', sub: 'Joining instead of splitting', s: [
        { k: 'draw', h: 'Two heavy hydrogens',
          n: "You can also go the other way, and join light nuclei. Take deuterium and tritium, two heavy kinds of hydrogen. Both are positive, so they push each other away. Only at over a hundred million degrees are they fast enough to touch. Then they join. Out come helium and a neutron, and seventeen point six mega electron volts. For each kilogram, that's four times as much as fission gives.",
          items: (() => { const nuc = (X, Y, L, at, o) => L.map(([a, b, f]) => ball(`${X}+${a}`, `${Y}+${b}`, 21, f, at, o)), P = '#f6a58a', N = '#8cc8ff', a = '(250+110*(1-cos(0.9*t))/2)', b = '(710-110*(1-cos(0.9*t))/2)';
            return [...nuc(a, 300, [[-14, 0, P], [16, 6, N]], 1, { until: 4 }), ...nuc(b, 300, [[-14, 12, N], [0, -14, P], [16, 10, N]], 1, { until: 4 }), text(250, 395, 'deuterium', 'ink', 22, 'c', 1, { until: 4 }), text(710, 395, 'tritium', 'ink', 22, 'c', 1, { until: 4 }), arr(215, 245, 130, 245, 'rose', 2, { until: 4, w: 4 }), arr(745, 245, 830, 245, 'rose', 2, { until: 4, w: 4 }), text(480, 155, 'pushed apart', 'rose', 21, 'c', 2, { until: 3 }), text(480, 155, 'over $10^8$ degrees', 'gold', 24, 'c', 3, { until: 4 }),
              ...nuc('(480-120*(1-exp(-0.8*t)))', 300, [[-15, -12, P], [15, -12, N], [-15, 14, N], [15, 14, P]], 4), ball('480+290*(1-exp(-0.8*t))', 300, 21, N, 4), text(360, 375, 'helium', 'ink', 22, 'c', 5), text(770, 375, 'neutron', 'ink', 22, 'c', 5), text(480, 490, 'protons rose, neutrons blue', 'dim', 18, 'c', 1), text(480, 185, '$17.6\\,$MeV, $4\\times$ fission for each kilogram', 'gold', 24, 'c', 6)]; })() },
        { k: 'q', q: 'The $17.6\\,\\text{MeV}$ is shared by a helium nucleus (mass $4$) and a neutron (mass $1$), which start almost at rest. The neutron gets', qn: 'Helium, of mass four, and a neutron, of mass one, share the seventeen point six. Before, everything was almost at rest. How much does the neutron get?',
          o: ['$3.5\\,\\text{MeV}$', '$8.8\\,\\text{MeV}$', '$14.1\\,\\text{MeV}$', '$16.6\\,\\text{MeV}$'], c: 2, a: '$\\tfrac45\\times17.6=14.1\\,\\text{MeV}$', w: ['Total momentum is almost zero: equal and opposite $p$', '$K=\\dfrac{p^2}{2m}$: four times lighter, four times the energy', '$3.5$ shares by mass, the wrong way round', '$8.8$ takes equal momenta for equal energies; $16.6$ squares the $4$'],
          an: 'Fourteen point one. The two fly apart with equal momenta, and kinetic energy is p squared over two m, so the lighter one gets four times as much. A has it upside down.' },
        { k: 'draw', h: 'A bottle with no walls',
          n: "What could hold something that hot? No wall. But the particles are charged, and a magnetic field makes charges circle. So bend the field into a ring, and they spiral round and round, and never meet the wall. That is a tokamak. The neutron has no charge. It ignores the magnet, and flies straight out. A thick blanket has to catch it, and that's where you collect the heat.",
          items: [{ t: 'circle', x: 370, y: 312, r: 184, col: 'ink', w: 4, at: 3 }, { t: 'circle', x: 370, y: 312, r: 74, col: 'ink', w: 4, at: 3 }, { t: 'circle', x: 370, y: 312, r: 130, col: 'rgba(246,165,138,.13)', w: 68, at: 3, dur: 1.5 },
            { t: 'path', pts: Array.from({ length: 401 }, (_, i) => { const a = i / 200 * PI, R = 130 + 28 * Math.cos(10 * a); return [370 + R * Math.cos(a), 312 - R * Math.sin(a)]; }), col: 'rgba(246,165,138,.6)', w: 2, at: 3, dur: 3 },
            ...[0, 1, 2].map(k => ({ t: 'mover', x: `370+(130+28*cos(4*t))*cos(0.4*t+${(k * PI * .6).toFixed(4)})`, y: `312-(130+28*cos(4*t))*sin(0.4*t+${(k * PI * .6).toFixed(4)})`, r: 8, col: 'rose', at: 3.3 })),
            text(370, 312, 'from above', 'dim', 19, 'c', 4), { t: 'circle', x: 370, y: 312, r: 201, col: 'rgba(78,156,108,.75)', w: 20, at: 7, dur: 1.4 }, text(645, 455, 'blanket', 'green', 21, 'l', 7),
            { t: 'line', x1: 470, y1: 230, x2: 528, y2: 182, col: 'blue', w: 2, dash: [5, 6], at: 6 }, { t: 'mover', x: `470+${MOD('(50*t)', 58)}`, y: `230-${MOD('(50*t)', 58)}*0.828`, r: 9, col: 'blue', at: 6, dur: .2 }, text(645, 165, 'neutron: straight out', 'blue', 21, 'l', 6), text(645, 290, 'charged nuclei: held', 'rose', 21, 'l', 3)] },
        { k: 'eq', h: 'The price of a flame', lines: ['n\\,T\\,\\tau>3\\times10^{21}\\ \\text{keV s m}^{-3}', '\\text{best near }T\\approx15\\ \\text{keV}\\quad(170\\text{ million degrees})'], box: 0, at: [1, 3], note: '$n$: nuclei per $\\text m^3$. $T$: temperature as an energy. $\\tau$: how long the heat is held.',
          n: 'When does such a fire keep itself hot? Lawson worked it out: density, times temperature, times the time it holds its heat, must be large enough. So hold thin gas for long, or something very dense for an instant. The best temperature is about fifteen kilo electron volts, a hundred and seventy million degrees.' },
        { k: 'q', q: 'At $T=15\\,\\text{keV}$: a tokamak has $n=10^{20}$ per $\\text m^3$, and a pellet squeezed by lasers has $n=10^{32}$. Find the time each must hold its heat.', qn: 'At fifteen kilo electron volts, a tokamak has ten to the twenty nuclei per cubic metre. A pellet squeezed by lasers has ten to the thirty two. How long must each hold its heat?',
          a: '$2\\,\\text s$, and $2\\times10^{-12}\\,\\text s$', w: ['$\\tau>\\dfrac{3\\times10^{21}}{15\\times10^{20}}=2\\,\\text s$', '$10^{12}$ times as dense: $10^{12}$ times shorter', 'The pellet burns before it has time to fly apart', 'Keep $T$ in keV: the constant has keV in it'],
          an: 'Two seconds for the tokamak. The pellet is a trillion times as dense, so a trillion times less: two millionths of a millionth of a second. It burns before it has time to fly apart.' },
        { k: 'draw', h: 'More out than in, sort of',
          n: 'On the fifth of December, twenty twenty two, in California, it worked. Two point zero five megajoules of laser light went into a pellet. Three point one five megajoules of fusion energy came out. More out than in, for the first time. Now the small print. To make that light, the lasers had taken about three hundred megajoules from the socket. A great day for physics, and not yet a power station.',
          items: [{ t: 'chart', x: 110, y: 150, w: 320, h: 290, vals: [2.05, 3.15], labels: ['laser light in', 'fusion out'], cols: ['blue', 'gold'], max: 3.5, unit: ' MJ', dp: 2, px: 19, at: 1, dur: 2.5 }, { t: 'chart', x: 540, y: 150, w: 360, h: 290, vals: [300, 2.05, 3.15], labels: ['from the socket', 'light', 'fusion'], cols: ['rose', 'blue', 'gold'], max: 320, unit: '', dp: 0, px: 19, at: 5 }, text(270, 502, 'what made the news', 'ink', 21, 'c', 3), text(720, 502, 'the whole bill, in MJ', 'ink', 21, 'c', 5)] } ] },

      { t: 'Your turn', sub: 'A reactor from start to slip', s: [
        { k: 'xq', ctx: 'A research reactor gives $20\\,\\text{MW}$ of heat. Each fission gives $200\\,\\text{MeV}=3.2\\times10^{-11}\\,\\text J$. A round takes $10^{-4}\\,\\text s$, or $0.085\\,\\text s$ with the late neutrons ($0.65\\%$).',
          ctxn: 'A research reactor gives twenty megawatts of heat. Each fission gives three point two times ten to the minus eleven joules. One round takes a ten thousandth of a second, or zero point zero eight five on average with the late neutrons, which are zero point six five percent of all.',
          fig: [rect(620, 392, 270, 124, 'blue', WATER), ...fuel(701, 440, 62, 5, 27), { t: 'line', x1: 728, y1: 372, x2: 728, y2: 428, col: 'green', w: 8 }, { t: 'line', x1: 782, y1: 372, x2: 782, y2: 428, col: 'green', w: 8 }, text(648, 372, '20 MW', 'gold', 20)],
          parts: [
            { q: 'How many nuclei split each second?', m: 2, a: ['M1 $\\dfrac{20\\times10^6}{3.2\\times10^{-11}}$', 'A1 $6.3\\times10^{17}$ per second'], an: 'Power over energy each: six point three times ten to the seventeen a second.' },
            { q: 'Rods in: $k=0.9995$. Time for the power to fall by $e$?', qn: 'The rods go in a little, and k is zero point nine nine nine five. In what time does the power fall by a factor of e?', m: 2, a: ['M1 $\\dfrac{\\bar\\ell}{1-k}=\\dfrac{0.085}{0.0005}$, with the late ones', 'A1 about $170\\,\\text s$'], an: 'Use the average with the late neutrons: zero point zero eight five over zero point zero zero zero five. About a hundred and seventy seconds, nearly three minutes.' },
            { q: 'A fault: $k=1.010$. Show that the prompt neutrons are enough. Time for a factor $e$?', qn: 'A fault makes k one point zero one. Show that the prompt neutrons alone are now enough, and find the time for a factor of e.', m: 3, a: ['M1 Prompt ones only: $0.9935\\times1.010=1.0034$', 'B1 above $1$: the chain no longer waits for the late ones', 'A1 $\\dfrac{10^{-4}}{0.0034}=0.03\\,\\text s$'], w: 'Using $0.085\\,\\text s$ here gives a comfortable $8.5\\,\\text s$, and it is wrong.',
              an: 'Count only the prompt neutrons: zero point nine nine three five times one point zero one is one point zero zero three four. That is above one, so the chain no longer waits for the late ones. The short round time rules: about three hundredths of a second. With the average you would get a comfortable eight and a half seconds. That mistake kills.' } ] },
        { k: 'sum', p: ['Fission: the halves are $0.2\\,\\mathrm u$ lighter, about $200\\,\\text{MeV}$', 'Slow neutrons hit better; the moderator helps the chain', '$k$ decides: growth $e^{(k-1)t/\\ell}$', '$0.65\\%$ come late: steerable while $k<1.0065$', 'The chain stops in seconds, the decay heat does not', 'Fusion: $nT\\tau>3\\times10^{21}\\,\\text{keV s m}^{-3}$; the neutron takes $\\tfrac45$'],
          n: 'So a drop tears, and its halves weigh less than before. Slow neutrons keep the chain going, and k says which way. Seven late ones in a thousand give us time to steer. When it stops, the heat stays. And joining nuclei gives even more, if you can hold them for two seconds.' } ] },
    ],
  });
})();
