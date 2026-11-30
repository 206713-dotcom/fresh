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
One narrated film per lecture (at least 80% of lectures), 8–14 scenes, drawn live by the site's maths film engine:
```json
{ "part": "calc1-a", "films": [ { "lecture": "c1-2-3", "title": "…", "scenes": [
  { "kind": "title", "title": "The derivative", "sub": "Slopes from limits", "say": "…" },
  { "kind": "graph", "fn": "x^2", "x": [-1, 3], "y": [-1, 9], "show": ["secant 1 2", "tangent 1"], "label": "y = x²", "say": "…" },
  { "kind": "equation", "lines": ["f'(1)=\\lim_{h\\to0}\\frac{(1+h)^2-1}{h}", "=\\lim_{h\\to0}(2+h)", "=2"], "say": "…" } ] } ] }
```
Scene kinds:
- `title` {title, sub} · `list` {items} · `steps` {steps (≤6)} · `compare` {left:{title,items}, right:{title,items}}
- `equation` {lines: [LaTeX…]} — revealed line by line
- `graph` {fn (JS-style expression in x; use ";" to plot several: "sin(x); x"), x:[min,max], y:[min,max], label?,
  show?: any of "tangent a", "secant a b", "area a b", "riemann a b n left|right|mid", "point a", "asymptote x=a",
  "hole a", "limit a" (zooms toward x=a), "taylor a n" (Taylor polynomial of fn about a, degree n), "slopefield"}
- `series` {term: "1/n^2" (JS-style in n), n: 20, show: "partial" | "terms" | "both", limit?: number}
- `param` {x: "cos(t)", y: "sin(t)", t:[0, 6.283]} · `polar` {r: "1+cos(t)", t:[0, 6.283]}
`say` is 15–40 words of clear spoken narration that matches exactly what the scene shows. Accurate maths only.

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
