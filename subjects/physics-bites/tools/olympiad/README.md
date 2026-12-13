# Olympiad course (Physics Bites)

Sixteen lessons beyond the A Level syllabus, in the style of the British Physics Olympiad (BPhO Round 1 and 2),
USAPhO and the IPhO theory papers. Every question is original: never copy a past olympiad paper or a textbook problem.

- `src/<id>.js`: one lesson (index entry, ideas and quick questions, lesson notes, exam-style questions).
- `gen/<id>.js`: its question generators, `G('<id>', [ ...templates ]);`, using the helpers in `gen-head.js`.
- `node tools/olympiad/check.js <id>`: checks a lesson (shape, mark schemes adding up, every generated answer marked right).
- `node tools/olympiad/build.js`: writes `data/olympiad-index.js`, `data/olympiad.js`, `data/bank-olympiad.js`,
  `data/l/<id>.js` and `js/gen-olympiad.js`. Run it after any change here.

The videos are built from these files (about 30 minutes each) and narrated with Kokoro (tools/narration/README.md).
Changing any words changes the narration: record the topic again.

## src/<id>.js

```js
module.exports = {
  index: { s: 'M', t: 'Title', d: 'One-sentence summary.' },   // s: M mechanics, T thermal, E electricity & magnetism, W waves & optics, Q relativity & modern
  data: {
    ideas: [ { h, p: [paragraph, ...], f?: formula HTML, x?: { q, s: [step, ...], a } }, ... ],   // 5 or 6 ideas, at least 3 with x
    qs: [ { q, o: [4 options], a: index of right one, w: [why each option is wrong, '' for the right one], e: explanation }, ... ]  // 3 or 4
  },
  lesson: {
    big: 'two or three sentences: why this topic matters',
    sec: [ { h, p: [paragraph, ...], eq?: formula HTML, box?: tip HTML, warn?: caution HTML }, ... ],   // 5 to 7
    derive: [ { say, eq?, why? }, ... ],    // 4 to 7 steps of the main derivation ([] if none)
    keys: [ 'summary point', ... ],         // 4 to 6
    worked: [ { q, steps: [...], ans }, ... ],   // 2 or 3, olympiad level
    mistakes: [ [wrong idea, the fix], ... ],     // 3 to 5
    exam: [ { q, m: marks, sol: [line, ...] } ]   // 1 or 2 longer problems with full solutions
  },
  bank: [   // 10 to 12: about 4 'mc' and 6 to 8 'sq'
    { t: 'mc', d: 1|2|3, q, o: [4 options], k: index of right one, w: 'why' },
    { t: 'sq', d: 1|2|3, q: 'the set-up', p: [ { q: 'part', m: marks, ms: ['M1 …', 'A1 …'], n?: [number in SI or the unit u], u?: 'unit' }, ... ] }
  ]
};
```

- Mark schemes: every point starts with its mark (`B1`, `M1`, `A1`, `C1`) and the marks add up to the part's `m`.
- A part with `n` is marked from a typed number (with its unit `u`, written as in `m/s`, `N`, `J`, `K`, `m s⁻²`, `Ω`; `''` for none).
  A part without `n` is a written answer, marked against its `ms` by key words: say the point plainly.
- Text is HTML. Symbols in `<i>`, maths in `<span class="m">…</span>`, fractions `<span class="fr"><span>top</span><span>bottom</span></span>`,
  roots `√<span class="sq">…</span>`, upright words in maths `<span class="up">sin</span>`, gaps `<span class="q1"></span>` / `q2`.
  Never write `${` in any text.
- The narrator reads every sentence aloud: write whole, plain sentences; no "e.g.", "i.e.", "cf.", no bullet fragments.
- UK spelling, short clear sentences, as for a strong Year 12–13 student. Explain every trick, do not just state it.
