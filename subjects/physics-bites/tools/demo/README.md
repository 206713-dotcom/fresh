# Demonstrations in the videos

Each lesson's video shows its ideas working: after a section of notes, a simulation (or a moving graph) runs inside the video
while the narrator says what to watch and **why** it happens. This is where the video stops repeating the notes and explains.
The video works the controls itself; the student only watches (the simulation stays free to play with on the Simulations page).

One file per lesson: `data/demo/<lesson id>.js`, loaded by the video page.

```js
(window.PB_DEMO = window.PB_DEMO || {})['gcse-suvat'] = [
  { after: 1, sim: 'motion', title: 'Watch a velocity–time graph being drawn', steps: [
    { do: [{ set: { 'Starting speed': 0, 'Acceleration': 2 } }], say: 'Let us start the car from rest, with an acceleration of two metres per second squared.', note: 'Start from rest: u = 0, a = 2 m/s²' },
    { say: 'Before it moves, predict: what shape will the velocity–time graph be?', note: 'Predict the shape of the v–t graph' },
    { do: [{ press: 'Go' }], wait: 3, say: 'Here it goes. Every second the velocity goes up by the same two metres per second, so the graph is a straight line.', note: 'Same rise every second → a straight line' }
  ] }
];
```

- `after`: the index of the section (in `data/l/<id>.js`, `PB_L[id].sec`, from 0) the demonstration follows. It comes after
  that section's notes, formula and "In other words", before its quick-check question.
- `sim`: one of the simulations below, or `'plot'` (a moving graph, with `spec`).
- `title`: at most 60 characters, shown beside the simulation.
- `steps`: 3 to 9. Each step is one spoken sentence or two (`say`) and a short line on screen (`note`, at most 90 characters,
  may use <b>, <sup>, <sub> and symbols). `do` is what happens as the sentence starts:
  - `{ set: { 'slider label': value }, secs: 1.2 }`: a slider glides to the value (named by the start of its label; the value
    must be in its range and on its step). Several sliders can be set together.
  - `{ choose: 'value' }`: pick an option of a segmented choice (its value, or its label).
  - `{ press: 'Go' }`: press the button whose current text starts with this. Buttons change their text (Go becomes Reset
    while running in `motion`): read the simulation's code to know what a button says at that moment.
  - In one step, `choose` and `press` wait until the sliders set in that step have arrived (a slider move can reset a run).
  - `wait`: extra seconds (0 to 8) after the sentence, to watch something move.
- `say` is read aloud by the narrator, so write it as spoken words: no symbols at all (no / ² × = √ → or Greek letters:
  "metres per second squared", "lambda"), no e.g. Numbers as digits are fine (16, 0.5).

## How to write a good demonstration

The student has just read the section. Do not read it again. Show it:
1. Set up something specific (values on the sliders), and say what it is.
2. Ask for a prediction before something changes ("Before I double the mass, what will happen to the period?").
3. Change one thing, let it run (`wait`), and say exactly what to look at on the picture ("the green arrow", "the shaded area",
   "the readout under the picture").
4. Explain **why** it happens, from the physics, in plain words. This is the most important part.
5. Tie it to the formula with the numbers on the screen ("16 divided by 2 is 8 seconds, exactly where the line hits zero").
   Every number you say must be what the simulation really shows: read the simulation's code to be sure.
6. Where it helps, show the limit or the surprise (the range is the same at 30 and 60 degrees; the period does not change
   with amplitude).

Two or three demonstrations per lesson, after different sections, each about 1 to 2.5 minutes (about 5 to 8 steps).
Use the simulation that fits each idea best, from any course; use `plot` when no simulation shows it (most Olympiad
ideas, and any formula worth seeing as a graph). Every demonstration must be correct physics at its course's level.

## The moving graph: `sim: 'plot'`

```js
{ after: 2, sim: 'plot', title: 'Why v² = u² + 2as', spec: {
    x: [0, 100], y: [0, 30], xl: 'distance s (m)', yl: 'speed v (m/s)',
    params: [{ n: 'u', label: 'Starting speed u', min: 0, max: 20, step: 1, v: 0, unit: 'm/s' },
             { n: 'a', label: 'Acceleration a', min: 0.5, max: 4, step: 0.5, v: 2, unit: 'm/s²' }],
    curves: [{ f: 'sqrt(u*u + 2*a*x)', c: 'blue', label: 'v = √(u² + 2as)' }],
    trace: 0, ghost: true, xn: 's', xu: 'm', yn: 'v', yu: 'm/s' },
  steps: [ { do: [{ set: { 'Acceleration': 4 } }], say: '…', note: '…' }, … ] }
```

- `x`, `y`: the ranges of the axes; `xl`, `yl`: their names with units.
- `params`: up to 3 sliders; `n` is the letter used in the formulas, `label` is what `set` names.
- `curves`: up to 4. `f` is a JavaScript expression in `x`, `t` (seconds since the graph appeared, for waves that move),
  the params and Math (sin, cos, exp, log, sqrt, abs, pow, PI, atan…). Colours: blue, orange, green, red, purple, yellow, teal.
  `dash: true` for a dashed line; `label` goes in the legend; `x: [a, b]` draws the curve (and its shaded area) only from a to b.
- `trace: i`: a dot runs along curve i, with dashed lines to the axes, and its values are read out (named `xn`, `yn`, units `xu`, `yu`).
- `ghost: true`: once a slider moves, the curves at the starting values stay drawn faintly, to compare.
- `area: i`: shade under curve i. `time: true`: keep `t` running (a travelling wave: `A*sin(k*x - w*t)`).
- `marks: [{ x: 'expr', label: '…', c: 'yellow' }]` or `{ y: 'expr' }`: dashed lines at a value; `dots: [{ x: 'expr', y: 'expr', label }]`.
- `read: [{ label: 'Period T', f: '2*PI/w', unit: 's', d: 2 }]`: numbers worked out from the params, in the readout.
- `legend: 'tr'` (or 'tl', 'bl', 'br'): the corner for the legend, clear of the curves. Labels near the right edge turn to the left.
- The `trace` dot sweeps the whole x range every 6 s: to name a value, put a `dots` point there instead.
- Marks, dots and read values are worked out with x = 0 (they may use t and the params). A slider's letter may be any name, E included.

## Check

`node tools/demo/check.js [id …]` (from subjects/physics-bites) runs every step on the real simulation: labels, ranges,
buttons, and that every curve is a number and on the graph. Fix everything it reports.

## The simulations

- **motion** (Motion graphs, js/sims-a.js). Try: Make the acceleration negative and watch the car slow down and stop.
  Controls: slider "starting speed u" 0 to 20 step 1 (starts 6); slider "acceleration a" -3 to 3 step 0.5 (starts 1.5); button "go"
- **projectile** (Projectiles, js/sims-a.js). Try: Launch at 30°, then at 60° with the same speed: the range is the same.
  Controls: slider "angle" 5 to 85 step 1 (starts 45); slider "speed" 5 to 30 step 1 (starts 20); button "launch"
- **forces** (Force and acceleration, js/sims-a.js). Try: Double the mass and watch the acceleration halve.
  Controls: slider "push force" 0 to 20 step 1 (starts 10); slider "mass" 1 to 10 step 1 (starts 2); choice "off" / "on"; button "reset"
- **spring** (Mass on a spring, js/sims-a.js). Try: Make the mass 4 times bigger: the period only doubles.
  Controls: slider "mass" 0.1 to 2 step 0.1 (starts 0.5); slider "spring constant k" 5 to 100 step 1 (starts 20); slider "damping" 0 to 1 step 0.05 (starts 0.1); button "pull"
- **moments** (Moments, js/sims-a.js). Try: Drag the weights along the beam until it balances.
  Controls: slider "left weight" 1 to 10 step 1 (starts 6); slider "right weight" 1 to 10 step 1 (starts 3)
- **ramp** (Energy on a ramp, js/sims-a.js). Try: Turn friction on and watch the thermal bar grow while the total stays the same.
  Controls: slider "release height" 1 to 5 step 0.5 (starts 3); choice "off" / "on"; button "release"
- **collide** (Collisions and momentum, js/sims-a.js). Try: Make it sticky: momentum stays the same, but kinetic energy drops.
  Controls: slider "mass a" 1 to 5 step 0.5 (starts 2); slider "mass b" 1 to 5 step 0.5 (starts 2); slider "speed a" 0 to 6 step 0.5 (starts 4); slider "speed b" -4 to 4 step 0.5 (starts 0); choice "el" / "st"; button "go"
- **orbit** (Orbits, js/sims-a.js). Try: Move the planet closer to the star: it goes faster and its year gets shorter.
  Controls: slider "orbit radius" 0.4 to 4 step 0.1 (starts 1)
- **gas** (Gas pressure, js/sims-a.js). Try: Heat the gas, then squash it with the piston: both raise the pressure.
  Controls: slider "temperature" 100 to 600 step 10 (starts 300); slider "volume" 1 to 3 step 0.1 (starts 2)
- **heating** (Heating curve, js/sims-a.js). Try: Watch the temperature stay flat while the ice melts and the water boils.
  Controls: slider "heater power" 100 to 2000 step 50 (starts 1000); button "start"
- **decay** (Radioactive decay, js/sims-a.js). Try: Count how long it takes for half the nuclei to decay, then half again.
  Controls: slider "half-life" 1 to 10 step 0.5 (starts 2); button "start"
- **capacitor** (Capacitor discharge, js/sims-a.js). Try: Double R or C and the time constant τ = RC doubles.
  Controls: slider "resistance r" 1 to 10 step 0.5 (starts 5); slider "capacitance c" 100 to 1000 step 10 (starts 470); button "discharge"; button "charge"
- **waves** (Waves, js/sims-b.js). Try: Turn up the frequency and watch the wavelength get shorter.
  Controls: choice "t" / "l" / "s"; slider "frequency" 0.5 to 3 step 0.1 (starts 1); slider "amplitude" 0.1 to 0.5 step 0.05 (starts 0.3)
- **refraction** (Refraction, js/sims-b.js). Try: Choose Material → air, then push the angle past the critical angle.
  Controls: slider "angle of incidence" 0 to 89 step 1 (starts 35); choice "water" / "glass" / "diamond"; choice "in" / "out"
- **lens** (Converging lens, js/sims-b.js). Try: Slide the object inside F and watch the image turn virtual.
  Controls: slider "object distance u" 5 to 40 step 0.5 (starts 25)
- **circuit** (Series and parallel, js/sims-b.js). Try: Switch to Parallel and watch the current split between the branches.
  Controls: choice "s" / "p"; slider "battery" 1 to 12 step 0.5 (starts 6); slider "r₁" 1 to 20 step 1 (starts 10); slider "r₂" 1 to 20 step 1 (starts 20)
- **motor** (The motor effect, js/sims-b.js). Try: Reverse the current and watch the force flip.
  Controls: slider "current" -5 to 5 step 0.5 (starts 3); slider "field b" 0 to 1 step 0.05 (starts 0.5)
- **induction** (Electromagnetic induction, js/sims-b.js). Try: Push the magnet in fast, then slowly, and compare the needle.
  Controls: button "push in"; button "pull out"; slider "speed" 0.1 to 1 step 0.1 (starts 0.5)
- **efield** (Electric fields, js/sims-b.js). Try: Drag a charge, then move the small test charge around.
  Controls: choice "pm" / "pp"
- **doppler** (Doppler effect, js/sims-b.js). Try: Speed the source up, then push it past the wave speed.
  Controls: slider "source speed" 0 to 1.2 step 0.05 (starts 0.5)
- **interference** (Two-source interference, js/sims-b.js). Try: Move the sources closer together and watch the fringes spread out.
  Controls: slider "wavelength λ" 1.5 to 3 step 0.1 (starts 2); slider "source separation a" 4 to 12 step 0.5 (starts 8)
- **photo** (Photoelectric effect, js/sims-b.js). Try: Make red light very bright, then switch to violet.
  Controls: slider "wavelength" 150 to 900 step 5 (starts 400); slider "intensity" 0 to 100 step 5 (starts 60); choice "na" / "zn"
