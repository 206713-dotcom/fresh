/* EcBiz Business: mock grade estimate from real Cambridge grade boundaries ONLY.
 *
 * 0264 has no published grade thresholds yet (the first 0264 exams are in 2027).
 * Until it does, full 80-mark single-paper mocks use the last published Cambridge
 * IGCSE Business Studies table — 0450, June 2026 — as a clearly labelled proxy
 * (Component 12 for Paper 1, Component 22 for Paper 2), never as an official
 * 0264 grade. The 12 + 22 syllabus thresholds out of 160 are kept for a full
 * two-paper total, the only place A* can appear.
 *
 * A table is used only for a mock with the exact same total marks (80 for a
 * single paper, 160 for a two-paper total) — never pro-rated onto shorter mocks,
 * and never replaced by guessed percentage bands.
 */
(function () {
  'use strict';
  if (window.BizMockGrade) return;

  const SOURCE_URL = 'https://www.cambridgeinternational.org/Images/762814-business-studies-0450-june-2026-grade-threshold-table.pdf';
  const NO_BOUNDARIES_TEXT = 'Grade boundaries are not loaded yet — showing your mark only.';
  const SHORT_MOCK_TEXT = 'Full 80-mark papers only — no grade estimate for a shorter mock, and marks are never pro-rated.';
  const PROXY_TEXT = '0450 June 2026 proxy. 0264 grade thresholds do not exist yet, the first 0264 exams are in 2027.';
  const PROXY_SOURCE_LABEL = 'Source: Cambridge 0450 June 2026 grade threshold table (PDF)';

  window.BizGradeBoundaries = window.BizGradeBoundaries || {
    loaded: true,
    syllabus: '0264',
    proxy: true,
    thresholdSyllabus: '0450',
    session: 'June 2026',
    source: SOURCE_URL,
    tables: {
      paper1: {
        component: '12',
        maxMark: 80,
        grades: { A: 47, B: 39, C: 30, D: 25, E: 20, F: 14, G: 8 }
      },
      paper2: {
        component: '22',
        maxMark: 80,
        grades: { A: 42, B: 34, C: 27, D: 23, E: 19, F: 15, G: 11 }
      },
      syllabus: {
        components: '12 + 22',
        maxMark: 160,
        grades: { 'A*': 105, A: 89, B: 73, C: 57, D: 48, E: 39, F: 29, G: 19 }
      }
    }
  };

  function isSyllabusPaper(paper) {
    return paper === 'syllabus' || paper === 'total' || paper === '12 + 22' || paper === '12+22';
  }

  function estimate(mark, totalMarks, paper, cfg) {
    cfg = cfg || window.BizGradeBoundaries;
    if (!cfg || cfg.loaded !== true || !cfg.tables || typeof cfg.tables !== 'object') return null;
    const m = Number(mark), max = Number(totalMarks);
    if (!Number.isFinite(m) || !Number.isFinite(max) || max <= 0) return null;
    const syllabus = isSyllabusPaper(paper);
    const key = syllabus ? 'syllabus' : ((Number(paper) === 2 || paper === 'paper2') ? 'paper2' : 'paper1');
    const t = cfg.tables[key];
    if (!t || typeof t !== 'object' || Number(t.maxMark) !== max) return null;
    if (!t.grades || typeof t.grades !== 'object' || Array.isArray(t.grades)) return null;
    const rows = Object.keys(t.grades).map(name => ({ grade: String(name).trim(), min: Number(t.grades[name]) }))
      .filter(r => r.grade && Number.isFinite(r.min) && r.min >= 0 && r.min <= max && (syllabus || r.grade !== 'A*'))
      .sort((a, b) => b.min - a.min);
    if (!rows.length) return null;
    const hit = rows.find(r => m >= r.min);
    /* Cambridge awards U below the lowest threshold of the table in use. U has
       no threshold number of its own — minMark stays null rather than inventing one. */
    return {
      grade: hit ? hit.grade : 'U',
      minMark: hit ? hit.min : null,
      session: cfg.session || '',
      source: cfg.source || '',
      proxy: cfg.proxy === true,
      thresholdSyllabus: cfg.thresholdSyllabus || ''
    };
  }

  function estimateSyllabus(totalMark, cfg) {
    cfg = cfg || window.BizGradeBoundaries;
    const max = cfg && cfg.tables && cfg.tables.syllabus ? Number(cfg.tables.syllabus.maxMark) : 160;
    return estimate(totalMark, max, 'syllabus', cfg);
  }

  window.BizMockGrade = {
    estimate,
    estimateSyllabus,
    NO_BOUNDARIES_TEXT,
    SHORT_MOCK_TEXT,
    PROXY_TEXT,
    PROXY_SOURCE_LABEL
  };
})();
