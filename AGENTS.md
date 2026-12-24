# Fresh: keep the Planner matched

Every AI working in this repo follows this, without being asked. (Claude reads it through CLAUDE.md.)

The Planner (planner.html) builds students' mock revision timetables. Each session links to the lesson on the subject's site, and ticks itself by reading the progress that site saves. So a change to a subject can break it without any error showing.

**When you change a subject, update the Planner in the same change, and say in your summary what you updated.**

| You changed | Update |
| --- | --- |
| Added, renamed, split or removed a topic or lesson | `planner-links.js` (the links), and `revision-data.js` if the topic list or a topic's name changes |
| The address a lesson, quiz, flashcard or video page opens at (the part after `#`) | `planner-links.js` |
| A `localStorage` key, or what is saved in it | that subject's `count` in `planner-links.js` |
| Gave a topic its first quiz, flashcards or video | add that link in `planner-links.js` |
| Added a new subject | `revision-data.js`, `planner-links.js`, and `SITES` in `tests/planner-sites.test.mjs` |
| The mock exam dates | `mock-date.js` only; read the dates from there, never write them anywhere else |

Wording, styling, or more questions inside a lesson that already exists: the Planner needs nothing.

- Topics are saved by their number. Add new ones at the END of a list in `revision-data.js`. Never reorder or delete one: students' saved timetables would point at the wrong topic. When a new syllabus drops topics, add the new ones at the end and list the old numbers in the subject's `gone` (they stay saved but are no longer shown or planned).
- What is and is not in the school's mocks (`off` and `papersOff` in `planner-syllabus.js`) comes from the school. Never guess it; ask the person you are working with.
- When you edit a Planner file, raise its `?v=` number in `planner.html`.
- Change only your subject's entries. Do not redesign the Planner.

Before you push a subject change, run this (about 2 seconds, nothing to install):

```sh
node --test tests/planner*.test.mjs
```

If it fails, the message names the lesson and the file. Fix the Planner to match the site; do not weaken the test. If it was already failing on main for another subject, leave that and tell the person.
