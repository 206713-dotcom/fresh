/* Elements lecture: The t-formulae (Pearson Edexcel 9FM0, Further Pure 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-tform",
 "viz": [
  "unit",
  {}
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "3*cos(x)+4*sin(x)",
     "3"
    ],
    "x": [
     0,
     6.3
    ],
    "y": [
     -6,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      0,
      3,
      "θ = 0"
     ],
     [
      1.8546,
      3,
      "θ = 1.85"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to replace sine, cos and tan with a single letter, t. And by the end, you'll be able to turn a tricky trigonometric equation into an ordinary quadratic, and solve it. Here's the idea. Let t be the tan of half the angle. Then sine, cos and tan of the whole angle are all simple fractions in t. So equations that mix sines and cosines become plain algebra.",
 "ideas": [
  "So what are the t formulae? With t equal to tan of theta over two, sine theta is two t over one plus t squared. Cos theta is one minus t squared, over one plus t squared. And tan theta is two t over one minus t squared. Notice that sine and cos share the same denominator, one plus t squared. That's what makes them combine so neatly.",
  "Where do they come from? Start with the double angle formula: tan theta is two tan of theta over two, over one minus tan squared of theta over two. That's two t over one minus t squared. Now draw a right-angled triangle with opposite side two t and adjacent side one minus t squared. Pythagoras gives the hypotenuse: exactly one plus t squared. Then read off sine and cos as opposite over hypotenuse, and adjacent over hypotenuse.",
  "So how do we use them? Take an equation like a cos theta plus b sine theta equals c. Substitute the t formulae, and multiply through by one plus t squared. What's left is a quadratic in t. Solve it, then turn each t back into an angle using theta equals two arc tan t. Watch the range: theta over two has to lie in the right interval.",
  "But here's the catch. When theta is pi, theta over two is a right angle, and the tan of a right angle is undefined. So the substitution simply can't see theta equals pi, or any odd multiple of it. Always test theta equals pi in the original equation separately. Sometimes it's a solution you'd otherwise lose.",
  "The t formulae are also great for proving identities. Write every term in terms of t, put the fractions over a common denominator, and simplify. Often the one plus t squared denominators cancel completely. For example, one minus cos theta, over sine theta, comes out as just t. That's a neat way to show it equals tan of theta over two.",
  "The same substitution can also turn some trigonometric integrals into fractions in t. Since t is tan of x over two, d x becomes two over one plus t squared, d t. Then the whole integral is a fraction in t, which you can integrate with the usual methods. It's called the Weierstrass substitution, and you'll use it more in methods in calculus."
 ],
 "trap": "Solutions at theta equals pi are lost by the substitution, because the tan of a right angle is undefined. Always test theta equals pi directly.",
 "examples": [
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $3\\sin\\theta + \\cos\\theta = -1$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{6t}{1 + t^2} + \\dfrac{1 - t^2}{1 + t^2} = -1 \\Rightarrow 6t + 1 - t^2 = -1 - t^2",
    "6t = -2 \\Rightarrow t = -\\tfrac13",
    "\\tfrac\\theta2 = \\pi - \\arctan\\tfrac13 \\Rightarrow \\theta = 5.64",
    "\\theta = \\pi: \\ 3\\sin\\pi + \\cos\\pi = -1 \\text{, a solution}"
   ],
   "a": "\\theta = \\pi,\\ 5.64",
   "say": [
    "Substitute the t formulae and multiply through by one plus t squared.",
    "The t squared terms cancel, leaving t equals minus a third.",
    "Half the angle is between nought and pi, so it's pi minus arc tan of a third. Double it: five point six four.",
    "Now test theta equals pi: three sine pi plus cos pi is minus one. So pi is a solution too, and the substitution missed it."
   ]
  },
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $3\\cos\\theta + 4\\sin\\theta = 3$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "3\\cdot\\dfrac{1 - t^2}{1 + t^2} + 4\\cdot\\dfrac{2t}{1 + t^2} = 3",
    "3 - 3t^2 + 8t = 3 + 3t^2 \\Rightarrow 2t(4 - 3t) = 0",
    "t = 0 \\Rightarrow \\theta = 0;\\quad t = \\tfrac43 \\Rightarrow \\theta = 2\\arctan\\tfrac43 = 1.85",
    "\\theta = \\pi: \\ -3 \\ne 3 \\text{, so there is no extra solution}"
   ],
   "a": "\\theta = 0,\\ 1.85"
  },
  {
   "q": "Show that $\\dfrac{1 + \\operatorname{cosec}\\theta}{\\cot\\theta} \\equiv \\dfrac{1 + \\tan\\frac\\theta2}{1 - \\tan\\frac\\theta2}$.",
   "steps": [
    "\\operatorname{cosec}\\theta = \\dfrac{1 + t^2}{2t},\\quad \\cot\\theta = \\dfrac{1 - t^2}{2t}",
    "\\dfrac{1 + \\operatorname{cosec}\\theta}{\\cot\\theta} = \\dfrac{2t + 1 + t^2}{2t} \\div \\dfrac{1 - t^2}{2t} = \\dfrac{(1 + t)^2}{1 - t^2}",
    "= \\dfrac{(1 + t)^2}{(1 - t)(1 + t)} = \\dfrac{1 + t}{1 - t}"
   ],
   "a": "\\dfrac{1 + \\tan\\frac\\theta2}{1 - \\tan\\frac\\theta2}",
   "say": [
    "Write cosec and cot in terms of t, flipping the formulae for sine and tan.",
    "Combine the top, and divide. The two t's cancel, and the top is a perfect square.",
    "Factorise the bottom as a difference of two squares, and cancel one plus t."
   ]
  },
  {
   "q": "Use the $t$-formulae to solve $2\\cos\\theta - \\sin\\theta = 2$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{2(1 - t^2)}{1 + t^2} - \\dfrac{2t}{1 + t^2} = 2 \\Rightarrow 2 - 2t^2 - 2t = 2 + 2t^2",
    "4t^2 + 2t = 0 \\Rightarrow t = 0 \\text{ or } t = -\\tfrac12",
    "\\theta = 0 \\text{ or } \\theta = 2\\left(\\pi - \\arctan\\tfrac12\\right) = 5.36",
    "\\theta = \\pi: \\ 2\\cos\\pi - \\sin\\pi = -2, \\text{ not a solution}"
   ],
   "a": "0,\\ 5.36"
  },
  {
   "q": "Show that $\\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\tan\\frac\\theta2$.",
   "steps": [
    "1 - \\cos\\theta = \\dfrac{2t^2}{1 + t^2}",
    "\\dfrac{2t^2}{1 + t^2} \\div \\dfrac{2t}{1 + t^2} = t = \\tan\\tfrac\\theta2"
   ],
   "a": "\\tan\\tfrac\\theta2"
  },
  {
   "q": "Use $t = \\tan\\frac\\theta2$ to solve $\\sin\\theta + \\cos\\theta = 1$ for $0 \\le \\theta < 2\\pi$.",
   "steps": [
    "\\dfrac{2t}{1 + t^2} + \\dfrac{1 - t^2}{1 + t^2} = 1 \\Rightarrow 2t + 1 - t^2 = 1 + t^2",
    "2t - 2t^2 = 0 \\Rightarrow t = 0 \\text{ or } t = 1",
    "\\theta = 0 \\text{ or } \\theta = \\tfrac\\pi2",
    "\\text{Check } \\theta = \\pi: \\ \\sin\\pi + \\cos\\pi = -1, \\text{ not a solution}"
   ],
   "a": "0,\\ \\tfrac\\pi2"
  },
  {
   "q": "Use the substitution $t = \\tan\\frac x2$ to show that $\\displaystyle\\int_0^{\\pi/2} \\frac{1}{1 + \\sin x}\\,dx = 1$.",
   "steps": [
    "1 + \\sin x = \\dfrac{(1 + t)^2}{1 + t^2},\\quad dx = \\dfrac{2}{1 + t^2}\\,dt",
    "\\int_0^1 \\dfrac{2}{(1 + t)^2}\\,dt = \\left[-\\dfrac{2}{1 + t}\\right]_0^1",
    "= -1 + 2 = 1"
   ],
   "a": "1"
  },
  {
   "q": "Show that, with $t = \\tan\\frac\\theta2$, $\\dfrac{d\\theta}{dt} = \\dfrac{2}{1 + t^2}$.",
   "steps": [
    "\\dfrac{dt}{d\\theta} = \\tfrac12\\sec^2\\tfrac\\theta2",
    "= \\tfrac12\\left(1 + \\tan^2\\tfrac\\theta2\\right) = \\tfrac12(1 + t^2)",
    "\\dfrac{d\\theta}{dt} = \\dfrac{2}{1 + t^2}"
   ],
   "a": "\\dfrac{2}{1 + t^2}"
  },
  {
   "q": "If $\\tan\\frac\\theta2 = \\frac12$, find $\\sin\\theta$ and $\\cos\\theta$.",
   "steps": [
    "\\sin\\theta = \\dfrac{2 \\cdot \\frac12}{1 + \\frac14} = \\tfrac45",
    "\\cos\\theta = \\dfrac{1 - \\frac14}{1 + \\frac14} = \\tfrac35"
   ],
   "a": "\\tfrac45,\\ \\tfrac35"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  /* the unit circle with its axes, and the line from A(-1, 0) with gradient t */
  const ax = [{seg: [[-1.5, 0], [1.5, 0]], color: 'muted', arrow: true}, {seg: [[0, -1.3], [0, 1.3]], color: 'muted', arrow: true}, {circle: [[0, 0], 1], color: 'muted'}, {point: [-1, 0], label: '$A$', anchor: 'sw'}];
  EL.lec.specs['fp1-tform'].video = { asks: 2, scenes: [
    { part: 'The t-formulae and where they come from', k: [0, 1],
      layout: 'split', figure: { view: [-1.6, 1.6, -1.4, 1.4], axes: false, equal: true },
      beats: [
        { say: "So today, we're going to learn a substitution that turns any trig expression into ordinary algebra. And by the end, you'll be able to prove identities with it, solve equations with it, and use it on integrals.",
          do: [{title: 'The t-formulae'}, {math: R`\sin\theta,\ \cos\theta,\ \tan\theta \;\longrightarrow\; \text{algebra in } t`, id: 'pre'}, {draw: [{seg: [[-1.5, 0], [1.5, 0]], color: 'muted', arrow: true}, {seg: [[0, -1.3], [0, 1.3]], color: 'muted', arrow: true}, {circle: [[0, 0], 1], color: 'muted', id: 'c'}]}] },
        { say: "Here's the puzzle. Sin theta, cos theta and tan theta are three different functions. Wouldn't it be nice to write all three in terms of one single letter?",
          do: [{fade: 'pre'}, {text: 'Can we write $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$ with one letter?', tone: 'muted'},
            {draw: [{seg: [[0, 0], [0.643, 0.766]], color: 'blue', id: 'Q0'}, {point: [0.643, 0.766], id: 'Q', label: '$(\\cos\\theta, \\sin\\theta)$', anchor: 'ne'}]}] },
        { say: "We can. The letter is t, and t is tan of half theta.",
          t: "Let $t = \\tan\\frac\\theta2$.",
          do: [{math: R`t = \tan\tfrac\theta2`, id: 'def'}, {box: 'def'}], pause: 1.2 },
        { say: "Let's see why half theta, with a picture. Here's the unit circle, and the point on the far left, minus one, zero.",
          t: "The unit circle and the point $A(-1, 0)$.",
          do: [{fade: 'Q'}, {fade: 'Q0'}, {highlight: 'c'}, {draw: {point: [-1, 0], id: 'A', label: '$A$', anchor: 'sw'}}] },
        { say: "Draw a line from that point with gradient t. Where it hits the circle again, call it P.",
          do: [{draw: [{fn: 't*(x+1)', params: {t: 0.3333}, id: 'L', color: 'yellow', domain: [-1.4, 1.4]}, {point: [0.8, 0.6], id: 'P', label: '$P$'}, {seg: [[0, 0], [0.8, 0.6]], id: 'OP', color: 'blue'}]}] },
        { say: "Now remember the circle theorem. The angle at the centre is twice the angle at the circumference. The line from A makes an angle of half theta with the axis, so the radius to P makes an angle of theta.",
          t: "The angle at the centre is twice the angle at the circumference: $P$ is at angle $\\theta$.",
          do: [{draw: [{angle: [[0.8, 0.6], [0, 0], [1, 0]], label: '$\\theta$', id: 'th'}, {angle: [[0.8, 0.6], [-1, 0], [1, 0]], label: '$\\tfrac\\theta2$', id: 'hth', color: 'orange'}]}] },
        { say: "So P is the point cos theta, sin theta. Every gradient t lands on exactly one point of the circle, at angle theta. Watch as t grows.",
          t: "$P = (\\cos\\theta, \\sin\\theta)$.",
          do: [{fade: 'th'}, {fade: 'hth'}, {fade: 'P'}, {fade: 'OP'}, {animate: {id: 'L', to: {params: {t: 2}}, dur: 2.2}, at: 0.8}, {draw: {point: [-0.6, 0.8], label: '$P$', id: 'P2'}, at: 3.2}], pause: 0.8 },
        { say: "Now let's get the formulas. Start with tan. The double angle formula says tan theta is two tan half theta, over one minus tan squared half theta. That's two t over one minus t squared.",
          t: "$\\tan\\theta = \\dfrac{2\\tan\\frac\\theta2}{1 - \\tan^2\\frac\\theta2} = \\dfrac{2t}{1 - t^2}$.",
          do: [{clear: 'board'}, {title: 'Where they come from'}, {math: R`\tan\theta = \frac{2t}{1 - t^2}`, id: 'tn'}] },
        { say: "So picture a right angled triangle with angle theta, opposite side two t, and adjacent side one minus t squared.",
          do: [{clear: 'figure'}, {draw: [{poly: [[-1, -0.9], [0.5, -0.9], [0.5, 1.1]], color: 'blue', id: 'tri'}, {angle: [[0.5, -0.9], [-1, -0.9], [0.5, 1.1]], label: '$\\theta$'}, {angle: [[-1, -0.9], [0.5, -0.9], [0.5, 1.1]], right: true},
               {label: [0.55, 0.1], text: '$2t$', anchor: 'e'}, {label: [-0.25, -0.95], text: '$1 - t^2$', anchor: 's'}, {seg: [[-1, -0.9], [0.5, 1.1]], color: 'yellow', id: 'hyp'}]}] },
        { say: "What's the hypotenuse? Square and add. One minus t squared, squared, plus four t squared, is one plus two t squared plus t to the four. And that's one plus t squared, all squared.",
          t: "$(1 - t^2)^2 + (2t)^2 = 1 + 2t^2 + t^4 = (1 + t^2)^2$.",
          do: [{math: R`(1 - t^2)^2 + (2t)^2 = 1 + 2t^2 + t^4 = (1 + t^2)^2`, id: 'hy'}, {highlight: 'hyp'}, {draw: {label: [-0.3, 0.15], text: '$1 + t^2$', anchor: 'nw', color: 'yellow'}}] },
        { say: "So the hypotenuse is one plus t squared. Now read off sin and cos: opposite over hypotenuse, and adjacent over hypotenuse.",
          t: "$\\sin\\theta = \\dfrac{2t}{1 + t^2}$, $\\cos\\theta = \\dfrac{1 - t^2}{1 + t^2}$.",
          do: [{math: R`\sin\theta = \frac{2t}{1 + t^2}, \qquad \cos\theta = \frac{1 - t^2}{1 + t^2}`, id: 'sc'}, {box: 'sc'}], pause: 1.4 },
        { say: "The triangle only shows angles under ninety degrees. But the same results come from the double angle formulas directly, so they hold for every theta where t exists.",
          do: [{text: 'The double angle formulas give the same results for every $\\theta$ where $t$ exists.', tone: 'muted'}, {clear: 'figure'},
            {draw: [...ax, {fn: 't*(x+1)', params: {t: 2}, id: 'L', color: 'yellow', domain: [-1.4, 1.4]}, {seg: [[0, 0], [-0.6, 0.8]], color: 'blue', id: 'OP'}, {point: [-0.6, 0.8], id: 'P', label: '$\\theta > 90^\\circ$ too', anchor: 'nw'}]}] },
        { say: "Let's use them. If tan of half theta is one third, find sin theta, cos theta and tan theta.",
          t: "If $\\tan\\frac\\theta2 = \\frac13$, find $\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$.",
          do: [{clear: 'board'}, {title: 'Example'}, {text: 'If $\\tan\\frac\\theta2 = \\frac13$, find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.'}, {fade: 'P'}, {fade: 'OP'},
            {animate: {id: 'L', to: {params: {t: 0.3333}}, dur: 1.8}}, {draw: {label: [-1.28, 0.3], text: '$t = \\frac13$', color: 'yellow'}}] },
        { say: "One plus t squared is ten ninths. Sin theta is two thirds over ten ninths, which is three fifths.",
          t: "$1 + t^2 = \\frac{10}9$; $\\sin\\theta = \\frac{2/3}{10/9} = \\frac35$.",
          do: [{math: R`1 + t^2 = \tfrac{10}{9}, \quad \sin\theta = \tfrac{2/3}{10/9} = \tfrac35`, id: 's1'}, {draw: {seg: [[0.8, 0], [0.8, 0.6]], color: 'green', label: '$\\frac35$', anchor: 'e'}}] },
        { say: "Cos theta is eight ninths over ten ninths, four fifths. And tan theta is sin over cos, three quarters.",
          t: "$\\cos\\theta = \\frac{8/9}{10/9} = \\frac45$, $\\tan\\theta = \\frac34$.",
          do: [{math: R`\cos\theta = \tfrac45, \quad \tan\theta = \tfrac34`, id: 's2'}, {box: 's2'}, {draw: {seg: [[0, 0], [0.8, 0]], color: 'orange', label: '$\\frac45$', anchor: 's'}}] },
        { say: "And those match the picture we started with: the point four fifths, three fifths on the circle.",
          do: [{draw: [{seg: [[0, 0], [0.8, 0.6]], color: 'blue'}, {point: [0.8, 0.6], id: 'P3', label: '$\\left(\\frac45, \\frac35\\right)$', anchor: 'ne'}]}, {highlight: 'P3'}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {draw: ax}, {try: 'Pause the video and try: if $\\tan\\frac\\theta2 = 2$, find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.', seconds: 25}] },
        { say: "One plus t squared is five. So sin theta is four fifths, cos theta is minus three fifths, and tan theta is minus four thirds. Cos is negative, because theta is more than ninety degrees.",
          t: "$\\sin\\theta = \\frac45$, $\\cos\\theta = -\\frac35$, $\\tan\\theta = -\\frac43$.",
          do: [{answer: '$\\sin\\theta = \\frac45$, $\\cos\\theta = -\\frac35$, $\\tan\\theta = -\\frac43$'},
            {draw: [{fn: '2*(x+1)', color: 'yellow', domain: [-1.4, 1.4]}, {seg: [[0, 0], [-0.6, 0.8]], color: 'blue'}, {point: [-0.6, 0.8], label: '$\\left(-\\frac35, \\frac45\\right)$', anchor: 'nw'}]}], pause: 1.4 },
        { say: "The mistake to avoid: letting t be tan theta. It's tan of half the angle. That half is the whole trick.",
          t: "Not $t = \\tan\\theta$: $t = \\tan\\frac\\theta2$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`t = \tan\theta`, id: 'bad'}, {strike: 'bad'}, {math: R`t = \tan\tfrac\theta2`, id: 'ok'},
            {draw: [...ax, {fn: 't*(x+1)', params: {t: 0.3333}, color: 'yellow', domain: [-1.4, 1.4]}, {seg: [[0, 0], [0.8, 0.6]], color: 'blue'}, {point: [0.8, 0.6], label: '$P$'},
              {angle: [[0.8, 0.6], [0, 0], [1, 0]], label: '$\\theta$'}, {angle: [[0.8, 0.6], [-1, 0], [1, 0]], label: '$\\tfrac\\theta2$', color: 'orange', id: 'hh'}]}, {highlight: 'hh'}] },
        { say: "The takeaway. With t equal to tan half theta, sin is two t over one plus t squared, and cos is one minus t squared over one plus t squared.",
          t: "$\\sin\\theta = \\frac{2t}{1 + t^2}$, $\\cos\\theta = \\frac{1 - t^2}{1 + t^2}$, $\\tan\\theta = \\frac{2t}{1 - t^2}$.",
          do: [{math: R`\sin\theta = \tfrac{2t}{1 + t^2},\ \ \cos\theta = \tfrac{1 - t^2}{1 + t^2},\ \ \tan\theta = \tfrac{2t}{1 - t^2}`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Proving identities', k: [4],
      layout: 'split', figure: { view: [-3.3, 3.3, -4, 4], axes: true },
      beats: [
        { say: "Here's a strange looking claim. One minus cos theta, over sin theta, is exactly the same as tan of half theta. Is that believable?",
          t: "Is $\\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\tan\\dfrac\\theta2$?",
          do: [{title: 'Proving identities'}, {math: R`\frac{1 - \cos\theta}{\sin\theta} \overset{?}{=} \tan\frac\theta2`, id: 'q'}] },
        { say: "Let's look first. Here's the left hand side plotted in blue.",
          do: [{draw: {fn: '(1-cos(x))/sin(x)', color: 'blue', id: 'L', domain: [-3.05, 3.05]}}] },
        { say: "And here's tan of half theta in yellow, drawn on top. They're the same curve. So it's true. Now let's prove it.",
          do: [{draw: {fn: 'tan(x/2)', color: 'yellow', id: 'T', dashed: true, domain: [-3.05, 3.05]}}], pause: 0.8 },
        { say: "The method is always the same. Replace every sin and cos with its t version. Then simplify until you get what you want.",
          do: [{text: 'Write every term in $t$, then simplify.', id: 'm', tone: 'accent'}, {math: R`\sin\theta \to \tfrac{2t}{1 + t^2}, \quad \cos\theta \to \tfrac{1 - t^2}{1 + t^2}`, id: 'sw'}] },
        { say: "Start with the top. One minus cos theta is one minus one minus t squared over one plus t squared. Write the one as one plus t squared over one plus t squared.",
          t: "$1 - \\cos\\theta = \\frac{1 + t^2}{1 + t^2} - \\frac{1 - t^2}{1 + t^2}$.",
          do: [{math: R`1 - \cos\theta = \frac{(1 + t^2) - (1 - t^2)}{1 + t^2} = \frac{2t^2}{1 + t^2}`, id: 'p1'}] },
        { say: "The bottom is sin theta, two t over one plus t squared.",
          t: "$\\sin\\theta = \\frac{2t}{1 + t^2}$.",
          do: [{math: R`\sin\theta = \frac{2t}{1 + t^2}`, id: 'p2'}] },
        { say: "Divide. The one plus t squared cancels, and two t squared over two t is just t. Which is tan of half theta.",
          t: "$\\dfrac{2t^2}{2t} = t = \\tan\\frac\\theta2$.",
          do: [{math: R`\frac{1 - \cos\theta}{\sin\theta} = \frac{2t^2}{2t} = t = \tan\frac\theta2`, id: 'p3'}, {box: 'p3'}], pause: 1.4 },
        { say: "Notice why it worked so smoothly. Every fraction had the same denominator, one plus t squared. That's what makes these proofs tidy.",
          do: [{highlight: 'p1'}, {highlight: 'p2'}] },
        { say: "Here's a bigger one. Prove that one plus sin theta minus cos theta, over one plus sin theta plus cos theta, equals tan half theta.",
          t: "Prove $\\dfrac{1 + \\sin\\theta - \\cos\\theta}{1 + \\sin\\theta + \\cos\\theta} = \\tan\\frac\\theta2$.",
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`\frac{1 + \sin\theta - \cos\theta}{1 + \sin\theta + \cos\theta} = \tan\frac\theta2`, id: 'q2'},
            {draw: [{fn: '(1 + sin(x) - cos(x))/(1 + sin(x) + cos(x))', color: 'green', domain: [-3.05, 3.05], label: 'left side', labelAt: -2.2, anchor: 'se'}, {fn: 'tan(x/2)', color: 'yellow', dashed: true, domain: [-3.05, 3.05]}]}] },
        { say: "Multiply the top and the bottom by one plus t squared. That clears every small fraction at once.",
          t: "Multiply top and bottom by $1 + t^2$.",
          do: [{math: R`\frac{(1 + t^2) + 2t - (1 - t^2)}{(1 + t^2) + 2t + (1 - t^2)}`, id: 'w1'}] },
        { say: "The top is two t squared plus two t, which is two t times t plus one. The bottom is two plus two t, which is two times one plus t.",
          t: "Top: $2t^2 + 2t = 2t(t + 1)$. Bottom: $2 + 2t = 2(1 + t)$.",
          do: [{replace: 'w1', math: R`\frac{2t^2 + 2t}{2 + 2t} = \frac{2t(t + 1)}{2(1 + t)}`}] },
        { say: "Cancel the two times one plus t, and we're left with t. Tan half theta. Done.",
          t: "$= t = \\tan\\frac\\theta2$.",
          do: [{math: R`= t = \tan\tfrac\theta2`, id: 'w2'}, {box: 'w2'}], pause: 1.4 },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: prove that $\\sec\\theta + \\tan\\theta = \\dfrac{1 + t}{1 - t}$, where $t = \\tan\\frac\\theta2$.', seconds: 40}] },
        { say: "Sec theta is one plus t squared over one minus t squared, and tan theta is two t over one minus t squared. Add: one plus two t plus t squared, over one minus t squared. That's one plus t, squared, over one minus t times one plus t. Cancel, and you get one plus t over one minus t.",
          t: "$\\frac{1 + t^2 + 2t}{1 - t^2} = \\frac{(1 + t)^2}{(1 - t)(1 + t)} = \\frac{1 + t}{1 - t}$.",
          do: [{answer: '$\\dfrac{1 + t^2 + 2t}{1 - t^2} = \\dfrac{(1 + t)^2}{(1 - t)(1 + t)} = \\dfrac{1 + t}{1 - t}$'},
            {draw: [{fn: '(1 + sin(x))/cos(x)', color: 'blue', domain: [-3.05, 1.45], label: '$\\sec\\theta + \\tan\\theta$', labelAt: -1.2, anchor: 'n'}, {fn: '(1 + sin(x))/cos(x)', color: 'blue', domain: [1.69, 3.05]},
              {fn: '(1 + tan(x/2))/(1 - tan(x/2))', color: 'yellow', dashed: true, domain: [-3.05, 1.45]}, {fn: '(1 + tan(x/2))/(1 - tan(x/2))', color: 'yellow', dashed: true, domain: [1.69, 3.05]}]}], pause: 1.4 },
        { say: "The slip to watch: one minus cos theta written as t squared over one plus t squared. The one must become one plus t squared over one plus t squared first.",
          t: "$1 - \\cos\\theta$ is $\\frac{2t^2}{1 + t^2}$, not $\\frac{t^2}{1 + t^2}$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`1 - \cos\theta = \tfrac{t^2}{1 + t^2}`, id: 'bad'}, {strike: 'bad'}, {math: R`1 - \cos\theta = \tfrac{2t^2}{1 + t^2}`, id: 'ok'},
            {draw: [{fn: '1 - cos(x)', color: 'blue', domain: [-3.3, 3.3], label: '$1 - \\cos\\theta$', labelAt: 2.3, anchor: 'nw'}, {fn: 'tan(x/2)^2/(1 + tan(x/2)^2)', color: 'pink', dashed: true, domain: [-3.1, 3.1], label: '$\\frac{t^2}{1 + t^2}$: half as big', labelAt: 0.5, anchor: 'se'}]}] },
        { say: "The takeaway. Write everything in t, put it all over one plus t squared, then factorise and cancel.",
          do: [{text: 'Everything in $t$, over $1 + t^2$; then factorise and cancel.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Solving equations', k: [2],
      layout: 'split', figure: { view: [0, 360, -3.5, 3.5], axes: true },
      beats: [
        { say: "Now the most useful job for t. Solve two cos theta minus sin theta equals one, for theta between zero and three hundred and sixty degrees.",
          t: "Solve $2\\cos\\theta - \\sin\\theta = 1$ for $0^\\circ \\le \\theta < 360^\\circ$.",
          do: [{title: 'Solving equations'}, {math: R`2\cos\theta - \sin\theta = 1, \quad 0^\circ \le \theta < 360^\circ`, id: 'q'}] },
        { say: "Here's the graph of the left side, and the line y equals one. They cross twice, so we're looking for two answers.",
          t: "The graph of $2\\cos\\theta - \\sin\\theta$ meets $y = 1$ twice.",
          do: [{draw: [{fn: '2*cosd(x) - sind(x)', color: 'blue', id: 'g'}, {fn: '1', color: 'yellow', id: 'one'}]}] },
        { say: "Why does t help? Because it turns sin and cos into fractions with the same denominator. Then one multiplication turns the equation into a quadratic.",
          do: [{text: 'Substitute, multiply by $1 + t^2$, and get a quadratic in $t$.', tone: 'muted'}, {math: R`\times(1 + t^2) \;\Rightarrow\; at^2 + bt + c = 0`, id: 'qd'}] },
        { say: "Substitute. Two times one minus t squared, over one plus t squared, minus two t over one plus t squared, equals one.",
          t: "$\\frac{2(1 - t^2)}{1 + t^2} - \\frac{2t}{1 + t^2} = 1$.",
          do: [{math: R`\frac{2(1 - t^2)}{1 + t^2} - \frac{2t}{1 + t^2} = 1`, id: 's1'}] },
        { say: "Multiply by one plus t squared. That's safe: it's never zero, and never negative. Two minus two t squared minus two t equals one plus t squared.",
          t: "$2 - 2t^2 - 2t = 1 + t^2$.",
          do: [{replace: 's1', math: R`2 - 2t^2 - 2t = 1 + t^2`}] },
        { say: "Collect everything on one side. Three t squared plus two t minus one equals zero, which factorises as three t minus one, times t plus one.",
          t: "$3t^2 + 2t - 1 = (3t - 1)(t + 1) = 0$.",
          do: [{math: R`3t^2 + 2t - 1 = (3t - 1)(t + 1) = 0`, id: 's2'}] },
        { say: "So t is one third, or t is minus one.",
          t: "$t = \\frac13$ or $t = -1$.",
          do: [{math: R`t = \tfrac13 \quad \text{or} \quad t = -1`, id: 's3'}] },
        { say: "Now careful with the range. Theta runs from zero to three sixty, so half theta runs from zero to one eighty. We solve for half theta in that range, then double.",
          t: "$0^\\circ \\le \\theta < 360^\\circ$, so $0^\\circ \\le \\frac\\theta2 < 180^\\circ$.",
          do: [{clear: 'board'}, {title: 'Back to $\\theta$'}, {math: R`0^\circ \le \tfrac\theta2 < 180^\circ`, id: 'rg'}] },
        { say: "Tan of half theta equals one third gives half theta equals eighteen point four degrees, so theta is thirty six point nine degrees.",
          t: "$\\tan\\frac\\theta2 = \\frac13$: $\\frac\\theta2 = 18.43^\\circ$, $\\theta = 36.9^\\circ$.",
          do: [{math: R`\tan\tfrac\theta2 = \tfrac13: \ \tfrac\theta2 = 18.43^\circ,\ \theta = 36.9^\circ`, id: 'r1'}, {draw: {point: [36.87, 1], label: '$36.9^\\circ$', anchor: 'ne'}}] },
        { say: "Tan of half theta equals minus one. In our range, that's half theta equals one hundred and thirty five degrees. So theta is two hundred and seventy degrees.",
          t: "$\\tan\\frac\\theta2 = -1$: $\\frac\\theta2 = 135^\\circ$, $\\theta = 270^\\circ$.",
          do: [{math: R`\tan\tfrac\theta2 = -1: \ \tfrac\theta2 = 135^\circ,\ \theta = 270^\circ`, id: 'r2'}, {draw: {point: [270, 1], label: '$270^\\circ$', anchor: 'nw'}}] },
        { say: "Check two seventy: cos is zero and sin is minus one, so two times zero minus minus one is one. It works. And the graph agrees.",
          t: "Check $270^\\circ$: $2(0) - (-1) = 1$.",
          do: [{math: R`\theta = 36.9^\circ,\ 270^\circ`, id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: solve $3\\cos\\theta + \\sin\\theta = 3$ for $0^\\circ \\le \\theta < 360^\\circ$.', seconds: 40}] },
        { say: "Substituting and multiplying gives three minus three t squared plus two t equals three plus three t squared. So two t minus six t squared is zero, and t is zero or one third. Theta is zero degrees, or thirty six point nine degrees.",
          t: "$2t - 6t^2 = 0$: $t = 0$ or $\\frac13$, so $\\theta = 0^\\circ$ or $36.9^\\circ$.",
          do: [{answer: '$t = 0$ or $\\frac13$: $\\theta = 0^\\circ$ or $36.9^\\circ$'}, {draw: [{fn: '3*cosd(x) + sind(x)', color: 'blue'}, {fn: '3', color: 'yellow', dashed: true}, {point: [0, 3], label: '$0^\\circ$', anchor: 'se'}, {point: [36.87, 3], label: '$36.9^\\circ$', anchor: 'ne'}]}], pause: 1.4 },
        { say: "The common slip: getting half theta equals minus forty five, then theta equals minus ninety, and throwing it away. Half theta must be between zero and one eighty, so it's one thirty five.",
          t: "$\\frac\\theta2 = -45^\\circ$ is outside the range: use $\\frac\\theta2 = 135^\\circ$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\tfrac\theta2 = -45^\circ \Rightarrow \text{no solution}`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac\theta2 = 135^\circ \Rightarrow \theta = 270^\circ`, id: 'ok'},
            {draw: [{fn: 'tand(x/2)', color: 'blue', domain: [0, 165], label: '$t = \\tan\\frac\\theta2$', labelAt: 120, anchor: 'nw'}, {fn: 'tand(x/2)', color: 'blue', domain: [195, 360]}, {fn: '-1', color: 'yellow', dashed: true}, {point: [270, -1], label: '$\\frac\\theta2 = 135^\\circ$', anchor: 'se'}]}] },
        { say: "The takeaway. Substitute, multiply by one plus t squared, solve the quadratic, and find half theta in its own range before doubling.",
          do: [{text: 'Substitute, multiply by $1 + t^2$, solve for $t$, then find $\\frac\\theta2$ in its range and double.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The missing solution at 180 degrees', k: [3],
      layout: 'split', figure: { view: [0, 360, -5.5, 5.5], axes: true },
      beats: [
        { say: "Here's a mystery. Solve sin theta plus two cos theta equals minus two, between zero and three sixty degrees.",
          t: "Solve $\\sin\\theta + 2\\cos\\theta = -2$ for $0^\\circ \\le \\theta < 360^\\circ$.",
          do: [{title: 'The missing solution'}, {math: R`\sin\theta + 2\cos\theta = -2`, id: 'q'}, {draw: {fn: '-2', color: 'yellow', dashed: true, label: '$-2$', labelAt: 340, anchor: 's'}}] },
        { say: "Substitute and multiply by one plus t squared. Two t plus two minus two t squared equals minus two minus two t squared.",
          t: "$2t + 2 - 2t^2 = -2 - 2t^2$.",
          do: [{math: R`2t + 2(1 - t^2) = -2(1 + t^2)`, id: 's1'}] },
        { say: "Look what happens. The t squared terms cancel. We're left with two t plus two equals minus two, so t is minus two. Just one answer.",
          t: "The $t^2$ terms cancel: $2t + 2 = -2$, so $t = -2$.",
          do: [{math: R`2t + 2 = -2 \;\Rightarrow\; t = -2`, id: 's2'}] },
        { say: "Half theta is one hundred and sixteen point six degrees, so theta is two hundred and thirty three point one degrees.",
          t: "$\\frac\\theta2 = 116.57^\\circ$, $\\theta = 233.1^\\circ$.",
          do: [{math: R`\tfrac\theta2 = 116.57^\circ, \ \theta = 233.1^\circ`, id: 's3'}, {draw: {seg: [[233.13, 0], [233.13, -2]], color: 'muted', dashed: true, label: '$233.1^\\circ$', anchor: 'n', labelAt: 0}}] },
        { say: "But now look at the graph. It touches the line minus two in two places. One is at two thirty three. And the other is at exactly one hundred and eighty degrees.",
          do: [{draw: [{fn: 'sind(x) + 2*cosd(x)', color: 'blue'}, {point: [233.13, -2]}]}, {draw: {point: [180, -2], label: '$180^\\circ$', color: 'pink', anchor: 's'}, at: 2.2}] },
        { say: "Check it. Sin one eighty is zero, and two cos one eighty is minus two. So one eighty really is a solution. Where did it go?",
          t: "$\\sin180^\\circ + 2\\cos180^\\circ = 0 - 2 = -2$.",
          do: [{math: R`\sin 180^\circ + 2\cos 180^\circ = 0 - 2 = -2 \ \checkmark`, id: 's4'}] },
        { say: "Here's why. At theta equals one eighty, half theta is ninety degrees. And tan ninety doesn't exist. So t simply can't describe that angle. The substitution is blind there.",
          t: "At $\\theta = 180^\\circ$, $t = \\tan90^\\circ$ is undefined.",
          do: [{clear: 'all'}, {title: 'Why it goes missing'}, {math: R`\theta = 180^\circ: \ t = \tan 90^\circ \text{ is undefined}`, id: 'y1'}, {box: 'y1'},
            {draw: [{fn: 'tand(x/2)', color: 'blue', domain: [0, 168], label: '$t = \\tan\\frac\\theta2$', labelAt: 100, anchor: 'nw'}, {fn: 'tand(x/2)', color: 'blue', domain: [192, 360]}, {seg: [[180, -5.5], [180, 5.5]], color: 'pink', dashed: true, label: '$\\theta = 180^\\circ$', labelAt: 0.12, anchor: 'e'}]}], pause: 1.2 },
        { say: "And there's a clue in the algebra. The quadratic lost its t squared term. As theta approaches one eighty, t runs off to infinity, so a root that has run off to infinity is exactly what a vanishing t squared term looks like.",
          do: [{text: 'The clue: the $t^2$ terms cancelled.', tone: 'accent'}, {math: R`\theta \to 180^\circ: \quad t \to \pm\infty`, id: 'inf'},
            {draw: {point: [120, 1.732], id: 'run', color: 'yellow'}}, {animate: {id: 'run', to: {point: [158, 5.145]}, dur: 2.5}}] },
        { say: "So here's the rule. Whenever you use the t substitution, test theta equals one eighty degrees, or pi, directly in the original equation.",
          t: "Always test $\\theta = 180^\\circ$ (or $\\pi$) in the original equation.",
          do: [{text: 'Always test $\\theta = 180^\\circ$ (or $\\pi$) in the original equation.', id: 'rule'}, {box: 'rule'}, {math: R`\theta = 180^\circ,\ 233.1^\circ`, id: 'ans'}], pause: 1.4 },
        { say: "Your turn. Here's one more. Watch for the clue. Pause the video and try.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: solve $3\\sin\\theta - 4\\cos\\theta = 4$ for $0^\\circ \\le \\theta < 360^\\circ$.', seconds: 40}] },
        { say: "Substituting gives six t minus four plus four t squared equals four plus four t squared. The t squared terms cancel, there's the clue. Six t is eight, t is four thirds, and theta is one hundred and six point three degrees. Then test one eighty: zero minus four times minus one is four. So that's a solution too.",
          t: "$6t = 8$: $t = \\frac43$, $\\theta = 106.3^\\circ$; and $\\theta = 180^\\circ$: $0 - 4(-1) = 4$.",
          do: [{answer: '$\\theta = 106.3^\\circ$ and $\\theta = 180^\\circ$'}, {draw: [{fn: '3*sind(x) - 4*cosd(x)', color: 'blue'}, {fn: '4', color: 'yellow', dashed: true}, {point: [106.26, 4], label: '$106.3^\\circ$', anchor: 'nw'}, {point: [180, 4], color: 'pink', label: '$180^\\circ$', anchor: 'se'}]}], pause: 1.4 },
        { say: "So the mistake is simply forgetting to check one eighty. The t equation looks complete, but it isn't.",
          t: "Not just $\\theta = 233.1^\\circ$: also $180^\\circ$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\theta = 233.1^\circ \text{ only}`, id: 'bad'}, {strike: 'bad'}, {math: R`\theta = 180^\circ,\ 233.1^\circ`, id: 'ok'},
            {draw: [{fn: 'sind(x) + 2*cosd(x)', color: 'blue'}, {fn: '-2', color: 'yellow', dashed: true}, {point: [233.13, -2], label: '$233.1^\\circ$', anchor: 'se'}, {point: [180, -2], label: '$180^\\circ$', color: 'pink', anchor: 'sw', id: 'p180'}]}, {highlight: 'p180'}] },
        { say: "The takeaway. The t substitution can't see theta equals one eighty. Check it by hand, every time.",
          do: [{text: 'The substitution cannot see $\\theta = 180^\\circ$: check it by hand.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Modelling with the t-formulae', k: [2, 3],
      layout: 'split', figure: { view: [0, 360, -1.5, 21.5], axes: true },
      beats: [
        { say: "Now let's put all of this to work on a real situation. On a big wheel, the height of a pod above the boarding platform is ten minus six cos theta plus eight sin theta metres, where theta is the angle the wheel has turned through.",
          t: "A pod's height is $h = 10 - 6\\cos\\theta + 8\\sin\\theta$ metres.",
          do: [{title: 'Modelling'}, {math: R`h = 10 - 6\cos\theta + 8\sin\theta`, id: 'h'}, {draw: {fn: '10 - 6*cosd(x) + 8*sind(x)', color: 'blue', id: 'hg', label: '$h$'}}] },
        { say: "Before any algebra, read the model. At theta equals zero, the height is ten minus six, which is four metres. As the wheel turns, the pod rises to twenty metres, then comes back down.",
          t: "At $\\theta = 0$, $h = 4$; the pod rises to 20 m and back.",
          do: [{draw: {point: [0, 4], label: '$4$ m', anchor: 'ne'}}] },
        { say: "Question: at what angles is the pod sixteen metres up? On the graph, that's where the curve meets the line h equals sixteen.",
          t: "When is $h = 16$?",
          do: [{draw: {fn: '16', color: 'yellow', id: 'l16', label: '$h = 16$'}}, {math: R`10 - 6\cos\theta + 8\sin\theta = 16`, id: 'e1'}] },
        { say: "Tidy it first. Minus six cos theta plus eight sin theta equals six. Now substitute and multiply by one plus t squared.",
          t: "$-6\\cos\\theta + 8\\sin\\theta = 6$, so $-6(1 - t^2) + 16t = 6(1 + t^2)$.",
          do: [{replace: 'e1', math: R`-6(1 - t^2) + 16t = 6(1 + t^2)`}] },
        { say: "Expand: minus six plus six t squared plus sixteen t equals six plus six t squared. The t squared terms cancel. You know what that means.",
          t: "$-6 + 6t^2 + 16t = 6 + 6t^2$: the $t^2$ terms cancel.",
          do: [{math: R`16t = 12 \;\Rightarrow\; t = \tfrac34`, id: 'e2'}] },
        { say: "t is three quarters, so half theta is thirty six point nine degrees, and theta is seventy three point seven degrees.",
          t: "$\\frac\\theta2 = 36.87^\\circ$, so $\\theta = 73.7^\\circ$.",
          do: [{math: R`\tfrac\theta2 = 36.87^\circ \;\Rightarrow\; \theta = 73.7^\circ`, id: 'e3'}, {draw: {point: [73.74, 16], label: '$73.7^\\circ$', anchor: 'nw'}}] },
        { say: "And because the t squared terms cancelled, we test one eighty. Ten minus six times minus one plus zero is sixteen. Yes! Half way round, the pod is sixteen metres up on the way down.",
          t: "Test $180^\\circ$: $10 + 6 + 0 = 16$.",
          do: [{math: R`\theta = 180^\circ: \ 10 + 6 + 0 = 16 \ \checkmark`, id: 'e4'}, {draw: {point: [180, 16], label: '$180^\\circ$', color: 'pink', anchor: 'ne'}}] },
        { say: "So the answers are seventy three point seven degrees on the way up, and one hundred and eighty degrees on the way down.",
          t: "$\\theta = 73.7^\\circ$ or $180^\\circ$.",
          do: [{math: R`\theta = 73.7^\circ \ \text{or}\ 180^\circ`, id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "In a model, always ask if the answer makes sense. Here it does: the pod passes sixteen metres twice in one turn, once going up and once coming down. Two answers, just as the picture shows.",
          do: [{text: 'In a model, check each answer makes sense.', tone: 'muted'}, {highlight: 'hg'}, {draw: [{vector: [[35, 8.2], [62, 12.6]], color: 'green', label: 'up', anchor: 'se'}, {vector: [[195, 12.2], [228, 6.9]], color: 'pink', label: 'down', anchor: 'sw'}]}] },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'board'}, {title: 'Your turn'}, {math: R`h = 10 - 6\cos\theta + 8\sin\theta`}, {fade: 'l16'}, {draw: {fn: '4', color: 'yellow', label: '$h = 4$'}},
               {try: 'Pause the video and try: find all $\\theta$, $0^\\circ \\le \\theta < 360^\\circ$, where the pod is 4 m up.', seconds: 45}] },
        { say: "Minus six cos theta plus eight sin theta equals minus six. Substituting gives twelve t squared plus sixteen t equals zero, so t is zero or minus four thirds. That's theta equals zero, or theta equals two hundred and fifty three point seven degrees. And one eighty gives sixteen, not four, so it's not a solution this time.",
          t: "$12t^2 + 16t = 0$: $t = 0$ or $-\\frac43$, so $\\theta = 0^\\circ$ or $253.7^\\circ$.",
          do: [{answer: '$t = 0$ or $-\\frac43$: $\\theta = 0^\\circ$ or $253.7^\\circ$'}, {draw: {point: [253.74, 4], label: '$253.7^\\circ$', anchor: 'se'}}], pause: 1.4 },
        { say: "One trap in modelling: rounding t too early. Keep t exact, three quarters or minus four thirds, and only round the angle at the end.",
          t: "Keep $t$ exact; round only the final angle.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`t \approx -1.3 \Rightarrow \theta \approx 255^\circ`, id: 'bad'}, {strike: 'bad'}, {math: R`t = -\tfrac43 \Rightarrow \theta = 253.7^\circ`, id: 'ok'}] },
        { say: "The takeaway. In a model, the method is the same. Substitute, solve, test one eighty, then check each answer makes sense.",
          do: [{text: 'Substitute, solve, test $180^\\circ$, then check the answers make sense.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Integrals with the t-substitution', k: [5],
      layout: 'split', figure: { view: [-0.2, 1.9, -0.25, 1.25], axes: true },
      beats: [
        { say: "Last part. The same substitution can crack some integrals that look impossible. Try this one: the integral from zero to pi over two of one over one plus cos theta.",
          t: "Find $\\displaystyle\\int_0^{\\pi/2}\\frac{1}{1 + \\cos\\theta}\\,d\\theta$.",
          do: [{title: 'Integrals with $t$'}, {math: R`\int_0^{\pi/2} \frac{1}{1 + \cos\theta}\,d\theta`, id: 'q'}, {draw: {fn: '1/(1+cos(x))', domain: [0, 1.5708], color: 'blue', label: '$\\frac{1}{1 + \\cos\\theta}$'}}] },
        { say: "We're after the shaded area. There's no obvious anti derivative. But in t, it becomes something very simple.",
          do: [{draw: {shade: {fn: '1/(1+cos(x))', to2: '0', from: 0, to: 1.5708}, color: 'green'}}] },
        { say: "First, we need d theta in terms of d t. Since t is tan of half theta, theta is two arctan t. Differentiate: d theta by d t is two over one plus t squared.",
          t: "$\\theta = 2\\arctan t$, so $\\frac{d\\theta}{dt} = \\frac{2}{1 + t^2}$.",
          do: [{math: R`\theta = 2\arctan t \;\Rightarrow\; d\theta = \frac{2}{1 + t^2}\,dt`, id: 'dt'}, {box: 'dt'}], pause: 1.2 },
        { say: "Next, the limits. Theta equals zero gives t equals tan zero, which is zero. Theta equals pi over two gives t equals tan pi over four, which is one.",
          t: "$\\theta = 0 \\Rightarrow t = 0$; $\\theta = \\frac\\pi2 \\Rightarrow t = \\tan\\frac\\pi4 = 1$.",
          do: [{math: R`\theta: 0 \to \tfrac\pi2 \quad\Rightarrow\quad t: 0 \to 1`, id: 'lim'}, {draw: [{point: [0, 0], color: 'yellow'}, {label: [0.12, -0.17], text: '$t = 0$', color: 'yellow'}, {point: [1.5708, 0], color: 'yellow'}, {label: [1.72, 0.1], text: '$t = 1$', color: 'yellow'}]}] },
        { say: "Now the integrand. One plus cos theta is one plus t squared plus one minus t squared, over one plus t squared. That's two over one plus t squared.",
          t: "$1 + \\cos\\theta = \\frac{2}{1 + t^2}$.",
          do: [{math: R`1 + \cos\theta = \frac{(1 + t^2) + (1 - t^2)}{1 + t^2} = \frac{2}{1 + t^2}`, id: 'ig'}] },
        { say: "Put it all together. One over that is one plus t squared over two. Times two over one plus t squared d t. Everything cancels, and we're left with the integral of one, d t.",
          t: "$\\displaystyle\\int_0^1 \\frac{1 + t^2}{2}\\cdot\\frac{2}{1 + t^2}\\,dt = \\int_0^1 1\\,dt$.",
          do: [{clear: 'all'}, {title: 'Putting it together'}, {math: R`\int_0^1 \frac{1 + t^2}{2}\cdot\frac{2}{1 + t^2}\,dt = \int_0^1 1\,dt`, id: 'w1'},
            {draw: [{label: [1.85, 0], text: '$t$', anchor: 'n'}, {fn: '1', color: 'blue', domain: [0, 1.9], label: '$1$', labelAt: 1.6, anchor: 'n'}, {shade: {fn: '1', to2: '0', from: 0, to: 1}, color: 'green', id: 'sq'}]}] },
        { say: "And that's just one. So the shaded area is exactly one.",
          do: [{math: R`= \big[\,t\,\big]_0^1 = 1`, id: 'w2'}, {box: 'w2'}, {highlight: 'sq'}, {draw: {label: [0.5, 0.5], text: 'area $1$'}}], pause: 1.4 },
        { say: "Does that look right? At theta equals zero the height is a half, and at pi over two it's one. The width is about one point five seven. So an area of one is very believable.",
          do: [{clear: 'figure'}, {draw: [{label: [1.85, 0], text: '$\\theta$', anchor: 'n'}, {shade: {fn: '1/(1+cos(x))', to2: '0', from: 0, to: 1.5708}, color: 'green'}, {fn: '1/(1+cos(x))', domain: [0, 1.5708], color: 'blue'},
            {point: [0, 0.5], label: '$\\frac12$', anchor: 'w'}, {point: [1.5708, 1], label: '$1$', anchor: 'e'}, {seg: [[0, -0.12], [1.5708, -0.12]], color: 'muted', label: '$1.57$', anchor: 's'}]}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: use $t = \\tan\\frac\\theta2$ to show that $\\displaystyle\\int_0^{\\pi/2}\\frac{1}{1 + \\sin\\theta + \\cos\\theta}\\,d\\theta = \\ln 2$.', seconds: 50}] },
        { say: "The denominator is one plus t squared plus two t plus one minus t squared, over one plus t squared. That's two times one plus t, over one plus t squared. Times d theta, everything cancels to one over one plus t. And from zero to one, that integrates to ln two.",
          t: "$1 + \\sin\\theta + \\cos\\theta = \\frac{2(1 + t)}{1 + t^2}$, so the integral is $\\int_0^1 \\frac{1}{1 + t}\\,dt = \\ln 2$.",
          do: [{answer: '$\\displaystyle\\int_0^1 \\frac{1}{1 + t}\\,dt = \\big[\\ln(1 + t)\\big]_0^1 = \\ln 2$'},
            {draw: [{shade: {fn: '1/(1 + sin(x) + cos(x))', to2: '0', from: 0, to: 1.5708}, color: 'green', label: '$\\ln 2$'}, {fn: '1/(1 + sin(x) + cos(x))', domain: [0, 1.5708], color: 'blue'}]}], pause: 1.4 },
        { say: "The classic mistake: changing the integrand into t, but keeping the old limits, zero and pi over two. The limits must change too.",
          t: "Not $\\int_0^{\\pi/2} \\ldots\\,dt$: the limits become 0 and 1.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\int_0^{\pi/2} 1\,dt`, id: 'bad'}, {strike: 'bad'}, {math: R`\int_0^{1} 1\,dt`, id: 'ok'},
            {draw: [{label: [1.85, 0], text: '$t$', anchor: 'n'}, {rect: [[0, 0], 1.5708, 1], color: 'pink', dashed: true}, {label: [1.29, 0.5], text: 'width $\\frac\\pi2$', color: 'pink'}, {shade: {fn: '1', to2: '0', from: 0, to: 1}, color: 'green'}]}] },
        { say: "The takeaway. Three swaps: the integrand into t, d theta into two over one plus t squared d t, and the limits into t.",
          t: "Swap the integrand, $d\\theta = \\frac{2}{1 + t^2}dt$, and the limits.",
          do: [{list: ['the integrand into $t$', '$d\\theta = \\dfrac{2}{1 + t^2}\\,dt$', 'the limits into $t$']}, {math: R`\int_0^{\pi/2}\frac{d\theta}{1 + \cos\theta} \;\longrightarrow\; \int_0^1 1\,dt`, id: 'sum'}, {box: 'sum'}], pause: 1.4 }
      ] }
  ] };
})();
