/* Elements — the three courses and their lessons, in the order the exam boards and textbooks use.
   IGCSE follows the Cambridge IGCSE Mathematics 0580 syllabus (Extended, 2025–2027): every topic code E1.1–E9.7, in order.
   IGCSE Core follows the same syllabus's Core content (2025–2027): every topic code C1.1–C9.5, in order, and nothing Extended only.
   A Level follows Pearson Edexcel 9MA0 chapter by chapter (Pure, Statistics and Mechanics, Year 1 then Year 2).
   Further follows Pearson Edexcel 9FM0 chapter by chapter: Core Pure 1 and 2, then all eight optional papers.
   Additional Maths follows the Cambridge IGCSE Additional Mathematics 0606 syllabus (2025–2027), topic by topic.
   Each lesson: course, unit, id, title, reference, symbol, one-line summary, key ideas, and the usual trap. */
(function () {
  const EL = (window.EL = window.EL || {});
  const R = String.raw;

  EL.books = [
    { id: 'ig', n: 'I', short: 'IGCSE', title: 'IGCSE Mathematics', board: 'Cambridge IGCSE 0580 · Extended', sym: '√',
      blurb: 'Every topic of the 0580 Extended syllabus, E1.1 to E9.7, in syllabus order.' },
    { id: 'ic', n: 'I', short: 'IGCSE Core', title: 'IGCSE Core Mathematics', board: 'Cambridge IGCSE 0580 · Core', sym: '√',
      blurb: 'Every topic of the 0580 Core syllabus, C1.1 to C9.5, in syllabus order.' },
    { id: 'am', n: 'I+', short: 'Add Maths', title: 'Additional Mathematics', board: 'Cambridge IGCSE 0606', sym: 'f',
      blurb: 'All fourteen topics of the 0606 syllabus, from functions to calculus, in syllabus order.' },
    { id: 'ma', n: 'II', short: 'A Level', title: 'A Level Mathematics', board: 'Pearson Edexcel 9MA0', sym: '∫',
      blurb: 'Pure, Statistics and Mechanics, chapter by chapter as in the Pearson Year 1 and Year 2 textbooks.' },
    { id: 'fm', n: 'III', short: 'Further', title: 'A Level Further Mathematics', board: 'Pearson Edexcel 9FM0', sym: 'ℂ',
      blurb: 'Core Pure 1 and 2, then all eight optional papers, chapter by chapter as in the Pearson textbooks.' }
  ];

  EL.chapters = {
    ig: [['num', 'Number'], ['alg', 'Algebra and graphs'], ['coord', 'Coordinate geometry'], ['geo', 'Geometry'], ['mens', 'Mensuration'], ['trig', 'Trigonometry'], ['vec', 'Transformations and vectors'], ['prob', 'Probability'], ['stat', 'Statistics']],
    ic: [['num', 'Number'], ['alg', 'Algebra and graphs'], ['coord', 'Coordinate geometry'], ['geo', 'Geometry'], ['mens', 'Mensuration'], ['trig', 'Trigonometry'], ['vec', 'Transformations'], ['prob', 'Probability'], ['stat', 'Statistics']],
    am: [['fn', 'Functions'], ['qf', 'Quadratic functions'], ['poly', 'Factors of polynomials'], ['eq', 'Equations, inequalities and graphs'], ['sim', 'Simultaneous equations'], ['log', 'Logarithmic and exponential functions'], ['line', 'Straight-line graphs'], ['circ', 'Coordinate geometry of the circle'], ['rad', 'Circular measure'], ['trig', 'Trigonometry'], ['pc', 'Permutations and combinations'], ['ser', 'Series'], ['vec', 'Vectors in two dimensions'], ['calc', 'Differentiation and integration']],
    ma: [['p1', 'Pure · Year 1'], ['s1', 'Statistics · Year 1'], ['m1', 'Mechanics · Year 1'], ['p2', 'Pure · Year 2'], ['s2', 'Statistics · Year 2'], ['m2', 'Mechanics · Year 2']],
    fm: [['cp1', 'Core Pure 1'], ['cp2', 'Core Pure 2'], ['fp1', 'Further Pure 1 · Paper 3A'], ['fp2', 'Further Pure 2 · Paper 4A'], ['fs1', 'Further Statistics 1 · Paper 3B'], ['fs2', 'Further Statistics 2 · Paper 4B'],
      ['fm1', 'Further Mechanics 1 · Paper 3C'], ['fm2', 'Further Mechanics 2 · Paper 4C'], ['d1', 'Decision Mathematics 1 · Paper 3D'], ['d2', 'Decision Mathematics 2 · Paper 4D']]
  };

  const T = [];
  const t = (b, ch, id, title, ref, sym, s, k, x) => T.push({ b, ch, id, title, ref, sym, s, k, x });

  /* ===================== IGCSE · Cambridge 0580 Extended ===================== */
  t('ig', 'num', 'ig-types', 'Types of number and sets', 'E1.1–E1.2', 'ℕ', 'Natural numbers, integers, primes, factors and multiples, HCF and LCM, rational and irrational numbers, and sets with Venn diagrams.', [
    R`Natural numbers are $1, 2, 3, \dots$; integers are the whole numbers, positive, zero and negative. Square numbers are $1, 4, 9, 16, \dots$ and cube numbers $1, 8, 27, 64, \dots$; six billion is $6\,000\,000\,000$.`,
    R`A factor divides a number exactly; a multiple is in its times table. A prime has exactly two factors, $1$ and itself, so $1$ is not prime and $2$ is the only even prime.`,
    R`Every whole number above 1 is a product of primes in exactly one way: $360 = 2^3 \times 3^2 \times 5$.`,
    R`HCF: the lowest power of each common prime. LCM: the highest power of every prime that appears. For $360$ and $84 = 2^2 \times 3 \times 7$: HCF $= 12$, LCM $= 2520$.`,
    R`Rational numbers can be written $\frac pq$ with integers $p$ and $q \ne 0$; recurring decimals are rational, while $\sqrt 2$ and $\pi$ are irrational.`,
    R`The reciprocal of a number is $1$ divided by it: the reciprocal of $5$ is $\frac15$ and of $\frac23$ is $\frac32$. A number times its reciprocal is $1$, and $0$ has no reciprocal.`,
    R`Set notation: $n(A)$, $A \cup B$, $A \cap B$, $A'$, $\varnothing$, $\mathscr E$; $x \in A$ means $x$ is an element of $A$, and $A \subseteq B$ means every element of $A$ is in $B$.`,
    R`A set can be given by a rule: $\{x : x \text{ is an integer},\ 2 \le x < 7\} = \{2, 3, 4, 5, 6\}$, and $7 \notin$ this set. $A \not\subseteq B$ means some element of $A$ is not in $B$.`,
    R`In a Venn diagram, fill the intersection first, then the rest of each set, then the region outside.`,
    R`With three sets, fill the region in all three first, then the regions in exactly two sets, then exactly one, and last the region outside all three.`
  ], R`1 is not prime, and $\frac{22}{7}$ is only an approximation to $\pi$.`);
  t('ig', 'num', 'ig-fdp', 'Powers, roots, fractions and decimals', 'E1.3–E1.6', '¾', 'Squares, cubes and roots, converting between fractions, decimals and percentages, ordering, and the four operations.', [
    R`Squares $1, 4, 9, 16, \dots$ and cubes $1, 8, 27, 64, \dots$; $\sqrt{144} = 12$ and $\sqrt[3]{125} = 5$.`,
    R`Other powers and roots: $2^5 = 32$, $\sqrt[4]{81} = 3$ because $3^4 = 81$, and $\sqrt[3]{-8} = -2$.`,
    R`A proper fraction is less than $1$, an improper fraction has a numerator larger than its denominator, and a mixed number has a whole part: $2\frac34 = \frac{11}{4}$. Convert by dividing: $\frac38 = 0.375 = 37.5\%$.`,
    R`A recurring decimal as a fraction: if $x = 0.\dot 4\dot 5$ then $100x - x = 45$, so $x = \frac{45}{99} = \frac{5}{11}$.`,
    R`When only part of the decimal recurs, line up the recurring parts: $x = 0.1\dot 7$ gives $100x - 10x = 17.\dot 7 - 1.\dot 7 = 16$, so $x = \frac{16}{90} = \frac{8}{45}$.`,
    R`To order fractions, decimals and percentages, write them all as decimals first; use $<$, $\le$, $>$ and $\ge$.`,
    R`Divide by a fraction by multiplying by its reciprocal: $\frac23 \div \frac45 = \frac23 \times \frac54 = \frac56$.`,
    R`With negative numbers, subtracting a negative adds: $-3 - (-5) = 2$, and two negatives multiply to a positive: $-4 \times (-6) = 24$. A temperature of $-7^\circ\text{C}$ that rises by $12^\circ\text{C}$ reaches $5^\circ\text{C}$.`,
    R`Order of operations: brackets, then indices, then division and multiplication, then addition and subtraction.`
  ], R`Mixed numbers must be made improper before multiplying or dividing: $1\frac12 \times 1\frac12 = \frac94$, not $1\frac14$.`);
  t('ig', 'num', 'ig-stdform', 'Indices and standard form', 'E1.7–E1.8', '10ⁿ', 'The laws of indices with zero, negative and fractional powers, and writing and calculating with numbers in standard form.', [
    R`$a^m \times a^n = a^{m+n}$, $\;a^m \div a^n = a^{m-n}$, $\;(a^m)^n = a^{mn}$.`,
    R`$a^0 = 1$, $\;a^{-n} = \dfrac{1}{a^n}$, $\;a^{\frac1n} = \sqrt[n]{a}$, $\;a^{\frac mn} = \left(\sqrt[n]{a}\right)^m$; so $27^{\frac23} = 3^2 = 9$.`,
    R`Standard form is $A \times 10^n$ with $1 \le A < 10$ and $n$ an integer: $0.000\,72 = 7.2 \times 10^{-4}$.`,
    R`To write a number in standard form as an ordinary number, move the decimal point $n$ places: $3.06 \times 10^5 = 306\,000$ and $4.6 \times 10^{-3} = 0.0046$.`,
    R`To multiply, multiply the $A$ parts and add the powers, then readjust: $(3 \times 10^4)(5 \times 10^3) = 15 \times 10^7 = 1.5 \times 10^8$.`,
    R`To divide, divide the $A$ parts and subtract the powers, then readjust: $\dfrac{6 \times 10^3}{8 \times 10^{-2}} = 0.75 \times 10^5 = 7.5 \times 10^4$.`,
    R`To add or subtract, write both numbers with the same power of 10 first.`
  ], R`$2^{-3} = \frac18$, not $-8$; and $34 \times 10^5$ is not in standard form (it is $3.4 \times 10^6$).`);
  t('ig', 'num', 'ig-accuracy', 'Estimation and limits of accuracy', 'E1.9–E1.10', '≈', 'Rounding to decimal places and significant figures, estimating, and upper and lower bounds, including bounds of calculations.', [
    R`Round to decimal places by counting digits after the point, and to significant figures by counting from the first non-zero digit: $3.4762 = 3.48$ (2 d.p.), $0.040\,72 = 0.0407$ (3 s.f.), and $5764 = 6000$ to the nearest thousand.`,
    R`Estimate by rounding to 1 significant figure: $\dfrac{48.7 \times 3.1}{0.52} \approx \dfrac{50 \times 3}{0.5} = 300$.`,
    R`Give a final answer to a sensible accuracy: 3 s.f. unless the question says otherwise, money to the nearest cent, and round only at the end.`,
    R`A length of 7.3 cm to 1 d.p. lies in $7.25 \le l < 7.35$: half a unit of accuracy each way.`,
    R`The maximum of $a + b$ or $ab$ uses both upper bounds; the maximum of $a - b$ is the upper bound of $a$ minus the lower bound of $b$.`,
    R`The maximum of $\dfrac ab$ is the upper bound of $a$ over the lower bound of $b$.`
  ], R`The upper bound of 7.3 (to 1 d.p.) is 7.35, not 7.34 or 7.349.`);
  t('ig', 'num', 'ig-ratio', 'Ratio, proportion and rates', 'E1.11–E1.12', ':', 'Simplifying ratios, sharing in a ratio, direct proportion, and rates such as speed, density and pressure.', [
    R`Simplify a ratio by dividing every part by their HCF: $20 : 30 : 40 = 2 : 3 : 4$. Use the same units first: $50\text{ cm} : 2\text{ m} = 50 : 200 = 1 : 4$.`,
    R`Share 60 in the ratio $2:3$: there are 5 parts, each 12, giving 24 and 36.`,
    R`Unitary method: if 5 pens cost 3.40, one costs 0.68 and 8 cost 5.44.`,
    R`For the best value, compare the cost of the same amount: $500$ g for $2.40$ is $0.48$ per $100$ g, and $750$ g for $3.45$ is $0.46$ per $100$ g, so the larger pack is better value.`,
    R`$\text{speed} = \dfrac{\text{distance}}{\text{time}}$, $\;\text{density} = \dfrac{\text{mass}}{\text{volume}}$, $\;\text{pressure} = \dfrac{\text{force}}{\text{area}}$.`,
    R`Other rates work the same way: pay per hour, flow rate in litres per minute, fuel consumption in km per litre, and population density $= \dfrac{\text{population}}{\text{area}}$.`,
    R`Convert units first: $72\ \text{km/h} = \dfrac{72\,000\ \text{m}}{3600\ \text{s}} = 20\ \text{m/s}$.`
  ], R`Average speed is total distance ÷ total time, not the mean of the speeds.`);
  t('ig', 'num', 'ig-percent', 'Percentages, calculators, time and money', 'E1.13–E1.16', '%', 'Percentage change, reverse percentages, simple and compound interest, using a calculator, time and money.', [
    R`Find a percentage of an amount with a multiplier: $35\%$ of $80$ is $0.35 \times 80 = 28$. Write one quantity as a percentage of another by dividing: $18$ out of $72$ is $\frac{18}{72} \times 100\% = 25\%$.`,
    R`An increase of $r\%$ multiplies by $1 + \frac{r}{100}$; a decrease multiplies by $1 - \frac{r}{100}$.`,
    R`Percentage change $= \dfrac{\text{change}}{\text{original}} \times 100\%$.`,
    R`Profit and loss are percentage changes on the cost price; a discount is a decrease; a deposit is a part paid first. Bought for $40$ and sold for $50$ is a $25\%$ profit.`,
    R`Reverse percentage: after a 20% rise the price is 96, so the original price was $96 \div 1.2 = 80$.`,
    R`Simple interest $I = \dfrac{PRT}{100}$; compound interest gives $P\left(1 + \frac{r}{100}\right)^n$.`,
    R`Use the calculator efficiently: keep full values until the end. Read the display in context: $4.8$ in money is $4.80$, and $3.25$ hours is $3$ hours $15$ minutes.`,
    R`Time: 2 h 45 min $= 2.75$ h. Currency: multiply by the exchange rate to convert.`,
    R`The 24-hour clock writes 3.15 p.m. as 15 15. For time zones, find the arrival time in one zone's time, then add or subtract the time difference for the local time.`
  ], R`A rise of 20% then a fall of 20% does not return to the start: $1.2 \times 0.8 = 0.96$.`);
  t('ig', 'num', 'ig-growth', 'Exponential growth and decay', 'E1.17', 'eˣ', 'Repeated percentage change, depreciation and growth, using a multiplier raised to a power.', [
    R`Growth by $r\%$ a year for $n$ years: $A = P\left(1 + \frac{r}{100}\right)^n$; decay: $A = P\left(1 - \frac{r}{100}\right)^n$.`,
    R`The multiplier says it all: $\times 1.035$ is 3.5% growth and $\times 0.85$ is 15% decay.`,
    R`To find when a value passes a target, try whole numbers of years.`,
    R`Half-life: the time for a decaying quantity to halve.`
  ], R`Compound growth is not $P$ plus $n$ lots of $r\%$ of $P$; that is simple interest.`);
  t('ig', 'num', 'ig-surds', 'Surds', 'E1.18', '√', 'Simplifying surds and rationalising the denominator.', [
    R`$\sqrt{ab} = \sqrt a\sqrt b$: $\sqrt{72} = \sqrt{36}\sqrt 2 = 6\sqrt 2$.`,
    R`Collect like surds: $3\sqrt 2 + 5\sqrt 2 = 8\sqrt 2$, but $\sqrt 2 + \sqrt 3$ does not simplify.`,
    R`Expand brackets with surds like algebra, using $\sqrt a \times \sqrt a = a$: $(3 + \sqrt2)(1 - \sqrt2) = 3 - 3\sqrt2 + \sqrt2 - 2 = 1 - 2\sqrt2$.`,
    R`Rationalise: $\dfrac{6}{\sqrt 3} = \dfrac{6\sqrt 3}{3} = 2\sqrt 3$.`,
    R`With two terms, use the conjugate: $\dfrac{1}{3 + \sqrt 2} = \dfrac{3 - \sqrt 2}{9 - 2} = \dfrac{3 - \sqrt 2}{7}$.`
  ], R`$\sqrt{a + b} \ne \sqrt a + \sqrt b$: $\sqrt{9 + 16} = 5$, not 7.`);

  t('ig', 'alg', 'ig-manip', 'Algebraic manipulation', 'E2.1–E2.2', 'x²', 'Substituting, expanding brackets, factorising (including quadratics and the difference of two squares) and completing the square.', [
    R`Letters stand for numbers. Substitute with brackets: if $a = -3$, $2a^2 = 2 \times (-3)^2 = 18$. Collect like terms: $2a^2 + 3ab - 1 + 5a^2 - 9ab + 4 = 7a^2 - 6ab + 3$.`,
    R`Expand: $(x + 3)(x - 5) = x^2 - 2x - 15$ and $(2x - 1)^2 = 4x^2 - 4x + 1$.`,
    R`Expand three brackets two at a time: $(x - 2)(x + 3)(2x + 1) = (x^2 + x - 6)(2x + 1) = 2x^3 + 3x^2 - 11x - 6$.`,
    R`Factorise fully by taking out the HCF of every term: $9x^2 + 15xy = 3x(3x + 5y)$.`,
    R`With four terms, factorise in pairs, then take out the common bracket: $ax + bx + 2ay + 2by = x(a + b) + 2y(a + b) = (a + b)(x + 2y)$.`,
    R`Factorise $x^2 + bx + c$ with two numbers that multiply to $c$ and add to $b$: $x^2 + x - 12 = (x + 4)(x - 3)$.`,
    R`Difference of two squares: $a^2 - b^2 = (a - b)(a + b)$.`,
    R`Perfect squares: $a^2 + 2ab + b^2 = (a + b)^2$, so $x^2 + 10x + 25 = (x + 5)^2$ and $4x^2 - 12x + 9 = (2x - 3)^2$.`,
    R`For $ax^2 + bx + c$, split the middle term: $6x^2 + 7x - 3$ has $6 \times (-3) = -18 = 9 \times (-2)$, giving $(3x - 1)(2x + 3)$.`,
    R`For $ax^3 + bx^2 + cx$, take out $x$ first, then factorise the quadratic: $2x^3 + 5x^2 - 3x = x(2x - 1)(x + 3)$.`,
    R`Complete the square: $x^2 + 6x + 2 = (x + 3)^2 - 7$.`,
    R`When $x^2$ has a coefficient, take it out of the $x$ terms first: $2x^2 - 12x + 5 = 2(x^2 - 6x) + 5 = 2(x - 3)^2 - 13$.`
  ], R`$(x + 3)^2 \ne x^2 + 9$: the middle term $6x$ is easy to lose.`);
  t('ig', 'alg', 'ig-algfrac', 'Algebraic fractions and indices', 'E2.3–E2.4', '÷', 'Simplifying, adding, multiplying and dividing algebraic fractions, and the laws of indices with letters.', [
    R`Factorise first, then cancel common factors: $\dfrac{x^2 - 9}{x^2 + 3x} = \dfrac{(x - 3)(x + 3)}{x(x + 3)} = \dfrac{x - 3}{x}$.`,
    R`With number denominators, use their LCM: $\dfrac x3 + \dfrac{x - 4}{2} = \dfrac{2x + 3(x - 4)}{6} = \dfrac{5x - 12}{6}$.`,
    R`Add over a common denominator: $\dfrac2x + \dfrac{3}{x + 1} = \dfrac{2(x + 1) + 3x}{x(x + 1)} = \dfrac{5x + 2}{x(x + 1)}$.`,
    R`To multiply, multiply the tops and the bottoms, cancelling first where you can: $\dfrac{3a}{4} \times \dfrac{9a}{10} = \dfrac{27a^2}{40}$.`,
    R`Divide by multiplying by the reciprocal of the second fraction.`,
    R`Indices with letters: $(2x^3)^4 = 16x^{12}$ and $\left(\dfrac{27x^6}{8}\right)^{\frac13} = \dfrac{3x^2}{2}$.`,
    R`Negative and fractional indices follow the same laws: $6x^{-2} \div 2x^{\frac12} = 3x^{-\frac52}$ and $\left(\dfrac{x^6}{8}\right)^{-\frac13} = \dfrac{2}{x^2}$.`,
    R`Solve index equations by matching bases: $4^x = 32 \Rightarrow 2^{2x} = 2^5 \Rightarrow x = \frac52$.`,
    R`With the unknown on both sides, write both sides with one base and equate the indices: $5^{x + 1} = 25^x = 5^{2x}$, so $x + 1 = 2x$ and $x = 1$.`
  ], R`Cancel factors, never terms: $\dfrac{x + 3}{x}$ is not 3.`);
  t('ig', 'alg', 'ig-linear', 'Linear and simultaneous equations', 'E2.5', '=', 'Linear and fractional equations, changing the subject, and simultaneous equations, including one linear and one quadratic.', [
    R`Form equations from words: two consecutive even numbers are $2n$ and $2n + 2$, with product $2n(2n + 2)$. A problem with two unknowns gives two equations to solve simultaneously.`,
    R`Do the same to both sides; with fractions, multiply every term by the common denominator first.`,
    R`With $x$ in a denominator, multiply every term by each denominator: $\dfrac{x}{2x + 1} = 4 \Rightarrow x = 8x + 4 \Rightarrow x = -\frac47$.`,
    R`Change the subject: $v^2 = u^2 + 2as \Rightarrow s = \dfrac{v^2 - u^2}{2a}$. If the new subject appears twice, collect those terms and factorise.`,
    R`If the subject is squared or under a root, isolate that part, then undo it: $T = 2\pi\sqrt{\dfrac lg} \Rightarrow l = \dfrac{gT^2}{4\pi^2}$.`,
    R`Simultaneous linear equations: match the coefficients of one letter, then add or subtract to eliminate it (or substitute).`,
    R`One linear and one quadratic: substitute the linear equation into the quadratic, solve, then find the partner values.`
  ], R`When you multiply an equation through, multiply every term, on both sides.`);
  t('ig', 'alg', 'ig-quadratic', 'Quadratic equations', 'E2.5', '±', 'Solving quadratic equations by factorising, completing the square and the formula, and forming them from problems.', [
    R`Make one side zero, then factorise: $x^2 - x - 6 = 0 \Rightarrow (x - 3)(x + 2) = 0 \Rightarrow x = 3$ or $x = -2$.`,
    R`The formula: $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$; give answers to the accuracy asked.`,
    R`Completing the square: $x^2 + 6x - 1 = 0 \Rightarrow (x + 3)^2 = 10 \Rightarrow x = -3 \pm \sqrt{10}$.`,
    R`In word problems, reject solutions that make no sense, such as a negative length.`
  ], R`$x^2 = 4x$ has two solutions; dividing both sides by $x$ loses $x = 0$.`);
  t('ig', 'alg', 'ig-ineq', 'Inequalities', 'E2.6', '<', 'Solving linear inequalities, showing them on a number line, and regions defined by inequalities on a graph.', [
    R`Solve like an equation, but reverse the sign when you multiply or divide by a negative: $-2x < 6 \Rightarrow x > -3$.`,
    R`Solve a double inequality by doing the same to all three parts: $-3 \le 3x - 2 < 7 \Rightarrow -1 \le 3x < 9 \Rightarrow -\frac13 \le x < 3$.`,
    R`On a number line, a filled circle means the end point is included ($\le$, $\ge$); an open circle means it is not.`,
    R`On a graph, draw each boundary (solid for $\le$, $\ge$, broken for $<$, $>$) and shade the unwanted region, unless the question says otherwise.`,
    R`To list the inequalities that define a region, find each boundary line's equation, then test a point inside to choose each sign: the triangle bounded by solid lines $y = 2x$, $x = 3$ and $y = 1$ contains $(2, 2)$, so it is $y \le 2x$, $x \le 3$, $y \ge 1$.`,
    R`The integers satisfying $-2 < x \le 3$ are $-1, 0, 1, 2, 3$.`
  ], R`Dividing by a negative reverses the inequality; forgetting this gives the opposite region.`);
  t('ig', 'alg', 'ig-seq', 'Sequences', 'E2.7', 'uₙ', 'Continuing patterns and finding the nth term of linear, quadratic, cubic and exponential sequences.', [
    R`A term-to-term rule gives the next term from the one before (add $3$, double). A position-to-term rule gives any term directly: if $T_n = 3n + 2$, then $T_{10} = 32$.`,
    R`Linear: a constant difference $d$; the $n$th term is $dn + (u_1 - d)$. For $5, 8, 11, \dots$ it is $3n + 2$.`,
    R`Quadratic: a constant second difference $2a$; the $n$th term is $an^2 + bn + c$.`,
    R`Exponential: a constant ratio $r$; the $n$th term is $u_1 r^{n-1}$, so $3, 6, 12, \dots$ is $3 \times 2^{n-1}$.`,
    R`Simple cubic sequences come from $n^3$: $2, 9, 28, 65, \dots$ is $n^3 + 1$.`,
    R`Compare with sequences you know: $2, 5, 10, 17, \dots$ is one more than the squares, so $T_n = n^2 + 1$, and $3, 5, 9, 17, \dots$ is $2^n + 1$.`
  ], R`In a quadratic sequence, the coefficient of $n^2$ is half the second difference.`);
  t('ig', 'alg', 'ig-prop', 'Proportion', 'E2.8', '∝', 'Direct and inverse proportion, written as equations with a constant of proportion.', [
    R`$y \propto x^2$ means $y = kx^2$; $\;y \propto \dfrac{1}{\sqrt x}$ means $y = \dfrac{k}{\sqrt x}$.`,
    R`Cube and cube root work the same way: $y \propto x^3$ means $y = kx^3$, and $y$ inversely proportional to $\sqrt[3]{x}$ means $y = \dfrac{k}{\sqrt[3]{x}}$.`,
    R`Find $k$ from one pair of values, then use the equation.`,
    R`If $y \propto x^2$ and $x$ doubles, $y$ is multiplied by 4; if $y \propto \frac1x$ and $x$ doubles, $y$ halves.`
  ], R`"Inversely proportional to the square of $x$" is $y = \dfrac{k}{x^2}$.`);
  t('ig', 'alg', 'ig-practical', 'Graphs in practical situations', 'E2.9', 'v', 'Travel and conversion graphs, gradients as rates, and the area under a speed–time graph as distance.', [
    R`On a distance–time graph the gradient is the speed; a horizontal line means the object is stationary.`,
    R`On a curved distance–time graph, the speed at an instant is the gradient of the tangent there: draw the tangent, then work out rise over run.`,
    R`On a speed–time graph the gradient is the acceleration and the area under the graph is the distance travelled.`,
    R`A negative gradient on a speed–time graph is a deceleration: slowing from $20$ m/s to $0$ in $8$ s is a deceleration of $2.5\text{ m/s}^2$.`,
    R`Split the area into triangles, rectangles and trapezia: a trapezium has area $\frac12(a + b)h$.`,
    R`Conversion graphs are straight lines through the origin when the quantities are in proportion.`,
    R`To draw a graph from data, choose scales that use most of the grid, label both axes with units, and plot each point as a small cross.`
  ], R`On a speed–time graph a horizontal line means constant speed, not standing still.`);
  t('ig', 'alg', 'ig-graphs', 'Graphs of functions', 'E2.10–E2.11', 'f', 'Drawing, recognising and sketching linear, quadratic, cubic, reciprocal and exponential graphs, and solving equations with them.', [
    R`Make a table of values, plot each point as a small cross and join the points with a smooth curve: for $y = x^3 + x - 4$, $x = 2$ gives $y = 6$. Graphs of $ax^n$ (with $n = -2, -1, -\frac12, 0, \frac12, 1, 2, 3$) and $ab^x + c$ are drawn this way.`,
    R`Shapes: $y = x^2$ (a parabola), $y = x^3$ (a cubic), $y = \frac1x$ (two branches with asymptotes on the axes), $y = 2^x$ (through $(0, 1)$).`,
    R`An asymptote is a line the graph approaches but never meets: $y = \dfrac ax + b$ has asymptotes $x = 0$ and $y = b$, and $y = ar^x + b$ has the horizontal asymptote $y = b$. Graphs of exponential growth and decay have this shape.`,
    R`Completing the square gives a quadratic's turning point: $y = x^2 - 4x + 7 = (x - 2)^2 + 3$ has its minimum at $(2, 3)$ and line of symmetry $x = 2$.`,
    R`Factorise to find where a cubic meets the $x$-axis: $y = x^3 - x^2 - 2x = x(x - 2)(x + 1)$ has roots $-1$, $0$ and $2$; with a positive $x^3$ term it rises from bottom left to top right.`,
    R`To solve $f(x) = g(x)$ graphically, read the $x$-coordinates where the graphs cross.`,
    R`To solve $x^2 - 3x - 1 = 0$ with the graph of $y = x^2 - 2x + 1$, draw $y = x + 2$ and read where it crosses the curve.`,
    R`Estimate the gradient of a curve at a point by drawing a tangent there.`,
    R`A sketch shows the shape, the intercepts with the axes and the turning points.`
  ], R`Join plotted points with a smooth curve, not straight segments.`);
  t('ig', 'alg', 'ig-diff', 'Differentiation', 'E2.12', "f'", 'The gradient function of $ax^n$, gradients of curves, and finding and classifying turning points.', [
    R`$\dfrac{d}{dx}\left(ax^n\right) = anx^{n-1}$: $\;y = 2x^3 - 5x + 4 \Rightarrow \dfrac{dy}{dx} = 6x^2 - 5$.`,
    R`Expand brackets before differentiating: $y = (2x - 1)(x + 3) = 2x^2 + 5x - 3$, so $\dfrac{dy}{dx} = 4x + 5$.`,
    R`The gradient at a point: substitute its $x$-coordinate into $\dfrac{dy}{dx}$.`,
    R`Turning points: solve $\dfrac{dy}{dx} = 0$, then find $y$.`,
    R`Classify them with the second derivative: $\dfrac{d^2y}{dx^2} > 0$ is a minimum, $< 0$ a maximum.`,
    R`Or check the gradient either side of the turning point: $+,\ 0,\ -$ is a maximum and $-,\ 0,\ +$ is a minimum.`
  ], R`A constant differentiates to 0, and $5x$ to 5.`);
  t('ig', 'alg', 'ig-func', 'Functions', 'E2.13', 'g∘f', 'Function notation, domain and range, inverse functions and composite functions.', [
    R`$f(x) = 2x + 3$ means $f(4) = 11$.`,
    R`The domain is the set of inputs and the range is the set of outputs: $h(x) = 2x^2 + 3$ has range $h(x) \ge 3$. A mapping diagram joins each input to its output.`,
    R`$fg(x)$ means apply $g$ first, then $f$: if $g(x) = x^2$ then $fg(x) = 2x^2 + 3$.`,
    R`Inverse: write $y = f(x)$, swap $x$ and $y$, rearrange: $f^{-1}(x) = \dfrac{x - 3}{2}$.`,
    R`$f^{-1}f(x) = x$: the inverse undoes the function.`
  ], R`$f^{-1}(x)$ is not $\dfrac{1}{f(x)}$.`);

  t('ig', 'coord', 'ig-lines', 'Coordinates, gradient, length and midpoint', 'E3.1–E3.4', 'm', 'Plotting points, drawing straight-line graphs, the gradient between two points, and the length and midpoint of a line segment.', [
    R`Gradient $m = \dfrac{y_2 - y_1}{x_2 - x_1}$: rise over run.`,
    R`Midpoint $= \left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$.`,
    R`Length $= \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, by Pythagoras.`,
    R`To draw $y = 2x - 1$, use a table of values, or plot the intercept and step out the gradient.`,
    R`To draw a line like $3x + 2y = 6$, find where it crosses the axes: $x = 0$ gives $(0, 3)$ and $y = 0$ gives $(2, 0)$. Join them with a ruler and extend the line.`
  ], R`Subtract the coordinates in the same order on the top and the bottom of the gradient.`);
  t('ig', 'coord', 'ig-lineq', 'Equations of lines, parallel and perpendicular', 'E3.5–E3.7', '∥', 'Finding the equation of a straight line, and parallel and perpendicular lines, including perpendicular bisectors.', [
    R`$y = mx + c$: gradient $m$, $y$-intercept $c$. Rearrange $3x + 2y = 6$ as $y = -\frac32x + 3$.`,
    R`Vertical lines are $x = k$ and horizontal lines are $y = k$. Give equations fully simplified, such as $y = \frac23x - 4$ or $2x - 3y = 12$; from a drawn graph, read $c$ on the $y$-axis and count squares for $m$.`,
    R`Through $(x_1, y_1)$ with gradient $m$: $y - y_1 = m(x - x_1)$.`,
    R`Parallel lines have equal gradients; perpendicular gradients multiply to $-1$: $m_2 = -\dfrac{1}{m_1}$.`,
    R`The perpendicular bisector of $AB$ passes through the midpoint of $AB$ with the perpendicular gradient.`
  ], R`The gradient perpendicular to $\frac23$ is $-\frac32$, not $-\frac23$.`);

  t('ig', 'geo', 'ig-construct', 'Geometrical terms, constructions and scale drawings', 'E4.1–E4.3', '⌒', 'The vocabulary of angles, shapes and solids, constructing triangles with ruler and compasses, nets, scale drawings and bearings.', [
    R`Angles: acute is less than $90^\circ$, right is $90^\circ$, obtuse is between $90^\circ$ and $180^\circ$, reflex is between $180^\circ$ and $360^\circ$. Congruent shapes are identical in shape and size; similar shapes have the same shape, with lengths multiplied by a scale factor.`,
    R`Triangles are equilateral, isosceles, scalene or right-angled. The special quadrilaterals are the square, rectangle, rhombus, parallelogram, kite and trapezium (one pair of parallel sides). A regular polygon has equal sides and equal angles: pentagon $5$, hexagon $6$, octagon $8$, decagon $10$ sides.`,
    R`Solids have faces, edges and vertices: a cuboid has $6$ faces, $12$ edges and $8$ vertices. A net is the flat shape that folds into the solid, and its area is the surface area.`,
    R`Circle words: centre, radius, diameter, circumference, chord, tangent, minor and major arc, sector (between two radii) and segment (between a chord and an arc).`,
    R`Construct a triangle from its three sides with ruler and compasses, and leave the construction arcs showing.`,
    R`A scale of $1 : 50\,000$ means 1 cm on the map is $50\,000$ cm, which is 0.5 km.`,
    R`Bearings are measured clockwise from north and written with three figures: $045^\circ$.`,
    R`The back bearing differs by $180^\circ$: if $A$ to $B$ is $070^\circ$, then $B$ to $A$ is $250^\circ$.`
  ], R`Measure a bearing from the north line at the point you are travelling from.`);
  t('ig', 'geo', 'ig-similar', 'Similarity', 'E4.4', '∼', 'Similar shapes, scale factors for length, area and volume, and showing triangles are similar.', [
    R`Similar shapes have equal angles and corresponding lengths in the same ratio $k$.`,
    R`Areas scale by $k^2$ and volumes by $k^3$.`,
    R`Similar solids with volumes 27 and 64 have length factor $\sqrt[3]{\frac{64}{27}} = \frac43$ and area factor $\frac{16}{9}$.`,
    R`Two triangles are similar if two angles of one equal two angles of the other.`
  ], R`Do not use the length scale factor for areas or volumes.`);
  t('ig', 'geo', 'ig-angles', 'Symmetry and angles', 'E4.5–E4.6', '∠', 'Line and rotational symmetry, angle facts, angles with parallel lines, and angles in polygons.', [
    R`Angles on a straight line sum to $180^\circ$, around a point to $360^\circ$, in a triangle to $180^\circ$ and in a quadrilateral to $360^\circ$.`,
    R`Vertically opposite angles are equal. Angle $ABC$ is the angle at $B$, between $BA$ and $BC$.`,
    R`With parallel lines: alternate angles are equal, corresponding angles are equal, co-interior angles sum to $180^\circ$.`,
    R`An $n$-sided polygon's interior angles sum to $(n - 2) \times 180^\circ$; its exterior angles sum to $360^\circ$.`,
    R`A regular polygon with exterior angle $24^\circ$ has $360 \div 24 = 15$ sides.`,
    R`Symmetry: lines of symmetry and the order of rotational symmetry; planes of symmetry in solids.`,
    R`Symmetry of 2D shapes: an isosceles triangle has $1$ line of symmetry; an equilateral triangle $3$ lines and order $3$; a rectangle and a rhombus $2$ lines and order $2$; a kite $1$ line; a regular $n$-sided polygon $n$ lines and order $n$.`,
    R`Solids have planes of symmetry and axes of rotational symmetry: a cuboid with three different edge lengths has $3$ planes; a square-based pyramid has $4$ planes and an axis of order $4$; a cylinder or a cone has infinitely many planes through its axis.`
  ], R`Give reasons with the proper words: "alternate angles", not "Z angles".`);
  t('ig', 'geo', 'ig-circles', 'Circle theorems', 'E4.7–E4.8', '○', 'Angles in circles, cyclic quadrilaterals, the alternate segment theorem, and properties of tangents and chords.', [
    R`The angle at the centre is twice the angle at the circumference on the same arc; the angle in a semicircle is $90^\circ$.`,
    R`Angles in the same segment are equal; opposite angles of a cyclic quadrilateral sum to $180^\circ$.`,
    R`A tangent is perpendicular to the radius at the point of contact; two tangents from a point are equal in length.`,
    R`Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.`,
    R`The perpendicular from the centre to a chord bisects the chord.`,
    R`Equal chords are equidistant from the centre, and the perpendicular bisector of any chord passes through the centre.`
  ], R`The angle at the centre must stand on the same arc as the angle at the circumference.`);

  t('ig', 'mens', 'ig-area', 'Units, area and circles', 'E5.1–E5.3', 'πr²', 'Converting units of measure, perimeters and areas of 2D shapes, and circumferences, arcs and sectors.', [
    R`Length, mass and capacity: $1\text{ km} = 1000\text{ m}$, $1\text{ m} = 100\text{ cm}$, $1\text{ cm} = 10\text{ mm}$, $1\text{ kg} = 1000\text{ g}$ and $1\text{ litre} = 1000\text{ ml}$.`,
    R`$1\ \text{m}^2 = 10\,000\ \text{cm}^2$, $\;1\ \text{m}^3 = 1\,000\,000\ \text{cm}^3$, $\;1\ \text{litre} = 1000\ \text{cm}^3$.`,
    R`Triangle $\frac12bh$, parallelogram $bh$, trapezium $\frac12(a + b)h$.`,
    R`Circle: $C = 2\pi r$ and $A = \pi r^2$.`,
    R`Arc length $= \dfrac{\theta}{360} \times 2\pi r$ and sector area $= \dfrac{\theta}{360} \times \pi r^2$.`,
    R`A major sector uses the reflex angle $360^\circ - \theta$. The perimeter of a sector is the arc plus two radii. Exact answers stay in terms of $\pi$: a circle of radius $5$ has area $25\pi$.`,
    R`For a compound shape, split it into rectangles, triangles and parts of circles, or subtract the hole. A segment is a sector minus a triangle: $\dfrac{\theta}{360} \times \pi r^2 - \frac12r^2\sin\theta$.`
  ], R`Area units convert by the square of the length factor: $1\ \text{cm}^2 = 100\ \text{mm}^2$, not 10.`);
  t('ig', 'mens', 'ig-volume', 'Surface area and volume', 'E5.4–E5.5', 'V', 'Surface area and volume of prisms, cylinders, pyramids, cones and spheres, and of compound shapes and frustums.', [
    R`Prism volume $=$ cross-section area $\times$ length; cylinder $V = \pi r^2h$.`,
    R`Surface area is the total area of every face: a cuboid has $2(lw + lh + wh)$, and a closed cylinder has $2\pi rh + 2\pi r^2$, its curved surface plus two circles.`,
    R`Pyramid $V = \frac13 \times \text{base area} \times h$; cone $V = \frac13\pi r^2h$ with curved surface $\pi rl$.`,
    R`Sphere $V = \frac43\pi r^3$ and surface area $4\pi r^2$.`,
    R`A hemisphere is half a sphere: volume $\frac23\pi r^3$ and curved surface $2\pi r^2$, so a solid hemisphere has total surface area $3\pi r^2$.`,
    R`For a compound solid, add the volumes of its parts; for its surface area, count only the faces on the outside.`,
    R`Frustum: the large cone minus the small cone, using similar triangles for the missing height.`
  ], R`The cone's curved surface uses the slant height $l$, not the vertical height.`);

  t('ig', 'trig', 'ig-pyth', 'Pythagoras and right-angled triangles', 'E6.1–E6.2', 'a²+b²', "Pythagoras' theorem, sine, cosine and tangent in right-angled triangles, and angles of elevation and depression.", [
    R`$a^2 + b^2 = c^2$, where $c$ is the hypotenuse.`,
    R`$\sin\theta = \dfrac{\text{opp}}{\text{hyp}}$, $\;\cos\theta = \dfrac{\text{adj}}{\text{hyp}}$, $\;\tan\theta = \dfrac{\text{opp}}{\text{adj}}$.`,
    R`For an angle, use the inverse: $\theta = \tan^{-1}\frac{5}{12} = 22.6^\circ$.`,
    R`Elevation is measured up from the horizontal, depression down from it.`,
    R`The shortest distance from a point to a line is the perpendicular distance, measured at right angles to the line.`,
    R`For problems with bearings, draw a north line at each point and find a right-angled triangle: $8$ km east then $6$ km south ends $10$ km from the start, on a bearing of $126.9^\circ$.`
  ], R`Check your calculator is in degrees.`);
  t('ig', 'trig', 'ig-trigfun', 'Exact values and trigonometric functions', 'E6.3–E6.4', '∿', 'Exact values at $0^\circ$, $30^\circ$, $45^\circ$, $60^\circ$ and $90^\circ$, the graphs of sine, cosine and tangent, and solving equations from $0^\circ$ to $360^\circ$.', [
    R`$\sin 30^\circ = \frac12$, $\cos 30^\circ = \frac{\sqrt3}{2}$, $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt3$; the rest come from the two special triangles.`,
    R`The rest of the table: $\sin 0^\circ = 0$, $\cos 0^\circ = 1$, $\sin 90^\circ = 1$, $\cos 90^\circ = 0$, $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt2}{2}$, $\sin 60^\circ = \frac{\sqrt3}{2}$, $\cos 60^\circ = \frac12$, $\tan 0^\circ = 0$ and $\tan 30^\circ = \frac{\sqrt3}{3}$.`,
    R`$y = \sin x$ and $y = \cos x$ have period $360^\circ$ and range $-1$ to $1$; $y = \tan x$ has period $180^\circ$.`,
    R`$\sin x = \sin(180^\circ - x)$ and $\cos x = \cos(360^\circ - x)$.`,
    R`$y = \tan x$ has asymptotes at $x = 90^\circ$ and $x = 270^\circ$, and repeats every $180^\circ$: the solutions of $\tan x = 1$ are $45^\circ$ and $225^\circ$.`,
    R`$\sin x = 0.5$ for $0^\circ \le x \le 360^\circ$ gives $x = 30^\circ$ or $150^\circ$.`,
    R`Rearrange first, then solve: $2\cos x + 1 = 0 \Rightarrow \cos x = -\frac12 \Rightarrow x = 120^\circ$ or $240^\circ$.`
  ], R`$\cos x = 0.3$ has two solutions between $0^\circ$ and $360^\circ$; the calculator gives only one.`);
  t('ig', 'trig', 'ig-sincos', 'Non-right-angled triangles', 'E6.5', '△', 'The sine rule, the cosine rule, the area $\\frac12ab\\sin C$, and the ambiguous case.', [
    R`Sine rule: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$, for a side and its opposite angle.`,
    R`Cosine rule: $a^2 = b^2 + c^2 - 2bc\cos A$; for an angle, $\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`,
    R`The cosine rule handles obtuse angles directly: if $\cos A < 0$, then $A$ is obtuse. Find the largest angle, opposite the longest side, with the cosine rule.`,
    R`Area $= \frac12ab\sin C$, with $C$ the angle between sides $a$ and $b$.`,
    R`Ambiguous case: an angle from the sine rule may be $B$ or $180^\circ - B$.`
  ], R`With two sides and the angle between them, use the cosine rule; the sine rule cannot start.`);
  t('ig', 'trig', 'ig-3d', 'Pythagoras and trigonometry in 3D', 'E6.6', '⬚', 'Lengths and angles in cuboids, pyramids and other solids, including the angle between a line and a plane.', [
    R`The diagonal of a cuboid is $\sqrt{a^2 + b^2 + c^2}$.`,
    R`Find a right-angled triangle that lies in a plane, draw it flat, and work in it.`,
    R`The angle between a line and a plane is the angle between the line and its projection on the plane.`,
    R`For a pyramid with its apex above the centre of the base, use half the base diagonal.`
  ], R`Draw the triangle you are using; the angle with the base is not the angle with an edge.`);

  t('ig', 'vec', 'ig-transform', 'Transformations', 'E7.1', '↻', 'Reflections, rotations, enlargements (including fractional and negative scale factors) and translations, and describing them fully.', [
    R`Reflection: give the mirror line, e.g. $y = -x$.`,
    R`Rotation: give the centre, the angle and the direction.`,
    R`Enlargement: give the centre and the scale factor; a negative factor puts the image on the other side of the centre.`,
    R`Translation: give the column vector, e.g. $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$.`,
    R`To find the centre of an enlargement, join each point to its image and extend the lines to where they meet; the scale factor is $\dfrac{\text{image length}}{\text{object length}}$. The centre of a rotation is the same distance from each point and its image.`,
    R`For a combination, do the first transformation, then the second to the image. The result is often a single transformation: reflections in the $x$-axis and then the $y$-axis make a rotation of $180^\circ$ about the origin.`
  ], R`A full description of a rotation needs the centre, the angle and the direction.`);
  t('ig', 'vec', 'ig-vectors', 'Vectors and vector geometry', 'E7.2–E7.4', '→', 'Column vectors, adding and scaling vectors, magnitude, position vectors, and proofs with vectors.', [
    R`$\begin{pmatrix} a \\ b \end{pmatrix} + \begin{pmatrix} c \\ d \end{pmatrix} = \begin{pmatrix} a + c \\ b + d \end{pmatrix}$ and $k\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} ka \\ kb \end{pmatrix}$.`,
    R`Subtract by subtracting the components: $\begin{pmatrix} 5 \\ 1 \end{pmatrix} - \begin{pmatrix} 2 \\ -3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$. The vector $-\mathbf a$ has the same length as $\mathbf a$ but the opposite direction.`,
    R`Magnitude: $\left|\begin{pmatrix} a \\ b \end{pmatrix}\right| = \sqrt{a^2 + b^2}$.`,
    R`$\overrightarrow{AB} = \mathbf b - \mathbf a$, using position vectors.`,
    R`To write a vector in terms of $\mathbf a$ and $\mathbf b$, follow a route along known vectors. If $M$ divides $AB$ in the ratio $1 : 2$, then $\overrightarrow{AM} = \frac13\overrightarrow{AB}$.`,
    R`Parallel vectors are multiples of each other; $A$, $B$ and $C$ are collinear if $\overrightarrow{AB} = k\overrightarrow{BC}$.`
  ], R`$\overrightarrow{AB} = \mathbf b - \mathbf a$, not $\mathbf a - \mathbf b$.`);

  t('ig', 'prob', 'ig-prob', 'Probability and expected frequency', 'E8.1–E8.2', 'P', 'The probability scale, the probability of an event not happening, relative frequency from experiments, and expected frequency.', [
    R`$0 \le P(A) \le 1$, and $P(\text{not } A) = 1 - P(A)$.`,
    R`Relative frequency $= \dfrac{\text{successes}}{\text{trials}}$; it estimates the probability, better with more trials.`,
    R`Expected frequency $= n \times P(A)$: in 300 rolls, a six is expected $300 \times \frac16 = 50$ times.`,
    R`With equally likely outcomes, $P(A) = \dfrac{\text{favourable outcomes}}{\text{all outcomes}}$.`,
    R`Fair means every outcome is equally likely; biased means it is not; random means every item has the same chance of being chosen. A relative frequency far from the expected probability after many trials suggests bias.`
  ], R`Expected frequency is a long-run average, not a guarantee.`);
  t('ig', 'prob', 'ig-combined', 'Combined events', 'E8.3', '⋀', 'Sample spaces, Venn diagrams and tree diagrams for combined events, with and without replacement.', [
    R`A sample space diagram lists every equally likely outcome: two dice give $36$ outcomes, and a total of $7$ happens in $6$ of them, so $P(7) = \frac{6}{36} = \frac16$.`,
    R`Independent events: $P(A \text{ and } B) = P(A) \times P(B)$.`,
    R`Mutually exclusive events: $P(A \text{ or } B) = P(A) + P(B)$.`,
    R`From a Venn diagram, $P(A \cap B)$ uses the overlap and $P(A \cup B)$ uses everything in $A$ or $B$ or both, each divided by the total.`,
    R`On a tree diagram, multiply along the branches and add the branches that give the outcome.`,
    R`Without replacement the second probabilities change: from 5 red and 3 blue, $P(\text{two red}) = \frac58 \times \frac47 = \frac{5}{14}$.`
  ], R`"At least one" is usually quickest as $1 - P(\text{none})$.`);
  t('ig', 'prob', 'ig-condprob', 'Conditional probability', 'E8.4', '|', 'The probability of an event given that another has happened, from Venn diagrams, tree diagrams and tables.', [
    R`"Given that $B$ has happened" means you restrict to $B$, then find the fraction of $B$ that is also $A$.`,
    R`From a two-way table: $P(A \text{ given } B) = \dfrac{n(A \cap B)}{n(B)}$.`,
    R`On a tree diagram, the second-stage branches are already conditional probabilities.`,
    R`30 students; 12 play chess and 5 of those also play go: $P(\text{go given chess}) = \frac{5}{12}$.`
  ], R`$P(A \text{ given } B)$ and $P(B \text{ given } A)$ have different denominators.`);

  t('ig', 'stat', 'ig-averages', 'Data, averages and spread', 'E9.1–E9.3', 'x̄', 'Types of data, tally and two-way tables, the mean, median, mode, range, quartiles and interquartile range, including grouped data.', [
    R`Data are discrete (counted) or continuous (measured).`,
    R`Tally tables and frequency tables organise data; a two-way table sorts it two ways at once, with a total for every row and column.`,
    R`Mean $= \dfrac{\sum fx}{\sum f}$; for grouped data use the class midpoints, which gives an estimate.`,
    R`The median is the middle value in order; the modal class is the one with the highest frequency.`,
    R`The range is the largest value minus the smallest. Use the mode for non-numerical data, the median when there are extreme values, and the mean when every value should count.`,
    R`Interquartile range $= Q_3 - Q_1$: a spread that ignores extreme values.`,
    R`Compare two distributions with an average and a measure of spread, in context.`,
    R`Be careful with conclusions: a small or biased sample may not represent everyone, and averages from grouped data are only estimates.`
  ], R`The mean of grouped data is only an estimate, because the midpoints stand in for the values.`);
  t('ig', 'stat', 'ig-charts', 'Charts, diagrams and scatter graphs', 'E9.4–E9.5', '⫶', 'Bar charts, pie charts, pictograms, stem-and-leaf diagrams, and scatter diagrams with correlation and lines of best fit.', [
    R`Bar charts have bars of equal width with gaps: a dual bar chart puts bars side by side to compare, and a composite bar chart stacks the parts in one bar. A pictogram needs a key, such as one symbol for $4$ people.`,
    R`Pie chart angle $= \dfrac{\text{frequency}}{\text{total}} \times 360^\circ$.`,
    R`A stem-and-leaf diagram keeps the data and shows its shape; always include a key.`,
    R`Correlation can be positive, negative or none; it does not show that one thing causes the other.`,
    R`Draw a line of best fit by eye through the middle of the points, and use it only within the data's range.`
  ], R`Estimating far outside the data (extrapolation) is unreliable.`);
  t('ig', 'stat', 'ig-cumfreq', 'Cumulative frequency', 'E9.6', '∑f', 'Drawing cumulative frequency diagrams and estimating the median, quartiles, percentiles and interquartile range from them.', [
    R`A cumulative frequency table keeps a running total: each entry counts all the values up to that class's upper boundary, and the last entry is the total.`,
    R`Plot each cumulative frequency at the upper class boundary and join the points with a smooth curve.`,
    R`For $n$ values: the median is at $\frac n2$, the lower quartile at $\frac n4$, the upper quartile at $\frac{3n}{4}$.`,
    R`The 90th percentile is at $0.9n$.`,
    R`"How many are more than 40?": read the cumulative frequency at 40 and subtract it from the total.`
  ], R`Plot at the upper boundary of each class, not at its midpoint.`);
  t('ig', 'stat', 'ig-histo', 'Histograms', 'E9.7', '▥', 'Histograms with unequal class widths, frequency density, and finding frequencies from a histogram.', [
    R`Frequency density $= \dfrac{\text{frequency}}{\text{class width}}$; the height of each bar is the frequency density.`,
    R`The area of each bar is the frequency.`,
    R`To estimate the frequency in part of a class, take that fraction of the bar's area.`,
    R`There are no gaps between bars, because the data are continuous.`
  ], R`With unequal widths, a taller bar does not mean a larger frequency; compare areas.`);

  /* ===================== IGCSE · Cambridge 0580 Core ===================== */
  t('ic', 'num', 'ic-types', 'Types of number and sets', 'C1.1–C1.2', 'ℕ', 'Natural numbers, integers, primes, squares and cubes, factors and multiples, HCF and LCM, rational and irrational numbers, reciprocals, and sets with Venn diagrams.', [
    R`Natural numbers are $1, 2, 3, \dots$; integers also include $0$ and the negative whole numbers. Six billion is $6\,000\,000\,000$, and $10\,007$ is ten thousand and seven.`,
    R`A prime has exactly two factors, 1 and itself. Squares are $1, 4, 9, 16, \dots$ and cubes are $1, 8, 27, 64, \dots$. As a product of prime factors, $72 = 2^3 \times 3^2$.`,
    R`The HCF is the biggest number that divides both; the LCM is the smallest number both divide into. For $12$ and $18$: HCF $= 6$, LCM $= 36$.`,
    R`A rational number can be written as a fraction of two integers, e.g. $0.75 = \frac34$; $\sqrt 2$ and $\pi$ are irrational. The reciprocal of $\frac23$ is $\frac32$, and of $5$ is $\frac15$.`,
    R`Sets: $n(A)$ counts the elements, $A \cup B$ is in $A$ or $B$ or both, $A \cap B$ is in both, $A'$ is not in $A$, and $\mathscr E$ is everything. In a Venn diagram, fill the overlap first.`,
    R`Sets can be listed, $B = \{a, b, c, \dots\}$, or described by a rule: $A = \{x : x \text{ is a natural number}\}$ is read "the set of all $x$ such that $x$ is a natural number", and $C = \{x : 2 \le x \le 5\}$ is every number from $2$ to $5$, ends included.`
  ], R`1 is not a prime number (it has only one factor), and $A \cup B$ counts the overlap once, not twice.`);
  t('ic', 'num', 'ic-fdp', 'Powers, roots, fractions and decimals', 'C1.3–C1.6', '¾', 'Squares, cubes and their roots, fractions, decimals and percentages, ordering with inequality symbols, and the four operations with negative numbers, fractions and mixed numbers.', [
    R`Know the squares from $1^2$ to $15^2$ and the cubes of 1, 2, 3, 4, 5 and 10: $\sqrt{169} = 13$, $\sqrt[3]{125} = 5$, so $5^2 \times \sqrt[3]{8} = 25 \times 2 = 50$.`,
    R`Other powers and roots: $2^5 = 32$ and $\sqrt[4]{81} = 3$, because $3^4 = 81$. Use the calculator's power and root keys for harder ones: $1.2^3 = 1.728$.`,
    R`To convert, divide the top by the bottom, then multiply by 100 for a percentage: $\frac38 = 0.375 = 37.5\%$. Always give fractions in their simplest form.`,
    R`A proper fraction is less than 1 ($\frac34$), an improper fraction has a top bigger than its bottom ($\frac74$), and a mixed number is a whole number and a fraction ($1\frac34 = \frac74$). Equivalent fractions come from multiplying or dividing top and bottom by the same number: $\frac{18}{24} = \frac34$.`,
    R`To order fractions, decimals and percentages, write them all as decimals first. Use $=$, $\ne$, $<$, $>$, $\le$ and $\ge$.`,
    R`Add or subtract fractions over a common denominator; multiply tops and bottoms; to divide, multiply by the reciprocal: $\frac23 \div \frac45 = \frac23 \times \frac54 = \frac56$.`,
    R`To add or subtract mixed numbers, make them improper first: $2\frac13 + 1\frac34 = \frac{28}{12} + \frac{21}{12} = \frac{49}{12} = 4\frac1{12}$. To multiply decimals, multiply without the points, then give the answer as many decimal places as the question has: $0.3 \times 0.4 = 0.12$.`,
    R`Order of operations: brackets, then powers, then $\times$ and $\div$, then $+$ and $-$. With negatives: a temperature of $-4\,^\circ\text{C}$ that rises by $9$ degrees becomes $5\,^\circ\text{C}$.`
  ], R`Make mixed numbers improper before multiplying or dividing: $1\frac12 \times 1\frac12 = \frac32 \times \frac32 = \frac94 = 2\frac14$, not $1\frac14$.`);
  t('ic', 'num', 'ic-stdform', 'Indices and standard form', 'C1.7–C1.8', '10ⁿ', 'Positive, zero and negative integer indices, the rules of indices, and writing, converting and calculating with numbers in standard form.', [
    R`The rules of indices: $a^m \times a^n = a^{m+n}$, $\;a^m \div a^n = a^{m-n}$, $\;(a^m)^n = a^{mn}$. So $(2^3)^2 = 2^6 = 64$.`,
    R`A zero index gives 1 and a negative index gives a reciprocal: $5^0 = 1$, $\;7^{-2} = \frac{1}{49}$, $\;2^{-3} \times 2^4 = 2^1 = 2$.`,
    R`Standard form is $A \times 10^n$ with $1 \le A < 10$ and $n$ an integer: $45\,000 = 4.5 \times 10^4$ and $0.0063 = 6.3 \times 10^{-3}$.`,
    R`To write a number in full, move the digits $n$ places: a positive $n$ makes it bigger, a negative $n$ makes it smaller. $3.2 \times 10^5 = 320\,000$ and $7 \times 10^{-3} = 0.007$.`,
    R`With a calculator, use the $\times 10^x$ key, then put the answer back into standard form: $15 \times 10^7 = 1.5 \times 10^8$.`
  ], R`$2^{-3} = \frac18$, not $-8$; and $34 \times 10^5$ is not in standard form (it is $3.4 \times 10^6$).`);
  t('ic', 'num', 'ic-accuracy', 'Estimation and limits of accuracy', 'C1.9–C1.10', '≈', 'Rounding to decimal places, significant figures and the nearest 10, 100 or 1000, estimating calculations, sensible accuracy, and upper and lower bounds of rounded values.', [
    R`Round by looking at the next digit: 5 or more rounds up. $3.4572 = 3.46$ (2 d.p.), $0.004\,816 = 0.0048$ (2 s.f.), and $5764 = 6000$ to the nearest thousand.`,
    R`Estimate by rounding every number to 1 significant figure: $\dfrac{48.7 \times 3.1}{0.52} \approx \dfrac{50 \times 3}{0.5} = 300$.`,
    R`Give answers to a sensible accuracy for the context: money to the nearest cent, and round up for the number of buses or boxes needed.`,
    R`A value rounded to the nearest unit lies half a unit either side: 7.3 cm to 1 d.p. means $7.25 \le l < 7.35$.`
  ], R`The upper bound of 7.3 (to 1 d.p.) is 7.35, not 7.34 or 7.349.`);
  t('ic', 'num', 'ic-ratio', 'Ratio, proportion and rates', 'C1.11–C1.12', ':', 'Simplifying ratios, sharing in a ratio, recipes, map scales and best value, rates such as pay, exchange rates, density and pressure, and average speed.', [
    R`Simplify a ratio by dividing every part by the same number: $20 : 30 : 40 = 2 : 3 : 4$. Make the units the same first.`,
    R`To share in a ratio, add the parts, find one part, then multiply: $60$ in the ratio $2 : 3$ is $5$ parts of $12$, giving $24$ and $36$.`,
    R`Proportion: find one, then scale. Recipes, map scales ($1 : 50\,000$ means $1$ cm stands for $500$ m) and best value (the lowest cost for each unit).`,
    R`A rate compares two quantities: pay per hour, an exchange rate, litres per minute, km per litre. Density $= \dfrac{\text{mass}}{\text{volume}}$ and pressure $= \dfrac{\text{force}}{\text{area}}$ are given in the question.`,
    R`$\text{average speed} = \dfrac{\text{total distance}}{\text{total time}}$: $45$ km in $3$ hours $45$ minutes is $45 \div 3.75 = 12$ km/h.`
  ], R`3 hours 45 minutes is 3.75 hours, not 3.45 hours.`);
  t('ic', 'num', 'ic-percent', 'Percentages, calculators, time and money', 'C1.13–C1.16', '%', 'Percentages of amounts, percentage change, profit and loss, discount and deposit, simple and compound interest, using a calculator, the 12- and 24-hour clock, timetables and time zones, and money and currency.', [
    R`$15\%$ of $240 = 0.15 \times 240 = 36$. To write $18$ as a percentage of $24$: $\frac{18}{24} \times 100 = 75\%$. Percentages can be over $100\%$.`,
    R`An increase of $r\%$ multiplies by $1 + \frac{r}{100}$, a decrease by $1 - \frac{r}{100}$. Percentage profit or loss $= \dfrac{\text{change}}{\text{original}} \times 100$.`,
    R`A discount is taken off the price. With a deposit you pay part now and the rest in instalments, so the total cost $=$ deposit $+$ all the instalments. Earnings can include a percentage commission: $5\%$ of 8000 dollars of sales is 400 dollars.`,
    R`Simple interest each year is the same: $I = \dfrac{P \times R \times T}{100}$. Compound interest is added on each year: $P\left(1 + \frac{R}{100}\right)^n$.`,
    R`On a calculator, round only the final answer. Enter 2 h 30 min as $2.5$ h; a display of $4.8$ in money means 4.80 dollars, and $3.25$ hours is 3 h 15 min.`,
    R`3.15 p.m. is 15 15 on the 24-hour clock. Find time differences by counting on to the next hour. To change currency, multiply by the rate: 50 dollars at 1 dollar $=$ 0.92 euros is 46 euros.`,
    R`Time: $60$ s $= 1$ min, $60$ min $= 1$ h, $24$ h $= 1$ day, $7$ days $= 1$ week, $365$ days $= 1$ year. With time zones, work out the time where you start, then add the hours if the other place is ahead, or subtract them if it is behind.`
  ], R`3.25 hours is 3 hours 15 minutes, not 3 hours 25 minutes.`);
  t('ic', 'alg', 'ic-manip', 'Algebraic manipulation', 'C2.1–C2.2', 'x²', 'Letters for numbers, substituting into expressions and formulas, collecting like terms, expanding brackets and factorising by taking out a common factor.', [
    R`A letter stands for a number. To substitute, put the number in place of the letter and follow the order of operations: when $a = 3$ and $b = -2$, $4a - 5b = 12 + 10 = 22$ and $b^2 = (-2)^2 = 4$.`,
    R`Collect like terms: only terms with the same letters and powers combine, so $2a + 3b + 5a - 9b = 7a - 6b$.`,
    R`To expand a bracket, multiply every term inside by the term outside: $3x(2x - 4y) = 6x^2 - 12xy$ and $-2(x - 4) = -2x + 8$.`,
    R`To expand two brackets, multiply every term in one by every term in the other, then collect: $(2x + 1)(x - 4) = 2x^2 - 8x + x - 4 = 2x^2 - 7x - 4$.`,
    R`To factorise, take out the highest common factor of every term, numbers and letters: $9x^2 + 15xy = 3x(3x + 5y)$. Check by expanding.`
  ], R`A minus sign in front of a bracket multiplies every term inside: $-2(x - 4) = -2x + 8$, not $-2x - 8$.`);
  t('ic', 'alg', 'ic-indices', 'Indices in algebra', 'C2.4', 'xⁿ', 'Positive, zero and negative indices, the rules of indices with numbers and letters, and simple equations such as $2^x = 32$.', [
    R`Any number (except 0) to the power 0 is 1, and a negative index means a reciprocal: $5^0 = 1$, $2^{-3} = \dfrac{1}{2^3} = \dfrac18$.`,
    R`The rules of indices: $x^a \times x^b = x^{a + b}$, $\;x^a \div x^b = x^{a - b}$ and $(x^a)^b = x^{ab}$.`,
    R`Deal with the numbers and each letter separately: $6x^7y^4 \times 5x^{-5}y = 30x^2y^5$ and $12a^5 \div 3a^{-2} = 4a^7$.`,
    R`A power of a bracket applies to everything inside, the number too: $(5x^3)^2 = 25x^6$.`,
    R`To solve an index equation, write both sides as powers of the same number: $2^x = 32 = 2^5$, so $x = 5$.`
  ], R`$(5x^3)^2 = 25x^6$, not $5x^6$ or $10x^6$: the number in the bracket is squared as well.`);
  t('ic', 'alg', 'ic-linear', 'Equations, formulas and simultaneous equations', 'C2.5', '=', 'Writing expressions, equations and formulas from words, solving linear equations, solving simultaneous linear equations and changing the subject of simple formulas.', [
    R`Write expressions and equations from words: a number $2$ more than $n$ is $n + 2$; "I multiply a number by $3$ and add $4$ and get $10$" is $3x + 4 = 10$.`,
    R`Solve a linear equation by doing the same to both sides. Expand any brackets first, then collect the letter on one side: $5 - 2x = 3(x + 7) \Rightarrow 5 - 2x = 3x + 21 \Rightarrow x = -3.2$.`,
    R`Simultaneous equations: make the number in front of one letter the same in both, then subtract (same signs) or add (different signs) to eliminate it. Solve, then substitute back.`,
    R`Problems in words can give two equations: $3$ pens and $2$ rulers cost $4.20$ dollars becomes $3p + 2r = 4.20$.`,
    R`Change the subject by undoing the operations in reverse order: $v = u + at \Rightarrow v - u = at \Rightarrow t = \dfrac{v - u}{a}$.`
  ], R`Do the same to every term on both sides: from $\dfrac{x}{3} + 2 = 5$, subtract $2$ first; multiplying only $\dfrac{x}{3}$ by $3$ gives a wrong equation.`);
  t('ic', 'alg', 'ic-ineq', 'Inequalities', 'C2.6', '<', 'Reading and writing inequalities, showing them on a number line, and listing the whole numbers that satisfy them.', [
    R`$<$ means less than, $>$ greater than, $\le$ less than or equal to, $\ge$ greater than or equal to. $x > 3$ includes every number above $3$, such as $3.1$, not just whole numbers.`,
    R`On a number line an open circle means the end number is not included ($<$, $>$); a closed (filled) circle means it is included ($\le$, $\ge$).`,
    R`$-3 \le x < 1$ means $x$ lies between $-3$ and $1$: closed circle at $-3$, open circle at $1$, joined by a line.`,
    R`The integers that satisfy $-3 \le x < 1$ are $-3, -2, -1, 0$. Check each end: is it included or not?`,
    R`Words into symbols: "at least $18$" is $\ge 18$, "under $12$" is $< 12$ and "no more than $5$" is $\le 5$.`
  ], R`An open circle leaves its number out: the integers with $-3 \le x < 1$ do not include $1$.`);
  t('ic', 'alg', 'ic-seq', 'Sequences', 'C2.7', 'uₙ', 'Continuing number sequences and patterns, term-to-term rules, and the nth term of linear, simple quadratic and simple cubic sequences.', [
    R`Continue a sequence by finding how it changes: $1, 3, 6, 10, 15$ goes up by $2, 3, 4, 5$, so the next two terms are $21$ and $28$.`,
    R`A term-to-term rule takes you from one term to the next ("add $3$"); the $n$th term gives any term from its position: for $5, 8, 11, 14, \dots$ it is $3n + 2$.`,
    R`Linear sequences have a common difference $d$: the $n$th term is $dn + (\text{first term} - d)$. For $20, 17, 14, \dots$ it is $23 - 3n$.`,
    R`Simple quadratic sequences come from the square numbers $1, 4, 9, 16, \dots$: $2, 5, 10, 17, \dots$ is $n^2 + 1$, and $2, 8, 18, 32, \dots$ is $2n^2$.`,
    R`Simple cubic sequences come from the cube numbers $1, 8, 27, 64, \dots$: $3, 10, 29, 66, \dots$ is $n^3 + 2$.`
  ], R`The $n$th term of $5, 8, 11, \dots$ is $3n + 2$, not $n + 3$: the common difference goes in front of $n$.`);
  t('ic', 'alg', 'ic-practical', 'Graphs in practical situations', 'C2.9', 'v', 'Reading and drawing travel graphs and conversion graphs, and the gradient of a straight-line graph as a rate of change.', [
    R`On a distance–time graph the gradient is the speed: a steeper line is faster, and a horizontal line means stopped.`,
    R`$\text{speed} = \dfrac{\text{distance}}{\text{time}}$ and $\text{average speed} = \dfrac{\text{total distance}}{\text{total time}}$, with the time in hours for km/h: $15$ minutes $= 0.25$ hours.`,
    R`The gradient of any straight-line graph is a rate of change: litres per minute, dollars per hour, metres per second.`,
    R`A conversion graph is a straight line through $(0, 0)$. Read across to the line, then down; for values off the graph, scale up: $200 = 4 \times 50$.`,
    R`To draw a distance–time graph, put time across and distance up, plot the end of each stage and join with straight lines; a stop is a horizontal line.`
  ], R`Change minutes to hours before working out a speed in km/h: $30$ km in $20$ minutes is $90$ km/h, not $1.5$ km/h.`);
  t('ic', 'alg', 'ic-graphs', 'Graphs of functions and sketching curves', 'C2.10–C2.11', 'f', 'Tables of values and graphs of $ax + b$, $\\pm x^2 + ax + b$ and $\\frac{a}{x}$, solving equations graphically, and sketching lines and quadratics using their symmetry and roots.', [
    R`Make a table of values by substituting each $x$: for $y = x^2 - 2x - 3$ at $x = -2$, $y = 4 + 4 - 3 = 5$. Plot the points and join them with a smooth curve.`,
    R`Know the shapes: $y = ax + b$ is a straight line; $y = x^2 + ax + b$ is a U shape; $y = -x^2 + ax + b$ is upside down; $y = \dfrac{a}{x}$ has two separate branches and no value at $x = 0$.`,
    R`The roots of $x^2 + ax + b = 0$ are where the graph crosses the $x$-axis: $y = x^2 - 2x - 3$ crosses at $x = -1$ and $x = 3$.`,
    R`To solve an equation with graphs, read the $x$-coordinates where the two graphs cross: where $y = x^2$ meets $y = x + 2$, $x = -1$ or $x = 2$.`,
    R`A quadratic graph is symmetrical: its line of symmetry is halfway between the roots, $x = \dfrac{-1 + 3}{2} = 1$. A sketch shows the shape and where the graph meets the axes.`
  ], R`Join plotted points with a smooth curve, not ruled lines, and never join the two branches of $y = \dfrac{a}{x}$ across $x = 0$.`);
  t('ic', 'coord', 'ic-lines', 'Coordinates, straight-line graphs and gradient', 'C3.1–C3.3', 'm', 'Plotting and reading coordinates in all four quadrants, drawing straight-line graphs from a table of values, and finding the gradient of a line drawn on a grid.', [
    R`A point is written $(x, y)$: across first, then up or down. $(-3, 2)$ is 3 to the left of the origin and 2 up.`,
    R`To draw $y = 2x - 1$, make a table of values: $x = 0, 1, 2$ give $y = -1, 1, 3$. Plot at least three points and join them with a ruler.`,
    R`Gradient $=$ rise $\div$ run. Pick two points where the line crosses grid corners, then count the units up and the units across: up 6 and across 3 gives $6 \div 3 = 2$.`,
    R`A line going up from left to right has a positive gradient, one going down has a negative gradient, and a horizontal line has gradient $0$.`,
    R`Read the scale on each axis: count units, not squares, when the two axes have different scales.`
  ], R`A line that slopes down from left to right has a negative gradient: down 6 and across 3 is $-6 \div 3 = -2$, not $2$.`);
  t('ic', 'coord', 'ic-lineq', 'Equations of lines and parallel lines', 'C3.5–C3.6', '∥', 'Reading the gradient and y-intercept from y = mx + c, finding the equation of a line from its graph, the lines x = k and y = k, and lines parallel to a given line.', [
    R`In $y = mx + c$, $m$ is the gradient and $c$ is the $y$-intercept: $y = 6x + 3$ has gradient $6$ and crosses the $y$-axis at $(0, 3)$.`,
    R`From a graph: read $c$ where the line crosses the $y$-axis, count rise over run for $m$, then write $y = mx + c$, e.g. $y = 2x - 1$.`,
    R`$x = k$ is a vertical line and $y = k$ is a horizontal line: every point on $x = 4$ has $x$-coordinate $4$.`,
    R`Parallel lines have the same gradient. Parallel to $y = 4x - 1$ through $(1, -3)$: $-3 = 4 \times 1 + c$, so $c = -7$ and $y = 4x - 7$.`
  ], R`In $y = 5 - 2x$ the gradient is $-2$, not $5$: the gradient is the number multiplying $x$, sign included.`);

  t('ic', 'geo', 'ic-construct', 'Geometrical terms, constructions and scale drawings', 'C4.1–C4.3', '⌒', 'The words for angles, triangles, quadrilaterals, polygons, solids and circles, measuring and drawing, constructing a triangle from three sides, nets, scale drawings and three-figure bearings.', [
    R`A point marks a position; a vertex is a corner where lines meet. Parallel lines never meet and stay the same distance apart; perpendicular lines meet at a right angle ($90^\circ$). Interior angles are inside a polygon; an exterior angle is between one side and the next side extended.`,
    R`Angles: acute (less than $90^\circ$), right ($90^\circ$), obtuse (between $90^\circ$ and $180^\circ$), reflex (between $180^\circ$ and $360^\circ$). Polygons: pentagon 5 sides, hexagon 6, octagon 8, decagon 10.`,
    R`Triangles: equilateral (3 equal sides), isosceles (2 equal sides), scalene (no equal sides), right-angled. Quadrilaterals: square, rectangle, rhombus (4 equal sides), parallelogram (2 pairs of parallel sides), trapezium (1 pair of parallel sides), kite (2 pairs of equal adjacent sides). A regular polygon has all its sides and all its angles equal.`,
    R`Circle words: radius, diameter $= 2 \times$ radius, circumference, chord, tangent, arc, sector, segment. Solids have faces, edges and vertices; a net folds up to make the solid.`,
    R`Measure lengths to the nearest millimetre with a ruler, and angles to the nearest degree with a protractor, counting up from the $0$ on one arm. Draw every straight edge with a ruler.`,
    R`To construct a triangle from three sides, draw one side with a ruler, then draw arcs from its two ends with compasses set to the other two lengths. Join the ends to where the arcs cross, and leave the arcs showing.`,
    R`A scale of $1 : 50\,000$ means 1 cm on the map is $50\,000$ cm $= 500$ m $= 0.5$ km in real life.`,
    R`Bearings are measured clockwise from north and written with three figures: $045^\circ$. The bearing back differs by $180^\circ$: if $B$ from $A$ is $025^\circ$, then $A$ from $B$ is $205^\circ$.`
  ], R`Measure a bearing clockwise from the north line at the point you are travelling from, and write three figures: $070^\circ$, not $70^\circ$.`);
  t('ic', 'geo', 'ic-similar', 'Similarity', 'C4.4', '∼', 'Similar shapes: equal angles, matching lengths in the same ratio, and finding missing lengths with the scale factor.', [
    R`Similar shapes have equal angles, and every length is multiplied by the same scale factor. Congruent shapes are the same shape and the same size.`,
    R`Scale factor $=$ new length $\div$ matching original length: a side of 6 cm that becomes 15 cm gives $15 \div 6 = 2.5$.`,
    R`To find a missing length, multiply by the scale factor to go from small to large, and divide by it to go from large to small.`,
    R`Match corresponding sides: the shortest with the shortest, or the sides opposite equal angles. When $DE$ is parallel to $BC$, triangle $ADE$ is similar to triangle $ABC$.`
  ], R`Find the scale factor by dividing, not by subtracting: from 4 cm to 10 cm is $\times 2.5$, not $+6$.`);
  t('ic', 'geo', 'ic-angles', 'Symmetry and angles', 'C4.5–C4.6', '∠', 'Line symmetry and rotational symmetry, angle facts with reasons, angles with parallel lines, and the angles of regular polygons.', [
    R`Three-letter notation: angle $ABC$ is the angle at $B$, between the lines $BA$ and $BC$; the middle letter is the vertex. Give a reason, in the proper words, for every angle you find.`,
    R`Angles at a point add up to $360^\circ$ and on a straight line to $180^\circ$; vertically opposite angles are equal; a triangle's angles add up to $180^\circ$ and a quadrilateral's to $360^\circ$.`,
    R`With parallel lines: corresponding angles are equal, alternate angles are equal, and co-interior angles add up to $180^\circ$.`,
    R`The interior angles of an $n$-sided polygon add up to $(n - 2) \times 180^\circ$, and its exterior angles add up to $360^\circ$.`,
    R`In a regular polygon, exterior angle $= 360^\circ \div n$ and interior angle $= 180^\circ -$ exterior angle. A regular hexagon: $60^\circ$ and $120^\circ$.`,
    R`Symmetry: a square has 4 lines of symmetry and rotational symmetry of order 4; a parallelogram has no lines of symmetry and order 2.`,
    R`Symmetry of shapes: an isosceles triangle has 1 line of symmetry; an equilateral triangle 3 lines and order 3; a rectangle and a rhombus 2 lines and order 2; a kite 1 line and order 1; a regular polygon with $n$ sides has $n$ lines and order $n$.`
  ], R`Give reasons with the proper words: "alternate angles are equal", not "Z angles".`);
  t('ic', 'geo', 'ic-circles', 'Circle theorems', 'C4.7', '○', 'The angle in a semicircle and the angle between a tangent and a radius, used with angle facts to find unknown angles and give reasons.', [
    R`The angle in a semicircle is $90^\circ$: if $AB$ is a diameter and $C$ is on the circle, angle $ACB = 90^\circ$.`,
    R`A tangent is perpendicular to the radius at the point where it touches: if $PT$ touches the circle at $T$, angle $OTP = 90^\circ$.`,
    R`Two radii make an isosceles triangle: if $OA$ and $OB$ are radii, angle $OAB =$ angle $OBA$.`,
    R`Finish with angle facts and name every one as a reason: in triangle $ACB$ with angle $ACB = 90^\circ$ and angle $CAB = 35^\circ$, angle $ABC = 180 - 90 - 35 = 55^\circ$.`
  ], R`The right angle in a semicircle is at the point on the circle, not at the centre or at the ends of the diameter.`);
  t('ic', 'mens', 'ic-area', 'Units, area and circles', 'C5.1–C5.3', 'πr²', 'Metric units and converting between them, the perimeter and area of rectangles, triangles, parallelograms and trapezia, and circles, arcs and sectors.', [
    R`Length $1\ \text{cm} = 10\ \text{mm}$, $1\ \text{m} = 100\ \text{cm}$, $1\ \text{km} = 1000\ \text{m}$; mass $1\ \text{kg} = 1000\ \text{g}$; capacity $1\ \text{l} = 1000\ \text{ml}$.`,
    R`$1\ \text{m}^2 = 100 \times 100 = 10\,000\ \text{cm}^2$, $\;1\ \text{cm}^3 = 1\ \text{ml}$, $\;1\ \text{litre} = 1000\ \text{cm}^3$ and $1\ \text{m}^3 = 1000$ litres.`,
    R`Rectangle $lw$, triangle $\frac12bh$, parallelogram $bh$, trapezium $\frac12(a + b)h$, with $h$ the perpendicular height; the perimeter is the distance all the way round.`,
    R`Circle: circumference $C = 2\pi r = \pi d$ and area $A = \pi r^2$; leave $\pi$ in the answer when asked for it in terms of $\pi$.`,
    R`A sector with angle $90^\circ$ is $\frac{90}{360} = \frac14$ of the circle: its arc is $\frac14$ of the circumference and its area $\frac14$ of the area.`
  ], R`Area units convert by the square of the length factor: $1\ \text{cm}^2 = 100\ \text{mm}^2$, not 10.`);
  t('ic', 'mens', 'ic-volume', 'Surface area and volume', 'C5.4–C5.5', 'V', 'Surface area and volume of cuboids, prisms, cylinders, spheres, pyramids and cones, and of compound solids and parts of solids.', [
    R`Cuboid $V = lwh$; its surface area is the total area of its six faces.`,
    R`Prism $V = \text{area of cross-section} \times \text{length}$; cylinder $V = \pi r^2h$ with curved surface area $2\pi rh$.`,
    R`Pyramid $V = \frac13 \times \text{base area} \times h$; cone $V = \frac13\pi r^2h$ with curved surface area $\pi rl$.`,
    R`Sphere $V = \frac43\pi r^3$ and surface area $4\pi r^2$; half a sphere has half the volume.`,
    R`Compound shapes and parts of shapes: split into rectangles, triangles and parts of circles, then add or subtract their areas. For a perimeter, add only the outside edges: a semicircle's perimeter is half the circumference plus the diameter.`,
    R`Compound solids and parts of solids: split into simple pieces, then add or subtract their volumes or areas.`
  ], R`The curved surface of a cone uses the slant height $l$, not the vertical height $h$.`);
  t('ic', 'trig', 'ic-pyth', "Pythagoras' theorem", 'C6.1', 'a²+b²', "Using Pythagoras' theorem to find a missing side of a right-angled triangle, and to solve problems with ladders, diagonals and journeys.", [
    R`In a right-angled triangle $a^2 + b^2 = c^2$, where $c$ is the hypotenuse: the longest side, opposite the right angle.`,
    R`For the hypotenuse, square the two shorter sides, add, then square root: $c = \sqrt{a^2 + b^2}$.`,
    R`For a shorter side, square, subtract, then square root: $a = \sqrt{c^2 - b^2}$.`,
    R`In a problem, find the right angle first: a ladder against a wall, the diagonal of a rectangle, the height of an isosceles triangle, a journey north then east.`
  ], R`Adding the squares when you want a shorter side: the hypotenuse must come out as the longest side.`);
  t('ic', 'trig', 'ic-trig', 'Right-angled triangles', 'C6.2', 'sin', 'Sine, cosine and tangent in right-angled triangles to find sides and angles, and two-dimensional problems with bearings.', [
    R`Name the sides from the angle $\theta$: the hypotenuse (opposite the right angle), the opposite side and the adjacent side (next to $\theta$).`,
    R`$\sin\theta = \dfrac{\text{opp}}{\text{hyp}}$, $\;\cos\theta = \dfrac{\text{adj}}{\text{hyp}}$, $\;\tan\theta = \dfrac{\text{opp}}{\text{adj}}$ (SOH CAH TOA).`,
    R`For a side, write the ratio and rearrange: $\text{opp} = 10\sin 35^\circ$, but $\text{hyp} = \dfrac{6}{\sin 35^\circ}$ when the unknown is on the bottom.`,
    R`For an angle, use the inverse: $\theta = \tan^{-1}\frac{5}{12} = 22.6^\circ$, correct to 1 decimal place.`,
    R`Bearings are measured clockwise from north, with three figures; draw north lines and a right-angled triangle, then use Pythagoras and trigonometry.`
  ], R`Check your calculator is in degrees, and choose the ratio from the two sides you know or want.`);
  t('ic', 'vec', 'ic-transform', 'Transformations', 'C7.1', '↻', 'Reflections in vertical and horizontal lines, rotations through multiples of $90^\\circ$, enlargements and translations: recognising, drawing and describing them.', [
    R`Reflection in a vertical line $x = a$ or a horizontal line $y = b$: each point lands the same distance from the mirror line on the other side.`,
    R`Rotation through $90^\circ$, $180^\circ$ or $270^\circ$ about the origin, a vertex or the midpoint of an edge: give the centre, the angle and the direction.`,
    R`Enlargement: give the centre and the scale factor; distances from the centre are multiplied by it, and a fraction such as $\frac12$ makes the shape smaller.`,
    R`Translation by a column vector $\begin{pmatrix} x \\ y \end{pmatrix}$: $x$ to the right (left if negative), $y$ up (down if negative).`
  ], R`A full description names one transformation and all its details: a rotation needs the centre, the angle and the direction.`);
  t('ic', 'prob', 'ic-prob', 'Probability and expected frequency', 'C8.1–C8.2', 'P', 'The probability scale from 0 to 1, the probability of a single event, the probability that an event does not happen, relative frequency from experiments, expected frequency, and what fair, biased and random mean.', [
    R`Probabilities go from $0$ (impossible) to $1$ (certain), and can be written as a fraction, a decimal or a percentage: $\frac14 = 0.25 = 25\%$.`,
    R`When the outcomes are equally likely, probability $= \dfrac{\text{number of outcomes you want}}{\text{total number of outcomes}}$: a red from $3$ red and $7$ blue counters is $\frac{3}{10}$.`,
    R`The probability that an event does not happen $= 1 -$ the probability that it happens. If the probability of blue is $0.8$, the probability of not blue is $1 - 0.8 = 0.2$.`,
    R`Relative frequency $= \dfrac{\text{number of times it happened}}{\text{number of trials}}$. It is an estimate of the probability, and more trials give a better estimate.`,
    R`Expected frequency $=$ number of trials $\times$ probability: a fair dice rolled $120$ times should land on six about $120 \times \frac16 = 20$ times. A fair dice is equally likely to land on each number; a biased one is not. Chosen at random means every item has the same chance.`
  ], R`A probability is never more than $1$ or less than $0$, and the expected frequency is only an estimate: the real result will usually be close to it, not equal to it.`);
  t('ic', 'prob', 'ic-combined', 'Combined events', 'C8.3', '⋀', 'Probabilities of two events together, with replacement, using sample space diagrams, two-set Venn diagrams and tree diagrams.', [
    R`A sample space diagram lists every outcome of two events. Two dice give $6 \times 6 = 36$ equally likely outcomes.`,
    R`Count the outcomes you want and divide by the total: a total of $7$ with two dice comes up in $6$ of the $36$ outcomes, so its probability is $\frac{6}{36} = \frac16$.`,
    R`In a Venn diagram, add the numbers in the regions you want and divide by the total of all the numbers, including the number outside both circles.`,
    R`On a tree diagram, multiply along the branches to find the probability of one outcome, then add the outcomes that give what you want. Each pair of branches adds up to $1$.`,
    R`With replacement, the second-stage probabilities are the same as the first: from $3$ red and $2$ blue counters, two reds is $\frac35 \times \frac35 = \frac{9}{25}$.`
  ], R`Multiply along the branches, never add along them; add only the separate outcomes at the ends of the branches.`);

  t('ic', 'stat', 'ic-averages', 'Data, averages and range', 'C9.1–C9.3', 'x̄', 'Tally tables and two-way tables, the mean, median, mode and range from a list or an ungrouped frequency table, choosing the right average, and comparing two sets of data.', [
    R`A tally table counts data in groups of five. A two-way table sorts the data by two things at once, with a total for each row and each column.`,
    R`Mean $= \dfrac{\text{total of the values}}{\text{number of values}}$. From a frequency table, multiply each value by its frequency, add these up, then divide by the total frequency.`,
    R`The median is the middle value once the data are in order: the $\frac{n+1}{2}$th of $n$ values. The mode is the most common value. Range $=$ largest value $-$ smallest value.`,
    R`The mode suits the most popular choice, the median is not pulled about by one extreme value, and the mean uses every value.`,
    R`Compare two sets of data with an average and the range, in words about the context. A small or unrepresentative sample limits what you can conclude.`
  ], R`In a frequency table, the mode is the value with the highest frequency, not the highest frequency itself; and the mean is divided by the total frequency, not by the number of columns.`);
  t('ic', 'stat', 'ic-charts', 'Statistical charts and diagrams', 'C9.4', '◔', 'Drawing and reading bar charts (including composite and dual bar charts), pie charts, pictograms, ordered stem-and-leaf diagrams with a key, and simple frequency distributions.', [
    R`Bar charts have bars of equal width with equal gaps. A dual bar chart puts two bars side by side for each category; a composite bar chart stacks the parts into one bar.`,
    R`A pictogram needs a key: if one symbol stands for $4$ cars, half a symbol stands for $2$ cars.`,
    R`Pie chart angle $= \dfrac{\text{frequency}}{\text{total frequency}} \times 360^\circ$, and all the angles add up to $360^\circ$.`,
    R`A stem-and-leaf diagram has its leaves in order and a key, such as $3 \mid 7$ means $37$. The median, mode and range can be read straight from it.`,
    R`A frequency table shows how often each value occurs; the total of the frequencies is the number of items in the data.`
  ], R`A pie chart shows shares, not numbers: a bigger angle in one pie chart does not mean more people than in another pie chart with a different total.`);
  t('ic', 'stat', 'ic-scatter', 'Scatter diagrams', 'C9.5', '⋰', 'Plotting scatter diagrams, describing positive, negative and zero correlation, and drawing and using a straight line of best fit by eye.', [
    R`Each pair of values is plotted as one point, marked with a small cross at $(x, y)$.`,
    R`Positive correlation: as one value increases, the other tends to increase. Negative correlation: as one increases, the other tends to decrease. Zero correlation: no pattern.`,
    R`A line of best fit is one straight ruled line drawn by eye across the whole set of data, with roughly as many points on each side of it.`,
    R`To estimate, go from the value on one axis to the line, then across to the other axis. Estimates inside the range of the data are reliable; far outside it they are not.`,
    R`Correlation describes a pattern in the data; it does not prove that one thing causes the other.`
  ], R`Do not join the points dot to dot or force the line through the origin: draw one straight line through the middle of the points.`);

  /* ===================== Additional Maths · Cambridge 0606 ===================== */
  t('am', 'fn', 'am-func', 'Functions', 'Topic 1', 'f', 'Function notation, domain and range, one-one functions, composite functions, inverse functions and their graphs.', [
    R`A function maps each input in its domain to exactly one output; the range is the set of outputs. For $f(x) = x^2 + 3$, $x \in \mathbb{R}$, the range is $f(x) \ge 3$.`,
    R`A function is one-one if every output comes from exactly one input, and many-one if some output comes from two or more: $f(x) = x^2$, $x \in \mathbb{R}$, is many-one because $f(-2) = f(2) = 4$. A rule that sends one input to two outputs, such as $y = \pm\sqrt{x}$, is not a function.`,
    R`Notation: $f : x \mapsto \lg x$, for $x > 0$, is the same function as $f(x) = \lg x$, $x > 0$. A function is not fully defined until its domain is stated.`,
    R`$fg(x)$ means $f(g(x))$: apply $g$ first. With $f(x) = 2x + 1$ and $g(x) = x^2$, $fg(x) = 2x^2 + 1$ but $gf(x) = (2x + 1)^2$.`,
    R`$gf$ exists only when every output of $f$ lies in the domain of $g$. The domain of $gf$ is the domain of $f$ (or part of it), and its range is found by putting the range of $f$ through $g$: for $f(x) = x^2 + 1$ and $g(x) = \ln x$, $gf(x) \ge 0$.`,
    R`Only a one-one function has an inverse. To find $f^{-1}$, write $y = f(x)$, make $x$ the subject, then swap $x$ and $y$: if $f(x) = \frac{3x - 1}{2}$ then $f^{-1}(x) = \frac{2x + 1}{3}$.`,
    R`To explain why $f$ has no inverse, say it is many-one and give two inputs with the same output. Restricting the domain can make it one-one: $f(x) = (x - 2)^2$ has no inverse on $\mathbb{R}$, but does for $x \ge 2$.`,
    R`Give the inverse with correct notation and its domain: $f(x) = e^{2x}$, $x \in \mathbb{R}$, has $f^{-1}(x) = \frac12\ln x$, $x > 0$.`,
    R`The domain of $f^{-1}$ is the range of $f$, and the graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in the line $y = x$.`,
    R`$f^2(x)$ means $ff(x)$, and $f^{-1}f(x) = ff^{-1}(x) = x$.`
  ], R`$f^{-1}(x)$ is the inverse function, not $\frac{1}{f(x)}$; and $fg$ means do $g$ first.`);
  t('am', 'qf', 'am-quad', 'Quadratic functions', 'Topic 2', '∪', 'Completing the square, the vertex and range of a quadratic, sketching parabolas, and solving quadratic inequalities.', [
    R`$ax^2 + bx + c = a(x + p)^2 + q$; for example $2x^2 - 12x + 5 = 2(x - 3)^2 - 13$, so the minimum point is $(3, -13)$.`,
    R`The graph is a parabola with vertex $(-p, q)$: a minimum when $a > 0$ and a maximum when $a < 0$.`,
    R`The vertex can also be found by differentiation: $\frac{dy}{dx} = 2ax + b = 0$ at $x = -\frac{b}{2a}$. For $y = 2x^2 - 12x + 5$, $4x - 12 = 0$ gives $x = 3$.`,
    R`To sketch $y = ax^2 + bx + c$, mark the vertex, the $y$-intercept $(0, c)$ and any roots, then draw a smooth curve symmetrical about the line through the vertex.`,
    R`For the range on a restricted domain, check the vertex and both ends: $f(x) = x^2 - 4x + 1$ for $0 \le x \le 5$ has least value $f(2) = -3$ and greatest value $f(5) = 6$, so $-3 \le f(x) \le 6$.`,
    R`Solve $ax^2 + bx + c = 0$ by factorising, by completing the square, or with $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$: $x^2 - 4x + 1 = 0$ gives $(x - 2)^2 = 3$, so $x = 2 \pm \sqrt3$.`,
    R`A substitution can turn an equation into a quadratic: in $x^{\frac43} + x^{\frac23} - 12 = 0$ put $u = x^{\frac23}$, so $u^2 + u - 12 = 0$, $u = 3$ or $u = -4$; $x^{\frac23} = 3$ gives $x = \pm3\sqrt3$, and $x^{\frac23} = -4$ has no real solution.`,
    R`To solve $x^2 - x - 6 > 0$, find the roots $x = -2$ and $x = 3$, sketch, and read off where the curve is above the axis: $x < -2$ or $x > 3$.`,
    R`Between the roots the answer is one interval: $x^2 - x - 6 \le 0$ gives $-2 \le x \le 3$.`
  ], R`$x^2 > 9$ means $x < -3$ or $x > 3$, not $x > \pm 3$; and dividing an inequality by a negative number reverses it.`);
  t('am', 'qf', 'am-disc', 'The discriminant', 'Topic 2', 'Δ', 'The discriminant and the number of roots, when a line meets, touches or misses a curve, and finding unknown constants.', [
    R`For $ax^2 + bx + c = 0$ the discriminant is $b^2 - 4ac$: two distinct real roots if it is positive, one repeated root if it is zero, no real roots if it is negative.`,
    R`A line meets a curve where their equations are equal; substituting gives a quadratic in $x$.`,
    R`The line is a tangent when that quadratic has a repeated root ($b^2 - 4ac = 0$), cuts the curve twice when $b^2 - 4ac > 0$, and misses it when $b^2 - 4ac < 0$.`,
    R`"$kx^2 + 4x + k = 0$ has no real roots" gives $16 - 4k^2 < 0$, so $k < -2$ or $k > 2$.`,
    R`To show an equation has real roots for every value of $k$, write the discriminant as a square, or complete the square, to show it is never negative: for $x^2 + kx + k - 1 = 0$, $b^2 - 4ac = k^2 - 4k + 4 = (k - 2)^2 \ge 0$.`
  ], R`"Real roots" means $b^2 - 4ac \ge 0$, not $> 0$: a repeated root is still real.`);
  t('am', 'poly', 'am-poly', 'Factor and remainder theorems', 'Topic 3', 'p(x)', 'The remainder and factor theorems, finding unknown coefficients, and factorising and solving cubic equations.', [
    R`Remainder theorem: when $p(x)$ is divided by $x - a$ the remainder is $p(a)$; dividing by $ax - b$ leaves $p\left(\frac ba\right)$.`,
    R`Factor theorem: $x - a$ is a factor of $p(x)$ exactly when $p(a) = 0$.`,
    R`To factorise a cubic, find one root by trying factors of the constant term, divide to get a quadratic, then factorise that: $x^3 - 2x^2 - 5x + 6 = (x - 1)(x + 2)(x - 3)$.`,
    R`Find the quadratic factor by algebraic long division or by comparing coefficients: $x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 + bx + c)$ gives $b = -1$ and $c = -6$.`,
    R`If the quadratic factor does not factorise, solve it with the formula: $x^3 - 5x^2 + 5x - 1 = (x - 1)(x^2 - 4x + 1) = 0$ gives $x = 1$ or $x = 2 \pm \sqrt3$.`,
    R`Two unknown coefficients need two equations, for example one from a factor ($p(a) = 0$) and one from a remainder ($p(b) = r$).`
  ], R`Dividing by $x + 2$ means substituting $x = -2$, not $x = 2$.`);
  t('am', 'eq', 'am-modulus', 'Modulus and cubic graphs', 'Topic 4', '|x|', 'Graphs of $y = |f(x)|$, modulus equations and inequalities, and sketching and using cubic graphs.', [
    R`$|x|$ is the distance of $x$ from $0$: $|x| = x$ when $x \ge 0$ and $|x| = -x$ when $x < 0$.`,
    R`To draw $y = |f(x)|$, draw $y = f(x)$ and reflect the parts below the $x$-axis in the axis.`,
    R`The same works whether $f$ is linear, quadratic, cubic or trigonometric: $y = |3\cos x - 1|$ is the wave $y = 3\cos x - 1$ with its negative parts reflected, so its values run from $0$ to $4$.`,
    R`$|2x - 1| = 5$ gives $2x - 1 = 5$ or $2x - 1 = -5$, so $x = 3$ or $x = -2$; an equation $|a| = |b|$ can be solved by squaring both sides.`,
    R`For $|ax + b| = cx + d$, solve $ax + b = cx + d$ and $ax + b = -(cx + d)$, then check each answer: $|x - 3| = 2x$ gives $x = -3$ (rejected, since $2x < 0$) or $x = 1$.`,
    R`$|ax^2 + bx + c| = d$ splits into two quadratics: $|x^2 - 5| = 4$ means $x^2 - 5 = 4$ or $x^2 - 5 = -4$, so $x = \pm3$ or $x = \pm1$.`,
    R`$|x - 3| < 2$ means $-2 < x - 3 < 2$, so $1 < x < 5$; $|x - 3| > 2$ gives $x < 1$ or $x > 5$. With a positive number in front, divide first: $3|x - 3| < 6$ is $|x - 3| < 2$.`,
    R`For $k|ax + b| \le |cx + d|$, square both sides (both are never negative) and solve: $|x - 1| \le |x + 3|$ gives $(x - 1)^2 \le (x + 3)^2$, so $-8x \le 8$ and $x \ge -1$.`,
    R`For $|ax + b| \le cx + d$ or $|ax^2 + bx + c| > d$, find where the graphs meet, sketch both, and read off where one is above the other: $|x^2 - 4| > 5$ gives $x < -3$ or $x > 3$.`,
    R`$y = (x - a)(x - b)(x - c)$ crosses the axis at $a$, $b$ and $c$; with a positive $x^3$ term it rises from bottom left to top right, and a squared factor means it touches the axis there.`,
    R`To sketch $y = |(x - a)(x - b)(x - c)|$, sketch the cubic with its intercepts on both axes labelled, then reflect the parts below the $x$-axis.`,
    R`To solve $f(x) > d$ for a cubic, draw $y = d$ on the graph and read off where the curve is above it: $(x + 1)(x - 1)(x - 3) > 0$ for $-1 < x < 1$ or $x > 3$.`
  ], R`Check modulus solutions in the original equation: squaring can bring in answers that do not work.`);
  t('am', 'sim', 'am-simul', 'Simultaneous equations', 'Topic 5', '∩', 'Solving a linear and a non-linear equation together, and reading the solutions as the points where two graphs meet.', [
    R`Make $x$ or $y$ the subject of the linear equation and substitute it into the other equation.`,
    R`The result is usually a quadratic; each root gives a point, so find both coordinates of each.`,
    R`With $y = x + 1$ and $x^2 + y^2 = 25$: $x^2 + (x + 1)^2 = 25$, so $x^2 + x - 12 = 0$ and the points are $(3, 4)$ and $(-4, -3)$.`,
    R`The number of solutions is the number of points where the graphs meet: two, one (the line is a tangent) or none.`,
    R`When both equations are non-linear, look for a quick link first: $xy^2 = 4$ and $xy = 3$ give, on dividing, $y = \frac43$, and then $x = \frac94$.`,
    R`Clear fractions before substituting: $\frac{x}{y} + \frac{2y}{x} = 3$, multiplied by $xy$, becomes $x^2 + 2y^2 = 3xy$; with $y = x - 2$ this gives $x = 4$, $y = 2$.`
  ], R`Each $x$ goes with its own $y$: pair them up, do not mix them.`);
  t('am', 'log', 'am-logs', 'Laws of logarithms', 'Topic 6', 'log', 'Logarithms as the inverses of powers, the laws of logarithms, change of base, and solving equations with an unknown power.', [
    R`$\log_a b = c$ means $a^c = b$; so $\log_2 32 = 5$, $\log_a 1 = 0$ and $\log_a a = 1$.`,
    R`Laws: $\log_a xy = \log_a x + \log_a y$, $\log_a \frac xy = \log_a x - \log_a y$, $\log_a x^k = k\log_a x$.`,
    R`To write an expression as a single logarithm, turn any number into a logarithm of the same base first: $3 + 2\lg p - \lg q = \lg 1000 + \lg p^2 - \lg q = \lg\frac{1000p^2}{q}$.`,
    R`Change of base: $\log_a b = \frac{\log_c b}{\log_c a}$, so $\log_4 x = \frac{\log_2 x}{2}$.`,
    R`Swapping the base and the number gives the reciprocal: $\log_a b = \frac{1}{\log_b a}$, so $\frac{1}{\log_5 e} = \ln 5$.`,
    R`To solve an equation with several logarithms, combine them into one and undo it: $\lg x + \lg(x - 3) = 1$ gives $x(x - 3) = 10$, so $x = 5$ ($x = -2$ is rejected, since $\lg$ of a negative number is undefined).`,
    R`To solve $3^x = 20$, take logarithms: $x = \frac{\lg 20}{\lg 3} \approx 2.73$.`,
    R`$4^x - 3(2^x) - 4 = 0$ is a quadratic in $u = 2^x$: $(u - 4)(u + 1) = 0$, and $2^x = 4$ gives $x = 2$ ($2^x = -1$ is impossible).`
  ], R`$\log(a + b)$ is not $\log a + \log b$, and $\frac{\log a}{\log b}$ is not $\log a - \log b$.`);
  t('am', 'log', 'am-expgraph', 'Exponentials and natural logarithms', 'Topic 6', 'e', R`The functions $e^x$ and $\ln x$, their graphs and transformations, and solving equations with $e$ and $\ln$.`, [
    R`$\ln x = \log_e x$, so $e^{\ln x} = x$ and $\ln e^x = x$.`,
    R`$y = e^x$ passes through $(0, 1)$ with the $x$-axis as an asymptote; $y = \ln x$ is its reflection in $y = x$ and passes through $(1, 0)$.`,
    R`The same is true for any base $a > 1$: $y = a^x$ passes through $(0, 1)$ with asymptote $y = 0$, and $y = \log_a x$ is its inverse, through $(1, 0)$ with asymptote $x = 0$.`,
    R`$y = Ae^{kx} + c$ has the asymptote $y = c$ and meets the $y$-axis at $(0, A + c)$.`,
    R`$y = k\ln(ax + b)$ has the vertical asymptote $x = -\frac ba$ and meets the $x$-axis where $ax + b = 1$: $y = 2\ln(x + 3)$ has asymptote $x = -3$ and crosses the $x$-axis at $(-2, 0)$.`,
    R`$e^{2x} = 7$ gives $2x = \ln 7$, so $x = \frac12\ln 7$; $\ln(x + 1) = 3$ gives $x = e^3 - 1$.`,
    R`Some equations become quadratics: multiply $3e^x = 12 - 5e^{-x}$ by $e^x$ to get $3e^{2x} - 12e^x + 5 = 0$, a quadratic in $u = e^x$; in $2(\ln 5x)^2 + \ln 5x - 6 = 0$, let $u = \ln 5x$.`
  ], R`$\ln x$ is only defined for $x > 0$: reject any solution that makes the inside of a logarithm zero or negative.`);
  t('am', 'line', 'am-coord', 'Coordinate geometry of lines', 'Topic 7', '/', 'Gradient, midpoint and length, parallel and perpendicular lines, perpendicular bisectors, and areas of shapes from coordinates.', [
    R`Gradient $m = \frac{y_2 - y_1}{x_2 - x_1}$, midpoint $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$, length $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
    R`Parallel lines have equal gradients; perpendicular gradients multiply to $-1$, so $m_2 = -\frac{1}{m_1}$.`,
    R`The perpendicular bisector of $AB$ passes through the midpoint of $AB$ with gradient $-\frac{1}{m_{AB}}$.`,
    R`The line through $(x_1, y_1)$ with gradient $m$ is $y - y_1 = m(x - x_1)$.`,
    R`A line can be written $y = mx + c$ or $ax + by + c = 0$. A point lies on a line exactly when its coordinates satisfy the equation, and two lines meet at the point that satisfies both: solve them simultaneously.`,
    R`The area of a polygon from its vertices, taken in order round it, is $\frac12\left|x_1y_2 - x_2y_1 + x_2y_3 - x_3y_2 + \dots + x_ny_1 - x_1y_n\right|$.`
  ], R`The gradient perpendicular to $\frac23$ is $-\frac32$, not $-\frac23$.`);
  t('am', 'line', 'am-linearise', 'Straight-line form', 'Topic 7', 'lg', 'Turning relationships such as $y = ax^n$ and $y = Ab^x$ into straight lines with logarithms, and finding the constants from a graph.', [
    R`Write the relationship as $Y = mX + c$, where $X$ and $Y$ are what you plot; the gradient and intercept give the constants.`,
    R`$y = ax^n$: $\lg y = n\lg x + \lg a$, a line in $\lg x$ and $\lg y$ with gradient $n$ and intercept $\lg a$.`,
    R`$y = Ab^x$: $\lg y = (\lg b)x + \lg A$, a line in $x$ and $\lg y$ with gradient $\lg b$ and intercept $\lg A$.`,
    R`$y = Ae^{kx}$: $\ln y = kx + \ln A$.`,
    R`Read two points on the line, find the gradient, then use one point to find the intercept.`,
    R`From a straight line back to an equation: if the graph of $y^2$ against $x^3$ is a line with gradient $A$ and intercept $B$, then $y^2 = Ax^3 + B$; in the same way $e^{2y}$ against $x^2$ gives $e^{2y} = Ax^2 + B$, and $y^3$ against $\ln x$ gives $y^3 = A\ln x + B$.`,
    R`When asked to draw the graph, work out the new variables $X$ and $Y$ in a table, plot them, and draw a ruled line of best fit; read points from the line, not the table.`
  ], R`The intercept is $\lg a$, not $a$: undo the logarithm, $a = 10^c$.`);
  t('am', 'circ', 'am-circle', 'Equation of a circle', 'Topic 8', '○', 'The equation of a circle, its centre and radius, tangents and normals, and where lines meet circles.', [
    R`The circle with centre $(a, b)$ and radius $r$ is $(x - a)^2 + (y - b)^2 = r^2$.`,
    R`From $x^2 + y^2 + 2gx + 2fy + c = 0$, complete the square: the centre is $(-g, -f)$ and the radius is $\sqrt{g^2 + f^2 - c}$.`,
    R`To find a circle's equation, find its centre and radius: the centre of a circle on diameter $AB$ is the midpoint of $AB$, and the radius is the distance from the centre to any point on the circle.`,
    R`A tangent is perpendicular to the radius at the point where it touches; the normal passes through the centre.`,
    R`Substitute a line into the circle's equation: two, one or no solutions mean the line cuts, touches or misses the circle.`,
    R`Two circles with centres a distance $d$ apart and radii $r_1$ and $r_2$ meet at two points if $|r_1 - r_2| < d < r_1 + r_2$, touch if $d = r_1 + r_2$ or $d = |r_1 - r_2|$, and do not meet otherwise.`,
    R`Subtracting the expanded equations of two intersecting circles gives the equation of their common chord; solve it with either circle to find the points of intersection.`
  ], R`In $(x + 3)^2 + (y - 1)^2 = 16$ the centre is $(-3, 1)$ and the radius is $4$, not $16$.`);
  t('am', 'rad', 'am-radians', 'Circular measure', 'Topic 9', 'θ', 'Radians, arc length, sector area and the area of a segment.', [
    R`$\pi$ radians $= 180°$: $\frac\pi6 = 30°$, $\frac\pi4 = 45°$, $\frac\pi3 = 60°$, $\frac\pi2 = 90°$.`,
    R`Arc length $s = r\theta$ and sector area $A = \frac12r^2\theta$, with $\theta$ in radians.`,
    R`The area of a segment is the sector minus the triangle: $\frac12r^2\theta - \frac12r^2\sin\theta = \frac12r^2(\theta - \sin\theta)$.`,
    R`The perimeter of a sector is $2r + r\theta$.`,
    R`For a compound shape, split it into sectors, triangles and rectangles. The chord cutting off an angle $\theta$ at the centre has length $2r\sin\frac\theta2$, or use the cosine rule; a triangle's area is $\frac12ab\sin C$.`,
    R`On the non-calculator paper, leave answers in terms of $\pi$: a sector of radius $6$ cm and angle $\frac\pi3$ has arc length $2\pi$ cm and area $6\pi$ cm$^2$.`
  ], R`Use radians in $r\theta$ and $\frac12r^2\theta$, and put your calculator in radian mode for $\sin\theta$.`);
  t('am', 'trig', 'am-trigfn', 'Trigonometric functions', 'Topic 10', '∿', R`Sine, cosine and tangent of any angle, secant, cosecant and cotangent, exact values, and the graphs of $a\sin bx + c$ and the others.`, [
    R`Exact values: $\sin 30° = \frac12$, $\cos 30° = \frac{\sqrt3}{2}$, $\sin 45° = \cos 45° = \frac{\sqrt2}{2}$, $\tan 45° = 1$, $\tan 60° = \sqrt3$.`,
    R`The quadrant tells the sign: in the second quadrant only $\sin$ is positive, in the third only $\tan$, in the fourth only $\cos$.`,
    R`For an angle of any size, find the acute angle it makes with the $x$-axis and attach the sign from its quadrant: $\cos 240° = -\cos 60° = -\frac12$. Angles beyond $360°$ or below $0°$ go round again: $\sin 390° = \sin 30°$ and $\sin(-30°) = -\frac12$.`,
    R`$\sec x = \frac{1}{\cos x}$, $\operatorname{cosec} x = \frac{1}{\sin x}$, $\cot x = \frac{1}{\tan x}$.`,
    R`$y = a\sin bx + c$ has amplitude $|a|$, period $\frac{360°}{b}$, and oscillates between $c - |a|$ and $c + |a|$; $y = \tan bx$ has period $\frac{180°}{b}$.`,
    R`In radians the periods are $\frac{2\pi}{b}$ for $a\sin bx + c$ and $a\cos bx + c$, and $\frac{\pi}{b}$ for $a\tan bx + c$: $y = 3\sin 2x$ has amplitude $3$ and period $\pi$.`,
    R`$y = a\tan bx + c$ has no amplitude; it has vertical asymptotes where $bx = 90°, 270°, \dots$, so $y = \tan 2x$ has asymptotes at $x = 45°, 135°, \dots$, and these must be labelled on a sketch.`,
    R`Related graphs: $a$ stretches $y = \sin x$ vertically, $b$ squeezes it horizontally (so there are $b$ cycles in $360°$), and $c$ moves it up. To sketch $y = 2\cos 3x + 1$ for $0° \le x \le 120°$, draw one full cycle from a maximum of $3$ down to a minimum of $-1$ and back.`
  ], R`The period of $\sin 2x$ is $180°$, not $720°$: the graph is squashed, not stretched.`);
  t('am', 'trig', 'am-trigeq', 'Trigonometric identities and equations', 'Topic 10', '≡', R`The identities $\sin^2 x + \cos^2 x = 1$, $1 + \tan^2 x = \sec^2 x$ and $1 + \cot^2 x = \operatorname{cosec}^2 x$, proving identities, and solving equations in a range.`, [
    R`$\tan x = \frac{\sin x}{\cos x}$, $\sin^2 x + \cos^2 x = 1$, $1 + \tan^2 x = \sec^2 x$ and $1 + \cot^2 x = \operatorname{cosec}^2 x$.`,
    R`To solve $\sin x = 0.4$ for $0° \le x \le 360°$: $x = 23.6°$ or $180° - 23.6° = 156.4°$.`,
    R`Turn $\sec$, $\operatorname{cosec}$ and $\cot$ into $\cos$, $\sin$ and $\tan$ first: $\sec x = 2$ means $\cos x = \frac12$, and $4\cot\theta = \tan\theta$ gives $\tan^2\theta = 4$, so $\tan\theta = \pm2$.`,
    R`$a\sin x = b\cos x$ becomes $\tan x = \frac ba$: dividing by $\cos x$ is safe here, because $\cos x = 0$ would force $\sin x = 0$ too, which never happens.`,
    R`For $\cos 2x = \frac12$ with $0° \le x \le 360°$, solve for $2x$ in $0° \le 2x \le 720°$ first: $2x = 60°, 300°, 420°, 660°$, so $x = 30°, 150°, 210°, 330°$.`,
    R`In radians, change the range in the same way: for $\operatorname{cosec}\left(2\theta - \frac\pi3\right) = 2$ with $0 \le \theta \le \pi$, solve $\sin\left(2\theta - \frac\pi3\right) = \frac12$ for $-\frac\pi3 \le 2\theta - \frac\pi3 \le \frac{5\pi}{3}$: $\theta = \frac\pi4$ or $\frac{7\pi}{12}$.`,
    R`Use an identity to leave one function: $2\sin^2 x + 3\cos x = 3$ becomes $2(1 - \cos^2 x) + 3\cos x = 3$, a quadratic in $\cos x$.`,
    R`$2\sec^2\theta + \tan\theta - 3 = 0$ becomes $2(1 + \tan^2\theta) + \tan\theta - 3 = 0$, so $(2\tan\theta - 1)(\tan\theta + 1) = 0$.`,
    R`To prove an identity, start from one side and work to the other.`,
    R`Useful moves in a proof: write everything in $\sin$ and $\cos$, put fractions over a common denominator, and use $\sin^2 x + \cos^2 x = 1$. For example $\sin x\tan x + \cos x = \frac{\sin^2 x + \cos^2 x}{\cos x} = \sec x$.`
  ], R`Do not divide both sides by $\sin x$ or $\cos x$: factorise instead, or you lose the solutions where it is zero.`);
  t('am', 'pc', 'am-perm', 'Permutations and combinations', 'Topic 11', '!', 'Arrangements and selections: factorials, $ {}^nP_r$ and $ {}^nC_r$, and arrangements with conditions.', [
    R`$n$ different objects can be arranged in a line in $n!$ ways.`,
    R`$n! = n(n - 1)(n - 2) \cdots 2 \times 1$, and $0! = 1$, which keeps the formulas working: $ {}^nP_n = n!$ and $ {}^nC_0 = {}^nC_n = 1$.`,
    R`Arrangements of $r$ objects from $n$ (order matters): $ {}^nP_r = \frac{n!}{(n - r)!}$; selections (order does not matter): $ {}^nC_r = \frac{n!}{r!(n - r)!}$.`,
    R`To decide which to use, ask whether swapping two of the chosen items gives a different outcome. Gold, silver and bronze from $8$ runners is a permutation, $ {}^8P_3 = 336$; choosing $3$ runners for a team is a combination, $ {}^8C_3 = 56$.`,
    R`Fill restricted positions first: four-digit even numbers made from the digits $1$ to $7$, each used at most once, have $3$ choices for the last digit, then $6 \times 5 \times 4$ for the rest, giving $360$.`,
    R`Objects that must stay together: treat them as one block, then multiply by the ways to arrange the inside of the block.`,
    R`Objects that must be apart: arrange the others first and place them in the gaps, or subtract the "together" count from the total.`,
    R`"At least one" is often easiest as the total minus "none".`,
    R`Unknowns in the notation lead to equations: $ {}^nC_2 = 28$ gives $\frac{n(n - 1)}{2} = 28$, so $n^2 - n - 56 = 0$ and $n = 8$.`
  ], R`A committee is a selection ($ {}^nC_r$); a president and a secretary is an arrangement ($ {}^nP_r$).`);
  t('am', 'ser', 'am-binom', 'Binomial expansion', 'Topic 12', '(a+b)ⁿ', 'Expanding $(a + b)^n$ for a positive whole number $n$, and finding a particular term or coefficient.', [
    R`$(a + b)^n = a^n + {}^nC_1a^{n-1}b + {}^nC_2a^{n-2}b^2 + \dots + b^n$.`,
    R`The coefficients $ {}^nC_r$ are the numbers in Pascal's triangle. Simplify every term fully: $(1 + 2x)^4 = 1 + 8x + 24x^2 + 32x^3 + 16x^4$.`,
    R`The general term is $ {}^nC_r\,a^{n-r}b^r$.`,
    R`In $(2 - 3x)^5$ the term in $x^2$ is $ {}^5C_2(2)^3(-3x)^2 = 720x^2$.`,
    R`For the term independent of $x$ in $\left(x + \frac2x\right)^6$, the powers of $x$ cancel when $(6 - r) - r = 0$, so $r = 3$ and the term is $ {}^6C_3 \cdot 2^3 = 160$.`,
    R`For a product such as $(1 + 3x)(2 - x)^5$, expand the power as far as needed, then pick out every pair of terms that multiply to give the power you want: the coefficient of $x^2$ is $1 \times 80 + 3 \times (-80) = -160$.`
  ], R`Raise the whole term to the power: $(-3x)^2 = 9x^2$, not $-3x^2$.`);
  t('am', 'ser', 'am-apgp', 'Arithmetic and geometric progressions', 'Topic 12', 'Σ', 'Arithmetic and geometric progressions: the $n$th term, the sum of $n$ terms, and the sum to infinity.', [
    R`An arithmetic progression adds the same common difference $d$ each time ($u_{n+1} - u_n = d$); a geometric progression multiplies by the same common ratio $r$ each time ($\frac{u_{n+1}}{u_n} = r$).`,
    R`Arithmetic: $u_n = a + (n - 1)d$ and $S_n = \frac n2[2a + (n - 1)d] = \frac n2(a + l)$.`,
    R`Geometric: $u_n = ar^{n-1}$ and $S_n = \frac{a(1 - r^n)}{1 - r}$.`,
    R`Three consecutive terms: $p, q, s$ are in arithmetic progression when $q - p = s - q$, and in geometric progression when $\frac qp = \frac sq$, that is $q^2 = ps$.`,
    R`When $|r| < 1$ the sum to infinity is $S_\infty = \frac{a}{1 - r}$.`,
    R`To explain whether a geometric progression has a sum to infinity, find $r$ and compare it with $1$: $8, -4, 2, \dots$ has $r = -\frac12$, $|r| < 1$, so $S_\infty = \frac{8}{1.5} = \frac{16}{3}$; with $r = 1.5$, $|r| > 1$ and the sum grows without limit.`,
    R`Two facts give two equations: for example the 3rd and 7th terms of an arithmetic progression give $a + 2d$ and $a + 6d$.`,
    R`In context, decide what $a$, $d$ or $r$, and $n$ stand for: a growth of $3\%$ a year is a geometric progression with $r = 1.03$; an amount that rises by the same sum each month is arithmetic.`
  ], R`A sum to infinity only exists when $-1 < r < 1$.`);
  t('am', 'vec', 'am-vectors', 'Vectors in two dimensions', 'Topic 13', '→', R`Vectors as columns and in $\mathbf i$, $\mathbf j$ form, magnitude and unit vectors, position vectors, and velocity problems.`, [
    R`A vector can be written as a column $\binom{3}{4}$, as $\overrightarrow{AB}$, as a bold letter $\mathbf p$ (underlined, $\underline{p}$, when handwritten), or as $3\mathbf i + 4\mathbf j$, where $\mathbf i$ and $\mathbf j$ are unit vectors along the $x$- and $y$-axes.`,
    R`$\binom{3}{4} = 3\mathbf i + 4\mathbf j$ has magnitude $\sqrt{3^2 + 4^2} = 5$; the unit vector in its direction is $\frac15(3\mathbf i + 4\mathbf j)$.`,
    R`Add and subtract vectors part by part, and multiply by a scalar by multiplying each part: $2\binom{3}{-1} - \binom{1}{4} = \binom{5}{-6}$. Vectors are parallel when one is a scalar multiple of the other.`,
    R`$\overrightarrow{AB} = \mathbf b - \mathbf a$, where $\mathbf a$ and $\mathbf b$ are the position vectors of $A$ and $B$.`,
    R`If $\overrightarrow{AP} = \lambda\overrightarrow{AB}$ then $P$ lies on the line $AB$; compare the $\mathbf i$ and $\mathbf j$ parts to find unknowns.`,
    R`Equating like vectors: if $\mathbf a$ and $\mathbf b$ are not parallel and $p\mathbf a + q\mathbf b = r\mathbf a + s\mathbf b$, then $p = r$ and $q = s$. In vector geometry, write the same vector in two ways round the diagram and compare.`,
    R`Moving with constant velocity $\mathbf v$ from $\mathbf r_0$: $\mathbf r = \mathbf r_0 + t\mathbf v$; the speed is the magnitude of the velocity.`,
    R`Velocities add as vectors: the resultant of two or more velocities is their sum. A velocity of speed $u$ at angle $\theta$ to $\mathbf i$ resolves into $u\cos\theta\,\mathbf i + u\sin\theta\,\mathbf j$.`,
    R`Two particles collide if their position vectors are equal at the same time $t$: set the $\mathbf i$ parts equal and the $\mathbf j$ parts equal, and check that both give the same $t$.`
  ], R`$\overrightarrow{AB}$ is $\mathbf b - \mathbf a$: end minus start.`);
  t('am', 'calc', 'am-diff', 'Differentiation', 'Topic 14', 'd/dx', R`Derivatives of powers, $e^x$, $\ln x$, $\sin x$, $\cos x$ and $\tan x$, with the chain, product and quotient rules.`, [
    R`The derived function $f'(x)$ gives the gradient of $y = f(x)$ at each point. It is the limit of the gradient $\frac{\delta y}{\delta x}$ of a chord as $\delta x \to 0$, written $\frac{dy}{dx}$.`,
    R`Notation: $\frac{dy}{dx} = f'(x)$. Differentiating again gives the second derivative, $\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = f''(x)$.`,
    R`Write roots and fractions as powers before differentiating: $\frac{4}{\sqrt x} = 4x^{-\frac12}$, whose derivative is $-2x^{-\frac32}$. The rule $nx^{n-1}$ works for any rational $n$.`,
    R`$\frac{d}{dx}x^n = nx^{n-1}$, $\frac{d}{dx}e^{kx} = ke^{kx}$, $\frac{d}{dx}\ln x = \frac1x$.`,
    R`$\frac{d}{dx}\sin x = \cos x$, $\frac{d}{dx}\cos x = -\sin x$, $\frac{d}{dx}\tan x = \sec^2 x$, with $x$ in radians.`,
    R`Chain rule: $\frac{d}{dx}(3x + 1)^5 = 5(3x + 1)^4 \times 3 = 15(3x + 1)^4$.`,
    R`In general $\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}$: $\frac{d}{dx}e^{x^2} = 2xe^{x^2}$, $\frac{d}{dx}\ln(2x + 1) = \frac{2}{2x + 1}$, $\frac{d}{dx}\sin(3x + 1) = 3\cos(3x + 1)$, $\frac{d}{dx}(3x^2 + 4)^{\frac13} = 2x(3x^2 + 4)^{-\frac23}$.`,
    R`Product rule: $\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}$; quotient rule: $\frac{d}{dx}\left(\frac uv\right) = \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$.`
  ], R`The derivative of $\ln 5x$ is $\frac1x$, not $\frac5x$: the chain rule gives $\frac{5}{5x}$.`);
  t('am', 'calc', 'am-diffapp', 'Applications of differentiation', 'Topic 14', "f′", 'Tangents and normals, stationary points and their nature, connected rates of change, and small increments.', [
    R`The gradient of the tangent at $x = a$ is $f'(a)$; the normal there is perpendicular to it, with gradient $-\frac{1}{f'(a)}$.`,
    R`For the equation of a tangent or normal, find the point $(a, f(a))$ and the gradient, then use $y - y_1 = m(x - x_1)$: for $y = x^3 - 2x$ at $x = 2$, the tangent is $y = 10x - 16$ and the normal is $x + 10y - 42 = 0$.`,
    R`At a stationary point $\frac{dy}{dx} = 0$; if $\frac{d^2y}{dx^2} > 0$ it is a minimum and if $\frac{d^2y}{dx^2} < 0$ a maximum.`,
    R`First derivative test: look at the sign of $\frac{dy}{dx}$ just either side of the stationary point. From $+$ to $-$ is a maximum, from $-$ to $+$ a minimum. Give the values you used as your justification.`,
    R`Practical maximum and minimum problems: write the quantity in terms of one variable using the information given, differentiate, set the derivative to zero, check the nature, and answer the question asked.`,
    R`Connected rates of change: $\frac{dy}{dt} = \frac{dy}{dx} \times \frac{dx}{dt}$.`,
    R`Small increments: $\delta y \approx \frac{dy}{dx}\,\delta x$.`,
    R`When $x$ changes from $a$ to $a + h$, the approximate change in $y$ is $f'(a)\,h$: for $y = x^3$ as $x$ goes from $2$ to $2 + p$, $\delta y \approx 12p$. Adding it to $f(a)$ gives an approximate value.`
  ], R`The normal's gradient is $-\frac{1}{f'(a)}$, not $-f'(a)$.`);
  t('am', 'calc', 'am-int', 'Integration', 'Topic 14', '∫', R`Integration as the reverse of differentiation: powers, $e^{ax+b}$, $\frac{1}{ax+b}$, $\sin$, $\cos$ and $\sec^2$, definite integrals and areas.`, [
    R`Integration reverses differentiation: if $\frac{dy}{dx} = 3x^2$ then $y = x^3 + c$. Every indefinite integral needs an arbitrary constant $+\,c$.`,
    R`$\int x^n\,dx = \frac{x^{n+1}}{n+1} + c$ for $n \ne -1$, and $\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + c$.`,
    R`To find $c$, use a point on the curve: if $\frac{dy}{dx} = 6x - 2$ and the curve passes through $(1, 5)$, then $y = 3x^2 - 2x + c$, $5 = 1 + c$, so $y = 3x^2 - 2x + 4$.`,
    R`$\int e^{ax+b}\,dx = \frac1ae^{ax+b} + c$ and $\int \frac{1}{ax + b}\,dx = \frac1a\ln(ax + b) + c$; in particular $\int \frac1x\,dx = \ln x + c$.`,
    R`$\int \sin(ax + b)\,dx = -\frac1a\cos(ax + b) + c$, $\int \cos(ax + b)\,dx = \frac1a\sin(ax + b) + c$, $\int \sec^2(ax + b)\,dx = \frac1a\tan(ax + b) + c$, with angles in radians.`,
    R`A definite integral has limits and no $+\,c$: $\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$. For example $\int_0^{\pi/6} \cos 2x\,dx = \Big[\tfrac12\sin 2x\Big]_0^{\pi/6} = \frac{\sqrt3}{4}$.`,
    R`The area under a curve is $\int_a^b y\,dx$; the area between a line and a curve is $\int_a^b (\text{top} - \text{bottom})\,dx$.`,
    R`Between two curves, find where they meet for the limits and integrate top minus bottom. A region made of several parts is the sum of their areas, for example the area under a curve plus a triangle under a line.`,
    R`If you are told $\frac{d}{dx}F(x) = f(x)$, then $\int f(x)\,dx = F(x) + c$: use it to integrate something that looks hard.`
  ], R`Area below the $x$-axis comes out negative: find each part separately and add their sizes.`);
  t('am', 'calc', 'am-kinem', 'Kinematics', 'Topic 14', 'v', 'Displacement, velocity and acceleration in a straight line, as derivatives and integrals of one another.', [
    R`Displacement $s$ is the position measured from a fixed point $O$ and can be negative; velocity $v$ has a sign giving the direction; speed is $|v|$; acceleration is $a$.`,
    R`$v = \frac{ds}{dt}$ and $a = \frac{dv}{dt} = \frac{d^2s}{dt^2}$.`,
    R`Going back: $s = \int v\,dt$ and $v = \int a\,dt$; use the starting values to find each constant.`,
    R`The particle is at instantaneous rest when $v = 0$.`,
    R`The velocity is greatest or least where $a = 0$, and the particle changes direction where $v = 0$ and $v$ changes sign.`,
    R`For the distance travelled, split the time where $v$ changes sign and add the sizes of the displacements.`,
    R`Graphs: the gradient of the displacement–time graph is the velocity, the gradient of the velocity-time graph is the acceleration, and the area under the velocity-time graph is the displacement. Get each from the expression for $s$, $v$ or $a$, with intercepts and turning points labelled.`,
    R`The speed–time graph is the velocity–time graph with the negative parts reflected in the $t$-axis; the distance–time graph never goes down, and where the particle turns round it keeps climbing instead of falling.`
  ], R`Displacement and distance differ when the particle turns back: check where $v = 0$ first.`);

  /* ===================== A Level · Pearson Edexcel 9MA0 ===================== */
  t('ma', 'p1', 'ma-algebra', 'Algebraic expressions', 'Pure Year 1 · Ch 1', 'aⁿ', 'Index laws, expanding brackets, factorising, negative and fractional indices, surds and rationalising denominators.', [
    R`$a^m \times a^n = a^{m+n}$, $\;(a^m)^n = a^{mn}$, $\;a^{-m} = \dfrac{1}{a^m}$, $\;a^{\frac mn} = \sqrt[n]{a^m}$.`,
    R`Multiply every term by every term: $(x + 2)(x^2 - 3x + 1) = x^3 - x^2 - 5x + 2$.`,
    R`Factorise fully: take out the common factor first, then look for a quadratic or a difference of two squares: $x^3 - 9x = x(x - 3)(x + 3)$.`,
    R`$\sqrt{ab} = \sqrt a\sqrt b$, and $\dfrac{1}{\sqrt a + \sqrt b} = \dfrac{\sqrt a - \sqrt b}{a - b}$.`
  ], R`$(a + b)^2 \ne a^2 + b^2$ and $\sqrt{a + b} \ne \sqrt a + \sqrt b$.`);
  t('ma', 'p1', 'ma-quad', 'Quadratics', 'Pure Year 1 · Ch 2', 'Δ', 'Solving quadratic equations, completing the square, functions, quadratic graphs and the discriminant, and modelling with quadratics.', [
    R`Solve $ax^2 + bx + c = 0$ by factorising, completing the square, the formula or a calculator; the roots of $f(x) = 0$ are where $y = f(x)$ crosses the $x$-axis.`,
    R`Completing the square: $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}$; the turning point of $y = (x - p)^2 + q$ is $(p, q)$.`,
    R`The formula: $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.`,
    R`The discriminant $b^2 - 4ac$: $> 0$ two distinct real roots, $= 0$ one repeated root, $< 0$ no real roots.`,
    R`Hidden quadratics: $x^4 - 5x^2 + 4 = 0$ is a quadratic in $x^2$, and $x - 5\sqrt x + 4 = 0$ is a quadratic in $\sqrt x$.`,
    R`A quadratic model has its maximum or minimum at the turning point.`
  ], R`For no real roots you need $b^2 - 4ac < 0$; keep the inequality the right way round when you solve for a constant.`);
  t('ma', 'p1', 'ma-ineq', 'Equations and inequalities', 'Pure Year 1 · Ch 3', '≤', 'Simultaneous equations (linear and quadratic), their graphs, linear and quadratic inequalities, and regions.', [
    R`Two linear equations: eliminate one unknown (match the coefficients, then add or subtract) or substitute one equation into the other.`,
    R`Linear and quadratic: substitute the linear equation into the quadratic; the number of solutions is the number of intersections.`,
    R`If the resulting quadratic has discriminant $< 0$ the line and curve do not meet; $= 0$ means the line is a tangent.`,
    R`Linear inequalities solve like equations, except that multiplying or dividing by a negative number reverses the inequality: $3 - 2x > 11 \Rightarrow x < -4$.`,
    R`Quadratic inequality: find the critical values, sketch, then read the region: $x^2 - x - 6 > 0 \Rightarrow x < -2$ or $x > 3$.`,
    R`$px^2 + qx + r < ax + b$ holds for the values of $x$ where the curve $y = px^2 + qx + r$ is below the line $y = ax + b$.`,
    R`With $x$ in a denominator, multiply both sides by $x^2$, which is positive: $\frac 6x < 2 \Rightarrow 6x < 2x^2$ (for $x \ne 0$).`,
    R`In set notation: $\{x : x < -2\} \cup \{x : x > 3\}$.`,
    R`Regions: a dotted boundary for a strict inequality, a solid one otherwise.`
  ], R`Multiplying by something that might be negative can reverse an inequality; multiply by a square instead.`);
  t('ma', 'p1', 'ma-graphs', 'Graphs and transformations', 'Pure Year 1 · Ch 4', '↕', 'Cubic, quartic and reciprocal graphs, points of intersection, translations and stretches.', [
    R`$y = (x - a)(x - b)(x - c)$ crosses the $x$-axis at $a$, $b$ and $c$; a repeated root touches the axis.`,
    R`Quartics: $y = x^2(2x - 1)^2$ has a positive $x^4$ term, so both ends go up; it touches the axis at the repeated roots $0$ and $\frac12$.`,
    R`$y = \frac kx$ and $y = \frac{k}{x^2}$ have asymptotes $x = 0$ and $y = 0$.`,
    R`The $x$-coordinates where $y = f(x)$ and $y = g(x)$ meet are the solutions of $f(x) = g(x)$: count the intersections to count the solutions.`,
    R`$y \propto x$ means $y = kx$, a straight line through the origin with gradient $k$; $y \propto \frac1x$ means $y = \frac kx$.`,
    R`$y = f(x) + a$ moves up $a$; $y = f(x + a)$ moves left $a$.`,
    R`$y = af(x)$ is a vertical stretch by $a$; $y = f(ax)$ is a horizontal stretch by $\frac1a$.`,
    R`$y = -f(x)$ reflects in the $x$-axis and $y = f(-x)$ in the $y$-axis.`
  ], R`$f(x + 2)$ moves the graph left by 2, not right.`);
  t('ma', 'p1', 'ma-coord', 'Straight line graphs', 'Pure Year 1 · Ch 5', 'm', 'Equations of straight lines, parallel and perpendicular lines, lengths and areas, and modelling with straight lines.', [
    R`$y - y_1 = m(x - x_1)$; the general form is $ax + by + c = 0$ with integers.`,
    R`Parallel lines have equal gradients; perpendicular lines have $m_1m_2 = -1$.`,
    R`Distance $= \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; with perpendicular lines this gives areas of triangles.`,
    R`In a linear model the gradient is a rate of change and the intercept is the starting value.`
  ], R`In $ax + by + c = 0$ the gradient is $-\frac ab$, not $a$.`);
  t('ma', 'p1', 'ma-circles', 'Circles', 'Pure Year 1 · Ch 6', '○', 'Midpoints and perpendicular bisectors, the equation of a circle, intersections, tangents, chords, and circles through three points.', [
    R`A circle with centre $(a, b)$ and radius $r$: $(x - a)^2 + (y - b)^2 = r^2$.`,
    R`Complete the square: $x^2 + y^2 - 6x + 4y - 3 = 0 \Rightarrow (x - 3)^2 + (y + 2)^2 = 16$.`,
    R`In the form $x^2 + y^2 + 2fx + 2gy + c = 0$ the centre is $(-f, -g)$ and the radius is $\sqrt{f^2 + g^2 - c}$.`,
    R`The tangent at a point is perpendicular to the radius there.`,
    R`The perpendicular bisector of a chord passes through the centre.`,
    R`The angle in a semicircle is a right angle: if angle $ABC = 90^\circ$, then $AC$ is a diameter of the circle through $A$, $B$ and $C$.`,
    R`The circle through three points (the circumcircle of a triangle): its centre is where the perpendicular bisectors of two sides meet.`,
    R`A line meets a circle twice, once (a tangent) or not at all: substitute and use the discriminant.`
  ], R`In $(x - 3)^2 + (y + 2)^2 = 16$ the centre is $(3, -2)$ and the radius is 4, not 16.`);
  t('ma', 'p1', 'ma-poly', 'Algebraic methods', 'Pure Year 1 · Ch 7', '÷', 'Algebraic fractions, dividing polynomials, the factor theorem, and proof by deduction, exhaustion and counter-example.', [
    R`Simplify algebraic fractions by factorising and cancelling common factors.`,
    R`Divide by $(x - a)$ by long division. Factor theorem: $(x - a)$ is a factor of $f(x)$ exactly when $f(a) = 0$.`,
    R`More generally, $(ax - b)$ is a factor of $f(x)$ exactly when $f\left(\frac ba\right) = 0$; divide by $(ax - b)$ in the same way.`,
    R`To factorise a cubic, find a root among the factors of the constant term, then divide.`,
    R`Proof by deduction starts from known facts; proof by exhaustion checks every case; one counter-example disproves a statement.`,
    R`End a proof with its conclusion: "so $n^2 + n$ is even for every integer $n$."`
  ], R`Checking examples is not a proof; a counter-example only disproves.`);
  t('ma', 'p1', 'ma-binomial', 'The binomial expansion', 'Pure Year 1 · Ch 8', '(ⁿᵣ)', "Pascal's triangle, factorial notation, the binomial coefficients, and expanding $(a + bx)^n$ for positive integers $n$.", [
    R`$\binom nr = \dfrac{n!}{r!(n - r)!}$: the entries of Pascal's triangle.`,
    R`$(a + b)^n = a^n + \binom n1a^{n-1}b + \binom n2a^{n-2}b^2 + \cdots + b^n$.`,
    R`The term in $x^r$ in $(a + bx)^n$ is $\binom nr a^{n-r}(bx)^r$.`,
    R`Approximate with the first few terms: $(1.01)^{10} \approx 1 + 10(0.01) + 45(0.01)^2 = 1.1045$.`,
    R`$\binom nr$ is also written $^{n}C_{r}$: it counts the ways to choose $r$ things from $n$, which is why the same numbers appear in binomial probabilities.`
  ], R`Keep the coefficient inside the bracket: in $(2 - 3x)^5$ the $x^2$ term uses $(-3x)^2 = 9x^2$.`);
  t('ma', 'p1', 'ma-trigratio', 'Trigonometric ratios', 'Pure Year 1 · Ch 9', '△', 'The cosine rule, the sine rule, areas of triangles, solving triangles, and the graphs of sine, cosine and tangent.', [
    R`$a^2 = b^2 + c^2 - 2bc\cos A$, $\;\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$, and area $= \frac12ab\sin C$.`,
    R`Ambiguous case: $\sin B = k$ gives $B$ or $180^\circ - B$; check whether both fit.`,
    R`$\sin\theta = \sin(180^\circ - \theta)$, $\;\cos\theta = \cos(360^\circ - \theta)$, $\;\tan\theta = \tan(180^\circ + \theta)$.`,
    R`$y = \sin x$ and $y = \cos x$ have period $360^\circ$ and range $-1 \le y \le 1$; $y = \tan x$ has period $180^\circ$ and asymptotes at $x = 90^\circ, 270^\circ, \ldots$`,
    R`Trigonometric graphs transform like any other: $y = \sin(x + 30^\circ)$ moves left by $30^\circ$.`
  ], R`An obtuse angle from the sine rule is easy to miss; test $180^\circ - B$ too.`);
  t('ma', 'p1', 'ma-trig1', 'Trigonometric identities and equations', 'Pure Year 1 · Ch 10', '≡', 'Angles in all four quadrants, exact values, $\\sin^2\\theta + \\cos^2\\theta \\equiv 1$, $\\tan\\theta \\equiv \\frac{\\sin\\theta}{\\cos\\theta}$, and solving trigonometric equations.', [
    R`For any angle $\theta$, the point at angle $\theta$ on the unit circle is $(\cos\theta, \sin\theta)$, measured anticlockwise from the positive $x$-axis.`,
    R`Use the unit circle to find every solution in the interval, not just the calculator's.`,
    R`Exact values: $\sin 30^\circ = \frac12$, $\sin 45^\circ = \frac{\sqrt2}{2}$, $\sin 60^\circ = \frac{\sqrt3}{2}$; $\tan 30^\circ = \frac{1}{\sqrt3}$, $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt3$ (and $\frac\pi6$, $\frac\pi4$, $\frac\pi3$ in radians).`,
    R`$\sin^2\theta + \cos^2\theta \equiv 1$ and $\tan\theta \equiv \dfrac{\sin\theta}{\cos\theta}$.`,
    R`For $\sin 2\theta = \frac12$ on $0 \le \theta < 360^\circ$, solve for $2\theta$ on $0 \le 2\theta < 720^\circ$, then halve.`,
    R`For $\sin(x + 70^\circ) = 0.5$ on $0 < x < 360^\circ$, shift the interval: $70^\circ < x + 70^\circ < 430^\circ$.`,
    R`Quadratics in a trigonometric function: $2\cos^2\theta - \cos\theta - 1 = 0 \Rightarrow (2\cos\theta + 1)(\cos\theta - 1) = 0$.`,
    R`With two different functions, use $\cos^2\theta = 1 - \sin^2\theta$ (or $\sin^2\theta = 1 - \cos^2\theta$) to get a quadratic in one of them.`
  ], R`Never divide by $\cos\theta$ or $\sin\theta$ without checking the solutions where it is zero.`);
  t('ma', 'p1', 'ma-vectors', 'Vectors', 'Pure Year 1 · Ch 11', '→', 'Vectors in two dimensions: magnitude and direction, position vectors, solving geometric problems, and modelling.', [
    R`$|a\mathbf i + b\mathbf j| = \sqrt{a^2 + b^2}$; the direction comes from $\tan\theta = \frac ba$ and a sketch.`,
    R`A vector of magnitude $r$ at angle $\theta$ above $\mathbf i$ is $r\cos\theta\,\mathbf i + r\sin\theta\,\mathbf j$; column form $\binom ab$ means $a\mathbf i + b\mathbf j$.`,
    R`A unit vector: $\hat{\mathbf a} = \dfrac{\mathbf a}{|\mathbf a|}$.`,
    R`Adding: the triangle law (follow $\mathbf a$, then $\mathbf b$) or the parallelogram law; $k\mathbf a$ is parallel to $\mathbf a$, $|k|$ times as long, reversed if $k < 0$.`,
    R`$\overrightarrow{AB} = \mathbf b - \mathbf a$, and the distance $AB = |\mathbf b - \mathbf a|$.`,
    R`Parallel vectors are multiples; in geometry, compare the coefficients of two non-parallel vectors.`,
    R`For a parallelogram $ABCD$, $\overrightarrow{AD} = \overrightarrow{BC}$, so $\mathbf d = \mathbf a + \mathbf c - \mathbf b$.`,
    R`Velocity is a vector and speed is its magnitude.`,
    R`Forces are vectors: the resultant is their sum, and a particle is in equilibrium when the resultant is $\mathbf 0$.`
  ], R`The angle a vector makes with $\mathbf i$ depends on its quadrant; sketch it.`);
  t('ma', 'p1', 'ma-diff1', 'Differentiation', 'Pure Year 1 · Ch 12', 'dy/dx', 'Gradients of curves, differentiation from first principles, differentiating $x^n$, tangents and normals, increasing and decreasing functions, stationary points, and modelling.', [
    R`$f'(x) = \lim\limits_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$: the gradient of the chord as the chord shrinks to a tangent.`,
    R`$\dfrac{d}{dx}\left(x^n\right) = nx^{n-1}$ for any real $n$; rewrite roots and fractions as powers first.`,
    R`$\dfrac{dy}{dx}$ is the rate of change of $y$ with respect to $x$. Sketch $y = f'(x)$ from $y = f(x)$: it is zero at stationary points, positive where $f$ increases and negative where $f$ decreases.`,
    R`Tangent gradient $f'(a)$; normal gradient $-\dfrac{1}{f'(a)}$.`,
    R`$f'(x) > 0$ means increasing. Stationary points where $f'(x) = 0$; classify them with $f''(x)$. If $f''(x) = 0$ there too, the test fails: check the gradient on each side ($y = x^4$ has a minimum at $0$, $y = x^3$ a point of inflection).`,
    R`Optimisation: write the quantity in one variable, differentiate, set to zero, and check it is a maximum or minimum.`
  ], R`Rewrite $\dfrac{1}{x^2}$ as $x^{-2}$ before differentiating; the derivative is $-2x^{-3}$.`);
  t('ma', 'p1', 'ma-int1', 'Integration', 'Pure Year 1 · Ch 13', '∫', 'Integrating $x^n$, indefinite integrals, finding functions, definite integrals, and areas under curves and between curves and lines.', [
    R`Integration reverses differentiation (the fundamental theorem of calculus): if $F'(x) = f(x)$ then $\displaystyle\int f(x)\,dx = F(x) + c$.`,
    R`$\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n + 1} + c$ for $n \ne -1$.`,
    R`Integrate sums, differences and constant multiples term by term; write roots and fractions as powers first: $\dfrac{(x + 2)^2}{\sqrt x} = x^{\frac32} + 4x^{\frac12} + 4x^{-\frac12}$.`,
    R`Use a point on the curve to find $c$.`,
    R`$\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$.`,
    R`An area below the $x$-axis comes out negative: integrate each part separately and add the sizes.`,
    R`Area between a line and a curve: $\displaystyle\int(\text{top} - \text{bottom})\,dx$.`
  ], R`An indefinite integral needs $+\,c$.`);
  t('ma', 'p1', 'ma-explog', 'Exponentials and logarithms', 'Pure Year 1 · Ch 14', 'ln', 'Exponential functions, $e^x$, logarithms and their laws, solving equations, and modelling with exponentials and logarithms.', [
    R`$y = a^x$ ($a > 0$) passes through $(0, 1)$ with asymptote $y = 0$: increasing if $a > 1$, decreasing if $0 < a < 1$. $y = e^{ax + b} + c$ has asymptote $y = c$.`,
    R`$\log_a x = n \iff a^n = x$; $\;\ln x = \log_e x$.`,
    R`$\ln x$ is the inverse of $e^x$: $e^{\ln x} = x$ and $\ln(e^x) = x$; the graph of $y = \ln x$ is the reflection of $y = e^x$ in $y = x$, so it exists only for $x > 0$.`,
    R`$\log a + \log b = \log ab$, $\;\log a - \log b = \log\frac ab$, $\;\log a^n = n\log a$.`,
    R`$\dfrac{d}{dx}\left(e^{kx}\right) = ke^{kx}$: the rate of change is proportional to the value.`,
    R`$3^x = 20 \Rightarrow x = \dfrac{\ln 20}{\ln 3}$.`,
    R`$e^{ax + b} = p \Rightarrow ax + b = \ln p$, and $\ln(ax + b) = q \Rightarrow ax + b = e^q$.`,
    R`$y = ab^x \Rightarrow \log y = \log a + x\log b$: a straight line of $\log y$ against $x$.`,
    R`$y = ax^n \Rightarrow \log y = \log a + n\log x$: a straight line of $\log y$ against $\log x$, with gradient $n$ and intercept $\log a$.`,
    R`In a model, the initial value is the value at $t = 0$; check what it predicts for large $t$ and whether that is realistic.`
  ], R`$\log(a + b) \ne \log a + \log b$.`);

  t('ma', 's1', 'ma-sampling', 'Data collection', 'Statistics Year 1 · Ch 1', '⊂', 'Populations and samples, sampling methods, types of data, and the large data set.', [
    R`A census uses the whole population; a sample is quicker and cheaper but may not represent it.`,
    R`Sampling units are the individual members of the population; a sampling frame is the list of them that a random sample is drawn from.`,
    R`Random sampling: simple random, systematic, stratified. Non-random: quota, opportunity.`,
    R`Stratified sampling takes each group in proportion to its size.`,
    R`Systematic: every $k$th member from a random start, with $k = \dfrac{\text{population}}{\text{sample size}}$. Quota: the interviewer fills a quota for each group. Opportunity: whoever is available at the time.`,
    R`Data are qualitative or quantitative, and discrete or continuous.`,
    R`Different samples can lead to different conclusions about the population. Use a sample for informal inferences, and select or critique a sampling method in context.`,
    R`Know the large data set's variables, units and limitations.`
  ], R`Opportunity sampling is quick but not random, and likely to be biased.`);
  t('ma', 's1', 'ma-spread', 'Measures of location and spread', 'Statistics Year 1 · Ch 2', 'σ', 'The mean, median and mode, quartiles and percentiles, variance and standard deviation, and coding.', [
    R`$\bar x = \dfrac{\sum x}{n}$ or $\dfrac{\sum fx}{\sum f}$; estimate the median of grouped data by interpolation.`,
    R`The mode is the most common value (for grouped data, the modal class). For $n$ ordered values, the median is the $\frac{n + 1}{2}$th value.`,
    R`Quartiles and percentiles of grouped data: $Q_1$ is the $\frac n4$th value, $Q_3$ the $\frac{3n}{4}$th and $P_{10}$ the $\frac{n}{10}$th, each found by linear interpolation.`,
    R`Measures of spread: range $=$ largest $-$ smallest, interquartile range $= Q_3 - Q_1$, and interpercentile ranges such as $P_{90} - P_{10}$.`,
    R`$\sigma^2 = \dfrac{\sum x^2}{n} - \bar x^2$, and the standard deviation $\sigma$ is its square root.`,
    R`$S_{xx} = \sum x^2 - \dfrac{\left(\sum x\right)^2}{n}$, so $\sigma^2 = \dfrac{S_{xx}}{n}$.`,
    R`Coding $y = \dfrac{x - a}{b}$: $\;\bar x = a + b\bar y$ and $\sigma_x = b\sigma_y$.`,
    R`The mean and standard deviation use every value but are affected by extreme values; for skewed data or data with outliers, the median and interquartile range are better.`
  ], R`Adding a constant does not change the spread, so the $a$ in coding does not affect $\sigma$.`);
  t('ma', 's1', 'ma-repr', 'Representations of data', 'Statistics Year 1 · Ch 3', '▭', 'Outliers, box plots, cumulative frequency, histograms, and comparing data.', [
    R`An outlier is often more than $1.5 \times \text{IQR}$ beyond a quartile (use the rule the question gives).`,
    R`A box plot shows the minimum, $Q_1$, the median, $Q_3$, the maximum and any outliers.`,
    R`A cumulative frequency diagram plots cumulative frequency at each upper class boundary; read the median and quartiles across from $\frac n2$, $\frac n4$ and $\frac{3n}{4}$.`,
    R`In a histogram, area is proportional to frequency: frequency density $= \dfrac{\text{frequency}}{\text{class width}}$.`,
    R`A frequency polygon joins the midpoints of the tops of the bars of a histogram.`,
    R`Clean data before using it: remove errors, decide how to treat missing values, and check outliers (another rule is more than $3$ standard deviations from the mean).`,
    R`Compare two data sets with a measure of location and a measure of spread, in context.`,
    R`Choose a diagram that suits the data and the question, and criticise one that misleads, such as unequal class widths drawn as if they were equal.`
  ], R`Histogram bar heights are frequency densities, not frequencies.`);
  t('ma', 's1', 'ma-corr1', 'Correlation', 'Statistics Year 1 · Ch 4', 'r', 'Correlation in scatter diagrams, the regression line $y = a + bx$, and interpreting its coefficients.', [
    R`Correlation is positive, negative or absent, and it does not imply causation.`,
    R`Describe the strength as well: the closer the points lie to a straight line, the stronger the correlation.`,
    R`The regression line of $y$ on $x$ is $y = a + bx$, where $b$ is the change in $y$ per unit of $x$.`,
    R`Predict $y$ from $x$ only within the range of the data (interpolation).`,
    R`Predicting outside the range of the data (extrapolation) is unreliable: the pattern may not continue.`,
    R`The explanatory variable goes on the $x$-axis and the response variable on the $y$-axis.`,
    R`A scatter diagram may show distinct sections of the population, such as two separate clusters; one line through them all can mislead.`
  ], R`Do not use the line of $y$ on $x$ to predict $x$ from $y$.`);
  t('ma', 's1', 'ma-prob', 'Probability', 'Statistics Year 1 · Ch 5', 'P', 'Calculating probabilities, Venn diagrams, mutually exclusive and independent events, and tree diagrams.', [
    R`The complement: $P(A') = 1 - P(A)$, since $A$ either happens or it does not.`,
    R`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
    R`Mutually exclusive: $P(A \cap B) = 0$. Independent: $P(A \cap B) = P(A)P(B)$.`,
    R`Tree diagrams: multiply along the branches, add between them.`,
    R`Venn diagrams with probabilities or frequencies: the regions add up to 1 (or to the total).`,
    R`Probability models rest on assumptions, such as a fair die or independent trials: question them, and say how more realistic assumptions would change the answer.`
  ], R`Independent and mutually exclusive are different: events with non-zero probabilities cannot be both.`);
  t('ma', 's1', 'ma-binom', 'Statistical distributions', 'Statistics Year 1 · Ch 6', 'B(n,p)', 'Probability distributions of discrete random variables, the binomial distribution, and cumulative probabilities.', [
    R`A probability distribution lists every value with its probability; the probabilities sum to 1.`,
    R`Discrete uniform distribution: $n$ values that are all equally likely, each with probability $\frac1n$, such as the score on a fair die.`,
    R`$X \sim B(n, p)$: a fixed number of independent trials, two outcomes, constant probability $p$.`,
    R`$P(X = r) = \binom nr p^r(1 - p)^{n-r}$.`,
    R`Cumulative: $P(X \le r)$ from tables or a calculator, and $P(X \ge r) = 1 - P(X \le r - 1)$.`,
    R`Check the binomial conditions in context and say which might fail, such as trials that are not independent or a probability that changes.`
  ], R`$P(X > 3) = 1 - P(X \le 3)$, not $1 - P(X \le 2)$.`);
  t('ma', 's1', 'ma-hyp', 'Hypothesis testing', 'Statistics Year 1 · Ch 7', 'H₀', 'Hypotheses, critical values and critical regions, and one- and two-tailed tests for a binomial proportion.', [
    R`$H_0: p = p_0$ against $H_1: p > p_0$ or $p < p_0$ (one-tailed), or $p \ne p_0$ (two-tailed).`,
    R`The test statistic is the number of successes $X$ in the sample: a sample is used to make an inference about the population proportion $p$.`,
    R`Assume $H_0$, find the probability of the observed value or a more extreme one, and compare it with the significance level.`,
    R`The p-value is the probability of the observed result or a more extreme one when $H_0$ is true. The significance level is the probability of incorrectly rejecting $H_0$.`,
    R`The critical region holds the values that would reject $H_0$; its probability is the actual significance level.`,
    R`The critical value is the first value inside the critical region; the values outside it form the acceptance region.`,
    R`In a two-tailed test, split the significance level equally between the tails.`,
    R`In a two-tailed test, compare the observed value with the expected value $np$ to see which tail it is in.`,
    R`Conclude in context and without certainty: "there is sufficient evidence to suggest the proportion has increased".`
  ], R`Use the probability of the result or one more extreme, not $P(X = x)$ alone.`);

  t('ma', 'm1', 'ma-model', 'Modelling in mechanics', 'Mechanics Year 1 · Ch 8', 'kg', 'Constructing a model, modelling assumptions, quantities and units, and working with vectors.', [
    R`Modelling: simplify the real situation with assumptions, solve the mathematical model, compare the results with reality, then refine the model.`,
    R`Particle: the mass acts at a point. Light: no mass. Inextensible: no stretch. Smooth: no friction.`,
    R`SI units: metres, kilograms and seconds; force in newtons, $1\ \text{N} = 1\ \text{kg m s}^{-2}$.`,
    R`Derived quantities: velocity in m s$^{-1}$, acceleration in m s$^{-2}$, force and weight in N, moment in N m. To change km h$^{-1}$ to m s$^{-1}$, multiply by $1000$ and divide by $3600$.`,
    R`Scalars have size only; vectors (displacement, velocity, acceleration, force) also have direction.`,
    R`For a vector $a\mathbf i + b\mathbf j$: magnitude $\sqrt{a^2 + b^2}$, direction $\tan^{-1}\frac ba$ from $\mathbf i$. Add vectors component by component to find a resultant.`,
    R`Weight $= mg$, with $g = 9.8\ \text{m s}^{-2}$.`,
    R`$g$ is not a universal constant: it depends on where you are. Take $g = 9.8\ \text{m s}^{-2}$ unless the question gives another value, such as $10$.`
  ], R`Mass (kg) and weight (N) are different quantities.`);
  t('ma', 'm1', 'ma-kinematics', 'Constant acceleration', 'Mechanics Year 1 · Ch 9', 'suvat', 'Displacement–time and velocity–time graphs, the constant acceleration formulae, and vertical motion under gravity.', [
    R`Position is measured from a fixed origin. Displacement and velocity have direction and can be negative; distance and speed are their sizes, and are never negative.`,
    R`$v = u + at$, $\;s = ut + \frac12at^2$, $\;v^2 = u^2 + 2as$, $\;s = \frac{(u + v)t}{2}$, $\;s = vt - \frac12at^2$.`,
    R`List $s$, $u$, $v$, $a$ and $t$: any three give the other two.`,
    R`On a displacement–time graph, the gradient is the velocity; a horizontal line means the object is at rest.`,
    R`On a velocity–time graph the gradient is the acceleration and the area is the displacement.`,
    R`Derive the formulae from a velocity–time graph: the gradient gives $v = u + at$, the trapezium's area gives $s = \frac{(u + v)t}{2}$, and eliminating $v$ or $t$ gives the others.`,
    R`Under gravity alone $a = 9.8\ \text{m s}^{-2}$ downwards; choose a positive direction and keep to it.`
  ], R`A ball thrown upwards has $a = -9.8$ (with up positive), even at the top where $v = 0$.`);
  t('ma', 'm1', 'ma-forces', 'Forces and motion', 'Mechanics Year 1 · Ch 10', 'F=ma', "Force diagrams, Newton's laws, resolving forces, connected particles, and pulleys.", [
    R`Newton's first law: a body stays at rest, or moves with constant velocity, unless a resultant force acts on it.`,
    R`Newton's second law: $F = ma$, where $F$ is the resultant force.`,
    R`Forces given as vectors: add them for the resultant, and use $\mathbf F = m\mathbf a$, so the acceleration is in the direction of the resultant force.`,
    R`Draw every force: weight, normal reaction, tension or thrust, friction.`,
    R`Resolve in the direction of motion and perpendicular to it.`,
    R`Newton's third law: if $A$ exerts a force on $B$, then $B$ exerts an equal and opposite force on $A$, such as the reaction between a person and the floor of a lift.`,
    R`Connected particles: write $F = ma$ for each particle, or for the whole system, and solve.`,
    R`Over a smooth pulley, a light inextensible string has the same tension on both sides.`
  ], R`Weight is $mg$ newtons; using the mass in place of the weight is the commonest slip.`);
  t('ma', 'm1', 'ma-varacc', 'Variable acceleration', 'Mechanics Year 1 · Ch 11', 'd/dt', 'Functions of time, using differentiation and integration in kinematics, maxima and minima, and deriving the constant acceleration formulae.', [
    R`$v = \dfrac{ds}{dt}$ and $a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$.`,
    R`$s = \displaystyle\int v\,dt$ and $v = \int a\,dt$; use the initial conditions to find the constants.`,
    R`Maximum velocity when $\dfrac{dv}{dt} = 0$.`,
    R`For the distance travelled, find where $v = 0$: the particle may change direction.`,
    R`With constant acceleration $a$, integrating gives $v = u + at$, and integrating again gives $s = ut + \frac12at^2$: calculus proves the suvat formulae.`
  ], R`The suvat formulae need constant acceleration; when it varies, use calculus.`);

  t('ma', 'p2', 'ma-partial', 'Algebraic methods', 'Pure Year 2 · Ch 1', '⅟', 'Proof by contradiction, algebraic fractions, partial fractions, and algebraic division.', [
    R`Proof by contradiction: assume the opposite, deduce something impossible, and conclude the statement is true.`,
    R`Classic proofs: $\sqrt 2$ is irrational, and there are infinitely many primes.`,
    R`Algebraic fractions: factorise and cancel to simplify; multiply and divide like number fractions; add and subtract over a common denominator.`,
    R`Partial fractions: $\dfrac{5x + 1}{(x - 1)(x + 2)} \equiv \dfrac{2}{x - 1} + \dfrac{3}{x + 2}$; with three linear factors, use three fractions $\dfrac{A}{ax + b} + \dfrac{B}{cx + d} + \dfrac{C}{ex + f}$.`,
    R`A repeated factor $(x - a)^2$ needs $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2}$.`,
    R`For an improper fraction, divide first so the numerator has lower degree than the denominator.`
  ], R`With $(x - a)^2$ you need both $\frac{A}{x - a}$ and $\frac{B}{(x - a)^2}$.`);
  t('ma', 'p2', 'ma-functions', 'Functions and graphs', 'Pure Year 2 · Ch 2', '|x|', 'The modulus function, functions and mappings, composite and inverse functions, $y = |f(x)|$ and $y = f(|x|)$, and combining transformations.', [
    R`$|x| = x$ for $x \ge 0$ and $-x$ for $x < 0$; solve $|2x - 1| = 5$ as $2x - 1 = \pm 5$.`,
    R`$y = |ax + b|$ is a V shape with its vertex on the $x$-axis at $x = -\frac ba$; solve $|2x - 1| > x$ from a sketch of both graphs.`,
    R`A function is one-to-one or many-to-one; only one-to-one functions have inverses.`,
    R`$fg(x)$ applies $g$ first. The domain of $f^{-1}$ is the range of $f$.`,
    R`$y = |f(x)|$ reflects the parts below the $x$-axis; $y = f(|x|)$ copies the right half onto the left.`,
    R`Combine transformations one at a time, in the right order.`,
    R`In modelling, a function is only valid on a sensible domain; state its limitations and how the model could be refined.`
  ], R`The graph of $f^{-1}$ is the reflection of $f$ in $y = x$, not in an axis.`);
  t('ma', 'p2', 'ma-series', 'Sequences and series', 'Pure Year 2 · Ch 3', 'Σ', 'Arithmetic and geometric sequences and series, the sum to infinity, sigma notation, recurrence relations, and modelling.', [
    R`Arithmetic: $u_n = a + (n - 1)d$, $\;S_n = \frac n2[2a + (n - 1)d]$.`,
    R`Proof: write $S_n$ forwards and backwards and add, so $2S_n = n(a + l)$ and $S_n = \frac n2(a + l)$. In particular $1 + 2 + \cdots + n = \frac12n(n + 1)$.`,
    R`Geometric: $u_n = ar^{n-1}$, $\;S_n = \dfrac{a(1 - r^n)}{1 - r}$.`,
    R`Proof: $S_n - rS_n = a - ar^n$, so $S_n(1 - r) = a(1 - r^n)$. To find $n$ from a sum, take logarithms.`,
    R`Sum to infinity: $S_\infty = \dfrac{a}{1 - r}$, when $|r| < 1$.`,
    R`Sigma notation: $\displaystyle\sum_{r=1}^{n} u_r = u_1 + u_2 + \cdots + u_n$, and $\displaystyle\sum_{r=1}^{n} 1 = n$.`,
    R`Recurrence relations $u_{n+1} = f(u_n)$ give increasing, decreasing or periodic sequences.`,
    R`Increasing: $u_{n+1} > u_n$ for all $n$; decreasing: $u_{n+1} < u_n$; periodic with order $k$: $u_{n+k} = u_n$, e.g. $u_{n+1} = \frac{1}{u_n}$, $u_1 = 3$ has order 2.`,
    R`Modelling: a fixed amount added each time is arithmetic; the same percentage each time is geometric (multiply by $1.05$ for a 5% rise).`
  ], R`$S_\infty$ exists only when $|r| < 1$.`);
  t('ma', 'p2', 'ma-binomial2', 'Binomial expansion', 'Pure Year 2 · Ch 4', '(1+x)ⁿ', 'Expanding $(1 + x)^n$ and $(a + bx)^n$ for any rational $n$, the range of validity, and using partial fractions.', [
    R`$(1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \dfrac{n(n - 1)(n - 2)}{3!}x^3 + \cdots$, valid for $|x| < 1$.`,
    R`$(a + bx)^n = a^n\left(1 + \frac bax\right)^n$, valid for $|x| < \left|\frac ab\right|$.`,
    R`$\sqrt{1 + x} \approx 1 + \frac12x - \frac18x^2$.`,
    R`Split into partial fractions first, then expand each part.`
  ], R`Take out $a^n$, not $a$, when you factor the bracket.`);
  t('ma', 'p2', 'ma-radians', 'Radians', 'Pure Year 2 · Ch 5', 'rad', 'Radian measure, arc length, areas of sectors and segments, and small-angle approximations.', [
    R`$\pi$ radians $= 180^\circ$.`,
    R`Arc length $s = r\theta$ and sector area $A = \frac12r^2\theta$, with $\theta$ in radians.`,
    R`Segment area $= \frac12r^2(\theta - \sin\theta)$.`,
    R`Small angles: $\sin\theta \approx \theta$, $\;\tan\theta \approx \theta$, $\;\cos\theta \approx 1 - \frac{\theta^2}{2}$.`
  ], R`Use radians in $s = r\theta$ and in the small-angle approximations.`);
  t('ma', 'p2', 'ma-trigfun', 'Trigonometric functions', 'Pure Year 2 · Ch 6', 'sec', 'Secant, cosecant and cotangent, their graphs, the identities with $\\sec^2$ and $\\operatorname{cosec}^2$, and the inverse trigonometric functions.', [
    R`$\sec\theta = \dfrac{1}{\cos\theta}$, $\;\operatorname{cosec}\theta = \dfrac{1}{\sin\theta}$, $\;\cot\theta = \dfrac{1}{\tan\theta}$.`,
    R`Graphs: $y = \sec x$ and $y = \operatorname{cosec} x$ have range $y \le -1$ or $y \ge 1$, period $2\pi$, and asymptotes where $\cos x = 0$ or $\sin x = 0$; $y = \cot x$ has period $\pi$ and asymptotes where $\sin x = 0$.`,
    R`$1 + \tan^2\theta \equiv \sec^2\theta$ and $1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta$ (divide $\sin^2\theta + \cos^2\theta \equiv 1$ through).`,
    R`$\arcsin$, $\arccos$ and $\arctan$ have restricted domains so that they are functions: $\arcsin x \in \left[-\frac\pi2, \frac\pi2\right]$, $\arccos x \in [0, \pi]$ and $\arctan x \in \left(-\frac\pi2, \frac\pi2\right)$.`,
    R`Prove an identity by working on one side until it becomes the other.`
  ], R`$\sec\theta$ is $\dfrac{1}{\cos\theta}$, not $\cos^{-1}\theta$.`);
  t('ma', 'p2', 'ma-trig2', 'Trigonometry and modelling', 'Pure Year 2 · Ch 7', 'R cos', 'The addition and double-angle formulae, $a\\cos\\theta + b\\sin\\theta$ as $R\\cos(\\theta - \\alpha)$, and modelling with trigonometric functions.', [
    R`$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$ and $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$.`,
    R`$\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$.`,
    R`The addition formulae can be proved geometrically, from right-angled triangles built on the angles $A$ and $B$; the other formulae follow from them.`,
    R`$\sin 2A = 2\sin A\cos A$ and $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$.`,
    R`$\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$; for half angles replace $A$ by $\frac x2$: $\cos x = 2\cos^2\frac x2 - 1$.`,
    R`$a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$ with $R = \sqrt{a^2 + b^2}$ and $\tan\alpha = \frac ba$.`,
    R`The forms $R\sin(\theta \pm \alpha)$ and $R\cos(\theta \pm \alpha)$ all work the same way; use them to solve $a\cos\theta + b\sin\theta = c$ in a given interval.`,
    R`The maximum of $R\cos(\theta - \alpha)$ is $R$, at $\theta = \alpha$.`,
    R`Trigonometric models: waves, tides, hours of daylight, the height on a rotating wheel; the amplitude is $R$ and the period comes from the multiple of $t$.`
  ], R`Expand $R\cos(\theta - \alpha)$ and compare coefficients; guessing the sign of $\alpha$ is the usual error.`);
  t('ma', 'p2', 'ma-param', 'Parametric equations', 'Pure Year 2 · Ch 8', '(x,y)(t)', 'Curves defined parametrically, converting to Cartesian form, sketching, points of intersection, and modelling.', [
    R`$x = f(t)$ and $y = g(t)$: each value of $t$ gives a point.`,
    R`Eliminate $t$ for the Cartesian equation, using identities for trigonometric parameters: $x = 3\cos t$, $y = 3\sin t$ gives $x^2 + y^2 = 9$.`,
    R`$x = a + r\cos t$, $y = b + r\sin t$ is the circle with centre $(a, b)$ and radius $r$; $x = 5t$, $y = \frac5t$ is the curve $xy = 25$.`,
    R`The domain and range of the Cartesian form come from the allowed values of $t$.`,
    R`Intersections: substitute the parametric equations into the other curve's equation.`,
    R`Modelling: $t$ is often time, so $(x, y)$ is a position; constant velocity from $(x_0, y_0)$ gives $x = x_0 + pt$, $y = y_0 + qt$.`
  ], R`Restrict the Cartesian equation to the values the parameter actually allows.`);
  t('ma', 'p2', 'ma-diff2', 'Differentiation', 'Pure Year 2 · Ch 9', "y'", 'Derivatives of trigonometric, exponential and logarithmic functions, the chain, product and quotient rules, parametric and implicit differentiation, concavity, and rates of change.', [
    R`$\dfrac{d}{dx}\sin x = \cos x$, $\;\dfrac{d}{dx}\cos x = -\sin x$, $\;\dfrac{d}{dx}e^x = e^x$, $\;\dfrac{d}{dx}\ln x = \dfrac1x$, with $x$ in radians.`,
    R`From first principles: $\dfrac{\sin(x + h) - \sin x}{h} = \sin x\,\dfrac{\cos h - 1}{h} + \cos x\,\dfrac{\sin h}{h} \to \cos x$, since $\dfrac{\cos h - 1}{h} \to 0$ and $\dfrac{\sin h}{h} \to 1$.`,
    R`$\dfrac{d}{dx}\left(a^{kx}\right) = ka^{kx}\ln a$, $\;\dfrac{d}{dx}\sin kx = k\cos kx$, $\;\dfrac{d}{dx}\tan kx = k\sec^2 kx$.`,
    R`Chain $\dfrac{dy}{dx} = \dfrac{dy}{du}\dfrac{du}{dx}$; product $(uv)' = u'v + uv'$; quotient $\left(\dfrac uv\right)' = \dfrac{u'v - uv'}{v^2}$.`,
    R`$\dfrac{dy}{dx} = \dfrac{1}{\;\frac{dx}{dy}\;}$: use it when $x$ is given in terms of $y$, such as $x = \sin y$ or $x = 3\tan 2y$.`,
    R`$\dfrac{d}{dx}\sec x = \sec x\tan x$, $\;\dfrac{d}{dx}\operatorname{cosec} x = -\operatorname{cosec} x\cot x$, $\;\dfrac{d}{dx}\cot x = -\operatorname{cosec}^2 x$.`,
    R`Parametric: $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$. Implicit: $\dfrac{d}{dx}\left(y^2\right) = 2y\dfrac{dy}{dx}$.`,
    R`Convex where $f''(x) > 0$, concave where $f''(x) < 0$; a point of inflection is where the concavity changes.`,
    R`Connected rates of change: $\dfrac{dV}{dt} = \dfrac{dV}{dr} \times \dfrac{dr}{dt}$.`,
    R`Constructing differential equations: "the rate of decrease of $r$ is inversely proportional to $r^2$" gives $\dfrac{dr}{dt} = -\dfrac{k}{r^2}$, with $k > 0$.`
  ], R`In the quotient rule the order of subtraction matters: $u'v - uv'$.`);
  t('ma', 'p2', 'ma-numeric', 'Numerical methods', 'Pure Year 2 · Ch 10', '≈', 'Locating roots by a change of sign, iteration, the Newton–Raphson method, and applications to modelling.', [
    R`If $f$ is continuous and $f(a)$, $f(b)$ have opposite signs, there is a root between $a$ and $b$.`,
    R`A sign-change search can miss roots: if the interval is too large, $f$ may cross the axis twice, so $f(a)$ and $f(b)$ have the same sign.`,
    R`Iteration $x_{n+1} = g(x_n)$ from a rearrangement of $f(x) = 0$; staircase and cobweb diagrams show convergence.`,
    R`A staircase approaches the root from one side and a cobweb spirals in from alternate sides; some rearrangements diverge, so try another.`,
    R`Newton–Raphson: $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.`,
    R`Geometrically, Newton–Raphson follows the tangent at $x_n$ to where it meets the $x$-axis; near a stationary point the tangent is almost flat and $x_{n+1}$ lands far away.`,
    R`Methods can fail: a discontinuity can fake a sign change, and Newton–Raphson fails where $f'(x) = 0$.`,
    R`Numerical methods solve equations that have no exact method. To show a root is $1.32$ to 2 d.p., show $f(1.315)$ and $f(1.325)$ have opposite signs.`
  ], R`A sign change proves a root only for a continuous function: $\frac1x$ changes sign at 0 with no root.`);
  t('ma', 'p2', 'ma-int2', 'Integration', 'Pure Year 2 · Ch 11', '∫', 'Standard integrals, the reverse chain rule, trigonometric identities, substitution, integration by parts, partial fractions, areas, the trapezium rule and differential equations.', [
    R`$\displaystyle\int e^{kx}\,dx = \frac1ke^{kx} + c$, $\;\int\frac1x\,dx = \ln|x| + c$, $\;\int\cos kx\,dx = \frac1k\sin kx + c$.`,
    R`$\displaystyle\int f'(ax + b)\,dx = \frac1af(ax + b) + c$; $\;\int\sin kx\,dx = -\frac1k\cos kx + c$, $\;\int\sec^2 kx\,dx = \frac1k\tan kx + c$, $\;\int\tan x\,dx = \ln|\sec x| + c$.`,
    R`Use identities first: $\sin^2 x = \frac12(1 - \cos 2x)$, $\;\cos^2 x = \frac12(1 + \cos 2x)$, $\;\tan^2 x = \sec^2 x - 1$.`,
    R`$\displaystyle\int\frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c$.`,
    R`Substitution reverses the chain rule: choose $u$, replace $dx$ using $\frac{du}{dx}$, and change the limits to values of $u$.`,
    R`By parts: $\displaystyle\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx$. It reverses the product rule; it may be needed twice, and $\int\ln x\,dx = x\ln x - x + c$.`,
    R`Partial fractions: split first, then each linear part integrates to a logarithm: $\displaystyle\int\frac{2}{x - 1}\,dx = 2\ln|x - 1| + c$.`,
    R`Areas: $\displaystyle\int_a^b y\,dx$ for curves; for a parametric curve, $\displaystyle\int y\frac{dx}{dt}\,dt$ with the limits as values of $t$.`,
    R`Integration as the limit of a sum: $\displaystyle\int_a^b f(x)\,dx = \lim_{\delta x \to 0}\sum_{x = a}^{b} f(x)\,\delta x$.`,
    R`Trapezium rule: $\displaystyle\int_a^b y\,dx \approx \frac h2\left[y_0 + 2(y_1 + \cdots + y_{n-1}) + y_n\right]$.`,
    R`The trapezium rule over-estimates where the curve is convex (bends upwards) and under-estimates where it is concave; more strips give a better estimate.`,
    R`Separable differential equations: $\displaystyle\int\frac{1}{g(y)}\,dy = \int f(x)\,dx$.`,
    R`Interpret the solution in context: find the constants from the given values, use it to predict, and say whether it stays valid for large values of $t$.`
  ], R`With a substitution, change the limits (or change back to $x$) before evaluating.`);
  t('ma', 'p2', 'ma-vectors3d', 'Vectors', 'Pure Year 2 · Ch 12', 'xyz', 'Three-dimensional coordinates and vectors, magnitude and direction, solving geometric problems, and applications to mechanics.', [
    R`In three dimensions, $\mathbf i$, $\mathbf j$ and $\mathbf k$ are unit vectors along the $x$-, $y$- and $z$-axes: $\begin{pmatrix} a \\ b \\ c \end{pmatrix} = a\mathbf i + b\mathbf j + c\mathbf k$. Add, subtract and multiply by scalars component by component; parallel vectors are multiples.`,
    R`The distance between $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$ is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.`,
    R`$|a\mathbf i + b\mathbf j + c\mathbf k| = \sqrt{a^2 + b^2 + c^2}$.`,
    R`The angle $\theta_x$ with the $x$-axis has $\cos\theta_x = \dfrac{a}{|\mathbf v|}$.`,
    R`In geometric problems, compare the coefficients of non-parallel vectors.`,
    R`In mechanics, forces and accelerations are vectors: the resultant force is the sum of the forces, and $\mathbf F = m\mathbf a$.`
  ], R`In three dimensions you need three non-coplanar vectors to describe every point.`);

  t('ma', 's2', 'ma-corr', 'Regression, correlation and hypothesis testing', 'Statistics Year 2 · Ch 1', 'ρ', 'Exponential models in regression, measuring correlation with the product moment correlation coefficient, and testing for zero correlation.', [
    R`If $y = ab^x$, then $\log y = \log a + x\log b$: a linear regression of $\log y$ on $x$.`,
    R`If $y = ax^n$, then $\log y = \log a + n\log x$: a straight line of $\log y$ against $\log x$, with gradient $n$.`,
    R`The product moment correlation coefficient $r$ lies between $-1$ and $1$ and measures linear correlation.`,
    R`$r = 1$ or $r = -1$ means the points lie exactly on a straight line; find $r$ with your calculator.`,
    R`Test $H_0: \rho = 0$ against $H_1: \rho > 0$, $\rho < 0$ or $\rho \ne 0$ with the critical value for the sample size.`,
    R`With a p-value instead of a critical value: reject $H_0$ if the p-value is less than the significance level.`,
    R`Conclude in context: "there is evidence of positive correlation between …".`
  ], R`$r$ measures linear association only; a strong curved relationship can have $r$ near 0.`);
  t('ma', 's2', 'ma-condprob', 'Conditional probability', 'Statistics Year 2 · Ch 2', 'P(A|B)', 'Set notation, conditional probability, Venn diagrams, the conditional probability formula, and tree diagrams.', [
    R`Set notation: $A \cap B$ is "$A$ and $B$", $A \cup B$ is "$A$ or $B$ or both", and $A'$ is "not $A$".`,
    R`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.`,
    R`For independent events, $P(A \mid B) = P(A)$.`,
    R`$P(A \cap B) = P(A \mid B)P(B)$: the multiplication along a tree's branches.`,
    R`Read regions such as $P(A' \cap B)$ and $P(A \cup B')$ from a Venn diagram.`,
    R`Two-way tables: for $P(A \mid B)$, use only $B$'s row or column, and divide the number in $A$ by $B$'s total.`
  ], R`$P(A \mid B)$ and $P(B \mid A)$ have different denominators.`);
  t('ma', 's2', 'ma-normal', 'The normal distribution', 'Statistics Year 2 · Ch 3', 'N(μ,σ²)', 'The normal distribution, the standard normal $Z$, finding $\\mu$ and $\\sigma$, the normal approximation to the binomial, and hypothesis tests for the mean.', [
    R`$X \sim N(\mu, \sigma^2)$ is symmetric about $\mu$: about 68% lies within $\sigma$, 95% within $2\sigma$, 99.7% within $3\sigma$.`,
    R`For a continuous variable, probability is area under the curve, so $P(X = a) = 0$. The normal curve has points of inflection at $\mu \pm \sigma$.`,
    R`Standardise: $Z = \dfrac{X - \mu}{\sigma}$, with $Z \sim N(0, 1)$.`,
    R`To find $\mu$ or $\sigma$, use the inverse normal for each condition and solve.`,
    R`$B(n, p) \approx N(np, np(1 - p))$ for large $n$ with $p$ near $\frac12$, with a continuity correction.`,
    R`Choose the model in context: binomial for the number of successes in a fixed number of independent trials, normal for a continuous, symmetric variable; say why a model may not fit.`,
    R`The sample mean $\bar X \sim N\left(\mu, \dfrac{\sigma^2}{n}\right)$: the basis of tests for a population mean.`,
    R`To test a mean: under $H_0$, $Z = \dfrac{\bar X - \mu}{\sigma/\sqrt n} \sim N(0, 1)$; find the probability of the observed $\bar x$ or more extreme, or compare $z$ with the critical value.`
  ], R`$N(\mu, \sigma^2)$ takes the variance: if $\sigma = 3$, write $N(\mu, 9)$.`);

  t('ma', 'm2', 'ma-moments', 'Moments', 'Mechanics Year 2 · Ch 4', 'M', 'Moments, resultant moments, equilibrium, centres of mass, and tilting.', [
    R`The moment of a force about a point is the force times the perpendicular distance from the point to its line of action.`,
    R`Moments have a sense, clockwise or anticlockwise. The resultant moment is the total in one sense minus the total in the other, in N m.`,
    R`In equilibrium the resultant force is zero and the resultant moment about every point is zero.`,
    R`A uniform rod's weight acts at its midpoint.`,
    R`A non-uniform rod's weight acts at its centre of mass, which need not be the midpoint; take moments to find where it is.`,
    R`On the point of tilting, the reaction at the other support is zero.`
  ], R`Take moments about a point where an unknown force acts, to remove it from the equation.`);
  t('ma', 'm2', 'ma-friction', 'Forces and friction', 'Mechanics Year 2 · Ch 5', 'μ', 'Resolving forces, inclined planes, and friction: $F \\le \\mu R$, limiting friction, and motion on rough planes.', [
    R`Resolve a force $F$ at angle $\theta$ to the horizontal into $F\cos\theta$ horizontally and $F\sin\theta$ vertically.`,
    R`The resultant of several forces: add the components $X$ and $Y$; its magnitude is $\sqrt{X^2 + Y^2}$ and its direction $\tan^{-1}\frac YX$.`,
    R`On a plane inclined at $\alpha$, the weight has components $mg\sin\alpha$ down the slope and $mg\cos\alpha$ into it.`,
    R`Friction $F \le \mu R$, with $F = \mu R$ when moving or on the point of moving (limiting).`,
    R`The coefficient of friction $\mu \ge 0$ depends on the two surfaces in contact; a smooth surface has $\mu = 0$.`,
    R`Friction opposes the motion, or the tendency to move.`,
    R`Resolve parallel and perpendicular to the plane, and find $R$ first.`
  ], R`$R$ is not always $mg$: on a slope, or with a force pulling at an angle, find it by resolving.`);
  t('ma', 'm2', 'ma-projectiles', 'Projectiles', 'Mechanics Year 2 · Ch 6', '⌒', 'Horizontal projection, horizontal and vertical components, projection at any angle, and the projectile formulae.', [
    R`Horizontal projection: the vertical velocity starts at zero, so the time to fall $h$ comes from $h = \frac12gt^2$, and the horizontal distance is $ut$.`,
    R`Horizontally the velocity is constant, $u\cos\alpha$; vertically the acceleration is $g$ downwards, starting from $u\sin\alpha$.`,
    R`On level ground: time of flight $\dfrac{2u\sin\alpha}{g}$, greatest height $\dfrac{u^2\sin^2\alpha}{2g}$, range $\dfrac{u^2\sin 2\alpha}{g}$.`,
    R`Derive the results: time of flight from vertical displacement $0$, greatest height from vertical velocity $0$, range as horizontal velocity times time of flight; the range is greatest when $\alpha = 45^\circ$.`,
    R`The path is a parabola: $y = x\tan\alpha - \dfrac{gx^2}{2u^2\cos^2\alpha}$.`,
    R`At the top the vertical velocity is zero, so the speed there is $u\cos\alpha$.`
  ], R`Time links the two directions; find it from the vertical motion first.`);
  t('ma', 'm2', 'ma-appforces', 'Applications of forces', 'Mechanics Year 2 · Ch 7', '⊥', 'Static particles, modelling with statics, friction and static particles, static rigid bodies, dynamics on inclined planes, and connected particles.', [
    R`In equilibrium, resolve in two perpendicular directions: each resultant is zero.`,
    R`A rigid body under non-parallel forces: resolve in two directions and take moments about one point, which gives up to three equations.`,
    R`A ladder against a smooth wall: resolve horizontally and vertically, and take moments about the foot.`,
    R`Limiting equilibrium: $F = \mu R$ and the body is about to move; decide which way friction acts.`,
    R`A force pulling at an angle to a rough slope changes the normal reaction, and so the friction: resolve perpendicular to the slope first.`,
    R`Connected particles on rough planes: $F = ma$ for each particle, with friction opposing the motion.`
  ], R`Friction at the foot of a ladder acts towards the wall, against the tendency to slip.`);
  t('ma', 'm2', 'ma-furtherkin', 'Further kinematics', 'Mechanics Year 2 · Ch 8', 'ṙ', 'Vectors in kinematics, vector methods with projectiles, variable acceleration in one and two dimensions, and differentiating and integrating vectors.', [
    R`Constant acceleration in vector form: $\mathbf v = \mathbf u + \mathbf at$ and $\mathbf r = \mathbf r_0 + \mathbf ut + \frac12\mathbf at^2$.`,
    R`Projectiles in vector form: $\mathbf a = -g\mathbf j$, so $\mathbf r = (u\cos\alpha\,\mathbf i + u\sin\alpha\,\mathbf j)t - \frac12gt^2\mathbf j$ from the point of projection.`,
    R`$\mathbf v = \dfrac{d\mathbf r}{dt}$ and $\mathbf a = \dfrac{d\mathbf v}{dt}$: differentiate each component.`,
    R`Integrate component by component, with a constant vector from the initial conditions.`,
    R`Speed is $|\mathbf v|$, and the direction of motion is the direction of $\mathbf v$.`,
    R`Two particles collide if their position vectors are equal at the same time; a particle is due north of a point when their $\mathbf i$-components are equal.`
  ], R`The constant of integration is a vector, not a number.`);

  /* ===================== Further · Pearson Edexcel 9FM0 ===================== */
  t('fm', 'cp1', 'fm-complex1', 'Complex numbers', 'Core Pure 1 · Ch 1', 'i', 'Imaginary and complex numbers, multiplying and dividing, complex conjugates, roots of quadratic equations, and solving cubic and quartic equations.', [
    R`$i^2 = -1$; $z = a + bi$ has real part $a$ and imaginary part $b$.`,
    R`Add and subtract by collecting real and imaginary parts; multiply by expanding and replacing $i^2$ by $-1$: $(2 + 3i)(1 - i) = 5 + i$.`,
    R`Divide by multiplying top and bottom by the conjugate: $\dfrac{3 + i}{1 - 2i} = \dfrac{(3 + i)(1 + 2i)}{5} = \dfrac{1 + 7i}{5}$.`,
    R`$zz^* = a^2 + b^2$, a real number.`,
    R`A quadratic with real coefficients and $b^2 - 4ac < 0$ has two complex roots: $z^2 - 4z + 13 = 0$ gives $z = 2 \pm 3i$.`,
    R`Non-real roots of a polynomial with real coefficients come in conjugate pairs.`,
    R`From a root $2 + i$: $(x - 2 - i)(x - 2 + i) = x^2 - 4x + 5$ is a factor.`,
    R`To solve a cubic or quartic, use the given root or factor, divide it out, and solve the quadratic left: $2z^3 + 5z^2 + 7z + 10 = (z + 2)(2z^2 + z + 5)$, so $z = -2$ or $z = \dfrac{-1 \pm i\sqrt{39}}{4}$.`
  ], R`$\sqrt{-4} = 2i$; the rule $\sqrt a\sqrt b = \sqrt{ab}$ fails when $a$ and $b$ are both negative.`);
  t('fm', 'cp1', 'fm-argand', 'Argand diagrams', 'Core Pure 1 · Ch 2', 'arg', 'Argand diagrams, modulus and argument, modulus–argument form, and loci and regions in the Argand diagram.', [
    R`$|z| = \sqrt{a^2 + b^2}$; $\arg z$ is the angle from the positive real axis, with $-\pi < \arg z \le \pi$.`,
    R`On an Argand diagram, $z_1 + z_2$ is found like adding vectors (the diagonal of a parallelogram), and $|z_1 - z_2|$ is the distance between the points $z_1$ and $z_2$.`,
    R`$z = r(\cos\theta + i\sin\theta)$; multiplying multiplies the moduli and adds the arguments.`,
    R`Dividing: $\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$ and $\arg\dfrac{z_1}{z_2} = \arg z_1 - \arg z_2$; add or subtract $2\pi$ to bring the argument back into $(-\pi, \pi]$.`,
    R`$|z - z_1| = r$ is a circle centred at $z_1$; $|z - z_1| = |z - z_2|$ is the perpendicular bisector of $z_1z_2$.`,
    R`$\arg(z - z_1) = \theta$ is a half-line from $z_1$, not including $z_1$.`,
    R`Regions: $|z - a| \le r$ is the disc inside the circle, $|z - a| \le |z - b|$ is the half-plane on $a$'s side of the bisector, and $\alpha < \arg(z - a) < \beta$ is the wedge between two half-lines from $a$.`
  ], R`Find the argument from a sketch: $-1 - i$ has argument $-\frac{3\pi}{4}$, not $\frac\pi4$.`);
  t('fm', 'cp1', 'fm-series', 'Series', 'Core Pure 1 · Ch 3', 'Σ', 'Sums of natural numbers, of squares and of cubes, and using them to sum other series.', [
    R`$\displaystyle\sum_{r=1}^n r = \tfrac12n(n + 1)$, $\;\sum_{r=1}^n r^2 = \tfrac16n(n + 1)(2n + 1)$, $\;\sum_{r=1}^n r^3 = \tfrac14n^2(n + 1)^2$.`,
    R`Split sums: $\sum(ar^2 + br) = a\sum r^2 + b\sum r$, and $\sum_{r=1}^n 1 = n$.`,
    R`$\displaystyle\sum_{r=k}^n f(r) = \sum_{r=1}^n f(r) - \sum_{r=1}^{k-1} f(r)$.`,
    R`Factorise the final expression fully.`
  ], R`$\sum_{r=1}^n 5 = 5n$, not 5.`);
  t('fm', 'cp1', 'fm-roots', 'Roots of polynomials', 'Core Pure 1 · Ch 4', 'αβγ', 'Roots of quadratic, cubic and quartic equations, expressions involving the roots, and equations with transformed roots.', [
    R`$ax^2 + bx + c = 0$: $\;\alpha + \beta = -\dfrac ba$, $\;\alpha\beta = \dfrac ca$.`,
    R`$ax^3 + bx^2 + cx + d = 0$: $\;\sum\alpha = -\frac ba$, $\;\sum\alpha\beta = \frac ca$, $\;\alpha\beta\gamma = -\frac da$.`,
    R`$ax^4 + bx^3 + cx^2 + dx + e = 0$: $\;\sum\alpha = -\frac ba$, $\;\sum\alpha\beta = \frac ca$, $\;\sum\alpha\beta\gamma = -\frac da$, $\;\alpha\beta\gamma\delta = \frac ea$.`,
    R`$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$.`,
    R`For a cubic: $\sum\alpha^2 = \left(\sum\alpha\right)^2 - 2\sum\alpha\beta$, $\;\sum\dfrac1\alpha = \dfrac{\sum\alpha\beta}{\alpha\beta\gamma}$, and $(k + \alpha)(k + \beta)(k + \gamma) = k^3 + k^2\sum\alpha + k\sum\alpha\beta + \alpha\beta\gamma$.`,
    R`$\sum\alpha^3 = \left(\sum\alpha\right)^3 - 3\sum\alpha\sum\alpha\beta + 3\alpha\beta\gamma$; or write the equation for each root and add.`,
    R`For roots $2\alpha$, $2\beta$, …: substitute $x = \frac w2$ into the original equation.`,
    R`Any linear change works the same way: for roots $\alpha + 3$, $\beta + 3$, …, let $w = x + 3$, substitute $x = w - 3$, and expand.`
  ], R`The signs alternate: for a quartic, $\alpha\beta\gamma\delta = +\frac ea$.`);
  t('fm', 'cp1', 'fm-volumes', 'Volumes of revolution', 'Core Pure 1 · Ch 5', 'πy²', 'Volumes of revolution about the $x$-axis and the $y$-axis, and modelling with volumes of revolution.', [
    R`About the $x$-axis: $V = \pi\displaystyle\int_a^b y^2\,dx$.`,
    R`About the $y$-axis: $V = \pi\displaystyle\int_c^d x^2\,dy$.`,
    R`Compound solids: add or subtract volumes (a cone is a rotated line).`,
    R`Model objects such as vases and bowls by rotating a curve.`
  ], R`Square $y$ before integrating: $\pi\int y^2\,dx$, not $\pi\left(\int y\,dx\right)^2$.`);
  t('fm', 'cp1', 'fm-matrices', 'Matrices', 'Core Pure 1 · Ch 6', '[ ]', 'Matrix addition and multiplication, determinants, inverting $2 \\times 2$ and $3 \\times 3$ matrices, and solving systems of equations.', [
    R`Matrices of the same size add and subtract entry by entry, and $kA$ multiplies every entry by $k$. The product $AB$ exists only when $A$ has as many columns as $B$ has rows: the matrices are conformable.`,
    R`Multiply rows by columns; in general $AB \ne BA$.`,
    R`The zero matrix $O$ has every entry 0. The identity matrix $I$ has 1s on the leading diagonal and 0s elsewhere, and $AI = IA = A$.`,
    R`$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$, and the inverse is $\dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.`,
    R`$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}$: expand along the top row with signs $+\,-\,+$.`,
    R`A singular matrix has determinant 0 and no inverse.`,
    R`$3 \times 3$ inverse: find the minors, change signs in the pattern $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$ to get the cofactors, transpose to get the adjugate, then $A^{-1} = \dfrac{1}{\det A}\operatorname{adj}A$.`,
    R`$(AB)^{-1} = B^{-1}A^{-1}$.`,
    R`Write three linear equations as $A\mathbf x = \mathbf b$. If $\det A \ne 0$, the unique solution is $\mathbf x = A^{-1}\mathbf b$.`,
    R`Three linear equations in three unknowns have a unique solution, none, or infinitely many: three planes meeting at a point, not at all, or in a line.`,
    R`If $\det A = 0$, eliminate a variable to test consistency: consistent equations give a sheaf (three planes through one line); inconsistent ones give a triangular prism, or parallel planes that never meet.`
  ], R`$(AB)^{-1}$ reverses the order: $B^{-1}A^{-1}$.`);
  t('fm', 'cp1', 'fm-lintrans', 'Linear transformations', 'Core Pure 1 · Ch 7', 'M', 'Linear transformations in two and three dimensions: reflections, rotations, enlargements and stretches, successive transformations, and invariant points and lines.', [
    R`The columns of the matrix are the images of $\mathbf i$ and $\mathbf j$ (and $\mathbf k$).`,
    R`Reflections: in the $x$-axis $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, in the $y$-axis $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$, in $y = x$ $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, in $y = -x$ $\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$.`,
    R`Anticlockwise rotation by $\theta$: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.`,
    R`Enlargement, centre $O$, scale factor $k$: $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$. Stretch parallel to the $x$-axis, factor $a$: $\begin{pmatrix} a & 0 \\ 0 & 1 \end{pmatrix}$; parallel to the $y$-axis, factor $b$: $\begin{pmatrix} 1 & 0 \\ 0 & b \end{pmatrix}$.`,
    R`$\det M$ is the area scale factor; a negative determinant reverses orientation.`,
    R`$MN$ means apply $N$ first, then $M$.`,
    R`In 3-D: a reflection in $x = 0$, $y = 0$ or $z = 0$ changes the sign of one coordinate; a rotation about a coordinate axis keeps that coordinate, e.g. about the $z$-axis $\begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}$. A $3 \times 3$ determinant is the volume scale factor.`,
    R`Invariant points satisfy $M\mathbf x = \mathbf x$; an invariant line maps onto itself.`,
    R`Invariant lines $y = mx + c$: map the point $(x, mx + c)$, require the image to satisfy $y' = mx' + c$ for every $x$, and compare coefficients to find $m$ and $c$.`
  ], R`In $MN$, the transformation $N$ happens first.`);
  t('fm', 'cp1', 'fm-proof', 'Proof by induction', 'Core Pure 1 · Ch 8', 'n+1', 'Proof by mathematical induction for sums of series, divisibility, and powers of matrices.', [
    R`Basis: show the statement is true for $n = 1$.`,
    R`Assumption: assume it is true for $n = k$.`,
    R`Inductive step: show that it is then true for $n = k + 1$.`,
    R`Conclusion: it is true for $n = 1$, and true for $k$ implies true for $k + 1$, so it is true for all $n \in \mathbb Z^+$.`,
    R`Divisibility: show $f(k + 1) - m f(k)$ is a multiple of the divisor.`
  ], R`The conclusion is part of the proof and earns marks; write it in full.`);
  t('fm', 'cp1', 'fm-vectors', 'Vectors', 'Core Pure 1 · Ch 9', 'r=a+λb', 'Equations of lines and planes, the scalar product, angles between lines and planes, intersections, and perpendicular distances.', [
    R`Line: $\mathbf r = \mathbf a + \lambda\mathbf b$. Plane: $\mathbf r \cdot \mathbf n = \mathbf a \cdot \mathbf n$.`,
    R`A line through $(a_1, a_2, a_3)$ with direction $\begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix}$ has Cartesian form $\dfrac{x - a_1}{b_1} = \dfrac{y - a_2}{b_2} = \dfrac{z - a_3}{b_3}$.`,
    R`A plane can also be written $\mathbf r = \mathbf a + \lambda\mathbf b + \mu\mathbf c$, or in Cartesian form $ax + by + cz = d$, where $\begin{pmatrix} a \\ b \\ c \end{pmatrix}$ is a normal.`,
    R`$\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta$; perpendicular vectors have $\mathbf a \cdot \mathbf b = 0$.`,
    R`The angle between two lines is the angle between their directions; between two planes, the angle between their normals. For the acute angle, $\cos\theta = \dfrac{|\mathbf n_1 \cdot \mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}$.`,
    R`The angle between a line and a plane: $\sin\theta = \dfrac{|\mathbf b \cdot \mathbf n|}{|\mathbf b||\mathbf n|}$.`,
    R`Skew lines are neither parallel nor meeting.`,
    R`To see whether two lines meet, set their position vectors equal and solve two components for $\lambda$ and $\mu$; if the third component does not agree, they do not meet.`,
    R`Where a line meets a plane: substitute $\mathbf r = \mathbf a + \lambda\mathbf b$ into the plane's equation, solve for $\lambda$, and put it back into the line.`,
    R`Perpendicular distances: from a point to a plane, from a point to a line, and between two lines.`,
    R`From $(\alpha, \beta, \gamma)$ to the plane $n_1x + n_2y + n_3z + d = 0$, the distance is $\dfrac{|n_1\alpha + n_2\beta + n_3\gamma + d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}$.`,
    R`Point to line: the nearest point $F$ on the line makes $\overrightarrow{PF} \cdot \mathbf b = 0$. Between two lines: choose $\lambda$ and $\mu$ so that the vector joining their general points is perpendicular to both directions.`
  ], R`The angle between a line and a plane uses $\sin$ with the normal (it is $90^\circ$ minus the angle to the normal).`);

  t('fm', 'cp2', 'fm-complex2', 'Complex numbers', 'Core Pure 2 · Ch 1', 'e^iθ', "Exponential form, multiplying and dividing, de Moivre's theorem, trigonometric identities, sums of series, and $n$th roots.", [
    R`$e^{i\theta} = \cos\theta + i\sin\theta$, so $z = re^{i\theta}$.`,
    R`From Euler's formula, $\cos\theta = \frac12\left(e^{i\theta} + e^{-i\theta}\right)$ and $\sin\theta = \frac{1}{2i}\left(e^{i\theta} - e^{-i\theta}\right)$; and $r_1e^{i\theta_1} \times r_2e^{i\theta_2} = r_1r_2e^{i(\theta_1 + \theta_2)}$.`,
    R`de Moivre: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.`,
    R`Multiple angles: expand $(\cos\theta + i\sin\theta)^n$ by the binomial theorem; the real part gives $\cos n\theta$, the imaginary part $\sin n\theta$, and dividing gives $\tan n\theta$ in terms of $\tan\theta$.`,
    R`With $|z| = 1$: $\;z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$.`,
    R`Powers to multiple angles: expand $\left(z + \frac1z\right)^n = (2\cos\theta)^n$ and pair the terms, e.g. $32\cos^5\theta = 2\cos 5\theta + 10\cos 3\theta + 20\cos\theta$.`,
    R`Sums of series: $C + iS$ turns a sum of $\cos k\theta$ and $\sin k\theta$ terms into a geometric series in $e^{i\theta}$; sum it with $\dfrac{a(1 - r^n)}{1 - r}$, then take real and imaginary parts.`,
    R`The $n$th roots of unity $e^{2k\pi i/n}$ are the vertices of a regular $n$-gon, and they sum to 0.`,
    R`For $z^n = w$, find one root, then add $\frac{2\pi}{n}$ to its argument each time.`,
    R`If one vertex of a regular $n$-gon centred at $O$ is $z_1$, the others are $z_1\omega^k$ with $\omega = e^{2\pi i/n}$: multiplying by $\omega$ rotates through $\frac{2\pi}{n}$ about $O$.`
  ], R`There are $n$ distinct $n$th roots; do not stop at the first.`);
  t('fm', 'cp2', 'fm-maclaurin', 'Series', 'Core Pure 2 · Ch 2', 'f⁽ⁿ⁾(0)', 'The method of differences, higher derivatives, Maclaurin series, and series expansions of compound functions.', [
    R`Method of differences: write the term as $f(r) - f(r + 1)$; nearly everything cancels in the sum.`,
    R`Use partial fractions first, e.g. $\dfrac{2}{r(r + 2)} = \dfrac1r - \dfrac{1}{r + 2}$; terms then cancel two apart, so two survive at the start and two at the end.`,
    R`Maclaurin: $f(x) = f(0) + f'(0)x + \dfrac{f''(0)}{2!}x^2 + \cdots + \dfrac{f^{(r)}(0)}{r!}x^r + \cdots$.`,
    R`The general term is $\dfrac{f^{(r)}(0)}{r!}x^r$: look for a pattern in the derivatives, e.g. for $e^{-x}$ it is $\dfrac{(-1)^rx^r}{r!}$.`,
    R`$e^x = 1 + x + \frac{x^2}{2!} + \cdots$, $\;\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$, $\;\sin x = x - \frac{x^3}{3!} + \cdots$, $\;\cos x = 1 - \frac{x^2}{2!} + \cdots$.`,
    R`$(1 + x)^n = 1 + nx + \dfrac{n(n - 1)}{2!}x^2 + \cdots$ is valid for $|x| < 1$; $e^x$, $\sin x$ and $\cos x$ are valid for all $x$, and $\ln(1 + x)$ for $-1 < x \le 1$.`,
    R`For compound functions, substitute into a known series or multiply series together.`
  ], R`$\ln(1 + x)$ is valid only for $-1 < x \le 1$.`);
  t('fm', 'cp2', 'fm-calc', 'Methods in calculus', 'Core Pure 2 · Ch 3', '∫₀^∞', 'Improper integrals, the mean value of a function, differentiating and integrating with inverse trigonometric functions, and partial fractions.', [
    R`Improper integral: replace the awkward limit by $t$, integrate, and let $t \to \infty$ (or towards the asymptote).`,
    R`The integrand may be undefined at an end instead: $\displaystyle\int_0^4 \frac{1}{\sqrt x}\,dx = \lim_{t \to 0^+}\left[2\sqrt x\right]_t^4 = 4$.`,
    R`The mean value of $f$ on $[a, b]$ is $\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$.`,
    R`$\dfrac{d}{dx}\arcsin x = \dfrac{1}{\sqrt{1 - x^2}}$ and $\dfrac{d}{dx}\arctan x = \dfrac{1}{1 + x^2}$.`,
    R`$\dfrac{d}{dx}\arccos x = -\dfrac{1}{\sqrt{1 - x^2}}$, and with the chain rule $\dfrac{d}{dx}\arctan(x^2) = \dfrac{2x}{1 + x^4}$.`,
    R`$\displaystyle\int\frac{1}{a^2 + x^2}\,dx = \frac1a\arctan\frac xa + c$ and $\displaystyle\int\frac{1}{\sqrt{a^2 - x^2}}\,dx = \arcsin\frac xa + c$.`,
    R`Other forms need a substitution: $x = a\sin\theta$ for $\sqrt{a^2 - x^2}$, and $x = a\tan\theta$ for $a^2 + x^2$; for $\dfrac{1}{a^2 + b^2x^2}$, take out $b^2$ first.`,
    R`Partial fractions with a quadratic factor can give arctan terms.`
  ], R`An improper integral may diverge; show the limit rather than substituting $\infty$.`);
  t('fm', 'cp2', 'fm-volumes2', 'Volumes of revolution', 'Core Pure 2 · Ch 4', 'π∫y²', 'Volumes of revolution with exponential, trigonometric and hyperbolic functions, parametric curves, and modelling.', [
    R`$V = \pi\displaystyle\int y^2\,dx$ with harder integrands: $\pi\int\sin^2x\,dx = \frac\pi2\int(1 - \cos 2x)\,dx$.`,
    R`Exponential and hyperbolic integrands work the same way: $\pi\displaystyle\int (e^x)^2\,dx = \frac\pi2e^{2x} + c$, and $\cosh^2x = \frac12(1 + \cosh 2x)$.`,
    R`Parametric, about the $x$-axis: $V = \pi\displaystyle\int y^2\frac{dx}{dt}\,dt$, with limits in $t$.`,
    R`Parametric, about the $y$-axis: $V = \pi\displaystyle\int x^2\frac{dy}{dt}\,dt$.`,
    R`For regions between curves, subtract the inner volume from the outer one.`
  ], R`In the parametric formula, change the limits to values of $t$.`);
  t('fm', 'cp2', 'fm-polar', 'Polar coordinates', 'Core Pure 2 · Ch 5', 'r(θ)', 'Polar coordinates and equations, sketching curves, the area enclosed by a polar curve, and tangents parallel and perpendicular to the initial line.', [
    R`$x = r\cos\theta$, $\;y = r\sin\theta$, $\;r^2 = x^2 + y^2$.`,
    R`Sketch $r = a(1 + \cos\theta)$, a cardioid, by tabulating $r$ at key values of $\theta$.`,
    R`Standard curves: $r = a$ (circle), $\theta = \alpha$ (half-line), $r = 2a\cos\theta$ (circle through $O$), $r = k\theta$ (spiral), $r = p\sec(\alpha - \theta)$ (straight line), $r = a\cos 2\theta$ (two petals, as $r \ge 0$) and $r^2 = a^2\cos 2\theta$ (figure of eight).`,
    R`Draw only where $r \ge 0$. For $r = a(p + q\cos\theta)$ with $p \ge q > 0$: $p = q$ gives a cardioid, $q < p < 2q$ a dimple, and $p \ge 2q$ an egg shape.`,
    R`Area $= \dfrac12\displaystyle\int_\alpha^\beta r^2\,d\theta$.`,
    R`For the area between two curves, find where they meet (set the two $r$ equal), then add or subtract the areas swept out by each; use symmetry where you can.`,
    R`Tangent parallel to the initial line where $\dfrac{d}{d\theta}(r\sin\theta) = 0$; perpendicular where $\dfrac{d}{d\theta}(r\cos\theta) = 0$.`
  ], R`Square $r$ before integrating, and take care where $r$ would be negative.`);
  t('fm', 'cp2', 'fm-hyper', 'Hyperbolic functions', 'Core Pure 2 · Ch 6', 'cosh', 'Definitions, inverse hyperbolic functions, identities, solving equations, and differentiating and integrating hyperbolic functions.', [
    R`$\sinh x = \dfrac{e^x - e^{-x}}{2}$, $\;\cosh x = \dfrac{e^x + e^{-x}}{2}$, $\;\tanh x = \dfrac{\sinh x}{\cosh x}$.`,
    R`All three are defined for every real $x$: $\sinh x$ takes every real value, $\cosh x \ge 1$ and $-1 < \tanh x < 1$. $\cosh$ is even; $\sinh$ and $\tanh$ are odd.`,
    R`$\cosh^2x - \sinh^2x \equiv 1$.`,
    R`$\operatorname{arsinh}x = \ln\left(x + \sqrt{x^2 + 1}\right)$ and $\operatorname{arcosh}x = \ln\left(x + \sqrt{x^2 - 1}\right)$ for $x \ge 1$.`,
    R`$\operatorname{artanh}x = \frac12\ln\left(\dfrac{1 + x}{1 - x}\right)$ for $-1 < x < 1$. To derive a log form, write $x = \sinh y$ (or $\cosh y$, $\tanh y$), form a quadratic in $e^y$ and keep the positive root.`,
    R`$\dfrac{d}{dx}\sinh x = \cosh x$ and $\dfrac{d}{dx}\cosh x = \sinh x$.`,
    R`$\dfrac{d}{dx}\tanh x = \operatorname{sech}^2x$, and by the chain rule $\dfrac{d}{dx}\tanh 3x = 3\operatorname{sech}^2 3x$. Reversing: $\int\cosh x\,dx = \sinh x + c$ and $\int\sinh x\,dx = \cosh x + c$.`,
    R`$\displaystyle\int\frac{1}{\sqrt{x^2 + a^2}}\,dx = \operatorname{arsinh}\frac xa + c$.`,
    R`$\displaystyle\int\frac{1}{\sqrt{x^2 - a^2}}\,dx = \operatorname{arcosh}\frac xa + c$ for $x > a$. For related integrals, substitute $x = a\sinh u$ or $x = a\cosh u$ and use $\cosh^2u - \sinh^2u = 1$.`
  ], R`$\cosh^2x - \sinh^2x = 1$ has a minus sign where the trigonometric identity has a plus.`);
  t('fm', 'cp2', 'fm-de', 'Methods in differential equations', 'Core Pure 2 · Ch 7', 'y″', 'First-order equations with an integrating factor, and second-order homogeneous and non-homogeneous equations with constant coefficients.', [
    R`$\dfrac{dy}{dx} + P(x)y = Q(x)$: multiply by $e^{\int P\,dx}$, and the left side becomes $\dfrac{d}{dx}\left(ye^{\int P\,dx}\right)$.`,
    R`The general solution has an arbitrary constant, so it is a family of solution curves; a boundary condition such as $y = 0$ when $x = 0$ picks out the particular solution, one curve of the family.`,
    R`For $ay'' + by' + cy = 0$, solve the auxiliary equation $am^2 + bm + c = 0$.`,
    R`Distinct real roots: $Ae^{m_1x} + Be^{m_2x}$. Repeated: $(A + Bx)e^{mx}$. Complex $p \pm qi$: $e^{px}(A\cos qx + B\sin qx)$.`,
    R`Non-homogeneous: general solution $=$ complementary function $+$ particular integral.`,
    R`Trial particular integrals: for $ke^{px}$ try $\lambda e^{px}$; for $A + Bx$ try $a + bx$; for a quadratic try $a + bx + cx^2$; for $m\cos\omega x + n\sin\omega x$ try $\lambda\cos\omega x + \mu\sin\omega x$.`,
    R`Use the boundary conditions to find $A$ and $B$.`
  ], R`If the trial particular integral is already in the complementary function, multiply it by $x$.`);
  t('fm', 'cp2', 'fm-demodel', 'Modelling with differential equations', 'Core Pure 2 · Ch 8', 'ẍ', 'Modelling with first-order equations, simple harmonic motion, damped and forced oscillations, and coupled first-order systems.', [
    R`First-order models: form the equation from the description (rate in minus rate out, or a resistance in kinematics), solve it, then interpret the solution and criticise the model.`,
    R`Simple harmonic motion: $\ddot x = -\omega^2x$, so $x = A\cos\omega t + B\sin\omega t$ with period $\dfrac{2\pi}{\omega}$.`,
    R`In simple harmonic motion the particle oscillates about $x = 0$ with amplitude $\sqrt{A^2 + B^2}$; it moves fastest through the centre, is momentarily at rest at the ends, and the period does not depend on the amplitude.`,
    R`Damping, $\ddot x + k\dot x + \omega^2x = 0$: heavy if $k^2 > 4\omega^2$, critical if equal, light (decaying oscillations) if less.`,
    R`Forced oscillations: the particular integral gives the long-term motion.`,
    R`Coupled systems $\dot x = ax + by$, $\dot y = cx + dy$: differentiate one equation and substitute to get a second-order equation.`,
    R`With forcing terms, $\dot x = ax + by + f(t)$ and $\dot y = cx + dy + g(t)$ (for example predator–prey models): solve for $x$, then find $y$ from the first equation, and use the starting values for the constants.`
  ], R`Decide the type of damping from the discriminant of the auxiliary equation.`);

  t('fm', 'fp1', 'fp1-vectors', 'Vectors', 'Further Pure 1 · Ch 1', '×', 'The vector product and its geometric meaning, the scalar triple product, and lines in the form $(\\mathbf r - \\mathbf a) \\times \\mathbf b = \\mathbf 0$.', [
    R`$\mathbf a \times \mathbf b = |\mathbf a||\mathbf b|\sin\theta\,\hat{\mathbf n}$ is perpendicular to both; $\mathbf b \times \mathbf a = -\mathbf a \times \mathbf b$.`,
    R`$\mathbf a \times \mathbf b = (a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1)$.`,
    R`Area of a triangle $= \frac12|\mathbf a \times \mathbf b|$; of a parallelogram $= |\mathbf a \times \mathbf b|$.`,
    R`Volume of a parallelepiped $= |\mathbf a \cdot (\mathbf b \times \mathbf c)|$; of a tetrahedron $= \frac16|\mathbf a \cdot (\mathbf b \times \mathbf c)|$.`,
    R`A line through $A$ in direction $\mathbf b$ can be written $(\mathbf r - \mathbf a) \times \mathbf b = \mathbf 0$: every $\mathbf r - \mathbf a$ on it is parallel to $\mathbf b$.`,
    R`The direction ratios of a line are $l : m : n$, the components of its direction $\mathbf b$; its direction cosines are $\dfrac{l}{|\mathbf b|}$, $\dfrac{m}{|\mathbf b|}$, $\dfrac{n}{|\mathbf b|}$, the cosines of the angles it makes with the axes, and their squares add to 1.`,
    R`$\mathbf b \times \mathbf c$ is a normal to the plane $\mathbf r = \mathbf a + \lambda\mathbf b + \mu\mathbf c$. Skew lines $\mathbf r = \mathbf a + \lambda\mathbf b$ and $\mathbf r = \mathbf c + \mu\mathbf d$ are $\dfrac{|(\mathbf c - \mathbf a) \cdot (\mathbf b \times \mathbf d)|}{|\mathbf b \times \mathbf d|}$ apart.`
  ], R`The vector product is not commutative: swapping the order changes the sign.`);
  t('fm', 'fp1', 'fp1-conics1', 'Conic sections 1', 'Further Pure 1 · Ch 2', 'y²=4ax', 'Parametric equations, the parabola, the rectangular hyperbola, and tangents and normals to them.', [
    R`Parabola $y^2 = 4ax$: parameters $(at^2, 2at)$, focus $(a, 0)$, directrix $x = -a$.`,
    R`Every point on a parabola is equally far from the focus and the directrix.`,
    R`Rectangular hyperbola $xy = c^2$: parameters $\left(ct, \frac ct\right)$.`,
    R`Find tangents and normals by differentiating, implicitly or parametrically.`,
    R`$y = mx + c$ is a tangent when substituting it gives a quadratic with a repeated root (discriminant 0): for $y^2 = 4ax$ this gives $c = \dfrac am$, and for $xy = c^2$ the line $y = mx + k$ touches when $k^2 = -4mc^2$.`,
    R`At $(at^2, 2at)$ on $y^2 = 4ax$ the tangent is $ty = x + at^2$ and the normal is $y + tx = 2at + at^3$; at $\left(ct, \frac ct\right)$ on $xy = c^2$ the tangent is $x + t^2y = 2ct$.`
  ], R`The directrix of $y^2 = 4ax$ is $x = -a$, not $x = a$.`);
  t('fm', 'fp1', 'fp1-conics2', 'Conic sections 2', 'Further Pure 1 · Ch 3', 'e', 'Ellipses and hyperbolas, eccentricity, foci and directrices, and tangents and normals.', [
    R`Ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$: parameters $(a\cos\theta, b\sin\theta)$; $b^2 = a^2(1 - e^2)$ with $e < 1$.`,
    R`Hyperbola $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$: parameters $(a\cosh t, b\sinh t)$; $b^2 = a^2(e^2 - 1)$ with $e > 1$.`,
    R`The hyperbola can also be parametrised by $(a\sec\theta, b\tan\theta)$, which gives both branches; its asymptotes are $y = \pm\dfrac bax$.`,
    R`Foci at $(\pm ae, 0)$ and directrices $x = \pm\frac ae$.`,
    R`Focus–directrix property: the distance to the focus is $e$ times the distance to the directrix.`,
    R`Tangents and normals: differentiate implicitly or with the parameter. $y = mx + c$ touches $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ when $c^2 = a^2m^2 + b^2$, and $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ when $c^2 = a^2m^2 - b^2$.`,
    R`Loci: write the moving point (a midpoint, or where two lines meet) in terms of the parameter, then eliminate the parameter to get a Cartesian equation.`
  ], R`The formulae for $b^2$ differ by a sign between the ellipse and the hyperbola.`);
  t('fm', 'fp1', 'fp1-ineq', 'Inequalities', 'Further Pure 1 · Ch 4', '≷', 'Algebraic and graphical methods for inequalities, including rational functions and the modulus.', [
    R`Never multiply by an expression whose sign you do not know; multiply by its square instead.`,
    R`Or bring everything to one side over a common denominator and use a sign table.`,
    R`The critical values are where the numerator or the denominator is zero.`,
    R`For modulus inequalities, sketch both sides, find where they cross, and read off the region.`
  ], R`A value that makes the denominator zero is never part of the solution.`);
  t('fm', 'fp1', 'fp1-tform', 'The t-formulae', 'Further Pure 1 · Ch 5', 't', 'The $t$-formulae with $t = \\tan\\frac\\theta2$, proving identities and solving equations with them, and modelling.', [
    R`$\sin\theta = \dfrac{2t}{1 + t^2}$, $\;\cos\theta = \dfrac{1 - t^2}{1 + t^2}$, $\;\tan\theta = \dfrac{2t}{1 - t^2}$, where $t = \tan\frac\theta2$.`,
    R`Derivation: $\tan\theta = \dfrac{2t}{1 - t^2}$ by the double angle formula; a right-angled triangle with sides $2t$ and $1 - t^2$ has hypotenuse $1 + t^2$, which gives $\sin\theta$ and $\cos\theta$.`,
    R`Substituting turns $a\cos\theta + b\sin\theta = c$ into a quadratic in $t$.`,
    R`Check $\theta = \pi$ (and odd multiples) separately, where $t$ is undefined.`,
    R`To prove an identity, write every term in $t$ and simplify, e.g. $\dfrac{1 - \cos\theta}{\sin\theta} = t = \tan\dfrac\theta2$.`,
    R`The same substitution helps with some integrals.`
  ], R`Solutions at $\theta = \pi$ are lost by the substitution; test them directly.`);
  t('fm', 'fp1', 'fp1-taylor', 'Taylor series', 'Further Pure 1 · Ch 6', 'f(a+x)', 'Taylor series about $x = a$, finding limits with series, and series solutions of differential equations.', [
    R`$f(x) = f(a) + f'(a)(x - a) + \dfrac{f''(a)}{2!}(x - a)^2 + \cdots$.`,
    R`Use it to approximate near $x = a$ when a Maclaurin series about 0 is no use, such as $\ln x$ near $x = 1$.`,
    R`Limits: expand the top and the bottom, cancel, then let $x \to a$.`,
    R`Series solutions: differentiate the equation repeatedly to find $y''(a)$, $y'''(a)$, …`
  ], R`Expand in powers of $(x - a)$, not of $x$.`);
  t('fm', 'fp1', 'fp1-calc', 'Methods in calculus', 'Further Pure 1 · Ch 7', "L'H", "Leibniz's theorem, L'Hôpital's rule, and the Weierstrass substitution.", [
    R`Leibniz: $\dfrac{d^n}{dx^n}(uv) = \displaystyle\sum_{r=0}^n\binom nr u^{(n-r)}v^{(r)}$.`,
    R`L'Hôpital: if $\frac{f(a)}{g(a)} = \frac00$, then $\lim\dfrac{f(x)}{g(x)} = \lim\dfrac{f'(x)}{g'(x)}$, when that limit exists.`,
    R`Other indeterminate forms, such as $0 \times \infty$ or $1^\infty$: rearrange into a fraction, or take logarithms first; e.g. $\displaystyle\lim_{x \to \infty}\left(1 + \frac ax\right)^x = e^a$.`,
    R`Weierstrass substitution: $t = \tan\frac x2$ and $dx = \dfrac{2}{1 + t^2}\,dt$.`,
    R`With $t = \tan\frac x2$: $\sin x = \dfrac{2t}{1 + t^2}$ and $\cos x = \dfrac{1 - t^2}{1 + t^2}$. Change the limits too: $x = 0$ gives $t = 0$, and $x = \frac\pi2$ gives $t = 1$.`
  ], R`L'Hôpital needs an indeterminate form, $\frac00$ or $\frac\infty\infty$; check before applying it.`);
  t('fm', 'fp1', 'fp1-numeric', 'Numerical methods', 'Further Pure 1 · Ch 8', 'h', "Euler's method for first- and second-order differential equations, the midpoint method, and Simpson's rule.", [
    R`Euler: $y_{r+1} \approx y_r + h\left(\dfrac{dy}{dx}\right)_r$.`,
    R`Midpoint method: $y_{r+1} \approx y_{r-1} + 2h\left(\dfrac{dy}{dx}\right)_r$.`,
    R`Second order: $\left(\dfrac{d^2y}{dx^2}\right)_0 \approx \dfrac{y_1 - 2y_0 + y_{-1}}{h^2}$.`,
    R`To start a second-order equation from $y_0$ and $\left(\dfrac{dy}{dx}\right)_0$, use $\left(\dfrac{dy}{dx}\right)_0 \approx \dfrac{y_1 - y_{-1}}{2h}$ to remove $y_{-1}$, find $y_1$, then step on with the second-derivative formula.`,
    R`Simpson's rule: $\displaystyle\int_a^b y\,dx \approx \frac h3\left[y_0 + 4(y_1 + y_3 + \cdots) + 2(y_2 + y_4 + \cdots) + y_n\right]$, with $n$ even.`
  ], R`Simpson's rule needs an even number of strips.`);
  t('fm', 'fp1', 'fp1-reducible', 'Reducible differential equations', 'Further Pure 1 · Ch 9', 'y=vx', 'Using a given substitution to reduce first- and second-order differential equations to standard forms.', [
    R`$y = vx$ gives $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$, turning homogeneous equations into separable ones.`,
    R`$z = y^{1-n}$ turns $\dfrac{dy}{dx} + Py = Qy^n$ into a linear equation.`,
    R`$x = e^u$ turns $ax^2\dfrac{d^2y}{dx^2} + bx\dfrac{dy}{dx} + cy = f(x)$ into one with constant coefficients.`,
    R`Substitute back to give the answer in the original variables.`
  ], R`Differentiate the substitution with the product rule: $\frac{d}{dx}(vx) = v + x\frac{dv}{dx}$.`);

  t('fm', 'fp2', 'fp2-number', 'Number theory', 'Further Pure 2 · Ch 1', 'mod', "Divisibility, the Euclidean algorithm and Bézout's identity, modular arithmetic, Fermat's little theorem, divisibility tests, and counting.", [
    R`Division theorem: for integers $a$ and $b > 0$ there are unique integers $q$ and $r$ with $a = qb + r$ and $0 \le r < b$.`,
    R`Euclidean algorithm: $\gcd(a, b) = \gcd(b, a \bmod b)$.`,
    R`Bézout: there are integers $x$, $y$ with $ax + by = \gcd(a, b)$.`,
    R`$a \equiv b \pmod n$ means $n \mid (a - b)$; congruences can be added and multiplied.`,
    R`Properties: $a \equiv a$; if $a \equiv b$ then $b \equiv a$; if $a \equiv b$ and $b \equiv c$ then $a \equiv c \pmod n$. Congruences can be subtracted too, and if $a \equiv b \pmod n$ then $a^k \equiv b^k \pmod n$.`,
    R`Fermat: if $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$.`,
    R`Divisibility tests: by 2, 5 or 10 from the last digit; by 4 from the last two digits; by 3 or 9 from the digit sum; by 6 from the tests for 2 and 3; by 11 from the alternating sum of the digits.`,
    R`$ax \equiv b \pmod n$ has a solution exactly when $\gcd(a, n) \mid b$. When $\gcd(a, n) = 1$, Bézout gives the inverse of $a$ modulo $n$, and $x \equiv a^{-1}b$.`,
    R`Counting principles: multiply the numbers of choices at each stage; add the counts of separate cases; or count everything and subtract what you do not want. A set of $n$ elements has $2^n$ subsets.`,
    R`Counting: $n!$ arrangements, $\binom nr$ selections, with restrictions handled case by case.`,
    R`$\,{}^nP_r = \dfrac{n!}{(n - r)!}$ counts ordered selections (positions matter); $\,{}^nC_r = \dfrac{n!}{r!(n - r)!}$ counts unordered ones (positions do not matter).`
  ], R`Divide a congruence by $k$ only when $\gcd(k, n) = 1$.`);
  t('fm', 'fp2', 'fp2-groups', 'Groups', 'Further Pure 2 · Ch 2', 'G', "The group axioms, Cayley tables, the order of an element, subgroups, Lagrange's theorem, and isomorphism.", [
    R`A group has closure, associativity, an identity, and an inverse for every element.`,
    R`A binary operation combines two elements to give one. A Cayley table shows every product; in a group's table each element appears exactly once in every row and every column (a Latin square).`,
    R`Examples of groups: symmetries of a shape under composition, non-singular matrices under multiplication, integers modulo $n$ under addition, $\{1, \ldots, p - 1\}$ under multiplication modulo a prime $p$, and permutations under composition.`,
    R`The order of a group is its number of elements. The order of $g$ is the least $n$ with $g^n = e$.`,
    R`A subgroup is a subset that is itself a group under the same operation: check closure, the identity and inverses.`,
    R`Lagrange: the order of a subgroup divides the order of the group.`,
    R`A cyclic group is generated by a single element.`,
    R`Isomorphic groups have the same structure: a bijection that preserves the operation.`,
    R`To show two groups are not isomorphic, find a property that differs, such as the number of elements of each order.`
  ], R`Check every axiom; matrices under multiplication may include singular ones with no inverse.`);
  t('fm', 'fp2', 'fp2-complex', 'Complex numbers', 'Further Pure 2 · Ch 3', 'w=f(z)', 'Loci and regions in the Argand diagram, and transformations of the complex plane.', [
    R`$\arg\left(\dfrac{z - a}{z - b}\right) = \theta$ is an arc of a circle through $a$ and $b$ (end points excluded).`,
    R`$|z - a| = k|z - b|$ with $k \ne 1$ is a circle.`,
    R`Regions are given by inequalities: $\alpha \le \arg(z - z_1) \le \beta$ is the region between two half-lines from $z_1$, and $p \le \text{Re}(z) \le q$ is a vertical strip. Shade it, and say whether each edge is included.`,
    R`For $w = f(z)$, write $z$ in terms of $w$ and substitute into the locus of $z$.`,
    R`Under $w = z^2$, $|w| = |z|^2$ and $\arg w = 2\arg z$: the circle $|z| = r$ maps to $|w| = r^2$. For a line, write $z = x + iy$ and find $u$ and $v$.`,
    R`$w = \frac1z$ maps circles and lines to circles and lines.`,
    R`For $w = \dfrac{az + b}{cz + d}$, make $z$ the subject, $z = \dfrac{b - dw}{cw - a}$, then substitute into the locus of $z$.`
  ], R`An argument locus is an arc, not the whole circle.`);
  t('fm', 'fp2', 'fp2-recur', 'Recurrence relations', 'Further Pure 2 · Ch 4', 'uₙ₊₂', 'Forming and solving first- and second-order linear recurrence relations, and proving closed forms by induction.', [
    R`A first-order recurrence relation links $u_{n+1}$ to $u_n$; a second-order one links $u_{n+2}$ to $u_{n+1}$ and $u_n$. The general solution is the complementary function (the solution with $0$ on the right) plus a particular solution.`,
    R`$u_{n+1} = au_n + b$: the general solution is $Aa^n$ plus a particular solution.`,
    R`$u_{n+2} + pu_{n+1} + qu_n = 0$: auxiliary equation $m^2 + pm + q = 0$; roots $\alpha$, $\beta$ give $A\alpha^n + B\beta^n$, a repeated root $(A + Bn)\alpha^n$.`,
    R`Non-homogeneous: add a particular solution of the same form as the right-hand side.`,
    R`If the trial particular solution is already part of the complementary function, multiply it by $n$: for example, try $\lambda n2^n$ when $2^n$ is in the complementary function.`,
    R`Fibonacci: $F_n = \dfrac{\phi^n - \psi^n}{\sqrt 5}$.`,
    R`Recurrence relations model quantities that change in steps, such as a population each year: write the rule, solve it, then use the closed form to answer questions about the model.`,
    R`Prove a closed form by induction: check the first term, assume it holds for $u_k$, then use the recurrence relation to show it holds for $u_{k+1}$.`
  ], R`If the trial particular solution solves the homogeneous equation, multiply it by $n$.`);
  t('fm', 'fp2', 'fp2-matrix', 'Matrix algebra', 'Further Pure 2 · Ch 5', 'λ', 'Eigenvalues and eigenvectors, reducing matrices to diagonal form, and the Cayley–Hamilton theorem.', [
    R`$M\mathbf v = \lambda\mathbf v$: solve $\det(M - \lambda I) = 0$ for $\lambda$, then find each $\mathbf v$.`,
    R`$\det(M - \lambda I) = 0$ is the characteristic equation: a quadratic for a $2 \times 2$ matrix and a cubic for a $3 \times 3$ matrix.`,
    R`A repeated eigenvalue may give only one independent eigenvector; a real matrix can have complex eigenvalues, in conjugate pairs, with complex eigenvectors.`,
    R`A normalised eigenvector has length 1: divide it by its modulus.`,
    R`$M = PDP^{-1}$ with the eigenvectors as the columns of $P$, so $M^n = PD^nP^{-1}$.`,
    R`A symmetric matrix has orthogonal eigenvectors; normalise them and $P^{-1} = P^{\mathrm T}$.`,
    R`Cayley–Hamilton: a matrix satisfies its own characteristic equation; use it for $M^{-1}$ and for powers.`
  ], R`The order of eigenvalues in $D$ must match the order of eigenvectors in $P$.`);
  t('fm', 'fp2', 'fp2-integ', 'Integration techniques', 'Further Pure 2 · Ch 6', 'Iₙ', 'Reduction formulae, arc length, and the area of a surface of revolution.', [
    R`Reduction formulae: integrate by parts to relate $I_n$ to $I_{n-1}$ or $I_{n-2}$.`,
    R`For $I_n = \displaystyle\int_0^{\pi/2}\sin^n x\,dx$: write $\sin^n x = \sin^{n-1}x\sin x$, integrate by parts and use $\cos^2 x = 1 - \sin^2 x$ to get $nI_n = (n - 1)I_{n-2}$.`,
    R`Arc length $s = \displaystyle\int\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx = \int\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$.`,
    R`In polar form, $s = \displaystyle\int_\alpha^\beta\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$.`,
    R`Surface area about the $x$-axis: $S = 2\pi\displaystyle\int y\,ds$.`,
    R`Parametric form: $S = 2\pi\displaystyle\int y\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$; about the $y$-axis use $x$ in place of $y$. In polar form, $y = r\sin\theta$.`,
    R`Hyperbolic substitutions often tidy the square roots.`
  ], R`In the surface area formula, $ds$ carries the square root; it is not just $dx$.`);

  t('fm', 'fs1', 'fs1-drv', 'Discrete random variables', 'Further Statistics 1 · Ch 1', 'E(X)', 'Expected values, variance, the expected value of a function of $X$, and the mean and variance of the binomial distribution.', [
    R`$E(X) = \sum xP(X = x)$ and $E(g(X)) = \sum g(x)P(X = x)$.`,
    R`$\operatorname{Var}(X) = E(X^2) - [E(X)]^2$.`,
    R`$E(aX + b) = aE(X) + b$ and $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.`,
    R`$B(n, p)$ has mean $np$ and variance $np(1 - p)$.`,
    R`To judge whether a model is suitable, compare its mean and variance (or its probabilities) with those of the data, and comment in context.`
  ], R`$\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$: the $b$ disappears and $a$ is squared.`);
  t('fm', 'fs1', 'fs1-poisson', 'Poisson distributions', 'Further Statistics 1 · Ch 2', 'Po(λ)', 'The Poisson distribution, modelling with it, adding Poisson variables, and approximating the binomial.', [
    R`$X \sim \text{Po}(\lambda)$: $P(X = x) = \dfrac{e^{-\lambda}\lambda^x}{x!}$, with mean and variance both $\lambda$.`,
    R`Use cumulative probabilities: $P(X \ge k) = 1 - P(X \le k - 1)$ and $P(a \le X \le b) = P(X \le b) - P(X \le a - 1)$.`,
    R`Events occur singly, independently and at a constant average rate.`,
    R`Comment critically: for data from a Poisson model the mean and variance should be close; a much larger variance suggests the events are not independent or the rate is not constant.`,
    R`Rates scale: 3 per hour means $\text{Po}(6)$ for 2 hours.`,
    R`Independent $X \sim \text{Po}(\lambda)$ and $Y \sim \text{Po}(\mu)$ give $X + Y \sim \text{Po}(\lambda + \mu)$.`,
    R`$B(n, p) \approx \text{Po}(np)$ when $n$ is large and $p$ is small.`
  ], R`Scale $\lambda$ to the interval in the question before calculating.`);
  t('fm', 'fs1', 'fs1-geom', 'Geometric and negative binomial distributions', 'Further Statistics 1 · Ch 3', 'Geo(p)', 'The geometric and negative binomial distributions, and their means and variances.', [
    R`Both models need independent trials, each with two outcomes and the same probability of success $p$; $X$ counts the trials up to and including the success.`,
    R`$X \sim \text{Geo}(p)$, the trial of the first success: $P(X = x) = (1 - p)^{x-1}p$, $\;E(X) = \frac1p$, $\;\operatorname{Var}(X) = \dfrac{1 - p}{p^2}$.`,
    R`$P(X > x) = (1 - p)^x$.`,
    R`Negative binomial, the trial of the $r$th success: $P(X = x) = \binom{x - 1}{r - 1}p^r(1 - p)^{x-r}$, $\;E(X) = \frac rp$, $\;\operatorname{Var}(X) = \dfrac{r(1 - p)}{p^2}$.`,
    R`The negative binomial is the sum of $r$ independent geometric waits, so its mean and variance are $r$ times the geometric ones; with $r = 1$ it is the geometric distribution.`
  ], R`The last trial must be a success, which is why the coefficient is $\binom{x - 1}{r - 1}$.`);
  t('fm', 'fs1', 'fs1-hyp', 'Hypothesis testing', 'Further Statistics 1 · Ch 4', 'H₀', 'Tests for the mean of a Poisson distribution and for the parameter of a geometric distribution, critical regions, and actual significance levels.', [
    R`$H_0: \lambda = \lambda_0$ against $H_1: \lambda > \lambda_0$ (or $<$, $\ne$), with $X \sim \text{Po}(\lambda_0)$ under $H_0$, scaled to the interval observed.`,
    R`The critical region is the most extreme values whose total probability is at most the significance level.`,
    R`The actual significance level is $P(X \text{ in the critical region})$ under $H_0$.`,
    R`A two-tailed test ($H_1: \lambda \ne \lambda_0$) puts half of the significance level in each tail.`,
    R`Geometric: $H_0: p = p_0$ with $X \sim \text{Geo}(p_0)$. A success after few trials suggests $p$ is larger (use $P(X \le x)$); a long wait suggests $p$ is smaller (use $P(X \ge x) = (1 - p_0)^{x-1}$).`,
    R`Conclude in context: compare the probability (p-value) with the significance level, and say whether there is evidence for $H_1$; a test never proves $H_0$.`
  ], R`For a discrete distribution the actual significance level is usually below the nominal one.`);
  t('fm', 'fs1', 'fs1-clt', 'Central limit theorem', 'Further Statistics 1 · Ch 5', 'X̄', 'The central limit theorem, and using it to approximate the distribution of a sample mean.', [
    R`For a large sample from any distribution with mean $\mu$ and variance $\sigma^2$: $\bar X \approx N\left(\mu, \dfrac{\sigma^2}{n}\right)$.`,
    R`First find $\mu$ and $\sigma^2$ of the population, which may be binomial, Poisson, geometric, uniform, or given in a table.`,
    R`For a Poisson mean: $\bar X \approx N\left(\lambda, \frac\lambda n\right)$.`,
    R`The total of $n$ observations is also approximately normal: $\sum X \approx N(n\mu, n\sigma^2)$.`,
    R`The approximation improves as $n$ grows.`
  ], R`$\operatorname{Var}(\bar X) = \frac{\sigma^2}{n}$, so its standard deviation is $\frac{\sigma}{\sqrt n}$.`);
  t('fm', 'fs1', 'fs1-chi', 'Chi-squared tests', 'Further Statistics 1 · Ch 6', 'χ²', 'Goodness of fit, degrees of freedom, testing distributions, and contingency tables.', [
    R`$H_0$: the model fits the data (for a contingency table, the two factors are independent); $H_1$: it does not.`,
    R`$X^2 = \displaystyle\sum\frac{(O - E)^2}{E}$, compared with a $\chi^2_\nu$ critical value; reject $H_0$ if $X^2$ is larger, or if the p-value is below the significance level.`,
    R`Expected frequencies $=$ total $\times$ the model's probability, for a discrete uniform, binomial, Poisson or geometric model; an open last class such as $x \ge 4$ takes the remaining probability.`,
    R`Combine classes so that every expected frequency is at least 5.`,
    R`Degrees of freedom $=$ number of classes $- 1 -$ number of parameters estimated from the data (such as $\lambda$ from the sample mean, or $p$).`,
    R`$r \times c$ contingency table: $E = \dfrac{\text{row total} \times \text{column total}}{\text{grand total}}$ and $\nu = (r - 1)(c - 1)$.`
  ], R`Combine classes before counting the degrees of freedom.`);
  t('fm', 'fs1', 'fs1-pgf', 'Probability generating functions', 'Further Statistics 1 · Ch 7', 'G(t)', 'Probability generating functions, those of the standard distributions, the mean and variance from them, and sums of independent variables.', [
    R`$G_X(t) = E(t^X) = \sum P(X = x)t^x$, and $G_X(1) = 1$.`,
    R`Derive a PGF from the definition by summing a series: for $\text{Po}(\lambda)$, $\displaystyle\sum \frac{e^{-\lambda}\lambda^x}{x!}t^x = e^{-\lambda}e^{\lambda t} = e^{\lambda(t - 1)}$.`,
    R`$\text{Po}(\lambda)$: $e^{\lambda(t - 1)}$. $\;B(n, p)$: $(1 - p + pt)^n$. $\;\text{Geo}(p)$: $\dfrac{pt}{1 - (1 - p)t}$. $\;$Negative binomial: $\left(\dfrac{pt}{1 - (1 - p)t}\right)^r$.`,
    R`$E(X) = G'(1)$ and $\operatorname{Var}(X) = G''(1) + G'(1) - [G'(1)]^2$; these prove the standard means and variances.`,
    R`For independent $X$ and $Y$: $G_{X+Y}(t) = G_X(t)G_Y(t)$.`
  ], R`The variance formula has $+G'(1)$; forgetting it is the usual slip.`);
  t('fm', 'fs1', 'fs1-quality', 'Quality of tests', 'Further Statistics 1 · Ch 8', 'β', 'Type I and Type II errors, the size of a test, and the power function.', [
    R`Type I error: rejecting $H_0$ when it is true; its probability is the size of the test (the significance level for a continuous test, the actual significance level for a discrete one).`,
    R`Type II error: accepting $H_0$ when it is false.`,
    R`Power $= 1 - P(\text{Type II error}) = P(\text{reject } H_0 \text{ when } H_1 \text{ is true})$.`,
    R`Power depends on the true value of the parameter; the power function shows how.`,
    R`Compare tests of the same size by their power: the more powerful test is better. Power rises with the sample size and with the distance of the true value from $H_0$.`
  ], R`$P(\text{Type II error})$ uses the true, alternative, value of the parameter.`);

  t('fm', 'fs2', 'fs2-regress', 'Linear regression', 'Further Statistics 2 · Ch 1', 'ŷ', 'Least squares regression, residuals, and the residual sum of squares.', [
    R`The least squares regression line of $y$ on $x$ makes the sum of the squares of the residuals as small as possible; use it to predict $y$ from $x$ within the range of the data.`,
    R`$y = a + bx$ with $b = \dfrac{S_{xy}}{S_{xx}}$ and $a = \bar y - b\bar x$.`,
    R`$S_{xy} = \sum xy - \dfrac{\sum x\sum y}{n}$ and $S_{xx} = \sum x^2 - \dfrac{\left(\sum x\right)^2}{n}$.`,
    R`Residual $=$ observed $y$ $-$ predicted $y$; residuals scattered randomly about $0$ support a linear model, while a pattern suggests a curve would fit better.`,
    R`A point with a much larger residual than the others is a possible outlier: check it, and refit the model without it if it is an error.`,
    R`$\text{RSS} = S_{yy} - \dfrac{\left(S_{xy}\right)^2}{S_{xx}}$.`
  ], R`The regression line passes through $(\bar x, \bar y)$; use that to check your line.`);
  t('fm', 'fs2', 'fs2-corr', 'Correlation', 'Further Statistics 2 · Ch 2', 'rₛ', "The product moment correlation coefficient, Spearman's rank correlation coefficient, and hypothesis tests for zero correlation.", [
    R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$, between $-1$ and $1$; it measures how close the points are to a straight line.`,
    R`Coding: $r$ is unchanged by linear coding such as $u = \dfrac{x - a}{b}$ with $b > 0$.`,
    R`Spearman: rank both variables, then $r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}$.`,
    R`Tied values share the mean of the ranks they would take; with ties, find $r_s$ as the PMCC of the ranks.`,
    R`Use the PMCC for bivariate normal data, and Spearman for ranks or a non-linear relationship that is monotonic.`,
    R`Test $H_0: \rho = 0$ (or $\rho_s = 0$) against $H_1: \rho > 0$, $\rho < 0$ or $\rho \ne 0$, with the critical value for $n$ and the level; the PMCC critical values need a bivariate normal population.`
  ], R`Tied ranks take the mean of the ranks they share.`);
  t('fm', 'fs2', 'fs2-cont', 'Continuous distributions', 'Further Statistics 2 · Ch 3', 'f(x)', 'Probability density functions, cumulative distribution functions, the mean, variance, median, mode and percentiles, and the continuous uniform distribution.', [
    R`$f(x) \ge 0$, $\displaystyle\int f(x)\,dx = 1$ over the whole range, and $P(a < X \le b) = \int_a^b f(x)\,dx$: probability is area, as in a histogram.`,
    R`$F(x) = P(X \le x) = \displaystyle\int_{-\infty}^x f(t)\,dt$; write $F$ in full, with $0$ below the range and $1$ above it.`,
    R`$f(x) = \dfrac{d}{dx}F(x)$: differentiate $F$, piece by piece, to get the density.`,
    R`The median $m$ has $F(m) = 0.5$; the quartiles and percentiles solve $F(x) = 0.25$, $0.75$, or the percentage needed.`,
    R`$E(X) = \displaystyle\int xf(x)\,dx$ and $\operatorname{Var}(X) = \int x^2f(x)\,dx - \mu^2$.`,
    R`$E(g(X)) = \displaystyle\int g(x)f(x)\,dx$; $\;E(aX + b) = aE(X) + b$ and $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.`,
    R`The mode is where $f$ is greatest.`,
    R`Skewness: mean $<$ median $<$ mode is negative skew, mode $<$ median $<$ mean is positive skew, and all three equal means no skew; justify with the values or the shape of $f$.`,
    R`Uniform on $[a, b]$: $f(x) = \dfrac{1}{b - a}$, $F(x) = \dfrac{x - a}{b - a}$, mean $\frac{a + b}{2}$, variance $\frac{(b - a)^2}{12}$, each found by integration.`
  ], R`For a continuous variable $P(X = a) = 0$, so $<$ and $\le$ give the same probability.`);
  t('fm', 'fs2', 'fs2-combo', 'Combinations of random variables', 'Further Statistics 2 · Ch 4', 'aX±bY', 'Sums and differences of independent normal variables, and linear combinations of them.', [
    R`$E(aX \pm bY) = aE(X) \pm bE(Y)$.`,
    R`For independent variables, $\operatorname{Var}(aX \pm bY) = a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y)$: the variances always add.`,
    R`A linear combination of independent normal variables is normal: $aX \pm bY \sim N(a\mu_x \pm b\mu_y,\ a^2\sigma_x^2 + b^2\sigma_y^2)$.`,
    R`$X_1 + X_2 + X_3$ (three separate observations) is not $3X$: their variances are $3\sigma^2$ and $9\sigma^2$.`,
    R`To compare two quantities, rewrite the event: $P(X > Y) = P(X - Y > 0)$, then standardise.`
  ], R`Variances add even for a difference.`);
  t('fm', 'fs2', 'fs2-est', 'Estimation, confidence intervals and tests', 'Further Statistics 2 · Ch 5', 'CI', 'Estimators, bias and standard error, confidence intervals for a mean, and tests for the difference between two means, using a normal distribution.', [
    R`An estimator is a statistic used to estimate a parameter $\theta$; its bias is $E(\hat\theta) - \theta$, and it is unbiased if the bias is $0$.`,
    R`$\bar X$ is unbiased for $\mu$, and $S^2 = \dfrac{1}{n - 1}\sum(x - \bar x)^2$ is unbiased for $\sigma^2$.`,
    R`To compare estimators, prefer an unbiased one, and among those the one with the smaller variance.`,
    R`The standard error of $\bar X$ is $\dfrac{\sigma}{\sqrt n}$.`,
    R`A confidence interval for $\mu$ with $\sigma$ known: $\bar x \pm z\dfrac{\sigma}{\sqrt n}$, with $z = 1.6449,\ 1.9600,\ 2.5758$ for $90\%,\ 95\%,\ 99\%$.`,
    R`Interpretation: 95% of such intervals contain $\mu$. A two-tailed test at 5% rejects $H_0: \mu = \mu_0$ exactly when $\mu_0$ lies outside the 95% interval.`,
    R`Two means, variances known: $Z = \dfrac{(\bar X - \bar Y) - (\mu_x - \mu_y)}{\sqrt{\frac{\sigma_x^2}{n_x} + \frac{\sigma_y^2}{n_y}}} \sim N(0, 1)$.`,
    R`For large samples with unknown variances, the central limit theorem allows $s_x^2$ and $s_y^2$ in place of $\sigma_x^2$ and $\sigma_y^2$, and the populations need not be normal.`
  ], R`Once calculated, a 95% interval either contains $\mu$ or not; it is 95% of such intervals that do.`);
  t('fm', 'fs2', 'fs2-hyp', 'Further hypothesis tests', 'Further Statistics 2 · Ch 6', 'σ²', 'Confidence intervals and hypothesis tests for a variance, and tests for the ratio of two variances.', [
    R`For a normal population, $\dfrac{(n - 1)S^2}{\sigma^2} \sim \chi^2_{n-1}$.`,
    R`To test $H_0: \sigma^2 = \sigma_0^2$, compare $\dfrac{(n - 1)s^2}{\sigma_0^2}$ with $\chi^2_{n-1}$ critical values; a two-tailed test puts half the level in each tail.`,
    R`A confidence interval for $\sigma^2$ is $\left(\dfrac{(n - 1)s^2}{\chi^2_{\text{upper}}}, \dfrac{(n - 1)s^2}{\chi^2_{\text{lower}}}\right)$.`,
    R`Under $H_0: \sigma_1^2 = \sigma_2^2$, $\;\dfrac{S_1^2}{S_2^2} \sim F_{n_1 - 1, n_2 - 1}$, for independent samples from normal populations; put the larger variance on top.`,
    R`With the larger variance on top, a one-tailed test uses the upper critical value at the full level, and a two-tailed test at half the level (for example the upper 5% point for a 10% test).`
  ], R`The interval for $\sigma^2$ is not symmetric about $s^2$.`);
  t('fm', 'fs2', 'fs2-t', 'Confidence intervals and tests using the t-distribution', 'Further Statistics 2 · Ch 7', 't', 'The $t$-distribution, intervals and tests for a mean with unknown variance, paired tests, and the difference between two means.', [
    R`With $\sigma$ unknown and a normal population: $T = \dfrac{\bar X - \mu}{S/\sqrt n} \sim t_{n-1}$.`,
    R`Confidence interval: $\bar x \pm t_{n-1}\dfrac{s}{\sqrt n}$.`,
    R`To test $H_0: \mu = \mu_0$, compare $t = \dfrac{\bar x - \mu_0}{s/\sqrt n}$ with the $t_{n-1}$ critical value.`,
    R`Paired $t$-test: work with the differences and test $H_0: \mu_d = 0$ using $t = \dfrac{\bar d}{s_d/\sqrt n}$ with $n - 1$ degrees of freedom, where $n$ is the number of pairs; the differences must be normal.`,
    R`Two samples with a common variance: $s_p^2 = \dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$.`,
    R`Then $t = \dfrac{(\bar x - \bar y) - (\mu_x - \mu_y)}{s_p\sqrt{\frac{1}{n_x} + \frac{1}{n_y}}} \sim t_{n_x + n_y - 2}$, for normal populations with equal variances; the confidence interval for $\mu_x - \mu_y$ is $(\bar x - \bar y) \pm t\,s_p\sqrt{\frac{1}{n_x} + \frac{1}{n_y}}$.`
  ], R`With $\sigma$ estimated from a small sample, use $t$ with $n - 1$ degrees of freedom, not the normal.`);

  t('fm', 'fm1', 'fm1-momentum', 'Momentum and impulse', 'Further Mechanics 1 · Ch 1', 'mv', 'Momentum in one and two dimensions, impulse, the impulse–momentum principle, and conservation of momentum.', [
    R`Momentum $= m\mathbf v$; impulse $\mathbf I = m\mathbf v - m\mathbf u$, which is $\mathbf Ft$ for a constant force.`,
    R`In a collision, the total momentum before equals the total momentum after.`,
    R`In two dimensions, work with vectors.`,
    R`Impulse is measured in N s and momentum in kg m s$^{-1}$.`,
    R`In a collision the two bodies receive equal and opposite impulses (Newton's third law), which is why momentum is conserved; bodies that coalesce move on with a common velocity.`
  ], R`Keep one positive direction; a velocity the other way is negative.`);
  t('fm', 'fm1', 'fm1-work', 'Work, energy and power', 'Further Mechanics 1 · Ch 2', 'W', 'Work done, kinetic and potential energy, the work–energy principle, and power.', [
    R`Work done by a constant force $=$ force $\times$ distance moved in its direction.`,
    R`Kinetic energy $\frac12mv^2$; gravitational potential energy $mgh$.`,
    R`Work–energy principle: the work done by non-conservative forces equals the change in mechanical energy.`,
    R`Conservation of mechanical energy: if no work is done by resistances or other forces (only weight does work), kinetic plus potential energy stays constant.`,
    R`Power $= Fv$; at maximum speed the driving force equals the resistance.`,
    R`Up a slope at $\alpha$, the driving force $\frac Pv$ works against the resistance and the weight's component: $\dfrac Pv - \text{resistance} - mg\sin\alpha = ma$.`
  ], R`Work against friction is $\mu R \times d$, with $R$ found by resolving, not always $mg$.`);
  t('fm', 'fm1', 'fm1-elastic', 'Elastic strings and springs', 'Further Mechanics 1 · Ch 3', 'λ', "Hooke's law, problems in equilibrium and in motion, and elastic potential energy.", [
    R`Hooke's law: $T = \dfrac{\lambda x}{l}$, with modulus of elasticity $\lambda$ and natural length $l$.`,
    R`Elastic potential energy $= \dfrac{\lambda x^2}{2l}$.`,
    R`A spring can be compressed (a thrust); a string can only be stretched.`,
    R`Include elastic potential energy in energy equations.`,
    R`The work done in stretching from extension $x_1$ to $x_2$ is the gain in elastic energy: $\dfrac{\lambda(x_2^2 - x_1^2)}{2l}$.`
  ], R`$x$ is the extension, not the stretched length.`);
  t('fm', 'fm1', 'fm1-coll1', 'Elastic collisions in one dimension', 'Further Mechanics 1 · Ch 4', 'e', "Direct impact, Newton's law of restitution, loss of kinetic energy, and successive impacts.", [
    R`Restitution: speed of separation $= e \times$ speed of approach, with $0 \le e \le 1$.`,
    R`$e = 1$ is perfectly elastic: no kinetic energy is lost. $e = 0$ is perfectly inelastic: the spheres coalesce and move on together.`,
    R`Combine it with conservation of momentum to find the velocities after impact.`,
    R`Against a fixed wall, the rebound speed is $e$ times the approach speed.`,
    R`Kinetic energy is lost unless $e = 1$.`,
    R`For successive impacts, check whether a further collision happens.`
  ], R`Use velocities with signs; separation and approach are relative speeds.`);
  t('fm', 'fm1', 'fm1-coll2', 'Elastic collisions in two dimensions', 'Further Mechanics 1 · Ch 5', '∠', 'Oblique impact with a smooth plane, oblique impact of smooth spheres, and loss of kinetic energy.', [
    R`At a smooth wall, the velocity component parallel to the wall is unchanged.`,
    R`The perpendicular component reverses and is multiplied by $e$.`,
    R`If a sphere meets a smooth wall at angle $\alpha$ and leaves at angle $\beta$, both measured from the wall, then $\tan\beta = e\tan\alpha$.`,
    R`Spheres: momentum and restitution along the line of centres; the perpendicular components are unchanged.`,
    R`Find the deflection from the new components.`,
    R`Kinetic energy is lost only through the components that change, perpendicular to the wall or along the line of centres; find the loss from the speeds before and after.`,
    R`In vector form, the component of $\mathbf v$ along the unit vector $\hat{\mathbf n}$ (perpendicular to the wall, or along the line of centres) is $(\mathbf v \cdot \hat{\mathbf n})\hat{\mathbf n}$.`,
    R`Successive impacts with smooth walls: apply the rule at each wall in turn; after two perpendicular walls, each component has been reversed once and multiplied by that wall's $e$.`
  ], R`Restitution applies only along the line of centres (or perpendicular to the wall).`);

  t('fm', 'fm2', 'fm2-circular', 'Circular motion', 'Further Mechanics 2 · Ch 1', 'ω', 'Angular speed, acceleration towards the centre, horizontal circles including conical pendulums and banked tracks, and vertical circles.', [
    R`Angular speed $\omega$ is in rad s$^{-1}$: one revolution is $2\pi$ radians, so $n$ revolutions per minute is $\dfrac{2\pi n}{60}$ rad s$^{-1}$.`,
    R`$v = r\omega$; the acceleration towards the centre is $r\omega^2 = \dfrac{v^2}{r}$.`,
    R`Horizontal circles: resolve vertically (no acceleration) and horizontally ($F = mr\omega^2$).`,
    R`Conical pendulum (string of length $l$ at $\theta$ to the vertical): $T\cos\theta = mg$ and $T\sin\theta = mr\omega^2$ with $r = l\sin\theta$, so $T = ml\omega^2$.`,
    R`Banked track at $\theta$, no friction: $R\cos\theta = mg$ and $R\sin\theta = \dfrac{mv^2}{r}$, so $\tan\theta = \dfrac{v^2}{rg}$. Faster than this, friction acts down the slope; slower, up it.`,
    R`Vertical circles: energy for the speed, and $F = \frac{mv^2}{r}$ towards the centre at the point.`,
    R`In a vertical circle the speed changes: as well as $\dfrac{v^2}{r}$ towards the centre, there is a tangential acceleration from the weight's component along the path.`,
    R`A particle on a string leaves the circle when the tension falls to zero.`,
    R`To complete a vertical circle, a particle on a string (or on the inside of a surface) needs $T \ge 0$ at the top; a bead on a wire or a particle on a rod needs only to reach the top with speed greater than $0$.`
  ], R`The centripetal force is not an extra force; it is the resultant of the forces drawn.`);
  t('fm', 'fm2', 'fm2-com1', 'Centres of mass of plane figures', 'Further Mechanics 2 · Ch 2', 'x̄', 'Centres of mass of particles, uniform laminas and frameworks, composite laminas, and laminas in equilibrium.', [
    R`$\bar x = \dfrac{\sum mx}{\sum m}$ and $\bar y = \dfrac{\sum my}{\sum m}$.`,
    R`Standard results: a triangle at its centroid; a semicircular lamina $\dfrac{4r}{3\pi}$ from the centre; an arc $\dfrac{r\sin\alpha}{\alpha}$.`,
    R`Composite shapes: treat each part as a particle at its centre of mass, and subtract holes.`,
    R`Frameworks of uniform rods: each rod acts as a particle at its midpoint, with mass proportional to its length.`,
    R`A lamina or framework in equilibrium under coplanar forces: resolve, and take moments about a convenient point, with the weight acting at the centre of mass.`,
    R`A freely suspended lamina hangs with its centre of mass below the point of suspension.`
  ], R`Frameworks use the masses of the rods (proportional to length), not areas.`);
  t('fm', 'fm2', 'fm2-com2', 'Further centres of mass', 'Further Mechanics 2 · Ch 3', '∫xy', 'Centres of mass by calculus, uniform and non-uniform bodies, rigid bodies in equilibrium, and toppling and sliding.', [
    R`Lamina under $y = f(x)$: $\;\bar x = \dfrac{\int xy\,dx}{\int y\,dx}$ and $\bar y = \dfrac{\frac12\int y^2\,dx}{\int y\,dx}$.`,
    R`For a non-uniform body, put the density inside the integrals: a rod with density $\rho(x)$ has $\bar x = \dfrac{\int x\rho(x)\,dx}{\int \rho(x)\,dx}$.`,
    R`Solid of revolution about the $x$-axis: $\bar x = \dfrac{\int\pi xy^2\,dx}{\int\pi y^2\,dx}$.`,
    R`A solid hemisphere has its centre of mass $\frac38r$ from the plane face; a solid cone $\frac14h$ from the base.`,
    R`Composite bodies: treat each part as a particle at its own centre of mass, with mass proportional to its volume, and use $\bar x = \dfrac{\sum mx}{\sum m}$.`,
    R`A rigid body freely suspended from a point hangs with its centre of mass vertically below that point; find the angle with trigonometry.`,
    R`On a slope, a body topples if its centre of mass passes beyond the edge before it slides.`,
    R`A body on a rough plane at $\alpha$ is on the point of sliding when $\tan\alpha = \mu$. Compare this angle with the toppling angle: whichever is smaller is reached first.`
  ], R`Compare the conditions for toppling and sliding; whichever is reached first happens.`);
  t('fm', 'fm2', 'fm2-kin', 'Kinematics', 'Further Mechanics 2 · Ch 4', 'v dv/dx', 'Acceleration as a function of time, of displacement, and of velocity.', [
    R`$a = f(t)$: integrate with respect to $t$.`,
    R`$a = f(x)$: use $a = v\dfrac{dv}{dx} = \dfrac{d}{dx}\left(\tfrac12v^2\right)$.`,
    R`$a = f(v)$: use $\dfrac{dv}{dt} = f(v)$ or $v\dfrac{dv}{dx} = f(v)$, and separate the variables.`,
    R`If the velocity is given in terms of $x$ or $t$, use $\dfrac{dx}{dt} = f(x)$ and separate the variables, or $\dfrac{dx}{dt} = f(t)$ and integrate.`,
    R`Use the initial conditions for the constants.`
  ], R`Choose the form of $a$ that matches the variables in the question.`);
  t('fm', 'fm2', 'fm2-dyn', 'Dynamics', 'Further Mechanics 2 · Ch 5', 'F(x)', "Motion under a variable force, Newton's law of gravitation, simple harmonic motion, and oscillations on springs and strings.", [
    R`Variable force: $F = ma$ with $a = v\frac{dv}{dx}$ or $\frac{dv}{dt}$ as appropriate.`,
    R`Gravitation: force $\propto \dfrac{1}{x^2}$ from the centre of the Earth, with $\dfrac{k}{R^2} = mg$ at the surface.`,
    R`SHM: $\ddot x = -\omega^2x$, $\;v^2 = \omega^2(a^2 - x^2)$, period $\dfrac{2\pi}{\omega}$, $\;x = a\sin(\omega t + \alpha)$.`,
    R`To show a motion is SHM, measure $x$ from the equilibrium (centre) position, write $F = ma$ for a general position, and reach $\ddot x = -\omega^2x$.`,
    R`Starting at the centre, $x = a\sin\omega t$; starting at an end, $x = a\cos\omega t$. The greatest speed is $a\omega$, at the centre; the greatest acceleration is $a\omega^2$, at the ends.`,
    R`Particles on springs or strings oscillate about their equilibrium position.`,
    R`A particle on an elastic string moves with SHM only while the string is taut; once it goes slack, it moves freely under gravity.`,
    R`Energy in SHM problems: kinetic, gravitational and elastic potential energy together stay constant, which gives the speed at any point.`
  ], R`In SHM, measure $x$ from the centre of oscillation, not from the fixed point.`);

  t('fm', 'd1', 'd1-algo', 'Algorithms', 'Decision Mathematics 1 · Ch 1', '⟳', 'Using and understanding algorithms, flow charts, bubble sort, quick sort, bin packing, and the order of an algorithm.', [
    R`Follow an algorithm given as a flow chart or in words exactly, recording every variable in a trace table; in a flow chart a diamond is a decision (yes or no) box.`,
    R`Bubble sort: compare neighbours and swap; each pass fixes the last unsorted item, and the sort stops after a pass with no swaps.`,
    R`Quick sort: choose the middle item as the pivot (for $n$ items, the $\frac{n + 1}{2}$th, rounding up), split into the items before and after it, and repeat on each sublist.`,
    R`Bin packing: first-fit, first-fit decreasing and full-bin packing; lower bound $= \left\lceil\dfrac{\text{total size}}{\text{bin size}}\right\rceil$.`,
    R`Order: if the run time is proportional to $n^2$ (quadratic order), doubling $n$ multiplies the time by 4. Bubble sort is quadratic (at most $\frac12n(n - 1)$ comparisons); Dijkstra's algorithm is quadratic and Floyd's is cubic.`
  ], R`The lower bound for bin packing need not be achievable.`);
  t('fm', 'd1', 'd1-graphs', 'Graphs and networks', 'Decision Mathematics 1 · Ch 2', 'V,E', 'Modelling with graphs, the language of graphs, special graphs, matrices for graphs, and planarity.', [
    R`A graph has vertices joined by edges; a network has weights on its edges, and a digraph has edges with directions.`,
    R`The degree of a vertex is the number of edges at it; the degrees add up to twice the number of edges.`,
    R`Walks, paths, cycles and trees; connected, simple, complete ($K_n$ has $\frac12n(n - 1)$ edges) and bipartite graphs ($K_{m,n}$).`,
    R`Isomorphic graphs have the same structure: their vertices can be matched so that the edges match. They need the same numbers of vertices and edges and the same degrees.`,
    R`Adjacency matrices and distance matrices: write the matrix for a network, and draw the network from its matrix.`,
    R`A Hamiltonian cycle visits every vertex exactly once and returns to the start.`,
    R`A planar graph can be drawn with no edges crossing. Planarity algorithm: draw a Hamiltonian cycle as a polygon, then label the other edges inside or outside so that edges that would cross are on opposite sides; if that is impossible, the graph is not planar.`
  ], R`The number of odd vertices is always even.`);
  t('fm', 'd1', 'd1-algos', 'Algorithms on graphs', 'Decision Mathematics 1 · Ch 3', 'MST', "Kruskal's and Prim's algorithms, Prim on a distance matrix, Dijkstra's algorithm, and Floyd's algorithm.", [
    R`Kruskal: add the shortest remaining arc that does not make a cycle; a minimum spanning tree on $n$ vertices has $n - 1$ arcs.`,
    R`Prim: grow a tree from a vertex, adding the shortest arc to a new vertex. On a distance matrix: delete the new vertex's row, number its column, and choose the least undeleted entry in the numbered columns.`,
    R`Dijkstra: shortest routes from one vertex, making labels permanent in order of distance; trace the route back using arcs whose weight equals the difference of the final labels.`,
    R`Floyd: shortest routes between all pairs. In iteration $k$, replace each distance $d(i, j)$ by $d(i, k) + d(k, j)$ if that is smaller, and put vertex $k$ in the route table at row $i$, column $j$; do the iterations in order.`
  ], R`Dijkstra finds routes from the start vertex only; trace the route back from the end.`);
  t('fm', 'd1', 'd1-route', 'Route inspection', 'Decision Mathematics 1 · Ch 4', 'Euler', 'Eulerian and semi-Eulerian graphs, and the route inspection algorithm.', [
    R`Eulerian (every vertex even): a closed route through every edge exactly once.`,
    R`Semi-Eulerian (exactly two odd vertices): start at one odd vertex and finish at the other.`,
    R`Route inspection: pair the odd vertices so that the repeated shortest routes are as short as possible; with four odd vertices there are three pairings to list.`,
    R`Route length $=$ total of all edges $+$ the repeated routes.`,
    R`If the route may start and finish at different vertices, repeat only the shortest route between two of the odd vertices, and start and finish at the other two.`
  ], R`List every pairing of the odd vertices before choosing.`);
  t('fm', 'd1', 'd1-tsp', 'The travelling salesman problem', 'Decision Mathematics 1 · Ch 5', 'TSP', 'The classical and practical problems, upper bounds by nearest neighbour, lower bounds by deleting a vertex, and tour improvement.', [
    R`Classical problem: visit every vertex exactly once and return. Practical problem: visit every vertex at least once and return.`,
    R`The classical problem is for complete networks that satisfy the triangle inequality: the longest side of any triangle is no more than the sum of the other two.`,
    R`To turn a practical problem into a classical one, replace each distance with the shortest distance between the vertices (a table of least distances).`,
    R`Upper bound: twice the weight of a minimum spanning tree; improve it with short cuts that skip vertices already visited.`,
    R`Upper bound: the nearest neighbour algorithm; try different start vertices and keep the shortest tour.`,
    R`Lower bound: delete a vertex, find the minimum spanning tree of the rest, and add the two shortest arcs to the deleted vertex.`,
    R`The optimal tour lies between the best lower bound and the best upper bound: keep the largest lower bound and the smallest upper bound.`
  ], R`Keep the largest lower bound and the smallest upper bound.`);
  t('fm', 'd1', 'd1-lp', 'Linear programming', 'Decision Mathematics 1 · Ch 6', 'max P', 'Formulating problems, graphical solutions, the objective line and vertex methods, and integer solutions.', [
    R`Define the decision variables, then write the objective function and the constraints.`,
    R`Words to inequalities: "at least" gives $\ge$, "at most" gives $\le$, and "at least twice as many chairs as tables" gives $x \ge 2y$.`,
    R`Draw each constraint and identify the feasible region.`,
    R`The optimum is at a vertex: slide the objective line (last point of the region for a maximum, first for a minimum), or test every vertex, solving simultaneous equations to find them.`,
    R`For integer solutions, test the integer points near the optimal vertex that lie in the feasible region.`
  ], R`Check which side of each line is feasible before shading.`);
  t('fm', 'd1', 'd1-simplex', 'The simplex algorithm', 'Decision Mathematics 1 · Ch 7', '▦', 'Slack variables, the simplex tableau, the simplex method, two-stage simplex, and the big-M method.', [
    R`Slack variables turn $\le$ constraints into equations: $3x + 2y \le 20 \Rightarrow 3x + 2y + s_1 = 20$, with $s_1 \ge 0$.`,
    R`Pivot column: the most negative entry in the objective row. Pivot row: the smallest non-negative ratio $\theta$.`,
    R`Divide the pivot row by the pivot, then clear the rest of the pivot column with row operations.`,
    R`Stop when the objective row has no negative entries; read the basic variables from the value column, and the non-basic variables are $0$.`,
    R`To minimise $C$, maximise $P = -C$, and change the sign of the optimal value at the end.`,
    R`A $\ge$ constraint needs a surplus variable and an artificial variable: $x + y \ge 5 \Rightarrow x + y - s_3 + t_1 = 5$.`,
    R`Two-stage simplex: first maximise $I = -(t_1 + t_2 + \dots)$; when $I = 0$, delete the artificial columns and carry on with the real objective.`,
    R`Big-M: subtract $Mt_1$ for each artificial variable in the objective ($P = 3x + 2y - Mt_1$, $M$ very large), and eliminate $t_1$ from the objective row using its constraint.`
  ], R`Ignore zero and negative entries of the pivot column when taking ratios.`);
  t('fm', 'd1', 'd1-cpa', 'Critical path analysis', 'Decision Mathematics 1 · Ch 8', 'float', 'Activity networks, dummies, early and late event times, critical activities, float, Gantt charts, and scheduling.', [
    R`Activity on arc: each activity is an arc and each event a node. Draw the network from a precedence table of immediate predecessors, and write the table from a network.`,
    R`A dummy (a dotted arc of zero duration) shows a dependence when activities share some but not all predecessors, and keeps every activity uniquely defined by its start and end events.`,
    R`Forward pass: early event time $=$ the largest (early time $+$ duration) over activities into the event.`,
    R`Backward pass: late event time $=$ the smallest (late time $-$ duration) over activities out of it.`,
    R`Activity $(i, j)$ with duration $d$: earliest start $=$ early time of $i$, latest finish $=$ late time of $j$, earliest finish $=$ earliest start $+ d$, latest start $=$ latest finish $- d$.`,
    R`Total float $=$ latest finish $-$ earliest start $-$ duration; critical activities have zero float and form the critical path(s).`,
    R`Gantt (cascade) chart: each activity is a bar from its earliest start, followed by its float; critical activities run along the top.`,
    R`A resource histogram shows the number of workers needed in each time unit; resource levelling uses float to move activities and smooth the peaks.`,
    R`Lower bound on workers $= \left\lceil\dfrac{\text{total activity time}}{\text{critical path length}}\right\rceil$. To schedule, give each free worker the available activity with the smallest latest finish time.`
  ], R`Dummies carry dependencies only and have zero duration.`);

  t('fm', 'd2', 'd2-transport', 'Transportation problems', 'Decision Mathematics 2 · Ch 1', '⇄', 'The north-west corner method, shadow costs and improvement indices, the stepping-stone method, and linear programming formulation.', [
    R`Balance supply and demand, adding a dummy with zero costs if needed.`,
    R`Initial solution by the north-west corner method; a non-degenerate solution uses $m + n - 1$ cells.`,
    R`If fewer than $m + n - 1$ cells are used, the solution is degenerate: put a zero in an empty cell so that the shadow costs can all be found.`,
    R`Shadow costs: $R_i + K_j = C_{ij}$ in the used cells; improvement index $I_{ij} = C_{ij} - R_i - K_j$ in each empty cell.`,
    R`The entering cell has the most negative improvement index; if no index is negative, the solution is optimal.`,
    R`Stepping-stone: form a cycle of used cells through the entering cell, alternately $+$ and $-$; the exiting cell is the $-$ cell with the least value, and that value is moved round the cycle.`,
    R`As a linear program: $x_{ij}$ units from source $i$ to destination $j$; minimise $\sum c_{ij}x_{ij}$ subject to $\sum_j x_{ij} \le$ supply of $i$, $\sum_i x_{ij} \ge$ demand of $j$, and $x_{ij} \ge 0$.`
  ], R`With fewer than $m + n - 1$ used cells, put a zero in an empty cell to remove degeneracy.`);
  t('fm', 'd2', 'd2-alloc', 'Allocation problems', 'Decision Mathematics 2 · Ch 2', '▤', 'The Hungarian algorithm, using a dummy, maximum profit allocation, incomplete data, and linear programming formulation.', [
    R`Reduce rows first: subtract each row's least entry from that row, then each column's least entry from that column.`,
    R`Cover the zeros with the fewest lines; if there are $n$ lines, an allocation is possible.`,
    R`Otherwise subtract the least uncovered value from the uncovered cells and add it to the cells covered twice.`,
    R`If the table is not square, add a dummy row or column with all its entries equal (usually $0$).`,
    R`To maximise, subtract every entry from the largest entry in the original table, then minimise.`,
    R`Incomplete data: where a worker cannot do a task, put a very large number in that cell so it is never chosen.`,
    R`As a linear program: $x_{ij} = 1$ if worker $i$ does task $j$ and $0$ otherwise; minimise $\sum c_{ij}x_{ij}$ subject to $\sum_j x_{ij} = 1$ for each worker and $\sum_i x_{ij} = 1$ for each task.`
  ], R`Read the allocation from the zeros; the reduced numbers are not the costs.`);
  t('fm', 'd2', 'd2-flows1', 'Flows in networks 1', 'Decision Mathematics 2 · Ch 3', 'cut', 'Flows and capacities, cuts, finding an initial flow, flow-augmenting routes, and the maximum flow–minimum cut theorem.', [
    R`The flow in an arc cannot exceed its capacity, and flow is conserved at every vertex except the source and the sink.`,
    R`The capacity of a cut adds the arcs from the source side to the sink side; arcs crossing back count zero.`,
    R`Find an initial flow by inspection; an arc whose flow equals its capacity is saturated.`,
    R`Labelling procedure: on each arc, the forward arrow shows the spare capacity and the backward arrow shows the flow that could be removed.`,
    R`A flow-augmenting route from source to sink uses forward spare capacity or backward flow; its extra flow is the least value along it, and the labels are then updated.`,
    R`Maximum flow $=$ minimum cut: a flow is proved maximal by a cut whose capacity equals it.`
  ], R`Arcs crossing a cut from the sink side to the source side add nothing to its capacity.`);
  t('fm', 'd2', 'd2-flows2', 'Flows in networks 2', 'Decision Mathematics 2 · Ch 4', 'S,T', 'Lower capacities, multiple sources and sinks, and vertices with restricted capacity.', [
    R`With lower capacities, an arc must carry at least its lower value and at most its upper value.`,
    R`A flow is feasible when every arc's flow lies between its lower and upper capacities and flow is conserved at every intermediate vertex.`,
    R`In a cut, forward arcs add their upper capacities and backward arcs subtract their lower capacities.`,
    R`The maximum flow equals the minimum cut, with cut capacities found this way.`,
    R`Several sources or sinks: add a supersource or supersink, joined by arcs whose capacities are what each can supply or take.`,
    R`A vertex with a capacity: split it into two vertices joined by an arc of that capacity.`
  ], R`With lower capacities, a backward arc in a cut subtracts its lower capacity.`);
  t('fm', 'd2', 'd2-dp', 'Dynamic programming', 'Decision Mathematics 2 · Ch 5', '⇶', 'Shortest and longest path problems, minimax and maximin problems, and dynamic programming in table form.', [
    R`Bellman's principle: any part of an optimal route is itself optimal.`,
    R`Stage: how many steps remain to the end; state: where you are at that stage; action: the choice made from that state; value: the best total from that state to the end.`,
    R`Work back from the end, stage by stage, recording the best value from each state and the action that gives it.`,
    R`Shortest and longest routes add the arc values and take the minimum or the maximum.`,
    R`Minimax: minimise the largest arc used; maximin: maximise the smallest.`,
    R`Lay the table out by stage, state, action, destination, value and optimal value, for a network or for a problem given as a table; read the solution forwards from the start.`
  ], R`Keep only the best value at each state, but record the action that gives it.`);
  t('fm', 'd2', 'd2-games', 'Game theory', 'Decision Mathematics 2 · Ch 6', 'v', 'Play-safe strategies, zero-sum games, dominance, optimal mixed strategies, and games as linear programs.', [
    R`In a two-person zero-sum game, one player's gain is the other's loss; the pay-off matrix shows the row player's gains.`,
    R`Play safe: the row player maximises the row minimum; the column player minimises the column maximum.`,
    R`A stable solution (saddle point) exists if and only if the row maximin equals the column minimax; the value of the game is that entry.`,
    R`Dominance: remove a row or column that is always worse for its player.`,
    R`For $2 \times n$ games, find the optimal mixed strategy and the value graphically; for $n \times 2$ games, do the same for the column player.`,
    R`Larger games: add a constant to make every entry positive; maximise $P = V$ subject to $V \le$ the expected gain against each column, $p_1 + p_2 + p_3 \le 1$ and $p_i \ge 0$; solve by the simplex method and subtract the constant from $V$.`
  ], R`For the column player, dominance is judged on their gains, the negatives of the entries.`);
  t('fm', 'd2', 'd2-recur', 'Recurrence relations', 'Decision Mathematics 2 · Ch 7', 'uₙ', 'Forming recurrence relations, and solving first- and second-order linear recurrence relations.', [
    R`Form a recurrence relation from a situation: a population that grows by 5% and loses $100$ each year gives $u_{n+1} = 1.05u_n - 100$.`,
    R`General solution $=$ complementary function (solving the homogeneous relation, from the auxiliary equation) $+$ particular solution (fitting the extra term).`,
    R`$u_{n+1} = au_n + b$ with $a \ne 1$: $\;u_n = Aa^n + \dfrac{b}{1 - a}$; with $a = 1$, $u_n = u_0 + nb$.`,
    R`Second order: distinct roots of the auxiliary equation give $A\alpha^n + B\beta^n$; a repeated root gives $(A + Bn)\alpha^n$.`,
    R`A particular solution takes the form of the right-hand side: $\lambda$ for a constant, $\lambda n + \mu$ for a linear term, $\lambda k^n$ for $k^n$; if that form is already in the complementary function, multiply it by $n$.`,
    R`Use the first terms to find the constants.`
  ], R`Check your formula against the first few terms.`);
  t('fm', 'd2', 'd2-decision', 'Decision analysis', 'Decision Mathematics 2 · Ch 8', 'EMV', 'Decision trees, expected monetary value, utility, and optimal decisions.', [
    R`Decision nodes (squares), chance nodes (circles), and payoffs at the ends.`,
    R`Work from right to left: expected values at chance nodes, the best option at decision nodes.`,
    R`$\text{EMV} = \sum(\text{probability} \times \text{payoff})$.`,
    R`Utility: replace each payoff by its utility and choose the option with the greatest expected utility; this captures attitudes to risk that the EMV alone misses.`,
    R`State the optimal strategy as the sequence of decisions, including what to do after each chance outcome, with its EMV or expected utility.`
  ], R`Record which branch you chose at each decision node, not just its value.`);

  EL.topics = T;
  EL.byId = Object.fromEntries(T.map((x) => [x.id, x]));
  EL.ofBook = (b) => T.filter((x) => x.b === b);
  T.forEach((x) => { if (!EL.chapters[x.b].some((c) => c[0] === x.ch)) throw new Error('Unknown unit ' + x.ch + ' for ' + x.id); });
  /* lesson numbers: unit.lesson within the course, e.g. 2.5 */
  EL.unitOf = (id) => { const x = EL.byId[id]; return EL.chapters[x.b].findIndex((c) => c[0] === x.ch); };
  EL.num = (id) => { const x = EL.byId[id], u = EL.unitOf(id), list = EL.ofBook(x.b).filter((y) => y.ch === x.ch); return (u + 1) + '.' + (list.indexOf(x) + 1); };
})();
