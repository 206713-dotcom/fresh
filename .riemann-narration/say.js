// How each caption of the Riemann film (riemann/js/rh-film.js) is read aloud, in the same order as its `caps`.
// One spoken line per caption, with the maths written out in words. A null keeps the caption as written.
// render.mjs refuses a caption with maths symbols and no spoken line here.
module.exports = [
  // 1 Counting primes
  [null,
    'To find them, write out the numbers and cross off every multiple of 2,',
    'then every multiple of 3, then of 5, then of 7. Whatever survives is prime.',
    null, null,
    'This staircase is pi of x, the number of primes up to x. Its steps come at irregular, unpredictable places.',
    null],
  // 2 Gauss's guess
  [null,
    'Up to a hundred thousand, the staircase stops looking random and turns into a smooth curve.',
    'As a teenager in the seventeen-nineties, Gauss noticed that near x, about one number in every log x is prime.',
    'That suggests pi of x is about x over log x, the coral curve. It has the right shape, but it lags behind.',
    'Adding up that density, one over log t, gives a far better guess: the logarithmic integral, L i of x, in gold.',
    'At one million, pi of x is 78,498, while L i of x is about 78,627. The error is tiny compared with x.',
    null],
  // 3 Infinite sums
  [null,
    'Add 1, plus a half, plus a third, plus a quarter, and so on. This harmonic series grows forever, but painfully slowly, like log n.',
    'Square the denominators instead, 1 plus a quarter plus a ninth, and so on, and the total settles down.',
    'In 1734, Euler proved the limit is pi squared over 6, which is 1.6449: a circle constant hiding in the whole numbers.',
    'For any power s, write zeta of s equals 1, plus 1 over 2 to the s, plus 1 over 3 to the s, and so on. This is the zeta function.',
    null],
  // 4 Euler's golden key
  ['Here is zeta of s drawn as bars: the nth bar has height 1 over n to the s.',
    'Multiply by 1 minus 1 over 2 to the s. That takes away every term with an even number: every even bar disappears.',
    'Multiply by 1 minus 1 over 3 to the s: the multiples of 3 that are left disappear too.',
    null, null,
    'So zeta of s, multiplied by 1 minus p to the minus s for every prime p, is exactly 1.',
    'That is Euler\'s product: zeta is built from the primes alone. Every fact about zeta is a fact about primes.'],
  // 5 Spinning arrows
  ['Riemann\'s great leap, in 1859, was to let s be a complex number: s equals sigma plus i t.',
    'Then each term, n to the minus s, is an arrow. Its length is n to the minus sigma, and it turns through an angle of minus t log n.',
    'Chain the arrows tip to tail. With s equal to 2, they all point the same way, and the chain ends at pi squared over 6.',
    'Raise t, and the chain curls into a spiral, but it still homes in on one point: zeta of s, in gold.',
    'Now slide sigma down to 1. The arrows shrink too slowly, and the chain circles the gold point for ever.',
    null,
    'That gold point is the value of zeta of s that the sum cannot reach. Where does it come from?'],
  // 6 Continuing the map
  ['Colour every point s by the direction zeta of s points in, with rings that show its size. Right of the line sigma equals 1, the sum works.',
    'But zeta is so rigid that there is only one smooth way to continue it. Here it is, across the whole plane.',
    'The bright point at s equals 1 is a pole: there, zeta of s shoots off to infinity.',
    'Every colour meets at minus 2, minus 4, minus 6, and so on: the trivial zeros, where zeta of s is zero.',
    'Between sigma equals 0 and sigma equals 1 lies the critical strip. Let\'s travel up it.',
    'At height 14.13, all the colours meet again: a zero. Then at 21.02, 25.01, 30.42, and on.',
    'Every one of them sits exactly on the line sigma equals a half.'],
  // 7 The critical line
  ['Ride up the line s equals a half plus i t, and watch where zeta of s goes.',
    null,
    'The first comes at t equals 14.1347, then 21.022, then 25.0108.',
    'On the right is Hardy\'s function, Z of t. It is real, and its size equals the size of zeta of a half plus i t, so its sign changes are the zeros.',
    null, null],
  // 8 The hypothesis
  [null,
    'Zeta of the conjugate is the conjugate of zeta, so the zeros reflect across the real axis.',
    'His functional equation, xi of s equals xi of 1 minus s, reflects them across the line sigma equals a half as well.',
    'So if a zero ever strayed off the line, say at 0.8 plus 29 i, it would bring three partners: 0.8 minus 29 i, 0.2 plus 29 i, and 0.2 minus 29 i.',
    null,
    'Every non-trivial zero of zeta has real part exactly a half.'],
  // 9 The music of the primes
  ['Why should the primes care where zeta is zero? Because of Riemann\'s explicit formula.',
    'Count primes with weights: psi of x adds log p for every prime power, p to the k, up to x. Its jumps sit on the primes.',
    null,
    'The zero a half plus i gamma gives a wave that wobbles like the cosine of gamma log x, with size about root x over gamma.',
    null, null, null],
  // 10 Why ½ matters
  ['A zero with real part beta makes a wave of size about x to the power beta.',
    'On the critical line, beta is a half, so every wave grows no faster than root x.',
    'In gold is the gap between Gauss\'s guess and the truth, l i of x minus pi of x, for x up to a million, on a log scale.',
    'If R H is true, that gap stays inside the green band, root x log x over 8 pi, for every x from two thousand six hundred and fifty-seven on. That is Schoenfeld, in 1976.',
    'One zero off the line, at 0.8 plus 29 i, would add the coral wave, of size x to the 0.8. It bursts straight out of the band.',
    'So R H says the primes are as regular as they could possibly be: the error is about root x, and no bigger.'],
  // 11 What is proven
  [null,
    'No zeros to the right of sigma equals 1: Euler\'s product rules them out.',
    'None on the line sigma equals 1 itself: Hadamard and de la Vallay Poossan, 1896. That proves the Prime Number Theorem.',
    'Hardy, 1914: infinitely many zeros lie on the critical line.',
    'Selberg showed a positive proportion do; Levinson, more than a third; Conrey, more than two-fifths; and since 2020, more than five-twelfths.',
    null,
    'But 41.7 percent is not 100 percent, and ten trillion is not infinity.',
    'The last step waited until November 2026: a proof by Levent Alpuhgay, working with Claude, checked line by line by computer.'],
  // 12 Zeros that repel
  [null, null, null,
    'Instead, the zeros repel each other. Their gaps follow the gold curve,',
    'the same curve that describes the energy levels of heavy atomic nuclei, from random matrix theory.',
    null,
    'If that system were found, and shown to have real energies, R H would follow. That is the Hilbert Polya dream.'],
  // 13 The door opens
  ['In 1859, Riemann wrote that it is very probable that all the zeros lie on the line.',
    null, null, null,
    'On the 20th of November 2026, Levent Alpuhgay announced a proof, found working with the AI Claude, and checked by the Lean proof assistant.',
    null]
];
