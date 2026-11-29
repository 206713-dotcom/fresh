// Volume and surface area (0580 C5.4/E5.4 with C5.1 capacity; 0607 C6.4/E6.4 with C6.1): volume and surface area
// of cuboids, prisms, cylinders, pyramids, cones and spheres, answers in terms of π, and cm³ ↔ ml ↔ litres.
// Compound solids and parts of solids (hemispheres, frustums) are left to compound-measures (C5.5). A cone's slant
// height found with Pythagoras (Core C6.1) appears at level 3 only.
import {tex, roundTo} from '../../js/gen.js';

// ---
// Helpers
// ---
const UNITS = ['cm', 'cm', 'm', 'mm'];
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;   // calculator display 8.062…
// x rounded as `spec` asks, trailing zeros kept; big 3 s.f. values as whole numbers (7070, not 7.07e+3)
function shown(x, spec) {
  if (spec.sf) {
    const d = spec.sf - 1 - Math.floor(Math.log10(Math.abs(x)));
    return d >= 0 ? roundTo(x, d).toFixed(d) : tex.num(Math.round(x / 10 ** -d) * 10 ** -d);
  }
  return roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0));
}
const piT = k => `${k === 1 ? '' : tex.num(k)}\\pi`;   // k·π in TeX
const howPi = exact => (exact ? 'in terms of $\\pi$' : 'correct to 3 significant figures');
// k·π as an answer (exact, in terms of π, or 3 s.f. with a unit) and as the last solution line
const piAnswer = (k, exact, unit) => (exact ? {type: 'expr', value: `${k}pi`, vars: []} : {type: 'number', value: k * Math.PI, sf: 3, unit});
const piLast = (k, exact, unit) => (exact ? `Answer: $${piT(k)}$ ${unit}` : `$${piT(k)} = ${calc(k * Math.PI)} \\approx ${shown(k * Math.PI, {sf: 3})}$ ${unit} (3 s.f.)`);

// ---
// Drawing solids (oblique projection: 1 unit of depth is drawn 0.42 across and 0.3 up; hidden edges dashed)
// ---
const OX = 0.42, OY = 0.3;
const r3 = x => Math.round(x * 1000) / 1000;
const P = (x, y) => [r3(x), r3(y)];
const plus = (p, [dx, dy]) => P(p[0] + dx, p[1] + dy);
const mid = (p, q) => P((p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
// Ellipse arc: centre c, half-widths a (across) and b (up), t0° to t1° in n steps
function arc([cx, cy], a, b, t0, t1, n = 20) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = (t0 + (t1 - t0) * i / n) * Math.PI / 180;
    out.push(P(cx + a * Math.cos(t), cy + b * Math.sin(t)));
  }
  return out;
}
const lab = (at, text, anchor, unknown = '', extra = {}) => ({label: at, text, anchor, color: text === unknown ? 'pink' : 'white', ...extra});
const dash = (p, q) => ({seg: [p, q], color: 'muted', dashed: true});

// Solids at [x, y] (front-bottom-left corner or base centre); labels in pink when equal to `unknown`.
function cuboidItems([x, y], L, H, D, {across = '', up = '', deep = '', unknown = '', color = 'blue', front = color, id = ''} = {}) {
  const o = [D * OX, D * OY];
  const A = P(x, y), B = P(x + L, y), C = P(x + L, y + H), E = P(x, y + H);
  const Ao = plus(A, o), Bo = plus(B, o), Co = plus(C, o), Eo = plus(E, o);
  const items = [
    {poly: [A, B, C, E], color: front, fill: true, ...(id ? {id: `${id}f`} : {})},
    {poly: [E, C, Co, Eo], color, fill: true}, {poly: [B, Bo, Co, C], color, fill: true},
    dash(A, Ao), dash(Ao, Bo), dash(Ao, Eo)
  ];
  if (across) items.push(lab(mid(A, B), across, 's', unknown));
  if (up) items.push(lab(mid(A, E), up, 'w', unknown));
  if (deep) items.push(lab(mid(B, Bo), deep, 'se', unknown));
  return items;
}

function triPrismItems([x, y], B, H, D, {apex = 0, base = '', height = '', deep = '', unknown = '', color = 'blue', front = color} = {}) {
  const o = [D * OX, D * OY];
  const P1 = P(x, y), P2 = P(x + B, y), P3 = P(x + apex * B, y + H), foot = P(x + apex * B, y);
  const items = [
    {poly: [P1, P2, P3], color: front, fill: true}, {poly: [P2, plus(P2, o), plus(P3, o), P3], color, fill: true},
    dash(P1, plus(P1, o)), dash(plus(P1, o), plus(P2, o)), dash(plus(P1, o), plus(P3, o))
  ];
  if (apex > 0) items.push(dash(P3, foot), {angle: [P2, foot, P3], right: true, color: 'muted'});
  else items.push({angle: [P2, P1, P3], right: true, color: 'muted'});
  if (base) items.push(lab(mid(P1, P2), base, 's', unknown));
  if (height) items.push(apex > 0 ? lab(P(foot[0], y + H * 0.45), height, 'e', unknown) : lab(mid(P1, P3), height, 'w', unknown));
  if (deep) items.push(lab(mid(P2, plus(P2, o)), deep, 'se', unknown));
  return items;
}

// Ids: `${id}b` body, `${id}t` top face, `${id}k` hidden back edge.
function cylItems([cx, cy], R, H, {id = 'cy', color = 'blue', top = color, fill = true, r = '', h = '', d = '', unknown = ''} = {}) {
  const b = 0.32 * R, T = P(cx, cy + H);
  const items = [
    {poly: [...arc([cx, cy], R, b, 180, 360), ...arc([cx, cy + H], R, b, 360, 180)], id: `${id}b`, color, fill},
    {poly: arc([cx, cy + H], R, b, 0, 360, 40), id: `${id}t`, color: top, fill},
    {poly: arc([cx, cy], R, b, 0, 180), open: true, id: `${id}k`, color: 'muted', dashed: true}
  ];
  if (d) items.push({seg: [P(cx - R, cy + H), P(cx + R, cy + H)], color: 'white'}, lab(T, d, 's', unknown));
  if (r) items.push({seg: [T, P(cx + R, cy + H)], color: 'white'}, {point: T, color: 'white'}, lab(P(cx + R / 2, cy + H + 0.3 * R), r, 'n', unknown));
  if (h) items.push(lab(P(cx + R, cy + H / 2), h, 'e', unknown));
  return items;
}

function coneItems([cx, cy], R, H, {id = 'co', color = 'blue', r = '', h = '', l = '', unknown = '', showH = true} = {}) {
  const b = 0.32 * R, A = P(cx, cy + H), O = P(cx, cy), E = P(cx + R, cy);
  const items = [
    {poly: [A, ...arc(O, R, b, 180, 360)], id: `${id}b`, color, fill: true},
    {poly: arc(O, R, b, 0, 180), open: true, id: `${id}k`, color: 'muted', dashed: true}
  ];
  if (showH) items.push(dash(O, A), {angle: [E, O, A], right: true, color: 'muted'});
  if (r) items.push({seg: [O, E], color: 'white'}, lab(P(cx + R / 2, cy - b), r, 's', unknown));
  if (h) items.push(lab(P(cx - 0.12, cy + 0.3 * H), h, 'w', unknown));
  if (l) items.push(lab(mid(A, E), l, 'ne', unknown));
  return items;
}

function sphereItems([cx, cy], R, {id = 'sp', color = 'blue', r = '', unknown = ''} = {}) {
  const b = 0.3 * R, C = P(cx, cy), E = P(cx + R * Math.cos(0.7), cy + R * Math.sin(0.7));
  const items = [
    {circle: [C, R], id, color, fill: true},
    {poly: arc(C, R, b, 180, 360), open: true, color: 'muted'}, {poly: arc(C, R, b, 0, 180), open: true, color: 'muted', dashed: true}
  ];
  if (r) items.push({seg: [C, E], color: 'white'}, {point: C, color: 'white'}, lab(mid(C, E), r, 'nw', unknown));
  return items;
}

function pyramidItems([x, y], S, D, H, {base = '', deep = '', h = '', unknown = '', color = 'blue'} = {}) {
  const o = [D * OX, D * OY];
  const A = P(x, y), B = P(x + S, y), C = plus(B, o), Dp = plus(A, o);
  const M = P(x + S / 2 + o[0] / 2, y + o[1] / 2), T = P(M[0], M[1] + H);
  const items = [
    {poly: [A, B, T], color, fill: true}, {poly: [B, C, T], color, fill: true},
    dash(A, Dp), dash(Dp, C), dash(Dp, T), dash(M, T)
  ];
  if (base) items.push(lab(mid(A, B), base, 's', unknown));
  if (deep) items.push(lab(mid(B, C), deep, 'se', unknown));
  if (h) items.push(lab(P(M[0], M[1] + H * 0.4), h, 'e', unknown));
  return items;
}

// Practice cards, roughly to scale: a view around [x0, x1] × [y0, y1] plus room for labels
const card = (items, [x0, x1, y0, y1], [pl, pr, pb, pt]) => ({view: [r3(x0 - pl), r3(x1 + pr), r3(y0 - pb), r3(y1 + pt)], equal: true, items});
function cuboid({l, w, h, across = '', up = '', deep = '', unknown = ''}) {
  const k = Math.min(4.6 / (l + OX * w), 3.2 / (h + OY * w));
  const L = Math.max(1.5, l * k), H = Math.max(1.1, h * k), D = Math.max(1.3, w * k);
  return card(cuboidItems([0, 0], L, H, D, {across, up, deep, unknown}), [0, L + OX * D, 0, H + OY * D], [1.6, 1.4, 0.9, 0.4]);
}
function triPrism({b, h, l, base = '', height = '', deep = '', unknown = ''}) {
  const k = Math.min(4.4 / (b + OX * l), 3.2 / (h + OY * l));
  const B = Math.max(1.6, b * k), H = Math.max(1.2, h * k), D = Math.max(1.4, l * k);
  return card(triPrismItems([0, 0], B, H, D, {base, height, deep, unknown}), [0, B + OX * D, 0, H + OY * D], [1.6, 1.4, 0.9, 0.4]);
}
function cylinder({r, h, rLab = '', hLab = '', dLab = '', unknown = ''}) {
  const k = Math.min(1.7 / r, 3.3 / h);
  const R = Math.max(1, r * k), H = Math.max(1.1, h * k);
  return card(cylItems([0, 0], R, H, {r: rLab, h: hLab, d: dLab, unknown}), [-R, R, -0.32 * R, H + 0.32 * R], [1, 1.7, 0.4, 0.8]);
}
function cone({r, h, rLab = '', hLab = '', lLab = '', unknown = '', showH = true}) {
  const k = Math.min(1.8 / r, 3.4 / h);
  const R = Math.max(1.1, r * k), H = Math.max(1.8, h * k);
  return card(coneItems([0, 0], R, H, {r: rLab, h: hLab, l: lLab, unknown, showH}), [-R, R, -0.32 * R, H], [0.9, 1.8, 0.9, 0.4]);
}
function sphere({rLab = '', unknown = ''}) {
  return card(sphereItems([0, 0], 1.8, {r: rLab, unknown}), [-1.8, 1.8, -1.8, 1.8], [0.7, 0.7, 0.4, 0.4]);
}
function pyramid({a, b, h, base = '', deep = '', hLab = '', unknown = ''}) {
  const k = Math.min(4 / (a + OX * b), 3.3 / (h + OY * b));
  const S = Math.max(1.8, a * k), D = Math.max(1.3, b * k), H = Math.max(0.6 * S, h * k);
  return card(pyramidItems([0, 0], S, D, H, {base, deep, h: hLab, unknown}), [0, S + OX * D, 0, H + OY * D], [0.8, 1.4, 0.9, 0.4]);
}

// Video pictures. Scene 2: unit grid on the front of a 4 × 3 × 5 cuboid, and its five layers.
const GRID = [1, 2, 3].map(x => ({seg: [[x, 0], [x, 3]], color: 'muted'})).concat([1, 2].map(y => ({seg: [[0, y], [4, y]], color: 'muted'})));
const LAYERS = [1, 2, 3, 4].flatMap(k => [{seg: [P(OX * k, 3 + OY * k), P(4 + OX * k, 3 + OY * k)], color: 'muted'},
  {seg: [P(4 + OX * k, OY * k), P(4 + OX * k, 3 + OY * k)], color: 'muted'}]);
// Scene 4: water in a cylinder of radius 1.8 and height 4, filled up to `level`.
const water = level => [...arc([0, 0], 1.8, 0.576, 180, 360), ...arc([0, level], 1.8, 0.576, 360, 180)];
// Scene 5: a cylinder unrolls into a 2πr × h rectangle; its ends become circles.
const NR = 1.1, NH = 2.6, NW = Math.PI * NR;
const NET_BODY = [...Array.from({length: 21}, (_, i) => P(-NW + 2 * NW * i / 20, 0)), ...Array.from({length: 21}, (_, i) => P(NW - 2 * NW * i / 20, NH))];
const NET_TOP = arc([-1.8, NH + NR], NR, NR, 0, 360, 40);
const NET_BOTTOM = arc([1.8, -NR], NR, NR, 0, 360, 40);

export default {
  id: 'solids',
  title: 'Volume and surface area',
  unit: 'mensuration',
  tier: 'core',
  requires: ['circles', 'plane-measures'],
  syllabus: {'0580': ['C5.1', 'C5.4', 'E5.4'], '0607': ['C6.1', 'C6.4', 'E6.4']},
  summary: 'Find the volume, capacity and surface area of prisms, cylinders, pyramids, cones and spheres, exactly in terms of $\\pi$ or rounded.',

  // ---
  learn: {
    intro: 'How much water fills a tank, and how much card makes the box? Volume tells you what a solid holds; surface area tells you how much material covers it. A few formulas, all on the exam formula sheet, cover every standard solid.',
    sections: [
      {
        title: 'Prisms and cylinders: stack the layers',
        body: [
          'A **prism** is a solid with the same cross-section all the way through: cut it anywhere along its length and you see the same shape. Cuboids, triangular prisms and cylinders are all prisms.',
          'Think of a prism as layers stacked one behind another. A layer $1$ cm thick holds one centimetre cube for every square centimetre of the cross-section, so the volume is the cross-section area times the length.',
          'A cylinder is a prism whose cross-section is a circle of area $\\pi r^2$. Its "length" is its height, so its volume is $\\pi r^2 h$.'
        ],
        formula: 'V = A \\times l \\qquad V_{\\text{cylinder}} = \\pi r^2 h',
        tip: 'Volume is always in cubic units (cm³, m³). If your answer is in cm², you have found an area, not a volume.'
      },
      {
        title: 'Pyramids, cones and spheres',
        body: [
          'A pyramid or a cone narrows to a point, so it holds less than the prism with the same base and height: exactly **one third** as much. Three cones of water fill the matching cylinder.',
          'The height in these formulas is the **perpendicular height**, measured at right angles to the base, straight up to the tip. It is not the **slant height** $l$ along the sloping side.',
          'A sphere of radius $r$ has volume $\\frac{4}{3}\\pi r^3$. For $r = 3$ cm: $\\frac{4}{3} \\times \\pi \\times 27 = 36\\pi$ cm³.'
        ],
        formula: 'V_{\\text{pyramid}} = \\tfrac{1}{3} \\times \\text{base area} \\times h \\qquad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h',
        tip: 'Always use the radius: if you are given a diameter, halve it first. Square or cube it **before** multiplying by $\\frac{1}{3}$ or $\\frac{4}{3}$.'
      },
      {
        title: 'Surface area: unfold the net',
        body: [
          'The **surface area** is the total area of every face, in square units. Unfold the solid into a net and add up the areas of the pieces.',
          'A cuboid has six rectangular faces in three matching pairs, so $A = 2(lw + lh + wh)$. A pyramid has its base plus a triangle on each side.',
          'Unroll the curved surface of a cylinder and you get a rectangle: as tall as the cylinder and as long as the circumference, $2\\pi r$. So the curved area is $2\\pi r h$. A closed cylinder adds two circles, $2\\pi r^2$.',
          'A cone’s curved surface is $\\pi r l$, using the slant height $l$. A sphere’s surface area is $4\\pi r^2$.'
        ],
        formula: 'A_{\\text{closed cylinder}} = 2\\pi r h + 2\\pi r^2',
        tip: 'Read the question: a **closed** cylinder has two ends, an open tin or cup has one, and a tube has none.'
      },
      {
        title: 'Exact answers and capacity',
        body: [
          '"In terms of $\\pi$" means leave $\\pi$ as a symbol: $\\pi \\times 4^2 \\times 10 = 160\\pi$ cm³ is exact. Otherwise use the $\\pi$ key and round at the end: $160\\pi \\approx 503$ cm³ (3 s.f.).',
          '**Capacity** is how much a container holds. $1$ cm³ holds $1$ ml, so $1000$ cm³ $= 1$ litre and $1$ m³ $= 1000$ litres.',
          'Put every length in the same unit **before** you calculate. A tank of radius $40$ cm and height $1.2$ m: use $120$ cm for the height.'
        ],
        tip: '$1$ m³ is not $100$ cm³. It is $100 \\times 100 \\times 100 = 1\\,000\\,000$ cm³, because all three lengths are multiplied by $100$.'
      }
    ],
    keyFacts: [
      {label: 'Prism volume ($A$ = cross-section area) and cuboid surface area', tex: 'V = Al \\qquad A_{\\text{cuboid}} = 2(lw + lh + wh)'},
      {label: 'Cylinder: volume and curved surface area', tex: 'V = \\pi r^2 h \\qquad A = 2\\pi r h'},
      {label: 'Pyramid and cone ($h$ = perpendicular height)', tex: 'V = \\tfrac{1}{3} \\times \\text{base area} \\times h \\qquad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h'},
      {label: 'Cone curved surface area ($l$ = slant height)', tex: 'A = \\pi r l'},
      {label: 'Sphere: volume and surface area', tex: 'V = \\tfrac{4}{3}\\pi r^3 \\qquad A = 4\\pi r^2'},
      {label: 'Capacity', tex: '1\\text{ cm}^3 = 1\\text{ ml} \\qquad 1000\\text{ cm}^3 = 1\\text{ litre}'}
    ]
  },

  // ---
  examples: [
    {
      title: 'Volume of a prism',
      level: 1,
      question: 'A prism has a triangular cross-section with base $6$ cm and height $4$ cm. The prism is $10$ cm long. Find its volume.',
      steps: [
        {text: 'A prism has the same cross-section all the way through, so start with the area of that triangle.', tex: 'A = \\tfrac{1}{2} \\times 6 \\times 4 = 12 \\text{ cm}^2'},
        {text: 'Each centimetre of length is one layer holding $12$ cm³, and there are $10$ layers: multiply by the length.', tex: 'V = A \\times l = 12 \\times 10 = 120'},
        {text: 'We are counting centimetre cubes, so the units are cubic centimetres.', tex: 'V = 120 \\text{ cm}^3'}
      ],
      answer: '$120$ cm³'
    },
    {
      title: 'Surface area of a closed cylinder',
      level: 2,
      question: 'Find the total surface area of a closed cylinder with radius $3$ cm and height $10$ cm. Give your answer (a) in terms of $\\pi$, (b) correct to 3 significant figures.',
      steps: [
        {text: 'Unroll the curved surface: it becomes a rectangle $10$ cm tall and as long as the circumference, $2\\pi r$.', tex: '\\text{curved} = 2\\pi r h = 2 \\times \\pi \\times 3 \\times 10 = 60\\pi'},
        {text: '"Closed" means there are two circular ends as well, each of area $\\pi r^2$.', tex: '\\text{ends} = 2 \\times \\pi \\times 3^2 = 18\\pi'},
        {text: 'Add the pieces of the net. Leaving $\\pi$ as a symbol keeps the answer exact.', tex: 'A = 60\\pi + 18\\pi = 78\\pi \\text{ cm}^2'},
        {text: 'Only now use the calculator, and round at the very end.', tex: '78\\pi = 245.04\\ldots \\approx 245 \\text{ cm}^2'}
      ],
      answer: '(a) $78\\pi$ cm² (b) $245$ cm²'
    },
    {
      title: 'Exam-style: a solid cone',
      level: 3,
      question: 'A solid cone has base radius $8$ cm and perpendicular height $6$ cm. (a) Find the volume of the cone, giving your answer in terms of $\\pi$. (b) Show that the slant height is $10$ cm. (c) Find the total surface area of the cone, correct to 3 significant figures.',
      steps: [
        {text: '(a) A cone is one third of the cylinder with the same base and height. The volume uses the perpendicular height, $6$ cm.', tex: 'V = \\tfrac{1}{3}\\pi r^2 h = \\tfrac{1}{3} \\times \\pi \\times 8^2 \\times 6'},
        {text: 'Square first: $64 \\times 6 = 384$, and one third of $384$ is $128$.', tex: 'V = 128\\pi \\text{ cm}^3'},
        {text: '(b) The radius, the perpendicular height and the slant height form a right-angled triangle, with the slant height as its hypotenuse.', tex: 'l^2 = 8^2 + 6^2 = 64 + 36 = 100, \\text{ so } l = 10 \\text{ cm}'},
        {text: '(c) The curved surface uses the slant height; the base is a circle.', tex: 'A = \\pi \\times 8 \\times 10 + \\pi \\times 8^2 = 80\\pi + 64\\pi'},
        {text: 'Add, then round at the end.', tex: 'A = 144\\pi = 452.38\\ldots \\approx 452 \\text{ cm}^2'}
      ],
      answer: '(a) $128\\pi$ cm³ (b) $l = \\sqrt{100} = 10$ cm (c) $452$ cm²'
    }
  ],

  // ---
  mistakes: [
    {
      wrong: 'Using the diameter as the radius: a cylinder with diameter $10$ cm and height $4$ cm gets $V = \\pi \\times 10^2 \\times 4 = 400\\pi$.',
      right: 'Halve the diameter first: $r = 5$, so $V = \\pi \\times 5^2 \\times 4 = 100\\pi$ cm³.',
      why: 'Every formula on the sheet uses the radius. Because the radius is squared, using the diameter makes the volume **four times** too big.'
    },
    {
      wrong: 'Using the slant height in a cone’s volume: radius $5$, height $12$, slant height $13$, so $V = \\frac{1}{3}\\pi \\times 5^2 \\times 13$.',
      right: 'Volume uses the perpendicular height: $V = \\frac{1}{3}\\pi \\times 5^2 \\times 12 = 100\\pi$ cm³. The slant height belongs only in the curved surface, $\\pi r l$.',
      why: 'The height in a volume formula is always measured at right angles to the base. The slant height is longer, so using it makes the volume too big.'
    },
    {
      wrong: 'Giving only the curved surface, $2\\pi r h$, as the total surface area of a closed cylinder.',
      right: 'A closed cylinder also has two circular ends: $A = 2\\pi r h + 2\\pi r^2$.',
      why: 'Unfold the net: one rectangle **and** two circles. "Closed" means both ends, an open tin has one end, and a tube has none.'
    }
  ],

  // ---
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A cuboid measures $7$ cm by $4$ cm by $3$ cm. Find its volume.',
      figure: cuboid({l: 7, w: 4, h: 3, across: '$7$ cm', up: '$3$ cm', deep: '$4$ cm'}),
      answer: {type: 'number', value: 84, unit: 'cm³'},
      hint: 'A cuboid is a prism: the area of one face times the depth. That is length × width × height.',
      solution: ['$V = 7 \\times 4 \\times 3$', '$V = 84$ cm³']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the total surface area of a cuboid measuring $4$ cm by $5$ cm by $6$ cm.',
      figure: cuboid({l: 6, w: 5, h: 4, across: '$6$ cm', up: '$4$ cm', deep: '$5$ cm'}),
      answer: {type: 'number', value: 148, unit: 'cm²'},
      hint: 'A cuboid has six faces in three matching pairs. Find the area of one face from each pair, add them, then double.',
      solution: ['The three different faces: $4 \\times 5 = 20$, $4 \\times 6 = 24$ and $5 \\times 6 = 30$ cm².', 'Each face appears twice: $2 \\times (20 + 24 + 30) = 2 \\times 74$', 'Total surface area $= 148$ cm²']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The cross-section of this prism is a right-angled triangle with base $8$ cm and height $5$ cm. The prism is $12$ cm long. Find its volume.',
      figure: triPrism({b: 8, h: 5, l: 12, base: '$8$ cm', height: '$5$ cm', deep: '$12$ cm'}),
      answer: {type: 'number', value: 240, unit: 'cm³'},
      hint: 'First find the area of the triangle: half of base times height. Then multiply by the length of the prism.',
      solution: ['Cross-section: $A = \\frac{1}{2} \\times 8 \\times 5 = 20$ cm²', '$V = A \\times l = 20 \\times 12 = 240$ cm³']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A fish tank is a cuboid $50$ cm long, $30$ cm wide and $40$ cm high. How many litres of water does it hold when it is full?',
      figure: cuboid({l: 50, w: 30, h: 40, across: '$50$ cm', up: '$40$ cm', deep: '$30$ cm'}),
      answer: {type: 'number', value: 60, unit: 'litres'},
      hint: 'Find the volume in cm³ first. Then use the fact that $1000$ cm³ is one litre.',
      solution: ['$V = 50 \\times 30 \\times 40 = 60\\,000$ cm³', '$60\\,000 \\div 1000 = 60$ litres']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'A cylinder has diameter $10$ cm and height $4$ cm. Which calculation gives its volume?',
      figure: cylinder({r: 5, h: 4, dLab: '$10$ cm', hLab: '$4$ cm'}),
      answer: {type: 'mcq', choices: ['$\\pi \\times 5^2 \\times 4$', '$\\pi \\times 10^2 \\times 4$', '$2 \\times \\pi \\times 5 \\times 4$', '$\\pi \\times 5 \\times 4$'], correct: 0,
        why: {1: 'The formula uses the radius, which is half the diameter: $r = 5$ cm, not $10$ cm.',
          2: '$2\\pi r h$ is the curved surface area (the label round a tin), not the volume.',
          3: 'The radius must be squared: the cross-section is a circle of area $\\pi r^2$.'}},
      hint: 'Volume of a cylinder $= \\pi r^2 h$. Which number is the radius?',
      solution: ['The radius is half the diameter: $r = 10 \\div 2 = 5$ cm.', '$V = \\pi r^2 h = \\pi \\times 5^2 \\times 4$ $(= 100\\pi$ cm³$)$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the volume of a cylinder with radius $5$ cm and height $8$ cm. Give your answer in terms of $\\pi$.',
      answer: {type: 'expr', value: '200pi', vars: []},
      hint: 'Volume of a cylinder $= \\pi r^2 h$. Square the radius, multiply by the height, and leave $\\pi$ as a symbol.',
      solution: ['$V = \\pi r^2 h = \\pi \\times 5^2 \\times 8$', '$V = \\pi \\times 25 \\times 8 = 200\\pi$ cm³']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A cone has base radius $3$ cm and perpendicular height $8$ cm. What is its volume?',
      figure: cone({r: 3, h: 8, rLab: '$3$ cm', hLab: '$8$ cm'}),
      answer: {type: 'mcq', choices: ['$24\\pi$ cm³', '$72\\pi$ cm³', '$8\\pi$ cm³', '$96\\pi$ cm³'], correct: 0,
        why: {1: 'That is the volume of the cylinder with the same base and height. A cone is one third of it.',
          2: 'The radius must be squared: $\\frac{1}{3} \\times \\pi \\times 3^2 \\times 8$, not $\\frac{1}{3} \\times \\pi \\times 3 \\times 8$.',
          3: 'You used the diameter, $6$ cm. The formula needs the radius, $3$ cm.'}},
      hint: 'A cone is one third of a cylinder with the same base and height: $V = \\frac{1}{3}\\pi r^2 h$.',
      solution: ['$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3} \\times \\pi \\times 3^2 \\times 8$', '$V = \\frac{1}{3} \\times 72\\pi = 24\\pi$ cm³']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the exact volume of a sphere of radius $3$ cm. Give your answer in terms of $\\pi$.',
      figure: sphere({rLab: '$3$ cm'}),
      answer: {type: 'expr', value: '36pi', vars: []},
      hint: 'Use $V = \\frac{4}{3}\\pi r^3$. Cube the radius first.',
      solution: ['$V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3} \\times \\pi \\times 3^3$', '$V = \\frac{4 \\times 27}{3}\\pi = 36\\pi$ cm³']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'A closed cylinder has radius $4$ cm and height $7$ cm. Find its total surface area, correct to 3 significant figures.',
      figure: cylinder({r: 4, h: 7, rLab: '$4$ cm', hLab: '$7$ cm'}),
      answer: {type: 'number', value: 88 * Math.PI, sf: 3, unit: 'cm²'},
      hint: 'Unfold it: a rectangle for the curved surface, plus two circles for the closed ends.',
      solution: ['Curved surface: $2\\pi r h = 2 \\times \\pi \\times 4 \\times 7 = 56\\pi$', 'Two ends: $2\\pi r^2 = 2 \\times \\pi \\times 4^2 = 32\\pi$', '$A = 56\\pi + 32\\pi = 88\\pi = 276.46\\ldots \\approx 276$ cm² (3 s.f.)']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A pyramid has a square base of side $6$ cm and a perpendicular height of $10$ cm. Find its volume.',
      figure: pyramid({a: 6, b: 6, h: 10, base: '$6$ cm', deep: '$6$ cm', hLab: '$10$ cm'}),
      answer: {type: 'number', value: 120, unit: 'cm³'},
      hint: 'Volume of a pyramid $= \\frac{1}{3} \\times$ base area $\\times$ perpendicular height. Find the base area first.',
      solution: ['Base area: $6 \\times 6 = 36$ cm²', '$V = \\frac{1}{3} \\times 36 \\times 10 = 12 \\times 10$', '$V = 120$ cm³']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'A solid cone has base radius $4$ cm and slant height $9$ cm. Find its total surface area, in terms of $\\pi$.',
      figure: cone({r: 4, h: Math.sqrt(65), rLab: '$4$ cm', lLab: '$9$ cm', showH: false}),
      answer: {type: 'expr', value: '52pi', vars: []},
      hint: 'Curved surface $= \\pi r l$ with the slant height. A solid cone also has a circular base.',
      solution: ['Curved surface: $\\pi r l = \\pi \\times 4 \\times 9 = 36\\pi$', 'Base: $\\pi r^2 = \\pi \\times 4^2 = 16\\pi$', '$A = 36\\pi + 16\\pi = 52\\pi$ cm²']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A pyramid has a square base of side $6$ cm. Each of its four triangular faces has a slant height of $5$ cm, measured from the middle of a base edge up to the tip. Find the total surface area of the pyramid.',
      answer: {type: 'number', value: 96, unit: 'cm²'},
      hint: 'A pyramid has its base plus a triangle on each side. Each triangle has base $6$ cm and height equal to the slant height.',
      solution: ['Base: $6 \\times 6 = 36$ cm²', 'One triangular face: $\\frac{1}{2} \\times 6 \\times 5 = 15$ cm², so four faces: $4 \\times 15 = 60$ cm²', '$A = 36 + 60 = 96$ cm²']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A cylindrical water tank has radius $40$ cm and height $1.2$ m. How many litres of water does it hold when full? Give your answer correct to the nearest litre.',
      figure: cylinder({r: 40, h: 120, rLab: '$40$ cm', hLab: '$1.2$ m'}),
      answer: {type: 'number', value: 192000 * Math.PI / 1000, dp: 0, unit: 'litres'},
      hint: 'Work in centimetres: change the height to cm before you start. Then $1000$ cm³ make one litre.',
      solution: ['Height: $1.2$ m $= 120$ cm', '$V = \\pi \\times 40^2 \\times 120 = 192\\,000\\pi = 603\\,185.7\\ldots$ cm³', '$603\\,185.7 \\div 1000 = 603.18\\ldots$, so $603$ litres (nearest litre)']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'A solid cone has base radius $9$ cm and perpendicular height $12$ cm. Find the total surface area of the cone. Give your answer correct to 3 significant figures.',
      figure: cone({r: 9, h: 12, rLab: '$9$ cm', hLab: '$12$ cm'}),
      answer: {type: 'number', value: 216 * Math.PI, sf: 3, unit: 'cm²'},
      hint: 'The curved surface needs the slant height $l$. The radius, the height and the slant height make a right-angled triangle.',
      solution: ['$l^2 = 9^2 + 12^2 = 81 + 144 = 225$, so $l = 15$ cm', 'Curved: $\\pi \\times 9 \\times 15 = 135\\pi$. Base: $\\pi \\times 9^2 = 81\\pi$', '$A = 135\\pi + 81\\pi = 216\\pi = 678.58\\ldots \\approx 679$ cm² (3 s.f.)']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'A cylinder has a volume of $500$ cm³ and a radius of $4$ cm. Find its height, correct to 3 significant figures.',
      figure: cylinder({r: 4, h: 10, rLab: '$4$ cm', hLab: '$h$', unknown: '$h$'}),
      answer: {type: 'number', value: 500 / (16 * Math.PI), sf: 3, unit: 'cm'},
      hint: 'Substitute what you know into $V = \\pi r^2 h$, then divide to get $h$ on its own.',
      solution: ['$\\pi \\times 4^2 \\times h = 500$, so $16\\pi h = 500$', '$h = \\dfrac{500}{16\\pi} = 9.947\\ldots$', '$h \\approx 9.95$ cm (3 s.f.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'A solid metal sphere of radius $3$ cm is melted down, and all the metal is made into a solid cylinder of radius $2$ cm. Find the height of the cylinder.',
      answer: {type: 'number', value: 9, unit: 'cm'},
      hint: 'No metal is lost, so the two volumes are equal. Leave both in terms of $\\pi$ and write an equation.',
      solution: ['Sphere: $V = \\frac{4}{3}\\pi \\times 3^3 = 36\\pi$ cm³', 'Cylinder: $\\pi \\times 2^2 \\times h = 4\\pi h$', '$4\\pi h = 36\\pi$, so $h = 36 \\div 4 = 9$ cm']
    }
  ],

  // ---
  generators: [
    {
      // Cuboid: volume or total surface area, words or diagram
      id: 'g-cuboid', level: 1,
      make(r) {
        const l = r.int(3, 12), w = r.int(2, 9), h = r.int(2, 10), u = r.pick(UNITS);
        const area = r.chance(0.4), words = r.chance(0.4);
        const thing = r.pick(['cuboid', {cm: 'box', m: 'container', mm: 'metal block'}[u] + ' in the shape of a cuboid']);
        const dims = `$${l}$ ${u} by $${w}$ ${u} by $${h}$ ${u}`;
        const ask = area ? 'total surface area' : 'volume';
        const f1 = l * w, f2 = l * h, f3 = w * h, V = l * w * h, S = 2 * (f1 + f2 + f3);
        return {
          level: 1, calc: false,
          prompt: words ? `A ${thing} measures ${dims}. Find its ${ask}.` : `The cuboid in the diagram measures ${dims}. Work out its ${ask}.`,
          ...(words ? {} : {figure: cuboid({l, w, h, across: `$${l}$ ${u}`, up: `$${h}$ ${u}`, deep: `$${w}$ ${u}`})}),
          answer: {type: 'number', value: area ? S : V, unit: area ? `${u}²` : `${u}³`},
          hint: area ? 'A cuboid has six faces in three matching pairs. Find one face from each pair, add them, then double.'
            : 'A cuboid is a prism: multiply the length, the width and the height.',
          solution: area
            ? [`The three different faces: $${l} \\times ${w} = ${f1}$, $${l} \\times ${h} = ${f2}$ and $${w} \\times ${h} = ${f3}$`,
              `Each face appears twice: $2 \\times (${f1} + ${f2} + ${f3}) = 2 \\times ${f1 + f2 + f3}$`, `Total surface area $= ${tex.num(S)}$ ${u}²`]
            : [`$V = ${l} \\times ${w} \\times ${h}$`, `$V = ${tex.num(V)}$ ${u}³`]
        };
      }
    },
    {
      // Prism volume: from a given cross-section area, or from a right-angled triangle cross-section
      id: 'g-prism', level: 1,
      make(r) {
        const u = r.pick(['cm', 'cm', 'm']);
        if (r.chance(0.4)) {
          const A = r.int(6, 45), l = r.int(3, 20), V = A * l;
          return {
            level: 1, calc: false,
            prompt: r.chance(0.5) ? `A prism has a cross-sectional area of $${A}$ ${u}² and a length of $${l}$ ${u}. Find its volume.`
              : `A prism of length $${l}$ ${u} has a uniform cross-section of area $${A}$ ${u}². Work out its volume.`,
            answer: {type: 'number', value: V, unit: `${u}³`},
            hint: 'A prism is the same shape all the way through: multiply the area of the cross-section by the length.',
            solution: [`$V = A \\times l = ${A} \\times ${l}$`, `$V = ${tex.num(V)}$ ${u}³`]
          };
        }
        let b = r.int(2, 12);
        const h = r.int(2, 10);
        if ((b * h) % 2) b++;
        const l = r.int(4, 15), A = b * h / 2, V = A * l;
        return {
          level: 1, calc: false,
          prompt: `The cross-section of this prism is a right-angled triangle with base $${b}$ ${u} and height $${h}$ ${u}. The prism is $${l}$ ${u} long. Find its volume.`,
          figure: triPrism({b, h, l, base: `$${b}$ ${u}`, height: `$${h}$ ${u}`, deep: `$${l}$ ${u}`}),
          answer: {type: 'number', value: V, unit: `${u}³`},
          hint: 'First find the area of the triangle: half of base times height. Then multiply by the length.',
          solution: [`Cross-section: $A = \\frac{1}{2} \\times ${b} \\times ${h} = ${A}$ ${u}²`, `$V = A \\times l = ${A} \\times ${l} = ${tex.num(V)}$ ${u}³`]
        };
      }
    },
    {
      // Cylinder: volume, curved or total surface area; radius or diameter given; exact (π) or 3 s.f.
      id: 'g-cylinder', level: 2,
      make(r) {
        const rad = r.int(2, 10), h = r.int(2, 15), u = r.pick(UNITS);
        const useD = r.chance(0.35), ask = r.pick(['V', 'V', 'C', 'T']), exact = r.chance(0.5);
        const curved = 2 * rad * h, ends = 2 * rad * rad;
        const k = ask === 'V' ? rad * rad * h : ask === 'C' ? curved : curved + ends;
        const unit = ask === 'V' ? `${u}³` : `${u}²`;
        const what = {V: 'volume', C: 'curved surface area', T: 'total surface area'}[ask];
        const size = useD ? `diameter $${2 * rad}$ ${u}` : `radius $${rad}$ ${u}`;
        const sol = useD ? [`The radius is half the diameter: $r = ${2 * rad} \\div 2 = ${rad}$ ${u}`] : [];
        if (ask === 'V') sol.push(`$V = \\pi r^2 h = \\pi \\times ${rad}^2 \\times ${h} = ${piT(k)}$`);
        if (ask === 'C') sol.push(`$A = 2\\pi r h = 2 \\times \\pi \\times ${rad} \\times ${h} = ${piT(k)}$`);
        if (ask === 'T') {
          sol.push(`Curved surface: $2\\pi r h = 2 \\times \\pi \\times ${rad} \\times ${h} = ${piT(curved)}$`,
            `Two ends: $2\\pi r^2 = 2 \\times \\pi \\times ${rad}^2 = ${piT(ends)}$`, `Total: $${piT(curved)} + ${piT(ends)} = ${piT(k)}$`);
        }
        sol.push(piLast(k, exact, unit));
        const hints = {V: 'Use $V = \\pi r^2 h$: square the radius first.', C: 'Unrolled, the curved surface is a $2\\pi r$ by $h$ rectangle.',
          T: '"Closed" means two circular ends as well as the curved surface.'};
        return {
          level: 2, calc: !exact,
          prompt: `A${ask === 'T' ? ' closed' : ''} cylinder has ${size} and height $${h}$ ${u}. Find its ${what}. Give your answer ${howPi(exact)}.`,
          ...(r.chance(0.5) ? {figure: cylinder({r: rad, h, ...(useD ? {dLab: `$${2 * rad}$ ${u}`} : {rLab: `$${rad}$ ${u}`}), hLab: `$${h}$ ${u}`})} : {}),
          answer: piAnswer(k, exact, unit),
          hint: (useD ? 'You are given the diameter, so halve it first. ' : '') + hints[ask],
          solution: sol
        };
      }
    },
    {
      // Volume of a cone (exact or 3 s.f.) or of a pyramid with a square or rectangular base
      id: 'g-cone-pyramid', level: 2,
      make(r) {
        const u = r.pick(UNITS);
        if (r.chance(0.5)) {
          const rad = r.int(2, 9);
          let h = r.int(3, 15);
          while ((rad * rad * h) % 3) h++;
          const k = rad * rad * h / 3, exact = r.chance(0.5);
          return {
            level: 2, calc: !exact,
            prompt: `A cone has base radius $${rad}$ ${u} and perpendicular height $${h}$ ${u}. Find its volume. Give your answer ${howPi(exact)}.`,
            ...(r.chance(0.6) ? {figure: cone({r: rad, h, rLab: `$${rad}$ ${u}`, hLab: `$${h}$ ${u}`})} : {}),
            answer: piAnswer(k, exact, `${u}³`),
            hint: 'A cone is one third of the cylinder with the same base and height: $V = \\frac{1}{3}\\pi r^2 h$.',
            solution: [`$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3} \\times \\pi \\times ${rad}^2 \\times ${h}$`,
              `$V = \\frac{1}{3} \\times ${piT(rad * rad * h)} = ${piT(k)}$`, piLast(k, exact, `${u}³`)]
          };
        }
        const a = r.int(2, 12), square = r.chance(0.5);
        let b = square ? a : r.int(2, 12);
        if (!square && b === a) b = a + 1;
        let h = r.int(3, 15);
        while ((a * b * h) % 3) h++;
        const base = a * b, V = base * h / 3;
        return {
          level: 2, calc: false,
          prompt: square ? `A pyramid has a square base of side $${a}$ ${u} and a perpendicular height of $${h}$ ${u}. Find its volume.`
            : `A pyramid has a rectangular base measuring $${a}$ ${u} by $${b}$ ${u}. Its perpendicular height is $${h}$ ${u}. Find its volume.`,
          figure: pyramid({a, b, h, base: `$${a}$ ${u}`, deep: `$${b}$ ${u}`, hLab: `$${h}$ ${u}`}),
          answer: {type: 'number', value: V, unit: `${u}³`},
          hint: 'Volume of a pyramid $= \\frac{1}{3} \\times$ base area $\\times$ perpendicular height. Find the base area first.',
          solution: [`Base area: $${a} \\times ${b} = ${base}$ ${u}²`, `$V = \\frac{1}{3} \\times ${base} \\times ${h} = \\frac{${tex.num(base * h)}}{3}$`, `$V = ${tex.num(V)}$ ${u}³`]
        };
      }
    },
    {
      // Sphere: volume or surface area, radius or diameter given, exact (π) or 3 s.f.
      id: 'g-sphere', level: 2,
      make(r) {
        const vol = r.chance(0.5), exact = r.chance(0.5), u = r.pick(['cm', 'cm', 'mm', 'm']);
        const rad = vol && exact ? r.pick([3, 6, 9, 12]) : r.int(2, 15);
        const useD = r.chance(0.3);
        const noun = r.pick(['sphere', 'sphere', {cm: 'ball', mm: 'ball bearing', m: 'spherical gas tank'}[u]]);
        const k = vol ? 4 * rad ** 3 / 3 : 4 * rad * rad, unit = vol ? `${u}³` : `${u}²`;
        const sol = useD ? [`The radius is half the diameter: $r = ${2 * rad} \\div 2 = ${rad}$ ${u}`] : [];
        if (vol) {
          sol.push(`$V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3} \\times \\pi \\times ${rad}^3$`,
            exact ? `$V = \\frac{4 \\times ${tex.num(rad ** 3)}}{3}\\pi = ${piT(k)}$` : `$V = \\frac{${tex.num(4 * rad ** 3)}}{3}\\pi$`);
        } else sol.push(`$A = 4\\pi r^2 = 4 \\times \\pi \\times ${rad}^2 = ${piT(k)}$`);
        sol.push(exact ? `Answer: $${piT(k)}$ ${unit}`
          : `$${vol ? `V = ${calc(k * Math.PI)}` : `${piT(k)} = ${calc(k * Math.PI)}`} \\approx ${shown(k * Math.PI, {sf: 3})}$ ${unit} (3 s.f.)`);
        return {
          level: 2, calc: !exact,
          prompt: `A ${noun} has ${useD ? `diameter $${2 * rad}$` : `radius $${rad}$`} ${u}. Find its ${vol ? 'volume' : 'surface area'}. Give your answer ${howPi(exact)}.`,
          ...(r.chance(0.4) ? {figure: sphere({rLab: `$${rad}$ ${u}`})} : {}),
          answer: piAnswer(k, exact, unit),
          hint: (useD ? 'Halve the diameter first. ' : '') + (vol ? 'Use $V = \\frac{4}{3}\\pi r^3$: cube the radius before anything else.' : 'Use $A = 4\\pi r^2$: square the radius before multiplying.'),
          solution: sol
        };
      }
    },
    {
      // Problems in context: tank capacity in litres, height from a volume, melting and recasting, water level rise
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['tank', 'height', 'melt', 'rise']);
        if (kind === 'tank') {
          const rc = r.pick([20, 25, 30, 35, 40, 45, 50, 60]), hm = r.pick([0.8, 0.9, 1.1, 1.2, 1.4, 1.5, 1.6, 1.8]);
          const hc = roundTo(hm * 100, 6), V = Math.PI * rc * rc * hc, L = V / 1000;
          return {
            level: 3, calc: true,
            prompt: `A cylindrical water tank has radius $${rc}$ cm and height $${tex.num(hm)}$ m. How many litres of water does it hold when full? Give your answer correct to the nearest litre.`,
            figure: cylinder({r: rc, h: hc, rLab: `$${rc}$ cm`, hLab: `$${tex.num(hm)}$ m`}),
            answer: {type: 'number', value: L, dp: 0, unit: 'litres'},
            hint: 'Work in centimetres: change the height to cm first. Then $1000$ cm³ make one litre.',
            solution: [`Height: $${tex.num(hm)}$ m $= ${hc}$ cm`, `$V = \\pi \\times ${rc}^2 \\times ${hc} = ${piT(rc * rc * hc)} = ${calc(V, 1)}$ cm³`,
              `$${calc(V, 1)} \\div 1000 = ${calc(L, 2)}$, so $${shown(L, {dp: 0})}$ litres (nearest litre)`]
          };
        }
        if (kind === 'height') {
          const rad = r.int(2, 8), V = 10 * r.int(Math.max(10, rad * rad), 200), h = V / (Math.PI * rad * rad);
          const ml = r.chance(0.5);
          return {
            level: 3, calc: true,
            prompt: ml ? `A cylindrical can holds $${tex.num(V)}$ ml when full. Its radius is $${rad}$ cm. Find the height of the can, correct to 3 significant figures.`
              : `A cylinder has a volume of $${tex.num(V)}$ cm³ and a radius of $${rad}$ cm. Find its height, correct to 3 significant figures.`,
            answer: {type: 'number', value: h, sf: 3, unit: 'cm'},
            hint: (ml ? 'One millilitre is one cm³. ' : '') + 'Substitute into $V = \\pi r^2 h$, then divide to get $h$ on its own.',
            solution: [...(ml ? [`$${tex.num(V)}$ ml $= ${tex.num(V)}$ cm³`] : []), `$\\pi \\times ${rad}^2 \\times h = ${tex.num(V)}$, so $${rad * rad}\\pi h = ${tex.num(V)}$`,
              `$h = \\dfrac{${tex.num(V)}}{${rad * rad}\\pi} = ${calc(h)}$`, `$h \\approx ${shown(h, {sf: 3})}$ cm (3 s.f.)`]
          };
        }
        if (kind === 'melt') {
          // [sphere radius, new solid, its radius, its height]: whole-number or half heights only
          // (the static question q17, [3, 'cylinder', 2, 9], is left out so a seed never repeats it)
          const [R, shape, rho, H] = r.pick([[3, 'cylinder', 3, 4], [3, 'cone', 3, 12], [3, 'cone', 6, 3], [3, 'cylinder', 1.5, 16],
            [6, 'cylinder', 4, 18], [6, 'cylinder', 8, 4.5], [6, 'cone', 12, 6], [6, 'cylinder', 6, 8], [6, 'cylinder', 3, 32], [6, 'cone', 6, 24],
            [9, 'cylinder', 9, 12], [9, 'cone', 18, 9], [9, 'cone', 9, 36], [9, 'cylinder', 6, 27], [12, 'cylinder', 12, 16], [1.5, 'cone', 3, 1.5]]);
          const Vs = 4 * R ** 3 / 3, c = shape === 'cone' ? rho * rho / 3 : rho * rho;   // every cone radius is a multiple of 3
          return {
            level: 3, calc: false,
            prompt: `A solid metal sphere of radius $${tex.num(R)}$ cm is melted down, and all the metal is made into a solid ${shape} with base radius $${rho}$ cm. Find the ${shape === 'cone' ? 'perpendicular ' : ''}height of the ${shape}.`,
            answer: {type: 'number', value: H, unit: 'cm'},
            hint: 'No metal is lost, so the two volumes are equal. Leave both in terms of $\\pi$ and write an equation.',
            solution: [`Sphere: $V = \\frac{4}{3}\\pi \\times ${tex.num(R)}^3 = ${piT(Vs)}$ cm³`,
              `${shape === 'cone' ? 'Cone: $\\frac{1}{3}' : 'Cylinder: $'}\\pi \\times ${rho}^2 \\times h = ${c}\\pi h$`,
              `$${c}\\pi h = ${piT(Vs)}$, so $h = ${tex.num(Vs)} \\div ${c} = ${tex.num(H)}$ cm`]
          };
        }
        // 'rise': a solid sphere dropped into a cylindrical tank of water; rise = (4/3)πR³ ÷ πr² = 4R³ ÷ 3r²
        const [R, rt] = r.pick([[3, 6], [3, 3], [6, 12], [6, 6], [3, 2], [1.5, 3], [9, 18]]);
        const rise = 4 * R ** 3 / (3 * rt * rt), d = Math.ceil(2 * R) + r.int(2, 12), askNew = r.chance(0.4);
        return {
          level: 3, calc: false,
          prompt: `A cylindrical tank of radius $${rt}$ cm contains water $${d}$ cm deep. A solid metal sphere of radius $${tex.num(R)}$ cm is lowered into the tank and is completely covered by the water. ${askNew ? 'Find the new depth of the water.' : 'By how much does the water level rise?'}`,
          answer: {type: 'number', value: askNew ? roundTo(d + rise, 6) : rise, unit: 'cm'},
          hint: `The water rises by a thin cylinder of radius $${rt}$ cm with the same volume as the sphere. Leave $\\pi$ in until it cancels.`,
          solution: [`Volume of the sphere: $\\frac{4}{3}\\pi \\times ${tex.num(R)}^3 = ${piT(4 * R ** 3 / 3)}$ cm³`,
            `Rise $= h$: $\\pi \\times ${rt}^2 \\times h = ${rt * rt}\\pi h$`,
            `$${rt * rt}\\pi h = ${piT(4 * R ** 3 / 3)}$, so $h = ${tex.num(4 * R ** 3 / 3)} \\div ${rt * rt} = ${tex.num(rise)}$ cm`,
            ...(askNew ? [`New depth: $${d} + ${tex.num(rise)} = ${tex.num(roundTo(d + rise, 6))}$ cm`] : [])]
        };
      }
    },
    {
      // Cones needing Pythagoras: total surface area from r and h, curved area from h and l, volume from r and l
      id: 'g-cone-slant', level: 3,
      make(r) {
        const [rad, h, l] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [12, 5, 13], [8, 15, 17], [15, 8, 17], [12, 9, 15], [4, 3, 5], [7, 24, 25], [12, 16, 20],
          [10, 24, 26], [24, 10, 26], [16, 12, 20], [20, 15, 25], [6, 8, 10], [9, 40, 41], [15, 20, 25], [10, 24, 26], [21, 20, 29]]);
        const u = r.pick(['cm', 'cm', 'mm', 'm']), ask = r.pick(['total', 'curved', 'volume']);
        if (ask === 'volume') {
          const k = rad * rad * h / 3, exact = (rad * rad * h) % 3 === 0 && r.chance(0.6);
          return {
            level: 3, calc: !exact,
            prompt: `A cone has base radius $${rad}$ ${u} and slant height $${l}$ ${u}. Find its volume. Give your answer ${howPi(exact)}.`,
            figure: cone({r: rad, h, rLab: `$${rad}$ ${u}`, lLab: `$${l}$ ${u}`, hLab: '$h$', unknown: '$h$'}),
            answer: piAnswer(k, exact, `${u}³`),
            hint: 'Volume needs the perpendicular height, not the slant height: find $h$ with Pythagoras.',
            solution: [`$h^2 = ${l}^2 - ${rad}^2 = ${l * l} - ${rad * rad} = ${h * h}$, so $h = ${h}$ ${u}`,
              `$V = \\frac{1}{3}\\pi \\times ${rad}^2 \\times ${h} = \\frac{${tex.num(rad * rad * h)}}{3}\\pi$`,
              exact ? `$V = ${piT(k)}$ ${u}³` : `$V = ${calc(k * Math.PI)} \\approx ${shown(k * Math.PI, {sf: 3})}$ ${u}³ (3 s.f.)`]
          };
        }
        const exact = r.chance(0.5);
        if (ask === 'curved') {
          const k = rad * l;
          return {
            level: 3, calc: !exact,
            prompt: `A cone has perpendicular height $${h}$ ${u} and slant height $${l}$ ${u}. Find its curved surface area. Give your answer ${howPi(exact)}.`,
            figure: cone({r: rad, h, rLab: '$r$', hLab: `$${h}$ ${u}`, lLab: `$${l}$ ${u}`, unknown: '$r$'}),
            answer: piAnswer(k, exact, `${u}²`),
            hint: 'Curved surface $= \\pi r l$, so find the radius first. The slant height is the hypotenuse.',
            solution: [`$r^2 = ${l}^2 - ${h}^2 = ${l * l} - ${h * h} = ${rad * rad}$, so $r = ${rad}$ ${u}`,
              `$A = \\pi r l = \\pi \\times ${rad} \\times ${l} = ${piT(k)}$`, piLast(k, exact, `${u}²`)]
          };
        }
        const k = rad * l + rad * rad;
        return {
          level: 3, calc: !exact,
          prompt: `A solid cone has base radius $${rad}$ ${u} and perpendicular height $${h}$ ${u}. Find the total surface area of the cone. Give your answer ${howPi(exact)}.`,
          figure: cone({r: rad, h, rLab: `$${rad}$ ${u}`, hLab: `$${h}$ ${u}`}),
          answer: piAnswer(k, exact, `${u}²`),
          hint: 'The curved surface needs the slant height $l$: use Pythagoras. Then add the circular base.',
          solution: [`$l^2 = ${rad}^2 + ${h}^2 = ${rad * rad} + ${h * h} = ${l * l}$, so $l = ${l}$ ${u}`,
            `Curved: $\\pi r l = \\pi \\times ${rad} \\times ${l} = ${piT(rad * l)}$. Base: $\\pi r^2 = \\pi \\times ${rad}^2 = ${piT(rad * rad)}$`,
            `Total: $${piT(rad * l)} + ${piT(rad * rad)} = ${piT(k)}$`, piLast(k, exact, `${u}²`)]
        };
      }
    }
  ],

  // ---
  // Colour code: solids blue, cross-sections yellow, the radius and wrong turns pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-2.8, 4, -1.3, 5.2], equal: true},
        beats: [
          {say: 'A food tin is a cylinder. A factory needs two numbers: how much it holds, and how much metal it takes.',
            do: [{title: 'Volume and surface area'}, {text: 'How much does a tin hold? How much metal does it take?'},
              {draw: cylItems([0, 0], 1.7, 3.8, {id: 'tin'})}]},
          {say: 'How much it holds is its volume: the space inside. We count centimetre cubes, so it is measured in cubic centimetres.',
            do: [{text: '**Volume**: the space inside, measured in $\\text{cm}^3$.'},
              {draw: [...cuboidItems([2.5, 0.15], 0.75, 0.75, 0.75, {color: 'yellow'}), {label: [2.875, 0.15], text: '$1\\text{ cm}^3$', anchor: 's', color: 'yellow'}]}]},
          {say: 'The metal is its surface area: the total area of the outside, in square centimetres.',
            do: [{text: '**Surface area**: the total area of the outside, in $\\text{cm}^2$.'}, {highlight: 'tinb'}, {highlight: 'tint'}]},
          {say: 'Two ideas give every formula: stack layers for volume, and unfold the surface for area.',
            do: [{text: 'Volume: stack layers. Surface area: unfold it flat.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Prisms',
        layout: 'split',
        figure: {view: [-1.4, 7.3, -1.1, 5.2], equal: true},
        beats: [
          {say: 'Start with a cuboid: four centimetres wide, three high and five deep.',
            do: [{title: 'Prisms: stack the layers'},
              {draw: cuboidItems([0, 0], 4, 3, 5, {front: 'yellow', across: '$4$ cm', up: '$3$ cm', deep: '$5$ cm'})}]},
          {say: 'The front face is one layer. Four times three: it holds twelve centimetre cubes.',
            do: [{draw: GRID}, {math: '4 \\times 3 = 12 \\text{ cubes}', id: 'lay'}]},
          {say: 'There are five layers, one behind another. So the volume is twelve times five: sixty cubic centimetres.',
            do: [{draw: LAYERS}, {math: 'V = 12 \\times 5 = 60 \\text{ cm}^3', id: 'v60'}, {box: 'v60'}]},
          {say: 'That face is the cross-section. A prism has the same cross-section all the way through, so volume is cross-section area times length.',
            do: [{draw: {poly: [[0, 0], [4, 0], [4, 3], [0, 3]], id: 'slice', color: 'yellow'}},
              {animate: {id: 'slice', to: {poly: [P(5 * OX, 5 * OY), P(4 + 5 * OX, 5 * OY), P(4 + 5 * OX, 3 + 5 * OY), P(5 * OX, 3 + 5 * OY)]}, dur: 2.4}, at: 0.6},
              {math: 'V = A \\times l', id: 'val', note: 'cross-section × length'}, {box: 'val'}]},
          {say: 'For a triangular prism, find the area of the triangle, then multiply by the length.',
            do: [{clear: 'figure'},
              {draw: triPrismItems([0, 0], 4.4, 3, 5, {apex: 0.3, front: 'yellow', base: '$b$', height: '$h$', deep: '$l$'})},
              {math: 'V = \\tfrac{1}{2} b h \\times l', id: 'vtri'}]},
          {say: 'A cylinder is a prism too. Its cross-section is a circle, of area pi r squared, so its volume is pi r squared h.',
            do: [{clear: 'figure'}, {draw: cylItems([2.6, 0], 1.9, 3.7, {id: 'pc', top: 'yellow', r: '$r$', h: '$h$'})},
              {math: 'V = \\pi r^2 \\times h = \\pi r^2 h', id: 'vcyl'}, {box: 'vcyl'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-2.7, 3.9, -1.3, 5.1], equal: true},
        beats: [
          {say: 'Worked example. A tin has diameter eight centimetres and height ten centimetres. Find its volume.',
            do: [{title: 'Worked example: a tin'}, {text: 'Diameter $8$ cm, height $10$ cm. Find the volume.'},
              {draw: [...cylItems([0, 0], 1.8, 4, {id: 'wt', h: '$10$ cm'}), {seg: [[-1.8, 4], [1.8, 4]], id: 'dia', color: 'white'},
                {label: [0, 4.64], text: '$8$ cm', anchor: 'n', color: 'white', id: 'dl'}]}]},
          {say: 'The formula needs the radius, which is half the diameter: four centimetres.',
            do: [{math: 'r = 8 \\div 2 = 4 \\text{ cm}', id: 'rad'},
              {draw: [{seg: [[0, 4], [1.8, 4]], color: 'pink'}, {point: [0, 4], color: 'pink'}, {label: [0.9, 4.58], text: '$4$ cm', anchor: 'n', color: 'pink'}]}]},
          {say: 'Pi, times four squared, times ten, is one hundred and sixty pi cubic centimetres.',
            do: [{math: 'V = \\pi \\times 4^2 \\times 10 = 160\\pi', id: 'v1'}]},
          {say: 'On a calculator, that is about five hundred and three cubic centimetres.',
            do: [{math: '= 502.65\\ldots \\approx 503 \\text{ cm}^3', id: 'v2', note: '3 s.f.'}, {box: 'v2'}]},
          {say: 'One cubic centimetre holds one millilitre, so the tin holds about five hundred and three millilitres.',
            do: [{math: '503 \\text{ cm}^3 = 503 \\text{ ml}', id: 'ml', note: '$1\\text{ cm}^3 = 1\\text{ ml}$'}]},
          {say: 'Using the diameter by mistake gives six hundred and forty pi: four times too big, because the radius is squared.',
            do: [{math: '\\pi \\times 8^2 \\times 10 = 640\\pi', id: 'wrong', note: 'wrong: used the diameter'}, {strike: 'wrong'}]}
        ]
      },
      {
        chapter: 'Cones and pyramids',
        layout: 'split',
        figure: {view: [-2.7, 3.9, -1.3, 5.1], equal: true},
        beats: [
          {say: 'A cone fits exactly inside a cylinder with the same base and height.',
            do: [{title: 'Pyramids, cones and spheres'},
              {draw: cylItems([0, 0], 1.8, 4, {id: 'out', color: 'white', fill: false})},
              {draw: coneItems([0, 0], 1.8, 4, {id: 'cone', color: 'pink', showH: false})}]},
          {say: 'Fill the cone with water and pour it into the cylinder. It fills exactly one third.',
            do: [{fade: 'coneb'}, {draw: [{poly: water(0.03), id: 'water', color: 'blue', fill: true},
              {poly: arc([0, 4 / 3], 1.8, 0.576, 180, 360), open: true, color: 'muted', dashed: true},
              {poly: arc([0, 8 / 3], 1.8, 0.576, 180, 360), open: true, color: 'muted', dashed: true}]},
              {animate: {id: 'water', to: {poly: water(4 / 3)}, dur: 2}, at: 0.9}]},
          {say: 'Three cones fill the cylinder. So the volume of a cone is one third pi r squared h.',
            do: [{animate: {id: 'water', to: {poly: water(4)}, dur: 2.4}}, {math: 'V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h', id: 'vcone'}, {box: 'vcone'}]},
          {say: 'Any pyramid works the same way: one third of the base area, times the height.',
            do: [{math: 'V_{\\text{pyramid}} = \\tfrac{1}{3} \\times \\text{base} \\times h', id: 'vpyr'}]},
          {say: 'That is the perpendicular height, straight up from the centre of the base. Not the slant height, l.',
            do: [{clear: 'figure'}, {draw: coneItems([0, 0], 1.8, 4, {id: 'c2', r: '$r$', h: '$h$', l: '$l$'})},
              {text: 'Use the **perpendicular** height $h$, not the slant height $l$.', tone: 'warn'}]},
          {say: 'Spheres have their own formulas, on the formula sheet: volume four thirds pi r cubed, surface area four pi r squared.',
            do: [{clear: 'figure'}, {draw: sphereItems([0.5, 1.95], 2.2, {r: '$r$'})},
              {math: 'V_{\\text{sphere}} = \\tfrac{4}{3}\\pi r^3', id: 'vs'}, {math: 'A_{\\text{sphere}} = 4\\pi r^2', id: 'as'}]}
        ]
      },
      {
        chapter: 'Surface area',
        layout: 'split',
        figure: {view: [-4.1, 4.1, -2.5, 5.1], equal: true},
        beats: [
          {say: 'For surface area, unfold the solid into a net. Here is a cylinder with radius r and height h.',
            do: [{title: 'Surface area: unfold it'},
              {draw: [...cylItems([0, 0], 1.5, 3.4, {id: 's'}).filter(i => i.id !== 'sk'),   // hidden edge left out so the unroll beat stays within four actions
                {seg: [[0, 3.4], [1.5, 3.4]], id: 'sr', color: 'white', label: '$r$', anchor: 'n', labelAt: 1},
                {label: [1.5, 1.7], text: '$h$', anchor: 'e', id: 'shl', color: 'white'}]}]},
          {say: 'Cut the curved surface straight down and unroll it. It becomes a rectangle.',
            do: [{fade: 'sr'}, {fade: 'shl'}, {fade: 'st'}, {animate: {id: 'sb', to: {poly: NET_BODY}, dur: 2.4}, at: 0.5}]},
          {say: 'The rectangle is h tall, and as long as the circumference, two pi r. So its area is two pi r h.',
            do: [{draw: [{label: [-NW, NH / 2], text: '$h$', anchor: 'w', color: 'white'}, {label: [1.6, NH], text: '$2\\pi r$', anchor: 'n', color: 'white'},
              {label: [0.6, NH / 2], text: '$2\\pi r h$', color: 'white'}]},
              {math: '\\text{curved} = 2\\pi r \\times h = 2\\pi r h', id: 'cur'}]},
          {say: 'A closed cylinder also has two circular ends, each of area pi r squared.',
            do: [{draw: {poly: NET_TOP, color: 'blue', fill: true}},
              {draw: [{poly: NET_BOTTOM, color: 'blue', fill: true}, {label: [-1.8, NH + NR], text: '$\\pi r^2$', color: 'white'},
                {label: [1.8, -NR], text: '$\\pi r^2$', color: 'white'}], at: 1.8},
              {math: '\\text{ends} = 2 \\times \\pi r^2', id: 'ends'}]},
          {say: 'Add every face of the net: two pi r h, plus two pi r squared.',
            do: [{math: 'A = 2\\pi r h + 2\\pi r^2', id: 'acyl', note: 'closed cylinder'}, {box: 'acyl'}]},
          {say: 'A cone’s curved surface is pi r l, where l is the slant height. Add pi r squared for the base.',
            do: [{clear: 'figure'}, {draw: coneItems([0, -0.6], 2, 4.4, {id: 'c3', r: '$r$', l: '$l$', showH: false})},
              {math: 'A_{\\text{cone}} = \\pi r l', id: 'acone', note: '$+\\, \\pi r^2$ for the base'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-2.7, 3.9, -1.3, 4.5], equal: true},
        beats: [
          {say: 'Your turn. A closed cylinder has radius three centimetres and height five centimetres.',
            do: [{title: 'Your turn'}, {text: 'A closed cylinder: radius $3$ cm, height $5$ cm.'},
              {draw: cylItems([0, 0], 1.7, 2.85, {id: 'yt', r: '$3$ cm', h: '$5$ cm'})}]},
          {say: 'Find its total surface area, in terms of pi. Remember both ends.',
            do: [{try: 'Find the total surface area, in terms of $\\pi$.', seconds: 9}]},
          {say: 'Curved surface: two pi times three times five, thirty pi. Ends: two times nine pi, eighteen pi. Total: forty eight pi.',
            do: [{answer: '$2\\pi(3)(5) + 2\\pi(3^2) = 30\\pi + 18\\pi = 48\\pi$ cm²'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-2.8, 3.9, -1.5, 5.3], equal: true},
        beats: [
          {say: 'Exam style. A solid cone has radius five centimetres and perpendicular height twelve centimetres.',
            do: [{title: 'Exam-style'}, {text: '(a) Find the volume, in terms of $\\pi$. (b) Find the total surface area, to 3 s.f.'},
              {draw: coneItems([0, 0], 2, 4.8, {id: 'ex', r: '$5$ cm', h: '$12$ cm'})}]},
          {say: 'Part a. One third, times pi, times five squared, times the perpendicular height, twelve.',
            do: [{math: 'V = \\tfrac{1}{3} \\times \\pi \\times 5^2 \\times 12', id: 'e1'}]},
          {say: 'Twenty five times twelve is three hundred, and a third of that is one hundred. The volume is one hundred pi cubic centimetres.',
            do: [{math: '= \\tfrac{1}{3} \\times 300\\pi = 100\\pi \\text{ cm}^3', id: 'e2'}, {box: 'e2'}]},
          {say: 'Part b needs the slant height, l. The radius, height and slant height make a right-angled triangle.',
            do: [{clear: 'board'}, {text: '(b) Total surface area: first the slant height $l$.'},
              {draw: [{poly: [[0, 0], [2, 0], [0, 4.8]], id: 'tri', color: 'yellow', fill: true}, {label: [1.2, 2.55], text: '$l$', anchor: 'ne', color: 'pink'}]},
              {highlight: 'tri'}]},
          {say: 'By Pythagoras, l squared is twenty five plus one hundred and forty four: one hundred and sixty nine. So l is thirteen.',
            do: [{math: 'l = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13', id: 'e3'}]},
          {say: 'Curved surface: pi times five times thirteen, sixty five pi. Base: pi times five squared, twenty five pi.',
            do: [{math: 'A = \\pi(5)(13) + \\pi(5^2)', id: 'e4'}, {math: '= 65\\pi + 25\\pi', id: 'e5'}]},
          {say: 'Total: ninety pi, which is two hundred and eighty three square centimetres to three significant figures.',
            do: [{math: '= 90\\pi = 282.74\\ldots \\approx 283 \\text{ cm}^2', id: 'e6'}, {box: 'e6'}]},
          {say: 'Never put the slant height, thirteen, into the volume. Volume always uses the perpendicular height.',
            do: [{math: '\\tfrac{1}{3}\\pi \\times 5^2 \\times 13', id: 'bad', note: 'wrong: slant height'}, {strike: 'bad'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.8, 8.2, -0.9, 8.1], equal: true},
        beats: [
          {say: 'To recap. Prisms and cylinders: cross-section area times length. Pyramids and cones: one third of base area times perpendicular height.',
            do: [{title: 'Recap'},
              {draw: [...cuboidItems([0.2, 5], 2.4, 1.7, 2.2, {front: 'yellow'}), {label: [1.4, 5], text: '$V = Al$', anchor: 's', color: 'white'},
                ...cylItems([6, 5], 1.1, 2, {id: 'rc'}), {label: [6, 4.65], text: '$V = \\pi r^2 h$', anchor: 's', color: 'white'},
                ...coneItems([1.8, 0.6], 1.3, 2.6, {id: 'rk', showH: false}), {label: [1.8, 0.18], text: '$V = \\tfrac{1}{3}\\pi r^2 h$', anchor: 's', color: 'white'},
                ...sphereItems([6, 1.7], 1.35, {id: 'rs'}), {label: [6, 0.35], text: '$V = \\tfrac{4}{3}\\pi r^3$', anchor: 's', color: 'white'}]},
              {list: ['Prism, cylinder: $V = Al$', 'Pyramid, cone: $V = \\tfrac{1}{3} \\times \\text{base} \\times h$']}]},
          {say: 'For surface area, add every face of the net. Use the radius, and keep pi until the end.',
            do: [{list: ['Surface area: add every face of the net', 'Use the radius; keep $\\pi$ until the end']}]},
          {say: 'Volume is in cubic units, and area in square units. Now try the practice questions.',
            do: [{text: 'Volume in $\\text{cm}^3$, area in $\\text{cm}^2$. Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
