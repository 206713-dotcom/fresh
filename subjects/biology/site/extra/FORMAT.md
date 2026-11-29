# Fresh Biology extra content: file format

One file per Cambridge IGCSE Biology 0610 topic: `subjects/biology/site/extra/tNN.json` (t01 … t21).
The site loads it and merges it with the lessons in `subjects/biology/src/content.js` (which stay unchanged).

```json
{
  "topic": "t05",
  "notes": {
    "<lessonId from content.js>": [
      { "h": "Section heading", "p": ["Paragraph 1.", "Paragraph 2."], "tier": "core" }
    ]
  },
  "questions": [
    { "id": "x-t05-01", "lessonId": "<lessonId>", "type": "mcq", "tier": "core",
      "stem": "Question text?", "options": ["A", "B", "C", "D"], "correct": 0,
      "explanation": "Why the answer is right (and the common wrong answer is wrong)." },
    { "id": "x-t05-21", "lessonId": "<lessonId>", "type": "written", "tier": "supplement",
      "stem": "Explain why … [3]", "max": 3,
      "rubric": ["One marking point per mark", "…", "…"],
      "explanation": "A model answer in full sentences." }
  ],
  "film": {
    "title": "Short film title",
    "scenes": [ { "kind": "title", "say": "Narration…", "title": "…", "sub": "…" } ]
  }
}
```

## Rules

- **Accuracy first.** Everything must match the Cambridge IGCSE Biology 0610 syllabus (2026–2028) at IGCSE depth. Use British spelling and the syllabus's own terms. No invented statistics, studies or quotations. If unsure of a fact, leave it out.
- **tier**: `"core"` for Core content, `"supplement"` for Supplement (Extended-only) content, following the syllabus.
- **notes**: for EVERY lesson of the topic in content.js, add 2–4 new sections that go beyond what the lesson already says (read its `body`, `sections`, `tips` first and do not repeat them). Each section 70–160 words across 1–3 paragraphs: mechanisms, worked examples, real examples named in the syllabus, links to other topics, and how exam questions test it. Plain text only (no HTML, no markdown).
- **questions**: about 20 `mcq` and 8 `written` per topic, spread across its lessons, each `lessonId` a real lesson id of that topic. MCQs: exactly 4 options, one clearly correct, plausible distractors, `correct` is the 0-based index. Written: put the mark total in the stem like `[3]`, `max` equals it, `rubric` has exactly `max` creditworthy points written the way a Cambridge mark scheme words them. Include calculation questions where the syllabus has them (magnification, percentage change, rate, energy efficiency, etc.). Ids: `x-tNN-01`, `x-tNN-02`, … unique.
- **film**: one short narrated film for the topic, 7–9 scenes. `say` is the narration for that scene: 18–40 words, spoken English, accurate. Each scene uses one of these kinds and fields (keep labels short, 1–4 words):
  - `title`: `title`, `sub`
  - `list`: `items` (3–5 short points)
  - `flow`: `steps` (3–6 steps in order)
  - `cycle`: `steps` (3–6, drawn in a loop)
  - `compare`: `left` `{ "title", "items": [..] }`, `right` `{ "title", "items": [..] }`
  - `equation`: `lhs` [..], `rhs` [..], `over` (text over the arrow, optional)
  - `graph`: `x`, `y`, `shape` one of `rise-plateau` `peak` `rise` `fall` `sigmoid`, `marks` [[0.0–1.0 position, "label"], ..]
  - `particles`: `mode` one of `diffusion` `osmosis` `active`, `left`, `right` (side labels)
  - `cell`: `cellType` one of `animal` `plant` `bacterium`, `labels` [..] (organelles to highlight)
  - `bars`: `items` [["label", number], ..], `unit`
- Valid JSON only (UTF-8, no comments, no trailing commas). Check it parses: `node -e "JSON.parse(require('fs').readFileSync('FILE','utf8'))"`.
