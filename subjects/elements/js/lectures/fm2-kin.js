/* Elements lecture: Kinematics (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-kin",
 "viz": [
  "plot",
  {
   "f": [
    "sqrt(4+2*x^2)"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    0,
    7
   ],
   "sx": 1,
   "sy": 1,
   "xl": "x",
   "yl": "v",
   "pts": [
    [
     3,
     4.69,
     "v = √22"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to handle motion where the acceleration depends on time, on position, or even on the speed itself. And by the end, you'll be able to choose the right form of acceleration, set up the differential equation, and solve it. Think about a skydiver. The faster she falls, the bigger the air resistance, so her acceleration depends on her speed. Eventually the two forces balance, and she stops speeding up. That's terminal velocity, and it's exactly this kind of problem.",
 "ideas": [
  "Let's start with the easy one. If the acceleration is a function of time, then a equals d v by d t equals f of t. Just integrate with respect to t to get v. Then integrate again to get x.",
  "What if the acceleration depends on position, x? Then d v by d t is no use, because there's no t in sight. Here's the clever trick: a equals v d v by d x. And that's the same as the derivative, with respect to x, of a half v squared. So integrate with respect to x, and you get a half v squared directly.",
  "And if the acceleration depends on the velocity itself? You've got a choice. If the question asks about time, use d v by d t equals f of v. If it asks about distance, use v d v by d x equals f of v. Either way, separate the variables, getting the v's on one side, and integrate.",
  "Sometimes you're given the velocity instead, as a function of x or of t. If v depends on t, then d x by d t equals f of t, so just integrate. If v depends on x, then d x by d t equals f of x, so separate the variables: one over f of x, d x, equals d t. And you can still find the acceleration from v d v by d x.",
  "And every integral brings a constant. Use the initial conditions to find it, like starting from rest at the origin, or moving at twenty metres per second when t is zero. Here's the trap: choose the form of a that matches the variables in the question, or you'll end up with an integral you can't do. So before you start, ask yourself which two variables the question links."
 ],
 "examples": [
  {
   "q": "A particle has acceleration $a = 2x$ m s$^{-2}$, and $v = 2$ m s$^{-1}$ when $x = 0$. Find $v$ when $x = 3$.",
   "steps": [
    "v\\dfrac{dv}{dx} = 2x \\Rightarrow \\tfrac12v^2 = x^2 + c",
    "x = 0,\\ v = 2 \\Rightarrow c = 2",
    "v^2 = 2x^2 + 4 \\Rightarrow v(3) = \\sqrt{22} = 4.69"
   ],
   "a": "4.69\\text{ m s}^{-1}",
   "say": [
    "The acceleration depends on x, so use v d v by d x equals two x. Integrate: a half v squared equals x squared plus c.",
    "When x is zero, v is two, so a half times four is c, and c is two.",
    "So v squared equals two x squared plus four. At x equals three, that's twenty-two, and v is the square root, about four point six nine metres per second."
   ]
  },
  {
   "q": "A particle moving at $20$ m s$^{-1}$ has acceleration $a = -0.1v^2$. Find the time it takes to slow to $10$ m s$^{-1}$.",
   "steps": [
    "\\dfrac{dv}{dt} = -0.1v^2 \\Rightarrow \\int v^{-2}\\,dv = \\int -0.1\\,dt",
    "\\dfrac1v = 0.1t + 0.05",
    "v = 10: \\ 0.1 = 0.1t + 0.05 \\Rightarrow t = 0.5 \\text{ s}"
   ],
   "a": "0.5\\text{ s}",
   "say": [
    "The question asks for a time, so use d v by d t equals minus nought point one v squared, and separate: v to the minus two d v equals minus nought point one d t.",
    "Integrate and use v equals twenty at t equals zero: one over v equals nought point one t plus nought point nought five.",
    "At v equals ten: nought point one equals nought point one t plus nought point nought five, so t is nought point five seconds."
   ]
  },
  {
   "q": "A particle starts from rest at the origin with acceleration $a = 6t^2$. Find its displacement when $t = 2$.",
   "steps": [
    "v = 2t^3 \\text{, since } v = 0 \\text{ at } t = 0",
    "s = \\tfrac12t^4",
    "s(2) = 8 \\text{ m}"
   ],
   "a": "8\\text{ m}",
   "say": [
    "Integrate the acceleration: v equals two t cubed, with no constant because it starts from rest.",
    "Integrate again: x equals a half t to the power four, with no constant because it starts at the origin.",
    "At t equals two, that's a half times sixteen, eight metres."
   ]
  },
  {
   "q": "A particle moves along a line with $v = 2\\sqrt x$ m s$^{-1}$, and $x = 1$ when $t = 0$. Find $x$ in terms of $t$, and show that the acceleration is constant.",
   "steps": [
    "\\dfrac{dx}{dt} = 2x^{\\frac12} \\Rightarrow \\int x^{-\\frac12}\\,dx = \\int 2\\,dt",
    "2\\sqrt x = 2t + c;\\quad t = 0,\\ x = 1 \\Rightarrow c = 2",
    "\\sqrt x = t + 1 \\Rightarrow x = (t + 1)^2",
    "a = v\\dfrac{dv}{dx} = 2\\sqrt x \\cdot \\dfrac{1}{\\sqrt x} = 2 \\text{ m s}^{-2}"
   ],
   "a": "x = (t + 1)^2,\\ a = 2",
   "say": [
    "v is d x by d t, so d x by d t equals two root x. Separate the variables: x to the minus a half d x equals two d t.",
    "Integrate: two root x equals two t plus c. At the start, x is one, so c is two.",
    "Divide by two and square: x equals, t plus one, all squared.",
    "For the acceleration, use v d v by d x: two root x times one over root x, which is just two. So it's constant."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  EL.lec.specs['fm2-kin'].video = { asks: 2, scenes: [

    /* Part 1: acceleration as a function of time */
    { part: 'Acceleration as a function of time', k: [0, 4], layout: 'split',
      figure: { view: [-0.2, 2.4, -2, 4.2], axes: true, grid: true, axisLabels: ['t', 'v'] },
      beats: [
        b("So today, we're going to look at motion where the acceleration isn't constant: it changes with time, with position, or with speed. And by the end, you'll be able to pick the right form of the acceleration, separate the variables, and find velocity and displacement from it.",
          [{title: 'Acceleration as a function of time'}, {draw: {fn: '4*(1-exp(-1.2*x))', domain: [0, 2.3], id: 'cv', color: 'blue', label: '$a$ changes', labelAt: 1.6, anchor: 'se'}}]),
        b("Suvat only works when the acceleration is constant. A car pulling away, a rocket burning fuel, a ball falling through treacle: none of those have constant acceleration. So what do we do?",
          [{text: 'Suvat needs constant acceleration', tone: 'muted'}, {draw: {fn: '1.6*x', domain: [0, 2.3], id: 'cl', color: 'muted', dashed: true, label: 'constant $a$', labelAt: 2.3, anchor: 'nw'}}]),
        b("We go back to what acceleration means. It's the rate of change of velocity, and velocity is the rate of change of displacement.",
          [{math: R`a = \frac{dv}{dt},\qquad v = \frac{dx}{dt}`, id: 'def'}, {box: 'def'}, {fade: 'cl'}, {draw: {seg: [[0.6, 2.217], [1.4, 3.373]], id: 'tg', color: 'pink', label: R`slope $\frac{dv}{dt} = a$`, labelAt: 0, anchor: 'nw'}}], {pause: 1.3, t: '$a = \\dfrac{dv}{dt}$ and $v = \\dfrac{dx}{dt}$.'}),
        b("So if a is given as a function of t, we just integrate with respect to t to get v. And integrate again to get x. Each integration brings a constant, and the starting conditions pin it down.",
          [{math: R`v = \int a\,dt,\qquad x = \int v\,dt`, id: 'int'}, {fade: 'tg'}, {draw: {shade: {fn: '4*(1-exp(-1.2*x))', to2: '0', from: 0, to: 1.5}, id: 'ar', color: 'green', label: R`area $= x$`}}], {t: '$v = \\int a\\,dt$ and $x = \\int v\\,dt$, with a constant each time.'}),
        b("Here's one. A particle starts from rest at the origin, with acceleration six t minus four. Find v and x in terms of t.",
          [{clear: 'board'}, {text: 'From rest at $O$, $a = 6t - 4$. Find $v$ and $x$.', id: 'q'}, {clear: 'figure'}, {draw: {point: [0, 0], color: 'yellow', label: 'rest at $O$', anchor: 'ne'}}], {t: 'A particle starts from rest at $O$ with $a = 6t - 4$. Find $v$ and $x$ in terms of $t$.'}),
        b("Integrate: v is three t squared minus four t, plus c. At t equals nought, v is nought, so c is nought.",
          [{math: R`v = 3t^2 - 4t + c,\quad v(0) = 0 \Rightarrow c = 0`, id: 's1'}, {draw: {fn: '3*x^2-4*x', domain: [0, 2.2], id: 'v', color: 'blue', label: R`$v$`}}], {t: '$v = 3t^2 - 4t + c$; $v = 0$ at $t = 0$, so $c = 0$.'}),
        b("Integrate again: x is t cubed minus two t squared, plus another constant. It starts at the origin, so that's nought too.",
          [{math: R`x = t^3 - 2t^2`, id: 's2'}, {box: 's2'}], {pause: 1.3, t: '$x = t^3 - 2t^2$ (starting at $O$).'}),
        b("Look at the graph of v. It's negative at first: the particle moves backwards. It stops when three t squared minus four t is zero, at t equals four thirds, then comes forward.",
          [{draw: [{shade: {fn: '3*x^2-4*x', to2: '0', from: 0, to: 4 / 3}, color: 'pink'}, {point: [4 / 3, 0], color: 'yellow', label: R`$\tfrac43$`}]}], {t: '$v = 0$ when $t = \\tfrac43$.'}),
        b("At four thirds, x is sixty-four over twenty-seven minus thirty-two over nine: minus thirty-two over twenty-seven. So it has gone back about one point one nine metres.",
          [{math: R`x\left(\tfrac43\right) = \tfrac{64}{27} - \tfrac{32}{9} = -\tfrac{32}{27}`, id: 's3'}], {t: '$x\\left(\\tfrac43\\right) = \\tfrac{64}{27} - \\tfrac{32}{9} = -\\tfrac{32}{27} \\approx -1.19$ m.'}),
        b("And at t equals two, x is eight minus eight, nought. It's back where it started. So the displacement is zero, but the distance travelled is twice thirty-two over twenty-seven: about two point three seven metres.",
          [{draw: {shade: {fn: '3*x^2-4*x', to2: '0', from: 4 / 3, to: 2}, color: 'green'}}, {math: R`\text{distance} = 2 \times \tfrac{32}{27} \approx 2.37\ \text{m}`, id: 's4'}, {box: 's4'},
           {draw: [{label: [0.67, -1.5], text: R`$-\tfrac{32}{27}$`, color: 'pink', anchor: 's'}, {label: [2.05, 2], text: R`$+\tfrac{32}{27}$`, color: 'green', anchor: 'e'}]}], {pause: 1.5, t: 'At $t = 2$, $x = 0$. Distance travelled $= 2 \\times \\tfrac{32}{27} \\approx 2.37$ m.'}),
        b("Your turn. A particle starts from rest at O with acceleration twelve minus six t. Find its greatest velocity, and how far it is from O at that moment.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: {point: [0, 0], color: 'yellow', label: 'rest at $O$', anchor: 'ne'}}, {try: 'Pause the video and try: from rest at O, a = 12 − 6t. Find the greatest velocity and the displacement then.', seconds: 30}]),
        b("V is twelve t minus three t squared. It's greatest when a is zero, at t equals two: v is twelve metres per second. And x is six t squared minus t cubed: twenty-four minus eight, sixteen metres.",
          [{answer: R`v_{\max} = v(2) = 12\ \text{m s}^{-1},\ x(2) = 24 - 8 = 16\ \text{m}`}], {pause: 1.4}),
        b("The mistake to avoid: using the displacement for the distance when the particle turns round. Here x at two seconds is nought, but it certainly moved. Find when v is zero first.",
          [{math: R`\text{distance in 2 s} = x(2) = 0`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{fn: '3*x^2-4*x', domain: [0, 2.2], color: 'blue', label: R`$v$`}, {shade: {fn: '3*x^2-4*x', to2: '0', from: 0, to: 4 / 3}, color: 'pink'}, {shade: {fn: '3*x^2-4*x', to2: '0', from: 4 / 3, to: 2}, color: 'green'}, {label: [0.67, -1.5], text: R`$-\tfrac{32}{27}$`, color: 'pink', anchor: 's'}, {label: [2.05, 2], text: R`$+\tfrac{32}{27}$`, color: 'green', anchor: 'e'}]}]),
        b("So: if a depends on t, integrate with respect to t, and use the starting values for the constants.",
          [{text: '$a = f(t)$: integrate with respect to $t$; constants from the start', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: acceleration as a function of displacement */
    { part: 'Acceleration as a function of displacement', k: [1, 4], layout: 'split',
      figure: { view: [-0.3, 4.4, -0.4, 3.4], axes: true, grid: true, axisLabels: ['x', 'v'] },
      beats: [
        b("A particle on a spring is pulled harder the further it's stretched. Its acceleration depends on where it is, not on the time. Now we can't integrate with respect to t, because we don't know x as a function of t yet. So what can we do?",
          [{title: 'Acceleration as a function of displacement'}, {draw: [{point: [1, 0], color: 'yellow'}, {point: [2, 0], color: 'yellow'}, {point: [3, 0], color: 'yellow'},
            {vector: [[1, 0.35], [0.7, 0.35]], color: 'pink'}, {vector: [[2, 0.35], [1.4, 0.35]], color: 'pink'}, {vector: [[3, 0.35], [2.1, 0.35]], color: 'pink', label: '$a$', anchor: 'n'}]}]),
        b("Here's the trick: the chain rule. The rate of change of v with time is the rate of change of v with x, times the rate of change of x with time. And dx by dt is just v.",
          [{math: R`a = \frac{dv}{dt} = \frac{dv}{dx}\cdot\frac{dx}{dt} = v\frac{dv}{dx}`, id: 'cr'}, {box: 'cr'}], {pause: 1.5, t: '$a = \\dfrac{dv}{dt} = \\dfrac{dv}{dx}\\cdot\\dfrac{dx}{dt} = v\\dfrac{dv}{dx}$.'}),
        b("There's another way to write it. The derivative of a half v squared with respect to x is v dv by dx, again by the chain rule. So a is the rate at which a half v squared changes with distance.",
          [{math: R`a = \frac{d}{dx}\left(\tfrac12v^2\right)`, id: 'cr2'}], {t: '$a = \\dfrac{d}{dx}\\left(\\tfrac12v^2\\right)$.'}),
        b("So with a as a function of x, write v dv by dx equals f of x, separate, and integrate. A half v squared equals the integral of f of x.",
          [{math: R`\tfrac12v^2 = \int f(x)\,dx`, id: 'sep'}], {t: '$v\\dfrac{dv}{dx} = f(x)$, so $\\tfrac12v^2 = \\int f(x)\\,dx$.'}),
        b("Here's one. A particle starts from rest at O. Its acceleration is four minus two x. Find v squared in terms of x, and the greatest speed.",
          [{clear: 'board'}, {text: 'From rest at $O$, $a = 4 - 2x$. Find $v^2$ and the greatest speed.', id: 'q'}, {clear: 'figure'}, {draw: {point: [0, 0], color: 'yellow', label: 'rest at $O$', anchor: 'ne'}}], {t: 'A particle starts from rest at $O$ with $a = 4 - 2x$. Find $v^2$ in terms of $x$, and the greatest speed.'}),
        b("V dv by dx equals four minus two x. Integrate both sides with respect to x: a half v squared equals four x minus x squared, plus c.",
          [{math: R`\tfrac12v^2 = 4x - x^2 + c`, id: 's1'}], {t: '$\\tfrac12v^2 = 4x - x^2 + c$.'}),
        b("At x equals nought, v is nought, so c is nought. Double it: v squared equals eight x minus two x squared.",
          [{math: R`v^2 = 8x - 2x^2`, id: 's2'}, {box: 's2'}, {draw: {fn: 'sqrt(8*x-2*x^2)', domain: [0, 4], color: 'blue', label: R`$v$`}}], {pause: 1.4, t: '$v = 0$ at $x = 0$, so $v^2 = 8x - 2x^2$.'}),
        b("The greatest speed is where the acceleration is zero: four minus two x is zero, so x is two. Then v squared is sixteen minus eight, which is eight. So the greatest speed is root eight, about two point eight three.",
          [{math: R`a = 0 \text{ at } x = 2:\ v^2 = 8,\ v = 2\sqrt2 \approx 2.83`, id: 's3'}, {draw: {point: [2, 2.828], color: 'yellow', label: R`$2\sqrt2$`}}], {pause: 1.4, t: '$a = 0$ at $x = 2$: $v^2 = 8$, so $v = 2\\sqrt2 \\approx 2.83$ m s$^{-1}$.'}),
        b("And the graph shows more. V is zero again at x equals four. So the particle runs out to four, stops, and comes back. It's oscillating between nought and four.",
          [{draw: {point: [4, 0], color: 'pink', label: '$4$'}}], {pause: 1}),
        b("Your turn. A particle moves along the x axis with acceleration three x squared. When x is nought, v is two. Find v when x is two.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: [{point: [0, 2], color: 'yellow', label: '$v = 2$', anchor: 'se'}, {seg: [[2, 0], [2, 3.3]], color: 'muted', dashed: true, label: '$x = 2$', labelAt: 1, anchor: 'ne'}]},
           {try: 'Pause the video and try: a = 3x², and v = 2 when x = 0. Find v when x = 2.', seconds: 30}]),
        b("A half v squared is x cubed plus c. At x equals nought, a half of four is two, so c is two. Then v squared is two x cubed plus four. At x equals two, that's twenty, so v is root twenty, about four point four seven.",
          [{answer: R`v^2 = 2x^3 + 4,\ v(2) = \sqrt{20} \approx 4.47\ \text{m s}^{-1}`}, {draw: {fn: 'sqrt(2*x^3+4)', domain: [0, 1.55], color: 'blue'}}, {draw: {label: [3.2, 1.2], text: R`$v = \sqrt{2x^3 + 4}$`, color: 'blue', anchor: 'c'}}], {pause: 1.4}),
        b("The mistake to avoid: integrating four minus two x with respect to t, as if x were a constant. That gives four t minus two x t, which means nothing. A function of x needs v dv by dx.",
          [{math: R`v = \int (4 - 2x)\,dt = 4t - 2xt`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: {fn: 'sqrt(8*x-2*x^2)', domain: [0, 4], color: 'blue'}}, {draw: {label: [2, 1.2], text: R`$v^2 = 8x - 2x^2$`, color: 'blue', anchor: 'c'}}]),
        b("So: if a depends on x, write a as v dv by dx, and integrate to get a half v squared.",
          [{text: '$a = f(x)$: $v\\dfrac{dv}{dx} = f(x)$, so $\\tfrac12v^2 = \\int f(x)\\,dx$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 3: acceleration as a function of velocity, against time */
    { part: 'Acceleration as a function of velocity', k: [2, 4], layout: 'split',
      figure: { view: [-0.3, 8.2, -0.6, 11], axes: true, grid: true, axisLabels: ['t', 'v'] },
      beats: [
        b("A boat cuts its engine and glides to a stop. The water's drag is bigger when it's going faster. So its deceleration depends on its velocity. How long does it take to slow down?",
          [{title: 'Acceleration as a function of velocity'}, {draw: {point: [0, 10], color: 'blue', label: 'engine cut', anchor: 'e'}}]),
        b("When a is a function of v, we have two choices. To link v with t, use dv by dt. To link v with x, use v dv by dx. This part is about time.",
          [{math: R`\frac{dv}{dt} = f(v)\quad\text{or}\quad v\frac{dv}{dx} = f(v)`, id: 'two'}], {t: 'Either $\\dfrac{dv}{dt} = f(v)$ or $v\\dfrac{dv}{dx} = f(v)$.'}),
        b("With dv by dt equals f of v, separate the variables: one over f of v, dv, equals dt. Then integrate both sides.",
          [{math: R`\int \frac{dv}{f(v)} = \int dt`, id: 'sep'}, {box: 'sep'}], {pause: 1.4, t: '$\\displaystyle\\int \\frac{dv}{f(v)} = \\int dt$.'}),
        b("Here's the boat. Its acceleration is minus nought point five v, and it starts at ten metres per second. Find v in terms of t, and the time to halve its speed.",
          [{clear: 'board'}, {text: '$a = -0.5v$, $v = 10$ when $t = 0$. Find $v$, and the time to halve the speed.', id: 'q'}, {draw: {seg: [[0, 5], [8, 5]], color: 'muted', dashed: true, label: 'half speed', labelAt: 1, anchor: 'nw'}}], {t: '$a = -0.5v$, with $v = 10$ when $t = 0$. Find $v$ in terms of $t$, and the time to halve the speed.'}),
        b("Separate: one over v, dv, equals minus nought point five dt. Integrate: ln v equals minus nought point five t plus c.",
          [{math: R`\int \frac{1}{v}\,dv = \int -0.5\,dt \;\Rightarrow\; \ln v = -0.5t + c`, id: 's1'}], {t: '$\\int \\frac1v\\,dv = \\int -0.5\\,dt$, so $\\ln v = -0.5t + c$.'}),
        b("At t equals nought, v is ten, so c is ln ten. Then ln of v over ten is minus nought point five t, and v is ten e to the minus nought point five t.",
          [{math: R`v = 10e^{-0.5t}`, id: 's2'}, {box: 's2'}, {draw: {fn: '10*exp(-0.5*x)', domain: [0, 8], color: 'blue', label: R`$v = 10e^{-0.5t}$`}}], {pause: 1.4, t: '$c = \\ln 10$, so $v = 10e^{-0.5t}$.'}),
        b("The speed halves when e to the minus nought point five t is a half. So nought point five t is ln two, and t is two ln two, about one point three nine seconds.",
          [{math: R`e^{-0.5t} = \tfrac12 \Rightarrow t = 2\ln 2 \approx 1.39\ \text{s}`, id: 's3'}, {draw: {point: [1.386, 5], color: 'yellow', label: '$5$'}}], {pause: 1.3, t: '$e^{-0.5t} = \\tfrac12$, so $t = 2\\ln 2 \\approx 1.39$ s.'}),
        b("Notice something about the graph. The speed halves every one point three nine seconds, so it never quite reaches zero. In this model, the boat never stops completely.",
          [{draw: [{point: [2.773, 2.5], color: 'yellow', label: '$2.5$'}, {point: [4.159, 1.25], color: 'yellow'}]}, {text: 'Halves every $2\\ln 2$ s: never quite zero', tone: 'muted'}]),
        b("How far does it go in that first one point three nine seconds? Now v is a function of t, so integrate: x is twenty, times one minus e to the minus nought point five t. When that exponential is a half, x is ten metres.",
          [{math: R`x = \int_0^t 10e^{-0.5s}\,ds = 20\left(1 - e^{-0.5t}\right) = 10\ \text{m}`, id: 's4'}, {draw: {shade: {fn: '10*exp(-0.5*x)', to2: '0', from: 0, to: 1.386}, color: 'green', label: '$10$ m'}}], {pause: 1.2, t: '$x = 20(1 - e^{-0.5t})$; when $e^{-0.5t} = \\tfrac12$, $x = 10$ m.'}),
        b("Your turn. A particle moves with acceleration minus v squared, and v is four when t is nought. Find v in terms of t, and the time when v is one.",
          [{clear: 'all'}, {try: 'Pause the video and try: a = −v², v = 4 when t = 0. Find v in terms of t, and when v = 1.', seconds: 30}]),
        b("Separate: one over v squared, dv, equals minus dt. Integrate: minus one over v equals minus t plus c, and c is minus a quarter. So one over v is t plus a quarter, and v is four over one plus four t. V is one when t is three quarters of a second.",
          [{answer: R`\frac1v = t + \frac14,\ v = \frac{4}{1 + 4t},\ v = 1 \text{ at } t = 0.75\ \text{s}`}, {draw: [{fn: '4/(1+4*x)', domain: [0, 8], color: 'blue', label: R`$v = \frac{4}{1 + 4t}$`, labelAt: 3, anchor: 'ne'}, {point: [0.75, 1], color: 'yellow', label: '$t = 0.75$', anchor: 'ne'}]}], {pause: 1.4}),
        b("The mistake to avoid: integrating minus nought point five v with respect to t as if v were a constant, to get minus nought point five v t. V changes with t. You have to separate the variables first.",
          [{math: R`v = \int -0.5v\,dt = -0.5vt`, id: 'bad'}, {strike: 'bad'}, {draw: {fn: '10*exp(-0.5*x)', domain: [0, 8], color: 'blue', label: R`$v = 10e^{-0.5t}$`, labelAt: 2, anchor: 'ne'}}]),
        b("So: if a depends on v and you want time, separate dv by dt equals f of v.",
          [{text: '$a = f(v)$, with $t$: $\\displaystyle\\int \\frac{dv}{f(v)} = \\int dt$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: acceleration as a function of velocity, against distance */
    { part: 'Velocity against distance', k: [2, 4], layout: 'split',
      figure: { view: [-0.03, 0.42, -0.1, 1.25], axes: true, grid: false, axisLabels: ['x', 'v'] },
      beats: [
        b("A puck slides across rough ice, with friction and air resistance slowing it. We don't want to know when it stops. We want to know where. So how do we get distance from an acceleration that depends on v?",
          [{title: 'Velocity against distance'}, {draw: [{point: [0, 1], id: 'st', color: 'yellow', label: 'start', anchor: 'e'}, {point: [0.3466, 0], id: 'stp', color: 'pink', label: 'stops?', anchor: 'n'}]}]),
        b("Use the other form: v dv by dx equals f of v. Now the variables are v and x. Separate them: v over f of v, dv, equals dx.",
          [{math: R`\int \frac{v}{f(v)}\,dv = \int dx`, id: 'sep'}, {box: 'sep'}], {pause: 1.4, t: '$v\\dfrac{dv}{dx} = f(v)$, so $\\displaystyle\\int \\frac{v}{f(v)}\\,dv = \\int dx$.'}),
        b("Notice the extra v on top. It comes from the v in v dv by dx. Forget it and everything goes wrong.",
          [{text: 'The extra $v$ on top comes from $v\\dfrac{dv}{dx}$', tone: 'muted'}, {highlight: 'sep'}]),
        b("Here's one. A particle has acceleration minus one plus v squared, and starts at one metre per second. Find how far it travels before it stops.",
          [{clear: 'board'}, {text: '$a = -(1 + v^2)$, $v = 1$ at $x = 0$. How far does it go before it stops?', id: 'q'}, {fade: 'st'}, {draw: {point: [0, 1], color: 'yellow', label: '$v = 1$', anchor: 'e'}}], {t: '$a = -(1 + v^2)$, with $v = 1$ at $x = 0$. Find how far it travels before it stops.'}),
        b("Write v dv by dx equals minus one plus v squared. Separate: v over one plus v squared, dv, equals minus dx.",
          [{math: R`\frac{v}{1 + v^2}\,dv = -dx`, id: 's1'}], {t: '$\\dfrac{v}{1 + v^2}\\,dv = -dx$.'}),
        b("The top is half the derivative of the bottom, so the integral is a half ln of one plus v squared. That equals minus x plus c.",
          [{math: R`\tfrac12\ln(1 + v^2) = -x + c`, id: 's2'}], {t: '$\\tfrac12\\ln(1 + v^2) = -x + c$.'}),
        b("At x equals nought, v is one, so c is a half ln two. It stops when v is zero, and ln one is zero. So x equals a half ln two, about nought point three four seven metres.",
          [{math: R`c = \tfrac12\ln 2;\quad v = 0 \Rightarrow x = \tfrac12\ln 2 \approx 0.347\ \text{m}`, id: 's3'}, {box: 's3'}, {fade: 'stp'},
           {draw: [{fn: 'sqrt(2*exp(-2*x)-1)', domain: [0, 0.3465], color: 'blue', label: R`$v$`}, {point: [0.3466, 0], color: 'yellow', label: R`$\tfrac12\ln 2$`, anchor: 'n'}]}], {pause: 1.5, t: '$c = \\tfrac12\\ln 2$; at $v = 0$, $x = \\tfrac12\\ln 2 \\approx 0.347$ m.'}),
        b("And how long does it take to stop? Use the time form: one over one plus v squared, dv, equals minus dt. That gives arctan v equals arctan one minus t. So it stops at t equals a quarter pi, about nought point seven eight five seconds.",
          [{math: R`\arctan v = \tfrac\pi4 - t \Rightarrow t = \tfrac\pi4 \approx 0.785\ \text{s}`, id: 's4'}], {pause: 1.3, t: 'With $\\frac{dv}{dt}$: $\\arctan v = \\frac\\pi4 - t$, so it stops at $t = \\frac\\pi4 \\approx 0.785$ s.'}),
        b("So the same acceleration gives two different equations. Choose by what you're asked for: time, or distance.",
          [{text: 'Asked for time: $\\frac{dv}{dt}$. Asked for distance: $v\\frac{dv}{dx}$.', tone: 'good', id: 'ch'}, {box: 'ch'}], {pause: 1.2}),
        b("Your turn. A ball moves with acceleration minus nought point one v squared, starting at twenty metres per second. How far does it go before its speed is five?",
          [{clear: 'board'}, {clear: 'figure'}, {try: 'Pause the video and try: a = −0.1v², v = 20 at x = 0. Find x when v = 5.', seconds: 30}]),
        b("V dv by dx equals minus nought point one v squared, so one over v, dv, equals minus nought point one dx. That gives ln of v over twenty equals minus nought point one x. At v equals five, x is ten ln four: about thirteen point nine metres.",
          [{answer: R`\ln\frac{v}{20} = -0.1x,\ x = 10\ln 4 \approx 13.9\ \text{m}`}], {pause: 1.4}),
        b("The mistake to avoid: dropping the v from v dv by dx, and separating one over one plus v squared, dv, equals minus dx. That gives an arctan, and the answer a quarter pi, which is the time, not the distance.",
          [{math: R`\int \frac{dv}{1 + v^2} = -\int dx`, id: 'bad'}, {strike: 'bad'}]),
        b("So: if a depends on v and you want distance, separate v dv by dx equals f of v.",
          [{text: '$a = f(v)$, with $x$: $\\displaystyle\\int \\frac{v}{f(v)}\\,dv = \\int dx$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: velocity given in terms of x or t */
    { part: 'Velocity in terms of x or t', k: [3, 4], layout: 'split',
      figure: { view: [-0.2, 5.2, -0.3, 2.8], axes: true, grid: true, axisLabels: ['t', 'x'] },
      beats: [
        b("Sometimes you're given the velocity, not the acceleration. A particle's speed depends on where it is, say. Where will it be after four seconds?",
          [{title: 'Velocity in terms of $x$ or $t$'}, {draw: {seg: [[4, 0], [4, 2.6]], color: 'muted', dashed: true, label: '$t = 4$: where?', labelAt: 1, anchor: 'w'}}]),
        b("If v is a function of t, it's easy: dx by dt equals f of t, so integrate with respect to t.",
          [{math: R`\frac{dx}{dt} = f(t) \Rightarrow x = \int f(t)\,dt`, id: 't'}], {t: '$\\dfrac{dx}{dt} = f(t)$, so $x = \\int f(t)\\,dt$.'}),
        b("If v is a function of x, then dx by dt equals f of x. Separate: one over f of x, dx, equals dt.",
          [{math: R`\frac{dx}{dt} = f(x) \Rightarrow \int \frac{dx}{f(x)} = \int dt`, id: 'x'}, {box: 'x'}], {pause: 1.4, t: '$\\dfrac{dx}{dt} = f(x)$, so $\\displaystyle\\int \\frac{dx}{f(x)} = \\int dt$.'}),
        b("Here's one. A particle starts at O, and its velocity is one over x plus one. Find x in terms of t, and the time to reach x equals two.",
          [{clear: 'board'}, {text: '$v = \\dfrac{1}{x + 1}$, starting at $O$. Find $t$ in terms of $x$; when is $x = 2$?', id: 'q'}, {clear: 'figure'},
           {draw: [{point: [0, 0], color: 'yellow', label: '$O$', anchor: 'ne'}, {seg: [[0, 2], [5, 2]], color: 'muted', dashed: true, label: '$x = 2$', labelAt: 0.1, anchor: 'n'}]}], {t: '$v = \\dfrac{1}{x + 1}$, starting at $O$. Find the time to reach $x = 2$.'}),
        b("Separate: x plus one, dx, equals dt. Integrate: a half x squared plus x equals t plus c. It starts at O when t is nought, so c is nought.",
          [{math: R`\int (x + 1)\,dx = \int dt \Rightarrow \tfrac12x^2 + x = t`, id: 's1'}], {t: '$\\int (x + 1)\\,dx = \\int dt$, so $\\tfrac12x^2 + x = t$.'}),
        b("At x equals two, t is two plus two, which is four seconds. And solving the quadratic for x, x is minus one plus root of one plus two t.",
          [{math: R`x = 2:\ t = 4\ \text{s};\qquad x = -1 + \sqrt{1 + 2t}`, id: 's2'}, {box: 's2'},
           {draw: [{fn: '-1+sqrt(1+2*x)', domain: [0, 5], color: 'blue', label: R`$x = -1 + \sqrt{1 + 2t}$`, labelAt: 2.2, anchor: 'se'}, {point: [4, 2], color: 'yellow', label: '$(4, 2)$', anchor: 'se'}]}], {pause: 1.4, t: 'At $x = 2$, $t = 4$ s; and $x = -1 + \\sqrt{1 + 2t}$.'}),
        b("The curve flattens out. The further it goes, the slower it moves, so it takes longer and longer to gain each metre.",
          [{text: 'Slower further out: the graph flattens', tone: 'muted'}, {draw: [{seg: [[0.1, 0.131], [0.9, 0.697]], color: 'pink'}, {seg: [[3.4, 1.8], [4.6, 2.2]], color: 'pink'}]}]),
        b("We can also find the acceleration as a function of x. A is v dv by dx: one over x plus one, times minus one over x plus one squared. That's minus one over x plus one cubed.",
          [{math: R`a = v\frac{dv}{dx} = \frac{1}{x + 1}\cdot\frac{-1}{(x + 1)^2} = -\frac{1}{(x + 1)^3}`, id: 's3'}], {pause: 1.2, t: '$a = v\\dfrac{dv}{dx} = -\\dfrac{1}{(x + 1)^3}$.'}),
        b("Your turn. A particle starts at O with velocity two e to the minus x. Find x in terms of t, and x when t is four.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: {point: [0, 0], color: 'yellow', label: '$O$', anchor: 'ne'}}, {try: 'Pause the video and try: v = 2e^(−x), starting at O. Find x in terms of t, and x when t = 4.', seconds: 30}]),
        b("Separate: e to the x, dx, equals two dt. Integrate: e to the x equals two t plus c, and c is one. So x is ln of two t plus one, and at t equals four, x is ln nine, about two point two oh metres.",
          [{answer: R`e^x = 2t + 1,\ x = \ln(2t + 1),\ x(4) = \ln 9 \approx 2.20\ \text{m}`}, {draw: [{fn: 'ln(2*x+1)', domain: [0, 5], color: 'blue', label: R`$x = \ln(2t + 1)$`, labelAt: 2.2, anchor: 'se'}, {point: [4, 2.197], color: 'yellow', label: R`$\ln 9$`, anchor: 'se'}]}], {pause: 1.4}),
        b("The mistake to avoid: treating v of x as if it were v of t, and integrating with respect to t: x equals t over x plus one. That still has x on both sides, and it's wrong. Separate first.",
          [{math: R`x = \int \frac{1}{x + 1}\,dt = \frac{t}{x + 1}`, id: 'bad'}, {strike: 'bad'}]),
        b("So: with v given, dx by dt equals v. Integrate if it's a function of t; separate if it's a function of x.",
          [{text: '$v = f(t)$: integrate. $v = f(x)$: $\\displaystyle\\int \\frac{dx}{f(x)} = \\int dt$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: choosing the form */
    { part: 'Choosing the right form', k: [0, 1, 2, 3, 4], layout: 'split',
      figure: { view: [-0.3, 8.2, -0.6, 7], axes: true, grid: true, axisLabels: ['t', 'v'] },
      beats: [
        b("We've now got a whole toolkit. The hard part in an exam is choosing the right tool. So let's put it all in one place, and then do a question that needs two of them.",
          [{title: 'Choosing the right form'}, {draw: [{fn: '1+4*exp(-0.3*x)', domain: [0, 8], color: 'blue'}, {seg: [[1, 3.854], [3, 2.536]], color: 'pink', label: R`slope: $\frac{dv}{dt}$`, labelAt: 0.5, anchor: 'ne'},
            {shade: {fn: '1+4*exp(-0.3*x)', to2: '0', from: 4.5, to: 7}, color: 'green'}, {label: [5.75, 0.6], text: R`area: $x$`, color: 'green', anchor: 'c'}]}]),
        b("Look at what the acceleration depends on, and what the question asks about. The variables in your equation should be the ones in the question.",
          [{table: [['given', 'asked about', 'use'], [R`$a = f(t)$`, R`$v$, $x$`, R`$\frac{dv}{dt} = f(t)$`], [R`$a = f(x)$`, R`$v$`, R`$v\frac{dv}{dx} = f(x)$`], [R`$a = f(v)$`, R`$t$`, R`$\frac{dv}{dt} = f(v)$`], [R`$a = f(v)$`, R`$x$`, R`$v\frac{dv}{dx} = f(v)$`], [R`$v = f(x)$`, R`$t$`, R`$\frac{dx}{dt} = f(x)$`]]}],
          {pause: 1.5}),
        b("And every time you integrate, there's a constant. Find it straight away from the starting values, before you do anything else.",
          [{text: 'Find each constant at once, from the initial conditions', tone: 'good', id: 'c'}, {box: 'c'}], {pause: 1.2}),
        b("Here's a question that mixes them. A particle moves with acceleration minus v over t plus one, and starts at O with velocity six. Find v in terms of t, and the time it takes to travel twelve metres.",
          [{clear: 'board'}, {text: '$a = -\\dfrac{v}{t + 1}$, $v = 6$ at $O$ when $t = 0$. Find $v$, and when $x = 12$.', id: 'q'}, {clear: 'figure'}, {draw: {point: [0, 6], color: 'blue', label: '$v = 6$', anchor: 'e'}}], {t: '$a = -\\dfrac{v}{t + 1}$, $v = 6$ at $O$ when $t = 0$. Find $v$ in terms of $t$, and the time to travel $12$ m.'}),
        b("A depends on v and t, and the question wants v in terms of t. So use dv by dt. Separate: one over v, dv, equals minus one over t plus one, dt.",
          [{math: R`\int \frac{dv}{v} = -\int \frac{dt}{t + 1}`, id: 's1'}], {t: '$\\displaystyle\\int \\frac{dv}{v} = -\\int \\frac{dt}{t + 1}$.'}),
        b("Integrate: ln v equals minus ln of t plus one, plus c. At t equals nought, v is six, so c is ln six. So v times t plus one is six, and v is six over t plus one.",
          [{math: R`\ln v = -\ln(t + 1) + \ln 6 \Rightarrow v = \frac{6}{t + 1}`, id: 's2'}, {box: 's2'}, {draw: {fn: '6/(x+1)', domain: [0, 8], color: 'blue', label: R`$v = \frac{6}{t + 1}$`}}], {pause: 1.4, t: '$\\ln v = -\\ln(t + 1) + \\ln 6$, so $v = \\dfrac{6}{t + 1}$.'}),
        b("Now v is a function of t, so for distance, just integrate: x is six ln of t plus one, with no constant, since it starts at O.",
          [{math: R`x = \int_0^t \frac{6}{s + 1}\,ds = 6\ln(t + 1)`, id: 's3'}, {draw: {shade: {fn: '6/(x+1)', to2: '0', from: 0, to: 6.39}, color: 'green'}}], {t: '$x = \\int_0^t \\dfrac{6}{s + 1}\\,ds = 6\\ln(t + 1)$.'}),
        b("Twelve metres means ln of t plus one is two. So t plus one is e squared, and t is e squared minus one, about six point three nine seconds. The shaded area under the graph is that twelve metres.",
          [{math: R`6\ln(t + 1) = 12 \Rightarrow t = e^2 - 1 \approx 6.39\ \text{s}`, id: 's4'}, {box: 's4'}], {pause: 1.5, t: '$6\\ln(t + 1) = 12$, so $t = e^2 - 1 \\approx 6.39$ s.'}),
        b("Your turn. A particle starts from rest with acceleration two over t plus one, all squared. Find v in terms of t, and the speed it approaches as time goes on.",
          [{clear: 'board'}, {clear: 'figure'}, {draw: {point: [0, 0], color: 'yellow', label: 'rest', anchor: 'ne'}}, {try: 'Pause the video and try: from rest, a = 2/(t + 1)². Find v in terms of t, and the speed it approaches.', seconds: 30}]),
        b("A depends only on t, so integrate: v is minus two over t plus one, plus c. From rest, c is two. So v is two minus two over t plus one, and as t grows, v approaches two metres per second.",
          [{answer: R`v = 2 - \frac{2}{t + 1} \to 2\ \text{m s}^{-1}`}, {draw: [{seg: [[0, 2], [8, 2]], color: 'muted', dashed: true, label: R`$v \to 2$`, labelAt: 1, anchor: 'nw'}, {fn: '2-2/(x+1)', domain: [0, 8], color: 'blue', label: R`$v = 2 - \frac{2}{t + 1}$`, labelAt: 4, anchor: 'se'}]}], {pause: 1.4}),
        b("The mistake to avoid: leaving the constant till the end, or forgetting it. Here, without c, v would be minus two over t plus one, negative at the start, when the particle was at rest.",
          [{math: R`v = -\frac{2}{t + 1}`, id: 'bad'}, {strike: 'bad'}]),
        b("So: match the form of a to the variables in the question, and fix each constant from the start.",
          [{text: 'Match the form to the variables asked about; constants from the start', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
