// Fresh Class pack: Mathematics. Loaded by fresh-class.js only when the Class button is pressed.
window.FreshClass.register({
  id: 'mathematics',
  name: 'Mathematics',
  points: 'mathematics',
  theme: { bg: ['#070b1f', '#141d45'], accent: '#f5c542', ink: '#f6f3ea', boss: '#7c8cff', glyph: '∑', motif: 'chars', chars: '∑π∫√∞θ±÷' },
  moves: ['Factor Strike', 'Quadratic Combo', 'Infinite Series'],
  bosses: [
    { name: 'The Irrational Shard', attack: 'Recurring Decimal', look: 'crystal', hp: 120, color: '#7c8cff' },
    { name: 'Calcutron', attack: 'Sign Error Cannon', look: 'machine', hp: 170, color: '#4fd1c5' },
    { name: 'The Eye of Theta', attack: 'Radian Glare', look: 'eye', hp: 240, color: '#e05cff' },
  ],
  questions: [
    // Number
    { t: 'Number', q: 'Write 0.0003047 in standard form, correct to 3 significant figures.', a: '3.05 × 10⁻⁴', w: ['3.04 × 10⁻⁴', '3.05 × 10⁻³', '30.5 × 10⁻⁵'], why: 'The first significant figure is in the 4th decimal place, so it is × 10⁻⁴; 3.047 rounds to 3.05.' },
    { t: 'Number', q: 'What is the highest common factor (HCF) of 84 and 120?', a: '12', w: ['6', '24', '840'], why: '84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5; the common primes give 2² × 3 = 12 (840 is the LCM).' },
    { t: 'Number', q: 'Evaluate 8^(2/3).', a: '4', w: ['16', '2', '5⅓'], why: 'Take the cube root first, then square: ∛8 = 2 and 2² = 4.' },
    { t: 'Number', q: 'A rectangle is 7.4 cm by 3.2 cm, both to 1 d.p. What is the upper bound of its area?', a: '24.2125 cm²', w: ['23.68 cm²', '23.1525 cm²', '23.84 cm²'], why: 'Upper bounds are 7.45 and 3.25, so the largest area is 7.45 × 3.25 = 24.2125 cm².' },
    { t: 'Number', q: 'After a 15% increase a price is $69. What was the original price?', a: '$60', w: ['$58.65', '$54', '$79.35'], why: 'Reverse percentage: 69 is 115% of the original, so 69 ÷ 1.15 = $60.' },
    { t: 'Number', q: '$2000 is invested at 3% per year compound interest. What is it worth after 2 years?', a: '$2121.80', w: ['$2120.00', '$2060.00', '$2180.00'], why: '2000 × 1.03² = 2000 × 1.0609 = $2121.80 ($2120 would be simple interest).' },
    { t: 'Number', q: 'Write the recurring decimal 0.454545… as a fraction in its simplest form.', a: '5/11', w: ['9/20', '4/9', '45/100'], why: 'Two repeating digits: 0.4545… = 45/99, which simplifies to 5/11.' },
    { t: 'Number', q: 'Simplify √50 + √18.', a: '8√2', w: ['√68', '15√2', '8√3'], why: '√50 = 5√2 and √18 = 3√2, so the sum is 8√2. Surds only add when the number under the root matches.' },
    { t: 'Number', q: 'Rationalise the denominator of 6/√3.', a: '2√3', w: ['6√3', '3√3', '2'], why: 'Multiply top and bottom by √3: 6√3/3 = 2√3.' },
    // Algebra
    { t: 'Algebra', q: 'Solve 5(x − 2) = 3x + 4.', a: 'x = 7', w: ['x = 3', 'x = −3', 'x = 1.5'], why: '5x − 10 = 3x + 4, so 2x = 14 and x = 7. (x = 3 comes from forgetting to multiply the 2 by 5.)' },
    { t: 'Algebra', q: 'Factorise x² − 5x − 14.', a: '(x − 7)(x + 2)', w: ['(x + 7)(x − 2)', '(x − 14)(x + 1)', '(x − 7)(x − 2)'], why: 'Find two numbers that multiply to −14 and add to −5: −7 and +2.' },
    { t: 'Algebra', q: 'Expand and simplify (2x − 3)².', a: '4x² − 12x + 9', w: ['4x² − 9', '4x² + 9', '4x² − 6x + 9'], why: '(2x − 3)(2x − 3) = 4x² − 6x − 6x + 9 = 4x² − 12x + 9. Do not forget the middle term.' },
    { t: 'Algebra', q: 'Solve 2x² + 3x − 5 = 0.', a: 'x = 1 or x = −2.5', w: ['x = −1 or x = 2.5', 'x = 5 or x = −1', 'x = 2 or x = −5'], why: '2x² + 3x − 5 = (2x + 5)(x − 1), so x = 1 or x = −5/2.' },
    { t: 'Algebra', q: 'Solve the simultaneous equations 2x + y = 11 and x − y = 1.', a: 'x = 4, y = 3', w: ['x = 3, y = 5', 'x = 5, y = 1', 'x = 4, y = −3'], why: 'Add the equations: 3x = 12, so x = 4; then 4 − y = 1 gives y = 3.' },
    { t: 'Algebra', q: 'Make r the subject of V = (4/3)πr³.', a: 'r = ∛(3V / 4π)', w: ['r = ∛(4V / 3π)', 'r = √(3V / 4π)', 'r = 3V / 4π'], why: 'Multiply by 3, divide by 4π to get r³ = 3V/4π, then take the cube root.' },
    { t: 'Algebra', q: 'Solve the inequality 3 − 2x < 11.', a: 'x > −4', w: ['x < −4', 'x > 4', 'x < 4'], why: '−2x < 8; dividing by a negative number reverses the sign, so x > −4.' },
    { t: 'Algebra', q: 'Simplify (3x²y)³.', a: '27x⁶y³', w: ['9x⁶y³', '27x⁵y³', '3x⁶y³'], why: 'Cube every factor: 3³ = 27, (x²)³ = x⁶ and y³.' },
    { t: 'Algebra', q: 'y is inversely proportional to x². y = 12 when x = 2. Find y when x = 4.', a: '3', w: ['6', '24', '1.5'], why: 'y = k/x², so k = 12 × 4 = 48; when x = 4, y = 48 ÷ 16 = 3.' },
    // Functions and graphs
    { t: 'Functions', q: 'f(x) = 2x + 3 and g(x) = x². Find fg(3).', a: '21', w: ['81', '36', '18'], why: 'fg(3) means apply g first: g(3) = 9, then f(9) = 2 × 9 + 3 = 21. (81 is gf(3).)' },
    { t: 'Functions', q: 'f(x) = (x + 4)/3. Find f⁻¹(x).', a: 'f⁻¹(x) = 3x − 4', w: ['f⁻¹(x) = 3x + 4', 'f⁻¹(x) = (x − 4)/3', 'f⁻¹(x) = 3/(x + 4)'], why: 'Write y = (x + 4)/3, swap to x = (y + 4)/3, so y = 3x − 4.' },
    { t: 'Functions', q: 'What is the gradient of a line perpendicular to y = 2x − 5?', a: '−1/2', w: ['2', '−2', '1/2'], why: 'Perpendicular gradients multiply to −1, so the gradient is −1 ÷ 2 = −1/2.' },
    { t: 'Functions', q: 'Find the equation of the line through (1, 3) and (4, 12).', a: 'y = 3x', w: ['y = 3x + 3', 'y = 9x − 6', 'y = 3x − 1'], why: 'Gradient = (12 − 3)/(4 − 1) = 3; using (1, 3): 3 = 3 + c, so c = 0.' },
    { t: 'Functions', q: 'What is the distance between (−1, 2) and (5, 10)?', a: '10', w: ['14', '8', '√52'], why: 'Differences are 6 and 8, so the distance is √(6² + 8²) = √100 = 10.' },
    { t: 'Functions', q: 'y = x³ − 6x. Find the gradient dy/dx when x = 2.', a: '6', w: ['−4', '12', '0'], why: 'dy/dx = 3x² − 6, so at x = 2 it is 12 − 6 = 6. (−4 is the y-value.)' },
    { t: 'Functions', q: 'What are the coordinates of the turning point of y = x² − 6x + 5?', a: '(3, −4)', w: ['(−3, −4)', '(3, 4)', '(6, 5)'], why: 'Complete the square: x² − 6x + 5 = (x − 3)² − 4, so the minimum is at (3, −4).' },
    // Sequences
    { t: 'Sequences', q: 'Find the nth term of 5, 8, 11, 14, …', a: '3n + 2', w: ['3n + 5', 'n + 3', '2n + 3'], why: 'The common difference is 3, so 3n; the zeroth term is 5 − 3 = 2.' },
    { t: 'Sequences', q: 'Find the nth term of the quadratic sequence 3, 9, 19, 33, …', a: '2n² + 1', w: ['n² + 2', '2n² + n', '4n² − 1'], why: 'First differences 6, 10, 14; second difference 4, so 2n². 2n² gives 2, 8, 18, 32, which is 1 less each time.' },
    // Geometry
    { t: 'Geometry', q: 'What is each interior angle of a regular 12-sided polygon?', a: '150°', w: ['30°', '144°', '165°'], why: 'Exterior angle = 360° ÷ 12 = 30°, so interior = 180° − 30° = 150°.' },
    { t: 'Geometry', q: 'The angle at the circumference subtended by an arc is 38°. What is the angle at the centre subtended by the same arc?', a: '76°', w: ['38°', '19°', '142°'], why: 'The angle at the centre is twice the angle at the circumference: 2 × 38° = 76°.' },
    { t: 'Geometry', q: 'One angle of a cyclic quadrilateral is 112°. What is the opposite angle?', a: '68°', w: ['112°', '248°', '78°'], why: 'Opposite angles of a cyclic quadrilateral add up to 180°: 180° − 112° = 68°.' },
    { t: 'Geometry', q: 'Two similar solids have lengths in the ratio 2 : 3. The smaller has volume 40 cm³. What is the volume of the larger?', a: '135 cm³', w: ['60 cm³', '90 cm³', '108 cm³'], why: 'Volume ratio is 2³ : 3³ = 8 : 27, so 40 × 27/8 = 135 cm³.' },
    { t: 'Geometry', q: 'The bearing of A from B is 065°. What is the bearing of B from A?', a: '245°', w: ['115°', '295°', '025°'], why: 'Back bearings differ by 180°: 065° + 180° = 245°.' },
    // Mensuration
    { t: 'Mensuration', q: 'A sector has radius 9 cm and angle 80°. What is its arc length?', a: '4π cm', w: ['18π cm', '2π cm', '8π cm'], why: 'Arc = (80/360) × 2π × 9 = 4π cm. (18π is the sector area in cm².)' },
    { t: 'Mensuration', q: 'A cone has radius 3 cm and vertical height 4 cm. What is its curved surface area?', a: '15π cm²', w: ['12π cm²', '24π cm²', '20π cm²'], why: 'Slant height l = √(3² + 4²) = 5, so curved area = πrl = 15π. Adding the base gives 24π.' },
    // Trigonometry
    { t: 'Trigonometry', q: 'In a right-angled triangle the hypotenuse is 10 cm. What is the side opposite a 30° angle?', a: '5 cm', w: ['8.66 cm', '5.77 cm', '20 cm'], why: 'opp = hyp × sin 30° = 10 × 0.5 = 5 cm. (8.66 uses cos.)' },
    { t: 'Trigonometry', q: 'A triangle has sides 8 cm and 5 cm with an included angle of 30°. What is its area?', a: '10 cm²', w: ['20 cm²', '17.3 cm²', '40 cm²'], why: 'Area = ½ab sin C = ½ × 8 × 5 × sin 30° = 20 × 0.5 = 10 cm².' },
    { t: 'Trigonometry', q: 'A triangle has sides 5 and 8 with an included angle of 60°. How long is the third side?', a: '7', w: ['√89', '√129', '3'], why: 'Cosine rule: c² = 25 + 64 − 2 × 5 × 8 × cos 60° = 89 − 40 = 49, so c = 7.' },
    { t: 'Trigonometry', q: 'Solve sin x = 0.5 for 0° ≤ x ≤ 360°.', a: 'x = 30° or 150°', w: ['x = 30° or 330°', 'x = 30° or 210°', 'x = 60° or 120°'], why: 'sin⁻¹(0.5) = 30°, and by symmetry of the sine curve the other solution is 180° − 30° = 150°.' },
    // Vectors and transformations
    { t: 'Vectors & transformations', q: 'What is the magnitude of the vector with components 5 and −12?', a: '13', w: ['17', '7', '√119'], why: '|v| = √(5² + (−12)²) = √169 = 13.' },
    { t: 'Vectors & transformations', q: 'The point (2, 5) is rotated 90° clockwise about the origin. Where does it go?', a: '(5, −2)', w: ['(−5, 2)', '(−2, −5)', '(5, 2)'], why: 'A 90° clockwise rotation maps (x, y) to (y, −x). (−5, 2) is anticlockwise; (5, 2) is a reflection in y = x.' },
    // Probability
    { t: 'Probability', q: 'A bag has 5 red and 3 blue counters. Two are taken without replacement. P(both red)?', a: '5/14', w: ['25/64', '9/14', '5/16'], why: '5/8 × 4/7 = 20/56 = 5/14. (25/64 would be with replacement.)' },
    { t: 'Probability', q: 'A fair dice is rolled twice. What is the probability of at least one six?', a: '11/36', w: ['1/3', '10/36', '1/36'], why: 'P(no six) = 5/6 × 5/6 = 25/36, so P(at least one) = 1 − 25/36 = 11/36.' },
    // Statistics
    { t: 'Statistics', q: 'The mean of four numbers is 7. A fifth number is added and the mean becomes 8. What is the fifth number?', a: '12', w: ['8', '15', '1'], why: 'Totals: 4 × 7 = 28 and 5 × 8 = 40, so the fifth number is 40 − 28 = 12.' },
    { t: 'Statistics', q: 'Find the interquartile range of 3, 5, 7, 8, 10, 12, 15.', a: '7', w: ['12', '8', '5'], why: 'Lower quartile is 5 and upper quartile is 12, so IQR = 12 − 5 = 7. (12 is the range.)' },
    { t: 'Statistics', q: 'On a histogram, the class 10 < x ≤ 25 has frequency 30. What is its frequency density?', a: '2', w: ['30', '0.5', '1.2'], why: 'Frequency density = frequency ÷ class width = 30 ÷ 15 = 2.' },
    // Competition
    { t: 'Competition', q: 'What is the last digit of 7²⁰²⁶?', a: '9', w: ['7', '3', '1'], why: 'Last digits of powers of 7 cycle 7, 9, 3, 1. 2026 ÷ 4 leaves remainder 2, so the last digit is the 2nd in the cycle: 9.' },
    { t: 'Competition', q: 'How many zeros are at the end of 25! (25 factorial)?', a: '6', w: ['5', '2', '7'], why: 'Count factors of 5: ⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6; there are plenty of 2s to pair with them.' },
    { t: 'Competition', q: 'What is the sum of the first 50 odd numbers?', a: '2500', w: ['2550', '2450', '5000'], why: 'The sum of the first n odd numbers is n², so 50² = 2500.' },
    { t: 'Competition', q: 'How many diagonals does a decagon (10 sides) have?', a: '35', w: ['45', '70', '40'], why: 'n(n − 3)/2 = 10 × 7 ÷ 2 = 35. (45 counts every pair of vertices, including the 10 sides.)' },
  ],
  activities: [
    { type: 'sort', title: 'Rational or irrational?', prompt: 'Sort each number: can it be written as a fraction a/b of integers?', groups: ['Rational', 'Irrational'], items: [
      ['√16', 0], ['√12', 1], ['π', 1], ['0.3 recurring', 0], ['22/7', 0], ['√2 × √8', 0], ['√3 + 1', 1], ['0.101001000100001…', 1], ['(√5)²', 0], ['2π', 1], ['−7.25', 0], ['∛10', 1],
    ] },
    { type: 'order', title: 'Smallest to largest', prompt: 'Put these numbers in order, smallest first. Convert to decimals if it helps.', items: ['0.3²', '2⁻³', '√0.1', '1/3', '35%', '4/9'] },
    { type: 'match', title: 'Formula match', prompt: 'Match each quantity to its formula (some are on the 0580 formula list, some you must know).', items: [
      ['Volume of a cone', '⅓πr²h'],
      ['Volume of a sphere', '⁴⁄₃πr³'],
      ['Surface area of a sphere', '4πr²'],
      ['Curved surface area of a cone', 'πrl'],
      ['Area of a trapezium', '½(a + b)h'],
      ['Area of any triangle', '½ab sin C'],
      ['Cosine rule', 'a² = b² + c² − 2bc cos A'],
      ['Quadratic formula', 'x = (−b ± √(b² − 4ac)) / 2a'],
    ] },
  ],
  lesson: {
    title: 'IGCSE Maths: mixed Extended revision with a boss battle',
    steps: [
      { min: 5, name: 'Starter: rational or irrational?', what: 'Pairs sort the numbers on the board, then justify one tricky one (√2 × √8, 0.3 recurring) to the class.', tool: 'activity' },
      { min: 8, name: 'Find the gaps', what: 'Students take the MathQuest adaptive level test (or pick a weak topic) to see their recommended path. Note one topic to target.', link: 'subjects/mathquest/index.html#/test', linkText: 'Open MathQuest level test' },
      { min: 12, name: 'Targeted practice', what: 'Students work through endless practice questions on their target topic in Fresh Mathematics; the teacher circulates and picks out common errors for the Raid.', link: 'subjects/mathematics/index.html#practice', linkText: 'Open Fresh Mathematics practice' },
      { min: 15, name: 'Raid the boss', what: 'Whole-class boss battle on mixed Extended questions. Mini-whiteboards first, then vote; use the explanation after each question to model full working.', tool: 'raid' },
      { min: 5, name: 'Competition stretch', what: 'Show one Vertex Maths contest problem. Fast finishers attempt it; everyone else hears the key idea (patterns in last digits, counting factors).', link: 'subjects/vertex-maths/index.html#/problems', linkText: 'Open Vertex contest problems' },
      { min: 5, name: 'Exit ticket', what: 'Run the Exit ticket and Random picker from Teacher tools; students name the one formula from the match activity they will learn tonight.', tool: 'tools' },
    ],
    ideas: [
      'Flipped topic: set a MathQuest narrated video as homework, then open class with the Raid on that topic and finish on MathQuest typed-answer practice so marking is automatic.',
      'Level-test streams: run the MathQuest adaptive level test in the first lesson of a unit, group students by their recommended track with the Teacher tools group maker, and send each group to its own MathQuest topic.',
      'Formula Friday: use the Formula match activity, then Fresh Mathematics formulas and definitions sections, then a Raid where a 6-streak is only allowed with full written working on whiteboards.',
      'Arcade warm-up: start with five minutes of the Fresh Mathematics maths arcade or simulations to rebuild fluency, then keep team scores in the Teacher tools scoreboard through the Raid.',
      'Competition club: run a lunchtime session from Vertex Maths contest problems (AMC, UKMT, Kangaroo) and the IMO proof track, using the Raid competition questions as a timed relay between teams.',
      'Exam-week revision: students use the Mathematics hub quick IGCSE revision and MathQuest Review queue on their own, while the teacher runs short Raids filtered to one topic at a time (the Raid topic menu), in Teams mode so tables compete.',
    ],
  },
});
