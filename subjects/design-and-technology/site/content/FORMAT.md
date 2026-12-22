# Blueprint (Fresh Design & Technology): content format

One file per unit in `subjects/design-and-technology/site/content/`:

| file | unit | syllabus (2028–2030 numbering, plus the 2027 equivalents) |
|---|---|---|
| `design.json` | Designing | 1.1 influences, 1.2 designing principles, 1.3 communicating designs, and the project (2027 section 2) |
| `systems.json` | Making principles and systems | 1.4 making principles, 1.5 material classification, 1.6 structures, 1.7 mechanisms, 1.8 electronics |
| `materials.json` | Materials | 2.1 polymers, timbers and boards, metals, composites, smart materials; 2027 Resistant Materials materials, heat treatment |
| `making.json` | Making and manufacture | 2.2 making processes, joining, finishing, safe working; 2.3 commercial manufacturing; 2.4 product analysis; 2.5 use of technology (CAD/CAM); 2027 Resistant Materials equivalents |

The authority is `subjects/design-and-technology/site/data/syllabus.json`: `editions["2028"].subtopics` (numbered 1.1 … 2.5.3)
and `editions["2027"].subtopics` (sections 1, 2, 3 with numbered points). The full syllabus text is also at
`C:\Users\user\AppData\Local\Temp\claude\e41b90836d26e5a1\6871629e-b805-42f6-a8d7-0437ac371026\scratchpad\dt\s2027.txt` and `s2028.txt` (tables
of materials, processes and examples are there). The old site `subjects/design-and-technology/legacy.html` (until it is moved: `index.html`)
holds RM Revise's content (MATERIALS, PROCESSES, JOINTS, TOOLS, ADHESIVES, METALJOIN, TEMPER, FINISHES, QUIZ, WRITTEN,
CHALLENGE, GLOSS, PATH, TOPICS and the page text in PAGES): every fact in it for your unit must survive in your lessons.

```json
{
  "unit": "materials",
  "title": "Materials",
  "lessons": [
    {
      "id": "mat-hardwoods",
      "title": "Hardwoods",
      "paper": "3",
      "editions": ["2027", "2028"],
      "syllabus": { "2028": ["2.1.2.1"], "2027": ["3.4"] },
      "summary": "One sentence: what this lesson teaches.",
      "sections": [ { "h": "Heading", "p": ["Paragraph.", "Paragraph."], "editions": ["2027"] } ],
      "tables": [ { "title": "…", "headers": ["Timber", "Properties", "Uses"], "rows": [["Oak", "…", "…"]], "note": "optional" } ],
      "diagrams": [ { "kind": "compare", "title": "…", "caption": "…", "left": { "title": "…", "items": ["…"] }, "right": { "title": "…", "items": ["…"] } } ],
      "keywords": ["tannic acid", "close grained"],
      "tips": ["Exam tip in one sentence."],
      "mistakes": ["A common wrong answer and the right idea."],
      "lab": "materials",
      "mcq": [ { "id": "mat-hw-1", "q": "…", "options": ["…", "…", "…", "…"], "answer": 1, "why": "…" } ],
      "written": [ { "id": "mat-hw-w1", "q": "…", "marks": 3, "cmd": "explain", "scheme": ["one marking point per mark, short"], "model": "A full-mark answer." } ],
      "cards": [ { "front": "…", "back": "…" } ],
      "films": [ { "title": "…", "scenes": [ { "kind": "title", "say": "…", "title": "…", "sub": "…" } ] } ]
    }
  ],
  "quick": { "2.1.2": { "points": ["…"], "terms": ["…"], "watch": "one common mistake" } }
}
```

## Per lesson
- `editions`: which exam years the lesson is for ("2027", "2028" or both). A section can narrow this with its own `editions`.
- `syllabus`: the point ids (or subtopic ids) it teaches, for each edition it belongs to.
- `sections`: 5–10 sections, 70–240 words each (much more depth than the old app: every syllabus point taught fully, with examples, reasons and comparisons), plain text, British spelling, your own words (never copy revision sites).
  Write to the command words: describe, explain, compare, evaluate.
  A lesson opens one section at a time, so each must stand on its own. In `p`, a line starting `1. `, `2. ` … is a numbered step
  (start each list at 1), a line starting `- ` is a list item, and `A typical part reads: "…"` is shown as an exam question.
  `ask` (optional) is the question at the end of the section: the id of one of the lesson's `mcq`, or the number (from 0) of one of its
  `cards` to say from memory. Ask only what that section has just taught.
- `after` (on a table or diagram, and in `data/figure-map.json`): the section it follows, counting from 0 through every section of the lesson,
  whatever its `editions`. In a year without that section it follows the one before.
- `tables`: at least one (2–6 columns, 2–10 rows, short cells).
- `diagrams`: at least one; kinds and fields (labels 1–5 words):
  `flow` steps[3–6] · `cycle` steps[3–6] · `compare` left/right {title, items} · `list` items · `bars` items [["label", n]], unit ·
  `graph` x, y, shape (rise-plateau, peak, rise, fall, sigmoid), marks [[0–1, "label"]] · `equation` lhs, rhs, over ·
  `parts` items [["Part", "what it does"]] (3–8).
- `keywords`: 6–14, each appearing word for word in the lesson's text.
- `mcq`: 6–10 per lesson, four options, `answer` is the index (spread answers across A–D), `why` explains.
- `written`: 3–5 per lesson, exam style (1–8 marks), `scheme` has at least as many points as marks, `model` is a full-mark answer.
- `cards`: 8–14 flashcards.
- `films`: 1 per lesson for most lessons (at least half of them): 6–9 scenes, kinds title/list/flow/cycle/compare/graph/bars/equation,
  `say` 15–34 words of clear spoken narration matching the scene.
- `lab` (optional): one of sketch, projection, materials, joints, processes, tools, mechanisms, structures, electronics.

## Per unit
- `quick`: one entry for every syllabus subtopic of the unit (2028 ids; add 2027 ids for 2027-only content): 7–14 exam-ready points of at most
  32 words that together cover every syllabus bullet of that subtopic, 3–8 terms that appear in them, one `watch` line.

## Rules
Accuracy first, IGCSE depth, no invented statistics (example data says so). Valid JSON. Check with
`node scripts/check-dt-content.mjs <unit>` from `C:\Users\user\GitHub\fresh`; it must print "No problems".
