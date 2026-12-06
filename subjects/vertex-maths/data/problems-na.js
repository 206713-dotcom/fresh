// Vertex Maths v2 contest problems: number theory and algebra. Original problems in the style of each contest.
// Format and rules: tools/PROBLEMS.md. Check with: node tools/check-problems.mjs
export const PROBLEMS_NUMBER_ALGEBRA = [
  // ------------------------------------------------------------------ AMC 8
  {
    id: 'na-amc8-pencil-packs',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-factors', level: 'Warm-up', format: 'choice',
    title: 'Pencils and erasers',
    prompt: 'A teacher buys pencils in packs of 12 and erasers in packs of 18. She wants to end up with exactly as many pencils as erasers. What is the smallest total number of packs she can buy?',
    choices: ['5', '6', '10', '30', '36'],
    answer: 0,
    hints: ['The number of pencils must be a multiple of 12 and also a multiple of 18.', 'Find the smallest number that is a multiple of both.'],
    solution: [
      'The number of pencils equals the number of erasers, so it is a common multiple of 12 and 18. Fewer items means fewer packs, so we want the least common multiple.',
      'Since 12 = 2<sup>2</sup> × 3 and 18 = 2 × 3<sup>2</sup>, the least common multiple is 2<sup>2</sup> × 3<sup>2</sup> = 36.',
      'She needs 36 ÷ 12 = 3 packs of pencils and 36 ÷ 18 = 2 packs of erasers: 5 packs in all.'
    ]
  },
  {
    id: 'na-amc8-counting-ones',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-digits', level: 'Warm-up', format: 'choice',
    title: 'Printing the ones',
    prompt: 'The pages of a booklet are numbered from 1 to 120. How many times is the digit 1 printed?',
    choices: ['32', '40', '52', '53', '55'],
    answer: 3,
    hints: ['Count the 1s in the units place, the tens place and the hundreds place separately.', 'A page such as 111 contributes three 1s, not one.'],
    solution: [
      'Units place: the pages 1, 11, 21, …, 111 end in 1. That is 12 pages, so 12 ones.',
      'Tens place: the pages 10–19 and 110–119 have tens digit 1. That gives 20 ones.',
      'Hundreds place: every page from 100 to 120 starts with 1. That gives 21 ones.',
      'In total the digit 1 is printed 12 + 20 + 21 = 53 times. (Counting pages that contain a 1, rather than digits, gives 40.)'
    ]
  },
  {
    id: 'na-amc8-marble-ratio',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-ratios', level: 'Warm-up', format: 'choice',
    title: 'More red marbles',
    prompt: 'A bag holds red and blue marbles in the ratio 3 : 5. After 12 more red marbles are put in, the ratio of red to blue is 9 : 10. How many marbles are in the bag now?',
    choices: ['36', '40', '64', '76', '88'],
    answer: 3,
    hints: ['Call the numbers of red and blue marbles 3k and 5k. Which number does not change?', 'Write the new ratio as an equation in k.'],
    solution: [
      'Let the bag start with 3k red and 5k blue marbles. The blue marbles do not change, so (3k + 12) : 5k = 9 : 10.',
      'Cross-multiplying gives 10(3k + 12) = 45k, so 30k + 120 = 45k and k = 8.',
      'The bag started with 24 red and 40 blue marbles. Now it has 36 red and 40 blue, which is 76 marbles. (The original total was 64.)'
    ]
  },
  {
    id: 'na-amc8-coin-jar',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-equations', level: 'Warm-up', format: 'choice',
    title: 'Nickels and quarters',
    prompt: 'A jar holds 20 coins. Each coin is either a nickel (5 cents) or a quarter (25 cents), and the coins are worth 340 cents altogether. How many more quarters than nickels are in the jar?',
    choices: ['2', '4', '6', '8', '12'],
    answer: 1,
    hints: ['Imagine every coin were a nickel. How much value would be missing?', 'Swapping a nickel for a quarter adds 20 cents.'],
    solution: [
      'If all 20 coins were nickels they would be worth 100 cents, which is 240 cents short.',
      'Each nickel replaced by a quarter adds 20 cents, so there must be 240 ÷ 20 = 12 quarters and 8 nickels.',
      'Check: 12 × 25 + 8 × 5 = 300 + 40 = 340. There are 12 − 8 = 4 more quarters than nickels.'
    ]
  },
  {
    id: 'na-amc8-power-of-nine',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-exponents', level: 'Warm-up', format: 'choice',
    title: 'Three equal powers',
    prompt: 'If 3<sup>5</sup> + 3<sup>5</sup> + 3<sup>5</sup> = 9<sup>n</sup>, what is n?',
    choices: ['5/2', '3', '5', '6', '15'],
    answer: 1,
    hints: ['Adding three copies of the same number is the same as multiplying by 3.', 'Write 9 as a power of 3.'],
    solution: [
      'Three equal terms add to 3 × 3<sup>5</sup> = 3<sup>6</sup>.',
      'Since 9 = 3<sup>2</sup>, we have 9<sup>n</sup> = 3<sup>2n</sup>. So 2n = 6 and n = 3.',
      'The tempting answer 6 is the exponent of 3, not of 9.'
    ]
  },
  {
    id: 'na-amc8-repeating-year',
    contest: 'amc', track: 'AMC 8', topic: 'number', topicId: 'nt-sequences', level: 'Warm-up', format: 'choice',
    title: 'Writing 2026 forever',
    prompt: 'Zara writes the digits of 2026 over and over without spaces: 202620262026… What is the sum of the first 99 digits she writes?',
    choices: ['240', '242', '244', '248', '250'],
    answer: 2,
    hints: ['The digits repeat in blocks of four. What is the sum of one block?', 'How many complete blocks fit into 99 digits, and which digits are left over?'],
    solution: [
      'Each block 2, 0, 2, 6 has digit sum 10.',
      'Since 99 = 4 × 24 + 3, the first 99 digits are 24 complete blocks followed by the first three digits of a block: 2, 0, 2.',
      'The sum is 24 × 10 + 2 + 0 + 2 = 244.'
    ]
  },
  {
    id: 'na-amc8-two-distances',
    contest: 'amc', track: 'AMC 8', topic: 'algebra', topicId: 'al-absolute', level: 'Intermediate', format: 'choice',
    title: 'Two distances',
    prompt: 'How many integers x satisfy |x − 4| + |x + 2| = 6?',
    choices: ['2', '5', '6', '7', 'infinitely many'],
    answer: 3,
    hints: ['|x − 4| is the distance from x to 4 on the number line. What is |x + 2|?', 'The points −2 and 4 are 6 apart. Where can x be so that its two distances add to exactly 6?'],
    solution: [
      'On the number line, |x − 4| is the distance from x to 4 and |x + 2| is the distance from x to −2. These two points are 6 apart.',
      'If x lies between −2 and 4 (inclusive), the two distances add up to exactly 6. If x lies outside that interval, the sum is more than 6.',
      'So the solutions are the integers −2, −1, 0, 1, 2, 3, 4: there are 7 of them.'
    ]
  },
  // ------------------------------------------------------------------ AMC 10
  {
    id: 'na-amc10-thirty-zeros',
    contest: 'amc', track: 'AMC 10', topic: 'number', topicId: 'nt-factors', level: 'Challenge', format: 'choice',
    title: 'Exactly thirty zeros',
    prompt: 'For how many positive integers n does n! end in exactly 30 zeros?',
    choices: ['0', '1', '4', '5', '6'],
    answer: 0,
    hints: ['The number of trailing zeros of n! is the number of factors of 5 in n!.', 'Work out the count for n = 124 and for n = 125.'],
    solution: [
      'Trailing zeros come from factors of 10, and n! always has more factors of 2 than of 5. So n! ends in Z(n) = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ⋯ zeros.',
      'Z(n) never decreases, and it only changes when n passes a multiple of 5. We have Z(124) = 24 + 4 = 28, while Z(125) = 25 + 5 + 1 = 31.',
      'The jump at 125 is 3, because 125 = 5<sup>3</sup> contributes three factors of 5 at once. So Z(n) skips 29 and 30, and no n works. The answer is 0.'
    ]
  },
  {
    id: 'na-amc10-base-sum',
    contest: 'amc', track: 'AMC 10', topic: 'number', topicId: 'nt-bases', level: 'Warm-up', format: 'choice',
    title: 'Which base?',
    prompt: 'In base b, the addition 231 + 132 = 413 is correct. What is b?',
    choices: ['4', '5', '6', '7', '8'],
    answer: 1,
    hints: ['Add column by column, starting with the units. Where must a carry happen?'],
    solution: [
      'Units: 1 + 2 = 3, with no carry. Tens: 3 + 3 = 6, but the answer shows 1 in that column, so there was a carry: 6 = b + 1.',
      'Hence b = 5. Check the hundreds: 2 + 1 plus the carry 1 makes 4, as shown.',
      'Base 4 is impossible anyway, because the digit 4 appears. In algebra: 3b<sup>2</sup> + 6b + 3 = 4b<sup>2</sup> + b + 3 gives b<sup>2</sup> = 5b, so b = 5.'
    ]
  },
  {
    id: 'na-amc10-units-sum',
    contest: 'amc', track: 'AMC 10', topic: 'number', topicId: 'nt-modular', level: 'Warm-up', format: 'choice',
    title: 'Two units digits',
    prompt: 'What is the units digit of 3<sup>2026</sup> + 7<sup>2026</sup>?',
    choices: ['0', '2', '4', '6', '8'],
    answer: 4,
    hints: ['List the units digits of the first few powers of 3 and of 7. How long are the cycles?'],
    solution: [
      'The units digits of powers of 3 cycle 3, 9, 7, 1, and those of powers of 7 cycle 7, 9, 3, 1. Both cycles have length 4.',
      'Since 2026 = 4 × 506 + 2, both powers sit in the second position of their cycles, so each ends in 9.',
      'The sum ends in the units digit of 9 + 9 = 18, which is 8. (For odd exponents the two units digits do add to 10, which is why 0 is tempting.)'
    ]
  },
  {
    id: 'na-amc10-shifted-squares',
    contest: 'amc', track: 'AMC 10', topic: 'algebra', topicId: 'al-quadratics', level: 'Intermediate', format: 'choice',
    title: 'Squares plus one',
    prompt: 'The roots of x<sup>2</sup> − 7x + 3 = 0 are r and s. What is (r<sup>2</sup> + 1)(s<sup>2</sup> + 1)?',
    choices: ['44', '52', '53', '59', '65'],
    answer: 2,
    hints: ['Expand the product. Each part can be written using r + s and rs.', 'r<sup>2</sup> + s<sup>2</sup> = (r + s)<sup>2</sup> − 2rs.'],
    solution: [
      'By Viète’s relations, r + s = 7 and rs = 3.',
      'Expanding, (r<sup>2</sup> + 1)(s<sup>2</sup> + 1) = (rs)<sup>2</sup> + (r<sup>2</sup> + s<sup>2</sup>) + 1.',
      'Here (rs)<sup>2</sup> = 9 and r<sup>2</sup> + s<sup>2</sup> = 7<sup>2</sup> − 2 × 3 = 43. The product is 9 + 43 + 1 = 53.'
    ]
  },
  {
    id: 'na-amc10-floor-root',
    contest: 'amc', track: 'AMC 10', topic: 'algebra', topicId: 'al-absolute', level: 'Intermediate', format: 'choice',
    title: 'Divisible by its floor root',
    prompt: 'For how many integers n with 1 ≤ n ≤ 100 is n divisible by ⌊√n⌋?',
    choices: ['10', '19', '27', '28', '30'],
    answer: 3,
    hints: ['Group the integers by the value k = ⌊√n⌋. Which n give a particular k?', 'For a fixed k, n runs from k<sup>2</sup> to k<sup>2</sup> + 2k.'],
    solution: [
      'If ⌊√n⌋ = k then k<sup>2</sup> ≤ n ≤ (k + 1)<sup>2</sup> − 1 = k<sup>2</sup> + 2k.',
      'The multiples of k in this block are exactly k<sup>2</sup>, k<sup>2</sup> + k and k<sup>2</sup> + 2k, three numbers for every k from 1 to 9.',
      'For k = 10 the block is cut off at 100, and only n = 100 is included; it works.',
      'The total is 9 × 3 + 1 = 28.'
    ]
  },
  {
    id: 'na-amc10-stamp-pairs',
    contest: 'amc', track: 'AMC 10', topic: 'number', topicId: 'nt-diophantine', level: 'Intermediate', format: 'choice',
    title: 'Threes and fives',
    prompt: 'How many ordered pairs (x, y) of positive integers satisfy 3x + 5y = 200?',
    choices: ['11', '12', '13', '14', '15'],
    answer: 2,
    hints: ['For x to be an integer, 200 − 5y must be a multiple of 3. Which remainders can y have on division by 3?'],
    solution: [
      'We need 200 − 5y to be a positive multiple of 3. Since 200 ≡ 2 and 5y ≡ 2y (mod 3), we need 2y ≡ 2, that is y ≡ 1 (mod 3).',
      'Also 5y &lt; 200, so y ≤ 39. The possible values are y = 1, 4, 7, …, 37.',
      'That is (37 − 1)/3 + 1 = 13 values, each giving a positive x (from x = 65 down to x = 5). The answer is 13. Allowing x = 0 would wrongly add y = 40.'
    ]
  },
  {
    id: 'na-amc10-twentieth-sum',
    contest: 'amc', track: 'AMC 10', topic: 'algebra', topicId: 'al-sequences', level: 'Warm-up', format: 'choice',
    title: 'Twenty terms',
    prompt: 'In an arithmetic sequence the 5th term is 23 and the 12th term is 58. What is the sum of the first 20 terms?',
    choices: ['910', '960', '1010', '1060', '1110'],
    answer: 2,
    hints: ['From the 5th term to the 12th term is 7 steps of the common difference.', 'The sum of an arithmetic sequence is the number of terms times the average of the first and last terms.'],
    solution: [
      'Going from the 5th term to the 12th term adds 7 common differences, so 7d = 58 − 23 = 35 and d = 5.',
      'The first term is 23 − 4 × 5 = 3, and the 20th term is 3 + 19 × 5 = 98.',
      'The sum is 20 × (3 + 98)/2 = 1010. (Using 5 steps instead of 4 to reach the first term gives 910.)'
    ]
  },
  {
    id: 'na-amc10-log-product',
    contest: 'amc', track: 'AMC 10', topic: 'algebra', topicId: 'al-exponents', level: 'Intermediate', format: 'choice',
    title: 'A chain of powers',
    prompt: 'Real numbers a and b satisfy 2<sup>a</sup> = 3 and 3<sup>b</sup> = 16. What is ab?',
    choices: ['2', '3', '4', '6', '8'],
    answer: 2,
    hints: ['Raise both sides of 2<sup>a</sup> = 3 to the power b.'],
    solution: [
      'Raise the first equation to the power b: 2<sup>ab</sup> = (2<sup>a</sup>)<sup>b</sup> = 3<sup>b</sup> = 16.',
      'Since 16 = 2<sup>4</sup>, we get ab = 4.',
      'There is no need to find a or b themselves; they are irrational.'
    ]
  },
  // ------------------------------------------------------------------ AMC 12
  {
    id: 'na-amc12-complex-quotient',
    contest: 'amc', track: 'AMC 12', topic: 'algebra', topicId: 'al-complex', level: 'Warm-up', format: 'choice',
    title: 'A quotient of powers',
    prompt: 'Let i = √−1. What is (1 + i)<sup>20</sup> ÷ (1 − i)<sup>18</sup>?',
    choices: ['−2i', '−2', '−1', '2', '2i'],
    answer: 0,
    hints: ['Simplify (1 + i)/(1 − i) first.', 'Write the expression as ((1 + i)/(1 − i))<sup>18</sup> × (1 + i)<sup>2</sup>.'],
    solution: [
      'Multiply top and bottom by 1 + i: (1 + i)/(1 − i) = (1 + i)<sup>2</sup>/2 = 2i/2 = i.',
      'So the expression is ((1 + i)/(1 − i))<sup>18</sup> × (1 + i)<sup>2</sup> = i<sup>18</sup> × 2i.',
      'Since i<sup>18</sup> = i<sup>16</sup> × i<sup>2</sup> = −1, the value is −2i.'
    ]
  },
  {
    id: 'na-amc12-cubic-value',
    contest: 'amc', track: 'AMC 12', topic: 'algebra', topicId: 'al-polynomials', level: 'Intermediate', format: 'choice',
    title: 'Three points on a cubic',
    prompt: 'P(x) is a cubic polynomial with leading coefficient 1, and P(1) = 2, P(2) = 4, P(3) = 6. What is P(5)?',
    choices: ['10', '16', '24', '34', '58'],
    answer: 3,
    hints: ['The values look like 2x. Consider Q(x) = P(x) − 2x.', 'Q is a cubic with leading coefficient 1. What are its roots?'],
    solution: [
      'Let Q(x) = P(x) − 2x. Then Q(1) = Q(2) = Q(3) = 0, and Q is still a cubic with leading coefficient 1.',
      'A monic cubic with roots 1, 2 and 3 must be Q(x) = (x − 1)(x − 2)(x − 3).',
      'So P(5) = (4)(3)(2) + 2 × 5 = 24 + 10 = 34. Guessing P(x) = 2x gives 10, which ignores the fact that P is a cubic.'
    ]
  },
  {
    id: 'na-amc12-three-logs',
    contest: 'amc', track: 'AMC 12', topic: 'algebra', topicId: 'al-exponents', level: 'Warm-up', format: 'choice',
    title: 'Three bases',
    prompt: 'What positive real number x satisfies log<sub>2</sub> x + log<sub>4</sub> x + log<sub>8</sub> x = 11?',
    choices: ['8', '16', '32', '64', '128'],
    answer: 3,
    hints: ['Write every logarithm in base 2. How does log<sub>4</sub> x compare with log<sub>2</sub> x?'],
    solution: [
      'Since 4 = 2<sup>2</sup> and 8 = 2<sup>3</sup>, log<sub>4</sub> x = (log<sub>2</sub> x)/2 and log<sub>8</sub> x = (log<sub>2</sub> x)/3.',
      'Let L = log<sub>2</sub> x. Then L(1 + 1/2 + 1/3) = 11, so (11/6)L = 11 and L = 6.',
      'Therefore x = 2<sup>6</sup> = 64.'
    ]
  },
  {
    id: 'na-amc12-sevens',
    contest: 'amc', track: 'AMC 12', topic: 'number', topicId: 'nt-modular', level: 'Intermediate', format: 'choice',
    title: 'Divisible by seven',
    prompt: 'For how many integers n with 1 ≤ n ≤ 100 is n<sup>2</sup> + n + 1 divisible by 7?',
    choices: ['14', '15', '28', '29', '30'],
    answer: 3,
    hints: ['Whether 7 divides n<sup>2</sup> + n + 1 depends only on the remainder of n on division by 7. Try all seven remainders.'],
    solution: [
      'For n ≡ 0, 1, 2, 3, 4, 5, 6 (mod 7), n<sup>2</sup> + n + 1 is 1, 3, 7, 13, 21, 31, 43, which leave remainders 1, 3, 0, 6, 0, 3, 1.',
      'So 7 divides n<sup>2</sup> + n + 1 exactly when n ≡ 2 or n ≡ 4 (mod 7).',
      'From 1 to 100, n ≡ 2 gives 2, 9, …, 100 (15 numbers) and n ≡ 4 gives 4, 11, …, 95 (14 numbers). The total is 29.'
    ]
  },
  {
    id: 'na-amc12-reciprocal-swap',
    contest: 'amc', track: 'AMC 12', topic: 'algebra', topicId: 'al-functional', level: 'Intermediate', format: 'choice',
    title: 'Swap x for 1/x',
    prompt: 'A function f satisfies f(x) + 2f(1/x) = 3x for every nonzero real x. What is f(2)?',
    choices: ['−3', '−1', '1/2', '1', '2'],
    answer: 1,
    hints: ['Put x = 2 and then x = 1/2. You get two equations in f(2) and f(1/2).'],
    solution: [
      'With x = 2: f(2) + 2f(1/2) = 6. With x = 1/2: f(1/2) + 2f(2) = 3/2.',
      'Double the second equation, 2f(1/2) + 4f(2) = 3, and subtract the first: 3f(2) = −3.',
      'So f(2) = −1. In general f(x) = 2/x − x, which you can check satisfies the equation.'
    ]
  },
  {
    id: 'na-amc12-difference-sequence',
    contest: 'amc', track: 'AMC 12', topic: 'number', topicId: 'nt-sequences', level: 'Intermediate', format: 'choice',
    title: 'Subtract the one before',
    prompt: 'A sequence has a<sub>1</sub> = 4, a<sub>2</sub> = 9 and a<sub>n</sub> = a<sub>n−1</sub> − a<sub>n−2</sub> for n ≥ 3. What is the sum of the first 2026 terms?',
    choices: ['0', '5', '13', '14', '18'],
    answer: 3,
    hints: ['Write out the first eight terms. What do you notice?'],
    solution: [
      'The terms are 4, 9, 5, −4, −9, −5, 4, 9, … After six terms the first two values return, so the sequence repeats with period 6.',
      'One full period sums to 4 + 9 + 5 − 4 − 9 − 5 = 0.',
      'Since 2026 = 6 × 337 + 4, the sum is the sum of the first four terms: 4 + 9 + 5 − 4 = 14.'
    ]
  },
  {
    id: 'na-amc12-product-minimum',
    contest: 'amc', track: 'AMC 12', topic: 'algebra', topicId: 'al-inequalities', level: 'Challenge', format: 'choice',
    title: 'The smallest product',
    prompt: 'What is the minimum value of (x + 1/y)(y + 4/x) over all positive real numbers x and y?',
    choices: ['4', '5', '8', '9', '10'],
    answer: 3,
    hints: ['Expand the product first. The result depends only on xy.', 'For t &gt; 0, t + 4/t ≥ 4.'],
    solution: [
      'Expanding, (x + 1/y)(y + 4/x) = xy + 4 + 1 + 4/(xy) = t + 4/t + 5, where t = xy &gt; 0.',
      'By AM–GM, t + 4/t ≥ 2√4 = 4, with equality when t = 2. So the product is at least 9.',
      'Equality is reached, for example, at x = 2, y = 1: (2 + 1)(1 + 2) = 9. Applying AM–GM to each bracket separately gives only the weaker bound 8, which is never reached.'
    ]
  },
  {
    id: 'na-amc12-square-hunt',
    contest: 'amc', track: 'AMC 12', topic: 'number', topicId: 'nt-olympiad', level: 'Challenge', format: 'choice',
    title: 'When is it a square?',
    prompt: 'What is the sum of all positive integers n for which n<sup>2</sup> + 12n − 1964 is a perfect square?',
    choices: ['495', '1017', '1056', '1092', '2112'],
    answer: 2,
    hints: ['Complete the square: n<sup>2</sup> + 12n − 1964 = (n + 6)<sup>2</sup> − 2000.', 'If this equals m<sup>2</sup>, factorise a difference of two squares.'],
    solution: [
      'Suppose n<sup>2</sup> + 12n − 1964 = m<sup>2</sup> with m ≥ 0. Then (n + 6)<sup>2</sup> − m<sup>2</sup> = 2000, so (n + 6 − m)(n + 6 + m) = 2000. Since 2000 is not a square, m &gt; 0.',
      'The two factors are positive, differ by 2m and so have the same parity. Their product is even, so both are even: write them as 2a and 2b with ab = 500 and a &lt; b. Then n + 6 = a + b.',
      'The pairs (a, b) are (1, 500), (2, 250), (4, 125), (5, 100), (10, 50) and (20, 25), giving n + 6 = 501, 252, 129, 105, 60, 45 and n = 495, 246, 123, 99, 54, 39.',
      'Their sum is 1092 − 6 × 6 = 1056. (Forgetting to subtract the 6s gives 1092.)'
    ]
  },
  // ------------------------------------------------------------------ UKMT Junior
  {
    id: 'na-ukmt-j-six-factors',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-factors', level: 'Warm-up', format: 'choice',
    title: 'Exactly six factors',
    prompt: 'Which of these numbers has exactly six factors?',
    choices: ['16', '20', '30', '36', '49'],
    answer: 1,
    hints: ['List the factors in pairs that multiply to the number.'],
    solution: [
      'The factors of 20 are 1, 2, 4, 5, 10 and 20: six of them.',
      'For the others: 16 has 1, 2, 4, 8, 16 (five); 30 has eight; 36 has nine; 49 has 1, 7, 49 (three).',
      'Square numbers always have an odd number of factors, because one factor pairs with itself. So 16, 36 and 49 could be ruled out straight away.'
    ]
  },
  {
    id: 'na-ukmt-j-forty-five',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'number', topicId: 'nt-digits', level: 'Intermediate', format: 'choice',
    title: 'A multiple of 45',
    prompt: 'The four-digit number 3<i>p</i>7<i>q</i>, where p and q are digits, is a multiple of 45. What is the largest such number?',
    choices: ['3375', '3675', '3870', '3875', '3975'],
    answer: 2,
    hints: ['45 = 5 × 9. What does each of these tell you about the digits?'],
    solution: [
      'A multiple of 45 is a multiple of both 5 and 9. So q is 0 or 5, and the digit sum 3 + p + 7 + q = 10 + p + q is a multiple of 9.',
      'If q = 0 then p + 10 is a multiple of 9, so p = 8, giving 3870. If q = 5 then p + 15 is a multiple of 9, so p = 3, giving 3375.',
      'The larger is 3870.'
    ]
  },
  {
    id: 'na-ukmt-j-baking-ratio',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'algebra', topicId: 'al-ratios', level: 'Warm-up', format: 'choice',
    title: 'Flour, sugar and butter',
    prompt: 'In a recipe the ratio of flour to sugar is 5 : 2 and the ratio of sugar to butter is 3 : 4. What is the ratio of flour to butter?',
    choices: ['5 : 4', '8 : 15', '10 : 3', '15 : 8', '7 : 5'],
    answer: 3,
    hints: ['Rewrite both ratios so that the amount of sugar is the same number in each.'],
    solution: [
      'Make the sugar a common number. Multiply 5 : 2 by 3 to get 15 : 6, and multiply 3 : 4 by 2 to get 6 : 8.',
      'Now flour : sugar : butter = 15 : 6 : 8.',
      'So flour : butter = 15 : 8.'
    ]
  },
  {
    id: 'na-ukmt-j-sweet-shares',
    contest: 'ukmt', track: 'UKMT Junior', topic: 'algebra', topicId: 'al-equations', level: 'Warm-up', format: 'choice',
    title: 'Sharing the sweets',
    prompt: 'Ali, Ben and Cat share 66 sweets. Ali has twice as many as Ben, and Cat has 6 more than Ali. How many sweets does Cat have?',
    choices: ['12', '21', '24', '30', '36'],
    answer: 3,
    hints: ['Let Ben have b sweets. Write Ali’s and Cat’s shares in terms of b.'],
    solution: [
      'If Ben has b sweets, Ali has 2b and Cat has 2b + 6.',
      'Then b + 2b + 2b + 6 = 66, so 5b = 60 and b = 12.',
      'Cat has 2 × 12 + 6 = 30 sweets. Check: 12 + 24 + 30 = 66.'
    ]
  },
  // ------------------------------------------------------------------ UKMT Intermediate
  {
    id: 'na-ukmt-i-self-powers',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'number', topicId: 'nt-modular', level: 'Intermediate', format: 'choice',
    title: 'Each number to its own power',
    prompt: 'What is the units digit of 1<sup>1</sup> + 2<sup>2</sup> + 3<sup>3</sup> + ⋯ + 10<sup>10</sup>?',
    choices: ['1', '3', '5', '7', '9'],
    answer: 3,
    hints: ['Only the units digit of each term matters. Units digits of powers repeat in cycles of length at most 4.'],
    solution: [
      'Find the units digit of each term: 1<sup>1</sup> → 1, 2<sup>2</sup> → 4, 3<sup>3</sup> = 27 → 7, 4<sup>4</sup> = 256 → 6, 5<sup>5</sup> → 5.',
      'Powers of 6 always end in 6. Powers of 7 end 7, 9, 3, 1, so 7<sup>7</sup> ends in 3. Powers of 8 end 8, 4, 2, 6, so 8<sup>8</sup> ends in 6. Odd powers of 9 end in 9, and 10<sup>10</sup> ends in 0.',
      'The units digits add to 1 + 4 + 7 + 6 + 5 + 6 + 3 + 6 + 9 + 0 = 47, so the units digit is 7.'
    ]
  },
  {
    id: 'na-ukmt-i-power-fraction',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'algebra', topicId: 'al-exponents', level: 'Warm-up', format: 'choice',
    title: 'Huge powers, small answer',
    prompt: 'What is the value of (3<sup>2026</sup> + 3<sup>2024</sup>) ÷ (3<sup>2025</sup> − 3<sup>2023</sup>)?',
    choices: ['5/4', '3', '15/4', '4', '15/2'],
    answer: 2,
    hints: ['Take out the largest common power of 3 from the top and from the bottom.'],
    solution: [
      'The numerator is 3<sup>2024</sup>(3<sup>2</sup> + 1) = 10 × 3<sup>2024</sup>.',
      'The denominator is 3<sup>2023</sup>(3<sup>2</sup> − 1) = 8 × 3<sup>2023</sup>.',
      'The quotient is (10 × 3)/8 = 15/4. Forgetting that 3<sup>2024</sup> ÷ 3<sup>2023</sup> = 3 gives 5/4.'
    ]
  },
  {
    id: 'na-ukmt-i-halve-or-add',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'number', topicId: 'nt-sequences', level: 'Intermediate', format: 'choice',
    title: 'Halve it or add five',
    prompt: 'The first term of a sequence is 2026. After that, each term is half of the previous term if the previous term is even, and 5 more than the previous term if it is odd. What is the 100th term?',
    choices: ['2', '3', '4', '6', '8'],
    answer: 4,
    hints: ['Write out terms until a number repeats.'],
    solution: [
      'The sequence begins 2026, 1013, 1018, 509, 514, 257, 262, 131, 136, 68, 34, 17, 22, 11, 16, 8, 4, 2, 1. So the 19th term is 1.',
      'After that it cycles: 1, 6, 3, 8, 4, 2, 1, … The cycle 1, 6, 3, 8, 4, 2 has length 6, starting at term 19.',
      'Term 100 is 100 − 19 = 81 places after term 19. Since 81 = 6 × 13 + 3, it is 3 places into the cycle after 1, namely 8.'
    ]
  },
  {
    id: 'na-ukmt-i-integer-roots',
    contest: 'ukmt', track: 'UKMT Intermediate', topic: 'algebra', topicId: 'al-quadratics', level: 'Intermediate', format: 'choice',
    title: 'Whole-number roots',
    prompt: 'For how many integers k does the equation x<sup>2</sup> + kx + 12 = 0 have two integer solutions (not necessarily different)?',
    choices: ['3', '4', '6', '8', '12'],
    answer: 2,
    hints: ['If the solutions are r and s, then x<sup>2</sup> + kx + 12 = (x − r)(x − s). What are rs and r + s?'],
    solution: [
      'If the integer roots are r and s, then rs = 12 and r + s = −k.',
      'The unordered pairs with product 12 are {1, 12}, {2, 6}, {3, 4} and their negatives {−1, −12}, {−2, −6}, {−3, −4}. No pair has equal entries, because 12 is not a square.',
      'Their sums are ±13, ±8 and ±7, all different. So there are 6 values of k. Forgetting the negative pairs gives 3.'
    ]
  },
  // ------------------------------------------------------------------ UKMT Senior
  {
    id: 'na-ukmt-s-square-gap',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'number', topicId: 'nt-diophantine', level: 'Intermediate', format: 'choice',
    title: 'A gap between squares',
    prompt: 'How many pairs (m, n) of positive integers satisfy m<sup>2</sup> − n<sup>2</sup> = 2025?',
    choices: ['0', '7', '8', '14', '15'],
    answer: 1,
    hints: ['Factorise the left-hand side.', 'How many ways can 2025 be written as a product de with d &lt; e?'],
    solution: [
      'Write (m − n)(m + n) = 2025 and put d = m − n, e = m + n. Then d &lt; e (since n &gt; 0) and de = 2025.',
      'Because 2025 is odd, d and e are both odd, so m = (d + e)/2 and n = (e − d)/2 are positive integers. Each factorisation gives exactly one pair.',
      '2025 = 3<sup>4</sup> × 5<sup>2</sup> has (4 + 1)(2 + 1) = 15 divisors. One factorisation is 45 × 45, which would give n = 0. The other 14 divisors pair up into 7 factorisations with d &lt; e, so there are 7 pairs.'
    ]
  },
  {
    id: 'na-ukmt-s-floor-quadratic',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'algebra', topicId: 'al-absolute', level: 'Challenge', format: 'choice',
    title: 'A quadratic with a floor',
    prompt: 'How many real numbers x satisfy x<sup>2</sup> − 5⌊x⌋ + 4 = 0? (Here ⌊x⌋ is the greatest integer less than or equal to x.)',
    choices: ['1', '2', '3', '4', '6'],
    answer: 3,
    hints: ['Let n = ⌊x⌋. Then x<sup>2</sup> = 5n − 4, and n ≤ x &lt; n + 1.', 'Show that x must be positive, then square the inequality n ≤ x &lt; n + 1.'],
    solution: [
      'Let n = ⌊x⌋, so x<sup>2</sup> = 5n − 4. This needs 5n − 4 ≥ 0, so n ≥ 1, and then x ≥ n ≥ 1 is positive, with x = √(5n − 4).',
      'Squaring n ≤ x &lt; n + 1 gives n<sup>2</sup> ≤ 5n − 4 &lt; n<sup>2</sup> + 2n + 1. The left inequality is (n − 1)(n − 4) ≤ 0, so 1 ≤ n ≤ 4. The right one, n<sup>2</sup> − 3n + 5 &gt; 0, always holds.',
      'Each n = 1, 2, 3, 4 gives a solution: x = 1, √6, √11 and 4. Indeed ⌊√6⌋ = 2 and ⌊√11⌋ = 3. So there are 4 solutions; the two integer ones are easy to spot, the other two are not.'
    ]
  },
  {
    id: 'na-ukmt-s-two-remainders',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'algebra', topicId: 'al-polynomials', level: 'Intermediate', format: 'choice',
    title: 'Two remainders make one',
    prompt: 'When the polynomial P(x) is divided by x − 1 the remainder is 3, and when it is divided by x − 2 the remainder is 5. What is the remainder when P(x) is divided by (x − 1)(x − 2)?',
    choices: ['x + 2', '2x + 1', '2x + 3', '3x + 5', '8'],
    answer: 1,
    hints: ['By the remainder theorem, P(1) = 3 and P(2) = 5.', 'The remainder on dividing by a quadratic has the form ax + b.'],
    solution: [
      'Write P(x) = (x − 1)(x − 2)Q(x) + ax + b, since the remainder has degree less than 2.',
      'Putting x = 1 gives a + b = P(1) = 3. Putting x = 2 gives 2a + b = P(2) = 5.',
      'Subtracting, a = 2 and b = 1. The remainder is 2x + 1.'
    ]
  },
  {
    id: 'na-ukmt-s-largest-power',
    contest: 'ukmt', track: 'UKMT Senior', topic: 'algebra', topicId: 'al-exponents', level: 'Intermediate', format: 'choice',
    title: 'The biggest power',
    prompt: 'Which of these is the largest?',
    choices: ['2<sup>700</sup>', '3<sup>400</sup>', '5<sup>300</sup>', '6<sup>200</sup>', '11<sup>200</sup>'],
    answer: 0,
    hints: ['Every exponent is a multiple of 100. Write each number as something to the power 100.'],
    solution: [
      'Write each as a hundredth power: 2<sup>700</sup> = 128<sup>100</sup>, 3<sup>400</sup> = 81<sup>100</sup>, 5<sup>300</sup> = 125<sup>100</sup>, 6<sup>200</sup> = 36<sup>100</sup> and 11<sup>200</sup> = 121<sup>100</sup>.',
      'Raising to the power 100 keeps the order of positive numbers, so we just compare 128, 81, 125, 36 and 121.',
      'The largest is 128<sup>100</sup> = 2<sup>700</sup>, though 5<sup>300</sup> is a close second.'
    ]
  },
  // ------------------------------------------------------------------ Math Kangaroo
  {
    id: 'na-kangaroo-race-pace',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'algebra', topicId: 'al-ratios', level: 'Intermediate', format: 'choice',
    title: 'Kangaroo against wallaby',
    prompt: 'A kangaroo makes 3 jumps in the time a wallaby makes 5 jumps. But 2 kangaroo jumps cover the same distance as 7 wallaby jumps. What is the ratio of the kangaroo’s speed to the wallaby’s speed?',
    choices: ['3 : 5', '6 : 7', '10 : 21', '15 : 14', '21 : 10'],
    answer: 4,
    hints: ['Measure every distance in wallaby jumps. How far does one kangaroo jump go?'],
    solution: [
      'One kangaroo jump covers 7/2 wallaby jumps.',
      'In the time the wallaby makes 5 jumps, the kangaroo makes 3 jumps, covering 3 × 7/2 = 21/2 wallaby jumps.',
      'So the speeds are in the ratio 21/2 : 5 = 21 : 10. Using only the jump rates gives 3 : 5, which ignores the jump lengths.'
    ]
  },
  {
    id: 'na-kangaroo-six-numbers',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'algebra', topicId: 'al-equations', level: 'Warm-up', format: 'choice',
    title: 'Each the sum of two',
    prompt: 'In a list of six numbers, each number from the third onwards is the sum of the two numbers just before it. The third number is 7 and the sixth number is 31. What is the first number?',
    choices: ['1', '2', '3', '4', '5'],
    answer: 1,
    hints: ['Call the first two numbers a and b. Write the third to sixth numbers in terms of a and b.'],
    solution: [
      'With first two numbers a and b, the list is a, b, a + b, a + 2b, 2a + 3b, 3a + 5b.',
      'So a + b = 7 and 3a + 5b = 31. Then 3(a + b) = 21, so 2b = 10 and b = 5, a = 2.',
      'Check: 2, 5, 7, 12, 19, 31. The first number is 2.'
    ]
  },
  {
    id: 'na-kangaroo-digit-product',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'number', topicId: 'nt-digits', level: 'Intermediate', format: 'choice',
    title: 'Digits that multiply to 24',
    prompt: 'How many three-digit numbers have three different digits whose product is 24?',
    choices: ['6', '12', '18', '21', '24'],
    answer: 2,
    hints: ['First find the sets of three different digits with product 24. Then count the orders.'],
    solution: [
      'Three different digits with product 24 must avoid 0. The possible sets are {1, 3, 8}, {1, 4, 6} and {2, 3, 4}. ({2, 2, 6} repeats a digit, so it is not allowed.)',
      'Each set of three different digits can be arranged in 3 × 2 × 1 = 6 orders, and none starts with 0.',
      'So there are 3 × 6 = 18 numbers. Including {2, 2, 6} by mistake would add 3 more, giving 21.'
    ]
  },
  {
    id: 'na-kangaroo-stepping-stones',
    contest: 'kangaroo', track: 'Math Kangaroo', topic: 'number', topicId: 'nt-modular', level: 'Intermediate', format: 'choice',
    title: 'Hopping round the ring',
    prompt: 'Seven stones, numbered 0 to 6, are placed clockwise in a circle. A kangaroo starts on stone 0. On its first jump it moves 1 stone clockwise, on its second jump 2 stones, on its third jump 3 stones, and so on. On which stone does it land after its 100th jump?',
    figure: {view: [-4, 4, -4, 4], equal: true, items: [{circle: [[0, 3], 0.62], color: 'yellow', fill: true}, {label: [0, 3], text: '$0$', anchor: 'c', color: 'yellow'}, {circle: [[2.345, 1.87], 0.62], color: 'blue', fill: true}, {label: [2.345, 1.87], text: '$1$', anchor: 'c', color: 'white'}, {circle: [[2.925, -0.668], 0.62], color: 'blue', fill: true}, {label: [2.925, -0.668], text: '$2$', anchor: 'c', color: 'white'}, {circle: [[1.302, -2.703], 0.62], color: 'blue', fill: true}, {label: [1.302, -2.703], text: '$3$', anchor: 'c', color: 'white'}, {circle: [[-1.302, -2.703], 0.62], color: 'blue', fill: true}, {label: [-1.302, -2.703], text: '$4$', anchor: 'c', color: 'white'}, {circle: [[-2.925, -0.668], 0.62], color: 'blue', fill: true}, {label: [-2.925, -0.668], text: '$5$', anchor: 'c', color: 'white'}, {circle: [[-2.345, 1.87], 0.62], color: 'blue', fill: true}, {label: [-2.345, 1.87], text: '$6$', anchor: 'c', color: 'white'}]},
    choices: ['0', '2', '3', '4', '5'],
    answer: 2,
    hints: ['After 100 jumps it has moved 1 + 2 + ⋯ + 100 stones in total. Only the remainder on division by 7 matters.'],
    solution: [
      'In total the kangaroo moves 1 + 2 + ⋯ + 100 = 100 × 101/2 = 5050 stones clockwise.',
      'Every 7 stones it is back where it started, so only 5050 mod 7 matters. Since 7 × 721 = 5047, the remainder is 3.',
      'The kangaroo lands on stone 3. (Using 100 mod 7 = 2 forgets that the jumps get longer.)'
    ]
  },
  // ------------------------------------------------------------------ Euclid
  {
    id: 'na-euclid-power-gap',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-exponents', level: 'Warm-up', format: 'integer',
    title: 'A gap of 112',
    prompt: 'Determine the real number x for which 2<sup>x + 3</sup> − 2<sup>x</sup> = 112.',
    answer: 4,
    hints: ['Factor out 2<sup>x</sup>.'],
    solution: [
      'Since 2<sup>x + 3</sup> = 8 × 2<sup>x</sup>, the left-hand side is 8 × 2<sup>x</sup> − 2<sup>x</sup> = 7 × 2<sup>x</sup>.',
      'So 7 × 2<sup>x</sup> = 112, which gives 2<sup>x</sup> = 16 and x = 4.'
    ]
  },
  {
    id: 'na-euclid-touching-parabola',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-quadratics', level: 'Warm-up', format: 'integer',
    title: 'Touching the axis',
    prompt: 'The parabola y = x<sup>2</sup> − 2kx + k + 6 meets the x-axis at exactly one point. If k &gt; 0, determine k.',
    answer: 3,
    hints: ['Exactly one meeting point means the quadratic x<sup>2</sup> − 2kx + k + 6 = 0 has a repeated root.'],
    solution: [
      'The parabola touches the x-axis exactly once when the discriminant of x<sup>2</sup> − 2kx + (k + 6) is zero.',
      'That discriminant is 4k<sup>2</sup> − 4(k + 6), so k<sup>2</sup> − k − 6 = 0, that is (k − 3)(k + 2) = 0.',
      'Since k &gt; 0, k = 3. (Then y = x<sup>2</sup> − 6x + 9 = (x − 3)<sup>2</sup>, which touches the axis at x = 3.)'
    ]
  },
  {
    id: 'na-euclid-geometric-three',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-sequences', level: 'Intermediate', format: 'exact',
    title: 'Three in geometric sequence',
    prompt: 'The real numbers a, b, c form a geometric sequence, in that order, with common ratio r &lt; 1. Also a + b + c = 26 and abc = 216. Determine r.',
    answer: {type: 'number', value: 1 / 3, exact: true},
    hints: ['Write the terms as b/r, b, br. What is their product?'],
    solution: [
      'Write the terms as b/r, b and br. Their product is b<sup>3</sup> = 216, so b = 6.',
      'Then a + c = 20 and ac = b<sup>2</sup> = 36, so a and c are the roots of t<sup>2</sup> − 20t + 36 = 0, namely 2 and 18.',
      'The sequence is 2, 6, 18 (ratio 3) or 18, 6, 2 (ratio 1/3). Since r &lt; 1, r = 1/3.'
    ]
  },
  {
    id: 'na-euclid-shifted-product',
    contest: 'euclid', track: 'Euclid', topic: 'number', topicId: 'nt-diophantine', level: 'Intermediate', format: 'integer',
    title: 'Factor by grouping',
    prompt: 'The positive integers a and b satisfy ab − 3a − 4b = 0. Determine the largest possible value of a + b.',
    answer: 20,
    hints: ['Add a constant to both sides so that the left-hand side factorises as (a − 4)(b − 3).'],
    solution: [
      'Adding 12 to both sides gives ab − 3a − 4b + 12 = 12, that is (a − 4)(b − 3) = 12.',
      'Since a ≥ 1 and b ≥ 1, the factors satisfy a − 4 ≥ −3 and b − 3 ≥ −2. If both were negative their product would be at most 3 × 2 = 6, so both are positive.',
      'The positive factor pairs (a − 4, b − 3) are (1, 12), (2, 6), (3, 4), (4, 3), (6, 2), (12, 1), giving a + b = 20, 15, 14, 14, 15, 20.',
      'The largest value is 20, from (a, b) = (5, 15) or (16, 4).'
    ]
  },
  {
    id: 'na-euclid-nested-roots',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-quadratics', level: 'Intermediate', format: 'exact',
    title: 'Square roots inside square roots',
    prompt: 'Determine the exact value of √(11 + 6√2) − √(11 − 6√2).',
    answer: {type: 'expr', value: '2sqrt(2)', vars: []},
    hints: ['Try to write 11 + 6√2 as (m + n√2)<sup>2</sup> for integers m and n.'],
    solution: [
      'We look for (m + n√2)<sup>2</sup> = m<sup>2</sup> + 2n<sup>2</sup> + 2mn√2 = 11 + 6√2. So mn = 3 and m<sup>2</sup> + 2n<sup>2</sup> = 11, which m = 3, n = 1 satisfies.',
      'Hence √(11 + 6√2) = 3 + √2. Similarly 11 − 6√2 = (3 − √2)<sup>2</sup>, and 3 − √2 &gt; 0, so √(11 − 6√2) = 3 − √2.',
      'The difference is (3 + √2) − (3 − √2) = 2√2.'
    ]
  },
  {
    id: 'na-euclid-log-exponent',
    contest: 'euclid', track: 'Euclid', topic: 'algebra', topicId: 'al-exponents', level: 'Challenge', format: 'integer',
    title: 'A logarithm in the exponent',
    prompt: 'Determine the product of all positive real numbers x for which x<sup>log<sub>2</sub> x</sup> = 8x<sup>2</sup>.',
    answer: 4,
    hints: ['Take log<sub>2</sub> of both sides and let L = log<sub>2</sub> x.'],
    solution: [
      'Take base-2 logarithms of both sides (both are positive): (log<sub>2</sub> x)(log<sub>2</sub> x) = 3 + 2 log<sub>2</sub> x.',
      'With L = log<sub>2</sub> x this is L<sup>2</sup> − 2L − 3 = 0, so (L − 3)(L + 1) = 0 and L = 3 or L = −1.',
      'So x = 8 or x = 1/2. Both check: 8<sup>3</sup> = 512 = 8 × 64, and (1/2)<sup>−1</sup> = 2 = 8 × 1/4. The product is 8 × 1/2 = 4.',
      'In fact the product of the roots is 2<sup>L<sub>1</sub> + L<sub>2</sub></sup> = 2<sup>2</sup>, using the sum of the roots of the quadratic in L.'
    ]
  },
  // ------------------------------------------------------------------ Australian AMC
  {
    id: 'na-aus-jug-pour',
    contest: 'australian', track: 'Australian AMC', topic: 'algebra', topicId: 'al-ratios', level: 'Warm-up', format: 'choice',
    title: 'Pouring from the jug',
    prompt: 'A jug is three-quarters full of water. After 600 mL is poured out, the jug is one-third full. How much water does the full jug hold?',
    choices: ['800 mL', '1200 mL', '1440 mL', '1600 mL', '1800 mL'],
    answer: 2,
    hints: ['What fraction of the jug is 600 mL?'],
    solution: [
      'The water poured out is 3/4 − 1/3 = 9/12 − 4/12 = 5/12 of the jug.',
      'So 5/12 of the capacity is 600 mL, one twelfth is 120 mL, and the full jug holds 12 × 120 = 1440 mL.',
      'Treating 600 mL as one third of the jug gives 1800 mL, and treating it as three quarters gives 800 mL.'
    ]
  },
  {
    id: 'na-aus-consecutive-sums',
    contest: 'australian', track: 'Australian AMC', topic: 'number', topicId: 'nt-factors', level: 'Challenge', format: 'integer',
    title: 'Runs of consecutive numbers',
    prompt: 'In how many ways can 2025 be written as the sum of two or more consecutive positive integers? (For example, 2025 = 1012 + 1013 is one way.)',
    answer: 14,
    hints: ['A run of k consecutive integers starting at a has sum k(2a + k − 1)/2.', 'Of the two numbers k and 2a + k − 1, one is odd and one is even.'],
    solution: [
      'A run of k consecutive positive integers starting at a has sum k(2a + k − 1)/2. So we need k(2a + k − 1) = 4050 with k ≥ 2 and a ≥ 1.',
      'The factors k and 2a + k − 1 have opposite parity (their difference 2a − 1 is odd), and 2a + k − 1 &gt; k. Conversely, any way of writing 4050 = uv with u &lt; v of opposite parity gives a run, with k = u and a = (v − u + 1)/2.',
      'Since 4050 = 2 × 2025, each such pair has exactly one odd member, and that member is an odd divisor of 2025. Each odd divisor d gives one pair, {d, 4050/d}, so the number of runs (including the single-term run 2025 itself) equals the number of divisors of 2025 = 3<sup>4</sup> × 5<sup>2</sup>, which is 5 × 3 = 15.',
      'Removing the run with one term leaves 14 ways.'
    ]
  },
  {
    id: 'na-aus-even-fibonacci',
    contest: 'australian', track: 'Australian AMC', topic: 'number', topicId: 'nt-sequences', level: 'Intermediate', format: 'choice',
    title: 'Even Fibonacci numbers',
    prompt: 'The sequence 1, 1, 2, 3, 5, 8, 13, … starts with two 1s, and each later term is the sum of the two before it. How many of the first 100 terms are even?',
    choices: ['25', '32', '33', '34', '50'],
    answer: 2,
    hints: ['Write down only whether each term is odd or even. What pattern appears?'],
    solution: [
      'Odd + odd = even, odd + even = odd, even + odd = odd. So the parities go odd, odd, even, odd, odd, even, … repeating every three terms.',
      'The even terms are exactly the 3rd, 6th, 9th, … terms.',
      'Among the first 100 terms these are terms 3, 6, …, 99, which is 33 terms.'
    ]
  },
  // ------------------------------------------------------------------ AIME
  {
    id: 'na-aime-divisor-shift',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-factors', level: 'Intermediate', format: 'integer',
    title: 'Divide by n + 12',
    prompt: 'Find the sum of all positive integers n such that n + 12 divides n<sup>2</sup> + 100.',
    answer: 391,
    hints: ['Divide n<sup>2</sup> + 100 by n + 12. The remainder does not depend on n.'],
    solution: [
      'Since n<sup>2</sup> − 144 = (n − 12)(n + 12), we have n<sup>2</sup> + 100 = (n − 12)(n + 12) + 244.',
      'So n + 12 divides n<sup>2</sup> + 100 exactly when n + 12 divides 244 = 2<sup>2</sup> × 61.',
      'The divisors of 244 are 1, 2, 4, 61, 122 and 244. Since n + 12 ≥ 13, we need n + 12 = 61, 122 or 244, giving n = 49, 110 and 232.',
      'Their sum is 49 + 110 + 232 = 391.'
    ]
  },
  {
    id: 'na-aime-digit-product',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-digits', level: 'Challenge', format: 'integer',
    title: 'Digits that multiply to 3600',
    prompt: 'Let N be the smallest positive integer whose digits have product 3600. Find the remainder when N is divided by 1000.',
    answer: 589,
    hints: ['3600 = 2<sup>4</sup> × 3<sup>2</sup> × 5<sup>2</sup>. Which digits must appear?', 'First make the number of digits as small as possible, then make the leading digits small.'],
    solution: [
      'We have 3600 = 2<sup>4</sup> × 3<sup>2</sup> × 5<sup>2</sup>. The only digit divisible by 5 is 5, so there are exactly two 5s, and the other digits multiply to 144.',
      'Two digits multiply to at most 81 &lt; 144, so at least three more digits are needed, and N has at least five digits. A smaller number of digits always gives a smaller number, so N has exactly five digits.',
      'With five digits, the other three digits multiply to 144, and none can be 1 (the remaining two would multiply to 144). The options are {2, 8, 9}, {3, 6, 8}, {4, 4, 9} and {4, 6, 6}. The smallest possible leading digit is 2, from {2, 8, 9}.',
      'Arranging 2, 5, 5, 8, 9 in increasing order gives N = 25589. The remainder on division by 1000 is 589.'
    ]
  },
  {
    id: 'na-aime-reversed-bases',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-bases', level: 'Intermediate', format: 'integer',
    title: 'Reversed in another base',
    prompt: 'A positive integer N has a three-digit representation <i>abc</i> in base 7, and its three-digit representation in base 11 is <i>cba</i>, with the same digits in reverse order. Find the sum of all such N.',
    answer: 437,
    hints: ['Set 49a + 7b + c = 121c + 11b + a and simplify.', 'Remember that every digit is at most 6, and neither a nor c is 0.'],
    solution: [
      'We need 49a + 7b + c = 121c + 11b + a, that is 48a = 4b + 120c, or 12a = b + 30c. The digits satisfy 1 ≤ a, c ≤ 6 and 0 ≤ b ≤ 6.',
      'Since 0 ≤ b ≤ 6, 12a lies between 30c and 30c + 6. For c = 1: 12a is 30 to 36, so a = 3 and b = 6. For c = 2: 12a is 60 to 66, so a = 5 and b = 0. For c ≥ 3, 12a ≥ 90 needs a ≥ 8, which is too large.',
      'The first gives 361<sub>7</sub> = 147 + 42 + 1 = 190, and indeed 163<sub>11</sub> = 121 + 66 + 3 = 190. The second gives 502<sub>7</sub> = 245 + 0 + 2 = 247, and indeed 205<sub>11</sub> = 242 + 0 + 5 = 247.',
      'The sum is 190 + 247 = 437.'
    ]
  },
  {
    id: 'na-aime-power-of-two',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-modular', level: 'Intermediate', format: 'integer',
    title: 'The last three digits',
    prompt: 'Find the remainder when 2<sup>2026</sup> is divided by 1000.',
    answer: 864,
    hints: ['1000 = 8 × 125. Find the remainder modulo 8 and modulo 125 separately.', 'Modulo 125, 2<sup>100</sup> ≡ 1 by Euler’s theorem, since φ(125) = 100.'],
    solution: [
      'Modulo 8: 2<sup>2026</sup> ≡ 0.',
      'Modulo 125: φ(125) = 100, so 2<sup>2026</sup> ≡ 2<sup>26</sup>. Now 2<sup>10</sup> = 1024 ≡ 24, 2<sup>20</sup> ≡ 24<sup>2</sup> = 576 ≡ 76, and 2<sup>26</sup> ≡ 76 × 64 = 4864 ≡ 114 (mod 125).',
      'We need a number below 1000 that is 114 more than a multiple of 125 and divisible by 8. Checking 114, 239, 364, 489, 614, 739, 864, the first multiple of 8 is 864 = 8 × 108.',
      'The answer is 864.'
    ]
  },
  {
    id: 'na-aime-ap-roots',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-polynomials', level: 'Intermediate', format: 'integer',
    title: 'Roots in step',
    prompt: 'The polynomial x<sup>3</sup> − 12x<sup>2</sup> + bx − c has three distinct positive integer roots that form an arithmetic sequence. Find the sum of all possible values of c.',
    answer: 136,
    hints: ['Write the roots as m − d, m, m + d. What does Viète say about their sum?'],
    solution: [
      'Write the roots as m − d, m, m + d with d ≥ 1. Their sum is 3m = 12, so m = 4.',
      'The roots are positive and distinct, so 4 − d ≥ 1 and d ≥ 1, giving d = 1, 2 or 3. The roots are {3, 4, 5}, {2, 4, 6} or {1, 4, 7}.',
      'By Viète, c is the product of the roots: 60, 48 or 28. (Each choice also gives an integer b, which does not matter here.)',
      'The sum of the possible values of c is 60 + 48 + 28 = 136.'
    ]
  },
  {
    id: 'na-aime-ninth-roots',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-complex', level: 'Challenge', format: 'integer',
    title: 'A product over ninth roots',
    prompt: 'Let ω = cos(2π/9) + i sin(2π/9). Find the value of the product (2 − ω)(2 − ω<sup>2</sup>)(2 − ω<sup>3</sup>) ⋯ (2 − ω<sup>8</sup>).',
    answer: 511,
    hints: ['ω, ω<sup>2</sup>, …, ω<sup>8</sup> are the ninth roots of unity other than 1.', 'Which polynomial has exactly these eight numbers as roots?'],
    solution: [
      'The numbers 1, ω, ω<sup>2</sup>, …, ω<sup>8</sup> are the nine roots of x<sup>9</sup> − 1. So x<sup>9</sup> − 1 = (x − 1)(x − ω)(x − ω<sup>2</sup>) ⋯ (x − ω<sup>8</sup>).',
      'Dividing by x − 1, (x − ω)(x − ω<sup>2</sup>) ⋯ (x − ω<sup>8</sup>) = (x<sup>9</sup> − 1)/(x − 1) = x<sup>8</sup> + x<sup>7</sup> + ⋯ + x + 1.',
      'Putting x = 2, the product is 2<sup>8</sup> + 2<sup>7</sup> + ⋯ + 1 = 2<sup>9</sup> − 1 = 511.'
    ]
  },
  {
    id: 'na-aime-telescoping',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-sequences', level: 'Intermediate', format: 'integer',
    title: 'Three factors in the denominator',
    prompt: 'The sum 1/(1 × 2 × 3) + 1/(2 × 3 × 4) + 1/(3 × 4 × 5) + ⋯ + 1/(18 × 19 × 20) equals m/n, where m and n are relatively prime positive integers. Find m + n.',
    answer: 949,
    hints: ['Compare 1/(k(k + 1)) − 1/((k + 1)(k + 2)) with 1/(k(k + 1)(k + 2)).'],
    solution: [
      'For each k, 1/(k(k + 1)) − 1/((k + 1)(k + 2)) = ((k + 2) − k)/(k(k + 1)(k + 2)) = 2/(k(k + 1)(k + 2)).',
      'So each term is half the difference of consecutive terms of the sequence 1/(k(k + 1)), and the sum telescopes: it equals (1/2)(1/(1 × 2) − 1/(19 × 20)) = (1/2)(1/2 − 1/380).',
      'This is (1/2)(190 − 1)/380 = 189/760. Since 189 = 3<sup>3</sup> × 7 and 760 = 2<sup>3</sup> × 5 × 19 share no factor, m + n = 189 + 760 = 949.'
    ]
  },
  {
    id: 'na-aime-binary-halving',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-functional', level: 'Intermediate', format: 'integer',
    title: 'A function that halves',
    prompt: 'A function f on the positive integers satisfies f(1) = 1, and for every positive integer n, f(2n) = f(n) and f(2n + 1) = f(n) + 1. Find the number of positive integers n ≤ 1000 with f(n) = 3.',
    answer: 120,
    hints: ['Compute f for the first few n and write those n in base 2.', 'Doubling n appends a 0 in base 2; doubling and adding 1 appends a 1.'],
    solution: [
      'In base 2, the number 2n is n with a 0 appended, and 2n + 1 is n with a 1 appended. The rules say that appending a 0 leaves f unchanged and appending a 1 adds 1. Starting from f(1) = 1, f(n) is the number of 1s in the binary form of n.',
      'Every n ≤ 1000 is less than 1024 = 2<sup>10</sup>, so it has at most ten binary digits. The numbers below 1024 with exactly three 1s correspond to choosing 3 of the 10 positions, so there are C(10, 3) = 120 of them.',
      'The largest of these is 1110000000<sub>2</sub> = 896, which is at most 1000, so all 120 count. The answer is 120.'
    ]
  },
  {
    id: 'na-aime-two-stamps',
    contest: 'aime', track: 'AIME', topic: 'number', topicId: 'nt-diophantine', level: 'Challenge', format: 'integer',
    title: 'Nines and fourteens',
    prompt: 'A post office sells only 9-cent and 14-cent stamps. Some positive amounts of postage cannot be made exactly from these stamps. Let N be the number of such amounts and let M be the largest of them. Find M + N.',
    answer: 155,
    hints: ['Sort amounts by their remainder on division by 9. In each remainder class, once one amount can be made, so can every larger one.', 'The amounts 0, 14, 28, …, 112 are the smallest makeable amounts in the nine remainder classes.'],
    solution: [
      'Since 9 and 14 are coprime, the multiples 14j for j = 0, 1, …, 8 have different remainders on division by 9, one in each class. Within its class, 14j is the smallest amount that can be made: using fewer 14-cent stamps cannot reach that remainder.',
      'Adding 9-cent stamps, every amount 14j + 9t (t ≥ 0) can be made, and the amounts below 14j in that class cannot. The largest amount that cannot be made is 14 × 8 − 9 = 103, so M = 103.',
      'In the class of 14j, the unmakeable positive amounts are 14j − 9, 14j − 18, …, so there are ⌊14j/9⌋ of them. Summing over j = 0, …, 8 gives N = 0 + 1 + 3 + 4 + 6 + 7 + 9 + 10 + 12 = 52.',
      'So M + N = 103 + 52 = 155. (These agree with the general formulas ab − a − b and (a − 1)(b − 1)/2.)'
    ]
  },
  {
    id: 'na-aime-floor-sum',
    contest: 'aime', track: 'AIME', topic: 'algebra', topicId: 'al-absolute', level: 'Challenge', format: 'integer',
    title: 'Three floors added',
    prompt: 'Find the number of integers n with 1 ≤ n ≤ 1000 that can be written as ⌊x⌋ + ⌊3x⌋ + ⌊5x⌋ for some real number x.',
    answer: 778,
    hints: ['Let f(x) = ⌊x⌋ + ⌊3x⌋ + ⌊5x⌋. How does f(x + 1) compare with f(x)?', 'Work out every value f takes for 0 ≤ x &lt; 1.'],
    solution: [
      'Let f(x) = ⌊x⌋ + ⌊3x⌋ + ⌊5x⌋. Since f(x + 1) = f(x) + 1 + 3 + 5 = f(x) + 9, it is enough to know the values for 0 ≤ x &lt; 1.',
      'On [0, 1) the function only changes at x = 1/5, 1/3, 2/5, 3/5, 2/3, 4/5, each time by 1. So it takes the values 0, 1, 2, 3, 4, 5, 6 and never 7 or 8 before jumping to 9 at x = 1.',
      'Hence f takes exactly the non-negative integers with remainder 0, 1, 2, 3, 4, 5 or 6 on division by 9. From 1 to 999 there are 111 complete blocks of nine, each containing 7 such values, which gives 777. Then 1000 ≡ 1 (mod 9) also counts.',
      'The answer is 777 + 1 = 778.'
    ]
  },
  // ------------------------------------------------------------------ Olympiad proofs
  {
    id: 'na-usamo-never-nine',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'number', topicId: 'nt-modular', level: 'Warm-up', format: 'proof',
    title: 'Never a multiple of nine',
    prompt: 'Prove that n<sup>2</sup> + n + 1 is not divisible by 9 for any integer n.',
    hints: ['If 9 divides it, then so does 3. Which residues of n modulo 3 make n<sup>2</sup> + n + 1 divisible by 3?', 'Substitute n = 3k + 1 and expand.'],
    solution: [
      'Suppose, for a contradiction, that 9 divides n<sup>2</sup> + n + 1 for some integer n. Then 3 divides it too.',
      'Check n modulo 3: if n ≡ 0 the expression is ≡ 1; if n ≡ 1 it is ≡ 3 ≡ 0; if n ≡ 2 it is ≡ 4 + 2 + 1 = 7 ≡ 1. So n ≡ 1 (mod 3), and we can write n = 3k + 1 for an integer k.',
      'Then n<sup>2</sup> + n + 1 = (9k<sup>2</sup> + 6k + 1) + (3k + 1) + 1 = 9k<sup>2</sup> + 9k + 3, which leaves remainder 3 on division by 9. This contradicts the assumption.',
      'So n<sup>2</sup> + n + 1 is never divisible by 9. (Another route: 4(n<sup>2</sup> + n + 1) = (2n + 1)<sup>2</sup> + 3. If 3 divides this, then 3 divides 2n + 1, so 9 divides (2n + 1)<sup>2</sup> and the total leaves remainder 3 on division by 9.)'
    ]
  },
  {
    id: 'na-imo-power-plus-nine',
    contest: 'imo', track: 'IMO Prep', topic: 'number', topicId: 'nt-diophantine', level: 'Intermediate', format: 'proof',
    title: 'A power of two plus nine',
    prompt: 'Find all pairs (m, n) of positive integers such that 2<sup>m</sup> + 9 = n<sup>2</sup>, and prove that there are no others.',
    hints: ['Rewrite the equation as (n − 3)(n + 3) = 2<sup>m</sup>.', 'Both factors are powers of 2 that differ by 6.'],
    solution: [
      'The only solution is (m, n) = (4, 5). Indeed 2<sup>4</sup> + 9 = 25 = 5<sup>2</sup>.',
      'Suppose 2<sup>m</sup> + 9 = n<sup>2</sup>. Then (n − 3)(n + 3) = 2<sup>m</sup>. Since n + 3 &gt; 0 and the product is positive, n − 3 &gt; 0 as well. Both factors are positive divisors of 2<sup>m</sup>, so n − 3 = 2<sup>a</sup> and n + 3 = 2<sup>b</sup> for integers 0 ≤ a &lt; b with a + b = m.',
      'Subtracting, 2<sup>b</sup> − 2<sup>a</sup> = 6. If a = 0 then 2<sup>b</sup> = 7, which is impossible. So a ≥ 1, and 2<sup>a</sup>(2<sup>b − a</sup> − 1) = 6 = 2 × 3. The second factor is odd, so it equals 3 and 2<sup>a</sup> = 2. Hence a = 1 and b = 3.',
      'Then n = 2 + 3 = 5 and m = a + b = 4, so (4, 5) is the only pair.'
    ]
  },
  {
    id: 'na-usamo-shifted-inequality',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'algebra', topicId: 'al-inequalities', level: 'Intermediate', format: 'proof',
    title: 'Centre it at one',
    prompt: 'Prove that for all real numbers x and y, x<sup>2</sup> + xy + y<sup>2</sup> ≥ 3(x + y − 1), and find when equality holds.',
    hints: ['Guess the equality case first. Then substitute x = 1 + u, y = 1 + v.'],
    solution: [
      'Put x = 1 + u and y = 1 + v, where u and v are any real numbers.',
      'The left-hand side becomes (1 + u)<sup>2</sup> + (1 + u)(1 + v) + (1 + v)<sup>2</sup> = 3 + 3u + 3v + u<sup>2</sup> + uv + v<sup>2</sup>. The right-hand side becomes 3(1 + u + v) = 3 + 3u + 3v.',
      'So the inequality is equivalent to u<sup>2</sup> + uv + v<sup>2</sup> ≥ 0. This is true because u<sup>2</sup> + uv + v<sup>2</sup> = (u + v/2)<sup>2</sup> + 3v<sup>2</sup>/4, a sum of squares.',
      'Equality needs v = 0 and u + v/2 = 0, so u = v = 0. Equality holds exactly when x = y = 1.'
    ]
  },
  {
    id: 'na-imo-product-equation',
    contest: 'imo', track: 'IMO Prep', topic: 'algebra', topicId: 'al-functional', level: 'Intermediate', format: 'proof',
    title: 'A product rule with a twist',
    prompt: 'Find all functions f from the real numbers to the real numbers such that f(x)f(y) − f(xy) = 2x + 2y + 2 for all real x and y.',
    hints: ['Put x = y = 0 to find the possible values of f(0).', 'Then put y = 0 to express f(x) in terms of f(0).'],
    solution: [
      'The only solution is f(x) = x + 2.',
      'Putting x = y = 0 gives f(0)<sup>2</sup> − f(0) = 2, so (f(0) − 2)(f(0) + 1) = 0 and f(0) = 2 or f(0) = −1. In particular f(0) ≠ 0.',
      'Putting y = 0 gives f(x)f(0) − f(0) = 2x + 2, so f(x) = 1 + (2x + 2)/f(0) for every x. If f(0) = −1, this gives f(x) = −2x − 1; but then x = y = 1 gives f(1)<sup>2</sup> − f(1) = 9 + 3 = 12, not 6, a contradiction. So f(0) = 2 and f(x) = x + 2.',
      'Finally, f(x) = x + 2 works: (x + 2)(y + 2) − (xy + 2) = 2x + 2y + 2 for all x and y.'
    ]
  },
  {
    id: 'na-usamo-two-adic-tower',
    contest: 'usamo', track: 'USAJMO / USAMO Prep', topic: 'number', topicId: 'nt-olympiad', level: 'Challenge', format: 'proof',
    title: 'Powers of two in a tower',
    prompt: 'Prove that for every positive integer n, the number 3<sup>2<sup>n</sup></sup> − 1 is divisible by 2<sup>n + 2</sup> but not by 2<sup>n + 3</sup>.',
    hints: ['Use induction on n, with the factorisation a<sup>2</sup> − 1 = (a − 1)(a + 1).', 'How many factors of 2 does 3<sup>2<sup>n</sup></sup> + 1 have? Think about squares of odd numbers modulo 4.'],
    solution: [
      'We prove by induction that the highest power of 2 dividing 3<sup>2<sup>n</sup></sup> − 1 is exactly 2<sup>n + 2</sup>, which is the statement.',
      'Base case n = 1: 3<sup>2</sup> − 1 = 8 = 2<sup>3</sup>, so the highest power of 2 is 2<sup>3</sup> = 2<sup>1 + 2</sup>.',
      'Inductive step: write a = 3<sup>2<sup>n</sup></sup>, so 3<sup>2<sup>n + 1</sup></sup> = a<sup>2</sup> and a<sup>2</sup> − 1 = (a − 1)(a + 1). By hypothesis a − 1 contains exactly n + 2 factors of 2. Also a is the square of the odd number 3<sup>2<sup>n − 1</sup></sup>, and every odd square is ≡ 1 (mod 4), so a + 1 ≡ 2 (mod 4) contains exactly one factor of 2.',
      'Hence a<sup>2</sup> − 1 contains exactly (n + 2) + 1 = n + 3 factors of 2, which is the statement for n + 1. This completes the induction.'
    ]
  }
];
