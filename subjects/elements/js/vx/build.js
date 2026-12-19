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
const TRY_EX = 15, TRY_QUICK = 8, TRY_SOLVED = 20, PER_PAGE = 5, MC_GAP = 65, MC_NEAR = 20, MC_EVERY = 100;
/* a quiet pause after every sentence, and a longer one after a key point (an idea, a formula's part, an answer) */
const PAUSE = 0.35, KEY = 1.2;
/* a formula's marked parts \pa{…} to \pd{…} (js/deep) in the video's chalk colours, in the same order as the notes */
const PCOL = ['cblue', 'cyellow', 'cpink', 'cgreen'];
const paint = f => String(f).replace(/\\p([abcd])(?![a-zA-Z])/g, (m, c) => '\\' + PCOL['abcd'.indexOf(c)]);
const unpaint = f => String(f).replace(/\\p[abcd](?![a-zA-Z])/g, '');
const lower = x => String(x).replace(/^[A-Z](?![A-Z])/, c => c.toLowerCase());
const sentencesOf = x => String(x).trim().split(/(?<=[.!?])\s+(?=[A-Z(])/).filter(Boolean);
export const ASK_SAY = "Type your answer in the box under the video and check it. Then press continue, and we'll go through it together.";
const COLS = ['blue', 'yellow', 'pink', 'green', 'orange'];
const words = s => String(s).trim().split(/\s+/).filter(Boolean).length;
const est = s => words(s) / 2.6 + 0.4;
const LEAD = ['First, ', 'Then ', 'Next, ', 'Now ', 'Then ', 'Next, ', 'Now ', 'Then '];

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
  const scene = (chapter, layout, figure, beats, picture) => {
    if (!beats.length) return;
    scenes.push({chapter, layout, ...(figure ? {figure} : {}), ...(picture ? {picture} : {}), beats: beats.map(b => ({say: b.say, do: b.do, pause: b.pause ?? PAUSE, ...(b.prove ? {prove: b.prove} : {}), ...(b.mc ? {mc: b.mc} : {}), ...(b.t ? {t: b.t} : {})}))});
    beats.forEach(b => src.push(b.g));
  };
  /* the lecture's own picture for an idea (or the opening, i = -1) where it is not a graph the video can draw */
  const pictureOf = (viz, i) => (viz && !figureOf(viz) ? {id, i} : null);
  const beatsOf = (s, first, rest) => s.lines.map((l, i) => ({say: l.say, g: l.g, do: i === 0 ? first : (rest && rest(l, i)) || []}));

  /* the opening. A lesson with its own script opens in its first part ("So today, we're going to…"), so its opening
     here is only the title and what the lesson holds, said once */
  const avOwn = EL.lec.specs && EL.lec.specs[id] && EL.lec.specs[id].video, avN = avOwn ? (avOwn.scenes || []).filter(x => x.part).length : 0;
  if (avN) scene('Overview', 'board', null, [{say: `${t.title}. This lesson comes as ${avN + 1} short videos: one for each idea, then practice and a summary.`, g: null, pause: 0.8,
    do: [{title: t.title}, ...(t.ref ? [{text: String(t.ref), tone: 'muted'}] : []), {text: `This lesson comes as ${avN + 1} short videos: one for each idea, then practice and a summary. They are listed under the player.`, tone: 'accent'}]}]);
  else of('hook').slice(0, 1).forEach(s => {
    const f = figureOf(s.vx.viz), pic = pictureOf(s.vx.viz, -1);
    scene('Overview', f || pic ? 'split' : 'board', f && f.figure, beatsOf(s, [{title: t.title}, ...(t.ref ? [{text: String(t.ref), tone: 'muted'}] : []), ...(f ? [{draw: f.items}] : [])]), pic);
  });
  /* a lesson with its own video script (`video` in its lecture file, made by hand): its scenes teach the key ideas and
     work the examples, each picture built up as it is said. Its first scenes (chapter Key ideas) come before the
     formulas taken apart, the rest after them; then a few Your turn questions, quick fire, the trap and the summary. */
  const AV = (EL.lec.specs && EL.lec.specs[id] && EL.lec.specs[id].video) || null;
  /* a scene with a `part` is one short part of the lesson (one syllabus point, as in a playlist): its own chapter */
  const avScene = sc => scene(sc.part ? `Part ${AV.scenes.filter(x => x.part).indexOf(sc) + 1}: ${sc.part}` : sc.chapter || 'Key ideas', sc.layout || (sc.figure ? 'split' : 'board'), sc.figure || null,
    (sc.beats || []).map(b => ({...b, do: (b.do || []).map(texAnswer), g: null, pause: b.pause ?? PAUSE})));
  /* an answer written as bare TeX is shown as maths (the board reads answers as text with $…$ in it) */
  function texAnswer(a) { return a && typeof a.answer === 'string' && !a.answer.includes('$') && /\\[a-zA-Z]|\^|_/.test(a.answer) ? {...a, answer: '$' + a.answer + '$'} : a; }
  const avTeach = AV ? AV.scenes.filter((sc, i) => AV.scenes.slice(0, i + 1).every(x => x.part || (x.chapter || 'Key ideas') === 'Key ideas')) : [];
  const avRest = AV ? AV.scenes.slice(avTeach.length) : [];
  /* every key idea, with its picture drawn as it is explained, and the idea boxed once it has been said */
  if (AV) avTeach.forEach(avScene);
  else of('idea').forEach(s => {
    const f = figureOf(s.vx.viz), pic = pictureOf(s.vx.viz, s.vx.i), b = beatsOf(s, [{title: `Key idea ${s.vx.i + 1}`}, {text: s.vx.k, id: 'k'}, ...(f ? [{draw: f.items}] : [])]);
    const last = b[b.length - 1]; last.do = [...last.do, {box: 'k'}]; last.pause = KEY;
    scene('Key ideas', f || pic ? 'split' : 'board', f && f.figure, b, pic);
  });
  /* every formula taken apart (js/deep): each coloured part named, where it comes from, when to use it */
  const DP = (EL.deep && EL.deep.data && EL.deep.data[id]) || null, say = x => EL.lec.speakText(unpaint(x));
  ((DP && DP.f) || []).slice(0, 3).forEach((F, fk) => {
    const parts = (F.p || []).slice(0, 4), b = [];
    b.push({say: `Now let's take a formula apart: ${lower(say(F.n))}.`, t: `Now a formula taken apart: ${lower(String(F.n))}.`, g: null, do: [{title: String(F.n)}, {math: paint(F.f), id: 'f'}]});
    parts.forEach(([p, m], k) => b.push({say: `${EL.lec.speak(unpaint(p)) || 'This part'} is ${lower(say(m)).replace(/[.\s]+$/, '')}.`, t: `$${p}$ is ${String(m).replace(/[.\s]+$/, '')}.`, g: null, pause: KEY,
      do: [{text: `$\\${PCOL[k]}{${p}}$ is ${paint(m).replace(/[.\s]+$/, '')}.`, id: 'p' + k}, {highlight: 'f'}]}));
    if (Array.isArray(F.d) && F.d.length) {
      F.d.slice(0, 5).forEach(([st, why], k) => b.push({say: `${k ? '' : 'Where it comes from. '}${say(why)}`, t: `${k ? '' : 'Where it comes from. '}${why}`, g: null,
        do: [...(k === 0 ? [{clear: 'board'}, {math: paint(F.f), id: 'f2'}, {text: 'Where it comes from', tone: 'accent'}] : []), {math: paint(st), id: 'd' + k, note: paint(why)}, {highlight: 'd' + k}]}));
    } else if (F.d) {
      /* each sentence of the derivation is written as it is said, and stays lit while it is the one being read */
      sentencesOf(F.d).slice(0, 4).forEach((x, k) => b.push({say: `${k ? '' : 'Where it comes from. '}${say(x)}`, t: `${k ? '' : 'Where it comes from. '}${x}`, g: null,
        do: [...(k === 0 ? [{clear: 'board'}, {math: paint(F.f), id: 'f2'}, {text: 'Where it comes from', tone: 'accent'}] : []), {text: paint(x), id: 'dt' + k}, {highlight: 'dt' + k}]}));
    }
    if (F.u) b.push({say: `Use it for ${lower(say(F.u))}`.replace(/([^.!?])$/, '$1.'), t: `Use it for ${lower(String(F.u))}`.replace(/([^.!?])$/, '$1.'), g: null, pause: KEY, do: [{text: `Use it for ${lower(paint(F.u))}`, tone: 'muted', id: 'u'}]});
    /* the video stops after the formula and its simulation (js/el-prove.js) opens under it; a beat's own field, so
       the narration's timings and hash do not change */
    b[b.length - 1].prove = {id, k: fk};
    scene('Formulas taken apart', 'board', null, b);
  });
  const nFormulas = Math.min(3, ((DP && DP.f) || []).length);
  /* an exam question solved in full, with the reason for every step written beside it and read out */
  const SV = DP && DP.s ? [].concat(DP.s)[0] : null, solved = [];
  if (SV && SV.q && Array.isArray(SV.st) && SV.st.length) {
    const b = [{say: `Now an exam question, solved in full, with the reason for every single step. ${say(SV.q)}`, t: `An exam question, solved in full, with the reason for every step. ${SV.q}`, g: null, do: [{title: 'Solved in full'}, {text: String(SV.q), id: 'q'}]},
      {say: 'Try it before you watch. Pause the lecture if you need longer.', g: null, do: [{try: 'Try it first: work it out on paper.', seconds: TRY_SOLVED}]},
      {say: 'Here is the working.', g: null, do: [{clear: 'all'}, {text: String(SV.q), id: 'q2'}]}];
    SV.st.forEach(([st, why], k) => b.push({say: `${LEAD[k % LEAD.length]}${lower(say(why))}`.replace(/([^.!?])$/, '$1.'), t: `${LEAD[k % LEAD.length]}${lower(String(why))}`.replace(/([^.!?])$/, '$1.'), g: null, pause: 0.8,
      do: [...(k > 0 && k % 4 === 0 ? [{clear: 'board'}] : []), {math: String(st), id: 's' + k, note: String(why)}, {highlight: 's' + k}]}));
    if (SV.a) b.push({say: EL.lec.kit.ansSay(SV.a), g: null, pause: KEY, do: [{math: String(SV.a), id: 'ans'}, {box: 'ans'}]});
    solved.push({chapter: 'Solved in full', beats: b});
  }
  const tail = [];
  /* the trap is written as it is named, lit while it is explained and boxed at the end; the summary's list comes up
     as it is read, and the last words (what to do next) are written too, so nothing is said over an unchanged board */
  of('trap').forEach(s => {
    const trap = {text: s.vx.x, tone: 'accent', id: 'x'}, n = s.lines.length;
    const b = beatsOf(s, n > 1 ? [{title: 'The usual trap'}] : [{title: 'The usual trap'}, trap], (l, i) => i === 1 ? [trap] : [{highlight: 'x'}]);
    b[b.length - 1].do.push({box: 'x'}); b[b.length - 1].pause = KEY; tail.push(['Summary', 'board', null, b]);
  });
  of('sum').forEach(s => tail.push(['Summary', 'board', null, beatsOf(s, s.lines.length > 1 ? [{title: 'Summary'}] : [{title: 'Summary'}, {list: s.vx.k, id: 'k'}],
    (l, i) => i === 1 ? [{list: s.vx.k, id: 'k'}] : [{text: String(l.say), tone: 'muted'}])]));

  /* a worked example: the question, a pause to try it, then the working line by line and the answer boxed */
  const example = (s, n) => {
    const {q, steps = [], a} = s.vx;
    let step = 0, tried = false;
    return s.lines.map((l, i) => {
      const d = [];
      if (i === 0) d.push({title: `Example ${n}`}, {text: q, id: 'q'});
      else if (/^Try it before you watch/.test(l.say)) { d.push({try: 'Try it first: work it out on paper.', seconds: TRY_EX}); tried = true; }
      else if (/^Here is the working/.test(l.say)) { if (tried) d.push({clear: 'all'}, {text: q, id: 'q2'}); }
      else if (/^So the answer is|^And that is the answer/.test(l.say)) { if (a) d.push({math: String(a), id: 'ans'}, {box: 'ans'}); return {say: l.say, g: l.g, do: d, pause: KEY}; }
      else if (step < steps.length) {
        if (step > 0 && step % PER_PAGE === 0) d.push({clear: 'board'});
        d.push({math: String(steps[step]), id: 's' + step}, {highlight: 's' + step}); step++;
      }
      return {say: l.say, g: l.g, do: d};
    });
  };
  /* a quick-fire question is answered by a tap where it can be (js/el-mc.js): the video stops after it is read */
  const tap = seed => (EL.mc && seed != null && EL.mc.make(id, seed) ? {t: id, s: seed} : null);
  const quick = (s, n) => s.lines.map((l, i) => ({say: l.say, g: l.g,
    do: i === 0 ? [{title: `Quick fire ${n}`}, {text: s.vx.q}, {try: 'Your turn', seconds: TRY_QUICK}] : i === 1 ? [{answer: `$${s.vx.a}$`}] : [], ...(i === 1 ? {pause: 0.8} : {}),
    ...(i === 0 && tap(s.vx.seed) ? {mc: tap(s.vx.seed)} : {})}));

  /* a question for the student: read out, then the video stops for the answer card, then the working */
  const asking = (q, n) => {
    const K = EL.lec.kit, steps = q.sol || [];
    const lines = [`Your turn. ${EL.lec.speakText(q.q)}`, ASK_SAY, "Right, here's the working.", ...steps.map((st, j) => (q.say && q.say[j]) || K.stepSay(st, j, steps.length) || 'Look at the next line.'), K.ansSay(q.a)];
    return {vx: {q: q.q, steps, a: q.a}, lines: lines.map(say => ({say, g: null}))};
  };
  const ask = (s, n, q) => s.lines.map((l, i) => {
    const d = [];
    if (i === 0) d.push({title: `Your turn ${n}`}, {text: s.vx.q, id: 'q'});
    else if (i === 1) d.push({text: 'Answer in the box under the video.', tone: 'muted'}, {ask: {t: id, s: q.seed}});
    else if (i === 2) d.push({clear: 'all'}, {text: s.vx.q, id: 'q2'});
    else if (i === s.lines.length - 1) { if (s.vx.a) d.push({math: String(s.vx.a), id: 'ans'}, {box: 'ans'}); return {say: l.say, g: l.g, do: d, pause: KEY}; }
    else { const k = i - 3; if (k > 0 && k % PER_PAGE === 0) d.push({clear: 'board'}); if (k < s.vx.steps.length) d.push({math: String(s.vx.steps[k]), id: 's' + k}, {highlight: 's' + k}); }
    return {say: l.say, g: l.g, do: d};
  });
  /* a worked example from a question the lecture did not use, in the kit's words */
  const fresh = (q, n) => {
    const sc = EL.lec.kit.exampleScene(q, '', `Example ${n}`, TRY_EX, false);
    return {vx: {q: q.q, steps: q.sol || [], a: q.a}, lines: sc.say.filter(x => typeof x === 'string').map(say => ({say, g: null}))};
  };

  /* fill to about thirty minutes: the lecture's examples, each followed by a question for the student (the lecture's
     exam questions first, then its unused ones), then more of both from the unused questions; then quick fire */
  const len = list => list.reduce((n, sc) => n + sc.beats.reduce((m, b) => m + est(b.say) + (b.pause ?? PAUSE) + (b.do || []).reduce((k, a) => k + (a.try ? a.seconds : 0), 0), 0), 0);
  const tailLen = len(tail.map(([, , , beats]) => ({beats})));
  const qs = of('quick'), quickLen = len(qs.map((s, k) => ({beats: quick(s, k + 1)})));
  const room = () => TARGET + 30 - len(scenes) - len(extra) - tailLen - quickLen - len(solved);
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
  if (AV) {
    avRest.forEach(sc => { extra.push({chapter: sc.chapter || 'Worked examples', sc}); if ((sc.chapter || 'Worked examples') === 'Worked examples') nEx++; });
    for (let k = 0; k < (AV.asks ?? 3) && take < pool.length; k++) {
      const q = pool[take++]; nAsk++;
      extra.push({chapter: 'Your turn', beats: ask(asking(q, nAsk), nAsk, q)});
    }
  }
  if (!AV) for (const s of exs) {
    const beats = example(s, nEx + 1);
    if (nEx >= 2 && len([{beats}]) > room()) break;
    extra.push({chapter: 'Worked examples', beats}); nEx++;
    addAsk();
  }
  while (!AV && take < pool.length) {
    if (pool.length - take >= 2) {
      const q = pool[take], beats = example(fresh(q, nEx + 1), nEx + 1);
      if (len([{beats}]) > room()) break;
      take++; extra.push({chapter: 'Worked examples', beats}); nEx++;
    }
    if (!addAsk()) break;
  }
  /* then the lesson's own written examples the lecture had no room for (where the generator runs out, or there is none) */
  if (!AV) for (const q of (L.more || []).filter(q => q.seed == null && !lecQ.has(q.q) && q.sol && q.sol.length)) {
    const beats = example(fresh(q, nEx + 1), nEx + 1);
    if (len([{beats}]) > room()) break;
    extra.push({chapter: 'Worked examples', beats}); nEx++;
  }
  extra.push(...solved);
  let nq = 0;
  for (const s of qs) { extra.push({chapter: 'Quick fire', beats: quick(s, nq + 1)}); nq++; }
  extra.forEach(x => (x.sc ? avScene(x.sc) : scene(x.chapter, 'board', null, x.beats)));
  tail.forEach(x => scene(...x));
  /* quick checks (js/el-mc.js): where the video has gone on for a while with nothing to answer, it stops at the end
     of a scene for a question with four answers to tap. A beat's own field, so the narration does not change. */
  if (EL.mc) {
    const used = new Set();
    let since = 0, sinceMc = 0, s = 0;
    const next = () => { while (s < 400) { const seed = 7919 * ++s + 5, m = EL.mc.make(id, seed); if (m && !used.has(m.q)) { used.add(m.q); return seed; } } return null; };
    /* each beat's length, and how long after it the next stop comes (not just before a question already there) */
    const flat = scenes.flatMap((sc, k) => sc.beats.map((b, i) => ({b, k, i, last: i === sc.beats.length - 1, d: est(b.say) + (b.pause ?? PAUSE) + (b.do || []).reduce((n, a) => n + (a.try ? a.seconds : 0), 0), stop: !!(b.prove || b.mc || (b.do || []).some(a => a.ask))})));
    const ahead = new Array(flat.length).fill(Infinity);
    for (let j = flat.length - 2, run = Infinity; j >= 0; j--) { const n = flat[j + 1]; run = n.stop ? n.d : run + n.d; ahead[j] = run; }
    flat.forEach((x, j) => {
      since += x.d; sinceMc += x.d; if (x.b.mc) sinceMc = 0;
      if (x.stop) { since = 0; return; }
      if (x.last && since >= MC_NEAR && ahead[j] >= MC_NEAR && since + ahead[j] >= MC_GAP && (sinceMc >= MC_EVERY || since >= MC_GAP) && x.k < scenes.length - 1 && scenes[x.k].chapter !== 'Overview') {
        const seed = next(); if (seed != null) { x.b.mc = {t: id, s: seed}; since = 0; sinceMc = 0; }
      }
    });
  }
  /* the opening ends with what the video holds */
  const n = c => (c === 1 ? '' : 's');
  const outline = [`${t.k.length} key idea${n(t.k.length)}`, nFormulas && `${nFormulas} formula${n(nFormulas)} taken apart, part by part`, nEx && `${nEx} worked example${n(nEx)}, each with a pause to try it`, nAsk && `${nAsk} question${n(nAsk)} for you to answer, checked as you go`, solved.length && 'an exam question solved in full, with the reason for every step', nq && `${nq} quick-fire question${n(nq)}`, t.x && 'the usual trap', 'a summary'].filter(Boolean);
  const open = scenes[0] && scenes[0].chapter === 'Overview' ? scenes[0].beats : null;
  const avParts = AV ? AV.scenes.filter(x => x.part) : [];
  if (open && open.length > 1 && !avParts.length) open[open.length - 1].do.push({text: 'In this video', tone: 'accent'}, {list: outline});
  /* the written form of each sentence, with its maths, for reading it instead (js/vx/read.js): the lecture's own texts,
     matched to their spoken form. Not part of the narration's hash. */
  const shown = new Map(), seen = new Set(), norm = x => String(x).replace(/\s+/g, ' ').trim().toLowerCase();
  const split = x => String(x).trim().replace(/([.?!])\s+(?=[A-Z0-9"‘“])/g, '$1\u0001').split('\u0001').filter(Boolean);
  const maths = new Map(), isTex = x => /[=\\^_{}0-9]/.test(x) && !/\b(the|and|of|is|are|to|in|for|with)\b/i.test(x.replace(/\\text\{[^}]*\}/g, ''));
  const learn = D => {
    if (!/\$/.test(D)) { if (isTex(D)) try { const k = norm(EL.lec.speak(D)); if (k && !maths.has(k)) maths.set(k, D); } catch (e) { /* not maths */ } return; }
    [D, ...split(D)].forEach(c => { try { const k = norm(EL.lec.speakText(c)); if (k && !shown.has(k)) shown.set(k, c); } catch (e) { /* not text */ } });
  };
  const walk = o => {
    if (typeof o === 'string') return learn(o);
    if (!o || typeof o !== 'object' || seen.has(o)) return;
    seen.add(o); (Array.isArray(o) ? o : Object.values(o)).forEach(walk);
  };
  old.forEach(x => walk(x.vx)); walk([t.k, t.s, t.x]); walk(EL.lec.specs && EL.lec.specs[id]);
  scenes.forEach(sc => sc.beats.forEach(b => {
    if (b.t) return;
    const m = /^((?:Example|Exam question|Quick fire|Your turn|Question)\s*\d*\.\s*)?([\s\S]*)$/.exec(b.say || ''), d = shown.get(norm(m[2]));
    if (d) { b.t = (m[1] || '') + d; return; }
    /* a line of working ("Then, that equals …") or an answer, read out from its maths */
    const w = /^((?:First|Then|Next|So|Now|Finally), (?:that )?|So the answer is |Answer: )([\s\S]*?)\.?$/.exec(b.say || ''), x = w && maths.get(norm(w[2]));
    if (x) b.t = /^(So the answer is|Answer:)/.test(w[1]) ? `${w[1]}$${x}$.` : `${w[1].replace(/,? (that )?$/, '')} $${x}$`;
  }));
  /* a lesson in parts (its own script) is also cut into short videos, as a playlist: one per part (the opening goes
     with the first), then the rest of the lesson (formulas taken apart, solved in full, Your turn, quick fire, the
     summary) as the last. Each has its own narration file, <id>.<n>, cut from the lesson's one recording. */
  let parts = null;
  if (avParts.length) {
    parts = [];
    scenes.forEach(sc => {
      const title = /^Part \d+: /.test(sc.chapter) ? sc.chapter : 'Practice and summary';
      let cur = parts[parts.length - 1];
      if (sc.chapter === 'Overview' || !cur || (cur.title && cur.title !== title)) parts.push(cur = {title: sc.chapter === 'Overview' ? null : title, scenes: []});
      else if (!cur.title) cur.title = title;
      cur.scenes.push(sc);
    });
    parts = parts.map((p, i) => ({n: i + 1, title: p.title || 'Introduction', video: {scenes: p.scenes}, est: Math.round(len(p.scenes))}));
  }
  return {video: {scenes}, src, parts};
}
