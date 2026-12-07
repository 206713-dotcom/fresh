// Elements lectures as Vertex Maths videos (the player in ./video/, copied from Vertex Maths).
// buildVideo(EL, id) turns a composed lecture (EL.lec.all[id], built by el-lectkit.js) into a Vertex video spec of
// about ten minutes: the opening, every key idea, worked examples with a pause to try, quick-fire questions, the
// usual trap and the summary. Every beat's `say` is one sentence of the lecture, unchanged, so the lecture's
// recorded narration can be cut into the video's (.elements-narration/vx.mjs); `src[i]` is the lecture beat that
// video beat i comes from. Runs in the browser and in Node, and is deterministic: the same lecture gives the same video.
// → {video: {scenes}, src: [beat index]} or null (a lecture not built by the kit).
import {compile} from './expr.js';

export const TARGET = 600;      // seconds, estimated as the player estimates without audio
const TRY_EX = 15, TRY_QUICK = 8, PER_PAGE = 5;
const COLS = ['blue', 'yellow', 'pink', 'green', 'orange'];
const words = s => String(s).trim().split(/\s+/).filter(Boolean).length;
const est = s => words(s) / 2.6 + 0.4;

/* an Elements function string as an expression the Vertex figure can draw, or null */
function fnExpr(f) {
  const e = String(f).replace(/\*\*/g, '^').replace(/\bpi\b/g, 'pi').trim();
  try { const g = compile(e); let ok = 0; for (const x of [-2.3, -0.7, 0.4, 1.3, 2.9]) { const y = g({x}); if (typeof y === 'number' && !Number.isNaN(y)) ok++; } return ok ? e : null; } catch { return null; }
}
/* an Elements 'plot' picture as a Vertex figure and the items to draw on it */
function figureOf(viz) {
  if (!viz || viz[0] !== 'plot') return null;
  const o = viz[1] || {};
  if (!Array.isArray(o.x) || !Array.isArray(o.y) || o.field) return null;
  const items = [];
  (o.f || []).forEach((f, k) => { const fn = fnExpr(f); if (fn) items.push({fn, id: 'f' + k, color: COLS[k % COLS.length]}); });
  (o.pts || []).forEach((p, k) => { if (Number.isFinite(+p[0]) && Number.isFinite(+p[1])) items.push({point: [+p[0], +p[1]], id: 'p' + k, color: 'yellow', ...(p[2] ? {label: String(p[2])} : {})}); });
  if (!items.length) return null;
  return {figure: {view: [+o.x[0], +o.x[1], +o.y[0], +o.y[1]], axes: true, grid: true, axisLabels: ['x', 'y']}, items};
}

export function buildVideo(EL, id) {
  const L = EL.lec && EL.lec.all[id], t = EL.byId && EL.byId[id];
  if (!L || !L.composed || !t) return null;
  /* the lecture's scenes with each sentence's beat index */
  const old = [];
  let g = 0;
  L.chapters.forEach(([, list]) => list.forEach(sc => {
    const lines = [];
    sc.say.forEach(b => { const s = typeof b === 'number' ? '' : Array.isArray(b) ? b[0] : b; if (s) lines.push({say: s, g}); g++; });
    old.push({vx: sc.vx || null, lines});
  }));
  const of = kind => old.filter(s => s.vx && s.vx.kind === kind && s.lines.length);
  const scenes = [], src = [];
  const scene = (chapter, layout, figure, beats) => {
    if (!beats.length) return;
    scenes.push({chapter, layout, ...(figure ? {figure} : {}), beats: beats.map(b => ({say: b.say, do: b.do}))});
    beats.forEach(b => src.push(b.g));
  };
  const beatsOf = (s, first, rest) => s.lines.map((l, i) => ({say: l.say, g: l.g, do: i === 0 ? first : (rest && rest(l, i)) || []}));

  /* the opening */
  of('hook').slice(0, 1).forEach(s => {
    const f = figureOf(s.vx.viz);
    scene('Overview', f ? 'split' : 'board', f && f.figure, beatsOf(s, [{title: t.title}, ...(t.ref ? [{text: String(t.ref), tone: 'muted'}] : []), ...(f ? [{draw: f.items}] : [])]));
  });
  /* every key idea */
  of('idea').forEach(s => {
    const f = figureOf(s.vx.viz);
    scene('Key ideas', f ? 'split' : 'board', f && f.figure, beatsOf(s, [{title: `Key idea ${s.vx.i + 1}`}, {text: s.vx.k}, ...(f ? [{draw: f.items}] : [])]));
  });
  const tail = [];
  of('trap').forEach(s => tail.push(['Summary', 'board', null, beatsOf(s, [{title: 'The usual trap'}, {text: s.vx.x, tone: 'accent'}])]));
  of('sum').forEach(s => tail.push(['Summary', 'board', null, beatsOf(s, [{title: 'Summary'}, {list: s.vx.k}])]));

  /* a worked example: the question, a pause to try it, then the working line by line and the answer boxed */
  const example = (s, n) => {
    const {q, steps = [], a} = s.vx;
    let step = 0, tried = false;
    return s.lines.map((l, i) => {
      const d = [];
      if (i === 0) d.push({title: `Example ${n}`}, {text: q, id: 'q'});
      else if (/^Try it before you watch/.test(l.say)) { d.push({try: 'Try it first: work it out on paper.', seconds: TRY_EX}); tried = true; }
      else if (/^Here is the working/.test(l.say)) { if (tried) d.push({clear: 'all'}, {text: q, id: 'q2'}); }
      else if (/^So the answer is|^And that is the answer/.test(l.say)) { if (a) d.push({math: String(a), id: 'ans'}, {box: 'ans'}); }
      else if (step < steps.length) {
        if (step > 0 && step % PER_PAGE === 0) d.push({clear: 'board'});
        d.push({math: String(steps[step]), id: 's' + step}); step++;
      }
      return {say: l.say, g: l.g, do: d};
    });
  };
  const quick = (s, n) => s.lines.map((l, i) => ({say: l.say, g: l.g,
    do: i === 0 ? [{title: `Quick fire ${n}`}, {text: s.vx.q}, {try: 'Your turn', seconds: TRY_QUICK}] : i === 1 ? [{answer: `$${s.vx.a}$`}] : []}));

  /* fill to about ten minutes with worked examples, then quick-fire questions */
  const len = list => list.reduce((n, sc) => n + sc.beats.reduce((m, b) => m + est(b.say) + (b.do || []).reduce((k, a) => k + (a.try ? a.seconds : 0), 0), 0), 0);
  const tailLen = len(tail.map(([, , , beats]) => ({beats})));
  const exs = of('ex'), qs = of('quick'), extra = [];
  for (const s of exs) {
    const beats = example(s, extra.length + 1);
    if (extra.length >= 2 && len(scenes) + len(extra) + len([{beats}]) + tailLen > TARGET + 30) break;
    extra.push({chapter: 'Worked examples', beats});
  }
  let nq = 0;
  for (const s of qs) {
    const beats = quick(s, nq + 1);
    if (len(scenes) + len(extra) + len([{beats}]) + tailLen > TARGET + 15) break;
    extra.push({chapter: 'Quick fire', beats}); nq++;
  }
  extra.forEach(x => scene(x.chapter, 'board', null, x.beats));
  tail.forEach(x => scene(...x));
  /* the opening ends with what the video holds */
  const nEx = extra.filter(x => x.chapter === 'Worked examples').length, n = c => (c === 1 ? '' : 's');
  const outline = [`${t.k.length} key idea${n(t.k.length)}`, nEx && `${nEx} worked example${n(nEx)}, each with a pause to try it`, nq && `${nq} quick-fire question${n(nq)}`, t.x && 'the usual trap', 'a summary'].filter(Boolean);
  const open = scenes[0] && scenes[0].chapter === 'Overview' ? scenes[0].beats : null;
  if (open && open.length > 1) open[open.length - 1].do.push({text: 'In this video', tone: 'accent'}, {list: outline});
  return {video: {scenes}, src};
}
