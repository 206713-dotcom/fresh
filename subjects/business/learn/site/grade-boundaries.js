/* EcBiz Business: mock grade estimate from real Cambridge grade boundaries ONLY.
 *
 * No Business grade boundaries exist in this repo yet, so `loaded` stays false
 * and no threshold numbers live here. When official Cambridge International
 * IGCSE Business 0264 component grade threshold tables are supplied, fill
 * `tables.paper1` / `tables.paper2` with that session's official minimum marks
 * out of 80 (and the session/source fields), and set `loaded: true`.
 *
 * A table is used only for a mock with the exact same total marks (80 for a
 * full paper) — never pro-rated onto shorter mocks, and never replaced by
 * guessed percentage bands.
 */
(function () {
  'use strict';
  if (window.BizMockGrade) return;

  const NO_BOUNDARIES_TEXT = 'Grade boundaries are not loaded yet — showing your mark only.';

  window.BizGradeBoundaries = window.BizGradeBoundaries || {
    loaded: false,
    syllabus: '0264',
    session: null,
    source: null,
    tables: {}
  };

  function estimate(mark, totalMarks, paper, cfg) {
    cfg = cfg || window.BizGradeBoundaries;
    if (!cfg || cfg.loaded !== true || !cfg.tables || typeof cfg.tables !== 'object') return null;
    const m = Number(mark), max = Number(totalMarks);
    if (!Number.isFinite(m) || !Number.isFinite(max) || max <= 0) return null;
    const key = (Number(paper) === 2 || paper === 'paper2') ? 'paper2' : 'paper1';
    const t = cfg.tables[key];
    if (!t || typeof t !== 'object' || Number(t.maxMark) !== max) return null;
    if (!t.grades || typeof t.grades !== 'object' || Array.isArray(t.grades)) return null;
    const rows = Object.keys(t.grades).map(name => ({ grade: String(name).trim(), min: Number(t.grades[name]) }))
      .filter(r => r.grade && Number.isFinite(r.min) && r.min >= 0 && r.min <= max)
      .sort((a, b) => b.min - a.min);
    if (!rows.length) return null;
    const hit = rows.find(r => m >= r.min);
    return hit ? { grade: hit.grade, minMark: hit.min, session: cfg.session || '', source: cfg.source || '' } : null;
  }

  window.BizMockGrade = { estimate, NO_BOUNDARIES_TEXT };
})();
