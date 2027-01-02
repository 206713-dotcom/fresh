// BPhO Round 0, 1.1, How Round 0 works, and how to win the hour. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: what is alive green or ink, what is dead dim with a red stroke, the moving thing gold, tests blue.
(function () {
  const PI = Math.PI;
  const cart = (w, h, col) => [{ d: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`, fill: col, col }, { d: `M${-w / 3} 7m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M${w / 3} 7m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0`, fill: 'ink', col: 'ink' }];
  // one of four options as a card, killed at sentence k (a red stroke through it)
  const card = (x, y, w, s, at, kill, o = {}) => [{ t: 'rect', x, y, w, h: o.h || 54, col: o.col || 'dim', at, step: o.s0 }, { t: 'text', x: x + w / 2, y: y + (o.h || 54) / 2, s, al: 'c', px: o.px || 20, at, step: o.s0 },
    ...(kill == null ? [] : [{ t: 'strike', x1: x + 10, y1: y + (o.h || 54) - 8, x2: x + w - 10, y2: y + 8, ...(o.step ? { step: kill } : { at: kill }) }])];
  const loop = T => `(t-${T}*floor(t/${T}))`, min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, max = (a, b) => `((${a}+${b}+abs(${a}-${b}))/2)`;
  const u = loop(5), st = `(0.85*${loop(8)})`, hs = min(`${st}`, '6');   // the stone: 0.85 s of its time for each second of ours
  const zig = (x, y0, y1) => { const P = [[x, y0]]; for (let i = 0; i < 10; i++) P.push([x + (i % 2 ? 14 : -14), y0 + (y1 - y0) * (i + 1) / 11]); P.push([x, y1]); return P; };

  BVL.add('b0-1-1', {
    title: 'How Round 0 works, and how to win the hour',
    intro: 'Twenty-five questions, one hour, no calculator, and nothing taken off for a wrong answer. A plan for the hour, what a guess is really worth, and five tests that throw out wrong options in seconds.',
    chapters: [
      { t: 'A question nobody taught you', sub: 'And how to get it right anyway', s: [
        { k: 'draw', h: 'How fast does a ripple run?',
          n: "Here's a question about something nobody has taught you. Tiny ripples run across a pond, with wavelength lambda. The surface pulls with a tension gamma, in newtons per metre. The water has density rho. So how fast do the ripples go? You get four formulas and no notes. In one minute you'll be certain of the answer, without learning anything about ripples.",
          items: [
            ...Array.from({ length: 41 }, (_, i) => { const x = 80 + i * 20; return { t: 'circle', x, y: `215+20*sin(${(x * 2 * PI / 200).toFixed(3)}-2.2*t)`, r: 5, col: 'blue', fill: 'blue', at: 0, dur: .3 }; }),
            { t: 'arrow', x1: 760, y1: 158, x2: 850, y2: 158, col: 'gold', at: 1 },
            { t: 'brace', x1: 200, y1: 165, x2: 400, y2: 165, at: 1.5 }, { t: 'text', x: 300, y: 143, s: '$\\lambda$', al: 'c', at: 1.5 },
            { t: 'text', x: 80, y: 272, s: 'surface tension $\\gamma$, in $\\text{N m}^{-1}$', col: 'gold', at: 2 }, { t: 'text', x: 600, y: 272, s: 'density $\\rho$, in $\\text{kg m}^{-3}$', col: 'gold', at: 3 },
            ...card(80, 302, 380, '$\\text{A}\\quad \\sqrt{\\dfrac{2\\pi\\gamma}{\\rho\\lambda}}$', 5, null, { h: 88 }), ...card(500, 302, 380, '$\\text{B}\\quad \\sqrt{\\dfrac{2\\pi\\gamma\\lambda}{\\rho}}$', 5.2, null, { h: 88 }),
            ...card(80, 400, 380, '$\\text{C}\\quad \\dfrac{2\\pi\\gamma}{\\rho\\lambda}$', 5.4, null, { h: 88 }), ...card(500, 400, 380, '$\\text{D}\\quad \\sqrt{\\dfrac{\\rho\\lambda}{2\\pi\\gamma}}$', 5.6, null, { h: 88 }) ] },
        { k: 'draw', h: 'Ask the units',
          n: "A speed comes out in metres per second, so that's our test. A newton is a kilogram metre per second squared. So gamma is really kilograms per second squared. Rho times lambda is kilograms per metre squared. Divide, and the kilograms vanish. You're left with metres squared per second squared. That's a speed squared, so take the square root. A passes, and B, C and D all come out as something else. It's the true formula, too. You've just never met.",
          items: [
            { t: 'text', x: 80, y: 130, s: 'wanted: $\\text{m s}^{-1}$', col: 'gold', px: 24, at: 0 },
            { t: 'text', x: 80, y: 200, s: '$\\gamma:\\ \\dfrac{\\text{N}}{\\text{m}} = \\dfrac{\\text{kg m s}^{-2}}{\\text{m}} = \\text{kg s}^{-2}$', px: 24, at: 1.5 },
            { t: 'text', x: 80, y: 285, s: '$\\rho\\lambda:\\ \\text{kg m}^{-3}\\times\\text{m} = \\text{kg m}^{-2}$', px: 24, at: 3 },
            { t: 'text', x: 80, y: 375, s: '$\\dfrac{\\gamma}{\\rho\\lambda} = \\dfrac{\\text{kg s}^{-2}}{\\text{kg m}^{-2}} = \\text{m}^2\\,\\text{s}^{-2}$', px: 24, at: 4 },
            { t: 'text', x: 80, y: 470, s: '$\\sqrt{\\dfrac{\\gamma}{\\rho\\lambda}}:\\ \\text{m s}^{-1}$', px: 26, col: 'green', at: 6 },
            ...[['$\\text{A}\\quad \\sqrt{\\dfrac{2\\pi\\gamma}{\\rho\\lambda}}$'], ['$\\text{B}\\quad \\sqrt{\\dfrac{2\\pi\\gamma\\lambda}{\\rho}}$', '$\\text{m}^2\\,\\text{s}^{-1}$', 7.4], ['$\\text{C}\\quad \\dfrac{2\\pi\\gamma}{\\rho\\lambda}$', '$\\text{m}^2\\,\\text{s}^{-2}$', 7.6], ['$\\text{D}\\quad \\sqrt{\\dfrac{\\rho\\lambda}{2\\pi\\gamma}}$', '$\\text{s m}^{-1}$', 7.8]].flatMap((q, i) => [
              ...card(560, 110 + i * 103, 210, q[0], 0, q[2], { h: 90 }), { t: 'text', x: 790, y: 155 + i * 103, s: q[1] || '$\\text{m s}^{-1}$', col: q[1] ? 'rose' : 'green', at: q[2] || 7 }]),
            { t: 'hl', x: 560, y: 110, w: 210, h: 90, at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Spend one hour on 25 questions without panic', 'Say what a guess is worth', 'Kill options with five quick tests', 'See the trap that was built for you'],
          n: "So you can be right about things you don't know. Today you'll get a plan for the hour, the true value of a guess, and five quick tests that kill wrong answers." },
      ] },

      { t: 'One hour, twenty-five questions', sub: 'What the paper is, and how to walk through it', s: [
        { k: 'draw', h: 'Two minutes twenty-four',
          n: "Round Zero is twenty five multiple-choice questions in one hour. No calculator, one mark each, and nothing taken off for a wrong answer. Share out the hour, and you get two point four minutes a question. Careful: that's two minutes twenty four seconds, because point four of a minute is twenty four seconds. But don't spend it evenly. One question takes forty seconds, the next takes five minutes, and they pay the same. So a question that eats eight minutes has eaten three others.",
          items: [
            { t: 'circle', x: 230, y: 310, r: 150, col: 'ink', w: 3, at: 0 },
            ...Array.from({ length: 12 }, (_, i) => { const a = i * PI / 6; return { t: 'line', x1: 230 + 134 * Math.sin(a), y1: 310 - 134 * Math.cos(a), x2: 230 + 148 * Math.sin(a), y2: 310 - 148 * Math.cos(a), col: 'dim', w: 3, at: 0 }; }),
            { t: 'line', x1: 230, y1: 310, x2: '230+118*sin(0.3*t)', y2: '310-118*cos(0.3*t)', col: 'gold', w: 5, at: 0 }, { t: 'circle', x: 230, y: 310, r: 7, fill: 'gold', col: 'gold', at: 0 },
            { t: 'text', x: 450, y: 135, s: '25 questions, 1 hour', px: 24, at: 0 }, { t: 'text', x: 450, y: 180, s: 'no calculator, no penalty', px: 20, at: 1 },
            { t: 'text', x: 450, y: 250, s: '$\\dfrac{60}{25} = 2.4\\ \\text{min}$', px: 26, at: 2 }, { t: 'text', x: 690, y: 250, s: '$= 2\\ \\text{min}\\ 24\\ \\text{s}$', col: 'gold', px: 26, at: 3 },
            { t: 'rect', x: 450, y: 325, w: 32, h: 34, col: 'green', fill: 'green', at: 5 }, { t: 'text', x: 497, y: 342, s: '40 s: one mark', at: 5 },
            { t: 'rect', x: 450, y: 385, w: 240, h: 34, col: 'gold', fill: 'gold', at: 5.5 }, { t: 'text', x: 705, y: 402, s: '5 min: one mark', at: 5.5 },
            { t: 'rect', x: 450, y: 445, w: 115, h: 34, col: 'rose', at: 6 }, { t: 'rect', x: 565, y: 445, w: 115, h: 34, col: 'rose', at: 6.2 }, { t: 'rect', x: 680, y: 445, w: 115, h: 34, col: 'rose', at: 6.4 },
            { t: 'text', x: 450, y: 505, s: '8 min: three others gone', col: 'rose', at: 6.5 } ] },
        { k: 'draw', h: 'Three passes',
          n: "So walk through it three times. Pass one, until minute thirty: take every question where you can see the road. If you've stared for thirty seconds and there's no road, mark it and move on. Pass two, until minute fifty two: back to the marked ones, most hopeful first. Your head has been chewing on them without telling you. Pass three, the last eight minutes: every question still blank gets an answer. Those times are mine. Practise, and find your own. And check bpho dot org dot uk for this year's rules.",
          items: [
            ...Array.from({ length: 25 }, (_, i) => ({ t: 'circle', x: 120 + i * 30, y: 150, r: 11, col: 'dim', at: 0 })),
            ...[0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14, 15, 17, 19, 20, 23].map((i, k) => ({ t: 'circle', x: 120 + i * 30, y: 150, r: 11, col: 'green', fill: 'green', at: 1 + k * .1 })),
            ...[2, 9, 13, 16, 18, 22].map((i, k) => ({ t: 'circle', x: 120 + i * 30, y: 150, r: 11, col: 'gold', fill: 'gold', at: 3 + k * .15 })),
            ...[6, 21, 24].map((i, k) => ({ t: 'circle', x: 120 + i * 30, y: 150, r: 11, col: 'blue', fill: 'blue', at: 5.3 + k * .2 })),
            { t: 'text', x: 120, y: 190, s: 'the 25 questions', col: 'dim', px: 18, at: 0 },
            { t: 'rect', x: 120, y: 250, w: 360, h: 64, col: 'green', at: 1 }, { t: 'text', x: 300, y: 282, s: 'Pass 1: you see it', al: 'c', col: 'green', at: 1 },
            { t: 'rect', x: 480, y: 250, w: 264, h: 64, col: 'gold', at: 3 }, { t: 'text', x: 612, y: 282, s: 'Pass 2: marked', al: 'c', col: 'gold', at: 3 },
            { t: 'rect', x: 744, y: 250, w: 96, h: 64, col: 'blue', at: 5 }, { t: 'text', x: 792, y: 282, s: 'Pass 3', al: 'c', px: 17, col: 'blue', at: 5 },
            { t: 'text', x: 120, y: 345, s: '0', al: 'c', col: 'dim', at: 1 }, { t: 'text', x: 480, y: 345, s: '30 min', al: 'c', col: 'dim', at: 1 }, { t: 'text', x: 744, y: 345, s: '52', al: 'c', col: 'dim', at: 3 }, { t: 'text', x: 840, y: 345, s: '60', al: 'c', col: 'dim', at: 5 },
            { t: 'mover', x: '120+19*t', y: 236, r: 8, at: 0, until: 8 },
            { t: 'text', x: 120, y: 405, s: 'No road after 30 seconds? Mark it, move on.', px: 22, at: 2 },
            { t: 'text', x: 120, y: 450, s: 'No blanks at the end.', px: 22, at: 5 },
            { t: 'text', x: 120, y: 495, s: "bpho.org.uk has this year's rules", px: 20, col: 'dim', at: 8 } ] },
        { k: 'q', q: 'It is minute 12. You have stared at question 7 for forty seconds and have no way in. What now?', qn: "It's minute twelve. You've stared at question seven for forty seconds, and you have no way in. What now?",
          o: ['Stay until it cracks', 'Mark it and go on to question 8', 'Guess now and never come back', 'Leave it blank for good'], c: 1, a: 'Mark it and go on',
          w: ['Question 8 is worth the same mark, and may take 40 seconds', 'Staying risks three easier marks for one', 'A guess now throws away what pass 2 might find', 'A blank is always worth 0'],
          an: "Mark it and go on. Question eight pays the same, and may take forty seconds. Staying bets three marks on one. Guessing now is better than a blank, but pass two might do better still." },
      ] },

      { t: 'What a guess is worth', sub: 'A quarter, or a half', s: [
        { k: 'draw', h: 'Kill two, and a guess doubles',
          n: "Say you haven't a clue, so you pick one of four at random. One time in four you get the mark. So a blind guess is worth a quarter of a mark. Now kill two options. You haven't solved anything, you've only crossed out two that can't be right. Pick between the two that are left, and your guess is worth a half. Do that on every question and you'd expect twelve and a half marks. Without solving a single one.",
          items: [
            ...card(90, 130, 170, 'A', 0, 3, { h: 90, px: 30 }), ...card(290, 130, 170, 'B', 0, null, { h: 90, px: 30 }), ...card(490, 130, 170, 'C', 0, 3.5, { h: 90, px: 30 }), ...card(690, 130, 170, 'D', 0, null, { h: 90, px: 30 }),
            { t: 'circle', x: '175+200*(floor(2.5*t)-4*floor(floor(2.5*t)/4))', y: 250, r: 12, col: 'gold', fill: 'gold', at: 0, until: 3 },
            { t: 'circle', x: '375+400*(floor(2.5*t)-2*floor(floor(2.5*t)/2))', y: 250, r: 12, col: 'gold', fill: 'gold', at: 5 },
            { t: 'rect', x: 90, y: 330, w: 190, h: 40, col: 'blue', fill: 'blue', at: 2 }, { t: 'text', x: 300, y: 350, s: 'blind: $\\tfrac14$ of a mark', px: 24, at: 2 },
            { t: 'rect', x: 90, y: 400, w: 380, h: 40, col: 'green', fill: 'green', at: 5 }, { t: 'text', x: 490, y: 420, s: 'two killed: $\\tfrac12$ a mark', px: 24, at: 5 },
            { t: 'text', x: 90, y: 490, s: '$25\\times\\tfrac14 = 6.25$', px: 26, col: 'blue', at: 6 }, { t: 'text', x: 400, y: 490, s: '$25\\times\\tfrac12 = 12.5$', px: 26, col: 'green', at: 6.4 } ] },
        { k: 'tip', warn: true, h: 'The polite blank', wrong: "I'm not sure, so I'll leave it blank. That's safer.", p: 'Nothing is taken off for a wrong answer. A blank is the only answer that is certain to score zero.',
          n: "Here's the mistake careful people make. I'm not sure, so I'll leave it blank, that's safer. Safer than what? Nothing is taken off for a wrong answer. A blank is the only answer that's certain to score zero.", strikeAt: 2 },
        { k: 'q', q: 'Six questions are left. In four of them you have killed two options. In the other two you have no idea. You answer all six. How many marks do you expect?',
          qn: 'Six questions are left. In four of them you have killed two options. In the other two you have no idea. You answer all six. How many marks do you expect?',
          o: ['1.5', '3', '2.5', '4'], c: 2, a: '$4\\times\\tfrac12 + 2\\times\\tfrac14 = 2.5$', w: ['Four guesses at a half: 2 marks', 'Two blind guesses at a quarter: half a mark', '1.5 treats all six as blind', '3 treats all six as halves'],
          an: "Two and a half. Four guesses at a half make two, and two at a quarter make half a mark. One and a half treats them all as blind, and three treats them all as coin tosses." },
      ] },

      { t: 'Push it to the extreme', sub: 'When every option has the right units', s: [
        { k: 'draw', h: 'You choose the other trolley',
          n: "Units go silent when every option is a plain fraction. So you need a second test. A trolley of mass m runs into one of mass big M, standing still, and they stick. What fraction of the kinetic energy is lost? Nobody told you big M, so choose it yourself. Make it enormous, like a wall. Everything stops dead, so the fraction lost is one. Now make it tiny, like a pea. The trolley hardly notices, so the fraction lost is zero. You didn't calculate anything. You just pictured two crashes.",
          items: [
            { t: 'line', x1: 60, y1: 347, x2: 450, y2: 347, col: 'dim', at: 2 }, { t: 'line', x1: 510, y1: 347, x2: 900, y2: 347, col: 'dim', at: 7 }, { t: 'line', x1: 480, y1: 120, x2: 480, y2: 480, col: 'dim', w: 1.5, dash: [5, 6], at: 5 },
            { t: 'art', x: min(`105+95*${u}`, '300'), y: 333, paths: cart(80, 50, 'gold'), at: 2 }, { t: 'text', x: 100, y: 385, s: '$m$ comes in', col: 'gold', at: 2 },
            { t: 'rect', x: 345, y: 283, w: 80, h: 50, col: 'blue', at: 2, until: 5 }, { t: 'text', x: 385, y: 308, s: '$M$', al: 'c', col: 'blue', at: 2, until: 5 },
            { t: 'rect', x: 341, y: 150, w: 92, h: 196, col: 'blue', fill: 'blue', at: 5 }, { t: 'text', x: 105, y: 170, s: '$M$ enormous', col: 'blue', px: 24, at: 5 },
            { t: 'text', x: 255, y: 440, s: 'lost $= 1$', al: 'c', col: 'green', px: 28, at: 6 },
            { t: 'art', x: `555+62*${u}`, y: 333, paths: cart(80, 50, 'gold'), at: 7 }, { t: 'circle', x: max('740', `555+62*${u}+48`), y: 338, r: 8, col: 'blue', fill: 'blue', at: 7 },
            { t: 'text', x: 555, y: 170, s: '$M$ tiny', col: 'blue', px: 24, at: 7 }, { t: 'text', x: 705, y: 440, s: 'lost $= 0$', al: 'c', col: 'green', px: 28, at: 8 } ] },
        { k: 'calc', h: 'The same crash, as a question', q: 'A trolley of mass $m$ hits a trolley of mass $M$ at rest and sticks to it. What fraction of the kinetic energy is lost?',
          qn: 'Here are four options for the fraction lost. Kill three of them.',
          fig: [ ...[['$\\text{A}\\quad \\dfrac{m}{M+m}$', 0], ['$\\text{B}\\quad \\dfrac{M}{M+m}$'], ['$\\text{C}\\quad \\dfrac{M-m}{M+m}$', 1], ['$\\text{D}\\quad \\dfrac{Mm}{(M+m)^2}$', 0]].flatMap((q, i) => [...card(620, 105 + i * 92, 250, q[0], undefined, q[1], { h: 82, step: true })]), { t: 'hl', x: 620, y: 197, w: 250, h: 82, step: 2 } ],
          steps: [
            { s: '$M$ enormous: must give $1$. A $\\to 0$, D $\\to 0$', why: 'a wall stops everything', n: 'Make big M enormous. We need one. A goes to zero, and so does D, so cross them out. B and C both go to one.' },
            { s: '$M\\to0$: must give $0$. C $\\to -1$', why: 'a pea changes nothing', n: 'Make big M vanish. We need zero. B gives zero. C gives minus one, which would mean the crash made energy. Nice try, C.' },
            { s: 'Check B: kept $\\dfrac{m}{M+m}$, lost $\\dfrac{M}{M+m}$', why: 'momentum: final speed $mu/(M+m)$', n: "So it's B. And if you do it properly, with momentum, the fraction kept is m over big M plus m, and the rest is lost. It agrees." } ] },
        { k: 'q', q: 'A spring of stiffness $k_1$ hangs from a spring of stiffness $k_2$. The stiffness of the pair is', qn: 'One spring hangs from another, with stiffness k one and k two. Which formula gives the stiffness of the pair? Try making k two enormous.',
          o: ['$\\dfrac{k_1k_2}{k_1+k_2}$', '$k_1+k_2$', '$\\dfrac{k_1+k_2}{2}$', '$\\sqrt{k_1k_2}$'], c: 0, a: '$\\dfrac{k_1k_2}{k_1+k_2}$',
          fig: [ { t: 'line', x1: 650, y1: 130, x2: 790, y2: 130, col: 'ink', w: 4 }, { t: 'path', pts: zig(720, 130, 265), col: 'blue', w: 3 }, { t: 'path', pts: zig(720, 265, 400), col: 'gold', w: 3 }, { t: 'rect', x: 690, y: 400, w: 60, h: 44, col: 'ink' }, { t: 'text', x: 755, y: 197, s: '$k_2$', col: 'blue', px: 24 }, { t: 'text', x: 755, y: 332, s: '$k_1$', col: 'gold', px: 24 } ],
          w: ['$k_2$ enormous is a steel bar: only spring 1 stretches', 'So the pair must behave like $k_1$', 'The first option tends to $k_1$', 'The other three all grow without limit'],
          an: 'The first one. Make k two enormous and that spring is a steel bar, so the pair must behave like k one alone. The first formula does. The other three all shoot off to infinity.' },
      ] },

      { t: 'Size and sign', sub: 'Numbers you hardly calculate', s: [
        { k: 'draw', h: 'How many photons a second?',
          n: "A green laser pointer gives out one milliwatt, at a wavelength of five hundred nanometres. How many photons leave it every second? Look at the options before you do anything. They all begin with two point five, and each is a thousand times the one before. So the figures don't matter at all. You only need the right power of ten, and that's a sum with whole numbers.",
          items: [
            { t: 'art', x: 90, y: 160, paths: [{ d: 'M0 0H150V50H0Z', fill: 'dim', col: 'ink' }, { d: 'M150 12H166V38H150Z', fill: 'green', col: 'green' }], at: 0 }, { t: 'text', x: 165, y: 232, s: '$1\\ \\text{mW}$', al: 'c', at: 0 },
            ...Array.from({ length: 11 }, (_, i) => ({ t: 'circle', x: `262+(120*t+${i * 58})-638*floor((120*t+${i * 58})/638)`, y: 185, r: 6, col: 'green', fill: 'green', at: 0, dur: .3 })),
            { t: 'text', x: 580, y: 232, s: '$\\lambda = 500\\ \\text{nm}$', al: 'c', col: 'green', at: 0 },
            ...['9', '12', '15', '18'].flatMap((e, i) => card(90 + i * 200, 300, 180, `$2.5\\times10^{${e}}$`, 2 + i * .2, null, { h: 76, px: 24 })),
            ...[0, 1, 2].flatMap(i => [{ t: 'arrow', x1: 200 + i * 200, y1: 400, x2: 365 + i * 200, y2: 400, col: 'gold', at: 3 }, { t: 'text', x: 282 + i * 200, y: 425, s: '$\\times1000$', al: 'c', col: 'gold', at: 3 }]),
            { t: 'text', x: 480, y: 485, s: 'far apart: count tens, forget the figures', al: 'c', px: 22, at: 5 } ] },
        { k: 'calc', h: 'Count the tens', q: 'Photons per second from $1\\ \\text{mW}$ at $500\\ \\text{nm}$? ($h = 6.6\\times10^{-34}\\ \\text{J s}$, $c = 3\\times10^{8}\\ \\text{m s}^{-1}$) Options: $2.5\\times10^{9}$, $10^{12}$, $10^{15}$ or $10^{18}$',
          qn: 'Take h as six point six times ten to the minus thirty four, and c as three times ten to the eight. Which power of ten?',
          steps: [
            { s: 'One photon: $\\dfrac{hc}{\\lambda} = \\dfrac{6.6\\times10^{-34}\\times3\\times10^{8}}{5\\times10^{-7}}$', why: 'energy of a photon', n: 'One photon carries h c over lambda. Five hundred nanometres is five times ten to the minus seven.' },
            { s: 'Tens: $-34 + 8 + 7 = -19$. Figures: $\\dfrac{6.6\\times3}{5}\\approx4$', why: 'dividing by $10^{-7}$ adds 7', n: 'Tens first. Minus thirty four, plus eight, plus seven, makes minus nineteen. The figures come to about four. So, four times ten to the minus nineteen joules.' },
            { s: '$\\dfrac{10^{-3}}{4\\times10^{-19}} = 0.25\\times10^{16} = 2.5\\times10^{15}$', why: 'joules each second, over joules per photon', n: 'The laser gives ten to the minus three joules a second. Divide, and you get a quarter of ten to the sixteen. That is two point five times ten to the fifteen photons, every second, from a toy for cats.' } ] },
        { k: 'q', q: 'A $12\\ \\text{V}$ battery with internal resistance $1\\ \\Omega$ feeds $4\\ \\Omega$ and $12\\ \\Omega$ in parallel. The voltage across its terminals is', qn: 'A twelve volt battery, with one ohm inside it, feeds four ohms and twelve ohms in parallel. What is the voltage across its terminals? Kill two before you calculate.',
          o: ['$12\\ \\text{V}$', '$15\\ \\text{V}$', '$3\\ \\text{V}$', '$9\\ \\text{V}$'], c: 3, a: '$9\\ \\text{V}$',
          fig: [ { t: 'circuit', parts: [{ t: 'battery', a: [590, 340], b: [590, 240] }, { t: 'wire', a: [590, 240], b: [590, 150] }, { t: 'wire', a: [590, 150], b: [880, 150] }, { t: 'wire', a: [590, 340], b: [590, 420] }, { t: 'wire', a: [590, 420], b: [880, 420] }, { t: 'res', a: [760, 150], b: [760, 420] }, { t: 'res', a: [880, 150], b: [880, 420] }] }, { t: 'text', x: 612, y: 320, s: '$12\\ \\text{V},\\ 1\\ \\Omega$', px: 18 }, { t: 'text', x: 742, y: 245, s: '$4\\ \\Omega$', al: 'r', px: 18 }, { t: 'text', x: 862, y: 245, s: '$12\\ \\Omega$', al: 'r', px: 18 } ],
          w: ['A battery giving current shows less than its EMF: $12$ and $15$ are dead', 'Outside there is $3\\ \\Omega$, inside $1\\ \\Omega$', 'So the outside gets three quarters of $12\\ \\text{V}$', '$3\\ \\text{V}$ is the part lost inside'],
          an: "Nine volts. A battery that's giving current always shows less than its E M F, so twelve and fifteen die for free. The outside is bigger than the inside, so it gets more than half. That's already nine. Three volts is what's lost inside." },
      ] },

      { t: 'Run it backwards', sub: 'Let the options do the algebra', s: [
        { k: 'draw', h: 'A stone off a cliff',
          n: "A stone goes straight up at twenty five metres per second, from the edge of a cliff, thirty metres above the sea. When does it hit the water? Four, five, six or seven seconds. You could solve a quadratic. Or you could watch the stone. It loses ten metres per second every second, so it's at the top after two and a half. By symmetry it's back at the edge after five. So four and five are dead, because it still has thirty metres to fall.",
          items: [
            { t: 'art', x: 0, y: 300, paths: [{ d: 'M60 0H180V170H60Z', fill: 'dim', col: 'ink' }, { d: 'M180 162H400V200H180Z', fill: 'blue', col: 'blue' }], at: 0 },
            { t: 'brace', x1: 194, y1: 302, x2: 194, y2: 458, at: 0.5 }, { t: 'text', x: 203, y: 385, s: '$30\\ \\text{m}$', px: 18, at: 0.5 }, { t: 'text', x: 412, y: 482, s: 'sea', col: 'blue', px: 18, at: 0.5 },
            { t: 'mover', x: `205+10*${hs}`, y: `295-5.5*(25*${hs}-5*${hs}*${hs})`, r: 10, at: 0 },
            { t: 'graph', x: 500, y: 120, w: 390, h: 370, xr: [0, 7.4], yr: [-45, 40], fns: [{ f: '25*x-5*x^2', col: 'gold', dash: [7, 6] }], trace: { x: hs }, xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7']], guides: [{ y: -30, x1: 7.4 }], at: 0 },
            { t: 'text', x: 512, y: 112, s: 'height above the edge', px: 17, at: 0 }, { t: 'text', x: 896, y: 268, s: 'time in s', al: 'r', px: 17, at: 0 }, { t: 'text', x: 520, y: 442, s: '$-30\\ \\text{m}$: the sea', col: 'blue', px: 18, at: 2 },
            { t: 'text', x: 632, y: 142, s: 'top: $2.5\\ \\text{s}$', al: 'c', px: 18, at: 5 },
            { t: 'text', x: 768, y: 205, s: '$5\\ \\text{s}$: edge again', px: 18, col: 'gold', at: 6 },
            { t: 'text', x: 500, y: 515, s: 'Try 6: $150 - 180 = -30\\ \\text{m}$', px: 19, col: 'green', at: 7 } ] },
        { k: 'calc', h: 'Which three seconds?', q: 'A ball is thrown straight up at $20\\ \\text{m s}^{-1}$ ($g = 10\\ \\text{m s}^{-2}$). When is it $15\\ \\text{m}$ up and falling? $1\\ \\text{s}$, $2\\ \\text{s}$, $3\\ \\text{s}$ or $4\\ \\text{s}$',
          qn: 'So you just try six, and a hundred and fifty minus a hundred and eighty is minus thirty. Splash. Now you. A ball goes up at twenty metres per second. When is it fifteen metres up, and falling? One, two, three or four seconds.',
          fig: [ { t: 'graph', x: 610, y: 150, w: 290, h: 260, xr: [0, 4.4], yr: [0, 24], fns: [{ f: '20*x-5*x^2', col: 'gold' }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[15, '15'], [20, '20']], trace: { x: loop(4) } }, { t: 'text', x: 622, y: 132, s: 'height in m', px: 17 }, { t: 'text', x: 900, y: 448, s: 'time in s', al: 'r', px: 17 } ],
          steps: [
            { s: 'Falling means after the top: $20/10 = 2\\ \\text{s}$', why: 'kills $1\\ \\text{s}$ and $2\\ \\text{s}$', n: 'Falling means after the top, and the top is at two seconds. So one and two are dead already.' },
            { s: 'Try $3\\ \\text{s}$: $20\\times3 - 5\\times9 = 15\\ \\text{m}$', why: '$s = ut - \\tfrac12gt^2$', n: 'Try three. Twenty times three is sixty, minus five times nine, is fifteen. Done.' },
            { s: '$1\\ \\text{s}$ also gives $15\\ \\text{m}$, on the way up', why: 'the trap', n: 'And one second gives fifteen as well, on the way up. Anyone who missed the word falling has just lost a mark there.' } ] },
        { k: 'q', q: 'Light frees electrons from a metal. It is made twice as bright, same colour. The number of electrons per second, and their greatest kinetic energy', qn: 'Light frees electrons from a metal. You make it twice as bright, in the same colour. What happens to the number of electrons per second, and to their greatest kinetic energy?',
          o: ['both double', 'stays the same; doubles', 'doubles; stays the same', 'both stay the same'], c: 2, a: 'Number doubles, greatest energy stays the same',
          w: ['Same colour: same energy in each photon', 'One photon frees one electron, so the greatest energy is fixed', 'Twice as bright: twice as many photons', 'With options in pairs, one fact kills half the list'],
          an: 'The number doubles and the energy stays the same. Same colour means the same energy in every photon, and that one fact kills two options. Twice as bright means twice the photons, so twice the electrons.' },
        { k: 'tip', h: 'Round 0: kill two options first', p: 'Formulas: units, then an extreme. Numbers far apart: count tens. Numbers near each other: bounds. Small whole numbers: run one backwards. Pairs: one fact halves the list.',
          n: "So let the options tell you what to do. Formulas? Units, then an extreme. Numbers far apart? Count tens. Near each other? Find bounds. Small whole numbers? Run one backwards. And pairs are a gift, because one fact kills half of them." },
      ] },

      { t: 'The trap, the swap and a full question', sub: 'Putting the tests to work', s: [
        { k: 'draw', h: 'The answer to a different question',
          n: "Now a trap. A capacitor runs down through a resistor. How long until its energy falls to a quarter? Your eye goes to the voltage, and counts a half, a quarter: two half-lives. But energy goes as the voltage squared. When the voltage reaches a half, the energy is already at a quarter. So the answer is one half-life, about zero point seven R C. Two half-lives will be sitting there among the options, looking friendly. It's the right answer to a question nobody asked.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 480, h: 340, xr: [0, 3.2], yr: [0, 1.08], fns: [{ f: 'exp(-0.6931*x)', col: 'blue' }], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[0.25, '¼'], [0.5, '½'], [1, '1']], guides: [{ x: 1, y1: 0.5 }, { y: 0.5, x1: 1 }], at: 1 },
            { t: 'graph', x: 110, y: 130, w: 480, h: 340, xr: [0, 3.2], yr: [0, 1.08], fns: [{ f: 'exp(-1.3863*x)', col: 'rose' }], at: 4 },
            { t: 'mover', x: `110+75*${loop(6.2)}`, y: `470-314.8*exp(-0.34655*${loop(6.2)})`, r: 8, at: 1, until: 4 },
            { t: 'mover', x: `110+75*${loop(6.2)}`, y: `470-314.8*exp(-0.34655*${loop(6.2)})`, r: 8, at: 4 },
            { t: 'mover', x: `110+75*${loop(6.2)}`, y: `470-314.8*exp(-0.6931*${loop(6.2)})`, r: 8, at: 4 },
            { t: 'text', x: 440, y: 335, s: 'voltage', col: 'blue', at: 1 }, { t: 'text', x: 372, y: 408, s: 'energy', col: 'rose', at: 4 },
            { t: 'text', x: 590, y: 512, s: 'time in half-lives of the voltage', al: 'r', px: 18, at: 1 },
            { t: 'text', x: 630, y: 170, s: '$E = \\tfrac12CV^2$', px: 26, col: 'rose', at: 4 }, { t: 'text', x: 630, y: 235, s: '$V\\to\\tfrac12\\ \\Rightarrow\\ E\\to\\tfrac14$', px: 24, at: 5 },
            { t: 'text', x: 630, y: 310, s: '$t = RC\\ln2$', px: 24, col: 'green', at: 6 }, { t: 'text', x: 655, y: 350, s: '$\\approx0.7RC$', px: 24, col: 'green', at: 6.4 }, { t: 'text', x: 630, y: 420, s: 'the trap: $2RC\\ln2$', px: 24, at: 7 }, { t: 'strike', x1: 625, y1: 435, x2: 860, y2: 405, at: 7.5 } ] },
        { k: 'draw', h: 'Swap the two things',
          n: "One more trick, for harder papers. Two balls meet head on, and no energy is lost. The moving one hands over this fraction of its energy. Look at the formula. Swap the two masses, and nothing changes. So a light ball passes the same fraction to a heavy one as the heavy one would pass to the light one. That isn't obvious at all, but the algebra says it out loud.",
          items: [
            { t: 'line', x1: 80, y1: 240, x2: 880, y2: 240, col: 'dim', at: 1 }, { t: 'line', x1: 80, y1: 350, x2: 880, y2: 350, col: 'dim', at: 4 },
            { t: 'circle', x: `${min(`120+150*${u}`, '426')}-75*${max('0', `(${u}-2.04)`)}`, y: 224, r: 15, col: 'gold', fill: 'gold', at: 1 }, { t: 'circle', x: `466+75*${max('0', `(${u}-2.04)`)}`, y: 215, r: 25, col: 'blue', fill: 'blue', at: 1 },
            { t: 'circle', x: `${min(`120+150*${u}`, '426')}+75*${max('0', `(${u}-2.04)`)}`, y: 325, r: 25, col: 'blue', fill: 'blue', at: 4 }, { t: 'circle', x: `466+225*${max('0', `(${u}-2.04)`)}`, y: 334, r: 15, col: 'gold', fill: 'gold', at: 4 },
            { t: 'text', x: 880, y: 160, s: 'masses 1 and 3: hands over $\\tfrac34$', al: 'r', px: 20, at: 2 }, { t: 'text', x: 880, y: 275, s: '3 and 1: hands over $\\tfrac34$', al: 'r', px: 20, at: 5 },
            { t: 'text', x: 480, y: 430, s: '$\\text{fraction} = \\dfrac{4mM}{(m+M)^2}$', al: 'c', px: 26, at: 2 }, { t: 'hl', x: 290, y: 382, w: 380, h: 96, at: 3 } ] },
        { k: 'tip', oly: true, h: 'The swap test, and where tests end', p: 'If two things play the same part, swapping them must leave the formula alone. But tests only kill. When two options pass every test, you have to do the physics.',
          n: "So if two things play the same part, a formula that changes when you swap them is dead. But remember what a test is. It can kill an option, it can never crown one. When two options pass everything, put the tests away and do the physics." },
        { k: 'xq', ctx: 'In the style of Round 0. A ball of mass $m$ on a light string is held still at angle $\\theta$ to the vertical and let go. Which option on the right is the tension as it passes the lowest point?',
          ctxn: 'In the style of Round Zero. A ball on a light string is held still at an angle theta to the vertical, and let go. What is the tension as it passes the lowest point? The options are on the board. Kill two with one extreme, then choose.',
          fig: [ { t: 'line', x1: 690, y1: 150, x2: 850, y2: 150, col: 'ink', w: 4 }, { t: 'line', x1: 768, y1: 150, x2: 885, y2: 243, col: 'dim', dash: [5, 6], w: 1.5 }, { t: 'line', x1: 768, y1: 150, x2: 768, y2: 290, col: 'dim', dash: [5, 6], w: 1.5 },
            { t: 'line', x1: 768, y1: 150, x2: '768+150*sin(0.9*cos(1.8*t))', y2: '150+150*cos(0.9*cos(1.8*t))', col: 'ink', at: 0 }, { t: 'mover', x: '768+150*sin(0.9*cos(1.8*t))', y: '150+150*cos(0.9*cos(1.8*t))', r: 14, at: 0 }, { t: 'angle', x: 768, y: 150, r: 62, a0: -PI / 2, a1: -PI / 2 + 0.9, col: 'violet' }, { t: 'text', x: 806, y: 228, s: '$\\theta$', col: 'violet' },
            ...['A}\\quad mg(1+2\\cos\\theta)', 'B}\\quad mg(2-\\cos\\theta)', 'C}\\quad mg(3-2\\cos\\theta)', 'D}\\quad 3mg\\cos\\theta'].map((o, i) => ({ t: 'text', x: 562, y: 338 + 44 * i, s: `$\\text{${o}$`, px: 19 })) ],
          parts: [
            { q: 'Use $\\theta = 0$ to rule out two options.', qn: 'First, use theta equals zero to rule out two.', m: 2, a: ['M1 At $\\theta = 0$ the ball just hangs, so the tension must be $mg$', 'A1 A and D give $3mg$: ruled out. B and C give $mg$'],
              an: "At theta equals zero, the ball just hangs there, so the tension is m g. A and D both give three m g for a ball that isn't moving. Out they go." },
            { q: 'Use $\\theta = 90^\\circ$ to choose between the other two.', qn: 'Then use ninety degrees to choose between the other two.', m: 3, a: ['M1 Energy: $\\tfrac12mv^2 = mgL$, so $v^2 = 2gL$', 'M1 At the lowest point: $T - mg = \\dfrac{mv^2}{L} = 2mg$', 'A1 $T = 3mg$. B gives $2mg$, C gives $3mg$: the answer is C'],
              w: 'Choosing the angle turned a general proof into two easy lines.', an: "Now ninety degrees. It falls a height L, so v squared is two g L. At the bottom, the tension minus m g is m v squared over L, which is two m g. So the tension is three m g. B gives two, C gives three. It's C." } ] },
        { k: 'sum', p: ['2 min 24 s each; three passes; no blanks', 'Kill two options and a guess doubles, from $\\tfrac14$ to $\\tfrac12$', 'Formulas: units, then push to an extreme', 'Numbers: count tens, find bounds, run one backwards', 'Passing a test proves nothing: ask which slip made each option'],
          n: "So, the hour. Two minutes twenty four each, three passes, and no blanks. Before you ask what the answer is, ask which two it can't be. Units and extremes for formulas. Tens, bounds and running backwards for numbers. And when your answer is there on the list, check it isn't the one they left out for you. Now go and try the questions, with a clock running." },
      ] },
    ],
  });
})();
