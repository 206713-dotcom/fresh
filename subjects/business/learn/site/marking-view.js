/* EcBiz Business — learn-site marking-view helpers (PHASE 3, F5 + F6).
 * Dependency-free: uses no EC / marker APIs and changes no marks or data.
 * F5  commandWordHelp()/helpChip(): inline command-word guidance chip.
 * F6a liveHtml()/highlight()/wireAoChips(): optional AO language highlighter.
 * F6b auditHtml(): the Cambridge 0264 anti-halo paragraph isolation audit.
 * All markup reuses the existing learn classes (panel, chip, kicker, wr-sec,
 * am-card-note, mark-scheme); colour/accent is inline, so no CSS file is added. */
(function () {
  'use strict';

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function num(value, fallback) {
    const n = Number(value);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  /* ------------------------------------------------------------------ *
   * F5 — command words.
   *
   * Bank-wide scan (question_text of lesson-practice.json, paper1.json and
   * paper2.json, including sub_parts) gave these leading-verb counts:
   *   explain 10927, consider 9667, calculate 8628, define 5841,
   *   outline 4895, state 147, identify 79, analyse 20, plus "using" 3983
   *   (a qualifier, not a command word) and "do" 1244 (a yes/no stem).
   * Mid-question verbs also occur: justify 26975, evaluate 3947,
   *   compare 9, recommend 4, describe 1, analyse 43.
   * "consider" is kept because it is a genuine bank-wide command word;
   * "using"/"do"/other leading nouns are deliberately NOT guessed.
   * Guidance marked (old) is verbatim from js/views/lessons.js
   * COMMAND_WORD_GUIDANCE; the rest is written to the same house style.
   * ------------------------------------------------------------------ */
  const GUIDANCE = Object.freeze({
    calculate: 'Show the formula, substitute the figures, then state the unit or percentage.',                       // old
    explain: 'Make a point, then develop it with a reason or consequence.',                                          // old
    identify: 'Name or state the correct answer — no development is needed.',                                        // old
    recommend: 'Make a decision and justify it with evidence from the scenario, weighing up the alternative.',        // old
    evaluate: 'Give both sides of the argument, then reach a supported judgement.',                                  // old
    analyse: 'Break the issue into parts and explain how they connect.',                                             // old
    discuss: 'Present both sides and support each with business reasoning.',                                         // old
    justify: 'Support your choice with evidence and compare it with the alternative.',                               // old
    consider: 'Weigh up the options given, then make and support a choice between them.',                            // scanned
    define: 'Give the precise meaning of the term.',                                                                 // scanned
    outline: 'Set out the main points or steps, with brief development.',                                             // scanned
    state: 'Give the required point or value briefly — no development is needed.',                                   // scanned
    describe: 'Give the main features or characteristics of the topic.',                                              // required
    compare: 'Set out the similarities and differences, then say which is more significant.'                         // required
  });
  const COMMAND_WORDS = Object.freeze(Object.keys(GUIDANCE));
  const ALIASES = Object.freeze({ analyze: 'analyse' });
  const COMMAND_RE = new RegExp('\\b(' + COMMAND_WORDS.join('|') + ')\\b', 'gi');

  const COMMAND_COUNTS = Object.freeze({
    explain: 10927, consider: 9667, calculate: 8628, define: 5841, outline: 4895,
    state: 147, identify: 79, analyse: 20,
    justify: 26975, evaluate: 3947, compare: 9, recommend: 4, describe: 1
  });

  /* Strip only exam part labels — "(a)", "b)", "1.", "(i)" — never a word. */
  function stripPartLabel(text) {
    return String(text || '').replace(/^\s*(?:\(?[a-z0-9ivx]+\)?[.):-]\s*)+/i, '');
  }
  function tariffText(text) {
    const s = String(text || '');
    const m = /\[\s*(\d{1,2})\s*(?:marks?|pts?)?\s*\]/i.exec(s) || /\b(\d{1,2})\s*marks?\b/i.exec(s);
    if (!m) return 'Mark tariff: use the mark value on the question; award one mark per valid point.';
    const n = num(m[1], 0);
    return 'Mark tariff: ' + n + (n === 1 ? ' mark.' : ' marks.');
  }
  /* Find the first recognised command word near the start of the prompt.
     Paper 2 stems often give context first ("… Consider … Justify your
     decision."), so scan a bounded head rather than only the first token. */
  function commandWordHelp(questionText) {
    const head = stripPartLabel(questionText).slice(0, 600);
    COMMAND_RE.lastIndex = 0;
    let match;
    while ((match = COMMAND_RE.exec(head)) !== null) {
      let word = match[1].toLowerCase();
      word = ALIASES[word] || word;
      if (!Object.prototype.hasOwnProperty.call(GUIDANCE, word)) continue;
      return { word: word, guidance: GUIDANCE[word], tariff: tariffText(questionText) };
    }
    return null; // unknown word — no chip, never a guess
  }

  function helpChip(questionText) {
    const help = commandWordHelp(questionText);
    if (!help) return '';
    return '<details class="bm-command-help" data-bm-command-help>' +
      '<summary class="chip" style="cursor:pointer;list-style:none" title="Command word guidance: ' + esc(help.word) + '">' +
      esc(help.word) + ' ⓘ</summary>' +
      '<div class="panel" style="margin-top:6px;padding:10px 12px;display:grid;gap:6px;max-width:36em">' +
      '<p class="kicker" style="margin:0">Command word · ' + esc(help.word) + '</p>' +
      '<div class="wr-sec"><p class="am-card-note" style="margin:0">' + esc(help.guidance) + '</p>' +
      '<p class="mark-scheme" style="margin:6px 0 0">' + esc(help.tariff) + '</p></div></div></details>';
  }

  /* ------------------------------------------------------------------ *
   * F6a — AO highlighter.
   * ANALYSIS_WORDS, EVALUATION_WORDS, KNOWLEDGE_TERMS, STOP, AO_STYLE and
   * the de-overlap rule are copied from js/views/paper1.js (the original
   * AOHighlightViewer language). AO2 uses the question's case-study proper
   * nouns, as in paper1.js; no static AO2 bag is invented.
   * ------------------------------------------------------------------ */
  const ANALYSIS_WORDS = [
    'this leads to', 'as a result', 'consequently', 'therefore', 'this means that',
    'meaning that', 'which enables', 'enabling the business to', 'enabling them to',
    'enables the business to', 'resulting in', 'because of this', 'leading to',
    'this results in', 'which causes', 'in turn', 'which leads to',
    'this allows the business to', 'this reduces', 'this increases', 'which helps',
    'subsequently', 'due to this', 'thereby', 'because', 'due to', 'in order to',
    'allowing', 'which impacts', 'which lowers', 'impact on profit', 'affects cash flow',
    'loss of customers', 'lower costs', 'higher revenue', 'higher profit',
    'reduces financial risk', 'delays operations', 'lowers unit costs',
    'increased productivity', 'improves cash flow', 'competitive advantage',
    'loss of reputation'
  ];
  const EVALUATION_WORDS = [
    'on balance', 'in conclusion', 'to conclude', 'overall', 'however', 'weighing up',
    'weighing', 'depends on', 'depends upon', 'it depends on', 'the deciding factor',
    'deciding factor', 'greater than', 'outweigh', 'outweighs', 'short run', 'long run',
    'in the short term', 'in the long term', 'in the short run', 'in the long run',
    'ultimately', 'despite this', 'nevertheless', 'on the other hand', 'in contrast',
    'although', 'vital that', 'crucial factor', 'vital factor', 'most important factor',
    'most critical factor', 'best option', 'recommend', 'justified because',
    'advantages are greater', 'disadvantages are greater', 'preferable', 'superior', 'decisive'
  ];
  const KNOWLEDGE_TERMS = [
    'fixed costs', 'variable costs', 'fixed cost', 'variable cost', 'revenue', 'profit',
    'break-even', 'margin of safety', 'market segmentation', 'niche market', 'mass market',
    'economies of scale', 'diseconomies of scale', 'product life cycle', 'price elasticity',
    'demand', 'supply', 'equilibrium', 'sole trader', 'unlimited liability',
    'limited liability', 'partnership', 'private limited company', 'public limited company',
    'plc', 'ltd', 'joint venture', 'franchise', 'franchisee', 'franchisor',
    'quality control', 'quality assurance', 'total quality management', 'tqm',
    'just-in-time', 'jit', 'batch production', 'flow production', 'job production',
    'lean production', 'kaizen', 'buffer stock', 'boston matrix', 'cash cow', 'cash dog',
    'star', 'problem child', 'opportunity cost', 'factors of production', 'land', 'labour',
    'labor', 'capital', 'enterprise', 'rent', 'wages', 'interest', 'salary', 'commission',
    'piece rate', 'bonus', 'fringe benefits', 'profit sharing', 'motivation', 'maslow',
    'taylor', 'herzberg', 'hierarchy of needs', 'hygiene factors', 'job rotation',
    'job enrichment', 'span of control', 'chain of command', 'delegation', 'centralised',
    'decentralised', 'autocratic', 'democratic', 'paternalistic', 'laissez-faire',
    'trade union', 'industrial action', 'strike', 'overtime', 'recruitment', 'redundancy',
    'dismissal', 'contract of employment', 'market research', 'primary research',
    'secondary research', 'sampling', 'random sample', 'quota sample', 'market share',
    'marketing mix', 'product', 'price', 'promotion', 'place', 'penetration pricing',
    'price skimming', 'cost-plus pricing', 'competitive pricing', 'promotional mix',
    'branding', 'brand image', 'e-commerce', 'distribution channel', 'wholesaler',
    'retailer', 'cash flow', 'cash flow forecast', 'working capital', 'liquidity',
    'overdraft', 'bank loan', 'retained profit', 'share capital', 'income statement',
    'gross profit', 'net profit', 'balance sheet', 'current ratio', 'acid test ratio',
    'return on capital employed', 'roce', 'inflation', 'unemployment', 'economic growth',
    'gross domestic product', 'gdp', 'exchange rate', 'appreciation', 'depreciation',
    'tariff', 'quota', 'added value', 'specialisation', 'division of labour',
    'primary sector', 'secondary sector', 'tertiary sector'
  ];
  const STOP = {
    the: 1, and: 1, for: 1, with: 1, that: 1, this: 1, from: 1,
    into: 1, have: 1, has: 1, are: 1, was: 1, were: 1, not: 1,
    each: 1, than: 1, then: 1, they: 1, their: 1, which: 1, will: 1,
    business: 1, businesses: 1, company: 1, companies: 1, mark: 1,
    one: 1, two: 1, allowed: 1, need: 1, needed: 1, type: 1
  };
  const AO_STYLE = {
    ao1: 'background:#dbeafe;border-bottom:2px solid #3b82f6;color:#1e3a8a;padding:1px 3px;border-radius:3px',
    ao2: 'background:#d1fae5;border-bottom:2px solid #10b981;color:#065f46;padding:1px 3px;border-radius:3px',
    ao3: 'background:#fef3c7;border-bottom:2px solid #f59e0b;color:#92400e;padding:1px 3px;border-radius:3px',
    ao4: 'background:#ede9fe;border-bottom:2px solid #8b5cf6;color:#5b21b6;padding:1px 3px;border-radius:3px'
  };
  const AO_LABEL = Object.freeze({
    ao1: 'AO1 Knowledge', ao2: 'AO2 Application',
    ao3: 'AO3 Analysis', ao4: 'AO4 Evaluation'
  });
  const AO_ORDER = ['ao1', 'ao2', 'ao3', 'ao4'];
  /* OFF by default — every chip starts unpressed. */
  const state = { enabled: { ao1: false, ao2: false, ao3: false, ao4: false } };

  function normaliseEnabled(value) {
    const out = { ao1: false, ao2: false, ao3: false, ao4: false };
    if (Array.isArray(value)) {
      value.forEach(function (key) { const k = String(key || '').toLowerCase(); if (AO_LABEL[k]) out[k] = true; });
    } else if (value && typeof value === 'object') {
      AO_ORDER.forEach(function (k) { out[k] = !!value[k]; });
    }
    return out;
  }
  function getEnabled() { return normaliseEnabled(state.enabled); }
  function setEnabledAOs(value) { state.enabled = normaliseEnabled(value); return getEnabled(); }

  function properNouns(caseText, limit) {
    const words = String(caseText || '').match(/\b[A-Z][A-Za-z0-9&]{2,}\b/g) || [];
    const out = [];
    for (let i = 0; i < words.length; i++) {
      if (!STOP[words[i].toLowerCase()] && out.indexOf(words[i]) < 0) out.push(words[i]);
      if (out.length >= (limit || 12)) break;
    }
    return out;
  }

  function collectMatches(text, enabled, opts) {
    const lower = String(text || '').toLowerCase();
    const matches = [];
    function add(term, ao, priority) {
      if (!enabled[ao]) return;
      const needle = String(term == null ? '' : term).toLowerCase();
      if (!needle) return;
      let from = 0, idx;
      while ((idx = lower.indexOf(needle, from)) >= 0) {
        matches.push({ start: idx, end: idx + needle.length, ao: ao, priority: priority });
        from = idx + needle.length;
      }
    }
    let appWords = opts.appWords || [];
    if (!appWords.length && opts.caseText) appWords = properNouns(opts.caseText, 12);
    for (let i = 0; i < appWords.length; i++) add(appWords[i], 'ao2', 4);
    for (let i = 0; i < EVALUATION_WORDS.length; i++) add(EVALUATION_WORDS[i], 'ao4', 3);
    for (let i = 0; i < ANALYSIS_WORDS.length; i++) add(ANALYSIS_WORDS[i], 'ao3', 2);
    for (let i = 0; i < KNOWLEDGE_TERMS.length; i++) add(KNOWLEDGE_TERMS[i], 'ao1', 1);
    matches.sort(function (a, b) {
      if (b.priority !== a.priority) return b.priority - a.priority;
      if ((b.end - b.start) !== (a.end - a.start)) return (b.end - b.start) - (a.end - a.start);
      return a.start - b.start;
    });
    const kept = [];
    for (let i = 0; i < matches.length; i++) {
      let overlaps = false;
      for (let j = 0; j < kept.length; j++) {
        if (matches[i].start < kept[j].end && matches[i].end > kept[j].start) { overlaps = true; break; }
      }
      if (!overlaps) kept.push(matches[i]);
    }
    kept.sort(function (a, b) { return a.start - b.start; });
    return { text: String(text || ''), kept: kept, enabled: enabled };
  }

  function renderMatches(found) {
    const text = found.text, kept = found.kept;
    let out = '', pos = 0;
    for (let i = 0; i < kept.length; i++) {
      const m = kept[i];
      if (m.start > pos) out += esc(text.substring(pos, m.start));
      const piece = esc(text.substring(m.start, m.end));
      out += found.enabled[m.ao]
        ? '<span class="bm-ao bm-' + m.ao + '" style="' + AO_STYLE[m.ao] + '" title="' + AO_LABEL[m.ao] + '">' + piece + '</span>'
        : piece;
      pos = m.end;
    }
    if (pos < text.length) out += esc(text.substring(pos));
    return out;
  }

  /* highlight(text, enabledAOs, opts): enabledAOs omitted/null = current
     (off-by-default) state. opts may carry appWords / caseText for AO2. */
  function highlight(text, enabledAOs, opts) {
    const options = opts || {};
    const enabled = (enabledAOs === undefined || enabledAOs === null)
      ? getEnabled() : normaliseEnabled(enabledAOs);
    return renderMatches(collectMatches(text, enabled, options));
  }

  function emptyPreview() {
    return '<p class="am-card-note" style="margin:0">Write an answer above to see your own AO language highlighted.</p>';
  }

  /* liveHtml(text, opts) renders the whole preview: legend chips + body. */
  function liveHtml(text, opts) {
    const options = opts || {};
    const str = text == null ? '' : String(text);
    const enabled = (options.enabledAOs === undefined || options.enabledAOs === null)
      ? getEnabled() : normaliseEnabled(options.enabledAOs);
    let chips = '<div style="display:flex;flex-wrap:wrap;gap:6px">';
    AO_ORDER.forEach(function (ao) {
      const on = !!enabled[ao];
      chips += '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-bm-ao="' + ao +
        '" aria-pressed="' + (on ? 'true' : 'false') +
        '" style="height:28px;font-size:12px;padding:0 10px;cursor:pointer" title="Toggle ' + esc(AO_LABEL[ao]) + ' highlight">' +
        esc(AO_LABEL[ao]) + '</button>';
    });
    chips += '</div>';
    const body = str.trim() ? renderMatches(collectMatches(str, enabled, options)) : emptyPreview();
    return '<div class="panel bm-live" data-bm-live style="padding:12px 14px;display:grid;gap:8px">' +
      '<p class="kicker" style="margin:0">Live AO highlighting</p>' + chips +
      '<div class="wr-sec"><p class="am-card-note" style="margin:0 0 6px">Off by default. Switch on a legend chip to map your answer to AO1 Knowledge, AO2 Application, AO3 Analysis and AO4 Evaluation.</p>' +
      '<div class="bm-live-body mark-scheme" data-bm-live-body data-bm-text="' + esc(str) + '">' + body + '</div></div></div>';
  }

  function refreshLive(root, text) {
    const host = (!root || typeof root.querySelector !== 'function') ? null : root;
    if (!host) return;
    const live = (host.getAttribute && host.getAttribute('data-bm-live') !== null)
      ? host : host.querySelector('[data-bm-live]');
    if (!live) return;
    const body = live.querySelector('[data-bm-live-body]');
    if (!body) return;
    const opts = live._bmOpts || {};
    const str = text == null
      ? (body.getAttribute('data-bm-text') || '')
      : String(text);
    body.setAttribute('data-bm-text', str);
    body.innerHTML = str.trim() ? renderMatches(collectMatches(str, getEnabled(), opts)) : emptyPreview();
    const buttons = live.querySelectorAll('[data-bm-ao]');
    for (let i = 0; i < buttons.length; i++) {
      const on = !!state.enabled[buttons[i].getAttribute('data-bm-ao')];
      buttons[i].classList.toggle('is-on', on);
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  /* wireAoChips(root, options): delegated legend toggles (+ optional live
     textarea input). options: { source: element|selector, appWords, caseText,
     onChange(enabled) }. Returns an unwire function. */
  function wireAoChips(root, options) {
    const host = typeof root === 'string' ? document.querySelector(root) : root;
    if (!host || typeof host.addEventListener !== 'function') return function () { };
    const opts = options || {};
    const live = (host.getAttribute && host.getAttribute('data-bm-live') !== null)
      ? host : host.querySelector('[data-bm-live]');
    if (live) live._bmOpts = opts;
    const source = typeof opts.source === 'string' ? host.querySelector(opts.source) : opts.source;
    function sourceText() {
      return source && source.value != null ? String(source.value) : undefined;
    }
    function onClick(e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      const button = e.target.closest('[data-bm-ao]');
      if (!button || !host.contains(button)) return;
      const ao = button.getAttribute('data-bm-ao');
      if (!AO_LABEL[ao]) return;
      e.preventDefault();
      state.enabled[ao] = !state.enabled[ao];
      refreshLive(host, sourceText());
      if (typeof opts.onChange === 'function') opts.onChange(getEnabled());
    }
    function onInput() { refreshLive(host, sourceText()); }
    host.addEventListener('click', onClick);
    if (source && typeof source.addEventListener === 'function') source.addEventListener('input', onInput);
    return function unwire() {
      host.removeEventListener('click', onClick);
      if (source && typeof source.removeEventListener === 'function') source.removeEventListener('input', onInput);
    };
  }

  /* ------------------------------------------------------------------ *
   * F6b — paragraph isolation audit (wording from paper1.js
   * resultAuditHtml()). Absent / empty paragraphAudits render nothing.
   * ------------------------------------------------------------------ */
  function auditHtml(result) {
    const audits = result && result.paragraphAudits;
    if (!Array.isArray(audits) || !audits.length) return '';
    const ao = (result && result.aoBreakdown) || {};
    const twoMark = num(result && result.maxMarks, 0) === 2 ||
      (!num(ao.ao2 && ao.ao2.max, 0) && !num(ao.ao3 && ao.ao3.max, 0) && !num(ao.ao4 && ao.ao4.max, 0));
    let h = '<section class="panel" data-bm-audit style="padding:12px 14px;display:grid;gap:8px">' +
      '<div><p class="kicker" style="margin:0">Cambridge 0264 Anti-Halo Paragraph Isolation Audit</p>' +
      '<p class="am-card-note" style="margin:2px 0 0">Evaluated in vacuum · Total = Σ paragraph subtotals</p></div>' +
      '<div class="wr-sec" style="display:grid;gap:10px">';
    for (let i = 0; i < audits.length; i++) {
      const p = audits[i] || {};
      const role = String(p.role || 'body');
      const roleLabel = role === 'conclusion' ? 'Conclusion' : role === 'option' ? 'Option' : 'Body Point';
      const subtotal = num(p.subtotal, 0);
      const maxSubtotal = p.max_subtotal != null ? num(p.max_subtotal, 0) : 3;
      const bad = !!p.is_duplicate || subtotal === 0;
      const good = !bad && p.max_subtotal != null && subtotal >= maxSubtotal;
      const border = bad
        ? 'border-left:3px solid #9b2c23;background:rgba(154,44,35,.06)'
        : good ? 'border-left:3px solid #0e6b40;background:rgba(14,107,64,.06)' : 'border-left:3px solid var(--line)';
      let marks;
      if (twoMark) {
        marks = 'K: ' + esc(num(p.k_score, 0)) + '/' + esc(maxSubtotal);
      } else if (role === 'conclusion') {
        marks = 'Eval: ' + esc(num(p.eval_score, 0)) + '/' + esc(maxSubtotal);
      } else {
        marks = 'K: ' + esc(num(p.k_score, 0)) + ' · App: ' + esc(num(p.app_score, 0)) +
          (num(ao.ao3 && ao.ao3.max, 0) > 0 ? ' · An: ' + esc(num(p.an_score, 0)) : '');
      }
      h += '<div class="wr-sec" style="' + border + ';padding:10px 12px;display:grid;gap:6px">' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">' +
        '<span class="chip" style="height:26px;font-size:12px;padding:0 10px">Paragraph ' + esc(p.paragraph_number == null ? i + 1 : p.paragraph_number) + '</span>' +
        '<span class="chip" style="height:26px;font-size:11px;padding:0 10px">' + roleLabel + '</span>' +
        (p.is_duplicate ? '<span class="chip is-on" style="height:26px;font-size:11px;padding:0 10px">Duplicate · 0 marks</span>' : '') +
        '<span class="chip is-on" style="height:26px;font-size:12px;padding:0 10px;margin-left:auto">' + esc(subtotal) + '/' + esc(maxSubtotal) + '</span>' +
        '</div>' +
        '<p class="am-card-note" style="margin:0">' + esc(marks) + '</p>' +
        (p.isolated_quote ? '<blockquote class="mark-scheme" style="margin:0;padding-left:10px;border-left:2px solid var(--line);font-style:italic">“' + esc(p.isolated_quote) + '”</blockquote>' : '') +
        (p.critique ? '<p class="am-card-note" style="margin:0">' + esc(p.critique) + '</p>' : '') +
        '</div>';
    }
    return h + '</div></section>';
  }

  window.BizMarkingView = Object.freeze({
    /* F5 */
    commandWordHelp: commandWordHelp,
    helpChip: helpChip,
    commandWords: COMMAND_WORDS,
    commandWordCounts: COMMAND_COUNTS,
    /* F6a */
    highlight: highlight,
    liveHtml: liveHtml,
    refreshLive: refreshLive,
    wireAoChips: wireAoChips,
    wireLive: wireAoChips,
    enabledAOs: getEnabled,
    setEnabledAOs: setEnabledAOs,
    /* F6b */
    auditHtml: auditHtml
  });
}());
