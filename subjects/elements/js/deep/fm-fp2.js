/* Elements — Think first, Formulas taken apart and Solved in full: Further Mathematics · Further Pure 2. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'fp2-number': {
      tw: { q: R`What is the remainder when $2^{100}$ is divided by 3? Try small powers first.`,
        h: R`$2 \equiv -1 \pmod 3$.`,
        a: R`1`,
        y: R`$2 \equiv -1 \pmod 3$, so $2^{100} \equiv (-1)^{100} = 1$. Working with remainders, modular arithmetic, makes huge powers manageable.` },
      tl: { q: R`Find whole numbers $x$ and $y$ with $7x + 5y = 1$.`,
        h: R`$7 \times 3 = 21$ and $5 \times 4 = 20$.`,
        a: R`x = 3, \ y = -4`,
        y: R`$21 - 20 = 1$. Bézout's identity says such integers exist whenever $\gcd(7, 5) = 1$, and running the Euclidean algorithm backwards finds them.` },
      f: [
        { n: 'The Euclidean algorithm', f: R`\gcd(\pa{a}, \pb{b}) = \gcd(\pb{b}, \ \pc{a \bmod b})`,
          p: [[R`a`, R`the larger number`], [R`b`, R`the smaller number`], [R`a \bmod b`, R`the remainder when $a$ is divided by $b$`]],
          d: R`Any common divisor of $a$ and $b$ also divides the remainder $a - qb$, and any common divisor of $b$ and the remainder divides $a$. So the two pairs have exactly the same common divisors.`,
          u: R`Finding the gcd quickly; running the steps backwards gives Bézout's identity $ax + by = \gcd(a, b)$.` },
        { n: "Fermat's little theorem", f: R`\pa{a}^{\pb{p} - 1} \equiv 1 \pmod{\pb{p}}`,
          p: [[R`a`, R`any integer that is not a multiple of $p$`], [R`p`, R`a prime`]],
          d: R`Multiplying $1, 2, \ldots, p - 1$ by $a$ only reorders them modulo $p$, so $a^{p - 1}(p - 1)! \equiv (p - 1)!$, and $(p - 1)!$ can be cancelled because it shares no factor with $p$.`,
          u: R`Large powers modulo a prime, such as $3^{100} \bmod 7$.` }
      ],
      s: { q: R`(a) Use the Euclidean algorithm to find $\gcd(252, 198)$. (b) Hence find integers $x$ and $y$ with $252x + 198y = \gcd(252, 198)$.`,
        st: [[R`252 = 1 \times 198 + 54`, R`Divide the larger number by the smaller and keep the remainder.`],
          [R`198 = 3 \times 54 + 36, \qquad 54 = 1 \times 36 + 18`, R`Repeat with the divisor and the remainder.`],
          [R`36 = 2 \times 18 + 0 \;\Rightarrow\; \gcd = 18`, R`The last non-zero remainder is the gcd.`],
          [R`18 = 54 - 36 = 54 - (198 - 3 \times 54) = 4 \times 54 - 198`, R`(b) Work backwards, replacing each remainder by the line that produced it.`],
          [R`= 4(252 - 198) - 198 = 4 \times 252 - 5 \times 198`, R`Replace 54 using the first line.`],
          [R`x = 4, \ y = -5: \quad 1008 - 990 = 18`, R`Check.`]],
        a: R`\gcd = 18; \quad x = 4, \ y = -5` }
    },

    'fp2-groups': {
      tw: { q: R`Take the numbers $\{1, -1, i, -i\}$ with multiplication. If you multiply any two of them, do you always get one of the four?`,
        h: R`Try $i \times i$ and $i \times (-i)$.`,
        a: R`\text{Yes: the set is closed}`,
        y: R`$i \times i = -1$, $i \times (-i) = 1$, $(-i)^2 = -1$, and so on: every product stays in the set. With the identity 1, and inverses ($i$ and $-i$ undo each other), it is a group of order 4.` },
      tl: { q: R`Could a group of order 6 have a subgroup of order 4?`,
        h: R`Lagrange's theorem.`,
        a: R`\text{No: } 4 \text{ does not divide } 6`,
        y: R`The order of a subgroup must divide the order of the group, and 4 does not divide 6.` },
      f: [
        { n: 'The group axioms', f: R`\pa{\text{closure}}, \quad \pb{\text{associativity}}, \quad \pc{\text{identity}}, \quad \pd{\text{inverses}}`,
          p: [[R`\text{closure}`, R`combining two elements always gives an element of the set`], [R`\text{associativity}`, R`$(a * b) * c = a * (b * c)$`], [R`\text{identity}`, R`an element $e$ with $e * a = a * e = a$`], [R`\text{inverses}`, R`each $a$ has an $a^{-1}$ with $a * a^{-1} = e$`]],
          d: R`These are exactly what is needed to solve $a * x = b$ uniquely, as $x = a^{-1} * b$.`,
          u: R`Showing that a set with an operation is a group: check all four.` },
        { n: "Lagrange's theorem", f: R`|\pa{H}| \text{ divides } |\pb{G}|`,
          p: [[R`H`, R`a subgroup`], [R`G`, R`the whole finite group`]],
          d: R`The cosets of $H$ split $G$ into separate pieces, each the same size as $H$.`,
          u: R`The possible orders of subgroups and of elements. A group of prime order is cyclic.` }
      ],
      s: { q: R`The set $G = \{1, 3, 5, 7\}$ is combined by multiplication modulo 8. (a) Construct the Cayley table. (b) Show that $G$ is a group. (c) Find the order of each element, and decide whether $G$ is cyclic.`,
        st: [[R`3 \times 3 = 9 \equiv 1, \quad 3 \times 5 = 15 \equiv 7, \quad 3 \times 7 = 21 \equiv 5`, R`Multiply, then take the remainder on division by 8.`],
          [R`5 \times 5 \equiv 1, \quad 5 \times 7 = 35 \equiv 3, \quad 7 \times 7 = 49 \equiv 1`, R`Complete the table; it is symmetric because the multiplication is commutative.`],
          [R`\text{closed; identity } 1; \quad 3^{-1} = 3, \ 5^{-1} = 5, \ 7^{-1} = 7`, R`(b) Every product is in $G$, 1 is the identity, and every element is its own inverse.`],
          [R`\text{associative}`, R`Multiplication modulo 8 inherits associativity from ordinary multiplication.`],
          [R`\text{orders: } 1 \text{ has order } 1; \ 3, 5, 7 \text{ have order } 2`, R`(c) Each element other than 1 squares to 1.`],
          [R`\text{no element of order } 4 \;\Rightarrow\; \text{not cyclic}`, R`A cyclic group of order 4 needs an element of order 4. This group is the Klein four-group.`]],
        a: R`\text{a group; orders } 1, 2, 2, 2; \ \text{not cyclic}` }
    },

    'fp2-complex': {
      tw: { q: R`Describe the set of points $z$ with $|z - 2| = 2|z + 1|$. Is it a straight line?`,
        h: R`If the 2 on the right were a 1, it would be a perpendicular bisector.`,
        a: R`\text{a circle}`,
        y: R`When the ratio of the distances is not 1, the locus is a circle, a circle of Apollonius. Writing $z = x + iy$ and squaring gives the equation of a circle.` },
      tl: { q: R`Under $w = 2z$, what does the circle $|z| = 1$ become?`,
        h: R`Every point is doubled.`,
        a: R`|w| = 2`,
        y: R`$|w| = 2|z| = 2$: the circle of radius 2. For harder transformations, write $z$ in terms of $w$ and substitute into the locus of $z$.` },
      f: [
        { n: 'A circle of Apollonius', f: R`|z - \pa{a}| = \pb{k}\,|z - \pc{b}|, \qquad \pb{k} \ne 1`,
          p: [[R`a`, R`one fixed point`], [R`k`, R`the ratio of the distances`], [R`b`, R`the other fixed point`]],
          d: R`With $z = x + iy$, squaring both sides gives $x^2$ and $y^2$ terms with the same coefficient, $1 - k^2 \ne 0$: the equation of a circle.`,
          u: R`Loci defined by a ratio of distances. With $k = 1$ it is the perpendicular bisector of $ab$.` },
        { n: 'The image of a locus', f: R`w = f(z) \;\Rightarrow\; \pb{z} = f^{-1}(\pa{w}), \text{ then substitute into the locus of } \pb{z}`,
          p: [[R`w`, R`a point of the image`], [R`z`, R`the point it came from`]],
          d: R`A point $w$ is in the image exactly when the $z$ it came from lies on the original locus.`,
          u: R`Images of lines and circles under maps such as $w = \frac1z$ or $w = \frac{z + 1}{z - 1}$.` }
      ],
      s: { q: R`The transformation $T$ of the complex plane is given by $w = \dfrac1z$, $z \ne 0$. Find the image under $T$ of the line $\text{Re}(z) = \frac12$.`,
        st: [[R`z = \dfrac1w`, R`Make $z$ the subject.`],
          [R`w = u + iv: \quad \dfrac1w = \dfrac{u - iv}{u^2 + v^2}`, R`Multiply the top and the bottom by the conjugate.`],
          [R`\text{Re}\left(\dfrac1w\right) = \dfrac{u}{u^2 + v^2} = \dfrac12`, R`Substitute into the locus $\text{Re}(z) = \frac12$.`],
          [R`u^2 + v^2 = 2u \;\Rightarrow\; (u - 1)^2 + v^2 = 1`, R`Rearrange and complete the square.`],
          [R`|w - 1| = 1, \quad w \ne 0`, R`A circle with centre 1 and radius 1; $w = 0$ is left out, because no $z$ maps to it.`]],
        a: R`|w - 1| = 1 \ \ (w \ne 0)` }
    },

    'fp2-recur': {
      tw: { q: R`A loan of 1000 grows by 1% each month, and you repay 50 at the end of each month. Write a rule linking each month's balance to the one before.`,
        h: R`First it grows, then the repayment comes off.`,
        a: R`u_{n + 1} = 1.01u_n - 50`,
        y: R`Each month the balance is multiplied by 1.01 and then 50 is subtracted: a first-order linear recurrence relation, with $u_0 = 1000$.` },
      tl: { q: R`The Fibonacci rule is $F_{n + 2} = F_{n + 1} + F_n$. Try $F_n = m^n$. What equation must $m$ satisfy?`,
        h: R`Divide $m^{n + 2} = m^{n + 1} + m^n$ by $m^n$.`,
        a: R`m^2 = m + 1`,
        y: R`$m^2 - m - 1 = 0$, the auxiliary equation, with roots $\frac{1 \pm \sqrt5}{2}$. Every solution is a combination of these two geometric sequences.` },
      f: [
        { n: 'A first-order recurrence', f: R`u_{n + 1} = \pa{a}u_n + \pb{b} \;\Rightarrow\; u_n = A\,\pa{a}^n + \dfrac{\pb{b}}{1 - \pa{a}}`,
          p: [[R`a`, R`the multiplier, not 1`], [R`b`, R`the constant added each step`]],
          d: R`The constant solution satisfies $u = au + b$, so $u = \frac{b}{1 - a}$. The gap from it is multiplied by $a$ at every step.`,
          u: R`Loans, savings, populations with a fixed change each step.` },
        { n: 'A second-order recurrence', f: R`u_{n + 2} + \pa{p}u_{n + 1} + \pb{q}u_n = 0 \;\Rightarrow\; m^2 + \pa{p}m + \pb{q} = 0`,
          p: [[R`p`, R`the coefficient of $u_{n + 1}$`], [R`q`, R`the coefficient of $u_n$`]],
          d: R`Try $u_n = m^n$; dividing by $m^n$ leaves the auxiliary equation. Distinct roots give $A\alpha^n + B\beta^n$; a repeated root gives $(A + Bn)\alpha^n$.`,
          u: R`Closed forms for sequences defined by two previous terms; the starting values fix $A$ and $B$.` }
      ],
      s: { q: R`Solve the recurrence relation $u_{n + 2} = 5u_{n + 1} - 6u_n$, with $u_0 = 1$ and $u_1 = 4$.`,
        st: [[R`m^2 - 5m + 6 = 0 \;\Rightarrow\; (m - 2)(m - 3) = 0`, R`Try $u_n = m^n$; dividing by $m^n$ gives the auxiliary equation.`],
          [R`u_n = A \cdot 2^n + B \cdot 3^n`, R`Two distinct roots.`],
          [R`n = 0: \ A + B = 1; \qquad n = 1: \ 2A + 3B = 4`, R`Use the starting values.`],
          [R`B = 2, \qquad A = -1`, R`Solve the simultaneous equations.`],
          [R`u_n = 2 \cdot 3^n - 2^n`, R`The closed form.`],
          [R`u_2 = 18 - 4 = 14 = 5(4) - 6(1)`, R`Check against the recurrence relation.`]],
        a: R`u_n = 2 \cdot 3^n - 2^n` }
    },

    'fp2-matrix': {
      tw: { q: R`The matrix $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ stretches the plane. Which vectors keep their direction?`,
        h: R`Try $\mathbf i$, $\mathbf j$ and $\mathbf i + \mathbf j$.`,
        a: R`\text{multiples of } \mathbf i \text{ and multiples of } \mathbf j`,
        y: R`$\mathbf i \to 2\mathbf i$ and $\mathbf j \to 3\mathbf j$ keep their directions, scaled by 2 and by 3, but $\mathbf i + \mathbf j \to 2\mathbf i + 3\mathbf j$ turns. Vectors that keep their direction are eigenvectors, and the scale factors are the eigenvalues.` },
      tl: { q: R`If $M\mathbf v = 3\mathbf v$, what is $M^{10}\mathbf v$?`,
        h: R`Apply $M$ again and again.`,
        a: R`3^{10}\,\mathbf v`,
        y: R`Each application multiplies $\mathbf v$ by 3, so $M^{10}\mathbf v = 3^{10}\mathbf v$. That is why diagonalising, $M^n = PD^nP^{-1}$, makes powers easy.` },
      f: [
        { n: 'Eigenvalues and eigenvectors', f: R`\pa{M}\pc{\mathbf v} = \pb{\lambda}\pc{\mathbf v} \iff \det(\pa{M} - \pb{\lambda}I) = 0`,
          p: [[R`M`, R`the matrix`], [R`\lambda`, R`an eigenvalue: the scale factor`], [R`\mathbf v`, R`an eigenvector: a non-zero vector that keeps its direction`]],
          d: R`$M\mathbf v = \lambda\mathbf v$ means $(M - \lambda I)\mathbf v = \mathbf 0$ with $\mathbf v \ne \mathbf 0$, which can only happen if $M - \lambda I$ is singular.`,
          u: R`Solve the characteristic equation for $\lambda$, then solve $(M - \lambda I)\mathbf v = \mathbf 0$ for each eigenvector.` },
        { n: 'Diagonalisation', f: R`\pa{M} = \pb{P}\pc{D}\pb{P}^{-1} \;\Rightarrow\; \pa{M}^n = \pb{P}\pc{D}^n\pb{P}^{-1}`,
          p: [[R`M`, R`the matrix`], [R`P`, R`the eigenvectors as columns`], [R`D`, R`the eigenvalues on the diagonal, in the same order`]],
          d: R`$MP = PD$ column by column, because each column of $P$ is an eigenvector. In $M^n$, each inner $P^{-1}P$ cancels.`,
          u: R`Powers of matrices; for symmetric matrices, normalised eigenvectors give $P^{-1} = P^{\mathrm T}$.` }
      ],
      s: { q: R`$\mathbf M = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$. (a) Find the eigenvalues and corresponding eigenvectors of $\mathbf M$. (b) Find matrices $\mathbf P$ and $\mathbf D$ with $\mathbf M = \mathbf P\mathbf D\mathbf P^{-1}$.`,
        st: [[R`\det\begin{pmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{pmatrix} = (4 - \lambda)(3 - \lambda) - 2`, R`The characteristic equation.`],
          [R`\lambda^2 - 7\lambda + 10 = 0 \;\Rightarrow\; \lambda = 5 \text{ or } \lambda = 2`, R`Factorise: $(\lambda - 5)(\lambda - 2)$.`],
          [R`\lambda = 5: \ \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}\mathbf v = \mathbf 0 \;\Rightarrow\; \mathbf v = \begin{pmatrix} 1 \\ 1 \end{pmatrix}`, R`Solve $(\mathbf M - 5\mathbf I)\mathbf v = \mathbf 0$: both rows say $x = y$.`],
          [R`\lambda = 2: \ \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}\mathbf v = \mathbf 0 \;\Rightarrow\; \mathbf v = \begin{pmatrix} 1 \\ -2 \end{pmatrix}`, R`Both rows say $2x + y = 0$.`],
          [R`\mathbf P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \quad \mathbf D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}`, R`(b) Eigenvectors as columns, with the eigenvalues in the same order.`]],
        a: R`\lambda = 5: \tbinom11; \ \lambda = 2: \tbinom{1}{-2}; \quad \mathbf P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \ \mathbf D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}` }
    },

    'fp2-integ': {
      tw: { q: R`Roughly how long is the curve $y = x^2$ from $x = 0$ to $x = 1$? More or less than the straight line from $(0, 0)$ to $(1, 1)$?`,
        h: R`The straight line is $\sqrt2 \approx 1.41$ long.`,
        a: R`\text{a little more: about } 1.48`,
        y: R`The curve bends, so it is longer than the chord, $\sqrt2 \approx 1.414$. The arc length integral $\int_0^1 \sqrt{1 + 4x^2}\,dx$ gives about 1.479.` },
      tl: { q: R`Let $I_n = \displaystyle\int_0^1 x^ne^x\,dx$. Using integration by parts, how is $I_n$ related to $I_{n - 1}$?`,
        h: R`Take $u = x^n$ and $\frac{dv}{dx} = e^x$.`,
        a: R`I_n = e - nI_{n - 1}`,
        y: R`$I_n = \left[x^ne^x\right]_0^1 - n\int_0^1 x^{n - 1}e^x\,dx = e - nI_{n - 1}$. A reduction formula steps $n$ down until you reach an integral you can do.` },
      f: [
        { n: 'Arc length', f: R`s = \int_{\pa{a}}^{\pb{b}} \sqrt{1 + \left(\pc{\dfrac{dy}{dx}}\right)^2}\,dx`,
          p: [[R`a`, R`where the arc starts`], [R`b`, R`where it ends`], [R`\dfrac{dy}{dx}`, R`the gradient of the curve`]],
          d: R`A tiny piece of the curve is nearly straight, with length $\sqrt{\delta x^2 + \delta y^2} = \sqrt{1 + \left(\frac{\delta y}{\delta x}\right)^2}\,\delta x$.`,
          u: R`Lengths of curves. For a parametric curve, $s = \int\sqrt{\dot x^2 + \dot y^2}\,dt$.` },
        { n: 'The area of a surface of revolution', f: R`S = 2\pi\int \pa{y}\,\pb{ds}`,
          p: [[R`y`, R`the distance from the axis: the radius of each band`], [R`ds`, R`a small piece of arc length, which contains the square root`]],
          d: R`Each small piece of arc, of length $\delta s$, sweeps out a thin band of circumference $2\pi y$ when rotated about the $x$-axis.`,
          u: R`Curved surface areas when an arc is rotated about the $x$-axis.` }
      ],
      s: { q: R`Find the length of the curve $y = \cosh x$ from $x = 0$ to $x = \ln 2$.`,
        st: [[R`\dfrac{dy}{dx} = \sinh x`, R`Differentiate.`],
          [R`1 + \sinh^2 x = \cosh^2 x`, R`The hyperbolic identity removes the square root.`],
          [R`s = \int_0^{\ln 2}\sqrt{\cosh^2 x}\,dx = \int_0^{\ln 2}\cosh x\,dx`, R`$\cosh x > 0$, so the square root is just $\cosh x$.`],
          [R`= \left[\sinh x\right]_0^{\ln 2} = \sinh(\ln 2)`, R`Integrate.`],
          [R`\sinh(\ln 2) = \dfrac{2 - \frac12}{2} = \dfrac34`, R`$e^{\ln 2} = 2$ and $e^{-\ln 2} = \frac12$.`]],
        a: R`\tfrac34` }
    }
  });
})();
