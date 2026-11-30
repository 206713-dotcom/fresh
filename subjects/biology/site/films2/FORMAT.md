# Fresh Biology: one video per syllabus subtopic (`site/films2/tNN.json`)

Each topic file holds one film for every subtopic of that topic in `site/extra/syllabus.json` (`subtopics`, e.g. "9.2 Heart").
A subtopic film teaches the whole subtopic: every objective of it appears in at least one scene. Films play in the site's
film engine (`site/bfilms.js`; see the scene kinds below) and are shown on the subtopic's lessons and on the Films page.

```json
{
  "topic": "t09",
  "films": [
    {
      "subtopic": "9.2",
      "title": "The heart: a double pump",
      "lessonId": "lesson-gis-y11-heart",
      "scenes": [
        { "kind": "title", "title": "The heart", "sub": "A double pump", "say": "…", "tier": "core", "obj": [] },
        { "kind": "flow", "steps": ["…"], "say": "…", "tier": "core", "obj": ["9.2.1"] }
      ]
    }
  ]
}
```

- `lessonId`: the lesson that teaches most of the subtopic (see `site/extra2/tNN.json` `objectives`, which maps each objective to lessons).
- 10–16 scenes. First scene `title`, last scene a recap (`list` of the key points). Every scene has `say` (15–40 words of clear,
  exactly correct spoken narration in British English that matches what the scene shows), `tier` ("core" or "supplement",
  exactly as the objectives it covers: a scene covering any Supplement objective is "supplement"; core students only see core
  scenes, so the core scenes must make sense on their own) and `obj` (the objective ids it teaches; may be empty for the title
  and recap).
- Every objective of the subtopic is in at least one scene's `obj`. Use the syllabus wording for definitions.
- Scene kinds and fields (labels 1–5 words): `title` title/sub · `list` items · `flow` steps[3–6] · `cycle` steps[3–6] ·
  `compare` left/right {title, items} · `equation` lhs, rhs, over · `graph` x, y, shape (rise-plateau, peak, rise, fall, sigmoid),
  marks [[0–1, "label"]] · `bars` items [["label", n]], unit (example data says so in the narration) ·
  `particles` mode (diffusion, osmosis, active), left, right · `cell` cellType (animal, plant, bacterium), labels.
- Vary the kinds: no more than three scenes in a row of the same kind; use graphs, cycles, comparisons and equations wherever the
  biology suits them. Accuracy first, IGCSE depth, no invented statistics. Your own words (never copy revision sites).
- Check with `node scripts/check-biology-films2.mjs tNN` (it must print "No problems").
