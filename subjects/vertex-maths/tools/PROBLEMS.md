# Writing Vertex Maths contest problems

The problem bank (`#/problems`) holds original problems in the style of real competitions. Each problem is
one object in an array exported from a file in `data/` (`problems-na.js`, `problems-cg.js`). Run
`node tools/check-problems.mjs` after every change: it must print no errors.

```js
{
  id: 'na-amc8-gift-boxes',          // unique, lowercase, [a-z0-9-], never reused or renamed once published
  contest: 'amc',                    // amc | aime | ukmt | kangaroo | euclid | australian | usamo | imo
  track: 'AMC 8',                    // the paper it imitates, e.g. 'AMC 8', 'AMC 10', 'AMC 12', 'AIME',
                                     // 'UKMT Junior', 'UKMT Intermediate', 'UKMT Senior', 'Math Kangaroo',
                                     // 'Euclid', 'Australian AMC', 'British Mathematical Olympiad', 'USAJMO / USAMO Prep', 'IMO Prep'
  topic: 'number',                   // area: number | algebra | combinatorics | geometry
  topicId: 'nt-factors',             // the Vertex topic that teaches the idea (an id in tools/topic-order.mjs)
  level: 'Warm-up',                  // Warm-up | Intermediate | Challenge
  format: 'choice',                  // choice | integer | exact | proof
  title: 'Gift boxes',               // 2–5 words, title case not required
  prompt: 'Plain text. Use HTML <sup>2</sup> for powers, × − ÷ ≤ ≥ π √ for symbols. No $…$ TeX here.',
  choices: ['12', '15', '18', '20', '24'],   // choice only: exactly 5 options (A–E), as AMC/UKMT do
  answer: 3,                         // choice: index 0–4 · integer: the integer (AIME: 0–999)
                                     // exact: an answer spec for js/check.js, e.g. {type: 'number', value: 7/3, exact: true}
                                     //        or {type: 'expr', value: '4sqrt(3) - 2pi', vars: []}
  hints: ['One nudge, no working.', 'Optional second nudge.'],
  solution: ['2–5 short paragraphs. Each says why.', 'End with the answer.']
}
```

## Rules

- **Original problems.** Same spirit, structure and difficulty as the named contest, but your own numbers,
  story and wording. Never copy an official problem.
- **Right answers.** Verify every answer by brute force in `node -e` wherever possible (enumerate, simulate,
  count). For `choice`, make the four distractors the answers of real slips (forgot a case, off by one,
  added instead of multiplied), all distinct, sorted increasingly when they are numbers.
- **Formats by contest.** AMC, UKMT Challenges, Kangaroo, Australian AMC: `choice` (5 options). AIME:
  `integer` 0–999. Euclid: `integer` or `exact`. BMO / USAMO / IMO: `proof` (no `answer`, no `choices`; the
  solution is a complete proof) or, for a value a proof establishes, `integer`.
- **Levels.** Warm-up ≈ first third of the paper, Intermediate ≈ middle, Challenge ≈ last few questions.
- **Hints nudge; solutions teach.** UK English (factorise, colour, maths).
- Only edit your own data file. Do not change ids in other files.

## Figures (optional)

A problem may carry `figure`, in the same format as topic questions (`js/video/figure.js`, drawn with
`drawFigureStatic`): `{view: [xmin, xmax, ymin, ymax], equal: true, items: [...]}` in maths coordinates (y up).
Items: `{seg: [[x1, y1], [x2, y2]]}`, `{poly: [[x, y], …], fill: true}`, `{circle: [[cx, cy], r]}`,
`{point: [x, y], label: '$A$', anchor: 'sw'}`, `{label: [x, y], text: '$10$', anchor: 'n'}`,
`{angle: …}` and others listed in `ITEM_TYPES`; options `color` (blue, yellow, pink, green, orange, white,
muted) and `dashed`. Labels are LaTeX in `$…$`.

- Add a figure only where a contest paper would print one, or where the words are hard to picture.
- Draw it to scale from the problem's own numbers, so lengths and angles that look equal are equal.
  Never draw so that the picture gives the answer away, and never mark a value the solver must find.
- Use `equal: true` for geometry so circles stay round. Keep views tight (a margin of about 10%).
- `node tools/check-problems.mjs` checks the figure's shape and item types.
