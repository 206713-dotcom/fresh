# Video explanations (Physics Bites)

The videos read each lesson's notes (`data/l/<id>.js`, `sec`), section by section. These files add, for every
section, a plainer and more specific explanation ("In other words") and, for every section with a formula (`eq`),
a legend that says what each symbol stands for. The video shows and reads both. They live in `data/ex/<id>.js`:

```js
(window.PB_EX = window.PB_EX || {})['gcse-suvat'] = { sec: [
  { ex: ['sentence', 'sentence', ...], leg: [ { s: 'v', m: 'the final velocity', u: 'm/s', us: 'metres per second' }, ... ] },
  ...   // one entry per section of PB_L['gcse-suvat'].sec, in the same order
] };
```

- `ex`: 2 to 4 sentences that explain the section more specifically than the notes do. Do not repeat the notes.
  Make it concrete: a real situation with numbers ("A car at 20 m/s that brakes at 5 m/s² stops in 4 s."), what the
  idea looks like or feels like, or the step students usually get wrong and why. Plain words a Year 10 (IGCSE),
  Year 12 (A Level) or strong Year 12–13 student (Olympiad) understands. Every number must be right.
- `leg`: only for a section with `eq`; one entry per symbol in that formula, in the order they appear, at most 7.
  `s` is the symbol as HTML (`v`, `<i>v</i>`, `ω`, `λ<sub>max</sub>`, `ε<sub>0</sub>`), `m` its meaning in a few
  words that read well after "is" ("the final velocity", "the spring constant of the wire"), `u` its SI unit as
  printed ("m/s", "N/m", "J", "" for none), `us` the unit as spoken ("metres per second", "newtons per metre", "" for none).
  Skip pure numbers and constants like π; include physical constants (g, c, h, G) with their meaning.
- Sentences are read aloud by a voice: whole sentences ending in a full stop, UK spelling, no "e.g.", "i.e.", "etc.",
  no brackets around whole clauses, no bullet fragments. Write units in sentences as they are printed (m/s, kg, °C).
  Plain text or light HTML (`<b>`, `<i>`, `<sub>`, `<sup>`); never `${`.

Check: `node tools/explain/check.js [ids...]`.
