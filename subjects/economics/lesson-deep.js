/* Go deeper: a fuller explanation for every Cambridge IGCSE Economics 0455 lesson.
   Loaded only when a lesson page opens (site/app.js). Each entry:
   { steps: [paragraphs], chain: [title, [steps of the reasoning, in order]], fig: diagram spec, table: [[head…], [row…], …], ex: [title, text], not: [[Not this, Write this], …], tip }
   Diagrams are drawn by econDeepFigure() below, in the same style as the lesson's other figures. Each is worked out
   from its curves (meet), so a label always sits on the real crossing point. tests/economics-deep.test.mjs checks them. */
window.econDeepFigure = (function () {
  'use strict';
  const C = ['#304eb0', '#a34920', '#087360'];
  const FILL = ['#dbe6f3', '#f6dfd4'], LINE = ['#3d6a99', '#b4532d']; // bar charts: inline styles, so the site theme keeps them apart
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const X0 = 60, X1 = 400, Y0 = 220, Y1 = 30; // plotting box: origin bottom left
  const meet = (a, b) => { // intersection of two straight lines given as [[x1,y1],[x2,y2]]
    const [[x1, y1], [x2, y2]] = a, [[x3, y3], [x4, y4]] = b;
    const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  };
  const atY = (l, y) => { const [[x1, y1], [x2, y2]] = l; return x1 + (y - y1) * (x2 - x1) / (y2 - y1); };
  const axes = (yl, xl) => `<path d="M${X0} ${Y1 - 10}V${Y0}H${X1 + 15}" fill="none" stroke="#394d80" stroke-width="2"/><text x="${X0 - 4}" y="${Y1 - 16}" text-anchor="end">${esc(yl)}</text><text x="${X1 + 15}" y="${Y0 + 22}" text-anchor="end">${esc(xl)}</text><text x="${X0 - 8}" y="${Y0 + 16}" text-anchor="end">0</text>`;
  const line = (l, c, label, dash) => `<path d="M${l[0][0]} ${l[0][1]}L${l[1][0]} ${l[1][1]}" fill="none" stroke="${C[c]}" stroke-width="3"${dash ? ' stroke-dasharray="7 5"' : ''}/><text x="${l[1][0] + 6}" y="${l[1][1] + (l[1][1] < 60 ? 4 : -4)}">${esc(label)}</text>`;
  const guide = ([x, y], px, qx) => `<path d="M${X0} ${y}H${x}V${Y0}" class="graph-guide"/><circle cx="${x}" cy="${y}" r="4"/>${px ? `<text x="${X0 - 6}" y="${y + 4}" text-anchor="end">${esc(px)}</text>` : ''}${qx ? `<text x="${x}" y="${Y0 + 16}" text-anchor="middle">${esc(qx)}</text>` : ''}`;
  const D = [[90, 50], [370, 205]], S = [[90, 205], [370, 50]];
  const wrap = (svg, label, title, caption, h) => `<figure class="econ-fig deep-fig"><svg class="figure" viewBox="0 0 450 ${h || 250}" role="img" aria-label="${esc(label)}">${svg}</svg><figcaption><strong>${esc(title)}</strong><p>${esc(caption)}</p></figcaption></figure>`;
  // axes with room for long titles: the vertical one starts at the left edge, the horizontal one sits below the point labels
  const axes2 = (yl, xl) => `<path d="M${X0} ${Y1 - 6}V${Y0}H${X1 + 15}" fill="none" stroke="#394d80" stroke-width="2"/><text x="4" y="${Y1 - 14}">${esc(yl)}</text><text x="${X1 + 15}" y="${Y0 + 40}" text-anchor="end">${esc(xl)}</text><text x="${X0 - 8}" y="${Y0 + 16}" text-anchor="end">0</text>`;
  const ARROW = '<defs><marker id="deepArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#394d80"/></marker></defs>';
  const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#394d80" stroke-width="1.5" fill="none" marker-end="url(#deepArrow)"/>`;
  const dot = ([x, y], t, dx = 8, dy = -8) => `<circle cx="${x}" cy="${y}" r="4"/>${t ? `<text x="${x + dx}" y="${y + dy}">${esc(t)}</text>` : ''}`;
  const area = (x1, y1, x2, y2, c, t, tx) => `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" style="fill:${c};fill-opacity:.75"/><text x="${tx || (x1 + x2) / 2}" y="${(y1 + y2) / 2 + 5}" text-anchor="middle">${esc(t)}</text>`;
  // a straight line moved n to the right, cut at the edges of the plotting box
  const moved = (l, n) => { const m = l.map(([x, y]) => [x + n, y]), [[x1, y1], [x2, y2]] = m, at = x => [x, y1 + (x - x1) * (y2 - y1) / (x2 - x1)]; return [x1 < 66 ? at(66) : m[0], x2 > 398 ? at(398) : m[1]]; };
  // numeric diagrams: quantity 0 to 120, price $0 to $20
  const nx = q => X0 + q * 2.8, ny = p => Y0 - p * 9;
  const num = l => l.map(([q, p]) => [nx(q), ny(p)]);
  const DRAW = {
    eq: f => { const E = meet(D, S); return axes('Price', 'Quantity') + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe'); },
    dshift: f => {
      const D2 = [[200, 50], [400, 50 + 200 * 155 / 280]]; // D moved 110 to the right, cut at the edge of the box
      const E1 = meet(D, S), E2 = meet(D2, S);
      return axes('Price', 'Quantity') + line(D, 0, 'D₁') + line(D2, 0, 'D₂', true) + line(S, 1, 'S') + guide(E1, 'P₁', 'Q₁') + guide(E2, 'P₂', 'Q₂') +
        `<defs><marker id="deepArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#394d80"/></marker></defs><path d="M${atY(D, 68) + 10} 68H${atY(D2, 68) - 10}" stroke="#394d80" stroke-width="1.5" fill="none" marker-end="url(#deepArrow)"/>`;
    },
    maxp: f => {
      const E = meet(D, S), y = E[1] + 42, qs = atY(S, y), qd = atY(D, y);
      return axes('Price', 'Quantity') + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe') +
        `<path d="M${X0} ${y}H${X1}" stroke="#087360" stroke-width="2.5" fill="none"/><text x="${X1}" y="${y - 6}" text-anchor="end">Max price</text>` +
        `<path d="M${qs} ${y}V${Y0}M${qd} ${y}V${Y0}" class="graph-guide"/><text x="${qs}" y="${Y0 + 16}" text-anchor="middle">Qs</text><text x="${qd}" y="${Y0 + 16}" text-anchor="middle">Qd</text>` +
        `<path d="M${qs} ${y + 16}H${qd}" stroke="#a34920" stroke-width="2" stroke-dasharray="2 3"/><text x="${(qs + qd) / 2 + 34}" y="${y + 32}" text-anchor="middle">shortage</text>`;
    },
    minp: f => {
      const E = meet(D, S), y = E[1] - 42, qs = atY(S, y), qd = atY(D, y);
      return axes('Price', 'Quantity') + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe') +
        `<path d="M${X0} ${y}H${X1}" stroke="#087360" stroke-width="2.5" fill="none"/><text x="${X1}" y="${y + 18}" text-anchor="end">Min price</text>` +
        `<path d="M${qs} ${y}V${Y0}M${qd} ${y}V${Y0}" class="graph-guide"/><text x="${qd}" y="${Y0 + 16}" text-anchor="middle">Qd</text><text x="${qs}" y="${Y0 + 16}" text-anchor="middle">Qs</text>` +
        `<path d="M${qd} ${y - 14}H${qs}" stroke="#a34920" stroke-width="2" stroke-dasharray="2 3"/><text x="${(qs + qd) / 2}" y="${y - 20}" text-anchor="middle">surplus</text>`;
    },
    ped2: f => {
      // two demand curves through the same starting point; the same price rise
      const A = [200, 110], P2 = 70;
      const steep = [[175, 30], [225, 190]], flat = [[90, 70], [360, 165]];
      const fix = (l, ya, yb) => { const [[x1, y1], [x2, y2]] = l, m = (x2 - x1) / (y2 - y1), c = A[0] - m * A[1]; return [[m * ya + c, ya], [m * yb + c, yb]]; };
      const In = fix(steep, 30, 205), El = fix(flat, 62, 165), qi = atY(In, P2), qe = atY(El, P2);
      return axes('Price', 'Quantity') + line(In, 0, 'Inelastic D') + line(El, 1, 'Elastic D') +
        `<path d="M${X0} ${A[1]}H${A[0]}V${Y0}M${X0} ${P2}H${Math.max(qi, qe)}" class="graph-guide"/><circle cx="${A[0]}" cy="${A[1]}" r="4"/><circle cx="${qi}" cy="${P2}" r="4"/><circle cx="${qe}" cy="${P2}" r="4"/>` +
        `<text x="${X0 - 6}" y="${A[1] + 4}" text-anchor="end">P₁</text><text x="${X0 - 6}" y="${P2 + 4}" text-anchor="end">P₂</text>` +
        `<path d="M${qi} ${P2}V${Y0}M${qe} ${P2}V${Y0}" class="graph-guide"/><text x="${qe}" y="${Y0 + 16}" text-anchor="middle">Qe</text><text x="${qi}" y="${Y0 + 16}" text-anchor="middle">Qi</text><text x="${A[0] + 4}" y="${Y0 + 16}">Q₁</text>`;
    },
    // any market with one or both curves shifted: d and s are how far each moves to the right (minus for left)
    mk: f => {
      const D2 = f.d ? moved(D, f.d) : null, S2 = f.s ? moved(S, f.s) : null, E1 = meet(D, S), E2 = meet(D2 || D, S2 || S), p = f.p || ['P₁', 'P₂'];
      const push = (l, n, right) => { const y = right ? 190 : 68, x = atY(l, y); return arrow(x + (n > 0 ? 10 : -10), y, x + n + (n > 0 ? -10 : 10), y); };
      return ARROW + axes2(f.y || 'Price', f.x || 'Quantity') + line(D, 0, D2 ? 'D₁' : 'D') + (D2 ? line(D2, 0, 'D₂', true) : '') + line(S, 1, S2 ? 'S₁' : 'S') + (S2 ? line(S2, 1, 'S₂', true) : '') +
        (D2 ? push(D, f.d, f.d < 0) : '') + (S2 ? push(S, f.s, f.s > 0) : '') + guide(E1, p[0], 'Q₁') + guide(E2, p[1], 'Q₂');
    },
    gaps: f => {
      const E = meet(D, S), hi = E[1] - 42, lo = E[1] + 42, gap = (y, a, b) => `<path d="M${X0} ${y}H${Math.max(a, b)}M${a} ${y}V${Y0}M${b} ${y}V${Y0}" class="graph-guide"/><path d="M${a} ${y}H${b}" stroke="#087360" stroke-width="3" fill="none"/>`;
      return axes2('Price', 'Quantity') + gap(hi, atY(D, hi), atY(S, hi)) + gap(lo, atY(S, lo), atY(D, lo)) + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe') +
        `<text x="${X0 - 6}" y="${hi + 4}" text-anchor="end">P₂</text><text x="${X0 - 6}" y="${lo + 4}" text-anchor="end">P₁</text><text x="${E[0]}" y="${hi - 9}" text-anchor="middle">surplus</text><text x="${E[0]}" y="${lo + 19}" text-anchor="middle" style="paint-order:stroke;stroke:#fcfefb;stroke-width:5px;stroke-linejoin:round">shortage</text>`;
    },
    pes2: f => {
      const D2 = moved(D, 90), E = meet(D, S), In = [[E[0] - 28, E[1] + 84], [E[0] + 27, E[1] - 81]], El = [[E[0] - 150, E[1] + 50], [E[0] + 111, E[1] - 37]], A = meet(D2, El), B = meet(D2, In);
      return ARROW + axes2('Price', 'Quantity') + line(D, 0, 'D₁') + line(D2, 0, 'D₂', true) + line(In, 1, 'Inelastic S') + line(El, 2, 'Elastic S') + arrow(atY(D, 68) + 10, 68, atY(D, 68) + 80, 68) + guide(E, 'P₁', 'Q₁') +
        `<path d="M${X0} ${A[1]}H${A[0]}V${Y0}M${X0} ${B[1]}H${B[0]}V${Y0}" class="graph-guide"/>` + dot(A, 'A', 6, 20) + dot(B, 'B', 8, -4);
    },
    // demand Q = 120 − 5P; supply Q = 10P; a tax of $6 a unit
    tax: f => {
      const d = num([[20, 20], [100, 4]]), s = num([[20, 2], [105, 10.5]]), st = num([[20, 8], [105, 16.5]]), E1 = meet(d, s), E2 = meet(d, st), low = ny(6);
      return axes2('Price', 'Quantity') + area(X0, E2[1], E2[0], E1[1], '#f6dfd4', '$240', X0 + 27) + area(X0, E1[1], E2[0], low, '#dbe6f3', '$120', X0 + 27) + line(d, 0, 'D') + line(s, 1, 'S') + line(st, 1, 'S + tax', true) + guide(E1, '$8', '80') + guide(E2, '$12', '60') +
        `<path d="M${X0} ${low}H${E2[0]}" class="graph-guide"/>` + dot([E2[0], low]) + `<text x="${X0 - 6}" y="${low + 9}" text-anchor="end">$6</text>`;
    },
    // demand Q = 120 − 5P; price rises from $8 to $12
    rev: f => {
      const d = num([[20, 20], [100, 4]]), a = [nx(80), ny(8)], b = [nx(60), ny(12)];
      return axes2('Price', 'Quantity') + area(X0, b[1], b[0], a[1], '#d3ead8', '+$240') + area(X0, a[1], b[0], Y0, '#eef1f0', '$480') + area(b[0], a[1], a[0], Y0, '#f6dfd4', '−$160') + line(d, 0, 'D') + guide(a, '$8', '80') + guide(b, '$12', '60');
    },
    // the curve is a quarter ellipse meeting each axis at 100; shift: how many times further out it meets each axis
    ppc: f => {
      const x = v => X0 + v * 2.5, y = v => Y0 - v * 1.55, sh = f.shift;
      const curve = (a, b, dash) => { let d = ''; for (let i = 0; i <= 40; i++) { const t = Math.PI / 2 * i / 40; d += `${i ? 'L' : 'M'}${x(a * Math.sin(t)).toFixed(1)} ${y(b * Math.cos(t)).toFixed(1)}`; } return `<path d="${d}" fill="none" stroke="${C[dash ? 1 : 0]}" stroke-width="3"${dash ? ' stroke-dasharray="7 5"' : ''}/>`; };
      const at = (a, b) => [x(a * .94), y(b * Math.sqrt(1 - .94 * .94))], pts = (f.pts || []).map(p => [x(p[0]), y(p[1])]), g = f.guides || [];
      const L1 = at(100, 100), L2 = sh && at(100 * sh[0], 100 * sh[1]);
      return ARROW + axes2(f.y, f.x) + curve(100, 100) + (sh ? curve(100 * sh[0], 100 * sh[1], true) + `<text x="${L1[0] - 8}" y="${L1[1] + 10}" text-anchor="end">PPC₁</text><text x="${L2[0] + 8}" y="${L2[1]}">PPC₂</text>` : `<text x="${L1[0] + 8}" y="${L1[1]}">PPC</text>`) +
        g.map(i => guide(pts[i], String(f.pts[i][1]), String(f.pts[i][0]))).join('') + (f.arrow ? arrow(pts[0][0] + 5, pts[0][1] - 7, pts[1][0] - 4, pts[1][1] + 8) : '') + pts.map((p, i) => f.arrow && !i ? dot(p, f.pts[i][2], 6, 18) : dot(p, f.pts[i][2])).join('');
    },
    rates: f => axes2('% of income paid in tax', 'Income') + line([[80, 185], [310, 60]], 0, 'Progressive') + line([[80, 125], [310, 125]], 2, 'Proportional') + line([[80, 65], [310, 190]], 1, 'Regressive'),
    // % of the population in each ten-year age group, one side (each side adds to 50)
    pyr: f => {
      const P = [[120, 'Young', [14, 11, 9, 6, 4, 3, 2, .8, .2]], [335, 'Ageing', [4.5, 5, 5.5, 6, 7, 7, 6.5, 5, 3.5]]], bar = (x, w, i, c) => `<rect x="${x}" y="${204 - i * 18}" width="${w}" height="16" style="fill:${FILL[c]};stroke:${LINE[c]};stroke-width:1.5"/>`;
      return P.map(([cx, name, v]) => `<text x="${cx}" y="24" text-anchor="middle">${name}</text>` + v.map((n, i) => bar(cx - n * 6.2 - 1, n * 6.2, i, 0) + bar(cx + 1, n * 6.2, i, 1)).join('') + `<text x="${cx - 6}" y="242" text-anchor="end">Males</text><text x="${cx + 6}" y="242">Females</text>`).join('') +
        [['0–9', 0], ['40–49', 4], ['80+', 8]].map(([t, i]) => `<text x="236" y="${204 - i * 18 + 13}" text-anchor="middle">${t}</text>`).join('');
    },
    social: f => {
      const [priv, ext] = f.v, w = f.w || ['Private cost', 'External cost', 'Social cost'], max = (priv + ext) * 1.15, h = v => (Y0 - Y1) * v / max;
      const bar = (x, parts, label) => { let y = Y0; return parts.map(([v, c, t]) => { y -= h(v); return `<rect x="${x}" y="${y}" width="90" height="${h(v)}" style="fill:${FILL[c]};stroke:${LINE[c]};stroke-width:2"/><text x="${x + 45}" y="${y + h(v) / 2 + 4}" text-anchor="middle">${esc(t)}</text>`; }).join('') + `<text x="${x + 45}" y="${Y0 + 18}" text-anchor="middle">${esc(label)}</text>`; };
      return `<path d="M${X0} ${Y1 - 10}V${Y0}H${X1 + 15}" fill="none" stroke="#394d80" stroke-width="2"/><text x="${X0 + 6}" y="${Y1 - 12}">${esc(f.unit)}</text>` +
        bar(95, [[priv, 0, '$' + priv]], w[0]) + bar(215, [[ext, 1, '$' + ext]], w[1]) + bar(335, [[priv, 0, '$' + priv], [ext, 1, '$' + ext]], w[2]) +
        `<text x="${335 + 45}" y="${Y0 - h(priv + ext) - 8}" text-anchor="middle">= $${priv + ext}</text>`;
    }
  };
  const TALL = { mk: 270, gaps: 270, pes2: 270, tax: 270, rev: 270, ppc: 270, rates: 270 };
  return f => DRAW[f.k] ? wrap(DRAW[f.k](f), f.label || f.caption, f.title, f.caption, TALL[f.k]) : '';
})();

window.lessonDeep = {
  /* ---------------- 1 The basic economic problem ---------------- */
  2864: {
    steps: [
      'Scarcity is not the same as poverty or a shortage. A shortage is temporary: at the current price, buyers want more than sellers offer, and a higher price can remove it. Scarcity never goes away, because wants keep growing (people who own a phone want a better one) while land, labour, capital and enterprise are limited at any moment. Rich countries face scarcity too.',
      'Scarcity leads to the rest of the course. Because resources are limited, every use of them rules out another use, so every choice has an opportunity cost, and every economy needs some way to decide what to produce, how to produce it and for whom.'
    ],
    chain: ['From scarcity to opportunity cost', ['Resources (land, labour, capital, enterprise) are limited, but wants are unlimited.', 'So not every want can be satisfied: this is scarcity.', 'So consumers, workers, firms and governments must choose which wants to satisfy.', 'Each choice uses resources that could have been used in another way.', 'So the next best alternative is given up: every choice has an opportunity cost.']],
    table: [['', 'Economic good', 'Free good'], ['Uses scarce resources?', 'Yes', 'No'], ['Opportunity cost', 'Yes: something else is given up', 'None'], ['Price', 'Usually has one, though a government may supply it free to users', 'None'], ['Example', 'Bottled water, a school place, a road', 'Sunlight, air in an open space, sea water at the beach']],
    ex: ['Is a “free” school lunch a free good?', 'A government gives pupils a free lunch. The lunch is free to the pupils, but it uses food, cooks and kitchens that could have produced something else, such as more nurses or better roads. It has an opportunity cost, so it is an economic good. “Free to the user” and “free good” are different ideas.'],
    not: [['Scarcity means that a product has run out.', 'Scarcity means that resources are limited while wants are unlimited, so choices must be made. It affects every economy all the time.'], ['Only poor people face scarcity.', 'Everyone faces scarcity. A rich person has limited time, and a rich government still cannot pay for every project it wants.']],
    tip: 'For “define the basic economic problem”, give both halves: limited resources and unlimited wants. One half on its own is not a full definition.'
  },
  2868: {
    steps: [
      'Because resources are scarce, every economy answers three questions. What to produce: which goods and services, and how much of each. How to produce: the mix of labour and capital, and the method. For whom to produce: who receives the output. The answers are linked. If a country decides to produce more healthcare, it must also decide whether to use more nurses or more equipment, and whether patients pay or are treated free.',
      'Different economic systems answer the questions in different ways. In a market system, consumers’ spending decides what is made, firms choose the lowest-cost method because they want profit, and output goes to those willing and able to pay. Where the government decides, it can provide services that people need but could not afford, though it may misjudge what consumers want.'
    ],
    table: [['Question', 'Decided by the market', 'Decided by the government'], ['What to produce?', 'Products that consumers buy and firms can sell at a profit', 'Products the government believes society needs'], ['How to produce?', 'The method with the lowest cost per unit', 'A method that may also protect jobs or the environment'], ['For whom to produce?', 'People willing and able to pay the price', 'People chosen by need, age or income']],
    ex: ['One decision, three questions', 'A city has $60 million to improve transport. What: a tram line or 200 new buses? How: a tram uses more capital, while buses need more drivers (labour). For whom: a line through the business district helps commuters, while buses to outer areas help low-income households without cars. Choosing the tram means the buses are the opportunity cost.'],
    not: [['“For whom to produce” means which firm makes the product.', '“For whom to produce” means who receives the goods and services once they are made.'], ['“How to produce” means how much to produce.', '“How to produce” is about the method and the mix of factors, such as labour-intensive or capital-intensive. The quantity belongs to “what to produce”.']],
    tip: 'If you are given a real decision, sort it under the three questions first. It shows you which part of the basic economic problem the question is about.'
  },
  2869: {
    steps: [
      'Each factor earns a reward because someone has to be persuaded to supply it. Landowners earn rent, workers earn wages, the owners of capital earn interest and entrepreneurs earn profit. A higher reward usually attracts more of the factor: better pay, for example, brings more people into an occupation.',
      'Output depends on both the quantity and the quality of factors. Quantity means how much there is: more workers after immigration, or more machines after investment. Quality means how productive each unit is: better educated workers, more fertile soil, newer technology. A country can raise its output through either, which is why this topic links to productivity, economic growth and shifts of the PPC.'
    ],
    table: [['Factor', 'Reward', 'What can raise its quantity', 'What can raise its quality'], ['Land', 'Rent', 'Reclaiming land, discovering minerals', 'Fertiliser, irrigation'], ['Labour', 'Wages', 'Immigration, a higher retirement age, more women in paid work', 'Education, training, better healthcare'], ['Capital', 'Interest', 'Investment greater than wear and tear', 'New technology'], ['Enterprise', 'Profit', 'Lower taxes on profit, easier access to loans', 'Business education, experience']],
    ex: ['Sorting a bakery’s resources', 'A bakery uses flour, an oven, two bakers, a rented shop site and an owner who risked her savings. The bakers are labour. The oven is capital, because it was made in order to help make other goods. The site and the wheat that grew for the flour come from land. The owner, who organises everything and bears the risk, is enterprise.'],
    not: [['Capital means money.', 'In factors of production, capital means goods made to produce other goods and services, such as machines, tools and buildings. Money can buy capital but does not produce anything itself.'], ['The reward for enterprise is wages.', 'The reward for enterprise is profit. An entrepreneur earns it only if revenue is greater than cost, so it is the reward for taking risk.']],
    tip: 'Learn the four rewards as pairs (land and rent, labour and wages, capital and interest, enterprise and profit). “Quantity” and “quality” questions need two different causes, not the same one twice.'
  },
  2870: {
    steps: [
      'Opportunity cost is the next best alternative given up, not everything that was given up. You can only use the resource once, so only the best of the rejected options is truly lost. To find it, list the options, rank them, and take the one just below your choice.',
      'It explains behaviour. Suppose the wage for a weekend job rises. The cost of spending Saturday relaxing is now higher, because more pay is given up, so some people choose to work more. Firms reason in the same way: a farmer switches fields from wheat to maize when the profit given up by staying with wheat becomes too large.'
    ],
    chain: ['Why a government’s choice has an opportunity cost', ['A government has a limited budget of tax revenue.', 'It spends $500 million on a new airport.', 'The same land, workers and money cannot also be used for a hospital, the next best project.', 'So the opportunity cost of the airport is the healthcare the hospital would have provided.', 'The airport is a good choice only if its benefits are greater than the benefits given up.']],
    ex: ['Opportunity cost for a firm', 'A workshop can use this month to make 40 tables (profit $30 each), 100 chairs (profit $11 each) or 60 shelves (profit $15 each). Tables earn 40 × $30 = $1,200, chairs 100 × $11 = $1,100 and shelves 60 × $15 = $900. The firm chooses tables. The opportunity cost is the $1,100 profit from chairs, the next best option. It is not $2,000, because the workshop could not have made both chairs and shelves.'],
    not: [['The opportunity cost of buying a $20 book is $20.', 'The opportunity cost is the next best thing the $20 could have bought, such as a cinema visit.'], ['The opportunity cost is all the other options added together.', 'It is only the next best alternative, because only one of the other options could have been chosen.']],
    tip: 'When a question gives a context, name the specific alternative: “the opportunity cost of the airport is the hospital that could have been built”. The definition alone does not apply it.'
  },
  2871: {
    steps: [
      'A PPC shows the maximum combinations of two products an economy can make when all its resources are used fully and efficiently. It is really a picture of scarcity: the area beyond it cannot be reached with today’s resources and technology.',
      'The PPC slopes down because resources used for one product cannot be used for the other. It is usually drawn bowed outwards because resources are not equally good at everything. The first workers moved from clothing to farming may be natural farmers, so little clothing is lost. Later, skilled tailors have to be moved, so each extra unit of food costs more clothing than the last.',
      'Read a point by asking what happens to resources there. On the curve: fully used, so more of one product means less of the other. Inside: some workers or machines are idle or badly used, so output of both can rise. Outside: not possible yet.'
    ],
    fig: { k: 'ppc', x: 'Food', y: 'Clothing', pts: [[60, 80, 'A'], [80, 60, 'B'], [40, 40, 'U']], guides: [0, 1], title: 'Reading a PPC', caption: 'Moving along the curve from A to B gives 20 more units of food (60 to 80) but costs 20 units of clothing (80 to 60): that is the opportunity cost. At U, inside the curve, resources are unemployed or used inefficiently.' },
    ex: ['Using the diagram', 'At A the economy makes 60 food and 80 clothing. It decides to make 80 food, so it moves to B and clothing falls to 60. The opportunity cost of the extra 20 food is 20 clothing. If the economy were at U (40 food, 40 clothing), it could move towards A and gain more of both, with no opportunity cost, by putting unemployed workers back to work.'],
    not: [['A point inside the PPC cannot be reached.', 'A point inside the PPC can be reached, but it wastes resources. A point outside cannot be reached with current resources.'], ['The PPC shows how much of each product people want.', 'The PPC shows how much the economy can produce at most. It says nothing about what consumers want or what prices are.']],
    tip: 'Label both axes with products (or “capital goods” and “consumer goods”), start the curve on one axis and finish on the other, and mark any point you mention in your answer.'
  },
  2872: {
    steps: [
      'A movement along the PPC means resources are moved from one product to the other. The economy’s capacity has not changed, so there is always an opportunity cost. A shift means capacity itself has changed, so more (or less) of the products can be made in total.',
      'To decide which one it is, ask what changed. If only the choice of what to make changed, it is a movement. If the quantity or quality of resources, or technology, changed, it is a shift. Bringing unemployed workers into work is neither: the point moves from inside the curve towards it, and the curve stays where it is.',
      'A shift does not have to be parallel. If better farm machinery only helps food production, the PPC moves out along the food axis while the maximum output of clothing stays the same.'
    ],
    fig: { k: 'ppc', x: 'Food', y: 'Clothing', shift: [1.3, 1], title: 'Better farm technology', caption: 'New farm machinery raises the maximum output of food, so the curve pivots outwards along the food axis. The maximum output of clothing is unchanged.' },
    table: [['Food', 'Clothing', 'Clothing given up for 20 more food'], ['0', '90', '–'], ['20', '80', '10'], ['40', '60', '20'], ['60', '30', '30']],
    ex: ['Reading the table', 'Moving from 0 to 20 food costs 90 − 80 = 10 clothing. Moving from 40 to 60 food costs 60 − 30 = 30 clothing. The opportunity cost of food rises as more is made, because resources less suited to farming have to be used. That is why the PPC is bowed outwards.'],
    not: [['A fall in unemployment shifts the PPC to the right.', 'A fall in unemployment moves the economy from a point inside the PPC towards the curve. The curve shifts right only if there are more or better resources, or better technology.'], ['Making more capital goods and fewer consumer goods shifts the PPC straight away.', 'It is a movement along the PPC today. Later, the extra capital goods raise productive capacity, so the PPC shifts outwards in the future.']],
    tip: 'Give a cause that matches the shift: “immigration of skilled workers raises the quantity and quality of labour, so the maximum output rises and the PPC shifts right.” Naming only “growth” does not explain it.'
  },

  /* ---------------- 2 The allocation of resources ---------------- */
  2874: {
    steps: [
      'Demand needs both parts of the phrase “willing and able”. A student who would love a $900 phone but has $50 is willing but not able, so she adds nothing to demand.',
      'The demand curve slopes down for two linked reasons. When the price falls, people’s incomes stretch further, so some can now afford the product or buy more of it. The product also becomes better value than its substitutes, so some buyers switch to it. Both raise quantity demanded.',
      'Market demand is the sum of what every buyer wants at the same price. Always add across at one price. Never add the prices.'
    ],
    table: [['Price of a smoothie', 'Ana buys', 'Ben buys', 'Market demand'], ['$5', '2', '1', '3'], ['$4', '3', '2', '5'], ['$3', '5', '4', '9']],
    chain: ['Why quantity demanded rises when price falls', ['The price of smoothies falls from $5 to $3.', 'Each buyer’s income now buys more, so smoothies are more affordable.', 'Smoothies are also cheaper compared with juice and coffee, so some buyers switch.', 'So quantity demanded extends from 3 to 9: a movement down the demand curve.']],
    ex: ['Plotting market demand', 'From the table, plot price on the vertical axis and market quantity on the horizontal axis: (3, $5), (5, $4) and (9, $3). Join the points for the market demand curve. If a third buyer who always wants 2 smoothies joins, the points become 5, 7 and 11: demand is higher at every price, so the whole curve shifts right.'],
    not: [['Demand is how much people want a product.', 'Demand is the quantity buyers are willing and able to buy at each price over a period of time.'], ['Market demand at $4 is Ana’s 3 at $4 plus Ben’s 4 at $3, so 7.', 'Add quantities at the same price: at $4, 3 + 2 = 5.']],
    tip: 'In a definition of demand, “willing and able” is what examiners look for. “Want” is not enough.'
  },
  2875: {
    steps: [
      'Only one thing causes a movement along a demand curve: a change in the product’s own price. Everything else shifts the whole curve, because people now want a different quantity at every price.',
      'For each shift, give the reason in terms of buyers. “Income rises” is a cause, but the answer needs the next step: “so consumers can afford more of a normal good at each price, so demand increases and the curve shifts right”. For an inferior good, such as the cheapest instant noodles, the same rise in income shifts demand left, because people trade up to something better.'
    ],
    table: [['What changes', 'Example', 'Demand for the product'], ['Income rises, normal good', 'Restaurant meals', 'Shifts right'], ['Income rises, inferior good', 'Cheapest instant noodles', 'Shifts left'], ['Price of a substitute rises', 'Tea, when coffee gets dearer', 'Shifts right'], ['Price of a complement rises', 'Printers, when ink gets dearer', 'Shifts left'], ['Successful advertising', 'Trainers', 'Shifts right'], ['Population ages', 'Hearing aids', 'Shifts right']],
    ex: ['Substitute or complement?', 'The price of train tickets rises by 20%. Demand for coach travel rises, because coaches are a substitute and some passengers switch: coach demand shifts right. Demand for parking at railway stations falls, because it is used together with train travel: parking demand shifts left. For train tickets themselves, there is no shift, only a contraction along the curve, because it is their own price that changed.'],
    not: [['The price of coffee rises, so the demand for coffee falls.', 'The price of coffee rises, so the quantity demanded of coffee contracts: a movement up the demand curve. Demand for tea, a substitute, increases.'], ['Demand shifts up because price has gone up.', 'Demand shifts right (an increase) or left (a decrease) when something other than the product’s own price changes.']],
    tip: 'Test yourself with one question: “Would people buy a different amount even if the price stayed the same?” If yes, the curve shifts. If the price itself changed, move along the curve.'
  },
  2876: {
    steps: [
      'Supply is the quantity producers are willing and able to sell at each price over a period of time. It is not the same as output or stock: a farmer with a full barn who refuses to sell at today’s low price is adding stock, not supply.',
      'The curve slopes up because profit is the motive. Making extra units often costs more, for example because workers are paid overtime. A higher price covers that extra cost, so existing firms make more, and firms that could not make a profit before can now join the market.'
    ],
    table: [['Price per box of eggs', 'Farm A', 'Farm B', 'Market supply'], ['$2', '20', '0', '20'], ['$3', '35', '25', '60'], ['$4', '50', '45', '95']],
    chain: ['Why quantity supplied rises when price rises', ['The price of eggs rises from $2 to $3.', 'Each box now earns more profit, if costs have not changed.', 'So Farm A has an incentive to produce more, even if extra boxes cost more to make.', 'Farm B can now cover its costs, so it starts to supply eggs.', 'So quantity supplied extends from 20 to 60 boxes: a movement up the supply curve.']],
    ex: ['Reading the schedule', 'At $2 only Farm A supplies: 20 + 0 = 20 boxes. At $4 market supply is 50 + 45 = 95 boxes. Between $3 and $4, market supply rises by 35 boxes, 15 from Farm A and 20 from Farm B. Plot price on the vertical axis and quantity on the horizontal axis, and the market curve slopes up from left to right.'],
    not: [['Supply is the total amount of a product that exists.', 'Supply is the quantity producers are willing and able to sell at each price over a period of time.'], ['Supply rises because demand rises.', 'Higher demand raises the price, and the higher price causes quantity supplied to extend. The supply curve itself does not move.']],
    tip: 'To explain the upward slope, use the word profit: “a higher price makes production more profitable, so firms have an incentive to supply more”.'
  },
  2877: {
    steps: [
      'A change in the product’s own price moves the market along the supply curve. The curve itself shifts when something changes how much firms are willing and able to sell at the same price. Nearly always, that something is the cost of production.',
      'So the reasoning usually runs through costs. If costs per unit fall, each unit is more profitable at the old price, so firms offer more: supply shifts right. If costs rise, supply shifts left. A few causes work directly on output instead: weather, disease, disasters, and the number of firms in the market.'
    ],
    table: [['What changes', 'Effect on firms', 'Supply curve'], ['Wages or raw materials get dearer', 'Cost per unit rises', 'Shifts left'], ['Better technology', 'Cost per unit falls', 'Shifts right'], ['An indirect tax', 'Adds to the cost of each unit', 'Shifts left'], ['A subsidy', 'Cuts the cost of each unit', 'Shifts right'], ['Good growing weather', 'Larger harvest', 'Shifts right'], ['Firms leave the industry', 'Fewer sellers', 'Shifts left']],
    chain: ['A rise in the price of cotton and the market for T-shirts', ['Cotton is a raw material for T-shirts, so dearer cotton raises the cost of making each shirt.', 'At the same selling price, each shirt now earns less profit.', 'So firms are willing to supply fewer shirts at every price, and some leave the market.', 'So supply decreases: the supply curve shifts left.', 'With demand unchanged, the price of T-shirts rises and the quantity sold falls.']],
    ex: ['Which market is it?', 'Frost destroys a third of the orange crop. In the market for oranges, supply shifts left. In the market for orange juice, oranges are a cost of production, so juice supply also shifts left. In the market for apple juice, a substitute, it is demand that changes: it shifts right as buyers switch from dearer orange juice. One event can shift different curves in different markets.'],
    not: [['A subsidy increases demand because the product is cheaper.', 'A subsidy lowers firms’ costs, so supply shifts right. Price then falls, and quantity demanded extends along the same demand curve.'], ['Supply falls, so the curve shifts down.', 'A fall in supply shifts the curve to the left: less is offered at every price.']],
    tip: 'Think “left or right”, never “up or down”. A supply curve that moves right has also moved lower on the page, which is easy to misread as a fall.'
  },
  2879: {
    steps: [
      'Equilibrium is a price that nobody has a reason to change. Every buyer willing to pay it can find a seller, and every seller willing to accept it can find a buyer.',
      'Away from equilibrium, one side of the market is left unhappy, and its response moves the price. If the price is too high, sellers are left with unsold stock and cut prices. If it is too low, buyers compete for too few goods and sellers find they can charge more. Each step changes both sides at once: as the price rises, quantity supplied extends while quantity demanded contracts, so the gap closes from both directions.'
    ],
    fig: { k: 'gaps', title: 'Disequilibrium on both sides', caption: 'Above the equilibrium price Pe, at P₂, quantity supplied is greater than quantity demanded: a surplus. Below it, at P₁, quantity demanded is greater than quantity supplied: a shortage. Both push the price back to Pe.' },
    chain: ['How a shortage removes itself', ['The price is below equilibrium, so quantity demanded is greater than quantity supplied: there is a shortage.', 'Buyers compete for the limited goods and shelves empty, so sellers can raise the price.', 'The higher price makes production more profitable, so quantity supplied extends.', 'At the same time some buyers drop out, so quantity demanded contracts.', 'The price stops rising when the two are equal: the market is back in equilibrium.']],
    ex: ['From a schedule to a decision', 'At $10 a ticket, 900 people want seats and the theatre offers 500: a shortage of 400. At $16, 500 want seats and 700 are offered: a surplus of 200. At $14, 600 are wanted and 600 are offered, so $14 is the equilibrium. If the theatre keeps the price at $10, expect queues and people reselling tickets for more than $10.'],
    not: [['When there is a shortage, demand falls until the market clears.', 'When there is a shortage, the price rises, so quantity demanded contracts and quantity supplied extends until they are equal. Neither curve shifts.'], ['A surplus means demand is low.', 'A surplus means that quantity supplied is greater than quantity demanded at the current price, because the price is above equilibrium.']],
    tip: 'On a diagram, show a shortage or surplus as a horizontal gap between the two curves at the given price, never as a vertical one.'
  },
  2880: {
    steps: [
      'Every price question can be answered in the same four moves. Which market is it? Which curve shifts, and why? Is there a shortage or a surplus at the old price? What happens to the equilibrium price and quantity?',
      'Learn the pattern rather than four separate facts. When demand shifts, price and quantity move in the same direction. When supply shifts, they move in opposite directions. So if a question tells you that price rose and quantity fell, the cause must be a fall in supply.',
      'When both curves shift, one result is certain and the other depends on which shift is larger. If demand and supply both increase, quantity certainly rises, but price may rise, fall or stay the same.'
    ],
    fig: { k: 'mk', d: 90, s: 90, p: ['P₁', ''], title: 'Demand and supply both increase', caption: 'Demand and supply both shift right by the same amount, so quantity rises from Q₁ to Q₂ and price stays at P₁. If demand rose by more than supply, price would rise. If supply rose by more, price would fall.' },
    table: [['Change', 'At the old price', 'Price', 'Quantity'], ['Demand rises', 'Shortage', 'Rises', 'Rises'], ['Demand falls', 'Surplus', 'Falls', 'Falls'], ['Supply rises', 'Surplus', 'Falls', 'Rises'], ['Supply falls', 'Shortage', 'Rises', 'Falls']],
    ex: ['The market for electric cars', 'Battery costs fall and, at the same time, more people want electric cars. Cheaper batteries cut costs, so supply shifts right, which lowers price. Greater popularity shifts demand right, which raises price. Both changes raise the quantity sold, so sales certainly increase. If the fall in battery costs is the larger change, the price of electric cars falls as well.'],
    not: [['Supply falls, so price rises, so demand falls.', 'Supply falls, so price rises, so quantity demanded contracts along the same demand curve. Demand itself has not changed.'], ['Price rises, so supply shifts right again and the price goes back down.', 'A higher price only extends quantity supplied along the curve. That movement is already part of the new equilibrium.']],
    tip: 'Draw the first equilibrium, then the shifted curve with an arrow, then the new equilibrium. Label them P₁, Q₁ and P₂, Q₂, and use those labels in your sentences.'
  },
  2881: {
    steps: [
      'Percentages are used because raw numbers cannot be compared. Losing 100 sales is serious for a car dealer and nothing for a rice seller. Always divide each change by its starting value.',
      'Each cause of elasticity comes back to one question: how easily can buyers do without the product or switch? Close substitutes make switching easy, so demand is elastic. Necessities and habits make it hard, so demand is inelastic. When a product takes a tiny share of income, as salt does, few people react to a price rise. Over time buyers find alternatives, so demand becomes more elastic.',
      'How widely the product is defined matters too. Demand for food is very inelastic, because nothing replaces it. Demand for one brand of crisps is elastic, because the next brand is on the same shelf.'
    ],
    table: [['PED (ignoring the minus sign)', 'Name', 'If price rises by 10%, quantity demanded'], ['0', 'Perfectly inelastic', 'Does not change'], ['Between 0 and 1', 'Inelastic', 'Falls by less than 10%'], ['1', 'Unitary', 'Falls by exactly 10%'], ['More than 1', 'Elastic', 'Falls by more than 10%'], ['Infinite', 'Perfectly elastic', 'Falls to zero']],
    ex: ['Calculating PED step by step', 'The price of a sandwich rises from $2.00 to $2.50 and sales fall from 800 to 640 a week. % change in quantity = (640 − 800) ÷ 800 × 100 = −20%. % change in price = (2.50 − 2.00) ÷ 2.00 × 100 = +25%. PED = −20 ÷ 25 = −0.8. The size, 0.8, is less than 1, so demand is price inelastic: quantity changed by a smaller percentage than price.'],
    not: [['PED = % change in price ÷ % change in quantity demanded.', 'PED = % change in quantity demanded ÷ % change in price. Quantity goes on top, because we measure how quantity responds.'], ['PED is −0.8, so demand is elastic because the number is negative.', 'Ignore the minus sign when you classify. 0.8 is less than 1, so demand is inelastic.']],
    tip: 'If you are asked why demand for a product is elastic or inelastic, apply a cause to that product: “insulin has no close substitute, so patients keep buying it when its price rises”.'
  },
  2882: {
    steps: [
      'A price rise pulls revenue in two directions. The firm gains extra money on every unit it still sells, and loses all the money from the units it no longer sells. Elasticity tells you which effect is bigger.',
      'When demand is inelastic, few sales are lost, so the gain wins and revenue rises. When demand is elastic, many sales are lost, so the loss wins and revenue falls. When PED is exactly 1, the two effects cancel out. For a price cut, the results are the other way round.'
    ],
    fig: { k: 'rev', title: 'A price rise with inelastic demand', caption: 'Price rises from $8 to $12 and quantity demanded falls from 80 to 60. The firm gains $4 × 60 = $240 on the units it still sells and loses $8 × 20 = $160 on the units it no longer sells. Revenue rises from $640 to $720.' },
    table: [['', 'Price rises', 'Price falls'], ['Demand is elastic', 'Revenue falls', 'Revenue rises'], ['Demand is unitary', 'No change', 'No change'], ['Demand is inelastic', 'Revenue rises', 'Revenue falls']],
    ex: ['Two groups of passengers', 'A bus company sells 1,000 commuter trips and 1,000 weekend trips a day at $2, so each earns $2,000. It considers a 10% rise to $2.20. Commuters have PED −0.4, so trips fall 4% to 960 and revenue is 960 × $2.20 = $2,112: a rise. Weekend travellers have PED −1.6, so trips fall 16% to 840 and revenue is 840 × $2.20 = $1,848: a fall. The company should raise commuter fares, but not weekend fares.'],
    not: [['Demand is inelastic, so a price rise does not affect sales.', 'Sales still fall, but by a smaller percentage than price rises, so revenue increases.'], ['Revenue rises, so profit must rise.', 'Profit also depends on costs. After a price rise with inelastic demand, less is produced, so total cost is likely to fall and profit is likely to rise. After a price cut, revenue may rise while costs rise by more.']],
    tip: 'Prove your answer with numbers when you can. Calculate revenue before (P × Q) and after (P × Q) and state the difference.'
  },
  2884: {
    steps: [
      'PES asks how quickly and easily firms can raise output when the price rises. If they can, supply is elastic. If something holds them back, supply is inelastic.',
      'Look for what holds them back. A crop takes months to grow, so farmers cannot respond this week. A factory already working at full capacity needs new machines first. Goods that spoil cannot be stored and released later. In contrast, a firm with spare machines, workers who can be moved between products, and a warehouse of stock can respond almost at once.',
      'PES decides whether a rise in demand shows up mainly as higher prices or mainly as more output. With inelastic supply, price jumps and quantity hardly changes. That is why the prices of fresh food and city-centre housing can move so sharply.'
    ],
    fig: { k: 'pes2', title: 'The same rise in demand, two supplies', caption: 'Demand rises from D₁ to D₂. With elastic supply, the market moves to A: a small rise in price and a large rise in quantity. With inelastic supply, it moves to B: a large rise in price and a small rise in quantity.' },
    ex: ['Calculating and explaining PES', 'The price of strawberries rises from $4 to $5 a kilogram and quantity supplied rises from 2,000 kg to 2,200 kg a week. % change in quantity = 200 ÷ 2,000 × 100 = 10%. % change in price = 1 ÷ 4 × 100 = 25%. PES = 10 ÷ 25 = 0.4, so supply is inelastic. Plants already in the ground limit this season’s crop, and strawberries cannot be stored for long. By next year farmers can plant more, so supply becomes more elastic.'],
    not: [['Supply is inelastic because the product is a necessity.', 'Necessity affects PED, the buyers’ response. PES depends on producers: spare capacity, stocks, time and how easily factors can be moved.'], ['PES is negative, like PED.', 'PES is normally positive, because price and quantity supplied move in the same direction.']],
    tip: 'Before you choose your reasons, check whether the question says demand or supply. Substitutes and income share belong to PED. Time, spare capacity and stocks belong to PES.'
  },
  2885: {
    steps: [
      'In a market economic system, resources are privately owned and prices decide how they are used. The government’s role is very small. Consumers “vote” with their spending: products that sell make profits and attract resources, while products nobody wants disappear.',
      'The same feature that makes markets efficient also creates their weaknesses. Firms respond to spending, not to need. A rich family’s wish for a second car carries more weight than a poor family’s need for medicine, because only spending sends a signal. And because prices leave out costs to third parties, a firm that pollutes can look efficient while harming others.'
    ],
    table: [['Feature', 'Why it can be good', 'Why it can be bad'], ['Profit motive', 'Firms cut costs and invent new products', 'Firms may ignore pollution or pay low wages'], ['Competition', 'Lower prices, better quality, more choice', 'Strong firms can drive rivals out and become monopolies'], ['Prices decide', 'Resources move quickly to what people buy', 'People on low incomes may go without essentials'], ['Little government', 'Low taxes, freedom to choose', 'Public goods such as street lighting may not be supplied']],
    ex: ['Discuss: should a market decide how healthcare is provided?', 'For: private hospitals compete, so they have an incentive to treat patients quickly and invest in new equipment, and taxes can be lower. Against: people who cannot afford treatment go without, and healthcare is a merit good with external benefits, so too little would be bought. Judgement: a market may work well for treatment such as cosmetic surgery, but for essential care the external benefits and the problem of ability to pay are too large to leave to the market alone.'],
    not: [['In a market economy everyone gets what they need.', 'In a market economy goods go to those who are willing and able to pay, so some needs are not met.'], ['A market system has no rules at all.', 'It has very little government intervention in deciding what is produced. Laws still protect property and contracts.']],
    tip: 'In a “discuss” question about the market system, pair each advantage with the weakness that comes from the same feature. It gives you two linked sides instead of two lists.'
  },
  2887: {
    steps: [
      'Market failure is about the wrong quantity. Buyers and sellers look only at their own costs and benefits. If somebody outside the deal is harmed, the product seems cheaper than it really is, so too much is made. If somebody outside gains, or buyers underestimate their own benefit, too little is bought.',
      'Lack of information works in the same way. People underrate the harm of demerit goods, so they buy too much, and underrate the benefit of merit goods, so they buy too little. Public goods are the extreme case: nobody can be made to pay, so a private firm earns nothing and none is supplied. A monopoly fails for a different reason: it keeps output low in order to keep its price high.'
    ],
    chain: ['Why a polluting factory produces too much', ['The factory pays for labour, materials and energy: its private costs.', 'It does not pay for the smoke that damages residents’ health: an external cost.', 'So its private cost is lower than the social cost.', 'So it can charge a low price that leaves out the harm, and more is bought and produced.', 'Output is higher than is best for society: resources are over-allocated to the product. This is market failure.']],
    fig: { k: 'social', v: [30, 20], w: ['Private', 'External', 'Social'], unit: 'Benefit per vaccination', title: 'Why vaccinations are under-consumed', caption: 'A vaccination is worth $30 to the person who has it and $20 to others, who are less likely to catch the disease. Social benefit is $30 + $20 = $50. If it costs $35, a person looking only at the private benefit of $30 does not buy it, although society would gain.' },
    ex: ['Consequences of market failure', 'A town has no public street lighting because no firm can charge people for walking past a lamp. The result is more accidents and crime, which is a cost to the whole town. In the same town, cigarettes are cheap and widely sold, so hospitals treat more smokers and other patients wait longer. In both cases resources are in the wrong place: too few in lighting, too many in cigarettes.'],
    not: [['Market failure means that a firm goes out of business.', 'Market failure means that the market allocates resources inefficiently, so too much or too little of a product is made. The firms involved may be very profitable.'], ['A merit good is a good product and a demerit good is a badly made one.', 'A merit good is under-consumed because people underestimate its benefits. A demerit good is over-consumed because people underestimate its harm.']],
    tip: 'Finish every market failure explanation with the allocation: “so it is over-produced (or under-consumed), and resources are not used in the way that is best for society”.'
  },
  2891: {
    steps: [
      'Almost every real economy is mixed: private firms sell most goods and services, while the government supplies some and influences the rest. The useful question is not “market or government?” but “which one handles this product better, and how much?”',
      'Government is likely to do better where the market fails: public goods, merit goods, external costs and monopolies. Markets are likely to do better where consumers’ tastes vary and change quickly, such as clothing or restaurants, because the government cannot know what millions of people want.',
      'Intervention can fail as well. Officials may lack information, services without competition may be slow or costly, and the taxes needed to pay for them can reduce incentives to work and invest.'
    ],
    table: [['Product', 'Usually provided by', 'Main reason'], ['Street lighting, defence', 'Government', 'Public goods: nobody can be excluded, so firms cannot charge'], ['Schools and hospitals', 'Often both', 'Merit goods, and access should not depend only on income'], ['Clothes, meals, phones', 'Private firms', 'Competition gives choice and low prices'], ['Water supply', 'Government, or a regulated private firm', 'Natural monopoly: one network is cheapest']],
    ex: ['Discuss: should the government provide all education?', 'For: education has external benefits, since skilled workers raise output for everyone, and free schools give poorer children a chance. Against: it needs high taxes and has an opportunity cost, and without competition some schools have less incentive to improve. Judgement: free government schools are justified for basic education, where the external benefits are largest, while private schools and colleges can add choice for those who want it.'],
    not: [['A mixed economy has both primary and secondary industries.', 'A mixed economy has both a private sector and a public sector that allocate resources.'], ['The government always improves a market failure.', 'Government action can improve the outcome, but it has costs of its own and may fail if information is poor or the policy is badly designed.']],
    tip: 'In an answer about government intervention, name the market failure first. The reason for intervening decides which policy makes sense.'
  },
  2889: {
    steps: [
      'An indirect tax is paid to the government by the firm, but the firm tries to pass it on. How much it can pass on depends on elasticity. If demand is inelastic, buyers keep buying, so most of the tax ends up in the price. If demand is elastic, buyers leave, so the firm has to absorb more of it.',
      'This creates a trade-off for the government. A tax on a product with inelastic demand raises a lot of revenue but does not cut consumption much. A tax on a product with elastic demand cuts consumption sharply but raises little. A tax also takes a larger share of a poor household’s income, so it can be regressive.',
      'A subsidy works in reverse. It lowers firms’ costs, supply shifts right, price falls and more is bought. Buyers gain less than the full subsidy, because the producer usually keeps part of it.'
    ],
    fig: { k: 'tax', title: 'A $6 tax per unit', caption: 'The tax shifts supply up by $6, from S to S + tax. Buyers now pay $12 instead of $8, and sellers keep $12 − $6 = $6. Quantity falls from 80 to 60. Tax revenue is $6 × 60 = $360: $240 from buyers (above $8) and $120 from sellers (below $8).' },
    ex: ['Costing a subsidy', 'A bus company charges $5 and carries 40,000 passengers a month. The government pays a subsidy of $2 per journey. The fare falls to $3.80 and journeys rise to 50,000. The subsidy costs $2 × 50,000 = $100,000 a month. Passengers save $1.20 a trip and the company keeps the other $0.80. If the extra passengers would have driven, there is less congestion and pollution too. The $100,000 could have been spent elsewhere, so the opportunity cost matters.'],
    not: [['An indirect tax shifts the demand curve to the left because people buy less.', 'An indirect tax raises firms’ costs, so the supply curve shifts left. Quantity demanded then contracts along the demand curve.'], ['The price rises by the full amount of the tax.', 'The price usually rises by less than the tax, because the firm absorbs part of it. The more inelastic demand is, the more of the tax buyers pay.']],
    tip: 'To judge a tax on a demerit good, use PED in both directions: inelastic demand makes it weak at cutting consumption but strong at raising revenue, which could pay for health education.'
  },
  2890: {
    steps: [
      'Taxes and subsidies change prices and leave the choice to buyers. Other policies change the rules, the information or the owner. Match the policy to the cause of the failure: a lack of information calls for education, a public good calls for government provision, and dangerous pollution may call for a limit in law.',
      'Regulation can be certain and quick, because a ban or a limit does not depend on how people respond to price. But it has to be checked and enforced, firms’ costs rise, and a total ban can create a black market.',
      'Privatisation and nationalisation change who owns the firm. A private firm has to make a profit, so it has a reason to cut waste, but it may cut services that lose money, such as a rural bus route. A state-owned firm can keep the route open, but losses are paid by taxpayers.'
    ],
    table: [['Policy', 'Works best when', 'Main weakness'], ['Regulation', 'Harm is serious and easy to measure', 'Cost of checking and enforcing'], ['Quota (a limit on quantity)', 'A resource could run out, such as fish', 'Firms may cheat, and incomes fall'], ['Information and education', 'People misjudge harm or benefit', 'Slow, and people may ignore it'], ['Privatisation', 'There will be real competition', 'Risk of a private monopoly'], ['Nationalisation', 'The service is essential or a natural monopoly', 'Less incentive to be efficient'], ['Direct provision', 'Public goods and merit goods', 'High cost to taxpayers']],
    ex: ['Discuss: should a government ban plastic bags?', 'For: a ban works at once and does not depend on how people respond to a price, so litter and harm to sea life, which are external costs, fall quickly. Against: shops must buy dearer paper bags and may raise prices, bag makers lose jobs, and inspectors must be paid. Judgement: a small charge might cut use nearly as well at lower cost, because substitutes are easy to find. A ban is better only if a charge has been tried and the damage is still serious.'],
    not: [['Privatisation means setting up a new private firm.', 'Privatisation means selling a state-owned firm or service to private owners.'], ['Regulation is free for the government.', 'Regulation needs inspectors and courts, and it raises costs for the firms that must obey it.']],
    tip: 'When a question lets you choose a policy, compare two. Say why one is better for this particular problem, rather than describing each in turn.'
  },
  2873: {
    steps: [
      'A market is any arrangement that lets buyers and sellers exchange a product. It can be a street market, a shop, a website or a phone call between a firm and a supplier. What matters is that buyers (demand) and sellers (supply) meet and agree a price.',
      'Each side responds to price in its own way. As price rises, buyers want less of the product (quantity demanded contracts) and sellers want to offer more (quantity supplied extends). The price at which the two plans match is the equilibrium price, and the amount traded is the equilibrium quantity.',
      'Markets answer the three basic questions without anyone planning them: what to produce (what buyers will pay for), how to produce (the cheapest methods, because firms want profit) and for whom (those willing and able to pay the price).'
    ],
    fig: { k: 'eq', title: 'Market equilibrium', caption: 'Equilibrium is where the demand curve D and the supply curve S cross: at price Pe, buyers want to buy exactly the quantity Qe that sellers want to sell.' },
    ex: ['Reading a market', 'A town has a weekly fish market. At $8 a kilogram, buyers want 300 kg but sellers bring 500 kg; at $6, buyers want 400 kg and sellers bring 400 kg. The market clears at $6: that is the equilibrium price, and 400 kg is the equilibrium quantity. At $8 there would be 200 kg left unsold.'],
    not: [['A market is a building where goods are sold.', 'A market is any arrangement where buyers and sellers exchange a product, in person or not.'], ['At equilibrium, demand equals supply, so nobody wants to buy any more.', 'At equilibrium, quantity demanded equals quantity supplied at that price: there is no shortage and no surplus.']],
    tip: 'Use the exact terms: “quantity demanded” and “quantity supplied” when price changes, “demand” and “supply” only for the whole curve. Examiners reward the distinction.'
  },
  2878: {
    steps: [
      'The price mechanism is the way changes in price allocate resources in a market economy. Price does three jobs at once.',
      'It signals: a rising price tells firms that buyers want more of the product. It gives an incentive: a higher price makes producing the product more profitable, so firms move resources (workers, machines, land) into it. It rations: a higher price reduces quantity demanded, so the limited supply goes to the buyers who are willing and able to pay most.',
      'When demand falls, the process runs the other way: price falls, the product becomes less profitable, and resources move to other uses.'
    ],
    fig: { k: 'dshift', title: 'A rise in demand', caption: 'Demand shifts right from D₁ to D₂. At the old price P₁ there is a shortage, so price rises to P₂. Quantity supplied extends along S from Q₁ to Q₂: the supply curve itself does not move.' },
    ex: ['Following the signal', 'Electric scooters become popular in a city. Demand shifts right, so at the old price there is a shortage and shops raise prices. Higher prices and profits signal to sellers that the market is worth entering, so more scooters are imported and new rental firms start. Resources have moved towards what buyers want, without a government plan.'],
    not: [['When price rises, supply increases.', 'When price rises, quantity supplied extends: a movement along the supply curve. Supply only increases (shifts right) when a non-price factor changes.'], ['The price mechanism means the government sets prices.', 'The price mechanism is how prices set by buyers and sellers allocate resources; it works without government.']],
    tip: 'In a 6-mark answer about a change in demand, name all three functions (signal, incentive, rationing) and link each one to the specific product in the question.'
  },
  2883: {
    steps: [
      'Price elasticity of demand (PED) measures how strongly quantity demanded responds to a change in price: PED = % change in quantity demanded ÷ % change in price. Ignoring the minus sign, a value above 1 is elastic and below 1 is inelastic.',
      'Firms need it to predict revenue. If demand is inelastic, a price rise loses few sales, so total revenue rises; if demand is elastic, a price rise loses many sales, so total revenue falls.',
      'Governments need it for taxes. An indirect tax on a product with inelastic demand (fuel, cigarettes) raises a lot of revenue but cuts consumption only a little. To reduce consumption sharply, the tax works best when demand is elastic. Consumers and workers are affected too: when demand is elastic, a price rise can cut sales and so reduce the number of workers firms need.'
    ],
    fig: { k: 'ped2', title: 'The same price rise, two responses', caption: 'Price rises from P₁ to P₂ on both curves. With inelastic demand, quantity falls only a little (to Qi); with elastic demand, it falls a lot (to Qe).' },
    ex: ['Using a PED figure', 'Suppose the PED for cigarettes is −0.4. A tax raises the price by 10%. Quantity demanded falls by 0.4 × 10% = 4%. If 1,000 million packs were sold, sales fall to 960 million. Because sales fall only 4% while the price rises 10%, spending on cigarettes rises and the tax raises a lot of revenue, but smoking falls only a little.'],
    not: [['Inelastic demand means quantity demanded does not change when price changes.', 'Inelastic demand means quantity demanded changes by a smaller percentage than price. Only perfectly inelastic demand (PED = 0) does not change.'], ['A price rise always increases a firm’s revenue.', 'A price rise increases total revenue only if demand is price inelastic.']],
    tip: 'When a question gives a PED value, use it: calculate the change in quantity, then state what happens to revenue or tax receipts, for whom, and why.'
  },
  2886: {
    steps: [
      'Market failure happens when the market, left to itself, allocates resources inefficiently. To explain it you need precise terms.',
      'Private costs are paid by the producer or consumer making the decision; external costs fall on third parties who are not part of the decision (pollution from a factory, noise from an airport). Social cost = private cost + external cost. In the same way, social benefit = private benefit + external benefit (for example, other people gain when you are vaccinated).',
      'Some goods are linked to market failure. Merit goods (education, healthcare) are more beneficial than people realise, so they are under-consumed. Demerit goods (cigarettes, alcohol) are more harmful than people realise, so they are over-consumed. Public goods (street lighting, flood defences) are non-excludable and non-rival, so people can benefit without paying (free riders) and a private firm may not supply them at all.'
    ],
    fig: { k: 'social', v: [40, 15], unit: 'Cost per unit', title: 'Social cost', caption: 'A factory’s private cost of making a unit is $40. Its pollution imposes an external cost of $15 on local people. The social cost of the unit is $40 + $15 = $55.' },
    ex: ['Calculating social cost', 'A chemical plant spends $2 million a year on labour, materials and energy (its private costs). Its waste damages a river, costing local fishing firms $0.5 million a year (an external cost). The social cost of the plant’s output is $2.5 million. Because the plant decides on $2 million alone, it produces more than is best for society.'],
    not: [['External costs are costs the firm pays to outside suppliers.', 'External costs fall on third parties outside the decision, and the firm does not pay them.'], ['A public good is anything provided by the government.', 'A public good is non-excludable and non-rival. Governments also provide merit goods, such as education, which are not public goods.']],
    tip: 'Define with the formula: social cost = private cost + external cost. Then name the third party in the question’s context (residents, fishing firms, other drivers).'
  },
  2888: {
    steps: [
      'A maximum price (price ceiling) is a legal upper limit. It only has an effect if it is set below the equilibrium price. A minimum price (price floor) is a legal lower limit, and only has an effect if it is set above equilibrium.',
      'Below equilibrium, a maximum price makes the product cheaper, but quantity demanded rises while quantity supplied falls. The gap is a shortage. Queues, waiting lists or illegal resale above the legal price (black markets) can follow.',
      'Above equilibrium, a minimum price raises what producers receive, but quantity supplied rises while quantity demanded falls. The gap is a surplus, which the government may have to buy and store, as with some farm price support schemes.'
    ],
    fig: { k: 'maxp', title: 'A maximum price below equilibrium', caption: 'The ceiling stops price rising to Pe. At the ceiling, quantity demanded (Qd) is greater than quantity supplied (Qs): the gap is the shortage.' },
    fig2: { k: 'minp', title: 'A minimum price above equilibrium', caption: 'The floor stops price falling to Pe. At the floor, quantity supplied (Qs) is greater than quantity demanded (Qd): the gap is the surplus.' },
    ex: ['Measuring a shortage', 'In a city, the equilibrium rent for a flat is $800 a month. The government sets a maximum rent of $600. At $600, 1,200 households want flats but landlords offer only 700. The shortage is 1,200 − 700 = 500 flats. Households who find a flat pay less, but 500 households who want one at that rent cannot get one.'],
    not: [['A maximum price is set above the equilibrium price to stop prices rising.', 'A maximum price only changes anything when it is set below equilibrium. Set above it, the market price stays at equilibrium.'], ['A minimum price causes a shortage.', 'A minimum price above equilibrium causes a surplus: quantity supplied is greater than quantity demanded.']],
    tip: 'On the diagram, draw the price line, mark Qs and Qd on the quantity axis and label the gap as “shortage” or “surplus”. Then evaluate: who gains, who loses, and what might the government do about the gap?'
  },

  /* ---------------- 3 Microeconomic decision makers ---------------- */
  2894: {
    steps: [
      'Households do three things with disposable income (income after direct taxes are taken away and state benefits are added): spend it, save it, or add to it by borrowing. The share of income spent usually falls as income rises. A low-income household has to spend nearly everything on food and rent. A high-income household has already covered its needs, so it can save.',
      'Interest rates work on all three decisions at once. When the rate rises, borrowing costs more, saving earns more, and households with existing loans have less left to spend. Confidence matters just as much: people who fear losing their job save more even if interest rates are low.'
    ],
    chain: ['A rise in interest rates and household spending', ['The interest rate rises, so new loans and existing mortgages cost more.', 'Households with loans have less income left after repayments.', 'Others put off buying cars and furniture on credit, and some save more because the reward is higher.', 'So consumer spending falls.', 'Firms selling expensive goods bought on credit feel it first, while sales of basic food hardly change.']],
    table: [['', 'Low-income household', 'High-income household'], ['Disposable income a month', '$1,000', '$6,000'], ['Spending', '$950', '$4,200'], ['Saving', '$50', '$1,800'], ['Share of income spent', '95%', '70%'], ['Share of income saved', '5%', '30%']],
    ex: ['Spending more, but a smaller share', 'In the table the richer household spends $4,200 a month and the poorer one $950, so the richer one spends far more. But 4,200 ÷ 6,000 = 70% of its income, against 950 ÷ 1,000 = 95% for the poorer one. If a government gives each household $100, the poorer one is likely to spend more of it, so help for low incomes raises spending the most.'],
    not: [['Rich households spend less than poor households.', 'Rich households spend more in total, but a smaller proportion of their income.'], ['Saving is money left in a bank account that nobody uses.', 'Saving is disposable income that is not spent. Banks can lend it to firms and households.']],
    tip: 'Say whether you mean the amount or the proportion. “As income rises, the amount spent rises but the proportion spent usually falls” covers both.'
  },
  2895: {
    steps: [
      'People weigh up a whole package. Wage factors are money: the basic wage, overtime, bonuses and commission. Non-wage factors are everything else: job satisfaction, hours, holidays, safety, promotion, security, distance and training. A nurse may stay in a job that pays less than an office because of job satisfaction.',
      'Think about time as well. A trainee doctor accepts years of low income because later earnings are high. Someone who needs money now may choose a job with no training and little growth in pay. Ability and qualifications limit the choice: a person can only choose from the jobs they are able to get.'
    ],
    table: [['', 'Delivery driver', 'Trainee accountant'], ['Pay now', 'Higher', 'Lower'], ['Pay in ten years', 'Little change', 'Much higher'], ['Entry', 'Driving licence', 'Exams and training'], ['Security', 'Lower, often paid per job', 'Higher, with a contract'], ['Hours', 'Flexible', 'Fixed']],
    ex: ['Explain why someone might take a lower-paid job', 'Priya is offered $2,400 a month in a warehouse two hours away by bus, or $2,100 in a hospital ten minutes away. The warehouse pays $300 more, but travel costs $200 a month and takes about 80 hours. The hospital also offers training and promotion, so her pay could rise. After travel costs she gains only $100 a month from the warehouse, so the hospital may be the better choice.'],
    not: [['People always choose the job with the highest wage.', 'People compare wages with non-wage factors such as security, hours and job satisfaction, and some accept lower pay for them.'], ['Non-wage factors are bonuses and overtime.', 'Bonuses and overtime are paid in money, so they are wage factors. Non-wage factors include working conditions, hours and promotion.']],
    tip: 'In a 4-mark answer, use one wage factor and one non-wage factor, and link each to the job in the question.'
  },
  2896: {
    steps: [
      'A wage is a price, the price of labour, so demand and supply set it. Firms demand labour for what it helps them make and sell. Workers supply it when the wage and conditions are better than their next best option.',
      'Then ask how much power each side has. A trade union bargains for all its members at once, which is stronger than one worker asking alone. A union is likely to win a rise when most workers are members, when they are hard to replace, when the firm is making good profits, and when a strike would stop output quickly. It is weaker when unemployment is high, because firms can hire others.',
      'The government affects wages too: through a minimum wage, through what it pays its own workers, and through laws on trade unions.'
    ],
    chain: ['Why higher demand for homes raises builders’ wages', ['More people want new homes, so the price of homes and the profit from building them rise.', 'Construction firms want to build more, so they need more bricklayers at every wage.', 'Demand for bricklayers shifts right: labour is a derived demand.', 'At the old wage there is a shortage of bricklayers, because training new ones takes time.', 'So firms offer higher wages to attract them, and both the wage and employment rise.']],
    ex: ['Will the pay claim succeed?', 'Train drivers ask for an 8% rise. Nearly all drivers belong to the union, training a replacement takes a year, and a strike stops every train at once: all of this strengthens the union. But passenger numbers have fallen and the company is making a loss, which weakens its ability to pay. The union is likely to win a rise, though perhaps smaller than 8%, or with an agreement to raise productivity.'],
    not: [['Trade unions set wages.', 'Trade unions negotiate wages with employers on behalf of their members. The result depends on the bargaining power of each side.'], ['Wages rise because workers want more money.', 'Wages rise when demand for labour increases, supply of labour decreases or workers’ bargaining power is strong.']],
    tip: 'Use the phrase “derived demand” and explain it: firms want workers because consumers want what the workers produce.'
  },
  2897: {
    steps: [
      'The labour market diagram works like any other market, with two differences: the vertical axis is the wage rate, and the buyers are firms while the sellers are workers. The second one is easy to reverse.',
      'Labour demand shifts when the value of what workers produce changes: demand for the product, workers’ productivity, or the cost of machines that could replace them. Labour supply shifts when the number of people willing and able to do the job changes: the population, the qualifications needed, conditions, or pay in other jobs.'
    ],
    fig: { k: 'mk', s: -90, y: 'Wage rate', x: 'Quantity of labour', p: ['W₁', 'W₂'], title: 'Fewer workers available', caption: 'If fewer people are willing and able to do a job, labour supply shifts left from S₁ to S₂. The wage rises from W₁ to W₂ and employment falls from Q₁ to Q₂.' },
    table: [['Event', 'Curve that shifts', 'Wage', 'Employment'], ['Demand for the product rises', 'Demand, right', 'Rises', 'Rises'], ['A machine can now do the job', 'Demand, left', 'Falls', 'Falls'], ['Training takes longer', 'Supply, left', 'Rises', 'Falls'], ['Skilled workers immigrate', 'Supply, right', 'Falls', 'Rises']],
    ex: ['Nurses move abroad', 'Many nurses leave a country for better pay overseas. In the home country, fewer nurses are available at every wage, so supply shifts left. At the old wage, hospitals want more nurses than they can find, so they raise pay. Fewer nurses are employed, at a higher wage. In the country they move to, supply shifts right, so nurses’ wages there are pushed down unless demand is also growing.'],
    not: [['The demand for labour comes from people who want jobs.', 'The demand for labour comes from firms. People who want jobs make up the supply of labour.'], ['A higher wage shifts the labour supply curve right.', 'A higher wage in the same job causes a movement along the supply curve. Supply shifts when something else changes, such as qualifications or conditions.']],
    tip: 'Label the axes “wage rate” and “quantity of labour” and the points W₁, W₂, Q₁ and Q₂, so it is clear that this is a labour market.'
  },
  2898: {
    steps: [
      'A national minimum wage is a legal minimum price, applied to labour. It changes something only if it is set above the wage the market would pay, so it affects low-paid jobs and leaves highly paid jobs alone.',
      'In a simple diagram a minimum wage above equilibrium reduces the number of jobs. In practice the loss may be small. Higher pay can reduce staff turnover and make workers more motivated, so productivity rises, and low-paid workers spend most of the extra income, which raises demand for firms’ products. The loss is likely to be bigger where firms can easily replace workers with machines, or sell in markets where they cannot raise prices.'
    ],
    chain: ['How a minimum wage could support employment', ['A minimum wage raises the pay of low-paid workers.', 'They spend most of their extra income, because they have many needs still to meet.', 'So demand for goods and services rises.', 'So firms sell more and need more workers.', 'This could offset some of the jobs lost to higher wage costs, if the rise in wages is moderate.']],
    ex: ['Reading the numbers', 'The market wage for cleaners is $8 an hour and 1,000 are employed. A minimum wage of $10 is set. Firms now want 900 cleaners, while 1,150 people want the work. The surplus of labour is 1,150 − 900 = 250: 100 lost their jobs and 150 are new job seekers. Total pay rises from 1,000 × $8 = $8,000 to 900 × $10 = $9,000 an hour, so cleaners as a group earn more, but 100 of them earn nothing from this job.'],
    not: [['A minimum wage raises everyone’s pay.', 'It raises pay for workers who were below the minimum and keep their jobs. People already paid more, and people without work, are not directly affected.'], ['A minimum wage shifts the demand curve for labour to the left.', 'It raises the wage, so there is a movement up the demand curve: the quantity of labour demanded contracts.']],
    tip: 'For a “discuss” question, the deciding factors are how high the minimum is set above the market wage and how elastic the demand for labour is. Use one of them in your conclusion.'
  },
  2899: {
    steps: [
      'To explain why one job pays more than another, compare the two markets using demand and supply. High pay needs both strong demand for the workers and limited supply. Either one alone is not enough: poets are rare, but demand for them is low.',
      'Then add bargaining power and government. Workers in strong unions, or in jobs where a strike hurts at once, may win more. Public sector pay is set by government budgets as well as by the market. Discrimination can also hold down the pay of some groups who do the same work just as well.'
    ],
    table: [['Comparison', 'Main reasons for the gap'], ['Skilled and unskilled', 'Skilled workers are scarcer and more productive, so supply is lower and demand higher'], ['Primary and tertiary sector', 'Primary output such as crops often sells at low prices, so workers’ output is worth less'], ['Private and public sector', 'Private pay follows profit and the market. Public pay depends on the government’s budget, but may offer more security'], ['Male and female', 'Career breaks, part-time work, the jobs people enter, and discrimination']],
    chain: ['Why surgeons earn more than shop assistants', ['Surgeons need high ability and many years of training.', 'So few people are able to do the job, and supply is low and inelastic.', 'Patients and hospitals value the work highly, so demand for surgeons is strong and inelastic.', 'Shop work needs little training, so many people can do it and supply is high.', 'So the equilibrium wage of surgeons is much higher.']],
    ex: ['Could the gap get smaller?', 'Software developers earn far more than most graduates. High pay attracts more students to computing, so in a few years the supply of developers shifts right. That pushes their wages down, compared with what they would have been. Whether the gap really closes depends on demand: if firms want developers even faster than colleges train them, wages can keep rising.'],
    not: [['Doctors earn more because their job is more important.', 'Doctors earn more because their skills are scarce, which limits supply, and demand for them is high.'], ['Dangerous jobs are always well paid.', 'Danger reduces the supply of workers, which raises pay, but if many people can do the job and have few other choices, pay may still be low.']],
    tip: 'Mention both occupations in every point: “few people can be pilots, while many can be cleaners”. A point about only one job is not a comparison.'
  },
  2900: {
    steps: [
      'Mobility of labour is how easily workers can move. Occupational mobility is moving to a different kind of job. Geographical mobility is moving to a different place. A redundant miner may be stuck for both reasons: he lacks the skills for office work, and the offices are in a city where he cannot afford to live.',
      'When labour is mobile, workers leave shrinking industries for growing ones. That keeps unemployment low and stops wages in growing industries from rising too fast. When labour is immobile, a country can have thousands of vacancies and thousands of unemployed people at the same time.'
    ],
    chain: ['How low mobility causes unemployment', ['Consumers switch from coal to cleaner energy, so mines close.', 'Miners’ skills do not fit jobs at solar firms, and those firms are in another region.', 'The miners cannot move jobs quickly: they are occupationally and geographically immobile.', 'So they stay unemployed while solar firms have vacancies they cannot fill.', 'This is structural unemployment, and the country’s output is lower than it could be.']],
    table: [['Barrier', 'Type', 'Policy that could help'], ['Lack of skills or qualifications', 'Occupational', 'Free training, better education'], ['High house prices in job areas', 'Geographical', 'More affordable housing'], ['Family and school ties', 'Geographical', 'Support for firms to open where workers live'], ['Not knowing about vacancies', 'Both', 'Job centres and websites'], ['Rules on work permits', 'Geographical, between countries', 'Simpler permits for skills in shortage']],
    ex: ['Choosing the right policy', 'A steel town has 5,000 unemployed workers, and a city 300 km away has 5,000 vacancies in care homes. Paying for the move alone is not enough, because steel workers are not trained as carers. Training alone is not enough either, because rent in the city is high. The barrier is both occupational and geographical, so training with help towards rent is likely to work better than either policy alone.'],
    not: [['Labour mobility is how easily people travel to work each day.', 'Labour mobility is how easily workers can change their occupation or move to work in another area.'], ['If there are enough vacancies, there will be no unemployment.', 'If workers lack the skills or live too far away, vacancies and unemployment exist together.']],
    tip: 'Say which type of mobility you mean each time, and match your policy to it. Training does not help if the problem is the cost of housing.'
  },
  2901: {
    steps: [
      'Division of labour splits a job into small tasks, with each worker specialising in one. Output per worker rises for three reasons: practice makes workers faster, no time is lost changing tools or places, and each task is simple enough to use a machine.',
      'The same split creates the problems. A worker who tightens the same bolt all day can become bored, so quality falls and people leave. If one stage stops, every stage after it stops too. Workers who know only one task may struggle to find another job if that task disappears.'
    ],
    chain: ['From specialisation to a lower price', ['Each worker repeats one task and becomes faster and more accurate.', 'So output per worker (productivity) rises.', 'If workers are paid by the hour, the labour cost of each unit falls.', 'So the firm can lower its price, or keep the price and make more profit on each unit.', 'If it lowers the price, it can become more competitive and sell more.']],
    ex: ['Measuring the gain', 'Four workers each make whole chairs and produce 10 a day each, so 40 chairs in total. The work is then split into cutting, joining, painting and packing, and output rises to 60 a day. Productivity rises from 10 to 60 ÷ 4 = 15 chairs per worker, a rise of 50%. If each worker is paid $90 a day, labour cost per chair falls from $360 ÷ 40 = $9 to $360 ÷ 60 = $6. If the painter is ill, however, nothing can be packed.'],
    not: [['Division of labour means sharing work so that everyone does less.', 'Division of labour means splitting production into separate tasks, with each worker specialising in one of them.'], ['Specialisation always raises productivity.', 'It usually does, but boredom, mistakes and breakdowns at one stage can cancel out the gain.']],
    tip: 'Check whether the question is about workers, firms or the economy. The benefits differ: for workers, skill and perhaps higher pay; for firms, lower costs per unit; for the economy, more output to trade.'
  },
  2902: {
    steps: [
      'You can sort firms in two separate ways. By stage of production: primary firms take natural resources, secondary firms make or build things, and tertiary firms provide services. By ownership: private sector firms are owned by individuals or shareholders, and public sector organisations by the government. Every firm has a place in both.',
      'As a country develops, the share of workers in the primary sector usually falls. Machines mean fewer farm workers are needed, factories offer higher pay, and as incomes rise people spend more on services such as education, travel and healthcare. In high-income countries, most workers are in the tertiary sector.'
    ],
    table: [['', 'Private sector', 'Public sector'], ['Primary', 'A family farm', 'A state-owned oil company'], ['Secondary', 'A car manufacturer', 'A state-owned steel works'], ['Tertiary', 'A hotel or a private bank', 'A state school or hospital'], ['Main aim', 'Usually profit', 'Usually a service for the public'], ['Paid for by', 'Sales, loans and owners’ money', 'Mostly taxes, sometimes charges']],
    ex: ['Following one product', 'Coffee shows all three sectors. A farmer grows and picks the beans (primary), a factory roasts and packs them (secondary), and a lorry firm, a supermarket and a café sell them (tertiary). Much of the value is added after the primary stage, so a country that exports only raw beans may earn less than one that also roasts and packs them.'],
    not: [['The public sector is made up of public limited companies.', 'Public limited companies are owned by shareholders, so they are in the private sector. The public sector is owned and run by the government.'], ['The tertiary sector is less important because it makes nothing.', 'The tertiary sector produces services, which count in GDP and employ most workers in high-income countries.']],
    tip: 'Check whether the question is about the sector (primary, secondary, tertiary) or the owner (private, public). The words “public” and “primary” are easily mixed up under pressure.'
  },
  2903: {
    steps: [
      'Small firms survive even though large firms often have lower costs. The market may be too small for a large firm (a village hairdresser), customers may want personal service or something made to order (a tailor), or the owner may simply not want to grow. Lack of finance keeps other firms small when they would like to expand.',
      'Large firms grow from inside, by selling more and reinvesting profit, or from outside, by merging with other firms. Size brings economies of scale and market power, but also longer lines of communication.'
    ],
    table: [['', 'Small firm', 'Large firm'], ['Cost per unit', 'Often higher', 'Often lower, through economies of scale'], ['Contact with customers', 'Close and personal', 'More distant'], ['Speed of decisions', 'Fast: the owner decides', 'Slower: many levels'], ['Raising finance', 'Harder, seen as riskier', 'Easier, often at lower interest'], ['Surviving a recession', 'Fewer reserves', 'More reserves, but large costs too']],
    ex: ['Which firm is larger?', 'Firm A has 2,000 workers and sales of $40 million a year. Firm B has 150 workers and sales of $200 million, because its factory is run by robots. By number of workers, A is larger. By sales, B is larger, and probably by capital employed too. This is why you must state the measure you are using.'],
    not: [['Small firms exist only because they are new.', 'Many small firms stay small because their market is small, customers want personal service, or the owner prefers it.'], ['Large firms are always more efficient.', 'Large firms may have lower costs per unit, but problems of communication and control can raise costs if they grow too far.']],
    tip: 'When you give an advantage of being small, add a type of firm it suits: “a wedding-dress maker can fit each dress to the customer”. A context turns a general point into an applied one.'
  },
  2904: {
    steps: [
      'To name a merger, compare what the two firms do. Same industry and same stage: horizontal. Same industry but different stages: vertical, backward if the merger is towards the supplier and forward if it is towards the customer. Different industries: conglomerate.',
      'The type tells you the likely benefits. A horizontal merger can bring economies of scale and removes a rival. A vertical merger secures supplies or outlets, and keeps the profit that used to go to another firm. A conglomerate merger spreads risk, because one industry may do well when another does badly.',
      'Mergers can disappoint. Two sets of managers have to work together, workers may lose jobs where roles are repeated, and the bigger firm can suffer diseconomies of scale.'
    ],
    table: [['Merger', 'Type', 'Likely gain', 'Likely risk'], ['Two airlines', 'Horizontal', 'Bulk buying of fuel, fewer rivals', 'Less choice and higher fares for passengers'], ['A chocolate maker and a cocoa farm', 'Vertical backward', 'Secure supply and quality of cocoa', 'No experience of farming'], ['A chocolate maker and a chain of sweet shops', 'Vertical forward', 'Certain outlets for its products', 'Shops may lose rival brands and customers'], ['An airline and a food company', 'Conglomerate', 'Risk spread over two industries', 'Managers lack knowledge of the new industry']],
    ex: ['Do consumers gain from a horizontal merger?', 'Two supermarkets with 20% and 15% of the market merge and now have 35%. They can buy in bulk and close repeated offices, so cost per unit falls. If rivals are still strong, some of the saving is passed on as lower prices. If few rivals remain, the new firm can keep the saving as profit or even raise prices. So the effect on consumers depends on how much competition is left.'],
    not: [['A vertical merger is between two firms that make the same product.', 'That is a horizontal merger. A vertical merger is between firms at different stages of production in the same industry.'], ['A merger always lowers costs.', 'A merger may bring economies of scale, but if the firm becomes too large to manage well, cost per unit rises.']],
    tip: 'For a vertical merger, say backward or forward and name the stage: “backward, because the bakery joins with a flour mill, its supplier”.'
  },
  2905: {
    steps: [
      'Economies of scale are about cost per unit (average cost), not total cost. A bigger factory costs more in total, but if output grows faster than cost, each unit becomes cheaper.',
      'Internal diseconomies come from people and communication. In a very large firm, messages pass through many levels, managers cannot check everything, and workers may feel unimportant and lose motivation. If these raise cost per unit by more than scale lowers it, average cost starts to rise.',
      'External economies come from outside the firm. When a whole industry gathers in one place, colleges train the right workers and suppliers move nearby, so even a small firm there has lower costs.'
    ],
    table: [['Internal economy', 'How it cuts cost per unit'], ['Buying (purchasing)', 'Discounts for ordering large amounts'], ['Technical', 'Large machines spread their cost over many units'], ['Managerial', 'Specialist managers make better decisions'], ['Financial', 'Banks lend to large firms at lower interest'], ['Marketing', 'One advert is spread over many sales'], ['Risk-bearing', 'Selling several products spreads the risk']],
    ex: ['Spotting the turning point', 'A factory’s total cost is $8,000 for 1,000 units, $30,000 for 5,000 units and $63,000 for 9,000 units. Average cost is $8,000 ÷ 1,000 = $8, then $30,000 ÷ 5,000 = $6, then $63,000 ÷ 9,000 = $7. Average cost is lower at 5,000 units than at 1,000: economies of scale. It is higher again at 9,000: diseconomies of scale. Total cost rose the whole time.'],
    not: [['Economies of scale mean that total cost falls as the firm grows.', 'Economies of scale mean that average cost (cost per unit) falls as output rises. Total cost still rises.'], ['A local college that trains workers is an internal economy for the firm.', 'It is an external economy of scale, because it comes from the growth of the industry, not of the firm.']],
    tip: 'Name the type, then explain it to the end: “purchasing economies: the firm buys flour in bulk, so the supplier gives a discount and the cost of each loaf falls”.'
  },
  2906: {
    steps: [
      'A firm does not want workers or machines for their own sake. It wants what they produce. So demand for a factor rises when demand for the product rises: this is derived demand.',
      'A firm compares each factor’s cost with what it adds. A worker who costs $20 an hour and helps make $50 of output is better value than one who costs $12 and makes $20. So higher productivity can raise the demand for labour even if wages are rising.',
      'Factors can be substitutes or complements. If wages rise, a car maker may use robots in place of workers. But more delivery vans need more drivers, so buying capital can also raise the demand for labour.'
    ],
    chain: ['Why a fall in the price of robots changes a factory', ['The price of robots falls while wages stay the same.', 'Capital is now cheaper compared with labour.', 'So the firm replaces some workers with robots, where a machine can do the job.', 'Demand for assembly workers falls, but demand for technicians to maintain the robots rises.', 'If lower costs cut the product’s price and sales grow, the firm may need more of both.']],
    ex: ['Cost per unit decides', 'A worker costs $15 an hour and packs 30 boxes: $15 ÷ 30 = $0.50 a box. A machine costs $24 an hour to run and packs 80 boxes: $24 ÷ 80 = $0.30 a box. The machine costs more per hour but less per box, so a firm with enough orders will choose the machine. A small firm that packs only 30 boxes an hour would pay $24 ÷ 30 = $0.80 a box, so it should keep the worker.'],
    not: [['Firms demand more labour whenever wages are low.', 'Firms look at wages and productivity together, and at demand for the product. Low wages with very low output per worker may not be cheap at all.'], ['Machines always reduce the demand for labour.', 'Machines replace some workers, but can raise demand for others who operate and repair them, or who are needed because sales grow.']],
    tip: 'Know three influences and use the one that fits: demand for the product, the price of the factor compared with others, and its productivity.'
  },
  2907: {
    steps: [
      'Labour-intensive and capital-intensive describe the proportion of factors, not the number. A huge hotel is labour-intensive because staff are a large part of its cost. A small power station with 30 workers is capital-intensive because its machines cost far more than its wages.',
      'The best choice depends on scale and on relative prices. Machines have a high cost before anything is made but a low cost for each extra unit, so they suit large, steady output of identical goods. Workers can switch tasks, so labour suits small orders and personal services. In a country where wages are low and loans are expensive, labour-intensive methods may be cheapest even for large output.'
    ],
    table: [['Units a month', 'Labour-intensive: $1,000 + $6 a unit', 'Capital-intensive: $9,000 + $2 a unit', 'Cheaper'], ['1,000', '$7,000', '$11,000', 'Labour'], ['2,000', '$13,000', '$13,000', 'The same'], ['4,000', '$25,000', '$17,000', 'Capital']],
    ex: ['Reading the table', 'At 1,000 units, labour costs $1,000 + 1,000 × $6 = $7,000 and capital costs $9,000 + 1,000 × $2 = $11,000. At 4,000 units the figures are $25,000 and $17,000. The methods cost the same at 2,000 units. A firm that expects to sell 4,000 every month should choose machines. A firm unsure of its sales may prefer labour, because it is easier to reduce hours than to sell a machine.'],
    not: [['A capital-intensive firm uses no workers.', 'A capital-intensive firm uses a high proportion of capital compared with labour, but still needs workers to run and maintain the machines.'], ['Capital-intensive production is always better because it is modern.', 'It suits large-scale, standard products. For small orders or personal services, labour-intensive production is often cheaper and gives better service.']],
    tip: 'A “discuss” answer on switching to machines should cover two groups, such as owners and workers, and the time period: high cost at first, lower cost per unit later.'
  },
  2908: {
    steps: [
      'Production is a total. Productivity is a rate: output per unit of input, usually output per worker or per hour. A firm can raise one without the other, for example by hiring more workers who are no more productive than before.',
      'Productivity matters because it affects cost per unit. If each worker makes more, the wage is spread over more units. That lets a firm cut its price, raise wages without raising prices, or earn more profit. For a country it means more output from the same workforce, more competitive exports and higher living standards.'
    ],
    chain: ['Why higher productivity can help exports', ['A government pays for training, so workers become more skilled.', 'Each worker produces more in an hour: productivity rises.', 'So labour cost per unit falls, even if wages stay the same.', 'So firms can charge lower prices abroad and still make a profit.', 'So exports become more competitive and export sales are likely to rise.']],
    ex: ['Productivity and cost per unit', 'Twenty workers make 500 shirts a day: 500 ÷ 20 = 25 each. After new machines are installed, the same twenty make 620: 620 ÷ 20 = 31 each. The rise is 6 ÷ 25 × 100 = 24%. If each worker is paid $100 a day, labour cost per shirt falls from $2,000 ÷ 500 = $4.00 to $2,000 ÷ 620 = $3.23. Whether the firm is better off overall also depends on the cost of the machines.'],
    not: [['Output rose, so productivity rose.', 'Output can rise because more workers were hired. Productivity rises only if output per worker (or per hour) rises.'], ['Investment is money saved in a bank.', 'In economics, investment is spending on capital goods, such as machines and buildings. It can raise productivity.']],
    tip: 'If you are given output and workers, work out output per worker before you write anything. Production can rise while productivity falls.'
  },
  2909: {
    steps: [
      'Fixed costs, such as rent, have to be paid even if nothing is made. Variable costs, such as raw materials, depend on output. The quickest test: would this cost be zero if the firm made nothing this month?',
      'Average fixed cost always falls as output rises, because the same total is shared by more units. Average variable cost usually falls at first, then rises as the firm gets crowded and pays overtime. Average total cost is the two added together, so it is often U-shaped.'
    ],
    table: [['Output', 'FC', 'VC', 'TC', 'AFC', 'AVC', 'ATC'], ['0', '$120', '$0', '$120', '–', '–', '–'], ['10', '$120', '$60', '$180', '$12', '$6', '$18'], ['20', '$120', '$100', '$220', '$6', '$5', '$11'], ['30', '$120', '$180', '$300', '$4', '$6', '$10'], ['40', '$120', '$320', '$440', '$3', '$8', '$11']],
    ex: ['Filling in missing costs', 'Suppose you know only that TC is $120 at zero output and $440 at 40 units. TC at zero output is all fixed cost, so FC = $120. Then VC at 40 = 440 − 120 = $320, AVC = 320 ÷ 40 = $8, AFC = 120 ÷ 40 = $3 and ATC = 440 ÷ 40 = $11. Check: AFC + AVC = 3 + 8 = 11. In the table, average total cost is lowest at 30 units, where it is $10.'],
    not: [['Fixed costs never change.', 'Fixed costs do not change with output in the short run. Rent can still go up when the landlord raises it.'], ['Average fixed cost is constant because fixed cost is constant.', 'Total fixed cost is constant. Average fixed cost falls as output rises, because it is spread over more units.']],
    tip: 'In a cost table, find FC first (TC when output is zero). Every other column follows from it.'
  },
  2911: {
    steps: [
      'Profit maximisation means making the gap between total revenue and total cost as large as possible. It is not the same as selling as much as possible: beyond a certain output, a lower price or higher costs eat into profit.',
      'Other aims often support profit later. A firm may cut its price to gain market share now, accept a small profit while it grows, and then enjoy economies of scale. In a recession a firm may only want to survive, so it accepts any price that brings in enough cash to continue. Some firms, and many state-owned ones, put social welfare first.'
    ],
    table: [['Price', 'Units sold', 'Total revenue', 'Total cost', 'Profit'], ['$10', '100', '$1,000', '$700', '$300'], ['$9', '150', '$1,350', '$960', '$390'], ['$8', '200', '$1,600', '$1,280', '$320']],
    ex: ['Objective decides price', 'Using the table: a firm that wants maximum profit charges $9, because $1,350 − $960 = $390 is the largest profit. A firm that wants growth charges $8: it sells 200 units and has the highest revenue, $1,600, but earns only $320. The same firm might charge $8 this year to win customers and $9 later, so the objective can change with time.'],
    not: [['The aim of every firm is to make as much revenue as possible.', 'Many firms aim to maximise profit, the difference between total revenue and total cost. Others aim for survival, growth or social welfare.'], ['A firm that makes a loss has failed.', 'A new firm, or a firm in a recession, may accept a loss for a time because its objective is survival or growth.']],
    tip: 'Link the objective to the situation: a new firm or a recession suggests survival, a fast-growing market suggests growth, and a charity or state firm suggests social welfare.'
  },
  2892: {
    steps: [
      'Without money, people would have to barter: swap goods directly. Barter needs a double coincidence of wants (you must find someone who has what you want and wants what you have), and it is hard to compare values or to divide goods.',
      'Money solves this through four functions. It is a medium of exchange (accepted in payment), a unit of account (prices are measured in it), a store of value (it can be saved to spend later) and a standard of deferred payment (debts can be agreed now and paid later).',
      'To do these jobs well, money should be acceptable, durable, portable, divisible, uniform (each unit the same) and limited in supply. Today most money is bank deposits rather than notes and coins.'
    ],
    table: [['Function', 'What it means', 'Example'], ['Medium of exchange', 'Accepted as payment for goods and services', 'Paying for lunch by card'], ['Unit of account', 'A common measure of value', 'Comparing two phones by their prices'], ['Store of value', 'Keeps value over time', 'Saving part of your wages'], ['Standard of deferred payment', 'Debts can be settled later', 'A loan repaid over two years']],
    ex: ['Barter’s problem', 'A farmer with rice wants shoes. The shoemaker has shoes but wants fish, not rice. Without money there is no double coincidence of wants, so no trade happens. With money, the farmer sells rice to anyone, then buys shoes.'],
    not: [['A function of money is that it is durable.', 'Durability is a characteristic of money. The functions are what money does: medium of exchange, unit of account, store of value, standard of deferred payment.'], ['Money is only notes and coins.', 'Most money today is held as bank deposits and moved electronically.']],
    tip: 'Keep functions (what money does) and characteristics (what makes something good money) separate. Questions often ask for one and penalise the other.'
  },
  2893: {
    steps: [
      'Commercial banks are private firms that aim to make a profit. They accept deposits from households and firms, lend to borrowers (loans, overdrafts, mortgages) and provide ways to pay. They profit because they charge borrowers a higher interest rate than they pay savers.',
      'A central bank is the country’s monetary authority. It issues notes and coins, acts as the government’s bank, acts as the bankers’ bank (and as lender of last resort to commercial banks in difficulty), manages foreign currency reserves, and usually sets the main interest rate as part of monetary policy.',
      'When the central bank raises its interest rate, commercial banks usually raise the rates they charge and pay. Borrowing becomes more expensive and saving more rewarding, so spending tends to fall.'
    ],
    table: [['', 'Central bank', 'Commercial bank'], ['Owned by', 'Usually the state', 'Private shareholders'], ['Main aim', 'Stable prices and a stable banking system', 'Profit'], ['Customers', 'The government and commercial banks', 'Households and firms'], ['Sets interest rates?', 'Sets the main (base) rate', 'Sets its own rates, which follow the base rate']],
    ex: ['Passing on a rate rise', 'The central bank raises its rate from 3% to 4%. A commercial bank raises its mortgage rate by about the same amount. A household with a $100,000 loan pays roughly $1,000 more in interest a year, so it has less to spend on other things.'],
    not: [['The central bank lends money to households to buy houses.', 'Commercial banks lend to households; the central bank lends to the government and to commercial banks.'], ['Commercial banks set the country’s interest rate.', 'The central bank sets the main rate; commercial banks set their own rates in response.']],
    tip: 'If asked for functions of a central bank, give the function and a short consequence: “lender of last resort, so a bank in difficulty can borrow and depositors are protected”.'
  },
  2910: {
    steps: [
      'Revenue is the money a firm receives from selling its output. Total revenue (TR) = price × quantity sold. Average revenue (AR) = total revenue ÷ quantity sold, which is simply the price when every unit sells at the same price.',
      'Revenue is not profit. Profit = total revenue − total cost. A firm can raise its revenue and still make less profit if its costs rise faster.',
      'Whether a price change raises revenue depends on price elasticity of demand: a price cut raises total revenue only if quantity sold rises by a larger percentage than price falls.'
    ],
    table: [['Price per coffee', 'Coffees sold', 'Total revenue', 'Average revenue'], ['$3.00', '400', '$1,200', '$3.00'], ['$2.70', '480', '$1,296', '$2.70'], ['$2.40', '520', '$1,248', '$2.40']],
    ex: ['Working with revenue', 'A café sells 400 coffees a day at $3.00: TR = 3.00 × 400 = $1,200. Cutting the price to $2.70 raises sales to 480: TR = $1,296, a rise of $96. A further cut to $2.40 raises sales to 520, but TR falls to $1,248. If the café’s total cost is $900 a day, its profit at $2.70 is $1,296 − $900 = $396.'],
    not: [['Revenue is the money left after paying costs.', 'That is profit. Revenue is all the money received from sales, before costs.'], ['Cutting price always increases revenue because more is sold.', 'It only increases total revenue if the percentage rise in sales is bigger than the percentage cut in price.']],
    tip: 'In calculations, write the formula first (TR = P × Q), show the substitution and give units ($). Working earns marks even if the final number slips.'
  },
  2912: {
    steps: [
      'A competitive market has many firms selling similar products to many buyers, with low barriers to entry and good information about prices. No single firm can set the market price: if one charges more, customers go to its rivals.',
      'Competition pushes firms to keep costs and prices low, improve quality and offer choice. If firms in the market make high profits, new firms are attracted in, which increases supply and pushes profits back down.',
      'There are drawbacks. Small firms may not benefit from economies of scale, so their costs can be higher than a large firm’s, and low profits leave little money for research and development.'
    ],
    table: [['Feature', 'Competitive market', 'Monopoly'], ['Number of sellers', 'Many', 'One (or one dominant firm)'], ['Barriers to entry', 'Low', 'High'], ['Products', 'Similar', 'Few or no close substitutes'], ['Control over price', 'Little: firms follow the market price', 'Price maker'], ['Long-run profits', 'Normally modest', 'Can stay high']],
    ex: ['A street of food stalls', 'Twenty stalls sell similar noodles. When one raises its price from $4 to $5, most customers walk to the next stall, so its sales collapse. To win customers, stalls compete on price, speed and taste. When a stall makes high profits, new stalls open nearby, and prices are pushed back down.'],
    not: [['In a competitive market, firms set their own prices freely.', 'A firm in a competitive market has little control over price: if it charges more than rivals, it loses customers.'], ['Competition is always better for everyone.', 'Competition usually means lower prices and more choice, but small firms may have higher costs and less money for research.']],
    tip: 'For a “discuss” question, weigh lower prices, choice and efficiency against lost economies of scale and less research, and say which matters more for the market in the question.'
  },
  2913: {
    steps: [
      'A pure monopoly is the only seller in a market. In practice a firm with a very large market share is often called a monopoly. It survives because barriers to entry keep rivals out: legal barriers (patents, licences), economies of scale that let it undercut newcomers, control of a key resource, or a strong brand.',
      'Because buyers have few or no close substitutes, a monopoly is a price maker. It can charge more and supply less than a competitive market would, offer less choice, and has less pressure to keep costs down or improve service.',
      'Monopoly can also bring benefits. Large output can bring economies of scale and lower costs per unit, high profits can fund research and development, and in some industries (water pipes, rail tracks) one network is cheaper than several competing ones: a natural monopoly.'
    ],
    ex: ['Weighing a monopoly', 'A country has one railway company. It can raise fares because most passengers have no close alternative for long journeys, and complaints about service may not cost it customers. But building a second rail network would be enormously expensive, so one firm, regulated by the government, may serve passengers at lower cost per journey.'],
    not: [['A monopoly can charge any price it likes and still sell as much.', 'A monopoly chooses its price, but demand still limits it: at a higher price it sells less.'], ['Monopolies are always bad for consumers.', 'They can mean higher prices and less choice, but economies of scale and research spending can benefit consumers.']],
    tip: 'Name a specific barrier to entry from the question’s context, then explain how it lets the firm keep prices high. Balance with at least one benefit before you conclude.'
  },

  /* ---------------- 4 Government and the macroeconomy ---------------- */
  2914: {
    steps: [
      'Governments usually pursue six aims: economic growth, full employment (low unemployment), stable prices, a stable balance of payments, redistribution of income, and environmental sustainability. Several support one another: when people have jobs and incomes, tax revenue rises, poverty falls and more can be spent on services.',
      'Each aim needs a reason and a measure. “Low inflation” is an aim. The reason is that stable prices protect the purchasing power of people on fixed incomes and let firms plan. The measure is the rate of change of the CPI. Without a measure, nobody could say whether the aim had been met.'
    ],
    table: [['Aim', 'Why it matters', 'How it is measured'], ['Economic growth', 'Higher output, incomes and living standards', '% change in real GDP'], ['Low unemployment', 'Uses labour, raises incomes and tax revenue', 'Unemployed as a % of the labour force'], ['Price stability', 'Protects savings, helps planning and exports', '% change in the CPI'], ['Balance of payments stability', 'Avoids rising debt to other countries', 'Current account balance'], ['Redistribution of income', 'Less poverty, fairer chances', 'Poverty rate, income gap'], ['Environmental sustainability', 'Protects resources for the future', 'Emissions, resource use']],
    ex: ['Which aim comes first?', 'A country has inflation of 9%, unemployment of 4% and growth of 3%. Growth is positive and unemployment is low, so price stability is likely to come first: at 9%, savings lose value quickly and exports become dearer. A few years later inflation is 2% but unemployment is 11%. Now jobs are likely to be the priority. The aims stay the same, but their order depends on the state of the economy.'],
    not: [['The government aims for zero inflation.', 'Governments usually aim for low and stable inflation, often around 2%. A small positive target leaves some room before prices start to fall.'], ['Full employment means everyone has a job.', 'Full employment means that almost everyone who is willing and able to work can find a job. Some people are always between jobs.']],
    tip: 'Do not confuse aims with policies. Low unemployment is an aim. Cutting income tax is a policy used to reach it.'
  },
  2915: {
    steps: [
      'Aims conflict when a policy that helps one harms another. Many conflicts come from total demand. More demand creates jobs and growth, but near full capacity it also pushes up prices, and households with higher incomes buy more imports.',
      'Aims can also support each other. Growth creates jobs, and jobs reduce poverty. Supply-side policies can help several aims at once, because extra capacity lets output rise without prices rising. So the size of a conflict depends on how much spare capacity there is, and which policy is used.'
    ],
    chain: ['Low unemployment against stable prices', ['The government cuts taxes to reduce unemployment.', 'Households have more disposable income, so consumer spending rises.', 'Firms hire more workers, and unemployment falls.', 'With few unemployed workers left, firms compete for staff by raising wages, and factories are already full.', 'Costs and demand both rise, so prices rise faster: price stability is harmed.']],
    table: [['Pursuing', 'May harm', 'Because'], ['Low unemployment', 'Price stability', 'Wages and spending rise near full capacity'], ['Growth', 'Current account', 'Higher incomes are spent partly on imports'], ['Growth', 'Environment', 'More output uses energy and creates waste'], ['Price stability', 'Growth and jobs', 'Higher interest rates reduce spending'], ['Redistribution', 'Growth', 'High taxes may reduce the incentive to work and invest']],
    ex: ['Must growth cause inflation?', 'Two countries both grow by 5%. In the first, unemployment falls from 12% to 9%: firms had idle workers and machines, so output rose without much pressure on prices. In the second, unemployment was already 3%: firms had to offer higher wages to find staff, and prices rose by 7%. The same growth caused high inflation only where there was little spare capacity.'],
    not: [['Growth and low inflation can never happen together.', 'They can, if there is spare capacity or if supply-side policies raise productive capacity as demand grows.'], ['Economic growth always increases unemployment because machines replace people.', 'Growth usually reduces unemployment, because firms need more workers to produce more.']],
    tip: 'Explain a conflict with one policy and one full chain from the first aim to the second. A list of pairs of aims, without the link, does not explain anything.'
  },
  2916: {
    steps: [
      'The budget balance covers one year: government revenue minus government spending. National debt is the total still owed from all the past years. A government can have a smaller deficit than last year and still see its debt grow.',
      'A deficit is not always bad. Borrowing to build roads or schools can raise future output and tax revenue. Borrowing during a recession supports jobs when private spending is weak. The dangers are interest payments, which have an opportunity cost, and extra demand that causes inflation if the economy is already at full capacity.',
      'The balance also changes by itself. In a recession fewer people pay income tax and more claim benefits, so the deficit grows without any new policy.'
    ],
    chain: ['Why a recession widens a budget deficit', ['Output falls, so firms make less profit and employ fewer workers.', 'So revenue from income tax and profits tax falls, and lower spending cuts sales tax.', 'At the same time more people claim unemployment benefit, so government spending rises.', 'Revenue falls while spending rises, so the deficit grows.', 'The government borrows more, and future interest payments rise.']],
    ex: ['Deficit and debt', 'A government raises $200 billion and spends $230 billion. The budget deficit is $30 billion. If the national debt was $400 billion, it rises to $430 billion. The next year the deficit falls to $10 billion: the deficit is smaller, but the debt still rises, to $440 billion. To reduce the debt, the government needs a budget surplus.'],
    not: [['A budget deficit means that a country imports more than it exports.', 'That is a trade deficit. A budget deficit means that government spending is greater than government revenue.'], ['A budget deficit is the same as national debt.', 'A deficit is the shortfall in one year. National debt is the total the government owes from past borrowing.']],
    tip: 'Read “deficit” carefully. Budget deficit: government spending and revenue. Current account deficit: money flowing between countries. Mixing them up can lose the whole answer.'
  },
  2917: {
    steps: [
      'To classify a tax, ask two separate questions. What is it charged on? A tax on income, profits or wealth is direct. A tax on spending is indirect. How does the share of income change? If richer people pay a larger percentage, it is progressive. If everyone pays the same percentage, it is proportional. If poorer people pay a larger percentage, it is regressive.',
      'The percentage is what counts, not the amount. A person earning $50,000 may pay more sales tax in dollars than a person earning $20,000 and still pay a smaller share of income, so the tax is regressive.',
      'Taxes change behaviour. A higher income tax cuts take-home pay, which may reduce the incentive to work longer, although some people work more to keep the same income. A tax on profits leaves firms less to invest. A tax on imports protects domestic producers but raises prices.'
    ],
    fig: { k: 'rates', title: 'Three kinds of tax', caption: 'As income rises, the percentage of income paid rises with a progressive tax, stays the same with a proportional tax and falls with a regressive tax.' },
    ex: ['Working out who pays more', 'Income tax: the first $10,000 is tax-free, the next $20,000 is taxed at 10% and anything above $30,000 at 30%. Lee earns $20,000 and pays 10% of $10,000 = $1,000, which is 5% of income. Mia earns $50,000 and pays 10% of $20,000 + 30% of $20,000 = $2,000 + $6,000 = $8,000, or 16%. The tax is progressive. If both also pay $600 in fuel tax, that is 3% of Lee’s income but 1.2% of Mia’s: regressive.'],
    not: [['A progressive tax means that rich people pay more tax.', 'A progressive tax takes a larger percentage of income as income rises. Under a proportional tax, rich people also pay more in total.'], ['Mia pays 30% of all her income because she is in the 30% band.', 'The higher rate applies only to the part of income above $30,000.']],
    tip: 'When you discuss a tax rise, cover at least two groups from consumers, workers, firms and government, and say what the revenue could be spent on.'
  },
  2918: {
    steps: [
      'Fiscal policy changes total demand in two ways. Government spending adds to demand directly: a new school pays builders. Tax works indirectly: a tax cut raises disposable income, and households then choose how much of it to spend. Some is saved and some goes on imports, so part of a tax cut never reaches domestic firms.',
      'The effect depends on where the economy starts. With idle workers and factories, extra demand raises output and jobs. At full capacity, output cannot rise much, so prices rise instead.',
      'How the money is spent matters as well. Spending on education or transport raises demand now and capacity later. Higher benefits for low incomes reduce inequality, and are mostly spent, so they raise demand quickly.'
    ],
    chain: ['How fiscal policy can reduce unemployment', ['The government spends $2 billion on building new hospitals.', 'Construction firms receive orders and hire more workers.', 'Those workers spend their wages in shops and restaurants.', 'So other firms’ sales rise and they hire more workers too.', 'Output and employment rise, as long as there are unemployed workers with suitable skills.']],
    table: [['', 'Expansionary', 'Contractionary'], ['Government spending', 'Higher', 'Lower'], ['Taxes', 'Lower', 'Higher'], ['Total demand', 'Rises', 'Falls'], ['Helps with', 'Growth and unemployment', 'Inflation and import spending'], ['Risk', 'Inflation, a larger budget deficit', 'Lower output, fewer jobs']],
    ex: ['Discuss: will an income tax cut increase growth?', 'For: workers keep more of their pay, so they spend more, firms expand and output rises. The reward for extra work is higher, which may raise the labour supply. Against: in a time of uncertainty households may save the money, some is spent on imports, and lower tax revenue may force cuts in education. Judgement: a tax cut is most likely to raise growth if it goes to people on lower incomes, who spend most of it, and if there is spare capacity.'],
    not: [['Fiscal policy means changing interest rates.', 'Fiscal policy uses government spending and taxation. Changing interest rates is monetary policy.'], ['Higher government spending always increases output.', 'It increases output when there is spare capacity. Near full capacity it mostly raises prices and imports.']],
    tip: 'State the tool, the first effect, and then each link to the aim in the question. Before you conclude, ask: “Is there spare capacity?”'
  },
  2919: {
    steps: [
      'Interest rates reach the economy by several routes at once. Borrowing gets dearer, so households buy fewer cars and firms delay new machines. Saving pays more. People with mortgages have less left to spend. Higher rates also attract foreign savers, who must buy the currency first, so its value may rise.',
      'Monetary policy is flexible: rates can be changed quickly and do not need a new tax law. But the full effect can take a year or more, and it is uneven. A rate rise hits borrowers hard and helps savers. And when confidence is very low, even cheap loans may not persuade people to borrow.'
    ],
    chain: ['How a higher interest rate lowers inflation', ['The central bank raises its interest rate.', 'Loans and mortgages cost more, and saving earns more.', 'So consumption and investment fall, and total demand grows more slowly.', 'Firms find it harder to sell, so they raise prices more slowly.', 'The currency may also rise in value, which makes imported goods and materials cheaper.', 'So the rate of inflation falls, although output and jobs may fall too.']],
    ex: ['What a rate rise costs a household', 'A family owes $50,000 and pays interest at 4%: $2,000 a year. The rate rises to 6%, so interest becomes $3,000 a year. The family has $1,000 less to spend on meals and holidays. A retired couple with $50,000 in savings may receive about $1,000 more. The effect on total spending depends on which group reacts more. Borrowers usually spend most of their income, so spending is likely to fall.'],
    not: [['The government lowers taxes as part of monetary policy.', 'Taxes and government spending are fiscal policy. Monetary policy covers interest rates, the money supply and the exchange rate.'], ['Raising interest rates makes prices fall.', 'It slows the rise in prices. If inflation falls from 6% to 3%, prices are still rising, but more slowly.']],
    tip: 'Use at least two routes (borrowing, saving, mortgages, exchange rate) and end with the aim asked about. Mention the time lag when you evaluate.'
  },
  2920: {
    steps: [
      'Supply-side policies aim to increase total supply: how much the economy is able to produce. Fiscal and monetary policy mainly change how much people want to buy. The test is simple: does this policy raise the quantity or quality of resources, or make them work better?',
      'They fall into two groups. Some rely on the government spending more: education, training, infrastructure. Others rely on markets working more freely: lower taxes on income and profits, deregulation, privatisation, and changes to labour laws. The first group costs public money and is slow. The second may cost less, but may increase inequality or weaken protection for workers.'
    ],
    table: [['Policy', 'How it raises total supply', 'Main drawback'], ['Education and training', 'Workers become more skilled and mobile', 'Takes years and costs a lot'], ['Infrastructure', 'Faster, cheaper transport cuts firms’ costs', 'Large cost, disruption while building'], ['Lower income tax', 'More reward for working', 'Less tax revenue, may help high earners most'], ['Lower tax on profits', 'Firms keep more to invest', 'Firms may pay owners instead'], ['Deregulation', 'New firms can enter, more competition', 'Safety or the environment may suffer'], ['Privatisation', 'Profit gives a reason to cut waste', 'May create a private monopoly']],
    ex: ['Is it really a supply-side policy?', 'A government spends $1 billion on a railway. While it is being built, builders’ wages raise total demand: a fiscal effect. Once it opens, goods and workers move faster and firms’ costs fall for many years: a supply-side effect. So one policy can do both. In contrast, raising pensions increases spending but does not raise productive capacity, so it is not a supply-side policy.'],
    not: [['Supply-side policy means shifting the supply curve of one product.', 'Supply-side policy aims to increase the total supply, or productive capacity, of the whole economy.'], ['Supply-side policies work quickly because they are done by the government.', 'Many take a long time. A training scheme may take years before it raises productivity.']],
    tip: 'Explain the link to productivity or incentives. “Education is a supply-side policy because more skilled workers can produce more per hour” is complete. “Education helps the economy” is not.'
  },
  2921: {
    steps: [
      'Supply-side policies are attractive because they can help several aims together. Raising demand often means choosing between more jobs and stable prices. Raising capacity can give both: more is produced, at lower cost.',
      'But judge each policy by its actual effect. Training raises output only if there are jobs that use the skill. Lower profits tax helps only if firms invest the money. During a recession, weak demand is the problem, so making the economy able to produce more does little until spending recovers.'
    ],
    chain: ['Training and four aims', ['The government pays for training, so workers’ skills improve.', 'Productivity rises, so cost per unit falls and firms can produce more: economic growth.', 'Lower costs reduce the pressure to raise prices: price stability.', 'Workers can fill jobs in growing industries: lower structural unemployment.', 'Cheaper, better goods are easier to export: the current account may improve.']],
    table: [['Aim', 'Likely effect', 'What it depends on'], ['Growth', 'Potential output rises', 'Whether there is demand for the extra output'], ['Low inflation', 'Costs per unit fall', 'Time: benefits arrive slowly'], ['Low unemployment', 'More people fit the vacancies', 'Whether machines replace workers'], ['Current account', 'Exports become more competitive', 'Exchange rate and demand abroad'], ['Redistribution', 'Better chances for low-paid workers', 'Type of policy: tax cuts may widen the gap']],
    ex: ['Discuss: is spending on education the best way to reduce unemployment?', 'For: if workers lack the skills that firms need, training removes the cause, and the benefit can last for a working lifetime. Against: it takes years, has an opportunity cost, and does not help if firms are not hiring because sales are weak. Judgement: it is likely to be the best policy for structural unemployment. For cyclical unemployment in a recession, lower interest rates or higher government spending would act sooner.'],
    not: [['Supply-side policies have no disadvantages because they raise output.', 'They can be costly and slow, and some, such as deregulation or tax cuts for high earners, can harm workers or increase inequality.'], ['Supply-side policies reduce inflation by reducing demand.', 'They reduce inflation by raising productivity and capacity, so costs per unit fall and supply can keep up with demand.']],
    tip: 'Pick one policy and follow it through to the aim in the question. A clear chain for training is worth more than a list of six policies.'
  },
  2922: {
    steps: [
      'Real GDP removes the effect of rising prices, so it measures the change in what was actually produced. If prices double and output stays the same, money GDP doubles but nobody has more goods.',
      'Three numbers are easy to confuse: the level of real GDP, its growth rate, and real GDP per head. If growth falls from 5% to 2%, output is still rising, only more slowly. Output falls only when growth is negative. And if the population grows faster than real GDP, output per head falls even though the economy is growing.'
    ],
    table: [['Year', 'Growth of real GDP', 'What happens to output'], ['1', '5%', 'Rises quickly'], ['2', '2%', 'Rises more slowly'], ['3', '0%', 'Stays the same'], ['4', '−1%', 'Falls']],
    ex: ['Growth, but lower output per head', 'Real GDP rises from $500 billion to $515 billion: 15 ÷ 500 × 100 = 3% growth. The population rises from 10 million to 10.5 million. Real GDP per head was $500 billion ÷ 10 million = $50,000. It is now $515 billion ÷ 10.5 million = about $49,048. Output grew by 3%, but the population grew by 5%, so average output per person fell by about 1.9%.'],
    not: [['The growth rate fell, so the economy got smaller.', 'If the growth rate falls but is still positive, the economy is still growing, only more slowly. It shrinks only when growth is negative.'], ['GDP measures how much money a country has.', 'GDP measures the value of the goods and services produced in a country in a period of time.']],
    tip: 'Before you compare growth figures, check three things: real or money GDP, total or per head, and level or percentage change.'
  },
  2923: {
    steps: [
      'Growth can mean two things. Actual growth is a rise in output now, for example because unemployed workers find jobs. Potential growth is a rise in the most the economy could produce, because it has more or better resources. The first is limited by the second.',
      'The gains can be wide but are not automatic. Higher output usually means more jobs, higher incomes and more tax revenue, which can pay for health and education. But if the gains go mainly to a few owners, or come from cutting down forests, average income rises while many people are no better off, or the future is harmed.'
    ],
    fig: { k: 'ppc', x: 'Consumer goods', y: 'Capital goods', shift: [1.2, 1.2], pts: [[45, 45, 'U'], [60, 80, 'A']], arrow: true, title: 'Two kinds of growth', caption: 'Moving from U to A, by using idle workers and machines, is actual growth: the curve does not move. The outward shift of the curve, from more or better resources, is potential growth.' },
    chain: ['From investment to higher living standards', ['Firms invest in new machines.', 'Each worker can produce more, so productivity and potential output rise.', 'Firms can sell more and pay higher wages.', 'Households can buy more goods and services, and the government collects more tax.', 'If the tax is spent on health and education, living standards rise for more of the population.']],
    ex: ['Does growth always help?', 'A country grows by 7% a year from logging. Incomes and jobs in the industry rise, and exports earn foreign currency. But forests are cut faster than they grow back, so future income falls, and flooding costs farmers their crops, an external cost. If the profits go to a few owners, inequality rises. The growth is real, but it may not be sustainable, so 7% overstates its long-term benefit.'],
    not: [['Economic growth shifts the PPC to the right every time.', 'Only an increase in productive capacity shifts the PPC. Growth from using idle resources is a movement from inside towards the curve.'], ['Growth means that everyone is richer.', 'Growth raises total output. Who gains depends on how income is distributed and on whether the population is growing.']],
    tip: 'Causes need a mechanism: “more investment raises the quantity and quality of capital, so workers can produce more”. For consequences, name who gains and who may lose.'
  },
  2924: {
    steps: [
      'A recession is a fall in real GDP, often defined as two quarters in a row. It feeds on itself: lower spending by one group is lower income for another.',
      'It can begin on either side of the economy. On the demand side: a fall in house prices or confidence, higher interest rates, or a recession in a country that buys your exports. On the supply side: a jump in oil prices, a natural disaster, or a pandemic that stops people from working.',
      'Not everyone loses equally. Firms that sell luxuries, cars and holidays are hit hard, while discount shops may gain. Imports often fall, so a current account deficit can shrink, and inflation usually slows if the cause is weak demand.'
    ],
    chain: ['How a recession spreads', ['Households lose confidence, so they save more and spend less.', 'Firms sell less, so they cut output, overtime and jobs.', 'Workers who lose their jobs have less income and cut their own spending.', 'So other firms’ sales fall too, and they delay investment.', 'Output keeps falling until something, such as lower interest rates or higher government spending, raises demand.']],
    table: [['Group', 'Likely effect'], ['Consumers', 'Lower income, though prices may rise more slowly'], ['Workers', 'Unemployment, fewer hours, smaller pay rises'], ['Firms', 'Lower sales and profit, and some close'], ['Government', 'Less tax revenue and more spending on benefits'], ['Trade', 'Imports fall, but exports fall too if other countries are also in recession']],
    ex: ['Lasting damage', 'Unemployment rises from 5% to 9% during a recession. Even after output recovers, some workers have been out of work for two years and their skills are out of date. Firms that closed do not reopen, and investment that was cancelled means older machines. So the quantity and quality of resources have fallen, and the country’s potential output is lower than it would have been.'],
    not: [['A recession is when growth slows down.', 'A recession is when real GDP falls, usually for two quarters in a row. Slower growth is not a recession while output is still rising.'], ['In a recession prices fall.', 'In a recession the rate of inflation usually falls. Prices may still be rising slowly.']],
    tip: 'To analyse a recession, follow the money: whose spending falls, whose income is that, and what do they do next?'
  },
  2925: {
    steps: [
      'First decide what is holding growth back. If factories are quiet and people are looking for work, the problem is demand, so fiscal or monetary policy fits. If firms are busy but cannot find skilled staff, or the roads are jammed, the problem is supply, so more demand would mostly raise prices.',
      'The best answers combine the two and think about time. Demand policies can start to work within a year or two. Supply-side policies often take longer but raise the limit on output, so growth can continue without inflation.'
    ],
    table: [['Policy', 'How it raises growth', 'Works best when', 'Risk'], ['Lower interest rates', 'Cheaper borrowing raises spending and investment', 'Confidence is reasonable', 'Inflation'], ['Lower taxes', 'More disposable income is spent', 'There is spare capacity', 'Larger budget deficit'], ['Government investment', 'Demand now, capacity later', 'Projects are well chosen', 'Opportunity cost'], ['Education and training', 'Higher productivity', 'Firms need the skills', 'Slow to take effect']],
    chain: ['Lower interest rates and growth', ['The central bank cuts interest rates.', 'It is cheaper for firms to borrow, so they buy new machines, and households buy more on credit.', 'Total demand rises, so firms with spare capacity produce more: actual growth.', 'Later, the new machines raise productivity: potential growth.', 'If firms expect sales to stay weak, though, they may not borrow even at a low rate.']],
    ex: ['Matching policy to problem', 'Country X has 11% unemployment and factories using 65% of their capacity. Country Y has 3% unemployment and firms report a shortage of engineers. In X, lower interest rates or more government spending can raise output with little risk of inflation. In Y the same policies would mostly raise prices and wages. Y should train engineers, or allow skilled immigration, even though it takes longer.'],
    not: [['The government should use supply-side policies because the economy is in recession.', 'In a recession the main problem is often weak demand, so expansionary fiscal or monetary policy is likely to work sooner.'], ['Raising government spending costs nothing if it creates growth.', 'Spending has an opportunity cost and may increase the deficit, although faster growth can bring back some of it as tax revenue.']],
    tip: 'Use the data in the question. High unemployment points to demand policies. Skill shortages and high inflation point to supply-side policies.'
  },
  2926: {
    steps: [
      'A person counts as unemployed only if all three are true: without a job, available to start work, and actively looking. Full-time students, retired people and those who have stopped looking are outside the labour force. They are not employed and not unemployed.',
      'This can make the rate misleading. If people give up looking, the rate falls although nobody found work. If some have a few hours a week but want full-time work, they count as employed. So check the number of people employed as well as the unemployment rate.',
      'The two measures also differ. A labour force survey asks a sample of people, so it includes those who are not entitled to benefits, but it costs money and has sampling errors. The claimant count is cheap and quick, but misses unemployed people who cannot or do not claim.'
    ],
    table: [['', 'Before', 'After 0.4 million stop looking'], ['Employed', '27.6 million', '27.6 million'], ['Unemployed', '2.4 million', '2.0 million'], ['Labour force', '30.0 million', '29.6 million'], ['Unemployment rate', '8.0%', '6.8%']],
    ex: ['A fall that is not good news', 'At first the rate is 2.4 ÷ (27.6 + 2.4) × 100 = 2.4 ÷ 30 × 100 = 8%. Then 0.4 million unemployed people give up looking for work, so they leave the labour force. The rate is now 2.0 ÷ (27.6 + 2.0) × 100 = 2.0 ÷ 29.6 × 100 = about 6.8%. The rate fell, but not one extra person is in work.'],
    not: [['The unemployment rate is the unemployed divided by the population.', 'It is the unemployed divided by the labour force (employed plus unemployed), multiplied by 100.'], ['Everyone without a job is unemployed.', 'Unemployed people are available for work and actively looking for a job. Retired people, for example, are not in the labour force.']],
    tip: 'In a calculation, find the labour force first: employed plus unemployed. Leave out anyone who is not working and not looking.'
  },
  2927: {
    steps: [
      'Each type of unemployment has its own cause, and the cause decides how long it lasts and which policy works. Frictional: people between jobs, usually for a short time. Structural: industries shrink and workers’ skills or location no longer fit, sometimes for years. Cyclical: too little total demand, so firms in many industries cut jobs. Seasonal: work that exists only at certain times of the year.',
      'The costs spread out from the worker. One lost job means less income for a family, less spending in local shops, less tax and more benefits for the government, and lost output for the economy that can never be recovered. If many people in one town lose their jobs, the effects are concentrated there.'
    ],
    table: [['Type', 'Cause', 'Example'], ['Frictional', 'Time needed to search for a job', 'A graduate looking for her first post'], ['Structural', 'Change in the pattern of demand or in technology', 'Bank clerks replaced by online banking'], ['Cyclical', 'Low total demand in a recession', 'Builders, waiters and drivers all laid off together'], ['Seasonal', 'Demand changes with the time of year', 'Ski instructors in summer']],
    chain: ['From one factory closing to a poorer town', ['A factory closes and 800 workers lose their wages.', 'They spend less in local shops and cafés.', 'So those businesses earn less and cut jobs too.', 'The government collects less tax and pays more in benefits, so it has less for local services.', 'Workers unemployed for a long time lose skills, so new jobs become harder to get.']],
    ex: ['Which type is it?', 'A travel agent loses her job because customers now book online. That is structural: demand for her skill has fallen for good. If she lost it because a recession cut spending on holidays, it would be cyclical. If she worked only in the summer rush, seasonal. The same job can be lost for different reasons, so look for the cause in the question, not the occupation.'],
    not: [['Structural unemployment happens when the economy is in recession.', 'That is cyclical unemployment. Structural unemployment is caused by long-term changes in industries, so workers have the wrong skills or live in the wrong place.'], ['Unemployment has no benefits at all.', 'It is mostly harmful, but firms may find it easier to recruit, and wage and price rises may slow.']],
    tip: 'Consequences questions often name a group. Match it: workers (income, skills), firms (sales, easier recruitment), government (tax, benefits), economy (lost output).'
  },
  2928: {
    steps: [
      'There is no single cure, because the cause differs. Raising demand creates jobs in general, but it does not give a coal miner the skills to be a programmer. Training gives skills, but does not help if firms are not hiring.',
      'Each policy has a side effect to weigh up. Raising demand can bring inflation and imports. Lower unemployment benefit may push people to accept jobs sooner, but it makes life harder for those who truly cannot find work. A subsidy for hiring helps now, but may support jobs that would have existed anyway.'
    ],
    table: [['Type', 'Suitable policy', 'Weakness'], ['Cyclical', 'Lower interest rates, tax cuts, higher government spending', 'May cause inflation'], ['Structural', 'Training, help to move, attracting firms to the area', 'Slow and costly'], ['Frictional', 'Better job information, online job sites', 'Does not create new jobs'], ['Seasonal', 'Encouraging a wider mix of industries', 'Hard in places that depend on one season']],
    chain: ['How lower interest rates create jobs', ['Interest rates fall, so loans are cheaper for households and firms.', 'Spending on cars, homes and new equipment rises.', 'Firms’ orders rise, and with spare capacity they increase output.', 'To produce more they need more workers, so cyclical unemployment falls.', 'Workers without the right skills are not helped, so structural unemployment remains.']],
    ex: ['Discuss: should the government increase its spending to cut unemployment?', 'For: building roads creates jobs at once, the workers’ spending creates more, and better roads raise future capacity. Against: if unemployment is structural, the jobs may not suit the people who need them. The money must be borrowed or taxed, and near full employment prices will rise. Judgement: it is likely to work well in a recession, when unemployment is cyclical and there is spare capacity. If skills are the problem, training should come first.'],
    not: [['Give benefits to the unemployed so that unemployment falls.', 'Benefits support incomes and spending, but they do not remove the cause of unemployment. Higher demand or better skills are needed.'], ['Training reduces cyclical unemployment.', 'Training mainly reduces structural unemployment. Cyclical unemployment needs higher total demand.']],
    tip: 'Name the type of unemployment in your first sentence, then choose the policy. It shows you know why the policy should work.'
  },
  2929: {
    steps: [
      'A consumer price index follows the cost of a basket of goods and services that a typical household buys. Items are weighted by how much households spend on them, so a 10% rise in rent matters far more than a 10% rise in the price of salt.',
      'The index is not the inflation rate. An index of 130 means prices are 30% higher than in the base year. This year’s inflation is the percentage change from last year’s index. When the inflation rate falls but stays above zero, prices are still rising. Only a negative rate, deflation, means that prices are falling.',
      'The CPI is an average. When food prices are rising fastest, a household that spends most of its income on food faces a higher inflation rate than the CPI shows.'
    ],
    table: [['Year', 'CPI', 'Inflation rate', 'Prices are'], ['1 (base year)', '100.0', '–', '–'], ['2', '105.0', '5%', 'Rising'], ['3', '109.2', '4%', 'Rising more slowly'], ['4', '111.4', '2%', 'Rising more slowly still'], ['5', '110.3', '−1%', 'Falling (deflation)']],
    ex: ['Using weights', 'A household spends 50% of its budget on food, 30% on housing and 20% on transport. Food prices rise by 10%, housing by 5% and transport by 2%. Inflation = (0.5 × 10) + (0.3 × 5) + (0.2 × 2) = 5 + 1.5 + 0.4 = 6.9%. A simple average would give 17 ÷ 3 = 5.7%, which is too low, because it ignores that food takes half the budget.'],
    not: [['Inflation fell from 5% to 4%, so prices fell.', 'Inflation fell from 5% to 4%, so prices still rose, but more slowly.'], ['The CPI rose from 125 to 130, so inflation is 5%.', 'The index rose by 5 points. Inflation is 5 ÷ 125 × 100 = 4%.']],
    tip: 'Always divide by the earlier index. If the question gives three or more years, circle the two you need first.'
  },
  2930: {
    steps: [
      'Demand-pull inflation starts with buyers: total demand grows faster than firms can raise output, so they raise prices instead. It is most likely when unemployment is low and factories are full. Cost-push inflation starts with producers: wages, fuel or imported materials cost more, so firms raise prices to protect their profit. Output may fall at the same time.',
      'The two can feed each other. When prices rise, workers ask for higher wages to keep up. Higher wages raise firms’ costs, so prices rise again.',
      'Inflation redistributes money. People whose incomes rise more slowly than prices lose. Borrowers at a fixed interest rate can gain, because they repay money that buys less than when they borrowed it.'
    ],
    chain: ['Cost-push inflation from a weaker currency', ['The country’s currency falls in value.', 'Imported oil and materials now cost more in the home currency.', 'So firms’ costs of production rise.', 'Firms pass on some of the rise as higher prices, to protect their profit margins.', 'The general price level rises, and workers may then ask for higher wages, which adds to costs.']],
    table: [['Group', 'Effect of high inflation', 'Why'], ['Workers with weak bargaining power', 'Lose', 'Wages rise more slowly than prices'], ['People on fixed incomes', 'Lose', 'The same money buys less'], ['Savers', 'Lose if interest is below inflation', 'Savings lose purchasing power'], ['Borrowers at a fixed rate', 'Often gain', 'The real value of the debt falls'], ['Exporters', 'Often lose', 'Their goods become dearer than foreign goods']],
    ex: ['Are workers better off?', 'Dan’s wage rises by 3%, from $2,000 to $2,060 a month. Prices rise by 5%, so goods that cost $2,000 last year now cost $2,100. Dan has more money, but he is $40 short of what he needs to buy the same goods. His real income has fallen by about 2%. If he also has $10,000 saved at 2% interest, his savings lose purchasing power as well.'],
    not: [['Inflation is caused by firms being greedy.', 'Name the type: demand-pull, when total demand rises faster than output, or cost-push, when costs of production rise.'], ['Inflation makes everybody poorer.', 'It depends on whether incomes keep up. People with fixed-rate debts, or wages that rise faster than prices, can gain.']],
    tip: 'Decide first whether the cause in the question starts with spending or with costs. That one decision sets the whole chain.'
  },
  2931: {
    steps: [
      'Demand-pull inflation is treated by slowing demand: higher interest rates, higher taxes or lower government spending. The cost is slower growth and perhaps higher unemployment, which is the conflict you should mention when you evaluate.',
      'Cost-push inflation is harder. Raising interest rates does not make world oil prices fall. It lowers inflation mainly by weakening demand so that firms find it harder to raise prices, and output may already be falling. Supply-side policies that cut costs fit better, but are slow. A higher exchange rate can help sooner, by making imports cheaper.'
    ],
    chain: ['How higher income tax can reduce inflation', ['The government raises income tax.', 'Households have less disposable income.', 'So they spend less on goods and services, and total demand grows more slowly.', 'Firms have unsold stock, so they are less able to raise prices.', 'Inflation falls, but some firms cut output and jobs.']],
    table: [['Policy', 'Works on', 'Main cost'], ['Higher interest rates', 'Demand, and import prices through the currency', 'Less investment, dearer mortgages'], ['Higher taxes or lower spending', 'Demand', 'Lower incomes or fewer services, unpopular'], ['Supply-side policies', 'Costs and capacity', 'Slow, and may need public money'], ['Higher exchange rate', 'Import prices', 'Exports become dearer abroad']],
    ex: ['Discuss: will higher interest rates reduce inflation?', 'For: borrowing costs more and saving earns more, so spending falls and price rises slow. A stronger currency also makes imports cheaper. Against: if inflation comes from world oil prices, the cause remains. People with fixed-rate loans are not affected yet, and firms with loans may pass on the higher interest as higher prices. Judgement: higher rates are likely to work against demand-pull inflation within a year or two, but they are a costly answer to cost-push inflation.'],
    not: [['The government should print more money so that people can afford higher prices.', 'More money raises spending without raising output, so it is likely to make inflation worse.'], ['Reducing inflation means prices go back to where they were.', 'Reducing inflation means prices rise more slowly. The price level stays high unless there is deflation.']],
    tip: 'Match the policy to the cause and finish with a cost: “inflation falls, but unemployment may rise because firms sell less”.'
  },

  /* ---------------- 5 Economic development ---------------- */
  2932: {
    steps: [
      'Living standards are about how well people live: income, but also health, education, safety, leisure and the environment. No single number covers all of that.',
      'Real GDP per head is easy to compare and shows how much output there is for each person on average. The Human Development Index (HDI) adds life expectancy and education to income, so it shows whether income has been turned into better lives. Two countries with the same income can have very different HDI values if one spends more on schools and clinics.',
      'Both are averages. Neither shows whether a few people hold most of the income.'
    ],
    table: [['', 'Real GDP per head', 'HDI'], ['What it includes', 'Output per person', 'Income (GNI per head), life expectancy, years of schooling'], ['Main strength', 'Simple, and published for nearly every country', 'A wider picture of development'], ['Leaves out', 'Health, education, unpaid work, inequality', 'Inequality, environment, safety, freedom'], ['Scale', 'Money per person', '0 to 1: closer to 1 is more developed']],
    ex: ['Why the rankings differ', 'Country P has real GDP per head of $18,000, life expectancy of 61 and average schooling of 6 years. Country Q has $15,000, life expectancy of 76 and average schooling of 11 years. P ranks higher on GDP per head. Q would rank higher on HDI, because its people live longer and stay at school longer. If P’s income comes from oil and goes to few people, most of its households may live less well than those in Q.'],
    not: [['A country with a higher GDP has higher living standards.', 'Total GDP depends on population. Compare real GDP per head, then check health, education and how income is shared.'], ['HDI measures how happy people are.', 'HDI combines income, life expectancy and education. It does not measure happiness.']],
    tip: 'For “discuss whether GDP per head is a good measure”, give one thing it shows well, two things it misses, and say what you would use beside it.'
  },
  2933: {
    steps: [
      'A fair comparison adjusts for three things: population (use income per head), inflation (use real values over time) and the cost of living (a dollar buys more in some countries than in others). Without them, a gap may be only a gap in prices.',
      'Then ask why the gap exists. Between countries, a main reason is productivity: better education, more capital and better infrastructure mean more output per worker. Within a country, regions differ because industries differ: a city with finance and technology often pays more than a farming area. Government services can narrow the gap in living standards even if incomes stay unequal.'
    ],
    table: [['', 'Country A', 'Country B'], ['Average income', '$30,000', '$18,000'], ['Cost of living', 'Twice as high as in B', 'Base for comparison'], ['Income at B’s prices', '$15,000', '$18,000'], ['Hours worked a week', '48', '38']],
    ex: ['Which country lives better?', 'At first A looks richer: $30,000 against $18,000. But prices in A are twice as high, so $30,000 there buys only what $15,000 buys in B. On average, a person in B can buy more, and works ten hours less each week. Before you decide, you would still want to know about health, schooling and how income is shared in each country.'],
    not: [['Average income is higher in A, so everyone in A is better off.', 'An average hides how income is shared. In A, most people could earn far less than the average if a few earn a great deal.'], ['Income doubled in ten years, so living standards doubled.', 'If prices also doubled, real income did not change. Use real income per head.']],
    tip: 'Use the word “average” when you write about GDP per head, and follow it with what an average hides.'
  },
  2934: {
    steps: [
      'Absolute poverty is about basic needs: not enough income for food, clean water and shelter. It is often measured with a fixed line, such as a certain number of dollars a day. Relative poverty is about falling far behind the normal standard in one’s own country, often measured as having less than half or 60% of middle income.',
      'Growth can cut absolute poverty and still leave relative poverty unchanged or worse, if the incomes of the rich rise faster.',
      'Causes link together. Low income means less food and schooling, which leads to low skills and poor health, which leads to low income again. This is why poverty can pass from parents to children.'
    ],
    chain: ['The poverty cycle', ['A family has a very low income.', 'It cannot save, and children may leave school early to work or because of the cost.', 'With little education, they can get only low-skilled, low-paid work.', 'Poor diet and healthcare mean more illness and fewer days worked.', 'So their income stays low, and the next generation starts in the same position.']],
    ex: ['Absolute or relative?', 'In Country R every income doubles in ten years, after allowing for inflation. A family that had $2 a day per person now has $4, so it rises above a poverty line of $3 a day: absolute poverty falls. But a family that had 40% of middle income still has 40%, because everyone’s income doubled. Relative poverty has not changed. The government could truthfully report success and failure at the same time.'],
    not: [['Relative poverty means being poor compared with people in other countries.', 'Relative poverty means having a much lower income than most people in the same country.'], ['People are poor because they do not work hard.', 'Give economic causes: unemployment, low wages, lack of education, ill health, old age, or a natural disaster that destroys a livelihood.']],
    tip: 'Define both types by what they compare: basic needs for absolute, other people in the same society for relative.'
  },
  2935: {
    steps: [
      'Some policies raise income now: state benefits, food aid, a minimum wage. Others remove the causes: education, healthcare, jobs, economic growth. The first group helps quickly, but poverty may return if it stops. The second group is slow but can break the poverty cycle.',
      'Then ask who is reached. A minimum wage helps people in work, not the unemployed or retired. Free university helps mainly families whose children finish school. Benefits aimed at the poorest cost less, but need checks to find who qualifies, and if they are withdrawn as soon as someone starts work, the reward for working is small.'
    ],
    table: [['Policy', 'How it helps', 'Who may be missed'], ['Better education', 'Skills lead to higher-paid work', 'Adults who have already left school'], ['Progressive tax and benefits', 'Moves income from richer to poorer', 'People who do not claim'], ['Minimum wage', 'Raises low pay', 'People without a job'], ['Economic growth', 'Creates jobs and tax revenue', 'Regions and groups without the right skills'], ['Free healthcare', 'Fewer days lost to illness, lower costs', 'Remote areas without clinics']],
    chain: ['How education can reduce poverty', ['The government provides free schooling for poor families.', 'Children stay at school longer and gain skills.', 'As adults they are more productive, so firms are willing to pay them more.', 'Higher wages can lift them above the poverty line.', 'They can afford to educate their own children, so the poverty cycle is broken. It takes many years.']],
    ex: ['Discuss: is raising state benefits the best way to reduce poverty?', 'For: benefits reach old, ill and unemployed people who cannot be helped by higher wages, and they work quickly. Recipients spend most of the money, which supports local jobs. Against: they are expensive and have an opportunity cost, some people do not claim, and they may weaken the incentive to work. Judgement: benefits are needed for people who cannot work, but for those who can, education and jobs reduce poverty for longer. A mix aimed at each group is best.'],
    not: [['Increase GDP and poverty will disappear.', 'Growth can reduce poverty, but only if poorer people gain from it through jobs, or through taxes spent on services and benefits.'], ['A minimum wage helps all poor people.', 'It helps low-paid workers who keep their jobs. Unemployed, retired and self-employed people may gain nothing.']],
    tip: 'Compare policies by speed, cost and who is reached. Those three tests give you an evaluation for almost any question on poverty.'
  },
  2936: {
    steps: [
      'Population size depends on births, deaths and net migration. Births minus deaths is the natural change. Add net migration to find the total change. Rates are given per 1,000 people, so a birth rate of 30 means 30 births a year for every 1,000 people, which is 3%.',
      'Birth rates tend to fall as countries develop. Women gain more education and paid work, so having children has a higher opportunity cost. Fewer children die young, pensions reduce the need to rely on children in old age, and contraception is easier to get. Death rates fall with better food, clean water and healthcare. If deaths fall before births do, the population grows fast.'
    ],
    chain: ['Why women’s education lowers the birth rate', ['More girls finish secondary school and university.', 'They can earn higher wages, so leaving work to raise children costs more income.', 'Many marry later, start families later and know more about contraception.', 'So the average number of children per woman falls.', 'The birth rate falls, and population growth slows.']],
    ex: ['From rates to people', 'A country has 20 million people, a birth rate of 30 per 1,000, a death rate of 10 per 1,000, and 50,000 more people leave than arrive. Births = 30 × 20,000 = 600,000. Deaths = 10 × 20,000 = 200,000. Natural increase = 400,000. Net migration = −50,000. The population grows by 350,000, which is 350,000 ÷ 20,000,000 × 100 = 1.75%.'],
    not: [['The birth rate is the number of babies born.', 'The birth rate is the number of live births per 1,000 people in a year.'], ['Net migration is the number of people who arrive.', 'Net migration is immigration minus emigration. It is negative when more people leave than arrive.']],
    tip: 'Rates per 1,000 are not percentages. Divide by 10 to change them: 30 per 1,000 is 3%.'
  },
  2937: {
    steps: [
      'What matters most is the balance between people of working age, who can produce and pay tax, and dependants: children and older people, who mostly do not work. The dependency ratio compares the two.',
      'A young population needs schools and jobs. In time it can bring a large workforce, if there are enough jobs. An ageing population needs pensions, healthcare and care workers, paid for by fewer workers. Governments can respond by raising the retirement age, encouraging immigration of workers, raising taxes, or raising productivity so that each worker produces more.',
      'Size matters as well. Whether population growth is good depends on whether a country has too few or too many people for its resources.'
    ],
    fig: { k: 'pyr', title: 'Two population pyramids', caption: 'Each bar is a ten-year age group, with the youngest at the bottom, males on the left and females on the right. The young population is wide at the bottom: many children. The ageing population is narrow at the bottom and wider higher up: many older people. The shapes are illustrations, not real countries.' },
    ex: ['Calculating dependency', 'A country has 9 million children, 3 million people over retirement age and 30 million of working age. Dependants = 9 + 3 = 12 million. The dependency ratio is 12 ÷ 30 × 100 = 40 dependants for every 100 people of working age. If the number of older people doubles to 6 million and nothing else changes, the ratio is 15 ÷ 30 × 100 = 50. Each worker now supports more people through taxes.'],
    not: [['An ageing population means that people are living longer.', 'An ageing population means that the average age is rising, so older people are a larger share of the total. Longer lives and fewer births both cause it.'], ['A growing population is always a problem.', 'It can bring more workers, more demand and new ideas. It becomes a problem when jobs, housing and services do not keep up.']],
    tip: 'Separate size from structure. “The population is growing” and “the population is ageing” have different effects, and a country can have both.'
  },
  2938: {
    steps: [
      'Differences in development come mainly from differences in productivity. A worker with good health, ten years of schooling, a machine and a good road produces far more than one with none of them. So look at each cause and ask how it changes output per worker.',
      'Causes reinforce each other. Low income means low saving, so there is little money to invest, so productivity stays low. Dependence on one primary product adds risk: its price can fall sharply in a single year. Breaking the circle usually needs investment, from the government, from abroad or through trade.'
    ],
    chain: ['Why low saving can keep a country poor', ['Average income is low, so most of it goes on food and shelter.', 'So households save little, and banks have little to lend.', 'So firms find it hard to borrow to buy machines, and investment is low.', 'So productivity grows slowly, and wages stay low.', 'Income remains low, and the circle starts again.']],
    table: [['Cause', 'Higher-income country', 'Lower-income country'], ['Main sector', 'Tertiary', 'Often a large primary sector'], ['Saving and investment per person', 'Usually high', 'Usually low'], ['Education and healthcare', 'Widely available', 'Often limited, especially in rural areas'], ['Population growth', 'Slow', 'Often fast'], ['Productivity', 'High', 'Low']],
    ex: ['Why resources are not enough', 'Country M has large copper reserves and exports little else. When the world price of copper falls by 30%, export income falls sharply, tax revenue drops and the government cuts school building. Country N has no minerals, but invested in education, and now exports electronics and services. N’s income is more stable, because it depends on skills and several products. Natural resources help most when the income from them is invested.'],
    not: [['Countries are poor because they have no natural resources.', 'Some countries with few resources have high incomes. Productivity, education, investment and stable government matter too.'], ['A less developed country has no industry.', 'It usually has some, but a larger share of its workers is in the primary sector and productivity is lower.']],
    tip: 'Explain a cause by linking it to output per worker: “poor healthcare means more days lost to illness, so productivity and income are lower”.'
  },

  /* ---------------- 6 International trade ---------------- */
  2939: {
    steps: [
      'A country specialises when it concentrates on what it can make at low cost or high quality, and trades for the rest. The reasons are its resources: climate and minerals (land), skilled or cheap labour, capital and technology.',
      'Specialising can raise world output, because each country uses its resources where they produce the most. The gains reach consumers as lower prices and a wider choice. But the country has put its eggs in one basket: if world demand falls or a cheaper producer appears, a whole industry can shrink at once, and its workers cannot switch overnight.'
    ],
    table: [['', 'Rice (tonnes)', 'Cloth (rolls)'], ['Country A, half its workers in each', '500', '200'], ['Country B, half its workers in each', '200', '500'], ['Total before', '700', '700'], ['A makes only rice, B only cloth', '1,000', '1,000']],
    ex: ['The gain from specialising', 'A and B each have 200 workers. In A, a worker makes 5 tonnes of rice or 2 rolls of cloth. In B, a worker makes 2 tonnes of rice or 5 rolls of cloth. With 100 workers on each product in each country, they make 700 of each. If A uses all 200 workers for rice it makes 1,000 tonnes, and B makes 1,000 rolls of cloth. Output rises by 300 of each with no extra workers. A can sell 400 tonnes of rice for 400 rolls of cloth, and both countries have more than before.'],
    not: [['A country should specialise in everything it can make.', 'Specialisation means concentrating on a few products that the country makes relatively well, and importing others.'], ['Specialisation makes a country self-sufficient.', 'It does the opposite: the country depends on trade for the products it no longer makes.']],
    tip: 'Do not mix up two topics. Specialisation by a country leads to trade between countries. Specialisation by a worker is the division of labour inside a firm.'
  },
  2941: {
    steps: [
      'Globalisation is the process by which economies become more connected through trade, investment, movement of people and the spread of technology. Each cause makes it cheaper or easier to do business across borders: container ships and the internet cut transport and communication costs, and lower tariffs cut the cost of crossing a border.',
      'It creates winners and losers inside the same country. Consumers and exporters gain from bigger markets. Workers in industries that now compete with cheaper imports may lose their jobs. And because economies are linked, a recession or a shipping delay in one place spreads quickly to others.'
    ],
    chain: ['How cheaper shipping changes a home market', ['Container ships cut the cost of moving goods between continents.', 'So imported furniture can be sold for less than home-made furniture.', 'Consumers pay less and have more choice.', 'Home producers lose sales, so they must cut costs, improve quality or close.', 'Workers who lose their jobs need new skills, so the government may have to pay for training.']],
    table: [['Group', 'Possible gain', 'Possible loss'], ['Consumers', 'Lower prices, more choice', 'Less variety if local firms close'], ['Workers', 'New jobs in exporting firms', 'Jobs lost to imports'], ['Firms', 'Larger markets, cheaper materials', 'Stronger competition'], ['Government', 'More tax from growth', 'Firms can move abroad to pay less tax'], ['Environment', 'Clean technology spreads', 'More transport and pollution']],
    ex: ['Discuss: does globalisation benefit developing countries?', 'For: multinational firms bring jobs, training and technology, and exporters reach customers with higher incomes. Growth raises tax revenue for schools and clinics. Against: wages and conditions may be poor, profits may leave the country, and new local firms may not survive against global brands. Skilled workers may emigrate. Judgement: the country is likely to gain if it has the education and infrastructure to use the opportunity, and laws that protect workers. Without them, the gains may go mainly to others.'],
    not: [['Globalisation means that companies become bigger.', 'Globalisation means that countries become more connected through trade, investment, migration and technology.'], ['Globalisation can only increase.', 'It can slow or reverse, for example when countries raise tariffs or firms move production closer to home.']],
    tip: 'Pick groups before you write. An answer that says who gains and who loses is much stronger than “globalisation is good because of trade”.'
  },
  2942: {
    steps: [
      'A multinational company (MNC) produces in more than one country. Selling abroad is not enough: a firm that only exports is not a multinational. The country where it is based is the home country, and a country where it opens a factory is a host country.',
      'An MNC goes abroad for lower wages, raw materials, new customers, or to avoid tariffs by producing inside a market. Those reasons tell you the likely effects. A firm that comes for low wages may bring many jobs, but may leave when wages rise. A firm that comes for customers is more likely to stay, but competes with local firms.'
    ],
    table: [['', 'Possible gain', 'Possible loss'], ['Host country', 'Jobs, training, technology, exports, tax revenue', 'Profits sent home, local firms closed, pollution, pressure on government'], ['Home country', 'Profits received, cheaper goods, orders for parts', 'Jobs moved abroad, less tax revenue']],
    chain: ['How an MNC can raise growth in a host country', ['A foreign car maker builds a factory in the host country.', 'It hires and trains 3,000 local workers, who spend much of their wages locally.', 'It buys tyres and seats from local suppliers, so they expand too.', 'Cars are sold abroad, so export revenue rises.', 'Output, incomes and tax revenue rise. The gain is smaller if parts are imported and profits are sent home.']],
    ex: ['Weighing one factory', 'An MNC will invest $300 million and employ 3,000 people if the government charges it no profits tax for ten years. The country gains wages, training and orders for suppliers. It gives up tax revenue that a local firm would have paid, and the MNC may leave when the ten years end. The deal is worth more if many parts are bought locally and the skills stay in the country.'],
    not: [['A multinational company is one that sells its products in many countries.', 'A multinational company has production or other operations in more than one country.'], ['MNCs always exploit workers in poor countries.', 'Conditions can be poor where laws are weak, but some MNCs pay more than local firms. It depends on the firm and on the law.']],
    tip: 'Check which country the question asks about. Jobs created are a gain for the host country. Profits sent back are a gain for the home country.'
  },
  2943: {
    steps: [
      'Most reasons for protection have the same first step: imports become dearer or scarcer, so buyers switch to home producers. What differs is why the government wants that.',
      'Some reasons are strong only for a time. An infant industry may have high costs because it is small. Protected for a few years it can grow, gain economies of scale and then compete. If the protection never ends, the firm has less reason to become efficient. A declining industry can be protected to give workers time to retrain. Dumping, selling abroad below cost, can be answered with a tariff so that home firms are not driven out unfairly.',
      'The costs fall on others: consumers pay more, firms that use imported materials have higher costs, and trading partners may retaliate against the country’s exports.'
    ],
    chain: ['How a tariff can cost jobs', ['The government puts a tariff on imported steel to protect steel workers.', 'Steel becomes dearer for car makers and builders at home.', 'So their costs and prices rise, and they sell fewer cars at home and abroad.', 'Other countries may retaliate with tariffs on the country’s exports.', 'So jobs saved in steel may be outweighed by jobs lost in other industries.']],
    table: [['Reason', 'When it is convincing', 'What can go wrong'], ['Infant industry', 'The firm can become competitive in time', 'Protection becomes permanent'], ['Declining industry', 'Workers need time to retrain', 'Resources stay in the wrong industry'], ['Strategic industry', 'Supplies could be cut off', 'Hard to say which industries are essential'], ['Dumping', 'Imports really are sold below cost', 'Hard to prove'], ['Current account deficit', 'Imports are the main cause', 'Retaliation cuts exports']],
    ex: ['Discuss: should a country protect its new solar panel industry?', 'For: the firms are small, so their costs per unit are high. A tariff gives them time to gain economies of scale, create skilled jobs and make the energy supply more secure. Against: consumers pay more for panels, so fewer are fitted, and firms may become comfortable without competition. Judgement: a tariff that falls each year and ends after a fixed time keeps the benefit and limits the risk. A subsidy could do the same without raising the price to buyers.'],
    not: [['Protection helps the country because people buy local goods.', 'Protection helps protected firms and their workers, but consumers pay higher prices and other industries can lose.'], ['Dumping means getting rid of waste in other countries.', 'In trade, dumping means selling a product abroad at a price below its cost of production.']],
    tip: 'Questions ask for reasons (why protect?) or methods (how: tariff, quota, subsidy, embargo). Check which before you start.'
  },
  2945: {
    steps: [
      'An exchange rate always has two sides. If $1 = 4 dinars, the dollar’s price is 4 dinars and the dinar’s price is $0.25. When one currency rises against the other, the other must fall.',
      'Be careful with direction. If the rate goes from $1 = 4 dinars to $1 = 5 dinars, the number is larger, but the dinar is weaker: you need more dinars to buy a dollar. The currency that is written as “1” is the one that gets stronger when the number rises.',
      'To convert, ask which currency you want. Multiply to go from the “1” side to the other. Divide to go back.'
    ],
    table: [['Rate', 'A 1,200-dinar hotel bill in dollars', 'A $50 textbook in dinars', 'The dinar has'], ['$1 = 4 dinars', '$300', '200 dinars', '–'], ['$1 = 5 dinars', '$240', '250 dinars', 'Depreciated'], ['$1 = 3 dinars', '$400', '150 dinars', 'Appreciated']],
    ex: ['Converting both ways', 'The rate is $1 = 4 dinars. An American tourist pays a 1,200-dinar hotel bill: 1,200 ÷ 4 = $300. A local student buys a $50 textbook online: 50 × 4 = 200 dinars. The rate then moves to $1 = 5 dinars. The hotel costs the tourist 1,200 ÷ 5 = $240, so visiting is cheaper. The book costs the student 50 × 5 = 250 dinars, so importing is dearer. One dinar was worth $0.25 and is now worth $0.20, so the dinar has depreciated by 20%.'],
    not: [['The rate rose from 4 to 5 dinars per dollar, so the dinar appreciated.', 'The dinar depreciated, because one dollar now buys more dinars. It is the dollar that appreciated.'], ['Convert dinars to dollars by multiplying by 4.', 'At $1 = 4 dinars, divide dinars by 4 to get dollars. Check that the answer makes sense: fewer dollars than dinars.']],
    tip: 'Write the rate as “$1 = …” before you start, and do a sense check at the end. It is easy to multiply when you should divide.'
  },
  2946: {
    steps: [
      'With a floating exchange rate, a currency is like any other product: its price depends on demand and supply. The key is to know who is on each side. Foreigners who want this country’s exports, holidays or savings accounts must first buy its currency: that is demand. Residents who want imports, foreign holidays or foreign assets sell their currency to get foreign money: that is supply.',
      'So for any event, ask: does someone now need to buy more of this currency, or sell more of it? A change can also feed itself. If speculators expect a currency to fall, they sell it, supply rises and it may well fall.'
    ],
    fig: { k: 'mk', s: 90, y: 'Value of the currency', x: 'Quantity of the currency', p: ['P₁', 'P₂'], title: 'Imports rise, so the currency falls', caption: 'Residents buy more imports, so they sell more of their own currency to get foreign currency. Supply shifts right from S₁ to S₂, and the value of the currency falls from P₁ to P₂: a depreciation.' },
    table: [['Event', 'Demand or supply of the currency', 'The currency'], ['Exports become more popular', 'Demand rises', 'Appreciates'], ['Interest rates rise', 'Demand rises, as foreign savers move money in', 'Appreciates'], ['Residents buy more imports', 'Supply rises', 'Depreciates'], ['More residents holiday abroad', 'Supply rises', 'Depreciates'], ['Speculators expect a fall', 'Supply rises, demand falls', 'Depreciates']],
    chain: ['Higher interest rates and the exchange rate', ['The central bank raises its interest rate above rates in other countries.', 'Saving in this country’s banks now pays more.', 'So foreign savers want to move money in, and must first buy the currency.', 'Demand for the currency shifts right, while residents keep more of their own money at home.', 'So the currency appreciates.']],
    ex: ['Two effects at once', 'A country becomes a popular place to visit and tourists arrive, so demand for its currency rises. In the same year its residents buy many more foreign phones, so the supply of its currency rises. The first change pushes the value up and the second pushes it down. More currency is certainly traded. The value rises only if demand has increased by more than supply.'],
    not: [['Imports increase demand for the country’s currency.', 'Imports increase the supply of the country’s currency, because residents sell it to buy foreign currency. Exports increase demand for it.'], ['The government sets a floating exchange rate.', 'A floating exchange rate is set by demand and supply in the foreign exchange market. A fixed rate is set by the government or central bank.']],
    tip: 'Use “appreciate” and “depreciate” for a floating rate. Label the vertical axis with the price or value of the currency, not “price” alone.'
  },
  2947: {
    steps: [
      'A useful memory aid for an appreciation is SPICED: Strong Pound, Imports Cheaper, Exports Dearer (put any currency in place of the pound). For a depreciation, turn every part round.',
      'Prices can change at once, but quantities take time. Whether the trade balance improves after a depreciation depends on price elasticity. If demand for exports is elastic, a lower foreign price raises export sales by a larger percentage, so export revenue in foreign currency rises. If imports are necessities with no substitute, such as fuel, buyers keep buying at higher prices, so spending on imports in the home currency goes up.'
    ],
    chain: ['Depreciation and inflation', ['The currency falls in value.', 'Imported food, fuel and materials cost more in the home currency.', 'So shoppers pay more for imported goods, and firms’ costs rise: cost-push inflation.', 'Exports are cheaper abroad and imports are dearer, so demand for home-made goods rises.', 'If the economy is near full capacity, this adds demand-pull inflation as well.']],
    table: [['Group at home', 'After a depreciation'], ['Exporters', 'Gain: their goods are cheaper abroad, so they can sell more'], ['Firms competing with imports', 'Gain: imports are dearer'], ['Firms using imported materials', 'Lose: costs rise'], ['Consumers', 'Lose: imported goods and foreign holidays cost more'], ['Workers in export industries', 'May gain: more jobs, although higher prices reduce real wages'], ['Government', 'Mixed: growth and jobs may rise, but so may inflation']],
    ex: ['Does export revenue rise?', 'A shirt is exported for 100 pesos. At 1 peso = $0.20 it costs $20 abroad and 1,000 are sold: $20,000. The peso falls to $0.18, so the shirt now costs $18, a fall of 10%. Sales rise to 1,250, up 25%. Export revenue is $18 × 1,250 = $22,500: a rise. The PED is 25 ÷ −10 = −2.5, so demand is elastic. If sales had risen only to 1,050, revenue would have been $18,900, less than before.'],
    not: [['A depreciation makes exports more expensive because the currency is weak.', 'A depreciation makes exports cheaper for foreign buyers, because each unit of the currency costs them less.'], ['A strong currency is always good for a country.', 'A strong currency makes imports cheaper and helps to lower inflation, but exporters may lose sales and jobs may be lost.']],
    tip: 'Start with price, then quantity, then the aim in the question. Bring in elasticity when you evaluate, because it decides how large the effect is.'
  },
  2948: {
    steps: [
      'The current account records money flowing between a country and the rest of the world for four things: goods, services, primary income (earnings such as profits, interest, dividends and wages) and secondary income (transfers such as remittances and aid, with nothing given in return).',
      'For every item, ask which way the money moves. Money coming in is a credit (+). Money going out is a debit (−). A foreign tourist’s stay in a country’s hotel is an export of services, because money comes in, even though nothing leaves the country. Residents flying on a foreign airline are importing a service.'
    ],
    table: [['Component ($ billion)', 'Money in', 'Money out', 'Balance'], ['Trade in goods', '90', '75', '+15'], ['Trade in services', '20', '32', '−12'], ['Primary income', '10', '18', '−8'], ['Secondary income', '3', '9', '−6'], ['Current account', '123', '134', '−11']],
    ex: ['A goods surplus and an overall deficit', 'From the table: goods 90 − 75 = +15, services 20 − 32 = −12, primary income 10 − 18 = −8, secondary income 3 − 9 = −6. The current account balance is 15 − 12 − 8 − 6 = −11, a deficit of $11 billion. The country sells more goods than it buys, but its residents holiday abroad, foreign firms send profits home and migrant workers send money to their families.'],
    not: [['The current account is the government’s bank account.', 'The current account records money flows between a country and the rest of the world from trade and income. The government’s own finances are the budget.'], ['Buying a foreign factory is recorded in the current account.', 'The purchase itself is an investment flow, recorded outside the current account. The profits it sends back each year are primary income.']],
    tip: 'Sort any example with two questions. Is something bought (a good or a service), earned (primary income) or given (secondary income)? Is money coming in or going out?'
  },
  2949: {
    steps: [
      'A current account deficit means more money is flowing out than in. It has to be paid for, usually by borrowing from abroad or selling assets to foreigners. That can work for a while, but interest and profits then flow out in future years, which can make later deficits larger.',
      'Whether a deficit matters depends on its size, cause and length. A deficit because firms are importing machinery can raise future exports. A deficit because home goods are poor quality or too expensive is less likely to correct itself. A long-lasting surplus is not perfect either: it can mean that residents consume less than they could, and it can push the currency up.'
    ],
    chain: ['How a deficit can correct itself with a floating currency', ['Residents spend more on imports than the country earns from exports.', 'They sell their currency to pay for imports, so its supply is greater than demand for it.', 'So the currency depreciates.', 'Imports become dearer at home, and exports become cheaper abroad.', 'So import demand falls, export demand rises and the deficit shrinks, if demand is elastic enough.']],
    table: [['', 'Deficit', 'Surplus'], ['Demand for home output', 'Lower, as spending goes abroad', 'Higher, as exports are strong'], ['Jobs', 'May fall in industries that compete with imports', 'May rise in export industries'], ['Prices', 'Less demand-pull pressure', 'More demand-pull pressure'], ['Currency', 'Pressure to fall', 'Pressure to rise'], ['Foreign assets and debt', 'Debt to other countries may grow', 'Assets abroad may grow']],
    ex: ['Good deficit or bad deficit?', 'Country E has a deficit of 4% of GDP because its firms are importing machines for new factories. Country F has a deficit of 4% because consumers prefer foreign cars to home-made ones. In a few years E’s factories may export goods and close the gap. F’s deficit is likely to continue unless its cars improve. The same figure has a different meaning, so always look for the cause.'],
    not: [['A current account deficit means that the government has overspent.', 'A current account deficit means that more money leaves the country than enters it from trade and income. A government can have a budget surplus at the same time.'], ['A surplus is always good and a deficit is always bad.', 'It depends on the cause, size and how long it lasts. A deficit that pays for investment can help future growth.']],
    tip: 'When you explain causes, think on both sides: why imports are high (rising incomes, a strong currency) and why exports are low (high costs, poor quality, recession abroad).'
  },
  2950: {
    steps: [
      'There are three ways to reduce a deficit. Reduce spending in total, so fewer imports are bought (higher taxes, higher interest rates). Switch spending from imports to home goods (tariffs, a lower exchange rate). Improve what the country sells (supply-side policies that raise productivity and quality).',
      'The first two can act fairly quickly, but each has a price: slower growth and lost jobs, or dearer imports and possible retaliation. The third treats high costs or poor quality at the source, but takes years. A weak answer picks one. A strong answer matches the policy to the reason for the deficit.'
    ],
    table: [['Policy', 'How it cuts the deficit', 'Side effect'], ['Higher income tax', 'Less spending, so fewer imports', 'Lower growth, more unemployment'], ['Higher interest rates', 'Less borrowing and spending', 'The currency may rise, which hurts exports'], ['Lower exchange rate', 'Exports cheaper, imports dearer', 'Imported inflation'], ['Tariffs and quotas', 'Imports dearer or limited', 'Higher prices, retaliation'], ['Supply-side policies', 'Better, cheaper exports', 'Slow and costly']],
    chain: ['Education and the current account', ['The government spends more on technical education.', 'Workers become more skilled, so productivity and quality rise.', 'So cost per unit falls, and home goods become more attractive.', 'Foreign buyers buy more of them, and home buyers choose them over imports.', 'Export revenue rises and import spending falls, so the deficit shrinks, but only after several years.']],
    ex: ['Discuss: are tariffs the best way to reduce a deficit?', 'For: tariffs raise the price of imports at once, so buyers switch to home goods, jobs are protected and the government gains revenue. Against: if imports are necessities, demand is inelastic and the quantity bought hardly falls. Other countries may retaliate, so exports fall too, and home firms have less reason to improve. Judgement: tariffs may reduce a deficit for a short time, but if the cause is poor quality or high costs, supply-side policies are a better long-term answer.'],
    not: [['Export more and import less.', 'Name a policy that would cause this, and explain how: a lower exchange rate makes exports cheaper abroad and imports dearer at home.'], ['Lower interest rates reduce the deficit because firms invest.', 'Lower rates also raise consumer spending on imports, so the deficit may grow at first, although a lower currency may help exports.']],
    tip: 'Evaluate each policy with three questions: how fast does it work, does it treat the cause, and which other aim does it harm?'
  },
  2944: {
    steps: [
      'Governments restrict trade to protect domestic producers. The main methods are tariffs, import quotas, subsidies to domestic producers and embargoes.',
      'A tariff is a tax on imports. It raises the price of imported goods, so buyers switch towards domestic products, and the government gains tax revenue. A quota is a limit on the quantity of a good that can be imported. A subsidy is a payment to domestic producers that lowers their costs, so they can charge less and compete with imports. An embargo bans trade in a good, or with a country, altogether.',
      'Each method helps domestic producers but usually raises prices or reduces choice for consumers, and other countries may retaliate with restrictions of their own.'
    ],
    table: [['Method', 'How it works', 'Effect on the price of imports'], ['Tariff', 'Tax on imported goods', 'Rises'], ['Import quota', 'Limit on the quantity imported', 'Tends to rise, as fewer are available'], ['Subsidy to domestic firms', 'Government payment to home producers', 'Unchanged, but home goods become cheaper'], ['Embargo', 'Complete ban', 'The good is no longer imported']],
    ex: ['A tariff at work', 'An imported bicycle sells for $500 and a similar home-made one for $560. The government puts a 20% tariff on imported bicycles. If the importer passes the whole tariff on, the imported bike now costs $600, so the $560 home-made bike becomes the cheaper choice. The government collects $100 on each imported bike still sold.'],
    not: [['A tariff is paid by the exporting country.', 'A tariff is paid to the government of the importing country, usually by the importing firm, which often passes it on to consumers.'], ['A quota is a tax on imports.', 'A quota limits the quantity imported; a tariff is the tax.']],
    tip: 'Say who gains (domestic producers and their workers, the government with a tariff) and who loses (consumers, exporters abroad, firms that use imported materials).'
  },
  2940: {
    steps: [
      'Free trade means exchanging goods and services between countries without restrictions such as tariffs or quotas.',
      'Countries benefit because each can specialise in what it produces relatively well and trade for the rest. Consumers get lower prices and more choice; firms reach larger markets, which can bring economies of scale; and competition from abroad pushes domestic firms to become more efficient.',
      'There are costs. Domestic firms that cannot compete may close, and their workers may be unemployed for a time. A country may become dependent on imports of essential goods, and new (infant) industries may struggle to grow against established foreign firms.'
    ],
    ex: ['Weighing free trade', 'Country A removes a 25% tariff on imported clothing. Shoppers pay less, and clothing retailers sell more. But some local clothing factories cannot match the prices of imports and close, and their workers must find new jobs, which may take time if they need retraining.'],
    not: [['Free trade means trade without any cost.', 'Free trade means trade without government restrictions such as tariffs and quotas; goods still have prices and transport costs.'], ['Free trade benefits everyone in a country.', 'Consumers and exporters usually gain, but firms and workers in industries that face new competition can lose.']],
    tip: 'Balance gains for consumers and exporters against losses for domestic firms and workers, then judge, for example: “in the long run free trade is likely to benefit the country, if workers can move into growing industries”.'
  },

  /* ---------------- 7 Exam technique ---------------- */
  2951: {
    steps: [
      'Forty questions in 60 minutes is one and a half minutes each. Definitions take less, so you have more time for diagrams and calculations.',
      'Cover the options and answer in your head first. Wrong options are often true statements that do not answer the question, or the right idea with the direction reversed, so knowing your answer before you look protects you.',
      'Marks are not taken off for a wrong answer, so never leave a blank. Cross out what must be wrong and choose from the rest.'
    ],
    ex: ['Working through one question', 'The price of tea rises. What is most likely to happen in the market for coffee, a substitute? A: demand falls. B: demand rises. C: supply rises. D: supply falls. Think first: tea is dearer, so some drinkers switch to coffee, so demand for coffee rises. The answer is B. C is tempting because more coffee will be sold, but that is quantity supplied extending as its price rises, not a shift in supply.'],
    not: [['Reading the options first and choosing the one that sounds right.', 'Working out the answer first, then finding the option that matches.'], ['Doing a percentage in your head to save time.', 'Writing the formula and using your calculator. The result of a common slip is often one of the options.']],
    tip: 'If a question has a diagram, say in words what each axis and curve shows before you read the options.'
  },
  2952: {
    steps: [
      'Eighty marks in 120 minutes is one and a half minutes a mark. Spend about 30 minutes on Section A (20 marks) and about 30 minutes on each of three Section B questions (20 marks each).',
      'In Section A, read the questions before the source, so you know what to look for. When a question tells you to use the information or a table, quote a figure or fact from it, then explain it.',
      'In Section B, read every part of a question before you choose it. The last part carries the most marks, so choose questions whose final part you can argue on both sides.'
    ],
    table: [['Marks', 'About how long', 'What to write'], ['2', '3 minutes', 'A precise definition, or two points'], ['4', '6 minutes', 'Two points, each explained'], ['6', '9 minutes', 'A chain of linked reasoning, with a diagram if asked'], ['8', '12 minutes', 'Both sides developed, and a judgement']],
    ex: ['Using the source', 'Source: “Tourism provides 24% of jobs in Country K. Visitor numbers fell by 40% last year.” Question: explain why unemployment in K may have risen. Weak: “Fewer tourists came so people lost jobs.” Strong: “Visitor numbers fell by 40%, so hotels and restaurants had fewer customers and needed fewer workers. As tourism provides 24% of jobs, many workers were affected, so unemployment is likely to have risen.”'],
    not: [['Copying two sentences from the source.', 'Quoting one figure and explaining what it means for the question.'], ['Spending 25 minutes on an 8-mark answer because you know a lot.', 'Stopping after about 12 minutes. The first marks of the next question are easier to earn.']],
    tip: 'Write the finishing time for each question at the top of your answer before you begin, and move on when you reach it.'
  },
  2953: {
    steps: [
      'The command word tells you how far to go. The same topic can be asked at every level, so match the length and depth of your answer to the word and the marks.',
      'Each level adds something. Knowledge says what a thing is. Analysis says what it leads to, step by step. Evaluation says how likely or important the result is, what it depends on, and what follows from that.'
    ],
    table: [['Command word', 'What to do', 'Example on interest rates'], ['Define', 'Give the exact meaning', 'The cost of borrowing or the reward for saving, as a percentage'], ['Explain', 'Say how or why', 'Higher rates make loans dearer, so people borrow less'], ['Analyse', 'Show each link in the chain', 'Dearer loans, less spending, lower demand, slower price rises'], ['Discuss', 'Argue both sides and judge', 'Likely to cut demand-pull inflation, but not a rise in oil prices']],
    ex: ['Turning knowledge into evaluation', 'Knowledge: “A subsidy is a payment by the government to producers.” Analysis: “It lowers their costs, so supply increases, price falls and more people use buses.” Evaluation: “But if car drivers think buses are inconvenient, the lower fare may not persuade them, so the subsidy works best where buses are already frequent.” The last sentence says when the policy works, not only that it might not.'],
    not: [['Adding “however, it depends” at the end.', 'Saying what it depends on, and what happens in each case.'], ['Writing a long definition in an 8-mark answer.', 'Defining a key term in half a sentence, then using the time for reasoning on both sides.']],
    tip: 'Underline the command word and the group in the question (consumers, firms, government). Both decide what counts as a relevant point.'
  },
  2954: {
    steps: [
      'A multiple-choice question has one best answer. Read the stem first and decide what you expect before you look at the options, so the options do not lead you.',
      'Then test each option. Cross out any that are wrong in economics, that answer a different question, or that are true but do not explain the change in the stem. Watch for “not”, “most likely” and “always” in the stem.',
      'For calculations, work the answer out on paper and check its size and sign against the options. For diagrams, find which curve moved and in which direction before reading the options.'
    ],
    ex: ['Eliminating options', 'Question: “What is most likely to cause the supply of wheat to increase?” A: a rise in the price of wheat. B: a fall in the price of fertiliser. C: a rise in demand for bread. D: a fall in the price of wheat. A and D change the price of wheat itself, which moves along the supply curve, so they are out. C affects demand, not supply. B lowers costs, so farmers supply more at every price: the answer is B.'],
    not: [['Choose the first option that is true.', 'Choose the option that answers the question asked; several options can be true statements.'], ['Leave a question blank if unsure.', 'There is no penalty for a wrong answer, so eliminate what you can and choose from what is left.']],
    tip: 'Underline the key word in the stem (cause, effect, most likely, not). Most wrong answers come from answering a slightly different question.'
  },
  2955: {
    steps: [
      'A 2-mark question is usually “define”, “identify two” or “calculate”. It needs precision, not length: one or two sentences.',
      'For a definition, give the core meaning plus the qualifying detail that makes it exact. For “identify two”, give two clearly different points. For a calculation, show the working and the unit.'
    ],
    ex: ['A full-mark definition', 'Define “opportunity cost”. Weak: “What you give up.” Strong: “The next best alternative given up when a choice is made.” The words “next best” and “alternative” make it exact, and they are what earns the second mark.'],
    not: [['Opportunity cost is the cost of something.', 'Opportunity cost is the next best alternative forgone when a choice is made.'], ['Two answers that say the same thing in different words.', 'Two distinct points, such as “income” and “price of substitutes” for factors affecting demand.']],
    tip: 'Learn the key definitions word for word from the Key points boxes. Two marks often depend on one qualifying word.'
  },
  2956: {
    steps: [
      'A 4-mark “explain” question usually wants two points, each with a development: the point (1 mark) and why or how it leads to the result (1 mark).',
      'Develop each point with a chain: “because… so… which means…”. Keep the two points separate, ideally in two short paragraphs, and use the context in the question.'
    ],
    ex: ['Two developed reasons', 'Explain two reasons why demand for air travel may increase. (1) Incomes rise, so more households can afford holidays abroad, increasing demand at each price. (2) The price of train travel rises, so some travellers switch to flying, the substitute, increasing demand for air travel. Each reason has a point and a link to higher demand.'],
    not: [['Listing four reasons in one line.', 'Two reasons, each explained with a “so” or “because” that links it to the result.'], ['Repeating the question as the explanation.', 'Explaining the mechanism: what changes, and why that leads to the outcome.']],
    tip: 'Check each paragraph: does it name the point, and does it say why it leads to the result? If either is missing, add a “so…” sentence.'
  },
  2957: {
    steps: [
      'An “analyse” question (often 6 marks) needs a logical chain of reasoning: each step must follow from the one before, ending with the outcome in the question.',
      'Start with the change in the question, explain its first effect, then the next, then the final result. Where it helps, use a correctly labelled diagram and refer to it in your writing (“demand shifts from D₁ to D₂, so price rises from P₁ to P₂”).'
    ],
    ex: ['A complete chain', 'Analyse how a rise in the cost of flour may affect the market for bread. Flour is a cost of production for bakers, so the cost of making each loaf rises. At every price bakers are willing to supply fewer loaves, so supply shifts left. At the old price there is now a shortage, so the price of bread rises, and the equilibrium quantity of bread bought and sold falls.'],
    not: [['Flour costs rise, so bread prices rise.', 'Each step shown: costs rise, so supply falls (shifts left), so there is a shortage at the old price, so price rises and quantity falls.'], ['Drawing a diagram and not mentioning it.', 'Using the diagram in the answer: name the curves and points that change.']],
    tip: 'Use linking words between every step: “this means”, “as a result”, “therefore”. A gap in the chain is where marks are lost.'
  },
  2958: {
    steps: [
      'A “discuss” question (often 8 marks) needs both sides: why the outcome might happen and why it might not, then a judgement.',
      'Develop two or three points on each side with chains of reasoning, not one-word lists. Then conclude by answering the question directly and saying what your answer depends on: how elastic demand is, how long the time period is, how big the change is, or how the money is spent.'
    ],
    ex: ['A supported judgement', 'Discuss whether a tax on sugary drinks will reduce consumption. For: the tax raises the price, so quantity demanded contracts, especially for younger buyers with less income. Against: demand may be price inelastic because of habit, so consumption falls only a little. Judgement: the tax is likely to reduce consumption only slightly in the short run; it works better if the tax is large and healthier substitutes are cheap.'],
    not: [['A one-sided answer, however detailed.', 'Both sides, each developed, then a conclusion.'], ['Conclusion: “It depends.”', 'Conclusion: say what it depends on and which outcome is more likely in the context, and why.']],
    tip: 'Plan quickly before writing: two points for, two against, and the deciding factor. Your conclusion should not just repeat earlier points; it should weigh them.'
  }
};
