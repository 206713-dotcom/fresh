// Vertex Maths v2 contest problems: three more practice problems (Warm-up, Intermediate, Challenge) for each of
// olympiad number theory, exponents, quadratics, transformations, triangle centres, trigonometry, pigeonhole,
// logic puzzles, induction and number theory with sequences. Original problems in the style of each contest.
// Format and rules: tools/PROBLEMS.md. Check with: node tools/check-problems.mjs
export const PROBLEMS_MORE_PRACTICE = [
  // ------------------------------------------------------------------ Fermat, orders and olympiad number theory (nt-olympiad)
  {
    id: 'tq-amc10-two-to-the-2026',
    contest: 'amc', track: 'AMC 10', topic: 'number', topicId: 'nt-olympiad', level: 'Warm-up', format: 'choice',
    title: 'A big power of two',
    prompt: 'What is the remainder when 2<sup>2026</sup> is divided by 11?',
    choices: ['1', '4', '7', '9', '10'],
    answer: 3,
    hints: ['11 is prime and does not divide 2, so Fermat’s little theorem tells you 2<sup>10</sup> leaves remainder 1.', 'Write 2026 as a multiple of 10 plus a remainder.'],
    solution: [
      'By Fermat’s little theorem, 2<sup>10</sup> ≡ 1 (mod 11). You can check this directly: 2<sup>10</sup> = 1024 = 93 × 11 + 1.',
      '2026 = 10 × 202 + 6, so 2<sup>2026</sup> = (2<sup>10</sup>)<sup>202</sup> × 2<sup>6</sup> ≡ 1<sup>202</sup> × 64 (mod 11).',
      '64 = 5 × 11 + 9, so the remainder is 9.',
      '(Reducing the exponent modulo 11 instead of modulo 10 gives 2026 ≡ 2 and the wrong answer 4. Being one out in the exponent gives 2<sup>5</sup> ≡ 10 or 2<sup>7</sup> ≡ 7.)'
    ]
  },
  {
    id: 'tq-euclid-wilson-hundred',
    contest: 'euclid', track: 'Euclid', topic: 'number', topicId: 'nt-olympiad', level: 'Intermediate', format: 'integer',
    title: 'One hundred factorial',
    prompt: 'The number 103 is prime. Determine the remainder when 100! = 1 × 2 × 3 × ⋯ × 100 is divided by 103.',
    answer: 51,
    hints: ['Wilson’s theorem: for a prime p, (p − 1)! ≡ −1 (mod p).', '102! = 100! × 101 × 102, and 101 ≡ −2, 102 ≡ −1 (mod 103).'],
    solution: [
      'By Wilson’s theorem, 102! ≡ −1 (mod 103).',
      'Now 102! = 100! × 101 × 102, and modulo 103 we have 101 ≡ −2 and 102 ≡ −1. So 102! ≡ 100! × (−2) × (−1) = 2 × 100!, which gives 2 × 100! ≡ −1 (mod 103).',
      'We need to divide by 2 modulo 103. Since −1 ≡ 102 (mod 103), we get 2 × 100! ≡ 102, and 2 × 51 = 102, so 100! ≡ 51 (mod 103). (Dividing by 2 is allowed because 2 and 103 are coprime.)',
      'The remainder is 51.'
    ]
  },
  {
    id: 'tq-aime-seven-power-divisor',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-olympiad', level: 'Challenge', format: 'integer',
    title: 'When 2592 divides',
    prompt: 'Find the number of positive integers n ≤ 1000 such that 7<sup>n</sup> − 1 is divisible by 2592.',
    answer: 9,
    hints: ['2592 = 2<sup>5</sup> × 3<sup>4</sup>. Deal with 32 and 81 separately.', '7<sup>n</sup> ≡ 1 (mod m) exactly when n is a multiple of the order of 7 modulo m. Find the order of 7 modulo 32 and modulo 81.'],
    solution: [
      '2592 = 32 × 81, and 32 and 81 are coprime, so we need 7<sup>n</sup> ≡ 1 both modulo 32 and modulo 81. In each case this happens exactly when n is a multiple of the order of 7 (the smallest positive exponent that gives 1).',
      'Modulo 32: 7<sup>2</sup> = 49 ≡ 17 and 7<sup>4</sup> ≡ 17<sup>2</sup> = 289 = 9 × 32 + 1 ≡ 1. Neither 7 nor 7<sup>2</sup> is 1, so the order is 4.',
      'Modulo 81: φ(81) = 54, so the order divides 54 = 2 × 3<sup>3</sup>. Now 7<sup>3</sup> = 343 ≡ 19, 7<sup>9</sup> ≡ 19<sup>3</sup> = 6859 ≡ 55, and 7<sup>27</sup> ≡ 55<sup>3</sup> ≡ 1 (since 55<sup>2</sup> = 3025 ≡ 28 and 28 × 55 = 1540 = 19 × 81 + 1). So the order divides gcd(54, 27) = 27 but does not divide 9. Hence it is 27.',
      'So 2592 divides 7<sup>n</sup> − 1 exactly when n is a multiple of both 4 and 27, that is, of 108. There are ⌊1000/108⌋ = 9 such n ≤ 1000 (108, 216, …, 972).',
      'The answer is 9. (Checking only the factor 81 gives ⌊1000/27⌋ = 37.)'
    ]
  },
  // ------------------------------------------------------------------ Exponents, surds and logarithms (al-exponents)
  {
    id: 'tq-ukmti-power-of-two-five',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'algebra', topicId: 'al-exponents', level: 'Warm-up', format: 'choice',
    title: 'Two to the x is five',
    prompt: 'The real number x satisfies 2<sup>x</sup> = 5. What is the value of 8<sup>x</sup> + 4<sup>x + 1</sup>?',
    choices: ['115', '150', '154', '175', '225'],
    answer: 4,
    hints: ['Write 8 and 4 as powers of 2.', '4<sup>x + 1</sup> = 4 × 4<sup>x</sup>.'],
    solution: [
      '8<sup>x</sup> = (2<sup>3</sup>)<sup>x</sup> = (2<sup>x</sup>)<sup>3</sup> = 5<sup>3</sup> = 125.',
      '4<sup>x + 1</sup> = 4 × 4<sup>x</sup> = 4 × (2<sup>x</sup>)<sup>2</sup> = 4 × 25 = 100.',
      'So 8<sup>x</sup> + 4<sup>x + 1</sup> = 125 + 100 = 225.',
      '(Using 4<sup>x</sup> instead of 4<sup>x + 1</sup> gives 150, reading 4<sup>x + 1</sup> as 4<sup>x</sup> + 4 gives 154, and writing 4<sup>x + 1</sup> as 2<sup>2x + 1</sup> gives 175.)'
    ]
  },
  {
    id: 'tq-euclid-log-chain',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-exponents', level: 'Intermediate', format: 'exact',
    title: 'A chain of logarithms',
    prompt: 'Positive real numbers a, b and c, none of them equal to 1, satisfy log<sub>a</sub> b = 2 and log<sub>b</sub> c = 3. Determine the value of log<sub>ab</sub>(bc). Give your answer as a fraction in lowest terms.',
    answer: {type: 'number', value: 8 / 3, exact: true},
    hints: ['Write b and c as powers of a.', 'log<sub>a</sub> b = 2 means b = a<sup>2</sup>.'],
    solution: [
      'From log<sub>a</sub> b = 2 we get b = a<sup>2</sup>, and from log<sub>b</sub> c = 3 we get c = b<sup>3</sup> = a<sup>6</sup>.',
      'Then ab = a<sup>3</sup> and bc = a<sup>2</sup> × a<sup>6</sup> = a<sup>8</sup>. Since a ≠ 1, also a<sup>3</sup> ≠ 1, so the base ab is allowed.',
      'log<sub>ab</sub>(bc) = log<sub>a<sup>3</sup></sub>(a<sup>8</sup>) = 8/3, because (a<sup>3</sup>)<sup>8/3</sup> = a<sup>8</sup>.',
      'The answer is 8/3. (A common slip is log<sub>a</sub> c = 2 + 3 = 5 instead of 2 × 3 = 6, which gives 7/3.)'
    ]
  },
  {
    id: 'tq-aus-surd-eighth-power',
    contest: 'australian', track: 'Australian AMC', topic: 'algebra', topicId: 'al-exponents', level: 'Challenge', format: 'choice',
    title: 'Just below an integer',
    prompt: 'What is the greatest integer less than (√3 + √2)<sup>8</sup>?',
    choices: ['9601', '9602', '9603', '9604', '9997'],
    answer: 0,
    hints: ['Let t = (√3 + √2)<sup>2</sup> = 5 + 2√6 and u = (√3 − √2)<sup>2</sup> = 5 − 2√6. What are t + u and tu?', 'u is a small positive number, so t<sup>4</sup> + u<sup>4</sup> is an integer just above t<sup>4</sup>.'],
    solution: [
      'Let t = (√3 + √2)<sup>2</sup> = 5 + 2√6 and u = (√3 − √2)<sup>2</sup> = 5 − 2√6. Then t + u = 10 and tu = 25 − 24 = 1.',
      'So t<sup>2</sup> + u<sup>2</sup> = (t + u)<sup>2</sup> − 2tu = 100 − 2 = 98, and t<sup>4</sup> + u<sup>4</sup> = (t<sup>2</sup> + u<sup>2</sup>)<sup>2</sup> − 2(tu)<sup>2</sup> = 9604 − 2 = 9602.',
      'Now √3 − √2 is between 0 and 1 (it is about 0.32), so 0 &lt; u<sup>4</sup> = (√3 − √2)<sup>8</sup> &lt; 1. Hence (√3 + √2)<sup>8</sup> = t<sup>4</sup> = 9602 − u<sup>4</sup> lies strictly between 9601 and 9602.',
      'The greatest integer less than it is 9601. (Forgetting the tiny u<sup>4</sup> gives 9602; forgetting the −2 in the second squaring gives 98<sup>2</sup> = 9604 and then 9603.)'
    ]
  },
  // ------------------------------------------------------------------ Quadratics and Vieta’s formulas (al-quadratics)
  {
    id: 'tq-amc10-no-real-roots',
    contest: 'amc', track: 'AMC 10', topic: 'algebra', topicId: 'al-quadratics', level: 'Warm-up', format: 'choice',
    title: 'No real roots',
    prompt: 'For how many integers k does the equation x<sup>2</sup> + kx + 9 = 0 have no real solutions?',
    choices: ['5', '6', '10', '11', '13'],
    answer: 3,
    hints: ['A quadratic ax<sup>2</sup> + bx + c = 0 has no real solutions exactly when its discriminant b<sup>2</sup> − 4ac is negative.'],
    solution: [
      'The discriminant is k<sup>2</sup> − 4 × 1 × 9 = k<sup>2</sup> − 36. There are no real solutions exactly when k<sup>2</sup> − 36 &lt; 0, that is, k<sup>2</sup> &lt; 36.',
      'So −6 &lt; k &lt; 6. The integers in this range are −5, −4, …, 4, 5.',
      'That is 11 integers. (Counting only positive k gives 5; forgetting k = 0 gives 10; including k = ±6, where there is a repeated real root, gives 13.)'
    ]
  },
  {
    id: 'tq-euclid-fifth-power-roots',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-quadratics', level: 'Intermediate', format: 'integer',
    title: 'Fifth powers of the roots',
    prompt: 'The roots of x<sup>2</sup> − 4x + 1 = 0 are r and s. Determine the value of r<sup>5</sup> + s<sup>5</sup>.',
    answer: 724,
    hints: ['By Vieta, r + s = 4 and rs = 1.', 'Since r<sup>2</sup> = 4r − 1, multiplying by r<sup>n</sup> gives r<sup>n + 2</sup> = 4r<sup>n + 1</sup> − r<sup>n</sup>. The same holds for s.'],
    solution: [
      'Let p<sub>n</sub> = r<sup>n</sup> + s<sup>n</sup>. By Vieta, p<sub>1</sub> = r + s = 4 and rs = 1, so p<sub>2</sub> = (r + s)<sup>2</sup> − 2rs = 16 − 2 = 14.',
      'Each root satisfies x<sup>2</sup> = 4x − 1, so r<sup>n + 2</sup> = 4r<sup>n + 1</sup> − r<sup>n</sup>, and the same for s. Adding, p<sub>n + 2</sub> = 4p<sub>n + 1</sub> − p<sub>n</sub>.',
      'So p<sub>3</sub> = 4 × 14 − 4 = 52, p<sub>4</sub> = 4 × 52 − 14 = 194 and p<sub>5</sub> = 4 × 194 − 52 = 724.',
      'The answer is 724. (Check: r = 2 + √3 and s = 2 − √3, and (2 + √3)<sup>5</sup> ≈ 723.9986 while (2 − √3)<sup>5</sup> ≈ 0.0014.)'
    ]
  },
  {
    id: 'tq-aime-integer-root-pairs',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-quadratics', level: 'Challenge', format: 'integer',
    title: 'Pairs with integer roots',
    prompt: 'Find the number of ordered pairs (b, c) of integers with 1 ≤ b ≤ 100 and 1 ≤ c ≤ 100 for which the equation x<sup>2</sup> + bx + c = 0 has two integer roots (not necessarily different).',
    answer: 245,
    hints: ['By Vieta, the roots add to −b &lt; 0 and multiply to c &gt; 0. What does that say about their signs?', 'Write the roots as −p and −q with 1 ≤ p ≤ q. Then b = p + q and c = pq. Count the pairs (p, q).'],
    solution: [
      'If the roots are integers r and s, then r + s = −b &lt; 0 and rs = c &gt; 0. A positive product means the roots have the same sign, and a negative sum means both are negative. Write them as −p and −q with 1 ≤ p ≤ q; then b = p + q and c = pq.',
      'Different pairs p ≤ q give different (b, c), because b and c fix the roots. So we count pairs 1 ≤ p ≤ q with pq ≤ 100 and p + q ≤ 100.',
      'Pairs with pq ≤ 100: for p = 1, 2, …, 10, q runs from p up to ⌊100/p⌋, giving 100 + 49 + 31 + 22 + 16 + 11 + 8 + 5 + 3 + 1 = 246 pairs.',
      'Among these, only (1, 100) has p + q &gt; 100 (if p ≥ 2 then q ≤ 50, so p + q ≤ 100). Removing it leaves 245.',
      'The answer is 245.'
    ]
  },
  // ------------------------------------------------------------------ Reflections, rotations and shortest paths (ge-transform)
  {
    id: 'tq-amc8-quarter-turn',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-transform', level: 'Warm-up', format: 'choice',
    title: 'A quarter turn',
    prompt: 'The point P = (4, 1) is rotated 90° anticlockwise about the point C = (1, 2). What are the coordinates of its image?',
    choices: ['(−2, 3)', '(−1, 4)', '(0, −1)', '(1, 3)', '(2, 5)'],
    answer: 4,
    hints: ['Work relative to C: the step from C to P is 3 right and 1 down.', 'A quarter turn anticlockwise sends a step (a, b) to (−b, a).'],
    solution: [
      'The step from C to P is P − C = (3, −1): 3 to the right and 1 down.',
      'Rotating a step 90° anticlockwise sends (a, b) to (−b, a), so (3, −1) becomes (1, 3): 1 to the right and 3 up.',
      'Add this to C: (1, 2) + (1, 3) = (2, 5).',
      '(Turning clockwise gives (0, −1), a half turn gives (−2, 3), rotating about the origin gives (−1, 4), and forgetting to add C back gives (1, 3).)'
    ]
  },
  {
    id: 'tq-ukmti-two-mirrors-turn',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-transform', level: 'Intermediate', format: 'choice',
    title: 'Two mirrors that meet',
    prompt: 'Every point of the plane is reflected in the line y = x, and then the image is reflected in the line x = 3. The combined effect is a single rotation. Which one?',
    choices: ['45° anticlockwise about (3, 3)', '90° anticlockwise about (0, 0)', '90° anticlockwise about (3, 3)', '90° clockwise about (3, 3)', '180° about (3, 3)'],
    answer: 2,
    hints: ['A point on both mirror lines does not move at all.', 'Follow one point, such as (3, 4), through both reflections.'],
    solution: [
      'The two lines meet at (3, 3). This point lies on both mirrors, so neither reflection moves it. So the rotation is about (3, 3).',
      'In coordinates, reflecting in y = x sends (x, y) to (y, x), and reflecting in x = 3 then sends this to (6 − y, x). For example, (3, 4) goes to (4, 3) and then to (2, 3).',
      'Relative to the centre (3, 3), the point (3, 4) is one step up and its image (2, 3) is one step left. Turning “up” into “left” is a quarter turn anticlockwise. In general (x − 3, y − 3) goes to (3 − y, x − 3), which is the anticlockwise quarter-turn rule (a, b) → (−b, a).',
      'So the result is a rotation through 90° anticlockwise about (3, 3). This fits the general rule: two reflections in lines meeting at an angle of 45° give a rotation through twice that angle, 90°.'
    ]
  },
  {
    id: 'tq-amc12-two-mirror-path',
    contest: 'amc', track: 'AMC 12', topic: 'geometry', topicId: 'ge-transform', level: 'Challenge', format: 'choice',
    title: 'Touching two lines',
    prompt: 'Let A = (4, 1) and B = (7, 4). A path goes in a straight line from A to a point P on the line y = x, then in a straight line from P to a point Q on the x-axis, and then in a straight line from Q to B. What is the shortest possible length of the path?',
    choices: ['3√2', '√34', '6', '8', '10'],
    answer: 4,
    hints: ['Reflect A in the line y = x and reflect B in the x-axis.', 'After both reflections, the path becomes a route between two fixed points, and the shortest route is a straight line.'],
    solution: [
      'Reflect A in y = x to get A′ = (1, 4), and reflect B in the x-axis to get B′ = (7, −4). Since P is on y = x, AP = A′P; since Q is on the x-axis, QB = QB′.',
      'So the length of the path is A′P + PQ + QB′, which is at least the straight-line distance A′B′ = √(6<sup>2</sup> + 8<sup>2</sup>) = 10.',
      'This is achieved. The segment from (1, 4) to (7, −4) is the line y = (16 − 4x)/3. It meets y = x at P = (16/7, 16/7) and then the x-axis at Q = (4, 0), in the right order, so the path A → P → Q → B has length exactly 10.',
      'The answer is 10. (Touching the x-axis first and then y = x would give a shorter path of length 8, but that is not the order required. 3√2 is just the distance AB.)'
    ]
  },
  // ------------------------------------------------------------------ Triangle centres, Ceva and mass points (ge-centres)
  {
    id: 'tq-kang-centroid-quadrilateral',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-centres', level: 'Warm-up', format: 'choice',
    title: 'A corner of the medians',
    prompt: 'Triangle ABC has area 60. Its medians AD, BE and CF meet at G, where D, E and F are the midpoints of BC, CA and AB. What is the area of the quadrilateral AFGE?',
    figure: {view: [-1.4, 13.4, -1.4, 11.4], equal: true, items: [{poly: [[3, 10], [1.5, 5], [5, 3.333], [7.5, 5]], color: 'blue', fill: true}, {poly: [[3, 10], [0, 0], [12, 0]], color: 'white'}, {seg: [[3, 10], [6, 0]], color: 'muted'}, {seg: [[0, 0], [7.5, 5]], color: 'muted'}, {seg: [[12, 0], [1.5, 5]], color: 'muted'}, {point: [3, 10], label: '$A$', anchor: 'n'}, {point: [0, 0], label: '$B$', anchor: 'sw'}, {point: [12, 0], label: '$C$', anchor: 'se'}, {point: [6, 0], label: '$D$', anchor: 's'}, {point: [7.5, 5], label: '$E$', anchor: 'ne'}, {point: [1.5, 5], label: '$F$', anchor: 'nw'}, {point: [5, 3.333], label: '$G$', anchor: 'se', color: 'yellow'}]},
    choices: ['10', '15', '20', '24', '30'],
    answer: 2,
    hints: ['The three medians cut the triangle into six small triangles of equal area.'],
    solution: [
      'The three medians cut triangle ABC into six small triangles: AFG, FBG, BDG, DCG, CEG and EAG. These all have the same area.',
      'Why: triangles AFG and FBG have equal bases AF = FB and the same height from G, so they have the same area, x say. In the same way BDG and DCG share an area y, and CEG and EAG share an area z. The median AD splits ABC into two halves of equal area, so 2x + y = y + 2z, giving x = z. The median BE gives x = y in the same way. So all six pieces are equal.',
      'So each piece has area 60 ÷ 6 = 10, and AFGE is made of two of them: AFG and AGE. Its area is 20.',
      '(One small piece is 10; half the triangle is 30.)'
    ]
  },
  {
    id: 'tq-aime-mass-point-quadrilateral',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-centres', level: 'Intermediate', format: 'integer',
    title: 'Two cevians cross',
    prompt: 'In triangle ABC, the point D lies on BC with BD : DC = 2 : 3, and the point E lies on CA with CE : EA = 1 : 2. The segments AD and BE meet at P. The area of triangle ABC is 150. Find the area of the quadrilateral PDCE.',
    figure: {view: [-1.8, 21.8, -2.2, 17], equal: true, items: [{poly: [[7.667, 2.5], [8, 0], [20, 0], [15.333, 5]], color: 'blue', fill: true}, {poly: [[6, 15], [0, 0], [20, 0]], color: 'white'}, {seg: [[6, 15], [8, 0]], color: 'white'}, {seg: [[0, 0], [15.333, 5]], color: 'white'}, {point: [6, 15], label: '$A$', anchor: 'n'}, {point: [0, 0], label: '$B$', anchor: 'sw'}, {point: [20, 0], label: '$C$', anchor: 'se'}, {point: [8, 0], label: '$D$', anchor: 's'}, {point: [15.333, 5], label: '$E$', anchor: 'ne'}, {point: [7.667, 2.5], label: '$P$', anchor: 'nw', color: 'yellow'}]},
    answer: 40,
    hints: ['Use mass points: choose masses at B and C that balance at D, and masses at C and A that balance at E, with the same mass at C.', 'Once you know AP : PD and BP : PE, split the triangle into pieces whose areas you can find from these ratios.'],
    solution: [
      'Mass points: to balance at D with BD : DC = 2 : 3 put mass 3 at B and 2 at C. To balance at E with CE : EA = 1 : 2, with mass 2 at C we need mass 1 at A. Then D has mass 3 + 2 = 5 and E has mass 2 + 1 = 3.',
      'So AP : PD = 5 : 1 (mass at D to mass at A), and BP : PE = 3 : 3 = 1 : 1.',
      'Areas: [ABD] = (2/5) × 150 = 60, so [ABP] = (5/6) × 60 = 50 and [BPD] = 10. Also [ABE] = (EA/CA) × 150 = (2/3) × 150 = 100, and since P is the midpoint of BE, [APE] = 100 − 50 = 50.',
      'The quadrilateral is what is left: [PDCE] = 150 − [ABP] − [BPD] − [APE] = 150 − 50 − 10 − 50 = 40.'
    ]
  },
  {
    id: 'tq-aime-bisector-meets-circle',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-centres', level: 'Challenge', format: 'integer',
    title: 'Through the incentre',
    prompt: 'Triangle ABC has AB = 12, AC = 15 and BC = 18. Its incentre is I, and the line AI meets the circumcircle of ABC again at M. Find AI · IM.',
    figure: {view: [-1.8, 19.8, -9.537, 11.105], equal: true, items: [{circle: [[9, 1.134], 9.071], color: 'muted'}, {poly: [[6.75, 9.922], [0, 0], [18, 0]], color: 'white'}, {seg: [[6.75, 9.922], [9, -7.937]], color: 'blue'}, {seg: [[0, 0], [6.75, 9.922]], color: 'white', label: '$12$', anchor: 'nw'}, {seg: [[6.75, 9.922], [18, 0]], color: 'white', label: '$15$', anchor: 'ne'}, {label: [12.5, 0], text: '$18$', anchor: 'n'}, {point: [6.75, 9.922], label: '$A$', anchor: 'n'}, {point: [0, 0], label: '$B$', anchor: 'w'}, {point: [18, 0], label: '$C$', anchor: 'e'}, {point: [7.5, 3.969], label: '$I$', anchor: 'e', color: 'yellow'}, {point: [9, -7.937], label: '$M$', anchor: 's', color: 'blue'}]},
    answer: 72,
    hints: ['M is the midpoint of the arc BC not containing A. Show that MB = MC = MI.', 'Ptolemy’s theorem in the cyclic quadrilateral ABMC gives AM, and the cosine rule gives cos A, which leads to MB.'],
    solution: [
      'Since AM bisects angle A, it meets the circumcircle at the midpoint M of arc BC, so MB = MC. Also MI = MB: the angle MBI = ∠MBC + ∠CBI = A/2 + B/2, and the angle MIB, an exterior angle of triangle ABI, is also A/2 + B/2. So triangle MBI is isosceles.',
      'Find MB. By the cosine rule, cos A = (12<sup>2</sup> + 15<sup>2</sup> − 18<sup>2</sup>)/(2 × 12 × 15) = 45/360 = 1/8, so cos<sup>2</sup>(A/2) = (1 + cos A)/2 = 9/16 and cos(A/2) = 3/4. In isosceles triangle MBC the base angles are A/2, so BC = 2 · MB · cos(A/2), giving MB = 18/(3/2) = 12.',
      'Ptolemy in ABMC: AM · BC = AB · MC + AC · MB = (12 + 15) × 12 = 324, so AM = 324/18 = 18. Hence IM = MB = 12 and AI = AM − IM = 6.',
      'So AI · IM = 6 × 12 = 72. (Check with the power of the point I: AI · IM = R<sup>2</sup> − OI<sup>2</sup> = 2Rr by Euler’s formula, and for this triangle 2Rr = 72 too.)'
    ]
  },
  // ------------------------------------------------------------------ Trigonometry, the sine and cosine rules (ge-trig)
  {
    id: 'tq-ukmti-parallelogram-area',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-trig', level: 'Warm-up', format: 'choice',
    title: 'A slanted parallelogram',
    prompt: 'A parallelogram has sides of lengths 6 and 10, and one of its angles is 30°. What is its area?',
    figure: {view: [-1, 16.2, -1.4, 4.4], equal: true, items: [{poly: [[0, 0], [10, 0], [15.196, 3], [5.196, 3]], color: 'blue', fill: true}, {label: [5, 0], text: '$10$', anchor: 's'}, {seg: [[0, 0], [5.196, 3]], color: 'blue', label: '$6$', anchor: 'nw'}, {angle: [[10, 0], [0, 0], [5.196, 3]], color: 'yellow'}, {label: [2.511, 0.673], text: '$30^\\circ$', anchor: 'c', color: 'yellow'}]},
    choices: ['15', '15√3', '30', '30√3', '60'],
    answer: 2,
    hints: ['A diagonal cuts the parallelogram into two equal triangles.', 'A triangle with sides a and b and angle C between them has area ½ab sin C.'],
    solution: [
      'A diagonal splits the parallelogram into two congruent triangles, each with sides 6 and 10 and the 30° angle between them.',
      'Each triangle has area ½ × 6 × 10 × sin 30° = ½ × 60 × ½ = 15.',
      'So the parallelogram has area 2 × 15 = 30. (Equivalently, base 10 times height 6 sin 30° = 3.)',
      '(Stopping at one triangle gives 15, using cos 30° instead of sin 30° gives 30√3, and ignoring the angle gives 60.)'
    ]
  },
  {
    id: 'tq-amc10-median-length',
    contest: 'amc', track: 'AMC 10', topic: 'geometry', topicId: 'ge-trig', level: 'Intermediate', format: 'choice',
    title: 'From a median to a side',
    prompt: 'In triangle ABC, AB = 7 and AC = 9. The midpoint of BC is M, and AM = 7. What is the length of BC?',
    choices: ['4', '4√2', '8', '9', '√130'],
    answer: 2,
    hints: ['Let BM = MC = x. Use the cosine rule in triangles ABM and ACM.', 'The angles AMB and AMC add up to 180°, so their cosines are negatives of each other.'],
    solution: [
      'Let BM = MC = x and let θ = ∠AMB, so ∠AMC = 180° − θ and cos ∠AMC = −cos θ.',
      'Cosine rule in ABM: 49 = 49 + x<sup>2</sup> − 14x cos θ. Cosine rule in ACM: 81 = 49 + x<sup>2</sup> + 14x cos θ.',
      'Adding the two equations cancels the cosines: 130 = 98 + 2x<sup>2</sup>, so x<sup>2</sup> = 16 and x = 4. (This is Apollonius’s theorem: AB<sup>2</sup> + AC<sup>2</sup> = 2AM<sup>2</sup> + ½BC<sup>2</sup>.)',
      'So BC = 2x = 8. (Stopping at x = 4 gives 4; dropping the factor ½ in Apollonius gives 4√2; treating angle A as a right angle gives √130.)'
    ]
  },
  {
    id: 'tq-aime-bisector-of-120',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-trig', level: 'Challenge', format: 'integer',
    title: 'Bisecting 120 degrees',
    prompt: 'In triangle ABC, ∠ABC = 120°, AC = 19 and the area of the triangle is 20√3. The bisector of angle ABC meets AC at D. The length BD can be written as m/n, where m and n are coprime positive integers. Find m + n.',
    figure: {view: [-3.6, 17.2, -1.6, 5.6], equal: true, items: [{poly: [[-2.5, 4.33], [0, 0], [16, 0]], color: 'blue', fill: true}, {seg: [[0, 0], [1.905, 3.299]], color: 'orange'}, {angle: [[16, 0], [0, 0], [-2.5, 4.33]], label: '$120^\\circ$', color: 'yellow'}, {seg: [[-2.5, 4.33], [16, 0]], color: 'blue', label: '$19$', anchor: 'ne', labelAt: 0.62}, {point: [-2.5, 4.33], label: '$A$', anchor: 'nw'}, {point: [0, 0], label: '$B$', anchor: 'sw'}, {point: [16, 0], label: '$C$', anchor: 'se'}, {point: [1.905, 3.299], label: '$D$', anchor: 'ne', color: 'orange'}]},
    answer: 101,
    hints: ['Let BC = a and AB = c. The area gives ac, and the cosine rule gives a<sup>2</sup> + c<sup>2</sup> + ac.', 'Split triangle ABC into triangles ABD and DBC, each with a 60° angle at B, and compare areas.'],
    solution: [
      'Let BC = a and AB = c. The area is ½ac sin 120° = (√3/4)ac = 20√3, so ac = 80.',
      'Cosine rule: AC<sup>2</sup> = a<sup>2</sup> + c<sup>2</sup> − 2ac cos 120° = a<sup>2</sup> + c<sup>2</sup> + ac. So 361 = (a + c)<sup>2</sup> − ac = (a + c)<sup>2</sup> − 80, giving (a + c)<sup>2</sup> = 441 and a + c = 21. (The sides are 5 and 16, but we do not need them.)',
      'Let BD = t. The bisector makes 60° angles with BA and BC, so [ABD] + [DBC] = [ABC] gives ½ct sin 60° + ½at sin 60° = ½ac sin 120°. Since sin 60° = sin 120°, this simplifies to t(a + c) = ac.',
      'So t = 80/21. Since 80 and 21 are coprime, m + n = 80 + 21 = 101.'
    ]
  },
  // ------------------------------------------------------------------ The pigeonhole principle (co-pigeonhole)
  {
    id: 'tq-ukmtj-four-of-a-colour',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'co-pigeonhole', level: 'Warm-up', format: 'choice',
    title: 'Four of one colour',
    prompt: 'A bag contains 10 red, 10 blue, 3 green and 2 white counters. Counters are taken out one at a time without looking. What is the smallest number of counters that must be taken out to be certain of having four counters of the same colour?',
    choices: ['4', '10', '11', '12', '13'],
    answer: 3,
    hints: ['Imagine the unluckiest draw: how many counters can you take without having four of any colour?', 'There are only 3 green and 2 white counters.'],
    solution: [
      'In the worst case we avoid four of a colour for as long as possible. We can take at most 3 red, 3 blue, all 3 green and both white counters: 3 + 3 + 3 + 2 = 11 counters, with no four of the same colour.',
      'Any further counter must be red or blue (the green and white have run out), and that makes four of that colour. So 12 counters are always enough, and 11 are not.',
      'The answer is 12. (Treating all four colours as having plenty of counters gives 4 × 3 + 1 = 13.)'
    ]
  },
  {
    id: 'tq-aime-sum-multiple-of-seven',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-pigeonhole', level: 'Intermediate', format: 'integer',
    title: 'Sums that are multiples of 7',
    prompt: 'Find the least positive integer n such that every n-element subset of {1, 2, 3, …, 100} contains two different numbers whose sum is divisible by 7.',
    answer: 46,
    hints: ['Sort the numbers into boxes by their remainder on division by 7.', 'Two numbers have a sum divisible by 7 when their remainders are 0 and 0, or 1 and 6, or 2 and 5, or 3 and 4.'],
    solution: [
      'Sort the numbers 1 to 100 by remainder modulo 7. Since 100 = 14 × 7 + 2, remainders 1 and 2 occur 15 times each, and remainders 0, 3, 4, 5 and 6 occur 14 times each.',
      'A set with no two numbers summing to a multiple of 7 can contain at most one multiple of 7. It cannot contain numbers from both remainder 1 and remainder 6, so it uses at most max(15, 14) = 15 from that pair. Similarly at most 15 from remainders 2 and 5, and at most 14 from remainders 3 and 4.',
      'So such a set has at most 1 + 15 + 15 + 14 = 45 elements, and this is achieved: take 7, every number with remainder 1, every number with remainder 2, and every number with remainder 3. Any two of these have sum with remainder 2, 3, 4, 5 or 6 (or 1, 2, 3 when one is 7), never 0.',
      'Hence some 45-element subset has no such pair, but every 46-element subset does (by the pigeonhole principle on the four boxes {0}, {1, 6}, {2, 5}, {3, 4}). The answer is 46.'
    ]
  },
  {
    id: 'tq-bmo-three-row-rectangle',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'combinatorics', topicId: 'co-pigeonhole', level: 'Challenge', format: 'integer',
    title: 'Rectangles in three rows',
    prompt: 'Each cell of a grid with 3 rows and n columns is coloured red or blue. Find the least n for which every such colouring has four cells of the same colour that are the corners of a rectangle (that is, two rows and two columns whose four crossing cells all have the same colour).',
    answer: 7,
    hints: ['In each column, two of the three cells must have the same colour. Record which two rows and which colour.', 'How many different such records are there? For the lower bound, try to use each record exactly once.'],
    solution: [
      'Each column has 3 cells and only 2 colours, so some two of its cells share a colour. Give the column a label: a pair of rows (3 choices) and that colour (2 choices). There are 3 × 2 = 6 possible labels. (If all three cells match, pick any pair.)',
      'With 7 columns, by the pigeonhole principle two columns get the same label: the same two rows and the same colour. Those four cells are the corners of a rectangle all of one colour. So n = 7 always works.',
      'For n = 6 there is a colouring with no such rectangle. Writing each column from top to bottom, use RRB, RBR, BRR, BBR, BRB and RBB. Each column has exactly two cells of one colour, and the six columns use the six labels once each, so no two columns have the same colour in the same two rows.',
      'Hence the least n is 7.'
    ]
  },
  // ------------------------------------------------------------------ Logic puzzles (pr-logic)
  {
    id: 'tq-ukmtj-at-most-k-true',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'pr-logic', level: 'Warm-up', format: 'choice',
    title: 'At most k are true',
    prompt: 'A list contains nine statements. For each k from 1 to 9, statement k says: “At most k of the statements in this list are true.” How many of the nine statements are true?',
    choices: ['1', '4', '5', '8', '9'],
    answer: 2,
    hints: ['Suppose exactly T statements are true. Which statements are then true?', 'Statement k is true exactly when T ≤ k.'],
    solution: [
      'Suppose exactly T of the statements are true. Statement k says T ≤ k, so it is true exactly when k is one of T, T + 1, …, 9.',
      'That makes 10 − T true statements. But the number of true statements is T, so 10 − T = T and T = 5.',
      'Check: with T = 5, statements 5, 6, 7, 8 and 9 are true (5 ≤ k) and statements 1 to 4 are false, which is exactly 5 true statements.',
      'So 5 statements are true. (4 is the number of false statements, not true ones.)'
    ]
  },
  {
    id: 'tq-kang-four-islanders',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'pr-logic', level: 'Intermediate', format: 'choice',
    title: 'Four islanders',
    prompt: 'On an island, every person is either a knight, who always tells the truth, or a knave, who always lies. Four islanders A, B, C and D make these statements. A: “Exactly two of us four are knights.” B: “C is a knave.” C: “A and D are the same type.” D: “B is a knave.” Which of them are knights?',
    choices: ['A only', 'A and B', 'B and D', 'C and D', 'A, B and D'],
    answer: 1,
    hints: ['B and D cannot both be knights, and they cannot both be knaves. Why?', 'So exactly one of B and D is a knight. Try each case.'],
    solution: [
      'D says B is a knave. If D is a knight, B is a knave; if D is a knave, B is a knight. So exactly one of B and D is a knight.',
      'Case 1: B is a knight and D is a knave. Then C is a knave (B tells the truth), so C’s statement is false: A and D are different types, so A is a knight. The knights are A and B, exactly two, so A’s statement is true. Everything is consistent.',
      'Case 2: B is a knave and D is a knight. Then C is a knight (B lies), so A and D are the same type, and A is a knight. Now A, C and D are knights, three of them, so A’s statement is false, but A is a knight. Contradiction.',
      'So the knights are exactly A and B.'
    ]
  },
  {
    id: 'tq-aus-circle-of-islanders',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'pr-logic', level: 'Challenge', format: 'choice',
    title: 'Exactly one neighbour',
    prompt: 'On an island, every person is either a knight, who always tells the truth, or a knave, who always lies. 2025 islanders stand in a circle, and every one of them says: “Exactly one of my two neighbours is a knight.” At least one of them is a knight. How many knights are there?',
    choices: ['675', '1012', '1013', '1350', '2025'],
    answer: 3,
    hints: ['A knight has exactly one knight next to them. What does a group of knights standing together look like?', 'A knave has either no knight neighbours or two. Can two knaves stand next to each other?'],
    solution: [
      'A knight tells the truth, so each knight has exactly one knight neighbour. Hence the knights stand in blocks of exactly two: KK, with a knave on each side.',
      'A knave lies, so each knave has 0 or 2 knight neighbours. Suppose two knaves stand next to each other. Each of them already has a knave neighbour, so it cannot have 2 knight neighbours, so both its neighbours are knaves. Repeating this all the way round, everyone would be a knave, which is not allowed. So no two knaves are adjacent.',
      'So the circle reads KK N KK N … all the way round, in blocks of three, and this does work: each knight has one knight and one knave neighbour, and each knave has two knight neighbours. Since 2025 = 3 × 675, there are 675 blocks.',
      'The number of knights is 2 × 675 = 1350. (675 is the number of knaves; 1012 or 1013 would come from an alternating pattern, which fails because a knight’s neighbours would both be knaves.)'
    ]
  },
  // ------------------------------------------------------------------ Induction and contradiction (pr-induction)
  {
    id: 'tq-amc10-factorial-sum',
    contest: 'amc', track: 'AMC 10', topic: 'algebra', topicId: 'pr-induction', level: 'Warm-up', format: 'choice',
    title: 'A sum of factorials',
    prompt: 'What is the value of 1 × 1! + 2 × 2! + 3 × 3! + ⋯ + 9 × 9!?',
    choices: ['9! − 1', '10! − 9!', '10! − 1', '10!', '11! − 1'],
    answer: 2,
    hints: ['Work out the sum of the first 1, 2, 3 and 4 terms and compare with factorials.', 'Notice that k × k! = (k + 1)! − k!.'],
    solution: [
      'The first few partial sums are 1, 1 + 4 = 5, 5 + 18 = 23 and 23 + 96 = 119, which are 2! − 1, 3! − 1, 4! − 1 and 5! − 1. So we guess that the sum of the first n terms is (n + 1)! − 1.',
      'Induction proves it. It holds for n = 1. If the sum of the first k terms is (k + 1)! − 1, then adding the next term gives (k + 1)! − 1 + (k + 1) × (k + 1)! = (k + 2) × (k + 1)! − 1 = (k + 2)! − 1, which is the claim for k + 1.',
      'With n = 9 the sum is 10! − 1 = 3 628 799. (Another view: k × k! = (k + 1)! − k!, so the sum telescopes to 10! − 1!.)'
    ]
  },
  {
    id: 'tq-ukmts-powers-beat-cubes',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'algebra', topicId: 'pr-induction', level: 'Intermediate', format: 'choice',
    title: 'Powers of two overtake cubes',
    prompt: 'What is the smallest positive integer N such that 2<sup>n</sup> &gt; n<sup>3</sup> for every integer n ≥ N?',
    choices: ['1', '8', '9', '10', '12'],
    answer: 3,
    hints: ['Test small values of n. Be careful: the inequality must hold for every n from N onwards.', 'For the induction step, compare 2n<sup>3</sup> with (n + 1)<sup>3</sup>.'],
    solution: [
      'Small cases: 2<sup>1</sup> = 2 &gt; 1, but 2<sup>2</sup> = 4 &lt; 8, and the inequality fails for n = 2, 3, …, 9 (for example 2<sup>9</sup> = 512 &lt; 729). At n = 10, 2<sup>10</sup> = 1024 &gt; 1000. So N is at least 10.',
      'Now show 2<sup>n</sup> &gt; n<sup>3</sup> for all n ≥ 10 by induction. The base case n = 10 is done. Suppose 2<sup>k</sup> &gt; k<sup>3</sup> for some k ≥ 10. Then 2<sup>k + 1</sup> &gt; 2k<sup>3</sup>, and it is enough to show 2k<sup>3</sup> ≥ (k + 1)<sup>3</sup>, that is, (1 + 1/k)<sup>3</sup> ≤ 2.',
      'For k ≥ 10, (1 + 1/k)<sup>3</sup> ≤ 1.1<sup>3</sup> = 1.331 ≤ 2. So the step works and the inequality holds for every n ≥ 10.',
      'The answer is 10. (N = 1 fails because the inequality is false for n = 2; 9 is the last failure, not the first success.)'
    ]
  },
  {
    id: 'tq-usamo-root-sequence',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'algebra', topicId: 'pr-induction', level: 'Challenge', format: 'proof',
    title: 'Adding reciprocals',
    prompt: 'A sequence is defined by a<sub>1</sub> = 1 and a<sub>n + 1</sub> = a<sub>n</sub> + 1/a<sub>n</sub> for n ≥ 1. Prove that 63 &lt; a<sub>2026</sub> &lt; 64.',
    hints: ['Square the recurrence: a<sub>n + 1</sub><sup>2</sup> = a<sub>n</sub><sup>2</sup> + 2 + 1/a<sub>n</sub><sup>2</sup>.', 'Prove a<sub>n</sub><sup>2</sup> ≥ 2n − 1 by induction. For the upper bound, use this to control the extra terms 1/a<sub>k</sub><sup>2</sup>.'],
    solution: [
      'All terms are positive (by induction, since a<sub>1</sub> &gt; 0 and a positive number plus its reciprocal is positive). Squaring the recurrence gives a<sub>n + 1</sub><sup>2</sup> = a<sub>n</sub><sup>2</sup> + 2 + 1/a<sub>n</sub><sup>2</sup>.',
      'Lower bound. We prove a<sub>n</sub><sup>2</sup> ≥ 2n − 1 by induction. For n = 1, a<sub>1</sub><sup>2</sup> = 1. If a<sub>k</sub><sup>2</sup> ≥ 2k − 1, then a<sub>k + 1</sub><sup>2</sup> &gt; a<sub>k</sub><sup>2</sup> + 2 ≥ 2k + 1. So a<sub>2026</sub><sup>2</sup> ≥ 4051 &gt; 3969 = 63<sup>2</sup>, and a<sub>2026</sub> &gt; 63.',
      'Upper bound. Adding the squared recurrence for n = 1, 2, …, 2025 gives a<sub>2026</sub><sup>2</sup> = 1 + 2 × 2025 + S = 4051 + S, where S = 1/a<sub>1</sub><sup>2</sup> + ⋯ + 1/a<sub>2025</sub><sup>2</sup>. By the lower bound, 1/a<sub>k</sub><sup>2</sup> ≤ 1/(2k − 1), so S ≤ 1 + 1/3 + 1/5 + ⋯ + 1/4049 ≤ 1 + 1/2 + 1/3 + ⋯ + 1/4095.',
      'Split 1/1 + 1/2 + ⋯ + 1/4095 into the 12 blocks of terms 1/m with 2<sup>j</sup> ≤ m &lt; 2<sup>j + 1</sup>, for j = 0, 1, …, 11. Block j has 2<sup>j</sup> terms, each at most 1/2<sup>j</sup>, so each block is at most 1, and the whole sum is at most 12.',
      'So a<sub>2026</sub><sup>2</sup> ≤ 4051 + 12 = 4063 &lt; 4096 = 64<sup>2</sup>, and a<sub>2026</sub> &lt; 64. Together, 63 &lt; a<sub>2026</sub> &lt; 64. (In fact a<sub>2026</sub> ≈ 63.68.)'
    ]
  },
  // ------------------------------------------------------------------ Number theory with sequences (nt-sequences)
  {
    id: 'tq-amc8-units-of-sevens',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-sequences', level: 'Warm-up', format: 'choice',
    title: 'Units digit of a sum',
    prompt: 'What is the units digit of 7 + 7<sup>2</sup> + 7<sup>3</sup> + ⋯ + 7<sup>2026</sup>?',
    choices: ['0', '3', '6', '7', '9'],
    answer: 2,
    hints: ['The units digits of 7, 7<sup>2</sup>, 7<sup>3</sup>, … repeat in a cycle. How long is it?', 'Add up one full cycle of units digits, then deal with the terms left over.'],
    solution: [
      'The units digits of 7<sup>1</sup>, 7<sup>2</sup>, 7<sup>3</sup>, 7<sup>4</sup> are 7, 9, 3, 1, and then the pattern repeats every 4 terms, because each units digit depends only on the one before.',
      'One full cycle adds 7 + 9 + 3 + 1 = 20, which ends in 0. Since 2026 = 4 × 506 + 2, the sum is 506 full cycles followed by two more terms, with units digits 7 and 9.',
      'So the units digit is that of 0 + 7 + 9 = 16, which is 6.',
      '(Ignoring the two leftover terms gives 0; taking only the units digit of the last term, 7<sup>2026</sup>, gives 9.)'
    ]
  },
  {
    id: 'tq-amc12-fibonacci-gcd',
    contest: 'amc', track: 'AMC 12', topic: 'number', topicId: 'nt-sequences', level: 'Intermediate', format: 'choice',
    title: 'A common factor of Fibonacci numbers',
    prompt: 'The Fibonacci numbers are F<sub>1</sub> = F<sub>2</sub> = 1 and F<sub>n + 2</sub> = F<sub>n + 1</sub> + F<sub>n</sub> for n ≥ 1. What is the highest common factor of F<sub>56</sub> and F<sub>77</sub>?',
    choices: ['1', '7', '8', '13', '21'],
    answer: 3,
    hints: ['Run Euclid’s algorithm on the indices 77 and 56 instead of on the huge numbers.', 'The key fact is hcf(F<sub>m</sub>, F<sub>n</sub>) = F<sub>hcf(m, n)</sub>.'],
    solution: [
      'The identity F<sub>m + n</sub> = F<sub>m</sub>F<sub>n + 1</sub> + F<sub>m − 1</sub>F<sub>n</sub> shows that hcf(F<sub>m + n</sub>, F<sub>n</sub>) = hcf(F<sub>m</sub>F<sub>n + 1</sub>, F<sub>n</sub>) = hcf(F<sub>m</sub>, F<sub>n</sub>), because neighbouring Fibonacci numbers F<sub>n</sub> and F<sub>n + 1</sub> have no common factor.',
      'So subtracting one index from the other does not change the highest common factor. This is Euclid’s algorithm on the indices: (77, 56) → (56, 21) → (21, 14) → (14, 7) → (7, 7), and hcf(77, 56) = 7.',
      'Hence hcf(F<sub>56</sub>, F<sub>77</sub>) = F<sub>7</sub> = 13.',
      '(7 is the highest common factor of the indices, not of the Fibonacci numbers; 8 and 21 are F<sub>6</sub> and F<sub>8</sub>, one place out.)'
    ]
  },
  {
    id: 'tq-euclid-fibonacci-squares',
    contest: 'euclid', track: 'Euclid', topic: 'number', topicId: 'nt-sequences', level: 'Challenge', format: 'integer',
    title: 'Squares of Fibonacci numbers',
    prompt: 'The Fibonacci numbers are F<sub>1</sub> = F<sub>2</sub> = 1 and F<sub>n + 2</sub> = F<sub>n + 1</sub> + F<sub>n</sub> for n ≥ 1. Determine the remainder when F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + F<sub>3</sub><sup>2</sup> + ⋯ + F<sub>2026</sub><sup>2</sup> is divided by 11.',
    answer: 5,
    hints: ['Work out F<sub>1</sub><sup>2</sup> + ⋯ + F<sub>n</sub><sup>2</sup> for small n and compare it with F<sub>n</sub>F<sub>n + 1</sub>.', 'The Fibonacci numbers modulo 11 repeat. Find the period.'],
    solution: [
      'First, F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + ⋯ + F<sub>n</sub><sup>2</sup> = F<sub>n</sub>F<sub>n + 1</sub>. This holds for n = 1 (1 = 1 × 1), and if it holds for n then adding F<sub>n + 1</sub><sup>2</sup> gives F<sub>n</sub>F<sub>n + 1</sub> + F<sub>n + 1</sub><sup>2</sup> = F<sub>n + 1</sub>(F<sub>n</sub> + F<sub>n + 1</sub>) = F<sub>n + 1</sub>F<sub>n + 2</sub>. So the sum is F<sub>2026</sub>F<sub>2027</sub>.',
      'Modulo 11 the Fibonacci numbers go 1, 1, 2, 3, 5, 8, 2, 10, 1, 0, 1, 1, …. The pair 1, 1 returns at F<sub>11</sub>, F<sub>12</sub>, and each term depends only on the two before, so the sequence modulo 11 repeats with period 10.',
      'Since 2026 = 10 × 202 + 6, F<sub>2026</sub> ≡ F<sub>6</sub> = 8 and F<sub>2027</sub> ≡ F<sub>7</sub> = 13 ≡ 2 (mod 11).',
      'So the sum ≡ 8 × 2 = 16 ≡ 5 (mod 11). The remainder is 5.'
    ]
  }
];
