// Vertex Maths v2 contest problems: three more for each thinly covered topic (bases, sequences, absolute value,
// complex numbers, functional equations, counting, recursion, inclusion–exclusion, graphs, games, transformations,
// strategies). Original problems in the style of each contest.
// Format and rules: tools/PROBLEMS.md. Check with: node tools/check-problems.mjs
export const PROBLEMS_TOPIC_PRACTICE = [
  // ------------------------------------------------------------------ Number bases (nt-bases)
  {
    id: 'tp-kang-counting-in-seven',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'number', topicId: 'nt-bases', level: 'Warm-up', format: 'choice',
    title: 'Counting in base seven',
    prompt: 'Ana counts in base 7, so the numbers she says go 1, 2, 3, 4, 5, 6, 10, 11, 12, …. What is the 100th number she says?',
    choices: ['100', '144', '201', '202', '244'],
    answer: 3,
    hints: ['The 100th number she says has the value one hundred. She just writes it in base 7.', 'Find how many 49s and how many 7s fit into 100.'],
    solution: [
      'Ana says every positive whole number in order, written in base 7, so her 100th number is one hundred written in base 7.',
      '100 = 2 × 49 + 2, and 2 is less than 7. So 100 = 2 × 7<sup>2</sup> + 0 × 7 + 2, which is 202 in base 7.',
      'So she says 202. (201 is her 99th number, 144 is one hundred in base 8 and 244 is one hundred in base 6.)'
    ]
  },
  {
    id: 'tp-aime-bases-ending-in-one',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-bases', level: 'Intermediate', format: 'integer',
    title: 'Three digits ending in 1',
    prompt: 'Find the sum of all integers b ≥ 2 such that 2026, written in base b, has exactly three digits and its last digit is 1.',
    answer: 112,
    hints: ['The last digit of N in base b is the remainder when N is divided by b.', 'A number has exactly three digits in base b when b<sup>2</sup> ≤ N &lt; b<sup>3</sup>.'],
    solution: [
      'The last digit of 2026 in base b is its remainder on division by b. This is 1 exactly when b divides 2026 − 1 = 2025 = 3<sup>4</sup> × 5<sup>2</sup>.',
      '2026 has exactly three digits in base b when b<sup>2</sup> ≤ 2026 &lt; b<sup>3</sup>. Since 12<sup>3</sup> = 1728 and 13<sup>3</sup> = 2197, we need b ≥ 13. Since 45<sup>2</sup> = 2025 and 46<sup>2</sup> = 2116, we need b ≤ 45.',
      'The divisors of 2025 between 13 and 45 are 15, 25, 27 and 45. For example, 2026 = 45<sup>2</sup> + 1 is 101 in base 45.',
      'The sum is 15 + 25 + 27 + 45 = 112.'
    ]
  },
  {
    id: 'tp-amc12-binary-palindromes',
    contest: 'amc', track: 'AMC 12', topic: 'number', topicId: 'nt-bases', level: 'Challenge', format: 'choice',
    title: 'Binary palindromes',
    prompt: 'How many positive integers n ≤ 1000 have a binary (base 2) representation that is a palindrome? For example, 9 = 1001 in binary is one of them.',
    choices: ['30', '46', '60', '61', '62'],
    answer: 3,
    hints: ['Count palindromes by their number of binary digits. The first digit must be 1, so the last digit is 1 too.', 'Since 2<sup>9</sup> = 512 ≤ 1000 &lt; 1024 = 2<sup>10</sup>, the longest ones have 10 digits. Which 10-digit palindromes are too big?'],
    solution: [
      'A binary palindrome with L digits is fixed by its first ⌈L/2⌉ digits, and the first digit must be 1. So there are 2<sup>⌈L/2⌉ − 1</sup> of them.',
      'For L = 1, 2, …, 9 this gives 1 + 1 + 2 + 2 + 4 + 4 + 8 + 8 + 16 = 46 palindromes, all less than 512.',
      'A 10-digit palindrome is fixed by its first five digits 1abcd, so there are 16 of them. In binary, 1000 = 1111101000. The only 10-digit palindrome larger than this is 1111111111 = 1023; the next largest is 1111001111 = 975, which is allowed. So 15 of them count.',
      'The total is 46 + 15 = 61. (Forgetting the limit of 1000 gives 62; forgetting the 10-digit palindromes gives 46.)'
    ]
  },
  // ------------------------------------------------------------------ Number theory with sequences (nt-sequences)
  {
    id: 'tp-ukmtj-last-digit-chain',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-sequences', level: 'Warm-up', format: 'choice',
    title: 'A chain of last digits',
    prompt: 'A sequence starts 1, 3. After that, each term is the last digit of the sum of the two terms before it, so the sequence goes 1, 3, 4, 7, 1, 8, …. What is the 2026th term?',
    choices: ['1', '3', '4', '6', '9'],
    answer: 1,
    hints: ['Each term depends only on the two terms before it. Keep writing terms until the pair 1, 3 appears again.', 'Once the starting pair returns, the whole sequence repeats.'],
    solution: [
      'The terms are 1, 3, 4, 7, 1, 8, 9, 7, 6, 3, 9, 2, and then 1, 3 again. Each term is decided by the two before it, so from here everything repeats. The sequence repeats every 12 terms.',
      '2026 = 12 × 168 + 10, so the 2026th term is the same as the 10th term.',
      'The 10th term is 3. (The neighbouring terms 6 and 9 come from being one place out in the count.)'
    ]
  },
  {
    id: 'tp-amc10-seventh-power-divisor',
    contest: 'amc', track: 'AMC 10', topic: 'number', topicId: 'nt-sequences', level: 'Intermediate', format: 'choice',
    title: 'Always a divisor',
    prompt: 'What is the largest positive integer that divides n<sup>7</sup> − n for every positive integer n?',
    choices: ['6', '7', '14', '42', '126'],
    answer: 3,
    hints: ['Try n = 2 and n = 3. The answer must divide both results.', 'n<sup>7</sup> − n = n(n<sup>6</sup> − 1). Which small primes always divide it?'],
    solution: [
      'For n = 2 we get 126 = 2 × 3<sup>2</sup> × 7, and for n = 3 we get 2184 = 2<sup>3</sup> × 3 × 7 × 13. Their highest common factor is 2 × 3 × 7 = 42, so the answer is at most 42.',
      'Now show 42 always works. n<sup>7</sup> − n = n(n − 1)(n + 1)(n<sup>4</sup> + n<sup>2</sup> + 1), and (n − 1)n(n + 1) is a product of three consecutive integers, so it is divisible by 2 and by 3.',
      'For 7, the remainders of n<sup>7</sup> and n on division by 7 are always equal (check n = 0, 1, …, 6, or use Fermat’s little theorem). So 7 divides n<sup>7</sup> − n as well.',
      'Since 2, 3 and 7 are different primes, 42 divides n<sup>7</sup> − n for every n. The answer is 42. (126 is only the value at n = 2.)'
    ]
  },
  {
    id: 'tp-aime-fibonacci-144',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-sequences', level: 'Challenge', format: 'integer',
    title: 'Fibonacci multiples of 144',
    prompt: 'The Fibonacci numbers are F<sub>1</sub> = F<sub>2</sub> = 1 and F<sub>n+2</sub> = F<sub>n+1</sub> + F<sub>n</sub> for n ≥ 1. Find the number of integers n with 1 ≤ n ≤ 1000 for which F<sub>n</sub> is divisible by 144.',
    answer: 83,
    hints: ['144 is itself a Fibonacci number. Which one?', 'Use gcd(F<sub>m</sub>, F<sub>n</sub>) = F<sub>gcd(m, n)</sub>.'],
    solution: [
      'The Fibonacci numbers go 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, so 144 = F<sub>12</sub>. We use the identity gcd(F<sub>m</sub>, F<sub>n</sub>) = F<sub>gcd(m, n)</sub>.',
      'If 12 divides n, then gcd(F<sub>n</sub>, F<sub>12</sub>) = F<sub>12</sub>, so 144 divides F<sub>n</sub>.',
      'Conversely, if 144 divides F<sub>n</sub>, then 144 divides gcd(F<sub>n</sub>, F<sub>12</sub>) = F<sub>d</sub> with d = gcd(n, 12). Here d is one of 1, 2, 3, 4, 6, 12, and F<sub>d</sub> is 1, 1, 2, 3, 8 or 144. Only F<sub>12</sub> is a multiple of 144, so d = 12, which means 12 divides n.',
      'So 144 divides F<sub>n</sub> exactly when n is a multiple of 12. From 1 to 1000 there are 83 multiples of 12, since 12 × 83 = 996. The answer is 83.'
    ]
  },
  // ------------------------------------------------------------------ Absolute value, floor and piecewise (al-absolute)
  {
    id: 'tp-amc8-between-two-points',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-absolute', level: 'Warm-up', format: 'choice',
    title: 'Between two points',
    prompt: 'How many integers x satisfy |x − 3| + |x + 4| = 7?',
    choices: ['2', '7', '8', '9', 'Infinitely many'],
    answer: 2,
    hints: ['|x − 3| is the distance from x to 3 on the number line. What is |x + 4|?', 'How far apart are 3 and −4?'],
    solution: [
      '|x − 3| is the distance from x to 3, and |x + 4| = |x − (−4)| is the distance from x to −4. These two points are 7 apart.',
      'If x lies between −4 and 3 (inclusive), the two distances add up to exactly 7. If x lies outside that interval, the total is more than 7. So the equation holds exactly when −4 ≤ x ≤ 3.',
      'The integers −4, −3, −2, −1, 0, 1, 2, 3 make 8 solutions. (Checking only the endpoints gives 2. There are infinitely many real solutions, but only 8 integers.)'
    ]
  },
  {
    id: 'tp-euclid-absolute-area',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-absolute', level: 'Intermediate', format: 'integer',
    title: 'Area under a flat-bottomed graph',
    prompt: 'Determine the area of the region enclosed by the graph of y = |x − 2| + |x + 2| and the line y = 10.',
    answer: 42,
    hints: ['Split into the cases x ≤ −2, −2 ≤ x ≤ 2 and x ≥ 2, and write y without absolute values in each.', 'The region is a trapezium.'],
    solution: [
      'For −2 ≤ x ≤ 2, y = (2 − x) + (x + 2) = 4. For x ≥ 2, y = (x − 2) + (x + 2) = 2x. For x ≤ −2, y = −2x.',
      'So the graph is flat at height 4 from x = −2 to x = 2 and rises with slope 2 on each side. It meets y = 10 where 2x = 10 or −2x = 10, that is at x = 5 and x = −5.',
      'The enclosed region is a trapezium with parallel sides of lengths 10 (from x = −5 to 5 at height 10) and 4 (from x = −2 to 2 at height 4), and height 10 − 4 = 6.',
      'Its area is ½ × (10 + 4) × 6 = 42.'
    ]
  },
  {
    id: 'tp-aime-weighted-distances',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-absolute', level: 'Challenge', format: 'integer',
    title: 'Weighted distances',
    prompt: 'Find the minimum value of |x − 1| + 2|x − 2| + 3|x − 3| + ⋯ + 12|x − 12| over all real numbers x.',
    answer: 188,
    hints: ['The expression is a sum of distances where the point k counts k times. Think of 78 points in a row, with k copies of k.', 'Between two consecutive integers the graph is a straight line. Work out its slope there.'],
    solution: [
      'Write f(x) for the expression. Between the integers m and m + 1 (with 0 ≤ m ≤ 12) the graph of f is a straight line. Its slope is (the weights to the left) − (the weights to the right) = (1 + 2 + ⋯ + m) − ((m + 1) + ⋯ + 12) = m(m + 1) − 78, because the weights add up to 78.',
      'This slope is negative for m ≤ 8 (for m = 8 it is 72 − 78 = −6) and positive for m ≥ 9 (for m = 9 it is 90 − 78 = 12). So f decreases up to x = 9 and increases after it, and the minimum is at x = 9. This is the weighted median: x = 9 is where the running total of weights passes half of 78.',
      'f(9) = (1 × 8 + 2 × 7 + 3 × 6 + 4 × 5 + 5 × 4 + 6 × 3 + 7 × 2 + 8 × 1) + (10 × 1 + 11 × 2 + 12 × 3) = 120 + 68.',
      'The minimum value is 188.'
    ]
  },
  // ------------------------------------------------------------------ Complex numbers and roots of unity (al-complex)
  {
    id: 'tp-euclid-purely-imaginary',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-complex', level: 'Warm-up', format: 'exact',
    title: 'A purely imaginary quotient',
    prompt: 'Determine the real number a for which (a + 3i)/(2 − i) is purely imaginary, that is, its real part is 0. Give your answer as a fraction in lowest terms.',
    answer: {type: 'number', value: 3 / 2, exact: true},
    hints: ['Multiply the top and bottom by the conjugate of the bottom, 2 + i.'],
    solution: [
      'Multiply the top and bottom by 2 + i: (a + 3i)(2 + i)/((2 − i)(2 + i)) = (2a + ai + 6i + 3i<sup>2</sup>)/5 = ((2a − 3) + (a + 6)i)/5.',
      'The real part is (2a − 3)/5, which is 0 exactly when a = 3/2.',
      'Check: then the quotient is (3/2 + 6)i/5 = (3/2)i, which is not zero, so it is purely imaginary. Indeed (2 − i) × (3/2)i = 3i + 3/2. The answer is a = 3/2.'
    ]
  },
  {
    id: 'tp-amc12-positive-real-powers',
    contest: 'amc', track: 'AMC 12', topic: 'algebra', topicId: 'al-complex', level: 'Intermediate', format: 'choice',
    title: 'Powers that land on the axis',
    prompt: 'For how many integers n with 1 ≤ n ≤ 100 is (1 + i)<sup>n</sup> a positive real number?',
    choices: ['6', '12', '13', '25', '50'],
    answer: 1,
    hints: ['Write 1 + i in modulus–argument form.', 'Multiplying by 1 + i turns a number through 45°. When does the total turn point along the positive real axis?'],
    solution: [
      '1 + i has modulus √2 and argument 45°. By De Moivre, (1 + i)<sup>n</sup> has modulus 2<sup>n/2</sup> and argument 45n°.',
      'It is a positive real number exactly when 45n° is a whole number of turns, that is, when 360 divides 45n, which means 8 divides n. For example, (1 + i)<sup>8</sup> = ((1 + i)<sup>2</sup>)<sup>4</sup> = (2i)<sup>4</sup> = 16.',
      'The multiples of 8 from 1 to 100 are 8, 16, …, 96, which is 12 values. (Counting every real power, positive or negative, needs only 4 to divide n and gives 25.)'
    ]
  },
  {
    id: 'tp-aime-subset-sums-three',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-complex', level: 'Challenge', format: 'integer',
    title: 'Subset sums divisible by 3',
    prompt: 'Find the number of non-empty subsets of {1, 2, 3, …, 9} whose elements add up to a multiple of 3.',
    answer: 175,
    hints: ['The subset sums are recorded by P(x) = (1 + x)(1 + x<sup>2</sup>)⋯(1 + x<sup>9</sup>).', 'Average P(1), P(ω) and P(ω<sup>2</sup>), where ω is a primitive cube root of unity.'],
    solution: [
      'Expand P(x) = (1 + x)(1 + x<sup>2</sup>)⋯(1 + x<sup>9</sup>). Each subset gives one term x<sup>s</sup>, where s is its sum. Let ω = cos 120° + i sin 120°, so ω<sup>3</sup> = 1 and 1 + ω + ω<sup>2</sup> = 0. For each s, 1 + ω<sup>s</sup> + ω<sup>2s</sup> is 3 if 3 divides s and 0 otherwise. So the number of subsets (including the empty one) with sum divisible by 3 is N = (P(1) + P(ω) + P(ω<sup>2</sup>))/3.',
      'P(1) = 2<sup>9</sup> = 512. In P(ω), the factors depend only on k mod 3, and each residue occurs three times among 1 to 9. So P(ω) = (1 + 1)<sup>3</sup>(1 + ω)<sup>3</sup>(1 + ω<sup>2</sup>)<sup>3</sup> = 8((1 + ω)(1 + ω<sup>2</sup>))<sup>3</sup>.',
      '(1 + ω)(1 + ω<sup>2</sup>) = 1 + ω + ω<sup>2</sup> + ω<sup>3</sup> = 0 + 1 = 1, so P(ω) = 8, and in the same way P(ω<sup>2</sup>) = 8.',
      'So N = (512 + 8 + 8)/3 = 176. This counts the empty set, whose sum is 0, so the answer is 176 − 1 = 175.'
    ]
  },
  // ------------------------------------------------------------------ Functional equations (al-functional)
  {
    id: 'tp-bmo-shifted-argument',
    contest: 'ukmt', track: 'British Mathematical Olympiad', topic: 'algebra', topicId: 'al-functional', level: 'Warm-up', format: 'proof',
    title: 'A shifted argument',
    prompt: 'Find all functions f from the real numbers to the real numbers such that f(x − f(y)) = 1 − x − y for all real numbers x and y.',
    hints: ['Choose x so that the left-hand side becomes f(0).', 'This gives f(y) in terms of y and the single constant f(0). Then find the constant.'],
    solution: [
      'The only solution is f(x) = 1/2 − x.',
      'Let c = f(0). Fix any real y and put x = f(y). The equation becomes f(0) = 1 − f(y) − y, so f(y) = 1 − c − y for every real y.',
      'Put y = 0 in this formula: c = f(0) = 1 − c, so c = 1/2. Hence any solution must be f(y) = 1/2 − y.',
      'Check: if f(t) = 1/2 − t, then x − f(y) = x + y − 1/2, so f(x − f(y)) = 1/2 − (x + y − 1/2) = 1 − x − y for all x and y. So f(x) = 1/2 − x is a solution, and it is the only one.'
    ]
  },
  {
    id: 'tp-aime-plus-product-rule',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-functional', level: 'Intermediate', format: 'integer',
    title: 'A sum with a product added',
    prompt: 'A function f defined on the positive integers satisfies f(1) = 5 and f(m + n) = f(m) + f(n) + mn for all positive integers m and n. Find f(36).',
    answer: 810,
    hints: ['Put n = 1 to get a rule that steps from f(m) to f(m + 1).', 'Add up the steps from f(1) to f(36).'],
    solution: [
      'Putting n = 1 gives f(m + 1) = f(m) + f(1) + m = f(m) + 5 + m. So each step from f(m) to f(m + 1) adds 5 + m.',
      'Going from f(1) to f(36) takes the 35 steps m = 1, 2, …, 35, so f(36) = 5 + (35 × 5) + (1 + 2 + ⋯ + 35) = 5 + 175 + 630.',
      'This gives f(36) = 810. (In general f(n) = 5n + n(n − 1)/2, and this formula does satisfy the original equation for all m and n.)'
    ]
  },
  {
    id: 'tp-euclid-three-cycle',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-functional', level: 'Challenge', format: 'exact',
    title: 'Three substitutions in a loop',
    prompt: 'The function f is defined for all real numbers x other than 0 and 1, and f(x) + f(1/(1 − x)) = x for every such x. Determine f(5). Give your answer as a fraction in lowest terms.',
    answer: {type: 'number', value: 121 / 40, exact: true},
    hints: ['Put x = 5, then x = 1/(1 − 5), and keep going. Where do you end up?', 'You get three equations in three unknowns.'],
    solution: [
      'Let g(x) = 1/(1 − x). Then g(5) = −1/4, g(−1/4) = 1/(5/4) = 4/5 and g(4/5) = 1/(1/5) = 5, so applying g three times brings 5 back to itself. In fact g(g(g(x))) = x for every allowed x.',
      'Putting x = 5, −1/4 and 4/5 into the equation gives f(5) + f(−1/4) = 5, f(−1/4) + f(4/5) = −1/4 and f(4/5) + f(5) = 4/5.',
      'Add the first and third equations and subtract the second: 2f(5) = 5 + 4/5 + 1/4 = 100/20 + 16/20 + 5/20 = 121/20.',
      'So f(5) = 121/40. (Such an f exists: f(x) = (x − g(x) + g(g(x)))/2 satisfies the equation for every allowed x.)'
    ]
  },
  // ------------------------------------------------------------------ Permutations, combinations and the binomial theorem (co-combinations)
  {
    id: 'tp-ukmtj-pepper',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'co-combinations', level: 'Warm-up', format: 'choice',
    title: 'Rearranging PEPPER',
    prompt: 'How many different arrangements are there of the six letters of the word PEPPER (including PEPPER itself)?',
    choices: ['30', '60', '120', '360', '720'],
    answer: 1,
    hints: ['If all six letters were different there would be 6! arrangements.', 'Swapping the three Ps among themselves, or the two Es, gives the same arrangement.'],
    solution: [
      'If the six letters were all different, there would be 6! = 720 arrangements.',
      'But PEPPER has three Ps and two Es. In any arrangement, the three Ps can be swapped among themselves in 3! = 6 ways and the two Es in 2! = 2 ways without changing anything, so each arrangement has been counted 6 × 2 = 12 times.',
      'So there are 720 ÷ 12 = 60 arrangements. (Allowing only for the Ps gives 120; allowing only for the Es gives 360.)'
    ]
  },
  {
    id: 'tp-amc10-coefficient-sign',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-combinations', level: 'Intermediate', format: 'choice',
    title: 'A negative coefficient',
    prompt: 'What is the coefficient of x<sup>3</sup> in the expansion of (x<sup>2</sup> − 2/x)<sup>6</sup>?',
    choices: ['−192', '−160', '60', '160', '240'],
    answer: 1,
    hints: ['A general term is C(6, k)(x<sup>2</sup>)<sup>6 − k</sup>(−2/x)<sup>k</sup>. What power of x does it contain?', 'Do not lose the sign of (−2)<sup>k</sup>.'],
    solution: [
      'By the binomial theorem a general term is C(6, k)(x<sup>2</sup>)<sup>6 − k</sup>(−2/x)<sup>k</sup> = C(6, k)(−2)<sup>k</sup>x<sup>12 − 3k</sup>.',
      'We need 12 − 3k = 3, so k = 3. That term is C(6, 3)(−2)<sup>3</sup>x<sup>3</sup> = 20 × (−8)x<sup>3</sup> = −160x<sup>3</sup>.',
      'The coefficient is −160. (Dropping the sign gives 160; 240 is the constant term, from k = 4.)'
    ]
  },
  {
    id: 'tp-aime-no-two-as',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-combinations', level: 'Challenge', format: 'integer',
    title: 'No two As together',
    prompt: 'Find the number of ways to arrange the ten letters A, A, A, A, B, B, B, C, C, C in a row so that no two As are next to each other.',
    answer: 700,
    hints: ['Arrange the Bs and Cs first.', 'The As must then go into different gaps between, before or after the other letters.'],
    solution: [
      'First arrange the three Bs and three Cs in a row. This means choosing which 3 of the 6 places hold Bs, so there are C(6, 3) = 20 ways.',
      'These six letters leave 7 gaps: one before the first letter, one between each neighbouring pair and one after the last. No two As are next to each other exactly when the four As go into four different gaps.',
      'There are C(7, 4) = 35 ways to choose the gaps, and each choice with each arrangement of Bs and Cs gives a different row.',
      'So there are 20 × 35 = 700 arrangements.'
    ]
  },
  // ------------------------------------------------------------------ Recursion and states (co-recursion)
  {
    id: 'tp-kang-landing-step',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'combinatorics', topicId: 'co-recursion', level: 'Warm-up', format: 'choice',
    title: 'Stop at the landing',
    prompt: 'Kit climbs a staircase from the floor to step 9. Each stride takes her up either 1 step or 2 steps. There is a landing at step 4, and her feet must touch step 4 on the way up. In how many different ways can she climb the stairs?',
    choices: ['15', '34', '40', '55', '89'],
    answer: 2,
    hints: ['Count the ways to reach step 4, then the ways to go on from step 4 to step 9.', 'Ways to climb n steps: 1, 2, 3, 5, 8, … since the last stride is 1 or 2.'],
    solution: [
      'Let w(n) be the number of ways to climb n steps. The last stride is 1 or 2, so w(n) = w(n − 1) + w(n − 2), with w(1) = 1 and w(2) = 2. This gives 1, 2, 3, 5, 8, 13, 21, 34, 55.',
      'Kit must reach step 4, which can be done in w(4) = 5 ways. Then she climbs the 5 steps from 4 to 9 in w(5) = 8 ways.',
      'So there are 5 × 8 = 40 ways. (Without the landing there would be w(9) = 55 ways, and 55 − 40 = 15 of them miss step 4.)'
    ]
  },
  {
    id: 'tp-amc10-gentle-strings',
    contest: 'amc', track: 'AMC 10', topic: 'combinatorics', topicId: 'co-recursion', level: 'Intermediate', format: 'choice',
    title: 'Gentle digit strings',
    prompt: 'How many strings of 7 digits, each digit being 0, 1 or 2, have every two neighbouring digits differing by at most 1? For example, 0011210 is one such string, but 0201111 is not.',
    choices: ['192', '239', '577', '1393', '2187'],
    answer: 2,
    hints: ['Let a<sub>n</sub>, b<sub>n</sub>, c<sub>n</sub> count the good strings of length n ending in 0, 1, 2.', 'A 0 can follow 0 or 1; a 1 can follow anything; a 2 can follow 1 or 2.'],
    solution: [
      'Let a<sub>n</sub>, b<sub>n</sub> and c<sub>n</sub> be the numbers of good strings of length n ending in 0, 1 and 2. A string ending in 0 comes from one ending in 0 or 1, and so on, which gives a<sub>n+1</sub> = a<sub>n</sub> + b<sub>n</sub>, b<sub>n+1</sub> = a<sub>n</sub> + b<sub>n</sub> + c<sub>n</sub> and c<sub>n+1</sub> = b<sub>n</sub> + c<sub>n</sub>.',
      'Starting from (a, b, c) = (1, 1, 1) for n = 1, the table is (2, 3, 2), (5, 7, 5), (12, 17, 12), (29, 41, 29), (70, 99, 70), (169, 239, 169) for n = 2 to 7.',
      'So there are 169 + 239 + 169 = 577 strings. (239 counts only the length-7 strings ending in 1; 3 × 2<sup>6</sup> = 192 wrongly assumes there are always 2 choices for the next digit; 3<sup>7</sup> = 2187 ignores the condition.)'
    ]
  },
  {
    id: 'tp-euclid-heads-or-tails',
    contest: 'euclid', track: 'Euclid', topic: 'combinatorics', topicId: 'co-recursion', level: 'Challenge', format: 'exact',
    title: 'Three heads or two tails',
    prompt: 'A biased coin lands heads with probability 3/5 and tails with probability 2/5. It is tossed repeatedly until either three heads in a row or two tails in a row appear. Determine the probability that three heads in a row appear first. Give your answer as a fraction in lowest terms.',
    answer: {type: 'number', value: 27 / 55, exact: true},
    hints: ['All that matters at any moment is the current run: one head, two heads, or one tail.', 'Let h<sub>1</sub>, h<sub>2</sub> and t be the probabilities of winning from these states, and write an equation for each.'],
    solution: [
      'Let h<sub>1</sub>, h<sub>2</sub> and t be the probabilities that three heads come first when the current run is one head, two heads, or one tail. Looking at the next toss: h<sub>2</sub> = 3/5 + (2/5)t, h<sub>1</sub> = (3/5)h<sub>2</sub> + (2/5)t and t = (3/5)h<sub>1</sub> (a second tail ends the game with a loss).',
      'Substitute t = (3/5)h<sub>1</sub>: h<sub>2</sub> = 3/5 + (6/25)h<sub>1</sub>, so h<sub>1</sub> = 9/25 + (18/125)h<sub>1</sub> + (6/25)h<sub>1</sub> = 9/25 + (48/125)h<sub>1</sub>. Hence (77/125)h<sub>1</sub> = 45/125, so h<sub>1</sub> = 45/77 and t = 27/77.',
      'At the start, the first toss gives a run of one head or one tail, so the probability is (3/5)(45/77) + (2/5)(27/77) = (135 + 54)/385 = 189/385.',
      'In lowest terms the probability is 27/55.'
    ]
  },
  // ------------------------------------------------------------------ Inclusion–exclusion (co-pie)
  {
    id: 'tp-amc8-football-hockey',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-pie', level: 'Warm-up', format: 'choice',
    title: 'Football and hockey',
    prompt: 'In a class of 32 pupils, 19 play football, 14 play hockey and 6 play neither sport. How many pupils play both sports?',
    choices: ['1', '7', '13', '26', '33'],
    answer: 1,
    hints: ['How many pupils play at least one of the sports?', '19 + 14 counts the pupils who play both twice.'],
    solution: [
      'Since 6 pupils play neither sport, 32 − 6 = 26 pupils play at least one.',
      'Adding 19 + 14 = 33 counts every pupil who plays both sports twice. So the number who play both is 33 − 26 = 7.',
      'Check: 12 play only football, 7 play both and 7 play only hockey, which makes 26, plus 6 who play neither gives 32. (Forgetting the 6 who play neither gives 33 − 32 = 1.)'
    ]
  },
  {
    id: 'tp-euclid-even-numbers-moved',
    contest: 'euclid', track: 'Euclid', topic: 'combinatorics', topicId: 'co-pie', level: 'Intermediate', format: 'integer',
    title: 'Every even number moves',
    prompt: 'The numbers 1, 2, 3, 4, 5, 6 are placed in a row of six positions, numbered 1 to 6 from the left, one number in each position. Determine the number of arrangements in which none of the even numbers 2, 4 and 6 is in the position with its own number.',
    answer: 426,
    hints: ['Count the arrangements where a given even number is in its own position. Then use inclusion–exclusion over the three even numbers.'],
    solution: [
      'Let A<sub>2</sub>, A<sub>4</sub> and A<sub>6</sub> be the sets of arrangements in which 2, 4 or 6 respectively is in its own position. We want 6! minus the size of A<sub>2</sub> ∪ A<sub>4</sub> ∪ A<sub>6</sub>.',
      'Fixing one number leaves 5! = 120 arrangements, fixing two leaves 4! = 24, and fixing all three leaves 3! = 6. By inclusion–exclusion the union has 3 × 120 − 3 × 24 + 6 = 294 arrangements.',
      'So the answer is 720 − 294 = 426. (Only the even numbers are restricted; the odd numbers may stay in their own positions.)'
    ]
  },
  {
    id: 'tp-aime-twins-apart',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'co-pie', level: 'Challenge', format: 'integer',
    title: 'Keeping the twins apart',
    prompt: 'Four pairs of twins sit down at random in a row of eight chairs, all 8! orders being equally likely. The probability that no two twins from the same pair sit next to each other is m/n, where m and n are coprime positive integers. Find m + n.',
    answer: 47,
    hints: ['Count the orders in which a chosen set of k pairs each sit together: glue each such pair into one block.', 'Then use inclusion–exclusion over the four pairs.'],
    solution: [
      'For a chosen set of k pairs, count the orders in which each of these pairs sits together. Glue each pair into a block, which can face either way (2 ways each). This leaves 8 − k objects to arrange, so there are 2<sup>k</sup>(8 − k)! orders.',
      'By inclusion–exclusion, the number of orders with no pair together is 8! − C(4, 1) × 2 × 7! + C(4, 2) × 4 × 6! − C(4, 3) × 8 × 5! + C(4, 4) × 16 × 4! = 40320 − 40320 + 17280 − 3840 + 384 = 13824.',
      'The probability is 13824/40320 = 12/35, so m + n = 12 + 35 = 47.'
    ]
  },
  // ------------------------------------------------------------------ Graph theory (co-graphs)
  {
    id: 'tp-ukmti-bench-network',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'combinatorics', topicId: 'co-graphs', level: 'Warm-up', format: 'choice',
    title: 'Paths between benches',
    prompt: 'Paths in a park join some benches. Between any two benches there is exactly one route that does not use a path twice. Three benches each have 4 paths leading from them, two benches each have 3 paths, and every other bench has just 1 path. How many benches have just 1 path?',
    choices: ['5', '8', '10', '12', '14'],
    answer: 2,
    hints: ['The network is a tree, so it has one fewer path than benches.', 'Each path has two ends. Count the path-ends at all the benches.'],
    solution: [
      'Exactly one route between any two benches means the network is a tree, so the number of paths is one less than the number of benches.',
      'Let L be the number of benches with 1 path. There are 5 + L benches, so there are 4 + L paths. Each path has two ends, so the total number of path-ends at benches is 2(4 + L) = 8 + 2L.',
      'Counting bench by bench instead gives 3 × 4 + 2 × 3 + L × 1 = 18 + L. So 18 + L = 8 + 2L, which gives L = 10.'
    ]
  },
  {
    id: 'tp-aus-octagon-strokes',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'co-graphs', level: 'Intermediate', format: 'choice',
    title: 'An octagon in strokes',
    prompt: 'All the sides and all the diagonals of a regular octagon are to be drawn. A stroke is a continuous line drawn without lifting the pen, and no line may be drawn twice. What is the smallest number of strokes needed?',
    figure: {view: [-4.5, 4.5, -4.5, 4.5], equal: true, items: [{seg: [[3.696, 1.531], [-1.531, 3.696]], color: 'blue'}, {seg: [[3.696, 1.531], [-3.696, 1.531]], color: 'blue'}, {seg: [[3.696, 1.531], [-3.696, -1.531]], color: 'blue'}, {seg: [[3.696, 1.531], [-1.531, -3.696]], color: 'blue'}, {seg: [[3.696, 1.531], [1.531, -3.696]], color: 'blue'}, {seg: [[1.531, 3.696], [-3.696, 1.531]], color: 'blue'}, {seg: [[1.531, 3.696], [-3.696, -1.531]], color: 'blue'}, {seg: [[1.531, 3.696], [-1.531, -3.696]], color: 'blue'}, {seg: [[1.531, 3.696], [1.531, -3.696]], color: 'blue'}, {seg: [[1.531, 3.696], [3.696, -1.531]], color: 'blue'}, {seg: [[-1.531, 3.696], [-3.696, -1.531]], color: 'blue'}, {seg: [[-1.531, 3.696], [-1.531, -3.696]], color: 'blue'}, {seg: [[-1.531, 3.696], [1.531, -3.696]], color: 'blue'}, {seg: [[-1.531, 3.696], [3.696, -1.531]], color: 'blue'}, {seg: [[-3.696, 1.531], [-1.531, -3.696]], color: 'blue'}, {seg: [[-3.696, 1.531], [1.531, -3.696]], color: 'blue'}, {seg: [[-3.696, 1.531], [3.696, -1.531]], color: 'blue'}, {seg: [[-3.696, -1.531], [1.531, -3.696]], color: 'blue'}, {seg: [[-3.696, -1.531], [3.696, -1.531]], color: 'blue'}, {seg: [[-1.531, -3.696], [3.696, -1.531]], color: 'blue'}, {poly: [[3.696, 1.531], [1.531, 3.696], [-1.531, 3.696], [-3.696, 1.531], [-3.696, -1.531], [-1.531, -3.696], [1.531, -3.696], [3.696, -1.531]], color: 'white'}, {point: [3.696, 1.531], color: 'white'}, {point: [1.531, 3.696], color: 'white'}, {point: [-1.531, 3.696], color: 'white'}, {point: [-3.696, 1.531], color: 'white'}, {point: [-3.696, -1.531], color: 'white'}, {point: [-1.531, -3.696], color: 'white'}, {point: [1.531, -3.696], color: 'white'}, {point: [3.696, -1.531], color: 'white'}]},
    choices: ['1', '2', '4', '7', '8'],
    answer: 2,
    hints: ['How many lines meet at each corner of the octagon?', 'A point where an odd number of lines meet must be the start or end of a stroke.'],
    solution: [
      'At each corner, the 7 lines to the other 7 corners meet, which is an odd number. Where diagonals cross inside the octagon, the lines just pass through, so an even number of line-ends meet there.',
      'Each time a stroke passes through a point it uses two line-ends there. So a point where an odd number of line-ends meet must be the start or the end of some stroke. The 8 corners need 8 stroke-ends, and each stroke has only 2 ends, so at least 4 strokes are needed.',
      'Four strokes are enough: pair up the corners with 4 extra imaginary lines. Now every point has an even number of lines, so the whole figure can be drawn in one closed stroke. Removing the 4 imaginary lines cuts it into 4 strokes. The answer is 4. (8 is the number of odd corners, not the number of strokes.)'
    ]
  },
  {
    id: 'tp-usamo-mono-triangles',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'combinatorics', topicId: 'co-graphs', level: 'Challenge', format: 'integer',
    title: 'Fewest one-colour triangles',
    prompt: 'Seven points are given, no three on a line, and each of the 21 segments joining two of them is coloured red or blue. A triangle with its vertices among the points is called monochromatic if its three sides all have the same colour. What is the smallest possible number of monochromatic triangles?',
    answer: 4,
    hints: ['Count the triangles that are not monochromatic. Look at the corners where a red side meets a blue side.', 'At a point with r red and 6 − r blue segments there are r(6 − r) such corners. How large can this be?'],
    solution: [
      'Call a corner of a triangle mixed if one of its two sides there is red and the other blue. A monochromatic triangle has no mixed corners. Any other triangle has two sides of one colour and one of the other, so it has exactly 2 mixed corners.',
      'At a point with r red and 6 − r blue segments, there are r(6 − r) ≤ 9 mixed corners, with equality only when r = 3. The red counts at the seven points add up to twice the number of red segments, which is even, so they cannot all be 3 (7 × 3 = 21 is odd). So at least one point has at most 2 × 4 = 8 mixed corners, and the total is at most 6 × 9 + 8 = 62.',
      'Hence at most 62/2 = 31 triangles are not monochromatic, and at least C(7, 3) − 31 = 35 − 31 = 4 are monochromatic.',
      'Four can happen. Number the points 1 to 7 and colour red the segments 12, 23, 34, 45, 56, 67, 71 and 14, 25, 36. Colour all the others blue. There is no red triangle, and the blue triangles are exactly 135, 246, 247 and 357. So the minimum is 4.'
    ]
  },
  // ------------------------------------------------------------------ Games and strategy (co-games)
  {
    id: 'tp-amc8-take-up-to-five',
    contest: 'amc', track: 'AMC 8', topic: 'combinatorics', topicId: 'co-games', level: 'Warm-up', format: 'choice',
    title: 'Take up to five',
    prompt: 'There are 40 counters on a table. Ana and Ben take turns, starting with Ana. On each turn a player takes 1, 2, 3, 4 or 5 counters. The player who takes the last counter wins. How many counters should Ana take on her first turn to make sure she wins, however Ben plays?',
    choices: ['1', '2', '3', '4', '5'],
    answer: 3,
    hints: ['If 6 counters are left and it is your turn, can you win?', 'Try to leave Ben a multiple of 6 every time.'],
    solution: [
      'If it is your turn with 6 counters left, you lose: whatever you take (1 to 5), your opponent takes the rest. In the same way, whenever your opponent faces a multiple of 6, you can answer their move of k counters by taking 6 − k, so they face the next lower multiple of 6, and eventually 0.',
      'So Ana wants to leave Ben a multiple of 6. Since 40 = 6 × 6 + 4, she should take 4 counters, leaving 36.',
      'Any other first move leaves Ben a number that is not a multiple of 6, and then Ben can use the same strategy against her. So taking 4 is the only winning first move.'
    ]
  },
  {
    id: 'tp-ukmts-nim-move',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'combinatorics', topicId: 'co-games', level: 'Intermediate', format: 'choice',
    title: 'The one good Nim move',
    prompt: 'In a game of Nim there are three heaps of 6, 9 and 13 counters. Two players take turns; a turn consists of removing any positive number of counters from one heap. The player who takes the last counter wins. Exactly one of the following first moves lets the first player force a win. Which one?',
    choices: ['Take 4 from the heap of 6', 'Take 2 from the heap of 9', 'Take 2 from the heap of 6', 'Take 2 from the heap of 13', 'Take 11 from the heap of 13'],
    answer: 2,
    hints: ['Write the heap sizes in binary and find their nim-sum (add each column, ignoring carries, keeping only odd or even).', 'A winning move leaves a position whose nim-sum is 0.'],
    solution: [
      'In binary, 6 = 0110, 9 = 1001 and 13 = 1101. Adding each column without carrying (keeping 1 for an odd column and 0 for an even one) gives the nim-sum 0010 = 2. A position is losing for the player to move exactly when its nim-sum is 0, so the first player wants to make the nim-sum 0.',
      'To do this, change one heap h into h ⊕ 2 (flip its 2s bit), and this must make the heap smaller. Only 6 = 0110 has the 2s bit set. 6 ⊕ 2 = 4, so the move is to take 2 from the heap of 6, leaving 4, 9, 13 with nim-sum 0100 ⊕ 1001 ⊕ 1101 = 0000.',
      'The other options leave nim-sums 6 (heaps 2, 9, 13), 12 (6, 7, 13), 4 (6, 9, 11) and 13 (6, 9, 2), all non-zero, so the opponent could then win. Taking 2 from the 13 heap is a trap: the nim-sum is 2, but that heap does not have the 2s bit.'
    ]
  },
  {
    id: 'tp-imo-shading-game',
    contest: 'imo', track: 'IMO Prep', topic: 'combinatorics', topicId: 'co-games', level: 'Challenge', format: 'proof',
    title: 'Shading apart',
    prompt: 'Two players take turns to shade one square of an n × n board. A square may be shaded only if it is not already shaded and shares no edge with a shaded square. A player who cannot shade a square on their turn loses. Prove that the first player can force a win when n = 2025, and the second player can force a win when n = 2026.',
    hints: ['Copy the opponent using the half-turn about the centre of the board.', 'On the 2025 × 2025 board the first player needs a first move that is its own image under the half-turn.'],
    solution: [
      'Number the rows and columns 1 to n and let σ be the half-turn about the centre, which sends the square (r, c) to (n + 1 − r, n + 1 − c). It maps the board to itself and takes squares that share an edge to squares that share an edge.',
      'Key fact: s and σ(s) never share an edge. Their row and column numbers differ by n + 1 − 2r and n + 1 − 2c. For n even both differences are odd; for n odd both are even. Squares sharing an edge differ by 0 in one coordinate and 1 in the other, which is impossible in both cases. For n even, σ(s) ≠ s always; for n odd, the only square with σ(s) = s is the centre.',
      'Strategy: the second player (n = 2026), or the first player after shading the centre (n = 2025), answers each opponent move s with σ(s). We show that after each answer the set of shaded squares is symmetric under σ. This is true at the start (empty board, or just the centre). Suppose it is symmetric and the opponent legally shades s. Then s is not the centre (already shaded when n is odd), so σ(s) ≠ s. (i) σ(s) was not shaded before, because otherwise s = σ(σ(s)) would have been shaded too. (ii) σ(s) shares no edge with s, by the key fact. (iii) If σ(s) shared an edge with an earlier shaded square t, then s would share an edge with σ(t), which is shaded by symmetry, so s would not have been a legal move. So σ(s) is a legal answer, and after it the shaded set is symmetric again.',
      'So the player using this strategy can always move. The game ends after at most n<sup>2</sup> moves, so it is the opponent who eventually cannot move and loses. Hence the first player wins on the 2025 × 2025 board and the second player wins on the 2026 × 2026 board.'
    ]
  },
  // ------------------------------------------------------------------ Reflections, rotations and shortest paths (ge-transform)
  {
    id: 'tp-kang-two-reflections',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'geometry', topicId: 'ge-transform', level: 'Warm-up', format: 'choice',
    title: 'Two mirrors in turn',
    prompt: 'The point P = (3, 5) is reflected in the line y = x. Its image is then reflected in the x-axis. What are the coordinates of the final point?',
    choices: ['(−5, 3)', '(−3, −5)', '(3, −5)', '(5, −3)', '(5, 3)'],
    answer: 3,
    hints: ['Reflecting in y = x swaps the two coordinates.', 'Reflecting in the x-axis changes the sign of the y-coordinate.'],
    solution: [
      'Reflecting in the line y = x swaps the coordinates, so (3, 5) goes to (5, 3).',
      'Reflecting in the x-axis keeps x and changes the sign of y, so (5, 3) goes to (5, −3).',
      'The final point is (5, −3). (Doing the reflections in the other order gives (−5, 3), so the order matters.)'
    ]
  },
  {
    id: 'tp-amc10-river-path',
    contest: 'amc', track: 'AMC 10', topic: 'geometry', topicId: 'ge-transform', level: 'Intermediate', format: 'choice',
    title: 'Via the river bank',
    prompt: 'Let A = (0, 3) and B = (12, 6). A path goes in a straight line from A to a point P on the x-axis, and then in a straight line from P to B. What is the shortest possible length of the path?',
    choices: ['√153', '15', '3 + 6√5', '18', '21'],
    answer: 1,
    hints: ['Reflect A in the x-axis. How does the length AP compare with the length from the image to P?'],
    solution: [
      'Let A′ = (0, −3) be the reflection of A in the x-axis. For any point P on the x-axis, AP = A′P, so the path has length A′P + PB.',
      'A′P + PB is at least the straight-line distance A′B, with equality when P lies on the segment A′B. A′B = √(12<sup>2</sup> + 9<sup>2</sup>) = √225 = 15.',
      'The segment A′B crosses the x-axis at P = (4, 0), so the length 15 is achieved. The shortest path has length 15. (√153 is the straight distance AB, which ignores the river; 3 + 6√5 goes straight down from A first.)'
    ]
  },
  {
    id: 'tp-aime-billiard-bounces',
    contest: 'aime', track: 'AIME', topic: 'geometry', topicId: 'ge-transform', level: 'Challenge', format: 'integer',
    title: 'Bounces before a corner',
    prompt: 'A billiard table is the rectangle with corners (0, 0), (7, 0), (7, 5) and (0, 5). A ball starts at the corner (0, 0) and is hit towards the point (3, 2). Whenever it hits a side it bounces off, with the angle of reflection equal to the angle of incidence, and it stops as soon as it reaches a corner. How many times does it bounce before it stops?',
    figure: {view: [-1.4, 8.4, -1, 6], equal: true, grid: true, ticks: 1, items: [{rect: [[0, 0], 7, 5], color: 'green', fill: true}, {vector: [[0, 0], [3, 2]], color: 'orange'}, {point: [0, 0], label: '$(0, 0)$', anchor: 'sw', color: 'yellow'}, {point: [3, 2], label: '$(3, 2)$', anchor: 'se', color: 'orange'}, {label: [7, 0], text: '$(7, 0)$', anchor: 'se'}, {label: [7, 5], text: '$(7, 5)$', anchor: 'ne'}, {label: [0, 5], text: '$(0, 5)$', anchor: 'nw'}]},
    answer: 27,
    hints: ['Instead of reflecting the ball, reflect the table. The ball then travels along the straight line y = 2x/3.', 'The ball reaches a corner when the line meets a point (7a, 5b) with a and b positive whole numbers.'],
    solution: [
      'Unfold the table: each time the ball would bounce, reflect the table in that side instead. The path becomes the straight line through (0, 0) in the direction (3, 2), that is, the points (3t, 2t). The copies of the table tile the plane, and their corners are the points (7a, 5b) with a and b whole numbers.',
      'The ball reaches a corner when 3t is a multiple of 7 and 2t is a multiple of 5. This first happens at t = 35, at the point (105, 70) = (7 × 15, 5 × 14).',
      'Before that, the line crosses the vertical lines x = 7, 14, …, 98 (14 of them) and the horizontal lines y = 5, 10, …, 65 (13 of them). It never crosses two at once, since that would be an earlier corner. Each crossing is one bounce.',
      'So the ball bounces 14 + 13 = 27 times. (It ends at the corner (7, 0), because 15 is odd and 14 is even.)'
    ]
  },
  // ------------------------------------------------------------------ Problem-solving strategies (pr-strategies)
  {
    id: 'tp-ukmtj-page-digits',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'combinatorics', topicId: 'pr-strategies', level: 'Warm-up', format: 'choice',
    title: 'Fifteen hundred digits',
    prompt: 'The pages of a book are numbered 1, 2, 3, … in order. Printing all the page numbers uses exactly 1500 digits. How many pages does the book have?',
    choices: ['500', '533', '536', '537', '750'],
    answer: 2,
    hints: ['Work out how many digits the one-digit and two-digit page numbers use.', 'Every page after page 99 uses three digits.'],
    solution: [
      'Pages 1 to 9 use 9 digits, and pages 10 to 99 use 90 × 2 = 180 digits, so the first 99 pages use 189 digits.',
      'That leaves 1500 − 189 = 1311 digits for three-digit page numbers, which is 1311 ÷ 3 = 437 pages, namely pages 100 to 536.',
      'So the book has 536 pages. (Dividing 1500 by 3 gives 500; treating pages 1 to 9 as using two digits each gives 533.)'
    ]
  },
  {
    id: 'tp-aus-difference-board',
    contest: 'australian', track: 'Australian AMC', topic: 'combinatorics', topicId: 'pr-strategies', level: 'Intermediate', format: 'choice',
    title: 'Differences on the board',
    prompt: 'The numbers 1, 2, 3, …, 10 are written on a board. A move consists of choosing two of the numbers, rubbing them out and writing down their positive difference (or 0 if they are equal). After nine moves only one number is left. Which of the following could it be?',
    choices: ['0', '6', '7', '10', '11'],
    answer: 2,
    hints: ['How does a move change the total of the numbers on the board? Is the change odd or even?', 'Can a number bigger than 10 ever appear?'],
    solution: [
      'Replacing a and b by their difference lowers the total by a + b − |a − b|, which is twice the smaller of the two numbers, so it is even. The parity of the total never changes. At the start the total is 1 + 2 + ⋯ + 10 = 55, which is odd, so the last number is odd. This rules out 0, 6 and 10.',
      'A difference is never larger than the bigger of the two numbers, so no number above 10 ever appears. This rules out 11.',
      'And 7 can happen: 10 − 8 = 2, 9 − 6 = 3, 5 − 4 = 1 and 3 − 2 = 1 leave 1, 1, 1, 2, 3, 7. Then 3 − 2 = 1 leaves 1, 1, 1, 1, 7; then 1 − 1 = 0 twice and 0 − 0 = 0 leave 0, 7; finally 7 − 0 = 7. The answer is 7.'
    ]
  },
  {
    id: 'tp-aime-tilted-squares',
    contest: 'aime', track: 'AIME', topic: 'combinatorics', topicId: 'pr-strategies', level: 'Challenge', format: 'integer',
    title: 'Squares, tilted too',
    prompt: 'A square array of 36 dots has 6 rows and 6 columns, with neighbouring dots 1 unit apart. How many squares have all four of their vertices among these dots? Tilted squares count as well as upright ones.',
    figure: {view: [-0.6, 5.6, -0.6, 5.6], equal: true, items: [{poly: [[0, 1], [2, 0], [3, 2], [1, 3]], color: 'blue', fill: true}, {poly: [[3, 3], [5, 3], [5, 5], [3, 5]], color: 'green', fill: true}, {point: [0, 0], color: 'white'}, {point: [0, 1], color: 'white'}, {point: [0, 2], color: 'white'}, {point: [0, 3], color: 'white'}, {point: [0, 4], color: 'white'}, {point: [0, 5], color: 'white'}, {point: [1, 0], color: 'white'}, {point: [1, 1], color: 'white'}, {point: [1, 2], color: 'white'}, {point: [1, 3], color: 'white'}, {point: [1, 4], color: 'white'}, {point: [1, 5], color: 'white'}, {point: [2, 0], color: 'white'}, {point: [2, 1], color: 'white'}, {point: [2, 2], color: 'white'}, {point: [2, 3], color: 'white'}, {point: [2, 4], color: 'white'}, {point: [2, 5], color: 'white'}, {point: [3, 0], color: 'white'}, {point: [3, 1], color: 'white'}, {point: [3, 2], color: 'white'}, {point: [3, 3], color: 'white'}, {point: [3, 4], color: 'white'}, {point: [3, 5], color: 'white'}, {point: [4, 0], color: 'white'}, {point: [4, 1], color: 'white'}, {point: [4, 2], color: 'white'}, {point: [4, 3], color: 'white'}, {point: [4, 4], color: 'white'}, {point: [4, 5], color: 'white'}, {point: [5, 0], color: 'white'}, {point: [5, 1], color: 'white'}, {point: [5, 2], color: 'white'}, {point: [5, 3], color: 'white'}, {point: [5, 4], color: 'white'}, {point: [5, 5], color: 'white'}]},
    answer: 105,
    hints: ['Try small cases. Draw a tilted square and the smallest upright square around it.', 'How many squares with vertices on the dots fit exactly inside an upright k × k square?'],
    solution: [
      'Every such square fits exactly inside a smallest upright square whose corners are dots: its vertices lie on the four sides of that upright square. If the upright square has side k, the vertices of the inner square sit the same distance j along each side, with j = 0, 1, …, k − 1 (j = 0 is the upright square itself). So each upright k × k square contains exactly k of our squares, and each of our squares is counted once.',
      'In a 6 × 6 array of dots there are (6 − k)<sup>2</sup> upright squares of side k, for k = 1 to 5.',
      'So the total is 1 × 25 + 2 × 16 + 3 × 9 + 4 × 4 + 5 × 1 = 25 + 32 + 27 + 16 + 5 = 105. (Counting only upright squares gives 25 + 16 + 9 + 4 + 1 = 55.)'
    ]
  }
];
