# History lessons (subjects/history-lessons/<topic>.json)

Real teaching for every section of every topic in The Gallery (Cambridge IGCSE History 0470). history.js shows them on the
topic page (`#history-topic-<topic>`), above each section's key facts, with a timeline of the whole topic at the top.
One file per topic, named after the topic id (revolutions, italy, … the ids in history-study-a.js, history-study-b.js and
history-study-depths.js). Check with `node subjects/history-lessons/check.mjs`.

```json
{
  "topic": "revolutions",
  "sections": [                      // one per section, in the same order and with the same titles as history-study-*.js
    {
      "title": "France and the February Revolution",
      "story": "Paragraphs separated by \n\n. 250–380 words. Tells what happened and why, in order, as a good teacher would explain it: causes, events, results. Mark 6–12 key words **like this** the first time they come up: people, events, treaties, terms.",
      "dates": [["February 1848", "Louis-Philippe abdicates; the Second Republic is proclaimed"]],   // 4–7, in order
      "points": [{ "k": "Cause", "t": "One sentence" }],   // 3–5; k is Cause, Consequence, Turning point, Significance or Debate
      "model": {
        "q": "The section's 10-mark question, copied exactly from history-study-*.js",
        "paras": [{ "text": "A paragraph of the answer", "note": "What it does for the mark: e.g. Level 4: explains a factor with specific evidence" }],   // 3–5 paragraphs, 280–420 words in all, ending with a supported judgement
        "level": "One sentence: why this reaches the top level"
      },
      "mistake": { "not": "A typical weak sentence", "write": "A better version", "why": "One sentence" }
    }
  ]
}
```

## Rules
- Accuracy first. Only well-established facts that agree with the section's facts in history-study-*.js and history-content.js. Dates, names and numbers must be right; leave out anything you are not sure of. No invented quotations; quote a source only if it is in the repo already.
- Write for a 15–16 year old: clear, warm, short paragraphs, British spelling, no emoji.
- Original writing: never copy textbooks, Save My Exams, mark schemes or examiner reports.
- Model answers follow Cambridge 0470 levels in spirit (explained, supported, balanced, a justified judgement) without quoting the official descriptors.
- No `${`, no HTML.
