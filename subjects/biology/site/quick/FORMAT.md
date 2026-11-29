# Fresh Biology quick revision notes

One file per topic: `subjects/biology/site/quick/tNN.json` (t01 … t21). They appear on the Biology page
"One syllabus, one straight path" as a "Quick revision notes" section: one card per syllabus subtopic (5.1, 6.2 …).

The authority is `subjects/biology/site/extra/syllabus.json` (`subtopics` gives each subtopic's title; `objectives`
gives every numbered objective `{ id, tier, text }`). Read the lessons for the topic in `subjects/biology/src/content.js`
and the notes in `site/extra/tNN.json` and `site/extra2/tNN.json` so the notes agree with what the site teaches.

```json
{
  "topic": "t05",
  "subtopics": {
    "5.1": {
      "points": [ { "t": "An enzyme is a protein that acts as a biological catalyst.", "tier": "core", "obj": ["5.1.2"] } ],
      "terms": ["catalyst", "active site", "substrate"],
      "watch": "Enzymes are denatured, not killed: they were never alive."
    }
  }
}
```

Rules
- Every subtopic of the topic; 4–10 `points` each, in syllabus order. Each point is ONE crisp, exam-ready fact or
  definition, at most 32 words, plain text, British spelling, your own words (never copy Save My Exams or any other site).
- Every objective of the subtopic must be cited in at least one point's `obj`. Tag `tier` exactly as the objective:
  a point covering any Supplement objective is `supplement`. Put Core points first.
- Use the syllabus's own definitions where it gives one (e.g. "Diffusion is the net movement of particles from a region
  of higher concentration to a region of lower concentration down a concentration gradient, as a result of their random
  movement").
- `terms`: 3–8 key words students must use, each appearing word for word in the points.
- `watch`: one common exam mistake for that subtopic, at most 30 words.
- Accuracy first: IGCSE depth, no invented numbers. Valid JSON.
- Check: `node scripts/check-biology-quick.mjs tNN` (from `C:\Users\user\GitHub\fresh`) must print "No problems".
