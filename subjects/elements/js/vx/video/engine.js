// Declarative video engine.
//
//   Pure layer (runs in Node; shared with the validator and the TTS pipeline so timings agree):
//     actionDuration, actionStart, minBeatDuration, estimateSpeech, trySeconds, compileVideo,
//     narrationHash, planVideo.
//   Render layer (DOM, only when called):
//     createStage(container, spec, timeline, {reduceMotion}) → {render(t), sceneAt(t), destroy(), el, settled()}
//
// render(t) is a pure function of t. Each scene's DOM is built once when the scene becomes live; every
// element then gets its style recomputed from t on every frame (no CSS transitions, no timers), so a
// frame reached through any sequence of seeks is identical to a fresh render at that time.
import {itemType, itemDuration, DRAW_STAGGER, Figure, tweenState, clamp01, easeOut, easeInOut, r3, setCss, setAttr} from './figure.js';
import {rich, texHtml} from '../tex.js';

// ---------------------------------------------------------------------------------------------------
// Timing contract
// ---------------------------------------------------------------------------------------------------
export const GAP = 0.4;            // silence after narration, also part of the speech estimate
export const STAGGER = 0.35;       // default delay between the actions of a beat
export const WORDS_PER_SEC = 2.6;  // narration estimate without audio
export const TRY_DEFAULT = 5;      // default pause-and-try seconds
export const XFADE = 0.35;         // scene crossfade
/** Action kinds, in detection order ('replace' carries math/text keys, so it is checked first). */
export const ACTION_TYPES = ['replace', 'title', 'text', 'math', 'table', 'list', 'try', 'answer', 'highlight', 'box', 'strike', 'fade', 'clear', 'draw', 'animate'];

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const isNum = x => typeof x === 'number' && Number.isFinite(x);

/** The kind of an action object ('math', 'draw', …) or null. */
export function actionType(a) {
  if (!a || typeof a !== 'object') return null;
  for (const t of ACTION_TYPES) if (a[t] !== undefined) return t;
  return null;
}

/** Seconds an action needs to play out (its animation length). */
export function actionDuration(a) {
  switch (actionType(a)) {
    case 'math': return clamp(0.5 + 0.045 * String(a.math).length, 0.8, 2.4);
    case 'text': return clamp(0.4 + 0.02 * String(a.text).length, 0.5, 1.5);
    case 'list': return 0.6 * (Array.isArray(a.list) ? a.list.length : 0) + 0.4;
    case 'table': return 0.35 * (Array.isArray(a.table) ? a.table.length : 0) + 0.4;
    case 'draw': return [].concat(a.draw ?? []).reduce((m, it, j) => Math.max(m, j * DRAW_STAGGER + itemDuration(it)), 0);
    case 'animate': return isNum(a.animate?.dur) ? a.animate.dur : 1.5;
    case 'try': return 0.6;
    default: return 0.5;
  }
}

/** Start of action i within its beat: i × STAGGER unless the action sets `at` (seconds into the beat). */
export function actionStart(beat, i) {
  const a = (beat?.do || [])[i];
  return a && isNum(a.at) ? a.at : i * STAGGER;
}

/** The shortest a beat can be so that all its actions finish (+0.3 s); 0 with no actions. */
export function minBeatDuration(beat) {
  const acts = beat?.do || [];
  if (!acts.length) return 0;
  let end = 0;
  acts.forEach((a, i) => { end = Math.max(end, actionStart(beat, i) + actionDuration(a)); });
  return end + 0.3;
}

/** Estimated narration time: words / 2.6 + 0.4 s. */
export function estimateSpeech(say) {
  const words = String(say ?? '').trim().split(/\s+/).filter(Boolean).length;
  return words / WORDS_PER_SEC + GAP;
}

/** Total pause-and-try seconds in a beat. */
/** Elements: a quiet pause after the beat's sentence (seconds), so a key point can sink in. */
export function pauseAfter(beat) { return isNum(beat?.pause) ? Math.max(0, beat.pause) : 0; }

export function trySeconds(beat) {
  return (beat?.do || []).reduce((n, a) => n + (actionType(a) === 'try' ? (isNum(a.seconds) ? a.seconds : TRY_DEFAULT) : 0), 0);
}

const flatBeats = spec => (spec?.scenes || []).flatMap((sc, k) => (sc.beats || []).map((b, idx) => ({k, idx, b})));

/**
 * Compile a video spec into a timeline. With `timing` (narration JSON {v, voice, hash, total,
 * beats:[{s, d, speech}]}) whose beat count matches, its s/d/speech are used verbatim; otherwise every
 * beat lasts max(estimateSpeech, minBeatDuration) + trySeconds.
 * → {total, chapters:[{title, t, scene}], scenes:[{s, e, layout, chapter}], beats:[{scene, idx, s, d, speech, say, tryAt}]}
 */
export function compileVideo(spec, timing = null) {
  const flat = flatBeats(spec);
  const tb = timing && Array.isArray(timing.beats) && timing.beats.length === flat.length &&
    timing.beats.every(x => x && isNum(x.s) && isNum(x.d)) ? timing.beats : null;
  let end = 0;
  const beats = flat.map(({k, idx, b}, i) => {
    let s, d, speech;
    if (tb) {
      ({s, d} = tb[i]);
      speech = isNum(tb[i].speech) ? tb[i].speech : Math.min(d, estimateSpeech(b.say));
    } else {
      speech = estimateSpeech(b.say);
      d = Math.max(speech, minBeatDuration(b)) + trySeconds(b) + pauseAfter(b);
      s = end;
    }
    end = s + d;
    return {scene: k, idx, s, d, speech, say: String(b.say ?? ''), tryAt: trySeconds(b) > 0 ? s + speech : null};
  });
  const total = tb && isNum(timing.total) ? Math.max(timing.total, end) : end;
  const scenes = (spec?.scenes || []).map((sc, k) => {
    const own = beats.filter(b => b.scene === k);
    return {s: own.length ? own[0].s : NaN, e: NaN, layout: sc.layout || 'board', chapter: sc.chapter || ''};
  });
  // Empty scenes start where the next one does; each scene ends where the next starts.
  for (let k = scenes.length - 1, next = total; k >= 0; k--) {
    if (!isNum(scenes[k].s)) scenes[k].s = next;
    scenes[k].e = next;
    next = scenes[k].s;
  }
  const chapters = [];
  scenes.forEach((sc, k) => {
    if (!chapters.length || chapters[chapters.length - 1].title !== sc.chapter) chapters.push({title: sc.chapter, t: sc.s, scene: k});
  });
  return {total, chapters, scenes, beats};
}

/**
 * SHA-1 (hex) of the narration-relevant parts of a video, used to tell whether generated audio is stale:
 * voice + '\n' + one line per beat: say|minBeatDuration (2 dp)|trySeconds.
 */
export async function narrationHash(spec, voice) {
  const str = String(voice ?? '') + '\n' + flatBeats(spec).map(({b}) => String(b.say ?? '') + '|' + minBeatDuration(b).toFixed(2) + '|' + trySeconds(b)).join('\n');
  const buf = await globalThis.crypto.subtle.digest('SHA-1', new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
}

// ---------------------------------------------------------------------------------------------------
// Scene planning (pure): resolve every action into timed elements with absolute times
// ---------------------------------------------------------------------------------------------------
const TRY_FADE = 0.4;      // a try card fades out over this long, ending at its t1
const stripAnswer = s => String(s ?? '').replace(/^\s*(?:\*\*)?answer(?:\*\*)?\s*[:\-–—]?\s*/i, '');

/**
 * Plan each scene: {k, layout, chapter, s, e, figure, titles, lines, pages, items, marks, tries}.
 *   lines: [{kind:'text'|'math'|'list'|'table', id, src, note, tone, t0, dur, page, versions:[{kind, src, t0}], fadeAt}]
 *   pages: [{t0, t1}] (a clear:'board' ends a page) · items: [{item, id, t0, dur, tweens:[{t0, dur, to}], fadeAt, clearAt}]
 *   marks: [{type:'highlight'|'box'|'strike', target:{line}|{item}, t0, t1}]
 *   tries: [{q, seconds, t0, tryAt, answer, answerT0, t1}] (t1 = gone; it shows through the answer's beat)
 */
export function planVideo(spec, timeline) {
  return (spec?.scenes || []).map((sc, k) => {
    const S = timeline.scenes[k];
    const plan = {k, layout: S.layout, chapter: S.chapter, s: S.s, e: S.e, figure: sc.figure || null, picture: sc.picture || null,
      titles: [], lines: [], pages: [{t0: S.s, t1: Infinity}], items: [], marks: [], tries: []};
    const hasFigure = !!(plan.figure && plan.layout !== 'board');
    let page = 0;
    const lineIdx = id => { for (let i = plan.lines.length - 1; i >= 0; i--) if (plan.lines[i].id === id) return i; return -1; };
    const itemIdx = id => { for (let i = plan.items.length - 1; i >= 0; i--) if (plan.items[i].id === id) return i; return -1; };
    const target = id => { const l = lineIdx(id); if (l >= 0) return {line: l}; const it = itemIdx(id); return it >= 0 ? {item: it} : null; };
    const openTry = () => plan.tries.filter(tr => tr.answer == null && tr.t1 === Infinity).pop();
    const addLine = (kind, a, t0, dur, src) => plan.lines.push({kind, id: a.id ?? null, src, note: a.note ?? null, tone: a.tone ?? null,
      t0, dur, page, versions: [{kind: kind === 'math' ? 'math' : kind, src, t0}], fadeAt: Infinity});

    timeline.beats.filter(b => b.scene === k).forEach(tb => {
      const beat = sc.beats[tb.idx];
      const end = tb.s + tb.d;
      (beat.do || []).forEach((a, i) => {
        const t0 = tb.s + actionStart(beat, i), dur = actionDuration(a), type = actionType(a);
        switch (type) {
          case 'title': plan.titles.push({text: String(a.title), t0}); break;
          case 'text': addLine('text', a, t0, dur, String(a.text)); break;
          case 'math': addLine('math', a, t0, dur, String(a.math)); break;
          case 'list': addLine('list', a, t0, dur, (a.list || []).map(String)); break;
          case 'table': addLine('table', a, t0, dur, (a.table || []).map(r => (r || []).map(String))); break;
          case 'try': plan.tries.push({q: String(a.try), seconds: isNum(a.seconds) ? a.seconds : TRY_DEFAULT, t0,
            tryAt: tb.tryAt ?? tb.s + tb.speech, answer: null, answerT0: null, t1: Infinity}); break;
          case 'answer': {
            const tr = openTry();
            if (tr) { tr.answer = stripAnswer(a.answer); tr.answerT0 = t0; tr.t1 = end + TRY_FADE; }
            else addLine('text', {tone: 'good'}, t0, actionDuration({text: a.answer}), `**Answer:** ${stripAnswer(a.answer)}`);
            break;
          }
          case 'highlight': { const tg = target(a.highlight); if (tg) plan.marks.push({type, target: tg, t0, t1: end}); break; }
          case 'box': case 'strike': {
            const l = lineIdx(a[type]);
            if (l >= 0) plan.marks.push({type, target: {line: l}, t0, t1: Infinity});
            break;
          }
          case 'replace': {
            const l = lineIdx(a.replace);
            if (l >= 0) plan.lines[l].versions.push(a.math != null ? {kind: 'math', src: String(a.math), t0} : {kind: 'text', src: String(a.text ?? ''), t0});
            break;
          }
          case 'fade': {
            const tg = target(a.fade);
            if (tg && tg.line != null) plan.lines[tg.line].fadeAt = Math.min(plan.lines[tg.line].fadeAt, t0);
            if (tg && tg.item != null) plan.items[tg.item].fadeAt = Math.min(plan.items[tg.item].fadeAt, t0);
            break;
          }
          case 'clear': {
            const what = a.clear;
            if (what === 'board' || what === 'all') { plan.pages[page].t1 = t0; page++; plan.pages.push({t0, t1: Infinity}); }
            if (what === 'figure' || what === 'all') plan.items.forEach(it => { if (it.t0 <= t0 && it.clearAt === Infinity) it.clearAt = t0; });
            if (what === 'all') plan.tries.forEach(tr => { tr.t1 = Math.min(tr.t1, t0 + TRY_FADE); });
            break;
          }
          case 'draw':
            if (!hasFigure) break;
            [].concat(a.draw ?? []).forEach((item, j) => {
              if (itemType(item)) plan.items.push({item, id: item.id ?? null, t0: t0 + j * DRAW_STAGGER, dur: itemDuration(item), tweens: [], fadeAt: Infinity, clearAt: Infinity});
            });
            break;
          case 'animate': {
            const it = itemIdx(a.animate?.id);
            if (it >= 0) plan.items[it].tweens.push({t0, dur: Math.max(0.01, dur), to: a.animate.to || {}});
            break;
          }
        }
      });
    });
    plan.items.forEach(it => it.tweens.sort((x, y) => x.t0 - y.t0));
    // A try card with no answer stays until its scene ends.
    plan.tries.forEach(tr => { if (tr.t1 === Infinity) tr.t1 = plan.e + TRY_FADE; });
    return plan;
  });
}

// ---------------------------------------------------------------------------------------------------
// Render layer
// ---------------------------------------------------------------------------------------------------
/** Figure regions as % of the stage width (x, w) and height (y, h); the CSS uses the same numbers. */
export const FIG_BOX = {split: {w: 39, h: 74}, figure: {w: 90, h: 63}};
const SCROLL_LEAD = 0.25;   // the board starts scrolling this long before a new line appears
const SCROLL_DUR = 0.55;
const COLLAPSE_DELAY = 0.3; // a faded board line closes its gap after this long…
const COLLAPSE_DUR = 0.5;   // …over this long
const BOX_PAD = [0.95, 0.6]; // box mark padding around a line (cqw, x and y); matches .mqv-boxmark

function div(cls, html) {
  const e = document.createElement('div');
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function setClass(e, cls) { if (e._mqcls !== cls) { e._mqcls = cls; e.className = cls; } }
function setText(e, txt) { if (e._mqtxt !== txt) { e._mqtxt = txt; e.textContent = txt; } }
const vis = a => a <= 0.001 ? 'opacity:0;visibility:hidden;' : a >= 0.999 ? '' : `opacity:${r3(a)};`;

// A hand-drawn-looking rounded rectangle (units: W×H box), drawn clockwise with a small overshoot.
function boxPath(W, H) {
  const i = 3, x0 = i, y0 = i, x1 = W - i, y1 = H - i;
  const r = Math.min(13, (y1 - y0) * 0.38), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, f = v => r3(v);
  return `M${f(x0 + r + 3)} ${f(y0 + 1.2)}Q${f(mx)} ${f(y0 - 1.4)} ${f(x1 - r)} ${f(y0)}Q${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + r)}` +
    `Q${f(x1 + 1.3)} ${f(my)} ${f(x1 - 0.4)} ${f(y1 - r)}Q${f(x1)} ${f(y1)} ${f(x1 - r)} ${f(y1 + 0.4)}` +
    `Q${f(mx)} ${f(y1 + 1.6)} ${f(x0 + r)} ${f(y1)}Q${f(x0)} ${f(y1)} ${f(x0 - 0.3)} ${f(y1 - r)}` +
    `Q${f(x0 - 1.2)} ${f(my)} ${f(x0)} ${f(y0 + r)}Q${f(x0)} ${f(y0 - 0.6)} ${f(x0 + r + 1)} ${f(y0 - 0.8)}` +
    `L${f(Math.min(x1 - r, x0 + r + 0.12 * (x1 - x0)))} ${f(y0 - 1.6)}`;
}

/** Load the faces the stage uses so the first measurement sees final metrics. */
let fontsPromise = null;
export function preloadFonts() {
  if (typeof document === 'undefined' || !document.fonts || !document.fonts.load) return Promise.resolve();
  if (!fontsPromise) {
    const faces = ['400 1em Inter', '600 1em Inter', '650 1em Inter', '1em KaTeX_Main', 'italic 1em KaTeX_Main', 'bold 1em KaTeX_Main',
      'italic 1em KaTeX_Math', '1em KaTeX_Size1', '1em KaTeX_Size2', '1em KaTeX_AMS'];
    fontsPromise = Promise.all(faces.map(f => document.fonts.load(f).catch(() => []))).then(() => document.fonts.ready);
  }
  return fontsPromise;
}

/** One live scene: its DOM, measured layout and per-frame renderer. */
class SceneView {
  constructor(stage, plan) {
    this.stage = stage;
    this.plan = plan;
    this.reduce = stage.reduce;
    const root = this.root = div(`mqv-scene mqv-l-${plan.layout}`);
    // Heading: chapter kicker + title(s)
    this.head = div('mqv-head');
    this.kicker = div('mqv-kicker');
    this.kicker.textContent = plan.chapter || '';
    this.titleBox = div('mqv-titles');
    this.titles = plan.titles.map(ti => {
      const e = div('mqv-title', rich(ti.text));
      const u = div('mqv-uline');
      e.append(u);
      this.titleBox.append(e);
      return {...ti, e, u};
    });
    this.head.append(this.kicker, this.titleBox);
    root.append(this.head);
    // Board (or the text strip under a full figure)
    this.region = div(plan.layout === 'figure' ? 'mqv-region mqv-strip' : 'mqv-region mqv-board');
    this.pages = plan.pages.map(pg => {
      const el = div('mqv-page');
      this.region.append(el);
      return {...pg, el, kf: []};
    });
    this.lines = plan.lines.map((ln, i) => this.buildLine(ln, i));
    root.append(this.region);
    // Figure
    this.items = [];
    if (plan.figure && plan.layout !== 'board') {
      const box = FIG_BOX[plan.layout] || FIG_BOX.split;
      this.fig = new Figure(plan.figure, {W: box.w * 10, H: box.h * 5.625, items: plan.items.map(x => x.item)});
      const wrap = div('mqv-figure');
      wrap.append(this.fig.el);
      root.append(wrap);
      const glowing = new Set(plan.marks.filter(m => m.type === 'highlight' && m.target.item != null).map(m => m.target.item));
      this.items = plan.items.map((it, i) => ({...it, marks: plan.marks.filter(m => m.target.item === i), view: this.fig.add(it.item, {glow: glowing.has(i)})}));
    }
    // Elements: a picture the host page draws on a canvas (the lecture's own picture), where there is no figure
    this.pic = null;
    if (plan.picture && !this.fig && plan.layout !== 'board' && stage.picture) {
      const wrap = div('mqv-figure mqv-picture'), cv = document.createElement('canvas');
      wrap.append(cv);
      root.append(wrap);
      this.pic = {cv, last: -1};
    }
    // Try cards
    this.tries = plan.tries.map(tr => this.buildTry(tr));
    this.measured = false;
  }

  contentHtml(kind, src) {
    if (kind === 'math') return texHtml(src, true);
    if (kind === 'list') return `<ul class="mqv-list">${src.map(it => `<li><span class="mqv-bullet"></span><span class="mqv-li">${rich(it)}</span></li>`).join('')}</ul>`;
    if (kind === 'table') return `<table class="mqv-table"><tbody>${src.map(row => `<tr>${row.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return rich(src);
  }

  buildLine(ln, i) {
    const marks = this.plan.marks.filter(m => m.target.line === i);
    const baseCls = `mqv-line mqv-line--${ln.kind}${ln.tone ? ` mqv-tone-${ln.tone}` : ''}`;
    const el = div(baseCls);
    const inkbox = div('mqv-inkbox');
    const hl = marks.some(m => m.type === 'highlight') ? div('mqv-hl') : null;
    if (hl) inkbox.append(hl);
    const vers = ln.versions.map((v, j) => {
      const kind = j === 0 ? ln.kind : v.kind;
      const wrap = div('mqv-ver');
      const ink = div(`mqv-ink mqv-ink--${kind}`, this.contentHtml(kind, v.src));
      wrap.append(ink);
      inkbox.append(wrap);
      return {...v, kind, wrap, ink, wrapCss: '', inkCss: ''};
    });
    const parts = ln.kind === 'list' ? [...vers[0].ink.querySelectorAll('li')] : ln.kind === 'table' ? [...vers[0].ink.querySelectorAll('tr')] : [];
    let dot = null;
    if (ln.kind === 'math') { dot = div('mqv-chalk'); vers[0].wrap.append(dot); }
    let box = null, boxPathEl = null;
    if (marks.some(m => m.type === 'box')) {
      box = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      box.setAttribute('class', 'mqv-boxmark');
      box.setAttribute('aria-hidden', 'true');
      box.setAttribute('preserveAspectRatio', 'none');
      boxPathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      boxPathEl.setAttribute('pathLength', '1');
      box.append(boxPathEl);
      inkbox.append(box);
    }
    const strike = marks.some(m => m.type === 'strike') ? div('mqv-strike') : null;
    if (strike) inkbox.append(strike);
    el.append(inkbox);
    const note = ln.note ? div('mqv-note', rich(ln.note)) : null;
    if (note) el.append(note);
    this.pages[ln.page].el.append(el);
    return {...ln, i, el, baseCls, cls: baseCls, inkbox, hl, vers, parts, dot, box, boxPathEl, strike, note, marks, top: 0, h: 0};
  }

  buildTry(tr) {
    const el = div('mqv-try');
    const head = div('mqv-try-head');
    const kick = div('mqv-try-kicker', 'Your turn');
    const ring = div('mqv-ring');
    const ringFill = div('mqv-ring-fill');
    const num = div('mqv-ring-num');
    const check = div('mqv-ring-check', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>');
    ring.append(ringFill, num, check);
    head.append(kick, ring);
    const q = div('mqv-try-q', rich(tr.q));
    el.append(head, q);
    let ans = null, ansInner = null;
    if (tr.answer != null) {
      ans = div('mqv-try-ans');
      ansInner = div('mqv-try-ans-in', `<span class="mqv-try-anslabel">Answer</span> ${rich(tr.answer)}`);
      ans.append(ansInner);
      el.append(ans);
    }
    this.root.append(el);
    return {...tr, el, ringFill, ring, num, check, ans, ansInner, ansH: 0, top: 0};
  }

  /** Measure layout once fonts are ready (and on resize): scale wide maths, place notes, plan scrolling. */
  measure() {
    const stageW = this.stage.el.getBoundingClientRect().width;
    if (!stageW) return false;
    const cq = px => r3(px / stageW * 100);
    const pageCs = getComputedStyle(this.pages[0].el);
    const padTop = cq(parseFloat(pageCs.paddingTop) || 0);
    const innerW = this.region.clientWidth - (parseFloat(pageCs.paddingLeft) || 0) - (parseFloat(pageCs.paddingRight) || 0);
    const regionH = cq(this.region.clientHeight);
    const availW = Math.max(10, innerW - stageW * 0.008);
    const availH = Math.max(10, (regionH - padTop - 0.3) * stageW / 100);
    const noteGap = stageW * 0.018;
    this.gap = cq(parseFloat(pageCs.rowGap) || 0);
    // 1. reset static layout and read natural sizes
    for (const ln of this.lines) {
      setClass(ln.el, ln.baseCls);
      setCss(ln.el, '');
      for (const v of ln.vers) { setCss(v.wrap, ''); setCss(v.ink, ''); }
    }
    for (const tr of this.tries) if (tr.ans) setCss(tr.ans, '');
    for (const ln of this.lines) {
      for (const v of ln.vers) { v.w = v.ink.offsetWidth; v.h = v.ink.offsetHeight; }
      ln.noteW = ln.note ? ln.note.offsetWidth : 0;
    }
    // 2. shrink maths/tables that would overflow the region; notes go beside the line or underneath
    for (const ln of this.lines) {
      let boxW = 0, boxH = 0;
      for (const v of ln.vers) {
        const scalable = v.kind === 'math' || v.kind === 'table';
        v.k = scalable ? Math.min(1, availW / (v.w || 1), availH / (v.h || 1)) : 1;
        v.wrapCss = scalable ? `width:${cq(v.w * v.k)}cqw;height:${cq(v.h * v.k)}cqw;` : '';
        v.inkCss = v.k < 1 ? `transform:scale(${r3(v.k)});` : '';
        boxW = Math.max(boxW, scalable ? v.w * v.k : Math.min(v.w, innerW));
        boxH = Math.max(boxH, v.h * v.k);
        setCss(v.wrap, v.wrapCss);
        setCss(v.ink, v.inkCss);
      }
      ln.cls = ln.baseCls + (ln.note && boxW + noteGap + ln.noteW > innerW ? ' mqv-note-below' : '');
      setClass(ln.el, ln.cls);
      if (ln.box) {
        const W = (cq(boxW) + 2 * BOX_PAD[0]) * 10, H = (cq(boxH) + 2 * BOX_PAD[1]) * 10;
        setAttr(ln.box, 'viewBox', `0 0 ${r3(W)} ${r3(H)}`);
        setAttr(ln.boxPathEl, 'd', boxPath(W, H));
      }
    }
    // 3. read line positions (cqw) and try-card geometry
    for (const ln of this.lines) { ln.top = cq(ln.el.offsetTop); ln.h = cq(ln.el.offsetHeight); }
    const regionTop = cq(this.region.offsetTop);
    for (const tr of this.tries) {
      tr.ansH = tr.ansInner ? cq(tr.ansInner.offsetHeight) : 0;
      tr.top = cq(tr.el.offsetTop) - regionTop;
    }
    // 4. scroll keyframes per page: keep the newest line fully visible (aligned to whole lines), make
    //    room for a try card sitting over the board, and close the gaps left by faded lines.
    const cardOverBoard = this.plan.layout !== 'figure';
    const roomAt = time => {
      let h = regionH;
      if (cardOverBoard) for (const tr of this.tries) if (tr.t0 <= time && time < tr.t1 - TRY_FADE) h = Math.min(h, Math.max(regionH * 0.35, tr.top - 1.2));
      return h;
    };
    const gap = this.gap;
    const layoutAt = (lines, time) => {
      let shift = 0;
      const out = [];
      for (const l of lines) {
        if (isNum(l.fadeAt) && l.fadeAt + COLLAPSE_DELAY <= time) { shift += l.h + gap; continue; }
        out.push({top: l.top - shift, h: l.h, t0: l.t0});
      }
      return out;
    };
    this.pages.forEach((pg, pi) => {
      const lines = this.lines.filter(l => l.page === pi);
      const events = new Set(lines.map(l => Math.max(pg.t0, l.t0 - SCROLL_LEAD)));
      for (const l of lines) if (isNum(l.fadeAt)) events.add(l.fadeAt + COLLAPSE_DELAY);
      if (cardOverBoard) for (const tr of this.tries) { events.add(tr.t0); events.add(tr.t1 - TRY_FADE); }
      const kf = [];
      for (const ev of [...events].filter(isNum).sort((a, b) => a - b)) {
        const now = ev + 1e-6;
        const shown = layoutAt(lines, now).filter(l => l.t0 - SCROLL_LEAD <= now);
        const target = fitScroll(shown, roomAt(now), padTop);
        const last = kf.length ? kf[kf.length - 1].to : 0;
        if (Math.abs(target - last) > 1e-3) kf.push({t: ev, from: scrollAt(kf, ev, this.reduce), to: target});
      }
      pg.kf = kf;
    });
    this.measured = true;
    return true;
  }

  /** Render the scene at absolute time t. */
  render(t) {
    const R = this.reduce, plan = this.plan;
    if (this.pic) {
      const lt = R ? 99 : Math.max(0, t - plan.s);
      if (Math.abs(lt - this.pic.last) > 1e-3) { this.pic.last = lt; try { this.stage.picture(this.pic.cv, plan.picture, lt); } catch (e) { /* a picture that fails stays blank */ } }
    }
    const prog = (x, d) => R ? (x >= 0 ? 1 : 0) : clamp01(x / d);
    setCss(this.kicker, vis(easeOut(prog(t - plan.s, 0.5))));
    this.titles.forEach((ti, i) => {
      const next = this.titles[i + 1];
      const pin = easeOut(prog(t - ti.t0, 0.45));
      const a = pin * (next ? 1 - easeOut(prog(t - next.t0, 0.3)) : 1);
      setCss(ti.e, `${vis(a)}transform:translateY(${r3((1 - pin) * 0.8)}cqw)`);
      setCss(ti.u, `transform:scaleX(${r3(easeInOut(prog(t - ti.t0 - 0.25, 0.55)))})`);
    });
    for (const pg of this.pages) {
      const out = isNum(pg.t1) ? 1 - easeOut(prog(t - pg.t1, 0.3)) : 1;
      const live = t >= pg.t0 - SCROLL_LEAD - 0.01 ? out : 0;
      setCss(pg.el, `${vis(live)}transform:translateY(${r3(-scrollAt(pg.kf, t, R))}cqw)`);
    }
    for (const ln of this.lines) this.renderLine(ln, t, prog);
    for (const it of this.items) {
      const motion = tweenState(it.item, it.tweens, t, R);
      let alpha = 1;
      if (isNum(it.fadeAt)) alpha *= 1 - easeOut(prog(t - it.fadeAt, 0.4));
      if (isNum(it.clearAt)) alpha *= 1 - easeOut(prog(t - it.clearAt, 0.3));
      const glow = it.marks.reduce((m, mk) => Math.max(m, highlightAt(mk, t, R)), 0);
      it.view.update(motion.state, t - it.t0, alpha, glow, R, motion);
    }
    for (const tr of this.tries) this.renderTry(tr, t, prog);
  }

  renderLine(ln, t, prog) {
    const R = this.reduce;
    const fade = isNum(ln.fadeAt) ? 1 - easeOut(prog(t - ln.fadeAt, 0.4)) : 1;
    let strikeP = 0, boxP = 0, glow = 0;
    for (const m of ln.marks) {
      if (m.type === 'strike') strikeP = Math.max(strikeP, prog(t - m.t0, 0.45));
      else if (m.type === 'box') boxP = Math.max(boxP, prog(t - m.t0, 0.6));
      else glow = Math.max(glow, highlightAt(m, t, R));
    }
    const e = t - ln.t0;
    const collapse = isNum(ln.fadeAt) ? easeInOut(prog(t - ln.fadeAt - COLLAPSE_DELAY, COLLAPSE_DUR)) : 0;
    setCss(ln.el, `${vis(e >= 0 ? fade : 0)}${collapse > 0 ? `margin-bottom:${r3(-(ln.h + this.gap) * collapse)}cqw` : ''}`);
    const dim = 1 - 0.45 * easeOut(strikeP);
    ln.vers.forEach((v, j) => {
      const next = ln.vers[j + 1];
      let op = (j === 0 ? 1 : easeOut(prog(t - v.t0, 0.5))) * (next ? 1 - easeOut(prog(t - next.t0, 0.5)) : 1);
      let rise = 0, clip = '';
      if (j === 0) {
        if (ln.kind === 'math') {
          const w = R ? (e >= 0 ? 1 : 0) : clamp01(e / ln.dur);
          const ww = easeInOut(w) * 0.94 + w * 0.06;
          op *= e >= 0 ? 1 : 0;
          if (w < 1) clip = `clip-path:inset(-30% ${r3((1 - ww) * 100)}% -30% -4%);`;
          const dotOp = w > 0 && w < 1 ? Math.min(1, w * 10, (1 - w) * 10) : 0;
          setCss(ln.dot, `${vis(dotOp)}left:${r3(ww * 100)}%;top:${r3(50 + 16 * Math.sin(t * 17))}%`);
        } else if (ln.kind === 'text') {
          const a = easeOut(prog(e, 0.4));
          op *= a;
          rise = (1 - a) * 0.7;
        } else op *= e >= 0 ? 1 : 0;
      }
      setCss(v.wrap, `${v.wrapCss}${vis(op)}${rise ? `transform:translateY(${r3(rise)}cqw)` : ''}`);
      setCss(v.ink, `${v.inkCss}${clip}${dim < 1 ? `opacity:${r3(dim)};` : ''}`);
    });
    ln.parts.forEach((part, j) => {
      const a = easeOut(prog(e - (ln.kind === 'list' ? 0.6 * j + 0.05 : 0.35 * j), ln.kind === 'list' ? 0.45 : 0.35));
      setCss(part, `${vis(a)}${a < 1 ? `transform:translateY(${r3((1 - a) * 0.6)}cqw)` : ''}`);
    });
    if (ln.note) {
      const a = easeOut(prog(e - ln.dur, 0.4));
      setCss(ln.note, `${vis(a)}${a < 1 ? `transform:translateX(${r3((a - 1) * 0.8)}cqw)` : ''}`);
    }
    if (ln.hl) setCss(ln.hl, vis(glow));
    if (ln.box) {
      setCss(ln.box, vis(boxP > 0 ? 1 : 0));
      setAttr(ln.boxPathEl, 'stroke-dashoffset', r3(1 - easeInOut(boxP)));
    }
    if (ln.strike) setCss(ln.strike, `${vis(strikeP > 0 ? 1 : 0)}transform:rotate(-2.5deg) scaleX(${r3(easeInOut(strikeP))})`);
  }

  renderTry(tr, t, prog) {
    const R = this.reduce;
    const pin = easeOut(prog(t - tr.t0, 0.6));
    const pout = easeOut(prog(t - (tr.t1 - TRY_FADE), TRY_FADE));
    setCss(tr.el, `${vis(t >= tr.t0 ? pin * (1 - pout) : 0)}transform:translateY(${r3((1 - pin) * 3)}cqw)`);
    let cd = clamp01((t - tr.tryAt) / tr.seconds);
    if (R) cd = Math.floor(cd * tr.seconds + 1e-9) / tr.seconds;
    const left = t < tr.tryAt ? tr.seconds : Math.max(0, Math.ceil(tr.seconds - (t - tr.tryAt) - 1e-9));
    setText(tr.num, String(left));
    const ansP = tr.answerT0 != null ? easeOut(prog(t - tr.answerT0, 0.5)) : 0;
    setCss(tr.ringFill, `--p:${r3(cd)}`);
    setCss(tr.num, vis(1 - ansP));
    setCss(tr.check, vis(ansP));
    setCss(tr.ring, ansP > 0 ? `--done:${r3(ansP)}` : '');
    if (tr.ans) setCss(tr.ans, `height:${r3(tr.ansH * ansP)}cqw;${vis(ansP)}`);
  }

  destroy() { this.root.remove(); }
  /** a resize: the picture is drawn again at its new size */
  repaint() { if (this.pic) this.pic.last = -1; }
}

// Highlight intensity (0..1) of a mark at time t: fades in, pulses softly, fades out at the beat end.
function highlightAt(m, t, R) {
  if (m.type !== 'highlight' || t < m.t0 || t >= m.t1) return 0;
  if (R) return 1;
  const a = easeOut((t - m.t0) / 0.3) * (1 - easeOut((t - (m.t1 - 0.35)) / 0.35));
  return a * (0.78 + 0.22 * Math.cos(2 * Math.PI * (t - m.t0) / 1.2));
}

// Smallest whole-line scroll that keeps the last shown line fully inside a region of height H.
function fitScroll(lines, H, padTop) {
  if (!lines.length) return 0;
  const bottom = Math.max(...lines.map(l => l.top + l.h));
  if (bottom <= H) return 0;
  for (const l of lines) if (bottom - (l.top - padTop) <= H) return Math.max(0, r3(l.top - padTop));
  return Math.max(0, r3(lines[lines.length - 1].top - padTop));
}
// Scroll offset at time t from keyframes [{t, from, to}], eased over SCROLL_DUR.
function scrollAt(kf, t, R) {
  let v = 0;
  for (const k of kf) {
    if (t < k.t) break;
    v = k.from + (k.to - k.from) * (R ? 1 : easeInOut((t - k.t) / SCROLL_DUR));
  }
  return v;
}

const raf = () => new Promise(r => requestAnimationFrame(() => r()));

/**
 * Mount a stage for a compiled timeline into `container`. Returns
 * {el, render(t), sceneAt(t), destroy(), settled() → Promise (fonts loaded, layout measured), timeline}.
 */
export function createStage(container, spec, timeline, {reduceMotion = false, picture = null} = {}) {
  const plans = planVideo(spec, timeline);
  const el = div('mqv-stage');
  el.setAttribute('aria-hidden', 'true');
  const canvas = div('mqv-canvas');
  const scenesEl = div('mqv-scenes');
  const mark = div('mqv-wordmark');
  mark.textContent = 'Elements';
  canvas.append(scenesEl, mark);
  el.append(canvas);
  container.append(el);

  const stage = {el, reduce: !!reduceMotion, picture};
  const live = new Map();
  const scenes = timeline.scenes;
  let lastT = 0, measuredW = 0, destroyed = false, pending = 0;

  function sceneAt(t) {
    let k = 0;
    for (let i = 0; i < scenes.length; i++) if (scenes[i].s <= t && (scenes[i].e > scenes[i].s || i === scenes.length - 1)) k = i;
    return k;
  }

  // After building or re-measuring, a late font load (e.g. a KaTeX size font) triggers one more pass.
  function watchFonts() {
    if (typeof document === 'undefined' || !document.fonts || document.fonts.status !== 'loading') return;
    pending++;
    document.fonts.ready.then(() => { pending--; if (!destroyed) remeasure(); });
  }
  function remeasure() {
    measuredW = el.getBoundingClientRect().width;
    for (const v of live.values()) { v.measure(); v.repaint(); }
    render(lastT);
    watchFonts();
  }

  function render(t) {
    if (destroyed) return;
    t = Math.min(timeline.total, Math.max(0, Number(t) || 0));
    lastT = t;
    const k = sceneAt(t);
    const need = [k];
    let xf = 1, prev = -1;
    if (!stage.reduce && k > 0 && t < scenes[k].s + XFADE) {
      for (let i = k - 1; i >= 0; i--) if (scenes[i].e > scenes[i].s) { prev = i; break; }
      if (prev >= 0) { need.unshift(prev); xf = easeOut((t - scenes[k].s) / XFADE); }
    }
    for (const [i, v] of live) if (!need.includes(i)) { v.destroy(); live.delete(i); }
    let built = false;
    need.forEach((i, n) => {
      if (live.has(i)) return;
      const v = new SceneView(stage, plans[i]);
      const after = n === 0 && need.length > 1 ? live.get(need[1]) : null;
      if (after) scenesEl.insertBefore(v.root, after.root); else scenesEl.append(v.root);
      live.set(i, v);
      if (v.measure()) built = true;
    });
    if (built && !measuredW) measuredW = el.getBoundingClientRect().width;
    for (const i of need) {
      const v = live.get(i);
      if (i === prev) { setCss(v.root, vis(1 - xf)); v.render(scenes[i].e - 1e-3); }
      else { setCss(v.root, prev >= 0 ? vis(xf) : ''); v.render(t); }
    }
    if (built) watchFonts();
  }

  const fontsDone = preloadFonts().then(() => { if (!destroyed && live.size) remeasure(); });
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
    const w = el.getBoundingClientRect().width;
    if (w && Math.abs(w - measuredW) > 0.5) remeasure();
  }) : null;
  if (ro) ro.observe(el);

  return {
    el, timeline, sceneAt, render,
    /** Resolves once fonts have loaded and every live scene has been measured and re-rendered. */
    async settled() {
      await fontsDone;
      for (let i = 0; i < 10; i++) {
        if (document.fonts && document.fonts.status === 'loading') await document.fonts.ready;
        await raf(); await raf();
        if ((!document.fonts || document.fonts.status !== 'loading') && !pending) break;
      }
    },
    destroy() {
      destroyed = true;
      if (ro) ro.disconnect();
      for (const v of live.values()) v.destroy();
      live.clear();
      el.remove();
    }
  };
}
