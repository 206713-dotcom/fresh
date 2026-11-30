# Writing a Vertex Maths topic

Vertex Maths v2 runs on the MathQuest v2 engine. A topic is one ES module in `content/topics/<id>.js` whose
default export holds everything the four tabs need: **Watch** (narrated animated video), **Learn** (notes, key
facts, worked examples, common mistakes), **Practise** (static questions and seeded generators with typed
answers) and **Check** (a short quiz drawn from the same pool).

The schema is exactly MathQuest's, so read two or three real MathQuest topics before writing:

- `subjects/mathquest/content/topics/add-systems.js`: algebra with a split-layout video, animated parameters, `try` pauses
- `subjects/mathquest/content/topics/circle-angles.js`, `similarity.js`, `pythagoras.js`: geometry figures (`poly`, `angle`, `seg`, `label`, `arc`)
- `subjects/mathquest/content/topics/probability.js`, `arrangements.js`, `al-s1-counting.js`: counting and probability
- `subjects/mathquest/content/topics/number-types.js`, `sequences.js`: number work

The engine is in `js/video/engine.js` (actions: `replace title text math table list try answer highlight box
strike fade clear draw animate`) and `js/video/figure.js` (items: `fn param point seg line vector poly circle
arc angle rect shade bars label`). Answer types are in `js/check.js`: `number` (value, optional dp / sf /
form / unit), `expr` (value as a string expression, vars), `set` (values, var), `point` (value [x, y]),
`text` (value, accept), `mcq` (choices, correct, why). Helpers for generators are in `js/gen.js` (`R` seeded
random: `r.int(a, b)`, `r.pick(arr)`, `r.shuffle(arr)`, …; `gcd`, `lcm`, `simplify`, `primeFactors`,
`factors`, `tex.num`, `tex.frac`, `tex.poly`, …). Read `js/gen.js` for the exact API before using it.

## What a Vertex topic must contain

```js
import {tex, gcd} from '../../js/gen.js';   // only what you use

export default {
  id: 'nt-modular',                 // = file name, listed in tools/topic-order.mjs
  title: 'Modular arithmetic',
  unit: 'number',                   // number | algebra | combinatorics | geometry | proof
  tier: 'contest',                  // foundation (Junior) | contest (Intermediate) | advanced (Senior) | olympiad
  requires: ['nt-factors'],         // prerequisite topic ids (from tools/topic-order.mjs)
  contests: ['AMC 10', 'UKMT Intermediate', 'AIME'],   // where this shows up (shown as chips)
  summary: 'One sentence, plain and concrete.',
  learn: {intro, sections: [{title, body: [...paragraphs], formula?, tip?}], keyFacts: [{label, tex}]},
  examples: [{title, level, question, steps: [{text, tex?}], answer}],      // 3–5, every step explains WHY
  mistakes: [{wrong, right, why}],                                           // 3–5
  questions: [{id, level, calc: false, prompt, figure?, answer, hint, solution: [...]}],   // 12–18
  generators: [{id, level, make(r) { return {prompt, answer, hint, solution, figure?, calc: false}; }}],  // 6–9
  video: {scenes: [{chapter, layout: 'split'|'board'|'figure', figure?, beats: [{say, do: [...]}]}]}
};
```

The checker enforces the minimums: `node tools/check-content.mjs <id>` must print ✓ with no errors. Fix every
warning you reasonably can too (generators with too little variety, videos outside 3–6 minutes).

## Competition style (this is what makes it Vertex, not IGCSE)

- **Problems are contest problems.** Prompts read like AMC, UKMT, AIME, Kangaroo, Euclid or olympiad
  questions: a short story or a crisp statement, one clean integer or fraction answer, no calculator
  (`calc: false` always). Level 1 ≈ AMC 8 / UKMT Junior early questions, level 2 ≈ AMC 10 / UKMT Intermediate
  middle, level 3 ≈ AMC 12 late / AIME early for that topic's tier. Olympiad-tier topics still need typed
  answers: ask for the value a proof would establish (the minimum, the number of solutions, f(2025), the last
  two digits) and put the *argument* in the solution.
- **Original problems only.** Do not copy official past papers word for word. Write new problems in the same
  spirit. Where a famous classical idea is used (Simon's favourite factoring trick, stars and bars, the
  handshake lemma, Vieta jumping) name it in the notes.
- **The answer must be right.** Check every static answer by hand and, where you can, with a quick brute
  force in Node (`node -e` loops) before you write it down. Generators must compute their answer from their
  own parameters, never from a hard-coded table that can drift.
- **Hints nudge, solutions teach.** A hint names the idea without doing the work. A solution is 2–5 short
  steps, each a full sentence that says why, with maths in `$…$`.
- **mcq is the exception.** Prefer typed answers (`number`, `set`, `expr`, `point`). Use `mcq` for "which
  statement is true" or when the answer is not a value, and always give `why` for each wrong choice.
- **Generators give genuinely different problems** (vary numbers *and* the story where you can) and must
  never throw: loop with `r` until the parameters are nice, or construct the answer first and build the
  question around it.
- **UK English** in all text (factorise, colour, maths). Use “ ” and ’ in prose.

## The video

- 6–9 scenes, 30–45 beats, 3–6 minutes estimated (the checker prints the estimate). Chapters move from the
  big idea, through 2–4 techniques with a worked contest problem each, a pause-and-try (`{try: 'Your turn: …',
  seconds: 7}` then an `{answer: '…'}` in the next beat), a common trap, and a recap list.
- `say` is read aloud by a text-to-speech voice, so write maths **in words** ("x squared plus one", "seven
  times eleven", "two to the power ten") with no `$`, `\`, `^`, `=` or `<` in it. Short sentences, a friendly
  teacher's voice. Numbers as digits are fine in `say` ("2025", "17"), but symbols are not.
- The board shows the maths (`math`, `text`, `list`, `table`) while the narration explains it. Use `clear:
  'board'` between steps so the board never overflows (about 5 lines per page). Use `split` scenes with a
  figure whenever a picture helps (number lines as `seg` + `point` + `label`, lattice grids, triangles,
  circles, graphs); `board` scenes for pure algebra.
- Use ids on drawn items so you can `highlight`, `fade` or `animate` them. Colours: blue, yellow, pink,
  green, orange, white, muted. `\cblue{…}` style TeX macros colour maths on the board.

## Do not

- Do not edit any file outside `content/topics/<your ids>.js`.
- Do not use `Math.random` (generators use `r`), `fetch`, the DOM or imports other than `../../js/gen.js`
  and `../../js/expr.js`.
- Do not leave `TODO`s, placeholders or stub topics.
