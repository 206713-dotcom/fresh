// Vertex Maths v2 contest problems: counting, probability, geometry and logic. Original problems in the style of each contest.
// Format and rules: tools/PROBLEMS.md. Check with: node tools/check-problems.mjs
export const PROBLEMS_COMB_GEOM = [
  // ───────────────────────────────────────────── AMC 8
  {
    id: 'cg-amc8-twin-handshakes',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-graphs',
    level: 'Warm-up', format: 'choice',
    title: 'Twins who don’t shake',
    prompt: 'Nine members come to a club meeting. Every two members shake hands exactly once, except for one pair of twins, who do not shake hands with each other at all. How many handshakes take place?',
    choices: ['34', '35', '36', '70', '72'],
    answer: 1,
    hints: ['First count the handshakes if everyone shook hands with everyone else.', 'Each handshake involves two people, so be careful not to count it twice.'],
    solution: [
      'Each of the 9 members would shake hands with the other 8, which gives 9 × 8 = 72 “hand-offers”. Every handshake uses two of these, so a full meeting has 72 ÷ 2 = 36 handshakes.',
      'Exactly one of those handshakes, the one between the twins, does not happen. So there are 36 − 1 = 35 handshakes.',
      'Forgetting to halve gives 72 (or 70 after also removing the twins’ two hand-offers), and forgetting the twins gives 36.'
    ]
  },
  {
    id: 'cg-amc8-digit-sum-five',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-counting',
    level: 'Warm-up', format: 'choice',
    title: 'Digits adding to five',
    prompt: 'How many three-digit positive integers have digits that add up to 5? (For example, 203 is one of them.)',
    choices: ['6', '8', '10', '15', '21'],
    answer: 3,
    hints: ['Sort the numbers by their first digit, which cannot be 0.', 'Once the first digit is fixed, how many ways can the last two digits share what is left?'],
    solution: [
      'The first digit is between 1 and 5. If it is h, the last two digits must add up to 5 − h, and a pair of digits adding to m can be chosen in m + 1 ways (the tens digit is any of 0, 1, …, m).',
      'First digit 5: 1 way (500). First digit 4: 2 ways. First digit 3: 3 ways. First digit 2: 4 ways. First digit 1: 5 ways.',
      'The total is 1 + 2 + 3 + 4 + 5 = 15. Allowing a leading zero would wrongly give 21, and forbidding the digit 0 altogether would give only 6.'
    ]
  },
  {
    id: 'cg-amc8-dice-threes',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-probability',
    level: 'Warm-up', format: 'choice',
    title: 'A product with a three',
    prompt: 'Two fair six-sided dice are rolled. What is the probability that the product of the two numbers rolled is a multiple of 3?',
    choices: ['1/9', '1/3', '4/9', '5/9', '2/3'],
    answer: 3,
    hints: ['When is the product not a multiple of 3?', 'Since 3 is prime, the product is a multiple of 3 exactly when one of the dice is.'],
    solution: [
      'Because 3 is prime, the product is a multiple of 3 exactly when at least one die shows 3 or 6. It is easier to count the opposite event.',
      'A single die avoids 3 and 6 with probability 4/6 = 2/3, so both dice avoid them with probability (2/3) × (2/3) = 4/9.',
      'The probability we want is 1 − 4/9 = 5/9. Adding 1/3 + 1/3 = 2/3 counts the roll with two multiples of 3 twice.'
    ]
  },
  {
    id: 'cg-amc8-row-of-islanders',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'pr-logic',
    level: 'Intermediate', format: 'choice',
    title: 'Five islanders in a row',
    prompt: 'On an island, every person is either a knight, who always tells the truth, or a knave, who always lies. Five islanders A, B, C, D and E stand in a row in that order from left to right. Each of A, B, C and D says: “The person immediately to my right is a knave.” Then E says: “A and I are the same type.” How many of the five are knights?',
    choices: ['1', '2', '3', '4', '5'],
    answer: 2,
    hints: ['If A is a knight, what is B? If A is a knave, what is B?', 'The first four statements force the types to alternate. Now test E’s statement.'],
    solution: [
      'A speaker who calls the next person a knave is telling the truth exactly when the next person really is a knave. So a knight is followed by a knave and a knave is followed by a knight: the types alternate along the row.',
      'If A is a knave, the row is knave, knight, knave, knight, knave. Then A and E are the same type, so E’s statement is true, but E is a knave. That is impossible.',
      'So A is a knight and the row is knight, knave, knight, knave, knight. Now A and E are both knights, so E’s statement is true, as it must be. There are 3 knights.'
    ]
  },
  {
    id: 'cg-amc8-corner-triangle',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-areas',
    level: 'Warm-up', format: 'choice',
    title: 'Two midpoints and a corner',
    prompt: 'Square ABCD has side length 6, with its vertices labelled in order around the square. E is the midpoint of side BC and F is the midpoint of side CD. What is the area of triangle AEF?',
    figure: {view: [-1, 7, -1, 7], equal: true, items: [{poly: [[0, 6], [6, 6], [6, 0], [0, 0]], color: 'white'}, {poly: [[0, 6], [6, 3], [3, 0]], fill: true, color: 'blue'}, {seg: [[0, 6], [6, 6]], color: 'white', label: '$6$', anchor: 'n'}, {point: [0, 6], label: '$A$', anchor: 'nw', color: 'white'}, {point: [6, 6], label: '$B$', anchor: 'ne', color: 'white'}, {point: [6, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [0, 0], label: '$D$', anchor: 'sw', color: 'white'}, {point: [6, 3], label: '$E$', anchor: 'e'}, {point: [3, 0], label: '$F$', anchor: 's'}]},
    choices: ['4.5', '9', '13.5', '18', '22.5'],
    answer: 2,
    hints: ['Triangle AEF is what is left when three right-angled triangles are cut off the square.'],
    solution: [
      'Cutting triangle AEF out of the square leaves three right-angled triangles: ABE, ADF and ECF.',
      'Triangles ABE and ADF each have legs 6 and 3, so each has area (1/2) × 6 × 3 = 9. Triangle ECF has legs 3 and 3, so its area is 4.5.',
      'The area of triangle AEF is 36 − 9 − 9 − 4.5 = 13.5. Forgetting the small corner triangle gives 18.'
    ]
  },
  {
    id: 'cg-amc8-golden-angle',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-angles',
    level: 'Intermediate', format: 'choice',
    title: 'Two isosceles pieces',
    prompt: 'In triangle ABC, AB = AC. Point D lies on side BC so that AD = BD and CD = CA. What is the size of angle BAC?',
    figure: {view: [-0.7, 7.2, -0.9, 3.2], equal: true, items: [{poly: [[3.236, 2.351], [0, 0], [6.472, 0]], color: 'white'}, {seg: [[3.236, 2.351], [2.472, 0]], color: 'blue'}, {point: [3.236, 2.351], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'sw', color: 'white'}, {point: [6.472, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [2.472, 0], label: '$D$', anchor: 's'}]},
    choices: ['36°', '72°', '90°', '108°', '120°'],
    answer: 3,
    hints: ['Call angle ABC x. Which other angles in the figure are also equal to x?', 'Angle ADC is an exterior angle of triangle ABD.'],
    solution: [
      'Let ∠ABC = x. Since AB = AC, also ∠ACB = x. Since AD = BD, triangle ABD is isosceles, so ∠BAD = x.',
      'The exterior angle of triangle ABD at D is ∠ADC = x + x = 2x. Since CD = CA, triangle CAD is isosceles, so ∠CAD = ∠CDA = 2x.',
      'The angles of triangle ADC give x + 2x + 2x = 180°, so x = 36°. Then ∠BAC = ∠BAD + ∠DAC = 36° + 72° = 108°.'
    ]
  },
  {
    id: 'cg-amc8-hollow-faces',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-3d',
    level: 'Intermediate', format: 'choice',
    title: 'Holes in a cube',
    prompt: 'A 3 × 3 × 3 cube is built from 27 unit cubes. The unit cube in the centre of each of the six faces is removed; the unit cube at the very centre of the large cube stays where it is (imagine it held in place). What is the total surface area of all the cubes that remain, counting every exposed face?',
    figure: {view: [-0.45, 4.599, -0.45, 4.414], equal: true, items: [{seg: [[1, 0], [1, 3]], color: 'muted'}, {seg: [[0, 1], [3, 1]], color: 'muted'}, {seg: [[2, 0], [2, 3]], color: 'muted'}, {seg: [[0, 2], [3, 2]], color: 'muted'}, {seg: [[1, 3], [2.149, 3.964]], color: 'muted'}, {seg: [[0.383, 3.321], [3.383, 3.321]], color: 'muted'}, {seg: [[2, 3], [3.149, 3.964]], color: 'muted'}, {seg: [[0.766, 3.643], [3.766, 3.643]], color: 'muted'}, {seg: [[3.383, 0.321], [3.383, 3.321]], color: 'muted'}, {seg: [[3, 1], [4.149, 1.964]], color: 'muted'}, {seg: [[3.766, 0.643], [3.766, 3.643]], color: 'muted'}, {seg: [[3, 2], [4.149, 2.964]], color: 'muted'}, {poly: [[1, 2], [1, 1], [1.383, 1.321], [1.383, 2]], fill: true, color: 'muted'}, {poly: [[1.383, 1.321], [1, 1], [2, 1], [2, 1.321]], fill: true, color: 'muted'}, {poly: [[1.383, 1.321], [2, 1.321], [2, 2], [1.383, 2]], fill: true, color: 'blue'}, {poly: [[1.383, 3.321], [1.766, 3.321], [1.766, 3.643]], fill: true, color: 'muted'}, {poly: [[1.766, 3.643], [1.766, 3.321], [2.383, 3.321], [2.766, 3.643]], fill: true, color: 'muted'}, {poly: [], fill: true, color: 'blue'}, {poly: [[3.383, 1.321], [3.766, 1.643], [3.383, 1.643]], fill: true, color: 'muted'}, {poly: [[3.383, 2.321], [3.383, 1.643], [3.766, 1.643], [3.766, 2.643]], fill: true, color: 'muted'}, {poly: [], fill: true, color: 'blue'}, {poly: [[0, 0], [3, 0], [3, 3], [0, 3]], color: 'white'}, {poly: [[0, 3], [3, 3], [4.149, 3.964], [1.149, 3.964]], color: 'white'}, {poly: [[3, 0], [4.149, 0.964], [4.149, 3.964], [3, 3]], color: 'white'}]},
    choices: ['48', '54', '72', '78', '84'],
    answer: 3,
    hints: ['Start from the surface area of the full cube, 54.', 'When one face-centre cube is removed, how many unit squares of surface disappear and how many new ones appear?'],
    solution: [
      'The full cube has surface area 6 × 9 = 54.',
      'Removing one face-centre cube takes away 1 unit square of surface, the square that was on the outside. It uncovers 5 new unit squares: the four walls of the hole and its floor, which is a face of the central cube. So each removal adds 5 − 1 = 4.',
      'The six removals add 6 × 4 = 24, giving 54 + 24 = 78. Forgetting the floor of each hole gives 72; forgetting the lost outside square gives 84.'
    ]
  },

  // ───────────────────────────────────────────── AMC 10
  {
    id: 'cg-amc10-round-table',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-combinations',
    level: 'Intermediate', format: 'choice',
    title: 'No neighbours chosen',
    prompt: 'Ten people sit equally spaced around a round table. In how many ways can three of them be chosen so that no two of the chosen people sit next to each other?',
    choices: ['35', '40', '50', '56', '70'],
    answer: 2,
    hints: ['Count the good choices that include one particular person first.', 'Once that person is chosen, their two neighbours are ruled out and the other seven people sit in a row.'],
    solution: [
      'Fix one person, P. If P is chosen, P’s two neighbours cannot be, and the remaining 7 people sit in a row. We need 2 of them with no two adjacent.',
      'Choosing 2 non-adjacent people from a row of 7 is the same as choosing 2 from 6 and then spreading them out by one seat, so there are C(6, 2) = 15 ways. Thus P is in 15 good choices.',
      'By symmetry each of the 10 people is in 15 good choices, and each choice contains 3 people, so the number of choices is 10 × 15 ÷ 3 = 50.',
      'The row formula C(8, 3) = 56 ignores that the first and last seats are neighbours. Subtracting 10 × 8 adjacent-pair choices from 120 without adding back the runs of three gives 40.'
    ]
  },
  {
    id: 'cg-amc10-careful-stairs',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-recursion',
    level: 'Intermediate', format: 'choice',
    title: 'Never two long strides',
    prompt: 'Kofi climbs a staircase of 10 steps. Each stride takes him up either 1 step or 2 steps, but he never takes two 2-step strides in a row. In how many different ways can he climb the staircase?',
    choices: ['28', '41', '55', '60', '89'],
    answer: 1,
    hints: ['Let f(n) be the number of ways to climb n steps. Look at the last stride.', 'If the last stride is a 2, what must the stride before it be?'],
    solution: [
      'Let f(n) count the ways to climb n steps. If the last stride is 1 step, the first n − 1 steps can be climbed in f(n − 1) ways. If the last stride is 2 steps, the stride before it (if any) is a 1, so the first n − 3 steps can be climbed in f(n − 3) ways.',
      'So f(n) = f(n − 1) + f(n − 3), with f(0) = 1, f(1) = 1 and f(2) = 2 (1 + 1 or a single 2).',
      'Then f(3) = 3, f(4) = 4, f(5) = 6, f(6) = 9, f(7) = 13, f(8) = 19, f(9) = 28 and f(10) = 41.',
      'Without the rule the count would be the Fibonacci number 89.'
    ]
  },
  {
    id: 'cg-amc10-none-of-three',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-pie',
    level: 'Intermediate', format: 'choice',
    title: 'Dodging 4, 5 and 6',
    prompt: 'How many integers from 1 to 600 inclusive are divisible by none of 4, 5 and 6?',
    choices: ['280', '300', '320', '325', '330'],
    answer: 2,
    hints: ['Count the integers divisible by at least one of 4, 5 and 6 using inclusion–exclusion.', 'A number divisible by both 4 and 6 is a multiple of their lowest common multiple, which is not 24.'],
    solution: [
      'Up to 600 there are 150 multiples of 4, 120 of 5 and 100 of 6.',
      'Pairs use lowest common multiples: lcm(4, 5) = 20 gives 30, lcm(4, 6) = 12 gives 50 and lcm(5, 6) = 30 gives 20. All three: lcm(4, 5, 6) = 60 gives 10.',
      'By inclusion–exclusion, 150 + 120 + 100 − 30 − 50 − 20 + 10 = 280 integers are divisible by at least one of them, so 600 − 280 = 320 are divisible by none.',
      'Using 24 instead of 12 and 120 instead of 60 (multiplying instead of taking lowest common multiples) gives 300, and using 120 instead of 60 alone gives 325.'
    ]
  },
  {
    id: 'cg-amc10-parallel-cut',
    contest: 'amc', track: 'AMC 10', topic: 'geometry', topicId: 'ge-similarity',
    level: 'Warm-up', format: 'choice',
    title: 'A cut parallel to the base',
    prompt: 'Triangle ABC has area 72. Points D on side AB and E on side AC are such that DE is parallel to BC and AD : DB = 1 : 2. What is the area of quadrilateral DBCE?',
    figure: {view: [-1, 10, -1, 7.5], equal: true, items: [{poly: [[2, 4.333], [0, 0], [9, 0], [5, 4.333]], fill: true, color: 'green'}, {poly: [[3, 6.5], [0, 0], [9, 0]], color: 'white'}, {seg: [[2, 4.333], [5, 4.333]], color: 'green'}, {point: [3, 6.5], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'sw', color: 'white'}, {point: [9, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [2, 4.333], label: '$D$', anchor: 'w'}, {point: [5, 4.333], label: '$E$', anchor: 'e'}]},
    choices: ['8', '36', '48', '54', '64'],
    answer: 4,
    hints: ['Triangle ADE is similar to triangle ABC. What is the scale factor?', 'Areas scale by the square of the length scale factor.'],
    solution: [
      'Since DE ∥ BC, triangle ADE is similar to triangle ABC with scale factor AD/AB = 1/3 (not 1/2: AB is 3 parts long).',
      'Areas scale by (1/3)² = 1/9, so triangle ADE has area 72/9 = 8.',
      'The quadrilateral DBCE has area 72 − 8 = 64. Scaling the area by 1/3 instead of 1/9 gives 48.'
    ]
  },
  {
    id: 'cg-amc10-hidden-lattice',
    contest: 'amc', track: 'AMC 10', topic: 'geometry', topicId: 'ge-coordinates',
    level: 'Intermediate', format: 'choice',
    title: 'Points inside a triangle',
    prompt: 'How many points with integer coordinates lie strictly inside the triangle with vertices (0, 0), (12, 0) and (0, 9)?',
    choices: ['42', '43', '44', '45', '54'],
    answer: 1,
    hints: ['The triangle is half of the 12 × 9 rectangle with a corner at the origin.', 'Which lattice points lie exactly on the long side?'],
    solution: [
      'The rectangle with corners (0, 0) and (12, 9) has 11 × 8 = 88 lattice points strictly inside it. Its diagonal from (12, 0) to (0, 9) splits it into our triangle and a congruent copy.',
      'On that diagonal, 3x + 4y = 36. Inside the rectangle the lattice points on it are (4, 6) and (8, 3), since gcd(12, 9) = 3 cuts it into 3 equal pieces.',
      'The other 88 − 2 = 86 points split evenly between the two halves (the half-turn about the rectangle’s centre swaps them), so 43 lie strictly inside the triangle. Pick’s theorem agrees: 54 = 43 + 24/2 − 1.',
      'Forgetting the two points on the diagonal gives 44.'
    ]
  },
  {
    id: 'cg-amc10-two-chords',
    contest: 'amc', track: 'AMC 10', topic: 'geometry', topicId: 'ge-circles',
    level: 'Warm-up', format: 'choice',
    title: 'Two parallel chords',
    prompt: 'A circle has a chord AB of length 24 whose distance from the centre is 5. A second chord CD of length 10 is parallel to AB and lies on the other side of the centre. What is the distance between the two chords?',
    figure: {view: [-15, 15, -14.8, 14.8], equal: true, items: [{circle: [[0, 0], 13], color: 'white'}, {seg: [[-12, 5], [12, 5]], color: 'blue', label: '$24$', anchor: 'n'}, {seg: [[-5, -12], [5, -12]], color: 'green', label: '$10$', anchor: 'n'}, {point: [0, 0], label: '$O$', anchor: 's', color: 'white'}, {point: [-12, 5], label: '$A$', anchor: 'w', color: 'blue'}, {point: [12, 5], label: '$B$', anchor: 'e', color: 'blue'}, {point: [-5, -12], label: '$C$', anchor: 'sw', color: 'green'}, {point: [5, -12], label: '$D$', anchor: 'se', color: 'green'}]},
    choices: ['7', '12', '13', '17', '18'],
    answer: 3,
    hints: ['The perpendicular from the centre to a chord bisects the chord.'],
    solution: [
      'The perpendicular from the centre O bisects AB, giving a right-angled triangle with legs 12 and 5. So the radius is √(12² + 5²) = 13.',
      'For CD, half the chord is 5, so its distance from O is √(13² − 5²) = 12.',
      'The chords are on opposite sides of O, so they are 5 + 12 = 17 apart. If they were on the same side the answer would be 7.'
    ]
  },
  {
    id: 'cg-amc10-hexagon-centre',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-probability',
    level: 'Intermediate', format: 'choice',
    title: 'Covering the centre',
    prompt: 'Three of the six vertices of a regular hexagon are chosen at random, all choices being equally likely. What is the probability that the centre of the hexagon lies strictly inside the triangle formed by the three chosen vertices?',
    choices: ['1/10', '1/5', '3/10', '1/2', '7/10'],
    answer: 0,
    hints: ['There are C(6, 3) = 20 triangles. Sort them by shape.', 'If two of the chosen vertices are opposite, where is the centre?'],
    solution: [
      'There are C(6, 3) = 20 triangles. If the triangle has two opposite vertices of the hexagon, one side is a diameter and the centre lies on that side, not strictly inside. There are 3 diameters and 4 choices of third vertex, giving 12 such triangles.',
      'If the three vertices are consecutive, the triangle sits in one corner of the hexagon and misses the centre; there are 6 of these.',
      'The remaining 20 − 12 − 6 = 2 triangles are the two equilateral triangles made of alternate vertices, and they do contain the centre. The probability is 2/20 = 1/10. Counting the centre on a side as inside would give 14/20 = 7/10.'
    ]
  },
  {
    id: 'cg-amc10-take-134',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-games',
    level: 'Challenge', format: 'choice',
    title: 'Take one, three or four',
    prompt: 'A pile contains n counters. Two players take turns; on each turn a player removes 1, 3 or 4 counters from the pile. The player who takes the last counter wins. For how many values of n from 1 to 50 inclusive can the first player force a win?',
    choices: ['14', '28', '34', '36', '43'],
    answer: 3,
    hints: ['Call a pile size losing if the player about to move loses with best play. Work out the first ten pile sizes.', 'A pile is winning if some move leads to a losing pile.'],
    solution: [
      'Call n losing (L) if the player to move loses with best play, and winning (W) otherwise. A pile is W exactly when some move reaches an L pile.',
      'n = 0 is L. Then 1 W, 2 L (the only move reaches 1), 3 W, 4 W, 5 W (to 2), 6 W (to 2), 7 L (moves reach 6, 4 and 3), 8 W (to 7), 9 L (moves reach 8, 6 and 5), 10 W, and the pattern repeats every 7 because each verdict depends only on the previous four.',
      'So the losing sizes are those leaving remainder 0 or 2 on division by 7. From 1 to 50 these are 2, 7, 9, 14, …, 44, 49: seven of each kind, 14 in all.',
      'The first player wins for the other 50 − 14 = 36 values.'
    ]
  },

  // ───────────────────────────────────────────── AMC 12
  {
    id: 'cg-amc12-largest-angle',
    contest: 'amc', track: 'AMC 12', topic: 'geometry', topicId: 'ge-trig',
    level: 'Warm-up', format: 'choice',
    title: 'The widest corner',
    prompt: 'A triangle has sides of lengths 5, 6 and 7. What is the cosine of its largest angle?',
    choices: ['−1/5', '1/7', '1/5', '19/35', '5/7'],
    answer: 2,
    hints: ['The largest angle is opposite the longest side.'],
    solution: [
      'The largest angle θ is opposite the side of length 7. The cosine rule gives 7² = 5² + 6² − 2 × 5 × 6 × cos θ.',
      'So 49 = 61 − 60 cos θ and cos θ = 12/60 = 1/5.',
      'Using the side 5 instead gives 5/7, the cosine of the smallest angle; a sign slip in the cosine rule gives −1/5.'
    ]
  },
  {
    id: 'cg-amc12-max-and-min',
    contest: 'amc', track: 'AMC 12', topic: 'combinatorics', topicId: 'co-probability',
    level: 'Intermediate', format: 'choice',
    title: 'Highest five, lowest two',
    prompt: 'Four fair six-sided dice are rolled. What is the probability that the largest number rolled is exactly 5 and the smallest number rolled is exactly 2?',
    choices: ['1/36', '47/648', '55/648', '175/1296', '16/81'],
    answer: 2,
    hints: ['First count the rolls in which every die shows 2, 3, 4 or 5.', 'From those, remove the rolls with no 2 and the rolls with no 5, but be careful about rolls with neither.'],
    solution: [
      'There are 6<sup>4</sup> = 1296 equally likely outcomes. The condition holds when every die is in {2, 3, 4, 5}, at least one die shows 2 and at least one shows 5.',
      'There are 4<sup>4</sup> = 256 rolls using only 2–5. Of these, 3<sup>4</sup> = 81 have no 2 and 81 have no 5, while 2<sup>4</sup> = 16 have neither.',
      'By inclusion–exclusion the count is 256 − 81 − 81 + 16 = 110, so the probability is 110/1296 = 55/648. Forgetting to add back the 16 gives 94/1296 = 47/648.'
    ]
  },
  {
    id: 'cg-amc12-hexagonal-slice',
    contest: 'amc', track: 'AMC 12', topic: 'geometry', topicId: 'ge-3d',
    level: 'Intermediate', format: 'choice',
    title: 'Slicing through the centre',
    prompt: 'A cube has edge length 2. A plane passes through the centre of the cube and is perpendicular to one of the cube’s space diagonals. What is the area of the cross-section of the cube cut by this plane?',
    figure: {view: [-0.5, 3.3, -0.6, 3.1], equal: true, items: [{seg: [[0, 0], [2, 0]], color: 'white'}, {seg: [[2, 0], [2.766, 0.643]], color: 'white'}, {seg: [[2.766, 0.643], [0.766, 0.643]], color: 'muted', dashed: true}, {seg: [[0.766, 0.643], [0, 0]], color: 'muted', dashed: true}, {seg: [[0, 2], [2, 2]], color: 'white'}, {seg: [[2, 2], [2.766, 2.643]], color: 'white'}, {seg: [[2.766, 2.643], [0.766, 2.643]], color: 'white'}, {seg: [[0.766, 2.643], [0, 2]], color: 'white'}, {seg: [[0, 0], [0, 2]], color: 'white'}, {seg: [[2, 0], [2, 2]], color: 'white'}, {seg: [[2.766, 0.643], [2.766, 2.643]], color: 'white'}, {seg: [[0.766, 0.643], [0.766, 2.643]], color: 'muted', dashed: true}, {seg: [[0, 2], [2.766, 0.643]], color: 'orange', dashed: true}, {point: [1.383, 1.321], color: 'orange'}, {seg: [[0, 0], [2, 0]], color: 'white', label: '$2$', anchor: 's'}]},
    choices: ['3√3/2', '2√3', '3√3', '4√2', '6√3'],
    answer: 2,
    hints: ['Use coordinates: the cube is 0 ≤ x, y, z ≤ 2 and the diagonal runs from (0, 0, 0) to (2, 2, 2).', 'Which edges does the plane x + y + z = 3 cross, and where?'],
    solution: [
      'Place the cube at 0 ≤ x, y, z ≤ 2. The diagonal from (0, 0, 0) to (2, 2, 2) has direction (1, 1, 1), so the plane is x + y + z = 3.',
      'This plane misses the 6 edges at the two ends of the diagonal (there x + y + z is at most 2 or at least 4) and crosses each of the other 6 edges at its midpoint, for example (2, 1, 0) and (2, 0, 1). So the section is a hexagon with 6 equal sides of length √2 and, by symmetry, equal angles: it is regular.',
      'A regular hexagon of side s has area (3√3/2)s², so the area is (3√3/2) × 2 = 3√3.',
      'The triangle through three vertices has area 2√3, and the rectangle through two opposite edges has area 4√2; neither is this slice.'
    ]
  },
  {
    id: 'cg-amc12-one-right-letter',
    contest: 'amc', track: 'AMC 12', topic: 'combinatorics', topicId: 'co-pie',
    level: 'Intermediate', format: 'choice',
    title: 'Exactly one letter home',
    prompt: 'Five letters are written to five different people, and five matching addressed envelopes are prepared. The letters are put into the envelopes at random, one letter per envelope. What is the probability that exactly one letter ends up in its correct envelope?',
    choices: ['1/5', '1/3', '11/30', '3/8', '1/2'],
    answer: 3,
    hints: ['Choose which letter is correct, then count the ways for the other four to be all wrong.', 'Count arrangements of four letters with none correct by inclusion–exclusion.'],
    solution: [
      'Choose the one correct letter: 5 ways. The other four letters must all be in wrong envelopes.',
      'By inclusion–exclusion, the number of arrangements of 4 letters with none correct is 4! − C(4, 1)3! + C(4, 2)2! − C(4, 3)1! + C(4, 4)0! = 24 − 24 + 12 − 4 + 1 = 9.',
      'So 5 × 9 = 45 of the 5! = 120 arrangements work, and the probability is 45/120 = 3/8.',
      'The probability that no letter is correct is 44/120 = 11/30, a different question.'
    ]
  },
  {
    id: 'cg-amc12-wheel-colours',
    contest: 'amc', track: 'AMC 12', topic: 'combinatorics', topicId: 'co-graphs',
    level: 'Intermediate', format: 'choice',
    title: 'Colouring a badge',
    prompt: 'A round badge is divided into 7 regions: a central hexagon and a ring of 6 regions around it. Each ring region borders the central hexagon and its two neighbours in the ring. Each region is painted one of 4 colours so that regions sharing a border always get different colours. In how many ways can the badge be painted?',
    figure: {view: [-3.4, 3.4, -3.4, 3.4], equal: true, items: [{poly: [[0, 1.4], [-1.212, 0.7], [-1.212, -0.7], [0, -1.4], [1.212, -0.7], [1.212, 0.7]], fill: true, color: 'blue'}, {circle: [[0, 0], 3], color: 'white'}, {seg: [[0, 1.4], [0, 3]], color: 'white'}, {seg: [[-1.212, 0.7], [-2.598, 1.5]], color: 'white'}, {seg: [[-1.212, -0.7], [-2.598, -1.5]], color: 'white'}, {seg: [[0, -1.4], [0, -3]], color: 'white'}, {seg: [[1.212, -0.7], [2.598, -1.5]], color: 'white'}, {seg: [[1.212, 0.7], [2.598, 1.5]], color: 'white'}]},
    choices: ['256', '264', '384', '732', '972'],
    answer: 1,
    hints: ['Paint the centre first. How many colours are left for the ring?', 'Count colourings of a ring of 6 with 3 colours: compare it with a row of 6, where the two ends may or may not match.'],
    solution: [
      'The centre can be painted in 4 ways, and then every ring region must use one of the other 3 colours. So we need c₆, the number of ways to colour a ring of 6 regions with 3 colours, neighbours different.',
      'A row of n regions can be coloured in 3 × 2<sup>n−1</sup> ways. In such a row the two ends either differ (a valid ring of n) or match (then merging the two ends gives a valid ring of n − 1). So c<sub>n</sub> + c<sub>n−1</sub> = 3 × 2<sup>n−1</sup>.',
      'Starting from c₃ = 6: c₄ = 24 − 6 = 18, c₅ = 48 − 18 = 30, c₆ = 96 − 30 = 66.',
      'The total is 4 × 66 = 264. Treating the ring as a row gives 4 × 96 = 384, and ignoring the centre gives the 4-colour ring count 732.'
    ]
  },
  {
    id: 'cg-amc12-centres-apart',
    contest: 'amc', track: 'AMC 12', topic: 'geometry', topicId: 'ge-centres',
    level: 'Challenge', format: 'choice',
    title: 'Incentre to circumcentre',
    prompt: 'A triangle has sides of lengths 13, 14 and 15. What is the distance between its incentre and its circumcentre?',
    figure: {view: [-2, 16, -4.9, 13.2], equal: true, items: [{circle: [[7, 4.125], 8.125], color: 'muted'}, {circle: [[6, 4], 4], color: 'green'}, {poly: [[5, 12], [0, 0], [14, 0]], color: 'white'}, {seg: [[5, 12], [0, 0]], color: 'white', label: '$13$', anchor: 'nw'}, {seg: [[0, 0], [14, 0]], color: 'white', label: '$14$', anchor: 's'}, {seg: [[14, 0], [5, 12]], color: 'white', label: '$15$', anchor: 'ne'}, {point: [6, 4], label: '$I$', anchor: 'sw', color: 'green'}, {point: [7, 4.125], label: '$O$', anchor: 'ne', color: 'muted'}]},
    choices: ['1/2', '1', '√65/8', '65/64', '√65/4'],
    answer: 2,
    hints: ['Place the side of length 14 on the x-axis from (0, 0) to (14, 0); the third vertex is (5, 12).', 'The inradius is area ÷ semiperimeter, so the incentre is at height 4.'],
    solution: [
      'Put B = (0, 0), C = (14, 0) and A = (5, 12); then AB = 13 and AC = 15. The area is (1/2) × 14 × 12 = 84 and the semiperimeter is 21, so the inradius is 84/21 = 4.',
      'The incentre is the weighted average (14A + 15B + 13C)/42 = (252/42, 168/42) = (6, 4).',
      'The circumcentre lies on x = 7. Its distance to B equals R = abc/(4 × area) = 2730/336 = 65/8, so its height y satisfies 49 + y² = 4225/64, giving y = 33/8.',
      'The distance is √(1² + (33/8 − 4)²) = √(65/64) = √65/8. This agrees with Euler’s formula OI² = R(R − 2r) = (65/8)(1/8). Forgetting the square root gives 65/64.'
    ]
  },
  {
    id: 'cg-amc12-snug-circle',
    contest: 'amc', track: 'AMC 12', topic: 'geometry', topicId: 'ge-circles',
    level: 'Challenge', format: 'choice',
    title: 'A circle in the gap',
    prompt: 'Three circles with radii 1, 2 and 3 are each externally tangent to the other two. A small circle lies in the gap between them and is externally tangent to all three. What is the radius of the small circle?',
    figure: {view: [-2.5, 8.5, -3.4, 3.8], equal: true, items: [{circle: [[1.8, 2.4], 1], color: 'blue'}, {circle: [[0, 0], 2], color: 'green'}, {circle: [[5, 0], 3], color: 'blue'}, {circle: [[1.948, 1.148], 0.261], color: 'orange', fill: true}, {seg: [[1.8, 2.4], [1.8, 3.4]], color: 'blue', label: '$1$', anchor: 'w'}, {seg: [[0, 0], [-2, 0]], color: 'green', label: '$2$', anchor: 's'}, {seg: [[5, 0], [8, 0]], color: 'blue', label: '$3$', anchor: 's'}, {point: [1.8, 2.4], color: 'white'}, {point: [0, 0], color: 'white'}, {point: [5, 0], color: 'white'}]},
    choices: ['1/6', '6/23', '2/7', '6/11', '6'],
    answer: 1,
    hints: ['The centres are 3, 4 and 5 apart, so they form a right-angled triangle.', 'Put the radius-1 centre at the origin and write three distance equations for the small circle’s centre.'],
    solution: [
      'The centres are 1 + 2 = 3, 1 + 3 = 4 and 2 + 3 = 5 apart, a right-angled triangle. Put the radius-1 centre at (0, 0), the radius-2 centre at (3, 0) and the radius-3 centre at (0, 4).',
      'If the small circle has centre (x, y) and radius ρ, then x² + y² = (1 + ρ)², (x − 3)² + y² = (2 + ρ)² and x² + (y − 4)² = (3 + ρ)². Subtracting the first equation from the others gives x = 1 − ρ/3 and y = 1 − ρ/2.',
      'Substituting into the first equation and clearing fractions gives 23ρ² + 132ρ − 36 = 0, that is (23ρ − 6)(ρ + 6) = 0. So ρ = 6/23.',
      'The other root, −6, corresponds to the circle of radius 6 that surrounds and touches all three.'
    ]
  },

  // ───────────────────────────────────────────── AIME
  {
    id: 'cg-aime-capped-sums',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-pie',
    level: 'Intermediate', format: 'integer',
    title: 'Sums with a ceiling',
    prompt: 'Find the number of ordered quadruples (a, b, c, d) of integers with 1 ≤ a, b, c, d ≤ 8 and a + b + c + d = 20.',
    answer: 315,
    hints: ['Without the upper limit, stars and bars counts the solutions in positive integers.', 'Subtract the solutions in which some variable is at least 9, using inclusion–exclusion.'],
    solution: [
      'Without the upper bound, positive solutions of a + b + c + d = 20 number C(19, 3) = 969.',
      'If a ≥ 9, write a = 8 + a′ with a′ ≥ 1; then a′ + b + c + d = 12 has C(11, 3) = 165 positive solutions. The same holds for each of the 4 variables.',
      'If two variables are at least 9, say a = 8 + a′ and b = 8 + b′, then a′ + b′ + c + d = 4 has C(3, 3) = 1 solution; there are C(4, 2) = 6 such pairs. Three variables of at least 9 would already exceed 20.',
      'The count is 969 − 4 × 165 + 6 × 1 = 315.'
    ]
  },
  {
    id: 'cg-aime-tile-corridor',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-recursion',
    level: 'Intermediate', format: 'integer',
    title: 'Tiling a corridor',
    prompt: 'A corridor is a 2 × 10 grid of unit squares. It is to be covered exactly, with no overlaps, by 1 × 2 tiles (which may be placed either way round) and 2 × 2 tiles. In how many ways can this be done?',
    figure: {view: [-0.5, 10.5, -0.6, 2.6], equal: true, aspect: 3.3, items: [{rect: [[0, 0], 1, 2], fill: true, color: 'blue'}, {rect: [[1, 0], 2, 2], fill: true, color: 'green'}, {rect: [[3, 0], 2, 1], fill: true, color: 'blue'}, {rect: [[3, 1], 2, 1], fill: true, color: 'blue'}, {rect: [[5, 0], 1, 2], fill: true, color: 'blue'}, {rect: [[6, 0], 2, 2], fill: true, color: 'green'}, {rect: [[8, 0], 1, 2], fill: true, color: 'blue'}, {rect: [[9, 0], 1, 2], fill: true, color: 'blue'}, {poly: [[0, 0], [10, 0], [10, 2], [0, 2]], color: 'white'}]},
    answer: 683,
    hints: ['Let a<sub>n</sub> be the number of tilings of a 2 × n corridor. How can the rightmost column be covered?'],
    solution: [
      'Let a<sub>n</sub> count tilings of a 2 × n corridor. Look at the right-hand end. Either one upright 1 × 2 tile covers the last column, leaving a 2 × (n − 1) corridor, or the last two columns are covered by two flat 1 × 2 tiles or by one 2 × 2 tile, leaving a 2 × (n − 2) corridor.',
      'So a<sub>n</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub>, with a₁ = 1 and a₂ = 3.',
      'The sequence runs 1, 3, 5, 11, 21, 43, 85, 171, 341, 683, so a₁₀ = 683. (In fact a<sub>n</sub> = (2<sup>n+1</sup> + (−1)<sup>n</sup>)/3.)'
    ]
  },
  {
    id: 'cg-aime-cube-wander',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-probability',
    level: 'Challenge', format: 'integer',
    title: 'A beetle on a cube',
    prompt: 'A beetle starts at a vertex of a cube. Every minute it walks along one of the three edges at its current vertex, chosen at random with equal probability, to the next vertex. The probability that the beetle is back at its starting vertex after exactly 6 minutes is m/n, where m and n are coprime positive integers. Find m + n.',
    answer: 304,
    hints: ['Only the beetle’s distance from the start (0, 1, 2 or 3 edges) matters.', 'From distance 1 it moves to distance 0 with probability 1/3 and to distance 2 with probability 2/3.'],
    solution: [
      'Track the distance d from the start, measured in edges (0, 1, 2 or 3). From d = 0 the beetle always moves to 1; from 1 it moves to 0 with probability 1/3 and to 2 with probability 2/3; from 2 it moves to 1 with probability 2/3 and to 3 with probability 1/3; from 3 it always moves to 2.',
      'Write the probabilities of being at distances (0, 1, 2, 3). After 0 to 6 minutes they are (1, 0, 0, 0), (0, 1, 0, 0), (1/3, 0, 2/3, 0), (0, 7/9, 0, 2/9), (7/27, 0, 20/27, 0), (0, 61/81, 0, 20/81) and finally (61/243, 0, 182/243, 0).',
      'So the probability is 61/243, which is in lowest terms because 243 = 3<sup>5</sup>. The answer is 61 + 243 = 304.'
    ]
  },
  {
    id: 'cg-aime-routh-cevians',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-areas',
    level: 'Intermediate', format: 'integer',
    title: 'The triangle in the middle',
    prompt: 'Triangle ABC has AB = 13, BC = 14 and CA = 15. Points D, E and F lie on sides BC, CA and AB respectively, with BD : DC = CE : EA = AF : FB = 1 : 2. The segments AD, BE and CF enclose a small triangle. Find its area.',
    figure: {view: [-1.6, 15.6, -1.8, 13.4], equal: true, items: [{poly: [[4.714, 1.714], [9.429, 3.429], [4.857, 6.857]], fill: true, color: 'orange'}, {poly: [[5, 12], [0, 0], [14, 0]], color: 'white'}, {seg: [[5, 12], [4.667, 0]], color: 'blue'}, {seg: [[0, 0], [11, 4]], color: 'blue'}, {seg: [[14, 0], [3.333, 8]], color: 'blue'}, {seg: [[5, 12], [0, 0]], color: 'white', label: '$13$', anchor: 'nw', labelAt: 0.66}, {seg: [[0, 0], [14, 0]], color: 'white', label: '$14$', anchor: 's', labelAt: 0.68}, {seg: [[14, 0], [5, 12]], color: 'white', label: '$15$', anchor: 'ne', labelAt: 0.66}, {point: [5, 12], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'sw', color: 'white'}, {point: [14, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [4.667, 0], label: '$D$', anchor: 's', color: 'blue'}, {point: [11, 4], label: '$E$', anchor: 'ne', color: 'blue'}, {point: [3.333, 8], label: '$F$', anchor: 'nw', color: 'blue'}]},
    answer: 12,
    hints: ['First find the area of ABC, then find how BE divides AD.', 'Menelaus’ theorem in triangle ADC with the line through B, E gives AP : PD.'],
    solution: [
      'By Heron’s formula (s = 21) the area of ABC is √(21 × 8 × 7 × 6) = 84.',
      'Let P = AD ∩ BE, Q = BE ∩ CF and R = CF ∩ AD. Menelaus in triangle ADC with the line B, P, E gives (AP/PD)(DB/BC)(CE/EA) = 1, that is (AP/PD)(1/3)(1/2) = 1, so AP : PD = 6 : 1.',
      'Then [ABP] = (AP/AD)[ABD] = (6/7)(1/3)(84) = 24. The ratios are the same at every vertex, so likewise [BCQ] = [CAR] = 24.',
      'These three triangles and triangle PQR fill ABC, so [PQR] = 84 − 3 × 24 = 12, one seventh of the whole.'
    ]
  },
  {
    id: 'cg-aime-tilted-squares',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-coordinates',
    level: 'Intermediate', format: 'integer',
    title: 'Squares on a pinboard',
    prompt: 'A pinboard has 36 pins at the points (x, y) with x, y ∈ {0, 1, 2, 3, 4, 5}. How many squares, of any size and in any orientation, have all four vertices at pins?',
    figure: {view: [-0.5, 5.5, -0.5, 5.5], equal: true, items: [{poly: [[1, 0], [4, 1], [3, 4], [0, 3]], color: 'blue'}, {point: [0, 0], color: 'white'}, {point: [0, 1], color: 'white'}, {point: [0, 2], color: 'white'}, {point: [0, 3], color: 'white'}, {point: [0, 4], color: 'white'}, {point: [0, 5], color: 'white'}, {point: [1, 0], color: 'white'}, {point: [1, 1], color: 'white'}, {point: [1, 2], color: 'white'}, {point: [1, 3], color: 'white'}, {point: [1, 4], color: 'white'}, {point: [1, 5], color: 'white'}, {point: [2, 0], color: 'white'}, {point: [2, 1], color: 'white'}, {point: [2, 2], color: 'white'}, {point: [2, 3], color: 'white'}, {point: [2, 4], color: 'white'}, {point: [2, 5], color: 'white'}, {point: [3, 0], color: 'white'}, {point: [3, 1], color: 'white'}, {point: [3, 2], color: 'white'}, {point: [3, 3], color: 'white'}, {point: [3, 4], color: 'white'}, {point: [3, 5], color: 'white'}, {point: [4, 0], color: 'white'}, {point: [4, 1], color: 'white'}, {point: [4, 2], color: 'white'}, {point: [4, 3], color: 'white'}, {point: [4, 4], color: 'white'}, {point: [4, 5], color: 'white'}, {point: [5, 0], color: 'white'}, {point: [5, 1], color: 'white'}, {point: [5, 2], color: 'white'}, {point: [5, 3], color: 'white'}, {point: [5, 4], color: 'white'}, {point: [5, 5], color: 'white'}]},
    answer: 105,
    hints: ['Every square, tilted or not, fits snugly inside an upright square whose sides pass through its vertices.', 'An upright k × k square contains exactly k squares whose vertices lie on its sides at pins.'],
    solution: [
      'A square with pin vertices has a smallest upright bounding square, of side k for some k from 1 to 5, and each of its vertices lies on a different side of that bounding square.',
      'If one vertex is a distance t from a corner along a side (t = 0, 1, …, k − 1), the other three are forced by rotating through 90°. So each upright k × k square contains exactly k such squares, the case t = 0 being the bounding square itself.',
      'An upright k × k square can be placed in (6 − k)² positions, so the total is 1 × 25 + 2 × 16 + 3 × 9 + 4 × 4 + 5 × 1 = 25 + 32 + 27 + 16 + 5 = 105.'
    ]
  },
  {
    id: 'cg-aime-folded-crease',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-similarity',
    level: 'Warm-up', format: 'integer',
    title: 'Folding corner to corner',
    prompt: 'A rectangular sheet of paper ABCD has AB = 24 and BC = 10. The sheet is folded so that corner C lands exactly on corner A, and then flattened. The length of the crease is m/n, where m and n are coprime positive integers. Find m + n.',
    figure: {view: [-2, 26, -2.6, 12.6], equal: true, items: [{poly: [[0, 0], [24, 0], [24, 10], [0, 10]], color: 'white'}, {seg: [[14.083, 0], [9.917, 10]], color: 'orange', dashed: true}, {seg: [[0, 0], [24, 0]], color: 'white', label: '$24$', anchor: 's', labelAt: 0.3}, {seg: [[24, 0], [24, 10]], color: 'white', label: '$10$', anchor: 'e'}, {point: [0, 0], label: '$A$', anchor: 'sw', color: 'white'}, {point: [24, 0], label: '$B$', anchor: 'se', color: 'white'}, {point: [24, 10], label: '$C$', anchor: 'ne', color: 'white'}, {point: [0, 10], label: '$D$', anchor: 'nw', color: 'white'}]},
    answer: 71,
    hints: ['Every point of the crease is the same distance from A as from C.', 'The crease is the perpendicular bisector of AC. Compare a right-angled triangle on half of the crease with triangle ABC.'],
    solution: [
      'Points on the crease are equidistant from A and C, so the crease is the perpendicular bisector of the diagonal AC. It passes through the midpoint M of AC, and AC = √(24² + 10²) = 26, so AM = 13.',
      'Let the crease meet AB at X. Triangles AMX and ABC both have a right angle (at M and at B) and share the angle at A, so they are similar: XM/AM = BC/AB, giving XM = 13 × 10/24 = 65/12.',
      'By symmetry about M the crease is twice this, 65/6. (X is 169/12 from A, which is inside AB, so the crease does run from AB to CD.) The answer is 65 + 6 = 71.'
    ]
  },
  {
    id: 'cg-aime-cyclic-triples',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-graphs',
    level: 'Challenge', format: 'integer',
    title: 'Rock-paper-scissors triples',
    prompt: 'Seven teams play a tournament in which every two teams play each other exactly once and there are no draws. A set of three teams is called cyclic if each of the three beats one of the other two and loses to the other. What is the largest possible number of cyclic sets?',
    answer: 14,
    hints: ['Count the sets that are not cyclic instead. In such a set, one team beats both others.', 'If team i wins w<sub>i</sub> games, it is the top team of C(w<sub>i</sub>, 2) non-cyclic sets.'],
    solution: [
      'There are C(7, 3) = 35 sets of three teams. A set that is not cyclic has exactly one team that beats the other two. If team i wins w<sub>i</sub> games, it is that team for exactly C(w<sub>i</sub>, 2) sets, so the number of non-cyclic sets is the sum of C(w<sub>i</sub>, 2).',
      'The w<sub>i</sub> add up to the number of games, 21. Since C(w, 2) grows faster and faster, moving a win from a team with more wins to a team with fewer never increases the sum, so the sum is smallest when all w<sub>i</sub> equal 3. It is then at least 7 × C(3, 2) = 21.',
      'So there are at most 35 − 21 = 14 cyclic sets. This is achieved by numbering the teams 0 to 6 around a circle and letting each team beat the next three teams clockwise; then every team wins 3 games. The answer is 14.'
    ]
  },
  {
    id: 'cg-aime-gap-seven',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-pigeonhole',
    level: 'Intermediate', format: 'integer',
    title: 'Avoiding a gap of seven',
    prompt: 'Find the least positive integer n such that every n-element subset of {1, 2, 3, …, 50} contains two numbers that differ by exactly 7.',
    answer: 29,
    hints: ['Split the numbers into chains by their remainder on division by 7, such as 1, 8, 15, …, 50.', 'Within one chain, which numbers can you choose without picking two neighbours?'],
    solution: [
      'Numbers differing by 7 have the same remainder modulo 7, and in each remainder class they are neighbours in the chain r, r + 7, r + 14, …. The chain for remainder 1 has 8 numbers (1 to 50); the other six chains have 7 numbers each.',
      'Cut each chain into consecutive pairs, plus one leftover single number in a chain of odd length. The chain of 8 gives 4 pairs and each chain of 7 gives 3 pairs and a single, so there are 4 + 6 × 4 = 28 groups. Any 29 numbers put two in the same group, and those two differ by 7.',
      'On the other hand, the 28 numbers 1–7, 15–21, 29–35 and 43–49 contain no two that differ by 7. So 28 is not enough, and the answer is 29.'
    ]
  },
  {
    id: 'cg-aime-double-angle',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-trig',
    level: 'Challenge', format: 'integer',
    title: 'One angle twice another',
    prompt: 'In triangle ABC, BC = 28, CA = 16 and ∠BAC = 2∠ABC. Find the perimeter of triangle ABC.',
    figure: {view: [-2.5, 31.5, -3.2, 18.6], equal: true, items: [{poly: [[28.875, 15.976], [0, 0], [28, 0]], color: 'white'}, {angle: [[28, 0], [0, 0], [28.875, 15.976]], label: '$\\theta$', color: 'yellow'}, {angle: [[0, 0], [28.875, 15.976], [28, 0]], label: '$2\\theta$', color: 'yellow'}, {seg: [[0, 0], [28, 0]], color: 'white', label: '$28$', anchor: 's'}, {seg: [[28, 0], [28.875, 15.976]], color: 'white', label: '$16$', anchor: 'e'}, {point: [28.875, 15.976], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'sw', color: 'white'}, {point: [28, 0], label: '$C$', anchor: 's', color: 'white'}]},
    answer: 77,
    hints: ['Draw the bisector of angle A, meeting BC at D. Which triangle becomes isosceles?', 'Triangle CAD is similar to triangle CBA.'],
    solution: [
      'Let the bisector of ∠A meet BC at D. Then ∠DAB = ∠DAC = ∠B, so triangle ABD is isosceles with DA = DB.',
      'Triangles CAD and CBA share the angle at C and have ∠CAD = ∠CBA, so they are similar. Hence CA/CB = CD/CA, giving CD = 16²/28 = 64/7, and so DA = DB = 28 − 64/7 = 132/7.',
      'The same similarity gives AD/BA = CA/CB = 16/28, so AB = (132/7) × (28/16) = 33.',
      'The perimeter is 28 + 16 + 33 = 77. (Check with the identity a² = b(b + c) for ∠A = 2∠B: 784 = 16 × 49.)'
    ]
  },
  {
    id: 'cg-aime-circle-in-gap',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-circles',
    level: 'Intermediate', format: 'integer',
    title: 'Three circles on a line',
    prompt: 'Circles with radii 9 and 4 are externally tangent to each other, and both are tangent to a line ℓ on the same side of it. A third circle, lying in the region bounded by the two circles and ℓ, is tangent to both circles and to ℓ. Its radius is m/n, where m and n are coprime positive integers. Find m + n.',
    figure: {view: [-10.5, 18, -2.2, 19.6], equal: true, items: [{line: [[0, 0], [1, 0]], color: 'muted', label: '$\\ell$', labelAt: 0.94, anchor: 'n'}, {circle: [[0, 9], 9], color: 'blue'}, {circle: [[12, 4], 4], color: 'green'}, {circle: [[7.2, 1.44], 1.44], color: 'orange'}, {seg: [[0, 9], [0, 0]], color: 'blue', label: '$9$', anchor: 'w'}, {seg: [[12, 4], [12, 0]], color: 'green', label: '$4$', anchor: 'e'}, {point: [0, 9], color: 'white'}, {point: [12, 4], color: 'white'}]},
    answer: 61,
    hints: ['Two circles of radii R and r, externally tangent and both touching a line, touch the line at points 2√(Rr) apart.'],
    solution: [
      'For externally tangent circles of radii R and r resting on the same line, the centres are R + r apart and their heights differ by |R − r|, so the points of contact with the line are √((R + r)² − (R − r)²) = 2√(Rr) apart.',
      'The big circles touch ℓ at points 2√(9 × 4) = 12 apart. The small circle, of radius x, touches ℓ between them, at distances 2√(9x) = 6√x and 2√(4x) = 4√x from those points.',
      'So 6√x + 4√x = 12, giving √x = 6/5 and x = 36/25. The answer is 36 + 25 = 61.'
    ]
  },

  // ───────────────────────────────────────────── UKMT Junior
  {
    id: 'cg-ukmtj-race-order',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'pr-logic',
    level: 'Warm-up', format: 'choice',
    title: 'Who came third?',
    prompt: 'Five runners P, Q, R, S and T finished a race with no ties. T finished ahead of Q, and Q finished ahead of R. S finished immediately after P. R was not last. Who finished third?',
    choices: ['P', 'Q', 'R', 'S', 'T'],
    answer: 2,
    hints: ['Who could have been last?'],
    solution: [
      'R was not last, and T and Q were ahead of R, so none of R, Q, T was last. P was not last either, because S finished immediately after P. So S was last and P was fourth.',
      'That leaves T, Q and R in the first three places, in that order. So R finished third.'
    ]
  },
  {
    id: 'cg-ukmtj-square-triangle-angle',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'geometry', topicId: 'ge-angles',
    level: 'Warm-up', format: 'choice',
    title: 'A triangle on a square',
    prompt: 'ABCD is a square. An equilateral triangle ABE is drawn on side AB, outside the square. What is the size of angle DEC?',
    figure: {view: [-1, 5, -0.9, 8.4], equal: true, items: [{poly: [[0, 4], [4, 4], [4, 0], [0, 0]], color: 'white'}, {poly: [[0, 4], [4, 4], [2, 7.464]], color: 'blue'}, {seg: [[2, 7.464], [0, 0]], color: 'orange'}, {seg: [[2, 7.464], [4, 0]], color: 'orange'}, {point: [0, 4], label: '$A$', anchor: 'w', color: 'white'}, {point: [4, 4], label: '$B$', anchor: 'e', color: 'white'}, {point: [4, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [0, 0], label: '$D$', anchor: 'sw', color: 'white'}, {point: [2, 7.464], label: '$E$', anchor: 'n', color: 'white'}]},
    choices: ['15°', '30°', '45°', '60°', '75°'],
    answer: 1,
    hints: ['AD and AE are both equal to AB, so triangle ADE is isosceles. What is angle DAE?'],
    solution: [
      'AD = AB = AE, so triangle ADE is isosceles. Its angle at A is ∠DAB + ∠BAE = 90° + 60° = 150°, so its other two angles are each (180° − 150°)/2 = 15°. Thus ∠AED = 15°, and by symmetry ∠BEC = 15°.',
      'Angle AEB is 60°, so ∠DEC = 60° − 15° − 15° = 30°.'
    ]
  },
  {
    id: 'cg-ukmtj-grid-rectangles',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'co-counting',
    level: 'Intermediate', format: 'choice',
    title: 'Rectangles in a strip',
    prompt: 'A 2 × 4 grid is made of 8 unit squares. How many rectangles of any size (including squares) can be traced along the grid lines?',
    figure: {view: [-0.4, 4.4, -0.4, 2.4], equal: true, items: [{seg: [[0, 0], [0, 2]], color: 'white'}, {seg: [[1, 0], [1, 2]], color: 'white'}, {seg: [[2, 0], [2, 2]], color: 'white'}, {seg: [[3, 0], [3, 2]], color: 'white'}, {seg: [[4, 0], [4, 2]], color: 'white'}, {seg: [[0, 0], [4, 0]], color: 'white'}, {seg: [[0, 1], [4, 1]], color: 'white'}, {seg: [[0, 2], [4, 2]], color: 'white'}]},
    choices: ['11', '18', '30', '36', '60'],
    answer: 2,
    hints: ['A rectangle is fixed by choosing two of the horizontal grid lines and two of the vertical ones.', 'How many horizontal lines are there? How many vertical?'],
    solution: [
      'The grid has 3 horizontal lines and 5 vertical lines. A rectangle is determined by its top and bottom edges (2 of the 3 horizontal lines) and its left and right edges (2 of the 5 vertical lines).',
      'There are 3 ways to pick the horizontal pair and 10 ways to pick the vertical pair, so there are 3 × 10 = 30 rectangles. Counting only the squares would give 8 + 3 = 11.'
    ]
  },
  {
    id: 'cg-ukmtj-double-or-add',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'pr-strategies',
    level: 'Intermediate', format: 'choice',
    title: 'Two buttons to 100',
    prompt: 'A calculator display shows 1. Button A doubles the number on the display and button B adds 1 to it. What is the smallest number of button presses that makes the display show 100?',
    choices: ['6', '7', '8', '9', '10'],
    answer: 2,
    hints: ['Work backwards from 100. Going backwards, an even number can be halved; an odd number must have come from pressing B.'],
    solution: [
      'Work backwards: 100 → 50 → 25 → 24 → 12 → 6 → 3 → 2 → 1, halving even numbers and subtracting 1 from odd ones. Read forwards, this is 8 presses: A, B, A, A, A, B, A, A (1, 2, 3, 6, 12, 24, 25, 50, 100).',
      'Can 7 presses work? Each press at most doubles the number, so after 6 presses the display shows at most 64. The press before 100 must start from 50 or 99, and 99 > 64, so it is 50. Similarly 50 must come in 5 presses from 25 (49 > 32), and 25 is odd, so it must come in 4 presses from 24, which is more than 16. That is impossible.',
      'So the answer is 8.'
    ]
  },

  // ───────────────────────────────────────────── UKMT Intermediate
  {
    id: 'cg-ukmti-same-colour',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'combinatorics', topicId: 'co-probability',
    level: 'Warm-up', format: 'choice',
    title: 'A matching pair of balls',
    prompt: 'A bag contains 4 red balls and 6 blue balls. Two balls are taken out at random, without replacement. What is the probability that they are the same colour?',
    choices: ['2/5', '7/15', '1/2', '13/25', '8/15'],
    answer: 1,
    hints: ['Find the probability that both are red and the probability that both are blue.'],
    solution: [
      'Both red: (4/10) × (3/9) = 12/90. Both blue: (6/10) × (5/9) = 30/90.',
      'The probability of the same colour is 42/90 = 7/15. Replacing the first ball would give (2/5)² + (3/5)² = 13/25 instead.'
    ]
  },
  {
    id: 'cg-ukmti-mixed-committee',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'combinatorics', topicId: 'co-combinations',
    level: 'Warm-up', format: 'choice',
    title: 'A mixed committee',
    prompt: 'A committee of 4 is to be chosen from 5 boys and 4 girls. It must contain at least one boy and at least one girl. How many different committees are possible?',
    choices: ['120', '121', '125', '126', '420'],
    answer: 0,
    hints: ['Count all committees of 4, then remove the ones that break the rule.'],
    solution: [
      'Without the rule there are C(9, 4) = 126 committees. The all-boy committees number C(5, 4) = 5 and the all-girl committee is the single choice C(4, 4) = 1.',
      'So 126 − 5 − 1 = 120 committees are mixed.',
      'Choosing “one boy, one girl, then any two others” gives 5 × 4 × 21 = 420, which counts most committees several times.'
    ]
  },
  {
    id: 'cg-ukmti-two-crescents',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-areas',
    level: 'Intermediate', format: 'choice',
    title: 'Two crescents',
    prompt: 'A right-angled triangle has legs 6 and 8 and hypotenuse 10. A semicircle is drawn outwards on each leg, with that leg as its diameter. A third semicircle is drawn on the hypotenuse as diameter, on the same side as the triangle, so that it passes through the right-angled corner. What is the total area of the two crescent-shaped regions that lie inside the small semicircles but outside the large one?',
    figure: {view: [-4.2, 10.4, -5, 8.6], equal: true, items: [{poly: [[0, 0], [0.022, -0.418], [0.087, -0.832], [0.196, -1.236], [0.346, -1.627], [0.536, -2], [0.764, -2.351], [1.027, -2.677], [1.323, -2.973], [1.649, -3.236], [2, -3.464], [2.373, -3.654], [2.764, -3.804], [3.168, -3.913], [3.582, -3.978], [4, -4], [4.418, -3.978], [4.832, -3.913], [5.236, -3.804], [5.627, -3.654], [6, -3.464], [6.351, -3.236], [6.677, -2.973], [6.973, -2.677], [7.236, -2.351], [7.464, -2], [7.654, -1.627], [7.804, -1.236], [7.913, -0.832], [7.978, -0.418], [8, 0], [8, 0], [7.807, -0.241], [7.599, -0.47], [7.378, -0.686], [7.144, -0.888], [6.898, -1.075], [6.641, -1.246], [6.373, -1.401], [6.097, -1.539], [5.812, -1.66], [5.521, -1.763], [5.224, -1.848], [4.922, -1.914], [4.617, -1.962], [4.309, -1.99], [4, -2], [3.691, -1.99], [3.383, -1.962], [3.078, -1.914], [2.776, -1.848], [2.479, -1.763], [2.188, -1.66], [1.903, -1.539], [1.627, -1.401], [1.359, -1.246], [1.102, -1.075], [0.856, -0.888], [0.622, -0.686], [0.401, -0.47], [0.193, -0.241], [0, 0]], fill: true, color: 'yellow'}, {poly: [[0, 6], [-0.314, 5.984], [-0.624, 5.934], [-0.927, 5.853], [-1.22, 5.741], [-1.5, 5.598], [-1.763, 5.427], [-2.007, 5.229], [-2.229, 5.007], [-2.427, 4.763], [-2.598, 4.5], [-2.741, 4.22], [-2.853, 3.927], [-2.934, 3.624], [-2.984, 3.314], [-3, 3], [-2.984, 2.686], [-2.934, 2.376], [-2.853, 2.073], [-2.741, 1.78], [-2.598, 1.5], [-2.427, 1.237], [-2.229, 0.993], [-2.007, 0.771], [-1.763, 0.573], [-1.5, 0.402], [-1.22, 0.259], [-0.927, 0.147], [-0.624, 0.066], [-0.314, 0.016], [0, 0], [0, 0], [-0.125, 0.174], [-0.242, 0.354], [-0.352, 0.538], [-0.454, 0.727], [-0.547, 0.92], [-0.632, 1.117], [-0.708, 1.317], [-0.776, 1.521], [-0.835, 1.727], [-0.885, 1.936], [-0.927, 2.146], [-0.959, 2.358], [-0.982, 2.572], [-0.995, 2.786], [-1, 3], [-0.995, 3.214], [-0.982, 3.428], [-0.959, 3.642], [-0.927, 3.854], [-0.885, 4.064], [-0.835, 4.273], [-0.776, 4.479], [-0.708, 4.683], [-0.632, 4.883], [-0.547, 5.08], [-0.454, 5.273], [-0.352, 5.462], [-0.242, 5.646], [-0.125, 5.826], [0, 6]], fill: true, color: 'yellow'}, {poly: [[0, 0], [0.012, -0.314], [0.049, -0.626], [0.111, -0.934], [0.196, -1.236], [0.304, -1.531], [0.436, -1.816], [0.589, -2.09], [0.764, -2.351], [0.958, -2.598], [1.172, -2.828], [1.402, -3.042], [1.649, -3.236], [1.91, -3.411], [2.184, -3.564], [2.469, -3.696], [2.764, -3.804], [3.066, -3.889], [3.374, -3.951], [3.686, -3.988], [4, -4], [4.314, -3.988], [4.626, -3.951], [4.934, -3.889], [5.236, -3.804], [5.531, -3.696], [5.816, -3.564], [6.09, -3.411], [6.351, -3.236], [6.598, -3.042], [6.828, -2.828], [7.042, -2.598], [7.236, -2.351], [7.411, -2.09], [7.564, -1.816], [7.696, -1.531], [7.804, -1.236], [7.889, -0.934], [7.951, -0.626], [7.988, -0.314], [8, 0]], open: true, color: 'green'}, {poly: [[0, 6], [-0.294, 5.986], [-0.585, 5.942], [-0.871, 5.871], [-1.148, 5.772], [-1.414, 5.646], [-1.667, 5.494], [-1.903, 5.319], [-2.121, 5.121], [-2.319, 4.903], [-2.494, 4.667], [-2.646, 4.414], [-2.772, 4.148], [-2.871, 3.871], [-2.942, 3.585], [-2.986, 3.294], [-3, 3], [-2.986, 2.706], [-2.942, 2.415], [-2.871, 2.129], [-2.772, 1.852], [-2.646, 1.586], [-2.494, 1.333], [-2.319, 1.097], [-2.121, 0.879], [-1.903, 0.681], [-1.667, 0.506], [-1.414, 0.354], [-1.148, 0.228], [-0.871, 0.129], [-0.585, 0.058], [-0.294, 0.014], [0, 0]], open: true, color: 'green'}, {poly: [[0, 6], [-0.188, 5.732], [-0.357, 5.452], [-0.508, 5.162], [-0.64, 4.863], [-0.752, 4.555], [-0.844, 4.241], [-0.914, 3.921], [-0.964, 3.598], [-0.993, 3.272], [-1, 2.945], [-0.985, 2.618], [-0.95, 2.293], [-0.893, 1.971], [-0.815, 1.653], [-0.717, 1.341], [-0.598, 1.036], [-0.46, 0.739], [-0.302, 0.453], [-0.127, 0.177], [0.067, -0.087], [0.277, -0.338], [0.504, -0.574], [0.745, -0.795], [1, -1], [1.268, -1.188], [1.548, -1.357], [1.838, -1.508], [2.137, -1.64], [2.445, -1.752], [2.759, -1.844], [3.079, -1.914], [3.402, -1.964], [3.728, -1.993], [4.055, -2], [4.382, -1.985], [4.707, -1.95], [5.029, -1.893], [5.347, -1.815], [5.659, -1.717], [5.964, -1.598], [6.261, -1.46], [6.547, -1.302], [6.823, -1.127], [7.087, -0.933], [7.338, -0.723], [7.574, -0.496], [7.795, -0.255], [8, 0]], open: true, color: 'blue'}, {poly: [[0, 0], [8, 0], [0, 6]], color: 'white'}, {angle: [[8, 0], [0, 0], [0, 6]], right: true, color: 'white'}, {seg: [[0, 0], [8, 0]], color: 'white', label: '$8$', anchor: 'n'}, {seg: [[0, 0], [0, 6]], color: 'white', label: '$6$', anchor: 'e'}, {seg: [[8, 0], [0, 6]], color: 'white', label: '$10$', anchor: 'ne'}]},
    choices: ['12', '24', '12π', '25π/2', '25π − 24'],
    answer: 1,
    hints: ['Add the areas of the two small semicircles and the triangle, then take away the big semicircle.'],
    solution: [
      'The two small semicircles, the triangle and the big semicircle fit together: the two crescents equal (small semicircles) + (triangle) − (big semicircle).',
      'The small semicircles have areas (1/2)π × 3² = 9π/2 and (1/2)π × 4² = 8π, together 25π/2. The big semicircle also has area (1/2)π × 5² = 25π/2, because 3² + 4² = 5².',
      'The π terms cancel, leaving just the triangle: (1/2) × 6 × 8 = 24.'
    ]
  },
  {
    id: 'cg-ukmti-square-on-hypotenuse',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-similarity',
    level: 'Challenge', format: 'choice',
    title: 'A square on the long side',
    prompt: 'A right-angled triangle has sides 3, 4 and 5. A square is drawn inside it with one side lying along the hypotenuse and its other two vertices on the two shorter sides. What is the side length of the square?',
    figure: {view: [-0.8, 5, -0.7, 3.8], equal: true, items: [{poly: [[2.27, 1.297], [0.973, 2.27], [0, 0.973], [1.297, 0]], fill: true, color: 'blue'}, {poly: [[0, 0], [4, 0], [0, 3]], color: 'white'}, {angle: [[4, 0], [0, 0], [0, 3]], right: true, color: 'white'}, {seg: [[0, 0], [4, 0]], color: 'white', label: '$4$', anchor: 's'}, {seg: [[0, 0], [0, 3]], color: 'white', label: '$3$', anchor: 'w'}, {seg: [[4, 0], [0, 3]], color: 'white', label: '$5$', anchor: 'ne'}]},
    choices: ['3/2', '60/37', '5/3', '12/7', '2'],
    answer: 1,
    hints: ['Find the height of the triangle measured from the hypotenuse.', 'The top edge of the square cuts off a small triangle similar to the whole one.'],
    solution: [
      'The height of the triangle above the hypotenuse is h = (3 × 4)/5 = 12/5, since twice the area is 3 × 4 = 5h.',
      'Let the square have side s. Its top edge is parallel to the hypotenuse at height s, and it cuts off a triangle similar to the whole one with scale factor (h − s)/h. Its base is the top edge of the square, so 5(h − s)/h = s.',
      'Then 5h − 5s = hs, so s = 5h/(5 + h) = 12/(37/5) = 60/37.',
      'A square in the right-angled corner instead would have side 12/7.'
    ]
  },

  // ───────────────────────────────────────────── UKMT Senior
  {
    id: 'cg-ukmts-two-quarter-turns',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'geometry', topicId: 'ge-transform',
    level: 'Intermediate', format: 'choice',
    title: 'Two quarter-turns',
    prompt: 'The plane is rotated 90° anticlockwise about the point (1, 0), and the result is then rotated 90° anticlockwise about the point (0, 1). The combined effect is a rotation through 180° about a single point. Which point?',
    choices: ['(0, 0)', '(1/2, 1/2)', '(1, −1)', '(1, 1)', '(2, 2)'],
    answer: 3,
    hints: ['A half-turn about a point fixes that point. Look for the point that the two rotations together leave where it is.', 'Alternatively, follow the origin: a half-turn sends it to twice the centre.'],
    solution: [
      'Follow the origin. The first rotation, about (1, 0), sends (0, 0) to (1, −1). The second, about (0, 1), sends (1, −1) to (2, 2), since (1, −1) − (0, 1) = (1, −2) turns to (2, 1), and adding (0, 1) gives (2, 2).',
      'A half-turn about a centre K sends the origin to 2K, so K = (1, 1).',
      'Check: (1, 1) goes to (1, 0) + (−1, 0) = (0, 0) under the first rotation, and back to (0, 1) + (1, 0) = (1, 1) under the second, so (1, 1) is fixed. (2, 2) is the image of the origin, not the centre.'
    ]
  },
  {
    id: 'cg-ukmts-sock-pairs',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'combinatorics', topicId: 'co-pigeonhole',
    level: 'Intermediate', format: 'choice',
    title: 'Pairs in two colours',
    prompt: 'A drawer contains 10 red socks, 8 blue socks and 6 green socks. Socks are taken out in the dark. What is the smallest number of socks that must be taken out to be certain of having a matching pair in one colour and also a matching pair in a different colour?',
    choices: ['5', '6', '12', '13', '19'],
    answer: 3,
    hints: ['Imagine the unluckiest possible draw. How many socks could you take while still having pairs in at most one colour?'],
    solution: [
      'With pairs in at most one colour, at most one colour can appear two or more times; each other colour appears at most once. The most socks this allows is all 10 red socks, plus 1 blue and 1 green: 12 socks.',
      'So 12 socks are not enough, while any 13 socks must include at least two socks in each of two colours.',
      'The answer is 13. Asking only for two pairs, possibly of the same colour, would give 6.'
    ]
  },
  {
    id: 'cg-ukmts-sine-rule',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'geometry', topicId: 'ge-trig',
    level: 'Warm-up', format: 'choice',
    title: 'Opposite sides and angles',
    prompt: 'In triangle ABC, ∠A = 45°, ∠B = 60° and BC = 6. What is the length of AC?',
    choices: ['3√2', '2√6', '3√6', '6√2', '6√3'],
    answer: 2,
    hints: ['BC is opposite angle A and AC is opposite angle B.'],
    solution: [
      'BC is opposite ∠A and AC is opposite ∠B, so the sine rule gives AC/sin 60° = BC/sin 45°.',
      'Then AC = 6 × (√3/2)/(√2/2) = 6√3/√2 = 3√6. Swapping the two sines gives 2√6.'
    ]
  },
  {
    id: 'cg-ukmts-queen-corner',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'combinatorics', topicId: 'co-games',
    level: 'Challenge', format: 'choice',
    title: 'Racing to the corner',
    prompt: 'A counter stands on a large grid of squares, 7 columns to the right of and 5 rows above the bottom-left corner square. Two players take turns to move it. A move takes the counter any positive number of squares to the left, or any positive number of squares down, or the same positive number of squares both left and down (diagonally), without leaving the grid. The player who moves the counter onto the corner square wins. How many of the first player’s possible first moves lead to positions from which she can force a win?',
    figure: {view: [-0.5, 9.5, -0.5, 7.5], equal: true, items: [{rect: [[0, 0], 1, 1], fill: true, color: 'green'}, {seg: [[0, 0], [0, 7]], color: 'white'}, {seg: [[1, 0], [1, 7]], color: 'muted'}, {seg: [[2, 0], [2, 7]], color: 'muted'}, {seg: [[3, 0], [3, 7]], color: 'muted'}, {seg: [[4, 0], [4, 7]], color: 'muted'}, {seg: [[5, 0], [5, 7]], color: 'muted'}, {seg: [[6, 0], [6, 7]], color: 'muted'}, {seg: [[7, 0], [7, 7]], color: 'muted'}, {seg: [[8, 0], [8, 7]], color: 'muted'}, {seg: [[9, 0], [9, 7]], color: 'muted'}, {seg: [[0, 0], [9, 0]], color: 'white'}, {seg: [[0, 1], [9, 1]], color: 'muted'}, {seg: [[0, 2], [9, 2]], color: 'muted'}, {seg: [[0, 3], [9, 3]], color: 'muted'}, {seg: [[0, 4], [9, 4]], color: 'muted'}, {seg: [[0, 5], [9, 5]], color: 'muted'}, {seg: [[0, 6], [9, 6]], color: 'muted'}, {seg: [[0, 7], [9, 7]], color: 'muted'}, {vector: [[7.5, 5.5], [5.6, 5.5]], color: 'yellow'}, {vector: [[7.5, 5.5], [7.5, 3.6]], color: 'yellow'}, {vector: [[7.5, 5.5], [6.1, 4.1]], color: 'yellow'}, {circle: [[7.5, 5.5], 0.32], fill: true, color: 'orange'}]},
    choices: ['0', '1', '2', '3', '4'],
    answer: 3,
    hints: ['Describe a square by (columns right, rows up). Find the losing squares, where the player about to move loses, starting from (0, 0).', 'After (0, 0), the next losing squares are (1, 2) and (2, 1). Keep going.'],
    solution: [
      'Call a square safe if the player who moves the counter there can force a win, that is, the opponent to move loses. The corner (0, 0) is safe. Every square in the same row, column or diagonal as a safe square is unsafe, because the player to move can jump to it.',
      'Building up from the corner, the safe squares are (0, 0), then (1, 2) and (2, 1), then (3, 5) and (5, 3), then (4, 7) and (7, 4), and so on. Each new safe pair is the nearest square not in line with an earlier one.',
      'From (7, 5) the first player can reach (3, 5) by moving left 4, (7, 4) by moving down 1, and (5, 3) by moving diagonally 2. No other safe square is in line with (7, 5). So there are 3 winning first moves; forgetting the diagonal one gives 2.'
    ]
  },

  // ───────────────────────────────────────────── Math Kangaroo
  {
    id: 'cg-kangaroo-mirror-clock',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-transform',
    level: 'Warm-up', format: 'choice',
    title: 'A clock in the mirror',
    prompt: 'Zoe looks into a mirror on the wall and sees the reflection of an ordinary clock with hands, which hangs on the opposite wall. There are no numbers on the clock face. In the mirror, the clock appears to show 2:25. What is the real time?',
    figure: {view: [-1.2, 1.2, -1.2, 1.2], equal: true, items: [{circle: [[0, 0], 1], color: 'white'}, {seg: [[0, 0.86], [0, 1]], color: 'white'}, {seg: [[0.43, 0.745], [0.5, 0.866]], color: 'white'}, {seg: [[0.745, 0.43], [0.866, 0.5]], color: 'white'}, {seg: [[0.86, 0], [1, 0]], color: 'white'}, {seg: [[0.745, -0.43], [0.866, -0.5]], color: 'white'}, {seg: [[0.43, -0.745], [0.5, -0.866]], color: 'white'}, {seg: [[0, -0.86], [0, -1]], color: 'white'}, {seg: [[-0.43, -0.745], [-0.5, -0.866]], color: 'white'}, {seg: [[-0.745, -0.43], [-0.866, -0.5]], color: 'white'}, {seg: [[-0.86, 0], [-1, 0]], color: 'white'}, {seg: [[-0.745, 0.43], [-0.866, 0.5]], color: 'white'}, {seg: [[-0.43, 0.745], [-0.5, 0.866]], color: 'white'}, {seg: [[0, 0], [0.477, 0.15]], color: 'orange'}, {seg: [[0, 0], [0.39, -0.675]], color: 'blue'}, {point: [0, 0], color: 'white'}]},
    choices: ['2:35', '9:25', '9:35', '10:25', '10:35'],
    answer: 2,
    hints: ['The mirror swaps left and right, so a hand pointing a certain angle clockwise from 12 appears to point the same angle anticlockwise.'],
    solution: [
      'A reflection in an upright mirror flips the clock face left to right, so a hand that really points θ clockwise from 12 appears to point θ anticlockwise from 12.',
      'The minute hand appears at 25 minutes, 150° clockwise; really it is at 360° − 150° = 210°, which is 35 minutes. The hour hand appears between 2 and 3, so really it is between 9 and 10.',
      'The real time is 9:35. A quick check: the two times add up to 12:00.'
    ]
  },
  {
    id: 'cg-kangaroo-visible-cubes',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-3d',
    level: 'Warm-up', format: 'choice',
    title: 'How many can you see?',
    prompt: 'A 4 × 4 × 4 cube is built from 64 small cubes and placed so that you can see exactly three of its faces: the top, the front and the right side. How many of the small cubes can you see at least part of?',
    figure: {view: [-0.6, 6.132, -0.6, 5.886], equal: true, items: [{seg: [[1, 0], [1, 4]], color: 'muted'}, {seg: [[0, 1], [4, 1]], color: 'muted'}, {seg: [[2, 0], [2, 4]], color: 'muted'}, {seg: [[0, 2], [4, 2]], color: 'muted'}, {seg: [[3, 0], [3, 4]], color: 'muted'}, {seg: [[0, 3], [4, 3]], color: 'muted'}, {seg: [[1, 4], [2.532, 5.286]], color: 'muted'}, {seg: [[0.383, 4.321], [4.383, 4.321]], color: 'muted'}, {seg: [[2, 4], [3.532, 5.286]], color: 'muted'}, {seg: [[0.766, 4.643], [4.766, 4.643]], color: 'muted'}, {seg: [[3, 4], [4.532, 5.286]], color: 'muted'}, {seg: [[1.149, 4.964], [5.149, 4.964]], color: 'muted'}, {seg: [[4.383, 0.321], [4.383, 4.321]], color: 'muted'}, {seg: [[4, 1], [5.532, 2.286]], color: 'muted'}, {seg: [[4.766, 0.643], [4.766, 4.643]], color: 'muted'}, {seg: [[4, 2], [5.532, 3.286]], color: 'muted'}, {seg: [[5.149, 0.964], [5.149, 4.964]], color: 'muted'}, {seg: [[4, 3], [5.532, 4.286]], color: 'muted'}, {poly: [[0, 0], [4, 0], [4, 4], [0, 4]], color: 'white'}, {poly: [[0, 4], [4, 4], [5.532, 5.286], [1.532, 5.286]], color: 'white'}, {poly: [[4, 0], [5.532, 1.286], [5.532, 5.286], [4, 4]], color: 'white'}]},
    choices: ['27', '36', '37', '48', '64'],
    answer: 2,
    hints: ['Count the small cubes you cannot see. They form a cube.'],
    solution: [
      'The cubes you cannot see are those not on the top, front or right side. They form a 3 × 3 × 3 block in the back-left-bottom corner, which contains 27 cubes.',
      'So you can see 64 − 27 = 37 cubes. Adding 16 + 16 + 16 = 48 counts the cubes on the edges and the corner more than once.'
    ]
  },
  {
    id: 'cg-kangaroo-who-has-fish',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'pr-logic',
    level: 'Intermediate', format: 'choice',
    title: 'Only one true statement',
    prompt: 'Ana, Ben, Cai and Dee each own exactly one pet: a cat, a dog, a fish and a rabbit, all different. Exactly one of these four statements is true. (1) Cai does not have the rabbit. (2) Ben does not have the cat. (3) Ben does not have the rabbit. (4) Dee has the dog. Who has the fish?',
    choices: ['Ana', 'Ben', 'Cai', 'Dee', 'It cannot be determined'],
    answer: 3,
    hints: ['Can statements (2) and (3) both be false?'],
    solution: [
      'If statements (2) and (3) were both false, Ben would have both the cat and the rabbit, which is impossible. So one of them is true, and that is the only true statement. Hence (1) and (4) are false: Cai has the rabbit, and Dee does not have the dog.',
      'Since Cai has the rabbit, Ben does not, so statement (3) is true. Then (2) must be false, so Ben has the cat.',
      'Ana and Dee share the dog and the fish, and Dee does not have the dog. So Dee has the fish (and Ana the dog).'
    ]
  },
  {
    id: 'cg-kangaroo-peak-digit',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'co-counting',
    level: 'Intermediate', format: 'choice',
    title: 'A peak in the middle',
    prompt: 'How many three-digit numbers have a middle digit that is larger than both the first digit and the last digit? (For example, 371 and 152 are two such numbers.)',
    choices: ['204', '225', '240', '285', '330'],
    answer: 2,
    hints: ['Fix the middle digit m. How many choices are there for the first digit, and for the last?'],
    solution: [
      'Let the middle digit be m. The first digit must be from 1 to m − 1 (it cannot be 0), giving m − 1 choices; the last digit can be from 0 to m − 1, giving m choices.',
      'So there are (m − 1)m numbers with middle digit m. Adding over m = 2, …, 9 gives 2 + 6 + 12 + 20 + 30 + 42 + 56 + 72 = 240.',
      'Allowing a first digit of 0 would give 1 + 4 + 9 + … + 81 = 285 instead.'
    ]
  },
  {
    id: 'cg-kangaroo-difference-board',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'pr-invariants',
    level: 'Challenge', format: 'choice',
    title: 'The last number standing',
    prompt: 'The numbers 1, 2, 3, …, 10 are written on a board. In each move, Leo rubs out two of the numbers and writes down their difference (the larger minus the smaller). After nine moves a single number is left. Which of the following could it be?',
    choices: ['0', '2', '4', '5', '10'],
    answer: 3,
    hints: ['Look at the sum of all the numbers on the board. How does a move change it?', 'Does the sum stay odd or even?'],
    solution: [
      'A move replaces a and b by a − b. The sum of the numbers changes by (a − b) − (a + b) = −2b, an even number. So the parity of the sum never changes.',
      'At the start the sum is 1 + 2 + … + 10 = 55, which is odd. So the final number is odd, which rules out 0, 2, 4 and 10.',
      'And 5 really can be the last number: turn the pairs (1, 2), (3, 4), (5, 6) and (7, 8) into four 1s; use those 1s on 9 to make 8, 7, 6 and then 5; finally 10 and 5 give 5.'
    ]
  },

  // ───────────────────────────────────────────── Euclid
  {
    id: 'cg-euclid-square-products',
    contest: 'euclid', track: 'Euclid', topic: 'combinatorics', topicId: 'co-probability',
    level: 'Warm-up', format: 'exact',
    title: 'A square product',
    prompt: 'Two integers a and b are chosen independently and at random from 1, 2, …, 10 (they may be equal). Determine the probability that ab is a perfect square. Give your answer as a fraction in lowest terms.',
    answer: {type: 'number', value: 9 / 50, exact: true},
    hints: ['Write each number as a square times a number with no repeated prime factor.', 'ab is a square exactly when a and b have the same square-free part.'],
    solution: [
      'Write each number as s × k², where s has no repeated prime factor. Then ab is a perfect square exactly when a and b have the same s.',
      'The groups are s = 1: {1, 4, 9}; s = 2: {2, 8}; and the single numbers 3, 5, 6, 7 and 10.',
      'The number of ordered pairs within a group is 3² + 2² + 5 × 1² = 18, out of 10 × 10 = 100 pairs. The probability is 18/100 = 9/50.'
    ]
  },
  {
    id: 'cg-euclid-lens-in-square',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-areas',
    level: 'Intermediate', format: 'exact',
    title: 'Where two arcs overlap',
    prompt: 'Square ABCD has side length 4. Inside the square, a quarter-circle arc of radius 4 is drawn centred at A from B to D, and another centred at B from A to C. Determine the exact area of the region inside the square that lies inside both quarter circles.',
    figure: {view: [-0.8, 4.8, -0.8, 4.8], equal: true, items: [{poly: [[4, 0], [3.998, 0.14], [3.99, 0.279], [3.978, 0.418], [3.961, 0.557], [3.939, 0.695], [3.913, 0.832], [3.881, 0.968], [3.845, 1.103], [3.804, 1.236], [3.759, 1.368], [3.709, 1.498], [3.654, 1.627], [3.595, 1.753], [3.532, 1.878], [3.464, 2], [3.392, 2.12], [3.316, 2.237], [3.236, 2.351], [3.152, 2.463], [3.064, 2.571], [2.973, 2.677], [2.877, 2.779], [2.779, 2.877], [2.677, 2.973], [2.571, 3.064], [2.463, 3.152], [2.351, 3.236], [2.237, 3.316], [2.12, 3.392], [2, 3.464], [2, 3.464], [1.88, 3.392], [1.763, 3.316], [1.649, 3.236], [1.537, 3.152], [1.429, 3.064], [1.323, 2.973], [1.221, 2.877], [1.123, 2.779], [1.027, 2.677], [0.936, 2.571], [0.848, 2.463], [0.764, 2.351], [0.684, 2.237], [0.608, 2.12], [0.536, 2], [0.468, 1.878], [0.405, 1.753], [0.346, 1.627], [0.291, 1.498], [0.241, 1.368], [0.196, 1.236], [0.155, 1.103], [0.119, 0.968], [0.087, 0.832], [0.061, 0.695], [0.039, 0.557], [0.022, 0.418], [0.01, 0.279], [0.002, 0.14], [0, 0]], fill: true, color: 'yellow'}, {poly: [[0, 0], [4, 0], [4, 4], [0, 4]], color: 'white'}, {arc: [[0, 0], 4, 0, 90], color: 'blue'}, {arc: [[4, 0], 4, 90, 180], color: 'green'}, {seg: [[0, 0], [4, 0]], color: 'white', label: '$4$', anchor: 's'}, {point: [0, 0], label: '$A$', anchor: 'sw', color: 'white'}, {point: [4, 0], label: '$B$', anchor: 'se', color: 'white'}, {point: [4, 4], label: '$C$', anchor: 'ne', color: 'white'}, {point: [0, 4], label: '$D$', anchor: 'nw', color: 'white'}]},
    answer: {type: 'expr', value: '16pi/3 - 4sqrt(3)', vars: []},
    hints: ['The arcs cross at a point P with PA = PB = AB. What kind of triangle is ABP?', 'The region is two 60° sectors that overlap in triangle ABP.'],
    solution: [
      'The arcs cross at a point P with PA = 4 (on the circle about A) and PB = 4 (on the circle about B). So triangle ABP is equilateral with side 4.',
      'The region is bounded by AB, the arc from B to P (centre A) and the arc from P to A (centre B). It is the union of the 60° sector ABP centred at A and the 60° sector BAP centred at B, which overlap exactly in triangle ABP.',
      'Each sector has area (1/6)π × 4² = 8π/3, and the triangle has area (√3/4) × 16 = 4√3. The area is 2 × 8π/3 − 4√3 = 16π/3 − 4√3.'
    ]
  },
  {
    id: 'cg-euclid-smallest-triangle',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-coordinates',
    level: 'Intermediate', format: 'integer',
    title: 'The smallest corner triangle',
    prompt: 'A line passes through the point (2, 3) and meets the positive x-axis at P and the positive y-axis at Q. If O is the origin, determine the smallest possible area of triangle OPQ.',
    figure: {view: [-1, 7.6, -1, 6], equal: true, items: [{vector: [[-0.6, 0], [7.4, 0]], color: 'muted'}, {vector: [[0, -0.6], [0, 5.8]], color: 'muted'}, {poly: [[0, 0], [6, 0], [0, 4.5]], fill: true, color: 'blue'}, {line: [[0, 4.5], [6, 0]], color: 'blue'}, {seg: [[2, 0], [2, 3]], color: 'muted', dashed: true}, {seg: [[0, 3], [2, 3]], color: 'muted', dashed: true}, {point: [2, 3], label: '$(2,\\,3)$', anchor: 'ne', color: 'yellow'}, {point: [0, 0], label: '$O$', anchor: 'sw', color: 'white'}, {point: [6, 0], label: '$P$', anchor: 's', color: 'white'}, {point: [0, 4.5], label: '$Q$', anchor: 'w', color: 'white'}]},
    answer: 12,
    hints: ['If the intercepts are a and b, the line is x/a + y/b = 1, so 2/a + 3/b = 1.', 'Apply AM–GM to 2/a and 3/b.'],
    solution: [
      'Let P = (a, 0) and Q = (0, b) with a, b > 0. The line is x/a + y/b = 1, and it passes through (2, 3), so 2/a + 3/b = 1. The area is ab/2.',
      'By AM–GM, 1 = 2/a + 3/b ≥ 2√(6/(ab)), so 6/(ab) ≤ 1/4 and ab ≥ 24. Hence the area is at least 12.',
      'Equality needs 2/a = 3/b = 1/2, that is a = 4 and b = 6, which is the line 3x + 2y = 12 through (2, 3). The smallest area is 12.'
    ]
  },
  {
    id: 'cg-euclid-euler-distance',
    contest: 'euclid', track: 'Euclid', topic: 'geometry', topicId: 'ge-centres',
    level: 'Challenge', format: 'exact',
    title: 'Two centres of one triangle',
    prompt: 'Triangle ABC has vertices A(0, 0), B(10, 0) and C(4, 8). Determine the exact distance between its circumcentre and its orthocentre.',
    answer: {type: 'expr', value: 'sqrt(5)/2', vars: []},
    hints: ['The circumcentre lies on the perpendicular bisector of AB, the line x = 5.', 'The altitude from C is the line x = 4. Find one more altitude.'],
    solution: [
      'The circumcentre O lies on x = 5. Writing O = (5, y), OA = OC gives 25 + y² = 1 + (8 − y)², so 16y = 40 and y = 5/2. Thus O = (5, 5/2).',
      'The altitude from C is x = 4. BC has direction (−6, 8), so the altitude from A is the line through the origin perpendicular to it, −6x + 8y = 0, that is y = 3x/4. At x = 4 this gives the orthocentre H = (4, 3).',
      'Then OH = √((5 − 4)² + (5/2 − 3)²) = √(1 + 1/4) = √5/2. (As a check, H = A + B + C − 2O holds.)'
    ]
  },

  // ───────────────────────────────────────────── Australian AMC
  {
    id: 'cg-aus-chessboard-squares',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'co-counting',
    level: 'Warm-up', format: 'choice',
    title: 'Squares on a 4 by 6 board',
    prompt: 'A rectangular board is divided into a 4 × 6 grid of unit squares. How many squares of any size can be traced along the grid lines?',
    figure: {view: [-0.5, 6.5, -0.5, 4.5], equal: true, items: [{seg: [[0, 0], [0, 4]], color: 'white'}, {seg: [[1, 0], [1, 4]], color: 'white'}, {seg: [[2, 0], [2, 4]], color: 'white'}, {seg: [[3, 0], [3, 4]], color: 'white'}, {seg: [[4, 0], [4, 4]], color: 'white'}, {seg: [[5, 0], [5, 4]], color: 'white'}, {seg: [[6, 0], [6, 4]], color: 'white'}, {seg: [[0, 0], [6, 0]], color: 'white'}, {seg: [[0, 1], [6, 1]], color: 'white'}, {seg: [[0, 2], [6, 2]], color: 'white'}, {seg: [[0, 3], [6, 3]], color: 'white'}, {seg: [[0, 4], [6, 4]], color: 'white'}]},
    choices: ['24', '47', '50', '55', '210'],
    answer: 2,
    hints: ['Count the squares of side 1, 2, 3 and 4 separately.', 'A k × k square can start in (5 − k) rows and (7 − k) columns of positions.'],
    solution: [
      'A k × k square fits in (4 − k + 1)(6 − k + 1) positions.',
      'Side 1: 4 × 6 = 24. Side 2: 3 × 5 = 15. Side 3: 2 × 4 = 8. Side 4: 1 × 3 = 3.',
      'The total is 24 + 15 + 8 + 3 = 50. Forgetting the 4 × 4 squares gives 47; counting every rectangle gives 210.'
    ]
  },
  {
    id: 'cg-aus-polygon-diagonals',
    contest: 'australian', track: 'Australian AMC', topic: 'geometry', topicId: 'ge-angles',
    level: 'Intermediate', format: 'integer',
    title: 'Interior eight times exterior',
    prompt: 'Each interior angle of a regular polygon is 8 times as large as each exterior angle. How many diagonals does the polygon have?',
    answer: 135,
    hints: ['At each vertex the interior and exterior angles add up to 180°.', 'The exterior angles of any convex polygon add up to 360°.'],
    solution: [
      'If the exterior angle is e, the interior angle is 8e, and together they make 180°, so 9e = 180° and e = 20°.',
      'The exterior angles add up to 360°, so the polygon has 360/20 = 18 sides.',
      'Each vertex joins by a diagonal to the 15 vertices other than itself and its two neighbours, and each diagonal is counted from both ends, so there are 18 × 15/2 = 135 diagonals.'
    ]
  },
  {
    id: 'cg-aus-tile-strip',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'co-recursion',
    level: 'Challenge', format: 'integer',
    title: 'Red, blue and green tiles',
    prompt: 'A 1 × 8 strip of squares is to be covered exactly by tiles of three kinds: red 1 × 1 squares, blue 1 × 1 squares and green 1 × 2 tiles. Any number of each kind may be used. How many different coverings are there?',
    answer: 985,
    hints: ['Let t<sub>n</sub> be the number of coverings of a 1 × n strip. What can sit at the right-hand end?'],
    solution: [
      'Let t<sub>n</sub> count the coverings of a 1 × n strip. The last tile is red or blue (leaving a 1 × (n − 1) strip) or green (leaving a 1 × (n − 2) strip), so t<sub>n</sub> = 2t<sub>n−1</sub> + t<sub>n−2</sub>.',
      'Starting from t₀ = 1 (the empty strip) and t₁ = 2, the values are 1, 2, 5, 12, 29, 70, 169, 408, 985.',
      'So a 1 × 8 strip has t₈ = 985 coverings.'
    ]
  },

  // ───────────────────────────────────────────── Olympiad proofs
  {
    id: 'cg-usamo-nine-sums',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'combinatorics', topicId: 'co-pigeonhole',
    level: 'Intermediate', format: 'proof',
    title: 'A sum or a difference',
    prompt: 'Prove that among any six integers there are two whose sum or difference is divisible by 9. Show also that five integers are not always enough.',
    hints: ['Look at the remainders on division by 9. Which remainders work well together?', 'Pair the remainder r with 9 − r.'],
    solution: [
      'Sort the integers into five boxes by their remainder on division by 9: {0}, {1, 8}, {2, 7}, {3, 6} and {4, 5}.',
      'Six integers in five boxes force two integers x and y into the same box, by the pigeonhole principle. If they have the same remainder, 9 divides x − y. Otherwise their remainders are r and 9 − r, so x + y has remainder r + (9 − r) = 9, which means 9 divides x + y.',
      'Five integers are not enough: for 0, 1, 2, 3, 4, every pairwise sum is between 1 and 7 and every non-zero difference is between 1 and 4 in size, so none is divisible by 9.'
    ]
  },
  {
    id: 'cg-usamo-orthocentre-mirror',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'geometry', topicId: 'ge-circles',
    level: 'Intermediate', format: 'proof',
    title: 'The orthocentre in a mirror',
    prompt: 'Let ABC be an acute-angled triangle with orthocentre H. The altitude from A meets BC at D, and the line AD meets the circumcircle of ABC again at P. Prove that D is the midpoint of HP; in other words, the reflection of H in BC lies on the circumcircle.',
    figure: {view: [-1.2, 7.2, -2.5, 5.4], equal: true, items: [{circle: [[3, 1.361], 3.294], color: 'muted'}, {poly: [[2, 4.5], [0, 0], [6, 0]], color: 'white'}, {seg: [[2, 4.5], [2, -1.778]], color: 'blue'}, {seg: [[0, 0], [3.352, 2.979]], color: 'muted', dashed: true}, {seg: [[6, 0], [0.99, 2.227]], color: 'muted', dashed: true}, {angle: [[6, 0], [2, 0], [2, 4.5]], right: true, color: 'white'}, {point: [2, 4.5], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'w', color: 'white'}, {point: [6, 0], label: '$C$', anchor: 'e', color: 'white'}, {point: [2, 0], label: '$D$', anchor: 'se', color: 'white'}, {point: [2, 1.778], label: '$H$', anchor: 'e', color: 'yellow'}, {point: [2, -1.778], label: '$P$', anchor: 's', color: 'blue'}]},
    hints: ['Compare angle HBC with angle PBC.', 'Angle PBC = angle PAC because both stand on the arc PC.'],
    solution: [
      'Since the triangle is acute, H lies inside it, and P lies on the arc BC not containing A. So H and P are on opposite sides of BC, both on line AD, which is perpendicular to BC.',
      'Let E be the foot of the altitude from B, so BH lies along BE. In the right-angled triangle BEC, ∠HBC = ∠EBC = 90° − ∠C. In the right-angled triangle ADC, ∠DAC = 90° − ∠C.',
      'Angles PBC and PAC stand on the same arc PC, so ∠PBC = ∠PAC = ∠DAC = 90° − ∠C. Hence ∠HBD = ∠PBD.',
      'Triangles HBD and PBD share the side BD, have right angles at D, and have equal angles at B. So they are congruent (ASA), and HD = PD. As H and P lie on opposite sides of D on the same line, D is the midpoint of HP.'
    ]
  },
  {
    id: 'cg-imo-tournament-king',
    contest: 'imo', track: 'IMO Prep', topic: 'combinatorics', topicId: 'co-graphs',
    level: 'Challenge', format: 'proof',
    title: 'A king in every tournament',
    prompt: 'In a tournament with n ≥ 2 players, every two players play each other exactly once and there are no draws. Prove that there is a player K such that, for every other player Y, either K beat Y, or K beat some player who beat Y.',
    hints: ['Try the player with the most wins.', 'Suppose that player fails for some Y. Count Y’s wins.'],
    solution: [
      'Let K be a player with the largest number of wins, say w wins. We show that K has the property.',
      'Suppose, for contradiction, that some player Y ≠ K is neither beaten by K nor beaten by anyone whom K beat. Then Y beat K. Also, for each of the w players Z that K beat, Z did not beat Y, so Y beat Z (there are no draws, and Y ≠ Z because K did not beat Y).',
      'So Y beat K and all w players that K beat: at least w + 1 wins. This contradicts the choice of K as a player with the most wins.',
      'Therefore every other player is beaten by K directly or by someone K beat, as required.'
    ]
  },
  {
    id: 'cg-imo-coin-circle',
    contest: 'imo', track: 'IMO Prep', topic: 'combinatorics', topicId: 'co-games',
    level: 'Intermediate', format: 'proof',
    title: 'Coins around a table',
    prompt: 'There are n ≥ 3 coins placed in a circle. Two players take turns. On each turn a player removes either one coin or two neighbouring coins; two coins count as neighbours only if they were next to each other in the original circle (so a gap left by removed coins separates them). The player who removes the last coin wins. Prove that the second player can always win.',
    hints: ['After the first move, the remaining coins form a single row.', 'Split the row into two equal halves, then copy your opponent.'],
    solution: [
      'After the first player’s move, the remaining coins form one unbroken row of m = n − 1 or n − 2 coins, and m ≥ 1. The second player removes the middle coin of this row if m is odd, or the middle two coins if m is even. These are neighbours, so the move is legal. If no coins remain, the second player has won.',
      'Otherwise two rows of equal length remain. Let σ be the reflection of the circle in the line through the centres of the two gaps. It swaps the two rows, maps neighbours to neighbours, and fixes no remaining coin, because the line meets the circle only at empty places.',
      'The second player now copies: whenever the first player removes a set S of coins, the second removes σ(S). We check that this is always legal. Before the first player’s move the coins are symmetric under σ. Two neighbouring coins c and σ(c) would have the mirror line passing between them, but that line only crosses the circle in gaps; so S never contains a coin together with its mirror image. Hence the coins of σ(S) are still present after the first player moves, and they are neighbours because σ preserves neighbours. After the second player’s reply the position is symmetric again.',
      'In particular the first player can never take the last coin, since the mirror images of the coins just removed are still on the table. The game must end because coins are removed every turn, so the second player takes the last coin and wins.'
    ]
  }
];
