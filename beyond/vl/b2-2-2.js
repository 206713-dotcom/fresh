// BPhO Round 2, 2.2: rolling and angular momentum. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: wheels blue, threads and velocities gold, forces and blows rose, the chosen axis red, spin violet, second bodies green.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o);
  const O = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, BLUE = 'rgba(140,200,255,.22)', GOLD = 'rgba(232,189,98,.45)', deg = e => `57.2958*(${e})`;
  // a reel: rims, spokes so that you can see it turn, and the thread in the middle
  const reel = (x, y, R, r, rot, at, o) => art(x, y, [{ d: O(R), fill: BLUE, col: 'blue' }, { d: O(r), fill: GOLD, col: 'gold' }, { d: `M0 ${-R}V${-r}M0 ${r}V${R}M${-R} 0H${-r}M${r} 0H${R}`, col: 'blue' }, { d: O(5), fill: 'ink', col: 'ink' }], at, Object.assign({ rot }, o));
  const wheel = (x, y, R, rot, at, o) => art(x, y, [{ d: O(R), fill: (o && o.fl) || BLUE, col: (o && o.c) || 'blue' }, { d: `M0 ${-R}V${R}M${-R} 0H${R}`, col: (o && o.c) || 'blue', w: 2 }, { d: O(4), fill: 'ink', col: 'ink' }], at, Object.assign({ rot }, o));
  const HAND = [{ d: 'M-2 -14H24Q38 -14 38 0Q38 14 24 14H-2Q-10 14 -10 6V-6Q-10 -14 -2 -14Z', fill: '#e6bd98', col: '#8a5a34' }, { d: 'M4 -5H20M4 4H20', col: '#8a5a34', w: 2 }], hand = (x, y, at, o) => art(x, y, HAND, at, o);
  // the opening: the reel (rims 90, middle 54) comes to the hand, which goes at 0.4 of its speed; pulled at 75 degrees it rolls away
  const A = mn(L(6.5), 5), D1 = `(9*${A}^2)`, D2 = `(5*${A}^2)`, LEN = `(150+0.6*${D2})`;
  // the line of the thread, turned up from level (reel at 330, 330; rims 130, middle 78)
  const th = (a, b, w) => `(${a}+${mn(`${w}*t`, b - a)})`, pull = (q, at, o) => [line(`330+78*sin(${q})-170*cos(${q})`, `330+78*cos(${q})+170*sin(${q})`, `330+78*sin(${q})`, `330+78*cos(${q})`, 'red', at, Object.assign({ dash: [7, 6], w: 2.2, dur: .2 }, o)), arrow(`330+78*sin(${q})`, `330+78*cos(${q})`, `330+78*sin(${q})+220*cos(${q})`, `330+78*cos(${q})-220*sin(${q})`, 'gold', at, Object.assign({ w: 5, dur: .2 }, o))];
  // a painted dot on a rolling wheel: radius 85, 100 pixels a second
  const W = L(7.2), cyc = Array.from({ length: 121 }, (_, i) => { const p = i / 120 * 7.2 * 100 / 85; return [110 + 85 * (p - Math.sin(p)), 345 + 85 * Math.cos(p)]; });
  // the yo-yo: axle 10, body 70, so it falls at g/25.5
  const Y = mn(L(6), 5), DY = `(8*${Y}^2)`;
  // pellet and rod: the hit after 1.5 seconds, then up to 70 degrees and back
  const P = L(6), phi = `(1.222*sin(0.698*${mx(`${P}-1.5`, 0)}))`, PX = mn(`-60+300*${P}/1.5-300+60`, 0);
  // three free rods struck at the middle, at two thirds and at the end
  const K = mn(L(4.4), 3.4), rod = (x0, w, at) => line(`${x0}+14*${K}-100*sin(${w}*14*${K})`, `290-100*cos(${w}*14*${K})`, `${x0}+14*${K}+100*sin(${w}*14*${K})`, `290+100*cos(${w}*14*${K})`, 'blue', at, { w: 9, dur: .2 });
  // the skid: 110 pixels a second falling to 5/7 of it in three seconds
  const S = L(7), s1 = mn(S, 3), s2 = mx(`${S}-3`, 0), SX = `(80+110*${s1}-5.238*${s1}^2+78.57*${s2})`, SR = deg(`(13.095*${s1}^2+78.57*${s2})/40`);
  // the core: the radius goes as one over the root of (1 + 1.5 t), so the spin grows as 1 + 1.5 t
  const C = mn(L(8), 4.8), CS = `(1/sqrt(1+1.5*${C}))`, CR = `(24*(${C}+0.75*${C}^2)+196.8*${mx(`${L(8)}-4.8`, 0)})`;
  // two wheels that rub for three seconds
  const U = L(7), u1 = mn(U, 3), u2 = mx(`${U}-3`, 0), R1 = `(150*(${u1}-${u1}^2/12)+75*${u2})`, R2 = `(0-150*${u1}^2/12-75*${u2})`;

  BVL.add('b2-2-2', {
    title: 'Rolling and angular momentum',
    intro: 'Pull a cotton reel by its thread and it comes to you. Pull more steeply and it runs away. The idea that explains it also does yo-yos, pellets that hit rods, doors that hurt and stars that spin.',
    chapters: [
      { t: 'The reel that comes when you call', sub: 'And then runs away', s: [
        { k: 'draw', h: 'Pull the thread, gently',
          n: "Here's a cotton reel. The thread comes off the bottom. You pull it to the right. Surely it unwinds, and rolls away to the left. Watch. It comes to you! It even winds up its own thread, and catches up with your hand. Now pull the same thread steeply upwards. Off it goes, the other way. Same reel, same thread. So what decides?",
          items: [
            line(40, 430, 920, 430, 'dim', 0), reel(200, 340, 90, 54, '0*t', 0, { until: 4 }), line(200, 394, 560, 394, 'gold', 1, { w: 3.4, until: 4 }), hand(560, 394, 2, { until: 4 }),
            reel(`200+${D1}`, 340, 90, 54, deg(`${D1}/90`), 4, { until: 7, dur: .2 }), line(`200+${D1}`, 394, `560+0.4*${D1}`, 394, 'gold', 4, { w: 3.4, until: 7, dur: .2 }), hand(`560+0.4*${D1}`, 394, 4, { until: 7, dur: .2 }),
            reel(`560-${D2}`, 340, 90, 54, deg(`0-${D2}/90`), 7, { dur: .2 }), line(`612.2-${D2}`, 354, `612.2-${D2}+0.2588*${LEN}`, `354-0.9659*${LEN}`, 'gold', 7, { w: 3.4, dur: .2 }), hand(`612.2-${D2}+0.2588*${LEN}`, `354-0.9659*${LEN}`, 7, { dur: .2 }),
            text(480, 480, 'level pull: it comes', 'gold', 5, { al: 'c', until: 7 }), text(480, 480, 'steep pull: it runs away', 'rose', 8, { al: 'c' }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Solve any rolling body with one equation', 'Use angular momentum when something hits a pivoted body', 'Find the spot where a blow does not hurt the hinge', 'Get the final speed of a skidding ball without using $\\mu$'],
          n: "The answer is one habit, and it solves everything today. Find the force you know least about, and take moments about the place where it acts. Then it's gone." },
      ] },

      { t: 'The point that stands still', sub: 'Rolling without slipping', s: [
        { k: 'draw', h: 'Follow one dot of paint',
          n: "Put a dot of paint on a wheel, and follow it. It goes in arches. Over the top it's fast. At the bottom it comes straight down, stops, and goes straight up again. So the point on the ground is at rest. For that instant the whole wheel turns about it. The centre is one radius away, and goes at v. The top is two away, so it goes at two v. That's why a photo of a moving bike is sharp at the road and blurred at the top.",
          items: [
            line(40, 430, 920, 430, 'dim', 0), wheel(`110+100*${W}`, 345, 85, deg(`100*${W}/85`), 0, { dur: .2, until: 4 }), { t: 'mover', x: `110+100*${W}-85*sin(100*${W}/85)`, y: `345+85*cos(100*${W}/85)`, r: 9, col: 'red', at: 0, until: 4 }, { t: 'path', pts: cyc, col: 'red', w: 2.4, dash: [7, 6], at: 1, dur: 4, until: 4 },
            wheel(400, 310, 120, '0*t', 4), dot(400, 430, 9, 'red', 4), text(400, 466, 'at rest', 'red', 4, { al: 'c' }), arrow(400, 310, 530, 310, 'gold', 6, { w: 5 }), text(544, 310, '$v$', 'gold', 6), arrow(400, 190, 660, 190, 'gold', 7, { w: 5 }), text(674, 190, '$2v$', 'gold', 7), line(400, 430, 660, 190, 'dim', 7, { dash: [6, 6], w: 2 }), text(700, 340, '$v = \\omega R$', 'ink', 6, { px: 28 }) ] },
        { k: 'q', q: 'A heavy stone block rides on round logs, which roll along the ground. Nothing slips. The logs have rolled $3\\,\\text{m}$. The block has moved',
          qn: 'A heavy stone block rides on round logs, which roll along the ground. Nothing slips. The logs have moved on by three metres. How far has the block gone?',
          o: ['$1.5\\,\\text{m}$', '$3\\,\\text{m}$', '$6\\,\\text{m}$', '$3\\pi\\,\\text{m}$'], c: 2, a: '$2\\times3 = 6\\,\\text{m}$',
          fig: [ line(570, 430, 930, 430, 'dim'), wheel(660, 385, 45, `${deg(`12*${L(8)}/45`)}`), wheel(800, 385, 45, `${deg(`12*${L(8)}/45`)}`), art(730, 300, [{ d: 'M-125 -60H125V40H-125Z', fill: 'rgba(240,244,232,.2)', col: 'ink' }]), arrow(690, 290, 790, 290, 'gold', undefined, { w: 5 }) ],
          w: ['The block sits on the tops of the logs', 'The top goes at $2v$', 'So logs drop out behind, and are carried to the front'],
          an: "Six metres. The block sits on the tops, and the tops go at twice the speed. So the logs keep dropping out at the back." },
        { k: 'eq', h: 'The price of turning', lines: ['I = kMR^2', 'K = \\tfrac12Mv^2+\\tfrac12I\\omega^2 = \\tfrac12(1+k)Mv^2', 'a = \\dfrac{g\\sin\\theta}{1+k}'], box: 1, at: [0, 2, 3],
          note: '$k$: hoop $1$, solid cylinder $\\tfrac12$, solid ball $\\tfrac25$. The friction acts on a point at rest, so it does no work.',
          n: "Write the moment of inertia as k M R squared. A hoop has k equal to one, a solid cylinder one half, a solid ball two fifths. Then the energy is a half, times one plus k, times M v squared. So down a slope, it's slower by one plus k. And the friction? It acts on a point at rest. It does no work at all." },
      ] },

      { t: 'Put the axis where it hurts', sub: 'The reel, solved', s: [
        { k: 'draw', h: 'Which side of P?',
          n: "Back to the reel. The ground can push on it in ways we don't know, but only at P. So take moments about P. Pull level, and the line of the thread passes above P. That tips the reel towards your hand. Now raise your hand, slowly. The line sinks, until it goes straight through P. No moment! It won't roll either way. Raise it more, and the line passes on the other side. Now it rolls away.",
          items: [
            line(60, 460, 600, 460, 'dim', 0), reel(330, 330, 130, 78, '0*t', 0), dot(330, 460, 9, 'red', 1), text(352, 486, '$P$', 'red', 1),
            ...pull('(0*t)', 3, { until: 5 }), ...pull(th(0, .9273, .3), 5, { until: 9 }), ...pull(th(.9273, 1.4, .2), 9),
            text(640, 270, 'line above $P$: it comes', 'gold', 4), text(640, 330, 'line through $P$: no roll', 'ink', 6), text(640, 388, '$\\cos\\theta = \\dfrac rR$', 'ink', 7, { px: 22 }), text(640, 460, 'line beyond $P$: it goes', 'rose', 10) ] },
        { k: 'calc', h: 'A reel with numbers', q: 'A reel has $M = 0.25\\,\\text{kg}$, $R = 40\\,\\text{mm}$, $r = 10\\,\\text{mm}$ and $I = \\tfrac12MR^2$. A level pull of $0.60\\,\\text{N}$ acts on the thread, at the underside. Find the acceleration and the friction.',
          qn: 'A reel has a mass of a quarter of a kilogram. Its rims have a radius of forty millimetres, the middle part ten, and I is a half M R squared. You pull the thread level, at the underside, with zero point six newtons. Find the acceleration, and the friction.',
          fig: [ line(570, 430, 930, 430, 'dim'), reel(720, 325, 105, 26, '0*t'), arrow(720, 351, 890, 351, 'gold', undefined, { w: 5 }), text(890, 322, '$F$', 'gold', undefined, { al: 'c' }), dot(720, 430, 8, 'red', undefined, { step: 0 }), text(720, 458, '$P$', 'red', undefined, { al: 'c', step: 0 }), both(790, 355, 790, 428, undefined, { step: 0 }), text(840, 392, '$R-r$', 'violet', undefined, { al: 'c', step: 0 }), arrow(700, 440, 620, 440, 'rose', undefined, { w: 5, step: 3 }), text(600, 462, '$f$', 'rose', undefined, { step: 3 }) ],
          steps: [
            { s: 'About $P$: $\\tau = F(R-r) = 0.018\\,\\text{N m}$', why: 'friction and normal force act at $P$', n: 'About P, the pull has an arm of R minus r, thirty millimetres. The moment is zero point zero one eight newton metres.' },
            { s: '$I_P = \\tfrac32MR^2 = 6.0\\times10^{-4}\\,\\text{kg m}^2$', why: 'parallel axis theorem', n: 'The moment of inertia about P is three halves of M R squared. Six times ten to the minus four.' },
            { s: '$\\alpha = 30\\,\\text{rad s}^{-2}$, so $a = R\\alpha = 1.2\\,\\text{m s}^{-2}$', why: 'it rolls, so $a = R\\alpha$', n: 'Divide: thirty radians per second squared. Times R, that is one point two metres per second squared, towards you.' },
            { s: '$f = F - Ma = 0.60-0.30 = 0.30\\,\\text{N}$', why: "Newton's second law, now that $a$ is known", n: 'Only now ask about friction. M a is zero point three, and you pull with zero point six. So friction is zero point three, backwards.' } ] },
        { k: 'q', q: 'On another reel $r = \\tfrac12R$. The thread leaves from the underside and is pulled gently at $45^\\circ$ above the table. Which way does it roll?',
          qn: 'On another reel, the middle part has half the radius of the rims. The thread leaves from the underside, and you pull gently at forty five degrees. What does the reel do?',
          o: ['to your hand', 'away from it', 'neither way', 'it depends on $F$'], c: 0, a: 'It rolls towards your hand',
          fig: [ line(570, 430, 930, 430, 'dim'), reel(700, 330, 100, 50, '0*t'), arrow(735.4, 365.4, 890, 210.8, 'gold', undefined, { w: 5 }), line(735.4, 365.4, 800, 365.4, 'dim', undefined, { w: 2, dash: [5, 5] }), { t: 'angle', x: 735.4, y: 365.4, r: 46, a0: 0, a1: .785, col: 'violet' }, text(830, 346, '$45^\\circ$', 'violet') ],
          w: ['$\\cos45^\\circ = 0.71$ is more than $r/R = 0.50$', 'The special angle is $60^\\circ$, and $45^\\circ$ is flatter', '$F$ sets how fast, never which way'],
          an: "Towards your hand. The special angle has a cosine of one half, and that's sixty degrees. Forty five is flatter, so the line still passes above P. Pulling harder changes how fast, not which way." },
      ] },

      { t: 'Rolling down a string', sub: 'The yo-yo', s: [
        { k: 'draw', h: 'The string is the ground',
          n: "Turn the reel by a quarter, and it's a yo-yo. The string hangs still. The axle rolls down it, and the point where the string leaves is at rest. About that point, the weight has an arm of only r, the axle's radius. But the moment of inertia belongs to the whole wide body. So it comes down like a lift.",
          items: [
            line(200, 112, 360, 112, 'ink', 0, { w: 5 }), line(290, 112, 290, `200+${DY}`, 'gold', 0, { w: 3.4, dur: .2 }), art(280, `200+${DY}`, [{ d: O(70), fill: BLUE, col: 'blue' }, { d: 'M0 -70V-10M0 10V70M-70 0H-10M10 0H70', col: 'blue', w: 2 }, { d: O(10), fill: 'gold', col: 'gold' }], 0, { rot: deg(`0-${DY}/10`), dur: .2 }), dot(290, `200+${DY}`, 6, 'red', 2), arrow(280, `270+${DY}`, 280, `320+${DY}`, 'rose', 3, { w: 5, dur: .3 }),
            text(470, 170, 'red: at rest, so the axis', 'red', 2), text(470, 225, 'moment: $mg\\,r$', 'rose', 3), text(470, 280, 'inertia: $I + mr^2$', 'blue', 4), text(470, 350, '$a = \\dfrac{g}{1+I/mr^2}$', 'gold', 5, { px: 28 }) ] },
        { k: 'calc', h: 'How slow is a yo-yo?', q: 'A yo-yo is a uniform disc of radius $35\\,\\text{mm}$ and mass $50\\,\\text{g}$ on an axle of radius $5.0\\,\\text{mm}$. It falls $0.80\\,\\text{m}$. Find its acceleration, the time and its spin at the bottom.',
          qn: 'A yo-yo is a uniform disc with a radius of thirty five millimetres, on an axle of five. It falls zero point eight metres. Find its acceleration, the time, and how fast it spins at the bottom.',
          fig: [ line(680, 130, 820, 130, 'ink', undefined, { w: 5 }), line(762, 130, 762, 300, 'gold', undefined, { w: 3.4 }), wheel(750, 300, 84, '0*t'), dot(750, 300, 12, 'gold'), dot(762, 300, 5, 'red'), arrow(750, 390, 750, 450, 'rose', undefined, { w: 5 }), text(766, 436, '$mg$', 'rose') ],
          steps: [
            { s: '$\\dfrac{I}{mr^2} = \\dfrac12\\left(\\dfrac{35}{5.0}\\right)^2 = 24.5$', why: '$I = \\tfrac12mR^2$: the mass cancels', n: 'I over m r squared is a half of seven squared. Twenty four and a half. The mass has gone already.' },
            { s: '$a = \\dfrac{9.81}{25.5} = 0.385\\,\\text{m s}^{-2}$', why: 'one for falling, $24.5$ for spinning', n: 'So g is divided by twenty five and a half. Zero point three eight five.' },
            { s: '$t = \\sqrt{\\dfrac{2(0.80)}{0.385}} = 2.04\\,\\text{s}$', why: 'constant acceleration from rest', n: "That takes two seconds. A stone does it in zero point four." },
            { s: '$\\omega = \\dfrac{at}{r} = 157\\,\\text{rad s}^{-1}$', why: '$25$ turns every second', n: 'Speed over axle radius gives a hundred and fifty seven radians a second. Twenty five turns every second. Nearly all the energy is in there, and it takes the yo-yo back up.' } ] },
        { k: 'q', q: 'Two equal tins of soup roll down a slope from rest. One soup is runny, the other is frozen solid. Which tin wins?',
          o: ['the frozen one', 'the runny one', 'neither of them', 'the slope decides'], c: 1, a: 'The runny one',
          fig: [ { t: 'path', pts: [[580, 240], [930, 420], [580, 420]], close: true, fill: 'rgba(240,244,232,.1)', col: 'ink' }, wheel(634, 222, 42, '0*t', undefined, { c: 'gold', fl: 'rgba(232,189,98,.3)' }), wheel(754, 284, 42, '0*t'), text(634, 158, 'runny', 'gold', undefined, { al: 'c' }), text(770, 222, 'frozen', 'blue', undefined, { al: 'c' }) ],
          w: ['Runny soup slides down without having to turn', 'Less energy goes into turning: a smaller $k$', 'Mass and slope cancel in the comparison'],
          an: "The runny one. The frozen soup has to turn with the tin. Runny soup mostly just comes along for the ride, so less energy goes into turning. A smaller k." },
      ] },

      { t: 'When something hits', sub: 'Angular momentum', s: [
        { k: 'draw', h: 'A pellet and a hanging rod',
          n: "A rod hangs from a pivot. A pellet hits it, and stays in. Is momentum conserved? No. The pivot pushes back, and you don't know how hard. So put the axis there. About the pivot, that push has no moment. What the pellet brings is m v, times its distance from the pivot. That's angular momentum. Afterwards it's I omega. Same number. Then, and only then, use energy for the swing.",
          items: [
            line(210, 130, 330, 130, 'ink', 0, { w: 5 }), line(270, 130, 270, 430, 'blue', 0, { w: 9, until: 1 }), line(270, 130, `270+300*sin(${phi})`, `130+300*cos(${phi})`, 'blue', 1, { w: 9, dur: .2 }), dot(270, 130, 9, 'red', 0), dot(`270+${PX}+300*sin(${phi})-12*cos(${phi})`, `130+300*cos(${phi})+12*sin(${phi})`, 8, 'gold2', 1, { dur: .1 }),
            text(570, 150, 'pivot: unknown push', 'rose', 4), text(570, 190, 'so the axis goes here', 'red', 5), both(190, 134, 190, 430, 7), text(176, 280, '$d$', 'violet', 7, { al: 'r' }), text(570, 260, 'before: $L = mvd$', 'gold', 7), text(570, 310, 'after: $L = I\\omega$', 'blue', 9), text(570, 380, 'hit: $L$ is conserved', 'ink', 10), text(570, 420, 'swing: energy is conserved', 'ink', 11) ] },
        { k: 'calc', h: 'How far does it swing?', q: 'A uniform rod of $0.90\\,\\text{kg}$ and $0.80\\,\\text{m}$ hangs from its top. A $6.0\\,\\text{g}$ pellet at $200\\,\\text{m s}^{-1}$ hits its lowest end and stays in. Find the angle of the swing.',
          qn: 'A uniform rod, zero point nine kilograms and zero point eight metres long, hangs from its top. A six gram pellet, at two hundred metres per second, hits the bottom end and stays in. How far does it swing?',
          fig: [ line(600, 140, 720, 140, 'ink', undefined, { w: 5 }), line(660, 140, 660, 420, 'dim', undefined, { dash: [7, 6] }), line(660, 140, 923, 236, 'blue', undefined, { w: 9 }), dot(660, 140, 8, 'red'), dot(918, 234, 9, 'gold2'), { t: 'angle', x: 660, y: 140, r: 80, a0: -Math.PI / 2, a1: -.35, col: 'violet' }, text(730, 232, '$\\phi$', 'violet'), arrow(575, 412, 645, 412, 'gold2', undefined, { w: 4 }), text(600, 440, '$mv$', 'gold2', undefined, { al: 'c' }) ],
          steps: [
            { s: '$L = mvd = (0.0060)(200)(0.80) = 0.96$', why: 'about the pivot, in $\\text{kg m}^2\\,\\text{s}^{-1}$', n: 'The pellet brings m v d. Zero point nine six.' },
            { s: '$I = \\tfrac13ML^2+md^2 = 0.196\\,\\text{kg m}^2$', why: 'the pellet hardly matters here', n: 'The moment of inertia is a third of M L squared, plus the pellet. Zero point one nine six.' },
            { s: '$K = \\dfrac{L^2}{2I} = 2.35\\,\\text{J}$', why: 'the pellet came with $120\\,\\text{J}$', n: 'The kinetic energy is L squared over two I. Two point three five joules. The pellet came with a hundred and twenty. The rest is heat.' },
            { s: '$(0.365)(9.81)(1-\\cos\\phi) = 2.35$', why: '$0.365 = 0.90\\times0.40+0.0060\\times0.80$', n: 'Now energy. The middle of the rod is zero point four down, and the pellet zero point eight. Each rises by that, times one minus cos phi.' },
            { s: '$\\cos\\phi = 0.34,\\quad \\phi = 70^\\circ$', why: 'not $90^\\circ$: it swings back', n: 'Cos phi is zero point three four. The rod swings up to seventy degrees.' } ] },
        { k: 'tip', warn: true, h: 'The two conservations that fail', wrong: 'Momentum: $mv = (M+m)V$. Energy: $\\tfrac12mv^2 = \\tfrac12I\\omega^2$.',
          p: 'The pivot pushes, so momentum is not conserved. The pellet tears its way in, so energy is not conserved. In the hit, only $L$ about the pivot survives.',
          n: "Here's where marks go to die. The pivot pushes, so momentum isn't conserved in the hit. The pellet tears its way in, so energy isn't either. Only the angular momentum about the pivot survives.", strikeAt: 1 },
        { k: 'draw', h: 'Where would you like to be hit?',
          n: "Three rods lie on ice, and each gets the same sharp knock. The first, in its middle. It slides off, and doesn't turn. The third, at its far end. It spins, and its top jumps backwards. So somewhere between the two, the top does nothing at all. For a uniform rod that's two thirds of the way down. Hit a ball with that spot of the bat, and your hands feel nothing. Miss it, and they sting.",
          items: [
            ...[[170, 0], [460, .01], [750, .03]].flatMap(([x, w], i) => [rod(x, w, 0), line(x - 40, 190, x + 90, 190, 'dim', 0, { w: 1.4, dash: [5, 6] })]), arrow(90, 290, 155, 290, 'rose', 1, { w: 6 }), arrow(380, 323, 445, 323, 'rose', 5, { w: 6 }), arrow(670, 388, 735, 388, 'rose', 3, { w: 6 }),
            text(190, 440, 'middle: no turn', 'ink', 2, { al: 'c', px: 18 }), text(770, 440, 'end: top goes back', 'ink', 4, { al: 'c', px: 18 }), text(480, 440, 'two thirds: top rests', 'gold', 6, { al: 'c', px: 18 }), text(480, 496, 'centre of percussion: $x_0 = \\dfrac{I}{Mh}$', 'gold', 7, { al: 'c', px: 22 }) ] },
        { k: 'q', q: 'A uniform door is $0.90\\,\\text{m}$ wide. Where should a stop be put so that a slammed door gives its hinges no sideways blow?',
          qn: 'A uniform door is ninety centimetres wide. How far from the hinges should you put a stop, so that a slammed door gives the hinges no sideways blow?',
          o: ['at $0.45\\,\\text{m}$', 'at $0.52\\,\\text{m}$', 'at $0.90\\,\\text{m}$', 'at $0.60\\,\\text{m}$'], c: 3, a: '$\\tfrac23\\times0.90 = 0.60\\,\\text{m}$',
          fig: [ dot(590, 330, 9, 'red'), line(590, 330, 910, 330, 'blue', undefined, { w: 12 }), { t: 'angle', x: 590, y: 330, r: 250, a0: 0, a1: .8, col: 'dim' }, art(803, 358, [{ d: O(17), fill: 'rgba(246,165,138,.5)', col: 'rose' }]), both(590, 400, 803, 400), text(696, 428, '?', 'violet', undefined, { al: 'c', px: 26 }) ],
          w: ['From above, a door is a rod on a pivot', '$x_0 = \\dfrac{\\frac13Mw^2}{M\\cdot\\frac12w} = \\tfrac23w$', 'At the edge the hinges take half as much as the stop'],
          an: 'Sixty centimetres. From above, a door is a rod on a pivot. So two thirds again. With the stop at the outer edge, the hinges take half the blow.' },
      ] },

      { t: 'The skid', sub: 'From sliding to rolling', s: [
        { k: 'draw', h: 'A ball that starts without spin',
          n: "Hit a snooker ball through its centre. It starts at v nought, with no spin, so it slides. Friction holds it back, and v falls. The same friction turns it, and R omega climbs. When the two lines meet, nothing slips any more. Friction goes home. From there it simply rolls. So where do they meet?",
          items: [
            line(40, 226, 920, 226, 'dim', 0), wheel(80, 186, 40, '0*t', 0, { until: 1 }), wheel(SX, 186, 40, SR, 1, { dur: .2 }), { t: 'graph', x: 150, y: 290, w: 560, h: 180, xr: [0, 7], yr: [0, 125], at: 1 }, text(735, 470, 'time', 'dim', 1, { px: 18 }), text(166, 270, 'speed', 'dim', 1, { px: 18 }),
            line(150, 311.6, `150+80*${s1}`, `311.6+15.09*${s1}`, 'gold', 1, { w: 4, dur: .1, until: 4 }), line(150, 470, `150+80*${s1}`, `470-37.71*${s1}`, 'violet', 1, { w: 4, dur: .1, until: 4 }), line(150, 311.6, 390, 356.9, 'gold', 4, { w: 4, dur: .1 }), line(150, 470, 390, 356.9, 'violet', 4, { w: 4, dur: .1 }), line(390, 356.9, 700, 356.9, 'green', 4, { w: 4 }),
            text(136, 311, '$v_0$', 'gold', 2, { al: 'r' }), text(290, 308, '$v$', 'gold', 2), text(300, 440, '$R\\omega$', 'violet', 3), dot(390, 356.9, 7, 'red', 4), text(560, 332, 'rolling', 'green', 6, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'One line, no $\\mu$', lines: ['L_{\\text{before}} = mv_0R', 'L_{\\text{after}} = mvR + I\\omega = (1+k)\\,mvR', 'v = \\dfrac{v_0}{1+k} = \\tfrac57v_0'], box: 2, at: [4, 5, 6],
          note: 'Axis: a line along the table. Friction acts along it, and so has no moment about it.',
          n: "Use the habit. What do we know least about? Friction. So take a line along the table as the axis. Before, there's m v nought R. After, there's m v R, plus the spin. So v is v nought over one plus k. For a ball, five sevenths. Mu only decides how long you wait." },
        { k: 'q', q: 'A solid ball is sent off at $v_0$ with so much backspin that $R\\omega_0 = 5v_0$. When the skid is over, it',
          qn: 'A solid ball is sent off at v nought, with a lot of backspin. R omega is five times v nought. What is it doing when the skid is over?',
          o: ['rolls on at $\\tfrac57v_0$', 'rolls back at $\\tfrac57v_0$', 'stands still', 'rolls back at $5v_0$'], c: 1, a: 'It rolls back at $\\tfrac57v_0$',
          fig: [ line(570, 400, 930, 400, 'dim'), wheel(740, 320, 80, `0-150*t`), arrow(740, 320, 880, 320, 'gold', undefined, { w: 5 }), text(890, 320, '$v_0$', 'gold'), { t: 'angle', x: 740, y: 320, r: 104, a0: 1, a1: 2.5, col: 'violet' }, text(740, 196, '$\\omega_0$', 'violet', undefined, { al: 'c' }) ],
          w: ['$\\tfrac75v = v_0-\\tfrac25(5v_0) = -v_0$', 'So $v = -\\tfrac57v_0$', 'It would stand still for $R\\omega_0 = \\tfrac52v_0$'],
          an: 'It comes back, at five sevenths of v nought. The spin counts two fifths, with a minus sign. One minus two is minus one. Divide by seven fifths. With half of that spin, it would just stop dead.' },
      ] },

      { t: 'Stars, and wheels that rub', sub: 'When L is kept, and when it is not', s: [
        { k: 'draw', h: 'A core collapses',
          n: "A big old star runs out of fuel, and its core falls in. Nothing turns it from outside, so I omega stays the same. I goes as the radius squared. Make it smaller, and it has to spin faster. From two thousand kilometres down to ten, say. That's two hundred times smaller, so forty thousand times faster. A turn that took half an hour now takes forty five thousandths of a second. The energy grew too, by the same factor. Gravity paid for that.",
          items: [
            art(250, 310, [{ d: O(150), fill: 'rgba(232,189,98,.35)', col: 'gold' }, { d: 'M-90 -40a26 20 0 1 0 52 0a26 20 0 1 0 -52 0M30 60a30 22 0 1 0 60 0a30 22 0 1 0 -60 0M40 -80a16 12 0 1 0 32 0a16 12 0 1 0 -32 0', fill: 'rgba(246,165,138,.6)', col: 'rose' }, { d: 'M0 -150V-118M0 118V150M-150 0H-118M118 0H150', col: 'ink' }], 0, { s: CS, rot: CR, dur: .2 }),
            text(520, 160, '$I\\omega$ is constant', 'ink', 1, { px: 24 }), text(520, 215, '$I \\propto R^2$, so $\\omega \\propto \\dfrac1{R^2}$', 'gold', 2, { px: 24 }), text(520, 285, '$2000\\,\\text{km} \\rightarrow 10\\,\\text{km}$', 'ink', 4), text(520, 325, '$200^2 = 40\\,000$ times faster', 'ink', 5), text(520, 365, '$30$ minutes $\\rightarrow$ $0.045\\,\\text{s}$', 'violet', 6), text(520, 430, '$K = \\dfrac{L^2}{2I}$: also $\\times\\,40\\,000$', 'rose', 7) ] },
        { k: 'draw', h: 'Two wheels that rub',
          n: "Now a nasty one. Two equal wheels, each on its own fixed axle. One spins, the other is still. Press the rims together, and wait. In the end they both turn, at half the speed. Opposite ways. So add up the angular momentum. It was I omega. Now it's zero! Where did it go?",
          items: [
            art(270, 300, [{ d: 'M-14 0L-40 190H40L14 0Z', fill: 'rgba(240,244,232,.15)', col: 'dim' }], 0), art(490, 300, [{ d: 'M-14 0L-40 190H40L14 0Z', fill: 'rgba(240,244,232,.15)', col: 'dim' }], 0), line(170, 490, 590, 490, 'dim', 0), wheel(270, 300, 110, '150*t', 0, { until: 3, dur: .2 }), wheel(490, 300, 110, '0*t', 0, { until: 3, fl: 'rgba(159,224,182,.25)', c: 'green' }), wheel(270, 300, 110, R1, 3, { dur: .2 }), wheel(490, 300, 110, R2, 3, { fl: 'rgba(159,224,182,.25)', c: 'green', dur: .2 }),
            text(270, 160, '$\\tfrac12\\omega_0$', 'blue', 4, { al: 'c' }), text(490, 160, '$-\\tfrac12\\omega_0$', 'green', 5, { al: 'c' }), text(630, 250, 'before: $L = I\\omega_0$', 'ink', 7), text(630, 300, 'after: $\\tfrac12I\\omega_0-\\tfrac12I\\omega_0 = 0$', 'rose', 8) ] },
        { k: 'tip', oly: true, h: 'Ask about the axles first',
          p: 'The axles hold the wheels against the friction, and those forces have a moment. So $L$ is not conserved. Use impulses at the rims: $JR_1 = I_1(\\omega_0-\\omega_1)$ and $JR_2 = I_2\\omega_2$, then $R_1\\omega_1 = R_2\\omega_2$.',
          n: "Into the bench, and so into the Earth. Each axle has to hold its wheel against the rubbing, and those forces have a moment. So never just add up I omega. Write the same impulse at both rims, one equation for each wheel, and equal speeds at the end. Two discs on the same axle are different. There, L is kept." },
      ] },

      { t: 'Round 2 practice', sub: 'The hoop that comes back', s: [
        { k: 'tip', h: 'Round 2: name your axis first',
          p: 'Start with one sentence: "Taking moments about the contact point, where friction acts, ..." It tells the marker why friction is missing, and everything after it hangs on that step.',
          n: "For Round Two, name your axis, and say why, before any algebra. Taking moments about the contact point, where friction acts. Now the marker knows why friction never appears." },
        { k: 'xq', ctx: 'A thin hoop is thrown forwards along a level floor at $v_0 = 3.0\\,\\text{m s}^{-1}$ with backspin, $R\\omega_0 = 7.0\\,\\text{m s}^{-1}$. $\\mu = 0.20$, $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'In the style of Round Two. A thin hoop is thrown forwards along a level floor, at three metres per second, with backspin. R omega is seven metres per second. Mu is zero point two.',
          fig: [ line(570, 440, 930, 440, 'dim'), art(740, 360, [{ d: O(80), col: 'blue', w: 6 }, { d: 'M0 -80V-62M0 62V80M-80 0H-62M62 0H80', col: 'blue' }], undefined, { rot: '0-150*t' }), arrow(740, 360, 870, 360, 'gold', undefined, { w: 5 }), text(880, 360, '$v_0$', 'gold'), { t: 'angle', x: 740, y: 360, r: 104, a0: 1, a1: 2.5, col: 'violet' }, text(740, 236, '$\\omega_0$', 'violet', undefined, { al: 'c' }), arrow(725, 454, 650, 454, 'rose', undefined, { w: 5 }), text(636, 470, '$f$', 'rose', undefined, { al: 'r' }) ],
          parts: [
            { q: 'Show that it finally rolls at $v = \\tfrac12(v_0-R\\omega_0)$, and find $v$.', qn: 'Show that it finally rolls at half of v nought minus R omega nought, and find that speed.', m: 4,
              a: ['M1 About a line on the floor friction has no moment: $L$ is conserved', 'M1 Before: $mv_0R-mR^2\\omega_0$', 'A1 After: $mvR+mR^2\\omega = 2mvR$, which gives $v$', 'A1 $v = -2.0\\,\\text{m s}^{-1}$: it comes back'],
              an: 'One mark for the axis and the reason. One for the start, with a minus sign for backspin. One for two m v R at the end, as a hoop has k equal to one. Then half of three minus seven is minus two. It comes back.' },
            { q: 'How far does it get before it turns back?', m: 2,
              a: ['M1 It slows at $\\mu g = 1.96\\,\\text{m s}^{-2}$', 'A1 $s = \\dfrac{v_0^2}{2\\mu g} = 2.3\\,\\text{m}$'],
              an: 'Friction slows it at mu g, the whole way. V squared over two mu g gives two point three metres.' },
            { q: 'What fraction of its kinetic energy is lost?', m: 3,
              a: ['M1 Before: $\\tfrac12m(3.0^2+7.0^2) = 29m$', 'M1 After: $mv^2 = 4.0m$', 'A1 $\\dfrac{25}{29} = 86\\%$'],
              an: 'Before, a half of nine plus forty nine, so twenty nine per kilogram. After, v squared, which is four. So twenty five parts in twenty nine are lost. Eighty six per cent.' } ] },
        { k: 'sum', p: ['Put the axis where the force you know least about acts', 'Rolling: $v = \\omega R$, contact at rest, mass acts like $(1+k)M$', 'Reel: comes if $\\cos\\theta > r/R$', 'Hit on a pivoted body: $L$ about the pivot, then energy', 'No blow at the hinge: $x_0 = I/Mh$', 'Skid: $v = (v_0+kR\\omega_0)/(1+k)$'],
          n: "Let's put it all together. Rolling means the contact point is at rest, so turn about it. In a hit, turn about the pivot. In a skid, about a line on the table. Each time, the force you didn't know has dropped out. And if anybody asks why you're pulling a cotton reel across the kitchen table, you're training." },
      ] },
    ],
  });
})();
