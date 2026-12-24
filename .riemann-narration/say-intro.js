// How each caption of the Riemann story film (riemann/js/rh-intro.js) is read aloud, in the same order as its `caps`.
// One spoken line per caption; a null keeps the caption as written. Dates and German are written out as they are said,
// and render.mjs --intro respells the names the voice would get wrong.
module.exports = [
  // 1 Göttingen, 1859
  [null, null, null, null,
    'And in it, almost in passing, is a sentence that mathematicians will chase for the next hundred and sixty-seven years.'],
  // 2 Bernhard Riemann
  [null],
  // 3 An old question
  [null,
    'Around three hundred B C, Euclid proved that they never run out.',
    'In seventeen thirty-seven, Leonhard Euler found the primes hidden inside an infinite sum over all the whole numbers.',
    'In the seventeen-nineties, a teenage Carl Friedrich Gauss counted the primes in tables, a thousand numbers at a time, and guessed how thinly they spread.',
    null],
  // 4 A pastor's son
  ['Georg Friedrich Bernhard Riemann was born on the seventeenth of September, eighteen twenty-six, in Breselenz, a village in the Kingdom of Hanover.',
    null, null, null],
  // 5 Nine hundred pages
  [null, null, null,
    'In it was Legendre’s own guess for how many primes lie below x. Riemann would come back to that question in eighteen fifty-nine.'],
  // 6 Gauss's Göttingen
  ['In eighteen forty-six he went to the University of Göttingen to study theology, as his father hoped.',
    null, null, null,
    'It turned functions of a complex variable into surfaces. Gauss praised its gloriously fertile originality.'],
  // 7 Curved space
  [null,
    'On the tenth of June, eighteen fifty-four, Riemann spoke on the hypotheses that lie at the foundations of geometry.',
    null, null, null],
  // 8 Eight pages
  ['Gauss died in eighteen fifty-five. His chair passed to Dirichlet, and when Dirichlet died in eighteen fifty-nine, to Riemann.',
    null, null, null, null],
  // 9 Very probable
  ['It is very probable, he wrote, that all the roots are real.',
    null,
    'One would of course like a rigorous proof of this, he went on. I have put the search for it aside for now, after some fleeting, vain attempts.',
    null],
  // 10 Lake Maggiore
  ['In eighteen sixty-two Riemann married Elise Koch. That autumn he fell ill, with what became tuberculosis.',
    'Again and again he went south to Italy, for the warm air. His daughter, Ida, was born in Pisa in eighteen sixty-three.',
    'He kept working. But on the twentieth of July, eighteen sixty-six, at Selasca on Lake Maggiore, he died. He was thirty-nine.',
    'His gravestone at Biganzolo says: For those who love God, all things must work together for the best.'],
  // 11 What he left
  [null,
    'In nineteen thirty-two, Carl Ludwig Siegel worked through those pages of rough calculation.',
    'He found that Riemann had worked out the first zeros by hand, the first one near fourteen point one three, with a formula he never published.',
    'It is now called the Riemann Siegel formula. Computers still use it to check the zeros: trillions of them, all on the line.'],
  // 12 After him
  [null,
    'In nineteen hundred, Hilbert put the hypothesis on his list of the great problems for the new century. In two thousand it was given a prize of a million dollars.',
    'In November twenty twenty-six, a hundred and sixty-seven years after those eight pages, a proof was announced.',
    null]
];
