// Elements lectures as Vertex Maths videos (the player in ./video/, copied from Vertex Maths).
// buildVideo(EL, id) turns a composed lecture (EL.lec.all[id], built by el-lectkit.js) into a Vertex video spec of
// about thirty minutes: the opening, every key idea, worked examples with a pause to try, and between them "Your turn"
// questions the student answers in a card under the video (a beat with an `{ask: {t, s}}` action: the player stops at
// the end of its sentence and the page shows the checked question; the working follows when the video goes on), then
// quick-fire questions, the usual trap and the summary. Sentences are the lecture's own (so its recording is cut into
// the video's, .elements-narration/vx.mjs) or made by the kit's own phrasing for the lecture's unused questions
// (`more`, recorded separately). `src[i]` is the lecture beat that video beat i comes from, or null for a new one.
// Runs in the browser and in Node, and is deterministic: the same lecture gives the same video.
// → {video: {scenes}, src: [beat index | null]} or null (a lecture not built by the kit).
import {compile} from './expr.js';

export const TARGET = 1800;      // seconds, estimated as the player estimates without audio
const TRY_EX = 15, TRY_QUICK = 8, PER_PAGE = 5;
export const ASK_SAY = 'Type your answer in the box under the video and check it. Then press continue to see the working.';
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

  /* a question for the student: read out, then the video stops for the answer card, then the working */
  const asking = (q, n) => {
    const K = EL.lec.kit, steps = q.sol || [];
    const lines = [`Your turn. ${EL.lec.speakText(q.q)}`, ASK_SAY, 'Here is the working.', ...steps.map((st, j) => (q.say && q.say[j]) || K.stepSay(st, j, steps.length) || 'Look at the next line.'), K.ansSay(q.a)];
    return {vx: {q: q.q, steps, a: q.a}, lines: lines.map(say => ({say, g: null}))};
  };
  const ask = (s, n, q) => s.lines.map((l, i) => {
    const d = [];
    if (i === 0) d.push({title: `Your turn ${n}`}, {text: s.vx.q, id: 'q'});
    else if (i === 1) d.push({text: 'Answer in the box under the video.', tone: 'muted'}, {ask: {t: id, s: q.seed}});
    else if (i === 2) d.push({clear: 'all'}, {text: s.vx.q, id: 'q2'});
    else if (i === s.lines.length - 1) { if (s.vx.a) d.push({math: String(s.vx.a), id: 'ans'}, {box: 'ans'}); }
    else { const k = i - 3; if (k > 0 && k % PER_PAGE === 0) d.push({clear: 'board'}); if (k < s.vx.steps.length) d.push({math: String(s.vx.steps[k]), id: 's' + k}); }
    return {say: l.say, g: l.g, do: d};
  });
  /* a worked example from a question the lecture did not use, in the kit's words */
  const fresh = (q, n) => {
    const sc = EL.lec.kit.exampleScene(q, '', `Example ${n}`, TRY_EX, false);
    return {vx: {q: q.q, steps: q.sol || [], a: q.a}, lines: sc.say.filter(x => typeof x === 'string').map(say => ({say, g: null}))};
  };

  /* fill to about thirty minutes: the lecture's examples, each followed by a question for the student (the lecture's
     exam questions first, then its unused ones), then more of both from the unused questions; then quick fire */
  const len = list => list.reduce((n, sc) => n + sc.beats.reduce((m, b) => m + est(b.say) + (b.do || []).reduce((k, a) => k + (a.try ? a.seconds : 0), 0), 0), 0);
  const tailLen = len(tail.map(([, , , beats]) => ({beats})));
  const qs = of('quick'), quickLen = len(qs.map((s, k) => ({beats: quick(s, k + 1)})));
  const room = () => TARGET + 30 - len(scenes) - len(extra) - tailLen - quickLen;
  const exs = of('ex'), extra = [], lecQ = new Set(old.filter(s => s.vx && s.vx.q).map(s => s.vx.q));
  const asks = old.filter(s => s.vx && s.vx.kind === 'examq' && s.vx.seed != null).map(s => old.find(o => o.vx && o.vx.kind === 'sol' && o.vx.q === s.vx.q))
    .filter(Boolean).map(s => ({q: s.vx.q, sol: s.vx.steps, a: s.vx.a, seed: old.find(o => o.vx && o.vx.kind === 'examq' && o.vx.q === s.vx.q).vx.seed}));
  const more = (L.more || []).filter(q => q.seed != null && !lecQ.has(q.q));
  const pool = id && EL.gens && EL.gens[id] ? asks.concat(more) : [];
  let nEx = 0, nAsk = 0, take = 0;
  const addAsk = () => {
    if (take >= pool.length) return false;
    const q = pool[take], beats = ask(asking(q, nAsk + 1), nAsk + 1, q);
    if ((nAsk || nEx > 2) && len([{beats}]) > room()) return false;
    take++; nAsk++; extra.push({chapter: 'Worked examples', beats}); return true;
  };
  for (const s of exs) {
    const beats = example(s, nEx + 1);
    if (nEx >= 2 && len([{beats}]) > room()) break;
    extra.push({chapter: 'Worked examples', beats}); nEx++;
    addAsk();
  }
  while (take < pool.length) {
    if (pool.length - take >= 2) {
      const q = pool[take], beats = example(fresh(q, nEx + 1), nEx + 1);
      if (len([{beats}]) > room()) break;
      take++; extra.push({chapter: 'Worked examples', beats}); nEx++;
    }
    if (!addAsk()) break;
  }
  let nq = 0;
  for (const s of qs) { extra.push({chapter: 'Quick fire', beats: quick(s, nq + 1)}); nq++; }
  extra.forEach(x => scene(x.chapter, 'board', null, x.beats));
  tail.forEach(x => scene(...x));
  /* the opening ends with what the video holds */
  const n = c => (c === 1 ? '' : 's');
  const outline = [`${t.k.length} key idea${n(t.k.length)}`, nEx && `${nEx} worked example${n(nEx)}, each with a pause to try it`, nAsk && `${nAsk} question${n(nAsk)} for you to answer, checked as you go`, nq && `${nq} quick-fire question${n(nq)}`, t.x && 'the usual trap', 'a summary'].filter(Boolean);
  const open = scenes[0] && scenes[0].chapter === 'Overview' ? scenes[0].beats : null;
  if (open && open.length > 1) open[open.length - 1].do.push({text: 'In this video', tone: 'accent'}, {list: outline});
  return {video: {scenes}, src};
}
