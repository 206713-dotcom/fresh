# Lesson films: scripts

Every lesson in the Literature course has a film. It is drawn live on a dark green board in clean, readable type
(lit-film.js; Linze asked for readable boards instead of handwriting, December 2026) and narrated by one recorded voice (Kokoro `am_fenrir`, rendered by `.lit-narration/`).
This file is the script format and, more importantly, **the tone**. Run
`node english-study-desk/course/films/check.mjs` after writing: it must print `all ok`.

## The tone (copy this exactly)

The model is a Fresh physics film. Its narration, word for word, opens like this:

> Okay, so you've definitely done this. You walk across a carpet, you reach for the door handle, and ouch!
> You get a little shock. Now lightning looks completely different, but it's actually the same thing, it's
> just much, much bigger. In both cases electric charge is pushing on other electric charge, so today we're
> going to work out exactly how hard it pushes. We'll start with just two tiny charges, and by the end
> you'll be able to explain why you're safe inside a car in a thunderstorm.

and later:

> And this is what he found. First, if you double one of the charges, the force doubles. That feels pretty
> reasonable. But here's the surprising part. … It's a bit like a torch shining on a wall. …
> OK, so let's write that down. … Don't let that scare you. … Let's try it with something real. …
> And the most common mistake here? People forget to square the r, so when you write it, say it out loud.
> R squared. Okay, your turn. … What's the new force? Pause the video if you want some more time. …
> Alright. Three times the charge makes the force three times bigger … Now here's something a bit crazy. …
> And here's a tip. In the exam, don't just write the equation. Say why … The words "by symmetry" can win
> you a mark. … OK, let's put it all together. … So here's one for the comments. … Have a look back at the
> last question and tell me why. There are free notes and loads more questions on Fresh at gisfresh.me.
> Thanks for watching, and I'll see you in the next one.

So:
- **Talk to one student, out loud.** "you", "we", "I". Contractions (you've, it's, don't). Short sentences.
  Spoken rhythm: "Not twice as strong." "It isn't. It's the metal." Never read like notes.
- **Open with a hook from the student's own life** (a moment they have definitely had), connect it to the
  text, then promise: "today we're going to…, and by the end you'll be able to…".
- **One idea at a time**, each with an everyday comparison ("It's a bit like…").
- Signposts in that voice: "Have a look at this line." "So why does that happen?" "Well, …" "But here's the
  surprising part." "OK, so let's write that down." "Now here's something a bit strange." "Right, now for
  the big idea in this lesson." "Last one, and this is a proper exam question."
- **A worked example on real words** from the text: put the quotation on the board, circle the word, say
  what it suggests, then what it does to the reader.
- **The most common mistake**, said plainly, then how to fix it ("so when you write it, …").
- **Your turn** (one or two per film): ask, then "Pause the video if you want some more time." Then
  "Alright." and the answer, with the reasoning. If the tempting wrong answer is common, say so kindly
  ("if you were tempted by…, don't worry, that's exactly what the question wanted you to do").
- **An exam tip** ("And here's a tip. In the exam, …" with the words that win a mark).
- **"OK, let's put it all together."** A recap of 3–4 points.
- **End:** "So here's one for the comments." + a question that makes them think, then exactly:
  "There are free notes and loads more questions on Fresh at gisfresh.me. Thanks for watching, and I'll see
  you in the next one."
- British spelling and words (jumper, torch, revise, Year 10), warm and never babyish, never sarcastic.
- No headings read aloud, no lists read as lists, no "In this video we will discuss".
- Length: 5–8 minutes, about 750–1100 spoken words.

## Accuracy
Same rules as ../FORMAT.md: quotations exact and already in this repo (poem-notes `cue` lines and method
`quote` fields, set-text files, the lesson's own course JSON); facts as in the repo's notes; nothing
invented about the texts. Hooks and comparisons from everyday life are yours to write.
Write every word for the ear: no symbols, no "e.g.", no brackets, numbers as words where spoken. Names the
voice may stumble on are fine: the renderer fixes their pronunciation.

## File: `films/<topic>.json`

```json
{ "topic": "v1", "films": { "v1-7": { "scenes": [ SCENE, SCENE ] } } }
```

A **scene** is one board; the board is wiped at the start of each scene.

```json
{ "label": "Your turn", "beats": [ BEAT, BEAT ] }
```
`label` is the heading top left (yellow), e.g. "Follower", "The ploughman", "Example",
"Your turn", "The big idea", "Exam question", "What you know now". Use "" for the hook and the ending.

A **beat** is what the voice says while something is added to the board:

```json
{ "say": "Have a look at this line.", "add": [ ITEM ] }
```
`say` is one to three sentences. `add` (optional) lists what appears as this beat starts. A scene has
2–9 beats; keep a board readable (at most about six items on it).

### Items
| Item | What it draws |
| --- | --- |
| `{"big": "Follower"}` | big title, centre (hook and title boards) |
| `{"icon": "plough"}` | a chalk line drawing, centre-left (see the list below) |
| `{"q": "exact quotation", "ref": "line 4"}` | a quotation written on in white, centre |
| `{"mark": "word", "how": "circle"}` | circles (`circle`, `underline` or `box`) that word in the last quotation |
| `{"mark": "word", "how": "underline", "note": "a sailing ship"}` | …and writes a peach label beside it with an arrow |
| `{"t": "a short clear line", "c": "white"}` | a line in the right-hand column; `c` is white, yellow, green, peach or blue |
| `{"chain": ["wing", "suggests", "a ship in full sail"]}` | an arrow chain, like "2 × r → ¼ of F" |
| `{"x": "a weak thing students write"}` | written, then struck through in red |
| `{"ok": "the better version"}` | written in green with a tick |
| `{"ask": "the question", "secs": 8}` | Your turn: the question and a countdown ring (`secs` 5–12 thinking time after this beat) |
| `{"pic": [7, 2]}` | a Hullabaloo chapter picture (chapter 7, scene 0–3 of its storyboard in `set-text-storyboards.js`), pinned centre; the first one is also on the poster |
| `{"end": true}` | the end card: gisfresh.me |

Icons: book, pen, door, heart, crown, clock, eye, house, tree, moon, sun, rain, mask, curtain, scroll,
letter, bird, flower, boat, star, chain, bulb, mountain, plough, monkey, ring, crowd, mirror, road, fire,
child, hand, wave, key.

**Board text must make sense without the voice**: every `t`, `chain`, `x`, `ok`, `note` and `ask` is a short
plain sentence or clear phrase a student understands on its own ("Through the child's eyes, the father is a
ship.", not "full sail, An expert., Mapping"); at most about 10 words a line and 5 items a board. `x` shows
labelled "Not this", `ok` labelled "Write this". Board text can change without recording again: the recording
depends only on `say` and `secs`.

Every film: a hook board ("" label, a `big` title or an icon), teaching boards, at least one quotation
board with `mark`s, a common-mistake beat (`x` then `ok`), one or two `ask` boards (label "Your turn"),
an exam-tip beat, a "What you know now" board, and a final board with `{"end": true}` whose last beat says
the sign-off above.

## Hullabaloo films (`films/hbc.json`)
One film per chapter lesson (`hbc-1` to `hbc-25`), in the same tone as the poem films, with one to three
`pic` boards from the chapter (at least two). A chapter film quotes only its own chapter, with `ref`
"Chapter N", and only the checked quotations in `HBC_QUOTES` in `check.mjs`; a chapter with none there teaches
through its pictures and the analysis and borrows no other chapter's lines. Like the poem films, each has an
"Exam question" board, and every board but the last has at least two things on it. The Videos tab plays these films on its Hullabaloo
chapter pages (`#video/hullabaloo/<n>`), with the illustrated story video as the Story version.

Check one file: `node english-study-desk/course/films/check.mjs english-study-desk/course/films/hbc.json`.
