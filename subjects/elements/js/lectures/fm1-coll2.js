/* Elements lecture: Elastic collisions in two dimensions (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-coll2",
 "viz": [
  "wall",
  {
   "a": 60,
   "e": 0.5
  }
 ],
 "hook": "So today, we're going to see what happens when things collide at an angle, like a snooker ball off a cushion, or two balls glancing off each other. And by the end, you'll be able to find the speed and direction after an oblique impact, the energy lost, and follow a ball as it bounces off one wall and then another. Have a look at the ball and the wall on the board. Here's the whole secret: we split the velocity into two parts, and only one of them is affected by the impact.",
 "ideas": [
  "So which part doesn't change? The wall is smooth, so it can't push along itself. There's no friction. That means the component of the velocity parallel to the wall is exactly the same after the impact as before.",
  "And the other part? The component perpendicular to the wall reverses, and gets multiplied by e. So if the ball hits the wall at five metres per second straight in, with e equals a half, it comes off at two and a half. Then put the two parts back together with Pythagoras.",
  "Here's a neat shortcut for the direction. If the ball meets the wall at angle alpha, and leaves at angle beta, both measured from the wall, then tan beta equals e tan alpha. Since e is at most one, beta is never bigger than alpha. So the ball always comes off at a flatter angle, unless e is one.",
  "What about two smooth spheres? The impulse between them acts along the line joining their centres. So along that line, use conservation of momentum and Newton's law of restitution, just like in one dimension. And perpendicular to the line of centres, each sphere's velocity component doesn't change at all.",
  "Once you've got the new components, put each velocity back together. The speed comes from Pythagoras, and the direction from trigonometry. The deflection is the angle between the old direction and the new one. Draw a quick sketch, so you know which angle the question wants.",
  "So where does kinetic energy go missing? Only through the components that change. The parallel parts keep their speed, so they keep their energy. To find the loss, work out the kinetic energy before and after from the full speeds, and subtract.",
  "In vector form, the line of centres, or the direction straight into the wall, is given as a unit vector, n hat. Then the scalar product, v dot n hat, gives the size of the component along it. Take that part away from v, and what's left is the part that doesn't change. Then reverse the part along n hat, multiply it by e, and add the two back together.",
  "And successive impacts? Just apply the rule at each wall in turn. Here's a lovely result. Bounce off two walls at right angles, and each component gets reversed once and multiplied by that wall's e. So with e equals one, the ball heads back exactly parallel to the way it came in."
 ],
 "examples": [
  {
   "q": "A smooth ball hits a smooth wall at $10$ m s$^{-1}$, moving at $60^\\circ$ to the wall, with $e = 0.5$. Find its speed after impact.",
   "steps": [
    "\\text{parallel: } 10\\cos 60^\\circ = 5 \\text{ (unchanged)}",
    "\\text{perpendicular: } 0.5 \\times 10\\sin 60^\\circ = 4.33",
    "\\text{speed} = \\sqrt{5^2 + 4.33^2} = 6.61 \\text{ m s}^{-1}"
   ],
   "a": "6.61\\text{ m s}^{-1}",
   "say": [
    "Split the velocity. The part along the wall is ten cos sixty, five, and that doesn't change.",
    "The part into the wall is ten sin sixty, about eight point six six. It reverses and halves: about four point three three.",
    "Put them back together: the square root of five squared plus four point three three squared, about six point six one metres per second."
   ]
  },
  {
   "q": "For the same impact, find the angle between the ball’s new path and the wall.",
   "steps": [
    "\\tan\\beta = \\dfrac{4.33}{5}",
    "\\beta = 40.9^\\circ"
   ],
   "a": "40.9^\\circ",
   "say": [
    "The new path makes an angle beta with the wall, where tan beta is the perpendicular part over the parallel part: four point three three over five.",
    "So beta is about forty point nine degrees, flatter than the sixty it came in at."
   ]
  },
  {
   "q": "A ball with velocity $(4\\mathbf i - 3\\mathbf j)$ m s$^{-1}$ hits a smooth wall lying along the $x$-axis, with $e = \\frac23$. Find its velocity after impact.",
   "steps": [
    "\\text{The } \\mathbf i \\text{ component, along the wall, is unchanged: } 4",
    "\\text{The } \\mathbf j \\text{ component reverses and is multiplied by } \\tfrac23 \\text{, giving } 2",
    "4\\mathbf i + 2\\mathbf j"
   ],
   "a": "(4\\mathbf i + 2\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "The wall lies along the x-axis, so the i part, along the wall, stays as four.",
    "The j part, minus three, reverses and is multiplied by two thirds, so it becomes plus two.",
    "So the new velocity is four i plus two j."
   ]
  },
  {
   "q": "In the impact where a ball of mass $0.4$ kg hits a smooth wall at $10$ m s$^{-1}$, at $60^\\circ$ to the wall, with $e = 0.5$, find the kinetic energy lost.",
   "steps": [
    "\\text{perpendicular: } 10\\sin 60^\\circ = 8.660 \\to 4.330;\\ \\text{parallel } 5 \\text{ unchanged}",
    "\\text{KE lost} = \\tfrac12(0.4)(8.660^2 - 4.330^2)",
    "= 0.2(75 - 18.75) = 11.25 \\text{ J}"
   ],
   "a": "11.25\\text{ J}",
   "say": [
    "Only the perpendicular part changes: from eight point six six to four point three three. The parallel part keeps its five.",
    "So the energy lost is a half times nought point four, times the difference of the squares of the perpendicular parts.",
    "That's nought point two times, seventy-five minus eighteen point seven five, which is eleven point two five joules."
   ]
  },
  {
   "q": "Smooth spheres $A$ ($2$ kg) and $B$ ($1$ kg), of equal radius, collide. Before impact $A$ has velocity $(4\\mathbf i + 3\\mathbf j)$ m s$^{-1}$ and $B$ is at rest, and the line of centres is parallel to $\\mathbf i$. Given $e = 0.5$, find their velocities after impact.",
   "steps": [
    "\\text{Along } \\mathbf i: \\ 2(4) = 2a + b,\\quad b - a = 0.5 \\times 4 = 2",
    "8 = 3a + 2 \\Rightarrow a = 2,\\ b = 4",
    "\\mathbf j \\text{ parts unchanged: } \\mathbf v_A = 2\\mathbf i + 3\\mathbf j,\\ \\mathbf v_B = 4\\mathbf i"
   ],
   "a": "\\mathbf v_A = (2\\mathbf i + 3\\mathbf j),\\ \\mathbf v_B = 4\\mathbf i \\text{ m s}^{-1}",
   "say": [
    "Along the line of centres, the i direction, use momentum, eight equals two a plus b, and restitution, b minus a equals two.",
    "Substitute: eight equals three a plus two, so a is two and b is four.",
    "Across the line of centres nothing changes, so A keeps its three j and B stays with none: A is two i plus three j, and B is four i."
   ]
  },
  {
   "q": "A smooth sphere with velocity $(5\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ hits a smooth fixed wall. The unit vector $\\hat{\\mathbf n} = \\frac15(3\\mathbf i - 4\\mathbf j)$ is perpendicular to the wall, pointing into it, and $e = 0.5$. Find the velocity after impact.",
   "steps": [
    "\\mathbf v \\cdot \\hat{\\mathbf n} = \\tfrac15(15 - 8) = 1.4",
    "\\text{perpendicular part } 1.4\\hat{\\mathbf n} = 0.84\\mathbf i - 1.12\\mathbf j;\\ \\text{parallel part } 4.16\\mathbf i + 3.12\\mathbf j",
    "\\text{after: } (4.16\\mathbf i + 3.12\\mathbf j) - 0.5(0.84\\mathbf i - 1.12\\mathbf j)",
    "= 3.74\\mathbf i + 3.68\\mathbf j"
   ],
   "a": "(3.74\\mathbf i + 3.68\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "The scalar product with n hat gives the component into the wall: fifteen minus eight, over five, which is one point four.",
    "So the perpendicular part is one point four n hat, nought point eight four i minus one point one two j. Take that from v, and the parallel part is four point one six i plus three point one two j.",
    "After the impact, the parallel part stays, and the perpendicular part reverses and halves.",
    "So the new velocity is three point seven four i plus three point six eight j."
   ]
  },
  {
   "q": "A ball moving with velocity $(3\\mathbf i + 4\\mathbf j)$ m s$^{-1}$ hits a smooth wall perpendicular to $\\mathbf i$, then a smooth wall perpendicular to $\\mathbf j$, with $e = 0.5$ at each. Find its final velocity and speed.",
   "steps": [
    "\\text{First wall: } \\mathbf i \\text{ part reverses and halves: } -1.5\\mathbf i + 4\\mathbf j",
    "\\text{Second wall: } \\mathbf j \\text{ part reverses and halves: } -1.5\\mathbf i - 2\\mathbf j",
    "\\text{speed} = \\sqrt{1.5^2 + 2^2} = 2.5 \\text{ m s}^{-1}"
   ],
   "a": "(-1.5\\mathbf i - 2\\mathbf j),\\ 2.5\\text{ m s}^{-1}",
   "say": [
    "At the first wall, only the i part changes: it reverses and halves, to minus one point five.",
    "At the second wall, the j part reverses and halves, to minus two.",
    "So it ends up at minus one point five i minus two j, exactly opposite to how it started, at two point five metres per second, half the speed."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each (js/vx/build.js plays them in order). */
(function () {
  var floor = {id: 'wl', seg: [[-5, 0], [5, 0]], color: 'white'};
  function sph(id, x, y, name, color) { return [{id: id, circle: [[x, y], 0.6], color: color || 'blue'}, {id: id + 'n', label: [x, y], text: '$' + name + '$'}]; }
  function go(id, x, y, at, dur) { return [{animate: {id: id, to: {circle: [[x, y], 0.6]}, dur: dur || 1.5}, at: at}, {animate: {id: id + 'n', to: {label: [x, y]}, dur: dur || 1.5}, at: at}]; }

  EL.lec.specs['fm1-coll2'].video = { asks: 2, scenes: [

    { part: 'A smooth wall: the two components', k: [0, 1], layout: 'split', figure: {view: [-5, 5, -2, 6], equal: true}, beats: [
      { say: "So today, we're going to take collisions off the straight line, and let things hit at an angle. And by the end, you'll be able to find the speed and direction of a sphere after it strikes a wall or another sphere obliquely, and the energy it loses.",
        do: [{title: 'Oblique impact'}, {draw: floor}] },
      { say: "Think of a snooker ball hitting the cushion at an angle. It doesn't come straight back. It goes off at a new angle, a bit slower. So what decides that new direction?",
        do: [{draw: [{id: 'in', seg: [[-4, 6], [0, 0]], arrow: true, color: 'yellow'}, {id: 'out', seg: [[0, 0], [4, 3]], arrow: true, color: 'green'}]}] },
      { say: "The key word is smooth. A smooth wall has no friction, so the only force it can give the ball is straight out of the wall, perpendicular to it.",
        do: [{text: 'Smooth: the wall pushes only perpendicular to itself.', id: 's', tone: 'accent'}, {draw: {id: 'R', vector: [[0, 0], [0, 2.4]], label: '$R$', color: 'pink'}}] },
      { say: "So split the velocity into two parts: one along the wall, and one into the wall. We'll treat them completely separately.",
        do: [{fade: 'out'}, {draw: [{id: 'ip', vector: [[-4, 6], [0, 6]], label: '$u_{\\parallel}$', color: 'blue', dashed: true}, {id: 'iq', vector: [[0, 6], [0, 0.1]], label: '$u_{\\perp}$', color: 'orange', dashed: true}]}] },
      { say: "Along the wall, there's no force at all. No force means no impulse, and no impulse means no change. So the component parallel to the wall is unchanged.",
        t: "Parallel to the wall: no force, so the component is unchanged.",
        do: [{math: 'v_{\\parallel} = u_{\\parallel}', id: 'p'}, {box: 'p'}], pause: 1.2 },
      { say: "Into the wall, it's just like a direct impact with a fixed wall. The component reverses and is multiplied by e.",
        t: "Perpendicular to the wall: reversed and multiplied by $e$.",
        do: [{math: 'v_{\\perp} = e\\,u_{\\perp} \\text{ (reversed)}', id: 'q'}, {box: 'q'}], pause: 1.2 },
      { say: "Put them back together, and you've got the velocity after the impact. Watch the parallel part stay the same while the perpendicular part shrinks and flips.",
        do: [{draw: [{id: 'op', vector: [[0, 0], [4, 0]], label: '$u_{\\parallel}$', color: 'blue', dashed: true}, {id: 'oq', vector: [[4, 0], [4, 3]], label: '$e\\,u_{\\perp}$', color: 'orange', dashed: true}, {id: 'o2', seg: [[0, 0], [4, 3]], arrow: true, color: 'green'}]}] },
      { say: "Here's an example. A sphere hits a smooth wall with velocity components four metres per second along the wall and six into it. e is a half. Find its speed after the impact, and the angle it makes with the wall.",
        t: "Components: $4$ along the wall, $6$ into it; $e = 0.5$. Find the speed after and the angle with the wall.",
        do: [{clear: 'board'}, {text: '$4$ along the wall, $6$ into it, $e = 0.5$. Speed and angle after?', id: 'ex'}] },
      { say: "Along the wall, the four stays four.",
        do: [{math: 'v_{\\parallel} = 4', id: 'e1'}] },
      { say: "Into the wall, the six becomes a half of six, three, now coming out of the wall.",
        t: "$v_{\\perp} = 0.5 \\times 6 = 3$, away from the wall.",
        do: [{math: 'v_{\\perp} = 0.5 \\times 6 = 3', id: 'e2'}] },
      { say: "Speed: Pythagoras, root of four squared plus three squared, which is five metres per second.",
        t: "Speed $= \\sqrt{4^2 + 3^2} = 5$ m s$^{-1}$.",
        do: [{math: 'v = \\sqrt{4^2 + 3^2} = 5', id: 'e3'}] },
      { say: "Angle with the wall: tan of it is three over four, so it's thirty-six point nine degrees.",
        t: "$\\tan\\beta = \\frac34$, so $\\beta = 36.9^\\circ$.",
        do: [{math: '\\tan\\beta = \\tfrac34 \\Rightarrow \\beta = 36.9^\\circ', id: 'e4'}, {box: 'e4'}, {draw: {id: 'ang', angle: [[3, 0], [0, 0], [4, 3]], label: '$\\beta$'}}], pause: 1.4 },
      { say: "Your turn. A sphere moving at ten metres per second hits a smooth wall. Its components are eight along the wall and six into it, and e is two thirds. Find its velocity components after impact, and its speed.",
        t: "Your turn: $8$ along the wall, $6$ into it, $e = \\frac23$. Find the components after and the speed.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: components $8$ along the wall and $6$ into it, $e = \\tfrac23$. Find the components after impact, and the speed.', seconds: 30}] },
      { say: "Eight along the wall, unchanged. Two thirds of six, four, out of the wall. So the speed is root of sixty-four plus sixteen, root eighty, about eight point nine four metres per second.",
        t: "$8$ along, $4$ out; speed $\\sqrt{80} = 4\\sqrt5 \\approx 8.94$ m s$^{-1}$.",
        do: [{answer: '$8$ and $4$; speed $\\sqrt{80} \\approx 8.94$ m s$^{-1}$'}], pause: 1.4 },
      { say: "The classic slip is to multiply the whole speed by e: a half of the speed. But the wall can't touch the parallel part. Only the perpendicular part changes.",
        do: [{title: 'Watch out'}, {math: 'v = e \\times u', id: 'x'}, {strike: 'x'}, {math: 'v_{\\parallel} = u_{\\parallel},\\quad v_{\\perp} = e\\,u_{\\perp}', id: 'xr'}] },
      { say: "So: at a smooth wall, the part along the wall stays the same, and the part into the wall reverses and is multiplied by e.",
        do: [{text: 'Smooth wall: parallel unchanged; perpendicular reversed, times $e$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'The angle rule', k: [2], layout: 'split', figure: {view: [-5, 5, -1, 5], equal: true}, beats: [
      { say: "Exam questions often give you angles rather than components. So is there a quick rule linking the angle in and the angle out? There is, and it drops straight out of the two components.",
        do: [{title: 'Angles in and out'}, {draw: [{id: 'wl', seg: [[-5, 0], [5, 0]], color: 'white'}, {id: 'in', vector: [[-4, 3], [0, 0]], label: '$u$', color: 'yellow'}, {id: 'a', angle: [[-3, 0], [0, 0], [-4, 3]], label: '$\\alpha$'}]}] },
      { say: "A sphere hits at speed u, at angle alpha to the wall. It leaves at speed v, at angle beta to the wall. Both angles are measured from the wall, not from the perpendicular.",
        t: "In at speed $u$, angle $\\alpha$ to the wall; out at speed $v$, angle $\\beta$ to the wall.",
        do: [{draw: [{id: 'out', vector: [[0, 0], [4, 1.5]], label: '$v$', color: 'green'}, {id: 'b', angle: [[3, 0], [0, 0], [4, 1.5]], label: '$\\beta$'}]}] },
      { say: "Along the wall, unchanged: v cos beta equals u cos alpha.",
        t: "Along the wall: $v\\cos\\beta = u\\cos\\alpha$.",
        do: [{math: 'v\\cos\\beta = u\\cos\\alpha', id: 'c'}] },
      { say: "Into the wall, times e: v sin beta equals e u sin alpha.",
        t: "Perpendicular: $v\\sin\\beta = e\\,u\\sin\\alpha$.",
        do: [{math: 'v\\sin\\beta = e\\,u\\sin\\alpha', id: 's'}] },
      { say: "Now divide the second by the first. The speeds cancel, and sine over cosine is tan.",
        do: [{math: '\\tan\\beta = e\\tan\\alpha', id: 'r'}, {box: 'r'}], pause: 1.4 },
      { say: "So what does that tell us? e is at most one, so tan beta is at most tan alpha. The sphere always leaves at a shallower angle, closer to the wall. Watch beta as e gets smaller.",
        do: [{animate: {id: 'out', to: {vector: [[0, 0], [4, 3]]}, dur: 1.2}, at: 0}, {animate: {id: 'b', to: {angle: [[3, 0], [0, 0], [4, 3]]}, dur: 1.2}, at: 0},
          {animate: {id: 'out', to: {vector: [[0, 0], [4, 0.6]]}, dur: 2.5}, at: 1.6}, {animate: {id: 'b', to: {angle: [[3, 0], [0, 0], [4, 0.6]]}, dur: 2.5}, at: 1.6}] },
      { say: "With e equal to one, it bounces off at the same angle, like light off a mirror. With e near nought, it almost slides along the wall.",
        do: [{text: '$e = 1$: $\\beta = \\alpha$. $\\ e \\to 0$: $\\beta \\to 0$.', tone: 'muted'}] },
      { say: "Let's use it. A sphere strikes a smooth wall at forty degrees to the wall, and e is nought point six. Find the angle it makes with the wall afterwards.",
        t: "$\\alpha = 40^\\circ$, $e = 0.6$. Find $\\beta$.",
        do: [{clear: 'board'}, {text: '$\\alpha = 40^\\circ$, $e = 0.6$. Find $\\beta$.', id: 'ex'}, {animate: {id: 'out', to: {vector: [[0, 0], [4, 2.0]]}, dur: 1.2}}, {animate: {id: 'b', to: {angle: [[3, 0], [0, 0], [4, 2.0]]}, dur: 1.2}}] },
      { say: "tan beta is nought point six times tan forty degrees, which is nought point five nought three.",
        t: "$\\tan\\beta = 0.6\\tan 40^\\circ = 0.503$.",
        do: [{math: '\\tan\\beta = 0.6\\tan 40^\\circ = 0.503', id: 'e1'}] },
      { say: "So beta is twenty-six point seven degrees. Shallower than forty, as it should be.",
        t: "$\\beta = 26.7^\\circ$.",
        do: [{math: '\\beta = 26.7^\\circ', id: 'e2'}, {box: 'e2'}], pause: 1.4 },
      { say: "And the speed afterwards? Square the two components and add. If it hit at six metres per second, the parallel part is six cos forty, four point six nought, and the perpendicular part is nought point six times six sin forty, two point three one.",
        t: "If $u = 6$: $v_{\\parallel} = 6\\cos 40^\\circ = 4.60$, $v_{\\perp} = 0.6 \\times 6\\sin 40^\\circ = 2.31$.",
        do: [{math: 'v_{\\parallel} = 4.60,\\quad v_{\\perp} = 2.31', id: 'e3'}] },
      { say: "So v is root of four point six nought squared plus two point three one squared, about five point one five metres per second. Slower, because the wall took some of the perpendicular speed.",
        t: "$v = \\sqrt{4.60^2 + 2.31^2} \\approx 5.15$ m s$^{-1}$.",
        do: [{math: 'v = \\sqrt{4.60^2 + 2.31^2} \\approx 5.15', id: 'e4'}], pause: 1.2 },
      { say: "Your turn. A sphere hits a smooth wall at forty-five degrees to the wall and leaves at thirty degrees to the wall. Find e.",
        t: "Your turn: in at $45^\\circ$, out at $30^\\circ$, both to the wall. Find $e$.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: in at $45^\\circ$ to the wall, out at $30^\\circ$ to the wall. Find $e$.', seconds: 25}] },
      { say: "tan thirty equals e times tan forty-five, and tan forty-five is one. So e is tan thirty, one over root three, about nought point five seven seven.",
        t: "$\\tan 30^\\circ = e\\tan 45^\\circ$, so $e = \\frac{1}{\\sqrt3} \\approx 0.577$.",
        do: [{answer: '$e = \\tfrac{1}{\\sqrt3} \\approx 0.577$'}], pause: 1.4 },
      { say: "The trap is where the angles are measured from. If a question gives angles to the perpendicular, the rule flips over. Swapping them without thinking gives e greater than one.",
        do: [{title: 'Watch out'}, {text: 'Angles from the perpendicular: $\\tan\\beta = e\\tan\\alpha$ does not hold.', id: 'x'}, {strike: 'x'}, {text: 'Convert to angles with the wall, or work with components.', tone: 'good'}] },
      { say: "So: with both angles measured from the wall, tan beta equals e tan alpha, and the sphere always leaves at a shallower angle.",
        do: [{math: '\\tan\\beta = e\\tan\\alpha', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Using vectors', k: [6], layout: 'split', figure: {view: [-2.2, 3.6, -1.2, 3.4], equal: true}, beats: [
      { say: "What if the wall isn't lined up with your axes? Then you can't just read off the components. You need a way to split any velocity along any direction. That's what the scalar product does.",
        do: [{title: 'Components with vectors'}, {draw: [{id: 'wl', line: [[-3, 3], [3, -3]], color: 'white'}, {id: 'n', vector: [[-1.5, 1.5], [-0.65, 2.35]], label: '$\\hat{\\mathbf n}$', color: 'pink'}]}] },
      { say: "Let n hat be a unit vector perpendicular to the wall. The component of v along n hat has size v dot n hat, so as a vector it's v dot n hat, times n hat.",
        t: "The component of $\\mathbf v$ along $\\hat{\\mathbf n}$ is $(\\mathbf v \\cdot \\hat{\\mathbf n})\\,\\hat{\\mathbf n}$.",
        do: [{math: '(\\mathbf v \\cdot \\hat{\\mathbf n})\\,\\hat{\\mathbf n}', id: 'c'}, {box: 'c'}], pause: 1.2 },
      { say: "Why? The dot product with a unit vector measures how far v reaches in that direction. Then multiplying by n hat points it the right way.",
        do: [{text: 'Dot with a unit vector: how far $\\mathbf v$ reaches that way.', tone: 'muted'}] },
      { say: "And the part along the wall is whatever's left: v minus that perpendicular part.",
        t: "Along the wall: $\\mathbf v - (\\mathbf v \\cdot \\hat{\\mathbf n})\\hat{\\mathbf n}$.",
        do: [{math: '\\mathbf v_{\\parallel} = \\mathbf v - (\\mathbf v \\cdot \\hat{\\mathbf n})\\hat{\\mathbf n}', id: 'pl'}] },
      { say: "Example. A smooth wall lies along the line y equals minus x, so n hat is one over root two, times i plus j. A sphere of mass two kilograms hits it with velocity minus three i minus j. e is a half. Find the velocity after, and the kinetic energy lost.",
        t: "Wall along $y = -x$, $\\hat{\\mathbf n} = \\frac{1}{\\sqrt2}(\\mathbf i + \\mathbf j)$; $2$ kg, $\\mathbf u = -3\\mathbf i - \\mathbf j$, $e = 0.5$.",
        do: [{clear: 'board'}, {text: '$\\hat{\\mathbf n} = \\tfrac{1}{\\sqrt2}(\\mathbf i + \\mathbf j)$, $\\ \\mathbf u = -3\\mathbf i - \\mathbf j$, $\\ e = 0.5$, $\\ 2$ kg', id: 'ex'},
          {draw: {id: 'u', vector: [[3, 1], [0, 0]], label: '$\\mathbf u$', anchor: 'se', color: 'yellow'}}] },
      { say: "u dot n hat is minus three minus one, over root two, which is minus two root two.",
        t: "$\\mathbf u \\cdot \\hat{\\mathbf n} = \\frac{-3 - 1}{\\sqrt2} = -2\\sqrt2$.",
        do: [{math: '\\mathbf u \\cdot \\hat{\\mathbf n} = \\tfrac{-4}{\\sqrt2} = -2\\sqrt2', id: 'e1'}] },
      { say: "So the perpendicular part is minus two root two times n hat, which is minus two i minus two j. The rest, minus i plus j, runs along the wall.",
        t: "Perpendicular part $-2\\mathbf i - 2\\mathbf j$; along the wall $-\\mathbf i + \\mathbf j$.",
        do: [{math: '\\mathbf u_{\\perp} = -2\\mathbf i - 2\\mathbf j,\\quad \\mathbf u_{\\parallel} = -\\mathbf i + \\mathbf j', id: 'e2'},
          {draw: [{id: 'up', vector: [[3, 1], [2, 2]], label: '$\\mathbf u_{\\parallel}$', anchor: 'ne', color: 'blue', dashed: true}, {id: 'uq', vector: [[2, 2], [0, 0]], label: '$\\mathbf u_{\\perp}$', anchor: 'nw', color: 'orange', dashed: true}]}] },
      { say: "After impact, the perpendicular part reverses and halves: i plus j. Add the unchanged part, and v is two j.",
        t: "$\\mathbf v = (-\\mathbf i + \\mathbf j) + \\frac12(2\\mathbf i + 2\\mathbf j) = 2\\mathbf j$.",
        do: [{math: '\\mathbf v = (-\\mathbf i + \\mathbf j) + (\\mathbf i + \\mathbf j) = 2\\mathbf j', id: 'e3'}, {box: 'e3'}, {draw: {id: 'v', vector: [[0, 0], [0, 2]], label: '$\\mathbf v$', color: 'green'}}], pause: 1.4 },
      { say: "Kinetic energy before is a half times two times ten, ten joules. After, a half times two times four, four joules. So six joules are lost.",
        t: "Before $\\frac12(2)(10) = 10$ J; after $\\frac12(2)(4) = 4$ J; lost $6$ J.",
        do: [{math: '10 - 4 = 6 \\text{ J}', id: 'e4'}] },
      { say: "Your turn. Same wall, e still a half, but now u is minus four i plus two j. Find v.",
        t: "Your turn: same wall, $e = 0.5$, $\\mathbf u = -4\\mathbf i + 2\\mathbf j$. Find $\\mathbf v$.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: same wall, $e = 0.5$, $\\mathbf u = -4\\mathbf i + 2\\mathbf j$. Find $\\mathbf v$.', seconds: 35}] },
      { say: "u dot n hat is minus two over root two, so the perpendicular part is minus i minus j, and the parallel part is minus three i plus three j. Reverse and halve: v is minus two point five i plus three point five j.",
        t: "$\\mathbf u_{\\perp} = -\\mathbf i - \\mathbf j$, $\\mathbf u_{\\parallel} = -3\\mathbf i + 3\\mathbf j$, so $\\mathbf v = -2.5\\mathbf i + 3.5\\mathbf j$.",
        do: [{answer: '$\\mathbf v = -2.5\\mathbf i + 3.5\\mathbf j$'}], pause: 1.4 },
      { say: "Watch out: n hat must be a unit vector. Use i plus j without dividing by root two, and the perpendicular part comes out twice as big.",
        t: "$\\mathbf n$ must be a unit vector: $\\mathbf i + \\mathbf j$ alone doubles the answer.",
        do: [{title: 'Watch out'}, {math: '(\\mathbf u \\cdot (\\mathbf i + \\mathbf j))(\\mathbf i + \\mathbf j)', id: 'x'}, {strike: 'x'}, {text: 'Divide by the length first.', tone: 'good'}] },
      { say: "So: the part of v perpendicular to the wall is v dot n hat, times n hat, with n hat a unit vector. Reverse it, multiply by e, and add back the rest.",
        do: [{text: 'Perpendicular part $(\\mathbf v \\cdot \\hat{\\mathbf n})\\hat{\\mathbf n}$: reverse it, times $e$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Two smooth spheres', k: [3, 4], layout: 'split', figure: {view: [-2.5, 5.5, -1.5, 4.5], equal: true}, beats: [
      { say: "Now two spheres, hitting at an angle. Where do they push on each other? For smooth spheres, the push acts along the line joining their centres, at the moment they touch.",
        do: [{title: 'Oblique impact of two spheres'}, {draw: sph('A', -0.6, 0, 'A').concat(sph('B', 0.6, 0, 'B', 'pink'), [{id: 'loc', line: [[-0.6, 0], [0.6, 0]], color: 'muted', dashed: true}, {id: 'locn', label: [1.4, -1.0], text: 'line of centres'}])}] },
      { say: "So the line of centres now plays the part of the perpendicular. Along it, momentum is conserved and Newton's law of restitution holds. Perpendicular to it, nothing pushes, so each sphere keeps that component.",
        do: [{list: ['Along the line of centres: momentum and restitution', 'Perpendicular to it: each component unchanged']}] },
      { say: "Example. A has mass two kilograms and moves at five metres per second, at an angle alpha to the line of centres, with tan alpha equal to three quarters. It hits B, mass one kilogram, at rest. e is a half.",
        t: "$A$: $2$ kg at $5$ m s$^{-1}$, $\\tan\\alpha = \\frac34$ to the line of centres. $B$: $1$ kg at rest. $e = 0.5$.",
        do: [{clear: 'board'}, {text: '$A$: $2$ kg, $5$ m s$^{-1}$, $\\tan\\alpha = \\frac34$. $\\ B$: $1$ kg, at rest. $e = 0.5$.', id: 'ex'},
          {draw: {id: 'uA', vector: [[-0.6, 0], [1.4, 1.5]], label: '$5$', color: 'yellow'}}] },
      { say: "Split A's velocity. Along the line of centres it's five cos alpha, which is four. Perpendicular, five sin alpha, three.",
        t: "Along: $5\\cos\\alpha = 4$. Perpendicular: $5\\sin\\alpha = 3$.",
        do: [{math: '\\text{along: } 4,\\quad \\text{perp: } 3', id: 'e1'}, {draw: [{id: 'uq', vector: [[-0.6, 0], [-0.6, 1.5]], color: 'orange', dashed: true, label: '$3$'}, {id: 'ua', vector: [[-0.6, 1.5], [1.4, 1.5]], color: 'blue', dashed: true, label: '$4$'}]}] },
      { say: "Along the line, it's a one dimensional collision. Momentum: two times four equals two a plus b, where a and b are the velocities along the line afterwards.",
        t: "Momentum along the line: $2(4) = 2a + b$.",
        do: [{math: '8 = 2a + b', id: 'e2'}] },
      { say: "Restitution: b minus a is a half of four, two.",
        t: "Restitution: $b - a = 0.5 \\times 4 = 2$.",
        do: [{math: 'b - a = 2', id: 'e3'}] },
      { say: "So eight equals three a plus two. a is two, and b is four.",
        t: "$8 = 3a + 2$, so $a = 2$, $b = 4$.",
        do: [{math: 'a = 2,\\quad b = 4', id: 'e4'}, {box: 'e4'}], pause: 1.2 },
      { say: "Now rebuild. B only got pushed along the line, so it moves off along the line of centres at four metres per second. A keeps its perpendicular three, and now has two along the line.",
        do: [{fade: 'uA'}, {fade: 'ua'}, {fade: 'uq'}].concat(go('A', 0.4, 1.5, 0.4, 1.8), go('B', 2.6, 0, 0.4, 1.8), [{draw: [{id: 'vA', vector: [[0.4, 1.5], [1.2, 2.7]], label: '$\\sqrt{13}$', color: 'green'}, {id: 'vB', vector: [[2.6, 0], [4.2, 0]], label: '$4$', color: 'green'}], at: 2.4}]) },
      { say: "So A's speed is root of two squared plus three squared, root thirteen, about three point six one metres per second.",
        t: "$|\\mathbf v_A| = \\sqrt{2^2 + 3^2} = \\sqrt{13} \\approx 3.61$ m s$^{-1}$.",
        do: [{clear: 'board'}, {math: 'v_A = \\sqrt{13} \\approx 3.61', id: 'e5'}] },
      { say: "And the deflection? Before, A made an angle of thirty-six point nine degrees with the line of centres. Now tan of the angle is three over two, so it's fifty-six point three degrees. A has been turned through nineteen point four degrees.",
        t: "Before: $\\arctan\\frac34 = 36.9^\\circ$. After: $\\arctan\\frac32 = 56.3^\\circ$. Deflection $19.4^\\circ$.",
        do: [{math: '56.3^\\circ - 36.9^\\circ = 19.4^\\circ', id: 'e6'}, {box: 'e6'}], pause: 1.4 },
      { say: "Your turn, and it's a famous one. Two equal smooth spheres, e equal to one. A moves at ten metres per second at thirty degrees to the line of centres and hits B at rest. Find both velocities after, and the angle between their directions.",
        t: "Your turn: equal masses, $e = 1$. $A$ at $10$ m s$^{-1}$, $30^\\circ$ to the line of centres; $B$ at rest. Find the velocities after and the angle between them.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: equal masses, $e = 1$; $A$ at $10$ m s$^{-1}$ at $30^\\circ$ to the line of centres hits $B$ at rest. Find both velocities after and the angle between them.', seconds: 40}] },
      { say: "Along the line, A had ten cos thirty, about eight point six six. Equal masses with e equal to one swap that: A gets nought, B gets eight point six six. A keeps its perpendicular five. So A moves at five perpendicular to the line, B at eight point six six along it: at right angles. That's why snooker balls split at ninety degrees.",
        t: "Along: $10\\cos30^\\circ \\approx 8.66$ passes entirely to $B$. $A$ keeps $10\\sin30^\\circ = 5$ perpendicular. They move at $90^\\circ$.",
        do: [{answer: '$A$: $5$ perpendicular; $B$: $8.66$ along the line; at $90^\\circ$'}], pause: 1.6 },
      { say: "The slip to avoid is putting the whole of A's speed into the momentum equation. Only the components along the line of centres go in.",
        do: [{title: 'Watch out'}, {math: '2(5) = 2a + b', id: 'x'}, {strike: 'x'}, {math: '2(4) = 2a + b', id: 'xr'}] },
      { say: "So: for smooth spheres, momentum and restitution act along the line of centres, perpendicular components don't change, and the new direction comes from putting the components back together.",
        do: [{text: 'Along the line of centres: momentum and restitution. Across it: unchanged.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Kinetic energy lost', k: [5], layout: 'split', figure: {view: [0, 3, -4, 30], axes: false}, beats: [
      { say: "When spheres hit at an angle, how much kinetic energy goes? Here's the neat part: only the components that change can lose any.",
        do: [{title: 'Kinetic energy in oblique impacts'}] },
      { say: "Kinetic energy is a half m times speed squared, and by Pythagoras, speed squared is the sum of the squares of the two components. So the energy splits into a part for each component.",
        t: "$\\frac12mv^2 = \\frac12m\\,v_{\\text{along}}^2 + \\frac12m\\,v_{\\text{across}}^2$.",
        do: [{math: '\\tfrac12mv^2 = \\tfrac12m\\,v_{\\text{along}}^2 + \\tfrac12m\\,v_{\\text{across}}^2', id: 'sp'}] },
      { say: "The across parts don't change, so their energy doesn't change. All the loss comes from the components along the line of centres, or perpendicular to a wall.",
        do: [{text: 'Unchanged components lose nothing.', id: 'u', tone: 'accent'}, {box: 'u'}], pause: 1.2 },
      { say: "Check it on our two spheres. Before, A had a half times two times twenty-five, twenty-five joules.",
        t: "Before: $\\frac12(2)(5^2) = 25$ J.",
        do: [{math: '\\text{before} = 25 \\text{ J}', id: 'b'}, {draw: [{id: 'g', seg: [[0, 0], [3, 0]], color: 'muted'}, {id: 'bb', rect: [[0.4, 0], 0.9, 25], fill: true, color: 'blue'}, {id: 'bl', label: [0.85, 27], text: '$25$'}, {id: 'bn', label: [0.85, -2], text: 'before'}]}] },
      { say: "After, A has a half times two times thirteen, thirteen joules, and B has a half times one times sixteen, eight joules. Twenty-one in all. So four joules are lost.",
        t: "After: $\\frac12(2)(13) + \\frac12(1)(16) = 13 + 8 = 21$ J. Lost $4$ J.",
        do: [{math: '\\text{after} = 13 + 8 = 21 \\text{ J}', id: 'a'}, {draw: [{id: 'ab', rect: [[1.7, 0], 0.9, 21], fill: true, color: 'pink'}, {id: 'al', label: [2.15, 23], text: '$21$'}, {id: 'an', label: [2.15, -2], text: 'after'}, {id: 'gap', rect: [[1.7, 21], 0.9, 4], color: 'yellow', dashed: true}]}] },
      { say: "Now just the components along the line of centres. Before, a half times two times four squared, sixteen. After, a half times two times two squared, four, plus a half times one times four squared, eight. Twelve. Lost: four. The same.",
        t: "Along the line only: before $16$ J, after $4 + 8 = 12$ J, lost $4$ J. The same.",
        do: [{math: '16 - (4 + 8) = 4 \\text{ J}', id: 'c'}, {box: 'c'}], pause: 1.4 },
      { say: "Either way works. In an exam, finding the total kinetic energy before and after is the safe method. The components are a good check.",
        do: [{text: 'Safe method: total before $-$ total after.', tone: 'good'}] },
      { say: "At a wall, this gives a neat general result. Only the perpendicular part changes, from u perp to e u perp. So the loss is a half m u perp squared, times one minus e squared.",
        t: "At a wall: loss $= \\frac12 m u_{\\perp}^2 - \\frac12 m (e u_{\\perp})^2 = \\frac12 m u_{\\perp}^2 (1 - e^2)$.",
        do: [{clear: 'board'}, {math: '\\text{loss} = \\tfrac12 m\\,u_{\\perp}^2\\,(1 - e^2)', id: 'wl'}, {box: 'wl'}], pause: 1.2 },
      { say: "So a glancing blow, with a small perpendicular part, loses very little energy, however low e is. A head on hit can lose a lot.",
        do: [{text: 'A glancing blow loses little energy.', tone: 'muted'}] },
      { say: "Your turn. A sphere of mass nought point five kilograms hits a smooth wall with components eight along the wall and six into it, and e is two thirds. Find the kinetic energy lost.",
        t: "Your turn: $0.5$ kg; $8$ along, $6$ into the wall; $e = \\frac23$. Find the kinetic energy lost.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $0.5$ kg; components $8$ along and $6$ into a smooth wall; $e = \\tfrac23$. Find the kinetic energy lost.', seconds: 30}] },
      { say: "Only the six changes, to four. So the loss is a half times nought point five times thirty-six minus sixteen, which is five joules.",
        t: "Loss $= \\frac12(0.5)(6^2 - 4^2) = 5$ J.",
        do: [{answer: '$5$ J'}], pause: 1.4 },
      { say: "Don't subtract the speeds first and then square. A half m times the difference of the speeds, squared, isn't the energy lost.",
        do: [{title: 'Watch out'}, {math: '\\tfrac12 m (u - v)^2', id: 'x'}, {strike: 'x'}, {math: '\\tfrac12 m (u^2 - v^2)', id: 'xr'}] },
      { say: "So: kinetic energy is lost only through the components that change. Find it as total before minus total after.",
        do: [{text: 'Energy is lost only through the components that change.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Two walls in turn', k: [7], layout: 'split', figure: {view: [-1, 7, -1, 7], equal: true}, beats: [
      { say: "Last part. What happens when a sphere bounces off one wall, then another at right angles to it, like a puck going into the corner of a rink?",
        do: [{title: 'Into a corner'}, {draw: [{id: 'w1', seg: [[0, 0], [0, 6.5]], color: 'white'}, {id: 'w2', seg: [[0, 0], [6.5, 0]], color: 'white'}]}] },
      { say: "Just apply the rule at each wall in turn. The first wall flips the component perpendicular to it and multiplies it by its e. The second wall does the same to the other component.",
        do: [{text: 'At each wall in turn: flip that component, times that $e$.', id: 'r', tone: 'accent'}] },
      { say: "Example. A sphere moves with velocity minus four i minus three j towards the corner. The wall along the y axis has e equal to a half, and the wall along the x axis has e equal to two thirds.",
        t: "$\\mathbf u = -4\\mathbf i - 3\\mathbf j$. Wall $x = 0$: $e = \\frac12$. Wall $y = 0$: $e = \\frac23$.",
        do: [{clear: 'board'}, {text: '$\\mathbf u = -4\\mathbf i - 3\\mathbf j$; $\\ x = 0$: $e = \\frac12$; $\\ y = 0$: $e = \\frac23$', id: 'ex'},
          {draw: [{id: 'p1', seg: [[4, 6], [0, 3]], arrow: true, color: 'yellow', label: '$\\mathbf u$'}, {id: 'ball', point: [4, 6], color: 'yellow'}]}, {animate: {id: 'ball', to: {point: [0, 3]}, dur: 1.4}}] },
      { say: "It hits the wall x equals nought first. That wall is perpendicular to i, so the i part flips and halves: minus four becomes two. The j part stays minus three.",
        t: "At $x = 0$: $-4\\mathbf i \\to 2\\mathbf i$; $-3\\mathbf j$ unchanged. $\\mathbf v_1 = 2\\mathbf i - 3\\mathbf j$.",
        do: [{math: '\\mathbf v_1 = 2\\mathbf i - 3\\mathbf j', id: 'e1'}, {draw: {id: 'p2', seg: [[0, 3], [2, 0]], arrow: true, color: 'blue', label: '$\\mathbf v_1$'}}, {animate: {id: 'ball', to: {point: [2, 0]}, dur: 1.4}}] },
      { say: "Then it hits the wall y equals nought. The j part flips and is multiplied by two thirds: minus three becomes two. The i part stays two.",
        t: "At $y = 0$: $-3\\mathbf j \\to 2\\mathbf j$. $\\mathbf v_2 = 2\\mathbf i + 2\\mathbf j$.",
        do: [{math: '\\mathbf v_2 = 2\\mathbf i + 2\\mathbf j', id: 'e2'}, {box: 'e2'}, {draw: {id: 'p3', seg: [[2, 0], [5, 3]], arrow: true, color: 'green', label: '$\\mathbf v_2$'}}, {animate: {id: 'ball', to: {point: [5, 3]}, dur: 1.6}}], pause: 1.2 },
      { say: "So it leaves at two root two metres per second, at forty-five degrees to each wall. Both components have been reversed once, each multiplied by its own wall's e.",
        t: "Speed $2\\sqrt2$ m s$^{-1}$, at $45^\\circ$ to each wall.",
        do: [{math: '|\\mathbf v_2| = 2\\sqrt2 \\approx 2.83', id: 'e3'}] },
      { say: "In general, if the sphere comes in with velocity minus a i minus b j, it leaves with e one a i plus e two b j, where e one and e two belong to the two walls.",
        t: "In general: $-a\\mathbf i - b\\mathbf j \\to e_1a\\,\\mathbf i + e_2b\\,\\mathbf j$.",
        do: [{clear: 'board'}, {math: '-a\\mathbf i - b\\mathbf j \\ \\to\\ e_1a\\,\\mathbf i + e_2b\\,\\mathbf j', id: 'gen'}, {box: 'gen'}] },
      { say: "And the order of the walls doesn't change the final velocity. Each wall only touches its own component, so it doesn't matter which it does first.",
        do: [{text: 'The order of the walls does not matter.', tone: 'muted'}] },
      { say: "And here's a lovely special case. If both walls have the same e, the velocity at the end is minus e times the velocity at the start. The sphere comes back parallel to its path in, just slower.",
        t: "Same $e$ at both walls: $\\mathbf v = -e\\,\\mathbf u$, parallel to the path in.",
        do: [{math: '\\text{same } e: \\ \\mathbf v = -e\\,\\mathbf u', id: 'sp'}, {box: 'sp'}], pause: 1.4 },
      { say: "Your turn. Same sphere, minus four i minus three j, but now both walls have e equal to a half. Find the final velocity, and show it's parallel to the original path.",
        t: "Your turn: $\\mathbf u = -4\\mathbf i - 3\\mathbf j$, $e = \\frac12$ at both walls. Find the final velocity.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $\\mathbf u = -4\\mathbf i - 3\\mathbf j$, $e = \\tfrac12$ at both walls. Find the final velocity.', seconds: 25}] },
      { say: "After the first wall, two i minus three j. After the second, two i plus one point five j. That's minus a half times the original velocity, so it's parallel, at half the speed: two point five metres per second.",
        t: "$2\\mathbf i - 3\\mathbf j$, then $2\\mathbf i + 1.5\\mathbf j = -\\frac12\\mathbf u$; speed $2.5$ m s$^{-1}$.",
        do: [{answer: '$2\\mathbf i + 1.5\\mathbf j = -\\tfrac12\\mathbf u$, speed $2.5$ m s$^{-1}$'}], pause: 1.4 },
      { say: "The mistake is using one wall's e on both components at once. Each wall only touches the component perpendicular to it.",
        do: [{title: 'Watch out'}, {math: '\\mathbf v_1 = -\\tfrac12(-4\\mathbf i - 3\\mathbf j)', id: 'x'}, {strike: 'x'}, {text: 'The wall $x = 0$ changes only the $\\mathbf i$ part.', tone: 'good'}] },
      { say: "So: at each wall in turn, reverse the component perpendicular to that wall and multiply it by that wall's e. Everything else stays.",
        do: [{text: 'Each wall: reverse its own perpendicular component, times its $e$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] }
  ] };
})();
