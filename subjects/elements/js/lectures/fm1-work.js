/* Elements lecture: Work, energy and power (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-work",
 "viz": [
  "force",
  {
   "kind": "incline",
   "a": 25
  }
 ],
 "iv": {
  "4": [
   "force",
   {
    "kind": "particle"
   }
  ]
 },
 "hook": "So today, we're going to solve mechanics problems a whole new way: with energy instead of forces. And by the end, you'll be able to use the work energy principle, find the power of an engine, and work out a car's top speed up a hill. The unit of power is the watt, named after James Watt. In the seventeen eighties, he wanted to sell his steam engines to people who used horses, so he worked out how much a horse could do in a minute, and called it a horsepower.",
 "ideas": [
  "So what does work mean in mechanics? Work done is the force times the distance moved in the direction of the force. If the force acts at an angle, only its component along the motion does any work. So you use F cos theta times the distance. And a force at right angles to the motion does no work at all.",
  "Now two kinds of energy. Kinetic energy is the energy of motion: a half m v squared. Gravitational potential energy is the energy of height: m g h. Both are measured in joules, and one joule is the work done by a force of one newton moving one metre.",
  "Here's the big principle. The work done by forces like friction, resistance or a driving force equals the change in the total mechanical energy. So you don't need to know the acceleration, or how long it took. Just compare the energy at the start and the end, and account for the work in between.",
  "What if nothing's doing any work except gravity? Then nothing is lost, and kinetic plus potential energy stays the same. That's conservation of mechanical energy. Something dropped loses potential energy and gains exactly the same amount of kinetic energy. It's the quickest way to find a speed after a fall.",
  "Power is the rate of doing work, measured in watts. For a vehicle, the power is the driving force times the speed: P equals F v. And here's the surprising part about top speed. At maximum speed there's no acceleration, so the driving force exactly balances the resistance. That's what sets the limit.",
  "And going uphill? The engine's driving force is P over v. It has to beat the resistance and also the component of the weight down the slope, m g sin alpha. Whatever's left over accelerates the car. So P over v, minus the resistance, minus m g sin alpha, equals m a. The resistance might even change with speed, so read the question carefully."
 ],
 "examples": [
  {
   "q": "A $1200$ kg car drives up a slope inclined at $\\arcsin\\frac{1}{20}$ against a resistance of $400$ N, with its engine working at $30$ kW. Find its maximum speed.",
   "steps": [
    "\\text{driving force} = 400 + 1200g \\times \\tfrac1{20} = 988 \\text{ N}",
    "P = Fv \\Rightarrow v = \\dfrac{30\\,000}{988}",
    "= 30.4 \\text{ m s}^{-1}"
   ],
   "a": "30.4\\text{ m s}^{-1}",
   "say": [
    "At top speed there's no acceleration, so the driving force balances the resistance plus the weight's part down the slope: four hundred plus twelve hundred g over twenty, which is nine hundred and eighty-eight newtons.",
    "Power equals force times speed, so v is thirty thousand over nine hundred and eighty-eight.",
    "That's about thirty point four metres per second."
   ]
  },
  {
   "q": "A $2$ kg particle slides $5$ m down a rough slope at $30^\\circ$, with $\\mu = 0.25$, starting from rest. Use energy to find its speed.",
   "steps": [
    "\\text{PE lost} = 2g \\times 5\\sin 30^\\circ = 49 \\text{ J}",
    "\\text{work against friction} = 0.25 \\times 2g\\cos 30^\\circ \\times 5 = 21.2 \\text{ J}",
    "\\tfrac12(2)v^2 = 49 - 21.2 \\Rightarrow v = 5.27 \\text{ m s}^{-1}"
   ],
   "a": "5.27\\text{ m s}^{-1}",
   "say": [
    "It drops five sin thirty, two and a half metres, so it loses two g times two point five, forty-nine joules of potential energy.",
    "Friction is mu R, with R equal to two g cos thirty, acting over five metres: about twenty-one point two joules of work.",
    "What's left becomes kinetic energy: a half times two times v squared equals forty-nine minus twenty-one point two, so v is about five point two seven metres per second."
   ]
  },
  {
   "q": "A force of $20$ N, at $30^\\circ$ above the horizontal, pulls a box $6$ m along a horizontal floor. Find the work done by the force.",
   "steps": [
    "W = F\\cos\\theta \\times d",
    "= 20\\cos 30^\\circ \\times 6 = 104 \\text{ J}"
   ],
   "a": "104\\text{ J}",
   "say": [
    "Only the part of the force along the floor does work: F cos theta, times the distance.",
    "Twenty cos thirty times six is about a hundred and four joules."
   ]
  },
  {
   "q": "A ball is thrown from a point $10$ m above the ground with speed $6$ m s$^{-1}$. Ignoring air resistance, find its speed when it hits the ground.",
   "steps": [
    "\\text{Only gravity does work, so energy is conserved}",
    "\\tfrac12mv^2 = \\tfrac12m(6^2) + mg(10)",
    "v^2 = 36 + 196 = 232 \\Rightarrow v = 15.2 \\text{ m s}^{-1}"
   ],
   "a": "15.2\\text{ m s}^{-1}",
   "say": [
    "With no air resistance, only gravity does work, so mechanical energy is conserved.",
    "Kinetic energy at the bottom equals kinetic energy at the top plus the potential energy lost. The m cancels everywhere.",
    "So v squared is thirty-six plus a hundred and ninety-six, which is two hundred and thirty-two, and v is about fifteen point two metres per second. And notice: we didn't need the direction it was thrown."
   ]
  },
  {
   "q": "A car of mass $1000$ kg has an engine working at $24$ kW. It climbs a slope inclined at $\\alpha$, where $\\sin\\alpha = 0.05$, against a resistance of $600$ N. Find its acceleration when its speed is $20$ m s$^{-1}$.",
   "steps": [
    "\\text{driving force} = \\dfrac{24\\,000}{20} = 1200 \\text{ N}",
    "1200 - 600 - 1000g(0.05) = 1000a",
    "1200 - 600 - 490 = 110 = 1000a \\Rightarrow a = 0.11 \\text{ m s}^{-2}"
   ],
   "a": "0.11\\text{ m s}^{-2}",
   "say": [
    "The driving force is power over speed: twenty-four thousand over twenty, which is twelve hundred newtons.",
    "Up the slope, the driving force minus the resistance minus the weight's component equals m a.",
    "Twelve hundred minus six hundred minus four hundred and ninety leaves a hundred and ten, so a is nought point one one metres per second squared."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  const r2 = x => Math.round(x * 100) / 100;
  /* a w by h block sitting on a slope that starts at O and rises at deg degrees, s along it */
  const onSlope = (O, deg, s, w, h) => {
    const a = deg * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a), Math.cos(a)];
    const P = [O[0] + s * u[0], O[1] + s * u[1]];
    const pt = (x, y) => [r2(P[0] + x * u[0] + y * n[0]), r2(P[1] + x * u[1] + y * n[1])];
    return {poly: [pt(0, 0), pt(w, 0), pt(w, h), pt(0, h)], c: pt(w / 2, h / 2), at: pt, u, n};
  };
  const A30 = (s) => onSlope([0.5, 0.8], 30, s, 1.4, 1);
  const B0 = A30(5.6), B1 = A30(2.6);
  const A15 = onSlope([0.3, 0.8], 25, 2.6, 2, 1), Q15 = onSlope([0.3, 0.8], 25, 1.6, 0, 0).at(0, 0);
  EL.lec.specs['fm1-work'].video = { asks: 2, scenes: [

    /* Part 1: work done by a force */
    { part: 'Work done by a force', k: [0], layout: 'split',
      figure: { view: [0, 10, 0, 6], axes: false, equal: true },
      beats: [
        b("So today, we're going to look at energy: what work is, where energy goes, and how fast an engine can deliver it. And by the end, you'll be able to use the work energy principle, and find the top speed of a car on the flat or up a hill.",
          [{title: 'Work done'}, {draw: {seg: [[0, 1], [10, 1]], color: 'muted'}}]),
        b("Here's a puzzle. Push as hard as you can against a wall for an hour. You'll be exhausted. But in mechanics, you've done no work on the wall at all. So why not?",
          [{draw: [{rect: [[8.6, 1], 1.2, 4.4], color: 'muted', fill: true}, {vector: [[6, 2.6], [8.5, 2.6]], color: 'orange', label: '$F$'}]}], {pause: 1.2}),
        b("Because the wall didn't move. Work is done only when a force moves something. It's the force times the distance moved in the direction of the force.",
          [{text: 'Work $=$ force $\\times$ distance moved in its direction', tone: 'accent'}, {math: R`W = Fd`, id: 'w'}], {t: 'Work $=$ force $\\times$ distance moved in the direction of the force: $W = Fd$.'}),
        b("Picture a block pushed along the floor by a steady force F. It moves a distance d, so the force does F times d of work on it.",
          [{clear: 'figure'}, {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[0.6, 1], 1.6, 1.2], id: 'blk', color: 'blue'}, {vector: [[2.2, 1.6], [3.8, 1.6]], id: 'F', color: 'orange', label: '$F$'}]},
           {animate: {id: 'blk', to: {rect: [[5.6, 1], 1.6, 1.2]}, dur: 3}, at: 1.4}, {animate: {id: 'F', to: {vector: [[7.2, 1.6], [8.8, 1.6]]}, dur: 3}, at: 1.4},
           {draw: {seg: [[0.6, 0.5], [5.6, 0.5]], arrow: true, color: 'green', label: '$d$'}, at: 4.4}]),
        b("The unit of work is the joule. One joule is the work done when a force of one newton moves something one metre.",
          [{math: R`1\ \text{J} = 1\ \text{N} \times 1\ \text{m}`, id: 'j'}]),
        b("Now, what if you pull with a rope at an angle, like a sledge? Only part of the pull helps the sledge along.",
          [{clear: 'figure'}, {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[1, 1], 2.2, 1.2], color: 'blue', label: 'sledge'}, {vector: [[3.2, 1.6], [6.66, 3.6]], id: 'rope', color: 'orange', label: '$F$'}]}]),
        b("Split the pull into two parts. Along the ground, F cos theta. Straight up, F sin theta. The sledge moves along the ground, so only F cos theta does any work.",
          [{draw: [{vector: [[3.2, 1.6], [6.66, 1.6]], id: 'fc', color: 'green', label: R`$F\cos\theta$`, anchor: 's', dashed: true}, {vector: [[6.66, 1.6], [6.66, 3.6]], color: 'pink', label: R`$F\sin\theta$`, dashed: true}, {angle: [[6.66, 1.6], [3.2, 1.6], [6.66, 3.6]], label: R`$\theta$`}]},
           {math: R`W = Fd\cos\theta`, id: 'wc'}, {box: 'wc'}], {pause: 1.3, t: 'Only $F\\cos\\theta$ moves the sledge along, so $W = Fd\\cos\\theta$.'}),
        b("Let's try it. A sledge is pulled twenty metres along level snow by a rope with tension fifty newtons, at thirty degrees above the horizontal. The work done by the tension is fifty times twenty times cos thirty: about eight hundred and sixty-six joules.",
          [{clear: 'board'}, {math: R`W = 50 \times 20 \times \cos 30^\circ \approx 866\ \text{J}`, id: 'e1'}], {pause: 1.2, t: '$W = 50 \\times 20 \\times \\cos 30^\\circ \\approx 866$ J.'}),
        b("Two special cases come up all the time. Lifting something of mass m through a height h means pushing against its weight, m g, for a distance h. So the work done against gravity is m g h.",
          [{math: R`\text{against gravity: } W = mgh`, id: 'g'}, {clear: 'figure'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[3, 1], 1.4, 1.1], id: 'cr', color: 'blue'}, {vector: [[3.7, 2.1], [3.7, 3.4]], id: 'lift', color: 'orange', label: '$mg$', anchor: 'e'}]},
           {animate: {id: 'cr', to: {rect: [[3, 3.9], 1.4, 1.1]}, dur: 2}, at: 1.8}, {animate: {id: 'lift', to: {vector: [[3.7, 5.0], [3.7, 5.9]]}, dur: 2}, at: 1.8},
           {draw: {seg: [[5.2, 1], [5.2, 3.9]], id: 'hh', color: 'green', label: '$h$', anchor: 'e'}, at: 3.9}], {t: 'Work done against gravity: $W = mgh$.'}),
        b("Lifting a five kilogram crate up three metres takes five times nine point eight times three: one hundred and forty-seven joules. We'll take g as nine point eight throughout.",
          [{math: R`5 \times 9.8 \times 3 = 147\ \text{J}`, id: 'e2'}, {fade: 'hh'}, {draw: [{label: [3.7, 4.45], id: 'c5', text: '$5$ kg'}, {seg: [[5.2, 1], [5.2, 3.9]], id: 'h3', color: 'green', label: '$h = 3$ m', anchor: 'e'}]}], {t: '$5 \\times 9.8 \\times 3 = 147$ J (taking $g = 9.8$ m s$^{-2}$).'}),
        b("The other case is friction. The work done against friction is the friction force, mu R, times the distance. And here's the catch: you find R by resolving, it isn't always m g.",
          [{math: R`\text{against friction: } W = \mu R\,d`, id: 'f'}, {clear: 'figure'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[1, 1], 2.2, 1.2], id: 'sl', color: 'blue', label: 'sledge'}, {vector: [[1, 1.3], [-0.2, 1.3]], id: 'fr', color: 'pink', label: R`$\mu R$`, anchor: 'n'}]}], {t: 'Work done against friction: $W = \\mu R\\,d$, with $R$ found by resolving.'}),
        b("For our sledge, say its mass is twelve kilograms and mu is nought point one. The rope lifts a little, so resolving vertically, R is twelve g minus fifty sin thirty. That's one seventeen point six minus twenty-five: ninety-two point six newtons.",
          [{clear: 'board'}, {math: R`R = 12g - 50\sin 30^\circ = 92.6\ \text{N}`, id: 's1'},
           {draw: [{vector: [[3.2, 1.6], [6.66, 3.6]], id: 'rope', color: 'orange', label: '$50$'}, {vector: [[2.1, 2.2], [2.1, 4.2]], id: 'Rv', color: 'green', label: '$R$', anchor: 'w'}, {vector: [[2.6, 1.6], [2.6, -0.4]], id: 'Wv', color: 'white', label: '$12g$', anchor: 'e'}]}, {highlight: 'Rv'}], {t: 'Resolving vertically: $R = 12g - 50\\sin 30^\\circ = 117.6 - 25 = 92.6$ N.'}),
        b("So the friction is nought point one times ninety-two point six, and over twenty metres the work done against it is about one hundred and eighty-five joules.",
          [{math: R`W = 0.1 \times 92.6 \times 20 \approx 185\ \text{J}`, id: 's2'}, {box: 's2'}], {pause: 1.3, t: '$W = 0.1 \\times 92.6 \\times 20 \\approx 185$ J.'}),
        b("Your turn. A box of mass eight kilograms is pushed five metres across a rough floor by a horizontal force. The coefficient of friction is nought point three. Find the work done against friction.",
          [{clear: 'board'}, {try: 'Pause the video and try: an 8 kg box is pushed 5 m across a rough floor by a horizontal force, μ = 0.3. Find the work done against friction.', seconds: 20}, {clear: 'figure'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[4, 1], 1.6, 1.2], color: 'blue', label: '$8$ kg'}, {vector: [[2.4, 1.9], [4, 1.9]], color: 'orange', label: 'push', anchor: 'n'}, {vector: [[4, 1.2], [2.6, 1.2]], color: 'pink', label: R`$\mu R$`, anchor: 's'},
             {vector: [[4.8, 2.2], [4.8, 3.6]], color: 'green', label: '$R = 8g$', anchor: 'e'}]}]),
        b("The push is horizontal, so here R really is m g: eight times nine point eight. The friction is nought point three times that, and the work is that times five: one hundred and seventeen point six joules.",
          [{answer: R`W = 0.3 \times 8 \times 9.8 \times 5 = 117.6\ \text{J}`}], {pause: 1.4}),
        b("And the slip to avoid, from the sledge: taking R as twelve g. That ignores the rope lifting the sledge, and gives two hundred and thirty-five joules, which is too big.",
          [{math: R`W = 0.1 \times 12g \times 20 = 235.2\ \text{J}`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[1, 1], 2.2, 1.2], color: 'blue', label: 'sledge'}, {vector: [[3.2, 1.6], [6.66, 3.6]], color: 'orange', label: 'rope lifts', anchor: 'nw'},
             {vector: [[2.1, 2.2], [2.1, 4.6]], color: 'pink', dashed: true, label: '$12g$?', anchor: 'w'}]}]),
        b("So: work is the force times the distance moved in its direction.",
          [{text: 'Work $=$ force $\\times$ distance in its direction; $Fd\\cos\\theta$ at an angle', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: kinetic and potential energy */
    { part: 'Kinetic and potential energy', k: [1], layout: 'split',
      figure: { view: [-0.6, 4.8, -0.9, 9], axes: false },
      beats: [
        b("Why is a crash at sixty miles an hour so much worse than one at thirty? It's twice as fast, but it does about four times the damage. Let's find out why.",
          [{title: 'Kinetic and potential energy'}, {draw: [{vector: [[0, 0], [4.6, 0]], id: 'xa', color: 'muted', label: '$v$', labelAt: 0.97, anchor: 'n'}, {vector: [[0, 0], [0, 8.9]], id: 'ya', color: 'muted', label: 'KE', labelAt: 0.97, anchor: 'e'},
            {seg: [[2, 0], [2, 1.2]], id: 'm30', color: 'muted', dashed: true}, {seg: [[4, 0], [4, 1.2]], id: 'm60', color: 'muted', dashed: true}, {label: [2, -0.45], id: 'l30', text: '$30$'}, {label: [4, -0.45], id: 'l60', text: '$60$'},
            {label: [4, 2.2], id: 'lq', text: '$4\times$?'}]}]),
        b("Energy is the capacity to do work. A moving thing can do work as it's brought to rest. The energy it has because it's moving is its kinetic energy.",
          [{text: 'Kinetic energy: the energy of motion', tone: 'accent'}, {clear: 'figure'},
           {draw: [{seg: [[-0.6, 0.5], [4.8, 0.5]], color: 'muted'}, {seg: [[4.3, 0.5], [4.3, 3.6]], color: 'white'}, {rect: [[-0.4, 0.5], 1, 1.6], id: 'kb', color: 'blue', label: '$m$'}, {vector: [[0.7, 1.3], [1.9, 1.3]], id: 'kv', color: 'green', label: '$v$', anchor: 'n'}]},
           {animate: {id: 'kb', to: {rect: [[3.3, 0.5], 1, 1.6]}, dur: 2}, at: 1.2}, {animate: {id: 'kv', to: {vector: [[3.3, 1.3], [3.5, 1.3]]}, dur: 2}, at: 1.2}, {fade: 'kv', at: 3.3},
           {draw: {label: [2.0, 4.6], text: 'does work as it stops', color: 'yellow'}, at: 3.4}]),
        b("So how much is it? Let's work it out. A constant force F acts on a mass m over a distance d, and the speed goes from u to v.",
          [{math: R`v^2 = u^2 + 2ad`, id: 'd1'}, {clear: 'figure'},
           {draw: [{seg: [[-0.6, 0.5], [4.8, 0.5]], color: 'muted'}, {rect: [[-0.4, 0.5], 0.9, 1.6], id: 'fb', color: 'blue', label: '$m$'}, {vector: [[0.5, 1.3], [1.5, 1.3]], id: 'fF', color: 'orange', label: '$F$', anchor: 'n'}, {label: [0.05, 2.7], id: 'lu', text: '$u$'}]},
           {animate: {id: 'fb', to: {rect: [[2.7, 0.5], 0.9, 1.6]}, dur: 2.5}, at: 1.5}, {animate: {id: 'fF', to: {vector: [[3.6, 1.3], [4.6, 1.3]]}, dur: 2.5}, at: 1.5},
           {draw: [{label: [3.15, 2.7], text: '$v$'}, {seg: [[0.05, -0.1], [3.15, -0.1]], color: 'green', arrow: true, label: '$d$', anchor: 's'}], at: 4.1}], {t: 'A constant force $F$ moves mass $m$ a distance $d$; the speed goes from $u$ to $v$: $v^2 = u^2 + 2ad$.'}),
        b("Rearrange that: a times d is a half of v squared minus u squared. Now multiply by m. Since F is m a, the work F d is m a d.",
          [{math: R`ad = \tfrac12(v^2 - u^2)`, id: 'd2'}], {t: '$ad = \\tfrac12(v^2 - u^2)$, and $Fd = mad$.'}),
        b("So the work done is a half m v squared minus a half m u squared. The work done went into exactly this quantity, so we call a half m v squared the kinetic energy.",
          [{math: R`Fd = \tfrac12mv^2 - \tfrac12mu^2`, id: 'd3'}, {math: R`\text{KE} = \tfrac12mv^2`, id: 'ke'}, {box: 'ke'}], {pause: 1.4, t: '$Fd = \\tfrac12mv^2 - \\tfrac12mu^2$, so $\\text{KE} = \\tfrac12mv^2$.'}),
        b("Now the crash. Kinetic energy grows with the square of the speed. Here's the graph for a mass of one kilogram. At two metres per second, the kinetic energy is two joules.",
          [{clear: 'figure'}, {draw: [{vector: [[0, 0], [4.6, 0]], color: 'muted', label: '$v$', labelAt: 0.97, anchor: 'n'}, {vector: [[0, 0], [0, 8.9]], color: 'muted', label: 'KE', labelAt: 0.97, anchor: 'e'}]}, {draw: [{fn: 'x^2/2', domain: [0, 4.2], id: 'cv', color: 'blue', label: R`$\tfrac12v^2$`, labelAt: 3.3}, {point: [2, 2], id: 'pt'}, {seg: [[2, 0], [2, 2], [0, 2]], color: 'muted', dashed: true},
            {label: [2, -0.45], text: '$2$'}, {label: [-0.3, 2], text: '$2$'}]}]),
        b("Double the speed to four, and the kinetic energy jumps to eight. Four times as much energy for the crumple zone to soak up.",
          [{animate: {id: 'pt', to: {point: [4, 8]}, dur: 2}}, {draw: [{seg: [[4, 0], [4, 8], [0, 8]], color: 'muted', dashed: true}, {label: [4, -0.45], text: '$4$'}, {label: [-0.3, 8], text: '$8$'}], at: 2}], {pause: 1.2}),
        b("Next, potential energy. Lift a mass m through a height h, and you do m g h of work against gravity. That work is stored, ready to come back as it falls. That's gravitational potential energy.",
          [{clear: 'board'}, {math: R`\text{GPE} = mgh`, id: 'pe'}, {box: 'pe'}, {clear: 'figure'},
           {draw: [{seg: [[-0.6, 0.5], [4.8, 0.5]], color: 'muted'}, {rect: [[0.4, 0.5], 1.2, 1], id: 'gb', color: 'blue', label: '$m$'}]},
           {animate: {id: 'gb', to: {rect: [[0.4, 6], 1.2, 1]}, dur: 2}, at: 1.5}, {draw: {seg: [[2.0, 0.5], [2.0, 6]], id: 'gh', color: 'green', label: '$h$', anchor: 'e'}, at: 3.6}], {pause: 1.3, t: 'Gravitational potential energy: $\\text{GPE} = mgh$.'}),
        b("Two things to know about h. It's measured from a level you choose, and only changes in it matter. And it's the vertical height, not the distance along a slope.",
          [{text: '$h$ is a vertical height above a level you choose', tone: 'muted'}, {draw: [{label: [1.0, 0.1], text: 'zero level', id: 'zl'}, {seg: [[2.6, 0.5], [4.3, 6]], id: 'slp', color: 'white'},
            {seg: [[2.45, 0.6], [4.15, 6.1]], id: 'alg', color: 'pink', dashed: true}, {label: [3.5, 6.9], id: 'algl', text: 'not this', color: 'pink'}, {seg: [[4.45, 0.5], [4.45, 6]], id: 'vh', color: 'green', dashed: true, label: '$h$', anchor: 'e'}]}]),
        b("Some quick ones. A ball of mass nought point five kilograms at twelve metres per second has kinetic energy a half times nought point five times one forty-four: thirty-six joules.",
          [{math: R`\tfrac12(0.5)(12^2) = 36\ \text{J}`, id: 'q1'}], {t: '$\\tfrac12(0.5)(12^2) = 36$ J.'}),
        b("A car of mass twelve hundred kilograms speeds up from ten to twenty metres per second. The gain is a half times twelve hundred, times four hundred minus one hundred: one hundred and eighty thousand joules.",
          [{math: R`\tfrac12(1200)(20^2 - 10^2) = 180\,000\ \text{J}`, id: 'q2'}], {t: '$\\tfrac12(1200)(20^2 - 10^2) = 180\\,000$ J.'}),
        b("And a twenty kilogram crate pushed ten metres up a slope at thirty degrees rises ten sin thirty, which is five metres. So it gains twenty times nine point eight times five: nine hundred and eighty joules.",
          [{math: R`20 \times 9.8 \times 10\sin 30^\circ = 980\ \text{J}`, id: 'q3'}], {pause: 1.2, t: '$h = 10\\sin 30^\\circ = 5$ m, so the gain is $20 \\times 9.8 \\times 5 = 980$ J.'}),
        b("Your turn. A cyclist and bike, of total mass sixty kilograms, speed up from four to six metres per second while climbing two metres vertically. Find the gain in kinetic energy, and the gain in potential energy.",
          [{clear: 'board'}, {try: 'Pause the video and try: 60 kg, speed 4 → 6 m s⁻¹, climbing 2 m. Find the gains in kinetic and potential energy.', seconds: 25}]),
        b("Kinetic: a half times sixty, times thirty-six minus sixteen, which is six hundred joules. Potential: sixty times nine point eight times two, which is one thousand one hundred and seventy-six joules.",
          [{answer: R`\Delta\text{KE} = 600\ \text{J},\quad \Delta\text{GPE} = 1176\ \text{J}`}], {pause: 1.4}),
        b("Here's the classic slip with the car. Someone squares the change in speed: a half times twelve hundred times ten squared. That's sixty thousand, a third of the right answer. Square each speed first, then subtract.",
          [{math: R`\tfrac12(1200)(20 - 10)^2 = 60\,000`, id: 'bad'}, {strike: 'bad'}]),
        b("So: kinetic energy is a half m v squared, potential energy is m g h, and both are measured in joules.",
          [{text: 'KE $= \\tfrac12mv^2$, GPE $= mgh$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 3: conservation of mechanical energy */
    { part: 'Conservation of mechanical energy', k: [3], layout: 'split',
      figure: { view: [0, 10, 0, 6], axes: false, equal: true },
      beats: [
        b("A skateboarder drops into a smooth half pipe from the top of one side. Ignoring friction, they rise to exactly the same height on the other side, and no higher. Why that height?",
          [{title: 'Conservation of mechanical energy'}, {draw: {fn: '0.3*(x-3)^2+1', domain: [0, 6], color: 'white', id: 'tr'}}]),
        b("Watch the energy. At the top, it's all potential. Going down, potential turns into kinetic. At the bottom it's mostly kinetic, and climbing the far side turns it back.",
          [{draw: [{point: [0.2, 3.35], id: 'ball', color: 'yellow'}, {bars: {values: [2.4, 0], x0: 7.6, width: 0.9, labels: ['PE', 'KE']}, id: 'en', color: 'green'}]},
           {animate: {id: 'ball', to: {point: [3, 1]}, dur: 2.2}, at: 1.5}, {animate: {id: 'en', to: {bars: {values: [0, 2.4]}}, dur: 2.2}, at: 1.5},
           {animate: {id: 'ball', to: {point: [5.8, 3.35]}, dur: 2.2}, at: 3.9}, {animate: {id: 'en', to: {bars: {values: [2.4, 0]}}, dur: 2.2}, at: 3.9}]),
        b("The total stays the same all the way. So the skateboarder stops when it's all potential again, which is back at the starting height.",
          [{text: 'KE $+$ PE stays constant', tone: 'accent'}, {draw: [{seg: [[0, 3.35], [6.2, 3.35]], id: 'sh', color: 'muted', dashed: true}, {label: [3, 3.45], id: 'shl', text: 'same height', anchor: 'n'}]}], {pause: 1}),
        b("Here's the precise rule. If the only force doing work is the weight, then kinetic energy plus potential energy is constant. Energy at the start equals energy at the end.",
          [{math: R`\tfrac12mu^2 + mgh_1 = \tfrac12mv^2 + mgh_2`, id: 'c'}, {box: 'c'}], {pause: 1.4, t: 'If only the weight does work: $\\tfrac12mu^2 + mgh_1 = \\tfrac12mv^2 + mgh_2$.'}),
        b("Why is it true? The work done by the weight is exactly the potential energy lost. And from the last part, the total work done equals the gain in kinetic energy. So potential lost equals kinetic gained.",
          [{math: R`\text{work by weight} = mg(h_1 - h_2) = \tfrac12mv^2 - \tfrac12mu^2`, id: 'why'}], {t: 'Work done by the weight $= mg(h_1 - h_2) = \\tfrac12mv^2 - \\tfrac12mu^2$.'}),
        b("But hang on, the track pushes on the skateboarder too. Doesn't that do work? No. On a smooth track the push is at right angles to the motion, so it does no work at all. That's why this works on curved tracks, where suvat can't help.",
          [{text: 'A normal reaction is perpendicular to the motion: it does no work', tone: 'good'}, {fade: 'sh'}, {fade: 'shl'}, {animate: {id: 'ball', to: {point: [4.5, 1.675]}, dur: 1.2}},
           {draw: [{vector: [[4.5, 1.675], [5.84, 2.88]], color: 'green', label: 'motion', anchor: 'se'}, {vector: [[4.5, 1.675], [3.3, 3.01]], color: 'orange', label: 'push', anchor: 'w'}, {angle: [[5.84, 2.88], [4.5, 1.675], [3.3, 3.01]], right: true}], at: 1.3}], {pause: 1.2}),
        b("Here's an example. A ball is thrown from the top of a cliff five metres high, at eight metres per second. Find its speed when it hits the sea below.",
          [{clear: 'all'}, {text: 'A ball is thrown at $8$ m s$^{-1}$ from a cliff $5$ m high. Find its speed at the sea.', id: 'q'},
           {draw: [{poly: [[0, 0.4], [3, 0.4], [3, 4.4], [0, 4.4]], color: 'muted', fill: true}, {seg: [[3, 0.4], [10, 0.4]], color: 'blue'}, {param: ['3+1.6*t', '4.4+1.2*t-0.98*t^2'], t: [0, 2.83], color: 'yellow', dashed: true}, {seg: [[9.6, 0.4], [9.6, 4.4]], color: 'muted', arrow: false, label: '$5$'}]}]),
        b("Notice, it doesn't say which direction it's thrown in. With energy, you don't need to know. Take the sea as the zero level for potential energy.",
          [{text: 'Zero level: the sea', tone: 'muted'}, {draw: [{vector: [[3, 4.4], [4.6, 5.6]], color: 'green', label: '$8$', anchor: 'nw'}, {vector: [[3, 4.4], [4.9, 4.4]], color: 'muted', dashed: true, label: '?', anchor: 's'}, {label: [5.4, 0.45], text: 'PE $= 0$', anchor: 'n', color: 'yellow'}]}]),
        b("Energy at the top: a half m times sixty-four, plus m g times five. Energy at the sea: a half m v squared, and no potential energy.",
          [{math: R`\tfrac12m(8^2) + m(9.8)(5) = \tfrac12mv^2`, id: 's1'}, {draw: {point: [7.53, 0.4], id: 'land', color: 'yellow', label: '$v$?', anchor: 'ne'}}], {t: '$\\tfrac12m(8^2) + m(9.8)(5) = \\tfrac12mv^2$.'}),
        b("The mass cancels from every term. Doubling it gives v squared equals sixty-four plus ninety-eight, which is one sixty-two. So v is about twelve point seven metres per second.",
          [{math: R`v^2 = 64 + 98 = 162,\quad v \approx 12.7\ \text{m s}^{-1}`, id: 's2'}, {box: 's2'}], {pause: 1.4, t: '$v^2 = 64 + 98 = 162$, so $v \\approx 12.7$ m s$^{-1}$.'}),
        b("Your turn. A bead is threaded on a smooth wire. It passes a point A at three metres per second. Point B is one point two metres below A. Find the speed of the bead at B.",
          [{clear: 'board'}, {try: 'Pause the video and try: a bead on a smooth wire passes A at 3 m s⁻¹. B is 1.2 m below A. Find its speed at B.', seconds: 20}, {clear: 'figure'},
           {draw: [{fn: '3.4+0.6*cos(0.6283*(x-2))', domain: [0.6, 8.4], id: 'wire', color: 'white'}, {point: [2, 4], label: '$A$', anchor: 'n'}, {vector: [[2, 4], [3.2, 4]], color: 'green', label: '$3$', anchor: 'n', labelAt: 0.8},
             {point: [7, 2.8], id: 'pB', label: '$B$', anchor: 's'}, {seg: [[1.2, 2.8], [7, 2.8]], color: 'muted', dashed: true}, {seg: [[1.2, 4], [1.2, 2.8]], color: 'yellow', label: '$1.2$', anchor: 'w'}]}]),
        b("A half v squared equals a half times nine, plus nine point eight times one point two. So v squared is nine plus twenty-three point five two, which is thirty-two point five two, and v is about five point seven metres per second.",
          [{answer: R`v^2 = 9 + 2(9.8)(1.2) = 32.52,\ v \approx 5.70\ \text{m s}^{-1}`}, {draw: {vector: [[7, 2.8], [8.9, 2.8]], color: 'green', label: '$5.70$', anchor: 'n'}}], {pause: 1.4}),
        b("The mistake to avoid: on a curved track, writing a equals g sin theta and using suvat. The slope keeps changing, so the acceleration isn't constant, and suvat doesn't apply.",
          [{math: R`a = g\sin\theta,\ v^2 = u^2 + 2as`, id: 'bad'}, {strike: 'bad'}, {draw: [{seg: [[2.4, 4.02], [3.6, 3.75]], color: 'pink'}, {seg: [[3.9, 3.63], [5.1, 3.17]], color: 'pink'}, {label: [6.4, 5.2], text: 'the slope keeps changing', color: 'pink'}]}]),
        b("So: when only the weight does work, kinetic plus potential energy stays the same.",
          [{text: 'Only weight does work $\\Rightarrow$ KE $+$ PE is constant', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: the work-energy principle */
    { part: 'The work–energy principle', k: [2], layout: 'split',
      figure: { view: [0, 9, 0, 6.2], axes: false, equal: true },
      beats: [
        b("Real slopes are rough. A box sliding down one arrives slower than it would on ice. So where did the missing energy go?",
          [{title: 'The work–energy principle'}, {draw: [{seg: [[0.5, 0.8], [8.5, 5.42]], color: 'white'}, {seg: [[0.5, 0.8], [8.5, 0.8]], color: 'muted'}, {poly: B0.poly, id: 'box', color: 'blue'}, {angle: [[3, 0.8], [0.5, 0.8], [3, 2.24]], label: R`$30^\circ$`}]}]),
        b("It went into heat and sound, through the work done against friction. Friction takes mechanical energy away, and it doesn't give it back.",
          [{animate: {id: 'box', to: {poly: B1.poly}, dur: 3}}]),
        b("So here's the principle. The work done by forces other than the weight equals the change in mechanical energy. Work done against a resistance is a loss.",
          [{text: 'Work done by other forces $=$ change in KE $+$ PE', tone: 'accent'},
           {math: R`\text{KE}_1 + \text{PE}_1 - W_{\text{against}} = \text{KE}_2 + \text{PE}_2`, id: 'p'}, {box: 'p'}], {pause: 1.4, t: 'Work done by other forces equals the change in mechanical energy: $\\text{KE}_1 + \\text{PE}_1 - W_{\\text{against}} = \\text{KE}_2 + \\text{PE}_2$.'}),
        b("Why? The total work done by all the forces is the gain in kinetic energy. Split that total into the weight's share, which is the potential energy lost, and everything else. Rearrange, and you get this.",
          [{text: 'Total work $=$ gain in KE; the weight\'s share $=$ loss of PE', tone: 'muted'},
           {draw: [{vector: [B1.c, [B1.c[0], r2(B1.c[1] - 1.8)]], id: 'w3', color: 'white', label: 'weight: PE', anchor: 'e'}, {vector: [B1.at(1.4, 0.5), B1.at(2.6, 0.5)], id: 'f3', color: 'pink', label: 'other forces', anchor: 'nw'}]}]),
        b("Let's do one. A box of mass three kilograms slides from rest four metres down a rough slope at thirty degrees. The coefficient of friction is nought point two. Find its speed after the four metres.",
          [{clear: 'board'}, {text: 'A $3$ kg box slides from rest $4$ m down a slope at $30^\\circ$, $\\mu = 0.2$. Find its speed.', id: 'q'},
           {fade: 'w3'}, {fade: 'f3'}, {animate: {id: 'box', to: {poly: B0.poly}, dur: 0.6}},
           {draw: [{vector: [B0.c, [r2(B0.c[0] - 1.1), r2(B0.c[1] + 1.9)]], id: 'Rv', color: 'green', label: '$R$'}, {vector: [B0.c, [B0.c[0], r2(B0.c[1] - 2.2)]], id: 'Wv', color: 'white', label: '$3g$'}, {vector: [B0.at(1.4, 0.5), B0.at(2.8, 0.5)], id: 'Fr', color: 'pink', label: '$F$'}], at: 0.8}],
          {t: 'A $3$ kg box slides from rest $4$ m down a slope at $30^\\circ$ with $\\mu = 0.2$. Find its speed.'}),
        b("First, the normal reaction. Resolve at right angles to the slope: R is three g cos thirty, about twenty-five point five newtons.",
          [{math: R`R = 3g\cos 30^\circ \approx 25.46\ \text{N}`, id: 's1'}, {highlight: 'Rv'}], {t: '$R = 3g\\cos 30^\\circ \\approx 25.46$ N.'}),
        b("Friction is mu R: nought point two times that, about five point oh nine newtons. Over four metres, the work done against it is about twenty point four joules.",
          [{math: R`W = 0.2 \times 25.46 \times 4 \approx 20.37\ \text{J}`, id: 's2'}, {highlight: 'Fr'}], {t: '$W = \\mu R \\times 4 = 0.2 \\times 25.46 \\times 4 \\approx 20.37$ J.'}),
        b("The box drops four sin thirty, which is two metres. So it loses three times nine point eight times two: fifty-eight point eight joules of potential energy.",
          [{math: R`\text{PE lost} = 3(9.8)(2) = 58.8\ \text{J}`, id: 's3'}], {t: 'It drops $4\\sin 30^\\circ = 2$ m, so it loses $3(9.8)(2) = 58.8$ J of potential energy.'}),
        b("Now the principle. The kinetic energy at the end is the potential energy lost, minus the work against friction: fifty-eight point eight minus twenty point three seven, about thirty-eight point four joules.",
          [{math: R`\tfrac12(3)v^2 = 58.8 - 20.37 = 38.43`, id: 's4'}, {animate: {id: 'box', to: {poly: B1.poly}, dur: 2.5}}, {fade: 'Rv'}, {fade: 'Fr'}, {fade: 'Wv'}], {t: '$\\tfrac12(3)v^2 = 58.8 - 20.37 = 38.43$.'}),
        b("So v squared is about twenty-five point six, and v is about five point oh six metres per second.",
          [{math: R`v \approx 5.06\ \text{m s}^{-1}`, id: 's5'}, {box: 's5'}], {pause: 1.4}),
        b("Your turn. A ball of mass nought point two kilograms is dropped from a height of ten metres. It hits the ground at twelve metres per second. Find the work done against air resistance, and the average resistance.",
          [{clear: 'board'}, {try: 'Pause the video and try: a 0.2 kg ball is dropped from 10 m and lands at 12 m s⁻¹. Find the work done against air resistance, and the average resistance.', seconds: 25}, {clear: 'figure'},
           {draw: [{seg: [[0, 0.6], [9, 0.6]], color: 'muted'}, {point: [4.5, 5.6], id: 'bl', color: 'yellow', label: '$0.2$ kg', anchor: 'e'}, {seg: [[6.6, 0.6], [6.6, 5.6]], color: 'muted', label: '$10$ m', anchor: 'e'}]},
           {animate: {id: 'bl', to: {point: [4.5, 0.75]}, dur: 2.2}, at: 1.2}, {draw: {vector: [[3.6, 2.4], [3.6, 3.6]], color: 'pink', label: 'air', anchor: 'w'}, at: 2}]),
        b("It loses nineteen point six joules of potential energy, but only gains fourteen point four joules of kinetic. So five point two joules went into air resistance. Over ten metres, that's an average resistance of nought point five two newtons.",
          [{answer: R`W = 19.6 - 14.4 = 5.2\ \text{J},\quad \bar F = \tfrac{5.2}{10} = 0.52\ \text{N}`}, {clear: 'figure'},
           {draw: [{seg: [[0.8, 0.6], [8.2, 0.6]], color: 'muted'}, {rect: [[0.8, 0.6], 1.4, 3.92], color: 'blue'}, {rect: [[3.8, 0.6], 1.4, 2.88], color: 'green'}, {label: [1.5, 0.3], text: 'PE lost'}, {label: [4.5, 0.3], text: 'KE gained'},
             {label: [1.5, 4.85], text: '$19.6$ J'}, {label: [4.5, 3.8], text: '$14.4$ J'}, {seg: [[2.2, 4.52], [5.6, 4.52]], color: 'muted', dashed: true}, {seg: [[5.6, 3.48], [5.6, 4.52]], color: 'pink', label: '$5.2$ J to air', anchor: 'e'}]}], {pause: 1.4}),
        b("The mistake to avoid: taking the friction as mu m g on a slope. On the slope the normal reaction is m g cos theta, so friction is smaller than mu m g.",
          [{math: R`F = 0.2 \times 3g`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[0.5, 0.8], [8.5, 5.42]], color: 'white'}, {seg: [[0.5, 0.8], [8.5, 0.8]], color: 'muted'}, {poly: B1.poly, color: 'blue'}, {angle: [[3, 0.8], [0.5, 0.8], [3, 2.24]], label: R`$30^\circ$`},
             {vector: [B1.c, [r2(B1.c[0] - 0.8), r2(B1.c[1] + 1.39)]], color: 'green', label: '$R$', anchor: 'w'}, {vector: [B1.at(1.3, 1), [r2(B1.at(1.3, 1)[0] - 0.93), r2(B1.at(1.3, 1)[1] + 1.6)]], color: 'pink', dashed: true, label: '$3g$?', anchor: 'e'},
             {label: [6.6, 1.8], text: R`$R = 3g\cos 30^\circ$`, color: 'green'}]}]),
        b("So: work done against resistances is the mechanical energy you lose.",
          [{text: 'Energy at start $-$ work against resistances $=$ energy at end', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: power */
    { part: 'Power', k: [4], layout: 'split',
      figure: { view: [0, 10, 0, 6], axes: false, equal: true },
      beats: [
        b("Put your foot down in a car. It surges forward at first, then speeds up less and less, until it settles at a top speed. Why does it run out of push?",
          [{title: 'Power'}, {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[3.6, 1], 2.8, 1.4], color: 'blue', label: 'car'}]}]),
        b("Because an engine has a fixed power. Power is the rate of doing work: how many joules per second. Its unit is the watt, one joule per second.",
          [{text: 'Power: the rate of doing work, in watts (J s$^{-1}$)', tone: 'accent'}, {draw: {label: [5, 3.4], id: 'pl', text: '$P$ joules every second', color: 'yellow'}}]),
        b("Here's the link to force. Power is the work done per second. In a short time the work is the force times the small distance moved, so the power is force times distance per second. And distance per second is the velocity.",
          [{math: R`P = \frac{dW}{dt} = F\,\frac{dx}{dt} = Fv`, id: 'p'}, {box: 'p'},
           {draw: [{vector: [[6.4, 1.7], [8.2, 1.7]], id: 'pf', color: 'orange', label: '$F$', anchor: 'n'}, {seg: [[6.4, 0.6], [9.4, 0.6]], id: 'pv', color: 'green', arrow: true, label: '$v$ m in 1 s', anchor: 's'}], at: 1}], {pause: 1.4, t: '$P = \\dfrac{dW}{dt} = F\\,\\dfrac{dx}{dt} = Fv$.'}),
        b("So with the power fixed, the driving force is P over v. The faster you go, the smaller the driving force. Watch it shrink as the speed builds.",
          [{math: R`\text{driving force} = \frac{P}{v}`, id: 'df'}, {fade: 'pf'}, {fade: 'pv'}, {draw: [{vector: [[6.4, 1.9], [9.6, 1.9]], id: 'D', color: 'green', label: R`$\tfrac Pv$`}, {vector: [[3.6, 1.5], [2.4, 1.5]], color: 'pink', label: '$R$'}]},
           {animate: {id: 'D', to: {vector: [[6.4, 1.9], [7.6, 1.9]]}, dur: 4}, at: 2.5}], {t: 'Driving force $= \\dfrac{P}{v}$.'}),
        b("Meanwhile the resistance stays put. When the driving force has shrunk to match the resistance, the resultant force is zero, so there's no acceleration. That's the top speed.",
          [{text: 'At top speed: driving force $=$ resistance', tone: 'good', id: 'top'}, {box: 'top'}], {pause: 1.3}),
        b("Here's an example. A car of mass nine hundred kilograms has an engine of power eighteen kilowatts. The resistance is a constant six hundred newtons. Find its top speed on a level road.",
          [{clear: 'board'}, {text: 'Mass $900$ kg, power $18$ kW, resistance $600$ N, level road. Find the top speed.', id: 'q'}, {fade: 'pl'},
           {draw: [{label: [5, 3.2], text: '$900$ kg, $18$ kW', color: 'yellow'}, {label: [2.3, 1.5], text: '$600$ N', color: 'pink', anchor: 'w'}]}], {t: 'A car of mass $900$ kg has power $18$ kW and resistance $600$ N. Find its top speed on a level road.'}),
        b("At top speed, P over v equals the resistance. So eighteen thousand over v equals six hundred, and v is thirty metres per second.",
          [{math: R`\frac{18\,000}{v} = 600,\quad v = 30\ \text{m s}^{-1}`, id: 's1'}, {box: 's1'}], {pause: 1.3, t: '$\\dfrac{18\\,000}{v} = 600$, so $v = 30$ m s$^{-1}$.'}),
        b("Now find its acceleration when it's going at fifteen metres per second. The driving force is eighteen thousand over fifteen, which is twelve hundred newtons.",
          [{math: R`\frac{18\,000}{15} = 1200\ \text{N}`, id: 's2'}, {animate: {id: 'D', to: {vector: [[6.4, 1.9], [8.8, 1.9]]}, dur: 1.5}}], {t: 'At $15$ m s$^{-1}$: driving force $= \\dfrac{18\\,000}{15} = 1200$ N.'}),
        b("Newton's second law: twelve hundred minus six hundred equals nine hundred a. So a is six hundred over nine hundred, about nought point six six seven metres per second squared.",
          [{math: R`1200 - 600 = 900a,\quad a \approx 0.667\ \text{m s}^{-2}`, id: 's3'}, {box: 's3'}], {pause: 1.3, t: '$1200 - 600 = 900a$, so $a \\approx 0.667$ m s$^{-2}$.'}),
        b("Your turn. A cyclist works at a steady two hundred and forty watts against a resistance of thirty newtons. The cyclist and bike have a mass of eighty kilograms. Find the top speed, and the acceleration at five metres per second.",
          [{clear: 'board'}, {try: 'Pause the video and try: 240 W against 30 N resistance, mass 80 kg. Find the top speed, and the acceleration at 5 m s⁻¹.', seconds: 25}, {clear: 'figure'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[4, 1], 2, 1.4], color: 'blue', label: 'bike'}, {label: [5, 3.2], text: '$80$ kg, $240$ W', color: 'yellow'},
             {vector: [[4, 1.5], [2.6, 1.5]], color: 'pink', label: '$30$ N', anchor: 'n'}, {vector: [[6, 1.9], [7.6, 1.9]], color: 'green', label: R`$\tfrac{240}{v}$`, anchor: 'n'}]}]),
        b("Top speed: two forty over v equals thirty, so v is eight metres per second. At five metres per second, the driving force is forty-eight newtons, so eighty a equals eighteen, and a is nought point two two five metres per second squared.",
          [{answer: R`v_{\max} = 8\ \text{m s}^{-1};\quad 48 - 30 = 80a,\ a = 0.225\ \text{m s}^{-2}`}], {pause: 1.4}),
        b("And the slip to watch for: writing power as force over velocity. It's force times velocity. A check with units helps: newtons times metres per second is joules per second.",
          [{math: R`P = \frac{F}{v}`, id: 'bad'}, {strike: 'bad'}]),
        b("So: power is force times velocity, and at top speed the driving force equals the resistance.",
          [{text: '$P = Fv$; at top speed, $\\dfrac Pv = $ resistance', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: up a slope */
    { part: 'Power on a slope', k: [5], layout: 'split',
      figure: { view: [0, 7.4, 0, 5.2], axes: false, equal: true },
      beats: [
        b("Take the same car up a hill, with the same engine. Its top speed drops. Something else is now pulling it back. What is it?",
          [{title: 'Power on a slope'}, {draw: [{seg: [[0.3, 0.8], [7.1, 3.97]], color: 'white'}, {seg: [[0.3, 0.8], [7.1, 0.8]], color: 'muted'}, {poly: A15.poly, color: 'blue', label: 'car'}, {angle: [[1.9, 0.8], [0.3, 0.8], Q15], label: R`$\alpha$`}]}]),
        b("It's the weight. Part of the weight acts down the slope: m g sin alpha. The car now fights the resistance and that component together.",
          [{draw: [{vector: [A15.c, [A15.c[0], r2(A15.c[1] - 2)]], color: 'white', label: '$mg$'}, {vector: [A15.at(0.9, 1.35), A15.at(-0.4, 1.35)], color: 'orange', dashed: true, label: R`$mg\sin\alpha$`, anchor: 'n'}]}]),
        b("So resolve along the slope. Up the slope we have the driving force, P over v. Down the slope, the resistance and m g sin alpha. Their difference gives the acceleration.",
          [{draw: [{vector: [A15.at(2, 0.5), A15.at(3.5, 0.5)], color: 'green', label: R`$\tfrac Pv$`}, {vector: [A15.at(0, 0.75), A15.at(-1.1, 0.75)], color: 'pink', label: '$R$', anchor: 'n'}]},
           {math: R`\frac Pv - R - mg\sin\alpha = ma`, id: 'eq'}, {box: 'eq'}], {pause: 1.4, t: 'Along the slope: $\\dfrac Pv - R - mg\\sin\\alpha = ma$.'}),
        b("Why only along the slope? Because at right angles to it, the normal reaction and the other part of the weight cancel. The car doesn't jump off the road.",
          [{text: 'Perpendicular to the slope, the forces balance', tone: 'muted'},
           {draw: [{vector: [A15.at(1.6, 1), A15.at(1.6, 2.2)], id: 'Nn', color: 'green', label: '$N$', anchor: 'e'}, {vector: [A15.at(1.6, 0), A15.at(1.6, -1.2)], id: 'Nc', color: 'white', dashed: true, label: R`$mg\cos\alpha$`, anchor: 'e'}]}]),
        b("Going downhill, the weight's component points the other way and helps the engine. So it changes sign: plus m g sin alpha.",
          [{math: R`\text{downhill: } \frac Pv + mg\sin\alpha - R = ma`, id: 'dn'}], {t: 'Downhill: $\\dfrac Pv + mg\\sin\\alpha - R = ma$.'}),
        b("Here's an example. A lorry of mass five thousand kilograms has an engine of power sixty kilowatts. The resistance is fifteen hundred newtons. It drives up a slope with sin alpha equal to one over twenty-five. Find its top speed.",
          [{clear: 'board'}, {text: 'Lorry: $5000$ kg, $60$ kW, resistance $1500$ N, up a slope with $\\sin\\alpha = \\frac1{25}$. Find its top speed.', id: 'q'}, {fade: 'Nn'}, {fade: 'Nc'}, {draw: {label: [5.6, 1.5], text: R`$\sin\alpha = \tfrac1{25}$`, color: 'yellow'}}],
          {t: 'A lorry of mass $5000$ kg, power $60$ kW, resistance $1500$ N, goes up a slope with $\\sin\\alpha = \\frac1{25}$. Find its top speed.'}),
        b("The weight component is five thousand times nine point eight over twenty-five: nineteen hundred and sixty newtons.",
          [{math: R`mg\sin\alpha = \frac{5000 \times 9.8}{25} = 1960\ \text{N}`, id: 's1'}], {t: '$mg\\sin\\alpha = \\dfrac{5000 \\times 9.8}{25} = 1960$ N.'}),
        b("At top speed, a is zero. So sixty thousand over v equals fifteen hundred plus nineteen sixty, which is three thousand four hundred and sixty.",
          [{math: R`\frac{60\,000}{v} = 1500 + 1960 = 3460`, id: 's2'}], {t: '$\\dfrac{60\\,000}{v} = 1500 + 1960 = 3460$.'}),
        b("So v is sixty thousand over three four six oh, about seventeen point three metres per second.",
          [{math: R`v \approx 17.3\ \text{m s}^{-1}`, id: 's3'}, {box: 's3'}], {pause: 1.4}),
        b("And its acceleration up the slope at ten metres per second? The driving force is six thousand newtons. Six thousand minus three four six oh is two five four oh, so a is two five four oh over five thousand: about nought point five oh eight.",
          [{math: R`6000 - 3460 = 5000a,\quad a = 0.508\ \text{m s}^{-2}`, id: 's4'}], {pause: 1.2, t: 'At $10$ m s$^{-1}$: $6000 - 3460 = 5000a$, so $a = 0.508$ m s$^{-2}$.'}),
        b("One more question you'll meet. What power does the lorry need to climb at a steady twelve metres per second? Steady means the driving force equals three four six oh, so P is three four six oh times twelve: about forty-one point five kilowatts.",
          [{math: R`P = 3460 \times 12 = 41\,520\ \text{W}`, id: 's5'}], {pause: 1.2, t: 'At a steady $12$ m s$^{-1}$: $P = 3460 \\times 12 = 41\\,520$ W $\\approx 41.5$ kW.'}),
        b("Your turn. A car of mass one thousand kilograms has an engine of power thirty kilowatts and a resistance of five hundred newtons. Find its top speed up a slope with sin alpha equal to one over twenty.",
          [{clear: 'board'}, {try: 'Pause the video and try: 1000 kg, 30 kW, resistance 500 N, up a slope with sin α = 1/20. Find the top speed.', seconds: 25}]),
        b("The weight component is one thousand times nine point eight over twenty, which is four ninety. So thirty thousand over v equals nine ninety, and v is about thirty point three metres per second.",
          [{answer: R`\frac{30\,000}{v} = 500 + 490,\ v \approx 30.3\ \text{m s}^{-1}`}], {pause: 1.4}),
        b("The mistake to avoid: forgetting the weight's component and setting P over v equal to the resistance alone. That gives the lorry forty metres per second, its top speed on the flat, not up the hill.",
          [{math: R`\frac{60\,000}{v} = 1500 \Rightarrow v = 40`, id: 'bad'}, {strike: 'bad'}]),
        b("So: on a slope, resolve along it, and include m g sin alpha with the right sign.",
          [{text: '$\\dfrac Pv - R \\mp mg\\sin\\alpha = ma$: minus uphill, plus downhill', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
