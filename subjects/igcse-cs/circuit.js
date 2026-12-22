// Draws the logic circuit for an expression, for exam-style questions: circuitSvg('X = (A NOR B) AND (B XOR C)').
// Every operator is one gate, inputs enter on the left and the output leaves on the right. Two inputs that share a
// letter share a wire, joined with a dot. The gates carry no names, as on the exam paper. The label for screen readers
// says which inputs go into which gate.
import {C, INK, esc} from './fig-kit.js';

const OPS = ['NAND', 'NOR', 'XOR', 'AND', 'OR', 'NOT'];
export const splitExpr = text => { const m = /^\s*([A-Z])\s*=\s*(.+)$/.exec(text); return m ? [m[1], m[2]] : ['X', text]; };

export function parse(expr) {
  const toks = expr.match(/\(|\)|[A-Z]+/g) || [];
  let p = 0;
  const unary = () => {
    const k = toks[p++];
    if (k === 'NOT') return {op: 'NOT', in: [unary()]};
    if (k === '(') { const n = binary(); if (toks[p++] !== ')') throw new Error('Missing bracket in ' + expr); return n; }
    if (/^[A-Z]$/.test(k || '')) return {v: k};
    throw new Error('Cannot read ' + expr);
  };
  // one operator per bracket, so there is never a question of which gate comes first
  const binary = () => {
    const a = unary(), k = toks[p];
    if (!k || k === ')') return a;
    if (!OPS.includes(k) || k === 'NOT') throw new Error('Cannot read ' + expr);
    p++;
    const n = {op: k, in: [a, unary()]};
    if (toks[p] && toks[p] !== ')') throw new Error('Add brackets to ' + expr);
    return n;
  };
  const tree = binary();
  if (p < toks.length) throw new Error('Cannot read ' + expr);
  return tree;
}
export const value = (n, env) => {
  if (n.v) return env[n.v];
  const [a, b] = n.in.map(x => value(x, env));
  return {NOT: 1 - a, AND: a & b, OR: a | b, XOR: a ^ b, NAND: 1 - (a & b), NOR: 1 - (a | b)}[n.op];
};
export const inputsOf = (n, s = []) => { if (n.v) { if (!s.includes(n.v)) s.push(n.v); } else n.in.forEach(x => inputsOf(x, s)); return s; };

// the standard symbols, drawn in a box 60 wide and 48 tall centred on (0, 0)
const SHAPE = {
  AND: 'M-30 -24H6A24 24 0 0 1 6 24H-30Z', OR: 'M-30 -24C-8 -24 14 -19 30 0C14 19 -8 24 -30 24Q-13 0 -30 -24Z', NOT: 'M-24 -18L20 0L-24 18Z',
};
SHAPE.NAND = SHAPE.AND; SHAPE.NOR = SHAPE.OR; SHAPE.XOR = SHAPE.OR;
const PIN = {AND: -30, NAND: -30, OR: -23, NOR: -23, XOR: -31, NOT: -24};
const tip = op => (op === 'NOT' ? 20 : 30) + (/^N/.test(op) ? 11 : 0);

export function circuitSvg(text) {
  const [out, expr] = splitExpr(text), tree = parse(expr), names = inputsOf(tree).sort();
  // every use of an input gets its own height, in the order the expression reads
  const uses = [];
  let y = 32;
  const place = n => {
    if (n.v) { n.y = y; uses.push(n); y += 44; n.d = 0; return; }
    n.in.forEach((c, i) => { place(c); if (c.v && n.in[i + 1]?.v) y -= 20; });   // two inputs of one gate run straight into its pins
    n.y = n.in.reduce((s, c) => s + c.y, 0) / n.in.length;
    n.d = 1 + Math.max(...n.in.map(c => c.d));
  };
  place(tree);
  const H = y - 12, first = {}, rail = {};
  uses.forEach(u => (first[u.v] ||= []).push(u));
  const shared = names.filter(v => first[v].length > 1);
  shared.forEach((v, i) => { rail[v] = 56 + i * 18; });
  const x0 = 56 + shared.length * 18 + 22, colW = 104, colX = d => x0 + 46 + (d - 1) * colW;
  const wire = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const dot = (x, yy) => `<circle cx="${x}" cy="${yy}" r="4.5" fill="${INK}"/>`;
  const label = (x, yy, s, a) => `<text x="${x}" y="${yy + 7}" font-size="21" font-weight="700" fill="${INK}" text-anchor="${a}">${esc(s)}</text>`;
  let wires = '', gates = '', words = [], n = 0;
  for (const v of names) {
    const ys = first[v].map(u => u.y);
    wires += label(28, ys[0], v, 'end');
    if (ys.length > 1) {
      wires += wire([[36, ys[0]], [rail[v], ys[0]]]) + wire([[rail[v], ys[0]], [rail[v], ys[ys.length - 1]]]);
      ys.slice(0, -1).forEach(yy => { wires += dot(rail[v], yy); });
    }
  }
  const draw = g => {
    if (g.v) return {x: first[g.v].length > 1 ? rail[g.v] : 36, y: g.y, say: g.v};
    const kids = g.in.map(draw), x = colX(g.d), pins = kids.length === 1 ? [0] : [-12, 12];
    kids.forEach((k, i) => {
      const py = g.y + pins[i], bend = x - 44;
      wires += wire(Math.abs(k.y - py) < .5 ? [[k.x, k.y], [x + PIN[g.op], py]] : [[k.x, k.y], [bend, k.y], [bend, py], [x + PIN[g.op], py]]);
    });
    const [f, e] = C.teal;
    gates += `<g transform="translate(${x} ${g.y})" stroke="${e}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${g.op === 'XOR' ? '<path d="M-38 -24Q-21 0 -38 24" fill="none"/>' : ''}<path d="${SHAPE[g.op]}" fill="${f}"/>${/^N/.test(g.op) ? `<circle cx="${tip(g.op) - 5.5}" cy="0" r="5.5" fill="#fff"/>` : ''}</g>`;
    const id = 'gate ' + (++n);
    words.push(`${id} is ${/^[AEIOUX]/.test(g.op) ? 'an' : 'a'} ${g.op} gate with input${kids.length > 1 ? 's' : ''} ${kids.map(k => k.say).join(' and ')}`);
    return {x: x + tip(g.op), y: g.y, say: 'the output of ' + id};
  };
  const end = draw(tree), W = end.x + 62;
  wires += wire([[end.x, end.y], [W - 28, end.y]]) + label(W - 20, end.y, out, 'start');
  return `<svg class="cq-svg" viewBox="0 0 ${W} ${H}" style="max-width:${Math.round(W * 1.15)}px" role="img" aria-label="${esc(`Logic circuit with inputs ${names.join(', ')} and output ${out}: ${words.join('; ')}. The last gate gives ${out}.`)}" font-family="Jost, system-ui, sans-serif">${wires}${gates}</svg>`;
}
