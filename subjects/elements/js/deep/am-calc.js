/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Differentiation and integration. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-diff': {
      tw: { q: R`Expand $y = (3x + 1)^2$ and differentiate it. Compare your answer with $2(3x + 1)$. What extra factor appears, and why?`,
        h: R`$(3x + 1)^2 = 9x^2 + 6x + 1$.`,
        a: R`\times 3`,
        y: R`$\frac{d}{dx}(9x^2 + 6x + 1) = 18x + 6 = 2(3x + 1) \times 3$. The extra 3 is the rate at which the inside, $3x + 1$, changes: that is the chain rule.` },
      tl: { q: R`Is the derivative of $x^2 \times x^3$ equal to $2x \times 3x^2$? Check by simplifying first.`,
        h: R`$x^2 \times x^3 = x^5$.`,
        a: R`\text{No: } 5x^4, \text{ not } 6x^3`,
        y: R`$x^2 \times x^3 = x^5$, whose derivative is $5x^4$. A product cannot be differentiated factor by factor; the product rule gives $x^2 \cdot 3x^2 + x^3 \cdot 2x = 5x^4$.` },
      f: [
        { n: 'The chain rule', f: R`\dfrac{dy}{dx} = \pa{\dfrac{dy}{du}} \times \pb{\dfrac{du}{dx}}`,
          p: [[R`\dfrac{dy}{du}`, R`the derivative of the outside, with the inside left alone`], [R`\dfrac{du}{dx}`, R`the derivative of the inside`]],
          d: R`If a small change $\delta x$ makes $u$ change by $\delta u$ and then $y$ by $\delta y$, then $\frac{\delta y}{\delta x} = \frac{\delta y}{\delta u} \times \frac{\delta u}{\delta x}$. Let the changes shrink to zero.`,
          u: R`A function of a function: $(3x + 1)^5$, $e^{x^2}$, $\ln(2x - 1)$, $\sin 3x$.` },
        { n: 'The product rule', f: R`\dfrac{d}{dx}(\pa{u}\pb{v}) = \pa{u}\dfrac{d\pb{v}}{dx} + \pb{v}\dfrac{d\pa{u}}{dx}`,
          p: [[R`u`, R`the first factor`], [R`v`, R`the second factor`]],
          d: R`Picture a rectangle with sides $u$ and $v$. When $x$ changes a little, the area grows by the strips $u\,\delta v$ and $v\,\delta u$, plus a tiny corner $\delta u\,\delta v$. Divide by $\delta x$; the corner term vanishes.`,
          u: R`Two functions multiplied together: $x^2\sin x$, $xe^{2x}$.` },
        { n: 'The quotient rule', f: R`\dfrac{d}{dx}\left(\dfrac{\pa{u}}{\pb{v}}\right) = \dfrac{\pb{v}\dfrac{d\pa{u}}{dx} - \pa{u}\dfrac{d\pb{v}}{dx}}{\pb{v}^2}`,
          p: [[R`u`, R`the top`], [R`v`, R`the bottom`]],
          d: R`Write $\frac uv$ as $uv^{-1}$ and use the product rule, with the chain rule on $v^{-1}$.`,
          u: R`One function divided by another: $\frac{\ln x}{x}$, $\frac{x}{x^2 + 1}$.` }
      ],
      s: { q: R`$y = x^2e^{3x}$. Find $\dfrac{dy}{dx}$, and hence find the $x$-coordinates of the stationary points of the curve.`,
        st: [[R`u = x^2, \qquad v = e^{3x}`, R`A product of two functions, so use the product rule.`],
          [R`\dfrac{du}{dx} = 2x, \qquad \dfrac{dv}{dx} = 3e^{3x}`, R`The derivative of $e^{kx}$ is $ke^{kx}$.`],
          [R`\dfrac{dy}{dx} = x^2 \cdot 3e^{3x} + e^{3x} \cdot 2x`, R`$u\frac{dv}{dx} + v\frac{du}{dx}$.`],
          [R`= xe^{3x}(3x + 2)`, R`Take out the common factor $xe^{3x}$.`],
          [R`xe^{3x}(3x + 2) = 0 \;\Rightarrow\; x = 0 \text{ or } x = -\tfrac23`, R`$e^{3x}$ is never zero, so one of the other factors must be.`]],
        a: R`\dfrac{dy}{dx} = xe^{3x}(3x + 2); \quad x = 0, \ x = -\tfrac23` }
    },

    'am-diffapp': {
      tw: { q: R`A circle's radius grows steadily at 2 cm/s. Does its area grow steadily too?`,
        h: R`Does adding 2 cm to a big circle add more area than adding 2 cm to a small one?`,
        a: R`\text{No: faster and faster}`,
        y: R`$\frac{dA}{dt} = \frac{dA}{dr} \times \frac{dr}{dt} = 2\pi r \times 2 = 4\pi r$, which grows with $r$. A thin ring around a big circle has more area than one around a small circle.` },
      tl: { q: R`The tangent to $y = x^2$ at $(1, 1)$ has gradient 2. What is the gradient of the normal there?`,
        h: R`The normal is perpendicular to the tangent.`,
        a: R`-\tfrac12`,
        y: R`Perpendicular gradients multiply to $-1$, so the normal's gradient is $-\frac12$, not $-2$.` },
      f: [
        { n: 'Connected rates of change', f: R`\pa{\dfrac{dy}{dt}} = \pb{\dfrac{dy}{dx}} \times \pc{\dfrac{dx}{dt}}`,
          p: [[R`\dfrac{dy}{dt}`, R`the rate you want`], [R`\dfrac{dy}{dx}`, R`from the formula linking $y$ and $x$`], [R`\dfrac{dx}{dt}`, R`the rate you are given`]],
          d: R`It is the chain rule: $y$ depends on $x$, and $x$ depends on time.`,
          u: R`Rates linked through a formula: a spreading circle, a filling tank, an expanding balloon.` },
        { n: 'Small increments', f: R`\pa{\delta y} \approx \pb{\dfrac{dy}{dx}}\,\pc{\delta x}`,
          p: [[R`\delta y`, R`the small change in $y$`], [R`\dfrac{dy}{dx}`, R`the gradient at the starting point`], [R`\delta x`, R`the small change in $x$`]],
          d: R`Over a small step the curve is almost straight, so the change in $y$ is about the gradient times the step.`,
          u: R`Approximate changes and errors, for example the change in a volume when the radius changes slightly.` }
      ],
      s: { q: R`A curve has equation $y = x^3 - 6x^2 + 9x + 2$. (a) Find the equation of the normal to the curve at the point where $x = 2$. (b) Find the coordinates of the stationary points and determine their nature.`,
        st: [[R`\dfrac{dy}{dx} = 3x^2 - 12x + 9`, R`Differentiate term by term.`],
          [R`x = 2: \ \dfrac{dy}{dx} = 12 - 24 + 9 = -3, \quad y = 8 - 24 + 18 + 2 = 4`, R`The tangent's gradient, and the point $(2, 4)$.`],
          [R`m_{\text{normal}} = \tfrac13 \;\Rightarrow\; y - 4 = \tfrac13(x - 2)`, R`The normal is perpendicular to the tangent: $-\frac{1}{-3} = \frac13$.`],
          [R`x - 3y + 10 = 0`, R`Multiply by 3 and rearrange.`],
          [R`3(x - 1)(x - 3) = 0 \;\Rightarrow\; (1, 6) \text{ and } (3, 2)`, R`(b) Stationary points have zero gradient; find each $y$ from the curve.`],
          [R`\dfrac{d^2y}{dx^2} = 6x - 12: \ -6 \text{ at } x = 1, \quad 6 \text{ at } x = 3`, R`Negative means a maximum, positive a minimum.`]],
        a: R`x - 3y + 10 = 0; \quad (1, 6) \text{ maximum}, \ (3, 2) \text{ minimum}` }
    },

    'am-int': {
      tw: { q: R`Which function has derivative $3x^2$? Is there only one?`,
        h: R`Work backwards: what did you differentiate to get $3x^2$?`,
        a: R`x^3 + c, \text{ for any constant } c`,
        y: R`$x^3$ differentiates to $3x^2$, and so do $x^3 + 5$ and $x^3 - 2$, because a constant differentiates to 0. That is why an indefinite integral needs $+\,c$.` },
      tl: { q: R`Without integrating: is $\displaystyle\int_{-1}^{1} x^3\,dx$ positive, negative or zero?`,
        h: R`Sketch $y = x^3$ between $-1$ and 1.`,
        a: R`0`,
        y: R`The curve has rotational symmetry about the origin, so the part below the axis from $-1$ to 0 exactly cancels the part above from 0 to 1. An integral counts area below the axis as negative.` },
      f: [
        { n: 'Integrating a power', f: R`\int \pa{x}^{\pb{n}}\,dx = \dfrac{\pa{x}^{\pb{n} + 1}}{\pb{n} + 1} + \pc{c}`,
          p: [[R`x`, R`the variable`], [R`n`, R`any power except $-1$`], [R`c`, R`the constant of integration`]],
          d: R`Differentiating $\frac{x^{n + 1}}{n + 1}$ brings the power $n + 1$ down, which cancels the bottom, and lowers the power back to $n$.`,
          u: R`Powers of $x$, including negative and fractional ones. For $n = -1$: $\int \frac1x\,dx = \ln x + c$.` },
        { n: 'A function of ax + b', f: R`\int (\pa{a}x + \pb{b})^{\pc{n}}\,dx = \dfrac{(\pa{a}x + \pb{b})^{\pc{n} + 1}}{\pa{a}(\pc{n} + 1)} + c`,
          p: [[R`a`, R`the number in front of $x$: divide by it`], [R`b`, R`the number added inside`], [R`n`, R`the power, not $-1$`]],
          d: R`Run the chain rule backwards: differentiating $(ax + b)^{n + 1}$ gives an extra factor $a$, so divide by $a$ to cancel it.`,
          u: R`Any function of $ax + b$: $\int e^{ax + b}\,dx = \frac1ae^{ax + b} + c$, $\int \frac{1}{ax + b}\,dx = \frac1a\ln(ax + b) + c$, $\int \cos ax\,dx = \frac1a\sin ax + c$.` },
        { n: 'Area under a curve', f: R`\text{Area} = \int_{\pa{a}}^{\pb{b}} \pc{y}\,dx`,
          p: [[R`a`, R`the left end`], [R`b`, R`the right end`], [R`y`, R`the curve, above the $x$-axis`]],
          d: R`Cut the area into thin strips of width $\delta x$ and height $y$. Their total, $\sum y\,\delta x$, becomes the integral as the strips get thinner.`,
          u: R`Areas under curves. Between a line and a curve use $\int (\text{top} - \text{bottom})\,dx$. Split the area where the curve crosses the axis.` }
      ],
      s: { q: R`Find the area of the region enclosed by the curve $y = x^2 - 4x + 5$ and the line $y = x + 1$.`,
        st: [[R`x^2 - 4x + 5 = x + 1 \;\Rightarrow\; x^2 - 5x + 4 = 0`, R`Find where the line meets the curve: these are the limits.`],
          [R`(x - 1)(x - 4) = 0 \;\Rightarrow\; x = 1, \ x = 4`, R`Factorise.`],
          [R`(x + 1) - (x^2 - 4x + 5) = -x^2 + 5x - 4`, R`Between them the line is on top (at $x = 2$ the line gives 3 and the curve 1), so take top minus bottom.`],
          [R`\int_1^4 (-x^2 + 5x - 4)\,dx = \left[-\tfrac{x^3}{3} + \tfrac{5x^2}{2} - 4x\right]_1^4`, R`Integrate each term.`],
          [R`= \left(-\tfrac{64}{3} + 40 - 16\right) - \left(-\tfrac13 + \tfrac52 - 4\right) = \tfrac83 + \tfrac{11}{6}`, R`The value at the top limit minus the value at the bottom limit.`],
          [R`= \tfrac{27}{6} = 4.5`, R`Positive, as an area must be.`]],
        a: R`4.5 \text{ square units}` }
    },

    'am-kinem': {
      tw: { q: R`A ball is thrown straight up and lands back in your hand. Its displacement is 0. Is the distance it travelled 0?`,
        h: R`Displacement is where it ends up; distance is how far it actually went.`,
        a: R`\text{No}`,
        y: R`Its displacement is 0, but it went up and came down, so the distance is twice the height. When a particle turns back, where $v = 0$, split the journey there and add the sizes of the parts.` },
      tl: { q: R`A particle's displacement is $s = t^3 - 6t^2$ metres after $t$ seconds. When, after $t = 0$, is it instantaneously at rest?`,
        h: R`At rest means the velocity is zero.`,
        a: R`t = 4\ \text{s}`,
        y: R`$v = \frac{ds}{dt} = 3t^2 - 12t = 3t(t - 4)$, which is zero at $t = 0$ and $t = 4$. Velocity is the rate of change of displacement.` },
      f: [
        { n: 'Displacement, velocity and acceleration', f: R`\pb{v} = \dfrac{d\pa{s}}{dt}, \qquad \pc{a} = \dfrac{d\pb{v}}{dt}, \qquad \pa{s} = \int \pb{v}\,dt`,
          p: [[R`s`, R`the displacement from the fixed point $O$`], [R`v`, R`the velocity`], [R`a`, R`the acceleration`]],
          d: R`Velocity is the rate of change of displacement, and acceleration the rate of change of velocity. Integrating goes back the other way, with a constant fixed by the starting values.`,
          u: R`Motion in a straight line when $s$, $v$ or $a$ is given as a function of time.` },
        { n: 'Distance when the particle turns', f: R`\text{distance} = \left|s(\pa{T}) - s(\pb{0})\right| + \left|s(\pc{t_1}) - s(\pa{T})\right|`,
          p: [[R`T`, R`the time when $v = 0$ and the particle turns back`], [R`0`, R`the start`], [R`t_1`, R`the end of the time you want`]],
          d: R`Displacement adds movements forwards and backwards with signs; distance counts every movement as positive. So split the time where the particle turns.`,
          u: R`Total distance whenever the velocity changes sign during the time asked about.` }
      ],
      s: { q: R`A particle moves in a straight line so that $t$ seconds after passing through $O$ its velocity is $v = 3t^2 - 12t + 9$ m/s. Find (a) its acceleration when $t = 2$, (b) the times when it is at rest, (c) the total distance it travels in the first 3 seconds.`,
        st: [[R`a = \dfrac{dv}{dt} = 6t - 12 \;\Rightarrow\; a(2) = 0`, R`Differentiate the velocity.`],
          [R`3t^2 - 12t + 9 = 0 \;\Rightarrow\; 3(t - 1)(t - 3) = 0`, R`At rest means $v = 0$.`],
          [R`t = 1 \text{ and } t = 3`, R`It stops at 1 s and at 3 s.`],
          [R`s = \int v\,dt = t^3 - 6t^2 + 9t + c, \qquad c = 0`, R`Integrate; $s = 0$ when $t = 0$ because it starts at $O$.`],
          [R`s(1) = 4, \qquad s(3) = 0`, R`It goes out 4 m, turns at $t = 1$, and is back at $O$ at $t = 3$.`],
          [R`\text{distance} = 4 + 4 = 8\ \text{m}`, R`Add the sizes of the two parts. The displacement after 3 s is 0, but the distance is not.`]],
        a: R`\text{(a) } 0\ \text{m/s}^2 \quad \text{(b) } t = 1 \text{ and } t = 3 \quad \text{(c) } 8\ \text{m}` }
    }
  });
})();
