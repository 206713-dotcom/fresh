// Vertex Maths v2 contest problems: junior and intermediate (AMC 8, UKMT Junior/Intermediate, Kangaroo, Australian). Original problems in the style of each contest.
// Format and rules: tools/PROBLEMS.md. Check with: node tools/check-problems.mjs
export const PROBLEMS_JUNIOR = [
  // ------------------------------------------------------------------ AMC 8
  {
    id: 'jk-amc8-odd-divisors',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-factors', level: 'Warm-up', format: 'choice',
    title: 'Odd divisors of 720',
    prompt: 'How many of the positive divisors of 720 are odd numbers?',
    choices: ['3', '5', '6', '24', '30'],
    answer: 2,
    hints: ['Write 720 as a product of prime powers.', 'An odd divisor cannot use any factor of 2.'],
    solution: [
      '720 = 2<sup>4</sup> × 3<sup>2</sup> × 5. A divisor is odd exactly when it contains no factor 2, so the odd divisors of 720 are the divisors of 3<sup>2</sup> × 5 = 45.',
      'A divisor of 45 uses 3<sup>0</sup>, 3<sup>1</sup> or 3<sup>2</sup> (three choices) and 5<sup>0</sup> or 5<sup>1</sup> (two choices), giving 3 × 2 = 6 divisors: 1, 3, 5, 9, 15 and 45.',
      'So 6 of the divisors are odd. (720 has 5 × 3 × 2 = 30 divisors altogether, and 24 of them are even.)'
    ]
  },
  {
    id: 'jk-amc8-palindromes-nine',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-digits', level: 'Warm-up', format: 'choice',
    title: 'Palindromes divisible by 9',
    prompt: 'A palindrome reads the same forwards and backwards, like 3773. How many four-digit palindromes are divisible by 9?',
    choices: ['9', '10', '11', '18', '90'],
    answer: 1,
    hints: ['A four-digit palindrome looks like <i>abba</i>. What is its digit sum?', 'A number is divisible by 9 when its digit sum is.'],
    solution: [
      'A four-digit palindrome is <i>abba</i> with a from 1 to 9 and b from 0 to 9. Its digit sum is 2(a + b), and this is a multiple of 9 exactly when a + b is a multiple of 9.',
      'Since 1 ≤ a + b ≤ 18, we need a + b = 9 or a + b = 18.',
      'For a + b = 9, a can be any of 1 to 9 (then b = 9 − a), giving 9 palindromes from 1881 to 9009. For a + b = 18 there is only 9999. That makes 10 palindromes.'
    ]
  },
  {
    id: 'jk-amc8-can-pyramid',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-sequences', level: 'Warm-up', format: 'choice',
    title: 'A pyramid of cans',
    prompt: 'A shopkeeper stacks cans in a flat triangular display: 1 can in the top row, 2 cans in the row below, 3 in the row below that, and so on, with every row complete. She has 100 cans and builds the tallest display she can. How many cans are left over?',
    choices: ['5', '9', '13', '14', '91'],
    answer: 1,
    hints: ['A display with n rows uses 1 + 2 + ⋯ + n cans.', 'Find the largest n for which this total is at most 100.'],
    solution: [
      'A display with n rows uses 1 + 2 + ⋯ + n = n(n + 1)/2 cans.',
      'With 13 rows that is 13 × 14 ÷ 2 = 91 cans, but 14 rows would need 14 × 15 ÷ 2 = 105 cans, which is too many.',
      'So she builds 13 rows using 91 cans and has 100 − 91 = 9 cans left over.'
    ]
  },
  {
    id: 'jk-amc8-tap-and-drain',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-ratios', level: 'Intermediate', format: 'choice',
    title: 'Two taps and a drain',
    prompt: 'Tap A can fill an empty tank in 6 hours and tap B can fill it in 3 hours. With both taps off, an open drain empties a full tank in 4 hours. The tank is empty when both taps and the drain are all opened at once. How many hours does it take to fill the tank?',
    choices: ['4/3', '2', '4', '5', '13'],
    answer: 2,
    hints: ['Work out what fraction of the tank each one fills or empties in one hour.', 'The drain’s fraction should be subtracted.'],
    solution: [
      'In one hour tap A fills 1/6 of the tank, tap B fills 1/3 and the drain empties 1/4.',
      'Together they fill 1/6 + 1/3 − 1/4 = 2/12 + 4/12 − 3/12 = 3/12 = 1/4 of the tank each hour.',
      'So the tank is full after 4 hours. (Forgetting the drain gives 2 hours; adding the drain instead of subtracting gives 4/3.)'
    ]
  },
  {
    id: 'jk-amc8-up-and-down',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-ratios', level: 'Intermediate', format: 'choice',
    title: 'Up the hill and back',
    prompt: 'Rosa cycles up a hill at 12 km/h and then straight back down the same road at 36 km/h. What is her average speed, in km/h, for the whole trip?',
    choices: ['12', '18', '24', '30', '48'],
    answer: 1,
    hints: ['Average speed is total distance divided by total time, not the average of the two speeds.', 'Pick a convenient length for the road, such as 36 km.'],
    solution: [
      'Suppose the road is 36 km long (any length gives the same answer). Going up takes 36 ÷ 12 = 3 hours and coming down takes 36 ÷ 36 = 1 hour.',
      'She rides 72 km in 4 hours, so her average speed is 72 ÷ 4 = 18 km/h.',
      'The tempting 24 km/h is the average of the two speeds. It is wrong because she spends much longer going slowly uphill than going fast downhill.'
    ]
  },
  {
    id: 'jk-amc8-closed-corner',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-combinations', level: 'Intermediate', format: 'choice',
    title: 'One junction closed',
    prompt: 'A town’s streets form a grid. Ali walks from his home to the library, which is 5 blocks east and 4 blocks north, always walking east or north along the streets. The junction that is 2 blocks east and 2 blocks north of his home is closed for roadworks. How many different routes can he take?',
    figure: {view: [-1.6, 6.6, -0.9, 4.9], equal: true, items: [{seg: [[0, 0], [0, 4]], color: 'muted'}, {seg: [[1, 0], [1, 4]], color: 'muted'}, {seg: [[2, 0], [2, 4]], color: 'muted'}, {seg: [[3, 0], [3, 4]], color: 'muted'}, {seg: [[4, 0], [4, 4]], color: 'muted'}, {seg: [[5, 0], [5, 4]], color: 'muted'}, {seg: [[0, 0], [5, 0]], color: 'muted'}, {seg: [[0, 1], [5, 1]], color: 'muted'}, {seg: [[0, 2], [5, 2]], color: 'muted'}, {seg: [[0, 3], [5, 3]], color: 'muted'}, {seg: [[0, 4], [5, 4]], color: 'muted'}, {seg: [[1.78, 1.78], [2.22, 2.22]], color: 'orange'}, {seg: [[1.78, 2.22], [2.22, 1.78]], color: 'orange'}, {point: [0, 0], label: 'Home', anchor: 'sw', color: 'blue'}, {point: [5, 4], label: 'Library', anchor: 'ne', color: 'green'}]},
    choices: ['60', '66', '70', '120', '126'],
    answer: 1,
    hints: ['First count all the routes, then subtract the ones through the closed junction.', 'A route is a list of 9 moves, 5 of them east. How many such lists are there?'],
    solution: [
      'Every route is a string of 9 moves with 5 E’s and 4 N’s, so there are C(9, 4) = 126 routes if nothing is closed.',
      'A route through the closed junction first goes 2 east and 2 north (C(4, 2) = 6 ways) and then 3 east and 2 north (C(5, 2) = 10 ways). That is 6 × 10 = 60 routes.',
      'So Ali has 126 − 60 = 66 routes. (Answering 60 counts the forbidden routes instead of the allowed ones.)'
    ]
  },
  {
    id: 'jk-amc8-two-spinners',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-probability', level: 'Warm-up', format: 'choice',
    title: 'Two spinners',
    prompt: 'Spinner P has four equal sections numbered 1, 2, 3 and 4. Spinner Q has three equal sections numbered 1, 2 and 3. Both are spun once and the two numbers are added. What is the probability that the total is a prime number?',
    choices: ['1/3', '5/12', '1/2', '7/12', '2/3'],
    answer: 3,
    hints: ['There are 4 × 3 = 12 equally likely outcomes. List them in a table.', 'Remember that 2 is prime.'],
    solution: [
      'The 12 equally likely pairs give these totals. With P = 1: 2, 3, 4. With P = 2: 3, 4, 5. With P = 3: 4, 5, 6. With P = 4: 5, 6, 7.',
      'The prime totals are 2, 3, 3, 5, 5, 5 and 7, which is 7 of the 12 outcomes.',
      'The probability is 7/12. (Forgetting that 2 is prime gives 1/2.)'
    ]
  },
  {
    id: 'jk-amc8-twice-as-old',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-equations', level: 'Warm-up', format: 'choice',
    title: 'Twice as old',
    prompt: 'In 6 years’ time Priya will be twice as old as she was 9 years ago. How old is Priya now?',
    choices: ['15', '18', '21', '24', '30'],
    answer: 3,
    hints: ['Call Priya’s age now p and write both ages in terms of p.', 'Remember to double the whole of (p − 9).'],
    solution: [
      'If Priya is p now, then in 6 years she will be p + 6, and 9 years ago she was p − 9.',
      'So p + 6 = 2(p − 9) = 2p − 18, which gives p = 24.',
      'Check: in 6 years she will be 30, and 9 years ago she was 15, and 30 is twice 15. (Writing 2p − 9 instead of 2p − 18 leads to 15.)'
    ]
  },
  {
    id: 'jk-amc8-painted-box',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-3d', level: 'Intermediate', format: 'choice',
    title: 'A painted wooden block',
    prompt: 'A solid wooden block measuring 3 × 4 × 5 has all six of its outside faces painted red. It is then cut into 60 unit cubes. How many of the unit cubes have red paint on exactly two of their faces?',
    figure: {view: [-1, 8, -1, 5.2], equal: true, items: [{poly: [[0, 0], [5, 0], [5, 3], [0, 3]], color: 'orange', fill: true}, {poly: [[0, 3], [5, 3], [7, 4.4], [2, 4.4]], color: 'orange', fill: true}, {poly: [[5, 0], [7, 1.4], [7, 4.4], [5, 3]], color: 'orange', fill: true}, {seg: [[1, 0], [1, 3], [3, 4.4]], color: 'muted'}, {seg: [[2, 0], [2, 3], [4, 4.4]], color: 'muted'}, {seg: [[3, 0], [3, 3], [5, 4.4]], color: 'muted'}, {seg: [[4, 0], [4, 3], [6, 4.4]], color: 'muted'}, {seg: [[0, 1], [5, 1], [7, 2.4]], color: 'muted'}, {seg: [[0, 2], [5, 2], [7, 3.4]], color: 'muted'}, {seg: [[0.5, 3.35], [5.5, 3.35], [5.5, 0.35]], color: 'muted'}, {seg: [[1, 3.7], [6, 3.7], [6, 0.7]], color: 'muted'}, {seg: [[1.5, 4.05], [6.5, 4.05], [6.5, 1.05]], color: 'muted'}, {poly: [[0, 0], [5, 0], [7, 1.4], [7, 4.4], [2, 4.4], [0, 3]], color: 'white'}, {seg: [[5, 0], [5, 3], [0, 3]], color: 'white'}, {seg: [[5, 3], [7, 4.4]], color: 'white'}, {label: [2.5, 0], text: '$5$', anchor: 's'}, {label: [0, 1.5], text: '$3$', anchor: 'w'}, {label: [6, 0.7], text: '$4$', anchor: 'se'}]},
    choices: ['8', '12', '22', '24', '36'],
    answer: 3,
    hints: ['Cubes with exactly two painted faces lie along the edges of the block, but not at the corners.', 'An edge of length L has L − 2 such cubes.'],
    solution: [
      'A unit cube has exactly two painted faces when it sits on an edge of the block but is not a corner cube (corner cubes have three painted faces).',
      'The block has 4 edges of each length 3, 4 and 5. An edge of length L contains L − 2 non-corner cubes, so we get 4 × (1 + 2 + 3) = 24 cubes.',
      'So 24 cubes have exactly two painted faces. (Removing only one corner from each edge gives 36.)'
    ]
  },
  {
    id: 'jk-amc8-points-on-segment',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-coordinates', level: 'Intermediate', format: 'choice',
    title: 'Lattice points on a segment',
    prompt: 'How many points with whole-number coordinates lie on the line segment from (−4, 3) to (20, 21), including both endpoints?',
    choices: ['3', '6', '7', '19', '25'],
    answer: 2,
    hints: ['Going from one end to the other, x increases by 24 and y by 18.', 'Find the smallest step along the segment that lands on whole numbers again.'],
    solution: [
      'From (−4, 3) to (20, 21), x goes up by 24 and y goes up by 18. The highest common factor of 24 and 18 is 6.',
      'So we can split the segment into 6 equal steps, each going 4 across and 3 up, and every step lands on a whole-number point. No smaller step works, because 4 and 3 have no common factor.',
      'The points are (−4, 3), (0, 6), (4, 9), …, (20, 21): 6 steps give 7 points.'
    ]
  },
  {
    id: 'jk-amc8-two-ones-binary',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-bases', level: 'Intermediate', format: 'choice',
    title: 'Exactly two ones',
    prompt: 'How many positive integers less than 64 have exactly two 1s when they are written in binary (base 2)? For example, 10 = 1010 in binary is one of them.',
    choices: ['6', '12', '15', '20', '21'],
    answer: 2,
    hints: ['Numbers below 64 = 2<sup>6</sup> need at most six binary digits.', 'Such a number is 2<sup>a</sup> + 2<sup>b</sup>. How many ways can you choose the two positions?'],
    solution: [
      'Every positive integer below 64 can be written with six binary digits (using leading zeros), standing for 32, 16, 8, 4, 2 and 1.',
      'A number with exactly two 1s is fixed by choosing which two of the six places hold the 1s. There are C(6, 2) = 15 ways.',
      'So there are 15 such numbers, from 3 = 11 up to 48 = 110000. (Using seven places by mistake gives C(7, 2) = 21.)'
    ]
  },
  {
    id: 'jk-amc8-mean-median-mode',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-equations', level: 'Intermediate', format: 'choice',
    title: 'Mean, median and mode',
    prompt: 'A list of five positive integers has mean 6, median 7 and a single mode of 8. What is the largest possible range of the list (largest number minus smallest number)?',
    choices: ['5', '6', '7', '8', '9'],
    answer: 2,
    hints: ['The five numbers add to 30. The middle one is 7.', 'For 8 to be the only mode it must appear more than any other number.'],
    solution: [
      'Write the list in order as a, b, 7, d, e. The total is 5 × 6 = 30. For 8 to be the mode it must appear at least twice, and only d and e can be 8, so d = e = 8.',
      'Then a + b = 30 − 7 − 16 = 7. Also a and b must be different, otherwise there would be a second mode. To make the range big we want a as small as possible, so a = 1 and b = 6.',
      'The list 1, 6, 7, 8, 8 has range 8 − 1 = 7. (Taking a = 0 and b = 7 would give 8, but 0 is not positive, and 7 would then be a second mode.)'
    ]
  },
  {
    id: 'jk-amc8-tree-shadow',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-similarity', level: 'Warm-up', format: 'choice',
    title: 'The tree’s shadow',
    prompt: 'At the same moment on a sunny afternoon, a girl 1.6 m tall casts a shadow 2 m long and a tree casts a shadow 15 m long. How tall is the tree, in metres?',
    choices: ['9.6', '12', '14.6', '18.75', '24'],
    answer: 1,
    hints: ['The girl and her shadow make a triangle with the same shape as the tree and its shadow.', 'How many times longer is the tree’s shadow than the girl’s?'],
    solution: [
      'The sun’s rays hit the girl and the tree at the same angle, so the two triangles (height, shadow, ray) are similar.',
      'The tree’s shadow is 15 ÷ 2 = 7.5 times as long as the girl’s, so the tree is 7.5 times as tall: 7.5 × 1.6 = 12 m.',
      'Dividing the other way round (15 × 2 ÷ 1.6) gives 18.75, which would make the tree taller than its shadow even though the girl is shorter than hers.'
    ]
  },
  {
    id: 'jk-amc8-hexagon-diagonals',
    contest: 'amc', track: 'AMC 8', topic: 'geometry', topicId: 'ge-angles', level: 'Intermediate', format: 'choice',
    title: 'Crossing diagonals',
    prompt: 'ABCDEF is a regular hexagon. The diagonals AC and BD cross at P. What is the size of angle APB?',
    figure: {view: [-4.9, 4.9, -4.3, 4.3], equal: true, items: [{poly: [[-4, 0], [-2, 3.464], [2, 3.464], [4, 0], [2, -3.464], [-2, -3.464]], color: 'blue', fill: true}, {seg: [[-4, 0], [2, 3.464]], color: 'white'}, {seg: [[-2, 3.464], [4, 0]], color: 'white'}, {point: [-4, 0], label: '$A$', anchor: 'w'}, {point: [-2, 3.464], label: '$B$', anchor: 'nw'}, {point: [2, 3.464], label: '$C$', anchor: 'ne'}, {point: [4, 0], label: '$D$', anchor: 'e'}, {point: [2, -3.464], label: '$E$', anchor: 'se'}, {point: [-2, -3.464], label: '$F$', anchor: 'sw'}, {point: [0, 2.309], label: '$P$', anchor: 's', color: 'yellow'}]},
    choices: ['30°', '45°', '60°', '90°', '120°'],
    answer: 2,
    hints: ['Each interior angle of a regular hexagon is 120°.', 'Look at triangle PBC. What are the angles at B and C?'],
    solution: [
      'Triangle ABC has AB = BC and angle ABC = 120°, so its other two angles are (180° − 120°) ÷ 2 = 30° each. In particular angle BCA = 30°.',
      'In the same way, triangle BCD gives angle CBD = 30°.',
      'So in triangle PBC the angles at B and C are both 30°, and angle BPC = 120°. Angle APB lies on the straight line APC next to it, so angle APB = 180° − 120° = 60°.'
    ]
  },
  {
    id: 'jk-amc8-multiples-of-five',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-factors', level: 'Challenge', format: 'choice',
    title: 'Zeros at the end',
    prompt: 'How many zeros are at the end of the product 5 × 10 × 15 × 20 × ⋯ × 95 × 100?',
    choices: ['4', '11', '18', '20', '24'],
    answer: 2,
    hints: ['Each zero at the end needs one 2 and one 5.', 'Take a 5 out of each of the 20 factors. What is left?'],
    solution: [
      'Each factor is 5 times a number from 1 to 20, so the product is 5<sup>20</sup> × (1 × 2 × 3 × ⋯ × 20).',
      'Count the 2s: there are none in 5<sup>20</sup>, and in 1 × 2 × ⋯ × 20 there are 10 even numbers, 5 multiples of 4, 2 multiples of 8 and 1 multiple of 16, giving 10 + 5 + 2 + 1 = 18 twos.',
      'Count the 5s: 20 from 5<sup>20</sup> plus 4 more (from 5, 10, 15, 20), so 24 fives. Each zero needs a pair 2 × 5, and the 2s run out first, so there are 18 zeros. (Counting the fives instead gives 24.)'
    ]
  },
  {
    id: 'jk-amc8-different-digits',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-digits', level: 'Challenge', format: 'choice',
    title: 'All digits different',
    prompt: 'What is the smallest positive integer whose digits are all different and add up to 40?',
    choices: ['49999', '1356789', '1456789', '2356789', '9876541'],
    answer: 2,
    hints: ['First find how many digits are needed. What is the largest digit sum with six different digits?', 'All ten digits add up to 45. Which digits could be left out?'],
    solution: [
      'Six different digits add up to at most 9 + 8 + 7 + 6 + 5 + 4 = 39, so we need at least seven digits.',
      'All ten digits 0 to 9 add up to 45, so seven digits with sum 40 leave out three digits with sum 5. The only choices are {0, 1, 4} and {0, 2, 3}. So the digits are either 2, 3, 5, 6, 7, 8, 9 or 1, 4, 5, 6, 7, 8, 9.',
      'For the smallest number, the leading digit should be as small as possible and the digits should increase. The second set allows a leading 1, giving 1456789.'
    ]
  },

  // ------------------------------------------------------------------ UKMT Junior
  {
    id: 'jk-ukmtj-one-removed',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'algebra', topicId: 'al-equations', level: 'Warm-up', format: 'choice',
    title: 'One number removed',
    prompt: 'The mean of seven numbers is 12. When one of the numbers is removed, the mean of the remaining six numbers is 11. Which number was removed?',
    choices: ['1', '11', '12', '18', '23'],
    answer: 3,
    hints: ['Use the means to find the totals.', 'What is the difference between the two totals?'],
    solution: [
      'Seven numbers with mean 12 add up to 7 × 12 = 84.',
      'Six numbers with mean 11 add up to 6 × 11 = 66.',
      'The removed number is 84 − 66 = 18.'
    ]
  },
  {
    id: 'jk-ukmtj-row-of-squares',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'algebra', topicId: 'al-sequences', level: 'Warm-up', format: 'choice',
    title: 'A row of squares',
    prompt: 'Lucy uses matchsticks to make a row of squares, each new square sharing a side with the one before. One square needs 4 matchsticks and two squares need 7. She uses exactly 100 matchsticks. How many squares are in her row?',
    figure: {view: [-0.4, 4.6, -0.5, 1.5], equal: true, items: [{seg: [[0, 0.09], [0, 0.91]], color: 'orange'}, {seg: [[1, 0.09], [1, 0.91]], color: 'orange'}, {seg: [[0.09, 0], [0.91, 0]], color: 'orange'}, {seg: [[0.09, 1], [0.91, 1]], color: 'orange'}, {seg: [[2.2, 0.09], [2.2, 0.91]], color: 'orange'}, {seg: [[3.2, 0.09], [3.2, 0.91]], color: 'orange'}, {seg: [[4.2, 0.09], [4.2, 0.91]], color: 'orange'}, {seg: [[2.29, 0], [3.11, 0]], color: 'orange'}, {seg: [[2.29, 1], [3.11, 1]], color: 'orange'}, {seg: [[3.29, 0], [4.11, 0]], color: 'orange'}, {seg: [[3.29, 1], [4.11, 1]], color: 'orange'}]},
    choices: ['25', '32', '33', '34', '50'],
    answer: 2,
    hints: ['How many extra matchsticks does each new square need?', 'Write the number of matchsticks for n squares.'],
    solution: [
      'The first square uses 4 matchsticks, and every new square uses 3 more, because it shares one side with the square before.',
      'So n squares use 4 + 3(n − 1) = 3n + 1 matchsticks.',
      'Solving 3n + 1 = 100 gives n = 33. (Dividing 100 by 4 ignores the shared sides and gives 25.)'
    ]
  },
  {
    id: 'jk-ukmtj-thousand-days',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-modular', level: 'Warm-up', format: 'choice',
    title: 'A thousand days on',
    prompt: 'Today is Wednesday. What day of the week will it be 1000 days from today?',
    choices: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    answer: 1,
    hints: ['Every 7 days it is Wednesday again.', 'Find the remainder when 1000 is divided by 7.'],
    solution: [
      'The days of the week repeat every 7 days, so only the remainder of 1000 on division by 7 matters.',
      '1000 = 7 × 142 + 6, so 1000 days from now is the same day as 6 days from now.',
      'Six days after Wednesday is Tuesday.'
    ]
  },
  {
    id: 'jk-ukmtj-three-squares',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'geometry', topicId: 'ge-areas', level: 'Warm-up', format: 'choice',
    title: 'Three squares in a row',
    prompt: 'Three squares with sides 2 cm, 3 cm and 4 cm are placed side by side in that order, with their bottom edges on the same straight line and each square touching the next one. What is the perimeter of the whole shape, in centimetres?',
    figure: {view: [-0.8, 9.8, -1.4, 4.6], equal: true, items: [{rect: [[0, 0], 2, 2], color: 'blue', fill: true}, {rect: [[2, 0], 3, 3], color: 'blue', fill: true}, {rect: [[5, 0], 4, 4], color: 'blue', fill: true}, {label: [1, 0], text: '$2$', anchor: 's'}, {label: [3.5, 0], text: '$3$', anchor: 's'}, {label: [7, 0], text: '$4$', anchor: 's'}]},
    choices: ['24', '26', '28', '30', '36'],
    answer: 1,
    hints: ['Add up the perimeters of the three squares, then take away the parts that are hidden.', 'Where two squares touch, the shared length is the side of the smaller square.'],
    solution: [
      'The three squares have perimeters 8, 12 and 16 cm, which add up to 36 cm.',
      'Where the 2 cm square touches the 3 cm square, a 2 cm length is hidden on each of them, so 4 cm is lost. Where the 3 cm and 4 cm squares touch, 3 cm is hidden on each, so 6 cm is lost.',
      'The perimeter is 36 − 4 − 6 = 26 cm. (Check: the bottom is 9 cm, the top steps add 2 + 1 + 3 + 1 + 4 = 11 cm, and the two ends add 2 + 4 = 6 cm.)'
    ]
  },
  {
    id: 'jk-ukmtj-sweets-left-over',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-factors', level: 'Warm-up', format: 'choice',
    title: 'Two sweets left over',
    prompt: 'Mrs Okafor has a bag of sweets. If she shares them equally among 4 children, there are 2 sweets left over. The same happens if she shares them equally among 6 children, or among 9 children. She has more than 2 sweets. What is the smallest number of sweets she could have?',
    choices: ['14', '26', '38', '74', '218'],
    answer: 2,
    hints: ['Take away the 2 left-over sweets. What can you say about the number that remains?', 'It must be a multiple of 4, of 6 and of 9.'],
    solution: [
      'If we take away 2 sweets, the rest can be shared exactly among 4, 6 or 9 children. So the number of sweets minus 2 is a common multiple of 4, 6 and 9.',
      'The lowest common multiple of 4 = 2<sup>2</sup>, 6 = 2 × 3 and 9 = 3<sup>2</sup> is 2<sup>2</sup> × 3<sup>2</sup> = 36. (Multiplying 4 × 6 × 9 = 216 gives a common multiple, but not the smallest.)',
      'So the smallest number of sweets is 36 + 2 = 38.'
    ]
  },
  {
    id: 'jk-ukmtj-two-or-three',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'co-probability', level: 'Warm-up', format: 'choice',
    title: 'A multiple of 2 or 3',
    prompt: 'A whole number from 1 to 30 is chosen at random, each being equally likely. What is the probability that it is a multiple of 2 or a multiple of 3 (or both)?',
    choices: ['1/3', '1/2', '3/5', '2/3', '5/6'],
    answer: 3,
    hints: ['Count the multiples of 2 and the multiples of 3.', 'Which numbers have you counted twice?'],
    solution: [
      'From 1 to 30 there are 15 multiples of 2 and 10 multiples of 3.',
      'The multiples of 6 (6, 12, 18, 24, 30) are in both lists, so they have been counted twice. The number of numbers that are a multiple of 2 or 3 is 15 + 10 − 5 = 20.',
      'The probability is 20/30 = 2/3. (Forgetting the overlap gives 25/30 = 5/6.)'
    ]
  },
  {
    id: 'jk-ukmtj-pentagon-and-square',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'geometry', topicId: 'ge-angles', level: 'Intermediate', format: 'choice',
    title: 'A square on a pentagon',
    prompt: 'ABCDE is a regular pentagon. A square ABPQ is drawn on the side AB, outside the pentagon, so that Q is next to A. What is the size of angle AEQ?',
    figure: {view: [-2.2, 6.2, -5, 7.1], equal: true, items: [{poly: [[0, 0], [4, 0], [5.236, 3.804], [2, 6.155], [-1.236, 3.804]], color: 'blue', fill: true}, {poly: [[0, 0], [4, 0], [4, -4], [0, -4]], color: 'green', fill: true}, {seg: [[-1.236, 3.804], [0, -4]], color: 'white'}, {point: [0, 0], label: '$A$', anchor: 'ne'}, {point: [4, 0], label: '$B$', anchor: 'e'}, {point: [5.236, 3.804], label: '$C$', anchor: 'e'}, {point: [2, 6.155], label: '$D$', anchor: 'n'}, {point: [-1.236, 3.804], label: '$E$', anchor: 'w'}, {point: [4, -4], label: '$P$', anchor: 'se'}, {point: [0, -4], label: '$Q$', anchor: 'sw'}]},
    choices: ['9°', '18°', '27°', '36°', '72°'],
    answer: 0,
    hints: ['Each interior angle of a regular pentagon is 108°.', 'Angles round the point A add up to 360°. Then look at triangle AEQ: which two of its sides are equal?'],
    solution: [
      'The interior angles of a pentagon add up to 540°, so each angle of a regular pentagon is 108°. The square’s angle at A is 90°.',
      'The angles round A add up to 360°, so angle EAQ = 360° − 108° − 90° = 162°.',
      'AE and AQ are both equal to AB, so triangle AEQ is isosceles. Its two equal angles are (180° − 162°) ÷ 2 = 9°. So angle AEQ = 9°.'
    ]
  },
  {
    id: 'jk-ukmtj-reversed-pair',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-digits', level: 'Intermediate', format: 'choice',
    title: 'Add the reverse',
    prompt: 'When the two-digit number 48 is added to its reverse 84, the total is 132. How many two-digit numbers give a total of 132 when added to their reverse?',
    choices: ['4', '6', '7', '8', '12'],
    answer: 2,
    hints: ['Write the number as 10a + b. What is its reverse?', 'The sum simplifies to a multiple of 11.'],
    solution: [
      'If the number has tens digit a and units digit b, it is 10a + b and its reverse is 10b + a. Their sum is 11a + 11b = 11(a + b).',
      'So 11(a + b) = 132, which means a + b = 12.',
      'The digits can be 3 and 9, 4 and 8, 5 and 7, 6 and 6, 7 and 5, 8 and 4, or 9 and 3: the numbers 39, 48, 57, 66, 75, 84 and 93. That is 7 numbers. (Counting only the pairs of digits gives 4.)'
    ]
  },
  {
    id: 'jk-ukmtj-rising-digits',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'co-combinations', level: 'Intermediate', format: 'choice',
    title: 'Rising digits',
    prompt: 'In the number 258 each digit is larger than the digit before it. How many three-digit numbers have this property?',
    choices: ['36', '84', '120', '165', '504'],
    answer: 1,
    hints: ['Can 0 be one of the digits?', 'Once you choose three different digits, how many ways are there to put them in increasing order?'],
    solution: [
      'The digits must all be different, and 0 cannot appear: it would have to come first, and a three-digit number cannot start with 0. So the digits come from 1 to 9.',
      'Any choice of three different digits from 1 to 9 can be arranged in increasing order in exactly one way. So we only need to count the choices.',
      'There are C(9, 3) = 9 × 8 × 7 ÷ 6 = 84 ways to choose them, so there are 84 such numbers. (Counting every order, 9 × 8 × 7 = 504, forgets that only one order is increasing.)'
    ]
  },
  {
    id: 'jk-ukmtj-reading-week',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'algebra', topicId: 'al-equations', level: 'Intermediate', format: 'choice',
    title: 'Three days of reading',
    prompt: 'On Monday Kiri read one third of the pages of her book. On Tuesday she read one quarter of the pages that were left. On Wednesday she read the last 60 pages. How many pages does the book have?',
    choices: ['80', '96', '120', '144', '180'],
    answer: 2,
    hints: ['After Monday, what fraction of the book is left?', 'Tuesday’s quarter is a quarter of what was left, not of the whole book.'],
    solution: [
      'After Monday, 2/3 of the book is left.',
      'On Tuesday she reads a quarter of that, which is 1/4 × 2/3 = 1/6 of the book. That leaves 2/3 − 1/6 = 1/2 of the book.',
      'So half the book is 60 pages and the book has 120 pages. (Taking a quarter of the whole book leaves 5/12 and gives 144.)'
    ]
  },
  {
    id: 'jk-ukmtj-magic-square',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'pr-strategies', level: 'Intermediate', format: 'choice',
    title: 'A magic square',
    prompt: 'In a 3 × 3 magic square the three numbers in every row, every column and both diagonals have the same total. In one such square the top-left number is 9, the top-middle number is 14 and the bottom-right number is 11. What is the bottom-left number?',
    figure: {view: [-0.3, 3.3, -0.3, 3.3], equal: true, items: [{rect: [[0, 0], 3, 3], color: 'white'}, {seg: [[1, 0], [1, 3]], color: 'white'}, {seg: [[2, 0], [2, 3]], color: 'white'}, {seg: [[0, 1], [3, 1]], color: 'white'}, {seg: [[0, 2], [3, 2]], color: 'white'}, {label: [0.5, 2.5], text: '$9$'}, {label: [1.5, 2.5], text: '$14$'}, {label: [2.5, 0.5], text: '$11$'}]},
    choices: ['6', '7', '10', '12', '13'],
    answer: 4,
    hints: ['Call the centre number c. In a 3 × 3 magic square the total of each line is 3c.', 'Use the diagonal from top-left to bottom-right.'],
    solution: [
      'The middle row, middle column and both diagonals all pass through the centre c. Adding these four lines counts c four times and every other cell once, so 4 × (line total) = 3 × (line total) + 3c. Hence each line total is 3c.',
      'The diagonal gives 9 + c + 11 = 3c, so c = 10 and each line adds to 30.',
      'The top row gives the top-right number 30 − 9 − 14 = 7. The other diagonal then gives the bottom-left number 30 − 7 − 10 = 13.'
    ]
  },
  {
    id: 'jk-ukmtj-last-biscuit',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'pr-logic', level: 'Intermediate', format: 'choice',
    title: 'The last biscuit',
    prompt: 'One of Amy, Ben, Cara and Dev ate the last biscuit. Amy says: “It was Ben or Cara.” Ben says: “It wasn’t me.” Cara says: “It was Dev.” Dev says: “Cara is lying.” Exactly one of the four is lying. Who ate the biscuit?',
    choices: ['Amy', 'Ben', 'Cara', 'Dev', 'It cannot be decided'],
    answer: 2,
    hints: ['Cara and Dev cannot both be telling the truth, and they cannot both be lying.', 'So the one liar is Cara or Dev. Then Amy and Ben both tell the truth.'],
    solution: [
      'Dev says Cara is lying. If Cara tells the truth, Dev lies; if Cara lies, Dev tells the truth. So exactly one of Cara and Dev lies, and since there is only one liar, Amy and Ben are both telling the truth.',
      'Amy is truthful, so it was Ben or Cara. Ben is truthful, so it was not Ben. Therefore Cara ate the biscuit.',
      'Check: then Cara’s statement “It was Dev” is false, Dev’s statement is true, and Cara is the only liar.'
    ]
  },
  {
    id: 'jk-ukmtj-thirteen-times',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-digits', level: 'Challenge', format: 'choice',
    title: 'Thirteen times its digit sum',
    prompt: 'The number 117 is 13 times the sum of its digits, since 1 + 1 + 7 = 9 and 13 × 9 = 117. How many three-digit numbers (including 117) are 13 times the sum of their digits?',
    choices: ['1', '2', '3', '4', '5'],
    answer: 2,
    hints: ['Write the number as 100a + 10b + c and set it equal to 13(a + b + c).', 'Simplify to get 29a = b + 4c. How big can the right-hand side be?'],
    solution: [
      'If the digits are a, b, c, then 100a + 10b + c = 13a + 13b + 13c, which simplifies to 87a = 3b + 12c and then 29a = b + 4c.',
      'The right-hand side is at most 9 + 36 = 45, so a = 1 and b + 4c = 29.',
      'Since b is at most 9, 4c is at least 20, so c is 5, 6 or 7, giving b = 9, 5 or 1. The numbers are 195, 156 and 117: there are 3 of them.'
    ]
  },
  {
    id: 'jk-ukmtj-perimeter-fifteen',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'co-counting', level: 'Challenge', format: 'choice',
    title: 'Triangles with perimeter 15',
    prompt: 'How many different triangles have sides whose lengths are whole numbers of centimetres and a perimeter of 15 cm? (Triangles with the same three side lengths count as the same.)',
    choices: ['5', '6', '7', '8', '19'],
    answer: 2,
    hints: ['The longest side must be shorter than the other two put together. What does that tell you about the longest side?', 'List the triangles by their longest side.'],
    solution: [
      'Call the sides a ≤ b ≤ c. For a triangle we need a + b &gt; c, and since a + b = 15 − c this means 15 − c &gt; c, so c ≤ 7. Also c is the longest side, so c ≥ 5.',
      'c = 7: a + b = 8 with b ≤ 7, giving (1, 7), (2, 6), (3, 5), (4, 4). That is 4 triangles. c = 6: a + b = 9 with b ≤ 6, giving (3, 6), (4, 5). That is 2 triangles. c = 5: only (5, 5).',
      'Altogether there are 4 + 2 + 1 = 7 triangles. (Ignoring the triangle rule and just splitting 15 into three whole numbers gives 19.)'
    ]
  },

  // ------------------------------------------------------------------ UKMT Intermediate
  {
    id: 'jk-ukmti-one-four-four',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'number', topicId: 'nt-bases', level: 'Warm-up', format: 'choice',
    title: 'Writing 196 as 144',
    prompt: 'In a certain base b, the number one hundred and ninety-six is written as 144. What is b?',
    choices: ['10', '11', '12', '13', '14'],
    answer: 2,
    hints: ['In base b, the number 144 means 1 × b<sup>2</sup> + 4 × b + 4.', 'Does b<sup>2</sup> + 4b + 4 factorise?'],
    solution: [
      'In base b the digits 144 stand for b<sup>2</sup> + 4b + 4, which is (b + 2)<sup>2</sup>.',
      'Since 196 = 14<sup>2</sup>, we need b + 2 = 14, so b = 12.',
      'Check: 144 in base 12 is 144 + 48 + 4 = 196. (Forgetting the + 2 gives 14.)'
    ]
  },
  {
    id: 'jk-ukmti-stronger-juice',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'algebra', topicId: 'al-ratios', level: 'Warm-up', format: 'choice',
    title: 'Stronger juice',
    prompt: 'A 40-litre drink is 25% fruit juice and the rest water. How many litres of pure fruit juice must be added to make a drink that is 40% fruit juice?',
    choices: ['6', '8', '10', '15', '16'],
    answer: 2,
    hints: ['The amount of water does not change.', 'In the new drink, the water is 60% of the total.'],
    solution: [
      'The drink has 10 litres of juice and 30 litres of water. Adding juice does not change the water.',
      'In the new drink the water is 60% of the total, so the total is 30 ÷ 0.6 = 50 litres.',
      'So 50 − 40 = 10 litres of juice must be added. Check: 20 litres of juice out of 50 is 40%. (Adding 40% − 25% = 15% of 40 litres gives only 6 litres.)'
    ]
  },
  {
    id: 'jk-ukmti-sevens-to-1000',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'combinatorics', topicId: 'co-counting', level: 'Warm-up', format: 'choice',
    title: 'Numbers with a 7',
    prompt: 'How many of the whole numbers from 1 to 1000 contain at least one digit 7?',
    choices: ['270', '271', '272', '300', '729'],
    answer: 1,
    hints: ['It is easier to count the numbers with no 7 at all.', 'Think of the numbers 000 to 999 as three-digit strings.'],
    solution: [
      'Write the numbers 0 to 999 as three-digit strings from 000 to 999. A string with no 7 has 9 choices for each digit, so there are 9 × 9 × 9 = 729 of them, including 000.',
      'So among 1 to 999 there are 729 − 1 = 728 numbers without a 7. The number 1000 has no 7 either, so 729 numbers from 1 to 1000 have no 7.',
      'That leaves 1000 − 729 = 271 numbers containing at least one 7. (Adding 100 sevens for each place gives 300, which counts numbers like 777 more than once.)'
    ]
  },
  {
    id: 'jk-ukmti-triangle-on-grid',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-coordinates', level: 'Warm-up', format: 'choice',
    title: 'A triangle on the grid',
    prompt: 'What is the area of the triangle with vertices (0, 0), (8, 2) and (3, 6)?',
    figure: {view: [-1.2, 9.2, -0.9, 6.9], equal: true, grid: true, ticks: 1, items: [{poly: [[0, 0], [8, 2], [3, 6]], color: 'blue', fill: true}, {point: [0, 0], label: '$(0, 0)$', anchor: 's'}, {point: [8, 2], label: '$(8, 2)$', anchor: 's'}, {point: [3, 6], label: '$(3, 6)$', anchor: 'n'}]},
    choices: ['18', '21', '24', '42', '48'],
    answer: 1,
    hints: ['Draw the smallest rectangle with sides along the grid lines that contains the triangle.', 'Take away the three right-angled triangles around the outside.'],
    solution: [
      'The triangle fits inside the rectangle from (0, 0) to (8, 6), which has area 48.',
      'Outside the triangle are three right-angled triangles: with legs 8 and 2 (area 8), with legs 5 and 4 (area 10) and with legs 3 and 6 (area 9).',
      'The triangle’s area is 48 − 8 − 10 − 9 = 21. (Forgetting to halve gives 42.)'
    ]
  },
  {
    id: 'jk-ukmti-sliding-ladder',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-similarity', level: 'Intermediate', format: 'choice',
    title: 'A sliding ladder',
    prompt: 'A ladder 6.5 m long leans against a vertical wall, with its foot on level ground 2.5 m from the wall. The foot slips a further 1.4 m away from the wall. How far, in metres, does the top of the ladder slide down the wall?',
    figure: {view: [-0.9, 4.9, -0.9, 6.8], equal: true, items: [{seg: [[0, 0], [4.6, 0]], color: 'muted'}, {seg: [[0, 0], [0, 6.6]], color: 'white'}, {seg: [[2.5, 0], [0, 6]], color: 'blue', label: '$6.5$'}, {seg: [[3.9, 0], [0, 5.2]], color: 'orange', dashed: true}, {seg: [[0, -0.35], [2.5, -0.35]], color: 'muted', label: '$2.5$', anchor: 's'}, {seg: [[2.5, -0.35], [3.9, -0.35]], color: 'orange', label: '$1.4$', anchor: 's'}]},
    choices: ['0.6', '0.8', '1', '1.4', '1.6'],
    answer: 1,
    hints: ['The ladder, wall and ground make a right-angled triangle. Use Pythagoras’ theorem twice.', 'After slipping, the foot is 3.9 m from the wall.'],
    solution: [
      'At first, the top is √(6.5<sup>2</sup> − 2.5<sup>2</sup>) = √(42.25 − 6.25) = √36 = 6 m up the wall.',
      'After slipping, the foot is 2.5 + 1.4 = 3.9 m from the wall, and the top is √(42.25 − 15.21) = √27.04 = 5.2 m up.',
      'The top slides down 6 − 5.2 = 0.8 m. (It does not move the same 1.4 m as the foot.)'
    ]
  },
  {
    id: 'jk-ukmti-tilted-square',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-areas', level: 'Intermediate', format: 'choice',
    title: 'A tilted square',
    prompt: 'ABCD is a square with side 10. Points P, Q, R and S lie on sides AB, BC, CD and DA respectively, with AP = BQ = CR = DS = 3. What is the area of PQRS?',
    figure: {view: [-1.6, 11.6, -1.4, 11.4], equal: true, items: [{poly: [[0, 10], [10, 10], [10, 0], [0, 0]], color: 'white'}, {poly: [[3, 10], [10, 7], [7, 0], [0, 3]], color: 'blue', fill: true}, {point: [0, 10], label: '$A$', anchor: 'nw'}, {point: [10, 10], label: '$B$', anchor: 'ne'}, {point: [10, 0], label: '$C$', anchor: 'se'}, {point: [0, 0], label: '$D$', anchor: 'sw'}, {point: [3, 10], label: '$P$', anchor: 'n'}, {point: [10, 7], label: '$Q$', anchor: 'e'}, {point: [7, 0], label: '$R$', anchor: 's'}, {point: [0, 3], label: '$S$', anchor: 'w'}, {label: [1.5, 10], text: '$3$', anchor: 'n'}, {label: [10, 8.5], text: '$3$', anchor: 'e'}, {label: [8.5, 0], text: '$3$', anchor: 's'}, {label: [0, 1.5], text: '$3$', anchor: 'w'}]},
    choices: ['16', '42', '49', '58', '79'],
    answer: 3,
    hints: ['Around PQRS are four corner triangles. Are they all the same?', 'Each corner triangle has legs 3 and 7.'],
    solution: [
      'Each corner triangle, such as triangle PBQ, is right-angled with legs 7 and 3, so it has area ½ × 7 × 3 = 10.5. All four are identical.',
      'The area of PQRS is 100 − 4 × 10.5 = 100 − 42 = 58.',
      'As a check, PQRS is a square with side √(3<sup>2</sup> + 7<sup>2</sup>) = √58, so its area is 58. (Forgetting the ½ gives 16.)'
    ]
  },
  {
    id: 'jk-ukmti-mean-of-all-before',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'algebra', topicId: 'al-sequences', level: 'Intermediate', format: 'choice',
    title: 'The mean of all before',
    prompt: 'In a sequence, each term from the third onwards is the mean of all the terms before it. The first term is 6 and the sixth term is 15. What is the second term?',
    choices: ['15', '18', '21', '24', '30'],
    answer: 3,
    hints: ['Call the second term x. Work out the third and fourth terms.', 'What happens when you add a number equal to the mean to a list?'],
    solution: [
      'Let the second term be x. The third term is the mean of 6 and x, which is (6 + x)/2.',
      'The fourth term is the mean of 6, x and (6 + x)/2. Their total is 3(6 + x)/2, so the mean is again (6 + x)/2. Adding a number equal to the mean never changes the mean, so every term from the third onwards equals (6 + x)/2.',
      'So (6 + x)/2 = 15, which gives x = 24.'
    ]
  },
  {
    id: 'jk-ukmti-rising-dice',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'combinatorics', topicId: 'co-probability', level: 'Intermediate', format: 'choice',
    title: 'Three rolls going up',
    prompt: 'A fair six-sided die is rolled three times. What is the probability that each number rolled is larger than the one before?',
    choices: ['1/36', '5/54', '1/6', '5/27', '7/27'],
    answer: 1,
    hints: ['There are 6 × 6 × 6 = 216 equally likely outcomes.', 'Each set of three different numbers can be rolled in increasing order in only one way.'],
    solution: [
      'There are 6<sup>3</sup> = 216 equally likely outcomes.',
      'A strictly increasing outcome uses three different numbers, and each choice of three different numbers from 1 to 6 gives exactly one increasing order. There are C(6, 3) = 20 such choices.',
      'The probability is 20/216 = 5/54. (Answering 1/6 assumes the three numbers are always different. Allowing equal neighbours gives 56/216 = 7/27.)'
    ]
  },
  {
    id: 'jk-ukmti-odd-product',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'number', topicId: 'nt-modular', level: 'Challenge', format: 'choice',
    title: 'The product of the odd numbers',
    prompt: 'N = 1 × 3 × 5 × 7 × ⋯ × 97 × 99 is the product of all the odd numbers from 1 to 99. What are the last two digits of N?',
    choices: ['00', '25', '50', '75', '95'],
    answer: 3,
    hints: ['N is odd and a multiple of 25. Which two-digit endings are possible?', 'Decide between them by finding the remainder when N is divided by 4.'],
    solution: [
      'N is odd, and it is a multiple of 25 because 5 and 15 are factors. So N ends in 25 or 75 (an odd multiple of 25 must end in one of these).',
      'Every odd number leaves remainder 1 or 3 when divided by 4, and 3 behaves like −1. The odd numbers from 1 to 99 that leave remainder 3 are 3, 7, 11, …, 99, which is 25 numbers. So N leaves the same remainder as (−1)<sup>25</sup> = −1, that is, remainder 3.',
      'The last two digits of N leave the same remainder on division by 4 as N does. 25 leaves remainder 1 and 75 leaves remainder 3, so N ends in 75.'
    ]
  },
  {
    id: 'jk-ukmti-ring-chord',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'geometry', topicId: 'ge-areas', level: 'Challenge', format: 'choice',
    title: 'A chord across the ring',
    prompt: 'Two circles have the same centre. A chord of the larger circle just touches the smaller circle and has length 16. What is the area of the ring between the two circles?',
    figure: {view: [-11, 11, -11, 11], equal: true, items: [{circle: [[0, 0], 10], color: 'white'}, {circle: [[0, 0], 6], color: 'blue'}, {seg: [[-8, -6], [8, -6]], color: 'orange', label: '$16$', anchor: 's'}, {point: [0, 0], color: 'muted'}]},
    choices: ['16π', '32π', '64π', '128π', '256π'],
    answer: 2,
    hints: ['Call the radii R and r. The ring’s area is π(R<sup>2</sup> − r<sup>2</sup>).', 'Join the centre to the touching point and to one end of the chord.'],
    solution: [
      'Let O be the centre, T the point where the chord touches the small circle, and A one end of the chord. The radius OT is at right angles to the chord, and T is the midpoint of the chord, so AT = 8.',
      'Triangle OTA is right-angled at T, with OT = r and OA = R. By Pythagoras, R<sup>2</sup> − r<sup>2</sup> = 8<sup>2</sup> = 64.',
      'The ring has area πR<sup>2</sup> − πr<sup>2</sup> = 64π. Surprisingly, we never need the two radii themselves.'
    ]
  },

  // ------------------------------------------------------------------ Math Kangaroo
  {
    id: 'jk-kang-folded-strip',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'pr-strategies', level: 'Warm-up', format: 'choice',
    title: 'Fold three times, cut once',
    prompt: 'A long, thin strip of paper is folded in half, end to end. It is folded in half the same way a second time and then a third time. Finally one straight cut is made across the folded strip, at right angles to its length and not along a fold. How many pieces of paper are there?',
    choices: ['6', '8', '9', '10', '16'],
    answer: 2,
    hints: ['How many layers of paper does the cut go through?', 'Each layer is cut at one point. How many pieces does a strip cut at k points make?'],
    solution: [
      'Each fold doubles the number of layers, so after three folds there are 2 × 2 × 2 = 8 layers.',
      'The cut goes through all 8 layers, so when the strip is unfolded it has been cut at 8 different points along its length.',
      'A strip cut at 8 points falls into 8 + 1 = 9 pieces. (It is not 2 × 8 = 16: the cut misses the folds, so neighbouring layers stay joined at the folds.)'
    ]
  },
  {
    id: 'jk-kang-fruit-balance',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'algebra', topicId: 'al-equations', level: 'Warm-up', format: 'choice',
    title: 'Fruit on the scales',
    prompt: 'All apples weigh the same, all pears weigh the same and all bananas weigh the same. 3 apples balance 2 pears and 1 banana. 1 pear balances 1 apple and 1 banana. How many bananas balance 1 apple?',
    choices: ['1', '2', '3', '4', '5'],
    answer: 2,
    hints: ['Replace each pear in the first balance with an apple and a banana.', 'Then take the same fruit off both pans.'],
    solution: [
      'Each pear can be swapped for an apple and a banana. Then 3 apples balance 2 apples, 2 bananas and 1 banana, that is, 2 apples and 3 bananas.',
      'Taking 2 apples off each side leaves 1 apple balancing 3 bananas.',
      'So 3 bananas balance one apple.'
    ]
  },
  {
    id: 'jk-kang-dice-tower',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-3d', level: 'Warm-up', format: 'choice',
    title: 'A tower of dice',
    prompt: 'On a standard die the numbers on opposite faces add up to 7. Three standard dice are stacked in a tower on a table. The top face of the tower shows 5. What is the total of the numbers on the five faces that cannot be seen: the face on the table and the four faces where the dice touch each other?',
    figure: {view: [-1.6, 4.6, -0.7, 7.3], equal: true, items: [{seg: [[-1, 0], [4.2, 0]], color: 'muted'}, {poly: [[0, 0], [2, 0], [2, 2], [0, 2]], color: 'white'}, {poly: [[2, 0], [2.9, 0.62], [2.9, 2.62], [2, 2]], color: 'white'}, {poly: [[0, 2], [2, 2], [2, 4], [0, 4]], color: 'white'}, {poly: [[2, 2], [2.9, 2.62], [2.9, 4.62], [2, 4]], color: 'white'}, {poly: [[0, 4], [2, 4], [2, 6], [0, 6]], color: 'white'}, {poly: [[2, 4], [2.9, 4.62], [2.9, 6.62], [2, 6]], color: 'white'}, {poly: [[0, 6], [2, 6], [2.9, 6.62], [0.9, 6.62]], color: 'yellow', fill: true}, {label: [1.45, 6.31], text: '$5$', anchor: 'c', color: 'yellow'}]},
    choices: ['14', '16', '17', '19', '21'],
    answer: 1,
    hints: ['For the bottom die and the middle die, both the top and bottom faces are hidden.', 'Which number is on the hidden bottom face of the top die?'],
    solution: [
      'The bottom die has its top and bottom faces hidden. These are opposite faces, so they add to 7. The same is true for the middle die.',
      'The top die has only its bottom face hidden. It is opposite the 5 on top, so it shows 7 − 5 = 2.',
      'The hidden total is 7 + 7 + 2 = 16.'
    ]
  },
  {
    id: 'jk-kang-cube-net',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-3d', level: 'Warm-up', format: 'choice',
    title: 'Folding a net',
    prompt: 'Six squares numbered 1 to 6 form the net of a cube. Squares 1, 2, 3 and 4 are joined in a horizontal row, in that order from left to right. Square 5 is joined to the top edge of square 2, and square 6 is joined to the bottom edge of square 4. The net is folded into a cube. Which number is on the face opposite 5?',
    figure: {view: [-0.4, 4.4, -1.4, 2.4], equal: true, items: [{rect: [[0, 0], 1, 1], color: 'blue', fill: true, label: '$1$'}, {rect: [[1, 0], 1, 1], color: 'blue', fill: true, label: '$2$'}, {rect: [[2, 0], 1, 1], color: 'blue', fill: true, label: '$3$'}, {rect: [[3, 0], 1, 1], color: 'blue', fill: true, label: '$4$'}, {rect: [[1, 1], 1, 1], color: 'blue', fill: true, label: '$5$'}, {rect: [[3, -1], 1, 1], color: 'blue', fill: true, label: '$6$'}]},
    choices: ['1', '2', '3', '4', '6'],
    answer: 4,
    hints: ['Fold the row of four squares first. What shape does it make?', 'Squares 5 and 6 close up the two open ends.'],
    solution: [
      'The row 1, 2, 3, 4 folds round into a loop that makes four sides of the cube: 1 is opposite 3 and 2 is opposite 4.',
      'That loop is open at the top and at the bottom. Square 5 is attached along the top edge of the row, so it folds over to close one end, and square 6 is attached along the bottom edge, so it closes the other end.',
      'The two ends of the loop are opposite each other, so 6 is opposite 5. It does not matter that 5 and 6 are attached to different squares of the row.'
    ]
  },
  {
    id: 'jk-kang-ant-on-cube',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'co-counting', level: 'Warm-up', format: 'choice',
    title: 'An ant crosses a cube',
    prompt: 'An ant is at one corner of a wire cube. It wants to reach the corner farthest away from it by crawling along exactly three edges of the cube. How many different routes can it take?',
    figure: {view: [-1.6, 5.9, -0.8, 4.8], equal: true, items: [{poly: [[0, 0], [3, 0], [3, 3], [0, 3]], color: 'white'}, {seg: [[4.3, 0.95], [4.3, 3.95], [1.3, 3.95]], color: 'white'}, {seg: [[1.3, 3.95], [1.3, 0.95], [4.3, 0.95]], color: 'muted', dashed: true}, {seg: [[3, 0], [4.3, 0.95]], color: 'white'}, {seg: [[3, 3], [4.3, 3.95]], color: 'white'}, {seg: [[0, 3], [1.3, 3.95]], color: 'white'}, {seg: [[0, 0], [1.3, 0.95]], color: 'muted', dashed: true}, {point: [0, 0], label: 'Start', anchor: 'sw', color: 'orange'}, {point: [4.3, 3.95], label: 'Finish', anchor: 'ne', color: 'green'}]},
    choices: ['3', '6', '8', '9', '12'],
    answer: 1,
    hints: ['Think of the three directions as left–right, front–back and up–down.', 'To get to the far corner in three edges, each direction must be used once.'],
    solution: [
      'The far corner differs from the start in all three directions: left–right, front–back and up–down. Each edge moves the ant in just one direction, so in three edges it must use each direction exactly once.',
      'A route is just an order for the three directions. The first edge can be any of 3 directions, the second either of the 2 remaining, and the third is forced.',
      'So there are 3 × 2 × 1 = 6 routes.'
    ]
  },
  {
    id: 'jk-kang-fast-clock',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'algebra', topicId: 'al-ratios', level: 'Intermediate', format: 'choice',
    title: 'A clock that runs fast',
    prompt: 'An ordinary clock with hands gains 4 minutes every hour. It is set to the correct time at 6 am on a Monday. When does it next show the correct time?',
    choices: ['Thursday 6 pm', 'Sunday 6 pm', 'the next Monday, 6 am', 'the next Monday, 6 pm', 'the next Tuesday, 6 am'],
    answer: 3,
    hints: ['A clock with hands looks right again once it is a whole 12 hours ahead.', 'How many hours does it take to gain 12 hours?'],
    solution: [
      'The clock face only shows 12 hours, so the clock will look correct again when it is exactly 12 hours = 720 minutes fast.',
      'Gaining 4 minutes per hour, that takes 720 ÷ 4 = 180 hours, which is 7 days and 12 hours.',
      'So the clock is next correct 7½ days after Monday 6 am, which is Monday 6 pm the following week. (Waiting to gain a full 24 hours gives 15 days, Tuesday 6 am.)'
    ]
  },
  {
    id: 'jk-kang-palindrome-times',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'co-counting', level: 'Intermediate', format: 'choice',
    title: 'Palindromic times',
    prompt: 'A 24-hour digital clock shows times from 00:00 to 23:59. At 13:31 the four digits read the same forwards and backwards. How many times in a whole day do the four digits read the same forwards and backwards?',
    choices: ['12', '15', '16', '20', '24'],
    answer: 2,
    hints: ['Once the hour is chosen, the minutes are fixed: they are the hour digits reversed.', 'For which hours is the reversed hour a real number of minutes?'],
    solution: [
      'If the hour is written <i>ab</i>, the minutes must be <i>ba</i>. So each hour gives at most one such time, and it works exactly when <i>ba</i> is less than 60, that is, when b is 0 to 5.',
      'Hours 00 to 05 work (6 hours), 10 to 15 work (6 hours), and 20 to 23 all work (4 hours). Hours such as 07 or 18 do not, since 70 and 81 are not possible minutes.',
      'That gives 6 + 6 + 4 = 16 times, from 00:00 up to 23:32.'
    ]
  },
  {
    id: 'jk-kang-five-saturdays',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'number', topicId: 'nt-modular', level: 'Intermediate', format: 'choice',
    title: 'Five Saturdays and five Mondays',
    prompt: 'A certain month has five Saturdays and five Mondays. On what day of the week is the 20th of that month?',
    choices: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    answer: 3,
    hints: ['The first 28 days contain every weekday exactly four times.', 'The days after the 28th must include a Saturday and a Monday.'],
    solution: [
      'Days 1 to 28 make four complete weeks, so each weekday appears exactly four times in them. The fifth Saturday and the fifth Monday must both fall on days 29, 30 or 31.',
      'Three days in a row that include a Saturday and a Monday must be Saturday, Sunday, Monday. So the 29th is a Saturday and the month has 31 days.',
      'Then the 1st is also a Saturday (28 days earlier), and so are the 8th and 15th. The 20th is five days after the 15th, so it is a Thursday.'
    ]
  },
  {
    id: 'jk-kang-rolling-die',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-3d', level: 'Intermediate', format: 'choice',
    title: 'A die rolls across the board',
    prompt: 'A standard die, whose opposite faces add up to 7, sits on a square board with 1 on top, 2 facing north and 3 facing east. It is tipped over one of its bottom edges onto the next square five times, in the directions north, north, east, east, south. Which number is on top at the end?',
    choices: ['1', '2', '4', '5', '6'],
    answer: 3,
    hints: ['When the die tips north, the face that was facing south comes to the top.', 'Keep track of the top, north and east faces after each move.'],
    solution: [
      'Tipping north, the south face comes to the top and the old top faces north. Tipping east, the west face comes up and the old top faces east. Tipping south, the north face comes up. Opposite faces add to 7, so the hidden faces are easy to work out.',
      'Start: top 1, north 2, east 3. North: top 5 (the old south), north 1. North again: top 6 (opposite the 1 that was facing north), north 5. East: top 4 (opposite the 3 facing east), east 6. East again: top 1 (opposite 6), east 4.',
      'South: the north face comes to the top, and that is still 5. So 5 is on top at the end.'
    ]
  },
  {
    id: 'jk-kang-ten-coins',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'pr-logic', level: 'Intermediate', format: 'choice',
    title: 'One light coin in ten',
    prompt: 'Ten coins look identical, but one of them is a fake and is lighter than the others, which all weigh the same. Using a balance with two pans but no weights, what is the smallest number of weighings that is certain to find the fake?',
    choices: ['2', '3', '4', '5', '9'],
    answer: 1,
    hints: ['Each weighing has three possible results: left heavier, right heavier, or balanced.', 'How many coins can two weighings sort out at most?'],
    solution: [
      'Each weighing has three outcomes, so two weighings have only 3 × 3 = 9 possible result patterns. With 10 coins, two different fakes would have to give the same pattern, so two weighings can never be enough.',
      'Three weighings do work. Weigh 3 coins against 3. If one pan rises, the fake is among those 3: weigh 1 against 1, and if they balance it is the third coin. If the first weighing balances, the fake is among the other 4: weigh 1 against 1, then if needed the remaining 2 against each other.',
      'So the answer is 3.'
    ]
  },
  {
    id: 'jk-kang-three-views',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-3d', level: 'Challenge', format: 'choice',
    title: 'Three full views',
    prompt: 'A 3 × 3 × 3 cube is made of 27 small cubes. Some small cubes are removed and the others stay exactly where they were, even if they no longer touch each other face to face. Looking straight at the front, straight down from the top, or straight at the right-hand side, you still see a complete 3 × 3 square with no gaps. What is the largest number of small cubes that can be removed?',
    figure: {view: [-0.5, 5.1, -0.5, 5.1], equal: true, items: [{poly: [[0, 0], [3, 0], [3, 3], [0, 3]], color: 'blue', fill: true}, {poly: [[0, 3], [3, 3], [4.65, 4.26], [1.65, 4.26]], color: 'blue', fill: true}, {poly: [[3, 0], [4.65, 1.26], [4.65, 4.26], [3, 3]], color: 'blue', fill: true}, {seg: [[1, 0], [1, 3], [2.65, 4.26]], color: 'muted'}, {seg: [[2, 0], [2, 3], [3.65, 4.26]], color: 'muted'}, {seg: [[0, 1], [3, 1], [4.65, 2.26]], color: 'muted'}, {seg: [[0, 2], [3, 2], [4.65, 3.26]], color: 'muted'}, {seg: [[0.55, 3.42], [3.55, 3.42], [3.55, 0.42]], color: 'muted'}, {seg: [[1.1, 3.84], [4.1, 3.84], [4.1, 0.84]], color: 'muted'}, {poly: [[0, 0], [3, 0], [4.65, 1.26], [4.65, 4.26], [1.65, 4.26], [0, 3]], color: 'white'}, {seg: [[3, 0], [3, 3], [0, 3]], color: 'white'}, {seg: [[3, 3], [4.65, 4.26]], color: 'white'}]},
    choices: ['9', '12', '15', '18', '20'],
    answer: 3,
    hints: ['Looking from the front, each of the 9 squares you see needs at least one cube behind it.', 'Try keeping one cube in each front-to-back line, arranged so that each row and column of every layer is also covered.'],
    solution: [
      'From the front you see 9 squares, and each needs at least one cube somewhere in the line of 3 cubes behind it. These 9 lines do not overlap, so at least 9 cubes must stay. At most 27 − 9 = 18 can be removed.',
      'Nine cubes are enough. Number the layers front, middle, back as 1, 2, 3, and on the front view write which layer to keep in each square, like a Sudoku: rows 1 2 3, then 2 3 1, then 3 1 2.',
      'Each square of the front view gets one cube. Because each number appears once in every row and every column of this grid, every square of the top view and of the side view is also covered. So 18 cubes can be removed.'
    ]
  },
  {
    id: 'jk-kang-round-table',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'pr-logic', level: 'Challenge', format: 'choice',
    title: 'Liars round the table',
    prompt: 'Twelve people sit round a circular table. Each is either a knight, who always tells the truth, or a liar, who always lies. Every one of them says: “Both of my neighbours are liars.” What is the smallest possible number of knights at the table?',
    choices: ['2', '3', '4', '6', '8'],
    answer: 2,
    hints: ['What does a knight’s statement tell you about the knight’s neighbours? What does a liar’s statement tell you?', 'Can three liars sit next to each other?'],
    solution: [
      'A knight tells the truth, so both neighbours of a knight are liars. A liar’s statement is false, so a liar has at least one knight next to them.',
      'So three liars can never sit in a row: the middle one would have two liar neighbours. Every group of three neighbouring seats therefore holds at least one knight. The 12 seats split into 4 separate groups of three, so there are at least 4 knights.',
      'Four knights is possible: knight, liar, liar, knight, liar, liar, … round the table. Each knight sits between two liars, and each liar sits next to a knight. So the smallest number is 4. (The obvious alternating pattern has 6 knights, but that is not the smallest.)'
    ]
  },

  // ------------------------------------------------------------------ Australian AMC
  {
    id: 'jk-aus-hops-three-five',
    contest: 'australian', track: 'Australian AMC', topic: 'number', topicId: 'pr-strategies', level: 'Warm-up', format: 'choice',
    title: 'Hops of 3 and 5',
    prompt: 'A kangaroo can make short hops of exactly 3 m and long hops of exactly 5 m, always forwards along a straight track. Which of these distances can it NOT cover exactly?',
    choices: ['7 m', '8 m', '9 m', '10 m', '11 m'],
    answer: 0,
    hints: ['Try using no long hops, one long hop, two long hops, and so on.', 'After taking off the long hops, what is left must be a multiple of 3.'],
    solution: [
      '8 = 5 + 3, 9 = 3 + 3 + 3, 10 = 5 + 5 and 11 = 5 + 3 + 3, so all of these can be covered.',
      'For 7 m: with no long hops we would need 7 to be a multiple of 3, which it is not. With one long hop, 2 m is left, which is not a multiple of 3. Two long hops already make 10 m, which is too far.',
      'So 7 m is the distance it cannot cover.'
    ]
  },
  {
    id: 'jk-aus-arrowhead',
    contest: 'australian', track: 'Australian AMC', topic: 'geometry', topicId: 'ge-angles', level: 'Warm-up', format: 'choice',
    title: 'An arrowhead',
    prompt: 'ABCD is an arrowhead: a four-sided shape whose corner D points inwards, so that the interior angle at D is a reflex angle. The angles at the other corners are ∠DAB = 32°, ∠ABC = 46° and ∠BCD = 27°. What is the size of the non-reflex angle ADC, measured outside the shape?',
    figure: {view: [-1.6, 10.8, -5.2, 5.2], equal: true, items: [{poly: [[9.205, -3.907], [0, 0], [9.205, 3.907], [6.222, 0.353]], color: 'blue', fill: true}, {angle: [[6.222, 0.353], [9.205, -3.907], [0, 0]], color: 'yellow'}, {angle: [[9.205, -3.907], [0, 0], [9.205, 3.907]], label: '$46^\\circ$', color: 'yellow'}, {angle: [[0, 0], [9.205, 3.907], [6.222, 0.353]], color: 'yellow'}, {label: [7.34, -2.397], text: '$32^\\circ$', anchor: 'c', color: 'yellow'}, {label: [7.115, 2.361], text: '$27^\\circ$', anchor: 'c', color: 'yellow'}, {point: [9.205, -3.907], label: '$A$', anchor: 'se'}, {point: [0, 0], label: '$B$', anchor: 'w'}, {point: [9.205, 3.907], label: '$C$', anchor: 'ne'}, {point: [6.222, 0.353], label: '$D$', anchor: 'e'}]},
    choices: ['75°', '95°', '105°', '115°', '255°'],
    answer: 2,
    hints: ['The four interior angles of any quadrilateral add up to 360°, even when one of them is reflex.', 'The reflex angle at D and the angle ADC outside the shape add up to 360°.'],
    solution: [
      'The interior angles of a quadrilateral add up to 360°, so the reflex interior angle at D is 360° − 32° − 46° − 27° = 255°.',
      'The angle ADC outside the shape makes up the rest of the full turn at D, so it is 360° − 255° = 105°.',
      'This gives a neat rule: the outside angle at the dent equals the sum of the other three angles, 32° + 46° + 27° = 105°.'
    ]
  },
  {
    id: 'jk-aus-pool-path',
    contest: 'australian', track: 'Australian AMC', topic: 'geometry', topicId: 'ge-areas', level: 'Warm-up', format: 'choice',
    title: 'A path round the pool',
    prompt: 'A rectangular swimming pool measures 8 m by 5 m. A path 1 m wide runs all the way round the outside of the pool. What is the area of the path, in square metres?',
    figure: {view: [-1.8, 9.8, -1.8, 6.8], equal: true, items: [{rect: [[-1, -1], 10, 7], color: 'green', fill: true}, {rect: [[0, 0], 8, 5], color: 'blue', fill: true}, {label: [4, 0], text: '$8$', anchor: 'n'}, {label: [0, 2.5], text: '$5$', anchor: 'e'}, {seg: [[8, 2.5], [9, 2.5]], color: 'orange'}, {label: [8.5, 2.5], text: '$1$', anchor: 'n', color: 'orange'}]},
    choices: ['26', '30', '34', '40', '70'],
    answer: 1,
    hints: ['The pool and the path together make a bigger rectangle. How big?', 'Remember the path adds 1 m on each side, so 2 m to each length.'],
    solution: [
      'The pool together with the path makes a rectangle (8 + 2) m by (5 + 2) m, that is, 10 m by 7 m, with area 70 m<sup>2</sup>.',
      'The pool itself has area 8 × 5 = 40 m<sup>2</sup>.',
      'The path has area 70 − 40 = 30 m<sup>2</sup>. (Adding up the four sides of the path as 8 + 8 + 5 + 5 = 26 forgets the four 1 m × 1 m corners.)'
    ]
  },
  {
    id: 'jk-aus-page-numbers',
    contest: 'australian', track: 'Australian AMC', topic: 'number', topicId: 'nt-digits', level: 'Intermediate', format: 'integer',
    title: 'Digits for page numbers',
    prompt: 'The pages of a book are numbered 1, 2, 3, … up to the last page. Printing all the page numbers uses exactly 1002 digits. How many pages does the book have?',
    answer: 370,
    hints: ['Count the digits used by the one-digit page numbers, then by the two-digit ones.', 'Every page from 100 onwards uses three digits.'],
    solution: [
      'Pages 1 to 9 use 9 digits. Pages 10 to 99 are 90 pages with two digits each, using 180 digits. So pages 1 to 99 use 189 digits.',
      'That leaves 1002 − 189 = 813 digits for three-digit page numbers, which is 813 ÷ 3 = 271 pages.',
      'These are pages 100 to 370 (there are 370 − 99 = 271 of them), so the book has 370 pages.'
    ]
  },
  {
    id: 'jk-aus-poles-and-wires',
    contest: 'australian', track: 'Australian AMC', topic: 'geometry', topicId: 'ge-similarity', level: 'Intermediate', format: 'choice',
    title: 'Two poles and two wires',
    prompt: 'Two vertical poles, 10 m and 15 m tall, stand on level ground some distance apart. A straight wire runs from the top of each pole to the foot of the other. How high above the ground do the two wires cross, in metres?',
    figure: {view: [-2.4, 14.4, -1.4, 16.4], equal: true, items: [{seg: [[-1.5, 0], [13.5, 0]], color: 'muted'}, {seg: [[0, 0], [0, 10]], color: 'white', label: '$10$', anchor: 'w'}, {seg: [[12, 0], [12, 15]], color: 'white', label: '$15$', anchor: 'e'}, {seg: [[0, 10], [12, 0]], color: 'blue'}, {seg: [[12, 15], [0, 0]], color: 'green'}]},
    choices: ['5', '6', '6.25', '7.5', '12.5'],
    answer: 1,
    hints: ['The distance between the poles is not given, so it should not matter. Call it d.', 'Let the crossing point be a distance x from the shorter pole and use similar triangles twice.'],
    solution: [
      'Call the height of the crossing h, and let the crossing be x m along the ground from the 10 m pole, where the poles are d m apart.',
      'The wire from the top of the 10 m pole falls 10 m over a distance d, so at the crossing h/(d − x) = 10/d. The wire from the top of the 15 m pole gives h/x = 15/d.',
      'From these, d − x = hd/10 and x = hd/15. Adding them gives d = hd/10 + hd/15 = hd/6, so h = 6. The wires cross 6 m above the ground, whatever the distance between the poles. (Note that 6 = 10 × 15 ÷ (10 + 15).)'
    ]
  },
  {
    id: 'jk-aus-no-neighbours-code',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'co-counting', level: 'Intermediate', format: 'integer',
    title: 'A code with no neighbours',
    prompt: 'A five-digit lock code uses each of the digits 1, 2, 3, 4 and 5 exactly once. No two consecutive numbers, such as 3 and 4, may be next to each other in the code. For example, 31524 is allowed. How many codes are allowed?',
    answer: 14,
    hints: ['Think about where the 3 can go: it may not touch 2 or 4.', 'Split into cases by the position of 3.'],
    solution: [
      'The digit 3 may not touch 2 or 4, so its neighbours can only be 1 and 5. Reading a code backwards gives another allowed code, so we only need to look at 3 in the first, second or middle place and then double the first two cases.',
      '3 first: the code starts 3 1 or 3 5. After 3 1, the next digit cannot be 2, and the last two digits must avoid putting 4 next to 5: this gives 31425 and 31524. In the same way 3 5 gives 35142 and 35241. That is 4 codes, and 4 more with 3 last.',
      '3 second: its neighbours are 1 and 5, giving 1 3 5 _ _ or 5 3 1 _ _, and the only ones that work are 13524 and 53142. That is 2 codes, and 2 more with 3 fourth. 3 in the middle: the code is _ 1 3 5 _ or _ 5 3 1 _, and the ends must be 4 1 3 5 2 or 2 5 3 1 4, so 2 codes.',
      'Altogether there are 8 + 4 + 2 = 14 allowed codes.'
    ]
  },
  {
    id: 'jk-aus-units-digit-sequence',
    contest: 'australian', track: 'Australian AMC', topic: 'algebra', topicId: 'al-sequences', level: 'Challenge', format: 'integer',
    title: 'Only the units digit',
    prompt: 'A sequence starts 2, 1. Each later term is the units digit of the sum of the two terms before it, so the sequence goes 2, 1, 3, 4, 7, 1, 8, 9, 7, … What is the sum of the first 100 terms?',
    answer: 490,
    hints: ['Keep writing terms until the pair 2, 1 appears again.', 'Once a pair of neighbouring terms repeats, the whole sequence repeats from there.'],
    solution: [
      'Continuing the sequence: 2, 1, 3, 4, 7, 1, 8, 9, 7, 6, 3, 9, then 2, 1 again. Each term depends only on the two before it, so from here everything repeats in blocks of 12.',
      'One block 2, 1, 3, 4, 7, 1, 8, 9, 7, 6, 3, 9 adds up to 60.',
      'Since 100 = 8 × 12 + 4, the first 100 terms are 8 full blocks followed by 2, 1, 3, 4. The sum is 8 × 60 + 10 = 490.'
    ]
  },
  {
    id: 'jk-aus-no-doubles',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'pr-strategies', level: 'Challenge', format: 'integer',
    title: 'No number twice another',
    prompt: 'What is the largest number of the integers 1, 2, 3, …, 20 that can be chosen so that no chosen number is exactly double another chosen number?',
    answer: 14,
    hints: ['Group the numbers into doubling chains, such as 3, 6, 12.', 'In a chain, you cannot choose two neighbours. How many can you take from a chain of length L?'],
    solution: [
      'Split 1 to 20 into doubling chains, each starting at an odd number: 1, 2, 4, 8, 16 · 3, 6, 12 · 5, 10, 20 · 7, 14 · 9, 18 · and the single numbers 11, 13, 15, 17, 19. Every pair of the form (n, 2n) lies next to each other in one chain.',
      'From a chain we may not choose two neighbours, so we can take at most 3 from the chain of five, 2 from each chain of three, 1 from each chain of two and 1 from each single. That is at most 3 + 2 + 2 + 1 + 1 + 5 = 14.',
      'Taking every other number from each chain achieves this: for example 1, 4, 16, 3, 12, 5, 20, 7, 9, 11, 13, 15, 17, 19. So the largest number is 14.'
    ]
  }
];
