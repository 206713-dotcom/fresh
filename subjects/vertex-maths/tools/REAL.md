# Real past papers

Official competition papers, written out so students sit them inside Vertex (Mock tests → Real papers, and
"Sit it here" on the Past papers page). The organisers allowed this; every paper names its organiser and links
to the original. The PDFs themselves are never copied into the repo: each question is typed out, and only its
diagram is cut from the PDF.

## Files

- `data/real/<id>.js`: one paper (format below). `<id>` is `<org>-<series>-<year>`, e.g. `ukmt-smc-2025`.
- `img/real/<id>/<name>.png`: its diagrams, cut by `tools/real-figs.py`.
- `data/real/index.js`: the list of papers, written by `node tools/build-real-index.mjs` (never by hand).

After adding or changing a paper run, from `subjects/vertex-maths`:

```sh
node tools/build-real-index.mjs && node tools/check-real.mjs
```

## A paper file

```js
// Senior Mathematical Challenge 2025 · UK Mathematics Trust. Questions © UKMT, used on Vertex with permission.
export const meta = {
  id: 'ukmt-smc-2025', contest: 'ukmt', series: 'smc', name: 'Senior Mathematical Challenge 2025', short: 'SMC 2025',
  year: 2025, date: '2025-10-09', level: 'senior', minutes: 90, style: 'choice',
  scoring: {start: 25, correct: 4, wrong: -1, blank: 0},
  org: 'UK Mathematics Trust', paper: 'https://ukmt.org.uk/…/SMC_2025_paper.pdf', solutions: 'https://ukmt.org.uk/…/SMC_2025_Solutions.pdf',
};
export default [
  {q: 'Pablo has 100 identical small cubes. He uses some of them to build the largest possible solid cube.\nHow many of the small cubes are left over?',
    c: ['16', '27', '36', '73', '92'], a: 2, t: 'nt-factors', s: 'The largest cube needs $4^3 = 64$ cubes, since $5^3 = 125$ is too many, so $100 - 64 = 36$ are left.'},
  {q: 'The diagram shows …', img: 'q2', c: ['$\\frac{1}{3}$', '$\\frac{1}{4}$', '$\\frac{3}{8}$', '$\\frac{2}{9}$', '$\\frac{4}{9}$'], a: 3, t: 'ge-areas', s: '…'},
];
```

`meta`
- `contest`: the Vertex competition (`amc`, `aime`, `usamo`, `ukmt`, `kangaroo`, `australian`, `euclid`, `imo`).
- `level`: `junior`, `intermediate`, `senior` or `olympiad`. `style`: `choice` (A–E), `integer` (a whole-number answer
  typed in), or `proof` (written solutions, marked by the student). A question can set its own `style: 'integer'` on a
  choice paper (SMC 2026 ends with three typed answers); it then has no `c` and `a` is the number.
- `scoring`: exactly as the paper's instructions say. Each of `correct`, `wrong` (a negative number), `blank` is a
  number, or a list with one number per question when it changes through the paper (UKMT papers before the
  start-on-25 rule: `correct: [5 ×15, 6 ×10]`, `wrong: [0 ×15, -1 ×5, -2 ×5]`). `start` is the marks everyone
  starts with (0 if none). Proof papers: `correct` is the marks per problem.
- `paper`, `solutions`: links to the organiser's PDFs.
- `permission`: leave out when the organiser allowed the paper on Vertex (UKMT). `false` drops "used with permission"
  from the credit line (the IMO papers).
- `first`: the number the paper gives its first question, when not 1 (IMO Day 2 is Problems 4–6: `first: 4`).

Each question
- `q`: the question exactly as printed, word for word. Maths in `$…$` (KaTeX), `\n` between paragraphs. Write
  `\\` for a TeX backslash inside the JS string. Keep the paper's spelling, names and units.
- `img`: the diagram's file name (no `.png`), shown under the question, when there is one.
- `c`: choice papers: the five options A–E, each a string (`$…$` for maths) or `{img: 'q24a'}` for a picture
  (`{img: 'q13a', wide: true}` for a long strip, shown the full width of the answer).
- `a`: choice papers: the index of the right option (A = 0 … E = 4); integer papers: the number. When the organiser
  accepted more than one answer, list them, the official first: `a: [80, 81]` (AIME II 2022 Q8). Always from the
  official solutions or answer key, never worked out alone.
- `t`: the Vertex topic it practises most (an id from `js/catalog.js`, e.g. `ge-areas`), for feedback.
- `s`: a short solution in our own words (1 to 4 sentences), from the official solution's idea. Proof papers:
  `s` is a list of paragraphs, a full solution.

## Diagrams

```sh
python3 tools/real-figs.py find paper.pdf /tmp/cands      # every diagram found, with its question and box
python3 tools/real-figs.py cut paper.pdf 2 489 107 573 182 img/real/ukmt-smc-2025/q2.png
```

A paper with no PDF to cut from (the AMC and AIME, whose text comes from the AoPS wiki's copy) has its diagrams redrawn
as SVG: `img: 'q5.svg'` (the name with `.svg`), shown with the caption "Diagram redrawn for Vertex". Such a paper links
`paper` and `solutions` to the AoPS wiki pages, and the credit line says so.

`find` saves candidates to look at; copy the right ones (or `cut` a box by hand: page, then x0 y0 x1 y1 in PDF
points from the top left) to `img/real/<id>/q<n>.png`, pictures in options as `q<n>a.png` … `q<n>e.png`. Look at
every image before keeping it: whole diagram, its labels, nothing from the text around it.
