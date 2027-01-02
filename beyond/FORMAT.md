# Fresh Beyond — content format

Beyond (`/beyond/`) is Fresh's university and olympiad site. It is a fork of Quilio Chemistry's engine
(`subjects/chemistry/`): the same lecture text format, course tree, notes renderer, practice sets, KaTeX maths and films,
re-themed for Beyond. First course: **University Calculus** — Calculus 1 and Calculus 2 (first-year university, roughly
the content of a standard single-variable calculus sequence, e.g. MIT 18.01 / a Stewart-style Calc I and II).

## 1. Lecture text files — `beyond/src/<file>.txt` (Quilio format, read by `beyond/js/parse.js`)
Exactly Quilio's format (read `subjects/chemistry/js/parse.js` and any `subjects/chemistry/src/*.txt` to see it). One file
holds many lectures:

```
== c1-2-3                       ← lecture id (unique, lowercase)
S: First look: 2–4 sentences, the idea in plain words.
<<<
## Heading
A paragraph with inline maths $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$.
$$\int_a^b f(x)\,dx = F(b)-F(a)$$          ← display maths on its own line
- bullet
| table | header |
| a | b |
!def Derivative | the instantaneous rate of change …
!key A key idea in one line.
!warn A common mistake.
!exam How this is examined / how to set out the working.
!note A side note.
### Worked example 1
Problem, then the solution step by step (each step on its own line, with the reason).
>>>
F: $\frac{d}{dx}x^n=nx^{n-1}$ :: power rule
W: Writing $\frac{d}{dx}e^{2x}=e^{2x}$ (forgetting the chain rule factor 2).
C: [1] Question text with $maths$? | wrong | *right | wrong | wrong        ← multiple choice, * marks the answer
N: [2] Numeric question … give your answer to 3 s.f. = 2.718 ~ 0.005          ← numeric: = value ~ tolerance
X: [2] Differentiate $x^3\sin x$. = 3*x^2*sin(x) + x^3*cos(x)                ← expression answer (Beyond addition), plain JS-style maths: + - * / ^ sqrt sin cos tan exp ln log abs pi e asin acos atan sinh cosh; variable x (or say "in t" for another variable: X: [2] … (in t) = …)
Q: [4] Written / proof question …
+ marking point :: keyword|alternative|synonym
+ marking point :: …
A: A full model solution.
```

Rules: lectures are LONG and at the level of top universities (MIT 18.01, Caltech Ma 1a/1b, Stanford Math 19–21,
Harvard Math 1a/1b; Cambridge/Oxford first-year analysis for rigour): every lecture has S:, notes of roughly 2,500–4,000
words (intuition → precise definitions and theorems with hypotheses → "### Proof" sections for key results → at least
4–6 "### Worked example" sections → a "### Going deeper" section), F: lines for its key formulas, at least two W:, and
**at least 20 questions** mixing C:, N:, X: and Q: (routine → hard; the last 3–4 at top-university problem-set / olympiad level). Use LaTeX that KaTeX
supports. Be mathematically exact; state conditions (continuity, convergence, domains). Your own words and your own
examples (never copy textbooks or websites).

## 2. Course tree — `beyond/data/tree-<part>.json`
Each content part writes its own tree fragment (the site merges them in order):
```json
{ "course": "calc1", "part": "calc1-a", "files": ["src/c1a.txt"],
  "topics": [ { "n": "1", "title": "Limits and continuity", "lectures": [
      { "id": "c1-1-1", "code": "1.1", "title": "…", "blurb": "one line", "mins": 25 } ] } ] }
```
Courses: `calc1` (Calculus 1) and `calc2` (Calculus 2). Lecture ids: `c1-<topic>-<n>` and `c2-<topic>-<n>`.

## 3. Films — `beyond/films/<part>.json`
One short narrated film per lecture (at least 80% of lectures), 8–15 scenes and about four minutes, drawn live by
`js/films.js` in the video lessons' player (`js/video-lessons.js`). A lecture with a video lesson (section 7) shows that instead.
```json
{ "part": "calc1-a", "films": [ { "lecture": "c1-2-3", "title": "…", "scenes": [
  { "kind": "title", "title": "The derivative", "sub": "Slopes from limits", "say": "…" },
  { "kind": "graph", "h": "Closer and closer", "fn": "x^2", "x": [-1, 3], "y": [-1, 9], "show": ["secant 1 2", "tangent 1"], "label": "y = x²", "say": "…" },
  { "kind": "equation", "h": "Now do it properly", "lines": ["f'(1)=\\lim_{h\\to0}\\frac{(1+h)^2-1}{h}", "=2"], "say": "…" },
  { "k": "q", "q": "Find the slope of $x^2$ at $x=3$.", "qn": "Find the slope of x squared at x equals three.", "a": "$6$",
    "w": ["$2x$ at $x=3$"], "an": "Six. The slope is two x, and x is three.", "m": 1 } ] } ] }
```
Scene kinds:
- `title` {title, sub} (the film's own first picture is drawn behind it) · `list` {items} · `steps` {steps (≤6)} ·
  `compare` {left:{title,items}, right:{title,items}}
- `equation` {lines: [LaTeX…]} — revealed line by line
- `graph` {fn (JS-style expression in x; use ";" to plot several: "sin(x); x"), x:[min,max], y:[min,max], label?,
  show?: any of "tangent a", "secant a b", "area a b", "riemann a b n left|right|mid", "point a", "asymptote x=a",
  "hole a", "limit a" (zooms toward x=a), "taylor a n" (Taylor polynomial of fn about a, degree n), "slopefield"}
- `series` {term: "1/n^2" (JS-style in n), n: 20, show: "partial" | "terms" | "both", limit?: number}
- `param` {x: "cos(t)", y: "sin(t)", t:[0, 6.283]} · `polar` {r: "1+cos(t)", t:[0, 6.283]}
- `{k: "q", q, qn, a, w, an, m}` — one question a film: the player stops there, then the answer and why (as in section 7).
- Another file can add a kind: `Films.kind(name, { build(st), overlay(st), paint(g, st, u, T) })`, with `Films.kit` to draw with.

Every scene except the title has `h`, a short plain heading (44 characters at most). What a scene shows appears with the
sentence that names it: the i-th item with the i-th sentence that is left after the opening one, or by hand with
`at: [k0, k1, …]` (sentence numbers from 0, which may be fractions).

**What it says.** `say` is 14–95 words, usually 30–60, and it is what one teacher would say to one student: short sentences,
contractions, "you" and "let's". Open on something the student has seen or felt, never on "In this film". Ask the question they
are about to ask, compare with everyday things, name the usual mistake, and end on what to remember. The picture shows the
symbols; the voice says what they mean, and never reads the board out. Write numbers and symbols in words ("two pi", "x squared"):
the checker refuses digits and symbols. Accurate maths and physics only, and it must fit exactly what the scene shows.

**The recording** is one MP3 per film, `beyond/audio/films2/<lecture>.mp3` in the fresh-media repo, with its timing in
`beyond/audio/films/<lecture>.json` here ({sig, voice, d, s}, as for video lessons). How to record:
`.beyond-narration/README.md`. A film whose words changed no longer
matches its `sig`, so the device's voice reads it until it is recorded again. Raise `V` in js/films.js when a film changes.

## 4. Check
`node scripts/check-beyond.mjs` (written by the site agent) validates parse warnings, ids, tree, question counts,
expression answers (they must evaluate), KaTeX syntax and films. It must print "No problems".

## 5. Calculus 3 (multivariable) additions
Course `calc3` ("Calculus 3: Multivariable", the level of MIT 18.02 / Caltech Ma 1c / Stewart ch. 12–16), parts
`calc3-a` (`src/c3a.txt`, `data/tree-calc3-a.json`, `films/calc3-a.json`) and `calc3-b` (`src/c3b.txt`, …). Ids `c3-<topic>-<n>`.

**Several-variable X: answers.** Write the variables in the tag: `X: [2] Find $f_x$ for $f=x^2y+\sin(xy)$. (in x,y) = 2*x*y + y*cos(x*y)`.
Up to three variables (`(in x,y)`, `(in x,y,z)`, `(in r,t)`, `(in u,v)` …). Checked numerically at random points where both sides
are defined. Answers are scalars: for a vector, ask for one component, the magnitude or a dot product. `(+C)` is not used here.

**New film scene kinds** (drawn by the film engine; `fn` and components are JS-style maths in the named variables):
- `surface` {fn: "x^2 - y^2" (in x,y), x:[a,b], y:[c,d], z?:[lo,hi], show?: any of "contours", "point a b", "tangentplane a b",
  "gradient a b", "slice x=a", "slice y=b"} — a shaded 3D surface z = f(x,y) that turns slowly.
- `contour` {fn (in x,y), x:[a,b], y:[c,d], levels?: n (default 9), show?: any of "point a b", "gradient a b", "gradients"
  (a grid of gradient arrows), "constraint <expr in x,y>" (the curve expr = 0, for Lagrange multipliers)} — a level-curve map.
- `field` {p: "-y", q: "x" (in x,y), x:[a,b], y:[c,d], show?: any of "curve <x(t)>; <y(t)> t0 t1" (a path drawn through the field),
  "flow" (particles carried along)} — a 2D vector field F = (p, q) as arrows.
- `space` {x: "cos(t)", y: "sin(t)", z: "t/4", t:[t0,t1], show?: any of "tangent t0", "frame t0" (T, N, B at t0)} — a 3D space curve.
- `region` {lower: "x^2", upper: "x" (in x), x:[a,b], show?: "strips-x" | "strips-y"} or {polar: true, inner: "0", outer: "1+cos(t)",
  t:[t0,t1]} — a plane region for double integrals, shaded, with the slicing strips.
Keep each scene's `say` exactly about what it draws.

## 6. OFM Physics (Olympiad track)
Course `ofm` ("Physics Olympiad: OFM"), track `olympiad`. A guide to Olimpiad Fizik Malaysia, the Malaysian selection for
the International Physics Olympiad (IPhO), run by JKOFM (UKM) with AMISO. Rounds 1 and 2 are online: 2 papers of 25 multiple-choice
questions, 1 hour each, at **STPM Semester 1–3** difficulty; later rounds and the selection camp go towards IPhO level. The course
follows the STPM Physics 960 topic order first, then goes beyond it.

Parts (each writes `src/<part>.txt`, `data/tree-<part>.json`, `films/<part>.json`; ids `ofm-<topic>-<n>`, codes like "3.2"):
- `ofm-1` STPM Semester 1, Mechanics and thermodynamics, topics 1–12: physical quantities and units · kinematics · dynamics ·
  work, energy and power · circular motion · gravitation · rotation of rigid body · statics · deformation of solids ·
  kinetic theory of gases · thermodynamics of gases · heat transfer. Topic 0 "The OFM guide" (one lecture: how OFM works,
  rounds, format, timing, how to prepare, multiple-choice technique, estimation and checking units) goes first in this part.
- `ofm-2` STPM Semester 2, Electricity and magnetism, topics 13–19: electrostatics · capacitors · electric current ·
  direct current circuits · magnetic fields · electromagnetic induction · alternating current circuits.
- `ofm-3` STPM Semester 3, topics 20–26: oscillations · wave motion · sound waves · geometrical optics · wave optics ·
  quantum physics · nuclear physics.
- `ofm-4` Beyond STPM (towards IPhO), topics 27–33: physics problem-solving toolkit (dimensional analysis, limiting cases,
  symmetry, approximations, Taylor expansions in physics) · advanced mechanics (non-inertial frames, variable mass, collisions in
  CM frame, small oscillations of systems) · fluids (statics, Bernoulli, viscosity, surface tension) · electromagnetism at IPhO level
  (Gauss and Ampère with symmetry, image charges, RLC transients, motion of charges in E and B fields) · thermodynamics and
  statistical ideas (cycles, entropy, Boltzmann factor, radiation) · special relativity · experimental physics and data analysis
  (uncertainties, linearising graphs, error propagation, designing an experiment).

Rules for physics lectures (in place of the maths rules in section 1 where they differ):
- S:, notes of 2,000–3,500 words: intuition → laws with their conditions → derivations ("### Derivation" or "### Proof") →
  5–8 "### Worked example" → "### Olympiad corner" (a harder idea or trick that goes past STPM) → "!exam" notes on how STPM and OFM
  ask it. Use SI units and give units in every numeric answer's question ("give your answer in m s⁻¹ to 3 s.f.").
- At least 20 questions per lecture. Because OFM rounds are multiple choice, **at least half are C: questions in OFM style**
  (four or five options, distractors built from real mistakes), plus N: numerics, a few X: expression answers (symbolic results in
  the named variables, e.g. "(in m,g,L)"), and Q: written derivations with marking points. Order routine → hard; the last 4–5 at
  OFM final / IPhO level. State constants used (g = 9.81 m s⁻², etc.).
- One film per lecture, 8–13 scenes, using the existing kinds: `graph` (x–t, v–t, potential energy curves, I–V, decay curves),
  `param` (projectiles, orbits, charged-particle paths), `polar`, `field` (E and B fields), `equation`, `steps`, `compare`, `list`.
- Never copy STPM textbooks, past papers, OFM papers or Kalda's notes: write your own explanations and your own problems.

### 6b. British Physics Olympiad (`bp0`, `bp1`, `bp2`)
Asked for by Linze, 2 January 2027: a course for each of Rounds 0, 1 and 2 of the BPhO "like OFM", with a long board video for every lesson.
67 lessons: `src/bp<round>-<a|b>.txt`, `data/tree-bp<round>-<a|b>.json`, ids `b<round>-<topic>-<n>`. What differs from `ofm`:
- Round 0 is 25 multiple-choice questions in an hour with no calculator, so every number works out by hand ($g = 10$), and its questions are mostly
  `C:` with four options. It has no fields and no particle physics. Its three practice papers are `data/mocks/bp0-m<n>.json` (js/practice-sets.js).
- Round 1 gives marks for working only, so its lessons teach setting out, and have at least six `Q:` questions with marking points.
- Round 2 is by invitation to students who can be chosen for the UK team. The course says so, and follows the published syllabus (December 2023).
- Each lesson's video is `vl/<lesson id>.js`, 14 to 16 minutes, in the style of the OFM Semester 2 lessons (section 7). There are no 3D films
  (`films: false` in courses.json).
- Never copy a BPhO paper: every problem is our own.

## 7. Video lessons — `beyond/vl/<lecture id>.js`
A video lesson is one long narrated lesson (10 minutes or more, aim for 11–14) for a lecture, drawn live by
`js/video-lessons.js` (scene expansion and timing in `js/vl-core.js`). It is listed in `READY` in `js/video-lessons.js`
(`id: minutes`) and opens at `#video/<id>`; the Videos tool in the bar lists them. Narration is recorded as MP3 by the
voice of every Beyond video (`.beyond-narration/README.md`), with each scene's and each sentence's timing in
`audio/vl/<id>.json`. Only the JSON is committed to Fresh: the MP3 goes to the fresh-media repo
(github.com/Junyi-chai/fresh-media, path `beyond/audio/vl2/<id>.mp3`) and the page plays it from there (`MEDIA`; a local copy on
localhost). Until the recording matches the script the device's voice reads it. Check a script with
`node .beyond-narration/vl-check.mjs <id>` (it must print "No problems"). A complete example of every kind:
`.beyond-narration/vl-example.js`.

```js
BVL.add('ofm-13-1', { title: '…', intro: 'one or two sentences for the page',
  chapters: [ { t: 'Chapter title', sub: 'optional subtitle', s: [ /* scenes */ ] } ] });
```
Every chapter opens with an automatic title card. Scenes (`n` is the narration; boards take inline `$TeX$`):
- `pts` {h, p: [3–6 points], n} · `sum` {h?, p, n} (the last scene of the lesson) · `def` {term, text, n}
- `eq` {h, lines: [display TeX], box: index of the boxed result, note?, n} — lines are written in one by one
- `tip` {h, p, n, warn: true (common mistake) | oly: true (Olympiad corner) | neither (exam tip), wrong?: 'the wrong statement',
  strikeAt?: sentence at which it is struck through in red}
- `tbl` {h, rows: [[header…], [cells…]…], n}
- `draw` {h?, items: [...], n} — the physics drawn and animated on the board (kit below)
- `calc` {h, q, qn, steps: [{s: 'board line with $TeX$', why?: 'short reason on the board', n: 'spoken explanation'}], fig?: [items]}
  → a "try it first" pause (`Worked example 2. <qn> Pause the video and try it yourself first…` is added), then one scene per
  step: the board builds up line by line, the current line highlighted, the last line boxed. A `fig` is drawn on the right
  (x ≥ 560; the board text then keeps to the left 58%) and stays through the steps; an item with `step: k` is added at step k.
- `q` {q, qn, o?: [3–5 options], c: index of the right option, a: 'answer on the board', w: ['why', …], an: 'spoken answer
  and every reason', m?: marks, fig?} → the question and a pause (the player stops there; the student can tap an option), then
  the answer with its reasons, and right or wrong for the option they chose.
- `xq` {ctx, ctxn, parts: [{q, qn, m, a: ['M1 …', 'A1 …', 'B1 …'], w?: 'examiner's note', an: 'spoken mark scheme'}], fig?}
  → the whole question and a long pause, then the mark scheme part by part. Marks in `a` must add up to `m`.
`qn`, `ctxn`, `an` and every `n` are what the voice says: plain spoken English with no symbols or digits-with-units ("one point
six times ten to the minus nineteen coulombs", "epsilon nought", "R C"), sentences under 40 words, no "e.g.", "i.e." or "etc.".
Board text (`h`, `p`, `q`, `s`, …) is short and uses `$TeX$`; it shows the key words and equations, not the narration.

**Timing.** The narration is split into sentences (at . ! ? followed by a space). Anything that appears takes `at: k`, the
sentence (counted from 0, may be fractional: 1.5 is halfway through sentence 1) during which it appears; list points and
equation lines can instead take `at: [k0, k1, …]` on the scene. Without `at`, things are spread over the sentences. A drawn
item can `until: k` (fade out at sentence k; with `dim: true` it stays faint) and `dur` (seconds to draw on, default 1.1).

**The kit** (`draw` items and `fig`; the frame is 960 × 540, keep y ≥ 100 under a heading; colours: ink, dim, gold, gold2,
lime, blue, rose, green, red, violet). Any number marked (t) may be a string expression in `t`, the seconds since the item
appeared, e.g. `'480+90*sin(1.2*t)'` (functions: sin cos tan exp ln sqrt abs sign floor ceil; no min or max).
- shapes: `line` {x1,y1,x2,y2 (t),col,w,dash} · `arrow` {x1,y1,x2,y2 (t),col,w} · `path` {pts:[[x,y]…],close,fill,col,dash} ·
  `circle` {x,y,r (t),col,fill,dash} · `rect` {x,y,w,h,col,fill} · `hl` {x,y,w,h} (a gold box drawn round something) ·
  `strike` {x1,y1,x2,y2} (red) · `brace` {x1,y1,x2,y2} (a dimension arrow) · `angle` {x,y,r,a0,a1 (radians, anticlockwise)}
- words: `text` {x,y,s ('$TeX$' or words),col,px (font size, default 20),al:'l'|'c'|'r'} · `tex` {x,y,s (TeX),px}; any item
  can also take `lab` with `lx`,`ly` for a label written beside it
- charges and fields: `charge` {x,y (t),q:±1,r} · `field` {charges:[{x,y,q}],lines (per unit charge, default 8),region:[x0,y0,x1,y1],col}
  (field lines integrated from the charges, drawn growing out) · `equip` {charges,levels:[…],region} (dashed equipotentials;
  the potential is Σq/r in pixels, so levels around ±0.01 to ±0.12) · `plates` {x,y,w,h,n,lines,flip} (parallel plates, + on the
  left, with a uniform field) · `bfield` {x,y,w,h,dir:'in'|'out',step} (a grid of × or •) · `sym` {x,y,s:'in'|'out',r} ·
  `wirefield` {x,y,dir,n,r0,dr} (circles round a wire, turning the right way) · `solenoid` {x,y,w,h,turns,field:true}
- circuits: `circuit` {parts:[{t,a:[x,y],b:[x,y],closed?,on?}]} with t one of wire cell battery res var lamp cap switch A V G
  ind ac diode fuse node (the cell's long plate, the + side, is towards a) · `flow` {pts,close,speed (px/s, negative to reverse),n,col}
  (charge moving round a loop)
- motion: `particle` {x,y (centre),r,q,dir:'in'|'out' (B),w (rad/s),labels} (a charge circling in a magnetic field, with v and F)
  · `mover` {x,y (t),q?,r,trail (s)} · `magnet` {x,y (t),w,h,n:'left'|'right'} · `coil` {x,y,w,h,turns} · `meter` {x,y,r,f (t, −1…1),label}
  · `drift` {x,y,w,h,n,v (px/s)} (electrons drifting through a lattice)
- `graph` {x,y,w,h (the plot box in pixels),xr:[a,b],yr:[c,d],fns:[{f:'expression in x',col,dash,fill}],seq (draw curves one
  after another),xt/yt:[[value,'label']…],grid,guides:[{x,y1}|{y,x1}],pts:[{x,y,label}],trace:{f,x (t)}} (axis names: `text` items)
- `phasor` {x,y,r,w (rad/s),ph:[{a (0…1),p (phase, rad),label,col}],wave:{x,w,cyc}} (turning phasors and the waves they trace)

**How to teach** (what every lesson does; this is what makes it better than a recorded lecture):
- Hook first: open on a real puzzle or a striking fact, say what the student will be able to do by the end.
- Draw while talking (Khan Academy): build each picture piece by piece, every piece appearing with the sentence that names it
  (`at`), and narrate the reasoning aloud: "so what does that tell us?". Talk to the student ("you", "let's").
- Animate the idea itself (3Blue1Brown): let the field grow out of the charge, the charge drift, the phasor turn, the flux change.
  Intuition and picture first, then the equation, then where it comes from (a short derivation on an `eq` board).
- Mayer's principles: signalling (headings, `hl` boxes, one colour per quantity kept through the lesson), segmenting (scenes of
  15–80 words, 5–9 chapters), coherence (nothing decorative), redundancy (the board holds key words and equations, the voice
  explains), contiguity (labels beside what they name), pre-training (define a term before using it).
- Worked examples: at least 3, each 3–8 steps, every step with its reason; at least one at STPM level and one at OFM level.
- Retrieval: a question at the end of most chapters, at least 5 in all, at least 3 multiple choice in OFM style (distractors built
  from real mistakes: a missing square, a wrong sign, series for parallel), each answered with why the right one is right and why
  the tempting wrong ones are wrong.
- At least one common mistake (`warn`, struck through), one exam tip on STPM mark-scheme wording, and one Olympiad corner.
- One exam-style structured question (STPM style, 6–12 marks, M1/A1/B1 mark scheme) before the summary, then the summary.
- Physics exactly right, SI units, constants stated (e = 1.60 × 10⁻¹⁹ C, ε₀ = 8.85 × 10⁻¹² F m⁻¹, μ₀ = 4π × 10⁻⁷ H m⁻¹,
  mₑ = 9.11 × 10⁻³¹ kg, g = 9.81 m s⁻²), answers to sensible significant figures; every number computed, not guessed.
- Original words and problems: never copy textbooks, past papers, OFM papers or Khan Academy.

**One lesson for a whole topic** (asked for by Linze, 1 January 2027: the Semester 2 lessons' style "in every topic"). The file is
`beyond/vl/<course id>-t<topic number>.js` (`calc1-t3`, `lw-t2`; the topic's address on the site), and it teaches the heart of all the topic's
lectures in 12 to 16 minutes. It shows on the topic page and in each of its lectures, under the 3D film. What differs from the above:
- At the board in any subject. `js/vl-kit.js` has `art` (any shape, as SVG paths), `boxes` (flow charts, causes and effects), `chart`, `cells`,
  `people`, `years`, `person` and `say`; the maths kits of section 8 (`plane`, `space3`, `tree`, `hist`, `st`, `geo`…) work here too, with their own
  fields. The fields are at the top of each file.
- Words on the board are for that course's student: a discover course has no exam, so give the lesson `challenge: true` (its last question is then
  called "Challenge", with marks for each point) and use `tip` with `more: true` ("Going further") where a physics lesson has its Olympiad corner.
- A worked example is anything reasoned step by step: a sum, a proof, a case decided by the rules, a source weighed up, a plan chosen.
  Three in maths and physics, two or more elsewhere.
- Check with `node .beyond-narration/vl-check.mjs <id>`, and look at every board: `node scripts/vl.mjs stills <id> <folder>` (add `phone` for a phone).
  When it is finished: `node scripts/vl.mjs list`, and raise `V` in js/video-lessons.js and its `?v=`.
- Recorded in the voice Linze chose (December 2026), with the 3D films: `node .beyond-narration/plan.mjs <fresh-media>/.beyond-voice/cine.json --long <ids>`.
  Those MP3s are in `beyond/audio/vl3/`.

## 7b. Lessons written by the pen (`ink: 1`)
Asked for by Linze, 2 January 2027 ("like khan academy style", "faster pace"): a black board and one pen that writes and draws everything live, in colour, while the voice thinks aloud. Engine js/vl-ink.js, letters js/ink-font.js (EMS Tech, licence in fonts/OFL-EMS.txt); the model to copy is vl/b0-4-3.js.
- `{ ink: 1, wps: 3, title, intro, chapters: [{ t, s: [scene, …] }] }`. A scene is one short thought (8 to 30 words, `n`) and what the pen does meanwhile (`w`, a list). No title cards: the board is wiped at each chapter, at `clear: 1` and at each question. `y: 300` scrolls the board up by that much. Board 960 by 540.
- The pen does one thing at a time, in order. `at: 'some words'` starts a thing as those words of `n` are said (words in the order they are said, spelled as in `n`); without it, it follows straight on. `id` names a thing for later; `c` is white, yellow, pink, green, blue, orange, purple, grey or red: keep one meaning for each colour all lesson.
- Writing: `{ w: 'v = \sqrt{gr}', x, y, px }`, `y` the line it stands on, px 30 to 46 (never under 25). It knows `^ _ \frac{}{} \sqrt{} \vec{} \bar{}`, Greek names, `\times \approx \le \propto \to \so \sin`. `rt: id` puts it to the right of a thing, `bl: id` below.
- Drawing: `ln` [x1,y1,x2,y2], `ar` arrow, `cv` smooth curve through points (`tip`), `pl` corners (`close`), `ci` [x,y,r,ry], `ac` arc [x,y,r,from,to] in degrees anticlockwise from the right (`tip`), `re` box [x,y,w,h], `fn` {f,a,b,ox,oy,sx,sy}, `ax` axes [x,y,w,h,'x name','y name'], `sh` shading [x,y,w,h], `dot` [x,y,r]; `dash: 1`. Marks on a thing: `un` underline, `bx` box, `ro` ring round, `st` strike out, `rub` rub out; `ck` and `cr` tick and cross at [x,y]. `live(K, t)` draws something that moves; `ty` is printed text.
- A question: `{ ask: { q, o: [3 to 5 answers], c: right one, oy, ow, oh }, n, w }` stops for the student; the scenes after it solve it on the same board and end by ringing the answer (`ro: 'C'`).
- Voice: one friendly person thinking aloud, contractions, asks before telling, names the usual slip. Everything said is drawn, and nothing is drawn that is not being talked about.
- `node .beyond-narration/vl-check.mjs <id>` finds overlaps, writing off the board, words that are not said and a pen with too much to do; then look at `node scripts/vl.mjs stills <id> <folder>`.

## 8. Linear Algebra, Probability, Differential Equations and Chaos, Relativity and Quantum Physics, Complex Numbers and Symmetry, The Proof Toolkit and Olympiad Problem Solving
Courses `linalg` (`src/la*.txt`), `prob` (`src/pr*.txt`), `de` (`src/de*.txt`), `rq` (`src/rq*.txt`), `cx` (`src/cx*.txt`), `oly-proof` (`src/pf*.txt`) and `oly-ps` (`src/ps*.txt`). They use everything above, and:
- **Matrix answers**: `M: [marks] question = [[1],[2]]` (rows first; a column is a list of one-number rows). The student fills in a
  grid, one box an entry; an entry may be typed as a fraction or an expression.
- **Pictures in the notes**: `!fig {json} | caption`, on a board 960 wide and `h` high (default 380). One item, or
  `{"items":[…],"h":…}`. Times are `t` in seconds; `"play":1` and `"end"` give a Play button. On a phone a picture centred in the
  middle is cropped to its middle 600 (`"wide":1` keeps all of it, `"crop":1` crops several items too).
- **Labs**: `!lab <name>`, some with choices after the name (`!lab geo inscribed cyclic`). They are in js/la-labs.js, js/ps-labs.js, js/pr-labs.js
  and at the end of js/geo-kit.js.
- Folded headings (`### Proof…`, `### Going deeper…`) fold everything up to the next heading, so a proof with a picture, a
  lab or a key line in it is headed `### Why it is true: …` instead.

**Items**, the same in the notes and in films. The list at the top of each file says what every field does:
- js/la-kit.js: `plane`, `space3`, `matmul`, `pix`, `net`, `scatter`, `flow2`, `bars`, `mat`. i-hat green, j-hat rose, k-hat blue, the
  vector in question gold, the moved grid lime.
- js/ps-kit.js: `board`, `tromino`, `gnomon`, `stairs`, `graph`, `holes`, `fall`, `flips`, `numline`. Centred on (`cx`, `cy`).
- js/pr-kit.js: `dice`, `tree`, `crowd`, `hist`, `pdf`, `galton`, `paths`, `square`, `doors`, `mosaic`, `darts`, `cloud`, `nets`. Chance comes from a
  `seed`, so a picture is the same every time: look at it before writing what it shows. Also centred on (`cx`, `cy`).
- js/de-kit.js: `slopes`, `phase`, `flowline`, `cobweb`, `orbit`, `bif`, `lorenz`, `pend`, `spring`, `fourier`, `heat`, `string`, `drum`, `mandel`, `koch`.
  Every path is worked out by Runge–Kutta (`LA.de.path`, `LA.de.curve1`), never drawn by hand. The labs are in js/de-labs.js.
- js/rq-kit.js: `st`, `lclock`, `lift`, `funnel`, `geod`, `hole`, `slits`, `qbox`, `packet`, `orbital`, `bloch`, `magnets`, `levels`, `fn` (any graph:
  its functions are `LA.rq.F`). Worked out from the Schwarzschild metric (M = 1), Schrödinger's equation (ħ = m = 1) and the hydrogen
  functions; horizontal lines in `fn` are `hs`, as `h` is the height. The labs are in js/rq-labs.js.
- js/cx-kit.js: `cplane`, `colour`, `cmap`, `loop`, `riem`, `shape`, `table`, `strands`, `fifteen`, `beads`, `wall`, `braid`. A complex number is
  `[x, y]` and the functions are `LA.cx.F`; `sub` in a `table` holds places in its list of names, not the names. Integrals, roots that follow a
  coefficient and the 17 patterns are worked out, not drawn. The labs are in js/cx-labs.js.
- js/geo-kit.js: `geo`, an exact construction. `def` lists the points and circles in order, each worked out from the ones before;
  `draw` says what is shown; `runs` moves a point and the whole figure follows. Never type in a coordinate that can be constructed.

**Film kind `la`**: `{kind:"la", h, t, side:[…], sat:[…], say, …}`. `t` is the item and its fields sit on the scene; or
`items:[{t:…}, …]` for several (needed when an item has a field called `k` or `h`, which belong to the scene). `side` is a list
of short lines on the right, and `sat` the sentence each one comes with; the picture then sits on the left, centred near x = 290.
In a film every `at` is a sentence number from 0 (`2.5` is half way through the third). With `title` and `sub` in place of `h` it is
the opening scene, the picture near x = 720.
- Films talk to one student: contractions, short sentences, a question now and then, no digits or symbols in anything that is
  spoken (`say`, `qn`, `an`). About five minutes, three questions, the last scene "Take this with you".
- After changing a lecture, a film or a kit: `node scripts/check-beyond.mjs`, `node --test tests/beyond*.test.mjs`, then look at the
  changed scenes at 960 and at 390 px.

## 8a. The study courses (56 courses, December 2026)
The 36 courses added after the Discover ones (ids `aa nt to sa gc fo`, `qm ow as pn fl se el`, `pc ge ne hp cl`, `cs tc cr`,
`mc fi li lw po oi` and the ones before them) are one source file each, `src/<id>1.txt`, and one tree, `data/tree-<id>-a.json`:
three topics of two lectures. They have no films of their own yet (`"films": false` in data/courses.json).
- Topics added later are a second part, so that the first one never changes: `src/<id>2.txt` and `data/tree-<id>-b.json`, with `<id>-b` in the
  course's `parts`. Topic numbers go on from the first part. Never renumber or rename a lecture that is live: films and saved answers use its id.
- Each lecture: `S:` a first look, notes with six or seven worked examples in steps, one `### Going deeper` story, `F:` three or
  four formulas, `W:` three watch-outs, then 9 `N:`, 7 `C:`, 2 `X:` and 2 `Q:` questions with a model answer. A `C:` reason ends in a
  full stop, or it is read as a fifth answer.
- A new course needs its line in data/courses.json, its constellation in js/atlas.js (`SHAPE`, `ORDER`) and, if it fits one, a place
  in a path (`PATHS` in js/study.js). Then run `node scripts/beyond-counts.mjs`: the home page's numbers come from it.
- Still diagrams: `!fig {"t": …} | caption`, drawn by js/sketch.js. `chart`: `x`, `y` ranges, `xt`/`yt` ticks, `c` curves (`f` a formula
  in x, or `p` a list of points; `col`, `lab` with `at`, `dx`, `dy`, `dash`), `pts`, `v`, `fill`. `draw`: 480 wide, `h` high, `e` a list of
  strings such as `"box 20 30 120 40 blue |label"` (line, dash, arrow, both, box, disc, ring, arc, coil, poly, path, curve, curl, text; colours
  ink dim t red blue gold green). `tree` (values in heap order, `null` for none), `cells` (rows with `lab`, `v`, `hot`) and `mol`.
  Look at each one at 390 px and 1180 px: a label must not sit on a line or on the axis words.
- A program is a block between two lines of three backticks.
- Numbers are worked out by a program and a second time by hand or by another program; facts, dates and quotations are checked, and
  a quotation that cannot be checked is told in our own words.

## 9. Machines to play with (Play) and the Discover courses
**Machines** are js/play/<group>.js, drawn by js/play.js (its list of fields is at the top): `Play.def(name, {…})` with a name, one line
that says what to do, controls, a picture and up to three goals. `at` is the list of lectures it belongs to: it opens at the top of the
first ones and gives a lecture its picture on the course map. In a lesson, `!lab <name>` places one. Rules:
- Something moves under the finger within a second. The line says what to do, never what will be found out.
- A goal is something to reach ("Make a full moon"), checked by the machine itself, and it can always be reached. Give each new
  machine with goals a solver in tests/beyond-play-solve.mjs, which plays it to all its stars.
- It must work at 390 px and at 1440 px. Give `tall` if the phone needs a taller picture.
- After a change: `node scripts/build-beyond-play.mjs` (writes js/play-list.js), then with the repo served
  `node scripts/beyond-play-pictures.mjs http://localhost:8000 <name>` (writes img/play/<name>.webp).

**Discover** (`track: "discover"` in data/courses.json) has short lessons for anyone, with no mathematics needed to begin: `ai` (src/ai1.txt),
`al` (src/al1.txt), `st` (src/st1.txt), `gm` (src/gm1.txt), `br` (src/br1.txt), `ea` (src/ea1.txt), `ht` (src/ht1.txt), `pa` (src/pa1.txt). A lesson has a `!guess`, at least one machine, short sections
in plain words, and at least eight questions; no proofs, worked examples or formula list needed. Facts that can change carry their date.
- `!guess Question | wrong | *right | wrong | why`: a puzzle to guess before reading. Older lectures have theirs in js/guess.js.
- They have no films yet. When films/<part>.json exist, take the Discover filter off `Films.load` in js/app.js.

## 10. 3D films — `beyond/cine/<lecture id>.js`
One long shot of two and a half to four minutes through a world built in code (three.js). Linze wants one for every lesson (25 December 2026), likes `st-2-4` (Black holes) and `fo-1-2` (the cat) best, and wants them quick. The format of a scene is at the top of `js/cine.js`, the drawing kit at the top of `js/cine-kit.js`. Read those two films before writing one.

**The idea.** One lesson, one idea, one picture nobody forgets. Ask first: what is the thing in this lesson you could fly round, squeeze, fall into or take apart? Build that. Never a graph on a board, never boxes with words, never floating letters. A real object or place from the student's world (a guitar, a bridge, a city at night, a cell, a coin) is worth more than an abstract surface; where the idea is abstract, give it a machine, a landscape or a crowd. No two films of a course may look alike: a different place, a different main colour, a different way for the camera to move.
**True.** What moves is worked out from the real rule (forces, waves, probabilities, the algorithm itself), not drawn by eye. Every number is the lesson's own (`src/`), or worked out in the film. A model or a guess is called one. No invented quotes, dates or people, and no real person's face.
**The words.**
- 380 to 520 words, 10 to 13 scenes, three words a second. Sentences of 3 to 14 words, contractions, no lists, no formulas read aloud. Numbers as you would say them.
- The first sentence is the strangest true thing in the lesson, said while something is already moving. No greeting, no "in this video", no "have you ever wondered", no history first.
- Someone clever telling a friend: "Okay, so…", "Right?", "And that's the weird part." once each at most in a film; jokes are dry and few. Never: "imagine", "let's dive in", "fascinating", "incredible", "it turns out", "not just X, but Y", three things in a row for the rhythm, or a dash in the text.
- Every sentence either shows something new or is cut. Something on the picture changes at least every four seconds: use `f.at(k)` and `f.p(k)` so it changes on the very word.
- One question with a wrong answer most people choose (four options, `a` the full text of the right one, `c` its place), then `over2`/`n` for why. One slider that changes the thing itself, about two thirds through. The end is one line to remember, then one short question for the comments, different in every film.
**The picture.**
- `draw(f)` must depend on `f` alone, never on the frame before, so any moment can be opened. No `Math.random`: `K.seed(n)` and `K.rnd()`.
- The camera never stands still, never jerks, and stays outside solid things. The main thing fills at least a third of the picture. Colours: a dark ground, one main colour and one accent; base colours of big lit things darker than you think (glow makes them brighter), `f.post.glow` about .3 for bright scenes.
- Few words on the picture: at most two at a time, six words each, only what the eye cannot get alone (a name, a number). They stay clear of what they name. `at` counts sentences from 0. `f.phone` is true when the picture is taller than wide.
- Light enough for an iPad: under 60,000 triangles, 20,000 dots, 300 things in one set; heavy sums once in `make`, not in `draw`.
**For YouTube** each film has `beyond/cine/post/<id>.json`: `{ "title": under 70 characters, plain and curious, no capitals or emoji, "desc": two to four sentences, "tags": [5 to 10], "short": { "title": …, "cut": [[scene, first sentence, last sentence], …] } }`. `short` is the 25 to 50 seconds that work alone as an upright video, starting on the strongest sentence; scenes are numbered as `say` prints them, and the question and slider scenes are left out. `node scripts/cine-export.mjs <id> <folder> --audio <id>.mp3` makes the files: wide (1920 by 1080, with subtitles and a thumbnail) and upright (1080 by 1920, with captions); how it is used is at its top.
**Making one.**
1. Read the lesson in `src/`. Write the words, then the sets, then `draw` for each scene.
2. `node scripts/cine.mjs say <id>`, `stills <id> <folder> both` and look at every sheet, wide and phone: is it beautiful, is it right, can a stranger tell what it is? Change it until it is. Then `try <id> <folder>` (every line must say ok) and `poster <id> <scene> <0..1>` for `beyond/img/cine-<id>.jpg`, the most striking moment.
3. `FILM=<id> node --test tests/beyond-cine.test.mjs`.
4. `node scripts/cine.mjs list` puts it in `js/cine.js`; raise `V` there and `cine.js?v=` in `index.html`. Once its voice is recorded, add the id to `REC`; until then the device's own voice reads it. A lecture with an older recorded video (`OLD` in `cine.js`: the first eight big courses and the olympiad ones) keeps that video until the recording is there; then the 3D film takes its place.
