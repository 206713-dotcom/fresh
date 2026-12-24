// Vertex Maths v2 contest problems: olympiad (BMO, USA(J)MO, IMO proofs) and Euclid. Original problems in the style of each contest.
// Format and rules: tools/PROBLEMS.md. Check with: node tools/check-problems.mjs
export const PROBLEMS_OLYMPIAD = [
  // ───────────────────────────────────────────── British Mathematical Olympiad
  {
    id: 'ol-bmo-twelve-divides',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'number', topicId: 'nt-modular',
    level: 'Warm-up', format: 'integer',
    title: 'Two neighbours and twelve',
    prompt: 'Determine the number of integers n with 1 ≤ n ≤ 2026 for which (n + 1)(n + 2) is divisible by 12.',
    answer: 675,
    hints: ['12 = 3 × 4 with 3 and 4 coprime, so deal with each factor separately.', 'Of two consecutive numbers exactly one is even. When is their product divisible by 4?'],
    solution: [
      'Since 3 and 4 are coprime, 12 divides (n + 1)(n + 2) exactly when both 3 and 4 do.',
      'Divisibility by 3: as 3 is prime, it must divide n + 1 or n + 2. This happens exactly when n ≢ 0 (mod 3).',
      'Divisibility by 4: one of n + 1 and n + 2 is odd, so every factor of 2 comes from the other one. Hence 4 must divide n + 1 or n + 2, which happens exactly when n ≡ 3 or n ≡ 2 (mod 4).',
      'Modulo 12, the residues with n ≡ 2 or 3 (mod 4) are 2, 3, 6, 7, 10, 11; removing the multiples of 3 leaves 2, 7, 10, 11, so four residues in every twelve. Since 2026 = 12 × 168 + 10, the numbers 1 to 2016 contain 168 × 4 = 672 good values, and 2017 to 2026 (residues 1 to 10) contain three more, with residues 2, 7 and 10. The answer is 675.'
    ]
  },
  {
    id: 'ol-bmo-powers-of-two-pile',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'combinatorics', topicId: 'co-games',
    level: 'Warm-up', format: 'proof',
    title: 'Taking powers of two',
    prompt: 'A pile contains n ≥ 1 stones. Two players move alternately; a move removes 1, 2, 4, 8, … stones (any power of 2 that is no more than the number of stones left). The player who takes the last stone wins. Prove that the first player has a winning strategy if and only if n is not a multiple of 3.',
    hints: ['No power of 2 is a multiple of 3. What does that say about moves from a pile whose size is a multiple of 3?', 'From a pile whose size is not a multiple of 3, can you always reach a multiple of 3 in one move?'],
    solution: [
      'Call a pile size safe if it is a multiple of 3 (0 included). We show: (a) from a safe size n ≥ 3, every move leads to an unsafe size; (b) from an unsafe size, some move leads to a safe size.',
      '(a) A power of 2 has no factor 3. So if 3 divides n and we remove 2<sup>k</sup> stones, the new size n − 2<sup>k</sup> is not a multiple of 3. (b) If n ≡ 1 (mod 3), remove 1 stone; if n ≡ 2 (mod 3), then n ≥ 2 and we may remove 2 stones. Either way the new size is a multiple of 3.',
      'If n is not a multiple of 3, the first player uses (b) on every turn and so always hands the opponent a safe size. By (a) the opponent can never leave a safe size, in particular never 0, so the opponent never takes the last stone. The pile shrinks every turn, so the game ends, and the first player takes the last stone.',
      'If n is a multiple of 3, the roles swap: by (a) the first player must leave an unsafe size, and the second player then follows the strategy above and wins. So the first player wins exactly when 3 does not divide n.'
    ]
  },
  {
    id: 'ol-bmo-spaced-subsets',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'combinatorics', topicId: 'co-recursion',
    level: 'Intermediate', format: 'integer',
    title: 'Keep your distance',
    prompt: 'How many subsets of {1, 2, …, 12}, including the empty set, contain no two numbers that differ by 1 or by 2?',
    answer: 129,
    hints: ['Let f(n) be the number of such subsets of {1, 2, …, n}. Split according to whether n is in the subset.', 'If n is chosen, then n − 1 and n − 2 are not.'],
    solution: [
      'Call a subset good if no two of its elements differ by 1 or 2, and let f(n) be the number of good subsets of {1, …, n}. The good subsets that do not contain n are exactly the good subsets of {1, …, n − 1}: there are f(n − 1) of them.',
      'A good subset containing n cannot contain n − 1 or n − 2, so removing n leaves a good subset of {1, …, n − 3}. Conversely, adding n to any good subset of {1, …, n − 3} gives a good subset, as its other elements are at most n − 3. So there are f(n − 3) of these, and f(n) = f(n − 1) + f(n − 3) for n ≥ 3.',
      'Starting from f(0) = 1, f(1) = 2 and f(2) = 3 (the sets ∅, {1}, {2}), the values f(0), …, f(12) are 1, 2, 3, 4, 6, 9, 13, 19, 28, 41, 60, 88, 129.',
      'The answer is 129.'
    ]
  },
  {
    id: 'ol-bmo-no-doubles',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'combinatorics', topicId: 'co-pigeonhole',
    level: 'Intermediate', format: 'integer',
    title: 'Nobody twice another',
    prompt: 'What is the largest possible number of elements of a subset S of {1, 2, …, 30} in which no element is exactly twice another element?',
    answer: 20,
    hints: ['Write every number as 2<sup>k</sup> × m with m odd, and group the numbers with the same odd part m into chains m, 2m, 4m, ….', 'Two neighbours in a chain cannot both be chosen. How many elements can you take from a chain of length L?'],
    solution: [
      'Write each number as 2<sup>k</sup>m with m odd. The numbers with the same m form a chain m, 2m, 4m, …, and if x = 2y then x and y lie in the same chain as neighbours. So the condition says exactly that S never contains two neighbours of a chain.',
      'The chains in {1, …, 30} are: 1, 2, 4, 8, 16 (length 5); 3, 6, 12, 24 (length 4); 5, 10, 20 and 7, 14, 28 (length 3); 9, 18 and 11, 22 and 13, 26 and 15, 30 (length 2); and the seven odd numbers 17, 19, …, 29 on their own.',
      'From a chain of length L we can take at most ⌈L/2⌉ elements: cut the chain into ⌈L/2⌉ blocks of at most two neighbours, and by the pigeonhole principle more elements would put two into one block. Taking the 1st, 3rd, 5th, … elements reaches ⌈L/2⌉.',
      'So |S| ≤ 3 + 2 + 2 + 2 + 1 + 1 + 1 + 1 + 7 = 20, and taking every other element of every chain gives the valid set {1, 4, 16, 3, 12, 5, 20, 7, 28, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29} of size 20. The answer is 20.'
    ]
  },
  {
    id: 'ol-bmo-plus-nine-square',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'number', topicId: 'nt-diophantine',
    level: 'Intermediate', format: 'proof',
    title: 'Plus nine makes a square',
    prompt: 'Find all integers n for which n(n + 1)<sup>2</sup>(n + 2) + 9 is a perfect square, and prove that there are no others.',
    hints: ['Pair the factors: n(n + 2) and (n + 1)<sup>2</sup> differ by 1.', 'With t = n<sup>2</sup> + 2n the expression is t<sup>2</sup> + t + 9. For large t it lies strictly between two consecutive squares.'],
    solution: [
      'The answer is n ∈ {−4, −2, −1, 0, 2}.',
      'Let t = n(n + 2) = n<sup>2</sup> + 2n. Then (n + 1)<sup>2</sup> = t + 1, so the expression is E = t(t + 1) + 9 = t<sup>2</sup> + t + 9. Also t = (n + 1)<sup>2</sup> − 1, so t ≥ −1 and t + 1 is a perfect square.',
      'If t ≥ 9, then t<sup>2</sup> &lt; t<sup>2</sup> + t + 9 &lt; t<sup>2</sup> + 2t + 1 = (t + 1)<sup>2</sup>, the second inequality being t + 9 &lt; 2t + 1, that is t &gt; 8. So E lies strictly between consecutive squares and is not a square.',
      'If −1 ≤ t ≤ 8, then since t + 1 is a square, t ∈ {−1, 0, 3, 8}, giving E = 9, 9, 21, 81. So t = 3 fails, while t = −1, 0, 8 give the squares 3<sup>2</sup>, 3<sup>2</sup>, 9<sup>2</sup>.',
      't = −1 means (n + 1)<sup>2</sup> = 0, so n = −1; t = 0 means (n + 1)<sup>2</sup> = 1, so n = 0 or −2; t = 8 means (n + 1)<sup>2</sup> = 9, so n = 2 or −4. These five integers are exactly the solutions.'
    ]
  },
  {
    id: 'ol-bmo-cubes-over-products',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'algebra', topicId: 'al-inequalities',
    level: 'Intermediate', format: 'proof',
    title: 'Cubes over products',
    prompt: 'Let x, y and z be positive real numbers. Prove that x<sup>3</sup>/(yz) + y<sup>3</sup>/(zx) + z<sup>3</sup>/(xy) ≥ x + y + z, and determine when equality holds.',
    hints: ['Multiply both sides by xyz.', 'Show that x<sup>4</sup> + y<sup>4</sup> + z<sup>4</sup> ≥ x<sup>2</sup>y<sup>2</sup> + y<sup>2</sup>z<sup>2</sup> + z<sup>2</sup>x<sup>2</sup> ≥ xyz(x + y + z) by using p<sup>2</sup> + q<sup>2</sup> + r<sup>2</sup> ≥ pq + qr + rp twice.'],
    solution: [
      'Multiplying by xyz &gt; 0, the inequality is equivalent to x<sup>4</sup> + y<sup>4</sup> + z<sup>4</sup> ≥ xyz(x + y + z).',
      'For all real p, q, r we have p<sup>2</sup> + q<sup>2</sup> + r<sup>2</sup> ≥ pq + qr + rp, because twice the difference is (p − q)<sup>2</sup> + (q − r)<sup>2</sup> + (r − p)<sup>2</sup> ≥ 0; equality holds only when p = q = r.',
      'With p = x<sup>2</sup>, q = y<sup>2</sup>, r = z<sup>2</sup> this gives x<sup>4</sup> + y<sup>4</sup> + z<sup>4</sup> ≥ x<sup>2</sup>y<sup>2</sup> + y<sup>2</sup>z<sup>2</sup> + z<sup>2</sup>x<sup>2</sup>. With p = xy, q = yz, r = zx it gives x<sup>2</sup>y<sup>2</sup> + y<sup>2</sup>z<sup>2</sup> + z<sup>2</sup>x<sup>2</sup> ≥ xy · yz + yz · zx + zx · xy = xyz(x + y + z).',
      'Chaining the two inequalities proves the result. Equality in the first needs x<sup>2</sup> = y<sup>2</sup> = z<sup>2</sup>, so x = y = z as all are positive; and when x = y = z both sides equal 3x. So equality holds exactly when x = y = z.'
    ]
  },
  {
    id: 'ol-bmo-tangent-ratio',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'geometry', topicId: 'ge-similarity',
    level: 'Intermediate', format: 'proof',
    title: 'Where the tangent lands',
    prompt: 'Let ABC be a triangle with AB &lt; AC, and let Γ be its circumcircle. The tangent to Γ at A meets the line BC at T. Prove that TB/TC = AB<sup>2</sup>/AC<sup>2</sup>.',
    figure: {view: [-5.775, 3.5, -3.5, 3.5], equal: true, items: [{circle: [[0, 0], 3], color: 'green', label: '$\\Gamma$', anchor: 'ne'}, {poly: [[-2.298, 1.928], [-2.598, -1.5], [2.598, -1.5]], color: 'blue'}, {seg: [[-5.175, -1.5], [-1.665, 2.683]], color: 'yellow'}, {seg: [[-5.175, -1.5], [-2.598, -1.5]], color: 'white'}, {point: [-2.298, 1.928], label: '$A$', anchor: 'nw', color: 'white'}, {point: [-2.598, -1.5], label: '$B$', anchor: 's', color: 'white'}, {point: [2.598, -1.5], label: '$C$', anchor: 'se', color: 'white'}, {point: [-5.175, -1.5], label: '$T$', anchor: 's', color: 'yellow'}]},
    hints: ['The power of the point T with respect to Γ gives TA<sup>2</sup> = TB · TC.', 'Find two similar triangles with a common angle at T.'],
    solution: [
      'The tangent at A is perpendicular to OA, where O is the centre of Γ, so it is parallel to BC only if OA ⊥ BC, that is, only if A lies on the perpendicular bisector of BC and AB = AC. Since AB ≠ AC, the point T exists. As T ≠ A lies on the tangent, T is outside Γ, while every point strictly between B and C is inside Γ. So B and C lie on the same ray from T.',
      'By the power of the point T (the tangent–secant theorem), TA<sup>2</sup> = TB · TC, so TA/TC = TB/TA.',
      'Triangles TAB and TCA have the same angle at T, because the rays TB and TC coincide, and the sides enclosing that angle are in proportion: TA/TC = TB/TA. So the triangles are similar (SAS), with T ↔ T, A ↔ C and B ↔ A. Hence AB/CA = TA/TC = TB/TA.',
      'Multiplying the two equal ratios TA/TC and TB/TA: (AB/AC)<sup>2</sup> = (TA/TC) · (TB/TA) = TB/TC, as required.'
    ]
  },
  {
    id: 'ol-bmo-balanced-squares',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'combinatorics', topicId: 'co-counting',
    level: 'Challenge', format: 'integer',
    title: 'Two black in every square',
    prompt: 'Each cell of a grid with 4 rows and 6 columns is coloured black or white so that every 2 × 2 block of four cells contains exactly two black cells. How many such colourings are there?',
    answer: 78,
    hints: ['Suppose a row has two neighbouring cells of the same colour. How is the next row forced?', 'Separate the colourings in which every row alternates in colour from those in which some row does not.'],
    solution: [
      'Write black as 1 and white as 0, and let r and s be two neighbouring rows. The block in columns j and j + 1 requires s<sub>j</sub> + s<sub>j+1</sub> = 2 − r<sub>j</sub> − r<sub>j+1</sub>. Call a row alternating if its colours alternate (there are two such rows).',
      'If r alternates, then r<sub>j</sub> + r<sub>j+1</sub> = 1 for every j, so s<sub>j</sub> + s<sub>j+1</sub> = 1 and s alternates too; either alternating row works. If r does not alternate, some r<sub>j</sub> = r<sub>j+1</sub>, which forces s<sub>j</sub> = s<sub>j+1</sub> = 1 − r<sub>j</sub>. From that pair, each equation determines the next cell of s to the right and to the left, so s is unique. The complement of r (every colour swapped) satisfies all the equations, so s is the complement of r, which again does not alternate.',
      'Case 1: the first row alternates. Then every row alternates, and each of the 4 rows can be either alternating row independently: 2<sup>4</sup> = 16 colourings.',
      'Case 2: the first row is one of the 2<sup>6</sup> − 2 = 62 non-alternating rows. Then each later row is forced to be the complement of the one before: 62 colourings.',
      'The total is 16 + 62 = 78. (In general an m × n grid has 2<sup>m</sup> + 2<sup>n</sup> − 2 such colourings.)'
    ]
  },
  {
    id: 'ol-bmo-four-in-a-row-tiles',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'combinatorics', topicId: 'pr-invariants',
    level: 'Challenge', format: 'proof',
    title: 'Long tiles on a 6 × 6 board',
    prompt: 'Prove that a 6 × 6 board cannot be covered exactly by nine 1 × 4 tiles, each tile covering four cells in a row or four cells in a column, with no overlaps.',
    hints: ['Use a colouring with four colours: give the cell in row i and column j the colour (i + j) mod 4.', 'Every tile covers one cell of each colour. Count the cells of each colour.'],
    solution: [
      'Number the rows and columns 0 to 5, and give the cell in row i, column j the colour (i + j) mod 4, which is one of 0, 1, 2, 3.',
      'A horizontal tile covers the cells (i, j), (i, j + 1), (i, j + 2), (i, j + 3), whose values of i + j are four consecutive integers, so it covers exactly one cell of each colour. The same holds for a vertical tile. So nine tiles would cover exactly 9 cells of each colour.',
      'Now count. The number of cells with i + j = s is 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 for s = 0, 1, …, 10. Colour 1 collects s = 1, 5 and 9, which gives 2 + 6 + 2 = 10 cells. (Colour 3 collects s = 3 and 7 and has only 8.)',
      'Since 10 ≠ 9, no such covering exists.'
    ]
  },
  {
    id: 'ol-bmo-product-three',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'number', topicId: 'nt-diophantine',
    level: 'Challenge', format: 'integer',
    title: 'Three factors make three',
    prompt: 'Determine the number of ordered triples (a, b, c) of positive integers such that (1 + 1/a)(1 + 1/b)(1 + 1/c) = 3.',
    answer: 15,
    hints: ['First find the triples with a ≤ b ≤ c, then count their orderings.', 'If a ≤ b ≤ c, then 1 + 1/a is the largest factor, so (1 + 1/a)<sup>3</sup> ≥ 3. What does that say about a?'],
    solution: [
      'First suppose a ≤ b ≤ c. Every factor exceeds 1 and the largest is 1 + 1/a, so (1 + 1/a)<sup>3</sup> ≥ 3. Since (1 + 1/3)<sup>3</sup> = 64/27 &lt; 3, we need a ≤ 2.',
      'If a = 1, then (1 + 1/b)(1 + 1/c) = 3/2. As 1 + 1/c &gt; 1, we need 1 + 1/b &lt; 3/2, so b ≥ 3; and (1 + 1/b)<sup>2</sup> ≥ 3/2, while (1 + 1/5)<sup>2</sup> = 36/25 &lt; 3/2, so b ≤ 4. For b = 3, 1 + 1/c = 9/8 and c = 8. For b = 4, 1 + 1/c = 6/5 and c = 5.',
      'If a = 2, then (1 + 1/b)(1 + 1/c) = 2 with b ≥ 2. Since (1 + 1/3)<sup>2</sup> = 16/9 &lt; 2, b = 2, and then 1 + 1/c = 4/3, so c = 3.',
      'So the triples with a ≤ b ≤ c are (1, 3, 8), (1, 4, 5) and (2, 2, 3). The first two have distinct entries and give 6 orderings each; the third gives 3. The total is 6 + 6 + 3 = 15.'
    ]
  },

  // ───────────────────────────────────────────── USAJMO / USAMO Prep
  {
    id: 'ol-usamo-isosceles-chord',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'geometry', topicId: 'ge-circles',
    level: 'Warm-up', format: 'proof',
    title: 'Equal sides in a circle',
    prompt: 'Let ABCD be a cyclic quadrilateral with AB = AD, and let its diagonals AC and BD meet at P. Prove that AB<sup>2</sup> = AP · AC.',
    figure: {view: [-3.6, 3.6, -3.6, 3.6], equal: true, items: [{circle: [[0, 0], 3], color: 'green'}, {poly: [[0, 3], [-2.898, 0.776], [1.026, -2.819], [2.898, 0.776]], color: 'blue'}, {seg: [[0, 3], [1.026, -2.819]], color: 'white'}, {seg: [[-2.898, 0.776], [2.898, 0.776]], color: 'white'}, {seg: [[-1.339, 1.745], [-1.558, 2.031]], color: 'white'}, {seg: [[1.558, 2.031], [1.339, 1.745]], color: 'white'}, {point: [0, 3], label: '$A$', anchor: 'n', color: 'white'}, {point: [-2.898, 0.776], label: '$B$', anchor: 'w', color: 'white'}, {point: [1.026, -2.819], label: '$C$', anchor: 's', color: 'white'}, {point: [2.898, 0.776], label: '$D$', anchor: 'e', color: 'white'}, {point: [0.392, 0.776], label: '$P$', anchor: 'ne', color: 'yellow'}]},
    hints: ['Angles ADB and ACB stand on the same chord AB.', 'Look for two similar triangles that share the angle at A.'],
    solution: [
      'Since AB = AD, triangle ABD is isosceles, so ∠ABD = ∠ADB.',
      'The vertices lie on the circle in the order A, B, C, D, so C and D lie on the same arc cut off by the chord AB. Hence the inscribed angles on AB are equal: ∠ADB = ∠ACB. Therefore ∠ABD = ∠ACB.',
      'Compare triangles ABP and ACB. The diagonals of a convex quadrilateral cross inside it, so P lies on segment AC and on segment BD. The triangles share the angle at A (∠BAP = ∠CAB), and ∠ABP = ∠ABD = ∠ACB. So they are similar (AA), with A ↔ A, B ↔ C and P ↔ B.',
      'Hence AB/AC = AP/AB, that is, AB<sup>2</sup> = AP · AC.'
    ]
  },
  {
    id: 'ol-usamo-below-two',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'algebra', topicId: 'pr-induction',
    level: 'Warm-up', format: 'proof',
    title: 'Never reaching two',
    prompt: 'Prove that 1 + 1/2<sup>2</sup> + 1/3<sup>2</sup> + ⋯ + 1/n<sup>2</sup> &lt; 2 for every positive integer n.',
    hints: ['A direct induction on “the sum is less than 2” gets stuck, because the bound leaves no room for the next term. Prove something stronger.', 'Show by induction that the sum is at most 2 − 1/n.'],
    solution: [
      'Let S<sub>n</sub> = 1 + 1/2<sup>2</sup> + ⋯ + 1/n<sup>2</sup>. We prove the stronger statement S<sub>n</sub> ≤ 2 − 1/n for every n ≥ 1; since 1/n &gt; 0, it gives S<sub>n</sub> &lt; 2.',
      'Base case: S<sub>1</sub> = 1 = 2 − 1/1.',
      'Inductive step: suppose S<sub>n</sub> ≤ 2 − 1/n. Then S<sub>n+1</sub> ≤ 2 − 1/n + 1/(n + 1)<sup>2</sup>, so it is enough to show 1/(n + 1)<sup>2</sup> ≤ 1/n − 1/(n + 1). The right-hand side equals 1/(n(n + 1)), and 1/(n + 1)<sup>2</sup> &lt; 1/(n(n + 1)) because n(n + 1) &lt; (n + 1)<sup>2</sup>.',
      'So S<sub>n+1</sub> ≤ 2 − 1/(n + 1), which completes the induction. Proving a stronger statement so that the inductive step has room to work is a standard trick.'
    ]
  },
  {
    id: 'ol-usamo-tangent-line-trick',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'algebra', topicId: 'al-inequalities',
    level: 'Intermediate', format: 'proof',
    title: 'A line under the curve',
    prompt: 'Let a, b and c be positive real numbers with a + b + c = 3. Prove that 1/(a<sup>2</sup> + 1) + 1/(b<sup>2</sup> + 1) + 1/(c<sup>2</sup> + 1) ≥ 3/2, and determine when equality holds.',
    hints: ['Equality should hold at a = b = c = 1. Look for a linear function ℓ with 1/(t<sup>2</sup> + 1) ≥ ℓ(t) for all t ≥ 0 and equality at t = 1 (the tangent line trick).', 'Try ℓ(t) = (2 − t)/2, the tangent line at t = 1.'],
    solution: [
      'We claim that 1/(t<sup>2</sup> + 1) ≥ (2 − t)/2 for every t ≥ 0. The right-hand side is the tangent line to y = 1/(t<sup>2</sup> + 1) at t = 1.',
      'Multiplying by 2(t<sup>2</sup> + 1) &gt; 0, the claim becomes 2 ≥ (2 − t)(t<sup>2</sup> + 1) = −t<sup>3</sup> + 2t<sup>2</sup> − t + 2, that is t<sup>3</sup> − 2t<sup>2</sup> + t ≥ 0, or t(t − 1)<sup>2</sup> ≥ 0. This holds for t ≥ 0, with equality only at t = 0 and t = 1.',
      'Adding the claim for t = a, b and c: the sum is at least (6 − (a + b + c))/2 = (6 − 3)/2 = 3/2.',
      'Equality needs each of a, b, c to be 0 or 1; as they are positive, all three equal 1. So equality holds only at a = b = c = 1. (The trick works because the condition a + b + c = 3 turns the sum of the three linear bounds into a constant.)'
    ]
  },
  {
    id: 'ol-usamo-twos-in-factorials',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'number', topicId: 'nt-olympiad',
    level: 'Challenge', format: 'proof',
    title: 'Powers of two in n!',
    prompt: 'Prove that for every positive integer n, the number n! is not divisible by 2<sup>n</sup>, and that n! is divisible by 2<sup>n−1</sup> if and only if n is a power of 2.',
    hints: ['Legendre’s formula: the exponent of 2 in n! is ⌊n/2⌋ + ⌊n/4⌋ + ⌊n/8⌋ + ⋯.', 'Write n in binary as a sum of s different powers of 2, and show that the exponent equals n − s.'],
    solution: [
      'Let v(n) be the exponent of 2 in n!. By Legendre’s formula, v(n) = ⌊n/2⌋ + ⌊n/4⌋ + ⌊n/8⌋ + ⋯: each number up to n that is divisible by 2<sup>k</sup> contributes 1 to the k-th term.',
      'Write n in binary: n = 2<sup>e<sub>1</sub></sup> + 2<sup>e<sub>2</sub></sup> + ⋯ + 2<sup>e<sub>s</sub></sup> with e<sub>1</sub> &gt; e<sub>2</sub> &gt; ⋯ &gt; e<sub>s</sub> ≥ 0, so s ≥ 1 is the number of ones in the binary expansion. For each k ≥ 1, the terms with e<sub>i</sub> &lt; k add up to at most 2<sup>k</sup> − 1, so ⌊n/2<sup>k</sup>⌋ is the sum of 2<sup>e<sub>i</sub> − k</sup> over the terms with e<sub>i</sub> ≥ k.',
      'Adding over k ≥ 1, each term 2<sup>e</sup> of the expansion contributes 2<sup>e−1</sup> + 2<sup>e−2</sup> + ⋯ + 1 = 2<sup>e</sup> − 1 (nothing when e = 0, in agreement with 2<sup>0</sup> − 1 = 0). Hence v(n) = (2<sup>e<sub>1</sub></sup> − 1) + ⋯ + (2<sup>e<sub>s</sub></sup> − 1) = n − s.',
      'Since s ≥ 1, v(n) ≤ n − 1 &lt; n, so 2<sup>n</sup> never divides n!. Moreover, 2<sup>n−1</sup> divides n! exactly when v(n) ≥ n − 1, that is when s ≤ 1, so s = 1: n has a single 1 in binary, which means n is a power of 2.'
    ]
  },
  {
    id: 'ol-usamo-rising-or-falling',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'combinatorics', topicId: 'co-pigeonhole',
    level: 'Challenge', format: 'proof',
    title: 'Rising or falling',
    prompt: 'Prove that every sequence of 10 distinct real numbers contains an increasing subsequence of 4 terms or a decreasing subsequence of 4 terms. (A subsequence keeps the original order but need not use neighbouring terms.) Show also that 9 numbers are not always enough.',
    hints: ['For each term x<sub>k</sub>, let i<sub>k</sub> be the length of the longest increasing subsequence ending at x<sub>k</sub>, and d<sub>k</sub> the length of the longest decreasing one ending there.', 'Show that the ten pairs (i<sub>k</sub>, d<sub>k</sub>) are all different.'],
    solution: [
      'Let the sequence be x<sub>1</sub>, …, x<sub>10</sub>. For each k, let i<sub>k</sub> and d<sub>k</sub> be the lengths of the longest increasing and the longest decreasing subsequences that end with x<sub>k</sub>. Both are at least 1.',
      'The pairs (i<sub>k</sub>, d<sub>k</sub>) are all different. Take j &lt; k. If x<sub>j</sub> &lt; x<sub>k</sub>, adding x<sub>k</sub> to a longest increasing subsequence ending at x<sub>j</sub> gives an increasing subsequence ending at x<sub>k</sub>, so i<sub>k</sub> ≥ i<sub>j</sub> + 1. If x<sub>j</sub> &gt; x<sub>k</sub>, in the same way d<sub>k</sub> ≥ d<sub>j</sub> + 1. The numbers are distinct, so one of these cases occurs, and the pairs for j and k differ.',
      'Suppose there is no monotone subsequence of 4 terms. Then every i<sub>k</sub> and d<sub>k</sub> lies in {1, 2, 3}, so there are only 3 × 3 = 9 possible pairs. Ten different pairs cannot fit (pigeonhole principle), a contradiction.',
      'Nine numbers are not enough: take 3, 2, 1, 6, 5, 4, 9, 8, 7. An increasing subsequence takes at most one term from each of the blocks (3, 2, 1), (6, 5, 4), (9, 8, 7), so it has at most 3 terms. A decreasing subsequence stays inside one block, since every term of a later block is larger, so it also has at most 3 terms. (This is the Erdős–Szekeres theorem for n = 3.)'
    ]
  },
  {
    id: 'ol-usamo-triangle-of-friends',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'combinatorics', topicId: 'co-graphs',
    level: 'Challenge', format: 'proof',
    title: 'Three mutual friends',
    prompt: 'A club has 2n members, where n ≥ 2, and more than n<sup>2</sup> pairs of members are friends (friendship is mutual). Prove that there are three members who are all friends with one another.',
    hints: ['Suppose there is no such trio. If u and v are friends, can they have a common friend? Bound the sum of their numbers of friends.', 'Add that bound over all pairs of friends, and compare with the sum of the squares of the numbers of friends.'],
    solution: [
      'Make a graph: the members are vertices and each pair of friends is an edge. Let m &gt; n<sup>2</sup> be the number of edges, and d(v) the number of friends of v. Suppose, for a contradiction, that there is no triangle.',
      'Take any edge uv. A common friend of u and v would complete a triangle, so the friends of u and the friends of v are disjoint sets of members. Hence d(u) + d(v) ≤ 2n.',
      'Add this over all m edges. Each vertex v appears once for each of its d(v) edges, so the left-hand side adds up to the sum of d(v)<sup>2</sup> over all 2n vertices, and this sum is at most 2nm. On the other hand the d(v) add up to 2m (each edge is counted at both ends), so by the Cauchy–Schwarz inequality the sum of d(v)<sup>2</sup> is at least (2m)<sup>2</sup>/(2n) = 2m<sup>2</sup>/n.',
      'So 2m<sup>2</sup>/n ≤ 2nm, which gives m ≤ n<sup>2</sup>, contradicting m &gt; n<sup>2</sup>. Hence three members are mutual friends. (This is Mantel’s theorem, and it is sharp: split the club into two groups of n in which everyone is friends with exactly the members of the other group. That gives n<sup>2</sup> pairs and no triangle.)'
    ]
  },
  {
    id: 'ol-usamo-twice-the-distance',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'geometry', topicId: 'ge-centres',
    level: 'Intermediate', format: 'proof',
    title: 'Vertex to orthocentre',
    prompt: 'Let ABC be an acute-angled triangle with circumcentre O and orthocentre H, and let M be the midpoint of BC. Prove that AH = 2 · OM.',
    figure: {view: [-0.757, 6.757, -2.251, 5.262], equal: true, items: [{circle: [[3, 1.505], 3.357], color: 'muted'}, {poly: [[1.7, 4.6], [0, 0], [6, 0]], color: 'blue'}, {seg: [[1.7, 4.6], [1.7, 1.589]], color: 'yellow'}, {seg: [[3, 1.505], [3, 0]], color: 'green'}, {point: [1.7, 4.6], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'w', color: 'white'}, {point: [6, 0], label: '$C$', anchor: 'e', color: 'white'}, {point: [3, 1.505], label: '$O$', anchor: 'e', color: 'green'}, {point: [1.7, 1.589], label: '$H$', anchor: 'w', color: 'yellow'}, {point: [3, 0], label: '$M$', anchor: 's', color: 'green'}]},
    hints: ['Let A′ be the point of the circumcircle diametrically opposite A. What are the angles ABA′ and ACA′?', 'Show that BHCA′ is a parallelogram.'],
    solution: [
      'Let A′ be the point of the circumcircle with AA′ a diameter, so O is the midpoint of AA′. By Thales’ theorem ∠ABA′ = ∠ACA′ = 90°, so A′B ⊥ AB and A′C ⊥ AC. (A′ is different from B and C, since the triangle has no right angle.)',
      'The altitude from C passes through H and is perpendicular to AB, so CH ∥ A′B. Likewise BH ⊥ AC, so BH ∥ A′C. These lines are distinct: if CH and A′B were the same line, C would lie on A′B and ∠ABC would be 90°. So BHCA′ has both pairs of opposite sides parallel and is a parallelogram.',
      'The diagonals of a parallelogram bisect each other, so the midpoint M of BC is also the midpoint of HA′.',
      'Now use position vectors: M = (H + A′)/2 and O = (A + A′)/2, so M − O = (H − A)/2. Hence OM = AH/2, and moreover OM ∥ AH. That is, AH = 2 · OM.'
    ]
  },
  {
    id: 'ol-usamo-roots-of-unity-product',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'algebra', topicId: 'al-complex',
    level: 'Intermediate', format: 'integer',
    title: 'Six factors, one integer',
    prompt: 'Let ω = cos(2π/7) + i sin(2π/7). Determine the value of (2 − ω)(2 − ω<sup>2</sup>)(2 − ω<sup>3</sup>)(2 − ω<sup>4</sup>)(2 − ω<sup>5</sup>)(2 − ω<sup>6</sup>).',
    answer: 127,
    hints: ['The numbers 1, ω, ω<sup>2</sup>, …, ω<sup>6</sup> are the seven roots of x<sup>7</sup> − 1.', 'So (x − ω)(x − ω<sup>2</sup>)⋯(x − ω<sup>6</sup>) = (x<sup>7</sup> − 1)/(x − 1).'],
    solution: [
      'By de Moivre’s theorem, ω<sup>k</sup> = cos(2πk/7) + i sin(2πk/7), and for k = 0, 1, …, 6 these are seven different roots of x<sup>7</sup> = 1. A polynomial of degree 7 has no more roots, so x<sup>7</sup> − 1 = (x − 1)(x − ω)(x − ω<sup>2</sup>)⋯(x − ω<sup>6</sup>).',
      'Dividing by x − 1 gives (x − ω)(x − ω<sup>2</sup>)⋯(x − ω<sup>6</sup>) = x<sup>6</sup> + x<sup>5</sup> + x<sup>4</sup> + x<sup>3</sup> + x<sup>2</sup> + x + 1 for x ≠ 1, and hence for all x, since two polynomials that agree at infinitely many points are equal.',
      'Putting x = 2 gives 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127 = 2<sup>7</sup> − 1. The answer is 127.'
    ]
  },

  // ───────────────────────────────────────────── IMO Prep
  {
    id: 'ol-imo-sum-inside',
    contest: 'imo', track: 'IMO Prep', topic: 'algebra', topicId: 'al-functional',
    level: 'Intermediate', format: 'proof',
    title: 'A product and a sum',
    prompt: 'Find all functions f from the real numbers to the real numbers such that f(x)f(y) = f(x + y) + xy for all real numbers x and y.',
    hints: ['Find f(0) first. Then see what x = 1, y = −1 tells you.', 'Show that f(1) = 0 or f(−1) = 0, and treat the two cases with y = 1 and with y = −1.'],
    solution: [
      'The solutions are f(x) = 1 + x and f(x) = 1 − x.',
      'Putting x = y = 0 gives f(0)<sup>2</sup> = f(0), so f(0) = 0 or 1. If f(0) = 0, putting y = 0 gives 0 = f(x) for every x; but then x = y = 1 gives 0 = 0 + 1, which is false. So f(0) = 1.',
      'Putting x = 1, y = −1 gives f(1)f(−1) = f(0) − 1 = 0, so f(1) = 0 or f(−1) = 0.',
      'If f(1) = 0, putting y = 1 gives 0 = f(x + 1) + x, so f(x + 1) = −x for every x, that is, f(t) = 1 − t for every t. If f(−1) = 0, putting y = −1 gives 0 = f(x − 1) − x, so f(t) = t + 1 for every t.',
      'Both functions work: (1 + x)(1 + y) = (1 + x + y) + xy and (1 − x)(1 − y) = (1 − x − y) + xy for all x and y.'
    ]
  },
  {
    id: 'ol-imo-roots-sum-product',
    contest: 'imo', track: 'IMO Prep', topic: 'algebra', topicId: 'al-polynomials',
    level: 'Warm-up', format: 'proof',
    title: 'Positive roots, forced',
    prompt: 'Let n ≥ 1 and let P(x) = x<sup>n</sup> + a<sub>n−1</sub>x<sup>n−1</sup> + ⋯ + a<sub>1</sub>x + a<sub>0</sub> be a polynomial with real coefficients whose n roots, counted with multiplicity, are all positive real numbers. If a<sub>n−1</sub> = −n and a<sub>0</sub> = (−1)<sup>n</sup>, prove that P(x) = (x − 1)<sup>n</sup>.',
    hints: ['Vieta’s formulas give the sum and the product of the roots.', 'Compare the arithmetic mean and the geometric mean of the roots.'],
    solution: [
      'Let the roots be r<sub>1</sub>, …, r<sub>n</sub> &gt; 0, so P(x) = (x − r<sub>1</sub>)(x − r<sub>2</sub>)⋯(x − r<sub>n</sub>). Expanding, the coefficient of x<sup>n−1</sup> is −(r<sub>1</sub> + ⋯ + r<sub>n</sub>) and the constant term is (−1)<sup>n</sup>r<sub>1</sub>r<sub>2</sub>⋯r<sub>n</sub> (Vieta’s formulas).',
      'Comparing with the given coefficients, r<sub>1</sub> + ⋯ + r<sub>n</sub> = n and r<sub>1</sub>r<sub>2</sub>⋯r<sub>n</sub> = 1.',
      'By the AM–GM inequality for positive numbers, (r<sub>1</sub> + ⋯ + r<sub>n</sub>)/n ≥ (r<sub>1</sub>⋯r<sub>n</sub>)<sup>1/n</sup>, with equality only when all the r<sub>i</sub> are equal. Here both sides equal 1, so equality holds and the roots are all equal. Their sum is n, so every root is 1.',
      'Therefore P(x) = (x − 1)<sup>n</sup>.'
    ]
  },
  {
    id: 'ol-imo-two-squares-polynomial',
    contest: 'imo', track: 'IMO Prep', topic: 'algebra', topicId: 'al-complex',
    level: 'Challenge', format: 'proof',
    title: 'Never negative means two squares',
    prompt: 'Let P be a polynomial with real coefficients such that P(x) ≥ 0 for every real number x. Prove that there are polynomials A and B with real coefficients such that P = A<sup>2</sup> + B<sup>2</sup>.',
    hints: ['Factorise P over the complex numbers. The non-real roots come in conjugate pairs; what can you say about the multiplicity of a real root?', 'If Q is the product of (x − z) over one root z from each conjugate pair, write Q = A<sub>0</sub> + iB<sub>0</sub> with A<sub>0</sub> and B<sub>0</sub> real polynomials. What is the polynomial with the conjugate coefficients?'],
    solution: [
      'If P is the zero polynomial, take A = B = 0. Otherwise factorise P over the complex numbers as P(x) = c · ∏(x − r<sub>k</sub>)<sup>m<sub>k</sub></sup> · ∏(x − z<sub>j</sub>)(x − z̄<sub>j</sub>). Here c ≠ 0 is the leading coefficient, the r<sub>k</sub> are the distinct real roots with multiplicities m<sub>k</sub>, and the non-real roots are grouped in conjugate pairs z<sub>j</sub>, z̄<sub>j</sub> (repeated as often as needed). This grouping is possible because P has real coefficients: taking complex conjugates of the factorisation shows that z and z̄ have the same multiplicity.',
      'Each m<sub>k</sub> is even. Write P(x) = (x − r<sub>k</sub>)<sup>m<sub>k</sub></sup>R(x) with R(r<sub>k</sub>) ≠ 0. By continuity R keeps the sign of R(r<sub>k</sub>) close to r<sub>k</sub>, so if m<sub>k</sub> were odd, P would take opposite signs just to the left and just to the right of r<sub>k</sub>, contradicting P ≥ 0. Also c &gt; 0: each factor (x − z)(x − z̄) = |x − z|<sup>2</sup> is positive for real x, and the real factors are positive for large x, so P(x) has the sign of c for large x.',
      'Let S(x) = √c · ∏(x − r<sub>k</sub>)<sup>m<sub>k</sub>/2</sup>, a polynomial with real coefficients, and let Q(x) = ∏(x − z<sub>j</sub>), one factor for each pair. Write Q = A<sub>0</sub> + iB<sub>0</sub>, where A<sub>0</sub> and B<sub>0</sub> collect the real and imaginary parts of the coefficients of Q. Then ∏(x − z̄<sub>j</sub>), whose coefficients are the conjugates of those of Q, equals A<sub>0</sub> − iB<sub>0</sub>.',
      'Hence P = S<sup>2</sup>(A<sub>0</sub> + iB<sub>0</sub>)(A<sub>0</sub> − iB<sub>0</sub>) = S<sup>2</sup>(A<sub>0</sub><sup>2</sup> + B<sub>0</sub><sup>2</sup>) = (SA<sub>0</sub>)<sup>2</sup> + (SB<sub>0</sub>)<sup>2</sup>, so A = SA<sub>0</sub> and B = SB<sub>0</sub> work. (If P has no non-real roots, then Q = 1, and A = S, B = 0.)'
    ]
  },
  {
    id: 'ol-imo-two-by-two-presses',
    contest: 'imo', track: 'IMO Prep', topic: 'combinatorics', topicId: 'pr-invariants',
    level: 'Warm-up', format: 'proof',
    title: 'Pressing 2 × 2 blocks',
    prompt: 'All nine cells of a 3 × 3 board contain 0. A move chooses one of the four 2 × 2 blocks of the board and either adds 1 to each of its four cells or subtracts 1 from each of them. Prove that no sequence of moves produces the board whose rows read 1, 2, 3 (top), 4, 5, 6 (middle) and 7, 8, 9 (bottom).',
    figure: {view: [-0.3, 3.3, -0.3, 3.3], equal: true, items: [{seg: [[0, 0], [0, 3]], color: 'white'}, {seg: [[0, 0], [3, 0]], color: 'white'}, {seg: [[1, 0], [1, 3]], color: 'white'}, {seg: [[0, 1], [3, 1]], color: 'white'}, {seg: [[2, 0], [2, 3]], color: 'white'}, {seg: [[0, 2], [3, 2]], color: 'white'}, {seg: [[3, 0], [3, 3]], color: 'white'}, {seg: [[0, 3], [3, 3]], color: 'white'}, {label: [0.5, 2.5], text: '$1$', color: 'white'}, {label: [1.5, 2.5], text: '$2$', color: 'white'}, {label: [2.5, 2.5], text: '$3$', color: 'white'}, {label: [0.5, 1.5], text: '$4$', color: 'white'}, {label: [1.5, 1.5], text: '$5$', color: 'white'}, {label: [2.5, 1.5], text: '$6$', color: 'white'}, {label: [0.5, 0.5], text: '$7$', color: 'white'}, {label: [1.5, 0.5], text: '$8$', color: 'white'}, {label: [2.5, 0.5], text: '$9$', color: 'white'}, {rect: [[0.08, 1.08], 1.84, 1.84], color: 'orange', dashed: true}]},
    hints: ['Look for a weighted sum of the nine entries that no move changes.', 'Give weight +1 to the four corners and the centre, and weight −1 to the four edge cells.'],
    solution: [
      'Give each cell a weight: +1 for the four corner cells and the centre, −1 for the four edge cells (the middles of the sides). Let W be the sum of every entry multiplied by its weight.',
      'Every 2 × 2 block consists of exactly one corner cell, two edge cells and the centre. So a move changes W by ±(1 − 1 − 1 + 1) = 0: W is invariant.',
      'At the start W = 0. For the target board, W = (1 + 3 + 7 + 9) − (2 + 4 + 6 + 8) + 5 = 20 − 20 + 5 = 5 ≠ 0. So the target board can never be reached; indeed the same argument rules out every board with W ≠ 0.'
    ]
  },
  {
    id: 'ol-imo-no-midpoint-set',
    contest: 'imo', track: 'IMO Prep', topic: 'combinatorics', topicId: 'pr-induction',
    level: 'Warm-up', format: 'proof',
    title: 'Everyone a midpoint',
    prompt: 'Prove that there is no finite non-empty set S of points in the plane such that every point of S is the midpoint of a segment whose two endpoints are other points of S.',
    hints: ['Use the extremal principle: look at a point of S that is as far left as possible.', 'If several points are furthest left, take the lowest of them.'],
    solution: [
      'Suppose such a set S exists. Since S is finite and non-empty, we can choose a point P = (p, q) of S whose x-coordinate p is as small as possible and, among the points with x-coordinate p, whose y-coordinate q is as small as possible.',
      'By assumption P is the midpoint of AB for points A = (a<sub>1</sub>, a<sub>2</sub>) and B = (b<sub>1</sub>, b<sub>2</sub>) of S, both different from P. Then p = (a<sub>1</sub> + b<sub>1</sub>)/2 with a<sub>1</sub> ≥ p and b<sub>1</sub> ≥ p, so a<sub>1</sub> = b<sub>1</sub> = p.',
      'So A and B also have the smallest x-coordinate, and by the choice of P, a<sub>2</sub> ≥ q and b<sub>2</sub> ≥ q. But q = (a<sub>2</sub> + b<sub>2</sub>)/2, so a<sub>2</sub> = b<sub>2</sub> = q. Then A = P, a contradiction.',
      'Hence no such finite set exists. Finiteness, which guarantees an extreme point, is essential: the infinite set of points (k, 0) for all integers k does have the property.'
    ]
  },
  {
    id: 'ol-imo-divisor-game',
    contest: 'imo', track: 'IMO Prep', topic: 'combinatorics', topicId: 'co-games',
    level: 'Challenge', format: 'proof',
    title: 'Naming divisors',
    prompt: 'Let N &gt; 1 be an integer. Two players take turns naming positive divisors of N. A number may not be named if it is a multiple of a number already named (so in particular no number is named twice). The player who names 1 loses. Prove that the first player has a winning strategy.',
    hints: ['You do not need to describe the strategy. Use strategy stealing, starting from the opening move N.', 'If the opening move N were losing, the second player would have a winning reply d. What if the first player had named d instead?'],
    solution: [
      'The game is finite, since every move uses up at least one divisor of N. It cannot be drawn: 1 is a multiple only of 1, so it stays available until someone names it, and the game ends exactly then. A finite game without draws is determined (work backwards from the final positions), so one of the players has a winning strategy.',
      'Suppose, for a contradiction, that the second player has a winning strategy. In particular, if the first player opens with N (allowed, as N &gt; 1), the second player has a winning reply d. Then d ≠ 1, because naming 1 loses at once, and d is a divisor of N.',
      'After the moves N and d, the numbers that can no longer be named are the multiples of N and the multiples of d. Since d divides N, every multiple of N is a multiple of d, so these are just the multiples of d. That is exactly the position after the single move d, with the opposite player to move.',
      'So the first player can open with d. The second player then faces the very position in which, after N and d, the first player would have been to move, and that position is lost for the player to move. Copying the second player’s winning strategy from there, the first player wins. This contradicts the assumption that the second player has a winning strategy, so the first player has one. (This is a strategy-stealing argument: it proves that a winning strategy exists without describing it.)'
    ]
  },
  {
    id: 'ol-imo-fermat-divisors',
    contest: 'imo', track: 'IMO Prep', topic: 'number', topicId: 'nt-olympiad',
    level: 'Intermediate', format: 'proof',
    title: 'Prime factors of Fermat numbers',
    prompt: 'Let n be a positive integer and let p be a prime that divides 2<sup>2<sup>n</sup></sup> + 1. Prove that p ≡ 1 (mod 2<sup>n+1</sup>).',
    hints: ['Find the order of 2 modulo p: the smallest d ≥ 1 with 2<sup>d</sup> ≡ 1 (mod p).', 'Square both sides of 2<sup>2<sup>n</sup></sup> ≡ −1 (mod p), then use Fermat’s little theorem.'],
    solution: [
      'The number 2<sup>2<sup>n</sup></sup> + 1 is odd, so p is odd. Since p divides it, 2<sup>2<sup>n</sup></sup> ≡ −1 (mod p), and squaring gives 2<sup>2<sup>n+1</sup></sup> ≡ 1 (mod p).',
      'Let d be the order of 2 modulo p, the smallest positive integer with 2<sup>d</sup> ≡ 1 (mod p). Then 2<sup>m</sup> ≡ 1 (mod p) exactly when d divides m: write m = qd + r with 0 ≤ r &lt; d, so 2<sup>r</sup> ≡ 2<sup>m</sup> (mod p), and minimality of d forces r = 0 when 2<sup>m</sup> ≡ 1. Hence d divides 2<sup>n+1</sup>, so d = 2<sup>k</sup> with k ≤ n + 1.',
      'If k ≤ n, then d divides 2<sup>n</sup>, so 2<sup>2<sup>n</sup></sup> ≡ 1 (mod p). Together with 2<sup>2<sup>n</sup></sup> ≡ −1 this gives 1 ≡ −1, so p divides 2, which is impossible for odd p. So d = 2<sup>n+1</sup>.',
      'By Fermat’s little theorem, 2<sup>p−1</sup> ≡ 1 (mod p), since the odd prime p does not divide 2. Hence d = 2<sup>n+1</sup> divides p − 1, that is, p ≡ 1 (mod 2<sup>n+1</sup>). For example, 641 divides 2<sup>32</sup> + 1, and 641 = 10 × 64 + 1.'
    ]
  },
  {
    id: 'ol-imo-central-binomial-lcm',
    contest: 'imo', track: 'IMO Prep', topic: 'number', topicId: 'nt-olympiad',
    level: 'Challenge', format: 'proof',
    title: 'A binomial inside an lcm',
    prompt: 'Prove that for every positive integer n, the binomial coefficient C(2n, n) = (2n)!/(n!)<sup>2</sup> divides L = lcm(1, 2, …, 2n), the least common multiple of the numbers from 1 to 2n.',
    hints: ['Compare the exponent of each prime p on both sides. In L it is the largest e with p<sup>e</sup> ≤ 2n.', 'By Legendre’s formula, the exponent of p in C(2n, n) is a sum of terms ⌊2n/p<sup>k</sup>⌋ − 2⌊n/p<sup>k</sup>⌋. What values can each term take?'],
    solution: [
      'It is enough to show that for every prime p, the exponent v<sub>p</sub> of p in C(2n, n) is at most the exponent of p in L. The latter is the largest e with p<sup>e</sup> ≤ 2n: the number p<sup>e</sup> is one of 1, …, 2n, and none of these numbers is divisible by p<sup>e+1</sup> &gt; 2n.',
      'By Legendre’s formula, the exponent of p in m! is the sum over k ≥ 1 of ⌊m/p<sup>k</sup>⌋. So v<sub>p</sub> is the sum over k ≥ 1 of the terms ⌊2n/p<sup>k</sup>⌋ − 2⌊n/p<sup>k</sup>⌋.',
      'For any real y, ⌊2y⌋ − 2⌊y⌋ is 0 or 1: writing y = ⌊y⌋ + f with 0 ≤ f &lt; 1, it equals ⌊2f⌋, which is 0 or 1. Moreover, if p<sup>k</sup> &gt; 2n then ⌊2n/p<sup>k</sup>⌋ and ⌊n/p<sup>k</sup>⌋ are both 0, so that term vanishes.',
      'So only the terms with p<sup>k</sup> ≤ 2n, namely k = 1, …, e, can be non-zero, and each is at most 1. Hence v<sub>p</sub> ≤ e for every prime p, and C(2n, n) divides L. (A consequence: C(2n, n) is the largest of the 2n + 1 binomial coefficients C(2n, k), which add up to 4<sup>n</sup>, so L ≥ 4<sup>n</sup>/(2n + 1); the lcm of the first 2n numbers grows exponentially.)'
    ]
  },
  {
    id: 'ol-imo-bisector-midpoint',
    contest: 'imo', track: 'IMO Prep', topic: 'geometry', topicId: 'ge-circles',
    level: 'Intermediate', format: 'proof',
    title: 'The incentre halves a chord',
    prompt: 'Let ABC be a triangle with AB + AC = 2 · BC, and let I be its incentre. The line AI meets the circumcircle of ABC again at M. Prove that I is the midpoint of AM.',
    figure: {view: [-0.972, 6.972, -2.033, 5.911], equal: true, items: [{circle: [[3, 1.939], 3.572], color: 'green'}, {poly: [[1, 4.899], [0, 0], [6, 0]], color: 'blue'}, {seg: [[1, 4.899], [3, -1.633]], color: 'yellow'}, {point: [1, 4.899], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'w', color: 'white'}, {point: [6, 0], label: '$C$', anchor: 'e', color: 'white'}, {point: [2, 1.633], label: '$I$', anchor: 'e', color: 'yellow'}, {point: [3, -1.633], label: '$M$', anchor: 's', color: 'yellow'}]},
    hints: ['First show that MB = MC = MI (the incentre–excentre lemma) by chasing the angles of triangle MBI.', 'Then apply Ptolemy’s theorem to the cyclic quadrilateral ABMC.'],
    solution: [
      'Write ∠A = 2α, ∠B = 2β and ∠C = 2γ. Since AM bisects ∠A, the inscribed angles ∠BAM and ∠MAC are equal, so the chords MB and MC are equal, and M lies on the arc BC not containing A. So A, B, M, C lie on the circle in this order, and I, which is inside the triangle, lies on segment AM.',
      'Now ∠MBC = ∠MAC = α (both stand on the arc MC). In the convex quadrilateral ABMC the ray BC lies inside ∠ABM, and the bisector BI lies inside ∠ABC, so ∠IBM = ∠IBC + ∠CBM = β + α. Also ∠BIM is an exterior angle of triangle ABI, so ∠BIM = ∠BAI + ∠ABI = α + β. Hence triangle MBI is isosceles with MI = MB.',
      'Ptolemy’s theorem for the cyclic quadrilateral ABMC gives AM · BC = AB · MC + AC · MB = (AB + AC) · MB, since MB = MC.',
      'Using AB + AC = 2BC, we get AM · BC = 2BC · MB, so AM = 2MB = 2MI. As I lies on segment AM, AI = AM − MI = MI, so I is the midpoint of AM.'
    ]
  },
  {
    id: 'ol-imo-perpendicular-diagonals',
    contest: 'imo', track: 'IMO Prep', topic: 'geometry', topicId: 'ge-circles',
    level: 'Challenge', format: 'proof',
    title: 'Perpendicular diagonals',
    prompt: 'Let ABCD be a cyclic quadrilateral whose diagonals AC and BD are perpendicular and meet at P. The line through P perpendicular to AB meets the side CD at M. Prove that M is the midpoint of CD.',
    figure: {view: [-2.695, 3.695, -1.945, 4.445], equal: true, items: [{circle: [[0.5, 1.25], 2.795], color: 'green'}, {poly: [[0, 4], [-2, 0], [0, -1.5], [3, 0]], color: 'blue'}, {seg: [[0, 4], [0, -1.5]], color: 'white'}, {seg: [[-2, 0], [3, 0]], color: 'white'}, {angle: [[3, 0], [0, 0], [0, 4]], right: true, color: 'muted'}, {seg: [[-1.6, 0.8], [1.5, -0.75]], color: 'yellow'}, {angle: [[0, 4], [-1.6, 0.8], [0, 0]], right: true, color: 'muted'}, {point: [0, 4], label: '$A$', anchor: 'n', color: 'white'}, {point: [-2, 0], label: '$B$', anchor: 'w', color: 'white'}, {point: [0, -1.5], label: '$C$', anchor: 's', color: 'white'}, {point: [3, 0], label: '$D$', anchor: 'e', color: 'white'}, {point: [0, 0], label: '$P$', anchor: 'sw', color: 'yellow'}, {point: [1.5, -0.75], label: '$M$', anchor: 'se', color: 'yellow'}]},
    hints: ['Show that MP = MC and MP = MD, by proving that triangles MPC and MPD are isosceles.', 'Let the perpendicular from P meet AB at E. Compare ∠MPC with ∠APE, and use ∠BAC = ∠BDC.'],
    solution: [
      'Let the line through P perpendicular to AB meet AB at E. Triangle APB has a right angle at P, so its angles at A and B are acute and E lies between A and B. P lies inside the quadrilateral and E and M lie on its boundary, so P lies between E and M. Hence the ray PM is opposite to PE, just as PC is opposite to PA and PD is opposite to PB.',
      'Vertically opposite angles give ∠MPC = ∠EPA. In triangle APE, which has a right angle at E, ∠EPA = 90° − ∠PAE = 90° − ∠CAB. Since ∠CAB = ∠CDB (both stand on the arc BC), and triangle PCD has a right angle at P, 90° − ∠CDB = ∠PCD = ∠MCP. Therefore ∠MPC = ∠MCP, and triangle MPC is isosceles with MP = MC.',
      'In the same way, ∠MPD = ∠EPB = 90° − ∠PBE = 90° − ∠DBA. Since ∠DBA = ∠DCA (both stand on the arc AD), 90° − ∠DCA = ∠PDC = ∠MDP. Therefore ∠MPD = ∠MDP and MP = MD.',
      'So MC = MP = MD, and M, which lies on CD, is its midpoint. (This is Brahmagupta’s theorem.)'
    ]
  },

  // ───────────────────────────────────────────── Euclid
  {
    id: 'ol-euclid-reciprocal-squares',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-polynomials',
    level: 'Warm-up', format: 'exact',
    title: 'Reciprocals of squared roots',
    prompt: 'The roots of x<sup>2</sup> − 6x + 4 = 0 are r and s. Determine the value of 1/r<sup>2</sup> + 1/s<sup>2</sup>.',
    answer: {type: 'number', value: 7 / 4, exact: true},
    hints: ['By Vieta’s formulas, r + s = 6 and rs = 4.', 'Write 1/r<sup>2</sup> + 1/s<sup>2</sup> = (r<sup>2</sup> + s<sup>2</sup>)/(rs)<sup>2</sup>.'],
    solution: [
      'By Vieta’s formulas, r + s = 6 and rs = 4.',
      'Then r<sup>2</sup> + s<sup>2</sup> = (r + s)<sup>2</sup> − 2rs = 36 − 8 = 28.',
      'So 1/r<sup>2</sup> + 1/s<sup>2</sup> = (r<sup>2</sup> + s<sup>2</sup>)/(rs)<sup>2</sup> = 28/16 = 7/4.'
    ]
  },
  {
    id: 'ol-euclid-three-logs',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-exponents',
    level: 'Warm-up', format: 'integer',
    title: 'Three bases at once',
    prompt: 'Determine the real number x for which log<sub>2</sub> x + log<sub>4</sub> x + log<sub>8</sub> x = 11.',
    answer: 64,
    hints: ['Change every logarithm to base 2: log<sub>4</sub> x = (log<sub>2</sub> x)/2.'],
    solution: [
      'By the change of base rule, log<sub>4</sub> x = (log<sub>2</sub> x)/(log<sub>2</sub> 4) = (log<sub>2</sub> x)/2, and similarly log<sub>8</sub> x = (log<sub>2</sub> x)/3.',
      'With L = log<sub>2</sub> x the equation becomes L(1 + 1/2 + 1/3) = 11, that is 11L/6 = 11, so L = 6.',
      'Hence x = 2<sup>6</sup> = 64. Check: 6 + 3 + 2 = 11.'
    ]
  },
  {
    id: 'ol-euclid-sum-of-sines',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-trig',
    level: 'Warm-up', format: 'exact',
    title: 'Squares of sines',
    prompt: 'Determine the exact value of sin<sup>2</sup> 1° + sin<sup>2</sup> 2° + sin<sup>2</sup> 3° + ⋯ + sin<sup>2</sup> 89°.',
    answer: {type: 'number', value: 89 / 2, exact: true},
    hints: ['sin(90° − θ) = cos θ.', 'Pair sin<sup>2</sup> k° with sin<sup>2</sup> (90 − k)°.'],
    solution: [
      'Since sin(90° − θ) = cos θ, we have sin<sup>2</sup>(90 − k)° = cos<sup>2</sup> k°, so sin<sup>2</sup> k° + sin<sup>2</sup>(90 − k)° = sin<sup>2</sup> k° + cos<sup>2</sup> k° = 1.',
      'The terms for k = 1, …, 44 pair with those for k = 89, …, 46, giving 44 pairs that each add up to 1. The middle term is sin<sup>2</sup> 45° = 1/2.',
      'The sum is 44 + 1/2 = 89/2.'
    ]
  },
  {
    id: 'ol-euclid-square-quadratic',
    contest: 'euclid', track: 'Euclid', topic: 'number', topicId: 'nt-diophantine',
    level: 'Intermediate', format: 'integer',
    title: 'When a quadratic is square',
    prompt: 'Determine the sum of all positive integers n for which n<sup>2</sup> + 20n + 19 is a perfect square.',
    answer: 36,
    hints: ['Complete the square: n<sup>2</sup> + 20n + 19 = (n + 10)<sup>2</sup> − 81.', 'If this equals m<sup>2</sup>, factorise the difference of squares (n + 10)<sup>2</sup> − m<sup>2</sup>.'],
    solution: [
      'Suppose n<sup>2</sup> + 20n + 19 = m<sup>2</sup> with m ≥ 0. Since n<sup>2</sup> + 20n + 19 = (n + 10)<sup>2</sup> − 81, we get (n + 10 − m)(n + 10 + m) = 81.',
      'The second factor is positive (it is at least 11), so the first factor is positive too, and it is no larger than the second. So the pair of factors is (1, 81), (3, 27) or (9, 9).',
      'Adding the two factors gives 2(n + 10) = 82, 30 or 18, so n = 31, 5 or −1. The positive values are 31 and 5, and they work: 31<sup>2</sup> + 620 + 19 = 1600 = 40<sup>2</sup> and 25 + 100 + 19 = 144 = 12<sup>2</sup>.',
      'The sum is 31 + 5 = 36.'
    ]
  },
  {
    id: 'ol-euclid-sixty-degree-circle',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-trig',
    level: 'Intermediate', format: 'exact',
    title: 'A sixty-degree triangle',
    prompt: 'In triangle ABC, AB = 5, AC = 8 and ∠BAC = 60°. Determine the exact radius of the circumcircle of triangle ABC.',
    figure: {view: [-0.541, 8.541, -3.964, 5.119], equal: true, items: [{circle: [[4, 0.577], 4.041], color: 'green'}, {poly: [[0, 0], [2.5, 4.33], [8, 0]], color: 'blue'}, {seg: [[0, 0], [2.5, 4.33]], color: 'blue', label: '$5$', anchor: 'nw'}, {seg: [[0, 0], [8, 0]], color: 'blue', label: '$8$', anchor: 's'}, {angle: [[8, 0], [0, 0], [2.5, 4.33]], label: '$60^\\circ$', color: 'yellow'}, {point: [0, 0], label: '$A$', anchor: 'w', color: 'white'}, {point: [2.5, 4.33], label: '$B$', anchor: 'n', color: 'white'}, {point: [8, 0], label: '$C$', anchor: 'e', color: 'white'}]},
    answer: {type: 'expr', value: '7sqrt(3)/3', vars: []},
    hints: ['Find BC with the cosine rule.', 'The extended sine rule says BC/sin A = 2R.'],
    solution: [
      'By the cosine rule, BC<sup>2</sup> = 5<sup>2</sup> + 8<sup>2</sup> − 2 × 5 × 8 × cos 60° = 25 + 64 − 40 = 49, so BC = 7.',
      'By the extended sine rule, 2R = BC/sin A = 7/(√3/2) = 14/√3.',
      'So R = 7/√3 = 7√3/3.'
    ]
  },
  {
    id: 'ol-euclid-none-of-three',
    contest: 'euclid', track: 'Euclid', topic: 'combinatorics', topicId: 'co-pie',
    level: 'Intermediate', format: 'integer',
    title: 'Avoiding 6, 10 and 15',
    prompt: 'Determine the number of integers n with 1 ≤ n ≤ 1000 that are divisible by none of 6, 10 and 15.',
    answer: 734,
    hints: ['Count the integers divisible by at least one of them with inclusion–exclusion.', 'Any two of 6, 10 and 15 have lowest common multiple 30.'],
    solution: [
      'Let A, B and C be the sets of integers from 1 to 1000 divisible by 6, 10 and 15. Then |A| = ⌊1000/6⌋ = 166, |B| = 100 and |C| = ⌊1000/15⌋ = 66.',
      'The lowest common multiple of any two of 6, 10, 15 is 30, and so is that of all three. So each pairwise intersection, and the triple intersection, has ⌊1000/30⌋ = 33 elements.',
      'By inclusion–exclusion, |A ∪ B ∪ C| = 166 + 100 + 66 − 3 × 33 + 33 = 266.',
      'So 1000 − 266 = 734 integers are divisible by none of them.'
    ]
  },
  {
    id: 'ol-euclid-crossing-chords',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-circles',
    level: 'Intermediate', format: 'exact',
    title: 'Chords at right angles',
    prompt: 'Two chords AB and CD of a circle cross at right angles at the point P, with AP = 1, PB = 6 and CP = 2. Determine the exact radius of the circle.',
    figure: {view: [-1.486, 6.486, -4.486, 3.486], equal: true, items: [{circle: [[2.5, -0.5], 3.536], color: 'green'}, {seg: [[-1, 0], [6, 0]], color: 'blue'}, {seg: [[0, 2], [0, -3]], color: 'blue'}, {seg: [[-1, 0], [0, 0]], color: 'blue', label: '$1$', anchor: 'n'}, {seg: [[0, 0], [6, 0]], color: 'blue', label: '$6$', anchor: 's'}, {seg: [[0, 0], [0, 2]], color: 'blue', label: '$2$', anchor: 'e'}, {angle: [[6, 0], [0, 0], [0, 2]], right: true, color: 'muted'}, {point: [-1, 0], label: '$A$', anchor: 'w', color: 'white'}, {point: [6, 0], label: '$B$', anchor: 'e', color: 'white'}, {point: [0, 2], label: '$C$', anchor: 'n', color: 'white'}, {point: [0, -3], label: '$D$', anchor: 's', color: 'white'}, {point: [0, 0], label: '$P$', anchor: 'sw', color: 'yellow'}]},
    answer: {type: 'expr', value: '5sqrt(2)/2', vars: []},
    hints: ['Find PD with the intersecting chords theorem.', 'Put P at the origin with AB along the x-axis. The centre lies on the perpendicular bisectors of AB and CD.'],
    solution: [
      'By the intersecting chords theorem, PA · PB = PC · PD, so 6 = 2 · PD and PD = 3.',
      'Place P at the origin with A = (−1, 0), B = (6, 0), C = (0, 2) and D = (0, −3). The centre lies on the perpendicular bisector of AB, the line x = 5/2, and on that of CD, the line y = −1/2.',
      'So the centre is (5/2, −1/2), and r<sup>2</sup> = (5/2 + 1)<sup>2</sup> + (1/2)<sup>2</sup> = 49/4 + 1/4 = 25/2. Hence r = 5/√2 = 5√2/2. (In general, for perpendicular chords, PA<sup>2</sup> + PB<sup>2</sup> + PC<sup>2</sup> + PD<sup>2</sup> = 4r<sup>2</sup>; here 1 + 36 + 4 + 9 = 50.)'
    ]
  },
  {
    id: 'ol-euclid-sine-plus-cosine',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-trig',
    level: 'Intermediate', format: 'exact',
    title: 'Sine plus cosine is a fifth',
    prompt: 'The angle x satisfies 0 &lt; x &lt; π and sin x + cos x = 1/5. Determine the exact value of tan x.',
    answer: {type: 'number', value: -4 / 3, exact: true},
    hints: ['Square both sides and use sin<sup>2</sup> x + cos<sup>2</sup> x = 1 to find sin x cos x.', 'Now you know the sum and the product of sin x and cos x.'],
    solution: [
      'Squaring gives 1 + 2 sin x cos x = 1/25, so sin x cos x = −12/25.',
      'So sin x and cos x are the two roots of t<sup>2</sup> − t/5 − 12/25 = 0, that is (t − 4/5)(t + 3/5) = 0, namely 4/5 and −3/5.',
      'Since 0 &lt; x &lt; π, sin x &gt; 0, so sin x = 4/5 and cos x = −3/5 (check: 4/5 − 3/5 = 1/5). Hence tan x = −4/3.'
    ]
  },
  {
    id: 'ol-euclid-geometric-roots',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-polynomials',
    level: 'Intermediate', format: 'integer',
    title: 'Roots in geometric sequence',
    prompt: 'The three roots of x<sup>3</sup> − 14x<sup>2</sup> + kx − 64 = 0 are real and form a geometric sequence. Determine k.',
    answer: 56,
    hints: ['Write the roots as a/r, a and ar. What is their product?'],
    solution: [
      'Write the roots as a/r, a and ar. By Vieta’s formulas their product is 64, so a<sup>3</sup> = 64 and the middle root is a = 4.',
      'Substituting x = 4: 64 − 224 + 4k − 64 = 0, so 4k = 224 and k = 56.',
      'Check: x<sup>3</sup> − 14x<sup>2</sup> + 56x − 64 = (x − 4)(x<sup>2</sup> − 10x + 16) = (x − 2)(x − 4)(x − 8), and 2, 4, 8 is a geometric sequence. So k = 56.'
    ]
  },
  {
    id: 'ol-euclid-five-cycle',
    contest: 'euclid', track: 'Euclid', topic: 'number', topicId: 'nt-sequences',
    level: 'Challenge', format: 'integer',
    title: 'A sequence that repeats',
    prompt: 'A sequence has t<sub>1</sub> = 2, t<sub>2</sub> = 3 and t<sub>n</sub> = (1 + t<sub>n−1</sub>)/t<sub>n−2</sub> for n ≥ 3. Determine t<sub>1</sub> + t<sub>2</sub> + ⋯ + t<sub>2026</sub>.',
    answer: 3647,
    hints: ['Compute the first seven terms.', 'Each term depends only on the two before it, so once two consecutive terms repeat, the whole sequence repeats.'],
    solution: [
      'The terms are t<sub>3</sub> = (1 + 3)/2 = 2, t<sub>4</sub> = (1 + 2)/3 = 1, t<sub>5</sub> = (1 + 1)/2 = 1, t<sub>6</sub> = (1 + 1)/1 = 2 and t<sub>7</sub> = (1 + 2)/1 = 3.',
      'Since (t<sub>6</sub>, t<sub>7</sub>) = (t<sub>1</sub>, t<sub>2</sub>) and each term is determined by the two before it, the sequence repeats with period 5: 2, 3, 2, 1, 1, 2, 3, …. Each block of five adds up to 9.',
      'As 2026 = 5 × 405 + 1, the sum is 405 × 9 + t<sub>2026</sub> = 3645 + t<sub>1</sub> = 3645 + 2 = 3647. (This recurrence has period 5 for every positive starting pair: it is Lyness’s 5-cycle.)'
    ]
  },
  {
    id: 'ol-euclid-difference-of-squares',
    contest: 'euclid', track: 'Euclid', topic: 'number', topicId: 'nt-diophantine',
    level: 'Challenge', format: 'integer',
    title: 'Differences of two squares',
    prompt: 'Determine the number of integers n with 1 ≤ n ≤ 1000 that can be written as n = x<sup>2</sup> − y<sup>2</sup> for some positive integers x and y.',
    answer: 748,
    hints: ['Write n = (x − y)(x + y). The two factors have the same parity.', 'Which n ≡ 2 (mod 4) work? Then check the small cases n = 1 and n = 4 carefully, remembering that y ≥ 1.'],
    solution: [
      'If n = x<sup>2</sup> − y<sup>2</sup> with x &gt; y ≥ 1, put a = x − y and b = x + y. Then n = ab, a and b have the same parity (their sum 2x is even), and 1 ≤ a &lt; b. Conversely, if n = ab with a and b of the same parity and 1 ≤ a &lt; b, then x = (a + b)/2 and y = (b − a)/2 are positive integers with x<sup>2</sup> − y<sup>2</sup> = n.',
      'If n ≡ 2 (mod 4) there is no such factorisation: two odd factors give an odd product, and two even factors give a multiple of 4. So the 250 numbers 2, 6, …, 998 fail.',
      'If n is odd and n ≥ 3, take a = 1 and b = n. If n = 4k with k ≥ 2, take a = 2 and b = 2k. The two remaining numbers fail: 1 = 1 × 1 needs a &lt; b, and 4 = 1 × 4 has factors of different parity while 4 = 2 × 2 has a = b.',
      'So the numbers that work are those not ≡ 2 (mod 4) other than 1 and 4: 1000 − 250 − 2 = 748.'
    ]
  },
  {
    id: 'ol-euclid-incentre-circumcentre',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-centres',
    level: 'Challenge', format: 'exact',
    title: 'Two centres of 13, 14, 15',
    prompt: 'Triangle ABC has AB = 13, BC = 14 and CA = 15. Determine the exact distance between its incentre and its circumcentre.',
    figure: {view: [-1.4, 15.4, -1.4, 13.2], equal: true, items: [{poly: [[5, 12], [0, 0], [14, 0]], color: 'blue'}, {circle: [[6, 4], 4], color: 'green'}, {seg: [[5, 12], [0, 0]], color: 'blue', label: '$13$', anchor: 'nw'}, {seg: [[0, 0], [14, 0]], color: 'blue', label: '$14$', anchor: 's'}, {seg: [[14, 0], [5, 12]], color: 'blue', label: '$15$', anchor: 'ne'}, {point: [5, 12], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'sw', color: 'white'}, {point: [14, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [6, 4], label: '$I$', anchor: 'w', color: 'green'}, {point: [7, 4.125], label: '$O$', anchor: 'e', color: 'yellow'}]},
    answer: {type: 'expr', value: 'sqrt(65)/8', vars: []},
    hints: ['Heron’s formula gives the area; then r = area/s and R = abc/(4 × area).', 'Euler’s formula: OI<sup>2</sup> = R(R − 2r).'],
    solution: [
      'The semi-perimeter is s = 21, so by Heron’s formula the area is √(21 × 8 × 7 × 6) = √7056 = 84.',
      'The inradius is r = 84/21 = 4 and the circumradius is R = (13 × 14 × 15)/(4 × 84) = 2730/336 = 65/8.',
      'By Euler’s formula, OI<sup>2</sup> = R(R − 2r) = (65/8)(65/8 − 8) = (65/8)(1/8) = 65/64, so OI = √65/8.',
      'Check with coordinates: B = (0, 0), C = (14, 0), A = (5, 12). The incentre is (14A + 15B + 13C)/42 = (6, 4) and the circumcentre is (7, 33/8), so OI<sup>2</sup> = 1 + 1/64 = 65/64.'
    ]
  },
  {
    id: 'ol-euclid-sine-meets-line',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-trig',
    level: 'Challenge', format: 'integer',
    title: 'A sine wave and a gentle line',
    prompt: 'Determine the number of real solutions of the equation sin x = x/100.',
    answer: 63,
    hints: ['Every solution has |x| ≤ 100, and if x is a solution then so is −x.', 'For x &gt; 0, solutions can only lie where sin x &gt; 0, on the intervals (2kπ, (2k + 1)π). How many crossings are there on each?'],
    solution: [
      'Since |sin x| ≤ 1, every solution has |x| ≤ 100. If x is a solution so is −x, and x = 0 is a solution. So we count the positive solutions, double, and add 1.',
      'For x &gt; 0 we need sin x = x/100 &gt; 0, so x lies in an interval I<sub>k</sub> = (2kπ, (2k + 1)π). As 31π ≈ 97.4 &lt; 100 &lt; 32π ≈ 100.5, only I<sub>0</sub>, I<sub>1</sub>, …, I<sub>15</sub> can contain solutions, and all of them lie in (0, 100).',
      'Let g(x) = sin x − x/100. On each closed interval [2kπ, (2k + 1)π], g′′(x) = −sin x &lt; 0 except at the endpoints, so g is strictly concave there and has at most two zeros. For 1 ≤ k ≤ 15, g is negative at both ends and g((2k + ½)π) = 1 − (2k + ½)π/100 &gt; 0, because (2k + ½)π ≤ 30.5π &lt; 96. So g has exactly two zeros in I<sub>k</sub>. On [0, π], g(0) = 0, g(π/2) &gt; 0 and g(π) &lt; 0, so besides x = 0 it has exactly one zero, which lies in (π/2, π).',
      'There are 1 + 15 × 2 = 31 positive solutions, so the total is 2 × 31 + 1 = 63.'
    ]
  }
];
