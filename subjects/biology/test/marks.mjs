// node subjects/biology/test/marks.mjs [-v] — checks the written-answer marker (site/bmark.js) on every written question,
// short (up to 3 marks) and long (4 and more): an answer made of the mark-scheme points scores full marks (or the cap),
// a copy of the question scores 0, and a point said only after "not" does not count. For long answers also: half the
// points earn no more than half (a point is not earned by its neighbour's sentence), a level is suggested for a question
// marked by levels, and answers a student might write get the marks they should. Prints a summary; exit 1 if a check
// falls below its line.
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url)), bio = join(here, '..'), site = join(bio, 'site');
globalThis.LocalMarker = createRequire(import.meta.url)(join(bio, '..', 'local-marker.js'));
const { keyMark, canCheck, isNote, altsOf, isLong } = await import(pathToFileURL(join(site, 'bmark.js')).href);
const C = await import(pathToFileURL(join(bio, 'src', 'content.js')).href);
const verbose = process.argv.includes('-v');

const all = C.questions.filter(q => q.type === 'written');
for (const d of ['extra']) for (const f of readdirSync(join(site, d)).filter(f => /^t\d\d\.json$/.test(f)))
  for (const q of JSON.parse(readFileSync(join(site, d, f), 'utf8')).questions || []) if (q.type === 'written' && Array.isArray(q.rubric)) all.push({ ...q, max: q.max || q.rubric.length });
for (const f of readdirSync(join(site, 'sub')).filter(f => /^t\d\d\.json$/.test(f)))
  for (const q of JSON.parse(readFileSync(join(site, 'sub', f), 'utf8')).questions || []) for (const p of q.parts || [])
    if (p.type !== 'mcq' && Array.isArray(p.rubric)) all.push({ id: q.id + ' ' + p.label, type: 'written', stem: p.stem, max: p.max, rubric: p.rubric, explanation: p.explanation || '', ...(p.levels ? { levels: p.levels } : {}) });
const qs = all.filter(canCheck);

// a student's version of a point: its first way of earning it (site/bmark.js reads the mark scheme), without brackets
const say = p => (altsOf(p)[0] || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
const T = { short: { n: 0, full: 0, copy0: 0, negN: 0, neg0: 0 }, long: { n: 0, full: 0, copy0: 0, negN: 0, neg0: 0 } }; const fails = [];
let halfN = 0, halfOk = 0;
for (const q of qs) {
  const t = T[isLong(q) ? 'long' : 'short']; t.n++;
  const pts = q.rubric.filter(p => !isNote(p)), need = Math.min(q.max, pts.length);
  const r = keyMark(q, pts.map(say).join('. ') + '.');
  if (r.score >= need) t.full++; else fails.push(`model ${r.score}/${need}${r.flag ? " [" + r.flag + "]" : ""}  ${q.id}: ${pts.map(say).join(" | ")}`);
  if (keyMark(q, q.stem.replace(/\s*\[\d+\]\s*$/, '')).score === 0) t.copy0++; else fails.push(`copy scored  ${q.id}: ${q.stem}`);
  for (const p of pts) {
    if (/\b(?:not|no|never|cannot|nor|none)\b|n't/i.test(p) || /\d/.test(p) || /^\s*\(?[A-H]\)?\s/.test(p)) continue;
    t.negN++; const n = keyMark({ ...q, rubric: [p], max: 1 }, 'It is not true that ' + say(p).toLowerCase().replace(/[,:;]/g, ' ').replace(/\b(?:but|whereas|however|although|though|instead|while|which)\b/g, ' ') + '.');
    if (n.score === 0) t.neg0++; else fails.push(`negated scored  ${q.id}: ${say(p)}`);
  }
  // a long answer with the first half of the points: no more marks than those points
  if (isLong(q) && pts.length >= 4) {
    const h = pts.slice(0, Math.ceil(pts.length / 2)), got = keyMark(q, h.map(say).join('. ') + '.').score; halfN++;
    if (got <= Math.min(q.max, h.length)) halfOk++; else fails.push(`half scored ${got}/${h.length}  ${q.id}: ${h.map(say).join(' | ')}`);
  }
}
// answers a student might write, with the mark each should get
const E = (stem, max, rubric, x) => ({ id: stem.slice(0, 30), type: 'written', stem, max, rubric, ...x });
const enz = E('Explain why enzyme activity falls above the optimum temperature.', 2, ['enzyme is denatured ;', 'active site changes shape ;']);
const lab = E('Identify the parts labelled A, B and C on Fig. 1.1.', 3, ['A substrate ;', 'B active site ;', 'C product(s) ;']);
const tubes = E('Which tubes contained starch?', 1, ['W and Y ;']);
const pct = E('Calculate the percentage increase in the heart rate.', 2, ['(134 − 64) ÷ 64 × 100 ;', '109 (%) ; A 109.4']);
const mol = E('State the type of molecule that all enzymes are made of.', 1, ['protein ;']);
const fit = E('Suggest which student is fitter. Give two reasons from Fig. 2.1.', 3, ['student R ;', 'lower resting heart rate ;', 'returns to resting rate faster ;', 'max 3']);
const heart = E('Describe coronary heart disease.', 3, ['blockage / narrowing of coronary arteries ;', 'by fatty deposits / blood clot ;', 'less blood / oxygen / glucose reaches heart muscle ;', 'max 3']);
const CASES = [
  [enz, 'The enzyme is denatured so the active site changes shape.', 2], [enz, 'The enzyme is not denatured, but the active site changes shape.', 1],
  [enz, 'The enzymes get denaturation and the shape of the active site is changed.', 2], [enz, 'Explain why enzyme activity falls above the optimum temperature', 0],
  [lab, 'A is the substrate, B is the active site and C is the products', 3], [lab, 'A active site, B substrate, C products', 1], [lab, 'substrate, active site, products', 3],
  [tubes, 'W and Y', 1], [tubes, 'W, X and Y', 0], [pct, '109%', 2], [pct, '(134 - 64) / 64 x 100 = 109.4 %', 2], [pct, '70', 0],
  [mol, 'protein', 1], [mol, 'carbohydrate', 0], [fit, 'Student R, because R has a lower resting heart rate and returns to resting rate faster.', 3],
  [fit, 'Student S has a lower resting heart rate.', 1], [heart, 'Fatty deposits narrow the coronary arteries so less oxygen reaches the heart muscle.', 3],
  [heart, 'The heart muscle gets oxygen.', 0]
];
// long answers (4 marks and more)
const temp = E('Explain both sides of an enzyme activity–temperature graph.', 5, ['Below optimum molecules gain kinetic energy', 'More frequent effective collisions', 'More enzyme–substrate complexes form per unit time', 'Above optimum enzyme denatures and active site changes shape', 'Substrate fits less well so rate decreases']);
const blood = E('Trace blood from vena cava to aorta.', 5, ['Right atrium then right ventricle', 'Pulmonary artery to lungs', 'Pulmonary veins', 'Left atrium then left ventricle', 'Aorta']);
const reflex = E('Describe the sequence in a withdrawal reflex.', 5, ['Receptor detects stimulus', 'Sensory neurone carries impulse to CNS', 'Relay neurone passes impulse', 'Motor neurone carries impulse', 'Effector muscle contracts']);
const gas = E('Explain why expired air contains less oxygen and more carbon dioxide than inspired air.', 4, ['oxygen diffuses from the alveoli into the blood', 'oxygen is used in (aerobic) respiration in cells / tissues', 'carbon dioxide is produced by respiration in cells / tissues', 'carbon dioxide diffuses from the blood into the alveoli (and is breathed out)']);
const snail = E('A species of snail has either yellow or brown shells. Birds eat the snails. In a wood with dark leaf litter, brown-shelled snails became more common over many years. Explain why.', 4, ['Variation in shell colour within the population', 'Brown snails are camouflaged / less likely to be seen and eaten by birds', 'Brown snails more likely to survive and reproduce', 'Pass on (the) allele(s) for brown shell to offspring', 'Over many generations the proportion of brown snails increases', 'max 4']);
const plan = E('Plan an investigation into the effect of pH on amylase activity.', 6, ['Use several pH buffers', 'Keep temperature constant', 'Keep enzyme and starch concentrations/volumes constant', 'Start timing when mixed and sample at fixed intervals into iodine', 'Record time to first yellow-brown result and calculate reciprocal rate', 'Repeat at each pH and calculate a mean']);
const vary = E('Compare continuous variation with discontinuous variation.', 4, ['Continuous: a range of phenotypes between two extremes / has intermediates', 'Discontinuous: a limited number of (distinct) phenotypes / no intermediates', 'Continuous: (usually) caused by both genes and environment', 'Discontinuous: (mostly) caused by genes (only)']);
CASES.push(
  [temp, 'Below the optimum, a rise in temperature gives the molecules more kinetic energy, so there are more frequent effective collisions and more enzyme-substrate complexes form per unit time. Above the optimum the enzyme is denatured and its active site changes shape, so the substrate fits less well and the rate decreases.', 5],
  [temp, 'Above the optimum the enzyme is denatured, so the active site changes shape.', 1],
  [temp, 'The enzyme is not denatured and the active site does not change shape. Below the optimum the molecules gain kinetic energy.', 1],
  [blood, 'Blood from the vena cava enters the right atrium and then the right ventricle, which pumps it through the pulmonary artery to the lungs.', 2],
  [blood, 'It goes into the right atrium, then the right ventricle, then the pulmonary artery to the lungs. It comes back in the pulmonary veins to the left atrium, then the left ventricle, and leaves in the aorta.', 5],
  [reflex, 'A receptor detects the stimulus and a sensory neurone carries the impulse to the CNS.', 2],
  [reflex, 'The receptor detects the stimulus. A sensory neurone carries an impulse to the spinal cord, where a relay neurone passes it on. A motor neurone carries the impulse to the effector, a muscle, which contracts.', 5],
  [gas, 'Oxygen diffuses from the alveoli into the blood because oxygen is used in respiration in the cells.', 2],
  [gas, 'Respiration in the cells uses oxygen and produces carbon dioxide. So oxygen diffuses from the alveoli into the blood, and CO2 diffuses from the blood into the alveoli.', 4],
  [snail, 'There is variation in shell colour. Brown snails are camouflaged on dark leaf litter so birds are less likely to see and eat them. Brown snails are more likely to survive and reproduce and pass on the allele for brown shells to their offspring.', 4],
  [snail, 'The brown snails are camouflaged so they survive.', 1], [snail, 'Birds eat the snails.', 0],
  [plan, 'Use buffers at several different pH values. Keep the temperature constant with a water bath and use the same volume and concentration of amylase and starch each time. Start timing when they are mixed and take a sample every 30 seconds into iodine. Record the time until the iodine stays yellow-brown and work out the rate as 1/time. Repeat three times at each pH and calculate a mean.', 6],
  [plan, 'Use different pH buffers and keep the temperature constant.', 2],
  [vary, 'Continuous variation has a range of phenotypes between two extremes, like height. Discontinuous variation has a limited number of phenotypes, like blood group. Continuous variation is caused by genes and the environment, discontinuous mostly by genes.', 4],
  [vary, 'Discontinuous variation has a range of phenotypes between two extremes.', 0]
);
let cases = 0;
for (const [q, a, want] of CASES) { const got = keyMark(q, a).score; if (got === want) cases++; else fails.push(`case ${got}/${q.max}, want ${want}: ${a}`); }
// a question marked by levels: its points are indicative content, and the level is a guide
const lv = E('Discuss the advantages and disadvantages of using biological control instead of pesticides.', 6, ['specific to the pest ;', 'does not harm other species / food chains ;', 'no chemical residues in food ;', 'pest does not become resistant ;', 'slower to reduce the pest ;', 'control species may become a pest itself ;'],
  { levels: [{ level: 3, marks: [5, 6], text: 'A balanced discussion of both sides' }, { level: 2, marks: [3, 4], text: 'Some points on both sides' }, { level: 1, marks: [1, 2], text: 'One or two simple points' }] });
const LV = [
  ['Biological control is specific to the pest, so it does not harm other species. There are no chemical residues in food and the pest does not become resistant. But it is slower to reduce the pest, and the control species may become a pest itself.', 3],
  ['Biological control is specific to the pest and leaves no chemical residues in food. It is slower to reduce the pest numbers.', 2],
  ['It is specific to the pest.', 1], ['I like pesticides.', 0]
];
let lvOk = 0;
for (const [a, want] of LV) { const r = keyMark(lv, a), got = r.level ? r.level.level : 0; if (got === want && (!r.level || (r.level.mark >= r.level.lo && r.level.mark <= r.level.hi))) lvOk++; else fails.push(`level ${got}, want ${want}: ${a}`); }
const pc = (a, b) => (100 * a / b).toFixed(1) + '%';
console.log(`${qs.length} written questions checked by their points: ${T.short.n} short (up to 3 marks), ${T.long.n} long (4 and more)`);
for (const k of ['short', 'long']) {
  const t = T[k];
  console.log(`${k}: model answers full marks ${t.full}/${t.n} (${pc(t.full, t.n)}) · question copies scoring 0 ${t.copy0}/${t.n} · points said after "not" scoring 0 ${t.neg0}/${t.negN} (${pc(t.neg0, t.negN)})`);
}
console.log(`long: half the points earning no more than half ${halfOk}/${halfN} (${pc(halfOk, halfN)})`);
console.log(`answers a student might write: ${cases}/${CASES.length} · levels suggested: ${lvOk}/${LV.length}`);
if (verbose) fails.forEach(f => console.log('  ' + f));
const ok = T.short.full / T.short.n >= 0.97 && T.long.full / T.long.n >= 0.97 && T.short.copy0 === T.short.n && T.long.copy0 === T.long.n
  && (T.short.neg0 + T.long.neg0) / (T.short.negN + T.long.negN) >= 0.99 && halfOk / halfN >= 0.95 && cases === CASES.length && lvOk === LV.length;
if (!ok) { if (!verbose) fails.slice(0, 15).forEach(f => console.log('  ' + f)); process.exit(1); }
console.log('ok');
