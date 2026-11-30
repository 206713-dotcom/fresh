/* Fresh Mathematics: Olympiad training content. Every problem here is original (written for Fresh in the style of each contest),
   not copied from past papers. Lesson markup: "## heading", "- bullet", "!key callout", blank line = new paragraph. */
(function () {
  'use strict';
  const S = String.raw;

  /* ---------- the competitions ---------- */
  const COMPS = [
    { id: 'jmc', name: 'UKMT Junior Mathematical Challenge', short: 'JMC', group: 'UKMT', lv: [1, 2], who: 'Years 7–8 in the UK system (roughly ages 11–13).', format: ['25 multiple-choice questions, 5 options each', '60 minutes, no calculator', 'Questions get harder as you go: the last ten carry more marks', 'Top scorers are invited to the Junior Kangaroo or the Junior Mathematical Olympiad'], tips: ['Read every word: many questions hide a trap in one phrase.', 'Use the answer options: test them, estimate, or rule out impossible ones.', 'Draw a quick diagram for every geometry or counting question.', 'Spend the first 40 minutes on questions 1–20 and keep 20 minutes for the hard ones.'], units: ['nt1', 'co1', 'ge1', 'ge2', 'al1', 'co4'], link: 'https://ukmt.org.uk' },
    { id: 'imc', name: 'UKMT Intermediate Mathematical Challenge', short: 'IMC', group: 'UKMT', lv: [1, 3], who: 'Years 9–11 (roughly ages 13–16). This is the one most IGCSE students take.', format: ['25 multiple-choice questions, 5 options each', '60 minutes, no calculator', 'Later questions are worth more', 'Follow-on rounds: Grey or Pink Kangaroo, and the Cayley, Hamilton or Maclaurin Olympiad (written solutions)'], tips: ['Most questions are short tricks, not long calculations: look for the clever route.', 'Know your squares to 20², cubes to 10³, primes to 100 and powers of 2 to 2¹⁰.', 'Parity, last digits and divisibility rules solve a surprising number of questions.', 'If a geometry question has no diagram, draw one carefully and to scale.'], units: ['nt1', 'nt2', 'co1', 'co2', 'al1', 'ge1', 'ge2', 'co4'], link: 'https://ukmt.org.uk' },
    { id: 'smc', name: 'UKMT Senior Mathematical Challenge', short: 'SMC', group: 'UKMT', lv: [2, 4], who: 'Years 12–13 (AS and A Level students).', format: ['25 multiple-choice questions, 5 options each', '90 minutes, no calculator', 'Top scorers are invited to the Senior Kangaroo or BMO Round 1'], tips: ['Expect AS-level algebra, logs, trig and sequences used in unusual ways.', 'Look for symmetry and invariants before calculating.', 'Use answer options to check orders of magnitude.'], units: ['nt2', 'nt3', 'co2', 'co4', 'al2', 'al3', 'ge2', 'ge3'], link: 'https://ukmt.org.uk' },
    { id: 'olym', name: 'UKMT Olympiads (Cayley, Hamilton, Maclaurin)', short: 'Cayley–Maclaurin', group: 'UKMT', lv: [2, 4], who: 'Invited from the IMC. Cayley is for Year 9, Hamilton Year 10, Maclaurin Year 11.', format: ['6 problems with full written solutions', '2 hours', 'Marks are for clear, complete reasoning, not just the answer'], tips: ['Write sentences: say what you are doing and why.', 'A neat partial solution scores more than a messy guess.', 'Check small cases first to find the pattern, then prove it.'], units: ['nt1', 'nt2', 'nt3', 'co1', 'co3', 'al1', 'ge1', 'pr1'], link: 'https://ukmt.org.uk' },
    { id: 'bmo1', name: 'British Mathematical Olympiad Round 1', short: 'BMO1', group: 'UKMT', lv: [3, 5], who: 'Invited from the SMC (and some strong younger students).', format: ['6 problems, full proofs', '3½ hours', 'Each problem is marked out of 10'], tips: ['Problems 1–2 are usually approachable: get them fully right.', 'Every step must be justified. "It is obvious" is not a proof.', 'Try small cases, find the pattern, then prove it in general.'], units: ['nt2', 'nt3', 'co2', 'co3', 'al3', 'al4', 'al5', 'ge1', 'ge3', 'pr1'], link: 'https://ukmt.org.uk' },
    { id: 'bmo2', name: 'British Mathematical Olympiad Round 2', short: 'BMO2', group: 'UKMT', lv: [4, 5], who: 'The top scorers from BMO1. It leads to the UK IMO squad.', format: ['4 problems, full proofs', '3½ hours'], tips: ['Each problem needs a key idea. Spend time exploring before writing.', 'Functional equations, inequalities and olympiad geometry are common.'], units: ['nt3', 'co3', 'al4', 'al5', 'ge3', 'pr1'], link: 'https://ukmt.org.uk' },
    { id: 'amc8', name: 'AMC 8', short: 'AMC 8', group: 'MAA (USA)', lv: [1, 2], who: 'Grade 8 and below (roughly ages up to 14).', format: ['25 multiple-choice questions', '40 minutes', 'One point per correct answer, no penalty for wrong answers, so never leave a blank'], tips: ['Speed matters: about 90 seconds per question.', 'Guess if you are stuck: there is no penalty.'], units: ['nt1', 'co1', 'ge1', 'ge2', 'al1', 'co4'], link: 'https://maa.org/student-programs/amc/' },
    { id: 'amc10', name: 'AMC 10', short: 'AMC 10', group: 'MAA (USA)', lv: [2, 3], who: 'Grade 10 and below (age under 17.5).', format: ['25 multiple-choice questions', '75 minutes', 'Scoring: 6 points correct, 1.5 points blank, 0 wrong (so guess only when you can rule some out)', 'High scorers qualify for the AIME'], tips: ['Questions 1–15 should be fast and accurate: they decide AIME qualification.', 'Counting, number theory and geometry dominate the second half.', 'Learn the classic tools: stars and bars, complementary counting, mod arithmetic, Pythagorean triples.'], units: ['nt1', 'nt2', 'nt3', 'co1', 'co2', 'co4', 'al1', 'al2', 'al3', 'ge1', 'ge2', 'ge3'], link: 'https://maa.org/student-programs/amc/' },
    { id: 'amc12', name: 'AMC 12', short: 'AMC 12', group: 'MAA (USA)', lv: [3, 4], who: 'Grade 12 and below (age under 19.5).', format: ['25 multiple-choice questions', '75 minutes', 'Same scoring as AMC 10: 6 / 1.5 / 0', 'Includes logs, trig, complex numbers and harder algebra'], tips: ['Same core as AMC 10 plus precalculus: logs, trig identities, complex numbers.'], units: ['nt2', 'nt3', 'co2', 'co4', 'al2', 'al3', 'al4', 'ge2', 'ge3'], link: 'https://maa.org/student-programs/amc/' },
    { id: 'aime', name: 'AIME', short: 'AIME', group: 'MAA (USA)', lv: [3, 5], who: 'Invited from the AMC 10/12.', format: ['15 problems', '3 hours', 'Every answer is an integer from 0 to 999', 'No multiple choice: you must get the exact answer'], tips: ['The first five are usually reachable: secure them.', 'Check your answer is an integer from 0 to 999. If not, recheck.', 'Many problems combine two topics, such as counting with number theory.'], units: ['nt2', 'nt3', 'co2', 'co4', 'al2', 'al3', 'al4', 'ge2', 'ge3'], link: 'https://maa.org/student-programs/amc/' },
    { id: 'usamo', name: 'USAMO / USAJMO', short: 'USAMO', group: 'MAA (USA)', lv: [5, 5], who: 'Top AIME + AMC index scorers.', format: ['6 proof problems', 'Two days, 4½ hours each'], tips: ['Proof-writing quality matters as much as the idea.'], units: ['co3', 'al4', 'al5', 'ge3', 'pr1'], link: 'https://maa.org/student-programs/amc/' },
    { id: 'imo', name: 'International Mathematical Olympiad', short: 'IMO', group: 'International', lv: [5, 5], who: 'Six students per country, chosen through national olympiads.', format: ['6 problems, full proofs', 'Two days, 4½ hours each', 'Each problem worth 7 points'], tips: ['The long road: national olympiads first. Master every unit here, then past national papers.'], units: ['nt3', 'co3', 'al4', 'al5', 'ge3', 'pr1'], link: 'https://www.imo-official.org' }
  ];

  /* ---------- the training units ---------- */
  const UNITS = [
  { id: 'nt1', area: 'Number theory', title: 'Divisibility, primes and factors', drills: ['o-divisors', 'o-zeros', 'o-div-rule'], lesson: S`
## Divisibility rules
A number is divisible by:
- **2** if its last digit is even; **4** if its last two digits form a multiple of 4; **8** if its last three digits do.
- **3** if its digit sum is a multiple of 3; **9** if its digit sum is a multiple of 9.
- **5** if it ends in 0 or 5; **10** if it ends in 0.
- **11** if the alternating sum of digits (first − second + third − …) is a multiple of 11.
!key A number is divisible by 6 exactly when it is divisible by 2 **and** 3. In general, to test for $ab$ with $a$ and $b$ coprime, test $a$ and $b$ separately.

## Prime factorisation
Every whole number above 1 splits into primes in exactly one way. Write it with powers: $720 = 2^4 \times 3^2 \times 5$.

To test whether $n$ is prime, you only need to try primes up to $\sqrt{n}$. Why? If $n = ab$ with both $a, b > \sqrt{n}$, then $ab > n$, impossible.

## Counting divisors
!key If $n = p^a q^b r^c$, then $n$ has $(a + 1)(b + 1)(c + 1)$ positive divisors.
Why: a divisor chooses the power of $p$ (any of $0, 1, \dots, a$: that is $a + 1$ choices), the power of $q$, and so on.

A number has an **odd** number of divisors exactly when it is a perfect square (every power $a, b, c$ is even, so every bracket is odd).

## Zeros at the end of n!
Each zero needs a factor $10 = 2 \times 5$. There are always more 2s than 5s, so count the 5s:
$\left\lfloor \frac{n}{5} \right\rfloor + \left\lfloor \frac{n}{25} \right\rfloor + \left\lfloor \frac{n}{125} \right\rfloor + \dots$
(25 contributes a second 5, 125 a third, and so on.)`,
    ex: [
      { q: S`How many positive divisors does 720 have?`, steps: [S`Factorise: $720 = 72 \times 10 = 2^3 \cdot 3^2 \cdot 2 \cdot 5 = 2^4 \cdot 3^2 \cdot 5^1$.`, S`A divisor is $2^i 3^j 5^k$ with $0 \le i \le 4$, $0 \le j \le 2$, $0 \le k \le 1$.`, S`Count the choices: $5$ for $i$, $3$ for $j$, $2$ for $k$.`, S`Multiply: $5 \times 3 \times 2 = 30$.`], ans: '30' },
      { q: S`How many zeros does $100!$ end with?`, steps: [S`A zero at the end needs a factor $2 \times 5$. There are plenty of 2s, so count factors of 5.`, S`Multiples of 5 up to 100: $\lfloor 100/5 \rfloor = 20$ of them, each gives one 5.`, S`Multiples of 25 (25, 50, 75, 100) give an extra 5 each: $\lfloor 100/25 \rfloor = 4$.`, S`125 is above 100, so stop. Total: $20 + 4 = 24$.`], ans: '24' }
    ] },
  { id: 'nt2', area: 'Number theory', title: 'Modular arithmetic and last digits', drills: ['o-lastdigit', 'o-powmod', 'o-mod-sum'], lesson: S`
## Remainders as numbers
$a \equiv b \pmod{m}$ means $a$ and $b$ leave the same remainder when divided by $m$ (equivalently, $m$ divides $a - b$). For example $17 \equiv 2 \pmod 5$.
!key You can add, subtract and multiply congruences, and raise them to powers: if $a \equiv b$ then $a^k \equiv b^k \pmod m$. So you can **reduce at every step** and keep numbers small.

## Last digits are arithmetic mod 10
The last digit of a power repeats in a cycle. Powers of 7 end in $7, 9, 3, 1, 7, 9, 3, 1, \dots$ (period 4). To find the last digit of $7^{2026}$, find $2026 \bmod 4 = 2$, so it matches $7^2$: last digit **9**.

## Squares mod small numbers
- Squares mod 3 are only 0 or 1. Squares mod 4 are only 0 or 1. Squares mod 8 are 0, 1 or 4.
- So $x^2 + y^2$ mod 4 can only be 0, 1 or 2 — it is **never 3**. This kills many equations instantly.

## Digit sums and mod 9
A number is congruent to its digit sum mod 9 (because $10 \equiv 1 \pmod 9$). So the remainder on dividing by 9 is the remainder of the digit sum.

## Fermat's little theorem (BMO / AIME level)
!key If $p$ is prime and $p$ does not divide $a$, then $a^{p-1} \equiv 1 \pmod p$.
So $2^{12} \equiv 1 \pmod{13}$, and huge powers of 2 mod 13 only depend on the exponent mod 12.`,
    ex: [
      { q: S`Find the last digit of $7^{2026}$.`, steps: [S`List last digits of powers of 7: $7^1 \to 7$, $7^2 = 49 \to 9$, $7^3 \to 9 \times 7 = 63 \to 3$, $7^4 \to 3 \times 7 = 21 \to 1$.`, S`After $7^4$ the last digit is 1, so the cycle $7, 9, 3, 1$ repeats every 4.`, S`$2026 = 4 \times 506 + 2$, so $7^{2026}$ is at position 2 in the cycle.`, S`Position 2 is **9**.`], ans: '9' },
      { q: S`Show that $x^2 + y^2 = 4003$ has no solutions in integers.`, steps: [S`Work mod 4. An even number squared is $(2k)^2 = 4k^2 \equiv 0$; an odd number squared is $(2k + 1)^2 = 4k^2 + 4k + 1 \equiv 1$.`, S`So $x^2 + y^2 \pmod 4$ is $0 + 0$, $0 + 1$ or $1 + 1$: one of $0, 1, 2$.`, S`But $4003 = 4 \times 1000 + 3 \equiv 3 \pmod 4$.`, S`3 is not possible, so there are no integer solutions. $\blacksquare$`], ans: 'No solutions' }
    ] },
  { id: 'nt3', area: 'Number theory', title: 'GCD, LCM and Diophantine equations', drills: ['o-gcd', 'o-lcm', 'o-mcnugget'], lesson: S`
## The Euclidean algorithm
$\gcd(a, b) = \gcd(b, a \bmod b)$. Keep replacing the larger number by the remainder until you reach 0.
!key $\gcd(a, b) \times \text{lcm}(a, b) = a \times b$.

## Linear Diophantine equations
$ax + by = c$ has integer solutions exactly when $\gcd(a, b)$ divides $c$. If $(x_0, y_0)$ is one solution, all solutions are
$x = x_0 + \frac{b}{g}t, \quad y = y_0 - \frac{a}{g}t \quad (t \text{ any integer}, \ g = \gcd(a, b)).$

## The Chicken McNugget theorem
If $a$ and $b$ are coprime, the largest number that **cannot** be written as $ax + by$ with $x, y \ge 0$ is $ab - a - b$.

## Simon's Favourite Factoring Trick
!key To solve $xy + ax + by = c$, add $ab$ to both sides: $(x + b)(y + a) = c + ab$. Now list factor pairs.
This turns a two-variable equation into "which numbers multiply to give this?", which is easy to count.`,
    ex: [
      { q: S`Find $\gcd(1071, 462)$.`, steps: [S`$1071 = 2 \times 462 + 147$, so $\gcd(1071, 462) = \gcd(462, 147)$.`, S`$462 = 3 \times 147 + 21$, so it equals $\gcd(147, 21)$.`, S`$147 = 7 \times 21 + 0$. The remainder is 0.`, S`So the gcd is the last non-zero remainder: **21**.`], ans: '21' },
      { q: S`How many pairs of positive integers $(x, y)$ satisfy $xy = 2x + 3y$?`, steps: [S`Move everything to one side: $xy - 2x - 3y = 0$.`, S`Add $2 \times 3 = 6$: $xy - 2x - 3y + 6 = 6$, which factorises as $(x - 3)(y - 2) = 6$.`, S`Since $x, y \ge 1$: $x - 3 \ge -2$ and $y - 2 \ge -1$. A negative pair would need both factors negative, e.g. $(-1)(-6)$, but $y - 2 = -6$ is impossible, and the other negative pairs also break a bound.`, S`Positive pairs: $(1, 6), (2, 3), (3, 2), (6, 1)$, giving $(x, y) = (4, 8), (5, 5), (6, 4), (9, 3)$.`, S`So there are **4** pairs.`], ans: '4' }
    ] },
  { id: 'co1', area: 'Combinatorics', title: 'Counting: products, cases and complements', drills: ['o-arrange', 'o-grid'], lesson: S`
## The rule of product and the rule of sum
- If a choice is made in **stages**, multiply: 3 shirts and 4 trousers give $3 \times 4 = 12$ outfits.
- If the choices are **separate cases** that cannot both happen, add.

## Arrangements
- $n$ different objects in a row: $n!$ ways.
- With repeats (like the letters of LEVEL): divide by the factorial of each repeat count: $\frac{5!}{2!\,2!} = 30$.

## Complementary counting
!key If "at least one" is hard to count, count the opposite and subtract from the total.

## Restrictions
- "Must be together": glue them into one block, arrange, then arrange inside the block.
- "Must not be together": total minus together.
- Fill the **most restricted** position first (for example, the first digit cannot be 0).

## Grid paths
To go from $(0, 0)$ to $(a, b)$ moving only right or up, you make $a + b$ moves, of which $b$ are "up": $\binom{a + b}{b}$ paths.`,
    ex: [
      { q: S`How many 3-digit numbers contain at least one digit 7?`, steps: [S`"At least one" suggests the complement: count 3-digit numbers with **no** 7.`, S`First digit: 1–9 without 7, so 8 choices. Second and third: 0–9 without 7, so 9 each.`, S`No 7: $8 \times 9 \times 9 = 648$.`, S`All 3-digit numbers: 900. So at least one 7: $900 - 648 = 252$.`], ans: '252' },
      { q: S`How many even 3-digit numbers have three different digits?`, steps: [S`The last digit must be even (0, 2, 4, 6, 8), and the first cannot be 0. The digit 0 causes the trouble, so split into cases.`, S`Case 1: last digit 0. First digit: 9 choices (1–9). Middle: 8 left. That is $9 \times 8 = 72$.`, S`Case 2: last digit 2, 4, 6 or 8 (4 choices). First digit: not 0 and not the last digit, so 8 choices. Middle: 8 left (0 is now allowed). That is $4 \times 8 \times 8 = 256$.`, S`Add the cases: $72 + 256 = 328$.`], ans: '328' }
    ] },
  { id: 'co2', area: 'Combinatorics', title: 'Combinations, stars and bars, inclusion–exclusion', drills: ['o-choose', 'o-stars', 'o-incexc'], lesson: S`
## Choosing
$\binom{n}{r} = \frac{n!}{r!(n - r)!}$ counts ways to choose $r$ things from $n$ when order does not matter. Useful facts: $\binom{n}{r} = \binom{n}{n - r}$, Pascal's rule $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$, and $\sum_r \binom{n}{r} = 2^n$.

## Stars and bars
!key The number of ways to write $n$ as $x_1 + \dots + x_k$ with each $x_i \ge 0$ is $\binom{n + k - 1}{k - 1}$. With each $x_i \ge 1$ it is $\binom{n - 1}{k - 1}$.
Picture $n$ stars in a row and $k - 1$ bars splitting them into $k$ groups.

## Inclusion–exclusion
$|A \cup B| = |A| + |B| - |A \cap B|$
$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |B \cap C| - |A \cap C| + |A \cap B \cap C|$
Subtract what you double-counted, add back what you removed too often.

## Derangements
Arrangements where nothing stays in its own place: $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, with $D_n = (n - 1)(D_{n-1} + D_{n-2})$.`,
    ex: [
      { q: S`How many solutions in non-negative integers does $x + y + z = 10$ have?`, steps: [S`Think of 10 stars and 2 bars: the bars cut the stars into three groups $x$, $y$, $z$.`, S`There are $10 + 2 = 12$ positions; choose which 2 are bars.`, S`$\binom{12}{2} = \frac{12 \times 11}{2} = 66$.`], ans: '66' },
      { q: S`How many integers from 1 to 1000 are divisible by 3, 5 or 7?`, steps: [S`Single sets: $\lfloor 1000/3 \rfloor = 333$, $\lfloor 1000/5 \rfloor = 200$, $\lfloor 1000/7 \rfloor = 142$.`, S`Pairs (divisible by both means divisible by the product): by 15: 66, by 21: 47, by 35: 28.`, S`All three (by 105): 9.`, S`$333 + 200 + 142 - 66 - 47 - 28 + 9 = 543$.`], ans: '543' }
    ] },
  { id: 'co3', area: 'Combinatorics', title: 'Pigeonhole principle and invariants', drills: ['o-php'], lesson: S`
## The pigeonhole principle
!key If more than $n$ objects go into $n$ boxes, some box has at least 2. More generally, $N$ objects in $n$ boxes put at least $\lceil N/n \rceil$ in some box.
The art is choosing the **boxes**: pairs that sum to a target, remainders mod $n$, small regions of a shape.

## Invariants
An invariant is something that never changes while a process runs (a parity, a sum, a colour count). If the start and the target disagree on the invariant, the target is impossible.

## Colouring
Colour a board like a chessboard. Every domino covers one black and one white square. Remove two squares of the same colour and a domino tiling becomes impossible.

## Monovariants
A quantity that only goes one way (always decreases, say) and is a whole number must stop eventually. This proves a process ends.`,
    ex: [
      { q: S`How many numbers must you pick from $\{1, 2, \dots, 20\}$ to be sure two of them add to 21?`, steps: [S`Make boxes of pairs that add to 21: $\{1, 20\}, \{2, 19\}, \dots, \{10, 11\}$. That is 10 boxes.`, S`With 10 numbers you could take one from each box (e.g. 1 to 10) and no two add to 21. So 10 is not enough.`, S`With 11 numbers, two must fall in the same box (pigeonhole), and those two add to 21.`, S`Answer: **11**.`], ans: '11' },
      { q: S`The numbers $1, 2, \dots, 10$ are on a board. Repeatedly, two numbers $a, b$ are rubbed out and $|a - b|$ written instead. Can the last number be 0?`, steps: [S`Look at the parity (odd or even) of the total.`, S`$a + b$ and $|a - b|$ have the same parity (they differ by $2\min(a, b)$). So the parity of the total never changes: it is an invariant.`, S`The starting total is $1 + 2 + \dots + 10 = 55$, which is odd.`, S`So the final number is odd and cannot be 0.`], ans: 'No' }
    ] },
  { id: 'co4', area: 'Combinatorics', title: 'Probability and expected value', drills: ['o-dice'], lesson: S`
## Counting probability
With equally likely outcomes, $P(\text{event}) = \frac{\text{favourable}}{\text{total}}$. Use the counting tools of the other units to find both.

## Complement and multiplication
- $P(\text{at least one}) = 1 - P(\text{none})$.
- For independent events, multiply. For "without replacement", the second probability changes.

## Expected value and linearity
!key $E[X + Y] = E[X] + E[Y]$ **always**, even when $X$ and $Y$ are not independent.
Split a complicated count into a sum of 0/1 "indicator" variables and add their probabilities.

## Waiting times
If each try succeeds with probability $p$, the expected number of tries until the first success is $\frac{1}{p}$.

## Geometric probability
For a point chosen at random in a region, the probability is a ratio of lengths or areas.`,
    ex: [
      { q: S`A permutation of $1, 2, \dots, n$ is chosen at random. What is the expected number of numbers that stay in their own place?`, steps: [S`Let $X_i = 1$ if number $i$ stays in place, 0 otherwise. The total is $X = X_1 + \dots + X_n$.`, S`Number $i$ is equally likely to land in any of the $n$ places, so $P(X_i = 1) = \frac{1}{n}$ and $E[X_i] = \frac{1}{n}$.`, S`By linearity, $E[X] = n \times \frac{1}{n} = 1$.`, S`Surprisingly, the answer is **1** whatever $n$ is.`], ans: '1' },
      { q: S`Three fair dice are rolled. What is the probability that the total is 10?`, steps: [S`Total outcomes: $6^3 = 216$.`, S`Count ordered triples $(a, b, c)$ from 1–6 with sum 10. Put $a' = a - 1$ etc.: $a' + b' + c' = 7$ with each $0 \le \cdot \le 5$.`, S`Stars and bars without the upper limit: $\binom{9}{2} = 36$. Remove cases with some value $\ge 6$: if $a' \ge 6$, then $a'' + b' + c' = 1$: 3 ways, and similarly for $b', c'$: $3 \times 3 = 9$.`, S`So $36 - 9 = 27$ triples, and $P = \frac{27}{216} = \frac{1}{8}$.`], ans: '1/8' }
    ] },
  { id: 'al1', area: 'Algebra', title: 'Clever algebra and factoring identities', drills: ['o-xinv', 'o-sumsq'], lesson: S`
## Identities to know by heart
- $a^2 - b^2 = (a - b)(a + b)$
- $(a + b)^2 = a^2 + 2ab + b^2$, so $a^2 + b^2 = (a + b)^2 - 2ab$
- $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ and $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
- Sophie Germain: $a^4 + 4b^4 = (a^2 + 2b^2 + 2ab)(a^2 + 2b^2 - 2ab)$

!key Before calculating anything big, look for a structure: a difference of squares, a sum you already know, or a substitution that shrinks the problem.

## Using symmetric sums
If you know $x + y$ and $xy$, you know every symmetric expression: $x^2 + y^2$, $x^3 + y^3 = (x + y)^3 - 3xy(x + y)$, and so on.

## Reciprocal tricks
If $x + \frac{1}{x} = t$ then $x^2 + \frac{1}{x^2} = t^2 - 2$ and $x^3 + \frac{1}{x^3} = t^3 - 3t$.`,
    ex: [
      { q: S`Evaluate $2026^2 - 2025 \times 2027$ without a calculator.`, steps: [S`Write $2025 = 2026 - 1$ and $2027 = 2026 + 1$.`, S`Then $2025 \times 2027 = (2026 - 1)(2026 + 1) = 2026^2 - 1$ (difference of squares).`, S`So the expression is $2026^2 - (2026^2 - 1) = 1$.`], ans: '1' },
      { q: S`If $x + \frac{1}{x} = 3$, find $x^3 + \frac{1}{x^3}$.`, steps: [S`Cube both sides: $\left(x + \frac{1}{x}\right)^3 = x^3 + 3x + \frac{3}{x} + \frac{1}{x^3}$.`, S`So $27 = x^3 + \frac{1}{x^3} + 3\left(x + \frac{1}{x}\right) = x^3 + \frac{1}{x^3} + 9$.`, S`Therefore $x^3 + \frac{1}{x^3} = 18$.`], ans: '18' }
    ] },
  { id: 'al2', area: 'Algebra', title: 'Sequences, series and telescoping', drills: ['o-arith', 'o-telesc'], lesson: S`
## Sums you should know
- $1 + 2 + \dots + n = \frac{n(n + 1)}{2}$
- $1^2 + 2^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6}$
- $1^3 + \dots + n^3 = \left(\frac{n(n + 1)}{2}\right)^2$
- $1 + r + \dots + r^{n-1} = \frac{r^n - 1}{r - 1}$

## Telescoping
!key If each term is a difference $f(k) - f(k + 1)$, almost everything cancels and only the ends remain.
Partial fractions create telescopes: $\frac{1}{k(k + 1)} = \frac{1}{k} - \frac{1}{k + 1}$. Rationalising does too: $\frac{1}{\sqrt{k} + \sqrt{k + 1}} = \sqrt{k + 1} - \sqrt{k}$.

## Recursive sequences
Write out the first few terms. Many contest sequences are **periodic**: once a pair of terms repeats, the whole sequence repeats.`,
    ex: [
      { q: S`Find $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dots + \dfrac{1}{99 \times 100}$.`, steps: [S`Split each term: $\frac{1}{k(k + 1)} = \frac{1}{k} - \frac{1}{k + 1}$ (check: $\frac{(k + 1) - k}{k(k + 1)}$).`, S`The sum becomes $\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \dots + \left(\frac{1}{99} - \frac{1}{100}\right)$.`, S`Every middle term cancels with its neighbour. Only $1 - \frac{1}{100}$ is left.`, S`Answer: $\frac{99}{100}$.`], ans: '99/100' },
      { q: S`$a_1 = 2$ and $a_{n+1} = \dfrac{1}{1 - a_n}$. Find $a_{2026}$.`, steps: [S`$a_2 = \frac{1}{1 - 2} = -1$, $a_3 = \frac{1}{1 - (-1)} = \frac{1}{2}$, $a_4 = \frac{1}{1 - \frac{1}{2}} = 2$.`, S`$a_4 = a_1$, so the sequence repeats with period 3: $2, -1, \frac{1}{2}, 2, -1, \frac{1}{2}, \dots$`, S`$2026 = 3 \times 675 + 1$, so $a_{2026}$ is in the same place as $a_1$.`, S`$a_{2026} = 2$.`], ans: '2' }
    ] },
  { id: 'al3', area: 'Algebra', title: "Polynomials and Vieta's formulas", drills: ['o-vieta'], lesson: S`
## Vieta's formulas
For $ax^2 + bx + c$ with roots $\alpha, \beta$: $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$.
For $ax^3 + bx^2 + cx + d$ with roots $\alpha, \beta, \gamma$:
$\alpha + \beta + \gamma = -\frac{b}{a}, \quad \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}, \quad \alpha\beta\gamma = -\frac{d}{a}$.
!key You almost never need the roots themselves. Write what you want in terms of these symmetric sums.

## Useful conversions
- $\alpha^2 + \beta^2 + \gamma^2 = (\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha)$
- $\frac{1}{\alpha} + \frac{1}{\beta} + \frac{1}{\gamma} = \frac{\alpha\beta + \beta\gamma + \gamma\alpha}{\alpha\beta\gamma}$

## Remainders and roots
- The remainder of $p(x)$ on division by $x - a$ is $p(a)$.
- An integer root of a polynomial with integer coefficients divides the constant term.`,
    ex: [
      { q: S`$\alpha$ and $\beta$ are the roots of $x^2 - 5x + 3 = 0$. Find $\alpha^2 + \beta^2$.`, steps: [S`Vieta: $\alpha + \beta = 5$, $\alpha\beta = 3$.`, S`$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$.`, S`$= 25 - 6 = 19$.`], ans: '19' },
      { q: S`Find the remainder when $x^{100}$ is divided by $x^2 - 1$.`, steps: [S`The remainder has degree less than 2: write $x^{100} = (x^2 - 1)q(x) + ax + b$.`, S`Put $x = 1$: $1 = a + b$. Put $x = -1$: $1 = -a + b$.`, S`Adding: $b = 1$, so $a = 0$.`, S`The remainder is **1**.`], ans: '1' }
    ] },
  { id: 'al4', area: 'Algebra', title: 'Inequalities: AM–GM and friends', drills: ['o-amgm'], lesson: S`
## Squares are never negative
Every inequality proof can fall back on $(\text{something})^2 \ge 0$. For example $(a - b)^2 \ge 0$ gives $a^2 + b^2 \ge 2ab$.

## AM–GM
!key For non-negative numbers, the arithmetic mean is at least the geometric mean: $\frac{a_1 + \dots + a_n}{n} \ge \sqrt[n]{a_1 \cdots a_n}$, with equality exactly when all the numbers are equal.
Use it to find minimum values: make the **product** constant, then the sum is smallest when the terms are equal.

## The mean chain
$\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2} \ge \sqrt{ab} \ge \frac{2}{\frac{1}{a} + \frac{1}{b}}$ (QM ≥ AM ≥ GM ≥ HM).

## Cauchy–Schwarz (simple form)
$(a_1^2 + a_2^2)(b_1^2 + b_2^2) \ge (a_1b_1 + a_2b_2)^2$.

## Writing an inequality proof
State the inequality you use, apply it, then **state when equality holds** — this shows the bound is the best possible.`,
    ex: [
      { q: S`Find the minimum of $x + \dfrac{4}{x}$ for $x > 0$.`, steps: [S`The product $x \times \frac{4}{x} = 4$ is constant, so AM–GM fits.`, S`$\frac{x + \frac{4}{x}}{2} \ge \sqrt{x \cdot \frac{4}{x}} = 2$, so $x + \frac{4}{x} \ge 4$.`, S`Equality when $x = \frac{4}{x}$, i.e. $x = 2$, and then the value is $2 + 2 = 4$.`, S`Minimum: **4**.`], ans: '4' },
      { q: S`Prove that $a^2 + b^2 + c^2 \ge ab + bc + ca$ for all real $a, b, c$.`, steps: [S`Start from three squares: $(a - b)^2 + (b - c)^2 + (c - a)^2 \ge 0$.`, S`Expand: $2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca \ge 0$.`, S`Divide by 2 and rearrange: $a^2 + b^2 + c^2 \ge ab + bc + ca$.`, S`Equality when all three squares are 0, i.e. $a = b = c$. $\blacksquare$`], ans: 'Proved' }
    ] },
  { id: 'al5', area: 'Algebra', title: 'Functional equations', drills: [], lesson: S`
## What is being asked
A functional equation asks for **every** function satisfying a rule, such as $f(x + y) = f(x) + f(y)$. You must (1) find the answer and (2) prove nothing else works.

## The standard first moves
- Substitute $x = 0$, $y = 0$, $x = y$, $y = -x$, $y = 1$.
- Swap $x$ and $y$ and compare.
- Substitute $x \to 1 - x$ or $x \to \frac{1}{x}$ to get a **second equation**, then solve the pair like simultaneous equations.

!key Always **check** your answer in the original equation at the end. Many marks are lost by skipping the check.

## Over the integers
If $f(n + 1) - f(n)$ is known, add up the differences (telescoping). If $f(x + y) = f(x) + f(y)$ on integers, then $f(n) = nf(1)$.`,
    ex: [
      { q: S`$f(x) + 2f(1 - x) = x^2$ for all real $x$. Find $f(2)$.`, steps: [S`Replace $x$ by $1 - x$: $f(1 - x) + 2f(x) = (1 - x)^2$.`, S`Put $x = 2$ in both: $f(2) + 2f(-1) = 4$ and $f(-1) + 2f(2) = 1$.`, S`From the second, $f(-1) = 1 - 2f(2)$. Substitute: $f(2) + 2 - 4f(2) = 4$.`, S`$-3f(2) = 2$, so $f(2) = -\frac{2}{3}$.`], ans: '-2/3' },
      { q: S`Find all $f: \mathbb{Z} \to \mathbb{Z}$ with $f(x + y) = f(x) + f(y) + 1$ and $f(1) = 2$.`, steps: [S`The "+1" is annoying. Let $g(x) = f(x) + 1$. Then $g(x + y) - 1 = g(x) - 1 + g(y) - 1 + 1$, i.e. $g(x + y) = g(x) + g(y)$.`, S`$g(1) = 3$. By induction $g(n) = 3n$ for positive $n$; $g(0) = 0$ (put $x = y = 0$); $g(-n) = -g(n)$ (put $y = -x$).`, S`So $g(n) = 3n$ for all integers, and $f(n) = 3n - 1$.`, S`Check: $3(x + y) - 1 = (3x - 1) + (3y - 1) + 1$ ✓.`], ans: 'f(n) = 3n − 1' }
    ] },
  { id: 'ge1', area: 'Geometry', title: 'Angle chasing and circle theorems', drills: ['o-polygon'], lesson: S`
## Basic facts
- Angles on a straight line sum to 180°; around a point to 360°.
- Triangle: angles sum to 180°. The exterior angle equals the sum of the two opposite interior angles.
- Parallel lines: alternate angles are equal, corresponding angles are equal, co-interior angles sum to 180°.
- Isosceles triangle: the base angles are equal.

## Polygons
Interior angles of an $n$-gon sum to $(n - 2) \times 180°$. A regular $n$-gon has exterior angle $\frac{360°}{n}$.

## Circle theorems
- Angle at the centre is twice the angle at the circumference.
- Angles in the same segment are equal; the angle in a semicircle is 90°.
- Opposite angles of a cyclic quadrilateral sum to 180°.
- Tangent ⟂ radius; two tangents from a point are equal; alternate segment theorem.

!key Label every unknown angle with a letter, write each fact as an equation, and keep going until the target appears.`,
    ex: [
      { q: S`In triangle $ABC$, $AB = AC$ and $\angle A = 40°$. The bisector of $\angle B$ meets $AC$ at $D$. Find $\angle ADB$.`, steps: [S`Isosceles: $\angle B = \angle C = \frac{180° - 40°}{2} = 70°$.`, S`$BD$ bisects $\angle B$, so $\angle ABD = 35°$.`, S`In triangle $ABD$: $\angle ADB = 180° - 40° - 35° = 105°$.`], ans: '105°' },
      { q: S`What is the angle at each point of a regular five-pointed star (pentagram)?`, steps: [S`The inner pentagon is regular, with interior angles $\frac{(5 - 2) \times 180°}{5} = 108°$.`, S`Each point is a small isosceles triangle on a side of the pentagon. Its base angles are exterior angles of the pentagon: $180° - 108° = 72°$.`, S`Tip angle $= 180° - 72° - 72° = 36°$.`], ans: '36°' }
    ] },
  { id: 'ge2', area: 'Geometry', title: 'Lengths, areas and similarity', drills: ['o-heron', 'o-triples'], lesson: S`
## Pythagorean triples
Know $3, 4, 5$; $5, 12, 13$; $8, 15, 17$; $7, 24, 25$; $20, 21, 29$ and their multiples. They make "nice" answers.

## Area formulas
- Triangle: $\frac{1}{2}bh = \frac{1}{2}ab\sin C$.
- Heron: with $s = \frac{a + b + c}{2}$, area $= \sqrt{s(s - a)(s - b)(s - c)}$.
- Coordinates (shoelace): for vertices $(x_1, y_1), \dots, (x_n, y_n)$, area $= \frac{1}{2}\left|\sum (x_iy_{i+1} - x_{i+1}y_i)\right|$.

## Ratios
!key Triangles with the same height have areas in the ratio of their bases. Similar figures with length ratio $k$ have area ratio $k^2$ and volume ratio $k^3$.

## Equilateral triangle
Side $s$: height $\frac{\sqrt{3}}{2}s$, area $\frac{\sqrt{3}}{4}s^2$.`,
    ex: [
      { q: S`Find the area of a triangle with sides 13, 14 and 15.`, steps: [S`Semi-perimeter $s = \frac{13 + 14 + 15}{2} = 21$.`, S`Heron: $\sqrt{21 \times 8 \times 7 \times 6}$.`, S`$21 \times 8 \times 7 \times 6 = 7056 = 84^2$.`, S`Area $= 84$.`], ans: '84' },
      { q: S`$D$ is on side $BC$ of triangle $ABC$ with $BD : DC = 2 : 3$. The area of $ABC$ is 50. Find the area of $ABD$.`, steps: [S`Triangles $ABD$ and $ABC$ share the vertex $A$, so they have the same height from $A$ to line $BC$.`, S`So their areas are in the ratio of their bases: $BD : BC = 2 : 5$.`, S`Area $ABD = \frac{2}{5} \times 50 = 20$.`], ans: '20' }
    ] },
  { id: 'ge3', area: 'Geometry', title: 'Power of a point and cyclic quadrilaterals', drills: ['o-power'], lesson: S`
## Power of a point
!key For a point $P$ and a circle, every line through $P$ meeting the circle at $A$ and $B$ gives the **same** product $PA \times PB$.
- Two chords crossing inside at $P$: $PA \times PB = PC \times PD$.
- Two secants from an outside point: $PA \times PB = PC \times PD$ (lengths measured from $P$).
- Tangent from outside: $PT^2 = PA \times PB$.

## Proving four points are concyclic
Four points lie on a circle if any of these hold: opposite angles sum to 180°; two angles subtending the same segment are equal; or $PA \cdot PB = PC \cdot PD$ for crossing lines.

## Ptolemy's theorem
In a cyclic quadrilateral $ABCD$: $AC \cdot BD = AB \cdot CD + AD \cdot BC$.`,
    ex: [
      { q: S`Chords $AB$ and $CD$ meet at $P$ inside a circle. $AP = 4$, $PB = 6$, $CP = 3$. Find $PD$.`, steps: [S`Intersecting chords: $AP \times PB = CP \times PD$.`, S`$4 \times 6 = 3 \times PD$.`, S`$PD = 8$.`], ans: '8' },
      { q: S`From $P$, a tangent of length 6 touches a circle. A line from $P$ cuts the circle at $A$ and $B$ with $PA = 4$. Find $AB$.`, steps: [S`Tangent–secant: $PT^2 = PA \times PB$.`, S`$36 = 4 \times PB$, so $PB = 9$.`, S`$AB = PB - PA = 9 - 4 = 5$.`], ans: '5' }
    ] },
  { id: 'pr1', area: 'Proof', title: 'Writing proofs: contradiction, induction, extremal', drills: [], lesson: S`
## What a proof must do
A proof convinces a sceptical reader that a statement is true **in every case**, using steps that each follow from the last. Examples are not proofs; they are evidence.

## Proof by contradiction
Assume the opposite, follow the logic, and reach something impossible. Classic: $\sqrt{2}$ is irrational; there are infinitely many primes.

## Proof by induction
!key To prove $S(n)$ for all $n \ge 1$: (1) **base case** — check $S(1)$; (2) **inductive step** — assume $S(k)$ and prove $S(k + 1)$. Then it holds for every $n$.

## The extremal principle
Look at the **largest**, **smallest**, or "first" object. Its extreme position often forces the structure you need.

## Writing tips for BMO and Olympiads
- Start with a one-line summary of the idea.
- Define every letter you use.
- Justify each step in words ("since $p$ is prime and divides $ab$, …").
- Check every case, including small and boundary ones.
- End by restating what you proved.`,
    ex: [
      { q: S`Prove that $\sqrt{2}$ is irrational.`, steps: [S`Suppose not: $\sqrt{2} = \frac{a}{b}$ with $a, b$ positive integers and the fraction in lowest terms.`, S`Square: $a^2 = 2b^2$, so $a^2$ is even, hence $a$ is even (an odd number squared is odd). Write $a = 2c$.`, S`Then $4c^2 = 2b^2$, so $b^2 = 2c^2$ and $b$ is even too.`, S`Both $a$ and $b$ are even, contradicting lowest terms. So $\sqrt{2}$ is irrational. $\blacksquare$`], ans: 'Proved' },
      { q: S`Prove that $1 + 3 + 5 + \dots + (2n - 1) = n^2$ for every $n \ge 1$.`, steps: [S`Base case $n = 1$: the left side is $1 = 1^2$ ✓.`, S`Inductive step: assume $1 + 3 + \dots + (2k - 1) = k^2$.`, S`Add the next odd number $2k + 1$: the sum becomes $k^2 + 2k + 1 = (k + 1)^2$, which is the statement for $k + 1$.`, S`By induction it holds for all $n \ge 1$. $\blacksquare$`], ans: 'Proved' }
    ] }
  ];

  /* ---------- the problem bank (original problems) ----------
     [id, unit, level 1–5, statement, answer (null = proof), hint, solution steps (|| separated), options?] */
  const RAW = [
    ['nt1a', 'nt1', 1, S`Which of these numbers is divisible by 9? (A) 12345 (B) 23456 (C) 34569 (D) 45678 (E) 67890`, 'C', S`Add the digits.`, S`Digit sums: 15, 20, 27, 30, 30.||Only 27 is a multiple of 9, so (C) 34569.`, ['A', 'B', 'C', 'D', 'E']],
    ['nt1b', 'nt1', 2, S`What is the smallest positive integer with exactly 6 positive divisors?`, '12', S`6 = 6 × 1 = 3 × 2. What shapes $p^a q^b$ give that?`, S`$(a + 1)(b + 1) = 6$ needs $p^5$ or $p^2q$.||Smallest of each: $2^5 = 32$ and $2^2 \times 3 = 12$.||Answer: 12 (divisors 1, 2, 3, 4, 6, 12).`],
    ['nt1c', 'nt1', 3, S`How many zeros are at the end of $2026!$?`, '505', S`Count the factors of 5, remembering 25, 125 and 625.`, S`$\lfloor 2026/5 \rfloor = 405$, $\lfloor 2026/25 \rfloor = 81$, $\lfloor 2026/125 \rfloor = 16$, $\lfloor 2026/625 \rfloor = 3$.||Total $405 + 81 + 16 + 3 = 505$.`],
    ['nt1d', 'nt1', 3, S`How many integers from 1 to 1000 have an odd number of positive divisors?`, '31', S`Pair each divisor $d$ with $n/d$. When does a divisor pair with itself?`, S`Divisors pair up as $d$ and $n/d$, except when $d = n/d$, i.e. $n = d^2$.||So the count is odd exactly for perfect squares.||Squares up to 1000: $1^2, \dots, 31^2 = 961$ ($32^2 = 1024$ is too big). Answer 31.`],
    ['nt1e', 'nt1', 3, S`Prove that $n^3 - n$ is divisible by 6 for every integer $n$.`, null, S`Factorise.`, S`$n^3 - n = (n - 1)n(n + 1)$, a product of three consecutive integers.||Among any two consecutive integers one is even, so the product is divisible by 2.||Among any three consecutive integers one is a multiple of 3.||2 and 3 are coprime, so the product is divisible by 6. $\blacksquare$`],
    ['nt1f', 'nt1', 2, S`How many positive divisors does $2^3 \times 3^2 \times 5^4$ have?`, '60', S`Use $(a + 1)(b + 1)(c + 1)$.`, S`$(3 + 1)(2 + 1)(4 + 1) = 4 \times 3 \times 5 = 60$.`],
    ['nt2a', 'nt2', 2, S`What is the remainder when $2^{100}$ is divided by 7?`, '2', S`Find a small power of 2 that is 1 mod 7.`, S`$2^3 = 8 \equiv 1 \pmod 7$.||$2^{100} = (2^3)^{33} \times 2 \equiv 1 \times 2 = 2$.`],
    ['nt2b', 'nt2', 4, S`Find the last two digits of $3^{2026}$.`, '29', S`Work mod 100. Find when powers of 3 return to 1.`, S`$3^{10} = 59049 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$.||$2026 = 20 \times 101 + 6$, so $3^{2026} \equiv 3^6 = 729 \equiv 29$.||Last two digits: 29.`],
    ['nt2c', 'nt2', 1, S`What is the remainder when $1 + 2 + 3 + \dots + 100$ is divided by 9?`, '1', S`Find the sum, then its digit sum.`, S`The sum is $\frac{100 \times 101}{2} = 5050$.||Digit sum $5 + 0 + 5 + 0 = 10 \equiv 1 \pmod 9$.`],
    ['nt2d', 'nt2', 4, S`Find the remainder when $2^{2026}$ is divided by 13.`, '10', S`Fermat: $2^{12} \equiv 1 \pmod{13}$.`, S`$2026 = 12 \times 168 + 10$, so $2^{2026} \equiv 2^{10} = 1024$.||$1024 = 13 \times 78 + 10$, so the remainder is 10.`],
    ['nt2e', 'nt2', 4, S`Prove that if $p$ is a prime greater than 3, then $p^2 - 1$ is divisible by 24.`, null, S`$p^2 - 1 = (p - 1)(p + 1)$. Look at divisibility by 8 and by 3 separately.`, S`$p$ is odd, so $p - 1$ and $p + 1$ are consecutive even numbers; one of them is a multiple of 4. So the product is a multiple of $2 \times 4 = 8$.||Of $p - 1, p, p + 1$, one is a multiple of 3; it is not $p$ (a prime above 3), so 3 divides $(p - 1)(p + 1)$.||8 and 3 are coprime, so 24 divides $p^2 - 1$. $\blacksquare$`],
    ['nt2f', 'nt2', 2, S`What is the units digit of $2026^{2026} + 2027^{2027}$?`, '9', S`Only last digits matter: 6 and 7.`, S`Any power of a number ending in 6 ends in 6.||Powers of 7 end 7, 9, 3, 1 (period 4); $2027 \equiv 3 \pmod 4$, so it ends in 3.||$6 + 3 = 9$.`],
    ['nt3a', 'nt3', 1, S`Find the lowest common multiple of 12, 18 and 30.`, '180', S`Take the highest power of each prime.`, S`$12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$, $30 = 2 \cdot 3 \cdot 5$.||LCM $= 2^2 \cdot 3^2 \cdot 5 = 180$.`],
    ['nt3b', 'nt3', 3, S`How many pairs of non-negative integers $(x, y)$ satisfy $3x + 5y = 100$?`, '7', S`$100 - 5y$ must be a multiple of 3.`, S`$100 - 5y \equiv 0 \pmod 3$ means $1 - 2y \equiv 0$, so $y \equiv 2 \pmod 3$.||$y = 2, 5, 8, 11, 14, 17, 20$ (need $5y \le 100$).||That is 7 pairs.`],
    ['nt3c', 'nt3', 2, S`Stamps come in 5p and 8p. What is the largest amount that cannot be made exactly?`, '27', S`Chicken McNugget theorem.`, S`5 and 8 are coprime, so the largest impossible amount is $5 \times 8 - 5 - 8 = 27$.||Check: 28 = 4×5 + 8, 29 = 5 + 3×8, 30 = 6×5, 31 = 3×5 + 2×8, 32 = 4×8, and adding 5s covers everything above.`],
    ['nt3d', 'nt3', 4, S`How many ordered pairs of positive integers $(x, y)$ satisfy $\frac{1}{x} + \frac{1}{y} = \frac{1}{6}$?`, '9', S`Clear fractions, then use Simon's trick.`, S`$6y + 6x = xy$, so $xy - 6x - 6y + 36 = 36$, i.e. $(x - 6)(y - 6) = 36$.||Both factors must be positive (if both were negative, $x < 6$ and $y < 6$ would make $\frac{1}{x} + \frac{1}{y} > \frac{1}{6}$).||36 has 9 positive divisors, giving 9 ordered pairs.`],
    ['nt3e', 'nt3', 3, S`For how many integers $n$ does $n + 3$ divide $n^2 + 9$?`, '12', S`Divide $n^2 + 9$ by $n + 3$.`, S`$n^2 + 9 = (n + 3)(n - 3) + 18$.||So $n + 3$ divides $n^2 + 9$ exactly when it divides 18.||Divisors of 18 (positive and negative): $\pm1, \pm2, \pm3, \pm6, \pm9, \pm18$: 12 values of $n + 3$, so 12 integers $n$.`],
    ['co1a', 'co1', 1, S`How many different arrangements are there of the letters of LEVEL?`, '30', S`Two Ls and two Es.`, S`$\frac{5!}{2!\,2!} = \frac{120}{4} = 30$.`],
    ['co1b', 'co1', 1, S`How many shortest paths are there along grid lines from $(0, 0)$ to $(4, 3)$?`, '35', S`Every path is 4 rights and 3 ups in some order.`, S`Choose which 3 of the 7 moves are "up": $\binom{7}{3} = 35$.`],
    ['co1c', 'co1', 2, S`In how many ways can 5 people sit in a row if Ann and Ben must NOT sit next to each other?`, '72', S`Total minus together.`, S`Total: $5! = 120$.||Together: glue Ann and Ben: $4!$ arrangements × 2 orders $= 48$.||Not together: $120 - 48 = 72$.`],
    ['co1d', 'co1', 2, S`How many rectangles (of any size) are there in a 4 × 4 grid of squares?`, '100', S`A rectangle is fixed by choosing two vertical and two horizontal lines.`, S`A 4 × 4 grid has 5 vertical and 5 horizontal lines.||$\binom{5}{2} \times \binom{5}{2} = 10 \times 10 = 100$.`],
    ['co1e', 'co1', 1, S`How many 4-digit numbers have four different digits?`, '4536', S`Fill the first digit first.`, S`First digit 1–9: 9 choices. Then 9, 8, 7 choices (0 is now allowed).||$9 \times 9 \times 8 \times 7 = 4536$.`],
    ['co2a', 'co2', 2, S`In how many ways can 8 identical sweets be shared among 3 children if each gets at least one?`, '21', S`Stars and bars with every part at least 1.`, S`$\binom{8 - 1}{3 - 1} = \binom{7}{2} = 21$.`],
    ['co2b', 'co2', 2, S`How many solutions in positive integers does $a + b + c + d = 12$ have?`, '165', S`Stars and bars.`, S`$\binom{11}{3} = 165$.`],
    ['co2c', 'co2', 3, S`Four letters are put into four addressed envelopes at random, one per envelope. In how many ways does no letter go in its correct envelope?`, '9', S`Derangements of 4.`, S`$D_4 = 3(D_3 + D_2) = 3(2 + 1) = 9$.||Or by inclusion–exclusion: $24 - 24 + 12 - 4 + 1 = 9$.`],
    ['co2d', 'co2', 4, S`How many subsets of $\{1, 2, \dots, 10\}$ (including the empty set) contain no two consecutive numbers?`, '144', S`Let $a_n$ be the answer for $\{1, \dots, n\}$. Does the subset use $n$ or not?`, S`If it does not use $n$: $a_{n-1}$ ways. If it uses $n$, it cannot use $n - 1$: $a_{n-2}$ ways. So $a_n = a_{n-1} + a_{n-2}$.||$a_1 = 2$, $a_2 = 3$, then 5, 8, 13, 21, 34, 55, 89, 144.||$a_{10} = 144$.`],
    ['co2e', 'co2', 2, S`How many integers from 1 to 1000 are divisible by 3 or by 5?`, '467', S`Inclusion–exclusion with two sets.`, S`$333 + 200 - 66 = 467$ (66 are divisible by 15).`],
    ['co3a', 'co3', 1, S`A drawer has socks in 4 colours. How many must you take, in the dark, to be sure of a matching pair?`, '5', S`Worst case first.`, S`You could take 4 socks of 4 different colours. The 5th must match one of them (pigeonhole). Answer 5.`],
    ['co3b', 'co3', 2, S`At a school of 100 students, what is the largest number $k$ such that we can be sure at least $k$ students share a birth month?`, '9', S`Divide 100 by 12 and round up.`, S`$\lceil 100/12 \rceil = 9$: if every month had at most 8, there would be at most 96 students.||And 9 is achievable as the guaranteed number (e.g. 4 months with 9 and 8 months with 8).`],
    ['co3c', 'co3', 4, S`Prove that in any group of 6 people there are 3 who all know each other or 3 who are all strangers to each other.`, null, S`Fix one person and look at the other five.`, S`Pick person $A$. Of the other 5, by pigeonhole at least 3 are on the same side: all known to $A$, or all strangers to $A$. Say $B, C, D$ all know $A$ (the other case is the same with roles swapped).||If any two of $B, C, D$ know each other, those two with $A$ form 3 mutual acquaintances.||If none of them know each other, $B, C, D$ are 3 mutual strangers.||Either way we are done. $\blacksquare$`],
    ['co3d', 'co3', 3, S`Prove that among any 5 points inside a square of side 2, some two are at most $\sqrt{2}$ apart.`, null, S`Cut the square into 4 small squares.`, S`Split the square into four squares of side 1.||By pigeonhole, two of the 5 points lie in the same small square (or on its boundary).||The farthest apart two points of a unit square can be is its diagonal $\sqrt{2}$. $\blacksquare$`],
    ['co4a', 'co4', 1, S`A fair coin is tossed 4 times. What is the probability of at least one head? Give a fraction.`, '15/16', S`Complement.`, S`$P(\text{no heads}) = \left(\frac{1}{2}\right)^4 = \frac{1}{16}$, so the answer is $1 - \frac{1}{16} = \frac{15}{16}$.`],
    ['co4b', 'co4', 2, S`Two cards are drawn without replacement from a standard 52-card pack. What is the probability both are aces? Give a fraction.`, '1/221', S`Multiply the two probabilities.`, S`$\frac{4}{52} \times \frac{3}{51} = \frac{12}{2652} = \frac{1}{221}$.`],
    ['co4c', 'co4', 2, S`A fair die is rolled until a 6 appears. What is the expected number of rolls?`, '6', S`Each roll succeeds with probability $\frac{1}{6}$.`, S`Waiting time $= \frac{1}{p} = 6$.`],
    ['co4d', 'co4', 3, S`A point is chosen at random inside a square of side 2. What is the probability it is within distance 1 of the centre? Give your answer to 3 s.f.`, '0.785', S`Area of the circle over the area of the square.`, S`The circle of radius 1 fits exactly inside: area $\pi$. Square area 4.||$\frac{\pi}{4} \approx 0.785$.`],
    ['al1a', 'al1', 1, S`$a + b = 7$ and $ab = 10$. Find $a^2 + b^2$.`, '29', S`$(a + b)^2 = a^2 + 2ab + b^2$.`, S`$a^2 + b^2 = 49 - 20 = 29$.`],
    ['al1b', 'al1', 2, S`Evaluate $\dfrac{999^3 + 1}{999^2 - 999 + 1}$.`, '1000', S`Sum of cubes.`, S`$999^3 + 1 = (999 + 1)(999^2 - 999 + 1)$.||So the fraction is $999 + 1 = 1000$.`],
    ['al1c', 'al1', 1, S`$x - y = 3$ and $x^2 - y^2 = 27$. Find $x$.`, '6', S`Difference of squares.`, S`$(x - y)(x + y) = 27$, so $x + y = 9$.||Adding $x - y = 3$: $2x = 12$, $x = 6$.`],
    ['al1d', 'al1', 4, S`Is $4^{545} + 545^4$ prime? Answer Yes or No.`, 'No', S`Sophie Germain identity: $a^4 + 4b^4$.`, S`$4^{545} = 4 \times 4^{544} = 4 \times (4^{136})^4$.||So the number is $a^4 + 4b^4$ with $a = 545$, $b = 4^{136}$, which factorises as $(a^2 + 2b^2 + 2ab)(a^2 + 2b^2 - 2ab)$, both factors greater than 1.||So it is not prime.`],
    ['al1e', 'al1', 3, S`Simplify $\sqrt{7 + 4\sqrt{3}}$ to the form $a + \sqrt{b}$. Give $a + b$.`, '5', S`Try $(a + \sqrt{b})^2 = a^2 + b + 2a\sqrt{b}$.`, S`Need $a^2 + b = 7$ and $2a\sqrt{b} = 4\sqrt{3}$, so $a\sqrt{b} = 2\sqrt{3}$: $a = 2$, $b = 3$ works ($4 + 3 = 7$).||$\sqrt{7 + 4\sqrt{3}} = 2 + \sqrt{3}$, and $a + b = 5$.`],
    ['al2a', 'al2', 1, S`Find the sum of the first 50 odd numbers.`, '2500', S`$1 + 3 + \dots + (2n - 1) = n^2$.`, S`$50^2 = 2500$.`],
    ['al2b', 'al2', 2, S`Find $1^2 + 2^2 + \dots + 10^2$.`, '385', S`$\frac{n(n + 1)(2n + 1)}{6}$.`, S`$\frac{10 \times 11 \times 21}{6} = 385$.`],
    ['al2c', 'al2', 3, S`Find $\displaystyle\sum_{k=1}^{48} \frac{1}{\sqrt{k} + \sqrt{k + 1}}$.`, '6', S`Rationalise each term.`, S`$\frac{1}{\sqrt{k} + \sqrt{k + 1}} = \sqrt{k + 1} - \sqrt{k}$.||The sum telescopes to $\sqrt{49} - \sqrt{1} = 7 - 1 = 6$.`],
    ['al2d', 'al2', 2, S`$F_1 = F_2 = 1$ and $F_{n+2} = F_{n+1} + F_n$. Find $F_{15}$.`, '610', S`Write them out.`, S`1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610.`],
    ['al2e', 'al2', 1, S`Find $1 + 2 + 4 + 8 + \dots + 1024$.`, '2047', S`Geometric series, or notice the pattern $2^n - 1$.`, S`$1024 = 2^{10}$, so the sum is $2^{11} - 1 = 2047$.`],
    ['al3a', 'al3', 2, S`$\alpha, \beta$ are the roots of $x^2 + 3x - 7 = 0$. Find $\alpha^2 + \beta^2$.`, '23', S`Vieta.`, S`$\alpha + \beta = -3$, $\alpha\beta = -7$.||$\alpha^2 + \beta^2 = 9 - 2(-7) = 23$.`],
    ['al3b', 'al3', 3, S`The roots of $x^3 - 6x^2 + kx - 6 = 0$ form an arithmetic progression. Find $k$.`, '11', S`The middle root is the mean of the three.`, S`Sum of roots is 6, so the middle root is 2.||Substitute $x = 2$: $8 - 24 + 2k - 6 = 0$, so $k = 11$.||Check: $x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3)$ ✓.`],
    ['al3c', 'al3', 3, S`Find the sum of the squares of the roots of $x^3 - 2x^2 - 5x + 6 = 0$.`, '14', S`$(\sum\alpha)^2 - 2\sum\alpha\beta$.`, S`$\sum\alpha = 2$, $\sum\alpha\beta = -5$.||$4 - 2(-5) = 14$.`],
    ['al3d', 'al3', 2, S`Find the product of the roots of $2x^2 - 8x + 5 = 0$.`, '2.5', S`$\frac{c}{a}$.`, S`$\frac{5}{2} = 2.5$.`],
    ['al4a', 'al4', 2, S`$x + y = 10$ with $x, y$ real. Find the maximum of $xy$.`, '25', S`AM–GM, or complete the square.`, S`$xy \le \left(\frac{x + y}{2}\right)^2 = 25$, equality at $x = y = 5$.`],
    ['al4b', 'al4', 3, S`Find the minimum of $x^2 + \dfrac{16}{x^2}$ for $x \ne 0$.`, '8', S`The product of the two terms is constant.`, S`AM–GM: $x^2 + \frac{16}{x^2} \ge 2\sqrt{16} = 8$, equality at $x^2 = 4$.`],
    ['al4c', 'al4', 3, S`$a, b, c > 0$ and $abc = 1$. Find the minimum of $a + b + c$.`, '3', S`AM–GM on three numbers.`, S`$\frac{a + b + c}{3} \ge \sqrt[3]{abc} = 1$, so $a + b + c \ge 3$, equality at $a = b = c = 1$.`],
    ['al4d', 'al4', 4, S`Prove that $(a + b)(b + c)(c + a) \ge 8abc$ for positive $a, b, c$.`, null, S`AM–GM on each bracket.`, S`$a + b \ge 2\sqrt{ab}$, $b + c \ge 2\sqrt{bc}$, $c + a \ge 2\sqrt{ca}$ (AM–GM).||All are positive, so multiply: $(a + b)(b + c)(c + a) \ge 8\sqrt{a^2b^2c^2} = 8abc$.||Equality when $a = b = c$. $\blacksquare$`],
    ['al4e', 'al4', 5, S`$x, y > 0$ and $x + y = 1$. Find the minimum of $\left(x + \frac{1}{x}\right)^2 + \left(y + \frac{1}{y}\right)^2$.`, '12.5', S`QM ≥ AM, then use $\frac{1}{x} + \frac{1}{y} \ge 4$.`, S`QM–AM: $u^2 + v^2 \ge \frac{(u + v)^2}{2}$ with $u + v = 1 + \frac{1}{x} + \frac{1}{y}$.||$\frac{1}{x} + \frac{1}{y} = \frac{x + y}{xy} = \frac{1}{xy} \ge 4$ since $xy \le \frac{1}{4}$.||So the sum is at least $\frac{(1 + 4)^2}{2} = 12.5$, with equality at $x = y = \frac{1}{2}$.`],
    ['al5a', 'al5', 3, S`$f(x) + 2f\left(\frac{1}{x}\right) = 3x$ for all $x \ne 0$. Find $f(2)$.`, '-1', S`Replace $x$ by $\frac{1}{x}$ to get a second equation.`, S`$x = 2$: $f(2) + 2f(\tfrac{1}{2}) = 6$. $x = \frac{1}{2}$: $f(\tfrac{1}{2}) + 2f(2) = 1.5$.||From the second, $f(\tfrac{1}{2}) = 1.5 - 2f(2)$. Substitute: $f(2) + 3 - 4f(2) = 6$.||$f(2) = -1$.`],
    ['al5b', 'al5', 2, S`$f(0) = 0$ and $f(n + 1) = f(n) + 2n + 1$ for all $n \ge 0$. Find $f(10)$.`, '100', S`Compute a few values.`, S`$f(1) = 1$, $f(2) = 4$, $f(3) = 9$: it looks like $n^2$, and $(n + 1)^2 = n^2 + 2n + 1$ confirms it by induction.||$f(10) = 100$.`],
    ['al5c', 'al5', 2, S`$f(x + y) = f(x)f(y)$ for all reals, and $f(1) = 3$. Find $f(4)$.`, '81', S`$f(2) = f(1 + 1)$.`, S`$f(2) = 9$, $f(4) = f(2)^2 = 81$.`],
    ['al5d', 'al5', 5, S`Find all functions $f: \mathbb{R} \to \mathbb{R}$ with $f(x)f(y) - f(xy) = x + y$ for all real $x, y$.`, null, S`Start with $x = y = 0$, then $y = 0$.`, S`$x = y = 0$: $f(0)^2 - f(0) = 0$, so $f(0) = 0$ or $1$.||$y = 0$: $f(x)f(0) - f(0) = x$. If $f(0) = 0$ this says $0 = x$ for all $x$, impossible. So $f(0) = 1$ and $f(x) - 1 = x$, i.e. $f(x) = x + 1$.||Check: $(x + 1)(y + 1) - (xy + 1) = x + y$ ✓. The only solution is $f(x) = x + 1$.`],
    ['ge1a', 'ge1', 1, S`Find the interior angle of a regular 12-sided polygon, in degrees.`, '150', S`Exterior angle first.`, S`Exterior $= 360 \div 12 = 30$, interior $= 180 - 30 = 150$.`],
    ['ge1b', 'ge1', 1, S`Each exterior angle of a regular polygon is 24°. How many sides does it have?`, '15', S`Exterior angles sum to 360°.`, S`$360 \div 24 = 15$.`],
    ['ge1c', 'ge1', 2, S`$ABCD$ is a cyclic quadrilateral with $\angle A = 3x$ and $\angle C = 2x + 30$ (degrees). Find $\angle A$.`, '90', S`Opposite angles.`, S`$3x + 2x + 30 = 180$, so $x = 30$ and $\angle A = 90$.`],
    ['ge1d', 'ge1', 1, S`The angles of a triangle are in the ratio $2 : 3 : 4$. Find the largest angle, in degrees.`, '80', S`9 parts make 180°.`, S`One part is $20°$, so the largest is $80°$.`],
    ['ge2a', 'ge2', 1, S`A right-angled triangle has legs 20 and 21. Find its area.`, '210', S`Half base times height.`, S`$\frac{1}{2} \times 20 \times 21 = 210$ (its hypotenuse is 29).`],
    ['ge2b', 'ge2', 2, S`A square is drawn inside a circle of radius 5 with all four corners on the circle. Find the square's area.`, '50', S`The diagonal is a diameter.`, S`Diagonal 10, so area $= \frac{10^2}{2} = 50$.`],
    ['ge2c', 'ge2', 2, S`Find the area of the quadrilateral with vertices $(0, 0), (4, 0), (5, 3), (1, 4)$.`, '14.5', S`Shoelace formula.`, S`$\frac{1}{2}|0\cdot0 - 4\cdot0 + 4\cdot3 - 5\cdot0 + 5\cdot4 - 1\cdot3 + 1\cdot0 - 0\cdot4| = \frac{1}{2}(12 + 17) = 14.5$.`],
    ['ge2d', 'ge2', 2, S`An equilateral triangle has side 6. Its area is $a\sqrt{3}$. Find $a$.`, '9', S`$\frac{\sqrt{3}}{4}s^2$.`, S`$\frac{\sqrt{3}}{4} \times 36 = 9\sqrt{3}$.`],
    ['ge2e', 'ge2', 2, S`Two similar triangles have corresponding sides in the ratio $2 : 5$. The smaller has area 12. Find the larger area.`, '75', S`Area ratio is the square of the length ratio.`, S`$12 \times \frac{25}{4} = 75$.`],
    ['ge3a', 'ge3', 2, S`Chords $AB$ and $CD$ meet at $P$. $AP = 5$, $PB = 8$, $CP = 4$. Find $PD$.`, '10', S`Intersecting chords.`, S`$5 \times 8 = 4 \times PD$, so $PD = 10$.`],
    ['ge3b', 'ge3', 2, S`A point is 13 cm from the centre of a circle of radius 5 cm. Find the length of a tangent from the point.`, '12', S`Tangent ⟂ radius.`, S`$\sqrt{13^2 - 5^2} = 12$.`],
    ['ge3c', 'ge3', 3, S`A line from $P$ meets a circle at $A$ then $B$, with $PA = 3$ and $AB = 9$. Find the length of a tangent from $P$.`, '6', S`$PT^2 = PA \times PB$.`, S`$PB = 12$, so $PT^2 = 36$ and $PT = 6$.`],
    ['ge3d', 'ge3', 3, S`Chords meet at $P$ with $AP = x$, $PB = x + 5$, $CP = 6$, $PD = 4$. Find $x$.`, '3', S`Intersecting chords give a quadratic.`, S`$x(x + 5) = 24$, so $x^2 + 5x - 24 = 0$, $(x + 8)(x - 3) = 0$.||Length is positive: $x = 3$.`],
    ['pr1a', 'pr1', 3, S`Prove that there are infinitely many prime numbers.`, null, S`Assume there are finitely many and build a new number from them.`, S`Suppose the primes are only $p_1, \dots, p_k$. Let $N = p_1p_2\cdots p_k + 1$.||$N > 1$, so it has a prime factor $q$. But dividing $N$ by any $p_i$ leaves remainder 1, so $q$ is not any $p_i$.||This contradicts the list being complete. $\blacksquare$`],
    ['pr1b', 'pr1', 3, S`Prove by induction that $7^n - 1$ is divisible by 6 for every $n \ge 1$.`, null, S`$7^{k+1} - 1 = 7(7^k - 1) + 6$.`, S`Base: $7 - 1 = 6$ ✓.||Assume $6 \mid 7^k - 1$. Then $7^{k+1} - 1 = 7(7^k - 1) + 6$, a sum of two multiples of 6.||By induction the result holds for all $n \ge 1$. $\blacksquare$`],
    ['pr1c', 'pr1', 4, S`Prove that if $n + 1$ numbers are chosen from $\{1, 2, \dots, 2n\}$, two of them are coprime.`, null, S`Consecutive numbers are coprime.`, S`Split $\{1, \dots, 2n\}$ into $n$ pairs $\{1, 2\}, \{3, 4\}, \dots, \{2n - 1, 2n\}$.||Choosing $n + 1$ numbers, two lie in the same pair (pigeonhole), so they are consecutive.||Consecutive integers have gcd 1 (any common divisor divides their difference, 1). $\blacksquare$`],
    ['pr1d', 'pr1', 2, S`Prove that $n^2 + n$ is even for every integer $n$.`, null, S`Factorise.`, S`$n^2 + n = n(n + 1)$, the product of two consecutive integers.||One of them is even, so the product is even. $\blacksquare$`]
  ];
  const PROBS = RAW.map(r => ({ id: r[0], u: r[1], lv: r[2], q: r[3], a: r[4], hint: r[5], sol: r[6].split('||'), o: r[7] || null }));

  window.OLY = { COMPS, UNITS, PROBS };
})();
