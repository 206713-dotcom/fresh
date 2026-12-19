/* Elements lecture: Momentum and impulse (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-momentum",
 "viz": [
  "collide",
  {
   "m": [
    2,
    3
   ],
   "u": [
    5,
    0
   ],
   "e": 0
  }
 ],
 "iv": {
  "2": [
   "vec",
   {
    "v": [
     [
      4,
      2,
      "mu"
     ],
     [
      1,
      -3,
      "I"
     ]
    ],
    "sum": true,
    "rl": "mv"
   }
  ]
 },
 "hook": "So today, we're going to look at what happens in a collision, when a bat hits a ball or two trucks crash together. And by the end, you'll be able to find the impulse of a hit, and use conservation of momentum to predict velocities after a collision, in one direction or in two. In 1668, the Royal Society in London asked for the rules of colliding bodies. Three scientists, John Wallis, Christopher Wren and Christiaan Huygens, sent in answers, and all of them rested on the quantity we now call momentum.",
 "ideas": [
  "So what is momentum? It's mass times velocity, m v. A slow lorry and a fast tennis ball can have the same momentum. And impulse is the change in momentum: I equals m v minus m u. When a constant force acts for a time t, the impulse is also F times t. So a big force for a short time, or a small force for a long time, can do the same job.",
  "Now the big principle. In a collision, if no outside forces act, the total momentum before equals the total momentum after. So add up m u for every body before, set it equal to the total of m v afterwards, and solve. Have a look at the two particles on the board: whatever one loses, the other gains.",
  "And in two dimensions? Momentum and impulse are vectors, so just work with vectors. Impulse equals m v minus m u still holds, with i and j components. Treat the i parts and the j parts as two separate equations.",
  "Watch the units. Impulse is measured in newton seconds, and momentum in kilogram metres per second. They're actually the same thing, because a newton is a kilogram metre per second squared. And always choose a positive direction: a velocity the other way is negative.",
  "But why is momentum conserved? Newton's third law. During the collision, A pushes on B exactly as hard as B pushes on A, for exactly the same time. So their impulses are equal and opposite, and the total change in momentum is zero. And if the bodies stick together, we say they coalesce, and they move on with one common velocity."
 ],
 "examples": [
  {
   "q": "A ball of mass $0.2$ kg moving at $15$ m s$^{-1}$ is hit straight back at $25$ m s$^{-1}$. Find the impulse on the ball.",
   "steps": [
    "\\text{Take the original direction as positive: } u = 15,\\ v = -25",
    "I = m(v - u) = 0.2(-25 - 15) = -8",
    "|I| = 8 \\text{ N s, opposite to the original motion}"
   ],
   "a": "8\\text{ N s}",
   "say": [
    "Take the ball's first direction as positive, so u is fifteen and v is minus twenty-five.",
    "The impulse is m, times v minus u: nought point two times minus forty, which is minus eight.",
    "So the impulse is eight newton seconds, in the opposite direction to the ball's original motion."
   ]
  },
  {
   "q": "Particles $A$ (mass $2$ kg, speed $5$ m s$^{-1}$) and $B$ (mass $3$ kg, at rest) collide and coalesce. Find their common velocity.",
   "steps": [
    "2(5) + 3(0) = (2 + 3)v",
    "v = 2 \\text{ m s}^{-1}"
   ],
   "a": "2\\text{ m s}^{-1}",
   "say": [
    "Momentum before: two times five, plus nothing for B. Afterwards they move together, so it's five v.",
    "So ten equals five v, and the common velocity is two metres per second."
   ]
  },
  {
   "q": "A $0.5$ kg particle with velocity $(4\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ receives an impulse of $(\\mathbf i - 3\\mathbf j)$ N s. Find its new velocity.",
   "steps": [
    "m\\mathbf v = m\\mathbf u + \\mathbf I = (2\\mathbf i + \\mathbf j) + (\\mathbf i - 3\\mathbf j)",
    "0.5\\mathbf v = 3\\mathbf i - 2\\mathbf j",
    "\\mathbf v = 6\\mathbf i - 4\\mathbf j"
   ],
   "a": "(6\\mathbf i - 4\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "New momentum equals old momentum plus the impulse. The old momentum is nought point five times the velocity: two i plus j.",
    "Add the impulse, i minus three j, to get three i minus two j.",
    "Divide by the mass, nought point five: the new velocity is six i minus four j."
   ]
  },
  {
   "q": "In the collision where $A$ ($2$ kg, $5$ m s$^{-1}$) and $B$ ($3$ kg, at rest) coalesce and move at $2$ m s$^{-1}$, find the impulse on each particle.",
   "steps": [
    "I_B = 3(2 - 0) = 6 \\text{ N s}",
    "I_A = 2(2 - 5) = -6 \\text{ N s}",
    "\\text{Equal and opposite, as Newton's third law says}"
   ],
   "a": "6\\text{ N s each, in opposite directions}",
   "say": [
    "B goes from rest to two metres per second, so its impulse is three times two, six newton seconds.",
    "A goes from five down to two, so its impulse is two times minus three, minus six newton seconds.",
    "Equal and opposite, exactly as Newton's third law says."
   ]
  },
  {
   "q": "Particle $A$ ($2$ kg) moving with velocity $(3\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ collides and coalesces with particle $B$ ($1$ kg) moving with velocity $(-3\\mathbf i + 5\\mathbf j)$ m s$^{-1}$. Find their common velocity.",
   "steps": [
    "2(3\\mathbf i + 2\\mathbf j) + 1(-3\\mathbf i + 5\\mathbf j) = 3\\mathbf v",
    "3\\mathbf i + 9\\mathbf j = 3\\mathbf v",
    "\\mathbf v = \\mathbf i + 3\\mathbf j"
   ],
   "a": "(\\mathbf i + 3\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "Total momentum before equals total momentum after, and afterwards it's one body of mass three.",
    "Add the vectors: six i plus four j, plus minus three i plus five j, makes three i plus nine j.",
    "Divide by three: the common velocity is i plus three j."
   ]
  }
 ]
});

/* The video, written by hand in short parts (one syllabus point each), read by js/vx/build.js. */
(function () {
  const R = String.raw;
  const b = (say, d, o) => Object.assign({say, do: d || []}, o || {});
  EL.lec.specs['fm1-momentum'].video = { asks: 2, scenes: [

    /* Part 1: momentum */
    { part: 'Momentum', k: [0, 3], layout: 'split',
      figure: { view: [0, 10, 0, 7], axes: false, equal: true },
      beats: [
        b("So today, we're going to look at what happens when things collide: a bat and a ball, two railway trucks, two pucks on ice. And by the end, you'll be able to find the impulse of a hit, and use conservation of momentum to predict what happens after a collision, in a straight line or in a plane.",
          [{title: 'Momentum'}, {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {seg: [[0, 3.4], [10, 3.4]], color: 'muted'}]}]),
        b("Let's start with a puzzle. A sprinter is running at you. A car is rolling towards you, very slowly. Which one is harder to stop?",
          [{draw: [{rect: [[0.4, 3.4], 3.2, 1.5], id: 'car', color: 'blue', label: 'car'}, {rect: [[0.4, 1], 2.2, 1.4], id: 'run', color: 'pink', label: 'runner'}]}], {pause: 1.2}),
        b("Your gut says the car, because it's so heavy. But speed matters too. A heavy thing that's barely moving can be easy to stop, and a light thing that's moving fast can be hard to stop.",
          [{animate: {id: 'car', to: {rect: [[1.6, 3.4], 3.2, 1.5]}, dur: 4}}, {animate: {id: 'run', to: {rect: [[5.8, 1], 2.2, 1.4]}, dur: 4}, at: 0}]),
        b("So how hard something is to stop depends on its mass and its velocity together. We multiply them, and call the result momentum.",
          [{text: 'Momentum is mass times velocity', tone: 'accent'}, {math: R`\text{momentum} = m\mathbf v`, id: 'p'}], {t: 'Momentum is mass times velocity, $m\\mathbf v$.'}),
        b("Momentum is a vector. It points the same way as the velocity, and its size is the mass times the speed.",
          [{text: 'A vector: same direction as $\\mathbf v$'}, {draw: [{vector: [[5.8, 2.85], [8.3, 2.85]], id: 'pr', color: 'green', label: R`$m\mathbf v$`, labelAt: 1, anchor: 'e'}, {vector: [[1.6, 5.3], [4.1, 5.3]], id: 'pc', color: 'green', label: R`$m\mathbf v$`}]}]),
        b("Its units are a kilogram times a metre per second, so we say kilogram metres per second.",
          [{math: R`\text{units: kg m s}^{-1}`, id: 'u'}], {pause: 1}),
        b("Now let's settle the puzzle. The sprinter has a mass of sixty kilograms and runs at five metres per second. Sixty times five is three hundred.",
          [{clear: 'board'}, {math: R`60 \times 5 = 300\ \text{kg m s}^{-1}`, id: 's'}, {draw: {vector: [[8.1, 1.7], [9.6, 1.7]], id: 'vs', color: 'pink', label: '$5$'}}], {t: 'Sprinter: $60 \\times 5 = 300$ kg m s$^{-1}$.'}),
        b("The car has a mass of fifteen hundred kilograms, but it's creeping along at nought point two metres per second. Fifteen hundred times nought point two is also three hundred.",
          [{math: R`1500 \times 0.2 = 300\ \text{kg m s}^{-1}`, id: 'c'}, {draw: {vector: [[4.9, 4.15], [5.7, 4.15]], id: 'vc', color: 'blue', label: '$0.2$'}}], {t: 'Car: $1500 \\times 0.2 = 300$ kg m s$^{-1}$.'}),
        b("So they're exactly as hard to stop as each other. A heavy thing moving slowly can carry the same momentum as a light thing moving fast.",
          [{text: 'Same momentum, so equally hard to stop', tone: 'good', id: 'same'}, {box: 'same'}, {highlight: 'pr'}, {highlight: 'pc'}], {pause: 1.4}),
        b("Now, direction. In one dimension we pick one direction as positive, and draw an arrow to remember it. Anything moving the other way gets a minus sign.",
          [{clear: 'all'}, {title: 'Direction matters'}, {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {vector: [[6.5, 5.8], [9.3, 5.8]], color: 'green', label: R`$+$`}]}, {text: 'Choose a positive direction, and keep it'}]),
        b("So why bother with signs? Because a ball going left and a ball going right with the same speed are not the same. Their momenta cancel if you add them.",
          [{draw: [{circle: [[3, 2], 0.5], id: 'b1', color: 'yellow', fill: true}, {vector: [[2.4, 2], [0.6, 2]], id: 'a1', color: 'yellow', label: '$3$'}]}]),
        b("Here's one. A ball of mass nought point two kilograms rolls to the left at three metres per second, and right is positive. Its velocity is minus three.",
          [{math: R`v = -3`, id: 'v'}], {t: 'A $0.2$ kg ball rolls left at $3$ m s$^{-1}$; right is positive, so $v = -3$.'}),
        b("So its momentum is nought point two times minus three, which is minus nought point six kilogram metres per second. The size is nought point six, and the minus sign says left.",
          [{math: R`mv = 0.2 \times (-3) = -0.6\ \text{kg m s}^{-1}`, id: 'mv'}, {highlight: 'mv'}], {pause: 1.3, t: '$mv = 0.2 \\times (-3) = -0.6$ kg m s$^{-1}$.'}),
        b("Your turn. A trolley of mass two kilograms moves to the left at one point five metres per second. Right is positive. What's its momentum? Pause the video and try.",
          [{clear: 'board'}, {try: 'Pause the video and try: a 2 kg trolley moves left at 1.5 m s⁻¹, right positive. Find its momentum.', seconds: 15},
           {fade: 'b1'}, {fade: 'a1'}, {draw: [{rect: [[4.2, 1], 2, 1], id: 'tr', color: 'blue', label: '$2$ kg'}, {vector: [[4.0, 2.6], [2.2, 2.6]], id: 'ta', color: 'yellow', label: '$1.5$'}]}]),
        b("It's two times minus one point five, which is minus three kilogram metres per second. Three is the size, and the minus says it's moving left.",
          [{answer: R`mv = 2 \times (-1.5) = -3\ \text{kg m s}^{-1}`}], {pause: 1.3}),
        b("Here's the slip people make. They write plus three, because the trolley's speed is positive. That throws away the direction, and in a collision it changes the whole answer.",
          [{math: R`mv = +3`, id: 'bad'}, {strike: 'bad'}]),
        b("So here's the one line to keep. Momentum is mass times velocity, it's a vector, and in a line its sign is its direction.",
          [{text: 'Momentum $= m\\mathbf v$: a vector, in kg m s$^{-1}$; its sign gives its direction', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 2: impulse */
    { part: 'Impulse', k: [0, 3], layout: 'split',
      figure: { view: [0, 6, 0, 6], axes: false, equal: false },
      beats: [
        b("Why does a cricketer pull their hands back when they catch a hard ball? Keep that question in mind. By the end of this part you'll be able to answer it with one equation.",
          [{title: 'Impulse'}, {draw: [{circle: [[0.8, 3.5], 0.3], id: 'cb', color: 'yellow', fill: true}, {rect: [[4.0, 2.9], 0.5, 1.2], id: 'hd', color: 'pink'}, {label: [4.25, 2.75], id: 'hdl', text: 'hands', anchor: 's', color: 'pink'}]},
           {animate: {id: 'cb', to: {circle: [[3.7, 3.5], 0.3]}, dur: 1.2}, at: 1.2}, {animate: {id: 'cb', to: {circle: [[4.9, 3.5], 0.3]}, dur: 1.6}, at: 2.5}, {animate: {id: 'hd', to: {rect: [[5.2, 2.9], 0.5, 1.2]}, dur: 1.6}, at: 2.5}, {animate: {id: 'hdl', to: {label: [5.45, 2.75]}, dur: 1.6}, at: 2.5}]),
        b("When a force pushes on something for a while, its momentum changes. The change in momentum has its own name: the impulse.",
          [{text: 'Impulse is the change in momentum', tone: 'accent'}, {draw: [{vector: [[4.6, 4.5], [3.2, 4.5]], id: 'hf', color: 'pink', label: '$F$'}, {label: [3.0, 2.3], id: 'ht', text: 'for a time $t$'}]}]),
        b("We write I for impulse, u for the velocity before, and v for the velocity after. So the impulse is m v minus m u.",
          [{math: R`\mathbf I = m\mathbf v - m\mathbf u`, id: 'I'}, {box: 'I'}], {pause: 1.3, t: '$\\mathbf I = m\\mathbf v - m\\mathbf u$.'}),
        b("So where does force come in? Let's use Newton's second law. Force equals mass times acceleration.",
          [{math: R`F = ma`, id: 'n1'}]),
        b("For a constant force acting for a time t, the acceleration is the change in velocity over the time: v minus u, all over t.",
          [{math: R`F = m\,\frac{v - u}{t}`, id: 'n2'}], {t: 'For a constant force, $a = \\dfrac{v - u}{t}$, so $F = m\\,\\dfrac{v - u}{t}$.'}),
        b("Multiply both sides by t, and we get F t equals m v minus m u. So force times time is the impulse.",
          [{math: R`Ft = mv - mu = I`, id: 'n3'}, {highlight: 'n3'}], {pause: 1.4, t: '$Ft = mv - mu = I$.'}),
        b("Here's a picture of that. On a graph of force against time, a constant force is a flat line, and F times t is the area of this rectangle. The impulse is the area.",
          [{clear: 'figure'}, {draw: [{vector: [[0.3, 0.4], [5.9, 0.4]], id: 'xa', color: 'muted', label: '$t$', labelAt: 0.97, anchor: 'n'}, {vector: [[0.5, 0.2], [0.5, 5.9]], id: 'ya', color: 'muted', label: '$F$', labelAt: 0.97, anchor: 'e'},
            {rect: [[0.5, 0.4], 3, 2], id: 'ft', color: 'green', fill: true, label: R`$I = Ft$`}]}]),
        b("Now squash the rectangle: a bigger force for a shorter time. If the area stays the same, so does the impulse.",
          [{animate: {id: 'ft', to: {rect: [[0.5, 0.4], 1.2, 5]}, dur: 2}}]),
        b("Or stretch it: a small force for a long time, with the same area again. Same impulse, same change in momentum, but a much gentler force.",
          [{animate: {id: 'ft', to: {rect: [[0.5, 0.4], 5, 1.2]}, dur: 2}}], {pause: 1}),
        b("And that's the cricketer. The ball's change in momentum is fixed. Pulling the hands back makes the time longer, so the force on the hands is smaller. It stings less.",
          [{text: 'Same $I$, longer $t$, so smaller $F$', tone: 'good', id: 'cr'}, {box: 'cr'}], {pause: 1.4}),
        b("What about units? Force times time gives newton seconds. And since a newton is a kilogram metre per second squared, a newton second is a kilogram metre per second. Impulse and momentum have the same units, as they should.",
          [{clear: 'board'}, {math: R`\text{N s} = \text{kg m s}^{-2} \times \text{s} = \text{kg m s}^{-1}`, id: 'un'}], {pause: 1.2}),
        b("Let's do an example. A ball of mass nought point four kilograms hits a wall at six metres per second, and bounces straight back at four metres per second. Find the impulse on the ball.",
          [{clear: 'all'}, {text: 'A $0.4$ kg ball hits a wall at $6$ m s$^{-1}$ and rebounds at $4$ m s$^{-1}$. Find the impulse on it.', id: 'q'},
           {draw: [{seg: [[5.2, 0.2], [5.2, 5.8]], color: 'white'}, {circle: [[2, 4], 0.4], color: 'yellow', fill: true, id: 'ball'}, {vector: [[2.6, 4], [4.6, 4]], label: '$6$', color: 'yellow'}]}],
          {t: 'A $0.4$ kg ball hits a wall at $6$ m s$^{-1}$ and rebounds at $4$ m s$^{-1}$. Find the impulse on the ball.'}),
        b("First, choose a positive direction. Let's take towards the wall as positive. Then u is six, and v is minus four, because the ball comes back.",
          [{math: R`u = 6,\quad v = -4`, id: 's1'}, {draw: [{circle: [[2, 1.6], 0.4], color: 'yellow'}, {vector: [[4.6, 1.6], [3.0, 1.6]], label: '$4$', color: 'pink'}]}], {t: 'Towards the wall is positive: $u = 6$, $v = -4$.'}),
        b("Now the impulse is m times v minus u. That's nought point four times minus four minus six, which is nought point four times minus ten, so minus four.",
          [{math: R`I = 0.4(-4 - 6) = -4`, id: 's2'}, {highlight: 's2'}], {t: '$I = m(v - u) = 0.4(-4 - 6) = -4$.'}),
        b("So the impulse is four newton seconds, away from the wall. That makes sense: the wall pushed the ball back.",
          [{math: R`|I| = 4\ \text{N s, away from the wall}`, id: 's3'}, {box: 's3'}], {pause: 1.4}),
        b("And if the ball touched the wall for nought point nought five seconds, the average force was the impulse over the time: four over nought point nought five, which is eighty newtons.",
          [{math: R`F = \frac{4}{0.05} = 80\ \text{N}`, id: 's4'}], {t: 'If contact lasts $0.05$ s, the average force is $\\dfrac{4}{0.05} = 80$ N.'}),
        b("Your turn. A trolley of mass two kilograms moves at three metres per second. A constant force of four newtons acts against its motion for two seconds. Find its velocity afterwards.",
          [{clear: 'all'}, {try: 'Pause the video and try: a 2 kg trolley at 3 m s⁻¹; a 4 N force acts against its motion for 2 s. Find its velocity afterwards.', seconds: 25},
           {draw: [{seg: [[0, 1], [6, 1]], color: 'muted'}, {rect: [[2.2, 1], 1.6, 1], id: 'tr', color: 'blue', label: '$2$ kg'}, {vector: [[3, 2.6], [4.8, 2.6]], id: 'tv', color: 'yellow', label: '$3$'},
             {vector: [[2.2, 1.5], [0.8, 1.5]], id: 'tf', color: 'pink', label: '$4$ N'}]}]),
        b("The impulse is force times time, minus four times two, so minus eight. Then m v is the old momentum, six, plus minus eight, which is minus two. So v is minus one: it's now going backwards at one metre per second.",
          [{answer: R`2v = 2(3) + (-4)(2) = -2,\ \text{so } v = -1\ \text{m s}^{-1}`}, {fade: 'tv'}, {draw: {vector: [[3, 3.6], [2.4, 3.6]], id: 'tw', color: 'green', label: '$1$'}}], {pause: 1.4}),
        b("Here's the common mistake with the wall. Someone writes nought point four times four minus six, and gets minus nought point eight. They forgot that the ball comes back the other way, so its velocity is negative.",
          [{math: R`I = 0.4(4 - 6) = -0.8`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[5.2, 0.2], [5.2, 5.8]], color: 'white'}, {circle: [[2, 4], 0.4], color: 'yellow', fill: true}, {vector: [[2.6, 4], [4.6, 4]], label: '$+6$', color: 'yellow'},
             {vector: [[3.0, 2.2], [4.6, 2.2]], color: 'pink', dashed: true, label: '$+4$?'}, {vector: [[4.6, 1.2], [3.0, 1.2]], color: 'green', label: '$-4$'}]}]),
        b("So: impulse is the change in momentum, and for a constant force it's force times time.",
          [{text: 'Impulse $\\mathbf I = m\\mathbf v - m\\mathbf u = \\mathbf F t$, in N s', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 3: conservation of momentum */
    { part: 'Conservation of momentum', k: [1, 4], layout: 'split',
      figure: { view: [0, 10, 0, 7], axes: false, equal: true },
      beats: [
        b("Two ice skaters stand still, facing each other, and push off. One glides left and the other glides right. Before, the total momentum was zero. What is it afterwards?",
          [{title: 'Conservation of momentum'}, {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[3.6, 1], 1.2, 2.2], id: 'A', color: 'blue', label: '$A$'}, {rect: [[4.8, 1], 1, 1.8], id: 'B', color: 'pink', label: '$B$'}]}], {pause: 1}),
        b("Let's look at the moment they touch. A pushes on B. And by Newton's third law, B pushes back on A, just as hard, in the opposite direction.",
          [{draw: [{vector: [[5.8, 4], [7.6, 4]], id: 'fB', color: 'pink', label: '$F$'}, {vector: [[3.6, 4], [1.8, 4]], id: 'fA', color: 'blue', label: '$F$'}]}]),
        b("And here's the key. Those two forces act for exactly the same time, because they only act while the two are touching. So the impulses on A and B are equal and opposite.",
          [{math: R`I_A = -I_B`, id: 'i'}], {t: 'Equal forces for equal times, so $I_A = -I_B$.'}),
        b("So whatever momentum A gains, B loses. Add them up, and the total change in momentum is zero.",
          [{math: R`\Delta(m_Av_A) + \Delta(m_Bv_B) = 0`, id: 'd'}, {fade: 'fA'}, {fade: 'fB'},
           {animate: {id: 'A', to: {rect: [[0.6, 1], 1.2, 2.2]}, dur: 2.5}}, {animate: {id: 'B', to: {rect: [[8.3, 1], 1, 1.8]}, dur: 2.5}, at: 0.7}], {pause: 1}),
        b("That's the principle of conservation of momentum. If no outside impulse acts, the total momentum before a collision equals the total momentum after it.",
          [{clear: 'board'}, {text: 'Total momentum before $=$ total momentum after', tone: 'accent'},
           {math: R`m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2`, id: 'c'}, {box: 'c'}], {pause: 1.5, t: 'Total momentum before equals total momentum after: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$.'}),
        b("So for the skaters, the total is still zero afterwards. If the forty kilogram skater goes right at three metres per second, the sixty kilogram one must go left at two. Forty times three cancels sixty times two.",
          [{math: R`40(3) + 60(-2) = 0`, id: 'sk'}, {draw: [{vector: [[1.2, 3.7], [0.2, 3.7]], id: 'va', color: 'blue', label: '$2$'}, {vector: [[8.4, 3.3], [9.9, 3.3]], id: 'vb', color: 'pink', label: '$3$'},
            {label: [1.2, 0.5], id: 'ma', text: '$60$ kg'}, {label: [8.8, 0.5], id: 'mb', text: '$40$ kg'}]}], {t: '$40(3) + 60(-2) = 0$.'}),
        b("When can we use it? Whenever outside forces are absent, or too small to matter in the short time of the impact. Friction on smooth ice, for example, does almost nothing in a split second.",
          [{text: 'Needs no external impulse in that direction', tone: 'muted'}, {draw: [{vector: [[1.8, 1.5], [2.15, 1.5]], id: 'fa', color: 'orange'}, {vector: [[8.3, 1.5], [7.95, 1.5]], id: 'fb', color: 'orange'},
            {label: [5, 4.6], id: 'fl', text: 'friction: tiny', color: 'orange'}]}]),
        b("Now an example. Particle A, mass three kilograms, moves right at four metres per second. Particle B, mass two kilograms, moves left at one metre per second. They collide, and afterwards A moves right at one metre per second. Find B's velocity.",
          [{clear: 'all'}, {text: '$A$: $3$ kg, $4$ m s$^{-1}$ right. $B$: $2$ kg, $1$ m s$^{-1}$ left. After: $A$ moves right at $1$ m s$^{-1}$. Find $B$.', id: 'q'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[1, 1], 1.4, 1.6], id: 'A2', color: 'blue', label: '$3$'}, {rect: [[7, 1], 1.1, 1.3], id: 'B2', color: 'pink', label: '$2$'},
             {vector: [[1.7, 3.3], [3.7, 3.3]], id: 'uA', color: 'blue', label: '$4$'}, {vector: [[7.85, 3.0], [7.25, 3.0]], id: 'uB', color: 'pink', label: '$1$'}]}],
          {t: '$A$ ($3$ kg) moves right at $4$ m s$^{-1}$; $B$ ($2$ kg) moves left at $1$ m s$^{-1}$. After they collide, $A$ moves right at $1$ m s$^{-1}$. Find the velocity of $B$.'}),
        b("Take right as positive. So B's velocity before is minus one. That minus sign is the whole point.",
          [{math: R`u_A = 4,\quad u_B = -1`, id: 's1'}], {t: 'Right is positive: $u_A = 4$, $u_B = -1$.'}),
        b("Momentum before: three times four, plus two times minus one. That's twelve minus two, which is ten.",
          [{math: R`3(4) + 2(-1) = 10`, id: 's2'}], {t: 'Before: $3(4) + 2(-1) = 10$.'}),
        b("Momentum after: three times one, plus two v. Set them equal, so three plus two v equals ten.",
          [{math: R`3(1) + 2v = 10`, id: 's3'},
           {animate: {id: 'A2', to: {rect: [[3.6, 1], 1.4, 1.6]}, dur: 1.2}}, {animate: {id: 'B2', to: {rect: [[5, 1], 1.1, 1.3]}, dur: 1.2}, at: 0.35}], {t: 'After: $3(1) + 2v = 10$.'}),
        b("So two v is seven, and v is three point five. Positive, so B now moves right at three point five metres per second.",
          [{replace: 's3', math: R`2v = 7,\quad v = 3.5\ \text{m s}^{-1}`}, {box: 's3'},
           {animate: {id: 'A2', to: {rect: [[4.4, 1], 1.4, 1.6]}, dur: 2}}, {animate: {id: 'B2', to: {rect: [[8.4, 1], 1.1, 1.3]}, dur: 2}, at: 0.35},
           {fade: 'uA', at: 0.35}, {fade: 'uB', at: 0.35}, {draw: [{vector: [[4.85, 3.3], [5.35, 3.3]], color: 'blue', label: '$1$'}, {vector: [[8.3, 3.0], [9.9, 3.0]], color: 'pink', label: '$3.5$'}], at: 2.4}],
          {pause: 1.4, t: '$2v = 7$, so $v = 3.5$ m s$^{-1}$, to the right.'}),
        b("Let's check with impulses. B goes from minus one to three point five, so its impulse is two times four point five, which is nine. A goes from four to one, so its impulse is three times minus three, minus nine. Equal and opposite, just as Newton's third law says.",
          [{math: R`I_B = 2(3.5 + 1) = 9,\quad I_A = 3(1 - 4) = -9`, id: 's4'}], {pause: 1.2, t: '$I_B = 2(3.5 - (-1)) = 9$ and $I_A = 3(1 - 4) = -9$: equal and opposite.'}),
        b("Your turn. A particle of mass four kilograms moving at five metres per second hits a particle of mass one kilogram at rest. Afterwards the four kilogram particle moves on at three metres per second, the same way. Find the speed of the other particle, and the impulse on it.",
          [{clear: 'all'}, {try: 'Pause the video and try: 4 kg at 5 m s⁻¹ hits 1 kg at rest; afterwards the 4 kg moves on at 3 m s⁻¹. Find the speed of the 1 kg particle and the impulse on it.', seconds: 25},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[1, 1], 1.6, 1.6], id: 'A3', color: 'blue', label: '$4$'}, {rect: [[6, 1], 1, 1], id: 'B3', color: 'pink', label: '$1$'},
             {vector: [[1.8, 3.3], [4.3, 3.3]], id: 'u3', color: 'blue', label: '$5$'}]}]),
        b("Before, the momentum is twenty. After, it's twelve plus v. So v is eight metres per second, and the impulse on it is one times eight, which is eight newton seconds.",
          [{answer: R`20 = 12 + v,\ v = 8\ \text{m s}^{-1};\quad I = 8\ \text{N s}`}, {fade: 'u3'},
           {draw: [{vector: [[1.8, 3.3], [3.3, 3.3]], color: 'blue', label: '$3$', anchor: 'n'}, {vector: [[5.9, 2.4], [9.9, 2.4]], color: 'pink', label: '$8$', anchor: 'n'}]}], {pause: 1.4}),
        b("And the common mistake, from the example: writing B's velocity before as plus one, because it's moving at one metre per second. Then you get v equals five point five, which is wrong.",
          [{math: R`3(4) + 2(1) = 3(1) + 2v \Rightarrow v = 5.5`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[0, 1], [10, 1]], color: 'muted'}, {rect: [[1, 1], 1.4, 1.6], color: 'blue', label: '$3$'}, {rect: [[7, 1], 1.1, 1.3], color: 'pink', label: '$2$'},
             {vector: [[1.7, 3.3], [3.7, 3.3]], color: 'blue', label: '$4$'}, {vector: [[7.25, 3.0], [7.85, 3.0]], color: 'pink', dashed: true, label: '$+1$?', anchor: 'n'},
             {vector: [[7.85, 4.3], [7.25, 4.3]], color: 'green', label: '$-1$', anchor: 'n'}]}]),
        b("So: in a collision, the bodies get equal and opposite impulses, and that's why the total momentum doesn't change.",
          [{text: 'Equal and opposite impulses, so total momentum is conserved', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 4: coalescing */
    { part: 'When bodies coalesce', k: [4, 1], layout: 'split',
      figure: { view: [0, 10, 0, 7], axes: false, equal: true },
      beats: [
        b("Sometimes the two bodies stick together. A dart lands in a block, or two railway trucks couple up. What happens then?",
          [{title: 'Bodies that coalesce'}, {draw: [{seg: [[0, 1.6], [10, 1.6]], color: 'muted'}, {rect: [[0.4, 1.6], 2.6, 1.6], id: 'T1', color: 'blue', label: R`$6000$`}, {rect: [[5.6, 1.6], 2, 1.6], id: 'T2', color: 'pink', label: R`$4000$`}]}]),
        b("When bodies stick together, we say they coalesce. Afterwards they move as one body, with one common velocity. So there's just one unknown.",
          [{text: 'Coalesce: stick together and move with a common velocity $v$', tone: 'accent'},
           {draw: [{circle: [[1.5, 5.6], 0.4], id: 'm1', color: 'blue'}, {circle: [[4.5, 5.6], 0.4], id: 'm2', color: 'pink'}]},
           {animate: {id: 'm1', to: {circle: [[3.7, 5.6], 0.4]}, dur: 1.2}, at: 1.2}, {animate: {id: 'm1', to: {circle: [[5.2, 5.6], 0.4]}, dur: 1.6}, at: 2.5}, {animate: {id: 'm2', to: {circle: [[6.0, 5.6], 0.4]}, dur: 1.6}, at: 2.5},
           {draw: {vector: [[6.6, 5.6], [8, 5.6]], id: 'mv', color: 'green', label: '$v$'}, at: 4.2}]),
        b("The total momentum before equals the total mass times v afterwards.",
          [{math: R`m_1u_1 + m_2u_2 = (m_1 + m_2)v`, id: 'c'}, {box: 'c'}], {pause: 1.3, t: '$m_1u_1 + m_2u_2 = (m_1 + m_2)v$.'}),
        b("Here's an example. A truck of mass six thousand kilograms rolls at three metres per second into a truck of mass four thousand kilograms at rest, and they couple. Find their common speed.",
          [{clear: 'board'}, {text: 'A $6000$ kg truck at $3$ m s$^{-1}$ couples with a $4000$ kg truck at rest. Find their common speed.', id: 'q'}, {fade: 'm1'}, {fade: 'm2'}, {fade: 'mv'},
           {draw: {vector: [[1.7, 4], [3.7, 4]], id: 'u1', color: 'blue', label: '$3$'}}], {t: 'A $6000$ kg truck at $3$ m s$^{-1}$ couples with a $4000$ kg truck at rest.'}),
        b("Momentum before: six thousand times three, plus nothing for the truck at rest. That's eighteen thousand.",
          [{math: R`6000(3) + 4000(0) = 18000`, id: 's1'},
           {animate: {id: 'T1', to: {rect: [[3, 1.6], 2.6, 1.6]}, dur: 1.5}}, {animate: {id: 'u1', to: {vector: [[4.3, 4], [6.3, 4]]}, dur: 1.5}, at: 0.35}], {t: 'Before: $6000(3) + 0 = 18000$.'}),
        b("After, they move together: a mass of ten thousand at speed v. So ten thousand v equals eighteen thousand, and v is one point eight metres per second.",
          [{math: R`10000v = 18000,\quad v = 1.8\ \text{m s}^{-1}`, id: 's2'}, {box: 's2'},
           {animate: {id: 'T1', to: {rect: [[4.4, 1.6], 2.6, 1.6]}, dur: 2.2}}, {animate: {id: 'T2', to: {rect: [[7, 1.6], 2, 1.6]}, dur: 2.2}, at: 0.35},
           {fade: 'u1', at: 0.35}, {draw: {vector: [[5.6, 4], [6.8, 4]], color: 'green', label: '$1.8$'}, at: 2.6}], {pause: 1.4, t: '$10000v = 18000$, so $v = 1.8$ m s$^{-1}$.'}),
        b("What impulse did the coupling give the second truck? It went from rest to one point eight, so four thousand times one point eight: seven thousand two hundred newton seconds.",
          [{math: R`I = 4000(1.8 - 0) = 7200\ \text{N s}`, id: 's3'}], {t: '$I = 4000(1.8) = 7200$ N s.'}),
        b("Here's something worth noticing. Momentum is conserved, but kinetic energy isn't. Before, the kinetic energy was twenty-seven thousand joules. After, it's sixteen thousand two hundred.",
          [{clear: 'board'}, {math: R`\tfrac12(6000)(3^2) = 27000\ \text{J}`, id: 'e1'}, {math: R`\tfrac12(10000)(1.8^2) = 16200\ \text{J}`, id: 'e2'},
           {draw: [{rect: [[0.6, 4.2], 0.9, 2.7], id: 'kb', color: 'blue', fill: true}, {rect: [[2.3, 4.2], 0.9, 1.62], id: 'ka', color: 'pink', fill: true},
             {label: [1.05, 3.8], id: 'kbl', text: 'before'}, {label: [2.75, 3.8], id: 'kal', text: 'after'}]}], {t: 'Kinetic energy before: $\\tfrac12(6000)(3^2) = 27000$ J. After: $\\tfrac12(10000)(1.8^2) = 16200$ J.'}),
        b("So where did the rest go? Into the bang, the heat, and the bending of the couplings. That's why we always use momentum, not energy, for a collision.",
          [{text: 'Momentum is conserved; kinetic energy is lost', tone: 'good'}, {draw: [{rect: [[2.3, 5.82], 0.9, 1.08], id: 'kl', color: 'yellow', dashed: true}, {label: [3.4, 6.36], id: 'kll', text: 'heat, sound', anchor: 'e'}]}], {pause: 1.2}),
        b("Now the sign tells you the direction. A particle of mass nought point five kilograms moves right at four metres per second, and meets a particle of mass one point five kilograms moving left at two. They coalesce.",
          [{clear: 'all'}, {draw: [{seg: [[0, 1.6], [10, 1.6]], color: 'muted'}, {circle: [[2, 2.2], 0.6], id: 'P', color: 'blue', fill: true}, {circle: [[7.5, 2.4], 0.8], id: 'Q', color: 'pink', fill: true},
            {vector: [[2, 4], [4, 4]], id: 'pu', color: 'blue', label: '$4$'}, {vector: [[7.5, 4.4], [6.5, 4.4]], id: 'qu', color: 'pink', label: '$2$'}]}]),
        b("Right is positive. Before, the total is nought point five times four, plus one point five times minus two. That's two minus three, so minus one.",
          [{math: R`0.5(4) + 1.5(-2) = -1`, id: 't1'}], {t: '$0.5(4) + 1.5(-2) = -1$.'}),
        b("After, it's two v. So v is minus a half. They move off together to the left, at nought point five metres per second. The bigger momentum wins.",
          [{math: R`2v = -1,\quad v = -0.5`, id: 't2'}, {box: 't2'}, {fade: 'pu'}, {fade: 'qu'}, {animate: {id: 'P', to: {circle: [[6.1, 2.2], 0.6]}, dur: 1.2}},
           {animate: {id: 'P', to: {circle: [[5.3, 2.2], 0.6]}, dur: 1.6}, at: 1.9}, {animate: {id: 'Q', to: {circle: [[6.7, 2.4], 0.8]}, dur: 1.6}, at: 1.9},
           {draw: {vector: [[6.4, 4.4], [5.4, 4.4]], id: 'cv', color: 'green', label: '$0.5$'}, at: 3.6}], {pause: 1.3, t: '$2v = -1$, so $v = -0.5$: left at $0.5$ m s$^{-1}$.'}),
        b("Your turn. A bullet of mass nought point nought two kilograms, moving at three hundred metres per second, embeds itself in a block of mass one point nine eight kilograms, at rest on smooth ice. How fast do they move off?",
          [{clear: 'board'}, {try: 'Pause the video and try: a 0.02 kg bullet at 300 m s⁻¹ embeds in a 1.98 kg block at rest. Find their speed.', seconds: 20}, {clear: 'figure'},
           {draw: [{seg: [[0, 1.6], [10, 1.6]], color: 'muted'}, {circle: [[1.5, 2.4], 0.15], id: 'bu', color: 'yellow', fill: true}, {rect: [[5, 1.6], 2, 1.8], id: 'bk', color: 'blue', label: '$1.98$'},
             {vector: [[1.2, 3.4], [4.2, 3.4]], id: 'bv', color: 'yellow', label: '$300$'}]}]),
        b("Momentum before is nought point nought two times three hundred, which is six. The total mass after is two kilograms, so v is three metres per second.",
          [{answer: R`0.02(300) = 2v,\ v = 3\ \text{m s}^{-1}`}, {fade: 'bv'}, {animate: {id: 'bu', to: {circle: [[5.2, 2.4], 0.15]}, dur: 0.6}},
           {animate: {id: 'bu', to: {circle: [[6.35, 2.4], 0.15]}, dur: 1.4}, at: 1.1}, {animate: {id: 'bk', to: {rect: [[6.2, 1.6], 2, 1.8]}, dur: 1.4}, at: 1.1},
           {draw: {vector: [[6.6, 4.2], [8.4, 4.2]], color: 'green', label: '$3$'}, at: 2.6}], {pause: 1.4}),
        b("The mistake to avoid: adding speeds and ignoring direction. For the two particles, that gives two plus three, five, over two, and a speed of two point five. Wrong size, and wrong direction.",
          [{math: R`0.5(4) + 1.5(2) = 2v \Rightarrow v = 2.5`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{seg: [[0, 1.6], [10, 1.6]], color: 'muted'}, {circle: [[5.3, 2.2], 0.6], color: 'blue', fill: true}, {circle: [[6.7, 2.4], 0.8], color: 'pink', fill: true},
             {vector: [[5.4, 4.2], [7.9, 4.2]], color: 'pink', dashed: true, label: '$2.5$?'}, {vector: [[6.4, 5.4], [5.4, 5.4]], color: 'green', label: '$0.5$'}]}]),
        b("So: bodies that coalesce share one velocity, and the total momentum tells you what it is.",
          [{text: 'Coalescing: $m_1u_1 + m_2u_2 = (m_1 + m_2)v$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 5: vectors */
    { part: 'Momentum and impulse as vectors', k: [2, 0], layout: 'split',
      figure: { view: [-1.6, 2.6, -1, 2.2], axes: true, grid: true, equal: true },
      beats: [
        b("A footballer volleys a ball that's flying across in front of them. The kick doesn't just change the ball's speed. It changes its direction too. So how do we handle that?",
          [{title: 'Momentum and impulse as vectors'}, {draw: [{seg: [[-1.4, 0.4], [0.2, 0.4]], arrow: true, id: 'p0', color: 'blue'}, {point: [0.2, 0.4], id: 'kk', color: 'yellow', label: 'kick', anchor: 'sw'},
            {vector: [[0.2, 0.4], [1.0, 1.9]], id: 'p1', color: 'green'}]}]),
        b("In two dimensions, velocity, momentum and impulse are all vectors, with an i part and a j part. And the same law holds: the impulse is m v minus m u.",
          [{math: R`\mathbf I = m\mathbf v - m\mathbf u`, id: 'I'}], {t: '$\\mathbf I = m\\mathbf v - m\\mathbf u$, with $\\mathbf i$ and $\\mathbf j$ components.'}),
        b("Why does it still work? Because Newton's second law works in each direction on its own. The i parts of the force change the i parts of the momentum, and the same for j.",
          [{text: 'It holds for the $\\mathbf i$ parts and the $\\mathbf j$ parts separately', tone: 'muted'},
           {draw: [{vector: [[0.2, 0.4], [1.0, 0.4]], id: 'ci', color: 'orange', dashed: true, label: R`$\mathbf i$`, anchor: 's'}, {vector: [[1.0, 0.4], [1.0, 1.9]], id: 'cj', color: 'orange', dashed: true, label: R`$\mathbf j$`, anchor: 'e'}]}]),
        b("It's handy to turn it round: the new momentum is the old momentum plus the impulse. That's a triangle of vectors.",
          [{math: R`m\mathbf v = m\mathbf u + \mathbf I`, id: 'tri'}, {box: 'tri'}], {pause: 1.2, t: '$m\\mathbf v = m\\mathbf u + \\mathbf I$.'}),
        b("Here's one. A particle of mass nought point two five kilograms has velocity eight i minus two j. It gets an impulse of minus three i plus two j newton seconds. Find its new velocity and its speed.",
          [{clear: 'board'}, {text: 'A $0.25$ kg particle with velocity $(8\\mathbf i - 2\\mathbf j)$ m s$^{-1}$ receives an impulse $(-3\\mathbf i + 2\\mathbf j)$ N s. Find its new velocity and speed.', id: 'q'},
           {fade: 'p0'}, {fade: 'p1'}, {fade: 'kk'}, {fade: 'ci'}, {fade: 'cj'}, {math: R`m = 0.25,\quad \mathbf u = 8\mathbf i - 2\mathbf j,\quad \mathbf I = -3\mathbf i + 2\mathbf j`, id: 'gv'}],
          {t: 'A $0.25$ kg particle with velocity $(8\\mathbf i - 2\\mathbf j)$ m s$^{-1}$ receives an impulse $(-3\\mathbf i + 2\\mathbf j)$ N s.'}),
        b("First, the old momentum. Mass times velocity: nought point two five times eight i minus two j, which is two i minus a half j.",
          [{math: R`m\mathbf u = 0.25(8\mathbf i - 2\mathbf j) = 2\mathbf i - 0.5\mathbf j`, id: 's1'}, {draw: {vector: [[0, 0], [2, -0.5]], id: 'mu', color: 'blue', label: R`$m\mathbf u$`}}],
          {t: '$m\\mathbf u = 0.25(8\\mathbf i - 2\\mathbf j) = 2\\mathbf i - 0.5\\mathbf j$.'}),
        b("Now add the impulse, nose to tail. Two i minus a half j, plus minus three i plus two j, gives minus i plus one and a half j.",
          [{math: R`m\mathbf v = (2\mathbf i - 0.5\mathbf j) + (-3\mathbf i + 2\mathbf j) = -\mathbf i + 1.5\mathbf j`, id: 's2'},
           {draw: [{vector: [[2, -0.5], [-1, 1.5]], id: 'imp', color: 'orange', label: R`$\mathbf I$`}, {vector: [[0, 0], [-1, 1.5]], id: 'mv', color: 'green', label: R`$m\mathbf v$`}]}],
          {t: '$m\\mathbf v = (2\\mathbf i - 0.5\\mathbf j) + (-3\\mathbf i + 2\\mathbf j) = -\\mathbf i + 1.5\\mathbf j$.'}),
        b("That's the new momentum. To get the velocity, divide by the mass, nought point two five. That's the same as multiplying by four: minus four i plus six j.",
          [{math: R`\mathbf v = 4(-\mathbf i + 1.5\mathbf j) = -4\mathbf i + 6\mathbf j`, id: 's3'}, {highlight: 'mv'}], {t: '$\\mathbf v = \\dfrac{-\\mathbf i + 1.5\\mathbf j}{0.25} = -4\\mathbf i + 6\\mathbf j$.'}),
        b("And its speed is the size of that vector: the square root of sixteen plus thirty-six, root fifty-two, about seven point two one metres per second.",
          [{math: R`|\mathbf v| = \sqrt{4^2 + 6^2} = \sqrt{52} \approx 7.21\ \text{m s}^{-1}`, id: 's4'}, {box: 's4'}], {pause: 1.4, t: 'Speed $= \\sqrt{4^2 + 6^2} = \\sqrt{52} \\approx 7.21$ m s$^{-1}$.'}),
        b("Look at the picture. The impulse swung the momentum right round, from pointing right and a little down, to pointing up and to the left.",
          [{highlight: 'imp'}], {pause: 1}),
        b("And if a constant force acts for a time, the impulse is still force times time, as a vector. A force of two i minus j newtons for three seconds gives an impulse of six i minus three j.",
          [{clear: 'board'}, {math: R`\mathbf I = \mathbf Ft = 3(2\mathbf i - \mathbf j) = 6\mathbf i - 3\mathbf j`, id: 'ft'}], {t: '$\\mathbf I = \\mathbf F t = 3(2\\mathbf i - \\mathbf j) = 6\\mathbf i - 3\\mathbf j$ N s.'}),
        b("Your turn. A particle of mass two kilograms changes velocity from three i plus j, to minus i plus four j. Find the impulse on it, and its magnitude.",
          [{clear: 'all'}, {try: 'Pause the video and try: a 2 kg particle changes velocity from (3i + j) to (−i + 4j) m s⁻¹. Find the impulse and its magnitude.', seconds: 25}]),
        b("The impulse is two times the change in velocity. The change is minus four i plus three j, so the impulse is minus eight i plus six j. Its magnitude is root of sixty-four plus thirty-six, which is ten newton seconds.",
          [{answer: R`\mathbf I = 2(-4\mathbf i + 3\mathbf j) = -8\mathbf i + 6\mathbf j,\ |\mathbf I| = 10\ \text{N s}`}], {pause: 1.4}),
        b("Here's the mistake to watch for. In the example, someone adds the impulse straight onto the velocity: eight i minus two j, plus minus three i plus two j, gives five i. But impulse changes momentum, not velocity. You have to go through m first.",
          [{math: R`\mathbf v = \mathbf u + \mathbf I = 5\mathbf i`, id: 'bad'}, {strike: 'bad'}]),
        b("So: in two dimensions, work with vectors. The new momentum is the old momentum plus the impulse.",
          [{text: 'In 2D: $m\\mathbf v = m\\mathbf u + \\mathbf I$, component by component', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] },

    /* Part 6: collisions in two dimensions */
    { part: 'Collisions in two dimensions', k: [2, 1, 4], layout: 'split',
      figure: { view: [-1.5, 6.5, -4, 4.4], axes: true, grid: true, equal: true },
      beats: [
        b("Two pucks glide across the ice and clip each other. They fly off at angles. Can we still predict where they go?",
          [{title: 'Collisions in two dimensions'}, {draw: [{circle: [[0, 0], 0.3], id: 'pA', color: 'blue'}, {circle: [[3, -0.6], 0.3], id: 'pB', color: 'pink'}]},
           {animate: {id: 'pA', to: {circle: [[2.412, -0.482], 0.3]}, dur: 1.4}, at: 0.8}, {animate: {id: 'pA', to: {circle: [[2.812, 0.318], 0.3]}, dur: 1.4}, at: 2.3},
           {animate: {id: 'pB', to: {circle: [[4.6, -1.8], 0.3]}, dur: 1.4}, at: 2.3}]),
        b("Yes, because momentum is conserved as a vector. The total i momentum before equals the total i momentum after, and the same for j. That's two equations for the price of one.",
          [{math: R`m_1\mathbf u_1 + m_2\mathbf u_2 = m_1\mathbf v_1 + m_2\mathbf v_2`, id: 'c'}, {box: 'c'}], {pause: 1.3, t: '$m_1\\mathbf u_1 + m_2\\mathbf u_2 = m_1\\mathbf v_1 + m_2\\mathbf v_2$, in $\\mathbf i$ and in $\\mathbf j$.'}),
        b("And it's true for the same reason as before: during the contact, the two impulses are equal and opposite vectors, so they cancel.",
          [{math: R`\mathbf I_A = -\mathbf I_B`, id: 'ii'}], {t: '$\\mathbf I_A = -\\mathbf I_B$.'}),
        b("Here's an example. Particle A, of mass two kilograms, moves with velocity five i minus j. It hits particle B, also two kilograms, which is at rest. Afterwards, A moves with velocity i plus two j. Find B's velocity.",
          [{clear: 'board'}, {text: '$A$ ($2$ kg) at $(5\\mathbf i - \\mathbf j)$ hits $B$ ($2$ kg) at rest. After: $\\mathbf v_A = \\mathbf i + 2\\mathbf j$. Find $\\mathbf v_B$.', id: 'q'},
           {fade: 'pA'}, {fade: 'pB'}, {draw: {vector: [[0, 0], [5, -1]], id: 'uA', color: 'blue', label: R`$\mathbf u_A$`, anchor: 'n'}}],
          {t: '$A$ ($2$ kg, velocity $5\\mathbf i - \\mathbf j$) hits $B$ ($2$ kg, at rest). Afterwards $A$ has velocity $\\mathbf i + 2\\mathbf j$. Find the velocity of $B$.'}),
        b("Momentum before: just A's. Two times five i minus j, which is ten i minus two j.",
          [{math: R`2(5\mathbf i - \mathbf j) = 10\mathbf i - 2\mathbf j`, id: 's1'}], {t: 'Before: $2(5\\mathbf i - \\mathbf j) = 10\\mathbf i - 2\\mathbf j$.'}),
        b("Momentum after: two times i plus two j, plus two v. Set them equal.",
          [{math: R`2(\mathbf i + 2\mathbf j) + 2\mathbf v = 10\mathbf i - 2\mathbf j`, id: 's2'}, {draw: {vector: [[0, 0], [1, 2]], id: 'vA', color: 'green', label: R`$\mathbf v_A$`}}],
          {t: 'After: $2(\\mathbf i + 2\\mathbf j) + 2\\mathbf v = 10\\mathbf i - 2\\mathbf j$.'}),
        b("So two v is ten i minus two j, take away two i plus four j. That's eight i minus six j. Halve it, and v is four i minus three j.",
          [{math: R`2\mathbf v = 8\mathbf i - 6\mathbf j,\quad \mathbf v = 4\mathbf i - 3\mathbf j`, id: 's3'}, {box: 's3'}, {draw: {vector: [[0, 0], [4, -3]], id: 'vB', color: 'pink', label: R`$\mathbf v_B$`, anchor: 'sw'}}],
          {pause: 1.4, t: '$2\\mathbf v = 8\\mathbf i - 6\\mathbf j$, so $\\mathbf v = 4\\mathbf i - 3\\mathbf j$.'}),
        b("B's speed is root of sixteen plus nine, which is five metres per second. A went off up and to the left of its old path, and B went down and to the right. Their momenta still add up to what A had at the start.",
          [{math: R`|\mathbf v_B| = \sqrt{16 + 9} = 5\ \text{m s}^{-1}`, id: 's4'}, {highlight: 'uA'}], {pause: 1.2, t: '$|\\mathbf v_B| = \\sqrt{4^2 + 3^2} = 5$ m s$^{-1}$.'}),
        b("Let's check with impulses. B's impulse is two times four i minus three j: eight i minus six j. A's impulse is two times the change, minus four i plus three j: minus eight i plus six j. Equal and opposite.",
          [{clear: 'board'}, {math: R`\mathbf I_B = 8\mathbf i - 6\mathbf j,\quad \mathbf I_A = -8\mathbf i + 6\mathbf j`, id: 'ck'}], {pause: 1.2, t: '$\\mathbf I_B = 2(4\\mathbf i - 3\\mathbf j) = 8\\mathbf i - 6\\mathbf j$ and $\\mathbf I_A = 2(-4\\mathbf i + 3\\mathbf j) = -8\\mathbf i + 6\\mathbf j$.'}),
        b("Now coalescing in two dimensions. Particle P, mass three kilograms, velocity two i plus j, meets particle Q, mass one kilogram, velocity minus two i plus five j. They coalesce. Find their common velocity.",
          [{clear: 'all'}, {text: '$P$: $3$ kg, $(2\\mathbf i + \\mathbf j)$. $Q$: $1$ kg, $(-2\\mathbf i + 5\\mathbf j)$. They coalesce. Find $\\mathbf v$.', id: 'q2'},
           {draw: [{vector: [[0, 0], [3, 1.5]], id: 'mP', color: 'blue', label: R`$3\mathbf u_P$`, anchor: 'se'}, {vector: [[3, 1.5], [2, 4]], id: 'mQ', color: 'pink', label: R`$\mathbf u_Q$`, anchor: 'e'}, {label: [4.4, -3.5], id: 'hs', text: 'half size', color: 'muted', anchor: 'c'}]}],
          {t: '$P$ ($3$ kg, $2\\mathbf i + \\mathbf j$) and $Q$ ($1$ kg, $-2\\mathbf i + 5\\mathbf j$) coalesce. Find their common velocity.'}),
        b("Total momentum: three times two i plus j is six i plus three j. Add minus two i plus five j, and we get four i plus eight j.",
          [{math: R`3(2\mathbf i + \mathbf j) + (-2\mathbf i + 5\mathbf j) = 4\mathbf i + 8\mathbf j`, id: 't1'}, {draw: {vector: [[0, 0], [2, 4]], id: 'mT', color: 'green', label: R`$4\mathbf i + 8\mathbf j$`, anchor: 'w'}}], {t: '$3(2\\mathbf i + \\mathbf j) + (-2\\mathbf i + 5\\mathbf j) = 4\\mathbf i + 8\\mathbf j$.'}),
        b("Divide by the total mass, four. The common velocity is i plus two j.",
          [{math: R`\mathbf v = \frac{4\mathbf i + 8\mathbf j}{4} = \mathbf i + 2\mathbf j`, id: 't2'}, {box: 't2'}, {highlight: 'mT'}], {pause: 1.4, t: '$\\mathbf v = \\dfrac{4\\mathbf i + 8\\mathbf j}{4} = \\mathbf i + 2\\mathbf j$.'}),
        b("Your turn. Particle A, of mass one kilogram, has velocity six i plus two j. It coalesces with particle B, of mass two kilograms, with velocity minus three i plus j. Find the common velocity and the speed.",
          [{clear: 'board'}, {try: 'Pause the video and try: A (1 kg, 6i + 2j) coalesces with B (2 kg, −3i + j). Find the common velocity and the speed.', seconds: 25}, {clear: 'figure'},
           {draw: [{vector: [[0, 0], [3, 1]], id: 'mA', color: 'blue', label: R`$\mathbf u_A$`, anchor: 'se'}, {vector: [[3, 1], [0, 2]], id: 'mB', color: 'pink', label: R`$2\mathbf u_B$`, anchor: 'n'}, {label: [4.4, -3.5], id: 'hs', text: 'half size', color: 'muted', anchor: 'c'}]}]),
        b("The total momentum is six i plus two j, plus minus six i plus two j, which is four j. Divide by three: the common velocity is four thirds j, so the speed is four thirds, about one point three three metres per second.",
          [{answer: R`\mathbf v = \tfrac43\mathbf j,\ \text{speed} \approx 1.33\ \text{m s}^{-1}`}, {draw: {vector: [[0, 0], [0, 2]], id: 'mT', color: 'green', label: R`$4\mathbf j$`, anchor: 'w'}}], {pause: 1.4}),
        b("The common slip here: dividing by one mass instead of the total. After coalescing, the moving body has the mass of both.",
          [{math: R`\mathbf v = \frac{4\mathbf i + 8\mathbf j}{3}`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
           {draw: [{vector: [[0, 0], [1.333, 2.667]], color: 'pink', dashed: true, label: R`$\div 3$?`, anchor: 'e'}, {vector: [[0, 0], [1, 2]], color: 'green', label: R`$\mathbf v = \mathbf i + 2\mathbf j$`, anchor: 'w'}]}]),
        b("So: in two dimensions, conserve momentum as a vector, in i and in j at the same time.",
          [{text: 'Conserve momentum in $\\mathbf i$ and in $\\mathbf j$', id: 'k', tone: 'accent'}, {box: 'k'}], {pause: 1.5})
      ] }
  ] };
})();
