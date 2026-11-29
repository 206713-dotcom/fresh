// Accessible charts for level-test results: strand strengths (dot + ±sd whiskers on a grade axis)
// and the ability history line. Single series each, so no legend; every chart has a table view.
import {h, icon, escapeAttr, fmtDate} from '../ui.js';
import {STRANDS, gradeScale, COURSES} from '../catalog.js';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** The cut table used for a report (follows the recommended track for IGCSE). */
export function scaleFor(report) {
  const course = COURSES[report.courseId];
  return gradeScale(report.code ?? course?.code, report.track ?? course?.track);
}

/** Label for a strand relative to the overall θ. */
export function strandLabel(s, theta) {
  if (!s || !s.n) return {label: 'Not tested yet', tone: 'lab-none'};
  if (s.theta >= theta + 0.3) return {label: 'Strong', tone: 'lab-strong'};
  if (s.theta <= theta - 0.3) return {label: 'Needs work', tone: 'lab-weak'};
  return {label: 'Developing', tone: 'lab-dev'};
}

/**
 * Strand chart: one row per strand, a dot at the strand estimate with ±sd whiskers, a dashed line at
 * the overall estimate, and the grade cuts along the axis.
 */
export function strandChart(report) {
  const scale = scaleFor(report);
  const ids = Object.keys(report.strands || {}).sort((a, b) => (report.strands[b].n > 0) - (report.strands[a].n > 0) || report.strands[b].theta - report.strands[a].theta);
  const vals = ids.flatMap(id => [report.strands[id].theta - report.strands[id].sd, report.strands[id].theta + report.strands[id].sd]);
  const cuts = scale.cuts.map(c => c[1]);
  let lo = Math.min(report.theta - 1.2, ...vals, cuts[cuts.length - 1]) - 0.2;
  let hi = Math.max(report.theta + 1.2, ...vals, cuts[0]) + 0.2;
  lo = Math.max(-5, lo); hi = Math.min(5, hi);
  const X = v => ((clamp(v, lo, hi) - lo) / (hi - lo)) * 100;

  const rows = ids.map(id => {
    const s = report.strands[id];
    const lab = strandLabel(s, report.theta);
    const tone = STRANDS[id]?.tone || 'indigo';
    const name = STRANDS[id]?.label || id;
    const tip = `${name}: ${lab.label}. ${s.correct} of ${s.n} correct.`;
    return h('li', {class: `sc-row ${lab.tone}`},
      h('div', {class: 'sc-name'}, h('span', {class: `swatch tone-${tone}`, 'aria-hidden': 'true'}), h('span', null, name)),
      h('div', {class: 'sc-track', title: tip, 'aria-hidden': 'true'},
        h('span', {class: 'sc-whisker', style: `left:${X(s.theta - s.sd).toFixed(2)}%;width:${(X(s.theta + s.sd) - X(s.theta - s.sd)).toFixed(2)}%`}),
        h('span', {class: 'sc-you-tick', style: `left:${X(report.theta).toFixed(2)}%`}),
        h('span', {class: 'sc-dot', style: `left:${X(s.theta).toFixed(2)}%`})),
      h('div', {class: 'sc-label'}, h('span', {class: 'sc-pill'}, lab.label), h('span', {class: 'sc-n muted tnum'}, s.n ? `${s.correct}/${s.n}` : '—')));
  });

  const axis = h('div', {class: 'sc-axis', 'aria-hidden': 'true'},
    scale.cuts.filter(([, c]) => c > lo && c < hi).map(([g, c]) => h('span', {class: 'sc-cut', style: `left:${X(c).toFixed(2)}%`}, h('i'), h('b', null, g))));
  const you = h('div', {class: 'sc-you', 'aria-hidden': 'true', style: `--x:${X(report.theta).toFixed(2)}%`}, h('span', null, 'You'));

  const tableId = 'sct' + Math.random().toString(36).slice(2, 7);
  const table = h('table', {class: 'data-table', id: tableId, hidden: true},
    h('caption', {class: 'sr-only'}, 'Strand estimates'),
    h('thead', null, h('tr', null, ['Strand', 'Result', 'Correct', 'Estimate (±)'].map(t => h('th', {scope: 'col'}, t)))),
    h('tbody', null, ids.map(id => {
      const s = report.strands[id];
      return h('tr', null, h('th', {scope: 'row'}, STRANDS[id]?.label || id), h('td', null, strandLabel(s, report.theta).label),
        h('td', {class: 'tnum'}, s.n ? `${s.correct} of ${s.n}` : 'not tested'), h('td', {class: 'tnum'}, `${s.theta.toFixed(2)} (±${s.sd.toFixed(2)})`));
    })));
  const toggle = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-controls': tableId, 'aria-expanded': 'false'}, icon('list', 16), h('span', null, 'Show as a table'));
  toggle.addEventListener('click', () => {
    table.hidden = !table.hidden;
    toggle.setAttribute('aria-expanded', String(!table.hidden));
    toggle.querySelector('span').textContent = table.hidden ? 'Show as a table' : 'Hide the table';
  });

  const chart = h('div', {class: 'sc', role: 'img', 'aria-label': `Strand strengths. ${ids.map(id => `${STRANDS[id]?.label || id}: ${strandLabel(report.strands[id], report.theta).label}`).join('; ')}.`},
    h('ol', {class: 'sc-rows'}, rows),
    h('div', {class: 'sc-axis-row'}, h('div', {class: 'sc-name'}, h('span', {class: 'muted small'}, 'Grade')), h('div', {class: 'sc-axis-wrap'}, axis), h('div', {class: 'sc-label'})),
    h('div', {class: 'sc-overlay'}, h('div', {class: 'sc-name'}), h('div', {class: 'sc-you-wrap'}, you), h('div', {class: 'sc-label'})));
  return h('div', {class: 'sc-wrap'}, chart, h('div', {class: 'chart-foot'}, h('span', {class: 'muted small'}, 'Dots show each strand’s estimate; the bars show how sure we are. The dashed line is your overall level.'), toggle), table);
}

/**
 * Ability across past reports (oldest → newest) with grade cut lines. reports: newest first.
 */
export function historyChart(reports, {onPick} = {}) {
  const list = [...reports].reverse();
  if (list.length < 2) return null;
  const scale = scaleFor(reports[0]);
  const W = 320, H = 180, L = 34, R = 12, T = 12, B = 26;
  const thetas = list.map(r => r.theta);
  const cutVals = scale.cuts.map(c => c[1]);
  let lo = Math.min(...thetas) - 0.6, hi = Math.max(...thetas) + 0.6;
  const near = cutVals.filter(c => c >= lo - 0.6 && c <= hi + 0.6);
  if (near.length) { lo = Math.min(lo, Math.min(...near) - 0.1); hi = Math.max(hi, Math.max(...near) + 0.1); }
  const X = i => L + (list.length === 1 ? (W - L - R) / 2 : (i / (list.length - 1)) * (W - L - R));
  const Y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const cutLines = scale.cuts.filter(([, c]) => c >= lo && c <= hi).map(([g, c]) =>
    `<line class="hc-cut" x1="${L}" x2="${W - R}" y1="${Y(c).toFixed(1)}" y2="${Y(c).toFixed(1)}"/><text class="hc-cutlab" x="${L - 8}" y="${(Y(c) + 4).toFixed(1)}" text-anchor="end">${escapeAttr(g)}</text>`).join('');
  const path = list.map((r, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(r.theta).toFixed(1)}`).join('');
  const pts = list.map((r, i) => `<g class="hc-pt" data-i="${list.length - 1 - i}"><circle cx="${X(i).toFixed(1)}" cy="${Y(r.theta).toFixed(1)}" r="14" class="hc-hit"/><circle cx="${X(i).toFixed(1)}" cy="${Y(r.theta).toFixed(1)}" r="5" class="hc-dot"/><title>${escapeAttr(fmtDate(r.at))}: grade ${escapeAttr(r.grade?.best ?? '')}</title></g>`).join('');
  const dates = list.map((r, i) => (i === 0 || i === list.length - 1 || list.length <= 5) ? `<text class="hc-date" x="${X(i).toFixed(1)}" y="${H - 6}" text-anchor="${i === 0 && list.length > 1 ? 'start' : i === list.length - 1 && list.length > 1 ? 'end' : 'middle'}">${escapeAttr(new Date(r.at).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}))}</text>` : '').join('');
  const svg = `<svg class="hc" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your level across ${list.length} tests: ${escapeAttr(list.map(r => r.grade?.best).join(', '))}">${cutLines}<path class="hc-line" d="${path}"/>${pts}${dates}</svg>`;
  const el = h('div', {class: 'hc-wrap', html: svg});
  if (onPick) el.addEventListener('click', e => { const g = e.target.closest?.('.hc-pt'); if (g) onPick(Number(g.dataset.i)); });
  return el;
}
