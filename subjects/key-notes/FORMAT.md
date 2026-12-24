# Fresh Key Notes

`subjects/key-notes/#<subject>` shows one card for each part of a subject's syllabus: the facts to know, the words to use and
one mistake to avoid. It follows Biology's quick revision notes (`subjects/biology/site/quick/FORMAT.md`). Biology and Design &
Technology keep the notes on their own sites; the first page links to them.

One file per subject, `data/<id>.json`. The ids, names and colours are in `subjects.js`.

```json
{
  "syllabus": "Cambridge IGCSE 0620",
  "ext": "Supplement",
  "topics": [
    { "id": "t1", "n": "1", "name": "States of matter", "group": "Optional heading above this topic",
      "subs": [
        { "code": "1.1", "title": "Solids, liquids and gases",
          "points": [
            { "t": "A solid has a fixed shape and volume; its particles are close together in a regular pattern and only vibrate." },
            { "f": "ρ = [[m|V]]", "t": "Density is mass per unit volume, in kg/m^{3} or g/cm^{3}." },
            { "t": "Raising the temperature of a gas at constant pressure increases its volume.", "ext": true }
          ],
          "terms": ["regular pattern", "vibrate"],
          "watch": "Particles do not expand when heated: the gaps between them get bigger.",
          "links": [["Solids, liquids and gases", "../chemistry/index.html#ci-1-1"]],
          "practise": "../chemistry/index.html#practice-sets/igcse-t1" }
      ] }
  ]
}
```

- `code` is the syllabus's own number where it has one, unique in the file, letters, digits, `.` and `-` only. `id` too.
- `points`: 4 to 10. Each has `t` (text, at most 34 words), `f` (a formula, on its own line) or `code` (pseudocode or a program); `f` and
  `code` may come with a short `t`. One fact each, ready to use in an exam answer. Core points first.
- `ext: true` is a point only Extended (Supplement) students need. `ext` at the top names it. Leave both out where there are no tiers.
- `terms`: 3 to 8 words or phrases a student must use, each written exactly as it appears in a `t` of the card. They are marked.
- `watch`: one real mistake and what to write instead, at most 32 words.
- `links`: up to 3 `[name, address]`, the lessons that teach it. `practise`: where its questions are. Addresses are relative to this folder and must
  open the right page on that site.
- Text markup: `x^{2}`, `H_{2}O`, `[[top|bottom]]` for a fraction, `` `code` `` and `*italic*` (titles of works). No HTML, no TeX, no `**`.
  Use real symbols: × ÷ − ± ≤ ≥ ≠ √ π θ ° ½ → ⇌ Δ Ω.
- British spelling, your own words, IGCSE depth. Never copy a published guide or a past paper. The notes must agree with what the
  subject's site teaches. Leave out anything you cannot support.

Check: `node scripts/check-key-notes.mjs <id>` (no id: every subject). After changing notes raise `V` in kn.js and its `?v=` in index.html.
