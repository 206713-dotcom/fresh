# Blueprint: full mock papers (`site/content/papers.json`)

Full-length mock papers in the real format of each exam year, read from the syllabus documents
(`C:\Users\user\AppData\Local\Temp\claude\e41b90836d26e5a1\6871629e-b805-42f6-a8d7-0437ac371026\scratchpad\dt\s2027.txt` and `s2028.txt`, section
"Details of the assessment": timings, marks, sections, what is compulsory, answer format).

```json
{
  "papers": [
    {
      "id": "p1-2028-a",
      "edition": "2028",
      "paper": "1",
      "title": "Paper 1 Product Design · Mock A",
      "minutes": 60,
      "marks": 50,
      "instructions": ["Answer all questions.", "…"],
      "technique": ["One line of exam technique for this paper.", "…"],
      "questions": [
        {
          "id": "p1-2028-a-1",
          "stem": "Optional shared context for all parts (a product, a client, a situation).",
          "figure": "optional figure key from site/figures.js (if it exists)",
          "parts": [
            { "id": "p1-2028-a-1a", "q": "…", "marks": 2, "cmd": "describe", "scheme": ["one marking point per mark"], "model": "a full-mark answer", "tip": "examiner-style tip", "lessons": ["mat-hardwoods"] },
            { "id": "p1-2028-a-1b", "type": "design", "q": "Use sketches and notes to design …", "marks": 10, "checklist": [["Two different ideas, clearly drawn", 2], ["…", 2]], "model": "what a top answer shows", "tip": "…" }
          ]
        }
      ]
    }
  ]
}
```

- `type: "design"` parts are sketch-and-notes design tasks: they have a `checklist` of [criterion, marks] (marks add up to the part's marks) instead of a `scheme`; the site lets students tick the checklist against their own sketch.
- Every other part has `scheme` (at least as many points as marks), `model` and `tip`; `lessons` lists the lesson ids that teach it (from site/content/*.json).
- Marks of all parts add up to the paper's `marks`. Questions are original (never copied from Cambridge papers or revision sites), at IGCSE standard, covering the whole syllabus for that paper and year.
- If a 2027 paper lets candidates choose questions (e.g. "answer one question from Section B"), set `"choose": 1` on a `section` object: then use `"sections": [{ "title", "intro", "choose", "questions": [...] }]` instead of top-level `questions`.
- Check with `node scripts/check-dt-papers.mjs` (it must print "No problems").
