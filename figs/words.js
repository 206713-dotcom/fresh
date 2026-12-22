/* Key words in lesson notes that a site writes as plain sentences: the first time each comes up in a lesson it is marked, as in
   Chemistry (the look is in fresh-notes.css). Loaded by place.js for the subjects below. History, Chemistry and most other
   subjects mark theirs in the lesson text itself. A word list, longest first when two overlap; `sel` is the notes' own sentences. */
(() => {
  'use strict';
  const S = {
    english: { max: 26, sel: '.xt-lead, .xt-steps li, .xt-earns li', words: `command word|key words|key word|focus|separate point|own words|in your own words|context|point, the detail|what it suggests|brief notes|overlap|continuous prose|120 words|no introduction|attitude|precise words|precise phrase|tone|word choice|shifts|mixed feelings|concession|connotations|overall impression|powerful|unusual words|quote each choice briefly|short quotation|short quotations|brief quotations|inference|reading between the lines|character's voice|voice|bullet points|every bullet|conventions of the form|full stop|comma splice|comma splices|apostrophes|semi-colon|colon|speech marks|new speaker|proofread|vary sentence openings|vary length|vague words|new paragraph|homophones|register|audience|greeting|purpose|signpost|sign-off|rhetorical devices|one main point|headline|subheadings|findings|recommendations|formal and impersonal|balanced|judgement|link ideas across the texts|overall view|reasoned conclusion|reliable|both texts|viewpoint|time span|wide view to close detail|echoes the opening|telling details|telling detail|atmosphere|original images|key moment|small cast|cast small|opening, development, complication, climax and resolution|climax|resolution|dialogue|control pace|pace|tension|plant early|pay off|start close to the action|marks|share of the time|paragraph number|10 minutes|five paragraphs` },
    sat: { max: 9, sel: '.note, .study .note', words: `main idea|central idea|supporting detail|evidence|inference|hypothesis|quantitative evidence|quotation|connotation|structure|cross-text|boundaries|independent clause|dependent clause|full stop|semicolon|semicolons|colon|dash|comma splice|run-on|subject and verb|subject-verb agreement|verb tense|pronoun|modifier|parallel|transition|transitions|contrast|cause and effect|slope|y-intercept|intercept|intercepts|linear|no solution|infinitely many|systems|inequality|inequalities|substitution|elimination|quadratic|vertex form|vertex|discriminant|roots|zeros|factored form|exponential|growth factor|exponent|exponents|equivalent|function notation|ratio|unit rate|proportion|percentage change|successive changes|multipliers|multiplier|median|standard deviation|outlier|outliers|line of best fit|scatterplot|residual|probability|conditional probability|margin of error|random sample|random assignment|population|similar|congruent|parallel lines|scale factor|right triangle|Pythagorean theorem|sine|cosine|tangent|complementary|radius|centre|arc|sector|radians|complete the square|completing the square` },
    python: { max: 14, code: 1, sel: '.lesson-teach-panel .concept, .lesson-teach-panel .lesson-mistake', words: `variable|variables|string|strings|quotation marks|assignment|reassignment|concatenation|integer|integers|float|floats|data type|types|order of operations|remainder|floor division|parentheses|condition|conditions|Boolean|if/elif/else|indentation|indented|comparison|loop|loops|for loop|while loop|iteration|infinite loop|counter|accumulator|index|indexes|zero-based|slice|slicing|list|lists|mutable|immutable|append|tuple|tuples|dictionary|dictionaries|key-value pairs|function|functions|parameter|parameters|argument|arguments|return value|return|scope|exception|exceptions|try|except|traceback|validation|context manager|module|modules|library|comprehension|comprehensions|generator|generators|iterator|recursion|base case|recursive case|call stack|class|classes|object|objects|instance|attribute|attributes|method|methods|constructor|inheritance|encapsulation|decorator|lambda|sorting|sort key|algorithm|linear search|binary search|time complexity|assert|edge cases|debugging|breakpoint|JSON|regular expression|stack|queue|breadth-first search|memoisation|memoization|dynamic programming|type hints` },
    dtg: { max: 16, sel: '.pcfirst p, .wbody p:not(.hint), .wbody li', words: () => [...new Set((window.L || []).flatMap(l => (l.k || []).map(k => k[0])))].join('|') + '|scale|true length|ratio|hidden detail|construction lines|extension lines|dimension lines|arrowheads|millimetres|net|crease lines|glue tabs|recyclable|biodegradable|lightweight|rigid|opaque|translucent|waterproof|insulator|thermoplastic|laminated|coated|grain|vacuum forming|die cutting|laser cutter|prototype|specification|primary research|secondary research|user|client|tolerance|quality control|quality assurance|batch production|mass production|one-off production|continuous production' },
  };
  const s = S[document.currentScript.dataset.subject]; if (!s) return;
  let re = null, wait = 0;
  const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]");
  const build = () => {
    const w = (typeof s.words === 'function' ? s.words() : s.words).split('|').map(x => x.trim()).filter(x => x.length > 2 && x.length < 60).sort((a, b) => b.length - a.length);
    if (w.length > 40 || typeof s.words !== 'function') re = new RegExp(`(?<![\\w-])(?:${s.code ? '[a-z_]+(?:\\.[a-z_]+)*\\(\\)|' : ''}${w.map(esc).join('|')})(?![\\w(-])`, 'gi');
  };
  function look() {
    wait = 0; if (!re) build(); if (!re) return;
    const els = [...document.querySelectorAll(s.sel)].filter(e => !e.dataset.keys && e.getClientRects().length); if (!els.length) return;
    // each word once in the lesson on screen, at most three in a sentence or card
    const seen = new Set([...document.querySelectorAll('.fresh-key')].filter(e => e.getClientRects().length).map(e => e.dataset.k)); let n = seen.size;
    for (const e of els) {
      e.dataset.keys = 1; let here = 0;
      const W = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: t => t.parentElement.closest('b,strong,button,a,code,.fresh-key,svg') ? 2 : 1 }), T = []; while (W.nextNode()) T.push(W.currentNode);
      for (const t of T) {
        const x = t.data; let at = 0, out = null;
        for (const m of x.matchAll(re)) {
          const k = m[0].toLowerCase().replace(/s$/, ''); if (n >= s.max || here >= 3 || seen.has(k)) continue;
          seen.add(k); n++; here++; out ||= document.createDocumentFragment();
          const b = document.createElement('strong'); b.className = 'fresh-key'; b.dataset.k = k; b.textContent = m[0];
          out.append(x.slice(at, m.index), b); at = m.index + m[0].length;
        }
        if (out) { out.append(x.slice(at)); t.replaceWith(out); }
      }
    }
  }
  const soon = () => { if (!wait) wait = setTimeout(look, 150); };
  new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
  addEventListener('hashchange', soon); look();
})();
