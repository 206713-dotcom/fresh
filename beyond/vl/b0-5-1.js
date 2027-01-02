// BPhO Round 0, 5.1: Density, pressure and floating. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: water blue, oil gold, upthrust lime, weight rose.
(function () {
  const WATER = 'rgba(70,140,215,.38)', OIL = 'rgba(232,190,90,.42)', STEEL = '#8b9aa6';
  const FINGER = [{ d: 'M-46 -92L-46 -42Q-46 -30 -34 -30L-15 -30L-15 42A15 15 0 0 0 15 42L15 -30L34 -30Q46 -30 46 -42L46 -92Z', fill: '#d9a07c', col: 'ink', w: 2 }, { d: 'M-8 46A9 9 0 0 1 8 46', col: 'ink', w: 1.6 }];
  const BOAT = [{ d: 'M-95 -34L-66 34L66 34L95 -34Z', fill: '#a8794d', col: 'ink', w: 2.4 }], STONE = [{ d: 'M-20 12L-24 -4L-10 -17L10 -16L23 -2L17 14Z', fill: STEEL, col: 'ink', w: 2 }];
  const CUBE = [{ d: 'M-60 -100L60 -100L60 100L-60 100Z', fill: '#b98a5a', col: 'ink', w: 2.4 }];
  const BALLOON = [{ d: 'M0 62C-62 20 -62 -62 0 -62C62 -62 62 20 0 62Z', fill: '#c9566b', col: 'ink', w: 2 }, { d: 'M0 62L-7 74L7 74Z', fill: '#c9566b', col: 'ink', w: 2 }];
  const glass = (x0, x1, y0, y1, yw) => [
    { t: 'path', pts: [[x0 + 1, yw], [x0 + 1, y1], [x1 - 1, y1], [x1 - 1, yw]], close: true, col: 'blue', fill: WATER, w: 1.5, at: 0, dur: 0.6 },
    { t: 'path', pts: [[x0, y0], [x0, y1 + 1], [x1, y1 + 1], [x1, y0]], col: 'ink', w: 3.4, at: 0, dur: 0.6 }];
  // lowering the block: its depth goes 0 to 10 cm and back; the block is 4 cm tall
  const DEP = '(5-5*cos(0.45*t))', SUB = `((${DEP}+4-abs(${DEP}-4))/2)`;

  BVL.add('b0-5-1', {
    title: 'Density, pressure and floating',
    intro: 'Why a kitchen scale notices a finger that touches only water, and where that leads: mixtures, U-tubes, hydraulic lifts, icebergs, stones in boats and balloons that lean the wrong way.',
    chapters: [
      { t: 'The scale that feels your finger', sub: 'You touch nothing but water', s: [
        { k: 'draw', h: 'A glass on a kitchen scale',
          n: "Stand a glass of water on a kitchen scale. Now dip your finger in, without touching the glass. Does the scale notice? Most people say no, because you touched nothing but water. It does. The reading climbs by about twenty grams, and it stays there. By the end you'll see exactly why, and you'll know the number before you dip.",
          items: [
            ...glass(380, 580, 255, 430, 300),
            { t: 'rect', x: 320, y: 436, w: 320, h: 74, col: 'ink', fill: 'rgba(20,40,34,.9)', at: 0 },
            { t: 'art', x: 480, y: 205, paths: FINGER, at: 0, until: 1 },
            { t: 'art', x: 480, y: '300-95*exp(-1.6*t)', paths: FINGER, at: 1 },
            { t: 'text', x: 480, y: 474, s: '300 g', al: 'c', px: 32, col: 'lime', at: 0, until: 4 },
            { t: 'text', x: 480, y: 474, s: '320 g', al: 'c', px: 32, col: 'gold', at: 4.1 },
            { t: 'text', x: 680, y: 300, s: 'does it notice?', col: 'gold2', at: 2 },
            { t: 'text', x: 680, y: 474, s: 'up by 20 g', col: 'gold', px: 24, at: 5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the density of a mixture, and see which options die', 'Balance liquids in a U-tube with one level line', 'Say what fraction of a thing floats under', 'Work out what scales read when something hangs in water', 'Settle the stone in the boat for good'],
          n: "You'll do mixtures, U-tubes, hydraulic lifts and icebergs, all without a calculator. Take g as ten, and water as a thousand kilograms per cubic metre. And we'll settle an old argument about a stone in a boat." } ] },

      { t: 'Density of a mixture', sub: 'Equal volumes, or equal masses?', s: [
        { k: 'draw', h: 'Same volume is not same mass',
          n: "Density is mass over volume. Mix two liquids, one of six hundred and one of twelve hundred. If the volumes are equal, you get the plain average, nine hundred. But suppose the masses are equal. Then the light liquid takes up twice the room. It gets a bigger say. So equal masses always land below the average.",
          items: [
            { t: 'rect', x: 110, y: 190, w: 110, h: 110, col: 'gold', fill: OIL, at: 1 }, { t: 'rect', x: 220, y: 190, w: 110, h: 110, col: 'blue', fill: WATER, at: 1 },
            { t: 'text', x: 165, y: 245, s: '600', al: 'c', at: 1 }, { t: 'text', x: 275, y: 245, s: '1200', al: 'c', at: 1 },
            { t: 'text', x: 220, y: 155, s: 'equal volumes', al: 'c', at: 2 }, { t: 'text', x: 220, y: 335, s: '$\\rho = 900$', al: 'c', px: 26, at: 2.4 },
            { t: 'rect', x: 500, y: 190, w: 220, h: 110, col: 'gold', fill: OIL, at: 3 }, { t: 'rect', x: 720, y: 190, w: 110, h: 110, col: 'blue', fill: WATER, at: 3 },
            { t: 'text', x: 610, y: 245, s: '600', al: 'c', at: 3 }, { t: 'text', x: 775, y: 245, s: '1200', al: 'c', at: 3 },
            { t: 'text', x: 665, y: 155, s: 'equal masses', al: 'c', at: 3 }, { t: 'brace', x1: 500, y1: 318, x2: 720, y2: 318, at: 4 }, { t: 'text', x: 610, y: 340, s: 'twice the room', al: 'c', col: 'gold', at: 4 },
            { t: 'text', x: 665, y: 400, s: 'below the average', al: 'c', col: 'gold2', px: 24, at: 6 },
            { t: 'text', x: 480, y: 490, s: 'density of a mixture $= \\dfrac{\\text{total mass}}{\\text{total volume}}$', al: 'c', at: 0 } ] },
        { k: 'q', q: 'Equal masses of two liquids, of densities $600$ and $1200\\,\\text{kg m}^{-3}$, are mixed. The volumes add. The density of the mixture, in $\\text{kg m}^{-3}$, is',
          qn: 'Equal masses of those two liquids are mixed, six hundred and twelve hundred, and the volumes add. What is the density of the mixture?',
          o: ['$1000$', '$900$', '$800$', '$600$'], c: 2, a: '$800\\,\\text{kg m}^{-3}$',
          w: ['Equal masses land below the average, $900$: A and B die', 'It cannot be as low as the lighter liquid: D dies', 'Check: $1200\\,\\text{kg}$ of each fills $2 + 1 = 3\\,\\text{m}^3$, so $2400/3 = 800$'],
          an: "Eight hundred. Look how little work that took. It must be below nine hundred, and above six hundred, and only one option is. To check, take twelve hundred kilograms of each. That fills two plus one cubic metres, so twenty four hundred over three." } ] },

      { t: 'Pressure and depth', sub: 'The shape of the pot never matters', s: [
        { k: 'draw', h: 'Hold up a column of water',
          n: "Pick any small area, A, down in the water. What does it have to hold up? The whole column above it. Its weight is rho times A h times g. Divide by A, and the area has gone. The pressure is rho g h. Now move a tiny pressure gauge up and down. Only the depth changes the reading. Not the width of the tank, not the amount of water.",
          items: [
            ...glass(110, 440, 130, 490, 160),
            { t: 'rect', x: 180, y: 160, w: 70, h: 230, col: 'gold', fill: 'rgba(232,190,90,.25)', at: 2 },
            { t: 'line', x1: 180, y1: 390, x2: 250, y2: 390, col: 'rose', w: 6, at: 0 }, { t: 'text', x: 215, y: 415, s: '$A$', al: 'c', col: 'rose', at: 0 },
            { t: 'brace', x1: 155, y1: 160, x2: 155, y2: 390, at: 3 }, { t: 'text', x: 140, y: 275, s: '$h$', al: 'r', at: 3 },
            { t: 'text', x: 560, y: 150, s: 'weight $= \\rho\\,(Ah)\\,g$', px: 24, at: 3 }, { t: 'text', x: 560, y: 215, s: '$p = \\rho g h$', px: 32, col: 'gold', at: 5 },
            { t: 'circle', x: 350, y: '325-140*cos(0.8*t)', r: 11, fill: 'lime', col: 'ink', at: 6 },
            { t: 'line', x1: 560, y1: 330, x2: '561+0.9*(165-140*cos(0.8*t))', y2: 330, col: 'lime', w: 22, at: 6 },
            { t: 'text', x: 560, y: 295, s: 'reading of the gauge', col: 'lime', px: 18, at: 6 },
            { t: 'text', x: 530, y: 410, s: 'every $10\\,\\text{m}$: one more atmosphere', px: 18, at: 7 } ] },
        { k: 'calc', h: 'The level line', q: 'Water stands in a U-tube. Oil of density $800\\,\\text{kg m}^{-3}$ is poured into the right arm until the oil is $15\\,\\text{cm}$ tall. How much higher is the oil surface than the water surface?',
          qn: 'Water stands in a U-tube. Oil, of density eight hundred, is poured into the right arm until the oil is fifteen centimetres tall. How much higher is the oil surface than the water surface?',
          fig: [
            { t: 'path', pts: [[642, 240], [642, 478], [858, 478], [858, 360], [822, 360], [822, 442], [678, 442], [678, 240]], close: true, col: 'blue', fill: WATER, w: 1.2 },
            { t: 'path', pts: [[822, 210], [858, 210], [858, 360], [822, 360]], close: true, col: 'gold', fill: OIL, w: 1.2 },
            { t: 'path', pts: [[640, 170], [640, 480], [860, 480], [860, 170]], col: 'ink', w: 3 }, { t: 'path', pts: [[680, 170], [680, 440], [820, 440], [820, 170]], col: 'ink', w: 3 },
            { t: 'line', x1: 600, y1: 360, x2: 900, y2: 360, col: 'rose', dash: [7, 6], w: 2, step: 0 },
            { t: 'text', x: 750, y: 384, s: 'same $p$', al: 'c', px: 18, col: 'rose', step: 0 },
            { t: 'brace', x1: 880, y1: 210, x2: 880, y2: 360, step: 1 }, { t: 'text', x: 893, y: 285, s: '$15$', step: 1 },
            { t: 'brace', x1: 620, y1: 240, x2: 620, y2: 360, step: 2 }, { t: 'text', x: 608, y: 300, s: '$12$', al: 'r', step: 2 } ],
          steps: [
            { s: 'Level line at the bottom of the oil', why: 'below it there is only water, joined up', n: 'Draw a level line through the bottom of the oil. Below it, only water, all joined up. So along that line the pressure is the same in both arms.' },
            { s: '$800\\times15 = 1000\\times h$', why: '$g$ and the air pressure drop out', n: 'So the two columns standing on the line press equally. Eight hundred times fifteen equals a thousand times h. Centimetres are fine, since they cancel.' },
            { s: '$h = 12\\,\\text{cm}$', why: 'oil is $0.8$ as dense as water', n: 'h is twelve centimetres. Oil is nought point eight as dense, so it takes nought point eight as much water.' },
            { s: 'Gap $= 15 - 12 = 3\\,\\text{cm}$', why: 'the lighter liquid stands higher', n: "The gap is three centimetres. Twelve would be sitting there among the options, waiting for people who stop one line early." } ] },
        { k: 'draw', h: 'A hydraulic lift',
          n: "Here's what equal pressure buys you. A narrow piston and a wide one, joined by oil. The pressure under both is the same, so twenty five times the area gives twenty five times the force. You could lift a car with one hand. The catch? Watch the distances. The wide piston barely moves. You gain force, you pay in distance, and the work comes out equal.",
          items: [
            { t: 'path', pts: [[200, 345], [200, 476], [735, 476], [735, 320], [545, 320], [545, 434], [240, 434], [240, 345]], close: true, col: '#7d6a35', fill: '#7d6a35', w: 1, at: 0, dur: 0.5 },
            { t: 'art', x: 220, y: '275-65*cos(0.9*t)', paths: [{ d: 'M-20 0L20 0L20 133L-20 133Z', fill: '#7d6a35', col: '#7d6a35', w: 1 }], at: 0, dur: 0.5 },
            { t: 'art', x: 640, y: '288+2.6*cos(0.9*t)', paths: [{ d: 'M-95 0L95 0L95 100L-95 100Z', fill: '#7d6a35', col: '#7d6a35', w: 1 }], at: 0, dur: 0.5 },
            { t: 'path', pts: [[200, 180], [200, 476], [735, 476], [735, 230]], col: 'ink', w: 3.4, at: 0 }, { t: 'path', pts: [[240, 180], [240, 434], [545, 434], [545, 230]], col: 'ink', w: 3.4, at: 0 },
            { t: 'line', x1: 202, y1: '270-65*cos(0.9*t)', x2: 238, y2: '270-65*cos(0.9*t)', col: 'ink', w: 12, at: 0 }, { t: 'line', x1: 548, y1: '284+2.6*cos(0.9*t)', x2: 732, y2: '284+2.6*cos(0.9*t)', col: 'ink', w: 12, at: 0 },
            { t: 'text', x: 220, y: 150, s: 'area $A$', al: 'c', at: 1 }, { t: 'text', x: 640, y: 180, s: 'area $25A$', al: 'c', at: 1 },
            { t: 'arrow', x1: 640, y1: '276+2.6*cos(0.9*t)', x2: 640, y2: '206+2.6*cos(0.9*t)', col: 'lime', w: 5, at: 2 }, { t: 'text', x: 660, y: 225, s: '$25F$', col: 'lime', at: 2 },
            { t: 'arrow', x1: 165, y1: 240, x2: 165, y2: 280, col: 'rose', at: 2 }, { t: 'text', x: 150, y: 260, s: '$F$', al: 'r', col: 'rose', at: 2 },
            { t: 'text', x: 400, y: 300, s: 'distance: $25$ to $1$', al: 'c', col: 'gold2', at: 6 } ] },
        { k: 'q', q: 'The pistons of a hydraulic lift have radii $2\\,\\text{cm}$ and $8\\,\\text{cm}$. A force of $50\\,\\text{N}$ on the small one can hold up a load of',
          qn: 'The pistons of a hydraulic lift have radii of two centimetres and eight centimetres. You push the small one with fifty newtons. What load can the large one hold?',
          o: ['$800\\,\\text{N}$', '$200\\,\\text{N}$', '$400\\,\\text{N}$', '$3200\\,\\text{N}$'], c: 0, a: '$800\\,\\text{N}$',
          w: ['Radii $1:4$, so areas $1:16$', '$16\\times50 = 800\\,\\text{N}$', '$200\\,\\text{N}$ forgets to square the ratio; $3200$ cubes it'],
          an: 'Eight hundred newtons. The radii are one to four, so the areas are one to sixteen. Sixteen fifties are eight hundred. Two hundred is there for anyone who forgot to square.' } ] },

      { t: 'Where upthrust comes from', sub: 'The bottom is deeper than the top', s: [
        { k: 'draw', h: 'Push down a little, push up a lot',
          n: "Sink a block in water. The sides are squeezed equally, so they cancel. The top is pushed down. The bottom is pushed up, and the bottom is deeper, so that push is bigger. What's left over is the upthrust. The pressure difference is rho g h. Times the area, that's rho g times the volume of the block. The weight of the water that used to be there.",
          items: [
            ...glass(90, 500, 130, 500, 160),
            { t: 'rect', x: 220, y: 255, w: 150, h: 130, col: 'ink', fill: '#8a6a48', at: 0 },
            { t: 'arrow', x1: 150, y1: 320, x2: 214, y2: 320, col: 'dim', at: 1 }, { t: 'arrow', x1: 440, y1: 320, x2: 376, y2: 320, col: 'dim', at: 1 },
            ...[250, 295, 340].map(x => ({ t: 'arrow', x1: x, y1: 212, x2: x, y2: 250, col: 'rose', at: 2 })),
            ...[250, 295, 340].map(x => ({ t: 'arrow', x1: x, y1: 478, x2: x, y2: 391, col: 'lime', at: 3 })),
            { t: 'brace', x1: 395, y1: 255, x2: 395, y2: 385, at: 5 }, { t: 'text', x: 408, y: 352, s: '$h$', at: 5 },
            { t: 'text', x: 560, y: 180, s: '$\\Delta p = \\rho_{\\text{water}}\\,g\\,h$', px: 24, at: 5 },
            { t: 'text', x: 560, y: 255, s: '$U = \\Delta p \\times A$', px: 24, at: 6 },
            { t: 'text', x: 560, y: 330, s: '$U = \\rho_{\\text{water}}\\,V\\,g$', px: 30, col: 'lime', at: 6.5 },
            { t: 'text', x: 560, y: 410, s: 'the weight of the water', at: 7 }, { t: 'text', x: 560, y: 440, s: 'that used to be there', at: 7 } ] },
        { k: 'def', term: 'Archimedes\' principle',
          text: 'The upthrust on an object equals the weight of the fluid it pushes aside: $U = \\rho_{\\text{fluid}}\\,V_{\\text{under}}\\,g$.',
          n: "That works for any shape. Take the object out, and let water fill the hole. That lump of water just hangs there, so its surroundings must be holding up its weight. And the surroundings can't tell what's in the hole. So the upthrust is the weight of the fluid pushed aside." },
        { k: 'tip', warn: true, h: 'Two densities, one trap', wrong: 'Upthrust = weight of the object.',
          p: 'Only when it floats freely. For a thing that hangs or has sunk, use the density of the fluid and the volume that is under.',
          n: "Here's the trap. Upthrust equals the weight of the object. Not in general! That's true only when it floats freely. A sunken anchor has an upthrust too, and it's nowhere near enough. Use the fluid's density, and the volume that's under.", strikeAt: 2 },
        { k: 'calc', h: 'Weigh it twice', q: 'A lump of metal weighs $5.4\\,\\text{N}$ in air, $3.4\\,\\text{N}$ hanging in water, and $3.8\\,\\text{N}$ hanging in alcohol. Find the density of the metal and of the alcohol.',
          qn: 'A lump of metal weighs five point four newtons in air. Hanging in water, three point four. Hanging in alcohol, three point eight. Find the density of the metal, and of the alcohol.',
          fig: [
            { t: 'rect', x: 715, y: 118, w: 70, h: 64, col: 'gold', fill: 'rgba(30,50,40,.9)' }, { t: 'text', x: 750, y: 150, s: '$3.4$', al: 'c', col: 'gold' },
            { t: 'path', pts: [[641, 250], [641, 460], [859, 460], [859, 250]], close: true, col: 'blue', fill: WATER, w: 1.5 }, { t: 'path', pts: [[640, 220], [640, 461], [860, 461], [860, 220]], col: 'ink', w: 3.4 },
            { t: 'line', x1: 750, y1: 182, x2: 750, y2: 320, col: 'ink', w: 2 }, { t: 'rect', x: 715, y: 320, w: 70, h: 70, col: 'ink', fill: STEEL },
            { t: 'arrow', x1: 812, y1: 385, x2: 812, y2: 325, col: 'lime', step: 0 }, { t: 'text', x: 824, y: 345, s: '$U$', col: 'lime', step: 0 } ],
          steps: [
            { s: 'Upthrusts: $2.0\\,\\text{N}$ and $1.6\\,\\text{N}$', why: 'the weight it seems to lose', n: 'The weight it seems to lose is the upthrust. Two newtons in water, one point six in alcohol.' },
            { s: '$\\dfrac{\\rho_{\\text{metal}}}{\\rho_{\\text{water}}} = \\dfrac{5.4}{2.0} = 2.7$', why: 'same volume, so weights go as densities', n: 'The metal weighs five point four. The same volume of water weighs two. So the metal is two point seven times as dense as water.' },
            { s: '$\\rho_{\\text{metal}} = 2700\\,\\text{kg m}^{-3}$', why: 'aluminium', n: 'Two thousand seven hundred. That is aluminium. We never needed its volume, or g.' },
            { s: '$\\dfrac{\\rho_{\\text{alcohol}}}{\\rho_{\\text{water}}} = \\dfrac{1.6}{2.0}$, so $800\\,\\text{kg m}^{-3}$', why: 'same volume again', n: 'And alcohol against water is one point six over two: nought point eight, so eight hundred.' } ] } ] },

      { t: 'Floating', sub: 'The fraction under is a ratio of densities', s: [
        { k: 'draw', h: 'How much is under?',
          n: "Push a wooden block down and let go. It bobs, then settles where the upthrust equals its weight. The weight is the wood's density times the whole volume. The upthrust is the water's density times the volume under. So the fraction under is one density over the other. Ice is about nine tenths as dense as water. That's why nine tenths of an iceberg is the part you hit.",
          items: [
            { t: 'art', x: 270, y: '320+42*exp(-0.45*t)*cos(3.2*t)', paths: CUBE, at: 0 },
            ...glass(90, 450, 150, 500, 300),
            { t: 'brace', x1: 355, y1: 300, x2: 355, y2: 420, at: 3 }, { t: 'text', x: 368, y: 360, s: 'under', px: 18, at: 3 },
            { t: 'text', x: 540, y: 170, s: '$\\rho_{\\text{wood}}\\,V g = \\rho_{\\text{water}}\\,V_{\\text{under}}\\,g$', px: 23, at: 3 },
            { t: 'text', x: 540, y: 270, s: '$\\dfrac{V_{\\text{under}}}{V} = \\dfrac{\\rho_{\\text{wood}}}{\\rho_{\\text{water}}}$', px: 28, col: 'gold', at: 4 },
            { t: 'text', x: 540, y: 390, s: 'ice: about $0.9$ under', px: 22, col: 'blue', at: 5 } ] },
        { k: 'q', q: 'Oil ($800\\,\\text{kg m}^{-3}$) lies on water. A cube of density $900\\,\\text{kg m}^{-3}$ settles at the boundary, covered by oil. What fraction of it is in the water?',
          qn: 'Oil, of density eight hundred, lies on top of water. A cube of density nine hundred settles at the boundary, covered by the oil. What fraction of the cube is in the water?',
          o: ['nine tenths', 'a half', 'a quarter', 'none of it'], c: 1, a: 'A half',
          fig: [
            { t: 'path', pts: [[621, 150], [859, 150], [859, 300], [621, 300]], close: true, col: 'gold', fill: OIL, w: 1.2 }, { t: 'path', pts: [[621, 300], [859, 300], [859, 450], [621, 450]], close: true, col: 'blue', fill: WATER, w: 1.2 },
            { t: 'path', pts: [[620, 125], [620, 451], [860, 451], [860, 125]], col: 'ink', w: 3.4 }, { t: 'rect', x: 700, y: 260, w: 80, h: 80, col: 'ink', fill: '#4c5a66' },
            { t: 'text', x: 640, y: 180, s: '800' }, { t: 'text', x: 640, y: 425, s: '1000' }, { t: 'text', x: 740, y: 300, s: '900', al: 'c' } ],
          w: ['$1000x + 800(1 - x) = 900$, so $x = \\tfrac12$', '$900$ is halfway between $800$ and $1000$', '"Nine tenths" is the answer with no oil'],
          an: 'A half. Both liquids hold it up, and nine hundred is exactly halfway from eight hundred to a thousand. Nine tenths would be right if there were no oil.' } ] },

      { t: 'Back to the finger', sub: 'What does the scale hold up?', s: [
        { k: 'draw', h: 'Push on the water, and the scale knows',
          n: "Now, the scale. Swap the finger for a block on a string, hanging in the water, touching nothing else. The water pushes the block up with U. So the block pushes the water down, with the same U. That's Newton's third law. And the scale has to carry it. The finger did the same thing. Twenty cubic centimetres of it went under, so twenty grams of water were pushed aside. Twenty grams on the scale.",
          items: [
            ...glass(120, 420, 210, 440, 240),
            { t: 'rect', x: 90, y: 446, w: 360, h: 56, col: 'ink', fill: 'rgba(20,40,34,.9)', at: 0 }, { t: 'text', x: 270, y: 475, s: 'scale', al: 'c', col: 'dim', at: 0 },
            { t: 'line', x1: 180, y1: 112, x2: 360, y2: 112, col: 'ink', w: 5, at: 1 }, { t: 'line', x1: 270, y1: 114, x2: 270, y2: 300, col: 'ink', w: 2, at: 1 }, { t: 'rect', x: 235, y: 300, w: 70, h: 60, col: 'ink', fill: STEEL, at: 1 },
            { t: 'arrow', x1: 330, y1: 360, x2: 330, y2: 290, col: 'lime', w: 4, at: 2 }, { t: 'text', x: 343, y: 300, s: '$U$', col: 'lime', at: 2 },
            { t: 'arrow', x1: 205, y1: 350, x2: 205, y2: 420, col: 'rose', w: 4, at: 3 }, { t: 'text', x: 192, y: 405, s: '$U$', al: 'r', col: 'rose', at: 3 },
            { t: 'text', x: 530, y: 190, s: 'on the block: $U$ up', col: 'lime', at: 2 }, { t: 'text', x: 530, y: 240, s: 'on the water: $U$ down', col: 'rose', at: 3 },
            { t: 'text', x: 530, y: 310, s: 'scale gains exactly $U$', px: 24, at: 5 },
            { t: 'text', x: 530, y: 400, s: '$20\\,\\text{cm}^3$ under $\\;\\Rightarrow\\;$ $+20\\,\\text{g}$', px: 24, col: 'gold', at: 7 } ] },
        { k: 'draw', h: 'What one loses, the other gains',
          n: "Let's watch both readings. The beaker weighs twelve newtons, and the block weighs five. Lower the block, and the newton meter drops from five to three. The scale climbs from twelve to fourteen. Once the block is covered, going deeper changes nothing. And the two always add up to seventeen, because between them they hold up everything.",
          items: [
            { t: 'graph', x: 120, y: 130, w: 500, h: 320, xr: [0, 10.8], yr: [0, 19], grid: false, xt: [[4, '4'], [10, '10']], yt: [[3, '3'], [5, '5'], [12, '12'], [14, '14'], [17, '17']], fns: [{ f: '5-(x+4-abs(x-4))/4', col: 'gold' }, { f: '12+(x+4-abs(x-4))/4', col: 'blue' }, { f: '17', col: 'dim', dash: [7, 6] }], at: 1 },
            { t: 'text', x: 134, y: 118, s: 'reading / N', px: 18, at: 1 }, { t: 'text', x: 370, y: 500, s: 'depth of its lower face / cm', al: 'c', px: 18, at: 1 },
            { t: 'mover', x: `120+46.3*${DEP}`, y: `450-16.84*(5-${SUB}/2)`, r: 8, trail: 0.1, at: 2 }, { t: 'mover', x: `120+46.3*${DEP}`, y: `450-16.84*(12+${SUB}/2)`, r: 8, trail: 0.1, at: 2 },
            { t: 'text', x: 636, y: 400, s: 'newton meter', col: 'gold', at: 2 }, { t: 'text', x: 636, y: 214, s: 'scale', col: 'blue', at: 3 },
            { t: 'text', x: 636, y: 164, s: 'total, always 17', col: 'dim', at: 5 }, { t: 'text', x: 420, y: 300, s: 'covered: no change', al: 'c', px: 18, col: 'gold2', at: 4 } ] },
        { k: 'q', q: 'A light ball is held under water by a thread tied to the bottom of a beaker on a scale. The thread is cut, and the ball floats up and comes to rest. Compared with before, the scale reads',
          qn: 'A light ball is held under water by a thread, tied to the bottom of a beaker on a scale. The thread is cut, and the ball floats. How does the final reading compare with the first?',
          o: ['less', 'more', 'more, by the upthrust', 'the same'], c: 3, a: 'The same',
          fig: [
            { t: 'path', pts: [[641, 190], [641, 420], [859, 420], [859, 190]], close: true, col: 'blue', fill: WATER, w: 1.5 }, { t: 'path', pts: [[640, 160], [640, 421], [860, 421], [860, 160]], col: 'ink', w: 3.4 },
            { t: 'rect', x: 610, y: 426, w: 280, h: 46, col: 'ink', fill: 'rgba(20,40,34,.9)' }, { t: 'line', x1: 750, y1: 418, x2: 750, y2: 300, col: 'gold2', w: 2 }, { t: 'circle', x: 750, y: 275, r: 27, fill: '#f0ece0', col: 'ink' } ],
          w: ['Ask what the scale holds up: beaker, water, ball and thread, both times', 'Nothing outside touches them, so it reads their total weight', 'With the finger, an arm outside took part. Here nothing does'],
          an: "The same. Ask what the scale is holding up. Beaker, water, ball and thread, before and after, and nobody outside is helping. The finger was different, because your arm was outside." } ] },

      { t: 'The stone in the boat', sub: 'An old argument, settled', s: [
        { k: 'draw', h: 'Overboard',
          n: "A boat floats in a pool with a stone on board. You drop the stone in, and it sinks. Does the water level rise or fall? In the boat, the stone is being floated, so it pushes aside its own weight of water. On the bottom, it pushes aside only its own volume. Stone is denser, so that's less water. The level falls. Not sure? Picture a stone the size of a pea that weighs a tonne.",
          items: [
            { t: 'art', x: 255, y: 250, paths: BOAT, at: 0 }, { t: 'art', x: 255, y: 262, paths: STONE, at: 0 },
            { t: 'path', pts: [[81, 240], [438, 240], [438, 470], [81, 470]], close: true, col: 'blue', fill: WATER, w: 1.5, at: 0 }, { t: 'path', pts: [[80, 170], [80, 471], [439, 471], [439, 170]], col: 'ink', w: 3.4, at: 0 },
            { t: 'art', x: 700, y: 262, paths: BOAT, at: 1 }, { t: 'art', x: 790, y: '456-200*exp(-0.9*t)', paths: STONE, at: 1 },
            { t: 'path', pts: [[521, 270], [878, 270], [878, 470], [521, 470]], close: true, col: 'blue', fill: WATER, w: 1.5, at: 1 }, { t: 'path', pts: [[520, 170], [520, 471], [879, 471], [879, 170]], col: 'ink', w: 3.4, at: 1 },
            { t: 'text', x: 260, y: 380, s: 'pushes aside its weight', al: 'c', col: 'gold', at: 3 }, { t: 'text', x: 660, y: 380, s: 'only its volume', al: 'c', col: 'gold', at: 4 },
            { t: 'line', x1: 439, y1: 240, x2: 878, y2: 240, col: 'rose', dash: [7, 6], w: 2, at: 6 }, { t: 'text', x: 700, y: 196, s: 'the level has dropped', al: 'c', col: 'rose', at: 6 } ] },
        { k: 'calc', h: 'By how much?', q: 'The pool has area $6\\,\\text{m}^2$. The stone has mass $50\\,\\text{kg}$ and density $2500\\,\\text{kg m}^{-3}$. How far does the level fall?',
          qn: 'The pool has an area of six square metres. The stone has a mass of fifty kilograms and a density of two thousand five hundred. How far does the level fall?',
          fig: [
            { t: 'art', x: 745, y: 172, s: 0.8, paths: BOAT }, { t: 'art', x: 745, y: 182, s: 0.8, paths: STONE },
            { t: 'path', pts: [[601, 165], [889, 165], [889, 260], [601, 260]], close: true, col: 'blue', fill: WATER, w: 1.5 }, { t: 'path', pts: [[600, 125], [600, 261], [890, 261], [890, 125]], col: 'ink', w: 3.4 },
            { t: 'chart', x: 610, y: 320, w: 270, h: 150, vals: [50, 20], labels: ['in the boat', 'on the bottom'], cols: ['gold', 'blue'], unit: ' litres', max: 60, step: 1 } ],
          steps: [
            { s: 'In the boat: $\\dfrac{50}{1000} = 0.050\\,\\text{m}^3$', why: 'fifty kilograms of water', n: 'In the boat it pushes aside fifty kilograms of water. That is fifty litres.' },
            { s: 'On the bottom: $\\dfrac{50}{2500} = 0.020\\,\\text{m}^3$', why: 'the volume of the stone', n: 'On the bottom, just its own volume. Fifty over two thousand five hundred: twenty litres.' },
            { s: '$\\dfrac{0.030}{6} = 0.005\\,\\text{m} = 5\\,\\text{mm}$', why: 'missing volume over the area of the pool', n: 'Thirty litres have gone missing, spread over six square metres. Five millimetres. Small, but the sign was the question.' } ] },
        { k: 'q', q: 'From the boat you scoop a bucket of water out of the pool and keep it on board. The water level at the side of the pool',
          qn: 'This time you lean out of the boat, scoop up a bucket of water from the pool, and keep it on board. What happens to the water level?',
          o: ['falls', 'rises', 'stays the same', 'depends on the boat'], c: 2, a: 'It stays the same',
          w: ['The pool loses that water: the level would fall', 'The boat is heavier by the same weight, so it pushes aside the same volume again', 'Ice melting in a full glass works in the same way'],
          an: "It stays the same. The pool loses a bucket of water, but the boat is now heavier by a bucket of water, so it sinks a little and pushes aside exactly that much. Melting ice in a full glass is the same trick, and that's why it doesn't spill." } ] },

      { t: 'Round 0, and balloons', sub: 'Tactics, a strange car ride and an exam question', s: [
        { k: 'tip', h: 'Round 0: kill two options first',
          p: 'Ratios before volumes. Compare everything with water. Then push the question to an extreme: a stone as heavy as a planet, an object as light as air. Options that fail there are dead.',
          n: "Round nought gives you about two minutes a question, and a wrong answer costs nothing. So never grind through volumes if a ratio will do. Compare with water. Then go to an extreme: a pea that weighs a tonne, a block as light as air. Two options usually fall over by themselves." },
        { k: 'draw', h: 'Air is a fluid too',
          n: "Last stop, the air. It pushes up on a balloon, just as water does on a block. A cubic metre of air is about one point two kilograms. The helium that replaces it is about nought point two. So each cubic metre lifts one kilogram. A party balloon holds ten litres, so it lifts ten grams. To lift you, at fifty kilograms, we'd need five thousand, before we count the rubber.",
          items: [
            { t: 'art', x: 250, y: '290-9*sin(0.9*t)', s: 1.5, paths: BALLOON, at: 0 },
            { t: 'arrow', x1: 375, y1: 300, x2: 375, y2: 150, col: 'lime', w: 4, at: 1 }, { t: 'text', x: 390, y: 165, s: 'push of the air', col: 'lime', at: 1 },
            { t: 'text', x: 250, y: 280, s: 'helium', al: 'c', at: 3 },
            { t: 'arrow', x1: 250, y1: 412, x2: 250, y2: 440, col: 'rose', w: 3, at: 3 }, { t: 'text', x: 250, y: 468, s: 'weight of the helium', al: 'c', col: 'rose', at: 3 },
            { t: 'text', x: 560, y: 235, s: 'air: $1.2\\,\\text{kg}$ in each m$^3$', at: 2 }, { t: 'text', x: 560, y: 280, s: 'helium: $0.2\\,\\text{kg}$ in each m$^3$', at: 3 },
            { t: 'text', x: 560, y: 345, s: 'lifts $1\\,\\text{kg}$ for each m$^3$', col: 'gold', px: 24, at: 4 },
            { t: 'text', x: 560, y: 410, s: '$10$ litres lifts $10\\,\\text{g}$', at: 5 }, { t: 'text', x: 560, y: 455, s: '$50\\,\\text{kg}$ needs $5000$ balloons', col: 'rose', at: 6 } ] },
        { k: 'tip', oly: true, h: 'The balloon that leans forwards',
          p: 'A helium balloon is tied to the floor of a car. The car speeds up. Air crowds to the back, so the pressure is higher there, and it pushes the light balloon forwards. Upthrust, tilted.',
          n: "Now tie a helium balloon to the floor of a car, and pull away fast. You get pressed back in your seat. The balloon leans forwards! The air is denser, so it piles up at the back. The pressure there is a touch higher, and it pushes the balloon to the front. It's still upthrust. It has only changed its mind about which way is up." },
        { k: 'xq', ctx: 'A beaker of water on a scale reads $10.0\\,\\text{N}$. A metal block of weight $3.0\\,\\text{N}$ hangs from a newton meter and is lowered into the water until it is covered, without touching the beaker. The newton meter then reads $2.0\\,\\text{N}$. No calculator: take $g = 10\\,\\text{m s}^{-2}$.',
          ctxn: 'A beaker of water on a scale reads ten newtons. A metal block, weight three newtons, hangs from a newton meter, and is lowered in until it is covered, without touching the beaker. The newton meter then reads two newtons.',
          parts: [
            { q: 'Find the volume of the block.', qn: 'Find the volume of the block.', m: 2,
              a: ['M1 upthrust $= 3.0 - 2.0 = 1.0\\,\\text{N}$, the weight of $0.10\\,\\text{kg}$ of water', 'A1 $V = 1.0\\times10^{-4}\\,\\text{m}^3$, which is $100\\,\\text{cm}^3$'],
              an: 'The upthrust is one newton. That is the weight of a hundred grams of water, so the volume is a hundred cubic centimetres.' },
            { q: 'Find the density of the metal.', qn: 'Find the density of the metal.', m: 1,
              a: ['A1 $\\dfrac{3.0}{1.0}\\times1000 = 3000\\,\\text{kg m}^{-3}$'],
              an: 'Three newtons of metal against one newton of water. So three thousand.' },
            { q: 'State and explain the new reading of the scale.', qn: 'State and explain the new reading of the scale.', m: 2,
              a: ['B1 the block pushes down on the water with a force equal to the upthrust', 'A1 $10.0 + 1.0 = 11.0\\,\\text{N}$'],
              w: 'The scale gains the upthrust, not the weight of the block.',
              an: 'The water pushes the block up with one newton, so the block pushes the water down with one newton. The scale reads eleven.' },
            { q: 'The string is cut and the block rests on the bottom. What does the scale read now?', qn: 'The string is cut, and the block rests on the bottom. What does the scale show now?', m: 1,
              a: ['A1 $10.0 + 3.0 = 13.0\\,\\text{N}$'],
              an: 'Now the scale holds up everything by itself: thirteen newtons.' } ] },
        { k: 'sum', p: ['Mixtures: total mass over total volume. Equal masses land below the average', '$p = \\rho gh$: same level, same still liquid, same pressure', '$U = \\rho_{\\text{fluid}}V_{\\text{under}}g$, and floating means $U =$ weight', 'Scales: list what they hold up. Push on the water, and the scale knows', 'The stone overboard: the level falls'],
          n: "Let's pack up. Pressure goes with depth, so the bottom of a thing is pushed harder than its top. That's upthrust: the weight of the fluid pushed aside. Push on the water, and the scale knows. Now go and dip a finger. Then tell someone the number before they look." } ] },
    ],
  });
})();
