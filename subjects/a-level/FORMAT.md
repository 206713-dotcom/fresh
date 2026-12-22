# Writing A Level lessons

One folder a subject (`src/<subject>/`), one text file a topic, read by `js/parse.js`. After changing anything run
`node subjects/a-level/build.mjs` (it must report nothing to fix) and raise `V` in `js/app.js` and `embed.js`, and `embed.js?v=` in the subject's page.

| Line | What it is |
| --- | --- |
| `# 3 \| AS \| Enzymes` | Starts a topic: number, `AS` or `A2` (the second year), title. |
| `== 3.1 \| How enzymes work \| blurb` | Starts a lesson: the syllabus section's number, title, one line for the lesson list. |
| `S: …` | First look: the lesson in two or three sentences. |
| `<<<` … `>>>` | The notes. |
| `W: …` | Watch out: a common mistake and the right idea. |
| `M: prompt :: wording` | What earns the marks, scoring words in `**bold**`. |
| `C: question \| *right \| wrong \| wrong \| wrong \| why` | Multiple choice: four options, one starred, in any order. |
| `Q: [4] question` | Written answer, marked by key words: one `+ point :: keys` a mark (or more), then `A: model answer` (one `A:` for each line). A key that starts with `~` is program code, compared with its signs: `~x<=4`. |
| `E: [20] question` | Essay, marked by the student: `+ plan point` lines, then `A: model paragraph`. |

Each on one line. Italics do not work inside bold: write `**a** *b* **c**`. `**bold**`, `*italic*`, `x^{2}`, `H_{2}O`, `` `code` `` and `[[top|bottom]]` (a fraction) work everywhere.

In the notes: `## Section`, `### Smaller heading`, paragraphs, `- ` and `1. ` lists, `| tables |` (first row is the header),
` ``` ` code, and

- `!def Term | meaning` (also a flashcard) · `!study Name (Year) | title | what it found | how it is judged` · `!quote words | who`
- `!eq V = IR | what it means`
- `!flow Title | step | step | step` · `!cycle Title | stage | stage | stage` · `!scale Title | left | right | item @ 20 | item @ 80`
- `!plot Title | x axis | y axis | curve name: 0,0 4,7 10,9 | @point name: 4,7` (0 to 10 each way; two points draw a straight line, more a smooth curve, a dot has guide lines to both axes)
- `!fig id | caption`: a drawing from `figs/<subject>.js`, by its bare name. It goes inside the notes (`<<<` … `>>>`), like every `!` line
- `!key`, `!exam`, `!warn`, `!note`, `!eg`, `!think`, `!analogy` and one line of text

Marking keys: `a|b` either, `a & b` both, `=word` the whole word only, `!word` must not be there. The build fails if a model answer
does not earn full marks or if copying the question earns any.

Every statement of the syllabus is taught in the lesson with its section's number. Write everything in our own words; leave out any
fact, study, date or figure that is not certain.
