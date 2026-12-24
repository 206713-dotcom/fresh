# Literature course content (Chemistry / Quilio format)

The course is Cambridge IGCSE Literature in English 0475. Each lesson page is laid out like a Quilio
(Chemistry) lecture: First look, numbered notes sections, a video, Key quotations, Watch out,
What earns the marks, an exam-style question, Check yourself and flashcards.

Files live in `english-study-desk/course/`. Run `node english-study-desk/course/check.mjs` after
writing: it must print `ok` for every file and no errors. `node english-study-desk/course/check.mjs <dir>/<name>.json`
checks one draft file in place of the repo's file of that name.

## 1. Lesson files: `<topic>.json`

```json
{
  "topic": "hb",
  "lessons": [
    {
      "id": "hb-1",
      "title": "Life in Shahkot (Chapters 1–5)",
      "first": "First look: 2–4 plain sentences saying what this lesson is about and why it matters in the exam.",
      "sections": [
        { "h": "Section heading", "b": [ BLOCK, BLOCK ] }
      ],
      "quotes":   [["exact quotation", "who says it / where", "what it shows (one sentence)"]],
      "mistakes": [["what weak answers do", "what to do instead"]],
      "marks":    [["what earns the marks", "what it looks like in an answer (a short example)"]],
      "exam": {
        "kind": "passage | essay | poem | unseen | skill",
        "q": "The question, worded like a Cambridge 0475 question.",
        "ref": "For passage questions only: where the passage is, e.g. 'Chapter 5, from \"…\" to \"…\"'.",
        "marks": 25,
        "plan": ["indicative content point (what a strong answer could say)", "… 5 to 8 points"],
        "model": "One strong model paragraph (120–200 words) answering part of the question."
      },
      "check": [ { "q": "question", "o": ["A", "B", "C", "D"], "a": 1, "why": "why that answer is right" } ],
      "cards": [["front: a prompt", "back: the answer"]]
    }
  ]
}
```

Counts per lesson: 4–7 sections; quotes 4–8 (set texts and poems; skills lessons may use 0–4 short
illustrative ones); mistakes 3–5; marks 4–6; exam.plan 5–8; check 6–8; cards 8–12.

### Blocks (inside `sections[].b`)
- `"A paragraph. **Bold** marks the words to learn."`
- `{"ul": ["point", "point"]}` and `{"ol": ["step", "step"]}`
- `{"table": [["Header", "Header"], ["cell", "cell"]]}` (first row is the header)
- `{"key": "One-sentence key idea."}`  `{"warn": "A common trap."}`  `{"tip": "An exam tip."}`
- `{"eg": "A worked example: a short analysis paragraph.", "label": "optional label"}`
- `{"q": "a quotation", "ref": "who / where"}`

- Diagrams (drawn by `lit-figs.js`, fitted to phones):
  - `{"fig": "timeline", "ch": 7}`: the novel's 25 chapters in their five parts, chapter 7 marked.
  - `{"fig": "cast", "title": "…", "centre": ["Sampath", "note"], "people": [["Ammachi", "how they relate", "optional link"], …]}`: 2–8 people round one character.
  - `{"fig": "flow", "title": "…", "steps": ["…", "…", "…"]}`: 3–6 steps of cause and effect.
  - `{"fig": "contrast", "title": "…", "left": ["Heading", ["point", "point"]], "right": ["Heading", ["point", "point"]]}`: two sides, 2–5 points each.
  - `{"fig": "scale", "title": "…", "ends": ["No power", "Full power"], "points": [["Hermia", 15, "short note"], …]}`: 2–6 points placed 0–100 along a line between two ends.
  - `{"fig": "annot", "q": "exact quotation", "ref": "Lysander, 1.1", "notes": [["words in q", "method", "effect"], …]}`: an annotated quotation, 1–4 notes; each note's words are highlighted in the quotation and numbered. The quotation follows the rules below: for the novel and the play it must be in their sources in the repo, for a skills lesson in that lesson's own text or in `poem-notes/`.

Only `**bold**` is allowed as markup. No HTML.

`hbc.json` is *Hullabaloo in the Guava Orchard* chapter by chapter (lessons `hbc-1` to `hbc-25`, one per
chapter, in the novel's order). Their pictures ("Scenes from the chapter") come from the chapter's film
storyboard, so they need no files. Every quotation in `hbc.json` is checked word for word against the
novel's sources in the repo.

## 2. Poem overlays: `poems-<set>.json` (set = v1, v2, v3)

The poem pages are built from the existing notes in `english-study-desk/poem-notes/<volume>-<n>.json`
(summary, context, form, themes, line-by-line notes, examFocus) and quizzes in `poem-quiz/`. The
overlay adds only what those files lack:

```json
{
  "set": "v1",
  "poems": {
    "volume-1/0": {
      "first": "First look: 2–3 sentences, in plain words, on what the poem is about and its big idea.",
      "quotes":   [["exact words from the poem", "method", "effect"]],
      "mistakes": [["weak", "better"]],
      "marks":    [["what earns the marks", "what it looks like"]],
      "exam": { "kind": "poem", "q": "…", "marks": 25, "plan": ["…"], "model": "…" },
      "links": [["volume-1/7", "how this poem connects to that one (theme or method)"]],
      "cards": [["front", "back"]],
      "figs": [{"fig": "flow", "title": "…", "steps": ["…"]}]
    }
  }
}
```

`figs` (optional, 1–4 `flow`, `contrast` or `scale` diagrams as in section 1) shows how the poem moves: under
Form and structure in the poem's lesson and as "How the poem moves" on Review the set poems (`#poems`).
`annots` (optional, 1–4 `annot` blocks) are its key lines annotated: "Close up: annotated quotations" in the
lesson and "Key lines, annotated" on `#poems`; each quotation must be in the poem's own notes or `quotes`.
Quotations in them follow the rules below.

## Rules (accuracy first)
- **Quotations must be exact** and must come from text already in this repo: the `cue` lines in
  `poem-notes/*.json`, the `quote` fields in `set-text-path-*.js`, `set-text-guides.js`,
  `set-text-storyboards.js`, `lesson-extras.js`, `quote-practice.js`. *A Midsummer Night's Dream* is
  out of copyright, so lines you are certain of may be quoted (keep them short). Never invent a
  quotation, and never quote more than about 12 words from the poems or the novel.
- Facts about plot, characters and context must agree with the existing notes and guides in the repo.
  Leave out anything you cannot check there or are not certain of.
- Exam questions are original and worded like Cambridge 0475 ones; never copy a real past paper.
  Every question is out of 25. Poetry: "How does [poet] vividly convey …?" / "Explore the ways in
  which …". Prose and drama passage questions name the passage in `ref` ("Re-read … How does Desai
  make this such a … moment in the novel?"); essay questions are whole-text ("To what extent …",
  "In what ways does … strikingly portray …").
- 0475 marks four things (use these words in `marks`): knowledge of the text backed by close
  reference (AO1); understanding beyond the surface: deeper meanings, attitudes (AO2); how the writer
  uses language, structure and form to create effects (AO3); a personal, well-supported response
  (AO4). Answers are given a level; the top levels need a sustained, perceptive argument and detailed
  analysis of how effects are made.
- British spelling. Plain, clear sentences a Year 10 student reads easily. Check yourself questions
  have one clearly right answer and three plausible wrong ones; mix up the position of the right one.
