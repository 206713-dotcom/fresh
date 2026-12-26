/* EcBiz Business: Case of the day on the start page.
 *
 * One case, one question, about three minutes. The pick is a pure function of
 * the UTC calendar date and the sorted case list, so everyone sees the same
 * case all day without asking a server which case is today's. The question
 * card and its marking ("Mark it for me", "Mark it myself", "Mark scheme"
 * reveal) are the practice page's own BizPractice card and wire().
 */
(function () {
  'use strict';
  if (window.BizCaseOfDay) return;

  function dateKey(d) {
    const dt = d === undefined || d === null ? new Date() : (d instanceof Date ? d : new Date(d));
    if (isNaN(dt.getTime())) return '';
    return dt.toISOString().slice(0, 10);
  }

  const escAttr = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function hashStr(s) {
    s = String(s);
    let h = 7;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 2147483647;
    return h;
  }

  const qText = q => {
    if (!q) return '';
    const parts = Array.isArray(q.sub_parts) ? q.sub_parts.filter(sp => sp && String(sp.question_text || '').trim()) : [];
    if (parts.length) return parts.map(sp => String(sp.question_text)).join(' ');
    return String(q.question_text || '').trim();
  };

  /* Pure and deterministic: same cases + same UTC date key -> same case and part. */
  function pick(cases, key) {
    key = String(key || '');
    const list = (Array.isArray(cases) ? cases : [])
      .filter(c => c && String(c.scenario_id || '').trim() && Array.isArray(c.questions) && c.questions.some(qText))
      .slice()
      .sort((a, b) => String(a.scenario_id) < String(b.scenario_id) ? -1 : (String(a.scenario_id) > String(b.scenario_id) ? 1 : 0));
    if (!list.length || !key) return null;
    const sc = list[hashStr('biz-case-of-day:' + key) % list.length];
    const qs = sc.questions.filter(qText);
    /* About three minutes: prefer a 4-mark part, then 3–6 marks, then any part. */
    const four = qs.filter(q => Number(q.mark_value) === 4);
    const mid = qs.filter(q => Number(q.mark_value) >= 3 && Number(q.mark_value) <= 6);
    const pool = four.length ? four : (mid.length ? mid : qs);
    const q = pool[hashStr('biz-case-of-day-q:' + key + ':' + sc.scenario_id) % pool.length];
    return { sc, q, dateKey: key, set: Object.assign({}, sc, { questions: [q] }) };
  }

  function mount(root, opts) {
    opts = opts || {};
    if (!root || typeof root.querySelector !== 'function') return () => { };
    const body = root.querySelector('[data-cod-body]');
    const meta = root.querySelector('[data-cod-meta]');
    if (!body) return () => { };
    let alive = true, stopWire = null;
    const P = window.BizPractice;
    const loadCases = opts.loadCases || (() => Promise.resolve([]));
    Promise.resolve().then(() => loadCases()).then(cases => {
      if (!alive || (root.isConnected === false) || !window.BizPractice) return;
      const picked = pick(cases, opts.dateKey || dateKey());
      if (!picked) { body.innerHTML = '<p class="def-wait">Today’s case is not available yet.</p>'; return; }
      const oneSet = picked.set, q = picked.q, id = P.qid(oneSet, q);
      root.setAttribute('data-cod-case', String(picked.sc.scenario_id));
      root.setAttribute('data-cod-part', String(q.part || q.number || ''));
      if (meta) meta.textContent = 'Paper ' + (opts.paper || 1) + ' · ' + q.mark_value + ' marks · about 3 minutes';
      /* caseHtml + questionHtml give the exact practice card without setHtml's
         per-scenario setCache entry (which a 1-question set must not overwrite). */
      const paper = opts.paper || 1;
      body.innerHTML = '<div class="bp-layout bp-stacked" data-bp-scenario="' + escAttr(picked.sc.scenario_id) + '" data-bp-paper="' + paper + '">' +
        P.caseHtml(oneSet, paper) + P.questionHtml(oneSet, q, paper) + '</div>';
      const unwire = P.wire(body, cid => cid === id ? [oneSet, q, opts.paper || 1] : null, opts.onMarked);
      if (typeof unwire === 'function') stopWire = unwire;
    }).catch(() => {
      if (alive && body.isConnected !== false) body.innerHTML = '<p class="def-wait">Today’s case did not load. Open <a href="#practice">Exam practice</a> instead.</p>';
    });
    return () => {
      alive = false;
      if (stopWire) { try { stopWire(); } catch (e) { } stopWire = null; }
    };
  }

  window.BizCaseOfDay = { dateKey, pick, mount, escAttr };
})();
