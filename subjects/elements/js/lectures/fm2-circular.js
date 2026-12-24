/* Elements lecture: Circular motion (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-circular",
 "viz": [
  "orbit",
  {}
 ],
 "iv": {
  "2": [
   "force",
   {
    "kind": "hang"
   }
  ]
 },
 "hook": "So today, we're going to work out what keeps something moving in a circle, from a car on a roundabout to a rollercoaster going upside down. And by the end, you'll be able to handle horizontal circles, conical pendulums and banked tracks, and find whether a particle makes it all the way round a vertical circle. Here's the puzzle to keep in mind. At the top of a loop the loop, the riders are upside down. So why don't they fall out? It's all about speed.",
 "ideas": [
  "First, how fast is it turning? Angular speed, omega, is measured in radians per second. One full revolution is two pi radians. So to turn revolutions per minute into radians per second, multiply by two pi and divide by sixty.",
  "Now here's the surprising part. Even at a steady speed, something going round a circle is accelerating, because its direction keeps changing. The acceleration points towards the centre, and it's r omega squared, or v squared over r. And v and omega are linked by v equals r omega.",
  "So how do you solve a horizontal circle? Resolve in two directions. Vertically, there's no acceleration, so the forces balance. Horizontally, towards the centre, the resultant force equals m r omega squared. But remember: that central force isn't an extra force. It's the resultant of the forces you've already drawn.",
  "The conical pendulum is a classic. A particle on a string swings round in a horizontal circle, with the string tracing out a cone. Vertically, T cos theta equals m g. Towards the centre, T sin theta equals m r omega squared, and the radius is l sin theta. Put those together and a lovely result drops out: T equals m l omega squared.",
  "Why are roads and cycle tracks banked? Have a look at the slope. On a banked track, the normal reaction tilts inwards, so part of it pushes the car towards the centre. With no friction, tan theta equals v squared over r g, and that's the one speed where the car needs no friction at all. Go faster, and friction acts down the slope. Go slower, and it acts up the slope.",
  "Now vertical circles. The speed changes as the particle goes up and down, so use conservation of energy to find the speed at any point. Then at that point, write the resultant force towards the centre equals m v squared over r. Energy for the speed, then F equals m a for the force.",
  "But in a vertical circle, the acceleration isn't only towards the centre. The weight has a component along the path, so the particle speeds up on the way down and slows on the way up. That's the tangential acceleration. So there's a radial part, v squared over r, and a tangential part, from the weight.",
  "When does a particle on a string leave the circle? When the tension drops to zero. At that moment, the string goes slack, and the particle flies off as a projectile. So set T equals zero at that point, and solve.",
  "So does it make it all the way round? It depends what's holding it. A particle on a string, like a rollercoaster car on the inside of a loop, needs the tension or reaction to be at least zero at the top. That's why it has to be going fast enough. But a bead on a wire, or a particle on a rod, can't fall off, so it only needs to reach the top with some speed left over."
 ],
 "examples": [
  {
   "q": "A car of mass $1000$ kg drives round a horizontal circle of radius $50$ m at $15$ m s$^{-1}$. Find the friction force needed.",
   "steps": [
    "F = \\dfrac{mv^2}{r}",
    "= \\dfrac{1000 \\times 15^2}{50} = 4500 \\text{ N}"
   ],
   "a": "4500\\text{ N}",
   "say": [
    "On a flat road, friction alone has to provide the force towards the centre, m v squared over r.",
    "That's a thousand times fifteen squared, over fifty, which is four thousand five hundred newtons."
   ]
  },
  {
   "q": "A particle on a string of length $0.8$ m moves in a vertical circle. Find the least speed at the top for the string to stay taut.",
   "steps": [
    "\\text{At the top: } T + mg = \\dfrac{mv^2}{0.8}",
    "T \\ge 0 \\Rightarrow v^2 \\ge 0.8g = 7.84",
    "v \\ge 2.8 \\text{ m s}^{-1}"
   ],
   "a": "2.8\\text{ m s}^{-1}",
   "say": [
    "At the top, both the tension and the weight point down, towards the centre: T plus m g equals m v squared over nought point eight.",
    "For the string to stay taut, T has to be at least zero, so v squared is at least nought point eight g, which is seven point eight four.",
    "So the least speed at the top is two point eight metres per second."
   ]
  },
  {
   "q": "A particle moves in a circle of radius $2$ m at $3$ rad s$^{-1}$. Find its speed and its acceleration.",
   "steps": [
    "v = r\\omega = 2 \\times 3 = 6 \\text{ m s}^{-1}",
    "a = r\\omega^2 = 2 \\times 9 = 18 \\text{ m s}^{-2} \\text{ towards the centre}"
   ],
   "a": "6\\text{ m s}^{-1},\\ 18\\text{ m s}^{-2}",
   "say": [
    "The speed is r omega: two times three, six metres per second.",
    "The acceleration is r omega squared: two times nine, eighteen metres per second squared, towards the centre."
   ]
  },
  {
   "q": "A wheel turns at $45$ revolutions per minute. Find its angular speed in rad s$^{-1}$.",
   "steps": [
    "45 \\text{ rev min}^{-1} = 45 \\times 2\\pi \\text{ rad per } 60 \\text{ s}",
    "\\omega = \\dfrac{90\\pi}{60} = 1.5\\pi",
    "= 4.71 \\text{ rad s}^{-1}"
   ],
   "a": "4.71\\text{ rad s}^{-1}",
   "say": [
    "Each revolution is two pi radians, so forty-five revolutions is ninety pi radians, every sixty seconds.",
    "Divide by sixty: one point five pi.",
    "That's about four point seven one radians per second."
   ]
  },
  {
   "q": "A particle of mass $0.2$ kg on a light string of length $0.5$ m moves as a conical pendulum with $\\omega = 5$ rad s$^{-1}$. Find the tension and the angle between the string and the vertical.",
   "steps": [
    "T\\sin\\theta = m(l\\sin\\theta)\\omega^2 \\Rightarrow T = ml\\omega^2",
    "T = 0.2 \\times 0.5 \\times 25 = 2.5 \\text{ N}",
    "T\\cos\\theta = mg:\\ \\cos\\theta = \\dfrac{1.96}{2.5} \\Rightarrow \\theta = 38.4^\\circ"
   ],
   "a": "2.5\\text{ N},\\ 38.4^\\circ",
   "say": [
    "Towards the centre, T sin theta equals m times l sin theta times omega squared. The sin thetas cancel, so T equals m l omega squared.",
    "That's nought point two times nought point five times twenty-five, which is two point five newtons.",
    "Vertically, T cos theta equals m g, so cos theta is one point nine six over two point five, and theta is about thirty-eight point four degrees."
   ]
  },
  {
   "q": "A track of radius $80$ m is banked at $15^\\circ$. Find the speed at which a car has no tendency to slip.",
   "steps": [
    "R\\cos 15^\\circ = mg,\\quad R\\sin 15^\\circ = \\dfrac{mv^2}{80}",
    "\\tan 15^\\circ = \\dfrac{v^2}{80g}",
    "v^2 = 784\\tan 15^\\circ = 210.1 \\Rightarrow v = 14.5 \\text{ m s}^{-1}"
   ],
   "a": "14.5\\text{ m s}^{-1}",
   "say": [
    "With no friction, the normal reaction does both jobs: R cos fifteen holds up the weight, and R sin fifteen gives the force towards the centre.",
    "Divide one equation by the other: tan fifteen equals v squared over eighty g.",
    "So v squared is seven hundred and eighty-four tan fifteen, about two hundred and ten, and v is about fourteen point five metres per second."
   ]
  },
  {
   "q": "A bead is threaded on a smooth circular wire of radius $0.5$ m in a vertical plane. Find the least speed it needs at the bottom to travel all the way round.",
   "steps": [
    "\\text{A bead cannot leave the wire, so it only needs } v > 0 \\text{ at the top}",
    "\\tfrac12mu^2 = \\tfrac12mv^2 + mg(2 \\times 0.5)",
    "v > 0 \\Rightarrow u^2 > 2g = 19.6 \\Rightarrow u > 4.43 \\text{ m s}^{-1}"
   ],
   "a": "u > 4.43\\text{ m s}^{-1}",
   "say": [
    "A bead can't fall off the wire, so it just needs to still be moving at the top.",
    "Energy: kinetic energy at the bottom equals kinetic energy at the top, plus the potential energy for rising one metre.",
    "For v to be more than zero, u squared must be more than two g, nineteen point six, so u must be more than about four point four three metres per second."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  const TAU = 6.283;
  /* things that turn with the angle a (a parameter, so animating it turns them round the centre) */
  const radius = (r, a, o) => Object.assign({param: ['t*' + r + '*cos(a)', 't*' + r + '*sin(a)'], t: [0, 1], params: {a}}, o);
  const dot = (r, a, o) => Object.assign({param: [r + '*cos(a)+0.13*cos(t)', r + '*sin(a)+0.13*sin(t)'], t: [0, TAU], params: {a}}, o);
  /* hanging from the centre: angle a from the downward vertical */
  const hang = (r, a, o) => Object.assign({param: ['t*' + r + '*sin(a)', '-t*' + r + '*cos(a)'], t: [0, 1], params: {a}}, o);
  const hdot = (r, a, o) => Object.assign({param: [r + '*sin(a)+0.14*cos(t)', '-' + r + '*cos(a)+0.14*sin(t)'], t: [0, TAU], params: {a}}, o);
  EL.lec.specs['fm2-circular'].video = { asks: 2, scenes: [

    /* Part 1: angular speed */
    { part: 'Angular speed', k: [0, 1], layout: 'split',
      figure: { view: [-3, 3, -3, 3], axes: false, equal: true },
      beats: [
        b("So today, we're going to look at things that go round in circles: a record on a turntable, a car on a banked track, a ball on a string swung in a loop. And by the end, you'll be able to find the forces that keep something moving in a circle, horizontal or vertical, and say when it leaves the circle.",
          [{title: 'Angular speed'}, {draw: {circle: [[0, 0], 2.4], color: 'muted'}}]),
        b("Here's a question. On a spinning record, a point near the edge whizzes round much faster than a point near the middle. But in another sense they're going at the same rate. What's the same?",
          [{draw: [radius(2.4, 0, {id: 'rad', color: 'white'}), dot(2.2, 0, {id: 'P', color: 'yellow'}), dot(0.9, 0, {id: 'Q', color: 'pink'})]},
           {animate: {id: 'rad', to: {params: {a: TAU}}, dur: 5}, at: 1.6}, {animate: {id: 'P', to: {params: {a: TAU}}, dur: 5}, at: 1.6}, {animate: {id: 'Q', to: {params: {a: TAU}}, dur: 5}, at: 1.6}]),
        b("The angle they turn through. Every point on the record turns through the same angle each second. That rate is the angular speed, and we call it omega.",
          [{text: 'Angular speed $\\omega$: the angle turned per second', tone: 'accent'}, {draw: {seg: [[0, 0], [2.4, 0]], id: 'r0', color: 'muted', dashed: true}},
           {animate: {id: 'rad', to: {params: {a: 7.183}}, dur: 1.6}, at: 0.4}, {animate: {id: 'P', to: {params: {a: 7.183}}, dur: 1.6}, at: 0.4}, {animate: {id: 'Q', to: {params: {a: 7.183}}, dur: 1.6}, at: 0.4},
           {draw: [{angle: [[1, 0], [0, 0], [0.62, 0.78]], id: 'om', label: R`$\omega$`}, {label: [0, 2.75], id: 'sa', text: 'same angle each second', color: 'yellow'}], at: 2.2}], {t: 'Angular speed $\\omega$ is the angle turned through per second.'}),
        b("We measure the angle in radians, so omega is in radians per second. One whole revolution is two pi radians.",
          [{math: R`1\ \text{rev} = 2\pi\ \text{rad}`, id: 'rev'}], {t: 'One revolution $= 2\\pi$ radians, so $\\omega$ is in rad s$^{-1}$.'}),
        b("So if something turns at n revolutions per minute, that's two pi n radians every sixty seconds. Divide by sixty to get radians per second.",
          [{math: R`n\ \text{rpm} = \frac{2\pi n}{60}\ \text{rad s}^{-1}`, id: 'rpm'}, {box: 'rpm'}], {pause: 1.3, t: '$n$ rpm $= \\dfrac{2\\pi n}{60}$ rad s$^{-1}$.'}),
        b("A record turning at forty-five revolutions per minute has omega equal to two pi times forty-five over sixty. That's about four point seven one radians per second.",
          [{math: R`\omega = \frac{2\pi \times 45}{60} \approx 4.71\ \text{rad s}^{-1}`, id: 'e1'}, {fade: 'sa'}, {draw: {label: [0, -2.75], text: '$45$ rpm $\\approx 4.71$ rad s$^{-1}$', color: 'yellow'}}], {t: '$\\omega = \\dfrac{2\\pi \\times 45}{60} \\approx 4.71$ rad s$^{-1}$.'}),
        b("Now, why radians? Because in radians, the arc length is just r times theta. A point at radius r that turns through theta travels a distance r theta.",
          [{clear: 'board'}, {math: R`s = r\theta`, id: 's'}, {clear: 'figure'},
           {draw: [{arc: [[0, 0], 2.2, 0, 70], id: 'arc', color: 'green', label: '$s$'}, {seg: [[0, 0], [2.2, 0]], color: 'white', label: '$r$'}, {seg: [[0, 0], [0.75, 2.07]], color: 'white'}, {angle: [[1, 0], [0, 0], [0.34, 0.94]], label: R`$\theta$`}]}], {t: 'In radians, arc length $s = r\\theta$.'}),
        b("Divide by the time taken. Distance per second is the speed v, and angle per second is omega. So v equals r omega.",
          [{math: R`v = r\omega`, id: 'v'}, {box: 'v'}], {pause: 1.4, t: 'Per second: $v = r\\omega$.'}),
        b("That explains the record. Same omega for every point, but the speed grows with the radius. A point fifteen centimetres from the centre moves at nought point one five times four point seven one, about nought point seven one metres per second.",
          [{math: R`v = 0.15 \times 4.71 \approx 0.707\ \text{m s}^{-1}`, id: 'e2'}], {pause: 1.2, t: '$v = 0.15 \\times 4.71 \\approx 0.707$ m s$^{-1}$.'}),
        b("Your turn. A wheel of radius nought point three metres turns at two hundred revolutions per minute. Find its angular speed, and the speed of a point on the rim.",
          [{clear: 'board'}, {try: 'Pause the video and try: a wheel of radius 0.3 m turns at 200 rpm. Find ω and the speed of a point on its rim.', seconds: 25}, {clear: 'figure'},
           {draw: [{circle: [[0, 0], 2.2], color: 'white'}, {point: [0, 0], color: 'white'}, {seg: [[0, 0], [2.2, 0]], color: 'muted', label: '$0.3$ m', anchor: 's'}, {point: [2.2, 0], id: 'rim', color: 'yellow'},
             {vector: [[2.2, 0], [2.2, 1.5]], id: 'rv', color: 'green', label: '$v$?', anchor: 'e'}, {label: [0, 2.65], text: '$200$ rpm', color: 'yellow'}]}]),
        b("Omega is two pi times two hundred over sixty, about twenty point nine radians per second. The rim moves at nought point three times that: about six point two eight metres per second.",
          [{answer: R`\omega = \tfrac{400\pi}{60} \approx 20.9\ \text{rad s}^{-1},\ v = 0.3\omega \approx 6.28\ \text{m s}^{-1}`}, {fade: 'rv'}, {draw: {vector: [[2.2, 0], [2.2, 1.5]], color: 'green', label: '$6.28$', anchor: 'w'}}], {pause: 1.4}),
        b("The slip to avoid: using revolutions per minute straight in v equals r omega. Nought point three times two hundred gives sixty, which is nonsense. Convert to radians per second first.",
          [{math: R`v = 0.3 \times 200 = 60`, id: 'bad'}, {strike: 'bad'}]),
        b("So: omega is the rate of turning in radians per second, and the speed is r omega.",
          [{text: '$\\omega$ in rad s$^{-1}$, $\\;v = r\\omega$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: acceleration towards the centre */
    { part: 'Acceleration towards the centre', k: [1], layout: 'split',
      figure: { view: [-3, 3, -3, 3], axes: false, equal: true },
      beats: [
        b("A car drives round a roundabout at a steady twenty kilometres an hour. Is it accelerating? Most people say no. The answer is yes.",
          [{title: 'Acceleration towards the centre'}, {draw: {circle: [[0, 0], 2], color: 'muted'}}]),
        b("Why? Because velocity has a direction, and the direction keeps changing. Watch the velocity arrow. It's always along the tangent, and it keeps turning.",
          [{draw: [dot(2, 0.4, {id: 'P', color: 'yellow'}), {param: ['2*cos(a)-t*sin(a)', '2*sin(a)+t*cos(a)'], t: [0, 1.4], params: {a: 0.4}, id: 'vel', color: 'orange', label: '$v$'}]},
           {animate: {id: 'P', to: {params: {a: 2.4}}, dur: 3.5}, at: 1.4}, {animate: {id: 'vel', to: {params: {a: 2.4}}, dur: 3.5}, at: 1.4}]),
        b("So which way is the velocity changing? Take two velocities a moment apart and look at the difference between them. It points straight in, towards the centre.",
          [{draw: [{vector: [[2 * Math.cos(2.4), 2 * Math.sin(2.4)], [1.15 * Math.cos(2.4), 1.15 * Math.sin(2.4)]], id: 'aIn', color: 'pink', label: '$a$'}]}], {pause: 1}),
        b("Let's prove it, and find its size. Put the centre at the origin. A point going round at radius r with angular speed omega is at r cos omega t, r sin omega t.",
          [{math: R`\mathbf r = r\begin{pmatrix}\cos\omega t\\ \sin\omega t\end{pmatrix}`, id: 'd1'}], {t: '$\\mathbf r = r(\\cos\\omega t\\,\\mathbf i + \\sin\\omega t\\,\\mathbf j)$.'}),
        b("Differentiate once for the velocity: r omega times minus sine, cos. That's at right angles to the radius, along the tangent, with size r omega.",
          [{math: R`\dot{\mathbf r} = r\omega\begin{pmatrix}-\sin\omega t\\ \cos\omega t\end{pmatrix}`, id: 'd2'}], {t: '$\\dot{\\mathbf r} = r\\omega(-\\sin\\omega t\\,\\mathbf i + \\cos\\omega t\\,\\mathbf j)$.'}),
        b("Differentiate again: minus r omega squared, times cos, sine. That's minus omega squared times the position vector. So it points back at the centre, with size r omega squared.",
          [{math: R`\ddot{\mathbf r} = -\omega^2\,\mathbf r`, id: 'd3'}, {highlight: 'aIn'}], {pause: 1.3, t: '$\\ddot{\\mathbf r} = -r\\omega^2(\\cos\\omega t\\,\\mathbf i + \\sin\\omega t\\,\\mathbf j) = -\\omega^2\\mathbf r$.'}),
        b("And since v is r omega, r omega squared is the same as v squared over r. Two forms of one fact: pick whichever matches what you're given.",
          [{clear: 'board'}, {math: R`a = r\omega^2 = \frac{v^2}{r}\ \text{ towards the centre}`, id: 'a'}, {box: 'a'}], {pause: 1.5, t: '$a = r\\omega^2 = \\dfrac{v^2}{r}$, towards the centre.'}),
        b("Something has to cause that acceleration. By Newton's second law, the resultant force must point to the centre too, with size m v squared over r.",
          [{math: R`F = \frac{mv^2}{r} = mr\omega^2`, id: 'F'}], {t: 'Resultant force towards the centre: $F = \\dfrac{mv^2}{r} = mr\\omega^2$.'}),
        b("So the roundabout. Radius twenty metres, speed ten metres per second. The acceleration is ten squared over twenty, which is five metres per second squared, towards the centre.",
          [{math: R`a = \frac{10^2}{20} = 5\ \text{m s}^{-2}`, id: 'e1'}, {draw: [{seg: [[0, 0], [-1.47, 1.35]], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}, {label: [0.2, -0.35], text: '$r = 20$', anchor: 'e'}, {label: [0, -2.5], text: '$v = 10$, $a = 5$', color: 'yellow'}]}], {t: '$a = \\dfrac{10^2}{20} = 5$ m s$^{-2}$.'}),
        b("For a car of twelve hundred kilograms, that needs a force of six thousand newtons towards the centre. On a flat road, it comes from friction on the tyres.",
          [{math: R`F = 1200 \times 5 = 6000\ \text{N}`, id: 'e2'}, {box: 'e2'}], {pause: 1.3, t: '$F = 1200 \\times 5 = 6000$ N.'}),
        b("Your turn. A particle moves in a circle of radius nought point five metres with angular speed three radians per second. Find its speed and its acceleration.",
          [{clear: 'board'}, {try: 'Pause the video and try: radius 0.5 m, ω = 3 rad s⁻¹. Find the speed and the acceleration.', seconds: 20}, {clear: 'figure'},
           {draw: [{circle: [[0, 0], 2], color: 'muted'}, {point: [0, 0], color: 'white'}, {seg: [[0, 0], [1.651, 1.129]], color: 'white', label: '$0.5$ m', anchor: 'se'}, {point: [1.651, 1.129], id: 'tp', color: 'yellow'}, {label: [0, -2.5], text: R`$\omega = 3$ rad s$^{-1}$`, color: 'yellow'}]}]),
        b("The speed is r omega: one point five metres per second. The acceleration is r omega squared: nought point five times nine, four point five metres per second squared, towards the centre.",
          [{answer: R`v = 1.5\ \text{m s}^{-1},\ a = 0.5 \times 3^2 = 4.5\ \text{m s}^{-2}`}, {draw: [{vector: [[1.651, 1.129], [0.973, 2.119]], color: 'green', label: '$1.5$', anchor: 'w'}, {vector: [[1.651, 1.129], [0.826, 0.564]], id: 'ain', color: 'pink', label: '$4.5$', anchor: 'n'}]}], {pause: 1.4}),
        b("And the classic mistake: drawing an outward centrifugal force, as if something pushes you out. Nothing does. You feel pushed out only because your body wants to go straight on.",
          [{text: 'An outward centrifugal force', id: 'bad'}, {strike: 'bad'}, {draw: {vector: [[1.651, 1.129], [2.476, 1.694]], color: 'pink', dashed: true, label: '?', anchor: 'se'}}, {highlight: 'ain', at: 1.5}]),
        b("So: moving in a circle means accelerating towards the centre, at v squared over r.",
          [{text: 'Circular motion: $a = r\\omega^2 = \\dfrac{v^2}{r}$ towards the centre', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 3: horizontal circles */
    { part: 'Horizontal circles', k: [2], layout: 'split',
      figure: { view: [-3, 3, -1.4, 3.6], axes: false, equal: true },
      beats: [
        b("Put a coin on a turntable and speed it up. At first the coin goes round with it. Then, suddenly, it flies off. Why does that happen at a particular speed?",
          [{title: 'Horizontal circles'}, {draw: [{seg: [[-2.8, 0.4], [2.8, 0.4]], color: 'white'}, {seg: [[0, -1.2], [0, 3.4]], color: 'muted', dashed: true, label: 'axis'}, {rect: [[1.5, 0.4], 0.8, 0.3], color: 'yellow', fill: true}]}]),
        b("Draw the forces on the coin. Its weight, m g, down. The normal reaction, R, up. And friction, F, pointing in towards the axis.",
          [{draw: [{vector: [[1.9, 0.55], [1.9, -1.1]], color: 'white', label: '$mg$'}, {vector: [[1.9, 0.7], [1.9, 2.3]], color: 'green', label: '$R$'}, {vector: [[1.5, 0.55], [0.4, 0.55]], id: 'Fr', color: 'pink', label: '$F$'}]}]),
        b("Now resolve twice. Vertically, the coin doesn't accelerate, so the forces balance: R equals m g.",
          [{math: R`\uparrow:\ R = mg`, id: 'v'}], {t: 'Vertically, no acceleration: $R = mg$.'}),
        b("Horizontally, there's an acceleration of r omega squared towards the centre. So the resultant towards the centre, which is just the friction here, equals m r omega squared.",
          [{math: R`\leftarrow:\ F = mr\omega^2`, id: 'h'}, {highlight: 'Fr'}], {t: 'Horizontally, towards the centre: $F = mr\\omega^2$.'}),
        b("That's the method for every horizontal circle: resolve vertically, where nothing accelerates, and horizontally, where the resultant is m r omega squared towards the centre.",
          [{text: 'Vertically: forces balance. Horizontally: resultant $= mr\\omega^2$ inwards', id: 'm', tone: 'accent'}, {box: 'm'}], {pause: 1.4}),
        b("So why does the coin fly off? Friction can only be so big: at most mu R. As omega grows, the friction needed grows too, until it needs more than mu R. Then it slides.",
          [{math: R`mr\omega^2 \le \mu mg`, id: 'lim'}], {t: 'It stays on while $mr\\omega^2 \\le \\mu mg$.'}),
        b("Let's find the speed. The coin is nought point one metres from the centre, and mu is nought point four. At the limit, m times nought point one times omega squared equals nought point four times m g.",
          [{clear: 'board'}, {math: R`m(0.1)\omega^2 = 0.4m(9.8)`, id: 's1'}, {draw: [{seg: [[0, 2.9], [1.9, 2.9]], color: 'green', dashed: true, label: '$r = 0.1$ m', anchor: 'n'}, {label: [-1.6, 1.6], text: R`$\mu = 0.4$`, color: 'yellow'}]}], {t: '$r = 0.1$ m, $\\mu = 0.4$: at the limit $m(0.1)\\omega^2 = 0.4m(9.8)$.'}),
        b("The mass cancels, so heavy and light coins slip at the same speed. Omega squared is thirty-nine point two, so omega is about six point two six radians per second.",
          [{math: R`\omega^2 = 39.2,\quad \omega \approx 6.26\ \text{rad s}^{-1}`, id: 's2'}, {box: 's2'}], {pause: 1.4, t: '$\\omega^2 = 39.2$, so $\\omega \\approx 6.26$ rad s$^{-1}$.'}),
        b("And if the coin were further out? Omega squared is mu g over r, so a bigger r means a smaller omega. Coins near the edge fly off first.",
          [{math: R`\omega^2 = \frac{\mu g}{r}`, id: 's3'}], {t: '$\\omega^2 = \\dfrac{\\mu g}{r}$: further out, it slips sooner.'}),
        b("Your turn. A car of mass eight hundred kilograms goes round a level bend of radius fifty metres. The coefficient of friction is nought point five. Find the greatest speed it can go without skidding.",
          [{clear: 'board'}, {try: 'Pause the video and try: 800 kg car, level bend of radius 50 m, μ = 0.5. Find its greatest speed.', seconds: 25}, {clear: 'figure'},
           {draw: [{seg: [[-2.8, 0.4], [2.8, 0.4]], color: 'white'}, {seg: [[0, -1.2], [0, 3.4]], color: 'muted', dashed: true, label: 'centre'}, {rect: [[1.2, 0.4], 1.4, 0.7], color: 'blue', label: '$800$ kg'},
             {vector: [[1.2, 0.6], [0.2, 0.6]], id: 'cf', color: 'pink', label: '$F$', anchor: 'n'}, {vector: [[2.3, 1.1], [2.3, 2.5]], color: 'green', label: '$R$', anchor: 'e'}, {vector: [[2.3, 0.4], [2.3, -1.0]], color: 'white', label: '$mg$', anchor: 'e'},
             {label: [-1.5, 2.6], text: R`$r = 50$ m, $\mu = 0.5$`, color: 'yellow'}]}]),
        b("Friction provides m v squared over r, and it's at most nought point five m g. So v squared is nought point five times nine point eight times fifty, two four five, and v is about fifteen point seven metres per second.",
          [{answer: R`\frac{mv^2}{50} = 0.5mg,\ v^2 = 245,\ v \approx 15.7\ \text{m s}^{-1}`}], {pause: 1.4}),
        b("The mistake to avoid: adding an extra force called the centripetal force to your diagram. There's no such extra force. The centripetal force is just the resultant of the forces you've drawn, here the friction.",
          [{math: R`F + \tfrac{mv^2}{r} = \ldots`, id: 'bad'}, {strike: 'bad'}, {draw: [{vector: [[1.2, 1.4], [0.1, 1.4]], color: 'pink', dashed: true}, {label: [-1.9, 1.9], text: 'extra force?', color: 'pink'}]}, {highlight: 'cf', at: 2}]),
        b("So: in a horizontal circle, balance the forces vertically, and set the inward resultant equal to m r omega squared.",
          [{text: 'Resolve vertically ($=0$) and horizontally ($= mr\\omega^2$ inwards)', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: the conical pendulum */
    { part: 'The conical pendulum', k: [3], layout: 'split',
      figure: { view: [-3, 3, -1, 4.2], axes: false, equal: true },
      beats: [
        b("Tie a ball to a string and swing it round in a horizontal circle below your hand. The faster you swing it, the higher it rises. Why?",
          [{title: 'The conical pendulum'}, {draw: [{seg: [[-1, 3.8], [1, 3.8]], color: 'muted'},
            {param: ['t*3*sin(a)', '3.8-t*3*cos(a)'], t: [0, 1], params: {a: 0.5}, id: 'str', color: 'white'},
            {param: ['3*sin(a)*cos(t)', '3.8-3*cos(a)+0.25*3*sin(a)*sin(t)'], t: [0, TAU], params: {a: 0.5}, id: 'path', color: 'muted', dashed: true},
            {param: ['3*sin(a)+0.15*cos(t)', '3.8-3*cos(a)+0.15*sin(t)'], t: [0, TAU], params: {a: 0.5}, id: 'ball', color: 'yellow'}]},
           {animate: {id: 'str', to: {params: {a: 1.0}}, dur: 3}, at: 2.5}, {animate: {id: 'path', to: {params: {a: 1.0}}, dur: 3}, at: 2.5}, {animate: {id: 'ball', to: {params: {a: 1.0}}, dur: 3}, at: 2.5}]),
        b("This is called a conical pendulum, because the string sweeps out a cone. The string has length l and makes an angle theta with the vertical.",
          [{draw: [{seg: [[0, 3.8], [0, 1.5]], color: 'muted', dashed: true}, {angle: [[0, 2.8], [0, 3.8], [0.84, 3.26]], label: R`$\theta$`}, {seg: [[0, 2.18], [2.52, 2.18]], color: 'green', dashed: true, label: '$r$'}]}],
          {t: 'The string, of length $l$, makes an angle $\\theta$ with the vertical.'}),
        b("Two forces act on the ball: the tension T along the string, and the weight m g. No other forces. The ball goes round in a horizontal circle of radius r, which is l sin theta.",
          [{draw: [{vector: [[2.52, 2.18], [1.85, 2.61]], color: 'orange', label: '$T$'}, {vector: [[2.52, 2.18], [2.52, 0.9]], color: 'white', label: '$mg$'}]},
           {math: R`r = l\sin\theta`, id: 'r'}], {t: 'Forces: tension $T$ and weight $mg$. The radius is $r = l\\sin\\theta$.'}),
        b("Resolve vertically. Nothing accelerates up or down, so the upward part of the tension holds up the weight: T cos theta equals m g.",
          [{math: R`T\cos\theta = mg`, id: 'v'}], {t: 'Vertically: $T\\cos\\theta = mg$.'}),
        b("Resolve horizontally, towards the centre. The inward part of the tension gives the acceleration: T sin theta equals m r omega squared.",
          [{math: R`T\sin\theta = mr\omega^2`, id: 'h'}], {t: 'Horizontally: $T\\sin\\theta = mr\\omega^2$.'}),
        b("Now put r equals l sin theta into that. T sin theta equals m l sin theta omega squared. The sin theta cancels, and we get a lovely result: T equals m l omega squared.",
          [{math: R`T\sin\theta = ml\sin\theta\,\omega^2 \;\Rightarrow\; T = ml\omega^2`, id: 'T'}, {box: 'T'}], {pause: 1.5, t: '$T\\sin\\theta = m(l\\sin\\theta)\\omega^2$, so $T = ml\\omega^2$.'}),
        b("And that answers the puzzle. Cos theta is m g over T, which is g over l omega squared. Swing faster, and cos theta gets smaller, so theta gets bigger. The ball rises.",
          [{math: R`\cos\theta = \frac{g}{l\omega^2}`, id: 'c'}], {pause: 1.2, t: '$\\cos\\theta = \\dfrac{mg}{T} = \\dfrac{g}{l\\omega^2}$: bigger $\\omega$, bigger $\\theta$.'}),
        b("Here's an example. A particle of mass nought point three kilograms on a string of length nought point eight metres moves as a conical pendulum with omega equal to five. Find the tension and the angle.",
          [{clear: 'board'}, {text: '$m = 0.3$ kg, $l = 0.8$ m, $\\omega = 5$ rad s$^{-1}$. Find $T$ and $\\theta$.', id: 'q'},
           {draw: [{label: [1.45, 3.15], id: 'gl', text: '$0.8$ m', anchor: 'ne'}, {label: [-1.9, 0.5], id: 'g1', text: '$m = 0.3$ kg', color: 'yellow'}, {label: [-1.9, -0.1], id: 'g2', text: R`$\omega = 5$`, color: 'yellow'}]}], {t: 'A $0.3$ kg particle on a $0.8$ m string, $\\omega = 5$ rad s$^{-1}$. Find the tension and the angle.'}),
        b("The tension is m l omega squared: nought point three times nought point eight times twenty-five, which is six newtons.",
          [{math: R`T = 0.3 \times 0.8 \times 25 = 6\ \text{N}`, id: 's1'}], {t: '$T = ml\\omega^2 = 0.3 \\times 0.8 \\times 25 = 6$ N.'}),
        b("Then cos theta is m g over T: two point nine four over six, which is nought point four nine. So theta is about sixty point seven degrees.",
          [{math: R`\cos\theta = \frac{2.94}{6} = 0.49,\quad \theta \approx 60.7^\circ`, id: 's2'}, {box: 's2'}], {pause: 1.4, t: '$\\cos\\theta = \\dfrac{0.3 \\times 9.8}{6} = 0.49$, so $\\theta \\approx 60.7^\\circ$.'}),
        b("Your turn. A particle of mass nought point two kilograms on a string of length nought point four metres moves as a conical pendulum, with the string at sixty degrees to the vertical. Find the tension and the angular speed.",
          [{clear: 'board'}, {try: 'Pause the video and try: m = 0.2 kg, l = 0.4 m, string at 60° to the vertical. Find T and ω.', seconds: 25}, {fade: 'gl'}, {fade: 'g1'}, {fade: 'g2'},
           {draw: [{label: [1.45, 3.15], text: '$0.4$ m', anchor: 'ne'}, {label: [-1.9, 0.5], text: '$m = 0.2$ kg', color: 'yellow'}, {label: [-1.9, -0.1], text: R`$\theta = 60^\circ$`, color: 'yellow'}]}]),
        b("Vertically, T cos sixty equals m g, so T is twice m g: three point nine two newtons. Then T equals m l omega squared, so omega squared is three point nine two over nought point oh eight, which is forty-nine. Omega is seven radians per second.",
          [{answer: R`T = \frac{0.2g}{\cos 60^\circ} = 3.92\ \text{N},\ \omega^2 = \frac{3.92}{0.08} = 49,\ \omega = 7`}], {pause: 1.4}),
        b("The slip to avoid: taking the radius of the circle to be the length of the string. The ball goes round a circle of radius l sin theta, not l.",
          [{math: R`T\sin\theta = ml\omega^2`, id: 'bad'}, {strike: 'bad'}, {draw: [{seg: [[0, 3.8], [2.52, 2.18]], color: 'pink', dashed: true}, {label: [-1.6, 3.3], text: 'radius is not $l$', color: 'pink'}, {label: [1.26, 1.85], text: R`$r = l\sin\theta$`, color: 'green', anchor: 's'}]}]),
        b("So: for a conical pendulum, T cos theta equals m g, and T equals m l omega squared.",
          [{text: 'Conical pendulum: $T\\cos\\theta = mg$, $\\;T = ml\\omega^2$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: banked tracks */
    { part: 'Banked tracks', k: [4], layout: 'split',
      figure: { view: [-0.6, 5.6, -0.6, 4.6], axes: false, equal: true },
      beats: [
        b("Racetracks and motorway slip roads tilt inwards on the bends. Why build them like that?",
          [{title: 'Banked tracks'}, {draw: [{seg: [[0, 0.5], [5, 2.8]], color: 'white'}, {seg: [[0, 0.5], [5, 0.5]], color: 'muted'}, {angle: [[1.6, 0.5], [0, 0.5], [1.45, 1.17]], label: R`$\theta$`},
            {poly: [[2.2, 1.51], [3.29, 2.01], [3.08, 2.46], [1.99, 1.96]], color: 'blue', label: 'car'}]}]),
        b("On a flat road, only friction can push a car towards the centre. On a banked track, the normal reaction is tilted, so part of it points towards the centre. The road itself does the turning.",
          [{draw: [{vector: [[2.64, 1.99], [1.88, 3.62]], id: 'Rv', color: 'green', label: '$R$'}, {vector: [[2.64, 1.99], [2.64, 0.2]], color: 'white', label: '$mg$'}, {seg: [[1.9, 4.2], [0.3, 4.2]], arrow: true, color: 'pink', label: 'to centre'}]}]),
        b("Let's find the perfect angle, where no friction is needed at all. Two forces: R, at theta to the vertical, and the weight. The centre of the circle is level with the car, so the acceleration is horizontal.",
          [{text: 'Acceleration $\\frac{v^2}{r}$ is horizontal, towards the centre', tone: 'muted'}, {draw: [{seg: [[2.64, 1.99], [2.64, 3.7]], color: 'muted', dashed: true}, {angle: [[2.64, 3], [2.64, 1.99], [1.88, 3.62]], label: R`$\theta$`},
            {vector: [[2.64, 1.99], [1.0, 1.99]], id: 'acc', color: 'yellow', label: R`$\frac{v^2}{r}$`, anchor: 'n', labelAt: 0.85}]}]),
        b("Resolve vertically: R cos theta equals m g. Resolve horizontally: R sin theta equals m v squared over r.",
          [{math: R`R\cos\theta = mg`, id: 'v'}, {math: R`R\sin\theta = \frac{mv^2}{r}`, id: 'h'}], {t: 'Vertically $R\\cos\\theta = mg$; horizontally $R\\sin\\theta = \\dfrac{mv^2}{r}$.'}),
        b("Divide the second by the first. R and m cancel, and we get tan theta equals v squared over r g.",
          [{math: R`\tan\theta = \frac{v^2}{rg}`, id: 'tan'}, {box: 'tan'}], {pause: 1.5, t: 'Dividing: $\\tan\\theta = \\dfrac{v^2}{rg}$.'}),
        b("So a track is banked for one speed. A bend of radius eighty metres designed for twenty metres per second needs tan theta equal to four hundred over seven eight four, so theta is about twenty-seven degrees.",
          [{clear: 'board'}, {math: R`\tan\theta = \frac{20^2}{80 \times 9.8} = 0.510,\quad \theta \approx 27.0^\circ`, id: 'e1'}], {pause: 1.2, t: '$\\tan\\theta = \\dfrac{20^2}{80 \\times 9.8} \\approx 0.510$, so $\\theta \\approx 27.0^\\circ$.'}),
        b("What if the car goes faster? Then it needs more push towards the centre than R alone gives, and it tends to slide up the slope. So friction acts down the slope. Slower, and it tends to slide down, so friction acts up the slope.",
          [{fade: 'acc'}, {draw: {vector: [[2.08, 1.74], [1.17, 1.32]], id: 'Fd', color: 'orange', label: '$F$'}}, {text: 'Faster: friction down the slope. Slower: up it.', tone: 'accent'}]),
        b("Let's do the fast case. The bend has radius fifty metres, banked at twenty degrees, and mu is nought point three. Find the greatest speed without slipping.",
          [{clear: 'board'}, {text: '$r = 50$ m, $\\theta = 20^\\circ$, $\\mu = 0.3$. Greatest speed?', id: 'q'}, {draw: [{label: [4.4, 1.6], id: 'gv', text: R`$20^\circ$, $\mu = 0.3$`, color: 'yellow'}, {label: [4.4, 1.0], id: 'gw', text: '$r = 50$ m', color: 'yellow'}]}, {highlight: 'Fd', at: 1}], {t: '$r = 50$ m, banked at $20^\\circ$, $\\mu = 0.3$. Find the greatest speed.'}),
        b("At the greatest speed, friction is limiting, mu R, down the slope. Vertically: R cos twenty minus F sin twenty equals m g.",
          [{math: R`R\cos 20^\circ - 0.3R\sin 20^\circ = mg`, id: 's1'}], {t: 'Vertically: $R\\cos 20^\\circ - 0.3R\\sin 20^\\circ = mg$.'}),
        b("Horizontally: R sin twenty plus F cos twenty equals m v squared over fifty. Both parts now push the car inwards.",
          [{math: R`R\sin 20^\circ + 0.3R\cos 20^\circ = \frac{mv^2}{50}`, id: 's2'}], {t: 'Horizontally: $R\\sin 20^\\circ + 0.3R\\cos 20^\\circ = \\dfrac{mv^2}{50}$.'}),
        b("Divide to get rid of R and m. V squared is fifty g times sin twenty plus nought point three cos twenty, over cos twenty minus nought point three sin twenty. That comes to about three six five, so v is about nineteen point one metres per second.",
          [{math: R`v^2 = 50g\,\frac{\sin 20^\circ + 0.3\cos 20^\circ}{\cos 20^\circ - 0.3\sin 20^\circ} \approx 365,\quad v \approx 19.1`, id: 's3'}, {box: 's3'}], {pause: 1.5}),
        b("Your turn. A track of radius one hundred metres is banked at fifteen degrees. Find the speed at which a car has no tendency to slip.",
          [{clear: 'board'}, {try: 'Pause the video and try: radius 100 m, banked at 15°. Find the speed with no friction needed.', seconds: 20}, {fade: 'Fd'}, {fade: 'gv'}, {fade: 'gw'}, {draw: [{label: [4.4, 1.6], text: R`$15^\circ$, $r = 100$ m`, color: 'yellow'}, {label: [4.4, 1.0], text: 'no friction', color: 'yellow'}]}]),
        b("Tan fifteen equals v squared over one hundred g. So v squared is nine eighty times tan fifteen, about two six two point six, and v is about sixteen point two metres per second.",
          [{answer: R`v^2 = 100(9.8)\tan 15^\circ \approx 262.6,\ v \approx 16.2\ \text{m s}^{-1}`}], {pause: 1.4}),
        b("The mistake to avoid: writing R equals m g cos theta, as you would for a block resting on a slope. Here the car accelerates horizontally, so the forces don't balance at right angles to the slope. Resolve vertically and horizontally instead.",
          [{math: R`R = mg\cos\theta`, id: 'bad'}, {strike: 'bad'}, {draw: {vector: [[2.64, 1.99], [1.0, 1.99]], id: 'acc', color: 'yellow', label: R`$\frac{v^2}{r}$`, anchor: 'n', labelAt: 0.85}, at: 1}, {highlight: 'acc', at: 2.4}]),
        b("So: on a banked track with no friction, tan theta equals v squared over r g.",
          [{text: 'Banked, no friction: $\\tan\\theta = \\dfrac{v^2}{rg}$; resolve vertically and horizontally', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: vertical circles */
    { part: 'Motion in a vertical circle', k: [5, 6], layout: 'split',
      figure: { view: [-3, 3, -3, 3], axes: false, equal: true },
      beats: [
        b("Swing a bucket of water over your head fast enough, and the water stays in, even upside down. Swing it too slowly, and you get wet. What's the difference?",
          [{title: 'Motion in a vertical circle'}, {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}]}]),
        b("In a vertical circle, the speed changes. Going up, the weight slows the particle. Coming down, it speeds up. So the speed is fastest at the bottom and slowest at the top.",
          [{draw: [hang(2, 0, {id: 'str', color: 'white'}), hdot(2, 0, {id: 'P', color: 'yellow'})]},
           {animate: {id: 'str', to: {params: {a: 3.1416}}, dur: 4}, at: 1}, {animate: {id: 'P', to: {params: {a: 3.1416}}, dur: 4}, at: 1}]),
        b("Why does it change? Because the weight has a component along the path, m g sin theta, where theta is the angle from the bottom. That gives a tangential acceleration, g sin theta, as well as v squared over r towards the centre.",
          [{animate: {id: 'str', to: {params: {a: 1.0}}, dur: 1.2}}, {animate: {id: 'P', to: {params: {a: 1.0}}, dur: 1.2}, at: 0},
           {draw: [{vector: [[1.68, -1.08], [1.68, -2.6]], id: 'W', color: 'white', label: '$mg$'}, {vector: [[1.68, -1.08], [0.84, -0.54]], id: 'T', color: 'orange', label: '$T$'}], at: 1.4},
           {text: 'Tangential acceleration $g\\sin\\theta$ changes the speed', tone: 'muted'}], {t: 'The weight\'s component along the path, $mg\\sin\\theta$, gives a tangential acceleration $g\\sin\\theta$.'}),
        b("So we need energy for the speed. Nothing else does work, because the tension is at right angles to the motion. At height h above the bottom, a half m u squared equals a half m v squared plus m g h.",
          [{math: R`\tfrac12mu^2 = \tfrac12mv^2 + mgh`, id: 'en'}, {box: 'en'}], {pause: 1.3, t: 'Energy: $\\tfrac12mu^2 = \\tfrac12mv^2 + mgh$.'}),
        b("And for the tension, use Newton's second law towards the centre. At angle theta from the bottom, the weight's component along the string points away from the centre. So T minus m g cos theta equals m v squared over r.",
          [{math: R`T - mg\cos\theta = \frac{mv^2}{r}`, id: 'rad'}, {box: 'rad'}], {pause: 1.3, t: 'Towards the centre: $T - mg\\cos\\theta = \\dfrac{mv^2}{r}$.'}),
        b("At the top, theta is a hundred and eighty degrees, so the weight points straight at the centre and helps: T plus m g equals m v squared over r.",
          [{math: R`\text{top: } T + mg = \frac{mv^2}{r}`, id: 'top'}, {fade: 'W'}, {fade: 'T'}, {animate: {id: 'str', to: {params: {a: 3.1416}}, dur: 1.5}}, {animate: {id: 'P', to: {params: {a: 3.1416}}, dur: 1.5}, at: 0},
           {draw: [{vector: [[0.25, 2], [0.25, 0.8]], id: 'Wt', color: 'white', label: '$mg$', anchor: 'e'}, {vector: [[-0.25, 2], [-0.25, 1.1]], id: 'Tt', color: 'orange', label: '$T$', anchor: 'w'}], at: 1.6}], {t: 'At the top: $T + mg = \\dfrac{mv^2}{r}$.'}),
        b("Let's do one. A particle of mass nought point five kilograms is on a string of length nought point eight metres. It moves in a vertical circle, with speed seven metres per second at the bottom. Find its speed and the tension at the top.",
          [{clear: 'board'}, {text: '$m = 0.5$ kg, $r = 0.8$ m, $u = 7$ m s$^{-1}$ at the bottom. Find $v$ and $T$ at the top.', id: 'q'}, {fade: 'W'}, {fade: 'T'},
           {animate: {id: 'str', to: {params: {a: 3.1416}}, dur: 2}}, {animate: {id: 'P', to: {params: {a: 3.1416}}, dur: 2}, at: 0.35}],
          {t: 'A $0.5$ kg particle on a $0.8$ m string has speed $7$ m s$^{-1}$ at the bottom. Find its speed and the tension at the top.'}),
        b("At the top it has risen one point six metres, the diameter. Energy: v squared equals forty-nine minus two times nine point eight times one point six. That's seventeen point six four, so v is four point two metres per second.",
          [{math: R`v^2 = 49 - 2(9.8)(1.6) = 17.64,\quad v = 4.2`, id: 's1'}, {draw: [{seg: [[0, -2], [0, 0]], id: 'dia', color: 'green', dashed: true, label: '$1.6$ m', anchor: 'e', labelAt: 0.5}, {label: [0, -2.45], id: 'u7', text: '$u = 7$', color: 'yellow'}, {label: [-1.1, 2.45], id: 'v42', text: '$v = 4.2$', color: 'yellow'}]}], {t: '$v^2 = 7^2 - 2(9.8)(1.6) = 17.64$, so $v = 4.2$ m s$^{-1}$.'}),
        b("Now the tension. T plus m g equals m v squared over r: T plus four point nine equals nought point five times seventeen point six four over nought point eight, which is eleven point oh two five. So T is about six point one three newtons.",
          [{math: R`T + 4.9 = \frac{0.5 \times 17.64}{0.8} = 11.025,\quad T \approx 6.13\ \text{N}`, id: 's2'}, {box: 's2'}, {highlight: 'Tt'}], {pause: 1.4, t: '$T + 4.9 = \\dfrac{0.5 \\times 17.64}{0.8} = 11.025$, so $T \\approx 6.13$ N.'}),
        b("Compare the bottom. There, T minus m g equals m u squared over r, so T is thirty point six plus four point nine: about thirty-five point five newtons. The string works hardest at the bottom.",
          [{math: R`T_{\text{bottom}} = \frac{0.5 \times 49}{0.8} + 4.9 \approx 35.5\ \text{N}`, id: 's3'}, {fade: 'dia'}, {fade: 'u7'},
           {draw: [{vector: [[0.25, -2], [0.25, -0.4]], id: 'Tb', color: 'orange', label: '$35.5$', anchor: 'e'}, {vector: [[-0.25, -2], [-0.25, -2.8]], id: 'Wb', color: 'white', label: '$mg$', anchor: 'w'}]}], {pause: 1.2, t: 'At the bottom: $T = \\dfrac{0.5 \\times 49}{0.8} + 4.9 \\approx 35.5$ N.'}),
        b("Your turn. With the same particle and string, find the tension when the string is horizontal.",
          [{clear: 'board'}, {try: 'Pause the video and try: same particle (0.5 kg, 0.8 m, 7 m s⁻¹ at the bottom). Find T when the string is horizontal.', seconds: 25}, {fade: 'Tb'}, {fade: 'Wb'}, {fade: 'Wt'}, {fade: 'Tt'}, {fade: 'v42'},
           {animate: {id: 'str', to: {params: {a: 1.5708}}, dur: 1.5}}, {animate: {id: 'P', to: {params: {a: 1.5708}}, dur: 1.5}, at: 0.35}]),
        b("It has risen nought point eight metres, so v squared is forty-nine minus fifteen point six eight, which is thirty-three point three two. The weight is at right angles to the string, so T alone gives the acceleration: T is nought point five times thirty-three point three two over nought point eight, about twenty point eight newtons.",
          [{answer: R`v^2 = 33.32,\ T = \frac{0.5 \times 33.32}{0.8} \approx 20.8\ \text{N}`}, {draw: [{vector: [[2, 0], [0.8, 0]], id: 'Th', color: 'orange', label: '$20.8$', anchor: 'n'}, {vector: [[2, 0], [2, -1.3]], id: 'Wh', color: 'white', label: '$mg$', anchor: 'e'}]}], {pause: 1.4}),
        b("The mistake to avoid: treating the speed as constant, and using the same v at the top as at the bottom. In a vertical circle, always find the speed from energy first.",
          [{math: R`v_{\text{top}} = 7`, id: 'bad'}, {strike: 'bad'}, {fade: 'Th'}, {fade: 'Wh'}, {draw: [{label: [0, -2.45], text: '$u = 7$', color: 'green'}, {label: [0, 2.45], text: '$v = 4.2$, not $7$', color: 'pink'}]}]),
        b("So: in a vertical circle, energy gives the speed, and the inward resultant m v squared over r gives the force.",
          [{text: 'Energy for $v$; then resultant towards the centre $= \\dfrac{mv^2}{r}$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 7: leaving the circle */
    { part: 'Leaving the circle', k: [7, 8], layout: 'split',
      figure: { view: [-3, 3, -3, 3], axes: false, equal: true },
      beats: [
        b("Back to the bucket. If you swing too slowly, the water falls out before it gets to the top. A ball on a string does the same: it leaves the circle. When exactly does that happen?",
          [{title: 'Leaving the circle'}, {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}]}]),
        b("A string can pull, but it can't push. So the tension can never be negative. The moment the tension falls to zero, the string goes slack, and the particle leaves the circle.",
          [{text: 'A string goes slack when $T = 0$', tone: 'accent', id: 'sl'}, {box: 'sl'}], {pause: 1.3}),
        b("Watch a particle that's going too slowly. It climbs past the side, the string goes slack, and from there it moves as a projectile, inside the circle.",
          [{draw: [hang(2, 0, {id: 'str', color: 'white'}), hdot(2, 0, {id: 'P', color: 'yellow'})]},
           {animate: {id: 'str', to: {params: {a: 1.9106}}, dur: 2.6}, at: 1}, {animate: {id: 'P', to: {params: {a: 1.9106}}, dur: 2.6}, at: 1},
           {fade: 'str', at: 3.8}, {draw: {param: ['1.886-0.272*t', '0.667+0.77*t-0.5*t^2'], t: [0, 3.05], color: 'pink', dashed: true}, at: 3.9}]),
        b("So to go all the way round on a string, the tension at the top must be at least zero. At the top, T plus m g is m v squared over r. T at least zero means v squared at least r g.",
          [{math: R`T = \frac{mv^2}{r} - mg \ge 0 \;\Rightarrow\; v_{\text{top}}^2 \ge rg`, id: 'c1'}], {t: 'At the top $T = \\dfrac{mv^2}{r} - mg \\ge 0$, so $v_{\\text{top}}^2 \\ge rg$.'}),
        b("Energy links that to the speed at the bottom: u squared equals v squared at the top, plus four g r. So u squared must be at least five g r.",
          [{math: R`u^2 = v_{\text{top}}^2 + 4gr \ge 5gr`, id: 'c2'}, {box: 'c2'}], {pause: 1.4, t: '$u^2 = v_{\\text{top}}^2 + 4gr$, so $u^2 \\ge 5gr$.'}),
        b("The same goes for a particle on the inside of a smooth surface, like a rollercoaster loop. The surface can push but not pull, so the normal reaction must stay at least zero.",
          [{text: 'Inside a surface: like a string, needs $R \\ge 0$', tone: 'muted'}, {clear: 'figure'},
           {draw: [{circle: [[0, 0], 2], color: 'white'}, {point: [0, 1.85], color: 'yellow', label: 'car', anchor: 'w'}, {vector: [[0.15, 1.85], [0.15, 0.7]], color: 'green', label: R`$R \ge 0$`, anchor: 'e'}, {label: [0, -2.5], text: 'the track can only push', color: 'yellow'}]}]),
        b("A rod is different. A rod can push as well as pull, and so can a wire through a bead. It never goes slack. So the particle only needs to get to the top with some speed left: v at the top greater than zero.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}, {seg: [[0, 0], [0, 2]], color: 'orange', label: 'rod', anchor: 'e'}, {point: [0, 2], color: 'yellow', label: R`$v > 0$`, anchor: 'n'},
            {vector: [[0, 1.7], [0, 0.9]], color: 'orange', dashed: true, label: 'push', anchor: 'w'}]}, {text: 'Rod or bead on a wire: needs only $v_{\\text{top}} > 0$', tone: 'accent'}, {math: R`u^2 > 4gr`, id: 'rod'}, {box: 'rod'}], {pause: 1.4, t: 'A rod, or a bead on a wire, needs only $v_{\\text{top}} > 0$, so $u^2 > 4gr$.'}),
        b("So on a string of length nought point five metres, the least speed at the bottom is root of five times nine point eight times nought point five: root twenty-four point five, about four point nine five metres per second.",
          [{math: R`u_{\min} = \sqrt{5(9.8)(0.5)} \approx 4.95\ \text{m s}^{-1}`, id: 'e1'}, {clear: 'figure'}, {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {seg: [[0, 0], [0, -2]], color: 'white', label: '$0.5$ m', anchor: 'e'}, {point: [0, -2], color: 'yellow'},
            {vector: [[0, -2], [1.6, -2]], color: 'green', label: R`$u \approx 4.95$`, anchor: 's'}]}], {t: '$u_{\\min} = \\sqrt{5(9.8)(0.5)} = \\sqrt{24.5} \\approx 4.95$ m s$^{-1}$.'}),
        b("Now let's find where a slow particle leaves. Say a particle on a string of length a starts at the bottom with u squared equal to three g a. Where does the string go slack?",
          [{clear: 'board'}, {text: 'String of length $a$, $u^2 = 3ga$ at the bottom. Where does it go slack?', id: 'q'}, {clear: 'figure'},
           {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}, hang(2, 0, {id: 'st', color: 'white'}), hdot(2, 0, {id: 'Pa', color: 'yellow'}), {label: [-0.3, -1], id: 'la', text: '$a$'},
             {vector: [[0, -2], [1.5, -2]], id: 'u8', color: 'green', label: '$u^2 = 3ga$', anchor: 's'}]}], {t: 'A particle on a string of length $a$ has $u^2 = 3ga$ at the bottom. Where does the string go slack?'}),
        b("At angle theta from the bottom it has risen a minus a cos theta. So energy gives v squared equals three g a minus two g a, plus two g a cos theta: that's g a times one plus two cos theta.",
          [{math: R`v^2 = 3ga - 2ga(1 - \cos\theta) = ga(1 + 2\cos\theta)`, id: 's1'}, {fade: 'u8'}, {fade: 'la'},
           {animate: {id: 'st', to: {params: {a: 1.0}}, dur: 1.5}}, {animate: {id: 'Pa', to: {params: {a: 1.0}}, dur: 1.5}, at: 0},
           {draw: [{seg: [[0, 0], [0, -2.4]], id: 'vd', color: 'muted', dashed: true}, {angle: [[0, -1], [0, 0], [0.84, -0.54]], id: 'th', label: R`$\theta$`}, {seg: [[-0.6, -1.08], [1.68, -1.08]], id: 'hl', color: 'muted', dashed: true},
             {seg: [[-0.4, -2], [-0.4, -1.08]], id: 'hd', color: 'green', label: R`$a - a\cos\theta$`, anchor: 'w'}], at: 1.6}], {t: '$v^2 = 3ga - 2ga(1 - \\cos\\theta) = ga(1 + 2\\cos\\theta)$.'}),
        b("Towards the centre, T equals m v squared over a, plus m g cos theta. Put in v squared: T is m g times one plus two cos theta, plus m g cos theta, which is m g times one plus three cos theta.",
          [{math: R`T = mg(1 + 2\cos\theta) + mg\cos\theta = mg(1 + 3\cos\theta)`, id: 's2'}, {fade: 'hd'}, {fade: 'hl'},
           {draw: [{vector: [[1.68, -1.08], [0.84, -0.54]], id: 'Ta', color: 'orange', label: '$T$', anchor: 'n'}, {vector: [[1.68, -1.08], [1.68, -2.4]], id: 'Wa', color: 'white', label: '$mg$', anchor: 'e'}]}], {t: '$T = \\dfrac{mv^2}{a} + mg\\cos\\theta = mg(1 + 3\\cos\\theta)$.'}),
        b("T is zero when cos theta is minus a third. So theta is about a hundred and nine point five degrees from the bottom: nineteen point five degrees above the horizontal through the centre.",
          [{math: R`\cos\theta = -\tfrac13,\quad \theta \approx 109.5^\circ`, id: 's3'}, {box: 's3'}, {fade: 'Ta'}, {fade: 'Wa'}, {fade: 'th'}, {fade: 'vd'},
           {animate: {id: 'st', to: {params: {a: 1.9106}}, dur: 1.8}}, {animate: {id: 'Pa', to: {params: {a: 1.9106}}, dur: 1.8}, at: 0},
           {draw: [{seg: [[-2.4, 0], [2.4, 0]], color: 'muted', dashed: true}, {angle: [[1, 0], [0, 0], [0.943, 0.333]], label: R`$19.5^\circ$`}, {label: [1.886, 0.8], text: '$T = 0$', color: 'pink', anchor: 'n'}], at: 1.9}], {pause: 1.5, t: '$T = 0$ when $\\cos\\theta = -\\tfrac13$, so $\\theta \\approx 109.5^\\circ$ from the bottom.'}),
        b("Your turn. A particle is on the end of a light rod of length nought point six metres, free to turn about the other end. Find the least speed at the bottom for it to make complete circles.",
          [{clear: 'board'}, {try: 'Pause the video and try: a particle on a light rod of length 0.6 m. Find the least speed at the bottom for complete circles.', seconds: 20}, {clear: 'figure'},
           {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}, {seg: [[0, 0], [0, -2]], color: 'orange', label: 'rod $0.6$ m', anchor: 'e'}, {point: [0, -2], color: 'yellow'},
             {vector: [[0, -2], [-1.5, -2]], color: 'green', label: '$u$?', anchor: 's'}]}]),
        b("A rod can push, so it only needs to reach the top. U squared must be more than four g r: four times nine point eight times nought point six, which is twenty-three point five two. So u must be more than about four point eight five metres per second.",
          [{answer: R`u^2 > 4(9.8)(0.6) = 23.52,\ u > 4.85\ \text{m s}^{-1}`}, {draw: [{seg: [[0, 0], [0, 2]], color: 'orange', dashed: true}, {point: [0, 2], color: 'yellow', label: 'just reaches the top', anchor: 'n'}]}], {pause: 1.4}),
        b("The mistake to avoid: using v equals zero at the top for a string. A string with the particle stopped at the top would have gone slack long before. For a string, the condition is T at least zero.",
          [{math: R`\text{string: } v_{\text{top}} = 0`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {point: [0, 0], color: 'white'}, {point: [0, 2], color: 'pink', label: R`$v = 0$?`, anchor: 'n'},
             {point: [1.886, 0.667], color: 'yellow', label: 'slack here', anchor: 'n'}, {param: ['1.886-0.272*t', '0.667+0.77*t-0.5*t^2'], t: [0, 3.05], color: 'pink', dashed: true}]}]),
        b("So: a string or a surface needs T or R at least zero at the top; a rod or a bead only needs to get there.",
          [{text: 'String: $T \\ge 0$ at the top ($u^2 \\ge 5gr$). Rod or bead: $v_{\\text{top}} > 0$ ($u^2 > 4gr$)', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
