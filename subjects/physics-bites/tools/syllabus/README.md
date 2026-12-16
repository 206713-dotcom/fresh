# Physics Bites: syllabus additions

The lessons are built from Twistor (subjects/physics/js) by `tools/build-data.js`. Twistor is not edited from here.
Where Physics Bites still misses a statement of the Cambridge 0625 (2026–2028) or 9702 (2025–2027) syllabus, the
additions live in this folder, written in our own words (never copied from Cambridge, Save My Exams or past papers).

Each file is CommonJS:

```js
module.exports = {
  'gcse-suvat': {
    // new sections, put at the end of the lesson (Learn's key ideas and the video)
    sec: [
      { h: 'Heading', p: ['Paragraph with $TeX$ and **bold**.', '…'], eq: 'v = \\frac{s}{t}', box: 'Summary line.', warn: 'Common mistake.',
        ex: ['Two to four spoken sentences for the video: a worked case, everyday picture or the usual slip.', '…'],
        leg: [{ s: '<i>v</i>', m: 'the speed', u: 'm/s', us: 'metres per second' }] }   // leg only when there is eq: 1 to 7 symbols
    ],
    // corrections to Twistor's text, as it reaches Physics Bites: [exact old text, new text]
    fix: [['old words', 'new words']],
    // "In other words" for Twistor's own Cambridge sections (tw-cambridge.js), by their heading
    cam: { 'Distance–time graphs': { ex: ['…', '…'], leg: [ … ] } },
    // practice questions to leave out (tools/build-practice.js), by the start of the question
    drop: ['Does the photoelectric effect on its own prove']
  }
};
```

Rules: `ex` sentences end in a full stop, are under 330 characters, use UK spelling and no e.g., i.e. or etc.;
`m` in a legend does not start with "is". A topic may appear in several files; they are joined.

Check: `PB_OUT=/tmp/pb node tools/build-data.js && PB_OUT=/tmp/pb node tools/explain/check.js <ids>` (from this
folder's parent's parent), then `node tools/build-data.js` for the real data.
