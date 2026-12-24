# Exam technique lessons (subjects/english/technique/*.json)

Cambridge IGCSE First Language English 0500, **2027–2029 syllabus** (first exams June 2027), one lesson per question part.
Each file is a JSON array of lessons. technique.js (subjects/english/technique.js) draws them at
`subjects/english/technique.html#l/<id>`.

## The papers (what the site already follows: subjects/english/paper-mock-data.mjs)
- **Paper 1 Reading**, 2 hours, 80 marks, three texts (A, B, C) on an insert, four questions of 20 marks:
  - Q1: short-answer parts (a), (b), (c)… on Text A, 20 marks in all. The number of parts and their marks vary by paper (1–6 marks each): retrieval ("Give", "Identify"), own words ("In your own words, explain"), and explanation/inference ("Explain how/why", "What does … suggest/represent").
  - Q2(a): selective summary of Text B, 15 marks (Reading 10, Writing 5), continuous prose, own words, no more than 120 words.
  - Q2(b): the writer's attitude/opinion in Text B, 5 marks.
  - Q3(a)–(c): short language questions on Text C, 10 marks (what suggests…, own-words meaning of words, explain what details suggest).
  - Q3(d): writer's use of language (effects) in Text C, 10 marks, about 200–250 words; choose powerful choices including imagery, as many as the question asks.
  - Q4: extended response to Text C written in a given form/voice, 20 marks (Reading 10, Writing 10), about 250–300 words.
- **Paper 2 Directed Writing and Composition**, 2 hours, 80 marks:
  - Section A: Q1(a) 5 marks, a reading question on the texts (e.g. a writer's attitude, or what a phrase contributes). Q1(b) 35 marks (Reading 10, Writing 25): directed writing using both texts (a letter, speech, article or report), evaluating and developing their ideas, about 250–350 words.
  - Section B: Composition, one task from four (two descriptive, two narrative: Q2/Q3 descriptive, Q4/Q5 narrative), 40 marks (content and structure 16, style and accuracy 24), about 350–450 words.
Never state other numbers (assessment objective wording, band marks, exact part letters of a real paper) as fact. Say "in most papers" or "the question tells you" where it varies.

## Accuracy and originality
- Never copy or closely paraphrase Cambridge past papers, mark schemes, examiner reports, Save My Exams or any published guide. Every source text, question and model answer is newly written.
- Describe what earns marks in your own words (e.g. "the top band rewards…"), not quoted descriptors.
- British spelling. Clear, warm, short sentences for a 15–16 year old. No emoji.

## A lesson
```json
{
  "id": "p1-q1-retrieve",            // unique, lowercase, hyphens
  "paper": 1,                          // 1 or 2 (0 for spelling/punctuation lessons used on both)
  "q": "Q1 (a), (b)…",                 // the question part label shown on the card
  "title": "Give and Identify",        // short
  "topic": 0,                          // Planner topic number (see below)
  "marks": "1–2 marks per part",       // short
  "time": "About 1 minute a mark",     // short
  "tests": "One or two sentences: what the examiner is checking.",
  "asks": ["Give two reasons why…", "Identify the phrase which…"],   // typical wordings (2–4)
  "steps": ["Underline the key word…", "…"],                          // 3–6 numbered steps, each one sentence
  "text": { "title": "Text title", "kind": "Text A · magazine article", "body": "Original passage. Paragraphs separated by \n\n. 150–260 words." },
  "question": "The model question on that text, with its mark in square brackets, e.g. Give two reasons… [2]",
  "model": [ { "line": "A sentence of the model answer", "note": "Why this earns the mark, in a few words" } ],   // 2–8 lines
  "weak": [ { "not": "A typical weak answer", "write": "A better version", "why": "The difference in one sentence" } ],   // 2–3
  "earns": ["What gains marks, one point per line"],                   // 3–5
  "tryit": { "question": "A new question on the same text [marks]", "checklist": ["Did you…?"], "sample": "A good sample answer, shown after they try" },
  "check": [ { "q": "Technique question", "options": ["a","b","c","d"], "answer": 0, "why": "One-sentence explanation" } ],  // exactly 4
  "practice": "comprehension"          // optional: the Practice Desk task id (comprehension, summary, attitude, short-language, language, extended, directed, evaluation, descriptive, narrative)
}
```
Composition and directed-writing lessons may use "text" for the task's source text(s) or a short stimulus, and "model" for an annotated model opening or paragraph.

## Planner topics (topic)
0 Comprehension · 1 Summary writing · 2 Language analysis: writer's effects · 3 Extended response to reading ·
4 Directed writing: letters, speeches, articles, reports · 5 Directed writing: evaluating and developing ideas ·
6 Descriptive writing · 7 Narrative writing · 8 Spelling, punctuation and grammar

Check every file with `node subjects/english/technique/check.mjs`.
