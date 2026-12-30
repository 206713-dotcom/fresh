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
    'economies of scale', 'diseconomies of scale', 'product life cycle',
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
    /* closed until it is wanted: it is long on a phone, and every question has one */
    const open = AO_ORDER.some(function (ao) { return !!enabled[ao]; });
    return '<details class="panel bm-live" data-bm-live' + (open ? ' open' : '') + '>' +
      '<summary class="kicker">Live AO highlighting</summary>' + chips +
      '<div class="wr-sec"><p class="am-card-note" style="margin:0 0 6px">Off by default. Switch on a legend chip to map your answer to AO1 Knowledge, AO2 Application, AO3 Analysis and AO4 Evaluation.</p>' +
      '<div class="bm-live-body mark-scheme" data-bm-live-body data-bm-text="' + esc(str) + '">' + body + '</div></div></details>';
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
    let timer = 0;
    function sourceText() {
      return source && source.value != null ? String(source.value) : undefined;
    }
    /* The live preview only needs redrawing when it is visible (panel open)
       and there is something to highlight (at least one AO switched on). */
    function shouldRefresh() {
      if (!live || !live.open) return false;
      return AO_ORDER.some(function (ao) { return !!state.enabled[ao]; });
    }
    function refreshNow() {
      if (!shouldRefresh()) return;
      refreshLive(host, sourceText());
    }
    function flush() {
      if (timer) { clearTimeout(timer); timer = 0; }
      refreshNow();
    }
    function schedule() {
      if (!shouldRefresh()) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { timer = 0; refreshNow(); }, 150);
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
    function onInput() { schedule(); }
    function onBlur() { flush(); }
    function onToggle() { if (live && live.open) flush(); }
    host.addEventListener('click', onClick);
    if (live && typeof live.addEventListener === 'function') live.addEventListener('toggle', onToggle);
    if (source && typeof source.addEventListener === 'function') {
      source.addEventListener('input', onInput);
      source.addEventListener('blur', onBlur);
    }
    return function unwire() {
      if (timer) { clearTimeout(timer); timer = 0; }
      host.removeEventListener('click', onClick);
      if (live && typeof live.removeEventListener === 'function') live.removeEventListener('toggle', onToggle);
      if (source && typeof source.removeEventListener === 'function') {
        source.removeEventListener('input', onInput);
        source.removeEventListener('blur', onBlur);
      }
    };
  }

  /* ------------------------------------------------------------------ *
   * F6b — paragraph isolation audit.
   *
   * The paragraph audit is the MARKER'S OWN SCORING LOG (per-paragraph
   * subtotals, isolation verdicts, internal point ids). It is not a model
   * answer and it contradicts the headline mark whenever the audit's
   * per-paragraph maxima differ from the question tariff ("Paragraph 1
   * 1/3" under a 2/2 total). It must never be shown to students, so this
   * renderer is deliberately a no-op and always returns "".
   * Kept as an exported name so existing callers/tests keep working.
   * ------------------------------------------------------------------ */
  function auditHtml() {
    return '';
  }

  /* ------------------------------------------------------------------ *
   * Mark band ladder (display only).
   *
   * Built ONLY from the band/tier wording already stored in q.mark_scheme:
   *   - explicit level bands (level_1_1_to_4, level_2_5_to_8, ...), or
   *   - AO max tiers (knowledge_max_2, application_max_2, analysis_max_2,
   *     evaluation_max_2, application_analysis_max_6), whose cumulative
   *     mark ceilings give the 2 / 4 / 6 / 8 steps up to the question's
   *     mark value. Each rung quotes that tier's own strings verbatim.
   * Schemes without band/tier wording (for example working_marks alone, or
   * an empty/missing mark_scheme) return null and render '' — no guessed
   * ladder and no general 0264 fallback is shown as this scheme.
   *
   * After marking, reads result.totalScore and result.aoBreakdown (the AO
   * rows the marker already produces) to highlight the reached rung and
   * name what is missing for the next band. Never touches scoring.
   * Pure functions: no DOM access, safe in a bare VM sandbox.
   * ------------------------------------------------------------------ */
  const BAND_AO_ORDER = ['ao1', 'ao2', 'ao3', 'ao4'];
  const BAND_AO_FULL = { ao1: 'AO1 Knowledge', ao2: 'AO2 Application', ao3: 'AO3 Analysis', ao4: 'AO4 Evaluation' };
  const BAND_AO_SHORT = { ao1: 'knowledge', ao2: 'application', ao3: 'analysis', ao4: 'evaluation' };
  const BAND_PART_TITLES = {
    knowledge: 'Knowledge', application: 'Application', analysis: 'Analysis',
    evaluation: 'Evaluation', application_analysis: 'Application and analysis',
    points: 'Points identified', identification: 'Identification', explanation: 'Explanation'
  };
  const BAND_TIERS = [
    { re: /^knowledge_max_(\d+)$/, aoKeys: ['ao1'], order: 1 },
    { re: /^(?:points|identification)_max_(\d+)$/, aoKeys: ['ao1'], order: 1 },
    { re: /^application_max_(\d+)$/, aoKeys: ['ao2'], order: 2 },
    { re: /^application_analysis_max_(\d+)$/, aoKeys: ['ao2', 'ao3'], order: 2.5 },
    { re: /^explanation_max_(\d+)$/, aoKeys: ['ao2', 'ao3'], order: 2.5 },
    { re: /^analysis_max_(\d+)$/, aoKeys: ['ao3'], order: 3 },
    { re: /^evaluation_max_(\d+)$/, aoKeys: ['ao4'], order: 4 }
  ];

  function bandTexts(value) {
    const list = Array.isArray(value) ? value : (typeof value === 'string' ? [value] : []);
    return list.map(function (x) { return String(x == null ? '' : x).trim(); }).filter(Boolean);
  }
  function bandRowLabel(key) {
    const m = /^(.*)_max_(\d+)$/.exec(key);
    if (m) {
      return (BAND_PART_TITLES[m[1]] || m[1].replace(/_/g, ' ')) +
        ' (up to ' + m[2] + (m[2] === '1' ? ' mark)' : ' marks)');
    }
    const lv = /^level_(\d+)_(\d+)_to_(\d+)$/.exec(key);
    if (lv) {
      return 'Level ' + lv[1] + ' (' + lv[2] + (lv[2] === lv[3] ? ' mark)' : ' to ' + lv[3] + ' marks)');
    }
    return key.replace(/_/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); });
  }
  /* For explicit level bands, which AOs the band leans on is read from words
     actually present in that level's own descriptor (never invented). */
  function bandAoLeanFromText(text) {
    const t = String(text || '');
    const found = {
      ao1: /\b(?:knowledge|outline\w*|describ\w*|identif\w*|state\w*|basic)\b/i.test(t),
      ao2: /\b(?:context\w*|appl\w*|applied)\b/i.test(t),
      ao3: /\b(?:analys\w*|analyz\w*|discuss\w*|discussion|causal\w*)\b/i.test(t),
      ao4: /\b(?:evaluat\w*|judg\w*|recommend\w*|justif\w*)\b/i.test(t)
    };
    return BAND_AO_ORDER.filter(function (k) { return found[k]; });
  }

  function buildBandLadder(q) {
    const ms = q && q.mark_scheme && typeof q.mark_scheme === 'object' && !Array.isArray(q.mark_scheme)
      ? q.mark_scheme : null;
    if (!ms) return null;
    const markValue = num(q.mark_value != null ? q.mark_value : q.marks, 0);
    const keys = Object.keys(ms);
    /* Calculation schemes carry working/answer marks rather than AO band
       wording; they show the allocation panels, not a guessed AO ladder. */
    if (keys.some(function (k) { return /^(?:working_max_|answer_max_)/.test(k); })) return null;

    const levelRungs = [];
    keys.forEach(function (key) {
      const m = /^level_(\d+)_(\d+)_to_(\d+)$/.exec(key);
      if (!m) return;
      const texts = bandTexts(ms[key]);
      const lo = num(m[2], 0), rawHi = num(m[3], 0);
      if (!texts.length || lo <= 0 || rawHi < lo) return;
      if (markValue > 0 && lo > markValue) return;
      const hi = markValue > 0 ? Math.min(rawHi, markValue) : rawHi;
      const range = lo === hi ? lo + ' mark' : lo + '–' + hi + ' marks';
      const label = 'Level ' + m[1] + ' (' + range + ')';
      levelRungs.push({
        id: 'level-' + m[1], key: key, isLevel: true, level: num(m[1], 0),
        lo: lo, hi: hi, cumMax: hi,
        label: label, rangeLabel: range, bandPhrase: label,
        verb: 'needs', schemeLabel: bandRowLabel(key), texts: texts,
        aoKeys: bandAoLeanFromText(texts.join(' '))
      });
    });
    if (levelRungs.length) {
      levelRungs.sort(function (a, b) { return a.lo - b.lo || a.level - b.level; });
      levelRungs.forEach(function (r, i) { r.verb = i === 0 ? 'needs' : 'adds'; });
      return { markValue: markValue, kind: 'level', source: 'scheme', rungs: levelRungs };
    }

    const tiers = [];
    keys.forEach(function (key) {
      for (let i = 0; i < BAND_TIERS.length; i++) {
        const m = BAND_TIERS[i].re.exec(key);
        if (!m) continue;
        const max = num(m[1], 0), texts = bandTexts(ms[key]);
        if (max > 0 && texts.length) {
          tiers.push({ key: key, max: max, order: BAND_TIERS[i].order, aoKeys: BAND_TIERS[i].aoKeys.slice(), texts: texts });
        }
      }
    });
    if (!tiers.length) return null;
    tiers.sort(function (a, b) { return a.order - b.order; });

    const rungs = [];
    let cum = 0;
    tiers.forEach(function (t) {
      cum += t.max;
      if (markValue > 0 && cum > markValue) return;
      rungs.push({
        id: 'band-' + cum, key: t.key, isLevel: false,
        lo: rungs.length ? rungs[rungs.length - 1].cumMax + 1 : 1, hi: cum, cumMax: cum,
        bandMark: cum,
        label: cum + (cum === 1 ? ' mark' : ' marks'),
        rangeLabel: cum + (cum === 1 ? ' mark' : ' marks'),
        bandPhrase: cum + ' band',
        verb: rungs.length ? 'adds' : 'needs',
        schemeLabel: bandRowLabel(t.key), texts: t.texts, aoKeys: t.aoKeys.slice()
      });
    });
    if (!rungs.length) return null;
    rungs.forEach(function (r, i) { r.verb = i === 0 ? 'needs' : 'adds'; });
    return { markValue: markValue, kind: 'ao', source: 'scheme', rungs: rungs };
  }

  function reachedIndexInLadder(ladder, result) {
    if (!ladder || !result || result.totalScore == null) return -1;
    const total = num(result.totalScore, 0);
    if (total <= 0 || !ladder.rungs.length) return -1;
    let idx = -1;
    for (let i = 0; i < ladder.rungs.length; i++) {
      const r = ladder.rungs[i];
      if (ladder.kind === 'level') {
        if (total >= r.lo && total <= r.hi) return i;
        if (total >= r.lo) idx = i;
      } else if (total >= r.cumMax) {
        idx = i;
      }
    }
    return idx;
  }

  function aoRowOf(result, key) {
    const ao = result && result.aoBreakdown && result.aoBreakdown[key];
    if (!ao || typeof ao !== 'object') return null;
    const max = num(ao.max, 0), score = num(ao.score, 0);
    if (max <= 0) return null; /* never quote a 0/0 row */
    return { key: key, score: score, max: max, feedback: String(ao.feedback || '').trim() };
  }
  function cleanAoFeedback(fb) {
    let s = String(fb || '').trim();
    s = s.replace(/^AO\d\s*score:\s*/i, '')
      .replace(/^\d+\/\d+\s*:\s*/, '')
      .replace(/^(?:Partial\s+\w+\s*)?\(\d+\/\d+\)\s*:\s*/i, '');
    if (/^\d+\/\d+\s*\(/.test(s)) s = s.replace(/^\d+\/\d+\s*/, '');
    if (/^\([^()]+\)$/.test(s)) s = s.slice(1, -1);
    return s.replace(/[\s.]+$/g, '').trim();
  }
  function joinWords(list) {
    if (!list.length) return '';
    if (list.length === 1) return list[0];
    return list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
  }

  /* Shared post-marking verdict. Reads ONLY result.totalScore / result.level /
     result.aoBreakdown (and r.improvements as a rare fallback when every AO
     row is full). Returns null when there is neither a ladder nor AO rows. */
  function bandVerdict(q, result) {
    if (!result || typeof result !== 'object' || result.totalScore == null) return null;
    const ladder = buildBandLadder(q);
    const totalScore = num(result.totalScore, 0);
    const maxMarks = num(result.maxMarks || (q && (q.mark_value || q.marks)) || ladder && ladder.markValue, 0);
    if (!ladder) {
      const assessed = BAND_AO_ORDER.map(function (k) { return aoRowOf(result, k); }).filter(Boolean);
      if (!assessed.length) return null;
      const missingRow = assessed.filter(function (r) { return r.score < r.max; })[0] || null;
      const reachedPhrase = result.level ? String(result.level) : totalScore + '/' + maxMarks + ' marks';
      let line;
      if (!missingRow) {
        line = 'You scored ' + totalScore + '/' + maxMarks + ': every assessed AO row is full.';
      } else {
        const fb = cleanAoFeedback(missingRow.feedback);
        line = 'To reach the next band, ' + BAND_AO_SHORT[missingRow.key] + ' needs work (' +
          missingRow.score + '/' + missingRow.max + ')' + (fb ? ': ' + fb + '.' : '.');
      }
      return { ladder: null, rungs: [], reachedIndex: -1, reachedPhrase: reachedPhrase, line: line, missingAo: missingRow ? missingRow.key : null, totalScore: totalScore, maxMarks: maxMarks };
    }

    const reachedIndex = reachedIndexInLadder(ladder, result);
    const rungs = ladder.rungs;
    const nextRung = reachedIndex + 1 < rungs.length ? rungs[reachedIndex + 1] : null;
    const reachedPhrase = reachedIndex >= 0
      ? (rungs[reachedIndex].isLevel ? rungs[reachedIndex].label : rungs[reachedIndex].bandPhrase)
      : '';

    /* AOs earned in full across the bands already reached */
    const reachedAoKeys = [];
    for (let i = 0; i <= reachedIndex; i++) {
      rungs[i].aoKeys.forEach(function (k) { if (reachedAoKeys.indexOf(k) < 0) reachedAoKeys.push(k); });
    }
    const fullNames = reachedAoKeys.filter(function (k) {
      const row = aoRowOf(result, k); return row && row.score >= row.max;
    }).map(function (k) { return BAND_AO_SHORT[k]; });
    const partialNames = reachedAoKeys.filter(function (k) {
      const row = aoRowOf(result, k); return row && row.score < row.max;
    }).map(function (k) {
      const row = aoRowOf(result, k); return BAND_AO_SHORT[k] + ' (' + row.score + '/' + row.max + ')';
    });

    /* Wording only: never changes reachedIndex, nextRung or highlighting. */
    let prefix;
    if (reachedIndex < 0) {
      const first = rungs[0];
      prefix = 'Not at ' + (first.isLevel ? first.label : 'the ' + first.bandPhrase) + ' yet';
    } else {
      const rung = rungs[reachedIndex];
      const parts = [];
      if (fullNames.length) parts.push(joinWords(fullNames) + (fullNames.length === 1 ? ' is' : ' are') + ' there');
      if (partialNames.length) parts.push('partial marks in ' + joinWords(partialNames));
      const between = !rung.isLevel && nextRung && !nextRung.isLevel &&
        totalScore > rung.cumMax && totalScore < nextRung.cumMax;
      const lead = between
        ? 'You\'re between the ' + rung.bandMark + ' and ' + nextRung.bandMark + ' bands'
        : 'You\'re in the ' + reachedPhrase;
      prefix = lead + ': ' + (parts.length ? parts.join('; ') : 'some credit earned');
    }

    if (!nextRung) {
      return { ladder: ladder, rungs: rungs, reachedIndex: reachedIndex, reachedPhrase: reachedPhrase, line: prefix + '. Top band on this ladder reached — no higher band for this mark value.', missingAo: null, totalScore: totalScore, maxMarks: maxMarks };
    }

    /* Which AO rows stand between the student and the next band */
    const candidateKeys = nextRung.aoKeys.slice();
    BAND_AO_ORDER.forEach(function (k) {
      const inRungs = rungs.some(function (r) { return r.aoKeys.indexOf(k) >= 0; });
      if (inRungs && candidateKeys.indexOf(k) < 0) candidateKeys.push(k);
    });
    let missingRow = null;
    for (let i = 0; i < candidateKeys.length && !missingRow; i++) {
      const row = aoRowOf(result, candidateKeys[i]);
      if (row && row.score < row.max) missingRow = row;
    }

    const nextPhrase = nextRung.isLevel ? nextRung.label : 'the ' + nextRung.bandPhrase;
    if (!missingRow) {
      const imp = Array.isArray(result.improvements) ? String(result.improvements[0] || '').trim() : '';
      return { ladder: ladder, rungs: rungs, reachedIndex: reachedIndex, reachedPhrase: reachedPhrase,
        line: prefix + '. For ' + nextPhrase + (imp ? ': ' + imp : ' — keep developing each point in the scheme.') , missingAo: null, totalScore: totalScore, maxMarks: maxMarks };
    }
    const fb = cleanAoFeedback(missingRow.feedback);
    const action = missingRow.score === 0 ? 'add ' : 'extend ';
    return { ladder: ladder, rungs: rungs, reachedIndex: reachedIndex, reachedPhrase: reachedPhrase,
      line: prefix + '. For ' + nextPhrase + ', ' + action + BAND_AO_SHORT[missingRow.key] + ' (' +
        missingRow.score + '/' + missingRow.max + ')' + (fb ? ': ' + fb + '.' : '.'),
      missingAo: missingRow.key, totalScore: totalScore, maxMarks: maxMarks };
  }

  const RUNG_BASE_STYLE = 'min-width:0;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--card,#fff)';
  const RUNG_REACHED_STYLE = 'min-width:0;padding:8px 10px;border-radius:10px;border:2px solid var(--hue,#3f8f5f);background:color-mix(in srgb, var(--hue,#3f8f5f) 12%, var(--card,#fff))';

  function aoChipsHtml(aoKeys) {
    if (!aoKeys || !aoKeys.length) return '';
    return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px">' +
      aoKeys.map(function (k) {
        return '<span class="ao-tag" data-band-ao="' + esc(k) + '" style="white-space:normal">' + esc(BAND_AO_FULL[k] || k) + '</span>';
      }).join('') + '</div>';
  }

  /* Collapsible "What each band needs" dropdown. Open/closed is remembered for
     the browser session (sessionStorage), so it stays as he left it from one
     question to the next instead of springing open on every rerender. */
  const BAND_OPEN_KEY = 'biz.band_ladder_open';
  let bandBodySeq = 0;
  let bandOpenScrollY = null;

  function bandLadderIsOpen() {
    try { return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(BAND_OPEN_KEY) === '1'; }
    catch (e) { return false; }
  }
  function bandLadderSetOpen(open) {
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(BAND_OPEN_KEY, open ? '1' : '0'); } catch (e) { }
  }
  function bandIsPhone() {
    try {
      if (typeof window === 'undefined') return false;
      if (typeof window.matchMedia === 'function') return window.matchMedia('(max-width: 760px)').matches;
      return (window.innerWidth || 0) <= 760;
    } catch (e) { return false; }
  }
  function bandScrollY() {
    try { return typeof window !== 'undefined' && window.scrollY != null ? window.scrollY : null; }
    catch (e) { return null; }
  }
  function wireBandLadders() {
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function' || document._bmBandLaddersWired) return;
    document._bmBandLaddersWired = true;
    document.addEventListener('click', function (e) {
      const toggle = e.target && e.target.closest && e.target.closest('[data-bm-band-toggle]');
      if (!toggle) return;
      const section = toggle.closest('[data-bm-band-ladder]');
      const body = section && section.querySelector('[data-bm-band-body]');
      if (!body) return;
      const open = body.hidden;
      const phone = bandIsPhone();
      const yBefore = bandScrollY();
      body.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      bandLadderSetOpen(open);
      if (open) {
        if (phone) bandOpenScrollY = yBefore;
        if (phone && typeof toggle.scrollIntoView === 'function') {
          try { toggle.scrollIntoView({ block: 'start' }); } catch (err) { }
        }
      } else {
        const restoreY = bandOpenScrollY != null ? bandOpenScrollY : yBefore;
        bandOpenScrollY = null;
        if (restoreY != null && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
          try { window.scrollTo(0, restoreY); } catch (err) { }
        }
      }
    });
  }
  wireBandLadders();

  function bandLadderHtml(q, result) {
    const ladder = buildBandLadder(q);
    if (!ladder) return '';
    const reachedIndex = reachedIndexInLadder(ladder, result);
    const hasResult = !!(result && result.totalScore != null);
    const open = bandLadderIsOpen();
    const bodyId = 'bm-bands-' + (++bandBodySeq);
    let out = '<section class="bm-ladder" data-bm-band-ladder data-source="scheme" data-band-kind="' + esc(ladder.kind) + '" aria-label="Mark bands" style="margin:0;padding:0;display:block">';
    out += '<button type="button" class="bm-ladder-toggle" data-bm-band-toggle aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + esc(bodyId) + '"><span>What each band needs</span><span class="bm-band-chev" aria-hidden="true"></span></button>';
    out += '<div id="' + esc(bodyId) + '" class="bm-ladder-body" data-bm-band-body' + (open ? '' : ' hidden') + ' style="display:grid;gap:8px;padding:0 14px 12px">';
    out += '<p class="kicker" style="margin:0">Bands from this question\'s mark scheme</p>';
    out += '<div style="display:grid;gap:7px">';
    ladder.rungs.forEach(function (r, i) {
      const reached = hasResult && i === reachedIndex;
      const attrs = 'class="bm-band-rung' + (reached ? ' is-reached' : '') + '" data-bm-band-rung data-band-mark="' +
        esc(r.isLevel ? r.label : r.bandMark) + '"' + (reached ? ' data-reached="true" aria-current="true"' : '');
      const article = /^(?:8|11|18)/.test(String(r.bandMark)) ? 'an' : 'a';
      const headLabel = r.isLevel ? r.label : 'What ' + article + ' ' + r.bandMark + ' ' + r.verb;
      out += '<div ' + attrs + ' style="' + (reached ? RUNG_REACHED_STYLE : RUNG_BASE_STYLE) + '">';
      out += '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0">';
      out += '<span class="chip' + (reached ? ' is-on' : '') + '" style="height:26px;font-size:12.5px;padding:0 10px">' + esc(r.label) + '</span>';
      if (!r.isLevel) out += '<strong style="font:600 13px var(--display);color:var(--ink)">' + esc(headLabel) + '</strong>';
      if (reached) out += '<span class="chip is-on" data-bm-reached-badge style="height:23px;font-size:11.5px;padding:0 9px">Reached</span>';
      out += '</div>';
      if (!r.isLevel) out += '<p class="hm-note" style="margin:4px 0 0;font-size:12px">' + esc(r.schemeLabel) + '</p>';
      out += aoChipsHtml(r.aoKeys);
      out += '<p class="mark-scheme" data-bm-band-text style="margin:6px 0 0;font-size:13.5px;overflow-wrap:anywhere">' + esc(r.texts.join(' · ')) + '</p>';
      out += '</div>';
    });
    out += '</div></section>';
    return out;
  }

  /* Compact band block inside resultHtml, right beside the AO breakdown and
     model answer: highlights the band reached and gives the one missing line. */
  function bandFeedbackHtml(q, result) {
    const v = bandVerdict(q, result);
    if (!v) return '';
    let out = '<div class="wr-sec bm-band-result" data-bm-band-result data-reached-band="' + esc(v.reachedPhrase) + '" style="display:grid;gap:6px;overflow-wrap:anywhere"><h5>Mark band</h5>';
    if (v.ladder) {
      out += '<div class="bm-band-pills" style="display:flex;flex-wrap:wrap;gap:6px" role="list" aria-label="Bands on this question\'s ladder">';
      v.rungs.forEach(function (r, i) {
        const reached = i === v.reachedIndex;
        out += '<span role="listitem" class="chip' + (reached ? ' is-on is-reached' : '') + '" data-bm-band-pill data-band-mark="' +
          esc(r.isLevel ? r.label : r.bandMark) + '"' + (reached ? ' data-reached="true" aria-current="true"' : '') +
          ' style="height:28px;font-size:12.5px;padding:0 11px">' + esc(r.label) + '</span>';
      });
      out += '</div>';
    }
    out += '<p class="bm-band-next" data-bm-band-next style="margin:0">' + esc(v.line) + '</p></div>';
    return out;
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
    auditHtml: auditHtml,
    /* Mark band ladder + post-mark band verdict (display only) */
    buildBandLadder: buildBandLadder,
    reachedIndexInLadder: reachedIndexInLadder,
    bandVerdict: bandVerdict,
    bandLadderHtml: bandLadderHtml,
    bandLadderIsOpen: bandLadderIsOpen,
    wireBandLadders: wireBandLadders,
    bandFeedbackHtml: bandFeedbackHtml
  });
}());
