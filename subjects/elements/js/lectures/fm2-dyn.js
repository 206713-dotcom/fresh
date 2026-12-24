/* Elements lecture: Dynamics (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-dyn",
 "viz": [
  "shm",
  {
   "kind": "spring"
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1/x^2"
    ],
    "x": [
     0.8,
     5
    ],
    "y": [
     0,
     1.4
    ],
    "sx": 1,
    "sy": 0.25,
    "xl": "x",
    "yl": "F",
    "pts": [
     [
      1,
      1,
      "surface: F = mg"
     ]
    ]
   }
  ],
  "5": [
   "shm",
   {
    "kind": "pendulum"
   }
  ]
 },
 "hook": "So today, we're going to deal with forces that change as an object moves: gravity far from the Earth, and the steady back and forth of simple harmonic motion. And by the end, you'll be able to prove that a motion is simple harmonic, and use it to find speeds, periods and positions for springs and elastic strings. In 1656, Christiaan Huygens built the first pendulum clock. It was far more accurate than anything before it, because each swing takes the same time. That steady rhythm is simple harmonic motion.",
 "ideas": [
  "So what changes when the force isn't constant? Newton's second law still holds: F equals m a. But now a can't be found from suvat. If the force depends on position, write a as v d v by d x. If it depends on time, write it as d v by d t. Then it's a differential equation, just like in kinematics.",
  "Gravity is a great example. The force from the Earth gets weaker with distance: it's proportional to one over x squared, where x is measured from the centre of the Earth. Have a look at the graph: it drops off fast. And at the surface, x is R and the force is m g. That fixes the constant: k equals m g R squared.",
  "Now simple harmonic motion. It's motion where the acceleration is always towards a centre, and proportional to the distance from it: x double dot equals minus omega squared x. From that come the standard results. v squared equals omega squared, times a squared minus x squared. The period is two pi over omega. And the position is a sine wave in time.",
  "So how do you prove something moves with SHM? First, find the equilibrium position, where the forces balance. Then measure x from there. Write F equals m a for a general position x. If everything simplifies to x double dot equals minus omega squared x, you've proved it. And you can read off omega straight away.",
  "Which formula for x? If it starts at the centre, x equals a sin omega t. If it starts at rest at one end, x equals a cos omega t. The greatest speed, a omega, happens as it passes through the centre. And the greatest acceleration, a omega squared, happens at the ends, where it's momentarily still. That feels backwards at first, but it's where the force is biggest.",
  "What about a particle on a spring, or an elastic string? It oscillates about its equilibrium position, not about the natural length. Here's the trap: measure x from the equilibrium, where the tension balances the weight, not from the fixed end. Do that, and the motion is simple harmonic.",
  "But here's a twist with strings. A string can only pull. So if the particle rises above the point where the string is at its natural length, the string goes slack. From then on, there's no tension, so it's not SHM any more. It moves freely under gravity, and you use suvat until the string goes taut again.",
  "And energy works here too. With no resistance, kinetic energy, gravitational potential energy and elastic potential energy together stay constant. So to find the speed at any point, compare the energy there with the energy at a point you already know. It's often quicker than the SHM formulae."
 ],
 "examples": [
  {
   "q": "A particle moves with simple harmonic motion of amplitude $0.5$ m and period $\\pi$ s. Find its maximum speed, and its speed when $x = 0.3$ m.",
   "steps": [
    "\\omega = \\tfrac{2\\pi}{\\pi} = 2",
    "v_{\\max} = a\\omega = 1 \\text{ m s}^{-1}",
    "v^2 = 4(0.25 - 0.09) = 0.64 \\Rightarrow v = 0.8 \\text{ m s}^{-1}"
   ],
   "a": "1 \\text{ and } 0.8\\text{ m s}^{-1}",
   "say": [
    "The period is pi, and the period is two pi over omega, so omega is two.",
    "The greatest speed is a omega: nought point five times two, one metre per second.",
    "At x equals nought point three, v squared is four times, nought point two five minus nought point nought nine, which is nought point six four. So v is nought point eight metres per second."
   ]
  },
  {
   "q": "The gravitational force on a particle of mass $m$ at distance $x$ from the centre of the Earth is $\\frac{k}{x^2}$. Show that $k = mgR^2$, where $R$ is the radius of the Earth.",
   "steps": [
    "F = \\dfrac{k}{x^2}",
    "\\text{At the surface } x = R \\text{ and } F = mg \\Rightarrow k = mgR^2",
    "F = \\dfrac{mgR^2}{x^2}"
   ],
   "a": "k = mgR^2",
   "say": [
    "Start with the inverse square law: F equals k over x squared.",
    "At the surface, x is R and the force is the weight, m g. So m g equals k over R squared, and k is m g R squared.",
    "So the force at any distance is m g R squared over x squared."
   ]
  },
  {
   "q": "A $2$ kg particle moves along a line under the force $F = -8x$ N. Show that it moves with simple harmonic motion, and find the period.",
   "steps": [
    "2\\ddot x = -8x \\Rightarrow \\ddot x = -4x",
    "\\text{This is SHM with } \\omega = 2",
    "T = \\dfrac{2\\pi}{2} = \\pi \\text{ s}"
   ],
   "a": "\\pi\\text{ s}",
   "say": [
    "F equals m a: two x double dot equals minus eight x, so x double dot equals minus four x.",
    "That's exactly the SHM equation, with omega squared equal to four, so omega is two.",
    "The period is two pi over omega, which is pi seconds."
   ]
  },
  {
   "q": "A particle of mass $0.5$ kg hangs on a light spring of natural length $0.4$ m and modulus $19.6$ N. It is pulled down and released. Show that it moves with SHM about its equilibrium position, and find the period.",
   "steps": [
    "\\text{Equilibrium: } \\dfrac{19.6e}{0.4} = 0.5g \\Rightarrow e = 0.1 \\text{ m}",
    "\\text{At } x \\text{ below equilibrium: } 0.5\\ddot x = 0.5g - \\dfrac{19.6(0.1 + x)}{0.4}",
    "0.5\\ddot x = 4.9 - 4.9 - 49x \\Rightarrow \\ddot x = -98x",
    "\\text{SHM with } \\omega = \\sqrt{98},\\quad T = \\dfrac{2\\pi}{\\sqrt{98}} = 0.635 \\text{ s}"
   ],
   "a": "0.635\\text{ s}",
   "say": [
    "First the equilibrium: the tension balances the weight, so nineteen point six e over nought point four equals four point nine, and e is nought point one metres.",
    "Now measure x below that point. Downwards, F equals m a: the weight minus the tension, with extension nought point one plus x.",
    "The four point nines cancel, leaving nought point five x double dot equals minus forty-nine x, so x double dot equals minus ninety-eight x.",
    "That's SHM, with omega equal to root ninety-eight, so the period is two pi over root ninety-eight, about nought point six three five seconds."
   ]
  },
  {
   "q": "A particle moves with SHM of amplitude $0.2$ m and $\\omega = 3$ rad s$^{-1}$, starting from rest at one end. Find its displacement from the centre after $0.5$ s, and its greatest acceleration.",
   "steps": [
    "\\text{Starts at an end: } x = 0.2\\cos 3t",
    "x(0.5) = 0.2\\cos 1.5 = 0.0141 \\text{ m}",
    "a_{\\max} = a\\omega^2 = 0.2 \\times 9 = 1.8 \\text{ m s}^{-2}"
   ],
   "a": "0.0141\\text{ m},\\ 1.8\\text{ m s}^{-2}",
   "say": [
    "It starts at rest at an end, so use cos: x equals nought point two cos three t.",
    "At t equals nought point five, in radians, that's nought point two cos one point five, about nought point nought one four one metres. It's nearly back at the centre.",
    "The greatest acceleration is a omega squared: nought point two times nine, one point eight metres per second squared."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  /* a spring hanging from y = 4, of drawn length L, with a block on the end */
  const spring = L => ({param: ['0.3*sin(40*t)', '4-t*L'], t: [0, 1], params: {L}});
  const block = L => ({rect: [[-0.5, Math.round((4 - L - 0.8) * 100) / 100], 1, 0.8]});
  const bounce = (Ls, t0, dur) => Ls.flatMap((L, i) => [{animate: {id: 'spr', to: {params: {L}}, dur}, at: t0 + i * dur}, {animate: {id: 'blk', to: block(L), dur}, at: t0 + i * dur}]);
  EL.lec.specs['fm2-dyn'].video = { asks: 2, scenes: [

    /* Part 1: variable forces */
    { part: 'Motion under a variable force', k: [0], layout: 'split',
      figure: { view: [-14, 160, -0.8, 8.8], axes: false, grid: false },
      beats: [
        b("So today, we're going to look at forces that change: drag that grows with speed, gravity that weakens with height, and springs that pull harder the further they stretch. And by the end, you'll be able to show that a motion is simple harmonic, and use its equations to find speeds, times and positions.",
          [{title: 'Motion under a variable force'}, {draw: [{vector: [[0, 0], [156, 0]], color: 'muted'}, {vector: [[0, 0], [0, 8.6]], color: 'muted', label: '$F$'},
            {fn: '0.0006*x^2', domain: [0, 115], id: 'cd', color: 'blue', label: 'drag', labelAt: 115, anchor: 'e'},
            {fn: '7.5*(25/(x+25))^2', domain: [0, 115], id: 'cg', color: 'pink', label: 'gravity', labelAt: 8, anchor: 'e'},
            {fn: '0.045*x', domain: [0, 115], id: 'cs', color: 'green', label: 'spring', labelAt: 115, anchor: 'e'}]}]),
        b("Newton's second law, F equals m a, works at every instant, even when the force changes. The trick is to write the acceleration in a form that matches what the force depends on.",
          [{math: R`F = ma`, id: 'n2'}, {draw: {point: [25, 1.875], id: 'pt', color: 'yellow'}}, {animate: {id: 'pt', to: {point: [80, 0.425]}, dur: 3}, at: 1.5}], {t: '$F = ma$ at every instant.'}),
        b("If the force depends on time, use dv by dt. If it depends on position, or if you want distance, use v dv by dx. If it depends on velocity, use either, depending on whether you want time or distance.",
          [{list: [R`$F(t)$: $\;m\frac{dv}{dt} = F$`, R`$F(x)$: $\;mv\frac{dv}{dx} = F$`, R`$F(v)$: either, by what is asked`]}, {fade: 'pt'}, {fade: 'cd'}, {fade: 'cg'}, {fade: 'cs'},
           {draw: [{fn: '0.0006*x^2', domain: [0, 115], color: 'blue', label: 'drag: $F(v)$', labelAt: 115, anchor: 'e'},
            {fn: '7.5*(25/(x+25))^2', domain: [0, 115], color: 'pink', label: 'gravity: $F(x)$', labelAt: 8, anchor: 'e'},
            {fn: '0.045*x', domain: [0, 115], color: 'green', label: 'spring: $F(x)$', labelAt: 95, anchor: 'se'}], at: 0.3}], {pause: 1.3}),
        b("A quick one with time. A force of twelve t newtons acts on a particle of mass three kilograms, starting from rest. So three dv by dt is twelve t, a is four t, and v is two t squared. After three seconds, v is eighteen metres per second.",
          [{math: R`3\frac{dv}{dt} = 12t \Rightarrow v = 2t^2,\quad v(3) = 18`, id: 'e0'}, {clear: 'figure'},
           {draw: [{vector: [[0, 0], [156, 0]], color: 'muted', label: '$t$'}, {vector: [[0, 0], [0, 8.6]], color: 'muted', label: '$v$'}, {fn: '0.8*(x/40)^2', domain: [0, 120], color: 'blue', label: '$v = 2t^2$', labelAt: 95},
            {seg: [[120, 0], [120, 7.2]], color: 'muted', dashed: true}, {point: [120, 7.2], color: 'yellow', label: '$v(3) = 18$', anchor: 'w'}, {label: [120, -0.2], text: '$3$', color: 'muted', anchor: 's'}]}], {pause: 1.2, t: '$3\\dfrac{dv}{dt} = 12t$, so $v = 2t^2$ and $v(3) = 18$ m s$^{-1}$.'}),
        b("Now a boat. It has mass two hundred kilograms, and it's moving at eight metres per second when the engine stops. The water's resistance is two v squared newtons. How far does it go before its speed halves?",
          [{clear: 'board'}, {text: 'Boat: $200$ kg, $8$ m s$^{-1}$, resistance $2v^2$ N. How far until the speed halves?', id: 'q'}, {clear: 'figure'},
           {draw: [{vector: [[0, 0], [156, 0]], color: 'muted', label: '$x$'}, {vector: [[0, 0], [0, 8.6]], color: 'muted', label: '$v$'}, {point: [0, 8], color: 'blue'}, {label: [-1, 8], text: '$8$', color: 'muted', anchor: 'w'},
            {seg: [[0, 4], [154, 4]], color: 'muted', dashed: true, label: '$v = 4$', labelAt: 0.92, anchor: 'n'}]}], {t: 'A boat of mass $200$ kg, at $8$ m s$^{-1}$ when the engine stops, resistance $2v^2$ N. How far until its speed halves?'}),
        b("It asks for a distance, so use v dv by dx. Two hundred v dv by dx equals minus two v squared. Divide by two hundred v: dv by dx is minus v over a hundred.",
          [{math: R`200v\frac{dv}{dx} = -2v^2 \Rightarrow \frac{dv}{dx} = -\frac{v}{100}`, id: 's1'}, {draw: {seg: [[0, 8], [30, 5.6]], id: 'tan', color: 'pink', label: R`slope $-\frac{v}{100}$`, labelAt: 1, anchor: 'e'}}], {t: '$200v\\dfrac{dv}{dx} = -2v^2$, so $\\dfrac{dv}{dx} = -\\dfrac{v}{100}$.'}),
        b("Separate and integrate: ln v equals minus x over a hundred, plus ln eight. So v is eight e to the minus x over a hundred.",
          [{math: R`v = 8e^{-x/100}`, id: 's2'}, {fade: 'tan'}, {draw: {fn: '8*exp(-x/100)', domain: [0, 154], color: 'blue', label: R`$v = 8e^{-x/100}$`, labelAt: 110, anchor: 'sw'}}], {t: '$\\ln v = -\\dfrac{x}{100} + \\ln 8$, so $v = 8e^{-x/100}$.'}),
        b("The speed has halved when v is four, so e to the minus x over a hundred is a half. That makes x a hundred ln two, about sixty-nine point three metres.",
          [{math: R`e^{-x/100} = \tfrac12 \Rightarrow x = 100\ln 2 \approx 69.3\ \text{m}`, id: 's3'}, {box: 's3'}, {draw: [{seg: [[69.3, 0], [69.3, 4]], color: 'muted', dashed: true}, {point: [69.3, 4], color: 'yellow', label: '$x = 69.3$', anchor: 'ne'}]}], {pause: 1.5, t: '$e^{-x/100} = \\tfrac12$, so $x = 100\\ln 2 \\approx 69.3$ m.'}),
        b("Your turn. A particle of mass two kilograms starts from rest, and the resultant force on it is four minus two v newtons. Find v in terms of t, and the time it takes to reach one metre per second.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{vector: [[0, 0], [156, 0]], color: 'muted', label: '$t$'}, {vector: [[0, 0], [0, 8.6]], color: 'muted', label: '$v$'}]}, {try: 'Pause the video and try: m = 2 kg, from rest, F = (4 − 2v) N. Find v in terms of t, and when v = 1.', seconds: 30}]),
        b("Two dv by dt equals four minus two v, so dv by dt is two minus v. Separating gives minus ln of two minus v equals t, minus ln two. So v is two times one minus e to the minus t. And v is one when e to the minus t is a half: at t equals ln two, about nought point six nine three seconds.",
          [{answer: R`v = 2\left(1 - e^{-t}\right),\ v = 1 \text{ at } t = \ln 2 \approx 0.693\ \text{s}`},
           {draw: [{seg: [[0, 6], [154, 6]], color: 'muted', dashed: true, label: '$v = 2$', labelAt: 0.92, anchor: 'n'}, {fn: '6*(1-exp(-x/40))', domain: [0, 154], color: 'blue', label: R`$v = 2(1 - e^{-t})$`, labelAt: 60, anchor: 'se'},
            {seg: [[27.73, 0], [27.73, 3]], color: 'muted', dashed: true}, {point: [27.73, 3], color: 'yellow', label: R`$t = \ln 2$`, anchor: 'se'}, {label: [-1, 3], text: '$1$', color: 'muted', anchor: 'w'}]}], {pause: 1.4}),
        b("The mistake to avoid: forgetting the mass. Writing v dv by dx equals minus two v squared drops the two hundred, and the boat stops a hundred times too quickly.",
          [{math: R`v\frac{dv}{dx} = -2v^2`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{vector: [[0, 0], [156, 0]], color: 'muted', label: '$x$'}, {vector: [[0, 0], [0, 8.6]], color: 'muted', label: '$v$'}, {fn: '8*exp(-x/100)', domain: [0, 154], color: 'blue', label: R`$v = 8e^{-x/100}$`, labelAt: 110, anchor: 'sw'},
            {fn: '8*exp(-2*x)', domain: [0, 4], color: 'pink', label: R`$v = 8e^{-2x}$`, labelAt: 0.6, anchor: 'e'}]}]),
        b("So: with a variable force, write F equals m a, with a in the form that matches the question.",
          [{text: '$F = ma$ with $a = \\dfrac{dv}{dt}$ or $v\\dfrac{dv}{dx}$, to match the question', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: Newton's law of gravitation */
    { part: "Newton's law of gravitation", k: [1, 0], layout: 'split',
      figure: { view: [-3.2, 6.4, -3.2, 3.2], axes: false, equal: true },
      beats: [
        b("Throw a ball up, and g is nine point eight all the way. But fire a rocket up a thousand kilometres, and gravity gets noticeably weaker. How much weaker?",
          [{title: "Newton's law of gravitation"}, {draw: [{circle: [[0, 0], 2], color: 'blue', fill: true, label: 'Earth'}, {point: [0, 0], color: 'white'}]}]),
        b("Newton's law: the pull of the Earth is inversely proportional to the square of the distance from the centre of the Earth. Double the distance, and the force is a quarter.",
          [{math: R`F = \frac{k}{x^2}`, id: 'law'}, {draw: [{point: [2.2, 0], id: 'P', color: 'yellow'}, {vector: [[2.2, 0], [0.7, 0]], id: 'Fv', color: 'pink', label: '$F$'}]},
           {animate: {id: 'P', to: {point: [4, 0]}, dur: 2.5}, at: 2}, {animate: {id: 'Fv', to: {vector: [[4, 0], [3.62, 0]]}, dur: 2.5}, at: 2}], {t: '$F = \\dfrac{k}{x^2}$, with $x$ measured from the centre of the Earth.'}),
        b("To find k, use the surface. At x equals R, the radius of the Earth, the force is the weight, m g. So k over R squared is m g, and k is m g R squared.",
          [{math: R`\frac{k}{R^2} = mg \Rightarrow F = \frac{mgR^2}{x^2}`, id: 'k'}, {box: 'k'}], {pause: 1.5, t: 'At the surface $\\dfrac{k}{R^2} = mg$, so $F = \\dfrac{mgR^2}{x^2}$.'}),
        b("So a particle two Earth radii from the centre, which is one radius above the surface, feels a quarter of its weight. A fifty kilogram mass up there weighs fifty times nine point eight over four: one hundred and twenty-two point five newtons.",
          [{math: R`F = \frac{mgR^2}{(2R)^2} = \frac{mg}{4} = 122.5\ \text{N}`, id: 'e1'}], {t: 'At $x = 2R$: $F = \\dfrac{mg}{4} = \\dfrac{50 \\times 9.8}{4} = 122.5$ N.'}),
        b("Now the rocket. A particle is fired straight up from the surface at speed u. Ignore air resistance. How high does it go?",
          [{clear: 'board'}, {text: 'Fired up from the surface at speed $u$. How far from the centre does it get?', id: 'q'}, {animate: {id: 'P', to: {point: [2.2, 0]}, dur: 0.8}}, {fade: 'Fv'},
           {draw: {vector: [[2.2, 0], [3.4, 0]], id: 'u', color: 'green', label: '$u$'}, at: 0.9}]),
        b("The force depends on x and we want a distance, so use v dv by dx. The force points back to the centre: m v dv by dx equals minus m g R squared over x squared. The m cancels.",
          [{math: R`v\frac{dv}{dx} = -\frac{gR^2}{x^2}`, id: 's1'}, {fade: 'u'}, {animate: {id: 'P', to: {point: [3.4, 0]}, dur: 1}}, {draw: {vector: [[3.4, 0], [2.6, 0]], id: 'g1', color: 'pink', label: R`$\frac{mgR^2}{x^2}$`, anchor: 'n'}, at: 1.1}], {t: '$mv\\dfrac{dv}{dx} = -\\dfrac{mgR^2}{x^2}$, so $v\\dfrac{dv}{dx} = -\\dfrac{gR^2}{x^2}$.'}),
        b("Integrate: a half v squared equals g R squared over x, plus c. At the surface, x is R and v is u, so c is a half u squared minus g R.",
          [{math: R`\tfrac12v^2 = \frac{gR^2}{x} + \tfrac12u^2 - gR`, id: 's2'}], {t: '$\\tfrac12v^2 = \\dfrac{gR^2}{x} + \\tfrac12u^2 - gR$.'}),
        b("It stops rising when v is zero. Then g R squared over x equals g R minus a half u squared, so x equals two g R squared over two g R minus u squared.",
          [{math: R`x_{\max} = \frac{2gR^2}{2gR - u^2}`, id: 's3'}, {box: 's3'}, {fade: 'g1'}, {animate: {id: 'P', to: {point: [3.6, 0]}, dur: 2.5}}, {draw: {label: [3.6, 0.15], text: '$v = 0$', id: 'v0', anchor: 'n'}, at: 2.6}], {pause: 1.5, t: '$v = 0$ when $x = \\dfrac{2gR^2}{2gR - u^2}$.'}),
        b("Take R as six point four million metres and u as five thousand metres per second. That gives x about seven point nine nine million metres: a height of about one thousand five hundred and ninety kilometres. With constant g, you'd have said only one thousand two hundred and seventy-six.",
          [{math: R`x \approx 7.99 \times 10^6\ \text{m};\ \text{height} \approx 1.59 \times 10^6\ \text{m}`, id: 's4'}, {fade: 'v0'}, {animate: {id: 'P', to: {point: [2.5, 0]}, dur: 1}},
           {draw: [{seg: [[2, 0.45], [2.5, 0.45]], id: 'h1', color: 'yellow', label: '$1590$ km', labelAt: 1, anchor: 'e'}, {seg: [[2, -0.45], [2.4, -0.45]], id: 'h2', color: 'pink', label: '$1276$ km', labelAt: 1, anchor: 'e'}], at: 1.1}], {pause: 1.3, t: 'With $R = 6.4 \\times 10^6$ m, $u = 5000$ m s$^{-1}$: $x \\approx 7.99 \\times 10^6$ m, a height of about $1.59 \\times 10^6$ m.'}),
        b("And look at the bottom of that fraction. If u squared reaches two g R, it's zero, and the particle never stops. That's the escape speed: root two g R, about eleven point two kilometres per second.",
          [{math: R`u_{\text{escape}} = \sqrt{2gR} \approx 11\,200\ \text{m s}^{-1}`, id: 's5'}, {fade: 'h1'}, {fade: 'h2'},
           {draw: {vector: [[2.3, 0.45], [5.6, 0.45]], id: 'esc', color: 'green', label: R`$\sqrt{2gR}$`}, at: 0.3}, {animate: {id: 'P', to: {point: [6.3, 0]}, dur: 3}, at: 0.6}], {pause: 1.3, t: 'If $u^2 = 2gR$ it never stops: $u = \\sqrt{2gR} \\approx 11\\,200$ m s$^{-1}$.'}),
        b("Your turn. A particle of mass m is at a height of three R above the Earth's surface. What fraction of its weight at the surface does it feel?",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{circle: [[-1.6, 0], 1.4], color: 'blue', fill: true, label: 'Earth'}, {point: [-1.6, 0], color: 'white'}, {point: [4, 0], color: 'yellow'},
            {seg: [[-0.2, 0], [4, 0]], color: 'muted', dashed: true, label: '$3R$', labelAt: 0.5, anchor: 'n'}]},
           {try: 'Pause the video and try: a particle is at height 3R above the surface. What fraction of its surface weight does it feel?', seconds: 20}]),
        b("Its distance from the centre is four R, not three R. So the force is m g R squared over sixteen R squared: a sixteenth of its weight.",
          [{answer: R`x = 4R,\ F = \frac{mgR^2}{16R^2} = \frac{mg}{16}`}, {draw: {seg: [[-1.6, -1.8], [4, -1.8]], color: 'green', label: '$x = 4R$', labelAt: 0.5, anchor: 's'}}], {pause: 1.4}),
        b("And that's the classic mistake: measuring x from the surface instead of the centre. Using three R would give a ninth, which is wrong.",
          [{math: R`F = \frac{mgR^2}{(3R)^2} = \frac{mg}{9}`, id: 'bad'}, {strike: 'bad'}]),
        b("So: gravity is m g R squared over x squared, with x from the centre of the Earth.",
          [{text: 'Gravitation: $F = \\dfrac{mgR^2}{x^2}$, $x$ from the centre', id: 'kk', tone: 'accent'}, {box: 'kk'}], {pause: 1.5})
      ] },

    /* Part 3: simple harmonic motion */
    { part: 'Simple harmonic motion', k: [2], layout: 'split',
      figure: { view: [-2.6, 2.6, -2.6, 2.6], axes: false, equal: true },
      beats: [
        b("A pendulum, a mass on a spring, a buoy bobbing on the sea. They all swing back and forth in the same way. What do they have in common?",
          [{title: 'Simple harmonic motion'}, {draw: [{seg: [[-0.8, 2.4], [0.8, 2.4]], id: 'pv', color: 'muted'}, {param: ['t*3*sin(a)', '2.4-t*3*cos(a)'], t: [0, 1], params: {a: 0}, id: 'rod', color: 'white'},
            {param: ['3*sin(a)+0.12*cos(t)', '2.4-3*cos(a)+0.12*sin(t)'], t: [0, 6.283], params: {a: 0}, id: 'bob', color: 'yellow'}]},
           {animate: {id: 'rod', to: {params: {a: 0.35}}, dur: 1}, at: 1.3}, {animate: {id: 'bob', to: {params: {a: 0.35}}, dur: 1}, at: 1.3},
           {animate: {id: 'rod', to: {params: {a: -0.35}}, dur: 1.8}, at: 2.3}, {animate: {id: 'bob', to: {params: {a: -0.35}}, dur: 1.8}, at: 2.3},
           {animate: {id: 'rod', to: {params: {a: 0.35}}, dur: 1.8}, at: 4.1}, {animate: {id: 'bob', to: {params: {a: 0.35}}, dur: 1.8}, at: 4.1},
           {animate: {id: 'rod', to: {params: {a: 0}}, dur: 1}, at: 5.9}, {animate: {id: 'bob', to: {params: {a: 0}}, dur: 1}, at: 5.9}]),
        b("In each case, the further the body is from the middle, the harder it's pulled back towards the middle. The acceleration is proportional to the distance from the centre, and points back towards it.",
          [{text: 'Acceleration $\\propto$ distance from the centre, towards the centre', tone: 'accent'}, {fade: 'rod'}, {fade: 'bob'}, {fade: 'pv'},
           {draw: [{seg: [[-2.4, 0], [2.4, 0]], id: 'ax', color: 'muted'}, {point: [0, 0], id: 'O', color: 'white', label: 'centre', anchor: 's'}, {point: [1.6, 0], id: 'Q', color: 'yellow'},
            {vector: [[1.6, 0.4], [0.8, 0.4]], id: 'acc', color: 'pink', label: R`$\ddot x$`, anchor: 'n'}], at: 0.4},
           {animate: {id: 'Q', to: {point: [0.8, 0]}, dur: 1.5}, at: 3}, {animate: {id: 'acc', to: {vector: [[0.8, 0.4], [0.4, 0.4]]}, dur: 1.5}, at: 3},
           {animate: {id: 'Q', to: {point: [-1.6, 0]}, dur: 2}, at: 5.5}, {animate: {id: 'acc', to: {vector: [[-1.6, 0.4], [-0.8, 0.4]]}, dur: 2}, at: 5.5}]),
        b("That's simple harmonic motion. We write it as x double dot equals minus omega squared x. The minus sign means back towards the centre.",
          [{math: R`\ddot x = -\omega^2x`, id: 'shm'}, {box: 'shm'}], {pause: 1.5, t: 'Simple harmonic motion: $\\ddot x = -\\omega^2x$.'}),
        b("Here's a lovely way to see it. Take a point going round a circle of radius a at a steady angular speed omega. Its shadow on the horizontal diameter moves back and forth with simple harmonic motion.",
          [{fade: 'Q'}, {fade: 'acc'}, {fade: 'O'}, {draw: [{circle: [[0, 0], 2], color: 'muted'},
            {param: ['2*cos(a)+0.12*cos(t)', '2*sin(a)+0.12*sin(t)'], t: [0, 6.283], params: {a: 0}, id: 'C', color: 'pink'},
            {param: ['2*cos(a)', 't*2*sin(a)'], t: [0, 1], params: {a: 0}, id: 'drop', color: 'muted', dashed: true},
            {param: ['2*cos(a)+0.15*cos(t)', '0.15*sin(t)'], t: [0, 6.283], params: {a: 0}, id: 'S', color: 'yellow'}]},
           {animate: {id: 'C', to: {params: {a: 12.566}}, dur: 8}, at: 1.5}, {animate: {id: 'drop', to: {params: {a: 12.566}}, dur: 8}, at: 1.5}, {animate: {id: 'S', to: {params: {a: 12.566}}, dur: 8}, at: 1.5}]),
        b("The shadow is at a cos omega t. Differentiate twice, and you get minus a omega squared cos omega t, which is minus omega squared times x. Exactly simple harmonic motion.",
          [{math: R`x = a\cos\omega t \Rightarrow \ddot x = -a\omega^2\cos\omega t = -\omega^2x`, id: 'circ'}], {t: '$x = a\\cos\\omega t$, so $\\ddot x = -a\\omega^2\\cos\\omega t = -\\omega^2x$.'}),
        b("In general, x equals a sin of omega t plus alpha, where a is the amplitude, the furthest distance from the centre. One full swing is one turn of the circle, two pi radians, so the period is two pi over omega.",
          [{clear: 'board'}, {math: R`x = a\sin(\omega t + \alpha),\qquad T = \frac{2\pi}{\omega}`, id: 'gen'}, {box: 'gen'}, {draw: {seg: [[0, 0], [-1.414, 1.414]], id: 'rad', color: 'blue', label: '$a$'}}], {pause: 1.5, t: '$x = a\\sin(\\omega t + \\alpha)$, period $T = \\dfrac{2\\pi}{\\omega}$.'}),
        b("Now the speed. Write x double dot as v dv by dx. Then v dv by dx equals minus omega squared x, and integrating, a half v squared equals minus a half omega squared x squared, plus c.",
          [{math: R`v\frac{dv}{dx} = -\omega^2x \Rightarrow \tfrac12v^2 = -\tfrac12\omega^2x^2 + c`, id: 'v1'}], {t: '$v\\dfrac{dv}{dx} = -\\omega^2x$, so $\\tfrac12v^2 = -\\tfrac12\\omega^2x^2 + c$.'}),
        b("At the ends, x is a and v is zero, so c is a half omega squared a squared. That gives v squared equals omega squared, times a squared minus x squared.",
          [{math: R`v^2 = \omega^2\left(a^2 - x^2\right)`, id: 'v2'}, {box: 'v2'}], {pause: 1.5, t: '$v = 0$ at $x = a$, so $v^2 = \\omega^2(a^2 - x^2)$.'}),
        b("Here's one. A particle moves with simple harmonic motion with amplitude nought point three metres and period two seconds. So omega is two pi over two, which is pi.",
          [{clear: 'board'}, {math: R`a = 0.3,\ T = 2 \Rightarrow \omega = \pi`, id: 'e0'}, {clear: 'figure'},
           {draw: [{seg: [[-2.4, 0], [2.4, 0]], color: 'muted'}, {point: [0, 0], color: 'white'}, {point: [-2, 0], color: 'muted'}, {label: [-2, -0.2], text: '$-0.3$', color: 'muted', anchor: 's'},
            {label: [2, -0.2], text: '$0.3$', color: 'muted', anchor: 's'}, {point: [2, 0], id: 'q', color: 'yellow'}]}], {t: '$a = 0.3$ m, $T = 2$ s, so $\\omega = \\dfrac{2\\pi}{2} = \\pi$.'}),
        b("Its greatest speed is at the centre, where x is nought: v is a omega, nought point three pi, about nought point nine four two metres per second.",
          [{math: R`v_{\max} = a\omega = 0.3\pi \approx 0.942\ \text{m s}^{-1}`, id: 'e1'}, {animate: {id: 'q', to: {point: [0, 0]}, dur: 1.5}}, {draw: {vector: [[0, 0.4], [1.2, 0.4]], id: 'sp1', color: 'green', label: '$0.942$', anchor: 'n'}, at: 1.6}], {t: '$v_{\\max} = a\\omega = 0.3\\pi \\approx 0.942$ m s$^{-1}$.'}),
        b("And at nought point one metres from the centre, v squared is pi squared times nought point oh nine minus nought point oh one. So v is pi root nought point oh eight, about nought point eight eight nine.",
          [{math: R`v = \pi\sqrt{0.09 - 0.01} \approx 0.889\ \text{m s}^{-1}`, id: 'e2'}, {box: 'e2'}, {fade: 'sp1'}, {animate: {id: 'q', to: {point: [0.667, 0]}, dur: 1}},
           {draw: [{label: [0.667, -0.2], text: '$0.1$', color: 'muted', anchor: 's'}, {vector: [[0.667, 0.4], [1.8, 0.4]], color: 'green', label: '$0.889$', anchor: 'n'}], at: 1.1}], {pause: 1.4, t: '$v = \\pi\\sqrt{0.09 - 0.01} \\approx 0.889$ m s$^{-1}$.'}),
        b("Your turn. A particle moves with simple harmonic motion, with omega equal to four and amplitude nought point five metres. Find its speed when it's nought point three metres from the centre.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{seg: [[-2.4, 0], [2.4, 0]], color: 'muted'}, {point: [0, 0], color: 'white'}, {point: [-2, 0], color: 'muted'}, {label: [-2, -0.2], text: '$-0.5$', color: 'muted', anchor: 's'},
            {label: [2, -0.2], text: '$0.5$', color: 'muted', anchor: 's'}, {point: [2, 0], color: 'muted'}, {point: [1.2, 0], color: 'yellow'}, {label: [1.2, -0.2], text: '$0.3$', color: 'muted', anchor: 's'}]},
           {try: 'Pause the video and try: ω = 4, a = 0.5 m. Find the speed 0.3 m from the centre.', seconds: 20}]),
        b("V squared is sixteen times nought point two five minus nought point oh nine: sixteen times nought point one six, which is two point five six. So v is one point six metres per second.",
          [{answer: R`v^2 = 16(0.25 - 0.09) = 2.56,\ v = 1.6\ \text{m s}^{-1}`}, {draw: {vector: [[1.2, 0.4], [0, 0.4]], color: 'green', label: '$1.6$', anchor: 'n'}}], {pause: 1.4}),
        b("The mistake to avoid: writing v equals omega times a minus x. The formula has squares: a squared minus x squared, inside v squared.",
          [{math: R`v = \omega(a - x)`, id: 'bad'}, {strike: 'bad'}, {draw: {vector: [[1.2, -0.8], [0.6, -0.8]], color: 'pink', label: R`$\omega(a - x) = 0.8$`, anchor: 's'}}]),
        b("So: simple harmonic motion is x double dot equals minus omega squared x, with period two pi over omega, and v squared equals omega squared, a squared minus x squared.",
          [{text: '$\\ddot x = -\\omega^2x$; $\\;T = \\frac{2\\pi}{\\omega}$; $\\;v^2 = \\omega^2(a^2 - x^2)$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: where it starts, greatest speed and acceleration */
    { part: 'Times, speeds and accelerations in SHM', k: [4], layout: 'split',
      figure: { view: [-0.2, 3.3, -0.75, 0.75], axes: true, grid: true, axisLabels: ['t', 'x'] },
      beats: [
        b("A swing is pulled back and let go. How long does it take to get halfway to the bottom? You might guess a quarter of the way through the swing. It's not.",
          [{title: 'Times in SHM'}, {draw: [{point: [0, 0.4], color: 'yellow', label: 'let go', anchor: 'ne'}, {seg: [[0, 0.2], [1.1, 0.2]], color: 'muted', dashed: true, label: 'halfway', labelAt: 1, anchor: 'e'}]}]),
        b("First, choose the right form of x. If the particle starts at the centre, use x equals a sin omega t. If it starts at an end, at rest, use x equals a cos omega t. Then there's no alpha to find.",
          [{math: R`\text{from the centre: } x = a\sin\omega t`, id: 'c'}, {math: R`\text{from an end: } x = a\cos\omega t`, id: 'e'},
           {draw: [{fn: '0.4*sin(2.0944*x)', domain: [0, 3.2], id: 'sn', color: 'pink', label: R`$a\sin\omega t$`, labelAt: 2.25, anchor: 's'}, {fn: '0.4*cos(2.0944*x)', domain: [0, 3.2], id: 'cs', color: 'blue', label: R`$a\cos\omega t$`, labelAt: 2.9}]}], {pause: 1.3, t: 'From the centre: $x = a\\sin\\omega t$. From an end: $x = a\\cos\\omega t$.'}),
        b("Here's a swing released from the end. Amplitude nought point four metres, period three seconds, so omega is two pi over three. And x is nought point four cos of two pi t over three.",
          [{fade: 'sn'}, {math: R`x = 0.4\cos\tfrac{2\pi t}{3}`, id: 'x'}], {t: '$a = 0.4$, $T = 3$, so $\\omega = \\dfrac{2\\pi}{3}$ and $x = 0.4\\cos\\dfrac{2\\pi t}{3}$.'}),
        b("Halfway to the centre is x equals nought point two. So cos of omega t is a half, omega t is pi over three, and t is pi over three divided by two pi over three: half a second.",
          [{clear: 'board'}, {math: R`\cos\omega t = \tfrac12 \Rightarrow \omega t = \tfrac\pi3 \Rightarrow t = 0.5\ \text{s}`, id: 's1'}, {draw: {point: [0.5, 0.2], color: 'yellow', label: '$0.5$', anchor: 'ne'}}], {t: '$\\cos\\omega t = \\tfrac12$, so $\\omega t = \\tfrac\\pi3$ and $t = 0.5$ s.'}),
        b("Now the other half: from x equals nought point two to the centre. The centre is reached at a quarter period, three quarters of a second. So that second half takes only a quarter of a second.",
          [{math: R`\text{centre at } \tfrac T4 = 0.75\ \text{s}: \ 0.75 - 0.5 = 0.25\ \text{s}`, id: 's2'}, {box: 's2'}, {draw: {point: [0.75, 0], color: 'pink', label: '$0.75$', anchor: 'sw'}}], {pause: 1.5, t: 'It reaches the centre at $\\tfrac T4 = 0.75$ s, so the second half takes $0.25$ s.'}),
        b("Same distance, twice as fast. Because it's slow near the ends and fast in the middle.",
          [{text: 'Slow near the ends, fast in the middle', tone: 'good'}, {draw: [{seg: [[0, -0.14], [0.5, -0.14]], color: 'yellow', label: '$0.5$ s', labelAt: 0.5, anchor: 's'}, {seg: [[0.5, -0.32], [0.75, -0.32]], color: 'pink', label: '$0.25$ s', labelAt: 0.5, anchor: 's'}]}]),
        b("So where are the extremes? From v squared equals omega squared, a squared minus x squared, the speed is greatest at the centre: a omega.",
          [{math: R`v_{\max} = a\omega \text{ at the centre}`, id: 'vm'}, {draw: {seg: [[0.55, 0.1676], [0.95, -0.1676]], color: 'green', label: 'fastest', labelAt: 1, anchor: 'e'}}], {t: 'Greatest speed $a\\omega$, at the centre.'}),
        b("And the acceleration is omega squared x in size, so it's greatest at the ends, where x is a: a omega squared. At the centre, it's zero.",
          [{math: R`|\ddot x|_{\max} = a\omega^2 \text{ at the ends}`, id: 'am'}, {box: 'am'}, {draw: {point: [1.5, -0.4], color: 'orange', label: R`greatest $|\ddot x|$`, anchor: 'e'}}], {pause: 1.4, t: 'Greatest acceleration $a\\omega^2$, at the ends; zero at the centre.'}),
        b("For this swing: the greatest speed is nought point four times two pi over three, about nought point eight three eight metres per second. The greatest acceleration is nought point four times that omega squared, about one point seven five.",
          [{math: R`v_{\max} \approx 0.838,\quad a\omega^2 \approx 1.75`, id: 'nums'}], {t: '$v_{\\max} = 0.4 \\times \\frac{2\\pi}{3} \\approx 0.838$ m s$^{-1}$; $a\\omega^2 = 0.4\\left(\\frac{2\\pi}{3}\\right)^2 \\approx 1.75$ m s$^{-2}$.'}),
        b("Your turn. A particle moves with simple harmonic motion with amplitude nought point six metres and omega equal to five. It starts at rest at x equals nought point six. Find the time it takes to reach x equals minus nought point three, on the far side.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{point: [0, 0.6], color: 'yellow', label: 'start', anchor: 'e'}, {seg: [[0, -0.3], [3.2, -0.3]], color: 'muted', dashed: true, label: '$x = -0.3$', labelAt: 1, anchor: 'nw'}]},
           {try: 'Pause the video and try: a = 0.6 m, ω = 5, starting at rest at x = 0.6. Find the time to reach x = −0.3.', seconds: 30}]),
        b("It starts at an end, so x is nought point six cos five t. Minus nought point three means cos five t is minus a half, so five t is two pi over three, and t is about nought point four one nine seconds.",
          [{answer: R`\cos 5t = -\tfrac12,\ 5t = \tfrac{2\pi}{3},\ t \approx 0.419\ \text{s}`}, {draw: [{fn: '0.6*cos(5*x)', domain: [0, 1.3], color: 'blue', label: R`$0.6\cos 5t$`, labelAt: 1.12, anchor: 'e'}, {point: [0.419, -0.3], color: 'green'}, {label: [1.5, -0.45], text: '$t = 0.419$ s', color: 'green', anchor: 'e'}]}], {pause: 1.4}),
        b("The mistake to avoid: using sin when the particle starts at an end. Sin five t equals minus a half gives five t equal to seven pi over six, about nought point seven three three seconds: the wrong time, because the particle didn't start at the centre.",
          [{math: R`x = 0.6\sin 5t`, id: 'bad'}, {strike: 'bad'}, {draw: [{fn: '0.6*sin(5*x)', domain: [0, 1.3], color: 'pink'}, {point: [0.733, -0.3], color: 'pink'}, {label: [1.5, -0.62], text: 'with sin: $t = 0.733$ s', color: 'pink', anchor: 'e'}]}]),
        b("So: start at the centre, use sin; start at an end, use cos. Greatest speed a omega in the middle, greatest acceleration a omega squared at the ends.",
          [{text: 'Centre: $a\\sin\\omega t$. End: $a\\cos\\omega t$. $v_{\\max} = a\\omega$, $\\;\\ddot x_{\\max} = a\\omega^2$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: springs */
    { part: 'Showing SHM: springs and strings', k: [3, 5], layout: 'split',
      figure: { view: [-2.4, 2.4, -0.2, 4.4], axes: false, equal: true },
      beats: [
        b("Hang a mass on a spring and give it a tug. It bobs up and down. Can we prove that's simple harmonic motion, and find its period?",
          [{title: 'Showing SHM'}, {draw: [{seg: [[-1.2, 4], [1.2, 4]], color: 'muted'}, Object.assign(spring(2), {id: 'spr', color: 'white'}), Object.assign(block(2), {id: 'blk', color: 'blue', fill: true})]},
           ...bounce([2.4, 1.6, 2.4, 1.6, 2.0], 2, 0.7)]),
        b("Here's the method. First find the equilibrium position, where the mass would hang at rest. Then measure x from there, not from the fixed point, and not from the natural length.",
          [{text: 'Measure $x$ from the equilibrium position', tone: 'accent', id: 'm'}, {box: 'm'}, {draw: {seg: [[-2.2, 1.6], [2.2, 1.6]], color: 'green', dashed: true, label: 'equilibrium', labelAt: 0.12}}], {pause: 1.3}),
        b("Say the spring has natural length l and modulus lambda, and the mass is m. At equilibrium, the extension is e, and the tension balances the weight: lambda e over l equals m g.",
          [{math: R`\frac{\lambda e}{l} = mg`, id: 'eq'}, {draw: [{seg: [[-2.2, 2.1], [2.2, 2.1]], id: 'nl', color: 'muted', dashed: true, label: 'natural length', labelAt: 0.88, anchor: 'n'}, {seg: [[0.8, 2.1], [0.8, 1.6]], id: 'ee', color: 'yellow', label: '$e$', anchor: 'e'}]}], {t: 'At equilibrium: $\\dfrac{\\lambda e}{l} = mg$.'}),
        b("Now pull it down to x below equilibrium. The extension is e plus x. Newton's second law, with down as positive: m x double dot equals m g minus lambda, e plus x, over l.",
          [{math: R`m\ddot x = mg - \frac{\lambda(e + x)}{l}`, id: 'n2'}, ...bounce([2.4], 0.5, 1), {draw: {seg: [[0.8, 1.6], [0.8, 1.2]], id: 'xx', color: 'pink', label: '$x$', anchor: 'e'}, at: 1.6}], {t: 'At $x$ below equilibrium: $m\\ddot x = mg - \\dfrac{\\lambda(e + x)}{l}$.'}),
        b("Expand. M g minus lambda e over l is zero, from equilibrium. So all that's left is m x double dot equals minus lambda x over l.",
          [{math: R`m\ddot x = -\frac{\lambda x}{l} \Rightarrow \ddot x = -\frac{\lambda}{ml}\,x`, id: 'res'}, {box: 'res'}], {pause: 1.5, t: '$mg - \\dfrac{\\lambda e}{l} = 0$, so $m\\ddot x = -\\dfrac{\\lambda x}{l}$, and $\\ddot x = -\\dfrac{\\lambda}{ml}x$.'}),
        b("That's the form x double dot equals minus omega squared x, with omega squared equal to lambda over m l. So it is simple harmonic motion, about the equilibrium position. The weight just shifts the centre; it doesn't change omega.",
          [{math: R`\omega^2 = \frac{\lambda}{ml}`, id: 'w'}], {pause: 1.3, t: 'So it is SHM about the equilibrium position, with $\\omega^2 = \\dfrac{\\lambda}{ml}$.'}),
        b("Numbers. A spring of natural length nought point five metres and modulus twenty newtons holds a mass of nought point four kilograms. The equilibrium extension is m g l over lambda: nought point oh nine eight metres.",
          [{clear: 'board'}, {math: R`e = \frac{0.4(9.8)(0.5)}{20} = 0.098\ \text{m}`, id: 's1'}, {fade: 'xx'}, ...bounce([2], 0, 0.8)], {t: '$l = 0.5$ m, $\\lambda = 20$ N, $m = 0.4$ kg: $e = \\dfrac{0.4(9.8)(0.5)}{20} = 0.098$ m.'}),
        b("Omega squared is twenty over nought point four times nought point five: one hundred. So omega is ten, and the period is two pi over ten, about nought point six two eight seconds.",
          [{math: R`\omega^2 = \frac{20}{0.4 \times 0.5} = 100,\quad T = \frac{2\pi}{10} \approx 0.628\ \text{s}`, id: 's2'}, {box: 's2'}], {pause: 1.4, t: '$\\omega^2 = \\dfrac{20}{0.4 \\times 0.5} = 100$, so $T = \\dfrac{2\\pi}{10} \\approx 0.628$ s.'}),
        b("It's pulled down a further nought point oh five metres and let go. So the amplitude is nought point oh five. The greatest speed is a omega, nought point five metres per second, and the greatest acceleration is a omega squared, five metres per second squared.",
          [{math: R`v_{\max} = 0.05 \times 10 = 0.5,\quad a\omega^2 = 0.05 \times 100 = 5`, id: 's3'}, ...bounce([2.4, 1.6, 2.4, 1.6, 2.0], 0.5, 0.6)], {t: 'Amplitude $0.05$ m: $v_{\\max} = 0.5$ m s$^{-1}$, greatest acceleration $5$ m s$^{-2}$.'}),
        b("Your turn. A particle of mass nought point five kilograms on a smooth horizontal table is attached to a spring of natural length nought point eight metres and modulus sixteen newtons, whose other end is fixed. It's pulled out and let go. Find the period.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{seg: [[-2.2, 1], [2.2, 1]], color: 'muted'}, {seg: [[-2.2, 1], [-2.2, 2.4]], color: 'muted'},
            {param: ['-2.2+t*L', '1.4+0.25*sin(40*t)'], t: [0, 1], params: {L: 2.4}, id: 'hs', color: 'white'}, {rect: [[0.2, 1], 0.8, 0.8], id: 'hb', color: 'blue', fill: true},
            {label: [-1, 0.9], text: 'smooth table', color: 'muted', anchor: 's'}]},
           {try: 'Pause the video and try: m = 0.5 kg on a smooth table, spring l = 0.8 m, λ = 16 N. Find the period.', seconds: 25}]),
        b("Horizontally, the equilibrium is at the natural length. Omega squared is sixteen over nought point five times nought point eight, which is forty. So the period is two pi over root forty, about nought point nine nine three seconds.",
          [{answer: R`\omega^2 = \frac{16}{0.4} = 40,\ T = \frac{2\pi}{\sqrt{40}} \approx 0.993\ \text{s}`}, {draw: {seg: [[0.6, 0.7], [0.6, 2.7]], color: 'green', dashed: true, label: 'equilibrium', labelAt: 1, anchor: 'n'}}], {pause: 1.4}),
        b("The mistake to avoid: measuring x from the natural length on a hanging spring. Then you get x double dot equals g minus lambda x over m l, which isn't the form minus omega squared x. Measure from the equilibrium position.",
          [{math: R`\ddot x = g - \frac{\lambda x}{ml}`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[-1.2, 4], [1.2, 4]], color: 'muted'}, Object.assign(spring(2), {color: 'white'}), Object.assign(block(2), {color: 'blue', fill: true}),
            {seg: [[-2.2, 2.1], [2.2, 2.1]], color: 'pink', dashed: true, label: 'natural length', labelAt: 0.88, anchor: 'n'}, {seg: [[-2.2, 1.6], [2.2, 1.6]], color: 'green', dashed: true, label: 'equilibrium', labelAt: 0.12}]}]),
        b("So: to show SHM, measure x from equilibrium, write F equals m a in a general position, and reach x double dot equals minus omega squared x.",
          [{text: 'Show SHM: $x$ from equilibrium; $F = ma$; reach $\\ddot x = -\\omega^2x$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: when a string goes slack */
    { part: 'When an elastic string goes slack', k: [6, 5], layout: 'split',
      figure: { view: [-2.2, 2.2, 0.6, 5.4], axes: false, equal: true },
      beats: [
        b("Swap the spring for an elastic string, like a bungee cord. Pull the mass down far enough and let go, and something odd happens. Near the top, the cord goes floppy. What then?",
          [{title: 'When a string goes slack'}, {draw: [{seg: [[-1, 5], [1, 5]], color: 'muted'}, {seg: [[0, 5], [0, 2.2]], id: 'str', color: 'white'}, {point: [0, 2.2], id: 'P', color: 'yellow'},
            {seg: [[-1.8, 3], [1.8, 3]], color: 'muted', dashed: true, label: 'natural length', labelAt: 0.85}, {seg: [[-1.8, 2.8], [1.8, 2.8]], color: 'green', dashed: true, label: 'equilibrium', labelAt: 0.15}]}]),
        b("A string can't push. It only pulls while it's stretched. So the motion is simple harmonic only while the string is taut. Once the mass rises above the natural length, the string is slack, and the mass moves freely under gravity.",
          [{text: 'SHM only while the string is taut; slack, it moves freely under gravity', tone: 'accent', id: 'r'}, {box: 'r'}], {pause: 1.3}),
        b("Let's use numbers. A string of natural length one metre and modulus forty-nine newtons holds a mass of nought point five kilograms. The equilibrium extension is nought point five times nine point eight times one, over forty-nine: nought point one metres.",
          [{math: R`e = \frac{0.5(9.8)(1)}{49} = 0.1\ \text{m}`, id: 's0'}], {t: '$l = 1$ m, $\\lambda = 49$ N, $m = 0.5$ kg: $e = \\dfrac{0.5(9.8)(1)}{49} = 0.1$ m.'}),
        b("While taut, omega squared is lambda over m l: forty-nine over nought point five, which is ninety-eight.",
          [{math: R`\omega^2 = \frac{49}{0.5 \times 1} = 98`, id: 's1'}], {t: '$\\omega^2 = \\dfrac{\\lambda}{ml} = 98$.'}),
        b("Now pull it down nought point three metres below equilibrium and let go. The amplitude would be nought point three. But the string goes slack at the natural length, only nought point one above equilibrium. Since nought point three is more than nought point one, it will go slack.",
          [{math: R`a = 0.3 > e = 0.1 \Rightarrow \text{goes slack}`, id: 's2'}, {box: 's2'}], {pause: 1.3, t: 'Amplitude $0.3 > e = 0.1$, so the string goes slack.'}),
        b("Its speed at that moment comes from v squared equals omega squared, a squared minus x squared, with x equal to nought point one: ninety-eight times nought point oh eight, which is seven point eight four. So v is two point eight metres per second.",
          [{math: R`v^2 = 98(0.09 - 0.01) = 7.84,\quad v = 2.8\ \text{m s}^{-1}`, id: 's3'},
           {animate: {id: 'P', to: {point: [0, 3]}, dur: 2}}, {animate: {id: 'str', to: {seg: [[0, 5], [0, 3]]}, dur: 2}, at: 0}], {pause: 1.4, t: 'At $x = -0.1$: $v^2 = 98(0.3^2 - 0.1^2) = 7.84$, so $v = 2.8$ m s$^{-1}$.'}),
        b("From there it's a free particle moving up at two point eight, slowed by g. It rises a further v squared over two g: seven point eight four over nineteen point six, which is nought point four metres.",
          [{math: R`h = \frac{2.8^2}{2(9.8)} = 0.4\ \text{m}`, id: 's4'}, {box: 's4'}, {fade: 'str'},
           {draw: {param: ['0.45*sin(3.1416*t)', '5-1.2*t'], t: [0, 1], id: 'slack', color: 'white', dashed: true}, at: 0.4}, {animate: {id: 'P', to: {point: [0, 3.8]}, dur: 2}, at: 0.6}], {pause: 1.4, t: 'Then freely: it rises a further $\\dfrac{2.8^2}{2(9.8)} = 0.4$ m.'}),
        b("So the mass rises to nought point four above the natural length point, then falls back, and the string catches it again. The motion is part simple harmonic, part free fall.",
          [{text: 'Part SHM (taut), part free motion (slack)', tone: 'good'}, {draw: {seg: [[-0.45, 3], [-0.45, 3.8]], id: 'hh', color: 'yellow', label: '$0.4$ m', anchor: 'w'}},
           {animate: {id: 'P', to: {point: [0, 3]}, dur: 1.2}, at: 2.4}, {fade: 'slack', at: 2.4}, {draw: {seg: [[0, 5], [0, 3]], id: 'str2', color: 'white'}, at: 2.4}]),
        b("If it had been pulled down only nought point oh eight, less than e, the string would never go slack. It would be simple harmonic motion all the way.",
          [{text: 'Amplitude $\\le e$: taut throughout, pure SHM', tone: 'muted'}, {fade: 'hh'}, {fade: 'str2'}, {draw: {seg: [[0, 5], [0, 2.64]], id: 'str3', color: 'white'}, at: 0.2},
           {animate: {id: 'P', to: {point: [0, 2.64]}, dur: 1}, at: 0.2}, {draw: {seg: [[0.45, 2.64], [0.45, 2.96]], color: 'green', label: R`$\pm 0.08$`, labelAt: 0, anchor: 'se'}, at: 1.3},
           {animate: {id: 'P', to: {point: [0, 2.96]}, dur: 1.2}, at: 2.4}, {animate: {id: 'str3', to: {seg: [[0, 5], [0, 2.96]]}, dur: 1.2}, at: 2.4},
           {animate: {id: 'P', to: {point: [0, 2.64]}, dur: 1.2}, at: 3.6}, {animate: {id: 'str3', to: {seg: [[0, 5], [0, 2.64]]}, dur: 1.2}, at: 3.6}]),
        b("Your turn. With the same string and mass, the particle is pulled down nought point two metres below equilibrium and let go. Find its speed when the string goes slack, and how much further it rises.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{seg: [[-1, 5], [1, 5]], color: 'muted'}, {seg: [[0, 5], [0, 2.4]], id: 'tstr', color: 'white'}, {point: [0, 2.4], id: 'TP', color: 'yellow'},
            {seg: [[-1.8, 3], [1.8, 3]], color: 'muted', dashed: true, label: 'natural length', labelAt: 0.85}, {seg: [[-1.8, 2.8], [1.8, 2.8]], color: 'green', dashed: true, label: 'equilibrium', labelAt: 0.15},
            {seg: [[0.45, 2.8], [0.45, 2.4]], id: 'td', color: 'yellow', label: '$0.2$', anchor: 'e'}]},
           {try: 'Pause the video and try: same string and mass, pulled 0.2 m below equilibrium. Find the speed when it goes slack, and the further rise.', seconds: 30}]),
        b("V squared is ninety-eight times nought point oh four minus nought point oh one: two point nine four. So v is about one point seven one metres per second. It rises a further two point nine four over nineteen point six: nought point one five metres.",
          [{answer: R`v^2 = 98(0.04 - 0.01) = 2.94,\ v \approx 1.71;\ h = \frac{2.94}{19.6} = 0.15\ \text{m}`}, {fade: 'td'},
           {animate: {id: 'TP', to: {point: [0, 3]}, dur: 1.5}}, {animate: {id: 'tstr', to: {seg: [[0, 5], [0, 3]]}, dur: 1.5}, at: 0},
           {fade: 'tstr', at: 1.6}, {draw: {param: ['0.4*sin(3.1416*t)', '5-1.7*t'], t: [0, 1], color: 'white', dashed: true}, at: 1.6}, {animate: {id: 'TP', to: {point: [0, 3.3]}, dur: 1.2}, at: 1.6},
           {draw: {seg: [[-0.45, 3], [-0.45, 3.3]], color: 'yellow', label: '$0.15$', anchor: 'w'}, at: 2.9}], {pause: 1.4}),
        b("The mistake to avoid: carrying on with simple harmonic motion after the string is slack. That would bring the mass to rest at nought point three above equilibrium, but the string can't pull it back, so that's wrong.",
          [{text: 'SHM all the way up to $x = -0.3$', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[-1, 5], [1, 5]], color: 'muted'}, {param: ['0.45*sin(3.1416*t)', '5-1.2*t'], t: [0, 1], color: 'white', dashed: true},
            {seg: [[-1.8, 3], [1.8, 3]], color: 'muted', dashed: true, label: 'natural length', labelAt: 0.85}, {seg: [[-1.8, 2.8], [1.8, 2.8]], color: 'green', dashed: true, label: 'equilibrium', labelAt: 0.15},
            {point: [0, 3.8], color: 'yellow', label: 'true top', anchor: 'e'}, {point: [0, 3.4], color: 'pink', label: 'SHM: $0.3$ above', anchor: 'w'}]}]),
        b("So: an elastic string gives SHM only while it's taut; check whether the amplitude is more than the equilibrium extension.",
          [{text: 'Taut: SHM. Slack (above the natural length): free motion under gravity', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 7: energy */
    { part: 'Energy in oscillations', k: [7], layout: 'split',
      figure: { view: [-0.6, 6.7, -0.5, 4.6], axes: false, equal: false },
      beats: [
        b("Is there a way to find those speeds without solving any differential equations? Yes: energy.",
          [{title: 'Energy in oscillations'}, {draw: [{seg: [[0.2, 4.4], [1, 4.4]], color: 'muted'}, {param: ['0.6+s*0.22*sin(3.1416*t)', '4.4-t*L'], t: [0, 1], params: {s: 0, L: 3.5}, id: 'bs', color: 'white'},
            {point: [0.6, 0.9], id: 'bm', color: 'yellow'}, {seg: [[0.1, 1.9], [1.1, 1.9]], color: 'muted', dashed: true, label: 'natural length', labelAt: 1, anchor: 'e'}]}]),
        b("When the only forces doing work are the weight and the elastic tension, no energy is lost. Kinetic energy, gravitational potential energy and elastic potential energy together stay constant.",
          [{math: R`\tfrac12mv^2 + mgh + \frac{\lambda x^2}{2l} = \text{constant}`, id: 'E'}, {box: 'E'},
           {draw: {bars: {values: [0, 0, 3.92], x0: 4.3, width: 0.5, labels: ['KE', 'GPE', 'EPE'], showValues: false}, id: 'en', color: 'green'}}], {pause: 1.5, t: '$\\tfrac12mv^2 + mgh + \\dfrac{\\lambda x^2}{2l}$ is constant, with $x$ the extension.'}),
        b("Watch the energy move between its three forms, for the bungee mass from the last part. At the bottom it's all elastic. At the natural length, it's half kinetic, half potential. At the top, all gravitational potential.",
          [{animate: {id: 'en', to: {bars: {values: [1.96, 1.96, 0]}}, dur: 2.2}, at: 2.5}, {animate: {id: 'bm', to: {point: [0.6, 1.9]}, dur: 2.2}, at: 2.5}, {animate: {id: 'bs', to: {params: {s: 0, L: 2.5}}, dur: 2.2}, at: 2.5},
           {animate: {id: 'en', to: {bars: {values: [0, 3.92, 0]}}, dur: 2.2}, at: 5}, {animate: {id: 'bm', to: {point: [0.6, 2.9]}, dur: 2.2}, at: 5}, {animate: {id: 'bs', to: {params: {s: 1, L: 1.5}}, dur: 2.2}, at: 5}]),
        b("Let's check the speed at the natural length. Take the lowest point as the zero for potential energy. There the extension is nought point four, so the elastic energy is forty-nine times nought point one six over two: three point nine two joules.",
          [{math: R`\text{EPE} = \frac{49(0.4)^2}{2(1)} = 3.92\ \text{J}`, id: 's1'}, {animate: {id: 'en', to: {bars: {values: [0, 0, 3.92]}}, dur: 1}}, {animate: {id: 'bm', to: {point: [0.6, 0.9]}, dur: 1}}, {animate: {id: 'bs', to: {params: {s: 0, L: 3.5}}, dur: 1}},
           {draw: {seg: [[0.1, 1.9], [0.1, 0.9]], id: 'xe', color: 'yellow', label: '$0.4$', anchor: 'w'}, at: 1.1}], {t: 'At the lowest point, extension $0.4$ m: $\\text{EPE} = \\dfrac{49(0.4)^2}{2} = 3.92$ J.'}),
        b("At the natural length, it has risen nought point four, gaining nought point five times nine point eight times nought point four: one point nine six joules. The elastic energy is gone.",
          [{math: R`\text{GPE} = 0.5(9.8)(0.4) = 1.96\ \text{J}`, id: 's2'}, {animate: {id: 'bm', to: {point: [0.6, 1.9]}, dur: 1.5}}, {animate: {id: 'bs', to: {params: {s: 0, L: 2.5}}, dur: 1.5}}, {animate: {id: 'en', to: {bars: {values: [0, 1.96, 0]}}, dur: 1.5}}], {t: 'At the natural length: $\\text{GPE} = 0.5(9.8)(0.4) = 1.96$ J, and no EPE.'}),
        b("So the kinetic energy is three point nine two minus one point nine six: one point nine six joules. A half times nought point five times v squared is one point nine six, so v squared is seven point eight four, and v is two point eight. The same as before.",
          [{math: R`\tfrac12(0.5)v^2 = 1.96 \Rightarrow v = 2.8\ \text{m s}^{-1}`, id: 's3'}, {box: 's3'}, {animate: {id: 'en', to: {bars: {values: [1.96, 1.96, 0]}}, dur: 1.2}}], {pause: 1.5, t: '$\\tfrac12(0.5)v^2 = 3.92 - 1.96 = 1.96$, so $v = 2.8$ m s$^{-1}$.'}),
        b("And the greatest height? At the top, all three point nine two joules is gravitational. So nought point five times nine point eight times h is three point nine two, and h is nought point eight metres above the lowest point. That's the nought point four plus nought point four we found before.",
          [{math: R`0.5(9.8)h = 3.92 \Rightarrow h = 0.8\ \text{m}`, id: 's4'}, {fade: 'xe'}, {animate: {id: 'bm', to: {point: [0.6, 2.9]}, dur: 1.5}}, {animate: {id: 'bs', to: {params: {s: 1, L: 1.5}}, dur: 1.5}}, {animate: {id: 'en', to: {bars: {values: [0, 3.92, 0]}}, dur: 1.5}},
           {draw: {seg: [[0.1, 0.9], [0.1, 2.9]], id: 'hh', color: 'green', label: '$0.8$', anchor: 'w'}, at: 1.6}], {pause: 1.3, t: '$0.5(9.8)h = 3.92$, so $h = 0.8$ m above the lowest point.'}),
        b("Energy is often quicker, and it doesn't care whether the motion is simple harmonic. But it gives speeds and positions, not times. For times, you still need the SHM equations.",
          [{text: 'Energy: speeds and positions. SHM equations: times.', tone: 'good'}, {fade: 'hh'}, {animate: {id: 'bm', to: {point: [0.6, 0.9]}, dur: 2.5}, at: 0.5}, {animate: {id: 'bs', to: {params: {s: 0, L: 3.5}}, dur: 2.5}, at: 0.5}, {animate: {id: 'en', to: {bars: {values: [0, 0, 3.92]}}, dur: 2.5}, at: 0.5}]),
        b("Your turn. With the same string and mass, the particle is pulled down nought point two below equilibrium, so the extension is nought point three, and let go. Use energy to find its speed as it passes the equilibrium position.",
          [{clear: 'board'}, {animate: {id: 'bm', to: {point: [0.6, 1.15]}, dur: 1}}, {animate: {id: 'bs', to: {params: {s: 0, L: 3.25}}, dur: 1}}, {animate: {id: 'en', to: {bars: {values: [0, 0, 2.205]}}, dur: 1}},
           {draw: {seg: [[0.1, 1.65], [1.1, 1.65]], id: 'eq', color: 'green', dashed: true, label: 'equilibrium', labelAt: 1, anchor: 'se'}},
           {try: 'Pause the video and try: same string and mass, extension 0.3 m, released. Use energy to find the speed at equilibrium (extension 0.1 m).', seconds: 35}]),
        b("The elastic energy falls from forty-nine times nought point oh nine over two to forty-nine times nought point oh one over two: a drop of one point nine six joules. It rises nought point two, gaining nought point nine eight. So the kinetic energy is nought point nine eight, v squared is three point nine two, and v is about one point nine eight metres per second.",
          [{answer: R`1.96 - 0.98 = \tfrac12(0.5)v^2,\ v \approx 1.98\ \text{m s}^{-1}`}, {animate: {id: 'bm', to: {point: [0.6, 1.65]}, dur: 1.5}}, {animate: {id: 'bs', to: {params: {s: 0, L: 2.75}}, dur: 1.5}}, {animate: {id: 'en', to: {bars: {values: [0.98, 0.98, 0.245]}}, dur: 1.5}}], {pause: 1.4}),
        b("The mistake to avoid: using the stretched length in the elastic energy instead of the extension. Forty-nine times one point four squared over two is far too big. It's the extension, x.",
          [{math: R`\text{EPE} = \frac{49(1.4)^2}{2}`, id: 'bad'}, {strike: 'bad'}]),
        b("So: kinetic, gravitational and elastic energy together stay constant, which gives the speed anywhere.",
          [{text: 'KE $+$ GPE $+$ EPE constant: speeds anywhere, taut or slack', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
