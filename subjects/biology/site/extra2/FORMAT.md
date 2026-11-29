# Fresh Biology, pass 2: syllabus audit, tables, diagrams, films and key words

One file per topic: `subjects/biology/site/extra2/tNN.json` (t01 … t21). It adds to the lessons in
`subjects/biology/src/content.js` and to the pass-1 files in `subjects/biology/site/extra/tNN.json` (read both first;
neither may be edited).

The authority is the official syllabus, already extracted to `subjects/biology/site/extra/syllabus.json`:
`objectives` is a list of `{ id: "5.1.4", tier: "core" | "supplement", text }`. Topic NN's objectives are the ids that
start with `NN.`. You may look at Save My Exams' Cambridge IGCSE Biology revision notes for your topics only to judge depth
and spot missing points. Never copy, paraphrase closely or quote their text, diagrams or questions: everything you write must
be your own words, checked against the syllabus.

```json
{
  "topic": "t05",
  "objectives": { "5.1.1": ["<lessonId>", "..."], "5.1.2": ["<lessonId>"] },
  "notes": { "<lessonId>": [ { "h": "Heading", "p": ["Paragraph."], "tier": "core", "obj": ["5.1.4"] } ] },
  "tables": { "<lessonId>": [ { "title": "Table title", "headers": ["A", "B"], "rows": [["…", "…"]], "tier": "core", "note": "optional one-line caption" } ] },
  "diagrams": { "<lessonId>": [ { "kind": "flow", "title": "…", "caption": "…", "tier": "core", "steps": ["…"] } ] },
  "keywords": { "<lessonId>": ["active site", "substrate", "…"] },
  "films": [ { "lessonId": "<lessonId>", "title": "…", "scenes": [ { "kind": "title", "say": "…", "title": "…", "sub": "…" } ] } ]
}
```

## What to do, per topic

1. **objectives**: map EVERY objective of the topic (Core and Supplement) to the lesson ids that teach it. Every objective
   must have at least one lesson. Read the lesson `title`, `body`, `sections`, `tips` and the pass-1 notes to decide.
2. **notes**: for every objective that the existing lesson text plus pass-1 notes do not cover fully and accurately, write
   1–3 new sections in the best lesson, tagged with `obj` (the objective ids they cover) and the objective's `tier`. Write
   to the syllabus wording: if it says "describe", describe; if "explain", give the mechanism. 70–180 words per section,
   1–3 paragraphs, plain text, British spelling. Do not repeat what is already there. It is fine to add nothing for a
   lesson that already covers its objectives well, but most topics have gaps: find them.
3. **tables**: at least ONE table for every lesson (two where it helps): comparisons (e.g. arteries v veins v
   capillaries), summaries (enzyme, substrate, products, where made), data for practicals (hypothetical, labelled
   "example data"), word/meaning lists. 2–6 columns, 2–10 rows, short cells. Accurate to the syllabus.
4. **diagrams**: at least ONE diagram for every lesson, using one of these kinds (same fields as the films; keep every
   label 1–5 words):
   - `flow` `steps` [3–6] · `cycle` `steps` [3–6] · `compare` `left`/`right` `{title, items}` · `equation` `lhs`/`rhs`/`over`
   - `graph` `x`, `y`, `shape` (`rise-plateau` `peak` `rise` `fall` `sigmoid`), `marks` [[0–1, "label"]]
   - `bars` `items` [["label", number]], `unit` · `cell` `cellType` (`animal` `plant` `bacterium`), `labels`
   - `particles` `mode` (`diffusion` `osmosis` `active`), `left`, `right`
   - `parts` `items` [["Structure", "its function"], …] (3–8): a labelled structure-and-function diagram
   - `gis` `key`: one of the ready-made labelled diagrams: plant-cell, animal-cell, bacterial-cell, leaf, root-stem,
     digestive, tooth, villus, enzyme, heart, vessels, lungs, alveolus, urinary, nephron, reflex, synapse, eye, skin,
     flower, wind-flower, male, female, fetus, dna, carbon, nitrogen, fermenter, growth-curve (use only where it fits).
   Every diagram has a `title` and a one-sentence `caption` saying what it shows.
5. **keywords**: 6–14 key words or short phrases per lesson that students must use in exam answers. Each must appear,
   word for word (case-insensitive), in that lesson's text or in your/pass-1 notes for it.
6. **films**: THREE new films for the topic, each about one lesson (`lessonId`), 6–9 scenes, scene kinds and fields as
   in `subjects/biology/site/extra/FORMAT.md` (the kinds above except `parts` and `gis`). `say` is 15–34 words of clear,
   spoken, exactly-correct narration that matches what the scene shows. Different lessons from each other and from the
   topic's pass-1 film.

## Rules

- Accuracy first: match the 2026–2028 syllabus at IGCSE depth; Core v Supplement exactly as `syllabus.json` says. No
  invented statistics, studies or quotations; data in tables and graphs is example data and says so.
- Every lesson id must be a real lesson of that topic. Valid JSON (no comments, no trailing commas). Check it:
  `node scripts/check-biology-extra2.mjs tNN` (from `C:\Users\user\GitHub\fresh`) must print "No problems".
