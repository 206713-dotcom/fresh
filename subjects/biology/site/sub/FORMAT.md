# Fresh Biology: one lesson per syllabus subtopic (site/sub/tNN.json)

Each Cambridge IGCSE Biology 0610 topic gets one file, `subjects/biology/site/sub/tNN.json` (t01 … t21). It replaces
the topic's many overlapping lessons with **one lesson per syllabus subtopic** (9.1 Circulatory systems, 9.2 Heart …),
the way the Chemistry site and revision sites like Save My Exams organise the course. It also holds the topic's
**exam-style structured questions** and its **flashcards**.

See what exists for a topic: `node subjects/biology/site/sub/dump.mjs t09` (syllabus objectives, every old lesson's
text, extra notes, tables, quick notes, glossary). Diagram keys and their exact label text:
`node subjects/biology/site/art/labels.mjs`. Check your file: `node subjects/biology/site/sub/check.mjs t09`
(must print `ok`, no errors).

```json
{
  "topic": "t09",
  "subtopics": [
    {
      "code": "9.2",
      "title": "Heart",
      "from": ["lesson-gis-y11-heart", "lesson-t09-detail-circulation"],
      "first": "Two or three sentences: the big idea of the subtopic in plain words.",
      "notes": ["## Structure of the heart", "Paragraph or block…", "- bullet", "- bullet", "…"],
      "watch": ["A common mistake, said plainly, and the right version."],
      "marks": [["Why the left ventricle wall is thicker than the right", "it pumps blood **all round the body** / further, at **higher pressure**; the right only pumps to the **lungs**"], ["…prompt…", "…wording that scores…"]]
    }
  ],
  "questions": [ { …structured question, below… } ],
  "cards": [ { "sub": "9.2", "tier": "core", "front": "Which blood vessel carries blood from the left ventricle?", "back": "The aorta" } ]
}
```

## subtopics

- One entry for **every** syllabus subtopic of the topic, in syllabus order, `code` and `title` exactly as in the
  dump's "Syllabus subtopics" list.
- `from`: the old lesson ids this subtopic absorbs. **Every old lesson of the topic must appear in at least one
  `from`** (a lesson that spans two subtopics may appear in both). Old addresses redirect to the first subtopic that
  lists them, so put each lesson first where it mainly belongs.
- `notes`: an array of lines in this small format (the same as the Chemistry site's notes):
  - `## Heading` a section, `### Heading` a sub-section. Add ` [Extended]` at the end of a `##` or `###` heading
    whose whole section is Supplement content (Core students do not see it).
  - `- text` bullet lines (consecutive bullets form one list). End a bullet with ` [Extended]` if only that point is
    Supplement.
  - `| a | b | c |` table rows (consecutive rows form one table; the first row is the header; every row the same
    number of cells).
  - `!def Term | definition` a definition box, using the syllabus's own definition wording where it gives one.
  - `!key text` the one idea to remember. `!warn text` a trap. `!exam text` how it is examined. `!eq left -> right`
    a word or symbol equation.
  - any other line is a paragraph. `**bold**` the key words examiners look for. Plain Unicode for symbols
    (CO₂, H₂O, →, °C, µm). No HTML, no other markdown.
- **Style**: syllabus-led, very clear, and detailed. Follow the syllabus objectives in order: every objective of
  the subtopic (Core and Supplement) must be fully covered, at IGCSE mark-scheme depth, using the syllabus's words.
  Short paragraphs (1–3 sentences), lots of structure: bullets for lists of features, tables for comparisons
  (artery / vein / capillary, aerobic / anaerobic, mitosis / meiosis), step lists for processes and sequences,
  `!def` for every term the syllabus asks to define, `!eq` for word and balanced equations the syllabus gives.
  Typically 5–9 `##` sections and 350–900 words per subtopic, more for big ones. Merge the old lessons' facts,
  removing repetition; keep every correct fact they hold that is on the syllabus; add what the syllabus needs that
  they miss. Include required practicals/investigations in the subtopic they belong to (method, variables,
  results, what they show). British spelling. Accuracy first: if unsure, leave it out.
- `watch`: 2–5 common mistakes.
- `marks` ("What earns the marks", as on the Chemistry site): 6–12 pairs `[prompt, wording]` per subtopic. The
  prompt is a thing exams ask (a definition, a "why", a description, a practical point, a calculation formula);
  the wording is exactly what a 0610 mark scheme credits, short, with the **scoring words in bold**, alternatives
  with `/` and separate marking points with `;`. Students can hide the wording to test themselves, so the prompt
  must make sense alone. Cover every objective of the subtopic, Core first, then Extended (add ` [Extended]` at the
  end of the prompt for Supplement-only points).

## questions (structured, in the style of Cambridge 0610 Papers 3 and 4)

About **6 per topic**, mixing Core and Extended (`tier`), covering every subtopic between them. Each 6–14 marks,
3–7 parts. Original questions only: never copy or closely paraphrase a real Cambridge paper or a published question.

```json
{
  "id": "e-t09-01",
  "tier": "core",
  "subs": ["9.2", "9.3"],
  "intro": "Opening context, often a new situation (a person, an investigation, an organism).",
  "figs": [
    { "id": "Fig. 1.1", "kind": "art", "key": "cs-B9.2", "letters": { "A": "left ventricle", "B": "septum", "C": "pulmonary artery" }, "caption": "Fig. 1.1 shows a section through a human heart." },
    { "id": "Table 1.1", "kind": "table", "caption": "Table 1.1 shows the pulse rate of a student.", "headers": ["Time / min", "Pulse rate / beats per minute"], "rows": [["0", "72"], ["2", "128"]] },
    { "id": "Fig. 1.2", "kind": "graph", "type": "line", "caption": "Fig. 1.2 shows …", "x": { "label": "Temperature / °C", "min": 0, "max": 60, "step": 10 }, "y": { "label": "Rate / cm³ per min", "min": 0, "max": 5, "step": 1 }, "series": [ { "name": "Enzyme A", "points": [[0, 0.2], [10, 0.8]] } ] }
  ],
  "parts": [
    { "label": "(a)(i)", "lead": "Optional new information that comes before this part.", "fig": "Fig. 1.1", "stem": "Identify the structures labelled A and B on Fig. 1.1.", "max": 2, "rubric": ["A left ventricle ;", "B septum ;"], "explanation": "Model answer in full." },
    { "label": "(a)(ii)", "stem": "Explain why the wall of structure A is thicker than the wall of the right ventricle.", "max": 3, "rubric": ["…;", "…;", "…;", "…;"], "explanation": "…" },
    { "label": "(b)", "type": "mcq", "stem": "Which row is correct?", "options": ["…", "…", "…", "…"], "correct": 2, "max": 1, "explanation": "…" }
  ]
}
```

- `id`: `e-tNN-01`, `e-tNN-02` … `subs`: the subtopic codes it tests.
- `figs` (optional, 0–3): referred to as Fig. 1.1 / Table 1.1 (number = the question's position in the file, so
  question 3 uses Fig. 3.1, Table 3.1 …). Kinds:
  - `art`: one of the drawn diagrams (`key` from labels.mjs). `letters` maps a letter to the **exact label text**
    of that diagram (case-insensitive, as labels.mjs prints it); those labels are shown as the letters and every
    other label is hidden, so the question can ask the student to identify, name or describe A, B, C. Only
    letter real structures (not arrows' notes like "stops backflow"). Use `"letters": {}` to show it with no labels.
    A hidden label takes its line and its empty box with it. `keep` (optional): labels left as they are, where the
    question makes no sense without them ("Stem", "Root", a graph's axes), never one that gives an answer away.
    `crop` (optional): `[x, y, width, height]` in the drawing's own units, to show only the part the question is about.
  - `table`: `headers` and `rows` (strings), in exam style: headings with units after a slash (`Time / min`).
  - `graph`: `type` `line` or `bar`; numeric axes for line (`min`, `max`, `step`); for `bar` give `x.categories`
    and points as `[categoryIndex, value]`. 1–3 series; realistic, internally consistent data.
- `parts`: `label` in order: `(a)`, or `(a)(i)`, `(a)(ii)`, then `(b)` … Each part `max` marks and `type`
  `written` (default) or `mcq` (4 `options`, `correct` 0-based). `fig` names the figure the part uses (shown just
  above it). Marks per part 1–6.
- Command words as in the 0610 syllabus: State, Name, Identify, Give, Define, Describe, Explain, Suggest, Outline,
  Compare, Calculate, Determine, Predict, Evaluate, Sketch (no sketch parts: nothing can be drawn). Use them
  exactly as the syllabus defines them. About half the marks AO1 (recall with understanding) and the rest AO2:
  data handling, calculations (percentage change, rate, magnification, mean, ratio, energy efficiency), describing
  trends with data quoted with units, explaining patterns, predicting, suggesting in unfamiliar contexts,
  evaluating a method or data.
- Put the mark total for the part only in `max` (the page prints `[2]`); do not write `[2]` in the stem.
- `rubric`: mark-scheme points, Cambridge style: each point ends with ` ;`, alternatives with `/`, and notes in
  capitals: `A` (allow), `I` (ignore), `R` (reject), `AW` (alternative wording), `ORA` (or reverse argument),
  `ecf` (error carried forward). For "Describe the graph"-type parts include the trend and a data-quote point
  with units. For calculations: `correct working ;` then the answer with unit `;`. You may list more points than
  marks (the page caps at `max`; add `max N` wording in the last point if useful), but never fewer.
- `explanation`: a full model answer that would score full marks.
- Written answers of every length are checked at once against the `rubric` by key words (`site/bmark.js`): each point a
  mark, up to `max`. In a long part (4 marks or more) a point must be made within a sentence or two, with the words that
  tell it apart from the other points, so write each point so that it stands alone ("left atrium then left ventricle",
  not "then the other side"). Run `node subjects/biology/test/marks.mjs` after adding questions.
- A part marked by levels (rare in 0610) adds `"levels": [{ "level": 3, "marks": [5, 6], "text": "…" }, …]` from the
  top level down; its `rubric` is then the indicative content. The page suggests a level from the points found, as a
  guide, and the student chooses the mark.
- Questions add no facts beyond the syllabus; data in figures must be plausible.

## cards (real flashcards, not questions)

About **35–60 per topic**, spread over every subtopic (`sub`). Short, one fact each, quick to say aloud:
- front: a term, a structure, a prompt ("Function of the septum", "Word equation for aerobic respiration",
  "Where are the semilunar valves?"); back: the answer in at most ~20 words.
- Cover definitions (front: the term; back: the syllabus definition, may be longer), functions, locations,
  equations, comparisons as single facts, units, named examples, required practical results.
- They must not be copies of the practice questions or of each other. `tier` core or supplement.

## asks.json and where.json

A lesson is one page: each `##` section of the notes with its own diagrams, then the tables, questions and cards.
- `asks.json`: subtopic -> `##` heading (without `[Extended]`) -> the question that ends that section: the id of a
  multiple-choice question of the lesson, or `c:` and the front of one of its cards to say from memory. A section on
  Core content takes a Core question. Renaming a heading needs the same change here.
- `where.json`: several subtopics can share an old lesson (`from`), so its diagrams (`art:`, `vis:`, `dia:`), tables
  (`tab:`), questions (`q:`) and films (`film:`) would show in all of them; this lists the ones each belongs to. What is
  not listed shows in every subtopic that shares the lesson.
- `check.mjs` with no arguments checks both.
