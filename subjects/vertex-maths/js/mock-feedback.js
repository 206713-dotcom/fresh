// Written feedback on mock papers, from the stored attempts (js/mock.js). Pure: no DOM.
//   attemptFeedback(a, past)  → notes on one attempt (past: every attempt, newest first, `a` among them)
//   overallFeedback(list)     → notes on a run of attempts (newest first)
// A note is {tone: 'good' | 'work' | 'tip', text, links?: [{label, href}]}.
import {UNITS, topicMeta} from './catalog.js';
import {href} from './router.js';
import {paperById, attemptStats, penalises} from './mock.js';

/** The paper to try after doing well on one. */
const NEXT = {amc8: 'amc10', amc10: 'amc12', amc12: 'aime', aime: 'usamo', 'ukmt-jmc': 'ukmt-imc', 'ukmt-imc': 'ukmt-smc', 'ukmt-smc': 'bmo1', bmo1: 'bmo2', bmo2: 'imo',
  usajmo: 'usamo', usamo: 'imo', 'kangaroo-56': 'kangaroo-78', 'kangaroo-78': 'kangaroo-910', 'kangaroo-910': 'kangaroo-1112',
  'aus-junior': 'aus-intermediate', 'aus-intermediate': 'aus-senior', 'aus-senior': 'euclid', euclid: 'bmo1'};

const pct = (c, n) => Math.round(100 * c / Math.max(1, n));
const statsOf = a => a.stats ?? (a.items ? attemptStats(a.items) : null);
const topicLinks = ids => ids.map(id => topicMeta(id)).filter(Boolean).map(t => ({label: t.title, href: href('topic', {id: t.id, tab: 'practise'})}));
const unitName = u => UNITS[u]?.name ?? u;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/** Strongest and weakest units over some byUnit tallies (units with at least `min` questions). */
function unitsRanked(byUnit, min = 2) {
  return Object.entries(byUnit).filter(([, u]) => u.n >= min).map(([k, u]) => ({k, c: u.correct, n: u.n, r: u.correct / u.n})).sort((x, y) => x.r - y.r);
}

export function attemptFeedback(a, past = []) {
  const paper = paperById(a.paperId);
  if (!paper) return [];
  const out = [];
  const proof = paper.style === 'proof';
  const name = paper.name;

  if (proof) {
    const items = a.items ?? [];
    const unmarked = items.filter(it => it.self == null).length;
    if (unmarked) {
      out.push({tone: 'tip', text: `Mark your ${plural(unmarked, 'solution')} against the full solutions below. Be strict: a proof with a gap is not complete. Your feedback appears once every problem is marked.`});
      return out;
    }
    items.forEach((it, i) => {
      if (it.self === it.marks) out.push({tone: 'good', text: `Problem ${i + 1}: full marks.`});
      else if (it.self < it.marks * 0.3) out.push({tone: 'work', text: `Problem ${i + 1}: ${it.self} / ${it.marks}. ${it.hints?.[0] ? `The way in: ${it.hints[0]}` : 'Read the first step of the solution, then try it again tomorrow without looking.'}`});
    });
  }

  // against last time on the same paper
  const same = past.filter(x => x.paperId === a.paperId && !!x.short === !!a.short);
  const prev = same[same.indexOf(a) + 1];
  if (prev) {
    const d = Math.round((a.score - prev.score) * 10) / 10;
    out.push(d > 0 ? {tone: 'good', text: `Up ${d} on your last ${name} (${prev.score} → ${a.score}).`}
      : d < 0 ? {tone: 'work', text: `Down ${-d} on your last ${name} (${prev.score} → ${a.score}). One paper is noisy: look at which questions slipped, not just the total.`}
      : {tone: 'tip', text: `The same score as your last ${name}.`});
  } else if (same.indexOf(a) === same.length - 1) {
    out.push({tone: 'tip', text: `Your first ${a.short ? 'short ' : ''}${name} paper: this is your starting point. Sit another in a week or two to see the change.`});
  }

  const st = statsOf(a);
  const n = (a.correct ?? 0) + (a.wrong ?? 0) + (a.blank ?? 0);
  if (!proof && st && n >= 6) {
    const [first, , last] = st.thirds;
    if (first[1] >= 2 && first[0] / first[1] < 0.75) {
      out.push({tone: 'work', text: `You lost ${first[1] - first[0]} of the first ${first[1]} answered questions, the easiest part of the paper. Those are the cheapest marks: read each one twice before you answer.`});
    } else if (first[1] >= 2 && first[0] === first[1] && last[1] >= 2 && last[0] / last[1] < 0.5) {
      out.push({tone: 'good', text: 'Every early question right. The marks you are missing are in the last third: that is where practice on harder problems pays.'});
    }
  }

  // time
  const total = (a.minutes || 0) * 60000;
  if (!proof && a.timeUp && a.blank > 0) {
    const per = Math.max(1, Math.round((a.minutes / Math.max(1, n)) * 1.5));
    out.push({tone: 'work', text: `Time ran out with ${plural(a.blank, 'question')} blank. If a question has taken more than about ${per} minutes, move on and come back to it.`});
  } else if (!proof && total && a.used < total * 0.6 && a.wrong >= 3) {
    out.push({tone: 'tip', text: `You finished with ${Math.round((total - a.used) / 60000)} minutes to spare and ${a.wrong} wrong. Spend spare time rechecking answers, starting with any you flagged.`});
  }

  // guessing
  if (paper.scoring?.blank && a.wrong > 0) {
    const lost = Math.round(a.wrong * paper.scoring.blank * 10) / 10;
    out.push({tone: 'tip', text: `Each blank here scores ${paper.scoring.blank}, a wrong answer 0: leaving your ${plural(a.wrong, 'wrong answer')} blank would have added ${lost}. A blind guess is worth less than a blank; guess only when you can rule out two or more choices.`});
  } else if (!proof && penalises(paper)) {
    if (a.wrong > 0) out.push({tone: 'tip', text: `Wrong answers lose marks on this paper. Answer when you can rule out at least two choices; otherwise a blank is safer.`});
  } else if (!proof && !paper.scoring?.blank && a.blank > 0) {
    out.push({tone: 'work', text: `${plural(a.blank, 'question')} left blank. A wrong answer costs nothing on this paper, so always put an answer, even a guess.`});
  }

  // units and topics
  const ranked = unitsRanked(a.byUnit || {});
  const worst = ranked[0], best = ranked[ranked.length - 1];
  if (best && best !== worst && best.r >= 0.8) out.push({tone: 'good', text: `Strongest area: ${unitName(best.k)} (${best.c} / ${best.n}).`});
  if (worst && worst.r < 0.6) out.push({tone: 'work', text: `Weakest area: ${unitName(worst.k)} (${worst.c} / ${worst.n}).`});
  const missed = st ? Object.entries(st.miss).sort((x, y) => y[1] - x[1]).map(([k]) => k).slice(0, 3) : [];
  const links = topicLinks(missed);
  if (links.length) out.push({tone: 'work', text: 'Revise the topics you missed:', links});

  // what next
  const p = a.max ? a.score / a.max : 0;
  const next = paperById(NEXT[a.paperId]);
  if (!proof && p >= 0.8) out.push({tone: 'good', text: `${pct(a.score, a.max)}% is a strong paper.${a.short ? ' Try the full paper next.' : next ? ` Ready for a step up: try ${next.name}.` : ''}`});
  else if (!proof && p < 0.35) out.push({tone: 'tip', text: 'This paper is a big stretch for now. A short paper, or one level down, builds speed and accuracy first; then come back to it.'});
  return out;
}

/** Feedback on a run of attempts (newest first), for the My mock tests page. */
export function overallFeedback(list) {
  const out = [];
  const marked = list.filter(a => a.max && !(a.items ?? []).some(it => it.style === 'proof' && it.self == null));
  if (!marked.length) return out;
  const ps = marked.map(a => a.score / a.max);
  const avg = xs => xs.reduce((s, x) => s + x, 0) / xs.length;
  if (ps.length >= 4) {
    const k = Math.min(5, Math.floor(ps.length / 2)), now = avg(ps.slice(0, k)), before = avg(ps.slice(k, 2 * k));
    const d = Math.round(100 * (now - before));
    out.push(d >= 3 ? {tone: 'good', text: `Your last ${k} papers average ${Math.round(100 * now)}%, up from ${Math.round(100 * before)}% before them.`}
      : d <= -3 ? {tone: 'work', text: `Your last ${k} papers average ${Math.round(100 * now)}%, down from ${Math.round(100 * before)}%. Harder papers lower the average too: compare the same paper over time.`}
      : {tone: 'tip', text: `Your last ${k} papers average ${Math.round(100 * now)}%, about the same as before them. A plateau usually breaks with focused topic practice, not more full papers.`});
  } else {
    out.push({tone: 'tip', text: `${plural(marked.length, 'paper')} so far, averaging ${Math.round(100 * avg(ps))}%. After four papers you will see a trend here.`});
  }

  const byUnit = {};
  for (const a of marked) for (const [k, u] of Object.entries(a.byUnit || {})) { const t = (byUnit[k] ??= {n: 0, correct: 0}); t.n += u.n; t.correct += u.correct; }
  const ranked = unitsRanked(byUnit, 4);
  if (ranked.length >= 2) {
    const best = ranked[ranked.length - 1], worst = ranked[0];
    if (best.r >= 0.6) out.push({tone: 'good', text: `Strongest area overall: ${unitName(best.k)} (${pct(best.c, best.n)}% of ${best.n} questions).`});
    if (worst.r < 0.7) out.push({tone: 'work', text: `Weakest area overall: ${unitName(worst.k)} (${pct(worst.c, worst.n)}% of ${worst.n} questions).`});
  }

  const miss = {};
  for (const a of marked) { const st = statsOf(a); if (st) for (const [k, c] of Object.entries(st.miss)) miss[k] = (miss[k] || 0) + c; }
  const links = topicLinks(Object.entries(miss).filter(([, c]) => c >= 2).sort((x, y) => y[1] - x[1]).map(([k]) => k).slice(0, 5));
  if (links.length) out.push({tone: 'work', text: 'Topics you miss again and again:', links});

  const firsts = marked.map(statsOf).filter(Boolean).map(s => s.thirds[0]).reduce((t, [c, n]) => [t[0] + c, t[1] + n], [0, 0]);
  if (firsts[1] >= 10 && firsts[0] / firsts[1] < 0.8) out.push({tone: 'work', text: `You get ${pct(firsts[0], firsts[1])}% of the first, easiest third of your papers. Careless slips there cost the most: slow down at the start.`});

  const timed = marked.filter(a => a.minutes && !paperById(a.paperId)?.style === 'proof');
  const ran = timed.filter(a => a.timeUp && a.blank > 0).length;
  if (timed.length >= 3 && ran / timed.length >= 0.4) out.push({tone: 'work', text: `Time ran out with questions blank on ${ran} of ${timed.length} papers. Practise moving on: the speed drill helps.`, links: [{label: 'Speed drill', href: '#/drill'}]});
  const blanks = timed.filter(a => !paperById(a.paperId)?.scoring?.blank).reduce((s, a) => s + (a.blank || 0), 0);
  if (blanks >= 5) out.push({tone: 'tip', text: `${blanks} blanks on papers where a wrong answer costs nothing. Always put an answer there.`});
  return out;
}
