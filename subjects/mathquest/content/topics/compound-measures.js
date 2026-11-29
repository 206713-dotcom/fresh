// Compound shapes and solids (0580 C5.5/E5.5, 0607 C6.5/E6.5): areas and perimeters of compound shapes and parts
// of shapes (L-shapes, semicircles, quarter circles, rings, shapes with holes), and volumes and surface areas of
// compound solids and parts of solids (hemispheres, half-cylinders, cylinders/cones with hemispheres, prisms with
// compound cross-sections), with capacity in litres. Slant heights are always given (no Pythagoras needed), and the
// standard formulas themselves belong to the circles and solids topics.
import {tex, sigfig} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const num = tex.num;
const rd = v => Math.round(v * 1000) / 1000;
/** Calculator display, truncated: 1413.71… */
const cal = (x, d = 2) => `${tex.num(Math.floor(x * 10 ** d) / 10 ** d)}\\ldots`;
/** x to 3 significant figures, trailing zeros kept (21.5, 3.10, 405, 6810, 10 500). */
const sf3 = x => {
  const v = sigfig(x, 3), d = Math.max(0, 2 - Math.floor(Math.log10(Math.abs(v))));
  return d === 0 ? tex.num(v) : v.toFixed(d);
};
/** p/q as TeX: a whole number when it divides, otherwise a fraction. */
const fr = (p, q) => (p % q === 0 ? num(p / q) : `\\frac{${num(p)}}{${q}}`);
/** Points on an ellipse (a circle when rx = ry), angles in degrees from a0 to a1. */
const arcPts = (cx, cy, rx, ry, a0, a1, n = 24) => Array.from({length: n + 1}, (_, i) => {
  const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
  return [rd(cx + rx * Math.cos(a)), rd(cy + ry * Math.sin(a))];
});
/** Two shade items filling a ring between radii R and r (no stroke, so no seam). */
const ringShade = (R, r, cx = 0, cy = 0, color = 'green') => {
  const g = q => `sqrt(max(${rd(q * q)}-(x-${cx})^2,0))`;
  return [{shade: {fn: `${cy}+${g(R)}`, to2: `${cy}+${g(r)}`, from: cx - R, to: cx + R}, color},
    {shade: {fn: `${cy}-${g(R)}`, to2: `${cy}-${g(r)}`, from: cx - R, to: cx + R}, color}];
};

/**
 * L-shape: overall W × H with an nw × nd notch cut from the top right (top left when mirror), scaled to at most
 * 6 across and 4 up. lab keys: bottom, left (full height), top, right (short side), across/down (the notch edges).
 */
function lShape({W, H, nw, nd, mirror = false, lab = {}}) {
  const k = Math.min(6 / W, 4 / H), w = W * k, h = H * k, a = nw * k, d = nd * k;
  const X = x => rd(mirror ? w - x : x);
  const pts = [[0, 0], [w, 0], [w, h - d], [w - a, h - d], [w - a, h], [0, h]].map(([x, y]) => [X(x), rd(y)]);
  const items = [{poly: pts, color: 'blue', fill: true}];
  const E = mirror ? 'w' : 'e', Wst = mirror ? 'e' : 'w';
  const put = (key, at, anchor) => lab[key] && items.push({label: [X(at[0]), rd(at[1])], text: lab[key], anchor});
  put('bottom', [w / 2, 0], 's');
  put('left', [0, h / 2], Wst);
  put('top', [(w - a) / 2, h], 'n');
  put('right', [w, (h - d) / 2], E);
  put('across', [w - a / 2, h - d], 'n');
  put('down', [w - a, h - d / 2], E);
  return {view: [-1.7, w + 1.7, -0.9, h + 0.8], equal: true, items};
}

/** Rectangle w × h with a semicircle (diameter w) on top, or underneath when `down`. */
function arch({w, h, down = false, lab = {}}) {
  const k = Math.min(5 / w, 4.2 / (h + w / 2)), W = rd(w * k), Hh = rd(h * k), R = rd(W / 2);
  const pts = down ? [[0, Hh], [W, Hh], ...arcPts(R, 0, R, R, 0, -180, 30)] : [[0, 0], [W, 0], ...arcPts(R, Hh, R, R, 0, 180, 30)];
  const joinY = down ? 0 : Hh;
  const items = [{poly: pts, color: 'blue', fill: true}, {seg: [[0, joinY], [W, joinY]], color: 'muted', dashed: true}];
  if (lab.w) items.push({label: [R, down ? Hh : 0], text: lab.w, anchor: down ? 'n' : 's'});
  if (lab.h) items.push({label: [W, Hh / 2], text: lab.h, anchor: 'e'});
  return {view: down ? [-1.4, W + 1.9, -R - 0.5, Hh + 0.9] : [-1.4, W + 1.9, -0.9, Hh + R + 0.5], equal: true, items};
}

/** Rectangle a × w with a semicircle on each short end (a running track, a table top). */
function stadium({a, w, lab = {}}) {
  const k = Math.min(6 / (a + w), 3.4 / w), A = rd(a * k), D = rd(w * k), R = rd(D / 2);
  const pts = [[0, 0], [A, 0], ...arcPts(A, R, R, R, -90, 90), [0, D], ...arcPts(0, R, R, R, 90, 270)];
  const items = [{poly: pts, color: 'blue', fill: true},
    {seg: [[0, 0], [0, D]], color: 'muted', dashed: true}, {seg: [[A, 0], [A, D]], color: 'muted', dashed: true}];
  if (lab.a) items.push({label: [A / 2, D], text: lab.a, anchor: 'n'});
  if (lab.w) items.push({label: [A, R], text: lab.w, anchor: 'w'});
  return {view: [-R - 0.7, A + R + 0.7, -0.7, D + 0.9], equal: true, items};
}

/** Rectangle W × H with a circular hole of radius r centred at (cx, cy); k = scale (default: fit 6 × 4). */
function plate({W, H, r, cx = W / 2, cy = H / 2, k = Math.min(6 / W, 4 / H), color = 'blue', lab = {}}) {
  const w = rd(W * k), h = rd(H * k), R = rd(r * k), X = rd(cx * k), Y = rd(cy * k);
  const g = `sqrt(max(${rd(R * R)}-(x-${X})^2,0))`;
  const items = [{shade: {fn: `${h}`, to2: `${Y}+${g}`, from: 0, to: w}, color}, {shade: {fn: `${Y}-${g}`, to2: '0', from: 0, to: w}, color},
    {rect: [[0, 0], w, h], color}, {circle: [[X, Y], R], color}];
  if (lab.w) items.push({label: [w / 2, 0], text: lab.w, anchor: 's'});
  if (lab.h) items.push({label: [w, h / 2], text: lab.h, anchor: 'e'});
  if (lab.r) items.push({seg: [[X, Y], [rd(X + R), Y]], color: 'pink'}, {label: [rd(X + R / 2), Y], text: lab.r, anchor: 'n', color: 'pink'});
  if (lab.d) items.push({seg: [[rd(X - R), Y], [rd(X + R), Y]], color: 'pink'}, {label: [X, Y], text: lab.d, anchor: 'n', color: 'pink'});
  return {view: [-1.4, w + 1.9, -0.9, h + 0.6], equal: true, items};
}

/** A ring of radii R > r. mode 'path': pond radius + path width; 'diam': both diameters. */
function ring({R, r, mode = 'path', lab = {}}) {
  const k = 2.4 / R, Ro = rd(R * k), ri = rd(r * k);
  const items = [...ringShade(Ro, ri), {circle: [[0, 0], Ro], color: 'green'}, {circle: [[0, 0], ri], color: 'green'}];
  if (mode === 'path') {
    items.push({seg: [[0, 0], [ri, 0]], color: 'white'}, {label: [rd(ri / 2), 0], text: lab.r, anchor: 'n'},
      {seg: [[ri, 0], [Ro, 0]], color: 'pink'}, {label: [Ro, 0], text: lab.w, anchor: 'e', color: 'pink'});
  } else {
    items.push({seg: [[-Ro, rd(-Ro - 0.45)], [Ro, rd(-Ro - 0.45)]], color: 'white'}, {label: [0, rd(-Ro - 0.45)], text: lab.D, anchor: 's'},
      {seg: [[-ri, 0], [ri, 0]], color: 'pink'}, {label: [0, 0], text: lab.d, anchor: 'n', color: 'pink'});
  }
  return {view: [-Ro - 1.4, Ro + 1.4, mode === 'path' ? -Ro - 0.6 : -Ro - 1.5, Ro + 0.6], equal: true, items};
}

/** Square of side s with a quarter circle (radius s, centre bottom-left corner); the region outside it shaded. */
function quarterSquare(lab) {
  const S = 4;
  return {view: [-1.6, S + 1.1, -0.9, S + 0.5], equal: true, items: [
    {shade: {fn: `${S}`, to2: `sqrt(max(${S * S}-x^2,0))`, from: 0, to: S}, color: 'blue'},
    {rect: [[0, 0], S, S], color: 'blue'}, {arc: [[0, 0], S, 0, 90], color: 'blue'},
    {label: [S / 2, 0], text: lab, anchor: 's'}, {label: [0, S / 2], text: lab, anchor: 'w'}]};
}

/** A semicircle (or quarter circle) with its radius or diameter labelled. */
function semiFig({lab, by = 'diameter', quarter = false}) {
  const R = 2.6;
  const items = [{poly: quarter ? [[0, 0], ...arcPts(0, 0, R, R, 0, 90)] : arcPts(0, 0, R, R, 0, 180, 30), color: 'blue', fill: true}];
  if (quarter) items.push({label: [R / 2, 0], text: lab, anchor: 's'});
  else if (by === 'diameter') items.push({label: [0, 0], text: lab, anchor: 's'});
  else items.push({seg: [[0, 0], [0, R]], color: 'pink', dashed: true}, {label: [0, R / 2], text: lab, anchor: 'e', color: 'pink'});
  return {view: quarter ? [-1.2, R + 1.2, -0.9, R + 0.5] : [-R - 0.9, R + 0.9, -0.9, R + 0.5], equal: true, items};
}

/**
 * A compound solid lying on its side, seen slightly from the left: a cylinder of radius r and length L (L may be 0)
 * with a left end ('flat' face, 'cone' of length hc, or 'hemi') and a right end ('flat' or 'hemi'). Joins and the far
 * end show their hidden back half dashed. lab keys: r, L, h (cone height), l (slant height).
 */
function solid({r, L, left = 'flat', right = 'hemi', hc = 0, lab = {}}) {
  const lenL = left === 'cone' ? hc : left === 'hemi' ? r : 0, lenR = right === 'hemi' ? r : 0;
  const k = Math.min(6.4 / (lenL + L + lenR), 1.6 / r);
  const R = rd(r * k), Ls = rd(L * k), e = rd(0.3 * R), HC = rd(hc * k);
  const back = cx => ({poly: arcPts(cx, 0, e, R, 90, 270), open: true, dashed: true, color: 'muted'});
  const items = [];
  if (Ls > 0) {
    const leftEdge = left === 'flat' ? arcPts(0, 0, e, R, 270, 90) : arcPts(0, 0, e, R, -90, 90);
    items.push({poly: [...arcPts(Ls, 0, e, R, 90, -90), ...leftEdge], color: 'blue', fill: true});
    items.push(left === 'flat' ? {poly: arcPts(0, 0, e, R, -90, 90), open: true, color: 'blue'} : back(0));
  }
  items.push(back(Ls));
  if (right === 'hemi') items.push({poly: [...arcPts(Ls, 0, R, R, -90, 90), ...arcPts(Ls, 0, e, R, 90, -90)], color: 'green', fill: true});
  if (left === 'cone') items.push({poly: [[-HC, 0], [0, R], ...arcPts(0, 0, e, R, 90, -90), [0, -R]], color: 'orange', fill: true});
  if (left === 'hemi') items.push({poly: [...arcPts(0, 0, R, R, 90, 270), ...arcPts(0, 0, e, R, -90, 90)], color: 'green', fill: true});
  if (lab.r) {
    if (right === 'hemi') items.push({seg: [[Ls, 0], [rd(Ls + R), 0]], color: 'pink'}, {label: [rd(Ls + R / 2), 0], text: lab.r, anchor: 's', color: 'pink'});
    else items.push({seg: [[Ls, 0], [Ls, R]], color: 'pink', dashed: true}, {label: [rd(Ls + e), rd(R / 2)], text: lab.r, anchor: 'e', color: 'pink'});
  }
  if (lab.L) items.push({label: [rd(Ls / 2), -R], text: lab.L, anchor: 's'});
  if (lab.h) items.push({seg: [[-HC, 0], [0, 0]], color: 'muted', dashed: true}, {label: [rd(-HC / 2), 0], text: lab.h, anchor: 's'});
  if (lab.l) items.push({label: [rd(-HC / 2), rd(R / 2)], text: lab.l, anchor: 'nw'});
  return {view: [rd(-lenL * k - 1.3), rd(Ls + lenR * k + 1.5), rd(-R - 1), rd(R + 0.8)], equal: true, items};
}

// Video pictures -----------------------------------------------------------------------------------
// L-shaped room 10 m × 8 m with a 4 m × 3 m notch top right; a window 40 × 50 (1 unit = 10 cm) with a semicircle on top.
const LROOM = [[0, 0], [10, 0], [10, 5], [6, 5], [6, 8], [0, 8]];
const LLABELS = [{label: [5, 0], text: '$10$ m', anchor: 's'}, {label: [0, 4], text: '$8$ m', anchor: 'w'},
  {label: [3, 8], text: '$6$ m', anchor: 'n'}, {label: [10, 2.5], text: '$5$ m', anchor: 'e'}];
const WIN = [[0, 0], [4, 0], ...arcPts(2, 5, 2, 2, 0, 180, 30)];
const WSEMI = arcPts(2, 5, 2, 2, 0, 180, 30);
// The toy: cylinder radius 3, height 8, upright, with a hemisphere on top (end ellipses 0.9 tall).
const EH = 0.9;
const TOYCYL = [[-3, 8], ...arcPts(0, 0, 3, EH, 180, 360), ...arcPts(0, 8, 3, EH, 360, 180)];
const toyDome = d => [...arcPts(0, 8 + d, 3, 3, 0, 180), ...arcPts(0, 8 + d, 3, EH, 180, 360)];
const toyDisc = d => arcPts(0, 8 + d, 3, EH, 0, 360, 48);

export default {
  id: 'compound-measures',
  title: 'Compound shapes and solids',
  unit: 'mensuration',
  tier: 'core',
  requires: ['solids', 'circles'],
  syllabus: {'0580': ['C5.5', 'E5.5'], '0607': ['C6.5', 'E6.5']},
  summary: 'Split compound shapes into simple parts or subtract what is missing, count only the outside edge for perimeter, and leave hidden faces out of surface area.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Real shapes are rarely perfect rectangles or circles: L-shaped rooms, arched windows, running tracks, pipes, and toys built from several solids. Break them into shapes you already know, and you can find any area, perimeter, volume or surface area.',
    sections: [
      {
        title: 'Compound shapes: split or subtract',
        body: [
          'A **compound shape** is made of simple shapes joined together. There is no special formula: find the area of each simple part and **add**.',
          'Sometimes it is quicker to **subtract**: start with a bigger shape that is easy (often a rectangle) and take away the part that is missing. An L-shape is a rectangle with a corner missing; a washer is a circle with a hole.',
          'You may need a missing length first. In a shape with right angles, opposite sides balance: if the bottom edge is $10$ m and the top edge is $6$ m, the step in between is $10 - 6 = 4$ m.'
        ],
        tip: 'Splitting and subtracting must give the same area, so doing it both ways is a free check.'
      },
      {
        title: 'Perimeter: only the outside edge',
        body: [
          'The **perimeter** is the total length of the outside edge. Trace round the shape with your finger and add every length you pass.',
          'Lines inside the shape, like the dashed line where you split it, are **not** part of the perimeter.',
          'A curved edge is a fraction of a circumference: the curved edge of a semicircle is $\\frac{1}{2}\\pi d$, and of a quarter circle $\\frac{1}{4}\\pi d$. Remember to add the straight edges too.'
        ],
        formula: '\\text{curved edge of a semicircle} = \\tfrac{1}{2}\\pi d = \\pi r',
        tip: 'An L-shape has the same perimeter as the full rectangle around it: the two edges of the notch just push the missing corner inwards.'
      },
      {
        title: 'Parts of circles and spheres',
        body: [
          'A **semicircle** is half a circle, so its area is $\\frac{1}{2}\\pi r^2$; a quarter circle is $\\frac{1}{4}\\pi r^2$. The formulas use the **radius**, so halve a diameter first.',
          'A **ring** (an annulus) is a big circle minus a small one: $\\pi R^2 - \\pi r^2$. Square each radius before you subtract.',
          'A **hemisphere** is half a sphere. Its volume is $\\frac{1}{2} \\times \\frac{4}{3}\\pi r^3 = \\frac{2}{3}\\pi r^3$ and its curved surface is $\\frac{1}{2} \\times 4\\pi r^2 = 2\\pi r^2$. A solid hemisphere also has a flat circular face of area $\\pi r^2$.',
          'When a question says "give your answer in terms of $\\pi$", keep $\\pi$ as a symbol, like $16\\pi$, instead of using its decimal value.'
        ],
        formula: 'V_{\\text{hemisphere}} = \\tfrac{2}{3}\\pi r^3'
      },
      {
        title: 'Compound solids',
        body: [
          'For the **volume** of a compound solid, find the volume of each part and add. A hole or a cut-out is subtracted. For a prism, find the area of its compound cross-section first, then multiply by the length.',
          'The **surface area** is everything you could paint on the outside. Where two parts are glued together, the two touching faces are hidden inside the solid, so leave them **both** out.',
          'Capacity is often asked in litres: $1$ litre $= 1000$ cm³, so divide a volume in cm³ by $1000$.'
        ],
        tip: 'Before adding surface areas, list the faces you could actually touch from the outside.'
      }
    ],
    keyFacts: [
      {label: 'Area of a compound shape', tex: 'A = \\text{sum of the parts} \\quad \\text{or} \\quad A_{\\text{whole}} - A_{\\text{missing}}'},
      {label: 'Semicircle: area and curved edge', tex: 'A = \\tfrac{1}{2}\\pi r^2, \\quad \\text{arc} = \\pi r'},
      {label: 'Ring (annulus) with radii $R$ and $r$', tex: 'A = \\pi R^2 - \\pi r^2'},
      {label: 'Hemisphere: volume and curved surface', tex: 'V = \\tfrac{2}{3}\\pi r^3, \\quad S = 2\\pi r^2'},
      {label: 'Capacity', tex: '1 \\text{ litre} = 1000 \\text{ cm}^3'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'An L-shaped room',
      level: 1,
      question: 'An L-shaped room is $7$ m long and $6$ m wide overall, with a $3$ m by $2$ m rectangle missing from one corner. All the corners are right angles. Find (a) the floor area, (b) the perimeter of the room.',
      steps: [
        {text: 'Picture the whole $7$ m by $6$ m rectangle. The room is this rectangle with a corner missing, so subtracting is quick.', tex: '7 \\times 6 = 42 \\text{ m}^2'},
        {text: 'Take away the missing corner, because it is not part of the floor.', tex: '42 - 3 \\times 2 = 42 - 6 = 36 \\text{ m}^2'},
        {text: 'Check by splitting instead: a $4$ m by $6$ m part (since $7 - 3 = 4$) and a $3$ m by $4$ m part (since $6 - 2 = 4$).', tex: '4 \\times 6 + 3 \\times 4 = 24 + 12 = 36 \\checkmark'},
        {text: '(b) Walk round the outside edge: the bottom, the short side ($6 - 2 = 4$), the two edges of the notch, the top ($7 - 3 = 4$) and the long side.', tex: '7 + 4 + 3 + 2 + 4 + 6 = 26 \\text{ m}'},
        {text: 'Sense check: the notch edges just move the corner inwards, so the perimeter matches the full rectangle, $2 \\times (7 + 6) = 26$.'}
      ],
      answer: '(a) $36$ m² (b) $26$ m'
    },
    {
      title: 'A window with a semicircle',
      level: 2,
      question: 'A window is a rectangle $80$ cm wide and $100$ cm tall, with a semicircle on top whose diameter is the top edge of the rectangle. Find (a) the area of the window, (b) its perimeter. Give your answers correct to 3 significant figures.',
      steps: [
        {text: 'Split the window along the top of the rectangle into two shapes we know.', tex: 'A_{\\text{rectangle}} = 80 \\times 100 = 8000'},
        {text: 'The semicircle has diameter $80$ cm, so its radius is $40$ cm. It is half a circle, so halve $\\pi r^2$.', tex: 'A_{\\text{semicircle}} = \\tfrac{1}{2}\\pi \\times 40^2 = 800\\pi = 2513.2\\ldots'},
        {text: 'Add the parts, and round only at the end.', tex: 'A = 8000 + 2513.2\\ldots = 10\\,513.2\\ldots \\approx 10\\,500 \\text{ cm}^2'},
        {text: '(b) The top edge of the rectangle is inside the window now, so it is not part of the perimeter. The curved edge is half of a circumference of diameter $80$.', tex: '\\tfrac{1}{2} \\times \\pi \\times 80 = 40\\pi'},
        {text: 'Add the edges you walk along: left side, bottom, right side and the curve.', tex: 'P = 100 + 80 + 100 + 40\\pi = 405.6\\ldots \\approx 406 \\text{ cm}'}
      ],
      answer: '(a) $10\\,500$ cm² (b) $406$ cm (3 s.f.)'
    },
    {
      title: 'Exam-style: a cylinder with a hemisphere',
      level: 3,
      question: 'A solid is made from a cylinder of radius $3$ cm and height $10$ cm, with a hemisphere of radius $3$ cm on top. (a) Find the volume of the solid, giving your answer in terms of $\\pi$. (b) Find the total surface area of the solid, correct to 3 significant figures. [The volume of a sphere is $\\frac{4}{3}\\pi r^3$ and its surface area is $4\\pi r^2$.]',
      steps: [
        {text: 'Volumes add, so find each part. The cylinder is $\\pi r^2 h$.', tex: 'V_1 = \\pi \\times 3^2 \\times 10 = 90\\pi'},
        {text: 'A hemisphere is half a sphere, so halve the sphere formula.', tex: 'V_2 = \\tfrac{1}{2} \\times \\tfrac{4}{3}\\pi \\times 3^3 = 18\\pi'},
        {text: 'Add the two parts. The question asks for $\\pi$ to stay as a symbol.', tex: 'V = 90\\pi + 18\\pi = 108\\pi \\text{ cm}^3'},
        {text: '(b) The top of the cylinder and the flat face of the hemisphere are glued together inside the solid, so neither is on the outside. What is left: the curved side of the cylinder, its base, and the curved dome.', tex: 'S = 2\\pi(3)(10) + \\pi(3)^2 + 2\\pi(3)^2'},
        {text: 'Add, then round at the end.', tex: 'S = 60\\pi + 9\\pi + 18\\pi = 87\\pi = 273.3\\ldots \\approx 273 \\text{ cm}^2'}
      ],
      answer: '(a) $108\\pi$ cm³ (b) $273$ cm² (3 s.f.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Counting an inside line in the perimeter: for a $40$ cm by $50$ cm window with a semicircle on top, $P = 50 + 40 + 50 + 40 + 20\\pi \\approx 243$ cm.',
      right: 'Only the outside edge counts: $P = 50 + 40 + 50 + 20\\pi = 140 + 20\\pi \\approx 203$ cm.',
      why: 'The line where the rectangle meets the semicircle is inside the window. A perimeter is the length of the boundary, so walk round the outside and add only what you walk along.'
    },
    {
      wrong: 'Finding the area of a ring as $\\pi(R - r)^2$: for radii $5$ cm and $3$ cm, $\\pi \\times 2^2 = 4\\pi$ cm².',
      right: 'Subtract the two areas: $\\pi \\times 5^2 - \\pi \\times 3^2 = 25\\pi - 9\\pi = 16\\pi$ cm².',
      why: '$\\pi(5 - 3)^2$ is the area of a circle of radius $2$, which is far smaller than the ring. Square each radius first, then subtract.'
    },
    {
      wrong: 'Adding the full surface areas of both parts: a whole cylinder ($2\\pi rh + 2\\pi r^2$) plus a solid hemisphere ($3\\pi r^2$).',
      right: 'Leave out the two faces that are glued together: $S = 2\\pi rh + \\pi r^2 + 2\\pi r^2$.',
      why: 'Where two solids are joined, the two touching circles are inside the solid. Nobody could paint them, so they are not surface. Volumes add, but surface areas do not simply add.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The diagram shows an L-shaped piece of card. All the corners are right angles. The bottom edge is $9$ cm, the tallest edge is $7$ cm, the top edge is $5$ cm and the shorter side edge is $4$ cm. Find the area of the card.',
      figure: lShape({W: 9, H: 7, nw: 4, nd: 3, lab: {bottom: '$9$ cm', left: '$7$ cm', top: '$5$ cm', right: '$4$ cm'}}),
      answer: {type: 'number', value: 51, unit: 'cm²'},
      hint: 'Split the card into two rectangles with one straight line. Work out any length you need from the edge opposite it.',
      solution: ['Split with a vertical line: a $5$ by $7$ rectangle and a $4$ by $4$ rectangle (since $9 - 5 = 4$).', '$5 \\times 7 + 4 \\times 4 = 35 + 16 = 51$ cm²', 'Check: $9 \\times 7 - 4 \\times 3 = 63 - 12 = 51$ cm² $\\checkmark$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The diagram shows the plan of an L-shaped patio. All the corners are right angles. The bottom edge is $12$ m, the tallest edge is $8$ m, the top edge is $7$ m and the shorter side edge is $5$ m. Find the perimeter of the patio.',
      figure: lShape({W: 12, H: 8, nw: 5, nd: 3, mirror: true, lab: {bottom: '$12$ m', left: '$8$ m', top: '$7$ m', right: '$5$ m'}}),
      answer: {type: 'number', value: 40, unit: 'm'},
      hint: 'Two edges are not labelled. Work them out from the edges opposite them, then walk all the way round.',
      solution: ['Missing edges: $12 - 7 = 5$ m across the gap and $8 - 5 = 3$ m down it.', '$P = 12 + 5 + 5 + 3 + 7 + 8 = 40$ m', 'Check: $2 \\times (12 + 8) = 40$ m $\\checkmark$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A semicircle has a diameter of $10$ cm. Find its area. Give your answer in terms of $\\pi$.',
      figure: semiFig({lab: '$10$ cm'}),
      answer: {type: 'expr', value: '12.5pi', vars: []},
      hint: 'The area formula uses the radius, not the diameter. A semicircle is half of a circle.',
      solution: ['Radius $= 10 \\div 2 = 5$ cm', '$A = \\frac{1}{2}\\pi \\times 5^2 = \\frac{25}{2}\\pi = 12.5\\pi$ cm²']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A metal washer is a ring. Its outer diameter is $10$ mm and the hole in the middle has a diameter of $6$ mm. What is the area of the washer?',
      figure: ring({R: 5, r: 3, mode: 'diam', lab: {D: '$10$ mm', d: '$6$ mm'}}),
      answer: {type: 'mcq', choices: ['$16\\pi$ mm²', '$4\\pi$ mm²', '$34\\pi$ mm²', '$64\\pi$ mm²'], correct: 0,
        why: {1: 'That is $\\pi(5 - 3)^2$: you subtracted the radii before squaring. Square each radius, then subtract: $25\\pi - 9\\pi$.',
          2: 'You added the two circles. The hole is missing, so subtract its area: $25\\pi - 9\\pi$.',
          3: 'You used the diameters as if they were radii. The radii are $5$ mm and $3$ mm.'}},
      hint: 'Big circle minus small circle. Halve each diameter first.',
      solution: ['Radii: $10 \\div 2 = 5$ mm and $6 \\div 2 = 3$ mm.', '$A = \\pi \\times 5^2 - \\pi \\times 3^2 = 25\\pi - 9\\pi = 16\\pi$ mm²']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A solid hemisphere has radius $3$ cm. Find its volume, giving your answer in terms of $\\pi$. [The volume of a sphere is $\\frac{4}{3}\\pi r^3$.]',
      answer: {type: 'expr', value: '18pi', vars: []},
      hint: 'A hemisphere is half of a sphere, so halve the sphere’s volume.',
      solution: ['$V = \\frac{1}{2} \\times \\frac{4}{3}\\pi r^3 = \\frac{2}{3}\\pi r^3$', '$V = \\frac{2}{3}\\pi \\times 3^3 = \\frac{2}{3} \\times 27\\pi = 18\\pi$ cm³']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'A window is a rectangle $60$ cm wide and $90$ cm tall, with a semicircle on top. The diameter of the semicircle is the top edge of the rectangle. Find the area of the window, correct to 3 significant figures.',
      figure: arch({w: 60, h: 90, lab: {w: '$60$ cm', h: '$90$ cm'}}),
      answer: {type: 'number', value: 5400 + 450 * Math.PI, sf: 3, unit: 'cm²'},
      hint: 'Split along the dashed line: a rectangle plus half a circle. What is the radius of the semicircle?',
      solution: ['Rectangle: $60 \\times 90 = 5400$ cm²', 'Semicircle: radius $30$ cm, so $\\frac{1}{2}\\pi \\times 30^2 = 450\\pi = 1413.7\\ldots$ cm²', 'Total: $5400 + 1413.7\\ldots = 6813.7\\ldots \\approx 6810$ cm² (3 s.f.)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'A running track is made of two straight sections, each $85$ m long, joined by two semicircular ends. The distance across each semicircle is $64$ m. Find the distance once round the track, to the nearest metre.',
      figure: stadium({a: 85, w: 64, lab: {a: '$85$ m', w: '$64$ m'}}),
      answer: {type: 'number', value: 170 + 64 * Math.PI, dp: 0, unit: 'm'},
      hint: 'Two semicircles make one whole circle. Are the dashed lines across the ends part of the track?',
      solution: ['The two ends make one full circle of diameter $64$ m: $\\pi \\times 64 = 201.06\\ldots$ m', 'The dashed lines are inside the track, so leave them out.', 'Total: $85 + 85 + 201.06\\ldots = 371.06\\ldots \\approx 371$ m']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A rectangular metal plate measures $20$ cm by $15$ cm. A circular hole of radius $4$ cm is cut out of it. Find the area of metal that remains. Give your answer in terms of $\\pi$.',
      figure: plate({W: 20, H: 15, r: 4, lab: {w: '$20$ cm', h: '$15$ cm', r: '$4$ cm'}}),
      answer: {type: 'expr', value: '300-16pi', vars: []},
      hint: 'Start with the whole rectangle and subtract the area of the hole.',
      solution: ['Rectangle: $20 \\times 15 = 300$ cm²', 'Hole: $\\pi \\times 4^2 = 16\\pi$ cm²', 'Metal: $(300 - 16\\pi)$ cm²']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'The diagram shows a square of side $10$ cm. A quarter circle of radius $10$ cm is drawn inside it, with its centre at one corner of the square. Find the area of the shaded region, correct to 3 significant figures.',
      figure: quarterSquare('$10$ cm'),
      answer: {type: 'number', value: 100 - 25 * Math.PI, sf: 3, unit: 'cm²'},
      hint: 'The shaded region is the square with the quarter circle taken away. A quarter circle is one quarter of $\\pi r^2$.',
      solution: ['Square: $10^2 = 100$ cm²', 'Quarter circle: $\\frac{1}{4}\\pi \\times 10^2 = 25\\pi = 78.53\\ldots$ cm²', 'Shaded: $100 - 78.53\\ldots = 21.46\\ldots \\approx 21.5$ cm² (3 s.f.)']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'A wooden block is a cuboid $10$ cm long, $8$ cm wide and $6$ cm tall. A cylindrical hole of radius $2$ cm is drilled straight down through the block, from the top to the bottom. Find the volume of wood that remains, correct to 3 significant figures.',
      answer: {type: 'number', value: 480 - 24 * Math.PI, sf: 3, unit: 'cm³'},
      hint: 'The hole is a cylinder as tall as the block. Subtract its volume from the volume of the cuboid.',
      solution: ['Cuboid: $10 \\times 8 \\times 6 = 480$ cm³', 'Hole: $\\pi \\times 2^2 \\times 6 = 24\\pi = 75.39\\ldots$ cm³', 'Wood: $480 - 75.39\\ldots = 404.6\\ldots \\approx 405$ cm³ (3 s.f.)']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A cube of side $3$ cm is glued to the middle of the top of a cube of side $5$ cm. What is the total surface area of the solid?',
      answer: {type: 'mcq', choices: ['$186$ cm²', '$204$ cm²', '$195$ cm²'], correct: 0,
        why: {1: 'You added the two surface areas, $150 + 54$, but the $3$ cm by $3$ cm squares where the cubes touch are hidden inside. Take both away.',
          2: 'Two squares are hidden, not one: the bottom of the small cube and the patch of the big cube that it covers.'}},
      hint: 'Where the cubes touch, two $3$ cm by $3$ cm squares are glued together. Could anyone paint them?',
      solution: ['Big cube: $6 \\times 5^2 = 150$ cm². Small cube: $6 \\times 3^2 = 54$ cm².', 'Hidden: the small cube’s base and the patch under it, $2 \\times 9 = 18$ cm².', 'Total: $150 + 54 - 18 = 186$ cm²']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A solid hemisphere has radius $4$ cm. What is its total surface area? [The surface area of a sphere is $4\\pi r^2$.]',
      answer: {type: 'mcq', choices: ['$48\\pi$ cm²', '$32\\pi$ cm²', '$64\\pi$ cm²', '$40\\pi$ cm²'], correct: 0,
        why: {1: 'That is only the curved surface, $2\\pi r^2$. A solid hemisphere also has a flat circular face: add $\\pi r^2 = 16\\pi$.',
          2: 'That is a whole sphere. The curved part of a hemisphere is half of it, $32\\pi$, and then you add the flat face.',
          3: 'You added $2\\pi r = 8\\pi$, the circumference of the flat face, which is a length. The flat face is a circle of area $\\pi r^2 = 16\\pi$.'}},
      hint: 'A solid hemisphere has two surfaces: a curved dome and a flat circle.',
      solution: ['Curved dome: $\\frac{1}{2} \\times 4\\pi \\times 4^2 = 32\\pi$ cm²', 'Flat circle: $\\pi \\times 4^2 = 16\\pi$ cm²', 'Total: $32\\pi + 16\\pi = 48\\pi$ cm²']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'The diagram shows a solid made from a cylinder and a hemisphere. The cylinder has radius $4$ cm and length $9$ cm, and the hemisphere has radius $4$ cm. Find the volume of the solid, correct to 3 significant figures. [The volume of a sphere is $\\frac{4}{3}\\pi r^3$.]',
      figure: solid({r: 4, L: 9, lab: {r: '$4$ cm', L: '$9$ cm'}}),
      answer: {type: 'number', value: 560 * Math.PI / 3, sf: 3, unit: 'cm³'},
      hint: 'Volumes add: find the cylinder and the hemisphere separately.',
      solution: ['Cylinder: $\\pi \\times 4^2 \\times 9 = 144\\pi$ cm³', 'Hemisphere: $\\frac{2}{3}\\pi \\times 4^3 = \\frac{128}{3}\\pi$ cm³', 'Total: $144\\pi + \\frac{128}{3}\\pi = \\frac{560}{3}\\pi = 586.4\\ldots \\approx 586$ cm³ (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A toy is a solid made from a cone and a hemisphere joined at their circular faces. Both have radius $5$ cm, and the slant height of the cone is $13$ cm. Find the total surface area of the toy, giving your answer in terms of $\\pi$. [The curved surface area of a cone is $\\pi r l$. The surface area of a sphere is $4\\pi r^2$.]',
      figure: solid({r: 5, L: 0, left: 'cone', hc: 12, lab: {r: '$5$ cm', l: '$13$ cm'}}),
      answer: {type: 'expr', value: '115pi', vars: []},
      hint: 'Which surfaces could you touch from the outside? The two circular faces are glued together.',
      solution: ['The circular faces are joined, so neither is on the outside.', 'Cone: $\\pi \\times 5 \\times 13 = 65\\pi$ cm²', 'Hemisphere, curved part only: $2\\pi \\times 5^2 = 50\\pi$ cm²', 'Total: $65\\pi + 50\\pi = 115\\pi$ cm²']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'A water trough is a prism $150$ cm long. Its cross-section is a rectangle $40$ cm wide and $20$ cm deep, with a semicircle of diameter $40$ cm underneath. How many litres of water does the trough hold when it is full? Give your answer correct to 3 significant figures. [$1$ litre $= 1000$ cm³]',
      figure: arch({w: 40, h: 20, down: true, lab: {w: '$40$ cm', h: '$20$ cm'}}),
      answer: {type: 'number', value: (800 + 200 * Math.PI) * 150 / 1000, sf: 3, unit: 'litres'},
      hint: 'Find the area of the cross-section, multiply by the length, then change cm³ into litres.',
      solution: ['Cross-section: $40 \\times 20 + \\frac{1}{2}\\pi \\times 20^2 = 800 + 200\\pi = 1428.3\\ldots$ cm²', 'Volume: $1428.3\\ldots \\times 150 = 214\\,247.7\\ldots$ cm³', 'Capacity: $214\\,247.7\\ldots \\div 1000 = 214.2\\ldots \\approx 214$ litres (3 s.f.)']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'A rectangular garden is $20$ m long and $12$ m wide. It contains a circular pond of radius $3$ m, and the rest of the garden is lawn. One box of grass seed covers $25$ m². How many boxes are needed to seed the whole lawn?',
      figure: plate({W: 20, H: 12, r: 3, cx: 13, cy: 6, color: 'green', lab: {w: '$20$ m', h: '$12$ m', r: '$3$ m'}}),
      answer: {type: 'number', value: 9},
      hint: 'Find the lawn area first: the garden minus the pond. Can you buy part of a box?',
      solution: ['Lawn: $20 \\times 12 - \\pi \\times 3^2 = 240 - 9\\pi = 211.72\\ldots$ m²', 'Boxes: $211.72\\ldots \\div 25 = 8.46\\ldots$', '$8$ boxes are not quite enough, so $9$ boxes are needed.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // L-shape: area or perimeter, with two edges to work out first (whole numbers)
      id: 'g-lshape', level: 1,
      make(r) {
        const W = r.int(8, 15), H = r.int(5, Math.min(W - 1, 10));
        const nw = r.int(Math.ceil(W / 3), Math.floor(W / 2)), nd = r.int(Math.ceil(H / 3), H - 2);
        const T = W - nw, S = H - nd, u = r.pick(['cm', 'm']);
        const ctx = u === 'm' ? r.pick(['room', 'garden', 'patio', 'classroom floor']) : r.pick(['piece of card', 'metal sheet', 'floor tile', 'badge']);
        const ask = r.pick(['area', 'perimeter']), notch = r.chance(0.4);
        const L = n => `$${n}$ ${u}`;
        const lab = notch ? {bottom: L(W), left: L(H), across: L(nw), down: L(nd)} : {bottom: L(W), left: L(H), top: L(T), right: L(S)};
        const desc = notch ? `The whole shape is $${W}$ ${u} wide and $${H}$ ${u} tall, with a $${nw}$ ${u} by $${nd}$ ${u} rectangle missing from one corner.`
          : `The bottom edge is $${W}$ ${u}, the tallest edge is $${H}$ ${u}, the top edge is $${T}$ ${u} and the shorter side edge is $${S}$ ${u}.`;
        const A = W * H - nw * nd, P = 2 * (W + H);
        const miss = notch ? `Missing edges: the top is $${W} - ${nw} = ${T}$ ${u} and the short side is $${H} - ${nd} = ${S}$ ${u}.`
          : `Missing edges: across the gap $${W} - ${T} = ${nw}$ ${u}, and down the gap $${H} - ${S} = ${nd}$ ${u}.`;
        const solution = ask === 'area'
          ? (notch ? [`Whole rectangle: $${W} \\times ${H} = ${W * H}$ ${u}²`, `Missing corner: $${nw} \\times ${nd} = ${nw * nd}$ ${u}²`, `Area $= ${W * H} - ${nw * nd} = ${A}$ ${u}²`]
            : [miss, `Split with a vertical line: $${T} \\times ${H} + ${nw} \\times ${S} = ${T * H} + ${nw * S} = ${A}$ ${u}²`,
              `Check: $${W} \\times ${H} - ${nw} \\times ${nd} = ${W * H} - ${nw * nd} = ${A}$ $\\checkmark$`])
          : [miss, `Walk round: $${W} + ${S} + ${nw} + ${nd} + ${T} + ${H} = ${P}$ ${u}`, `Check: $2 \\times (${W} + ${H}) = ${P}$ $\\checkmark$`];
        return {
          level: 1, calc: false,
          prompt: `The diagram shows an L-shaped ${ctx}. All the corners are right angles. ${desc} Find the ${ask} of the ${ctx}.`,
          figure: lShape({W, H, nw, nd, mirror: r.chance(0.5), lab}),
          answer: {type: 'number', value: ask === 'area' ? A : P, unit: ask === 'area' ? `${u}²` : u},
          hint: ask === 'perimeter' ? 'Work out the two unlabelled edges first, then add all six edges as you walk round the outside.'
            : notch ? 'Start with the whole rectangle, then take away the missing corner.'
              : 'Split the shape into two rectangles. Work out any edge you need from the edge opposite it.',
          solution
        };
      }
    },
    {
      // Parts of circles and spheres, answers in terms of π
      id: 'g-parts', level: 1,
      make(r) {
        const kind = r.pick(['semi', 'semi-d', 'quarter', 'hemi-v', 'hemi-s', 'halfcyl']);
        const u = r.pick(['cm', 'cm', 'm']);
        const pi = k => `${num(k)}\\pi`;
        const ans = k => ({type: 'expr', value: `${k}pi`, vars: []});
        const terms = 'Give your answer in terms of $\\pi$.';
        if (kind === 'semi' || kind === 'semi-d') {
          const rr = kind === 'semi' ? r.int(2, 12) : r.int(2, 10), k = rr * rr / 2;
          const d = kind === 'semi-d';
          return {
            level: 1, calc: false,
            prompt: d ? `A semicircle has a diameter of $${2 * rr}$ ${u}. Find its area. ${terms}` : `A semicircle has a radius of $${rr}$ ${u}. Find its area. ${terms}`,
            figure: semiFig({lab: `$${d ? 2 * rr : rr}$ ${u}`, by: d ? 'diameter' : 'radius'}),
            answer: ans(k),
            hint: d ? 'The formula uses the radius: halve the diameter first. Then halve the area of the whole circle.' : 'A semicircle is half a circle: halve $\\pi r^2$.',
            solution: [...(d ? [`Radius $= ${2 * rr} \\div 2 = ${rr}$ ${u}`] : []), `$A = \\frac{1}{2}\\pi \\times ${rr}^2 = \\frac{1}{2} \\times ${rr * rr}\\pi = ${pi(k)}$ ${u}²`]
          };
        }
        if (kind === 'quarter') {
          const rr = 2 * r.int(2, 6), k = rr * rr / 4;
          return {
            level: 1, calc: false,
            prompt: `A quarter circle has a radius of $${rr}$ ${u}. Find its area. ${terms}`,
            figure: semiFig({lab: `$${rr}$ ${u}`, quarter: true}),
            answer: ans(k),
            hint: 'A quarter circle is one quarter of a whole circle.',
            solution: [`Whole circle: $\\pi \\times ${rr}^2 = ${rr * rr}\\pi$ ${u}²`, `Quarter: $${rr * rr}\\pi \\div 4 = ${pi(k)}$ ${u}²`]
          };
        }
        if (kind === 'hemi-v') {
          const rr = r.pick([3, 6, 9]), k = 2 * rr ** 3 / 3;
          return {
            level: 1, calc: false,
            prompt: `A solid hemisphere has radius $${rr}$ ${u}. Find its volume. ${terms} [The volume of a sphere is $\\frac{4}{3}\\pi r^3$.]`,
            answer: ans(k),
            hint: 'A hemisphere is half a sphere, so halve the volume of the sphere.',
            solution: [`$V = \\frac{1}{2} \\times \\frac{4}{3}\\pi r^3 = \\frac{2}{3}\\pi \\times ${rr}^3$`, `$= \\frac{2}{3} \\times ${num(rr ** 3)}\\pi = ${pi(k)}$ ${u}³`]
          };
        }
        if (kind === 'hemi-s') {
          const rr = r.int(2, 10), k = 2 * rr * rr;
          const ctx = u === 'm' ? `A dome on a building is a hemisphere of radius $${rr}$ m. Find the area of its curved surface.` : `A hemispherical bowl has radius $${rr}$ cm. Find the area of its curved surface.`;
          return {
            level: 1, calc: false,
            prompt: `${ctx} ${terms} [The surface area of a sphere is $4\\pi r^2$.]`,
            answer: ans(k),
            hint: 'The curved surface of a hemisphere is half of the surface of a whole sphere. The flat circle is not part of it.',
            solution: [`Curved surface $= \\frac{1}{2} \\times 4\\pi r^2 = 2\\pi \\times ${rr}^2$`, `$= 2 \\times ${rr * rr}\\pi = ${pi(k)}$ ${u}²`]
          };
        }
        const rr = 2 * r.int(1, 4), len = r.int(5, 20), k = rr * rr * len / 2;
        return {
          level: 1, calc: false,
          prompt: `A prism is $${len}$ ${u} long, and its cross-section is a semicircle of radius $${rr}$ ${u}. Find the volume of the prism. ${terms}`,
          answer: ans(k),
          hint: 'Find the area of the semicircle first, then multiply by the length.',
          solution: [`Cross-section: $\\frac{1}{2}\\pi \\times ${rr}^2 = ${pi(rr * rr / 2)}$ ${u}²`, `Volume $= ${pi(rr * rr / 2)} \\times ${len} = ${pi(k)}$ ${u}³`]
        };
      }
    },
    {
      // Rectangle with a semicircle on top (window, mirror) or on both ends (track, table): area or perimeter
      id: 'g-arch', level: 2,
      make(r) {
        const kind = r.pick(['window', 'mirror', 'track', 'table']);
        const ask = r.pick(['area', 'perimeter']);
        if (kind === 'window' || kind === 'mirror') {
          const w = r.pick([40, 50, 60, 70, 80, 90, 100]), h = r.int(Math.ceil(0.8 * w / 10), Math.floor(1.6 * w / 10)) * 10;
          const rad = w / 2, Ar = w * h, As = Math.PI * rad * rad / 2, A = Ar + As, arc = Math.PI * w / 2, P = 2 * h + w + arc;
          return {
            level: 2, calc: true,
            prompt: `A ${kind} is a rectangle $${w}$ cm wide and $${h}$ cm tall, with a semicircle on top. The diameter of the semicircle is the top edge of the rectangle. Find the ${ask} of the ${kind}, correct to 3 significant figures.`,
            figure: arch({w, h, lab: {w: `$${w}$ cm`, h: `$${h}$ cm`}}),
            answer: {type: 'number', value: ask === 'area' ? A : P, sf: 3, unit: ask === 'area' ? 'cm²' : 'cm'},
            hint: ask === 'area' ? 'Split along the dashed line: a rectangle and half a circle. The radius is half the width.'
              : 'Walk round the outside only. The curved edge is half of a full circumference.',
            solution: ask === 'area'
              ? [`Rectangle: $${w} \\times ${h} = ${num(Ar)}$ cm²`, `Semicircle: radius $${rad}$ cm, so $\\frac{1}{2}\\pi \\times ${rad}^2 = ${num(rad * rad / 2)}\\pi = ${cal(As)}$ cm²`,
                `Area $= ${num(Ar)} + ${cal(As)} = ${cal(A)} \\approx ${sf3(A)}$ cm² (3 s.f.)`]
              : [`The top edge of the rectangle is inside the ${kind}, so it is not part of the perimeter.`, `Curved edge: $\\frac{1}{2} \\times \\pi \\times ${w} = ${num(w / 2)}\\pi = ${cal(arc)}$ cm`,
                `Perimeter $= ${h} + ${w} + ${h} + ${cal(arc)} = ${cal(P)} \\approx ${sf3(P)}$ cm (3 s.f.)`]
          };
        }
        const track = kind === 'track';
        const a = track ? r.int(12, 22) * 5 : r.int(8, 15) * 10, w = track ? r.int(25, 40) * 2 : r.int(5, 9) * 10, u = track ? 'm' : 'cm';
        const rad = w / 2, Ar = a * w, Ac = Math.PI * rad * rad, A = Ar + Ac, circ = Math.PI * w, P = 2 * a + circ;
        const prompt = track
          ? `A running track is made of two straight sections, each $${a}$ m long, joined by two semicircular ends of diameter $${w}$ m. Find ${ask === 'area' ? 'the area enclosed by the track' : 'the distance once round the track'}, correct to 3 significant figures.`
          : `A table top is a rectangle $${a}$ cm long and $${w}$ cm wide, with a semicircle on each of its two short ends. Find the ${ask} of the table top, correct to 3 significant figures.`;
        return {
          level: 2, calc: true, prompt,
          figure: stadium({a, w, lab: {a: `$${a}$ ${u}`, w: `$${w}$ ${u}`}}),
          answer: {type: 'number', value: ask === 'area' ? A : P, sf: 3, unit: ask === 'area' ? `${u}²` : u},
          hint: ask === 'area' ? 'The two semicircular ends fit together to make one whole circle.' : 'Only the two straight edges and the curved ends are on the outside. Two semicircles make one circle.',
          solution: ask === 'area'
            ? [`Rectangle: $${a} \\times ${w} = ${num(Ar)}$ ${u}²`, `The two semicircles make one circle of radius $${rad}$ ${u}: $\\pi \\times ${rad}^2 = ${cal(Ac)}$ ${u}²`,
              `Area $= ${num(Ar)} + ${cal(Ac)} = ${cal(A)} \\approx ${sf3(A)}$ ${u}² (3 s.f.)`]
            : [`The two semicircles make one circle: $\\pi \\times ${w} = ${cal(circ)}$ ${u}`, 'The dashed lines across the ends are inside the shape, so leave them out.',
              `Perimeter $= ${a} + ${a} + ${cal(circ)} = ${cal(P)} \\approx ${sf3(P)}$ ${u} (3 s.f.)`]
        };
      }
    },
    {
      // Areas by subtraction: a path round a pond, a plate with a hole, a square minus a quarter circle, a rectangular path
      id: 'g-subtract', level: 2,
      make(r) {
        const kind = r.pick(['path', 'path', 'plate', 'quarter', 'frame']);
        if (kind === 'path') {
          const p = r.int(3, 8), w = r.int(Math.max(1, Math.ceil(p / 4)), 4), Ro = p + w, k = Ro * Ro - p * p, exact = r.chance(0.5);
          return {
            level: 2, calc: !exact,
            prompt: `A circular pond of radius $${p}$ m is surrounded by a path $${w}$ m wide. Find the area of the path${exact ? '. Give your answer in terms of $\\pi$.' : ', correct to 3 significant figures.'}`,
            figure: ring({R: Ro, r: p, lab: {r: `$${p}$ m`, w: `$${w}$ m`}}),
            answer: exact ? {type: 'expr', value: `${k}pi`, vars: []} : {type: 'number', value: k * Math.PI, sf: 3, unit: 'm²'},
            hint: 'The path is a ring: the big circle (pond and path together) minus the pond. What is the radius of the big circle?',
            solution: [`The outer edge of the path is a circle of radius $${p} + ${w} = ${Ro}$ m.`, `Path $= \\pi \\times ${Ro}^2 - \\pi \\times ${p}^2 = ${Ro * Ro}\\pi - ${p * p}\\pi = ${k}\\pi$ m²`,
              ...(exact ? [] : [`$${k}\\pi = ${cal(k * Math.PI)} \\approx ${sf3(k * Math.PI)}$ m² (3 s.f.)`])]
          };
        }
        if (kind === 'plate') {
          const W = r.int(10, 30), H = r.int(8, W - 2), rr = r.int(2, Math.floor(H / 2) - 1), diam = r.chance(0.4);
          const hole = Math.PI * rr * rr, A = W * H - hole;
          return {
            level: 2, calc: true,
            prompt: `A rectangular metal plate measures $${W}$ cm by $${H}$ cm. A circular hole of ${diam ? `diameter $${2 * rr}$` : `radius $${rr}$`} cm is cut out of it. Find the area of metal that remains, correct to 3 significant figures.`,
            figure: plate({W, H, r: rr, lab: {w: `$${W}$ cm`, h: `$${H}$ cm`, ...(diam ? {d: `$${2 * rr}$`} : {r: `$${rr}$`})}}),
            answer: {type: 'number', value: A, sf: 3, unit: 'cm²'},
            hint: diam ? 'Halve the diameter to get the radius. Then take the area of the hole away from the whole rectangle.' : 'Find the area of the whole rectangle, then take away the area of the hole.',
            solution: [...(diam ? [`Radius $= ${2 * rr} \\div 2 = ${rr}$ cm`] : []), `Rectangle: $${W} \\times ${H} = ${W * H}$ cm²`, `Hole: $\\pi \\times ${rr}^2 = ${rr * rr}\\pi = ${cal(hole)}$ cm²`,
              `Metal $= ${W * H} - ${cal(hole)} = ${cal(A)} \\approx ${sf3(A)}$ cm² (3 s.f.)`]
          };
        }
        if (kind === 'quarter') {
          const s = r.int(4, 14), Q = Math.PI * s * s / 4, A = s * s - Q;
          return {
            level: 2, calc: true,
            prompt: `The diagram shows a square of side $${s}$ cm. A quarter circle of radius $${s}$ cm is drawn inside it, with its centre at one corner of the square. Find the area of the shaded region, correct to 3 significant figures.`,
            figure: quarterSquare(`$${s}$ cm`),
            answer: {type: 'number', value: A, sf: 3, unit: 'cm²'},
            hint: 'The shaded region is the square with the quarter circle taken away.',
            solution: [`Square: $${s}^2 = ${s * s}$ cm²`, `Quarter circle: $\\frac{1}{4}\\pi \\times ${s}^2 = ${num(s * s / 4)}\\pi = ${cal(Q)}$ cm²`,
              `Shaded $= ${s * s} - ${cal(Q)} = ${cal(A)} \\approx ${sf3(A)}$ cm² (3 s.f.)`]
          };
        }
        const L = r.int(6, 15), Wd = r.int(4, L - 1), w = r.int(1, 2), big = (L + 2 * w) * (Wd + 2 * w), A = big - L * Wd;
        return {
          level: 2, calc: false,
          prompt: `A rectangular lawn $${L}$ m long and $${Wd}$ m wide has a path $${w}$ m wide all the way round its outside edge. Find the area of the path.`,
          answer: {type: 'number', value: A, unit: 'm²'},
          hint: 'The path adds its width on both sides, so the outer rectangle is longer by twice the width. Then subtract the lawn.',
          solution: [`Lawn and path together: $${L} + ${2 * w} = ${L + 2 * w}$ m by $${Wd} + ${2 * w} = ${Wd + 2 * w}$ m.`,
            `Whole: $${L + 2 * w} \\times ${Wd + 2 * w} = ${big}$ m². Lawn: $${L} \\times ${Wd} = ${L * Wd}$ m².`, `Path $= ${big} - ${L * Wd} = ${A}$ m²`]
        };
      }
    },
    {
      // Volumes of prisms with compound cross-sections and of parts of solids
      id: 'g-prism', level: 2,
      make(r) {
        const kind = r.pick(['lprism', 'block', 'halfcyl', 'pipe']);
        if (kind === 'lprism') {
          const W = r.int(6, 12), H = r.int(4, Math.min(W - 1, 9));
          const nw = r.int(Math.ceil(W / 3), Math.floor(W / 2)), nd = r.int(Math.ceil(H / 3), H - 2), len = r.int(5, 25);
          const CS = W * H - nw * nd, V = CS * len;
          return {
            level: 2, calc: false,
            prompt: `A prism is $${len}$ cm long. Its cross-section is the L-shape in the diagram: $${W}$ cm wide and $${H}$ cm tall, with a $${nw}$ cm by $${nd}$ cm corner missing. Find the volume of the prism.`,
            figure: lShape({W, H, nw, nd, mirror: r.chance(0.5), lab: {bottom: `$${W}$ cm`, left: `$${H}$ cm`, across: `$${nw}$ cm`, down: `$${nd}$ cm`}}),
            answer: {type: 'number', value: V, unit: 'cm³'},
            hint: 'Find the area of the L-shaped cross-section first, then multiply by the length.',
            solution: [`Cross-section: $${W} \\times ${H} - ${nw} \\times ${nd} = ${W * H} - ${nw * nd} = ${CS}$ cm²`, `Volume $= ${CS} \\times ${len} = ${num(V)}$ cm³`]
          };
        }
        if (kind === 'block') {
          const a = r.int(8, 15), b = r.int(6, a - 1), c = r.int(4, 12), rr = r.int(1, Math.min(3, Math.floor(b / 2) - 1));
          const hole = Math.PI * rr * rr * c, V = a * b * c - hole;
          return {
            level: 2, calc: true,
            prompt: `A wooden block is a cuboid $${a}$ cm long, $${b}$ cm wide and $${c}$ cm tall. A cylindrical hole of radius $${rr}$ cm is drilled straight down through the block, from the top to the bottom. Find the volume of wood that remains, correct to 3 significant figures.`,
            answer: {type: 'number', value: V, sf: 3, unit: 'cm³'},
            hint: 'The hole is a cylinder as tall as the block. Subtract its volume from the cuboid.',
            solution: [`Cuboid: $${a} \\times ${b} \\times ${c} = ${a * b * c}$ cm³`, `Hole: $\\pi \\times ${rr}^2 \\times ${c} = ${rr * rr * c}\\pi = ${cal(hole)}$ cm³`,
              `Wood $= ${a * b * c} - ${cal(hole)} = ${cal(V)} \\approx ${sf3(V)}$ cm³ (3 s.f.)`]
          };
        }
        if (kind === 'halfcyl') {
          const green = r.chance(0.5), rr = green ? r.int(2, 4) : r.int(2, 5), len = green ? r.int(5, 15) : r.int(10, 30), u = green ? 'm' : 'cm';
          const V = Math.PI * rr * rr * len / 2;
          return {
            level: 2, calc: true,
            prompt: green ? `A greenhouse is shaped like half of a cylinder lying on its side. Its semicircular ends have radius $${rr}$ m, and it is $${len}$ m long. Find the volume of air inside, correct to 3 significant figures.`
              : `A chocolate bar is a prism $${len}$ cm long. Its cross-section is a semicircle of radius $${rr}$ cm. Find the volume of the bar, correct to 3 significant figures.`,
            answer: {type: 'number', value: V, sf: 3, unit: `${u}³`},
            hint: 'This is a prism whose cross-section is half a circle. Find that area, then multiply by the length.',
            solution: [`Cross-section: $\\frac{1}{2}\\pi \\times ${rr}^2 = ${num(rr * rr / 2)}\\pi$ ${u}²`,
              `Volume $= ${num(rr * rr / 2)}\\pi \\times ${len} = ${num(rr * rr * len / 2)}\\pi = ${cal(V)} \\approx ${sf3(V)}$ ${u}³ (3 s.f.)`]
          };
        }
        const R = r.int(3, 8), rr = R - r.int(1, 2), len = r.int(4, 20) * 5, k = R * R - rr * rr, V = Math.PI * k * len;
        return {
          level: 2, calc: true,
          prompt: `A metal pipe is $${len}$ cm long. Its cross-section is a ring with outer radius $${R}$ cm and inner radius $${rr}$ cm. Find the volume of metal in the pipe, correct to 3 significant figures.`,
          answer: {type: 'number', value: V, sf: 3, unit: 'cm³'},
          hint: 'The cross-section is a ring: the outer circle minus the inner circle. Then multiply by the length.',
          solution: [`Cross-section: $\\pi \\times ${R}^2 - \\pi \\times ${rr}^2 = ${R * R}\\pi - ${rr * rr}\\pi = ${k}\\pi$ cm²`,
            `Volume $= ${k}\\pi \\times ${len} = ${num(k * len)}\\pi = ${cal(V)} \\approx ${sf3(V)}$ cm³ (3 s.f.)`]
        };
      }
    },
    {
      // Compound solids: cylinder/cone with a hemisphere, cylinder with a cone; volume or surface area (hidden faces)
      id: 'g-solid', level: 3,
      make(r) {
        const kind = r.pick(['ch-v', 'ch-s', 'kh-v', 'kh-s', 'ck-v']);
        const ctx = r.pick(kind === 'ck-v' ? ['A model rocket', 'A wooden toy', 'A solid metal bolt'] : ['A solid metal ornament', 'A wooden toy', 'A solid paperweight', 'A plastic float']);
        const SPH_V = 'The volume of a sphere is $\\frac{4}{3}\\pi r^3$.', SPH_S = 'The surface area of a sphere is $4\\pi r^2$.';
        const CONE_V = 'The volume of a cone is $\\frac{1}{3}\\pi r^2 h$.', CONE_S = 'The curved surface area of a cone is $\\pi r l$.';
        const hintV = 'Volumes add: work out each part separately, then add.';
        const hintS = 'Count only the surfaces on the outside. Where the two parts are joined, both flat circles are hidden.';
        const hemiV = rr => `Hemisphere: $\\frac{2}{3}\\pi \\times ${rr}^3 = ${fr(2 * rr ** 3, 3)}\\pi$ cm³`;
        if (kind === 'ch-v' || kind === 'ch-s') {
          const rr = r.int(2, 6), L = r.int(5, 14);
          const intro = `${ctx} is made from a cylinder of radius $${rr}$ cm and length $${L}$ cm, with a hemisphere of radius $${rr}$ cm joined to one end.`;
          const figure = solid({r: rr, L, lab: {r: `$${rr}$ cm`, L: `$${L}$ cm`}});
          if (kind === 'ch-v') {
            const V = Math.PI * rr * rr * L + 2 * Math.PI * rr ** 3 / 3;
            return {
              level: 3, calc: true, figure,
              prompt: `${intro} Find the volume of the solid, correct to 3 significant figures. [${SPH_V}]`,
              answer: {type: 'number', value: V, sf: 3, unit: 'cm³'}, hint: hintV,
              solution: [`Cylinder: $\\pi \\times ${rr}^2 \\times ${L} = ${rr * rr * L}\\pi$ cm³`, hemiV(rr),
                `Total $= ${rr * rr * L}\\pi + ${fr(2 * rr ** 3, 3)}\\pi = ${cal(V)} \\approx ${sf3(V)}$ cm³ (3 s.f.)`]
            };
          }
          const k = 2 * rr * L + 3 * rr * rr, S = Math.PI * k;
          return {
            level: 3, calc: true, figure,
            prompt: `${intro} Find the total surface area of the solid, correct to 3 significant figures. [${SPH_S}]`,
            answer: {type: 'number', value: S, sf: 3, unit: 'cm²'}, hint: hintS,
            solution: ['The cylinder’s end and the hemisphere’s flat face are joined, so neither is on the outside.',
              `Curved side of the cylinder: $2\\pi \\times ${rr} \\times ${L} = ${2 * rr * L}\\pi$. Its other end: $\\pi \\times ${rr}^2 = ${rr * rr}\\pi$.`,
              `Curved surface of the hemisphere: $2\\pi \\times ${rr}^2 = ${2 * rr * rr}\\pi$.`,
              `Total $= ${k}\\pi = ${cal(S)} \\approx ${sf3(S)}$ cm² (3 s.f.)`]
          };
        }
        if (kind === 'kh-v') {
          const rr = r.int(2, 6), hc = r.int(rr + 2, 15), V = Math.PI * rr * rr * hc / 3 + 2 * Math.PI * rr ** 3 / 3;
          return {
            level: 3, calc: true,
            prompt: `${ctx} is made from a cone and a hemisphere joined at their circular faces. Both have radius $${rr}$ cm, and the cone is $${hc}$ cm high. Find the volume of the solid, correct to 3 significant figures. [${CONE_V} ${SPH_V}]`,
            figure: solid({r: rr, L: 0, left: 'cone', hc, lab: {r: `$${rr}$ cm`, h: `$${hc}$ cm`}}),
            answer: {type: 'number', value: V, sf: 3, unit: 'cm³'}, hint: hintV,
            solution: [`Cone: $\\frac{1}{3}\\pi \\times ${rr}^2 \\times ${hc} = ${fr(rr * rr * hc, 3)}\\pi$ cm³`, hemiV(rr),
              `Total $= ${fr(rr * rr * (hc + 2 * rr), 3)}\\pi = ${cal(V)} \\approx ${sf3(V)}$ cm³ (3 s.f.)`]
          };
        }
        if (kind === 'kh-s') {
          const rr = r.int(3, 8), l = rr + r.int(3, 9), k = rr * l + 2 * rr * rr, S = Math.PI * k;
          return {
            level: 3, calc: true,
            prompt: `${ctx} is made from a cone and a hemisphere joined at their circular faces. Both have radius $${rr}$ cm, and the slant height of the cone is $${l}$ cm. Find the total surface area of the solid, correct to 3 significant figures. [${CONE_S} ${SPH_S}]`,
            figure: solid({r: rr, L: 0, left: 'cone', hc: Math.sqrt(l * l - rr * rr), lab: {r: `$${rr}$ cm`, l: `$${l}$ cm`}}),
            answer: {type: 'number', value: S, sf: 3, unit: 'cm²'}, hint: hintS,
            solution: ['The two circular faces are joined inside the solid, so they do not count.', `Cone: $\\pi \\times ${rr} \\times ${l} = ${rr * l}\\pi$ cm²`,
              `Hemisphere: $2\\pi \\times ${rr}^2 = ${2 * rr * rr}\\pi$ cm²`, `Total $= ${k}\\pi = ${cal(S)} \\approx ${sf3(S)}$ cm² (3 s.f.)`]
          };
        }
        const rr = r.int(2, 5), L = r.int(6, 15), hc = r.int(3, 9), V = Math.PI * rr * rr * L + Math.PI * rr * rr * hc / 3;
        return {
          level: 3, calc: true,
          prompt: `${ctx} is made from a cylinder and a cone. The cylinder has radius $${rr}$ cm and length $${L}$ cm. The cone has the same radius and a height of $${hc}$ cm. Find the volume of the solid, correct to 3 significant figures. [${CONE_V}]`,
          figure: solid({r: rr, L, left: 'cone', right: 'flat', hc, lab: {r: `$${rr}$ cm`, L: `$${L}$ cm`, h: `$${hc}$ cm`}}),
          answer: {type: 'number', value: V, sf: 3, unit: 'cm³'}, hint: hintV,
          solution: [`Cylinder: $\\pi \\times ${rr}^2 \\times ${L} = ${rr * rr * L}\\pi$ cm³`, `Cone: $\\frac{1}{3}\\pi \\times ${rr}^2 \\times ${hc} = ${fr(rr * rr * hc, 3)}\\pi$ cm³`,
            `Total $= ${cal(V)} \\approx ${sf3(V)}$ cm³ (3 s.f.)`]
        };
      }
    },
    {
      // Capacity in litres: a trough with a compound cross-section, a tank with a block in it, a tank with a hemispherical base
      id: 'g-tank', level: 3,
      make(r) {
        const kind = r.pick(['trough', 'block', 'silo']);
        const LITRE = '[$1$ litre $= 1000$ cm³]';
        if (kind === 'trough') {
          const w = r.pick([30, 40, 50, 60]), d = r.int(2, 6) * 5, len = r.int(4, 10) * 25;
          const CS = w * d + Math.PI * w * w / 8, V = CS * len;
          return {
            level: 3, calc: true,
            prompt: `A water trough is a prism $${len}$ cm long. Its cross-section is a rectangle $${w}$ cm wide and $${d}$ cm deep, with a semicircle of diameter $${w}$ cm underneath. How many litres of water does the trough hold when it is full? Give your answer correct to 3 significant figures. ${LITRE}`,
            figure: arch({w, h: d, down: true, lab: {w: `$${w}$ cm`, h: `$${d}$ cm`}}),
            answer: {type: 'number', value: V / 1000, sf: 3, unit: 'litres'},
            hint: 'Find the area of the cross-section, multiply by the length, then divide by $1000$ to change cm³ into litres.',
            solution: [`Cross-section: $${w} \\times ${d} + \\frac{1}{2}\\pi \\times ${w / 2}^2 = ${w * d} + ${num(w * w / 8)}\\pi = ${cal(CS)}$ cm²`,
              `Volume: $${cal(CS)} \\times ${len} = ${cal(V)}$ cm³`, `Capacity: $${cal(V)} \\div 1000 = ${cal(V / 1000)} \\approx ${sf3(V / 1000)}$ litres (3 s.f.)`]
          };
        }
        if (kind === 'block') {
          const a = r.int(4, 8) * 10, b = r.int(3, 6) * 10, c = r.int(3, 6) * 10, s = r.pick([10, 20]), water = a * b * c - s ** 3;
          return {
            level: 3, calc: true,
            prompt: `An empty fish tank is a cuboid $${a}$ cm long, $${b}$ cm wide and $${c}$ cm tall. A solid cube of side $${s}$ cm is placed on the bottom of the tank. How many litres of water are needed to fill the tank to the top? ${LITRE}`,
            answer: {type: 'number', value: water / 1000, unit: 'litres'},
            hint: 'The cube takes up space that the water cannot fill. Subtract its volume, then change cm³ into litres.',
            solution: [`Tank: $${a} \\times ${b} \\times ${c} = ${num(a * b * c)}$ cm³`, `Cube: $${s}^3 = ${num(s ** 3)}$ cm³`,
              `Water: $${num(a * b * c)} - ${num(s ** 3)} = ${num(water)}$ cm³ $= ${num(water / 1000)}$ litres`]
          };
        }
        const rr = r.int(2, 6) * 10, h = r.int(5, 15) * 10, V = Math.PI * rr * rr * h + 2 * Math.PI * rr ** 3 / 3;
        return {
          level: 3, calc: true,
          prompt: `A water tank is a cylinder of radius $${rr}$ cm and height $${h}$ cm, with a hemisphere of radius $${rr}$ cm underneath it. Find the capacity of the tank in litres, correct to 3 significant figures. [The volume of a sphere is $\\frac{4}{3}\\pi r^3$. $1$ litre $= 1000$ cm³]`,
          answer: {type: 'number', value: V / 1000, sf: 3, unit: 'litres'},
          hint: 'Add the volumes of the cylinder and the hemisphere in cm³, then divide by $1000$.',
          solution: [`Cylinder: $\\pi \\times ${rr}^2 \\times ${h} = ${num(rr * rr * h)}\\pi$ cm³`, `Hemisphere: $\\frac{2}{3}\\pi \\times ${rr}^3 = ${fr(2 * rr ** 3, 3)}\\pi$ cm³`,
            `Total: $${cal(V)}$ cm³ $= ${cal(V / 1000)} \\approx ${sf3(V / 1000)}$ litres (3 s.f.)`]
        };
      }
    },
    {
      // Problems: boxes of seed for a lawn round a pond, carpet for an L-shaped room, fence panels round a D-shaped garden
      id: 'g-problem', level: 3,
      make(r) {
        const kind = r.pick(['seed', 'carpet', 'fence']);
        const frac = q => q - Math.floor(q);
        if (kind === 'seed') {
          let L = r.int(12, 30);
          const Wd = r.int(8, L - 2), p = r.int(2, Math.min(4, Math.floor(Wd / 2) - 1));
          const covers = r.shuffle([10, 15, 20, 25, 30]);
          let cover = covers[0], lawn = L * Wd - Math.PI * p * p;
          for (let i = 0; i < 12 && (frac(lawn / cover) < 0.08 || frac(lawn / cover) > 0.92); i++) {
            if (i < covers.length) cover = covers[i]; else { L++; lawn = L * Wd - Math.PI * p * p; }
          }
          const q = lawn / cover, n = Math.ceil(q), lo = Math.floor(q);
          return {
            level: 3, calc: true,
            prompt: `A rectangular garden is $${L}$ m long and $${Wd}$ m wide. It contains a circular pond of radius $${p}$ m, and the rest of the garden is lawn. One box of grass seed covers $${cover}$ m². How many boxes are needed to seed the whole lawn?`,
            figure: plate({W: L, H: Wd, r: p, cx: L * 0.62, cy: Wd / 2, color: 'green', lab: {w: `$${L}$ m`, h: `$${Wd}$ m`, r: `$${p}$ m`}}),
            answer: {type: 'number', value: n},
            hint: 'Find the lawn area first: the garden minus the pond. You cannot buy part of a box.',
            solution: [`Lawn $= ${L} \\times ${Wd} - \\pi \\times ${p}^2 = ${L * Wd} - ${p * p}\\pi = ${cal(lawn)}$ m²`, `Boxes: $${cal(lawn)} \\div ${cover} = ${cal(q)}$`,
              `$${lo}$ ${lo === 1 ? 'box is' : 'boxes are'} not quite enough, so $${n}$ boxes are needed.`]
          };
        }
        if (kind === 'carpet') {
          const W = r.int(6, 12), H = r.int(5, Math.min(W, 9));
          const nw = r.int(Math.ceil(W / 3), Math.floor(W / 2)), nd = r.int(Math.ceil(H / 3), H - 2), price = r.pick([12, 15, 18, 20, 24, 25, 30]);
          const A = W * H - nw * nd, cost = A * price;
          return {
            level: 3, calc: true,
            prompt: `An L-shaped room is $${W}$ m long and $${H}$ m wide overall, with a $${nw}$ m by $${nd}$ m rectangle missing from one corner. All the corners are right angles. Carpet costs \\$${price} per square metre. Find the cost of carpeting the whole floor.`,
            figure: lShape({W, H, nw, nd, mirror: r.chance(0.5), lab: {bottom: `$${W}$ m`, left: `$${H}$ m`, across: `$${nw}$ m`, down: `$${nd}$ m`}}),
            answer: {type: 'number', value: cost, unit: '$'},
            hint: 'Find the floor area first, then multiply by the price of one square metre.',
            solution: [`Floor area $= ${W} \\times ${H} - ${nw} \\times ${nd} = ${W * H} - ${nw * nd} = ${A}$ m²`, `Cost $= ${A} \\times ${price} = ${num(cost)}$, so \\$${num(cost)}`]
          };
        }
        const w = r.int(3, 8) * 2;
        let a = r.int(w + 2, 22);
        const panel = r.pick([2, 2.5, 3]), arc = Math.PI * w / 2;
        let P = 2 * a + w + arc;
        for (let i = 0; i < 10 && (frac(P / panel) < 0.08 || frac(P / panel) > 0.92); i++) { a++; P = 2 * a + w + arc; }
        const q = P / panel, n = Math.ceil(q);
        return {
          level: 3, calc: true,
          prompt: `A garden is a rectangle $${a}$ m long and $${w}$ m wide, with a semicircle on one of its short ends. A fence is built all the way round the outside of the garden. Fencing is sold in panels $${num(panel)}$ m long. How many panels are needed?`,
          figure: arch({w, h: a, lab: {w: `$${w}$ m`, h: `$${a}$ m`}}),
          answer: {type: 'number', value: n},
          hint: 'Walk round the outside of the garden: the dashed line is not fenced. Then think: can you buy part of a panel?',
          solution: [`Curved edge: $\\frac{1}{2} \\times \\pi \\times ${w} = ${cal(arc)}$ m`, `Perimeter $= ${a} + ${w} + ${a} + ${cal(arc)} = ${cal(P)}$ m`,
            `Panels: $${cal(P)} \\div ${num(panel)} = ${cal(q)}$, so $${n}$ panels.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: first part blue, second part green, missing pieces and hidden faces pink, perimeters orange.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1.9, 11.9, -1.4, 9.3], equal: true},
        beats: [
          {say: 'A carpet fitter needs the floor area of this L-shaped room. There is no formula for an L.',
            do: [{title: 'Compound shapes'}, {text: 'How much carpet covers this L-shaped floor?'},
              {draw: [{poly: LROOM, id: 'room', color: 'white'}, ...LLABELS]}]},
          {say: 'But it is made of rectangles, and you already know those.',
            do: [{draw: {seg: [[6, 0], [6, 5]], id: 'cut', color: 'muted', dashed: true}}, {text: 'A **compound shape** is built from simple shapes.', tone: 'accent'}]},
          {say: 'Two ways in: split it into simple shapes and add, or subtract the missing part from a bigger shape.',
            do: [{list: ['**Split** into simple shapes, then add', '**Subtract** the missing part from a bigger shape']}]}
        ]
      },
      {
        chapter: 'Split or subtract',
        layout: 'split',
        figure: {view: [-1.9, 11.9, -1.4, 9.3], equal: true},
        beats: [
          {say: 'First, the missing lengths. Opposite sides balance: the gap is ten minus six, four across, and eight minus five, three down.',
            do: [{title: 'Split or subtract'},
              {draw: [{poly: LROOM, color: 'white'}, ...LLABELS, {label: [8, 8.3], text: '$4$ m', anchor: 'n', color: 'pink'}, {label: [10.3, 6.5], text: '$3$ m', anchor: 'e', color: 'pink'}]},
              {math: '10 - 6 = 4, \\quad 8 - 5 = 3', id: 'miss'}]},
          {say: 'Split along the dashed line: six by eight is forty eight, and four by five is twenty.',
            do: [{draw: [{seg: [[6, 0], [6, 5]], id: 'cut', color: 'muted', dashed: true},
              {rect: [[0, 0], 6, 8], color: 'blue', fill: true, label: '$48$'}, {rect: [[6, 0], 4, 5], color: 'green', fill: true, label: '$20$'}]},
              {math: '6 \\times 8 + 4 \\times 5', id: 's1'}]},
          {say: 'Add the parts: forty eight plus twenty is sixty eight square metres of carpet.',
            do: [{math: '= 48 + 20 = 68 \\text{ m}^2', id: 'a1'}, {box: 'a1'}]},
          {say: 'Or subtract: the whole ten by eight rectangle is eighty, minus the missing four by three corner, twelve. Sixty eight again.',
            do: [{draw: {rect: [[6, 5], 4, 3], color: 'pink', dashed: true, label: '$12$'}},
              {math: '10 \\times 8 - 4 \\times 3 = 80 - 12 = 68', id: 's2', note: 'same answer'}]},
          {say: 'Now the perimeter: walk round the outside edge.',
            do: [{clear: 'board'}, {draw: {poly: LROOM, id: 'per', color: 'orange'}}, {text: 'Perimeter: the **outside** edge only.'}]},
          {say: 'Ten, five, four, three, six and eight. That makes thirty six metres.',
            do: [{math: 'P = 10 + 5 + 4 + 3 + 6 + 8 = 36 \\text{ m}', id: 'p'}, {box: 'p'}]},
          {say: 'Inside lines, like the dashed one, are never part of the perimeter.',
            do: [{highlight: 'cut'}, {text: 'Inside lines are **not** part of the perimeter.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Parts of circles',
        layout: 'split',
        figure: {view: [-6.6, 6.6, -6.4, 6.4], equal: true},
        beats: [
          {say: 'Circles come in parts too. A semicircle is half a circle, so its area is half of pi r squared.',
            do: [{title: 'Parts of circles'},
              {draw: [{poly: arcPts(0, -2, 5, 5, 0, 180, 36), color: 'blue', fill: true}, {seg: [[0, -2], [2.5, 2.33]], color: 'pink'},
                {label: [1.25, 0.17], text: '$r$', anchor: 'nw', color: 'pink'}]},
              {math: 'A = \\tfrac{1}{2}\\pi r^2', id: 'f1'}]},
          {say: 'Use the radius, not the diameter. The diameter here is ten, so the radius is five, and the area is twelve point five pi.',
            do: [{draw: {label: [0, -2], text: '$10$ cm', anchor: 's'}}, {math: '\\tfrac{1}{2}\\pi \\times 5^2 = 12.5\\pi \\text{ cm}^2', id: 'a1'}, {box: 'a1'}]},
          {say: 'Its perimeter is half the circumference, pi r, plus the straight edge: five pi plus ten, about twenty five point seven.',
            do: [{draw: [{arc: [[0, -2], 5, 0, 180], color: 'orange'}, {seg: [[-5, -2], [5, -2]], color: 'orange'}]},
              {math: 'P = 5\\pi + 10 \\approx 25.7 \\text{ cm}', id: 'p1'}]},
          {say: 'A ring is a big circle with a small one cut out: outer radius five, inner radius three.',
            do: [{clear: 'all'},
              {draw: [...ringShade(5, 3), {circle: [[0, 0], 5], color: 'green'}, {circle: [[0, 0], 3], color: 'green'},
                {seg: [[0, 0], [3, 0]], color: 'white'}, {label: [1.5, 0.25], text: '$3$', anchor: 's'},
                {seg: [[0, 0], [-3.536, -3.536]], color: 'white'}, {label: [-2.9, -2.6], text: '$5$', anchor: 'nw'}]},
              {math: 'A = \\pi \\times 5^2 - \\pi \\times 3^2', id: 'r1'}]},
          {say: 'Subtract the areas: twenty five pi minus nine pi is sixteen pi square centimetres.',
            do: [{math: '= 25\\pi - 9\\pi = 16\\pi \\text{ cm}^2', id: 'r2'}, {box: 'r2'}]},
          {say: 'Do not subtract the radii first: pi times two squared is only four pi, the area of this tiny circle.',
            do: [{draw: {circle: [[0, 0], 2], color: 'pink', dashed: true}}, {math: '\\pi(5 - 3)^2 = 4\\pi', id: 'w', note: 'far too small'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-1.7, 6.7, -1.1, 7.7], equal: true},
        beats: [
          {say: 'Exam style. A window is a rectangle forty centimetres wide and fifty tall, with a semicircle on top. Find its area and perimeter.',
            do: [{title: 'Worked example: a window'}, {text: 'Find the area and perimeter, to 3 s.f.'},
              {draw: [{poly: WIN, color: 'white'}, {seg: [[0, 5], [4, 5]], id: 'join', color: 'muted', dashed: true},
                {label: [2, 0], text: '$40$ cm', anchor: 's'}, {label: [4, 2.5], text: '$50$ cm', anchor: 'e'}]}]},
          {say: 'Split along the dashed line. The rectangle is forty times fifty: two thousand square centimetres.',
            do: [{draw: {rect: [[0, 0], 4, 5], color: 'blue', fill: true, label: '$2000$'}}, {math: 'A_1 = 40 \\times 50 = 2000', id: 'a1'}]},
          {say: 'The semicircle’s radius is twenty, half of forty. Half of pi times twenty squared is two hundred pi.',
            do: [{draw: [{poly: WSEMI, color: 'green', fill: true}, {seg: [[2, 5], [2, 7]], color: 'pink'}, {label: [2.15, 6], text: '$20$', anchor: 'w', color: 'pink'}]},
              {math: 'A_2 = \\tfrac{1}{2}\\pi \\times 20^2 = 200\\pi', id: 'a2'}]},
          {say: 'On a calculator, that is two thousand six hundred and twenty eight point three: two thousand six hundred and thirty, to three significant figures.',
            do: [{math: 'A = 2000 + 200\\pi = 2628.3\\ldots', id: 'a3'}, {math: 'A \\approx 2630 \\text{ cm}^2', id: 'a4', note: '3 s.f.'}, {box: 'a4'}]},
          {say: 'Now the perimeter: fifty, forty, fifty, and the curved edge, half of pi times forty, which is twenty pi.',
            do: [{clear: 'board'}, {draw: {poly: WIN, id: 'per', color: 'orange'}}, {math: 'P = 50 + 40 + 50 + 20\\pi', id: 'p1'}]},
          {say: 'That is one hundred and forty plus twenty pi: about two hundred and three centimetres.',
            do: [{math: '= 140 + 20\\pi \\approx 203 \\text{ cm}', id: 'p2'}, {box: 'p2'}]},
          {say: 'Do not add the dashed line: it is inside the window. Adding it gives about two hundred and forty three, which is wrong.',
            do: [{highlight: 'join'}, {math: '50 + 40 + 50 + 40 + 20\\pi \\approx 243', id: 'w', note: 'inside line'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.5, 14.1, -1.5, 9.3], equal: true},
        beats: [
          {say: 'Your turn. A twelve by eight centimetre metal plate has a circular hole of radius three centimetres.',
            do: [{title: 'Your turn'}, {text: 'A $12$ cm by $8$ cm plate has a hole of radius $3$ cm.'},
              {draw: plate({W: 12, H: 8, r: 3, k: 1, lab: {w: '$12$ cm', h: '$8$ cm', r: '$3$ cm'}}).items}]},
          {say: 'Find the area of metal that is left, correct to three significant figures.',
            do: [{try: 'Find the area of metal, to 3 s.f.', seconds: 8}]},
          {say: 'Rectangle minus circle: ninety six minus nine pi. That is sixty seven point seven square centimetres.',
            do: [{answer: '$12 \\times 8 - \\pi \\times 3^2 = 96 - 9\\pi \\approx 67.7$ cm²'}]}
        ]
      },
      {
        chapter: 'Compound solids',
        layout: 'split',
        figure: {view: [-4.6, 5.8, -1.7, 11.7], equal: true},
        beats: [
          {say: 'Solids work the same way. This wooden toy is a cylinder with a hemisphere, half a sphere, on top.',
            do: [{title: 'Compound solids'},
              {draw: [{poly: TOYCYL, id: 'cyl', color: 'blue', fill: true}, {poly: arcPts(0, 0, 3, EH, 0, 180), open: true, dashed: true, color: 'muted'},
                {poly: toyDome(0), id: 'dome', color: 'green', fill: true}, {poly: arcPts(0, 8, 3, EH, 0, 180), open: true, dashed: true, color: 'muted'}]},
              {text: 'A **hemisphere** is half a sphere.'}]},
          {say: 'Radius three centimetres, cylinder eight centimetres tall. For the volume, add the two parts.',
            do: [{draw: [{seg: [[0, 0], [3, 0]], color: 'pink'}, {label: [1.5, 0.35], text: '$3$ cm', anchor: 's', color: 'pink'}, {label: [3, 4], text: '$8$ cm', anchor: 'e'}]},
              {text: 'Volume: **add** the parts.', tone: 'accent'}]},
          {say: 'The cylinder is pi r squared h: pi times nine times eight, which is seventy two pi.',
            do: [{highlight: 'cyl'}, {math: 'V_1 = \\pi \\times 3^2 \\times 8 = 72\\pi', id: 'v1'}]},
          {say: 'The hemisphere is half of four thirds pi r cubed: with r equal to three, eighteen pi.',
            do: [{highlight: 'dome'}, {math: 'V_2 = \\tfrac{1}{2} \\times \\tfrac{4}{3}\\pi \\times 3^3 = 18\\pi', id: 'v2'}]},
          {say: 'The total is ninety pi, about two hundred and eighty three cubic centimetres.',
            do: [{math: 'V = 72\\pi + 18\\pi = 90\\pi \\approx 283 \\text{ cm}^3', id: 'v'}, {box: 'v'}]}
        ]
      },
      {
        chapter: 'Hidden faces',
        layout: 'split',
        figure: {view: [-4.6, 5.8, -1.7, 14.1], equal: true},
        beats: [
          {say: 'Now the total surface area: every face on the outside. Pull the two parts apart.',
            do: [{title: 'Surface area: hidden faces'},
              {draw: [{poly: TOYCYL, color: 'blue', fill: true}, {poly: arcPts(0, 0, 3, EH, 0, 180), open: true, dashed: true, color: 'muted'},
                {poly: toyDome(0), id: 'dome', color: 'green', fill: true},
                {seg: [[0, 0], [3, 0]], color: 'pink'}, {label: [1.5, 0.35], text: '$3$ cm', anchor: 's', color: 'pink'}, {label: [3, 4], text: '$8$ cm', anchor: 'e'}]},
              {animate: {id: 'dome', to: {poly: toyDome(2.4)}, dur: 1.4}, at: 2.6}]},
          {say: 'Apart, each part has a flat circle: the cylinder’s top and the hemisphere’s base.',
            do: [{draw: [{poly: toyDisc(0), id: 'ft', color: 'pink', fill: true}, {poly: toyDisc(2.4), id: 'fd', color: 'pink', fill: true}]},
              {text: 'Two flat circles, each $\\pi r^2$.'}]},
          {say: 'Push them back together. The circles are glued face to face inside the toy. Nobody can paint them, so they do not count.',
            do: [{animate: {id: 'dome', to: {poly: toyDome(0)}, dur: 1.2}}, {animate: {id: 'fd', to: {poly: toyDisc(0)}, dur: 1.2}, at: 0},
              {fade: 'ft', at: 1.9}, {fade: 'fd', at: 1.9}]},
          {say: 'What is left: the cylinder’s curved side, forty eight pi; the base, nine pi; and the curved dome, eighteen pi.',
            do: [{math: 'S = 2\\pi(3)(8) + \\pi(3)^2 + 2\\pi(3)^2', id: 's1'}, {math: '= 48\\pi + 9\\pi + 18\\pi', id: 's2'}]},
          {say: 'That is seventy five pi, about two hundred and thirty six square centimetres.',
            do: [{math: '= 75\\pi \\approx 236 \\text{ cm}^2', id: 's3'}, {box: 's3'}]},
          {say: 'A common mistake: adding the full surface of each part. That counts both hidden circles, giving ninety three pi: too big.',
            do: [{math: '66\\pi + 27\\pi = 93\\pi', id: 'w', note: 'counts the hidden circles'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1.7, 6.7, -1.1, 7.7], equal: true},
        beats: [
          {say: 'To recap: split a compound shape into simple shapes and add, or subtract the missing part.',
            do: [{title: 'Recap'},
              {draw: [{rect: [[0, 0], 4, 5], color: 'blue', fill: true}, {poly: WSEMI, color: 'green', fill: true}, {seg: [[0, 5], [4, 5]], color: 'muted', dashed: true}]},
              {text: 'Area: **split** and add, or **subtract** the missing part.'}]},
          {say: 'The perimeter is only the outside edge. Never count an inside line, and a curved edge is a fraction of the circumference.',
            do: [{draw: {poly: WIN, color: 'orange'}}, {text: 'Perimeter: the outside edge only. A curved edge is part of $\\pi d$.'}]},
          {say: 'For solids, volumes add, but hidden faces where parts join are not surface. Now try the practice questions.',
            do: [{text: 'Solids: volumes add; hidden faces do **not** count.'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
